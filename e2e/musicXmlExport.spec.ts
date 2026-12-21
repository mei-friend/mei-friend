import { test, expect } from '@playwright/test';
import fs from 'fs';
import { join } from 'path';
import { setupPage, forceSelectOption, openLocalMei, waitForNotation } from './setup';

const lyricsMei = fs.readFileSync(join(__dirname, 'fixtures', 'lyrics.mei'), 'utf-8');

// Save as MusicXML in the File menu. Verovio 6.5.0 or later offers
// exportToMusicXML(); with older toolkits the menu item is not shown.

test.beforeEach(async ({ page }) => {
  await setupPage(page);
});

test.describe('MusicXML export', () => {
  test('File menu saves the encoding as MusicXML', async ({ page }) => {
    await expect(page.locator('#saveMusicXml')).not.toHaveCSS('display', 'none');
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('#verovio-panel g.verse').first()).toBeVisible({ timeout: 30000 });
    await waitForNotation(page);
    const notes = await page.locator('#verovio-panel g.note').count();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#saveMusicXml').dispatchEvent('click');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('lyrics.musicxml');
    const xml = fs.readFileSync(await download.path(), 'utf8');
    expect(xml).toContain('<score-partwise');
    expect((xml.match(/<note[ >]/g) || []).length).toBeGreaterThanOrEqual(notes);
    expect(xml).toContain('<lyric');
    // the notation stays as it was, and is laid out again on the next change
    await expect(page.locator('#alertOverlay')).toBeHidden();
    await expect(page.locator('#verovio-panel')).not.toHaveClass(/notation-stale/);
    await page.locator('#verovio-panel g.note').first().locator('g.notehead use').first().click();
    await page.keyboard.press('Shift+ArrowUp');
    await waitForNotation(page);
    await expect(page.locator('#verovio-panel g.note')).toHaveCount(notes);
  });

  test('an encoding Verovio cannot export is reported with the reason', async ({ page }) => {
    // the default encoding has a bTrem, which the export of Verovio 6.5.0 does not support
    await page.locator('#saveMusicXml').dispatchEvent('click');
    await expect(page.locator('#alertOverlay')).toBeVisible();
    await expect(page.locator('#alertMessage')).toContainText('MusicXML export failed');
    await expect(page.locator('#alertMessage')).toContainText('bTrem');
    // the failure concerns the export, not the notation
    await expect(page.locator('#verovio-panel')).not.toHaveClass(/notation-stale/);
    await expect(page.locator('#verovio-panel g.note').first()).toBeVisible();
  });

  test('toolkits before Verovio 6.5.0 offer no MusicXML export', async ({ page }) => {
    await forceSelectOption(page, '#selectToolkitVersion', '6.4.1');
    await page.locator('#selectToolkitVersion').dispatchEvent('input');
    // the footer names the toolkit version once it is loaded
    await expect(page.getByRole('link', { name: /Verovio 6\.4\.1/ })).toBeAttached({ timeout: 45000 });
    await expect(page.locator('g.note').first()).toBeVisible({ timeout: 45000 });
    await expect(page.locator('#saveMusicXml')).toHaveCSS('display', 'none');
  });
});
