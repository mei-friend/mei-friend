import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei, setSpeedMode } from './setup';

/**
 * Tests for the Expand tab of the MEI toolbox: expanding the notation, or the
 * notation and the encoding, with an <expansion> element of the encoding or with
 * the one Verovio generates for plain repeats. Needs Verovio 6 or later.
 */

const fixture = readFileSync(join(__dirname, 'fixtures', 'expansion-repeat.mei'), 'utf-8');
const cleanupFixture = readFileSync(join(__dirname, 'fixtures', 'expansion-cleanup.mei'), 'utf-8');

// a plain repeat without <expansion> element: measures 2 and 3 are played twice
const plainRepeat = `<?xml version="1.0" encoding="UTF-8"?>
<mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.1">
  <meiHead>
    <fileDesc>
      <titleStmt>
        <title>Plain repeat</title>
      </titleStmt>
      <pubStmt/>
    </fileDesc>
  </meiHead>
  <music>
    <body>
      <mdiv xml:id="md">
        <score xml:id="sc">
          <scoreDef xml:id="sd">
            <staffGrp>
              <staffDef n="1" lines="5" clef.shape="G" clef.line="2" meter.count="4" meter.unit="4"/>
            </staffGrp>
          </scoreDef>
          <section xml:id="s1">
${[1, 2, 3, 4, 5]
  .map(
    (n) => `            <measure xml:id="m${n}" n="${n}"${n === 1 ? ' right="rptstart"' : n === 3 ? ' right="rptend"' : ''}>
              <staff n="1">
                <layer n="1">
                  <note xml:id="n${n}" dur="1" pname="c" oct="4"/>
                </layer>
              </staff>
            </measure>`
  )
  .join('\n')}
          </section>
        </score>
      </mdiv>
    </body>
  </music>
</mei>
`;

const getEditorValue = (page: Page): Promise<string> =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.getValue());

const measuresShown = (page: Page) => page.locator('#verovio-panel g.measure').count();

async function isV6OrLater(page: Page): Promise<boolean> {
  // the footer names the toolkit loaded (the status bar only until an encoding is shown)
  const text = (await page.locator('.rightfoot').first().textContent()) || '';
  const m = text.match(/Verovio (\d+)\./);
  return m ? parseInt(m[1], 10) >= 6 : false;
}

// loads an encoding without speed mode (which never expands) and opens the Expand tab
async function openExpandTab(page: Page, name: string, mei: string, firstNote: string) {
  await openLocalMei(page, name, mei);
  await expect(page.locator('#' + firstNote)).toBeVisible({ timeout: 30000 });
  await setSpeedMode(page, false, 'none');
  if (!(await page.locator('#meiToolbox .mtTab').first().isVisible())) await page.locator('#showMeiToolboxButton').click();
  // the tab may sit in the overflow menu of a narrow toolbox
  await page.evaluate(() => (document.querySelector('#meiToolbox .mtTab[data-tab="expand"]') as HTMLElement).click());
  await expect(page.locator('#mtExpandSelect')).toBeVisible();
}

const pane = '#meiToolbox .mtPane[data-tab="expand"] ';
const button = (page: Page, lang: string) => page.locator(pane + `button[data-lang="${lang}"]`);

// a narrow toolbox folds the options away after a run; a click on their summary shows them again
async function showOptions(page: Page) {
  const summary = page.locator(pane + '.mtOptionsSummary');
  if (await summary.isVisible()) await summary.locator('.mtOptionsSummaryText').click();
  await expect(page.locator('#mtExpandSelect')).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await setupPage(page);
});

