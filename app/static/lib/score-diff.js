/**
 * Score diff: shows the differences between two versions of an encoding in the
 * notation, with what has been added in green and what has been deleted in red, as
 * in the unified display of a diff.
 *
 * Both versions go into one encoding, which Verovio renders once: the new version,
 * with what the old one had and the new one has not added to it.
 *  - Within a measure with few changes, the old notes (rests, chords) go into an
 *    extra "ghost" layer of their staff, at their position in time, with spaces for
 *    everything else of the old layer. After rendering, they are moved behind the
 *    new notes of the same time, so that the old shows where it differs from the new.
 *    A beam with an old note is kept as a whole, to be drawn as it was. A note that
 *    differs in its accidental only is not shown twice: only the accidentals are.
 *    Deleted control elements are added again.
 *  - A measure with substantial changes is shown twice, the old one before the new.
 *  - Measures that exist in one version only are shown once.
 * The colours are not part of the encoding: they are given to the elements of the
 * SVG by their ids, after rendering (decorateScoreDiff()).
 *
 * The two versions are expected to share their xml:ids: elements are matched by
 * them, measures first, then staves and layers by @n, then the content of a layer.
 *
 * This module does not depend on the rest of the application.
 */

export const scoreDiffPrefix = 'mfdiff-'; // xml:ids of all elements of the old version
const TEMP_PREFIX = scoreDiffPrefix + 't'; // xml:ids given to elements that have none
const MEI_NS = 'http://www.music-encoding.org/ns/mei';
const XML_NS = 'http://www.w3.org/XML/1998/namespace';

// @type values, which Verovio hands on as classes of the SVG elements
const TYPE_OLD_MEASURE = 'mfdiff-del'; // an old measure: the first of a pair, or a deleted one
const TYPE_NEW_MEASURE = 'mfdiff-add'; // a new measure: the second of a pair, or an added one
const TYPE_WHOLE = 'mfdiff-all'; // a measure that exists in one version only
const TYPE_GHOST = 'mfdiff-ghost'; // a layer with old notes
// classes given to the SVG elements
const CLASS_ADDED = 'mfdiff-added';
const CLASS_DELETED = 'mfdiff-deleted';
const CLASS_HIDDEN = 'mfdiff-hidden';
const CLASS_ADDED_BEAM = 'mfdiff-added-beam'; // a beam of which the notes have changed
const CLASS_DELETED_BEAM = 'mfdiff-deleted-beam';
const CLASS_DELETED_STEM = 'mfdiff-deleted-stem'; // an old chord of which notes are shown

// A measure is shown twice, rather than with ghost layers, if at least PAIR_MIN of
// its old notes have changed, and these are more than PAIR_RATIO of all it had
const PAIR_MIN = 4;
const PAIR_RATIO = 0.5;

const CONTAINERS = new Set(['beam', 'tuplet']); // their content is compared one by one
// content of a layer that cannot be shown in a ghost layer
const UNSUPPORTED = new Set([
  ...['app', 'lem', 'rdg', 'choice', 'subst', 'add', 'del', 'supplied', 'unclear', 'corr', 'sic', 'orig', 'reg'],
  ...['damage', 'restore', 'expan', 'abbr', 'handShift', 'ligature', 'halfmRpt', 'beatRpt'],
]);
const MEASURE_FILLING = new Set(['mRest', 'mSpace', 'multiRest', 'mRpt', 'mRpt2', 'multiRpt']);
const WITH_DURATION = new Set(['note', 'chord', 'rest', 'space']);
const TREMOLOS = new Set(['bTrem', 'fTrem']);
const REFERENCES = ['startid', 'endid', 'plist'];
const ACCIDENTAL = new Set(['accid', 'accid.ges']); // attributes of a note
// attributes that draw something at a note, which an old note that is not shown must not have
const ATTACHED = ['accid', 'artic', 'tie', 'slur', 'fermata', 'lv', 'ornam', 'syl', 'tuplet'];

// ############################################################################
// state: the version to compare with, and the last result
// ############################################################################

let base = null; // { mei, doc, measures: Map, context, ids }
let last = null; // result of the last buildScoreDiff()

/**
 * Sets the version the encoding is compared with, which switches the score diff on,
 * or switches it off
 * @param {string|null} mei
 * @returns {boolean} whether the score diff is on
 */
export function setScoreDiffBase(mei) {
  base = null;
  last = null;
  if (typeof mei !== 'string') return false;
  const doc = new DOMParser().parseFromString(mei, 'text/xml');
  if (doc.querySelector('parsererror')) {
    console.warn('score diff: the version to compare with is not well-formed');
    return false;
  }
  base = { mei, doc };
  return true;
} // setScoreDiffBase()

/**
 * @returns {boolean} whether there is a version to compare with
 */
export function isScoreDiffActive() {
  return !!base;
} // isScoreDiffActive()

/**
 * @returns {Object|null} what the last encoding given to scoreDiffMei() had changed:
 * { changedMeasures, pairedMeasures, addedMeasures, deletedMeasures, notShown, otherChanges }
 */
export function scoreDiffStats() {
  return last ? last.stats : null;
} // scoreDiffStats()

/**
 * @param {string} mei the current encoding
 * @returns {string} the encoding to render instead, with the differences to the
 * version set with setScoreDiffBase(); the encoding as it is, if there is no such
 * version or it cannot be compared with
 */
export function scoreDiffMei(mei) {
  if (!base) return mei;
  last = null;
  try {
    const doc = new DOMParser().parseFromString(mei, 'text/xml');
    if (doc.querySelector('parsererror')) return mei;
    last = buildScoreDiff(base, doc);
    return last.mei;
  } catch (err) {
    console.warn('score diff: could not compare the two versions', err);
    last = null;
    return mei;
  }
} // scoreDiffMei()

// ############################################################################
// helpers
// ############################################################################

const getId = (el) => el.getAttribute('xml:id');
const setId = (el, id) => el.setAttributeNS(XML_NS, 'xml:id', id);
const elementChildren = (el) => Array.from(el.children);
const noHash = (ref) => (ref.startsWith('#') ? ref.substring(1) : ref);

/**
 * @param {Element} el
 * @param {boolean} withId
 * @param {Set<string>} without names of attributes to leave out
 * @returns {string} name and attributes of an element, in a fixed order
 */
function ownSignature(el, withId = true, without = null) {
  const attributes = [];
  for (const attribute of el.attributes) {
    if (!withId && attribute.name === 'xml:id') continue;
    if (without && without.has(attribute.name)) continue;
    attributes.push(attribute.name + '="' + attribute.value + '"');
  }
  attributes.sort();
  return el.localName + ' ' + attributes.join(' ');
} // ownSignature()

const canonCache = new WeakMap();

/**
 * @param {Element} el
 * @returns {string} what two elements have in common if they are the same but for
 * the order of their attributes, white space between elements, and comments
 */
function canon(el) {
  let text = canonCache.get(el);
  if (text !== undefined) return text;
  text = '<' + ownSignature(el) + '>';
  for (const node of el.childNodes) {
    if (node.nodeType === 1) text += canon(node);
    else if (node.nodeType === 3 || node.nodeType === 4) text += node.nodeValue.trim();
  }
  text += '</>';
  canonCache.set(el, text);
  return text;
} // canon()

/**
 * @returns {string} like canon(), of everything outside the measures
 */
function canonOutside(el) {
  if (el.localName === 'measure') return '<measure/>';
  let text = '<' + ownSignature(el) + '>';
  for (const node of el.childNodes) {
    if (node.nodeType === 1) text += canonOutside(node);
    else if (node.nodeType === 3 || node.nodeType === 4) text += node.nodeValue.trim();
  }
  return text + '</>';
} // canonOutside()

/**
 * @returns {Map<string, Element>} the measures of an encoding by what they are
 * matched with: their xml:id, or else their @n and how often it has occurred
 */
function measuresByKey(doc) {
  const map = new Map();
  const seen = new Map();
  doc.querySelectorAll('measure').forEach((measure) => {
    const id = getId(measure);
    let key;
    if (id) key = '#' + id;
    else {
      const n = measure.getAttribute('n') || '';
      const count = (seen.get(n) || 0) + 1;
      seen.set(n, count);
      key = 'n' + n + '/' + count;
    }
    if (!map.has(key)) map.set(key, measure);
  });
  return map;
} // measuresByKey()

