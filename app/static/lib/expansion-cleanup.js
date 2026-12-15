/**
 * Tidies an encoding Verovio has expanded (see the Expand tab of the MEI toolbox):
 * Verovio copies the parts an <expansion> element lists more than once as they are,
 * so every copy carries all verses, the repeat barlines, the endings, the D.C. and
 * D.S. directives, and slurs and ties that lead into a part not played next.
 *
 * The functions work on the parsed expanded encoding and know nothing of the editor
 * or the toolbox; what they did is returned as a report.
 */

const meiNs = 'http://www.music-encoding.org/ns/mei';
const repeatBarlines = ['rptstart', 'rptend', 'rptboth'];
// attributes an ending keeps when it becomes a section
const sectionAttributes = ['xml:id', 'corresp', 'label', 'type'];
// words a directive may consist of to count as one that tells where to repeat from
// or where to stop ('@' stands for a segno or coda sign)
const jumpWords = new Set(
  (
    '@ d c s dc ds da capo dal del segno al alla il la fine coda to e ed poi sin sino fino ' +
    'senza con no without replica repliche ripetizione repetizione repeat repeats'
  ).split(' ')
);
const jumpKeyWords = ['@', 'dc', 'ds', 'capo', 'segno', 'fine', 'coda'];
// segno and coda signs: Unicode musical symbols and SMuFL (repeats range)
const jumpSigns = /[\u{1D109}-\u{1D10C}-]/gu;

/**
 * Tidies an expanded encoding in place.
 * @param {Document} doc the encoding as Verovio expanded it, with its <expansion> elements
 * @param {string} expansionId xml:id of the expansion it was expanded with; empty for
 * the first one of the encoding (also one Verovio generated)
 * @param {Object} options {verses, repeats, directives, spanners}: what to do
 * @returns {Object|null} report {verses: [{id, name, passes, numbers, distributed}],
 * repeatSigns, endings, directives: [{name, text, measure}], spanners: [{id, name,
 * measure, action}]}; null when the expansion is not found
 */
export function cleanUpExpanded(doc, expansionId, options = {}) {
  const expansion = expansionId
    ? doc.querySelector('expansion[*|id="' + expansionId + '"]')
    : doc.querySelector('music expansion');
  const scope = expansion?.parentElement;
  if (!scope) return null;
  const ids = indexIds(doc);
  const report = { verses: [], repeatSigns: 0, endings: 0, directives: [], spanners: [] };
  // slurs and ties first: they are found through the elements as Verovio left them
  if (options.spanners) {
    report.spanners = [...adjustSpanners(scope, ids), ...linkIncomingTies(scope), ...linkOutgoingTies(scope)];
  }
  if (options.verses) report.verses = distributeVerses(scope, ids);
  if (options.directives) report.directives = removeJumpDirectives(scope);
  if (options.repeats) Object.assign(report, removeRepeatSigns(scope));
  return report;
} // cleanUpExpanded()

/**
 * The elements of a document by xml:id, in document order, and which of them are
 * copies of which: Verovio gives a copy the xml:id of the original followed by
 * -rend2, -rend3 and so on.
 * @param {Document} doc
 * @returns {{order: Map, elements: Map, base: Function, copiesOf: Function}} order:
 * xml:id -> position; elements: xml:id -> element; base(id): xml:id of the original;
 * copiesOf(id): xml:ids of the original and its copies, in the order played
 */
function indexIds(doc) {
  const order = new Map();
  const elements = new Map();
  doc.querySelectorAll('[*|id]').forEach((element, i) => {
    order.set(element.getAttribute('xml:id'), i);
    elements.set(element.getAttribute('xml:id'), element);
  });
  const base = (id) => {
    const original = id.replace(/-rend\d+$/, '');
    return original !== id && order.has(original) ? original : id;
  };
  const copies = new Map();
  for (const id of order.keys()) {
    const original = base(id);
    if (!copies.has(original)) copies.set(original, []);
    copies.get(original).push(id);
  }
  // the copies of the element with an xml:id (itself included), in the order played
  const copiesOf = (id) => copies.get(base(id)) || [];
  return { order, elements, base, copiesOf };
} // indexIds()

/**
 * Gives each pass of a part its verse: a part played as many times as it has
 * verses keeps the first verse the first time, the second the second time and so
 * on; an ending keeps the verse of the round it is played in. The verses kept
 * become verse 1. Parts where verses and passes do not line up are left alone and
 * reported. A part is an ending, or an element Verovio has copied (at any depth,
 * as expansions may list expansions); what lies outside of these counts as one
 * part played once.
 * @param {Element} scope
 * @param {Object} ids see indexIds()
 * @returns {Object[]} one entry per part with more than one verse:
 * {id, name, passes, numbers, distributed}
 */
