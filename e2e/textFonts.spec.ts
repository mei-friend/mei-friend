import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import { setupPage, forceSelectOption } from './setup';

// Text fonts. Verovio 6.5.0 or later offers the fontText option and
// registerTextFont(); the worker registers Edwin, Arimo, Libertinus Serif and
// Petaluma Script from app/static/fonts/text when one is selected. Older
// toolkits have a single text font, and mei-friend offers no choice there.

const textFonts: Record<string, string[]> = {
  Edwin: ['Edwin/Edwin-Roman.otf', 'Edwin/Edwin-Italic.otf', 'Edwin/Edwin-Bold.otf', 'Edwin/Edwin-BdIta.otf'],
  Arimo: ['Arimo/Arimo-Regular.ttf', 'Arimo/Arimo-Italic.ttf', 'Arimo/Arimo-Bold.ttf', 'Arimo/Arimo-BoldItalic.ttf'],
  'Libertinus Serif': [
    'LibertinusSerif/LibertinusSerif-Regular.ttf',
    'LibertinusSerif/LibertinusSerif-Italic.ttf',
    'LibertinusSerif/LibertinusSerif-Bold.ttf',
    'LibertinusSerif/LibertinusSerif-BoldItalic.ttf',
  ],
  'Petaluma Script': ['PetalumaScript/PetalumaScript.otf'],
};

// font family of the text in the rendered notation, as Verovio writes it
async function textFontFamily(page: Page) {
  return page
    .locator('#verovio-panel svg.definition-scale')
    .first()
    .evaluate((el) => el.getAttribute('font-family'));
}

async function selectToolkit(page: Page, version: string) {
  await forceSelectOption(page, '#selectToolkitVersion', version);
  await page.locator('#selectToolkitVersion').dispatchEvent('input');
}

test.beforeEach(async ({ page }) => {
  await setupPage(page);
});

test.describe('Text fonts', () => {
  test('text font files are served and not fetched at load', async ({ page }) => {
    const fetched = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .map((e) => e.name)
        .filter((name) => name.includes('/fonts/text/'))
    );
    expect(fetched).toEqual([]);
    for (const files of Object.values(textFonts)) {
      for (const file of files) {
        const response = await page.request.get(new URL('/static/fonts/text/' + file, page.url()).href);
        expect(response.ok(), file).toBeTruthy();
        const signature = (await response.body()).subarray(0, 4).toString('latin1');
        expect(['OTTO', '\u0000\u0001\u0000\u0000'], file).toContain(signature);
      }
    }
  });

  test('toolkits before Verovio 6.5.0 offer no text font choice', async ({ page }) => {
    await selectToolkit(page, '6.4.1');
    // the footer names the toolkit version once it is loaded
    await expect(page.getByRole('link', { name: /Verovio 6\.4\.1/ })).toBeAttached({ timeout: 45000 });
    await expect(page.locator('g.note').first()).toBeVisible({ timeout: 45000 });
    await expect(page.locator('#vrv-font')).toBeAttached();
    await expect(page.locator('#vrv-fontText')).toHaveCount(0);
    expect(await textFontFamily(page)).toContain('Times');
  });

  test.describe('with the Verovio develop toolkit', () => {
    test.beforeEach(async ({ page }) => {
      await selectToolkit(page, 'develop');
      await expect(page.locator('#vrv-fontText')).toBeAttached({ timeout: 45000 });
    });

    test('Tinos is the default text font', async ({ page }) => {
      await expect(page.locator('#vrv-fontText')).toHaveValue('Tinos');
      await expect.poll(() => textFontFamily(page), { timeout: 30000 }).toContain('Tinos');
    });

    for (const font of Object.keys(textFonts)) {
      test(`selecting ${font} lays out and draws the text in it`, async ({ page }) => {
        await forceSelectOption(page, '#vrv-fontText', font);
        // input event is what the Verovio settings listen to
        await page.locator('#vrv-fontText').dispatchEvent('input');
        await expect.poll(() => textFontFamily(page), { timeout: 30000 }).toContain(font);
        // the page has loaded the font, so that the browser can draw it
        await expect
          .poll(() =>
            page.evaluate(
              (f) =>
                [...document.fonts].some((face) => face.family.replace(/["']/g, '') === f && face.status === 'loaded'),
              font
            )
          )
          .toBeTruthy();
        await expect(page.locator('#notation-warning-badge')).toBeHidden();
      });
    }

    test('SVG download embeds the selected text font', async ({ page }) => {
      await forceSelectOption(page, '#vrv-fontText', 'Edwin');
      await page.locator('#vrv-fontText').dispatchEvent('input');
      await expect.poll(() => textFontFamily(page), { timeout: 30000 }).toContain('Edwin');
      const downloadPromise = page.waitForEvent('download');
      await page.locator('#saveSvg').dispatchEvent('click');
      const svg = fs.readFileSync(await (await downloadPromise).path(), 'utf8');
      expect(svg.match(/@font-face \{font-family: 'Edwin'; src: url\(data:font\/otf;base64,/g)).toHaveLength(4);
    });

    test('PDF export embeds the selected text font', async ({ page }) => {
      await forceSelectOption(page, '#vrv-fontText', 'Edwin');
      await page.locator('#vrv-fontText').dispatchEvent('input');
      await expect.poll(() => textFontFamily(page), { timeout: 30000 }).toContain('Edwin');
      await page.locator('#printPreview').dispatchEvent('click');
      const downloadPromise = page.waitForEvent('download', { timeout: 80000 });
      await page.locator('#pdfSaveButton').dispatchEvent('click');
      const pdf = fs.readFileSync(await (await downloadPromise).path(), 'latin1');
      expect(pdf.startsWith('%PDF')).toBeTruthy();
      expect(pdf).toMatch(/\/FontName \/[A-Z]{6}\+Edwin/);
    });
  });
});