test.describe('Expand tab', () => {
  test('lists the expansions and expands the notation only', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    await openExpandTab(page, 'expansion-repeat.mei', fixture, 'noteA1');

    await expect(page.locator('#mtExpandSelect option')).toHaveCount(2);
    await expect(page.locator('#mtExpandSelect')).toHaveValue('expRepeatA');
    await expect(page.locator(pane + '.mtExpandPart')).toHaveText(['sectionA', 'sectionB', 'sectionA']);
    await expect(page.locator(pane + '.mtExpandCount')).toHaveText('3 → 5 measures');
    await expect(button(page, 'meiToolboxExpandAdd')).toBeHidden();
    expect(await measuresShown(page)).toBe(3);

    const before = await getEditorValue(page);
    await page.locator(pane + 'input[value="notation"]').check();
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#mA1-rend2')).toBeVisible({ timeout: 30000 });
    expect(await measuresShown(page)).toBe(5);
    expect(await getEditorValue(page)).toBe(before);

    await showOptions(page);
    // the other expansion reduces the score to section B
    await page.locator('#mtExpandSelect').selectOption('expBOnly');
    await expect(page.locator(pane + '.mtExpandCount')).toHaveText('3 → 1 measures');
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#mA1')).toHaveCount(0, { timeout: 30000 });
    expect(await measuresShown(page)).toBe(1);

    await showOptions(page);
    await button(page, 'meiToolboxExpandReset').click();
    await expect(page.locator('#mA1')).toBeVisible({ timeout: 30000 });
    expect(await measuresShown(page)).toBe(3);
    expect(await getEditorValue(page)).toBe(before);
  });

  test('expands the encoding after a warning, without its expansions, in one undo step', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    await openExpandTab(page, 'expansion-repeat.mei', fixture, 'noteA1');
    const before = await getEditorValue(page);

    await page.locator(pane + 'input[value="encoding"]').check();
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#promptOverlay')).toBeVisible();
    await expect(page.locator('#promptMessage')).toContainText('5 measures instead of 3');
    // cancelling leaves the encoding alone
    await page.locator('#promptButtons .promptCancelButton').click();
    expect(await getEditorValue(page)).toBe(before);

    await button(page, 'meiToolboxExpandButton').click();
    await page.locator('#promptButtons .promptButton:not(.promptCancelButton)').click();
    await expect(async () => {
      expect(await getEditorValue(page)).toContain('xml:id="sectionA-rend2"');
    }).toPass({ timeout: 30000 });
    const expanded = await getEditorValue(page);
    expect(expanded).not.toContain('<expansion');
    expect(expanded.match(/<measure /g)!.length).toBe(5);
    await expect(page.locator('#mA1-rend2')).toBeVisible({ timeout: 30000 });
    expect(await measuresShown(page)).toBe(5);

    await page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.undo());
    expect(await getEditorValue(page)).toBe(before);
  });

  test('tidies the expanded encoding: verses, repeat signs, directives, slurs into endings', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    await openExpandTab(page, 'expansion-cleanup.mei', cleanupFixture, 'n1');
    await expect(page.locator(pane + '.mtExpandCount')).toHaveText('5 → 10 measures');

    // the clean-ups apply to the encoding only
    await page.locator(pane + 'input[value="notation"]').check();
    await expect(page.locator('#mtExpand-verses')).toBeDisabled();
    await page.locator(pane + 'input[value="encoding"]').check();
    for (const name of ['verses', 'repeats', 'directives', 'spanners']) {
      await expect(page.locator('#mtExpand-' + name)).toBeChecked();
    }
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#promptMessage')).toContainText('Distribute verses over the repeats');
    await page.locator('#promptButtons .promptButton:not(.promptCancelButton)').click();
    await expect(async () => {
      expect(await getEditorValue(page)).toContain('xml:id="sA-rend3"');
    }).toPass({ timeout: 30000 });
    const value = await getEditorValue(page);
    expect(new DOMParserCheck(value).wellFormed).toBe(true);
    expect(value.match(/<measure /g)!.length).toBe(10);

    // one verse per pass, in the order played; section B (two verses, played once) is left alone
    const syllables = Array.from(value.matchAll(/<syl[^>]*>([^<]*)<\/syl>/g)).map((m) => m[1]);
    expect(syllables).toEqual(['one', 'eins', 'two', 'zwei', 'la', 'lu', 'three', 'drei']);
    expect(value.match(/<verse [^>]*n="[23]"/g)!.length).toBe(1); // "lu" of section B
    await expect(page.locator(pane + '.mtEntry.mtWarning')).toContainText('do not line up');

    // no repeat barlines, endings or repeat directives; other directives and barlines stay
    expect(value).not.toMatch(/rptstart|rptend|<ending|<repeatMark|Fine|<expansion/);
    expect(value).toContain('dolce');
    expect(value).toContain('right="end"');
    expect(value).toMatch(/<section [^>]*xml:id="e2-rend2"/);

    // each pass keeps the slur into the ending that follows it
    const slurs = Array.from(value.matchAll(/<slur [^>]*\/>/g)).map((m) => {
      const attribute = (name: string) => m[0].match(new RegExp(' ' + name + '="([^"]*)"'))![1];
      return [attribute('xml:id'), attribute('startid'), attribute('endid')].join(' ');
    });
    expect(slurs).toEqual(['sl1 #n2b #n3', 'sl2-rend2 #n2b-rend2 #n4', 'sl2-rend3 #n2b-rend3 #n4-rend2']);
    // the tie coming into the second ending starts at the note played before, in its measure
    const ties = Array.from(value.matchAll(/<tie [^>]*\/>/g)).map((m) => m[0]);
    expect(ties.length).toBe(3);
    expect(ties[1]).toMatch(/xml:id="t4".*startid="#n2b-rend2"/);
    expect(ties[1]).toContain('endid="#n4"');
    expect(ties[2]).toMatch(/xml:id="t4-rend2".*startid="#n2b-rend3"/);
    // the tie leaving the first ending ends at the note that opens the repeat
    expect(ties[0]).toMatch(/xml:id="t3".*startid="#n3".*endid="#n1-rend2"/);
    expect(ties.join('')).not.toContain('tstamp');
    expect(value).toMatch(/<measure [^>]*xml:id="m2-rend2"[^>]*>(?:(?!<\/measure>)[\s\S])*xml:id="t4"/);
    await expect(page.locator('#verovio-panel g.slur')).toHaveCount(3, { timeout: 30000 });
    await expect(page.locator('#verovio-panel g.tie')).toHaveCount(3);
    expect(await measuresShown(page)).toBe(10);
  });

  test('leaves the expanded encoding as Verovio copies it when nothing is to be tidied', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    await openExpandTab(page, 'expansion-cleanup.mei', cleanupFixture, 'n1');
    await page.locator(pane + 'input[value="encoding"]').check();
    for (const name of ['verses', 'repeats', 'directives', 'spanners']) await page.locator('#mtExpand-' + name).uncheck();
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#promptMessage')).toContainText('stay as they are');
    await page.locator('#promptButtons .promptButton:not(.promptCancelButton)').click();
    await expect(async () => {
      expect(await getEditorValue(page)).toContain('xml:id="sA-rend3"');
    }).toPass({ timeout: 30000 });
    const value = await getEditorValue(page);
    expect(value).not.toContain('<expansion');
    expect(value.match(/<verse /g)!.length).toBe(16);
    expect(value.match(/<ending /g)!.length).toBe(3);
    expect(value.match(/left="rptstart"/g)!.length).toBe(3);
    expect(value.match(/<slur /g)!.length).toBe(6);
    expect(value).toContain('D.S. al Fine');
  });

  test('uses the expansion Verovio generates for a plain repeat, and writes it into the encoding', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    await openExpandTab(page, 'plain-repeat.mei', plainRepeat, 'n1');

    await expect(page.locator('#mtExpandSelect option')).toHaveText(['Generated by Verovio']);
    await expect(page.locator(pane + '.mtExpandCount')).toHaveText('5 → 7 measures', { timeout: 30000 });
    await expect(page.locator(pane + '.mtExpandPart')).toHaveText(['2–3', '2–3']);

    // notation only
    await page.locator(pane + 'input[value="notation"]').check();
    await button(page, 'meiToolboxExpandButton').click();
    await expect(page.locator('#m2-rend2')).toBeVisible({ timeout: 30000 });
    expect(await measuresShown(page)).toBe(7);
    await showOptions(page);
    await button(page, 'meiToolboxExpandReset').click();
    await expect(page.locator('#m2-rend2')).toHaveCount(0, { timeout: 30000 });

    await showOptions(page);
    // the expansion and the section it needs, written into the encoding unexpanded
    await button(page, 'meiToolboxExpandAdd').click();
    await expect(async () => {
      expect(await getEditorValue(page)).toContain('<expansion ');
    }).toPass({ timeout: 30000 });
    const value = await getEditorValue(page);
    const m = value.match(/<expansion xml:id="([^"]+)" plist="#([^" ]+) #([^" ]+)"\/>/)!;
    expect(m).not.toBeNull();
    expect(m[2]).toBe(m[3]);
    // the new section holds measures 2 and 3, and nothing else
    const section = value.match(new RegExp('<section xml:id="' + m[2] + '">([\\s\\S]*?)</section>'))![1];
    expect(section.match(/<measure xml:id="m\d"/g)).toEqual(['<measure xml:id="m2"', '<measure xml:id="m3"']);
    expect(value.match(/<measure /g)!.length).toBe(5);
    expect(new DOMParserCheck(value).wellFormed).toBe(true);
    await showOptions(page);
    // the tab now offers the encoded expansion
    await expect(page.locator('#mtExpandSelect')).toHaveValue(m[1], { timeout: 15000 });
    await expect(page.locator(pane + '.mtExpandCount')).toHaveText('5 → 7 measures');
    await expect(button(page, 'meiToolboxExpandAdd')).toBeHidden();
  });

  test('says so when Verovio cannot generate an expansion', async ({ page }) => {
    if (!(await isV6OrLater(page))) test.skip(true, 'Verovio <6');
    const noRepeat = plainRepeat.replace(' right="rptstart"', '').replace(' right="rptend"', '');
    await openExpandTab(page, 'no-repeat.mei', noRepeat, 'n1');
    await expect(page.locator(pane + '.mtMethodNote.mtWarningNote')).toContainText('cannot generate', { timeout: 30000 });
    await expect(button(page, 'meiToolboxExpandButton')).toBeDisabled();
    await expect(button(page, 'meiToolboxExpandAdd')).toBeDisabled();
  });
});

// well-formedness by counting start and end tags of the elements the tab writes
class DOMParserCheck {
  wellFormed: boolean;
  constructor(xml: string) {
    const open = (xml.match(/<section[ >]/g) || []).length;
    const close = (xml.match(/<\/section>/g) || []).length;
    this.wellFormed = open === close;
  }
}