function distributeVerses(scope, ids) {
  const numberOf = (verse) => verse.getAttribute('n') || '1';
  const idOf = (element) => element.getAttribute('xml:id') || '';
  const passOf = (element) => ids.copiesOf(idOf(element)).indexOf(idOf(element)) + 1 || 1;
  // the part a verse is in
  const partOf = (verse) => {
    let element = verse.parentElement;
    while (element && element !== scope) {
      if (element.localName === 'ending' || ids.copiesOf(idOf(element)).length > 1) return element;
      element = element.parentElement;
    }
    return scope;
  };
  const parts = new Map(); // part -> its verses
  for (const verse of scope.querySelectorAll('verse')) {
    const part = partOf(verse);
    if (!parts.has(part)) parts.set(part, []);
    parts.get(part).push(verse);
  }
  const result = [];
  const reported = new Set();
  const single = []; // verses of parts with one verse only
  let distributed = false;
  for (const [part, verses] of parts) {
    const numbers = Array.from(new Set(verses.map(numberOf))).sort((a, b) =>
      isNaN(a) || isNaN(b) ? 0 : Number(a) - Number(b)
    );
    if (numbers.length < 2) {
      single.push(...verses);
      continue;
    }
    const passes = Math.max(ids.copiesOf(idOf(part)).length, 1);
    const pass = passOf(part);
    // an ending belongs to the round of the part it follows (ending 2 to the second
    // and to any later time the part before it is played)
    const before = part.previousElementSibling;
    const isEnding = part.localName === 'ending';
    const round = isEnding && before && before.localName !== 'ending' ? passOf(before) : pass;
    let keep = null;
    if (numbers.length === passes) keep = numbers[pass - 1];
    else if (isEnding && numbers.includes(String(round))) keep = String(round);
    if (keep !== null) {
      distributed = true;
      for (const verse of verses) {
        if (numberOf(verse) === keep) verse.setAttribute('n', '1');
        else removeElement(verse);
      }
    }
    const id = ids.base(idOf(part));
    if (!reported.has(id)) {
      reported.add(id);
      result.push({ id, name: part.localName, passes, numbers, distributed: keep !== null });
    }
  }
  // a part with the second verse only (a second ending) now stands beside first verses
  if (distributed) single.forEach((verse) => verse.setAttribute('n', '1'));
  return result;
} // distributeVerses()

/**
 * Removes what tells a player to repeat: repeat barlines (of measures and within
 * layers); endings become sections, as their content is played once like any other.
 * @param {Element} scope
 * @returns {{repeatSigns: number, endings: number}}
 */
function removeRepeatSigns(scope) {
  let repeatSigns = 0;
  for (const measure of scope.querySelectorAll('measure')) {
    for (const side of ['left', 'right']) {
      if (!repeatBarlines.includes(measure.getAttribute(side))) continue;
      measure.removeAttribute(side);
      repeatSigns++;
    }
  }
  for (const barLine of Array.from(scope.querySelectorAll('barLine'))) {
    if (!repeatBarlines.includes(barLine.getAttribute('form'))) continue;
    removeElement(barLine);
    repeatSigns++;
  }
  const endings = Array.from(scope.querySelectorAll('ending'));
  for (const ending of endings) {
    const section = ending.ownerDocument.createElementNS(meiNs, 'section');
    for (const name of sectionAttributes) {
      if (ending.hasAttribute(name)) section.setAttribute(name, ending.getAttribute(name));
    }
    while (ending.firstChild) section.appendChild(ending.firstChild);
    ending.replaceWith(section);
  }
  return { repeatSigns, endings: endings.length };
} // removeRepeatSigns()

/**
 * Removes the directives that tell where to repeat from and where to stop: every
 * <repeatMark>, and each <dir> that says nothing but D.C., D.S., Fine, Coda and the
 * like, or shows a segno or coda sign.
 * @param {Element} scope
 * @returns {Object[]} {name, text, measure} of each one removed
 */
function removeJumpDirectives(scope) {
  const removed = [];
  for (const element of Array.from(scope.querySelectorAll('repeatMark, dir'))) {
    if (element.localName === 'dir' && !isJumpDirective(element)) continue;
    removed.push({
      name: element.localName,
      text:
        element.textContent.replace(jumpSigns, ' ').replace(/\s+/g, ' ').trim() ||
        element.querySelector('symbol')?.getAttribute('glyph.name') ||
        element.getAttribute('func') ||
        '',
      measure: measureNumber(element),
    });
    removeElement(element);
  }
  return removed;
} // removeJumpDirectives()