/**
 * @returns {Map<string, Element>} elements by their @n, or their position if they have none
 */
function byN(elements) {
  const map = new Map();
  elements.forEach((el, i) => {
    const key = el.getAttribute('n') || 'i' + i;
    if (!map.has(key)) map.set(key, el);
  });
  return map;
} // byN()

/**
 * Longest common subsequence
 * @param {Array<string>} a
 * @param {Array<string>} b
 * @returns {Array<Array<number>>} pairs of indices [i, j] with a[i] === b[j]
 */
function lcs(a, b) {
  const n = a.length;
  const m = b.length;
  const table = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const pairs = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) pairs.push([i++, j++]);
    else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else j++;
  }
  return pairs;
} // lcs()

/**
 * @param {Element} layer
 * @returns {{events: Array<{el: Element, path: string, tuplets: string}>, unsupported: boolean}}
 * the content of a layer one by one, each with the beams and tuplets it is in (path),
 * and the tuplets alone
 */
function flatten(layer) {
  const events = [];
  let unsupported = false;
  const walk = (parent, path, tuplets) => {
    const counts = {};
    for (const el of parent.children) {
      const name = el.localName;
      if (UNSUPPORTED.has(name)) unsupported = true;
      else if (CONTAINERS.has(name)) {
        counts[name] = (counts[name] || 0) + 1;
        const step = '/' + (getId(el) || counts[name]) + '[' + ownSignature(el, false) + ']';
        walk(el, path + step, name === 'tuplet' ? tuplets + step : tuplets);
      } else events.push({ el, path, tuplets });
    }
  };
  walk(layer, '', '');
  return { events, unsupported };
} // flatten()

const isGrace = (el) => el.localName === 'graceGrp' || el.hasAttribute('grace');

/**
 * @returns {boolean} whether an old element that is gone can be shown in a ghost layer
 */
function isGhostable(el) {
  const name = el.localName;
  if (name === 'space' || name === 'mSpace') return true; // nothing to show
  if (WITH_DURATION.has(name)) return el.hasAttribute('dur') || isGrace(el);
  return name === 'graceGrp' || MEASURE_FILLING.has(name) || TREMOLOS.has(name);
} // isGhostable()

/**
 * @param {Element} el an element of the old layer that has not changed
 * @param {Document} doc
 * @returns {Element|null|false} what takes its place in a ghost layer: a space of
 * its duration, nothing, or false if there is no telling how long it is
 */
function placeholder(el, doc) {
  const name = el.localName;
  if (isGrace(el)) return null;
  let timed = null;
  if (WITH_DURATION.has(name)) timed = el;
  else if (TREMOLOS.has(name)) timed = el.querySelector('[dur]');
  else if (MEASURE_FILLING.has(name)) return doc.createElementNS(MEI_NS, 'mSpace');
  else return null; // clefs and the like
  if (!timed || !timed.hasAttribute('dur')) return false;
  const space = doc.createElementNS(MEI_NS, 'space');
  space.setAttribute('dur', timed.getAttribute('dur'));
  if (timed.hasAttribute('dots')) space.setAttribute('dots', timed.getAttribute('dots'));
  return space;
} // placeholder()

// ############################################################################
// time and pitch, for the stem directions
// ############################################################################

const DURATIONS = { maxima: 8, long: 4, breve: 2 };

/**
 * @returns {number|null} duration of an element, in whole notes
 */
function duration(el) {
  let timed = el;
  if (!el.hasAttribute('dur')) timed = el.querySelector('[dur]');
  if (!timed) return null;
  const dur = timed.getAttribute('dur');
  let value = DURATIONS[dur] || 1 / parseInt(dur);
  if (!isFinite(value)) return null;
  const dots = parseInt(timed.getAttribute('dots')) || 0;
  return value * (2 - 1 / Math.pow(2, dots));
} // duration()

/**
 * @param {Element} layer
 * @returns {Map<Element, Array<number>>|null} when the content of a layer begins and
 * ends, in whole notes from the beginning of the measure; null if that is unknown
 */
function timeline(layer) {
  const times = new Map();
  let time = 0;
  let known = true;
  const walk = (parent, factor) => {
    for (const el of parent.children) {
      const name = el.localName;
      if (name === 'tuplet') {
        const num = parseFloat(el.getAttribute('num')) || 3;
        const numbase = parseFloat(el.getAttribute('numbase')) || 2;
        walk(el, (factor * numbase) / num);
      } else if (name === 'beam') walk(el, factor);
      else if (MEASURE_FILLING.has(name)) times.set(el, [0, Infinity]);
      else {
        let length = 0;
        if (!isGrace(el) && (WITH_DURATION.has(name) || TREMOLOS.has(name))) {
          length = duration(el);
          if (length === null) {
            known = false;
            length = 0;
          }
        }
        times.set(el, [time, time + length * factor]);
        time += length * factor;
      }
    }
  };
  walk(layer, 1);
  return known ? times : null;
} // timeline()

/**
 * Reads the clefs, numbers of staff lines and the meter that are in effect at the
 * beginning of each measure
 * @param {Document} doc
 * @returns {Map<Element, {clefs: Object, lines: Object, meter: number}>}
 */
function readContext(doc) {
  const context = new Map();
  const clefs = {};
  const lines = {};
  let meter = 4;
  const count = (value) => {
    const sum = String(value)
      .split('+')
      .reduce((a, b) => a + (parseFloat(b) || 0), 0);
    return sum || meter;
  };
  const clefOf = (el, prefix = '') => ({
    shape: el.getAttribute(prefix + 'shape'),
    line: el.getAttribute(prefix + 'line'),
    dis: el.getAttribute(prefix + 'dis'),
    place: el.getAttribute(prefix + 'dis.place'),
  });
  const walk = (el) => {
    switch (el.localName) {
      case 'meiHead':
        return;
      case 'scoreDef':
        if (el.hasAttribute('meter.count')) meter = count(el.getAttribute('meter.count'));
        break;
      case 'staffDef': {
        const n = el.getAttribute('n');
        if (el.hasAttribute('clef.shape')) clefs[n] = clefOf(el, 'clef.');
        if (el.hasAttribute('lines')) lines[n] = parseInt(el.getAttribute('lines'));
        if (el.hasAttribute('meter.count')) meter = count(el.getAttribute('meter.count'));
        break;
      }
      case 'meterSig':
        if (el.hasAttribute('count')) meter = count(el.getAttribute('count'));
        break;
      case 'clef': {
        const n = el.closest('staffDef, staff')?.getAttribute('n');
        if (n && el.hasAttribute('shape')) clefs[n] = clefOf(el);
        break;
      }
      case 'measure':
        context.set(el, { clefs: { ...clefs }, lines: { ...lines }, meter });
        break;
    }
    for (const child of el.children) walk(child);
  };
  if (doc.documentElement) walk(doc.documentElement);
  return context;
} // readContext()

const CLEF_PITCH = { G: 32, F: 24, C: 28 }; // g4, f3, c4, in diatonic steps from c0
const CLEF_LINE = { G: 2, F: 4, C: 3 };

/**
 * @returns {number|null} position of a note on its staff: 0 for the bottom line, 1
 * for the space above it, and so on
 */
function staffPosition(note, clef) {
  const loc = note.getAttribute('loc');
  if (loc !== null && loc !== '' && !isNaN(parseInt(loc))) return parseInt(loc);
  const pname = note.getAttribute('pname');
  const oct = parseInt(note.getAttribute('oct'));
  const shape = clef?.shape || 'G';
  if (!pname || isNaN(oct) || !(shape in CLEF_PITCH)) return null;
  let clefPitch = CLEF_PITCH[shape];
  const dis = parseInt(clef?.dis) || 0;
  if (dis) clefPitch += (clef.place === 'above' ? 1 : -1) * (dis === 22 ? 21 : dis === 15 ? 14 : 7);
  const line = parseInt(clef?.line) || CLEF_LINE[shape];
  return 2 * (line - 1) + oct * 7 + 'cdefgab'.indexOf(pname) - clefPitch;
} // staffPosition()

/**
 * @param {Array<Element>} units notes and chords that share a stem direction
 * @param {Object} clef
 * @param {number} lines of the staff
 * @returns {string} 'up', 'down', or '' if unknown
 */
