import { test, expect, Page } from '@playwright/test';
import { setupPage } from './setup';

// PDF mode (File > Preview PDF): the notation is scaled so that the full
// page fits into the notation panel; the scale before comes back on leaving.

// sizes of the notation panel and of the page drawn in it
async function sizes(page: Page) {
  return page.evaluate(() => {
    const panel = document.getElementById('verovio-panel')!;
    const svg = panel.querySelector('svg')!.getBoundingClientRect();
    return { panelW: panel.clientWidth, panelH: panel.clientHeight, svgW: svg.width, svgH: svg.height };
  });
}

// the page fills the panel in one direction and does not exceed it in the other
async function expectFullPage(page: Page) {
  await expect
    .poll(
      async () => {
        const s = await sizes(page);
        const fill = Math.max(s.svgW / s.panelW, s.svgH / s.panelH);
        return s.svgW <= s.panelW && s.svgH <= s.panelH && fill > 0.95;
      },
      { timeout: 30000 }
    )
    .toBeTruthy();
}

test.beforeEach(async ({ page }) => {
  await setupPage(page);
});

test.describe('PDF mode', () => {
  test('shows the full page and sets the scale back on leaving', async ({ page }) => {
    const zoom = page.locator('#verovioZoom');
    const before = await zoom.inputValue();
    await page.locator('#printPreview').dispatchEvent('click');
    await expect(page.locator('#pdfSaveButton')).toBeVisible();
    await expect(zoom).not.toHaveValue(before);
    await expectFullPage(page);
    // a change of the page format keeps the full page in view
    const landscape = async () => {
      const s = await sizes(page);
      return s.svgW > s.svgH;
    };
    await page.locator('#vrv-landscape').check({ force: true });
    await expect.poll(landscape, { timeout: 30000 }).toBeTruthy();
    await expectFullPage(page);
    await page.locator('#vrv-landscape').uncheck({ force: true });
    await expect.poll(landscape, { timeout: 30000 }).toBeFalsy();
    await expectFullPage(page);
    // leaving sets the scale back, also the stored one
    await page.locator('#pdfCloseButton').dispatchEvent('click');
    await expect(zoom).toHaveValue(before);
    expect(await page.evaluate(() => window.localStorage['scale'])).toBe(before);
  });
});