/**
 * Whether a <dir> tells nothing but where to repeat from or where to stop
 * @param {Element} dir
 * @returns {boolean}
 */
export function isJumpDirective(dir) {
  let text = dir.textContent;
  for (const symbol of dir.querySelectorAll('symbol')) {
    const glyph = symbol.getAttribute('glyph.name') || '';
    const num = parseInt((symbol.getAttribute('glyph.num') || '').replace(/^(U\+|#x)/i, ''), 16);
    if (/^(segno|coda|daCapo|dalSegno)/.test(glyph) || (num >= 0xe045 && num <= 0xe04b)) text += ' @';
  }
  const words = text
    .replace(jumpSigns, ' @ ')
    .toLowerCase()
    .replace(/[.,;:!()[\]'’*]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0 || !words.every((word) => jumpWords.has(word))) return false;
  return (
    words.some((word) => jumpKeyWords.includes(word)) ||
    words.some((word, i) => word === 'd' && ['c', 's'].includes(words[i + 1]))
  );
} // isJumpDirective()

/**
 * Looks after slurs, ties and other elements with @startid and @endid that lead
 * from one part into another: Verovio copies them with the part they are in, so
 * that a slur into the first ending is there again the second time, and the slur
 * into the second ending already the first time. Such an element is pointed to the
 * copy of the note that is played next (or was played last); when another pass of
 * its own part lies between, it belongs to that pass and is removed here.
 * Works by measures in the order played, whatever the depth of the copied parts.
 * @param {Element} scope
 * @param {Object} ids see indexIds()
 * @returns {Object[]} {id, name, measure, action: 'adjusted'|'removed'} of each element changed
 */
function adjustSpanners(scope, ids) {
  const changed = [];
  const idOf = (element, attribute = 'xml:id') => (element?.getAttribute(attribute) || '').replace(/^#/, '');
  // xml:id of the measure an element (by xml:id) is in, and its place in the order played
  const measureOf = (id) => idOf(ids.elements.get(id)?.closest('measure'));
  const at = (id) => ids.order.get(id);
  // whether another copy of a measure is played after `from` and before `to`
  const passBetween = (measure, from, to) => ids.copiesOf(measure).some((id) => at(id) > from && at(id) < to);
  for (const element of Array.from(scope.querySelectorAll('[startid][endid]'))) {
    const start = idOf(element, 'startid');
    const end = idOf(element, 'endid');
    // only what Verovio has copied (at one end or the other) can be out of place
    if (ids.copiesOf(start).length < 2 && ids.copiesOf(end).length < 2) continue;
    const startMeasure = measureOf(start);
    const endMeasure = measureOf(end);
    if (!startMeasure || !endMeasure || startMeasure === endMeasure) continue;
    const inOrder =
      at(startMeasure) < at(endMeasure) &&
      !passBetween(startMeasure, at(startMeasure), at(endMeasure)) &&
      !passBetween(endMeasure, at(startMeasure), at(endMeasure));
    if (inOrder) continue;
    // the end in the measure of the element stays; the other one is looked for
    const own = idOf(element.closest('measure'));
    let target;
    if (own === endMeasure && own !== startMeasure) {
      // the copy of the start played last before the end
      target = ids
        .copiesOf(start)
        .filter((id) => at(measureOf(id)) < at(endMeasure))
        .pop();
      if (target && passBetween(endMeasure, at(measureOf(target)), at(endMeasure))) target = null;
      if (target) element.setAttribute('startid', '#' + target);
    } else {
      // the copy of the end played next after the start
      target = ids.copiesOf(end).find((id) => at(measureOf(id)) > at(startMeasure));
      if (target && passBetween(startMeasure, at(startMeasure), at(measureOf(target)))) target = null;
      if (target) element.setAttribute('endid', '#' + target);
    }
    changed.push({
      id: idOf(element),
      name: element.localName,
      measure: measureNumber(element),
      action: target ? 'adjusted' : 'removed',
    });
    if (!target) removeElement(element);
  }
  return changed;
} // adjustSpanners()

/**
 * Links the ties that come into a measure from nowhere (@tstamp before the first
 * beat, @endid, no @startid), as they are encoded at the start of a second ending:
 * in the expanded encoding the measure before is the one played before, so the tie
 * starts at the note of the same pitch on the same staff there, and is moved to
 * that measure. A tie that already leads to the note makes it superfluous.
 * @param {Element} scope
 * @returns {Object[]} {id, name, measure, action: 'linked'|'removed'} of each tie changed
 */
function linkIncomingTies(scope) {
  const changed = [];
  const measures = Array.from(scope.querySelectorAll('measure'));
  const pitchOf = (note) => (note.getAttribute('pname') || '') + (note.getAttribute('oct') || '');
  for (const tie of Array.from(scope.querySelectorAll('tie[endid][tstamp]:not([startid])'))) {
    if (!(parseFloat(tie.getAttribute('tstamp')) < 1)) continue;
    const measure = tie.closest('measure');
    const end = scope.querySelector('[*|id="' + tie.getAttribute('endid').replace(/^#/, '') + '"]');
    const before = measures[measures.indexOf(measure) - 1];
    if (!measure || !before || end?.closest('measure') !== measure || !pitchOf(end)) continue;
    const entry = { id: tie.getAttribute('xml:id') || '', name: 'tie', measure: measureNumber(tie) };
    // already tied from the measure before
    const endid = tie.getAttribute('endid');
    if (Array.from(before.querySelectorAll('tie[startid]')).some((other) => other.getAttribute('endid') === endid)) {
      changed.push({ ...entry, action: 'removed' });
      removeElement(tie);
      continue;
    }
    const staff = end.closest('staff')?.getAttribute('n');
    const start = Array.from(before.querySelectorAll('note'))
      .filter((note) => note.closest('staff')?.getAttribute('n') === staff && pitchOf(note) === pitchOf(end))
      .pop();
    if (!start?.getAttribute('xml:id') || !before.lastElementChild) continue;
    tie.setAttribute('startid', '#' + start.getAttribute('xml:id'));
    tie.removeAttribute('tstamp');
    // to the end of the measure before, with the white space that sets it on its own line
    const space = tie.previousSibling;
    const nodes = space?.nodeType === Node.TEXT_NODE && !space.textContent.trim() ? [space, tie] : [tie];
    before.lastElementChild.after(...nodes);
    changed.push({ ...entry, action: 'linked', measure: before.getAttribute('n') || '' });
  }
  return changed;
} // linkIncomingTies()

/**
 * Links the ties that leave a measure for nowhere (@startid, @tstamp2 within the
 * measure, no @endid), as they are encoded at the end of a first ending: in the
 * expanded encoding the measure after is the one played next, so the tie ends at
 * the note of the same pitch on the same staff that opens a layer there. A tie to
 * a later note of its own measure is left alone.
 * @param {Element} scope
 * @returns {Object[]} {id, name, measure, action: 'linkedNext'} of each tie changed
 */
function linkOutgoingTies(scope) {
  const changed = [];
  const measures = Array.from(scope.querySelectorAll('measure'));
  const pitchOf = (note) => (note.getAttribute('pname') || '') + (note.getAttribute('oct') || '');
  const staffOf = (note) => note.closest('staff')?.getAttribute('n');
  const opensLayer = (note) => {
    const first = note.closest('layer')?.querySelector('note, chord, rest, space');
    return first === note || (first && first === note.closest('chord'));
  };
  for (const tie of Array.from(scope.querySelectorAll('tie[startid][tstamp2]:not([endid])'))) {
    if (!/^0m\s*\+/.test(tie.getAttribute('tstamp2'))) continue;
    const start = scope.querySelector('[*|id="' + tie.getAttribute('startid').replace(/^#/, '') + '"]');
    const measure = start?.closest('measure');
    const after = measures[measures.indexOf(measure) + 1];
    if (!measure || !after || !pitchOf(start)) continue;
    const samePitch = (note) => staffOf(note) === staffOf(start) && pitchOf(note) === pitchOf(start);
    // tied to a later note of its own measure
    const later = Array.from(measure.querySelectorAll('note')).filter(
      (note) =>
        note !== start && samePitch(note) && start.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING
    );
    if (later.length > 0) continue;
    const end = Array.from(after.querySelectorAll('note')).find((note) => samePitch(note) && opensLayer(note));
    if (!end?.getAttribute('xml:id')) continue;
    tie.setAttribute('endid', '#' + end.getAttribute('xml:id'));
    tie.removeAttribute('tstamp2');
    changed.push({
      id: tie.getAttribute('xml:id') || '',
      name: 'tie',
      measure: measureNumber(tie),
      action: 'linkedNext',
    });
  }
  return changed;
} // linkOutgoingTies()

// @n of the measure an element is in
function measureNumber(element) {
  return element.closest('measure')?.getAttribute('n') || '';
} // measureNumber()

// removes an element together with the white space that set it on a line of its own
function removeElement(element) {
  const before = element.previousSibling;
  const parent = element.parentElement;
  if (before?.nodeType === Node.TEXT_NODE && !before.textContent.trim()) before.remove();
  element.remove();
  // nothing left but the line break before the end tag
  if (parent && !parent.textContent.trim() && parent.children.length === 0) parent.textContent = '';
} // removeElement()