function stemDirection(units, clef, lines) {
  let top = -Infinity;
  let bottom = Infinity;
  units.forEach((unit) => {
    const notes = unit.localName === 'chord' ? Array.from(unit.querySelectorAll('note')) : [unit];
    notes.forEach((note) => {
      const position = staffPosition(note, clef);
      if (position === null) return;
      top = Math.max(top, position);
      bottom = Math.min(bottom, position);
    });
  });
  if (top === -Infinity) return '';
  const middle = (lines || 5) - 1;
  return top - middle >= middle - bottom ? 'down' : 'up';
} // stemDirection()

/**
 * @param {Element} layer
 * @returns {Array<Array<Element>>} the notes and chords of a layer in groups that
 * share a stem direction: those of a beam, or single ones
 */
function stemGroups(layer) {
  const groups = new Map();
  layer.querySelectorAll('note, chord').forEach((el) => {
    if (el.localName === 'note' && el.parentElement.closest('chord')) return;
    if (isGrace(el) || el.parentElement.closest('graceGrp')) return;
    const key = el.parentElement.closest('beam') || el;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(el);
  });
  return Array.from(groups.values());
} // stemGroups()

/**
 * @returns {Object} the clef in effect at an element of a layer
 */
function clefAt(el, layer, measureClef) {
  let clef = measureClef;
  for (const candidate of layer.querySelectorAll('clef')) {
    if (!(candidate.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
    if (candidate.hasAttribute('shape')) {
      clef = {
        shape: candidate.getAttribute('shape'),
        line: candidate.getAttribute('line'),
        dis: candidate.getAttribute('dis'),
        place: candidate.getAttribute('dis.place'),
      };
    }
  }
  return clef;
} // clefAt()

const hasVoice = (layer) => !!layer.querySelector('note, chord');

/**
 * Keeps a rest where it is in a staff with one voice: Verovio would move it out of
 * the way of what sounds together with it in another layer
 * @param {Element} rest
 * @param {number} lines of the staff
 */
function pinRest(rest, lines) {
  if (rest.hasAttribute('loc') || rest.hasAttribute('ploc') || isGrace(rest)) return;
  const middle = (lines || 5) - 1;
  const hangs = rest.localName === 'mRest' || rest.getAttribute('dur') === '1';
  rest.setAttribute('loc', String(hangs ? middle + 2 : middle));
} // pinRest()

// ############################################################################
// comparing
// ############################################################################

/**
 * Compares two versions of an element of a layer that have the same xml:id
 * @returns {Object|null} null if all of the old element is to be shown; otherwise
 * what has been added, deleted or changed of it: { green: new children, red: old
 * children, greenAccid: new notes and redAccid: old notes of which the accidental (an
 * attribute) is concerned, notes: whether notes of a chord are among them }
 */
function diffEvent(oldEl, newEl) {
  const name = oldEl.localName;
  if (name !== newEl.localName || !['note', 'chord', 'rest'].includes(name)) return null;
  const without = name === 'note' ? ACCIDENTAL : null;
  if (ownSignature(oldEl, true, without) !== ownSignature(newEl, true, without)) return null;
  const parts = { green: [], red: [], greenAccid: [], redAccid: [], notes: false };
  if (name === 'note') {
    const oldAccid = oldEl.getAttribute('accid');
    const newAccid = newEl.getAttribute('accid');
    if (oldAccid !== newAccid) {
      if (oldAccid) parts.redAccid.push(oldEl);
      if (newAccid) parts.greenAccid.push(newEl);
    } else if (oldEl.getAttribute('accid.ges') !== newEl.getAttribute('accid.ges')) {
      parts.green.push(newEl); // sounds differently, looks the same
    }
  }
  const isChordNote = (el) => name === 'chord' && el.localName === 'note';
  const key = (el) => (getId(el) ? '#' + getId(el) : canon(el));
  const oldChildren = new Map(elementChildren(oldEl).map((el) => [key(el), el]));
  const seen = new Set();
  elementChildren(newEl).forEach((child) => {
    const k = key(child);
    const old = oldChildren.get(k);
    seen.add(k);
    if (!old) {
      parts.green.push(child);
      if (isChordNote(child)) parts.notes = true;
    } else if (canon(old) !== canon(child)) {
      const inner = isChordNote(child) ? diffEvent(old, child) : null;
      if (inner) {
        ['green', 'red', 'greenAccid', 'redAccid'].forEach((list) => parts[list].push(...inner[list]));
      } else {
        parts.green.push(child);
        parts.red.push(old);
        if (isChordNote(child)) parts.notes = true;
      }
    }
  });
  oldChildren.forEach((old, k) => {
    if (seen.has(k)) return;
    parts.red.push(old);
    if (isChordNote(old)) parts.notes = true;
  });
  if (!parts.green.length && !parts.red.length && !parts.greenAccid.length && !parts.redAccid.length) {
    return null; // the text has changed, or the order
  }
  return parts;
} // diffEvent()

/**
 * Compares two versions of a layer
 * @returns {Object} { ghosts: Map of the old elements to show, each with { whole:
 * whether all of it is shown, red and redAccid: what is shown of it otherwise (cf.
 * diffEvent()), notes: whether notes of a chord are among that, counterpart: the new
 * element, if there is one }, green: Array of new elements, greenAccid: Array of new
 * notes with a new accidental, greenBeams and redBeams: Sets of beams of which the
 * notes have changed, ghostCount, oldCount, unsupported }
 */
function diffLayer(oldLayer, newLayer) {
  const result = { oldLayer, newLayer, ghosts: new Map(), green: [], greenAccid: [], ghostCount: 0, oldCount: 0 };
  result.greenBeams = new Set();
  result.redBeams = new Set();
  result.unsupported = false;
  const addBeams = (beams, el) => {
    for (let beam = el.parentElement.closest('beam'); beam; beam = beam.parentElement.closest('beam')) beams.add(beam);
  };
  const oldFlat = flatten(oldLayer);
  const newFlat = flatten(newLayer);
  result.oldCount = oldFlat.events.length;
  if (canon(oldLayer) === canon(newLayer)) return result;
  if (oldFlat.unsupported || newFlat.unsupported) {
    result.unsupported = true;
    return result;
  }
  const key = (event) => (getId(event.el) ? '#' + getId(event.el) : canon(event.el) + '@' + event.path);
  const pairs = lcs(oldFlat.events.map(key), newFlat.events.map(key));
  const oldMatched = new Set();
  const newMatched = new Set();
  const wholeGhost = (el, counterpart = null) => {
    const name = el.localName;
    if (name === 'space' || name === 'mSpace') return;
    if (!isGhostable(el)) {
      // a clef or the like that is gone or has changed: nothing to show for it in
      // a ghost layer, and what follows it may read differently
      result.unsupported = true;
      return;
    }
    result.ghosts.set(el, { whole: true, red: [], redAccid: [], counterpart });
    result.ghostCount++;
    addBeams(result.redBeams, el);
  };
  pairs.forEach(([i, j]) => {
    oldMatched.add(i);
    newMatched.add(j);
    const oldEvent = oldFlat.events[i];
    const newEvent = newFlat.events[j];
    if (canon(oldEvent.el) === canon(newEvent.el) && oldEvent.path === newEvent.path) return;
    if (canon(oldEvent.el) === canon(newEvent.el) && oldEvent.tuplets === newEvent.tuplets) {
      // beamed differently: the old beams are not shown
      result.green.push(newEvent.el);
      addBeams(result.greenBeams, newEvent.el);
      return;
    }
    const parts = oldEvent.path === newEvent.path ? diffEvent(oldEvent.el, newEvent.el) : null;
    if (!parts) {
      result.green.push(newEvent.el);
      addBeams(result.greenBeams, newEvent.el);
      wholeGhost(oldEvent.el, newEvent.el);
      return;
    }
    result.green.push(...parts.green);
    result.greenAccid.push(...parts.greenAccid);
    if (parts.notes) addBeams(result.greenBeams, newEvent.el);
    if (!parts.red.length && !parts.redAccid.length) return; // something has been added only
    const { red, redAccid, notes } = parts;
    result.ghosts.set(oldEvent.el, { whole: false, red, redAccid, notes, counterpart: newEvent.el });
    if (notes) {
      result.ghostCount++;
      addBeams(result.redBeams, oldEvent.el);
    }
  });
  oldFlat.events.forEach((event, i) => {
    if (!oldMatched.has(i)) wholeGhost(event.el);
  });
  newFlat.events.forEach((event, j) => {
    if (newMatched.has(j)) return;
    result.green.push(event.el);
    addBeams(result.greenBeams, event.el);
  });
  // what stays of the old layer needs a duration, to keep the ghosts in their place
  if (result.ghosts.size) {
    const doc = oldLayer.ownerDocument;
    if (oldFlat.events.some((event) => !result.ghosts.has(event.el) && placeholder(event.el, doc) === false)) {
      result.unsupported = true;
    }
  }
  return result;
} // diffLayer()

/**
 * Compares two versions of a measure
 * @returns {Object} what to do with it, cf. applyGhosts() and applyPair()
 */
function diffMeasure(oldMeasure, newMeasure) {
  const plan = {
    oldMeasure,
    newMeasure,
    staves: [], // { newStaff, layers: [results of diffLayer()], oldLayers: [layers that are gone] }
    oldStaves: [], // staves that are gone
    green: [],
    greenAccid: [], // new notes with a new accidental
    greenBeams: [], // new beams of which the notes have changed
    oldControls: [], // control elements that are gone or have changed
    ghostCount: 0,
    oldCount: 0,
    unsupported: false,
  };
  const isStaff = (el) => el.localName === 'staff';
  const oldStaves = byN(elementChildren(oldMeasure).filter(isStaff));
  const newStaves = byN(elementChildren(newMeasure).filter(isStaff));
  const isLayer = (el) => el.localName === 'layer';
  newStaves.forEach((newStaff, n) => {
    const oldStaff = oldStaves.get(n);
    const newLayers = byN(elementChildren(newStaff).filter(isLayer));
    if (!oldStaff) {
      plan.green.push(...newLayers.values());
      return;
    }
    if (canon(oldStaff) === canon(newStaff)) {
      oldStaff.querySelectorAll('layer').forEach((layer) => (plan.oldCount += flatten(layer).events.length));
      return;
    }
    const staffPlan = { oldStaff, newStaff, layers: [], oldLayers: [] };
    const oldLayers = byN(elementChildren(oldStaff).filter(isLayer));
    newLayers.forEach((newLayer, layerN) => {
      const oldLayer = oldLayers.get(layerN);
      if (!oldLayer) {
        plan.green.push(newLayer);
        return;
      }
      const result = diffLayer(oldLayer, newLayer);
      staffPlan.layers.push(result);
      plan.green.push(...result.green);
      plan.greenAccid.push(...result.greenAccid);
      plan.greenBeams.push(...result.greenBeams);
      plan.ghostCount += result.ghostCount;
      plan.oldCount += result.oldCount;
      if (result.unsupported) plan.unsupported = true;
    });
    oldLayers.forEach((oldLayer, layerN) => {
      if (newLayers.has(layerN)) return;
      const flat = flatten(oldLayer);
      if (flat.unsupported) plan.unsupported = true;
      staffPlan.oldLayers.push(oldLayer);
      plan.ghostCount += flat.events.length;
      plan.oldCount += flat.events.length;
    });
    plan.staves.push(staffPlan);
  });
  oldStaves.forEach((oldStaff, n) => {
    if (!newStaves.has(n)) plan.oldStaves.push(oldStaff);
  });

  // control elements: whatever is in the measure but its staves
  const key = (el) => (getId(el) ? '#' + getId(el) : canon(el));
  const oldControls = new Map(
    elementChildren(oldMeasure)
      .filter((el) => !isStaff(el))
      .map((el) => [key(el), el])
  );
  const seen = new Set();
  elementChildren(newMeasure)
    .filter((el) => !isStaff(el))
    .forEach((control) => {
      const k = key(control);
      const old = oldControls.get(k);
      seen.add(k);
      if (!old) plan.green.push(control);
      else if (canon(old) !== canon(control)) {
        plan.green.push(control);
        plan.oldControls.push(old);
      }
    });
  oldControls.forEach((old, k) => {
    if (!seen.has(k)) plan.oldControls.push(old);
  });
  plan.pair =
    plan.unsupported || (plan.ghostCount >= PAIR_MIN && plan.ghostCount > PAIR_RATIO * Math.max(1, plan.oldCount));
  return plan;
} // diffMeasure()

// ############################################################################
// building the encoding with both versions
// ############################################################################

/**
 * @param {{doc: Document}} oldVersion as of setScoreDiffBase(); what is read of the
 * old version is kept in it, for the next time
 * @param {Document} doc the new version, which is changed to contain both
 * @returns {Object} { mei, added: Set, deleted: Set, hidden: Set, addedBeams: Set,
 * deletedBeams: Set, deletedStems: Set, stems: Map, align: Map, stats } with the encoding and the
 * xml:ids of what is to be shown as added, deleted or not at all, cf. decorateScoreDiff()
 */
export function buildScoreDiff(oldVersion, doc) {
  const oldDoc = oldVersion.doc;
  const result = {
    mei: '',
    added: new Set(),
    deleted: new Set(),
    hidden: new Set(),
    addedBeams: new Set(),
    deletedBeams: new Set(),
    deletedStems: new Set(),
    // old notes and chords which Verovio draws without their stems, each with the
    // direction of its stem, or '' if its beam tells
    stems: new Map(),
    align: new Map(), // xml:ids of old elements, each with the new one it is moved behind
    stats: { changedMeasures: 0, pairedMeasures: 0, addedMeasures: 0, deletedMeasures: 0, notShown: 0 },
  };
  if (!oldVersion.measures) oldVersion.measures = measuresByKey(oldDoc);
  if (!oldVersion.outside) oldVersion.outside = canonOutside(oldDoc.documentElement);
  result.stats.otherChanges = oldVersion.outside !== canonOutside(doc.documentElement);
  const oldMeasures = oldVersion.measures;
  const newMeasures = measuresByKey(doc);

  // read once, and only if needed
  const lazy = (read) => {
    let value;
    return () => (value === undefined ? (value = read()) : value);
  };
  const allIds = (document) => {
    const ids = new Map();
    document.querySelectorAll('*').forEach((el) => {
      const id = getId(el);
      if (id) ids.set(id, el);
    });
    return ids;
  };
  const oldContext = () => oldVersion.context || (oldVersion.context = readContext(oldDoc));
  const oldIds = () => oldVersion.ids || (oldVersion.ids = allIds(oldDoc));
  const newContext = lazy(() => readContext(doc));
  const newIds = lazy(() => allIds(doc)); // of the new version, before anything is added to it
  const newTies = lazy(() => Array.from(doc.querySelectorAll('tie[endid]')));

  const oldIdsUsed = new Set(); // xml:ids of the old elements that have been added
  const unresolved = []; // old elements that refer to elements outside of what has been added with them
  let tempCount = 0;
  const idOf = (el) => {
    let id = getId(el);
    if (!id) {
      id = TEMP_PREFIX + ++tempCount;
      setId(el, id);
    }
    return id;
  };
  const addType = (el, type) => el.setAttribute('type', ((el.getAttribute('type') || '') + ' ' + type).trim());

  /**
   * Copies an element of the old version for the new one, with other xml:ids
   * @returns {{copy: Element, copies: Map<Element, Element>}} the copy, and the
   * copies of all elements by their originals
   */
  const copyOld = (el) => {
    const copy = doc.importNode(el, true);
    const copies = new Map([[el, copy]]);
    const originals = el.querySelectorAll('*');
    const copied = copy.querySelectorAll('*');
    originals.forEach((original, i) => copies.set(original, copied[i]));
    const local = new Set();
    copies.forEach((c) => {
      const id = getId(c);
      if (!id) return;
      local.add(id);
      setId(c, scoreDiffPrefix + id);
      oldIdsUsed.add(scoreDiffPrefix + id);
    });
    // references within the copy follow it; all others are looked at in the end
    copies.forEach((c) => {
      let outside = false;
      REFERENCES.forEach((name) => {
        if (!c.hasAttribute(name)) return;
        const value = c
          .getAttribute(name)
          .trim()
          .split(/\s+/)
          .map((ref) => {
            if (local.has(noHash(ref))) return '#' + scoreDiffPrefix + noHash(ref);
            outside = true;
            return ref;
          })
          .join(' ');
        c.setAttribute(name, value);
      });
      if (outside) unresolved.push(c);
    });
    return { copy, copies };
  }; // copyOld()

  /**
   * Makes the accidental of a note, an attribute, an element of its own, which can
   * be shown in a colour
   * @returns {Element} that element
   */
  const accidToChild = (note) => {
    const accid = doc.createElementNS(MEI_NS, 'accid');
    accid.setAttribute('accid', note.getAttribute('accid'));
    note.removeAttribute('accid');
    note.appendChild(accid);
    idOf(accid);
    return accid;
  }; // accidToChild()

  /**
   * Takes from an old element that is not shown what would be drawn at it, or move
   * what is drawn at the new one: accidentals, articulations, lyrics...
   * @param {Element} el
   * @param {Set<Element>} keep what is shown of it
   */
  const strip = (el, keep) => {
    ATTACHED.forEach((name) => el.removeAttribute(name));
    elementChildren(el).forEach((child) => {
      if (keep.has(child)) return;
      if (child.localName === 'note') strip(child, keep);
      else if (!Array.from(keep).some((kept) => child.contains(kept))) child.remove();
    });
  }; // strip()

  const round = (time) => Math.round(time * 1e6);
  /**
   * @returns {Map<number, Element>} the notes, chords and rests of a layer by when they begin
   */
  const onsets = (layer) => {
    const map = new Map();
    const times = timeline(layer);
    if (!times) return map;
    times.forEach(([start, end], el) => {
      if (end > start && ['note', 'chord', 'rest'].includes(el.localName) && !map.has(round(start)))
        map.set(round(start), el);
    });
    return map;
  }; // onsets()

  const staffOf = (el) => el?.closest('staff')?.getAttribute('n') || '1';
  const beyondMeasure = (measure, context) => '0m+' + ((context.get(measure)?.meter || 4) + 1);

  /**
   * Shows what a measure has lost with ghost layers, and in red
   */
  const applyGhosts = (plan) => {
    const oldState = oldContext().get(plan.oldMeasure) || { clefs: {}, lines: {} };
    const newState = newContext().get(plan.newMeasure) || { clefs: {}, lines: {} };
    plan.staves.forEach((staffPlan) => {
      const { oldStaff, newStaff } = staffPlan;
      const staffN = newStaff.getAttribute('n') || '1';
      const voices = elementChildren(newStaff).filter((el) => el.localName === 'layer' && hasVoice(el));
      const oldVoices = elementChildren(oldStaff).filter((el) => el.localName === 'layer' && hasVoice(el));
      let layerN = Math.max(0, ...elementChildren(newStaff).map((el) => parseInt(el.getAttribute('n')) || 0));
      const ghostSpans = []; // when the ghosts sound

      const addGhostLayer = (oldLayer, ghosts, newLayer = null) => {
        const { copy, copies } = copyOld(oldLayer);
        const times = timeline(oldLayer);
        const events = flatten(oldLayer).events;
        const ghostOf = (el) => (ghosts ? ghosts.get(el) : { whole: true, red: [], redAccid: [] });
        const beamsOf = (el) => {
          const beams = [];
          for (let beam = el.parentElement.closest('beam'); beam; beam = beam.parentElement.closest('beam'))
            beams.push(beam);
          return beams;
        };
        // a beam with an old note is kept as a whole, to be drawn as it was; it is
        // shown if its notes are (and not if it is an accidental only, or the like)
        const keptBeams = new Set();
        const shownBeams = new Set();
        events.forEach(({ el }) => {
          const ghost = ghostOf(el);
          if (!ghost) return;
          beamsOf(el).forEach((beam) => {
            keptBeams.add(beam);
            if (ghost.whole || ghost.notes) shownBeams.add(beam);
          });
        });
        // where the old elements go: behind the new one of the same xml:id, or else
        // the one that begins at the same time
        const newOnsets = [newLayer, ...voices].filter(Boolean).map(onsets);
        const align = (el, c) => {
          const id = getId(el);
          let anchor = id ? newIds().get(id) : null;
          if (anchor && (!newStaff.contains(anchor) || !['note', 'chord', 'rest'].includes(anchor.localName)))
            anchor = null;
          if (!anchor && times?.has(el)) {
            const start = round(times.get(el)[0]);
            anchor = newOnsets.find((map) => map.has(start))?.get(start);
          }
          if (anchor) result.align.set(idOf(c), idOf(anchor));
        };
        const whole = new Set(); // copies that are shown as they were
        const withStem = new Set(); // copies of which the stem is shown
        events.forEach(({ el }) => {
          const ghost = ghostOf(el);
          const c = copies.get(el);
          if (!ghost && !beamsOf(el).some((beam) => keptBeams.has(beam))) {
            const space = placeholder(el, doc);
            if (space) c.replaceWith(space);
            else c.remove();
            return;
          }
          if (times?.has(el)) ghostSpans.push(times.get(el));
          else ghostSpans.push([0, Infinity]);
          if (['note', 'chord', 'rest'].includes(el.localName) && !isGrace(el)) align(el, c);
          if (!ghost) {
            // of a beam that is kept: takes its place, unseen
            strip(c, new Set());
            result.hidden.add(idOf(c));
          } else if (ghost.whole) {
            // the lyrics the new note still has are not shown twice
            if (ghost.counterpart) {
              const kept = new Set(elementChildren(ghost.counterpart).map(canon));
              elementChildren(el).forEach((child) => {
                if (child.localName === 'verse' && kept.has(canon(child))) copies.get(child).remove();
              });
            }
            whole.add(c);
            withStem.add(c);
            result.deleted.add(idOf(c));
          } else {
            // the same as the new one, but for some of its notes (a chord) or for
            // what is attached to it: only these are shown
            const keep = new Set(ghost.red.map((child) => copies.get(child)));
            ghost.redAccid.forEach((note) => {
              keep.add(accidToChild(copies.get(note)));
            });
            strip(c, keep);
            keep.forEach((child) => result.deleted.add(idOf(child)));
            result.hidden.add(idOf(c));
            if (ghost.notes) {
              result.deletedStems.add(idOf(c));
              withStem.add(c);
            }
          }
        });
        const originals = new Map(Array.from(copies, ([original, c]) => [c, original]));
        Array.from(copy.querySelectorAll('beam')).forEach((beam) => {
          const original = originals.get(beam);
          if (!keptBeams.has(original)) beam.replaceWith(...beam.childNodes);
          else if (shownBeams.has(original)) result.deletedBeams.add(idOf(beam));
          else result.hidden.add(idOf(beam));
        });
        // Verovio would move the beam of the new notes out of the way of the stems
        // of the old ones: these are not drawn, but added after rendering
        copy.querySelectorAll('beam note, beam chord').forEach((el) => {
          if (el.parentElement.closest('chord') || isGrace(el) || el.parentElement.closest('graceGrp')) return;
          el.setAttribute('stem.visible', 'false');
          if (withStem.has(el)) result.stems.set(idOf(el), '');
        });
        // tuplets keep the time, unseen, unless all they hold is shown
        copy.querySelectorAll('tuplet').forEach((tuplet) => {
          const content = Array.from(tuplet.querySelectorAll('note, chord, rest, space'));
          if (content.every((el) => whole.has(el) || el.parentElement.closest('chord'))) return;
          tuplet.setAttribute('num.visible', 'false');
          tuplet.setAttribute('bracket.visible', 'false');
        });
        // Verovio would turn the stems of notes that sound together in two layers
        // away from each other: the ghosts say where theirs go
        const voiceIndex = oldVoices.indexOf(oldLayer);
        stemGroups(copy).forEach((group) => {
          if (group.some((el) => el.hasAttribute('stem.dir'))) return;
          let direction;
          if (oldVoices.length > 1) direction = voiceIndex === 0 ? 'up' : 'down';
          else direction = stemDirection(group, clefAt(group[0], copy, oldState.clefs[staffN]), oldState.lines[staffN]);
          if (direction) group.forEach((el) => el.setAttribute('stem.dir', direction));
        });
        // so are the stems of the old notes without beams or flags
        withStem.forEach((el) => {
          const direction = el.getAttribute('stem.dir');
          if (!copy.contains(el) || el.parentElement.closest('beam') || isGrace(el)) return;
          if (!['note', 'chord'].includes(el.localName) || !['2', '4'].includes(el.getAttribute('dur'))) return;
          if (direction !== 'up' && direction !== 'down') return;
          el.setAttribute('stem.visible', 'false');
          result.stems.set(idOf(el), direction);
        });
        if (oldVoices.length <= 1)
          copy.querySelectorAll('rest, mRest').forEach((rest) => pinRest(rest, oldState.lines[staffN]));
        // only what is left of the old layer can be referred to
        copies.forEach((c) => {
          if (c !== copy && !copy.contains(c) && getId(c)) oldIdsUsed.delete(getId(c));
        });
        copy.setAttribute('n', String(++layerN));
        addType(copy, TYPE_GHOST);
        idOf(copy);
        newStaff.appendChild(copy);
        return copy;
      }; // addGhostLayer()

      staffPlan.layers.forEach((layerResult) => {
        if (layerResult.ghosts.size) addGhostLayer(layerResult.oldLayer, layerResult.ghosts, layerResult.newLayer);
      });
      staffPlan.oldLayers.forEach((oldLayer) => addGhostLayer(oldLayer, null));

      // ... and so do the new notes that sound together with a ghost, if they are
      // the only voice of their staff (with more voices, Verovio has set them already)
      if (ghostSpans.length && voices.length === 1) {
        const layer = voices[0];
        const times = timeline(layer);
        const together = (el) => {
          const span = times?.get(el);
          if (!span) return true;
          return ghostSpans.some(([start, end]) => span[0] < end && start < span[1] && span[1] > span[0]);
        };
        stemGroups(layer).forEach((group) => {
          if (group.some((el) => el.hasAttribute('stem.dir')) || !group.some(together)) return;
          const direction = stemDirection(
            group,
            clefAt(group[0], layer, newState.clefs[staffN]),
            newState.lines[staffN]
          );
          if (direction) group.forEach((el) => el.setAttribute('stem.dir', direction));
        });
        layer.querySelectorAll('rest').forEach((rest) => {
          if (together(rest)) pinRest(rest, newState.lines[staffN]);
        });
      }
    });
    // staves that are gone
    plan.oldStaves.forEach((oldStaff) => {
      const { copy } = copyOld(oldStaff);
      result.deleted.add(idOf(copy));
      const firstControl = elementChildren(plan.newMeasure).find((el) => el.localName !== 'staff');
      plan.newMeasure.insertBefore(copy, firstControl || null);
    });
    // control elements that are gone or have changed
    plan.oldControls.forEach((oldControl) => {
      const { copy } = copyOld(oldControl);
      result.deleted.add(idOf(copy));
      plan.newMeasure.appendChild(copy);
    });
  }; // applyGhosts()

  /**
   * Adds an old measure in front of an element of the new version
   * @returns {Map<Element, Element>} the copies of its elements
   */
  const addOldMeasure = (oldMeasure, before, parent = before.parentNode) => {
    const { copy, copies } = copyOld(oldMeasure);
    addType(copy, TYPE_OLD_MEASURE);
    idOf(copy);
    // ties out of the measure, or into it, would cross the measure that follows or
    // precedes it now: they are left open
    copy.querySelectorAll('tie').forEach((tie) => {
      const inside = (name) => tie.getAttribute(name)?.startsWith('#' + scoreDiffPrefix);
      if (tie.hasAttribute('startid') && tie.hasAttribute('endid') && inside('startid') !== inside('endid')) {
        if (inside('startid')) {
          tie.removeAttribute('endid');
          tie.setAttribute('tstamp2', beyondMeasure(oldMeasure, oldContext()));
        } else {
          const end = copy.querySelector('[*|id="' + noHash(tie.getAttribute('endid')) + '"]');
          tie.removeAttribute('startid');
          tie.setAttribute('tstamp', '0');
          tie.setAttribute('staff', staffOf(end));
        }
        const i = unresolved.indexOf(tie);
        if (i >= 0) unresolved.splice(i, 1);
      }
    });
    parent.insertBefore(copy, before);
    return copies;
  }; // addOldMeasure()

  /**
   * Shows a measure twice: the old one in front of the new one
   */
  const applyPair = (plan) => {
    const { oldMeasure, newMeasure } = plan;
    const newMeasureId = idOf(newMeasure);
    const ids = new Set(Array.from(newMeasure.querySelectorAll('*'), getId).filter(Boolean));
    const copies = addOldMeasure(oldMeasure, newMeasure);
    addType(newMeasure, TYPE_NEW_MEASURE);
    // what has changed within the old measure
    plan.staves.forEach((staffPlan) => {
      staffPlan.layers.forEach((layerResult) => {
        layerResult.ghosts.forEach((ghost, el) => {
          if (ghost.whole) result.deleted.add(idOf(copies.get(el)));
          else {
            ghost.red.forEach((child) => result.deleted.add(idOf(copies.get(child))));
            ghost.redAccid.forEach((note) => result.deleted.add(getId(accidToChild(copies.get(note)))));
          }
        });
        layerResult.redBeams.forEach((beam) => result.deletedBeams.add(idOf(copies.get(beam))));
      });
      staffPlan.oldLayers.forEach((oldLayer) => result.deleted.add(idOf(copies.get(oldLayer))));
    });
    plan.oldStaves.forEach((oldStaff) => result.deleted.add(idOf(copies.get(oldStaff))));
    plan.oldControls.forEach((oldControl) => result.deleted.add(idOf(copies.get(oldControl))));

    // ties into the new measure would cross the old one
    newTies().forEach((tie) => {
      const endId = noHash(tie.getAttribute('endid') || '');
      const startId = noHash(tie.getAttribute('startid') || '');
      if (!ids.has(endId) || ids.has(startId) || !startId) return;
      if (tie.closest('measure') === newMeasure) return; // encoded where it ends
      const end = newIds().get(endId);
      const oldTie = getId(tie) ? oldIds().get(getId(tie)) : null;
      const unchanged = oldTie && canon(oldTie) === canon(tie) && oldIdsUsed.has(scoreDiffPrefix + endId);
      const stub = doc.createElementNS(MEI_NS, 'tie');
      stub.setAttribute('tstamp', '0');
      stub.setAttribute('staff', staffOf(end));
      stub.setAttribute('endid', '#' + endId);
      idOf(stub);
      newMeasure.appendChild(stub);
      if (unchanged) {
        // the tie the old version had as well ends in the old measure
        tie.setAttribute('endid', '#' + scoreDiffPrefix + endId);
      } else {
        tie.removeAttribute('endid');
        tie.setAttribute('tstamp2', beyondMeasure(tie.closest('measure'), newContext()));
        result.added.add(getId(stub));
      }
    });
    return newMeasureId;
  }; // applyPair()

  // compare the measures that both versions have, before anything is changed
  const plans = [];
  const addedMeasures = [];
  newMeasures.forEach((newMeasure, key) => {
    const oldMeasure = oldMeasures.get(key);
    if (!oldMeasure) addedMeasures.push(newMeasure);
    else if (canon(oldMeasure) !== canon(newMeasure)) plans.push(diffMeasure(oldMeasure, newMeasure));
  });
  newIds();
  newTies();

  plans.forEach((plan) => {
    result.stats.changedMeasures++;
    plan.green.forEach((el) => result.added.add(idOf(el)));
    plan.greenAccid.forEach((note) => result.added.add(getId(accidToChild(note))));
    plan.greenBeams.forEach((beam) => result.addedBeams.add(idOf(beam)));
    if (plan.pair) {
      result.stats.pairedMeasures++;
      applyPair(plan);
    } else applyGhosts(plan);
  });
  addedMeasures.forEach((measure) => {
    result.stats.addedMeasures++;
    addType(measure, TYPE_NEW_MEASURE + ' ' + TYPE_WHOLE);
    idOf(measure);
  });
  // measures that are gone: after the one they followed
  let anchor = null;
  const firstMeasure = newMeasures.values().next().value;
  oldMeasures.forEach((oldMeasure, key) => {
    const newMeasure = newMeasures.get(key);
    if (newMeasure) {
      anchor = newMeasure;
      return;
    }
    if (!firstMeasure) return;
    result.stats.deletedMeasures++;
    const first = doc.querySelector('measure'); // which may be an old one by now
    const parent = anchor ? anchor.parentNode : first.parentNode;
    const before = anchor ? anchor.nextSibling : first;
    const copies = addOldMeasure(oldMeasure, before, parent);
    anchor = copies.get(oldMeasure);
    addType(anchor, TYPE_WHOLE);
  });

  // old elements that refer to elements outside of what has been added with them:
  // to the old ones, if these have been added as well, to the new ones if they are
  // still there. Without what they refer to, they cannot be shown.
  unresolved.forEach((el) => {
    if (!el.isConnected) return;
    let missing = false;
    REFERENCES.forEach((name) => {
      if (!el.hasAttribute(name)) return;
      const value = el
        .getAttribute(name)
        .trim()
        .split(/\s+/)
        .map((ref) => {
          const id = noHash(ref);
          if (id.startsWith(scoreDiffPrefix)) return ref;
          if (oldIdsUsed.has(scoreDiffPrefix + id)) return '#' + scoreDiffPrefix + id;
          if (!newIds().has(id)) missing = true;
          return ref;
        })
        .join(' ');
      el.setAttribute(name, value);
    });
    if (missing) {
      result.deleted.delete(getId(el));
      el.remove();
      result.stats.notShown++;
    }
  });

  result.mei = new XMLSerializer().serializeToString(doc);
  return result;
} // buildScoreDiff()

// ############################################################################
// colours, after rendering
// ############################################################################

/**
 * Moves the old notes, chords and rests behind the new ones they belong to: Verovio
 * has put them side by side where they would touch
 */
function alignScoreDiff(container, diff) {
  const find = (id) => container.querySelector('[id="' + CSS.escape(id) + '"]');
  // where an element is: its note heads (or all of it), and its stem
  const place = (el) => {
    const heads = Array.from(el.querySelectorAll('g.notehead'), (head) => head.getBBox()).filter((box) => box.width);
    if (!heads.length) return { x: el.getBBox().x };
    const where = { x: Math.min(...heads.map((box) => box.x)) };
    const stem = el.querySelector(':scope > g.stem > path');
    if (stem) {
      const box = stem.getBBox();
      where.stem = box.x + box.width / 2;
      where.up = box.y < Math.min(...heads.map((box) => box.y));
    }
    return where;
  };
  const moved = new Map();
  const inBeams = new Map(); // beams of old notes: where their notes are, and how far they go
  diff.align.forEach((newId, oldId) => {
    const el = find(oldId);
    const anchor = find(newId);
    if (!el || !anchor) return;
    const from = place(el);
    const to = place(anchor);
    const byStem = from.stem !== undefined && to.stem !== undefined && from.up === to.up;
    const dx = byStem ? to.stem - from.stem : to.x - from.x;
    if (!isFinite(dx)) return;
    for (let beam = el.parentNode.closest('g.beam'); beam; beam = beam.parentNode.closest('g.beam')) {
      if (!inBeams.has(beam)) inBeams.set(beam, []);
      inBeams.get(beam).push({ x: from.stem ?? from.x, dx, anchor });
    }
    if (Math.abs(dx) >= 0.5) moved.set(el, { dx, anchor: to, anchorEl: anchor });
  });
  const translate = (el, dx) => {
    el.setAttribute('transform', ((el.getAttribute('transform') || '') + ' translate(' + dx + ' 0)').trim());
  };

  // ledger lines are drawn for the staff, not for the note: those of the notes
  // that are moved are drawn again, for where the notes are then
  const isShown = (el) => !el.closest('.' + CLASS_HIDDEN) || !!el.closest('.' + CLASS_DELETED);
  const staves = new Set(Array.from(moved.keys(), (el) => el.closest('g.staff')));
  staves.forEach((staff) => {
    const dashes = Array.from(staff.querySelectorAll(':scope > g.ledgerLines > path'));
    if (!dashes.length) return;
    const heads = Array.from(staff.querySelectorAll('g.notehead'), (head) => {
      if (!isShown(head)) return null;
      const box = head.getBBox();
      let dx = 0;
      moved.forEach((move, el) => {
        if (el.contains(head)) dx = move.dx;
      });
      const old = !!head.closest('g.layer.' + TYPE_GHOST);
      return { left: box.x, right: box.x + box.width, y: box.y + box.height / 2, half: box.height / 2, dx, old };
    }).filter((head) => head && head.right > head.left);
    dashes.forEach((dash) => {
      const d = /^M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*L\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*$/.exec(dash.getAttribute('d') || '');
      if (!d) return;
      const [x1, y, x2] = [parseFloat(d[1]), parseFloat(d[2]), parseFloat(d[3])];
      const above = dash.parentNode.classList.contains('above');
      const all = Array.from(staff.querySelectorAll('g.notehead'), (head) => head.getBBox());
      const touches = (left, right, centre, half) =>
        left < x2 && right > x1 && (above ? centre <= y + half : centre >= y - half);
      // was it drawn for a note that is moved at all?
      let concerned = false;
      moved.forEach((move, el) => {
        el.querySelectorAll('g.notehead').forEach((head) => {
          const box = head.getBBox();
          if (touches(box.x, box.x + box.width, box.y + box.height / 2, box.height / 2)) concerned = true;
        });
      });
      if (!concerned) return;
      const users = heads.filter((head) => touches(head.left, head.right, head.y, head.half));
      if (!users.length) {
        dash.classList.add(CLASS_HIDDEN);
        return;
      }
      const overhang = Math.max(
        0,
        Math.min(...all.filter((box) => box.x < x2 && box.x + box.width > x1).map((box) => box.x - x1))
      );
      const left = Math.min(...users.map((head) => head.left + head.dx)) - overhang;
      const right = Math.max(...users.map((head) => head.right + head.dx)) + overhang;
      dash.setAttribute('d', 'M' + left + ' ' + y + ' L' + right + ' ' + y);
      if (users.every((head) => head.old)) dash.classList.add(CLASS_DELETED);
    });
  });

  moved.forEach(({ dx, anchor, anchorEl }, el) => {
    // an accidental stays where it is, if Verovio has put it in front of both notes;
    // otherwise it goes with its note, but not onto an accidental of the new note
    const accids = Array.from(el.querySelectorAll('g.accid'), (accid) => ({ accid, box: accid.getBBox() }));
    const others = Array.from(anchorEl.querySelectorAll('g.accid'), (accid) => accid.getBBox());
    translate(el, dx);
    accids.forEach(({ accid, box }) => {
      if (!box.width) return;
      if (box.x + box.width <= anchor.x) {
        translate(accid, -dx);
        return;
      }
      const overlaps = (other) =>
        other.width &&
        box.x + dx < other.x + other.width &&
        box.x + dx + box.width > other.x &&
        box.y < other.y + other.height &&
        box.y + box.height > other.y;
      const inTheWay = others.filter(overlaps);
      if (inTheWay.length) {
        const left = Math.min(...inTheWay.map((other) => other.x));
        translate(accid, left - box.width * 1.15 - (box.x + dx));
      }
    });
  });
  moveBeams(inBeams);
  drawStems(container, diff, moved);
} // alignScoreDiff()

/**
 * Draws the stems of the old notes and chords which Verovio has been told not to
 * draw: from the note head that is farthest from the beam to the beam, or as long as
 * a stem is without one
 */
function drawStems(container, diff, moved) {
  if (!diff.stems.size) return;
  const svgNs = 'http://www.w3.org/2000/svg';
  const width = parseFloat(container.querySelector('g.stem > path')?.getAttribute('stroke-width')) || 18;
  const centre = (box) => box.y + box.height / 2;
  const middle = (ys) => ys.reduce((a, b) => a + b, 0) / ys.length;
  const add = (el, up, heads, to) => {
    const x = up
      ? Math.min(...heads.map((box) => box.x + box.width)) - width / 2
      : Math.max(...heads.map((box) => box.x)) + width / 2;
    const from = up ? Math.max(...heads.map(centre)) : Math.min(...heads.map(centre));
    const stem = document.createElementNS(svgNs, 'g');
    stem.setAttribute('class', 'stem');
    const path = document.createElementNS(svgNs, 'path');
    path.setAttribute('d', 'M' + x + ' ' + from + ' L' + x + ' ' + to(x, from));
    path.setAttribute('stroke-width', width);
    stem.appendChild(path);
    el.appendChild(stem);
  };
  diff.stems.forEach((direction, id) => {
    const el = container.querySelector('[id="' + CSS.escape(id) + '"]');
    if (!el || el.querySelector(':scope > g.stem > path')) return;
    const heads = Array.from(el.querySelectorAll('g.notehead'), (head) => head.getBBox()).filter((box) => box.width);
    if (!heads.length) return;
    const beam = el.parentNode.closest('g.beam');
    if (!beam) {
      // three and a half spaces of the staff, and to its middle line at least
      const lines = Array.from(
        el.closest('g.staff')?.querySelectorAll(':scope > path') || [],
        (line) => line.getBBox().y
      );
      if (lines.length < 2 || !direction) return;
      lines.sort((a, b) => a - b);
      const length = 3.5 * (lines[1] - lines[0]);
      const half = (lines[0] + lines[lines.length - 1]) / 2;
      const up = direction === 'up';
      add(el, up, heads, (x, from) => (up ? Math.min(from - length, half) : Math.max(from + length, half)));
      return;
    }
    const line = beamLine(beam);
    if (!line) return;
    const dx = moved.get(el)?.dx || 0;
    const up = (middle(line.leftYs) + middle(line.rightYs)) / 2 < middle(heads.map(centre));
    // to the far side of the beam, where the note is then
    const pick = up ? Math.min : Math.max;
    add(el, up, heads, (x) => {
      const t = (x + dx - line.left) / (line.right - line.left);
      return pick(...line.leftYs) + t * (pick(...line.rightYs) - pick(...line.leftYs));
    });
  });
} // drawStems()

/**
 * Moves the beams of old notes to where their notes are: each of their points with
 * the notes around it
 */
function moveBeams(inBeams) {
  const rewrite = (beam, move) => {
    beam.querySelectorAll(':scope > polygon').forEach((polygon) => {
      const points = (polygon.getAttribute('points') || '').trim().split(/\s+/);
      const moved = points.map((point) => {
        const [x, y] = point.split(',').map(parseFloat);
        return isFinite(x) && isFinite(y) ? move(x, y).join(',') : point;
      });
      polygon.setAttribute('points', moved.join(' '));
    });
  };
  const centre = (box) => box.y + box.height / 2;
  // whether the beam is above its notes, and the y of its far side at an x
  const side = (beam) => {
    const line = beamLine(beam);
    const heads = Array.from(beam.querySelectorAll('g.notehead'), (head) => centre(head.getBBox()));
    if (!line || !heads.length) return null;
    const mean = (ys) => ys.reduce((a, b) => a + b, 0) / ys.length;
    const up = (mean(line.leftYs) + mean(line.rightYs)) / 2 < mean(heads);
    const pick = up ? Math.min : Math.max;
    const y = (x) =>
      pick(...line.leftYs) +
      ((x - line.left) / (line.right - line.left)) * (pick(...line.rightYs) - pick(...line.leftYs));
    return { up, y, left: line.left, right: line.right };
  };
  inBeams.forEach((notes, beam) => {
    if (notes.some((note) => Math.abs(note.dx) >= 0.5)) {
      notes.sort((a, b) => a.x - b.x);
      const shift = (x) => {
        if (x <= notes[0].x) return notes[0].dx;
        for (let i = 1; i < notes.length; i++) {
          const [a, b] = [notes[i - 1], notes[i]];
          if (x <= b.x) return b.x === a.x ? b.dx : a.dx + ((b.dx - a.dx) * (x - a.x)) / (b.x - a.x);
        }
        return notes[notes.length - 1].dx;
      };
      rewrite(beam, (x, y) => [x + shift(x), y]);
    }
    // Verovio has moved the beam out of the way of the beam of the new notes: it
    // goes back, until the two meet at the end where they are closest. Where they
    // were the same, the old one is then behind the new one
    const newBeams = new Set(notes.map((note) => note.anchor.parentNode.closest('g.beam')));
    const newBeam = newBeams.size === 1 ? newBeams.values().next().value : null;
    const from = side(beam);
    const to = newBeam ? side(newBeam) : null;
    if (!from || !to || from.up !== to.up) return;
    const left = Math.max(from.left, to.left);
    const right = Math.min(from.right, to.right);
    if (right <= left) return;
    const beyond = (x) => (from.y(x) - to.y(x)) * (from.up ? -1 : 1);
    const back = Math.min(beyond(left), beyond(right));
    if (back > 0) rewrite(beam, (x, y) => [x, y + (from.up ? back : -back)]);
  });
} // moveBeams()

/**
 * Shows what has been added and deleted in the notation Verovio has rendered of the
 * encoding of scoreDiffMei(): in colours, with the deleted behind the added, and
 * with a background for the measures that are shown in both versions or exist in
 * one only
 * @param {Element} container of the SVG
 * @param {Object} diff as of buildScoreDiff(), by default the last one
 */
export function decorateScoreDiff(container, diff = last) {
  if (!container || !diff) return;
  const mark = (ids, className) => {
    ids.forEach((id) => {
      const el = container.querySelector('[id="' + CSS.escape(id) + '"]');
      if (el) el.classList.add(className);
    });
  };
  mark(diff.added, CLASS_ADDED);
  mark(diff.deleted, CLASS_DELETED);
  mark(diff.hidden, CLASS_HIDDEN);
  mark(diff.addedBeams, CLASS_ADDED_BEAM);
  mark(diff.deletedBeams, CLASS_DELETED_BEAM);
  mark(diff.deletedStems, CLASS_DELETED_STEM);
  alignScoreDiff(container, diff);

  // measures that are shown in both versions, or exist in one only
  container.querySelectorAll('g.measure.' + TYPE_OLD_MEASURE + ', g.measure.' + TYPE_NEW_MEASURE).forEach((measure) => {
    const old = measure.classList.contains(TYPE_OLD_MEASURE);
    if (measure.classList.contains(TYPE_WHOLE)) {
      measure.querySelectorAll(':scope > g.staff > g.layer, :scope > g:not(.staff):not(.barLine)').forEach((el) => {
        el.classList.add(old ? CLASS_DELETED : CLASS_ADDED);
      });
    }
    measure.querySelectorAll(':scope > g.staff').forEach((staff) => {
      const lines = Array.from(staff.querySelectorAll(':scope > path'));
      if (!lines.length) return;
      let left = Infinity;
      let right = -Infinity;
      let top = Infinity;
      let bottom = -Infinity;
      lines.forEach((line) => {
        const box = line.getBBox();
        left = Math.min(left, box.x);
        right = Math.max(right, box.x + box.width);
        top = Math.min(top, box.y);
        bottom = Math.max(bottom, box.y + box.height);
      });
      const margin = (bottom - top) / 4 || 180;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', left);
      rect.setAttribute('y', top - margin);
      rect.setAttribute('width', right - left);
      rect.setAttribute('height', bottom - top + 2 * margin);
      rect.setAttribute('class', old ? 'mfdiff-background-deleted' : 'mfdiff-background-added');
      staff.insertBefore(rect, staff.firstChild);
    });
  });

  // what has been deleted goes behind what has been added: ghost layers behind the
  // layers of their staff, old control elements behind the others of their measure
  container.querySelectorAll('g.layer.' + TYPE_GHOST).forEach((layer) => {
    const first = layer.parentNode.querySelector(':scope > g.layer');
    if (first && first !== layer) layer.parentNode.insertBefore(layer, first);
  });
  container.querySelectorAll('g.measure > g.' + CLASS_DELETED + ':not(.staff)').forEach((control) => {
    const first = control.parentNode.querySelector(':scope > g:not(.staff)');
    if (first && first !== control) control.parentNode.insertBefore(control, first);
  });
} // decorateScoreDiff()

/**
 * @param {Element} beam of the SVG
 * @returns {Object|null} the beam that goes all the way, as a line from its left end
 * to its right: { left, right, leftYs, rightYs }
 */
function beamLine(beam) {
  let line = null;
  beam.querySelectorAll(':scope > polygon').forEach((polygon) => {
    const points = (polygon.getAttribute('points') || '')
      .trim()
      .split(/\s+/)
      .map((point) => point.split(',').map(parseFloat));
    if (points.length < 4 || points.some(([x, y]) => !isFinite(x) || !isFinite(y))) return;
    const xs = points.map(([x]) => x);
    const [left, right] = [Math.min(...xs), Math.max(...xs)];
    if (right <= left || (line && right - left <= line.right - line.left)) return;
    const at = (x) => points.filter((point) => point[0] === x).map((point) => point[1]);
    line = { left, right, leftYs: at(left), rightYs: at(right) };
  });
  return line;
} // beamLine()
