/**
 * Provides all the editor functions
 */

import * as att from './attribute-classes.js';
import * as b40 from './base40.js';
import * as dutils from './dom-utils.js';
import * as speed from './speed.js';
import * as utils from './utils.js';
import * as facs from './facsimile.js';
import { convertAttributesToElements as convertAttrs, convertElementsToAttributes as convertEls } from './attribute-conversion.js';
import { handleEditorChanges, translator, version, versionDate } from './main.js';
import Viewer from './viewer.js';

const dataURISet = new Set(att.dataURI); // attributes that may point to xml:ids

/**
 * Runs editFn and, if it produced more than one CodeMirror history entry,
 * collapses them into a single 'done' entry in cm's undo history. This makes
 * a single Ctrl-Z/Cmd-Z revert a whole mei-friend edit operation at once,
 * instead of stepping back through its internal sub-edits one by one (#179).
 * @param {CodeMirror} cm
 * @param {Function} editFn
 * @returns {*} the return value of editFn
 */
export function withSingleUndoStep(cm, editFn) {
  const undoState = beginSingleUndoStep(cm);
  const result = editFn();
  endSingleUndoStep(cm, undoState);
  return result;
} // withSingleUndoStep()

/**
 * Asynchronous variant of withSingleUndoStep(): records the undo history
 * before a series of edits (which may be spread over several event loop
 * turns); endSingleUndoStep() merges all edits made since into one undo step.
 * @param {CodeMirror} cm
 * @returns {Object} state to pass to endSingleUndoStep()
 */
export function beginSingleUndoStep(cm) {
  const before = cm.getHistory();
  return { before: before, doneBefore: before.done.length };
} // beginSingleUndoStep()

/**
 * Merges all edits since beginSingleUndoStep() into a single undo step.
 * @param {CodeMirror} cm
 * @param {Object} undoState as returned by beginSingleUndoStep()
 */
export function endSingleUndoStep(cm, undoState) {
  const { before, doneBefore } = undoState;
  const after = cm.getHistory();
  const added = after.done.slice(doneBefore);
  const changeEntries = added.filter((entry) => !entry.ranges);
  if (changeEntries.length > 1) {
    const selEntries = added.filter((entry) => entry.ranges);
    const mergedEntry = { changes: changeEntries.flatMap((entry) => entry.changes) };
    const done = before.done.slice(0, doneBefore);
    if (selEntries.length > 0) done.push(selEntries[0]);
    done.push(mergedEntry);
    if (selEntries.length > 0) done.push(selEntries[selEntries.length - 1]);
    cm.setHistory({ done, undone: after.undone });
  }
} // endSingleUndoStep()

/**
 * Smart indents selected region in editor, if none, do all
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function indentSelection(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    cm.listSelections().forEach((s) => {
      let l1 = s.anchor.line;
      let l2 = s.head.line;
      if (l1 > l2) {
        let tmp = l1;
        l1 = l2;
        l2 = tmp;
      }
      if (l1 === l2) {
        // do all if nothing selected
        l1 = 0;
        l2 = cm.lastLine();
      }
      for (let l = l1; l <= l2; l++) {
        cm.indentLine(l, 'smart');
      }
    });
    cm.blockChanges = false;
    handleEditorChanges();
    v.allowCursorActivity = true;
  });
} // indentSelection()

/**
 * Reformats the entire encoding through the XML parser: parses the encoding,
 * removes redundant namespace declarations, sorts the attributes of all elements
 * (namespace declarations, xml:id, then all others alphabetically, see
 * dutils.sortNodeAttributes()), serializes it and indents all lines, as a single undo step.
 * The XML declaration and the line breaks between top-level nodes (e.g., comments,
 * processing instructions such as xml-model) are kept. Note that serialization
 * normalizes the XML (e.g., double quotes for attribute values, character
 * references as characters, empty elements as self-closing tags).
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @returns {number|null} the resulting number of lines, or null if the encoding
 *   could not be parsed
 */
export function reformatEncoding(v, cm) {
  const text = cm.getValue();
  const xmlDoc = new DOMParser().parseFromString(text, 'application/xml');
  if (xmlDoc.querySelector('parsererror')) {
    v.showAlert(translator.lang.reformatEncodingParseError.text, 'error');
    return null;
  }
  for (const el of xmlDoc.getElementsByTagName('*')) {
    removeRedundantNamespaceDeclarations(el);
    dutils.sortNodeAttributes(el);
  }
  const reformatted = serializeXmlDocument(xmlDoc, text);

  const cursor = cm.getCursor();
  const scrollInfo = cm.getScrollInfo();
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    cm.operation(() => {
      cm.setValue(reformatted);
      for (let l = 0; l <= cm.lastLine(); l++) cm.indentLine(l, 'smart');
    });
    cm.setCursor({ line: Math.min(cursor.line, cm.lastLine()), ch: cursor.ch });
    cm.blockChanges = false;
    v.allowCursorActivity = true;
  });
  cm.scrollTo(scrollInfo.left, scrollInfo.top);
  handleEditorChanges();
  v.showAlert(translator.lang.reformatEncodingDone.text.replace('{lines}', cm.lineCount()), 'success', 4000);
  return cm.lineCount();
} // reformatEncoding()

/**
 * Serializes an XML document as text for the editor. Unlike XMLSerializer for the
 * whole document, keeps the XML declaration of the original text and puts top-level
 * nodes (XML declaration, processing instructions such as xml-model, comments, root
 * element) on lines of their own.
 * @param {Document} xmlDoc
 * @param {string} originalText text the document was parsed from (for its XML declaration)
 * @returns {string}
 */
export function serializeXmlDocument(xmlDoc, originalText = '') {
  const serializer = new XMLSerializer();
  const declaration = originalText.match(/^\s*(<\?xml\s[^?]*\?>)/)?.[1];
  return (
    (declaration ? declaration + '\n' : '') +
    Array.from(xmlDoc.childNodes)
      .map((node) => serializer.serializeToString(node))
      .join('\n') +
    '\n'
  );
} // serializeXmlDocument()

/**
 * Removes namespace declarations (xmlns, xmlns:prefix) from an element that repeat
 * a declaration already in effect on an ancestor (e.g., xmlns:xlink declared again
 * on an element within meiHead).
 * @param {Element} el
 */
export function removeRedundantNamespaceDeclarations(el) {
  const parent = el.parentElement;
  if (!parent) return;
  for (const attr of Array.from(el.attributes)) {
    if (attr.namespaceURI !== 'http://www.w3.org/2000/xmlns/') continue;
    const prefix = attr.name === 'xmlns' ? null : attr.localName;
    if (parent.lookupNamespaceURI(prefix) === attr.value) el.removeAttributeNode(attr);
  }
} // removeRedundantNamespaceDeclarations()


/**
 * Go from cursor position to matchin tag, and set new cursor position there.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function toMatchingTag(v, cm) {
  v.allowCursorActivity = false;
  cm.blockChanges = true;
  cm.execCommand('toMatchingTag');
  cm.listSelections().forEach((s) => {
    cm.setCursor({ line: s.anchor.line, ch: s.anchor.ch + 1 }); // set cursor one right after tag opening bracket
  });
  cm.focus();
  cm.blockChanges = false;
  v.allowCursorActivity = true;
} // toMatchingTag()

/**
 * Deletes selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {boolean} modifyerKey
 * @returns
 */
export function deleteElement(v, cm, modifyerKey = false) {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue(), true);
    let selectedElements = []; // store selected elements for later
    v.allowCursorActivity = false;
    cm.blockChanges = true;

    // iterate all selected elements
    v.selectedElements.forEach((id) => {
      let cursor = cm.getCursor();
      let nextId = utils.getIdOfNextElement(cm, cursor.line)[0]; // TODO necessary?
      let element = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      console.debug('Deleting: ', element);
      if (!element) {
        console.log(id + ' not found for deletion.');
        v.allowCursorActivity = true;
        return;
      }
      // let checkPoint = buffer.createCheckpoint(); TODO

      if (att.modelControlEvents.concat(['accid', 'artic', 'clef', 'octave', 'beamSpan']).includes(element.nodeName)) {
        if (element.nodeName === 'octave') {
          // reset notes inside octave range
          let disPlace = element.getAttribute('dis.place');
          let dis = element.getAttribute('dis');
          let id1 = utils.rmHash(element.getAttribute('startid'));
          let id2 = utils.rmHash(element.getAttribute('endid'));
          findAndModifyOctaveElements(cm, v.xmlDoc, id1, id2, disPlace, dis, false);
          removeInEditor(cm, element);
          selectedElements.push(id2);
          element.remove();
        } else if (['accid', 'artic'].includes(element.nodeName)) {
          let parent = removeWithTextnodes(element);
          let parentId = parent.getAttribute('xml:id');
          if (parentId) selectedElements.push(parentId);
          replaceInEditor(cm, parent, true);
        } else {
          removeInEditor(cm, element);
          // place cursor at a sensible place...
          let m = utils.getElementIdAtCursor(cm);
          let el = document.getElementById(m).querySelector(dutils.navElsSelector);
          if (el) selectedElements.push(el.getAttribute('id'));
          else selectedElements.push(nextId);
          element.remove();
        }
      } else if (['beam'].includes(element.nodeName)) {
        // delete beam
        let children = Array.from(element.children);
        replaceInEditor(cm, element, true, children); // replace beam with an array of its children
        children.forEach((child, i) => {
          // select all children ids
          let id = child.getAttribute('xml:id');
          if (id) selectedElements.push(id);
          element.parentNode.insertBefore(child, element); // move children to parent...
        });
        element.remove(); // ... and remove empty beam element
      } else if (element.nodeName === 'zone' && document.getElementById('editFacsimileZones').checked) {
        // delete Zone in source image display
        // remove zone; with CMD remove pointing element; without just remove @facs from pointing element
        removeZone(v, cm, element, modifyerKey);
        element.remove();
        facs.drawFacsimile();
      } else if (['note', 'chord', 'rest', 'mRest', 'multiRest'].includes(element.nodeName)) {
        console.log('Removing <' + element.nodeName + '>: "' + id + '"');
        // Check if element is last inside a chord, a tuplet, or a beam, and
        // remember that element for later deletion
        let closest;
        while ((closest = element.parentElement.closest('chord,beam,tuplet,bTrem,fTrem'))) {
          let children = Array.from(closest.childNodes).filter((el) => el.nodeType === Node.ELEMENT_NODE);
          if (
            children.length <= 1 ||
            (closest.nodeName === 'chord' && children.filter((e) => e.nodeName === 'note').length <= 1)
          ) {
            // if just one child or just one note inside a chord (ignoring artic elements)
            element = closest;
          } else {
            break;
          }
        }

        // Check if element has been pointed to in a slur, tie (@startid, @endid); TODO: @plist?
        let pointingElements = v.xmlDoc.querySelectorAll('[startid="#' + id + '"],[endid="#' + id + '"]');
        // v.xmlDoc.querySelector("[startid='#" + id + '"]') || v.xmlDoc.querySelector("[endid='#" + id + '"]') || '';
        pointingElements.forEach((pointingElement) => {
          console.log(
            'Removing pointing element <' +
              pointingElement.nodeName +
              '>: "' +
              pointingElement.getAttribute('xml:id') +
              '"'
          );
          removeInEditor(cm, pointingElement);
          pointingElement.remove();
        });
        let next = utils.getIdOfNextElement(cm, cursor.line)[0];
        if (next) selectedElements.push(next);
        // remove element and update parent in editor
        removeInEditor(cm, element);
        element.remove();
      } else {
        console.info('Element ' + id + ' not supported for deletion.');
        v.allowCursorActivity = true;
        return;
      }
    });

    // buffer.groupChangesSinceCheckpoint(checkPoint); TODO
    v.selectedElements = selectedElements;
    v.lastNoteId = v.selectedElements.at(-1);
    v.xmlDocOutdated = true;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // deleteElement()

/**
 * Removes element with text nodes around it and returns parent node.
 * @param {Element} element
 * @returns {Element} parent element with removed element
 */
function removeWithTextnodes(element) {
  let parent = element.parentNode;
  if (parent) {
    // remove child element together with surrounding text nodes
    let i = Array.from(parent.childNodes).indexOf(element);
    if (i > 0 && i < parent.childNodes.length) {
      parent.childNodes[i + 1].remove();
      parent.childNodes[i].remove();
      parent.childNodes[i - 1].remove();
    }
  }
  return parent;
} // removeWithTextnodes()

/**
 * (Quasi duplicate selected note):
 * Inserts new note immediately after the currently (last-)selected one,
 * (or as the new last note on the currently visible notation fragment (e.g., page)).
 * It copies @pname @oct @dur from the nearest predecessor note
 * (or otherwise default to 'c', '4', '4').
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function addNote(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;

    let pname = 'c';
    let oct = '4';
    let dur = '4';

    // get last selected element that is a layer, chord, note, or rest
    let selEl;
    let i = v.selectedElements.length - 1;
    while (i >= 0) {
      selEl = v.xmlDoc.querySelector('[*|id="' + v.selectedElements.at(i) + '"]');
      if (['layer', 'chord', 'note', 'rest'].includes(selEl.nodeName)) break;
      selEl = null;
      i--;
    }

    // stop if nothing found
    if (!selEl) {
      return false;
    }

    // clone element (chord, rest) or create new element
    let newEl;
    const uuid = utils.generateXmlId(selEl.nodeName, v.xmlIdStyle);
    if (['chord', 'rest'].includes(selEl.nodeName)) {
      newEl = selEl.cloneNode(true);
      newEl.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    } else if (selEl.nodeName === 'layer') {
      newEl = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'note');
      newEl.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
      newEl.setAttribute('dur', dur);
      newEl.setAttribute('oct', oct);
      newEl.setAttribute('pname', pname);
    } else {
      newEl = v.xmlDoc.createElementNS(dutils.meiNameSpace, selEl.nodeName);
      newEl.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
      const chord = selEl.parentElement?.closest('chord');
      let addEl = chord ? chord : newEl; // place in chord, if a parent
      copyAttribute(addEl, selEl, 'cue');
      copyAttribute(addEl, selEl, 'dots');
      copyAttribute(addEl, selEl, 'dur', dur);
      copyAttribute(addEl, selEl, 'grace');
      copyAttribute(newEl, selEl, 'oct', oct); // place in new element
      copyAttribute(newEl, selEl, 'pname', pname); // place in new element
      copyAttribute(addEl, selEl, 'stem.dir');
    }

    /**
     * Copies attribute attName to new element, if present,
     * or assigns defaultValue, if given
     * @param {Element} newEl
     * @param {Element} oldEl
     * @param {string} attName
     * @param {string} defaultValue
     */
    function copyAttribute(newEl, oldEl, attName, defaultValue = '') {
      if (oldEl.hasAttribute(attName)) newEl.setAttribute(attName, oldEl.getAttribute(attName));
      else if (defaultValue) newEl.setAttribute(attName, defaultValue);
    }

    if (selEl.nodeName === 'chord') {
      for (let e of newEl.children) {
        e.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId(e.nodeName, v.xmlIdStyle));
      }
    }

    if (selEl.nodeName !== 'layer') {
      // add it to DOM
      const nextElement = selEl.nextSibling;
      if (nextElement) {
        selEl.parentNode.insertBefore(newEl, nextElement);
      } else {
        selEl.parentNode.appendChild(newEl);
      }

      // add to editor
      utils.setCursorToId(cm, selEl.id);
      cm.execCommand('toMatchingTag');
      cm.execCommand('goLineEnd');
      const p1 = cm.getCursor();
      cm.replaceRange('\n' + dutils.xmlToString(newEl), p1);
      const p2 = cm.getCursor();
      for (let p = p1.line; p <= p2.line; p++) cm.indentLine(p, 'smart');
    } else {
      // when adding to a layer
      selEl.appendChild(newEl);
      replaceInEditor(cm, selEl, true);
    }

    // do final homework
    v.selectedElements = [];
    v.selectedElements.push(uuid);
    utils.setCursorToId(cm, uuid); // to select new element
    v.lastNoteId = uuid;
    addApplicationInfo(v, cm);
    v.allowCursorActivity = true;
    cm.blockChanges = false;
    handleEditorChanges();
  });
} // addNote()

/**
 * Place selected notes into a (new) chord, containing these notes,
 * and vice versa (remove chord and have contained notes there)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function convertToChord(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let chord;
    let uuids = [];
    speed.filterElements(v.selectedElements, v.xmlDoc, ['chord', 'note']).forEach((id) => {
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (el && el.nodeName === 'chord') {
        utils.setCursorToId(cm, id);
        while (el.children.length > 0) {
          let ch = el.children[0];
          if (el.hasAttribute('dur')) ch.setAttribute('dur', el.getAttribute('dur'));
          if (el.hasAttribute('dots')) ch.setAttribute('dots', el.getAttribute('dots'));
          if (el.hasAttribute('stem.dir')) ch.setAttribute('stem.dir', el.getAttribute('stem.dir'));
          // editor
          cm.execCommand('goLineStart');
          const p1 = cm.getCursor();
          cm.replaceRange(dutils.xmlToString(ch) + '\n', p1);
          const p2 = cm.getCursor();
          for (let p = p1.line; p <= p2.line; p++) cm.indentLine(p, 'smart');
          // DOM
          el.parentElement.insertBefore(ch, el);
          utils.setCursorToId(cm, ch.getAttribute('xml:id')); // to select new element
          uuids.push(ch.getAttribute('xml:id'));
        }
        el.remove();
        removeInEditor(cm, el);
      } else if (el && el.nodeName === 'note') {
        if (el.closest('chord')) {
          v.showAlert('Cannot create chord within chord.');
          v.allowCursorActivity = true;
          return;
        }
        // create new chord and add to DOM
        if (!chord) {
          chord = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'chord');
          uuids.push(utils.generateXmlId('chord', v.xmlIdStyle));
          chord.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuids.at(-1));
          el.parentElement.insertBefore(chord, el);
        }
        if (el.hasAttribute('dur')) {
          chord.setAttribute('dur', el.getAttribute('dur'));
          el.removeAttribute('dur');
        }
        if (el.hasAttribute('dots')) {
          chord.setAttribute('dots', el.getAttribute('dots'));
          el.removeAttribute('dots');
        }
        if (el.hasAttribute('stem.dir')) {
          chord.setAttribute('stem.dir', el.getAttribute('stem.dir'));
          el.removeAttribute('stem.dir');
        }
        chord.appendChild(el);
        removeInEditor(cm, el);
      }
    });
    // add to editor
    if (chord) {
      const p1 = cm.getCursor();
      cm.replaceRange(dutils.xmlToString(chord) + '\n', p1);
      const p2 = cm.getCursor();
      for (let p = p1.line; p <= p2.line; p++) cm.indentLine(p, 'smart');
    }
    utils.setCursorToId(cm, uuids.at(-1));
    v.selectedElements = [];
    uuids.forEach((uuid) => v.selectedElements.push(uuid));
    v.lastNoteId = uuids.at(-1);
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // convertToChord()

/**
 * Converts selected notes to rests and vice versa.
 * TODO: not secured against stupid things (like rests inside chords)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function convertNoteToRest(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let uuids = [];
    speed.filterElements(v.selectedElements, v.xmlDoc, ['rest', 'note']).forEach((id) => {
      let oldEl = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (oldEl) {
        let newName = oldEl.nodeName === 'note' ? 'rest' : 'note';
        let newEl = v.xmlDoc.createElementNS(dutils.meiNameSpace, newName);
        let uuid = utils.generateXmlId(newName, v.xmlIdStyle);
        newEl.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
        uuids.push(uuid);
        if (oldEl.hasAttribute('dur')) newEl.setAttribute('dur', oldEl.getAttribute('dur'));
        if (oldEl.hasAttribute('dots')) newEl.setAttribute('dots', oldEl.getAttribute('dots'));
        if (oldEl.nodeName === 'rest') {
          if (oldEl.hasAttribute('oloc')) newEl.setAttribute('oct', oldEl.getAttribute('oloc'));
          if (oldEl.hasAttribute('ploc')) newEl.setAttribute('pname', oldEl.getAttribute('ploc'));
        } else {
          if (oldEl.hasAttribute('oct')) newEl.setAttribute('oloc', oldEl.getAttribute('oct'));
          if (oldEl.hasAttribute('pname')) newEl.setAttribute('ploc', oldEl.getAttribute('pname'));
        }
        oldEl.parentElement.replaceChild(newEl, oldEl);
        replaceInEditor(cm, oldEl, true, new Array(newEl));
      }
    });
    v.selectedElements = [];
    uuids.forEach((id) => v.selectedElements.push(id));
    utils.setCursorToId(cm, v.selectedElements.at(-1)); // to select new element
    v.lastNoteId = v.selectedElements.at(-1);
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // convertNoteToRest()

/**
 * Adds accid element to note element.
 * (Other allowed elements are ignored for the moment.)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} accidAttribute
 * @returns
 */
export function addAccidental(v, cm, accidAttribute = 's') {
  withSingleUndoStep(cm, () => {
    if (v.selectedElements.length === undefined || v.selectedElements.length < 1) return;
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let uuid;

    v.selectedElements.forEach((xmlId, i) => {
      let el = v.xmlDoc.querySelector('[*|id="' + xmlId + '"]');
      if (el && el.nodeName === 'note') {
        let accid = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'accid');
        uuid = utils.generateXmlId('accid', v.xmlIdStyle);
        accid.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
        accid.setAttribute('accid', accidAttribute);
        el.appendChild(accid);

        replaceInEditor(cm, el, true);

        // select last element inserted
        if (i === v.selectedElements.length - 1) {
          utils.setCursorToId(cm, uuid);
          v.lastNoteId = xmlId;
        }
      }
    });

    v.selectedElements = [];
    v.selectedElements.push(uuid);
    v.updateHighlight(cm);
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // addAccidental()

/**
 * Inserts a new control element (control event) to DOM and editor
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} elName ('slur', 'dynam', ...)
 * @param {string} placement ('below', 'up', ...)
 * @param {string} form ('cres', 'inv', depending on element type)
 * @returns
 */
export function addControlElement(v, cm, elName, placement = '', form = '') {
  withSingleUndoStep(cm, () => {
    // elements to which control elements (control events) can be added
    let allowedElements = ['note', 'chord', 'rest', 'mRest', 'multiRest'];

    if (v.selectedElements.length === undefined || v.selectedElements.length < 1) return;
    v.selectedElements = utils.sortElementsByScorePosition(v.selectedElements);
    v.selectedElements = speed.filterElements(v.selectedElements, v.xmlDoc, allowedElements);
    console.debug('addControlElement() ', elName, placement, form);

    // modifier key for inserting tstamps rather than start/endids
    let useTstamps = v.cmd2KeyPressed;

    // find and validate startEl with @startId
    let startId = v.selectedElements[0];
    var startEl = v.xmlDoc.querySelector('[*|id="' + startId + '"]');
    if (!startEl) return;
    if (!allowedElements.includes(startEl.nodeName)) {
      console.info('addControlElement: Cannot add new element to ' + startEl.nodeName + '.');
      return;
    }
    // staveArray lists staff numbers of all selected elements
    let staveArray = [];
    let startStaffNumber = startEl.closest('staff')?.getAttribute('n'); // get staff number for start element
    if (startStaffNumber) staveArray.push(startStaffNumber);
    // find and validate end element
    let endId = '';
    let sc = cm.getSearchCursor(new RegExp(`xml:id=["']${startId}["']`));
    if (!sc.findNext()) return;
    const p = sc.from();
    var endEl;
    if (v.selectedElements.length === 1 && ['slur', 'tie', 'phrase', 'hairpin', 'gliss'].includes(elName)) {
      // if one selected element, find a second automatically
      endId = utils.getIdOfNextElement(cm, p.line, ['note'])[0];
    } else if (v.selectedElements.length >= 2) {
      endId = v.selectedElements[v.selectedElements.length - 1];
    }
    if (endId) {
      endEl = v.xmlDoc.querySelector('[*|id="' + endId + '"]');
      if (!['note', 'chord', 'mRest', 'multiRest'].includes(endEl.nodeName)) {
        console.info('addControlElement: Cannot add new element to end element ' + endEl.nodeName);
        return;
      }
      const endStaffNumber = endEl.closest('staff')?.getAttribute('n');
      if (endStaffNumber && !staveArray.includes(endStaffNumber)) {
        staveArray.push(endStaffNumber);
      }
    }
    // check inner elements (without start/end) for staff numbers and add them, if missing in staveArray
    for (let i = 1; i < v.selectedElements.length - 1; i++) {
      let el = v.xmlDoc.querySelector('[*|id="' + v.selectedElements[i] + '"]');
      let n = el?.closest('staff')?.getAttribute('n');
      if (!staveArray.includes(n)) staveArray.push(n);
    }
    // create element to be inserted
    let newElement = v.xmlDoc.createElementNS(dutils.meiNameSpace, elName);
    let uuid = utils.generateXmlId(elName, v.xmlIdStyle);
    newElement.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);

    // potential second new element for pedal
    let uuid2, newElement2;

    // add @staff attribute of start element
    if (staveArray.length > 0) newElement.setAttribute('staff', staveArray.sort().join(' '));

    // always compute time stamps for checking
    let tstamp = speed.getTstampForElement(v.xmlDoc, startEl);
    let m = 0;
    let tstamp2 = '';
    if (endEl) {
      m = speed.getMeasureDistanceBetweenElements(v.xmlDoc, startEl, endEl);
      tstamp2 = speed.getTstampForElement(v.xmlDoc, endEl);
    }

    // elements with both startid and endid
    if (['slur', 'tie', 'phrase', 'hairpin', 'gliss'].includes(elName)) {
      // stop, if selected elements are on the same beat position and through warning.
      if (
        m === 0 &&
        tstamp >= 0 &&
        tstamp === tstamp2 &&
        !startEl.hasAttribute('grace') &&
        !endEl.hasAttribute('grace')
      ) {
        // let msg = useTstamps ? 'Cannot insert ' : 'Attention with ' + elName + ' (' + uuid + '): ';
        let msg = 'Cannot insert ' + elName + ' (' + uuid + '): ';
        msg += startId + ' and ' + endId + ' are on the same beat position ' + tstamp + '.';
        console.log(msg);
        v.showAlert(msg, 'warning');
        return; // if (useTstamps) 26 Sept 2023: stop in all cases
      }
      if (useTstamps) {
        newElement.setAttribute('tstamp', tstamp);
        newElement.setAttribute('tstamp2', utils.writeMeasureBeat(m, tstamp2));
      } else {
        newElement.setAttribute('startid', '#' + startId);
        newElement.setAttribute('endid', '#' + endId);
      }
    } else if (
      // only a @startid
      ['fermata', 'dir', 'dynam', 'tempo', 'pedal', 'mordent', 'trill', 'turn'].includes(elName)
    ) {
      if (useTstamps) {
        newElement.setAttribute('tstamp', tstamp);
      } else {
        newElement.setAttribute('startid', '#' + startId);
      }
    }
    // add an optional endid (but only if tstamps are different)
    if (endId && ['dir', 'dynam', 'mordent', 'trill'].includes(elName) && (m !== 0 || tstamp !== tstamp2)) {
      if (useTstamps) {
        newElement.setAttribute('tstamp2', utils.writeMeasureBeat(m, tstamp2));
      } else {
        newElement.setAttribute('endid', '#' + endId);
      }
      if (['trill'].includes(elName)) {
        // @extender for endid
        newElement.setAttribute('extender', 'true');
      }
    }

    // handle @form attribute
    if (form && ['hairpin', 'fermata', 'mordent', 'trill', 'turn'].includes(elName)) {
      newElement.setAttribute('form', form);
    }

    // placement for pedal is @dir=up|down
    if (placement && ['pedal'].includes(elName)) {
      newElement.setAttribute('dir', placement);

      // add dir=up element to endEl (only if tstamps are different)
      if (endEl && endId && placement === 'down' && (m !== 0 || tstamp !== tstamp2)) {
        newElement2 = v.xmlDoc.createElementNS(dutils.meiNameSpace, elName);
        uuid2 = utils.generateXmlId(elName, v.xmlIdStyle);
        newElement2.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid2);
        if (useTstamps) {
          newElement2.setAttribute('tstamp', tstamp2);
        } else {
          newElement2.setAttribute('startid', '#' + endId);
        }
        if (staveArray.length > 0) newElement2.setAttribute('staff', staveArray.sort().join(' '));
        newElement2.setAttribute('dir', 'up');
      }
      placement = '';
    }
    if (placement) {
      if (['slur', 'tie', 'phrase'].includes(elName)) {
        newElement.setAttribute('curvedir', placement);
      } else if (elName === 'arpeg') {
        newElement.setAttribute('order', placement);
      } else {
        newElement.setAttribute('place', placement);
      }
    }
    if (['arpeg'].includes(elName)) {
      newElement.setAttribute('plist', '#' + v.selectedElements.join(' #'));
    }
    if (form && ['dir', 'dynam', 'tempo'].includes(elName)) {
      newElement.appendChild(v.xmlDoc.createTextNode(form));
    }

    // add new element(s) to DOM
    startEl.closest('measure').appendChild(newElement); //.cloneNode(true));

    // add new element to editor at end of measure
    v.allowCursorActivity = false; // to prevent reloading after each edit
    cm.blockChanges = true;
    if (p) {
      let p1 = utils.moveCursorToEndOfMeasure(cm, p); // resets selectedElements!!
      console.debug('p1: ', p);
      cm.replaceRange(dutils.xmlToString(newElement) + '\n', p1);
      cm.indentLine(p1.line, 'smart');
      cm.indentLine(p1.line + 1, 'smart');
    }
    if (newElement2) {
      // only for pedal up case
      endEl.closest('measure').appendChild(newElement2);
      utils.setCursorToId(cm, endId);
      let p1 = utils.moveCursorToEndOfMeasure(cm); // resets selectedElements!!
      cm.replaceRange(dutils.xmlToString(newElement2) + '\n', p1);
      cm.indentLine(p1.line, 'smart');
      cm.indentLine(p1.line + 1, 'smart');
    }
    utils.setCursorToId(cm, uuid); // to select new element

    // prepare final state
    v.lastNoteId = startId;
    v.selectedElements = [];
    v.selectedElements.push(uuid);
    if (uuid2) v.selectedElements.push(uuid2);
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // addControlElement()

/**
 * Inserts a clef change element before/after the current selection
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} shape ('G', 'F', 'C')
 * @param {string} line ('2', ...)
 * @param {boolean} before element, or after (false)
 * @returns
 */
export function addClefChange(v, cm, shape = 'G', line = '2', before = true) {
  withSingleUndoStep(cm, () => {
    if (v.selectedElements.length === 0) return;
    v.allowCursorActivity = false; // stop update notation
    cm.blockChanges = true;
    let id = v.selectedElements[0];
    var el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
    let chord = el.closest('chord');
    if (chord) id = chord.getAttribute('xml:id');
    let staffNumber = el.closest('staff')?.getAttribute('n');

    // create new DOM element
    let newElement = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'clef');
    let uuid = utils.generateXmlId('clef', v.xmlIdStyle);
    newElement.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    newElement.setAttribute('line', line);
    newElement.setAttribute('shape', shape);
    if (staffNumber) newElement.setAttribute('staff', staffNumber);
    v.xmlDocOutdated = true;

    utils.setCursorToId(cm, id);
    if (before) {
      cm.replaceRange(dutils.xmlToString(newElement) + '\n', cm.getCursor());
    } else {
      cm.execCommand('toMatchingTag');
      cm.execCommand('goLineEnd');
      cm.replaceRange('\n' + dutils.xmlToString(newElement), cm.getCursor());
    }
    cm.execCommand('indentAuto'); // auto indent current line or selection
    utils.setCursorToId(cm, uuid); // to select new element
    v.selectedElements = [];
    v.selectedElements.push(uuid);
    v.lastNoteId = uuid;
    addApplicationInfo(v, cm);
    v.allowCursorActivity = true; // update notation again
    cm.blockChanges = false;
    handleEditorChanges();
  });
} // addClefChange()

/**
 * Reverses or inserts att:placement (artic, ...), att.curvature (slur, tie,
 * phrase) and att.stems (note, chord) of current element
 * (or its children, such as all notes/chords within a beam).
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {boolean} modifier
 */
export function invertPlacement(v, cm, modifier = false) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false; // no need to redraw notation
    cm.blockChanges = true;
    v.loadXml(cm.getValue());
    let ids = utils.sortElementsByScorePosition(v.selectedElements);
    ids = speed.filterElements(ids, v.xmlDoc);
    console.debug('invertPlacement ids: ', ids);
    let noteList, range;
    for (let id of ids) {
      var el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      let chordId = utils.insideParent(id);
      if (el && el.nodeName === 'note') {
        if (chordId) id = chordId;
        el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      }
      if (!el) {
        console.log('invertPlacement(): element not found', id);
        continue;
      }
      let attr = '';
      let val = 'above';
      // placement above/below as in dir, dynam...
      if (att.attPlacement.includes(el.nodeName)) {
        attr = 'place';
        if (el.getAttribute(attr) === 'between' && el.hasAttribute('staff')) {
          let staves = el.getAttribute('staff');
          el.setAttribute('staff', staves.split(' ')[0]);
        }
        if (
          el.hasAttribute(attr) &&
          att.dataPlacement.includes(el.getAttribute(attr)) &&
          el.getAttribute(attr) !== 'below'
        ) {
          val = 'below';
        }
        if (modifier) {
          let response = getStaffNumbersForClosestStaffGroup(v, el);
          if (response) {
            let staffNumbers = []; // relevant two staves for @place='between'
            if (response.staffNumbers.length === 2) {
              staffNumbers = response.staffNumbers.sort();
            } else {
              // try to guess the relevant two staves
              staffNumbers = [response.staffNumber];
              const i = response.staffNumbers.indexOf(response.staffNumber);
              if (i === response.staffNumbers.length - 1) {
                staffNumbers.push(response.staffNumbers[i - 1]);
              } else {
                staffNumbers.push(response.staffNumbers[i + 1]);
              }
              let msg =
                'Editor between placement: Please check staff numbers of ' +
                el.nodeName +
                ' (' +
                id +
                ') ' +
                ' as it does not sit in a staff group with two staves' +
                ' and relevant staves cannot be clearly determined.';
              console.log(msg);
              v.showAlert(msg, 'info');
            }
            // set @place and @staff attribute
            if (!el.hasAttribute(attr) || (el.hasAttribute(attr) && el.getAttribute(attr) !== 'between')) {
              val = 'between'; // set to between, if no or other @place attribute
              el.setAttribute('staff', staffNumbers.sort().join(' '));
            } else {
              val = 'above'; // default value
              el.setAttribute('staff', staffNumbers[0]);
            }
          }
        }
        // for fermata, change form from inv to nothing or back
        if (el.nodeName === 'fermata') {
          val === 'below' ? el.setAttribute('form', 'inv') : el.removeAttribute('form');
        }
        el.setAttribute(attr, val);
        range = replaceInEditor(cm, el, true);
        // txtEdr.autoIndentSelectedRows();
      } else if (att.attCurvature.includes(el.nodeName)) {
        attr = 'curvedir';
        if (el.hasAttribute(attr) && el.getAttribute(attr) === 'above') {
          val = 'below';
        }
        el.setAttribute(attr, val);
        range = replaceInEditor(cm, el, true);
        // txtEdr.autoIndentSelectedRows();
      } else if (att.attStems.includes(el.nodeName)) {
        ((attr = 'stem.dir'), (val = 'up'));
        if (el.hasAttribute(attr) && el.getAttribute(attr) === val) {
          val = 'down';
        }
        el.setAttribute(attr, val);
        range = replaceInEditor(cm, el, true);
        // txtEdr.autoIndentSelectedRows();
        // invert @num.place within tuplet
      } else if (el.nodeName === 'tuplet') {
        attr = 'num.place';
        val = 'above';
        if (el.hasAttribute(attr) && el.getAttribute(attr) === val) {
          val = 'below';
        }
        el.setAttribute(attr, val);
        range = replaceInEditor(cm, el, true);
        // txtEdr.autoIndentSelectedRows();
      } else if (el.nodeName === 'beamSpan') {
        // replace individual notes in beamSpan
        ((attr = 'stem.dir'), (val = 'up'));
        let plist = el.getAttribute('plist');
        if (plist) {
          plist.split(' ').forEach((p) => {
            let note = v.xmlDoc.querySelector('[*|id="' + utils.rmHash(p) + '"]');
            if (note) {
              if (note.parentNode.nodeName === 'chord') note = note.parentNode;
              if (note.hasAttribute(attr) && note.getAttribute(attr) === val) {
                val = 'down';
              }
              note.setAttribute(attr, val);
            }
            range = replaceInEditor(cm, note, true);
          });
        }
        // find all note/chord elements children and execute InvertingAction
      } else if ((noteList = el.querySelectorAll('note, chord'))) {
        // console.info('noteList: ', noteList);
        ((attr = 'stem.dir'), (val = 'up'));
        for (let note of noteList) {
          // skip notes within chords
          if (note.parentNode.nodeName === 'chord') continue;
          if (note.hasAttribute(attr) && note.getAttribute(attr) === val) {
            val = 'down';
          }
          note.setAttribute(attr, val);
          range = replaceInEditor(cm, note, true);
          // txtEdr.autoIndentSelectedRows();
        }
      } else {
        console.log('invertPlacement(): ' + el.nodeName + ' contains no elements to invert.');
      }
    }
    // console.info('TextCursor: ', txtEdr.getCursorBufferPosition());
    v.selectedElements = ids;
    addApplicationInfo(v, cm);
    v.allowCursorActivity = true; // update notation again
    cm.blockChanges = false;
    handleEditorChanges();
  });
} // invertPlacement()

/**
 * Toggles (switches on/off) artic at selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} artic ('stacc', ...)
 */
export function toggleArtic(v, cm, artic = 'stacc') {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    let ids = speed.filterElements(v.selectedElements, v.xmlDoc, ['note', 'chord', 'beam', 'beamSpan', 'tuplet']);
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let i, range;
    for (i = 0; i < ids.length; i++) {
      let id = ids[i];
      // if an artic inside a note, look at note
      let parentId = utils.insideParent(id, 'note');
      if (parentId) id = parentId;
      // if note inside a chord, look at chord
      parentId = utils.insideParent(id, 'chord');
      if (parentId) id = parentId;
      let note = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (!note) continue;
      let uuid;
      let noteList;
      if (['note', 'chord'].includes(note.nodeName)) {
        uuid = toggleArticForNote(note, artic, v.xmlIdStyle);
        uuid ? (ids[i] = uuid) : (ids[i] = id);
        range = replaceInEditor(cm, note, true);
        cm.execCommand('indentAuto');
      } else if ((noteList = utils.findNotes(id))) {
        let noteId;
        for (noteId of noteList) {
          note = v.xmlDoc.querySelector('[*|id="' + noteId + '"]');
          uuid = toggleArticForNote(note, artic, v.xmlIdStyle);
          range = replaceInEditor(cm, note, true);
          cm.execCommand('indentAuto');
        }
      }
    }
    v.selectedElements = ids;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // toggleArtic()

/**
 * Shifts element (rests, note) up/down diatonically by pitch name (1 or 7 diatonic steps)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {int} deltaPitch (-1, -7, +2)
 * @param {boolean} shiftChromatically
 */
export function shiftPitch(v, cm, deltaPitch = 0, shiftChromatically = false) {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    let ids = speed.filterElements(v.selectedElements, v.xmlDoc);
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let i;
    for (i = 0; i < ids.length; i++) {
      let id = ids[i];
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (!el) continue;
      let chs = Array.from(el.querySelectorAll('note,rest,mRest,multiRest'));
      if (chs.length > 0) {
        // shift many elements
        chs.forEach((ele) => replaceInEditor(cm, pitchMover(v, ele, deltaPitch, shiftChromatically), true));
      } else if (['note', 'rest', 'mRest', 'multiRest'].includes(el.nodeName)) {
        // shift one element
        replaceInEditor(cm, pitchMover(v, el, deltaPitch, shiftChromatically), true);
      }
    }
    v.selectedElements = ids;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // shiftPitch()

/**
 * In/decrease duration of selected element (ignore, when no duration)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} what ('increase', 'decrease')
 */
export function modifyDuration(v, cm, what = 'increase') {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    speed.filterElements(v.selectedElements, v.xmlDoc).forEach((id) => {
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (el) {
        let dur = el.getAttribute('dur');
        if (dur) {
          let i = att.dataDurationCMN.indexOf(dur);
          i = what === 'increase' ? i - 1 : i + 1; // increase: go up the array to the longer values
          i = Math.min(Math.max(0, i), att.dataDurationCMN.length - 1);
          el.setAttribute('dur', att.dataDurationCMN.at(i));
          replaceInEditor(cm, el);
        }
      }
      utils.setCursorToId(cm, id); // to select new element
    });
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // modifyDuration()

/**
 * Toggles a @dots="1" into a note (or all allowed elements in attAugmentDots)
 * or removes it if already present.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function toggleDots(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    speed.filterElements(v.selectedElements, v.xmlDoc).forEach((id) => {
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (el && att.attAugmentDots.includes(el.nodeName)) {
        if (el.hasAttribute('dots') && el.getAttribute('dots') === '1') {
          el.removeAttribute('dots');
        } else {
          el.setAttribute('dots', '1');
        }
        replaceInEditor(cm, el);
      }
      utils.setCursorToId(cm, id); // to select new element
    });
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    handleEditorChanges();
  });
} // toggleDots()

/**
 * Moves selected elements to next staff (without checking boundaries)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {boolean} upwards
 */
export function moveElementToNextStaff(v, cm, upwards = true) {
  withSingleUndoStep(cm, () => {
    console.debug('moveElementToNextStaff(' + (upwards ? 'up' : 'down') + ')');
    v.loadXml(cm.getValue());
    let ids = speed.filterElements(v.selectedElements, v.xmlDoc);
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let i;
    let noteList;
    for (i = 0; i < ids.length; i++) {
      let id = ids[i];
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (!el) continue;
      if (['note', 'chord', 'rest', 'mRest', 'multiRest'].includes(el.nodeName)) {
        staffMover(cm, el, upwards);
      } else if ((noteList = utils.findNotes(id))) {
        let noteId;
        for (noteId of noteList) {
          console.debug('moving: ' + noteId);
          let sel = v.xmlDoc.querySelector('[*|id="' + noteId + '"]');
          staffMover(cm, sel, upwards);
        }
      }
    }
    v.selectedElements = ids;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // moveElementToNextStaff()

/**
 * Adds beam element
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} elementName
 * @returns
 */
export function addBeamElement(v, cm, elementName = 'beam') {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    v.selectedElements = speed.filterElements(v.selectedElements, v.xmlDoc);
    v.selectedElements = utils.sortElementsByScorePosition(v.selectedElements);
    if (v.selectedElements.length <= 1) return;
    // console.info('addBeamElement(' + elementName +
    //   '): selectedElements:', v.selectedElements);
    let id1 = v.selectedElements[0]; // xml:id string
    let parentId;
    if ((parentId = utils.insideParent(id1, 'chord'))) id1 = parentId;
    let id2 = v.selectedElements[v.selectedElements.length - 1];
    if ((parentId = utils.insideParent(id2, 'chord'))) id2 = parentId;
    let n1 = v.xmlDoc.querySelector('[*|id="' + id1 + '"]');
    let n2 = v.xmlDoc.querySelector('[*|id="' + id2 + '"]');
    let par1 = n1.parentNode;
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    // let checkPoint = buffer.createCheckpoint(); TODO
    // add beam element, if selected elements have same parent
    // TODO check whether inside tuplets and accept that as well
    if (par1.getAttribute('xml:id') === n2.parentNode.getAttribute('xml:id')) {
      let beam = document.createElementNS(dutils.meiNameSpace, elementName);
      let uuid = utils.generateXmlId(elementName, v.xmlIdStyle);
      beam.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
      par1.insertBefore(beam, n1);
      let nodeList = par1.childNodes;
      let insert = false;
      for (let i = 0; i < nodeList.length; i++) {
        if (nodeList[i].nodeType === Node.TEXT_NODE) continue;
        if (nodeList[i].getAttribute('xml:id') === id1) insert = true;
        if (nodeList[i].getAttribute('xml:id') === id2) {
          let n = nodeList[i].cloneNode(); // make a copy for replacement later
          beam.appendChild(nodeList[i--]);
          replaceInEditor(cm, n, true, new Array(beam));
          cm.execCommand('indentAuto');
          break;
        }
        if (insert) {
          removeInEditor(cm, nodeList[i]);
          beam.appendChild(nodeList[i--]);
        }
      }
      // buffer.groupChangesSinceCheckpoint(checkPoint); // TODO
      v.selectedElements = [];
      v.selectedElements.push(uuid);
      addApplicationInfo(v, cm);
      cm.blockChanges = false;
      v.allowCursorActivity = true; // update notation again
      handleEditorChanges();
    } else {
      console.log('Cannot add ' + elementName + ' element, selected elements have different parents.');
      v.allowCursorActivity = true; // update notation again
      cm.blockChanges = false;
    }
  });
} // addBeamElement()

/**
 * Adds beamSpan element to selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @returns
 */
export function addBeamSpan(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    v.loadXml(cm.getValue());
    if (v.selectedElements.length < 1) return;
    // select chords instead of individual notes
    for (let i = 0; i < v.selectedElements.length; i++) {
      let chord = utils.insideParent(v.selectedElements[i], 'chord');
      if (chord && !v.selectedElements.includes(chord)) {
        v.selectedElements.unshift(chord);
        i++;
      }
    }
    v.selectedElements = speed.filterElements(v.selectedElements, v.xmlDoc, ['chord', 'note']);
    v.selectedElements = utils.sortElementsByScorePosition(v.selectedElements);
    let id1 = v.selectedElements[0]; // xml:id string
    let id2 = v.selectedElements[v.selectedElements.length - 1];
    // add control like element <octave @startid @endid @dis @dis.place>
    let beamSpan = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'beamSpan');
    let uuid = utils.generateXmlId('beamSpan', v.xmlIdStyle);
    beamSpan.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    beamSpan.setAttribute('startid', '#' + id1);
    beamSpan.setAttribute('endid', '#' + id2);
    beamSpan.setAttribute('plist', v.selectedElements.map((e) => '#' + e).join(' '));
    let n1 = v.xmlDoc.querySelector('[*|id="' + id1 + '"]');
    n1.closest('measure').appendChild(beamSpan);
    let sc = cm.getSearchCursor(new RegExp(`xml:id=["']${id1}["']`));
    if (sc.findNext()) {
      let p1 = utils.moveCursorToEndOfMeasure(cm, sc.from());
      cm.replaceRange(dutils.xmlToString(beamSpan) + '\n', cm.getCursor());
      cm.indentLine(p1.line, 'smart'); // TODO
      cm.indentLine(p1.line + 1, 'smart');
      utils.setCursorToId(cm, uuid);
    }
    v.selectedElements = [];
    v.selectedElements.push(uuid);
    v.lastNoteId = id2;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // addBeamSpan()

/**
 * Adds an octave element and modifies notes inside selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} disPlace ('above', 'below')
 * @param {string} dis (8, 15, 22)
 * @returns
 */
export function addOctaveElement(v, cm, disPlace = 'above', dis = '8') {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    if (v.selectedElements.length < 1) {
      return;
    }
    // allow only note and chord elements
    v.selectedElements = speed.filterElements(v.selectedElements, v.xmlDoc, ['note', 'chord']);
    console.info('addOctaveElement selectedElements:', v.selectedElements);

    let id1 = v.selectedElements[0]; // xml:id string
    let id2 = v.selectedElements[v.selectedElements.length - 1];

    // add control like element <octave @startid @endid @dis @dis.place>
    let octave = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'octave');
    let uuid = utils.generateXmlId('octave', v.xmlIdStyle);
    octave.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    octave.setAttribute('startid', '#' + id1);
    octave.setAttribute('endid', '#' + id2);
    octave.setAttribute('dis', dis);
    octave.setAttribute('dis.place', disPlace);
    let n1 = v.xmlDoc.querySelector('[*|id="' + id1 + '"]');
    n1?.closest('measure').appendChild(octave);

    // add it to CodeMirror
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    // let checkPoint = buffer.createCheckpoint(); TODO
    let sc = cm.getSearchCursor(new RegExp(`xml:id=["']${id1}["']`));
    if (sc.findNext()) {
      let p1 = utils.moveCursorToEndOfMeasure(cm, sc.from());
      cm.replaceRange(dutils.xmlToString(octave) + '\n', cm.getCursor());
      cm.indentLine(p1.line, 'smart'); // TODO
      cm.indentLine(p1.line + 1, 'smart');
      utils.setCursorToId(cm, uuid);
    }
    // find plist and modify elements
    findAndModifyOctaveElements(cm, v.xmlDoc, id1, id2, disPlace, dis);
    // buffer.groupChangesSinceCheckpoint(checkPoint); // TODO
    v.selectedElements = [];
    v.selectedElements.push(uuid);
    v.lastNoteId = id2;
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // addOctaveElement()

/**
 * Adds a vertical group attribute (vgrp) to all selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @returns
 */
export function addVerticalGroup(v, cm) {
  withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    v.selectedElements = speed.filterElements(v.selectedElements, v.xmlDoc);
    if (v.selectedElements.length < 1) return;
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let value = 1;
    let existingValues = []; // search for existing vgrp values on SVG page
    // look to current page SVG dynam@vgrp, dir@vgrp, hairpin@vgrp, pedal@vgrp
    // and increment value if already taken
    document.querySelectorAll('g[data-vgrp]').forEach((e) => {
      let value = parseInt(e.getAttribute('data-vgrp'));
      if (existingValues.indexOf(value) < 0) existingValues.push(value);
    });
    while (existingValues.indexOf(value) >= 0) value++; // increment until unique
    v.selectedElements.forEach((id) => {
      let el = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (!el) {
        console.warn('No such element in xml document: ' + id);
      } else if (att.attVerticalGroup.includes(el.nodeName)) {
        el.setAttribute('vgrp', value);
        replaceInEditor(cm, el, true);
        cm.execCommand('indentAuto');
      } else {
        console.warn('Vertical group not supported for ', el);
      }
    });
    addApplicationInfo(v, cm);
    cm.blockChanges = false;
    v.allowCursorActivity = true; // update notation again
    handleEditorChanges();
  });
} // addVerticalGroup()

/**
 * Creates a fileDesc element (with titleStmt/title and pubStmt children)
 * and appends it to meiHead
 * @param {Viewer} v
 * @param {Element} meiHead
 * @returns {Element} the newly created fileDesc element
 */
export function addFileDesc(v, meiHead) {
  let fileDesc = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'fileDesc');
  fileDesc.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('fileDesc', v.xmlIdStyle));

  let titleStmt = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'titleStmt');
  titleStmt.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('titleStmt', v.xmlIdStyle));
  let title = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'title');
  title.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('title', v.xmlIdStyle));
  titleStmt.appendChild(title);

  let pubStmt = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'pubStmt');
  pubStmt.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('pubStmt', v.xmlIdStyle));

  fileDesc.appendChild(titleStmt);
  fileDesc.appendChild(pubStmt);

  // meiHead sub-elements mandatory order: altId (optional), fileDesc (required), encodingDesc, workList, revisionDesc (all optional)
  const nextSibling = Array.from(meiHead.children).find((c) =>
    ['encodingDesc', 'workList', 'revisionDesc'].includes(c.localName)
  );
  meiHead.insertBefore(fileDesc, nextSibling ?? null);

  return fileDesc;
} // addFileDesc()

/**
 * Adds an application element to appInfo or updates its date, if already there
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function addApplicationInfo(v, cm) {
  if (document.getElementById('addApplicationNote').checked && v.currentMeiProfile !== 'Basic') {
    let meiHead = v.xmlDoc.querySelector('meiHead');
    if (!meiHead) {
      return false;
    }

    // application tree for mei-friend is created, if not present
    let encodingDesc = meiHead.querySelector('encodingDesc');
    if (!encodingDesc) {
      encodingDesc = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'encodingDesc');
      encodingDesc.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('encodingDesc', v.xmlIdStyle));

      // meiHead sub-elements mandatory order: altId, fileDesc (required), encodingDesc, workList, revisionDesc
      let fileDesc = meiHead.querySelector('fileDesc');
      if (!fileDesc) {
        fileDesc = addFileDesc(v, meiHead);
      }
      fileDesc.after(encodingDesc);
    }

    let appInfo = meiHead.querySelector('appInfo');
    if (!appInfo) {
      appInfo = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'appInfo');
      appInfo.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('appInfo', v.xmlIdStyle));
      encodingDesc.appendChild(appInfo);
    }

    // find first application element with a child node "name" and the text content "mei-friend",
    // remove any other mei-friend application elements
    let application;
    let found = false;
    for (let a of v.xmlDoc.querySelectorAll('application > name')) {
      if (a.textContent === 'mei-friend') {
        if (!found) {
          application = a.parentElement;
          found = true;
        } else {
          a.parentElement?.remove();
        }
      }
    }
    if (!application) {
      application = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'application');
      application.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('application', v.xmlIdStyle));
      application.setAttribute('startdate', utils.toISOStringLocal(new Date()));
      // name child
      let name = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'name');
      name.textContent = 'mei-friend';
      name.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('name', v.xmlIdStyle));
      // p child
      let p = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'p');
      p.textContent = 'First edit by mei-friend ' + version + '.';
      p.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('p', v.xmlIdStyle));
      application.appendChild(name);
      application.appendChild(p);
      appInfo.appendChild(application);
    }
    // update mei-friend application usage
    application.setAttribute('version', version);
    application.setAttribute('enddate', utils.toISOStringLocal(new Date()));

    // replace modified meiHead in editor
    const range = replaceInEditor(cm, meiHead, false, [], true);
    if (!utils.isEmptyObject(range)) {
      for (let l = range.start.line; l <= range.end.line; l++) {
        cm.indentLine(l, 'smart');
      }
    }
    return true;
  }
} // addApplicationInfo()

/**
 * Wrapper function to utils.cleanAccid() for cleaning
 * superfluous @accid.ges attributes
 * Aug 2023: Replaced by checkAccidGes()
 * @param {Viewer} v
 * @param {CodeMirror} cm
 */
export function cleanAccid(v, cm) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    v.loadXml(cm.getValue(), true);
    utils.cleanAccid(v.xmlDoc, cm);
    v.allowCursorActivity = true;
    cm.blockChanges = false;
  });
} // cleanAccid()

/**
 * Wrapper function for renumbering measure numberlike attribute (@n), see
 * utils.renumberMeasures(). When change is false, only computes the new numbers.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {boolean} change whether to write the new numbers into the encoding
 * @param {Object} options renumbering options, see utils.renumberMeasures()
 * @returns {Array<Object>} one entry per measure: {measure, oldN, newN, notes}
 */
export function renumberMeasures(v, cm, change = false, options = {}) {
  let result = [];
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    v.loadXml(cm.getValue(), true);
    result = utils.renumberMeasures(v, cm, options, change);
    const changed = change && result.some((r) => r.oldN !== r.newN);
    if (changed) {
      if (document.getElementById('showFacsimilePanel').checked) facs.loadFacsimile(v.xmlDoc);
      addApplicationInfo(v, cm);
    }
    cm.blockChanges = false;
    v.allowCursorActivity = true;
    if (changed) handleEditorChanges();
  });
  return result;
} // renumberMeasures()

/**
 * Converts all attributes of the encoding that can be expressed as elements into
 * these elements (e.g., note@accid -> accid, note@tie -> tie, note@slur -> slur,
 * staffDef@clef.shape -> clef), see attribute-conversion.js, and reloads the
 * encoding into the editor as a single undo step. In test mode, the encoding
 * remains unchanged and only the result is returned.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Object} options
 * @param {Array<string>} options.groups attribute groups to be converted (see attribute-conversion.js)
 * @param {boolean} options.test only report what would be converted
 * @param {boolean} options.reverse convert elements to attributes instead
 *   (attribute-conversion.js convertElementsToAttributes())
 * @param {boolean} options.selection restrict the conversion to the elements in the
 *   editor selection, if text is selected (see elementsInSelection())
 * @returns {Object} result of attribute-conversion.js convertAttributesToElements()
 *   or convertElementsToAttributes(), with result.scoped = true if restricted to the selection
 */
export function convertAttributesToElements(v, cm, options = {}) {
  const startTime = Date.now();
  v.allowCursorActivity = false;
  cm.blockChanges = true;
  const cursorPosition = cm.getCursor();
  const scrollInfo = cm.getScrollInfo();

  v.loadXml(cm.getValue(), true);
  const selected = options.selection ? elementsInSelection(v.xmlDoc, cm) : null;
  const scope = selected ? (el) => selected.has(el) : undefined;
  const indent = cm.getOption('indentWithTabs') ? '\t' : ' '.repeat(cm.getOption('indentUnit') || 2);
  const result = options.reverse
    ? convertEls(v.xmlDoc, { groups: options.groups, scope })
    : convertAttrs(v.xmlDoc, {
        generateId: (nodeName) => utils.generateXmlId(nodeName, v.xmlIdStyle),
        indent: indent,
        groups: options.groups,
        scope,
      });
  result.scoped = !!selected;
  const total = Object.values(result.counts).reduce((sum, n) => sum + n, 0);

  if (total > 0 && !options.test) {
    withSingleUndoStep(cm, () => {
      // new xml:ids are appended last; sort them to be the first attribute
      result.changedElements.forEach((el) => dutils.sortNodeAttributes(el));
      cm.setValue(serializeXmlDocument(v.xmlDoc, cm.getValue()));
      addApplicationInfo(v, cm);
      cm.setCursor(cursorPosition);
    });
    cm.scrollIntoView({
      left: scrollInfo.left,
      top: scrollInfo.top,
      right: scrollInfo.left + scrollInfo.width,
      bottom: scrollInfo.top + scrollInfo.height,
    });
  } else {
    v.loadXml(cm.getValue(), true); // discard any DOM changes
  }
  v.allowCursorActivity = true;
  cm.blockChanges = false;
  if (total > 0 && !options.test) handleEditorChanges();
  console.log(
    (options.reverse ? 'convertElementsToAttributes()' : 'convertAttributesToElements()') +
      (options.test ? ' (test): ' : ': '),
    result.counts,
    '(Processing time: ' + (Date.now() - startTime) / 1000 + ' s)'
  );
  return result;
} // convertAttributesToElements()

/**
 * Returns the elements of xmlDoc whose start tag lies within the (primary)
 * selection of the editor, or null if no text is selected. xmlDoc must be parsed
 * from the current editor content. Elements are located in the text in document
 * order, by their xml:id or, if they have none, by their tag name.
 * @param {Document} xmlDoc
 * @param {CodeMirror} cm
 * @returns {Set<Element>|null}
 */
export function elementsInSelection(xmlDoc, cm) {
  if (!cm.somethingSelected()) return null;
  const from = cm.indexFromPos(cm.getCursor('from'));
  const to = cm.indexFromPos(cm.getCursor('to'));
  const text = cm.getValue();
  const selected = new Set();
  // start of the next tag with this name (not, e.g., <notesStmt> for <note>) at or after start
  const findTag = (name, start) => {
    for (let i = text.indexOf('<' + name, start); i >= 0; i = text.indexOf('<' + name, i + 1)) {
      if (/[\s/>]/.test(text[i + name.length + 1] || '')) return i;
    }
    return -1;
  };
  let pos = 0;
  const walker = xmlDoc.createTreeWalker(xmlDoc.documentElement, NodeFilter.SHOW_ELEMENT);
  for (let el = walker.currentNode; el; el = walker.nextNode()) {
    const id = el.getAttribute('xml:id');
    let idx = -1;
    if (id) {
      let i = text.indexOf('xml:id="' + id + '"', pos);
      if (i < 0) i = text.indexOf("xml:id='" + id + "'", pos);
      if (i >= 0) idx = text.lastIndexOf('<', i);
    }
    if (idx < 0) idx = findTag(el.nodeName, pos);
    if (idx < 0) continue;
    if (idx >= to) break;
    pos = idx + 1;
    if (idx >= from) selected.add(el);
  }
  return selected;
} // elementsInSelection()

/**
 * Function for adding/removing/changing xml:ids in xmlDoc & reloading MEI into cm.
 * When a non-empty CodeMirror selection exists, only the selected XML is
 * processed. For incomplete XML selections, xml:ids are identified by regex.
 * Mode 'change' assigns a new xml:id (in the current xml:id style) to each
 * element and updates all references (data.URI attributes) within the encoding.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {'add'|'remove'|'change'} mode
 * @param {Array<string>} selectedElements optional, array of node names,
 *                                         adds/removes only from these elements
 * @param {boolean} showReport optional, whether to show a report alert after manipulation
 * @param {Function} onDone optional, called with the report once the manipulation
 *   has been applied (or discarded): {added, removed, kept, changed, references,
 *   cancelled, inSelection, keptIds}. Mode 'change' asks the user to confirm first,
 *   so the call may happen well after manipulateXmlIds() has returned.
 */
export function manipulateXmlIds(v, cm, mode = 'add', selectedElements = [], showReport = true, onDone = null) {
  const removeIds = mode === 'remove';
  const changeIds = mode === 'change';
  let startTime = Date.now();
  let waitingTime = 0; // time spent waiting for the user to confirm (not counted as processing time)
  // kept: xml:ids not removed because pointed to; changed: existing xml:ids replaced by new ones;
  // references: pointers (data.URI attribute values) updated to changed xml:ids
  let report = { added: 0, removed: 0, kept: 0, changed: 0, references: 0, keptIds: [] };
  const idMap = new Map(); // old xml:id -> new xml:id (mode 'change')
  let skipList = new Set(); // xml:ids that are pointed to and will not be removed
  let existingIds = new Set(); // xml:ids present in the document (to guarantee uniqueness of new ones)

  v.allowCursorActivity = false;
  cm.blockChanges = true;

  // Save cursor position and editor viewport, restore after XML id updates
  let cursorPosition = cm.getCursor();
  let scrollInfo = cm.getScrollInfo();

  // Determine whether a non-empty selection exists in CodeMirror
  const cmSel = cm.listSelections()[0];
  const selFrom =
    cmSel.anchor.line < cmSel.head.line || (cmSel.anchor.line === cmSel.head.line && cmSel.anchor.ch <= cmSel.head.ch)
      ? cmSel.anchor
      : cmSel.head;
  const selTo = selFrom === cmSel.anchor ? cmSel.head : cmSel.anchor;
  const hasSelection = selFrom.line !== selTo.line || selFrom.ch !== selTo.ch;

  // Load full XML document (needed for skipList and DOM manipulation)
  v.loadXml(cm.getValue(), true);

  const rootList = Array.from(v.xmlDoc.getElementsByTagName('mei'));
  const changedElements = []; // elements that received a new xml:id (need attribute sorting)

  if (removeIds) {
    // Build skipList from the full document so cross-references (also those
    // outside a selection) are respected when removing IDs
    collectPointedIds();
  } else {
    // Collect existing ids so that newly generated ids are guaranteed to be unique
    v.xmlDoc.querySelectorAll('[*|id]').forEach((el) => existingIds.add(el.getAttribute('xml:id')));
  }

  if (hasSelection) {
    // === Selection-only mode ===
    const selText = cm.getRange(selFrom, selTo);

    if (removeIds) {
      // Find all xml:ids present in the selected text by regex, then remove them
      // from the full XML DOM in a single pass — no fragment reconstruction needed
      const xmlIdPattern = /xml:id=["']([^"']+)["']/g;
      const idsToRemove = new Set();
      let m;
      while ((m = xmlIdPattern.exec(selText)) !== null) {
        if (skipList.has(m[1])) {
          report.kept++;
          report.keptIds.push(m[1]);
        } else idsToRemove.add(m[1]);
      }
      if (idsToRemove.size > 0) {
        for (const el of v.xmlDoc.querySelectorAll('[*|id]')) {
          if (idsToRemove.has(el.getAttribute('xml:id'))) {
            el.removeAttribute('xml:id');
            report.removed++;
          }
        }
      }
    } else {
      // addIds/changeIds: walk the DOM in document order, using the last xml:id before the
      // selection as a text-position anchor so the scan starts close to the
      // selection rather than at position 0 — critical for large files.
      const fullText = cm.getValue();
      const selStart = cm.indexFromPos(selFrom);
      const selEnd = cm.indexFromPos(selTo);

      // Scan backwards through the text prefix to find the last xml:id before selStart.
      const prefixText = fullText.slice(0, selStart);
      const lastDbl = prefixText.lastIndexOf('xml:id="');
      const lastSgl = prefixText.lastIndexOf("xml:id='");
      const lastIdPos = Math.max(lastDbl, lastSgl); // -1 when none found

      let textPos = 0;
      const treeWalker = v.xmlDoc.createTreeWalker(v.xmlDoc, NodeFilter.SHOW_ELEMENT);

      if (lastIdPos >= 0) {
        // 'xml:id=' is 7 chars, so lastIdPos+7 is the opening quote character.
        const quoteChar = fullText[lastIdPos + 7];
        const anchorId = fullText.slice(lastIdPos + 8, fullText.indexOf(quoteChar, lastIdPos + 8));
        const anchorEl = anchorId ? v.xmlDoc.querySelector(`[*|id="${CSS.escape(anchorId)}"]`) : null;
        if (anchorEl) {
          treeWalker.currentNode = anchorEl; // nextNode() starts just after this element
          textPos = lastIdPos + 1;
        }
      }

      // Walk forward from the anchor (or document root) in document order.
      // Stop as soon as the tracked text position passes selEnd.
      let el = treeWalker.nextNode();
      while (el) {
        if (el.hasAttribute('xml:id')) {
          const id = el.getAttribute('xml:id');
          const idxDbl = fullText.indexOf(`xml:id="${id}"`, textPos);
          const idxSgl = fullText.indexOf(`xml:id='${id}'`, textPos);
          const idIdx = idxDbl < 0 ? idxSgl : idxSgl < 0 ? idxDbl : Math.min(idxDbl, idxSgl);
          if (idIdx >= 0) {
            textPos = idIdx + 1;
            if (textPos > selEnd) break;
            if (
              changeIds &&
              idIdx >= selStart &&
              (selectedElements.length === 0 || selectedElements.includes(el.nodeName))
            ) {
              addXmlId(el);
            }
          }
        } else {
          const tagIdx = fullText.indexOf(`<${el.nodeName}`, textPos);
          if (tagIdx >= 0) {
            textPos = tagIdx + 1;
            if (tagIdx >= selEnd) break;
            if (tagIdx >= selStart && (selectedElements.length === 0 || selectedElements.includes(el.nodeName))) {
              addXmlId(el);
            }
          }
        }
        el = treeWalker.nextNode();
      }
    }
  } else {
    // === Full-document mode (no selection) ===
    const selectedSet = new Set(selectedElements);
    for (const root of rootList) {
      for (const el of [root, ...root.getElementsByTagName('*')]) {
        if (selectedSet.size > 0 && !selectedSet.has(el.nodeName)) continue;
        const id = el.getAttribute('xml:id');
        if (changeIds || (!removeIds && id === null)) {
          addXmlId(el);
        } else if (removeIds && id !== null) {
          if (skipList.has(id)) {
            report.kept++;
            report.keptIds.push(id);
          } else {
            el.removeAttribute('xml:id');
            report.removed++;
          }
        }
      }
    }
  }

  if (changeIds) updateReferences();

  // Changing xml:ids breaks links from outside the encoding: ask the user before
  // writing the changes into the editor (the blocking prompt keeps the encoding unchanged meanwhile)
  if (changeIds && report.changed + report.added > 0) {
    confirmChangeIds();
  } else {
    applyChanges();
  }

  // writes the modified DOM into the editor (as a single undo step), restores
  // selection/cursor and viewport, and reports the result
  function applyChanges() {
    withSingleUndoStep(cm, () => {
      if (changeIds && !hasSelection) {
        // keep selected elements (and last note) in the viewer selected under their new ids
        v.selectedElements = v.selectedElements.map((id) => idMap.get(id) || id);
        if (idMap.has(v.lastNoteId)) v.lastNoteId = idMap.get(v.lastNoteId);
      }

      // Serialize the modified full DOM back into the editor
      // (new xml:ids are appended last; sort them to be the first attribute)
      changedElements.forEach((e) => dutils.sortNodeAttributes(e));
      cm.setValue(serializeXmlDocument(v.xmlDoc, cm.getValue()));
      addApplicationInfo(v, cm);

      if (hasSelection) {
        // Restore the selection so the user can see the processed region
        cm.setSelection(selFrom, selTo);
      } else {
        cm.setCursor(cursorPosition);
      }
      reportAndFinish();
    });
  } // applyChanges()

  function reportAndFinish() {
    // Restore editor viewport for both paths so cm.setValue doesn't jump the view
    cm.scrollIntoView({
      left: scrollInfo.left,
      top: scrollInfo.top,
      right: scrollInfo.left + scrollInfo.width,
      bottom: scrollInfo.top + scrollInfo.height,
    });

    // reporting
    const scope = hasSelection ? ' in selection' : ' in encoding';
    let msg;
    if (removeIds) {
      msg = report.removed + ' xml:ids removed' + scope + ', ';
      msg += report.kept + ' xml:ids kept, because they are pointed to.';
    } else if (changeIds) {
      msg = report.changed + ' xml:ids changed and ' + report.added + ' new xml:ids added' + scope;
      msg += ', ' + report.references + ' references updated';
      let el = document.getElementById('selectIdStyle');
      msg += ' (xml:id style: ' + el.value + '; e.g., "' + el.options[el.options.selectedIndex].title + '").';
    } else {
      msg = report.added + ' new xml:ids added' + scope;
      if (report.added > 0) {
        let el = document.getElementById('selectIdStyle');
        msg += ' (xml:id style: ' + el.value + '; e.g., "' + el.options[el.options.selectedIndex].title + '")';
      }
      msg += '.';
    }
    msg += ' (Processing time: ' + (Date.now() - startTime - waitingTime) / 1000 + ' s)';
    console.log(msg);
    v.allowCursorActivity = true;
    cm.blockChanges = false;
    handleEditorChanges();

    // For selection mode: populate v.selectedElements with all xml:ids still present in
    // the restored selection so that both the immediate updateHighlight call here and the
    // one issued by the async Verovio re-render callback highlight the right elements.
    if (hasSelection) {
      const updatedSelText = cm.getRange(selFrom, selTo);
      const selIdsPattern = /xml:id=["']([^"']+)["']/g;
      let im;
      v.selectedElements = [];
      while ((im = selIdsPattern.exec(updatedSelText)) !== null) v.selectedElements.push(im[1]);
      v.updateHighlight(cm);
    }

    if (showReport) {
      v.showAlert(msg, 'success');
    }
    if (onDone) onDone({ ...report, inSelection: hasSelection, cancelled: false });
  } // reportAndFinish()

  // collects all xml:ids that are pointed to (by data.URI attributes) into skipList
  function collectPointedIds() {
    for (const root of rootList) {
      for (const el of [root, ...root.getElementsByTagName('*')]) {
        for (const attr of el.attributes) {
          if (dataURISet.has(attr.name) && attr.value) {
            // split value string by whitespace
            attr.value.split(/\s+/).forEach((v) => v && skipList.add(utils.rmHash(v)));
          }
        }
      }
    }
  } // collectPointedIds()

  // adds a new xml:id to el that is unique within the document;
  // replaces an existing xml:id (in place) and records it in idMap
  function addXmlId(el) {
    let id;
    do {
      id = utils.generateXmlId(el.nodeName, v.xmlIdStyle);
    } while (existingIds.has(id));
    existingIds.add(id);
    const oldId = el.getAttribute('xml:id');
    el.setAttributeNS(dutils.xmlNameSpace, 'xml:id', id);
    if (oldId === null) {
      changedElements.push(el); // new attribute appended last, needs sorting
      report.added++;
    } else {
      idMap.set(oldId, id);
      report.changed++;
    }
  } // addXmlId()

  // asks the user (in a blocking prompt) to confirm changing xml:ids, which breaks links
  // from outside the encoding; applies the changes when confirmed, discards them otherwise
  function confirmChangeIds() {
    const message = translator.lang.changeIdsConfirmation.text
      .replace('{changed}', report.changed)
      .replace('{added}', report.added)
      .replace('{references}', report.references)
      .split('\n\n')
      .map((paragraph) => '<p>' + paragraph + '</p>')
      .join('');
    const waitingSince = Date.now();
    v.showUserPrompt(
      message,
      [
        {
          label: translator.lang.changeIdsCancel.text,
          cancel: true,
          event: () => {
            v.hideUserPrompt();
            v.loadXml(cm.getValue(), true); // discard DOM changes
            v.allowCursorActivity = true;
            cm.blockChanges = false;
            console.log('Changing xml:ids cancelled by user.');
            if (onDone) onDone({ ...report, inSelection: hasSelection, cancelled: true });
          },
        },
        {
          label: translator.lang.changeIdsProceed.text,
          event: () => {
            v.hideUserPrompt();
            waitingTime = Date.now() - waitingSince;
            applyChanges();
          },
        },
      ],
      'warning'
    );
  } // confirmChangeIds()

  // rewrites all references ('#id' or 'id' tokens in data.URI attributes) to changed xml:ids;
  // references to other files (e.g., 'other.mei#id') are left untouched
  function updateReferences() {
    if (idMap.size === 0) return;
    for (const root of rootList) {
      for (const el of [root, ...root.getElementsByTagName('*')]) {
        for (const attr of Array.from(el.attributes)) {
          if (!dataURISet.has(attr.name) || !attr.value) continue;
          let modified = false;
          const tokens = attr.value.split(/(\s+)/).map((token) => {
            const hash = token.startsWith('#');
            const newId = idMap.get(hash ? token.slice(1) : token);
            if (!newId) return token;
            modified = true;
            report.references++;
            return (hash ? '#' : '') + newId;
          });
          if (modified) attr.value = tokens.join('');
        }
      }
    }
  } // updateReferences()
} // manipulateXmlIds()

/**
 * Adds a zone element in editor (called from facsimile.js),
 * places it
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Object} rect
 * @param {boolean} addMeasure
 * @returns {string} uuid
 */
export function addZone(v, cm, rect, addMeasure = true) {
  return withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;

    // get current element id and nodeName from editor
    // TODO: take v.selectedElements instead; if more than one, add @facs to each
    let selectedId = utils.getElementIdAtCursor(cm);
    let selectedElement = v.xmlDoc.querySelector('[*|id="' + selectedId + '"]');
    if (!selectedElement) {
      v.allowCursorActivity = true;
      return '';
    }

    // create zone with all attributes
    let zone = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'zone');
    let uuid = utils.generateXmlId('zone', v.xmlIdStyle);
    zone.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    let x = Math.round(rect.getAttribute('x'));
    let y = Math.round(rect.getAttribute('y'));
    let width = Math.round(rect.getAttribute('width'));
    let height = Math.round(rect.getAttribute('height'));
    rect.setAttribute('id', uuid);
    zone.setAttribute('type', addMeasure ? 'measure' : selectedElement.nodeName);
    zone.setAttribute('ulx', x);
    zone.setAttribute('uly', y);
    zone.setAttribute('lrx', x + width);
    zone.setAttribute('lry', y + height);

    // check if current element a zone
    if (addMeasure && selectedElement.nodeName === 'zone' && selectedElement.parentElement.nodeName === 'surface') {
      // add zone to surface
      cm.execCommand('goLineEnd');
      cm.replaceRange('\n' + dutils.xmlToString(zone), cm.getCursor());
      cm.execCommand('indentAuto');
      let prevMeas = v.xmlDoc.querySelector('[facs="#' + selectedElement.getAttribute('xml:id') + '"]');
      if (prevMeas.nodeName !== 'measure') {
        // try to find closest measure element
        let m = prevMeas.closest('measure');
        if (!m) {
          v.allowCursorActivity = true;
          return ''; // and stop, if unsuccessful
        }
        prevMeas = m;
      }

      // Create new measure element
      let newMeas = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'measure');
      newMeas.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('measure', v.xmlIdStyle));
      newMeas.setAttribute('n', prevMeas.getAttribute('n') + '-new');
      newMeas.setAttribute('facs', '#' + uuid);

      // add to DOM
      prevMeas.after(newMeas);

      // navigate to prev measure element
      utils.setCursorToId(cm, prevMeas.getAttribute('xml:id'));
      cm.execCommand('toMatchingTag');
      cm.execCommand('goLineEnd');
      cm.replaceRange('\n' + dutils.xmlToString(newMeas), cm.getCursor());
      cm.execCommand('indentAuto');
      utils.setCursorToId(cm, uuid);

      // updating
      addApplicationInfo(v, cm);
      // v.updateData(cm, false, false);
      console.log('Editor: new zone ' + uuid + 'added.', rect);
      v.allowCursorActivity = true;
      cm.blockChanges = false;
      return uuid;

      // only add zone and a @facs for the selected element
    } else if (!addMeasure && att.attFacsimile.includes(selectedElement.nodeName)) {
      // find pertinent zone in surface for inserting new zone
      // TODO: retrieve correct surface element for selected source image from rect
      let facs = v.xmlDoc.querySelectorAll('[facs],[*|id="' + selectedId + '"');
      let i = Array.from(facs).findIndex((n) => n.isEqualNode(selectedElement));
      let referenceNodeId = utils.rmHash(facs[i === 0 ? i + 1 : i - 1].getAttribute('facs'));
      let referenceNode = v.xmlDoc.querySelector('[*|id="' + referenceNodeId + '"');
      console.log('addZone() referenceNode: ', referenceNode);
      if (!referenceNode) {
        console.log('addZone(): no reference element found with xml:id="' + referenceNodeId + '"');
        v.allowCursorActivity = true;
        cm.blockChanges = false;
        return '';
      }
      if (referenceNode.nodeName === 'surface') {
        referenceNode.appendChild(zone);
      } else {
        referenceNode.after(zone);
      }

      // add zone to editor
      utils.setCursorToId(cm, referenceNodeId);
      cm.execCommand('toMatchingTag');
      if (referenceNode.nodeName !== 'surface') {
        cm.execCommand('goLineEnd');
        cm.replaceRange('\n' + dutils.xmlToString(zone), cm.getCursor());
        cm.execCommand('indentAuto');
      } else {
        cm.execCommand('goLineStart');
        cm.replaceRange(dutils.xmlToString(zone), cm.getCursor());
        cm.execCommand('indentAuto');
        cm.execCommand('newlineAndIndent');
      }

      // add @facs to selected element
      selectedElement.setAttribute('facs', '#' + uuid);
      replaceInEditor(cm, selectedElement);
      utils.setCursorToId(cm, uuid);

      // updating
      addApplicationInfo(v, cm);
      // TODO: select zone in SVG
      console.log('Editor: new zone ' + uuid + 'added.', rect);
      v.allowCursorActivity = true;
      cm.blockChanges = false;
      handleEditorChanges();
      return uuid;
    } else {
      v.allowCursorActivity = true;
      cm.blockChanges = false;
      return '';
    }
  });
} // addZone()

/**
 * Removes a zone in editor, called from editor.js
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Element} zone
 * @param {boolean} removeMeasure
 * @returns
 */
export function removeZone(v, cm, zone, removeMeasure = false) {
  withSingleUndoStep(cm, () => {
    if (!zone) return;
    removeInEditor(cm, zone);
    let rect = document.querySelector('rect[id="' + zone.getAttribute('xml:id') + '"]');
    if (rect) rect.parentElement.removeChild(rect);
    let txt = document.querySelector('text[id="' + zone.getAttribute('xml:id') + '"]');
    if (txt) txt.parentElement.removeChild(txt);
    // find elements referring to this zone id via @facs and delete them
    let ms = v.xmlDoc.querySelectorAll('[facs="#' + zone.getAttribute('xml:id') + '"]');
    ms.forEach((e) => {
      if (removeMeasure) {
        removeInEditor(cm, e);
        e.remove();
      } else {
        e.removeAttribute('facs');
        replaceInEditor(cm, e);
      }
    });
  });
} // removeZone()

/**
 * Links every page beginning `<pb>` of the encoding to a `<surface>` of the
 * facsimile, adding only what is missing: a `<facsimile>` when there is none,
 * a `<surface>` (with a placeholder `<graphic>`) for every page that has none
 * yet, and `pb@facs` pointing to it. A page is matched to an existing surface
 * through `pb@facs`, else through `surface@n`, else by position (the n-th page
 * belongs to the n-th surface), so an encoding whose facsimile is already there
 * is linked up rather than given a second set of surfaces. Surfaces of pages
 * that no longer exist are left alone. When nothing is missing, the encoding is
 * not touched at all.
 * @param {Object} v
 * @param {Object} cm
 * @returns {Object} what was done: {pages, surfaces, surfacesAdded, pagesLinked,
 *   graphicsAdded, facsimileAdded}
 */
export function addFacsimile(v, cm) {
  const report = { pages: 0, surfaces: 0, surfacesAdded: 0, pagesLinked: 0, graphicsAdded: 0, facsimileAdded: false };
  const facsimile = v.xmlDoc.querySelector('facsimile');
  const pbs = Array.from(v.xmlDoc.querySelectorAll('pb'));
  report.pages = pbs.length;

  // the surfaces already there, and the ones a page can still be matched to
  const existingSurfaces = facsimile ? Array.from(facsimile.querySelectorAll('surface')) : [];
  report.surfaces = existingSurfaces.length;
  const unclaimed = new Set(existingSurfaces);
  const byN = new Map();
  existingSurfaces.forEach((s) => {
    const n = s.getAttribute('n');
    if (n !== null && !byN.has(n)) byN.set(n, s);
  });
  // pages already pointing at a surface claim it before the others are handed out
  const surfaceOf = new Map(); // pb -> surface
  pbs.forEach((pb) => {
    const target = utils.rmHash(pb.getAttribute('facs'));
    const surface = target && facsimile ? facsimile.querySelector('surface[*|id="' + target + '"]') : null;
    if (surface) {
      surfaceOf.set(pb, surface);
      unclaimed.delete(surface);
    }
  });

  // what has to be created, collected before anything is changed
  const toLink = []; // {pb, surface} pages that get a @facs to an existing surface
  const toAdd = []; // {pb, p} pages that get a new surface
  pbs.forEach((pb, p) => {
    if (surfaceOf.has(pb)) return;
    const byNumber = byN.get(String(p + 1));
    const surface = byNumber && unclaimed.has(byNumber) ? byNumber : unclaimed.values().next().value;
    if (surface) {
      unclaimed.delete(surface);
      surfaceOf.set(pb, surface);
      toLink.push({ pb, surface });
    } else {
      toAdd.push({ pb, p });
    }
  });
  // surfaces without a graphic, so that the facsimile can be filled in by hand
  const needGraphic = pbs
    .map((pb) => surfaceOf.get(pb))
    .filter((surface) => surface && !surface.querySelector('graphic'));

  report.pagesLinked = toLink.length;
  report.surfacesAdded = toAdd.length;
  report.graphicsAdded = needGraphic.length + toAdd.length;
  report.facsimileAdded = !facsimile;
  if (facsimile && toLink.length === 0 && toAdd.length === 0 && needGraphic.length === 0) {
    return report; // every page already has its surface: leave the encoding alone
  }

  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;

    let target = facsimile;
    if (!target) {
      target = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'facsimile');
      target.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('facsimile', v.xmlIdStyle));
      v.xmlDoc.querySelector('body').before(target);
    }

    const newSurfaces = toAdd.map(({ pb, p }) => {
      const surface = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'surface');
      surface.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('surface', v.xmlIdStyle));
      target.appendChild(surface);
      surfaceOf.set(pb, surface);
      addGraphic(surface, p);
      return surface;
    });
    needGraphic.forEach((surface) => addGraphic(surface, pbs.findIndex((pb) => surfaceOf.get(pb) === surface)));

    if (!facsimile) {
      // no facsimile yet: write the whole element before <body>
      insertFacsimileInEditor(target);
    } else {
      // keep the facsimile that is there and only add the new surfaces to it
      if (newSurfaces.length > 0 && !appendSurfacesInEditor(newSurfaces)) {
        // the facsimile could not be found in the editor (e.g. written as <facsimile/>):
        // fall back to writing the whole element anew
        removeInEditor(cm, facsimile);
        insertFacsimileInEditor(target);
      } else {
        needGraphic.forEach((surface) => replaceInEditor(cm, surface));
      }
    }

    // point the pages at their surface
    [...toLink.map((l) => l.pb), ...toAdd.map((a) => a.pb)].forEach((pb) => {
      pb.setAttribute('facs', '#' + surfaceOf.get(pb).getAttribute('xml:id'));
      replaceInEditor(cm, pb);
    });

    addApplicationInfo(v, cm);
    v.allowCursorActivity = true;
    cm.blockChanges = false;
    console.log('Editor: facsimile updated', report);
    handleEditorChanges();
  });
  return report;

  // placeholder graphic, to be filled in with the real image
  function addGraphic(surface, p) {
    const graphic = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'graphic');
    graphic.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('graphic', v.xmlIdStyle));
    graphic.setAttribute('target', 'Page-' + (p + 1)); // dummy values
    graphic.setAttribute('width', '0');
    graphic.setAttribute('height', '0');
    surface.appendChild(graphic);
  } // addGraphic()

  // writes the complete facsimile element before <body>
  function insertFacsimileInEditor(element) {
    const sc = cm.getSearchCursor('<body');
    if (!sc.findNext()) return;
    const from = sc.from();
    cm.setCursor(from);
    cm.replaceRange(dutils.xmlToString(element) + '\n', cm.getCursor());
    for (let l = from.line; l <= cm.getCursor().line; l++) cm.indentLine(l, 'smart');
    utils.setCursorToId(cm, element.getAttribute('xml:id'));
  } // insertFacsimileInEditor()

  // appends surfaces to the facsimile already in the editor, before its end tag
  function appendSurfacesInEditor(surfaces) {
    const sc = cm.getSearchCursor('</facsimile>');
    if (!sc.findNext()) return false;
    const from = sc.from();
    const text = surfaces.map((surface) => dutils.xmlToString(surface)).join('\n') + '\n';
    cm.replaceRange(text, from);
    for (let l = from.line; l <= from.line + text.split('\n').length; l++) cm.indentLine(l, 'smart');
    utils.setCursorToId(cm, surfaces[0].getAttribute('xml:id'));
    return true;
  } // appendSurfacesInEditor()
} // addFacsimile()

/**
 * Writes the transposition directive of the MEI toolbox into the pgHead of the first
 * scoreDef, or removes it again: a rend element marked with @type="transposition", so
 * that it is found again however the encoding has been edited in between. A pgHead is
 * created when the scoreDef has none, and removed again with the directive when it
 * holds nothing else.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} text the directive, line by line; an empty text removes the directive
 * @returns {string} 'added', 'removed' or '' when the encoding was left as it is
 */
export function setTranspositionDirective(v, cm, text = '') {
  const scoreDef = v.xmlDoc.querySelector('score > scoreDef') || v.xmlDoc.querySelector('scoreDef');
  if (!scoreDef) return '';
  const pgHead = childElement(scoreDef, 'pgHead');
  const directive = pgHead ? Array.from(pgHead.children).find(isDirective) : null;
  if (!text && !directive) return '';
  if (text && directive && directive.textContent === text.split('\n').join('')) return ''; // already says this

  return withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let what = '';
    try {
      if (!text) {
        // the pgHead goes with the directive when it was only there to carry it
        const element = pgHead.children.length === 1 && !ownText(pgHead) ? pgHead : directive;
        removeInEditor(cm, element);
        element.remove();
        what = 'removed';
      } else if (directive) {
        fillDirective(directive);
        replaceInEditor(cm, directive);
        what = 'added';
      } else if (insertDirective()) {
        what = 'added';
      }
      if (what) addApplicationInfo(v, cm);
    } finally {
      v.allowCursorActivity = true;
      cm.blockChanges = false;
    }
    if (what) handleEditorChanges();
    return what;
  });

  // the directive of an earlier run, whatever else the pgHead holds
  function isDirective(element) {
    return element.localName === 'rend' && element.getAttribute('type') === 'transposition';
  } // isDirective()

  function childElement(parent, name) {
    return Array.from(parent.children).find((c) => c.localName === name);
  } // childElement()

  // text of the element itself, without the text of its child elements
  function ownText(element) {
    return Array.from(element.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.nodeValue)
      .join('')
      .trim();
  } // ownText()

  /**
   * Builds the directive (and the pgHead, when the scoreDef has none) and writes it
   * into the editor: into the pgHead before its end tag, or, for a new pgHead, before
   * the staffGrp, where the content model of scoreDef gives pgHead its place. The
   * place in the editor is looked up before anything is changed, so that a pgHead that
   * cannot be found there leaves both the document and the editor as they are.
   * @returns {boolean} whether it could be written
   */
  function insertDirective() {
    const staffGrp = pgHead ? null : childElement(scoreDef, 'staffGrp');
    const position = pgHead ? endTagOf(pgHead) : startTagOf(staffGrp) || endTagOf(scoreDef);
    if (!position) return false;

    const rend = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'rend');
    rend.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('rend', v.xmlIdStyle));
    rend.setAttribute('type', 'transposition');
    const [halign, valign] = freeSlot();
    rend.setAttribute('halign', halign);
    rend.setAttribute('valign', valign);
    fillDirective(rend);
    let element = rend;
    if (pgHead) {
      pgHead.appendChild(rend);
    } else {
      element = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'pgHead');
      element.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('pgHead', v.xmlIdStyle));
      element.appendChild(rend);
      scoreDef.insertBefore(element, staffGrp || null);
    }
    cm.setCursor(position);
    cm.replaceRange(dutils.xmlToString(element) + '\n', cm.getCursor());
    for (let l = position.line; l <= cm.getCursor().line; l++) cm.indentLine(l, 'smart');
    utils.setCursorToId(cm, rend.getAttribute('xml:id'));
    return true;
  } // insertDirective()

  // writes the lines of the directive into the rend, separated by lb elements, since a
  // line break of a text in MEI is an element rather than a character
  function fillDirective(rend) {
    while (rend.firstChild) rend.removeChild(rend.firstChild);
    text.split('\n').forEach((line, i) => {
      if (i > 0) {
        const lb = v.xmlDoc.createElementNS(dutils.meiNameSpace, 'lb');
        lb.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('lb', v.xmlIdStyle));
        rend.appendChild(lb);
      }
      rend.appendChild(v.xmlDoc.createTextNode(line));
    });
  } // fillDirective()

  /**
   * Where in the page head to put the directive. Verovio places every rend of a pgHead
   * at the corner its @halign and @valign name and does not flow them, so the directive
   * looks for a side of its own first: the right one, or the left one when the title
   * block already writes anything down the right. Only when it uses both does the
   * directive share a side, in a band (top, middle, bottom) that is still free there.
   * @returns {string[]} halign and valign
   */
  function freeSlot() {
    const rends = Array.from(pgHead?.children || []).filter((c) => c.localName === 'rend');
    // a rend that names neither is drawn where Verovio puts a title: centred at the top
    const sideOf = (rend) => rend.getAttribute('halign') || 'center';
    const used = new Set(rends.map(sideOf));
    const taken = new Set(rends.map((rend) => sideOf(rend) + ' ' + (rend.getAttribute('valign') || 'top')));
    const bandOn = (halign) => ['middle', 'bottom', 'top'].find((valign) => !taken.has(halign + ' ' + valign));
    const sides = ['right', 'left'];
    const ownSide = sides.find((halign) => !used.has(halign) && bandOn(halign));
    const halign = ownSide || sides.find((side) => bandOn(side)) || 'right';
    return [halign, bandOn(halign) || 'middle'];
  } // freeSlot()

  // position of the start tag of an element in the editor, found through its xml:id
  function startTagOf(element) {
    const id = element?.getAttribute('xml:id');
    if (!id) return null;
    const sc = cm.getSearchCursor(new RegExp('<' + element.nodeName + '\\s[^>]*?xml:id=["\']' + id + '["\']'));
    return sc.findNext() ? sc.from() : null;
  } // startTagOf()

  // position of the end tag of an element, searched from its start tag
  function endTagOf(element) {
    const start = startTagOf(element);
    if (!start) return null;
    const sc = cm.getSearchCursor('</' + element.nodeName, start);
    return sc.findNext() ? sc.from() : null;
  } // endTagOf()
} // setTranspositionDirective()

/**
 * Encloses/surrounds selected text in CodeMirror with the given XML tag name.
 * If tag name is not surrounded with left/right angle brackets, they will be added.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} tagString
 */
export function encloseSelectionWithTag(v, cm, tagString = '') {
  withSingleUndoStep(cm, () => {
    // remove brackets from beginning and end
    tagString = tagString.trim();
    if (tagString.startsWith('<')) tagString = tagString.substring(1);
    if (tagString.endsWith('>')) tagString = tagString.slice(0, -1);
    cm.listSelections().forEach((selection) => {
      let selectionText;
      if (selection.anchor.line > selection.head.line || selection.anchor.ch > selection.head.ch) {
        selectionText = cm.getRange(selection.head, selection.anchor);
      } else {
        selectionText = cm.getRange(selection.anchor, selection.head);
      }
      if (selection.anchor.line === selection.head.line && selection.anchor.ch === selection.head.ch) {
        // get complete tag, if only a cursor is selected
        let match = CodeMirror.findMatchingTag(cm, cm.getCursor());
        if (match) {
          let end = match.close ? match.close.to : match.open.to;
          cm.extendSelection(match.open.from, end);
          selectionText = cm.getRange(match.open.from, end);
        }
      }
      let newEncoding = '<' + tagString + '>';
      if (selectionText.includes(cm.lineSeparator())) newEncoding += cm.lineSeparator();
      newEncoding += selectionText;
      if (selectionText.includes(cm.lineSeparator())) newEncoding += cm.lineSeparator();
      newEncoding += '</' + tagString + '>';
      cm.replaceSelection(newEncoding, 'around', 'customOrigin');
      indentSelection(v, cm);
    });
  });
} // encloseSelectionWithTag()

/**
 * Creates and adds context menu to enclose selection with a tag,
 * the name of which is determined through that menu
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Element} node
 * @returns
 */
export function showTagEncloserMenu(v, cm, node = null) {
  let input;
  if (!node) {
    // create menu, if not yet there
    node = document.createElement('div');
    node.id = 'tagEncloserMenu';
    let span = document.createElement('span');
    span.id = 'selectTagNameForEnclosure';
    span.textContent = translator.lang.selectTagNameForEnclosure.text;
    input = document.createElement('input');
    input.setAttribute('autofocus', true);
    input.setAttribute('isContentEditable', true);
    let div = document.createElement('div');
    let cancelButton = document.createElement('input');
    cancelButton.setAttribute('type', 'button');
    cancelButton.classList.add('btn');
    cancelButton.classList.add('narrowButton');
    cancelButton.value = translator.lang.selectTagNameForEnclosureCancelButton.value;
    cancelButton.id = 'selectTagNameForEnclosureCancelButton';
    cancelButton.addEventListener('click', (ev) => {
      node?.parentElement?.removeChild(node);
      cm.focus();
    });
    let okButton = document.createElement('input');
    okButton.setAttribute('type', 'button');
    okButton.classList.add('btn');
    okButton.classList.add('narrowButton');
    okButton.value = translator.lang.selectTagNameForEnclosureOkButton.value;
    okButton.id = 'selectTagNameForEnclosureOkButton';
    okButton.addEventListener('click', (ev) => {
      this.encloseSelectionWithTag(v, cm, input.value);
      node?.parentElement?.removeChild(node);
      cm.focus();
    });
    node.appendChild(span);
    node.appendChild(input);
    div.appendChild(cancelButton);
    div.appendChild(okButton);
    node.appendChild(div);
  }
  cm.addWidget(cm.getCursor(), node, true);
  node.querySelector('input')?.focus();
  node.querySelector('input')?.select();

  if (input) {
    // add listener only first time
    input.addEventListener('keyup', (event) => {
      let tagString = event.target.value;
      let validName = utils.isValidElementName(tagString);
      let okButton = document.getElementById('selectTagNameForEnclosureOkButton');
      if (validName) {
        input.classList.remove('error');
        okButton.disabled = false;
        okButton.classList.remove('disabled');
      } else {
        input.classList.add('error');
        okButton.disabled = true;
        okButton.classList.add('disabled');
      }
      if (event.key === 'Enter' && validName) {
        event.preventDefault();
        this.encloseSelectionWithTag(v, cm, tagString);
        document.getElementById('surroundWithLastTagName').innerHTML = tagString;
        node?.parentElement?.removeChild(node);
        cm.focus();
      } else if (event.key === 'Escape') {
        node?.parentElement?.removeChild(node);
        cm.focus();
      }
    });
  }
  return node;
} // showTagEncloserMenu()

let previousMatch; // match object retrieved from CodeMirror.findMatchingTag (with open/close keys, if present)

/**
 * Updates variable previousMatch to remember any xml tag matching at cursor position
 * (called by beforeChange event emitted by CodeMirror)
 * @param {CodeMirror} cm
 */
export function updateMatch(cm) {
  previousMatch = CodeMirror.findMatchingTag(cm, cm.getCursor());
} // updateMatch()

/**
 * Updates matching tag name, if edit is within a tag name
 * @param {CodeMirror} cm
 */
export function updateMatchingTagName(cm, changeObj) {
  let cursor = cm.getCursor();
  let match = CodeMirror.findMatchingTag(cm, cursor);
  // console.debug('XXXXXX updateMatchingTagName(): changeObj: ', changeObj);
  // console.debug('XXXXXX updateMatchingTagName(): cursor: ', cursor);
  // console.debug('XXXXXX previousMatch: ', previousMatch);
  if (!match || !previousMatch) return;
  if (
    match.close &&
    match.close.from.ch < cursor.ch &&
    match.close.to.ch > cursor.ch &&
    match.close.from.line === cursor.line
  ) {
    // if within the ending tag
    // console.debug('XXXXXX within ending tag: ', match);
    if (utils.isValidElementName(match.close.tag) && previousMatch.open) {
      cm.blockChanges = true;
      cm.replaceRange('<' + match.close.tag, previousMatch.open.from, {
        ch: previousMatch.open.from.ch + previousMatch.open.tag.length + 1,
        line: previousMatch.open.from.line,
      });
      cm.blockChanges = false;
    }
  } else if (
    match.open &&
    match.open.from.ch < cursor.ch &&
    match.open.from.ch + match.open.tag.length + 1 >= cursor.ch &&
    match.open.from.line === cursor.line &&
    previousMatch &&
    previousMatch.open.from.line === cursor.line
  ) {
    // if within opening tag
    // console.debug('XXXXXX within opening tag: ', match);
    if (utils.isValidElementName(match.open.tag) && previousMatch.close) {
      let from = previousMatch.close.from;
      let to = previousMatch.close.to;
      // if in same line, correct x shift
      if (previousMatch.close.from.line === match.open.from.line) {
        let xShift = changeObj[0]?.text[0]?.length - changeObj[0]?.removed[0]?.length;
        from.ch += xShift;
        to.ch += xShift;
      }
      cm.blockChanges = true;
      cm.replaceRange('</' + match.open.tag + '>', from, to);
      cm.blockChanges = false;
    }
  }
} // updateMatchingTagName()

/**
 * Finds xmlNode in textBuffer and removes it (including empty line)
 * @param {CodeMirror} cm
 * @param {Element} xmlNode
 */
export function removeInEditor(cm, xmlNode) {
  let id = xmlNode.getAttribute('xml:id');
  let searchSelfClosing = '(?:<' + xmlNode.nodeName + `)(\\s+?)([^>]*?)(?:xml:id=["']` + id + `['"])([^>]*?)(?:/>)`;
  let sc = cm.getSearchCursor(new RegExp(searchSelfClosing));
  if (sc.findNext()) {
    console.debug(
      'removeInEditor() self closing element "' +
        id +
        '" from ln:' +
        sc.from().line +
        '/ch:' +
        sc.from().ch +
        ' to ln:' +
        sc.to().line +
        '/ch:' +
        sc.to().ch +
        '.'
    );
  } else {
    let searchFullElement =
      '(?:<' +
      xmlNode.nodeName +
      `)(\\s+?)([^>]*?)(?:xml:id=["']` +
      id +
      `["'])([\\s\\S]*?)(?:</` +
      xmlNode.nodeName +
      '[ ]*?>)';
    sc = cm.getSearchCursor(new RegExp(searchFullElement));
    if (sc.findNext()) {
      console.debug(
        'removeInEditor() full element "' +
          id +
          '" from ln:' +
          sc.from().line +
          '/ch:' +
          sc.from().ch +
          ' to ln:' +
          sc.to().line +
          '/ch:' +
          sc.to().ch +
          '.'
      );
    }
  }
  if (sc.atOccurrence) {
    sc.replace('');
    let c = cm.getCursor();
    for (let l = sc.from().line; l <= sc.to().line; l++) {
      if (isEmpty(cm.getLine(l))) {
        cm.setCursor(l, c.ch);
        cm.execCommand('deleteLine');
      }
    }
  } else {
    console.info('removeInEditor(): nothing removed for ' + id + '.');
  }
} // removeInEditor()

// Offset attributes that MEI allows on an element but Verovio (6.5.0) does not render there:
// these are neither written nor offered (probed 2026-12-22, each attribute on its own)
const visualOffsetNotRendered = {
  bracketSpan: ['ho'],
  gliss: ['ho', 'vo'],
  hairpin: ['ho'],
  lv: ['ho', 'startvo', 'endvo'],
  tie: ['ho', 'startvo', 'endvo'],
};

/**
 * Whether an element of that name takes the attribute found by visualOffsetAttribute()
 * @param {{name: string, elements: string[]}} attribute
 * @param {string} nodeName
 * @returns {boolean}
 */
function takesVisualOffset(attribute, nodeName) {
  return attribute.elements.includes(nodeName) && !visualOffsetNotRendered[nodeName]?.includes(attribute.name);
} // takesVisualOffset()

/**
 * The offset attribute that shiftVisualOffset() changes on an element, and the elements
 * that take it: @vo (up, down) or @ho (left, right); on a slur or tie whose start or end
 * handle is selected (Viewer.drawCurveHandles()) @startvo/@startho or @endvo/@endho.
 * @param {Viewer} v
 * @param {string} id
 * @param {string} direction "up" | "down" | "left" | "right"
 * @returns {{name: string, elements: string[]}}
 */
function visualOffsetAttribute(v, id, direction) {
  const vertical = ['up', 'down'].includes(direction);
  const handle = v.getCurveHandle(id); // 'start' | 'middle' | 'end'
  if (handle === 'middle') {
    return vertical ? { name: 'vo', elements: att.attVisualOffsetVo } : { name: 'ho', elements: att.attVisualOffsetHo };
  }
  return vertical
    ? { name: handle + 'vo', elements: att.attVisualOffset2Vo }
    : { name: handle + 'ho', elements: att.attVisualOffset2Ho };
} // visualOffsetAttribute()

/**
 * Whether shiftVisualOffset() in that direction changes anything, i.e.,
 * whether one of the selected elements takes @vo (up, down) or @ho (left, right)
 * @param {Viewer} v
 * @param {string} direction "up" | "down" | "left" | "right"
 * @returns {boolean}
 */
export function canShiftVisualOffset(v, direction = 'up') {
  if (!v.xmlDoc) return false;
  return v.selectedElements.some((id) => {
    const element = v.xmlDoc.querySelector('[*|id="' + id + '"]');
    if (!element) return false;
    if (v.getCurveHandle(id) === 'bulge') return true; // only shown where @bulge is drawn
    return takesVisualOffset(visualOffsetAttribute(v, id, direction), element.nodeName);
  });
} // canShiftVisualOffset()

/**
 * Modifies visual offset of element (@vo, @ho); on a slur, tie etc. with its start or end
 * handle selected, the offset of that end (@startvo, @startho, @endvo, @endho)
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} direction "up" | "down" | "left" | "right"
 * @param {number} increment increment value in vo virtual units (default: 0.5vo)
 * @returns
 */
export function shiftVisualOffset(v, cm, direction = 'up', increment = 0.5) {
  if (!['up', 'down', 'left', 'right'].includes(direction)) {
    console.warn('Editor shiftVisualOffset(): unknown direction "' + direction + '".');
    return;
  }
  changeVisualOffset(v, cm, [{ direction: direction, increment: increment }]);
} // shiftVisualOffset()

/**
 * Modifies the visual offset in both directions at once, as one undo step (a handle
 * dragged with the mouse, see Viewer.startCurveHandleDrag())
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {number} ho to the right, in virtual units (negative: to the left)
 * @param {number} vo upwards, in virtual units (negative: downwards)
 */
export function moveVisualOffset(v, cm, ho = 0, vo = 0) {
  const moves = [];
  if (ho) moves.push({ direction: 'right', increment: ho });
  if (vo) moves.push({ direction: 'up', increment: vo });
  if (moves.length > 0) changeVisualOffset(v, cm, moves);
} // moveVisualOffset()

/**
 * Changes the height of a slur or phrase through @bulge (the round handle beside the curve,
 * see Viewer.drawCurveHandles()): up and down by the increment in virtual units, left and
 * right moves the place of that height along the curve by 5 percent for half a unit;
 * written as pairs of height and place, e.g., bulge="3 50%".
 * Only the first pair of an existing @bulge is changed. Without one, the height starts from
 * what is drawn. Verovio takes the value as the least height: where notes are in the way,
 * the curve stays higher.
 * @param {Viewer} v
 * @param {Element} element
 * @param {Array<{direction: string, increment: number}>} moves
 * @returns {boolean} whether the attribute was written
 */
function changeBulge(v, element, moves) {
  const drawn = v.getCurveBulge();
  if (!drawn) return false;
  const round = (value) => Math.round(value * 1000) / 1000;
  // pairs of a distance and a place, the place with a percent sign (data.PERCENT), as in "3 50%"
  const values = (element.getAttribute('bulge') || '')
    .trim()
    .split(/\s+/)
    .map((value) => parseFloat(value));
  const given = values.length >= 2 && values.length % 2 === 0 && !values.some(isNaN);
  const pairs = given ? values : [Math.max(0.5, Math.round(drawn.height * 2) / 2), 50];
  for (const { direction, increment } of moves) {
    if (direction === 'up' || direction === 'down') {
      // up makes a curve that arches upwards higher, one that hangs flatter
      const sign = (direction === 'up') === drawn.above ? 1 : -1;
      pairs[0] = Math.max(0.5, round(pairs[0] + sign * increment));
    } else {
      const sign = direction === 'right' ? 1 : -1;
      pairs[1] = Math.min(95, Math.max(5, round(pairs[1] + sign * increment * 10)));
    }
  }
  // (without the percent sign Verovio draws the same, but the encoding is not valid)
  const bulge = pairs.map((value, i) => (i % 2 ? value + '%' : value)).join(' ');
  element.setAttribute('bulge', bulge);
  console.info('Editor changeBulge(): element ' + element.getAttribute('xml:id') + ' @bulge to ' + bulge);
  return true;
} // changeBulge()

/**
 * Applies the moves to the visual offset attributes of the selected elements
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Array<{direction: string, increment: number}>} moves
 */
function changeVisualOffset(v, cm, moves) {
  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    // v.loadXml(cm.getValue(), true); // force reload of xmlDoc
    for (let id of v.selectedElements) {
      let element = v.xmlDoc.querySelector('[*|id="' + id + '"]');
      if (!element) {
        console.warn('Editor changeVisualOffset(): element with id "' + id + '" not found.');
        continue;
      }
      let changed = v.getCurveHandle(id) === 'bulge' && changeBulge(v, element, moves);
      for (const { direction, increment } of changed ? [] : moves) {
        const attribute = visualOffsetAttribute(v, id, direction);
        if (!takesVisualOffset(attribute, element.nodeName)) {
          console.warn(
            'Editor changeVisualOffset(): element ' +
              id +
              ' of type ' +
              element.nodeName +
              ' takes no @' +
              attribute.name +
              '.'
          );
          continue;
        }
        let offset = parseFloat(element.getAttribute(attribute.name) || '0');
        offset = ['up', 'right'].includes(direction) ? offset + increment : offset - increment;
        offset = Math.round(offset * 1000) / 1000;
        Math.abs(offset) < 0.0001
          ? element.removeAttribute(attribute.name)
          : element.setAttribute(attribute.name, offset.toString());
        console.info(
          'Editor changeVisualOffset(): element ' +
            id +
            ' @' +
            attribute.name +
            ' ' +
            direction +
            ' by ' +
            increment +
            ' to ' +
            offset
        );
        changed = true;
      }
      if (!changed) continue;
      replaceInEditor(cm, element, true);
      addApplicationInfo(v, cm);
    } // for selectedElements
    v.allowCursorActivity = true;
    cm.blockChanges = false;
    handleEditorChanges();
  });
} // changeVisualOffset()

function isEmpty(str) {
  return !/\S/g.test(str);
} // isEmpty()

/**
 * Finds xmlNode in textBuffer and replaces it with new serialized content
 * @param {CodeMirror} cm CodeMirror object
 * @param {Element} xmlNode element to replace
 * @param {boolean} select keep node in editor selected? (important for auto indentation)
 * @param {Array[Element]} newNode an array of new nodes to replace the old one with
 * @param {boolean} replaceUnique replace unique elements without xml:id (special case, e.g. for <meiHead>)
 * @param {Object} searchFrom optional CodeMirror position to start searching from, e.g. the start
 * of the previous replacement when applying many edits in document order; if the element is
 * not found from there, the search is repeated from the start of the document
 * @returns {object} range {start: Pos, end: Pos} (-1 if nothing found) or empty object, if nothing to search for
 */
export function replaceInEditor(cm, xmlNode, select = false, newNode = [], replaceUnique = false, searchFrom = null) {
  dutils.cleanNode(xmlNode);
  // construct new MEI if newNode has elements
  let newMei = '';
  if (Array.isArray(newNode) && newNode.length > 0) {
    newMei = newNode.map((n) => dutils.xmlToString(n)).join('\n');
  } else {
    newMei = dutils.xmlToString(xmlNode);
  }
  // search in buffer
  let itemId = xmlNode.getAttribute('xml:id');
  let xmlIdCheck = '';
  if (itemId) {
    xmlIdCheck = `(\\s+?)([^>]*?)(?:xml:id=["']` + itemId + `['"])`;
  } else if (replaceUnique) {
    xmlIdCheck = ``;
  } else {
    console.warn('replaceInEditor(): no xml:id found for ' + xmlNode.nodeName + '.');
    return {};
  }
  let range = null;
  if (searchFrom) range = findElementRange(cm, xmlNode.nodeName, xmlIdCheck, searchFrom);
  if (!range) range = findElementRange(cm, xmlNode.nodeName, xmlIdCheck);
  if (!range) {
    console.info('replaceInEditor(): nothing replaced for ' + itemId + '.');
    return {
      start: -1,
      end: -1,
    };
  }
  const from = range.from;
  const lines = CodeMirror.splitLines(newMei);
  const to = CodeMirror.Pos(
    from.line + lines.length - 1,
    lines[lines.length - 1].length + (lines.length === 1 ? from.ch : 0)
  );
  cm.replaceRange(newMei, from, range.to);
  let c = cm.getCursor();
  for (let l = from.line; l <= to.line; l++) {
    cm.indentLine(l, 'smart');
    if (isEmpty(cm.getLine(l))) {
      cm.setCursor(l, c.ch);
      cm.execCommand('deleteLine');
    }
  }
  if (select) {
    cm.setSelection(from, to);
  }
  return {
    start: from,
    end: to,
  };
} // replaceInEditor()

/**
 * Sets an attribute on xmlNode and in its start tag in the editor, replacing an
 * existing value or appending the attribute. Unlike replaceInEditor(), the element
 * is not reserialized, so its content and formatting in the editor stay untouched.
 * @param {CodeMirror} cm
 * @param {Element} xmlNode element with xml:id
 * @param {string} attrName
 * @param {string} attrValue
 * @param {Object} searchFrom optional CodeMirror position to start searching from (see replaceInEditor())
 * @returns {object} range {start: Pos, end: Pos} of the start tag (-1 if nothing found) or empty object
 */
export function setAttributeInEditor(cm, xmlNode, attrName, attrValue, searchFrom = null) {
  xmlNode.setAttribute(attrName, attrValue);
  const itemId = xmlNode.getAttribute('xml:id');
  if (!itemId) {
    console.warn('setAttributeInEditor(): no xml:id found for ' + xmlNode.nodeName + '.');
    return {};
  }
  const xmlIdCheck = `(\\s+?)([^>]*?)(?:xml:id=["']` + itemId + `['"])`;
  let tag = null;
  if (searchFrom) tag = findStartTagRange(cm, xmlNode.nodeName, xmlIdCheck, searchFrom);
  if (!tag) tag = findStartTagRange(cm, xmlNode.nodeName, xmlIdCheck);
  if (!tag) {
    console.info('setAttributeInEditor(): element not found for ' + itemId + '.');
    return { start: -1, end: -1 };
  }
  const text = cm.getRange(tag.from, tag.to);
  const escapedName = attrName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const existing = new RegExp('(\\s' + escapedName + '\\s*=\\s*)(["\'])[^"\']*\\2');
  let newText;
  if (existing.test(text)) {
    newText = text.replace(existing, '$1$2' + attrValue + '$2');
  } else {
    const closing = tag.selfClosing ? text.lastIndexOf('/>') : text.lastIndexOf('>');
    newText =
      text.slice(0, closing).replace(/\s+$/, '') + ' ' + attrName + '="' + attrValue + '"' + text.slice(closing);
  }
  cm.replaceRange(newText, tag.from, tag.to);
  const lines = CodeMirror.splitLines(newText);
  const to = CodeMirror.Pos(
    tag.from.line + lines.length - 1,
    lines[lines.length - 1].length + (lines.length === 1 ? tag.from.ch : 0)
  );
  return { start: tag.from, end: to };
} // setAttributeInEditor()

/**
 * Finds the text range of an element's start tag in the editor, identified by
 * nodeName and the xmlIdCheck pattern. Only the text from the search start to the
 * element is scanned, so searching from a position close to the element is cheap.
 * @param {CodeMirror} cm
 * @param {string} nodeName
 * @param {string} xmlIdCheck regular expression source following the element name
 * @param {Object} [from] position to start searching from (default: start of document)
 * @returns {{from: Object, to: Object, selfClosing: boolean} | null}
 */
function findStartTagRange(cm, nodeName, xmlIdCheck, from = null) {
  const startTag = cm.getSearchCursor(new RegExp('<' + nodeName + xmlIdCheck), from);
  if (!startTag.findNext()) return null;
  // end of the start tag: first '>' after it ('>' cannot occur unescaped in attribute values)
  const tagEnd = cm.getSearchCursor('>', startTag.to());
  if (!tagEnd.findNext()) return null;
  const end = tagEnd.to();
  const selfClosing = end.ch >= 2 && cm.getRange(CodeMirror.Pos(end.line, end.ch - 2), end) === '/>';
  return { from: startTag.from(), to: end, selfClosing };
} // findStartTagRange()

/**
 * Finds the text range of an element in the editor: from its start tag to the end
 * of its self-closing tag or of its closing tag.
 * @param {CodeMirror} cm
 * @param {string} nodeName
 * @param {string} xmlIdCheck regular expression source following the element name
 * @param {Object} [from] position to start searching from (default: start of document)
 * @returns {{from: Object, to: Object} | null}
 */
function findElementRange(cm, nodeName, xmlIdCheck, from = null) {
  const tag = findStartTagRange(cm, nodeName, xmlIdCheck, from);
  if (!tag) return null;
  if (tag.selfClosing) return { from: tag.from, to: tag.to };
  const closeTag = cm.getSearchCursor(new RegExp('</' + nodeName + '[ ]*?>'), tag.to);
  if (!closeTag.findNext()) return null;
  return { from: tag.from, to: closeTag.to() };
} // findElementRange()

/**
 * Writes the expansion Verovio generates for an encoding without one into the
 * encoding, without repeating anything: the <expansion> element, and the sections
 * Verovio wraps the repeated measures in, as its @plist points to them. Only these
 * tags are inserted; the rest of the encoding stays as it is written.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Document} expandedDoc the encoding as Verovio expands it (expandAlways)
 * @returns {{expansionId: string, plist: string[], sections: string[]} | {error: string}}
 * error is 'none' (Verovio generated no expansion), 'mismatch' (its sections cannot
 * be told apart in the encoding) or 'ids' (an element needed to place them has no xml:id)
 */
export function addGeneratedExpansion(v, cm, expandedDoc) {
  const byId = (doc, id) => (id ? doc.querySelector('[*|id="' + id + '"]') : null);
  const idOf = (element) => element?.getAttribute('xml:id') || '';
  const expansion = expandedDoc.querySelector('music expansion');
  if (!expansion) return { error: 'none' };
  const parent = byId(v.xmlDoc, idOf(expansion.parentElement));
  if (!parent) return { error: 'mismatch' };

  // Walk the children of the expanded parent alongside those of the encoded one:
  // a section the encoding does not know wraps as many of the encoded children as
  // it has itself, its copies (xml:id ending in -rendN) stand for none of them.
  const children = Array.from(parent.children);
  const wrappers = []; // {verovioId, first, last, next}
  let i = 0;
  for (const child of expansion.parentElement.children) {
    if (child.nodeName === 'expansion') continue;
    const id = idOf(child);
    if (id && idOf(children[i]) === id) {
      i++;
    } else if (/-rend\d+$/.test(id) && !byId(v.xmlDoc, id)) {
      continue;
    } else if (child.nodeName === 'section' && !byId(v.xmlDoc, id)) {
      const count = child.children.length;
      if (count === 0 || i + count > children.length) return { error: 'mismatch' };
      wrappers.push({ verovioId: id, first: children[i], last: children[i + count - 1], next: children[i + count] });
      i += count;
    } else {
      i++; // an element without xml:id, which Verovio gave one
    }
  }
  if (i !== children.length || wrappers.length === 0) return { error: 'mismatch' };

  // where the tags go in the editor, found before anything is changed
  const idCheck = (id) => `(\\s+?)([^>]*?)(?:xml:id=["']` + id + `['"])`;
  const startTag = (element) =>
    idOf(element) ? findStartTagRange(cm, element.nodeName, idCheck(idOf(element))) : null;
  const parentTag = startTag(parent);
  if (!parentTag || parentTag.selfClosing) return { error: 'ids' };
  const newIds = new Map(); // xml:id Verovio gave a section -> the one it gets in the encoding
  const insertions = []; // {pos, text}
  for (const w of wrappers) {
    const first = startTag(w.first);
    // the section ends before the element following it, or after its last element
    const next = w.next ? startTag(w.next) : null;
    const last =
      next || !idOf(w.last) ? null : findElementRange(cm, w.last.nodeName, idCheck(idOf(w.last)), first?.from);
    if (!first || (!next && !last)) return { error: 'ids' };
    const id = utils.generateXmlId('section', v.xmlIdStyle);
    newIds.set(w.verovioId, id);
    insertions.push({ pos: first.from, text: '<section xml:id="' + id + '">\n' });
    insertions.push(next ? { pos: next.from, text: '</section>\n' } : { pos: last.to, text: '\n</section>' });
  }
  const plist = (expansion.getAttribute('plist') || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((ref) => newIds.get(utils.rmHash(ref)) || utils.rmHash(ref));
  const expansionId = utils.generateXmlId('expansion', v.xmlIdStyle);
  insertions.push({
    pos: parentTag.to,
    text: '\n<expansion xml:id="' + expansionId + '" plist="' + plist.map((id) => '#' + id).join(' ') + '"/>',
  });

  withSingleUndoStep(cm, () => {
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    // from the end of the encoding backwards, so that the positions found stay valid
    insertions.sort((a, b) => b.pos.line - a.pos.line || b.pos.ch - a.pos.ch);
    const lastLine = insertions[0].pos.line + insertions.length;
    cm.operation(() => {
      insertions.forEach((insertion) => cm.replaceRange(insertion.text, insertion.pos));
      for (let l = parentTag.from.line; l <= Math.min(lastLine, cm.lastLine()); l++) cm.indentLine(l, 'smart');
    });
    cm.blockChanges = false;
    v.allowCursorActivity = true;
  });
  handleEditorChanges();
  return { expansionId, plist, sections: Array.from(newIds.values()) };
} // addGeneratedExpansion()

// ############################################################################
// # (mostly) private functions                                               #
// ############################################################################

/**
 * Toggles and articulation for a given element (note)
 * @param {Element} note
 * @param {string} artic
 * @param {string} xmlIdStyle (Original, Base36, mei-friend, see viewer.js)
 * @returns {string} uuid of new artic
 */
function toggleArticForNote(note, artic, xmlIdStyle) {
  note = utils.attrAsElements(note);
  let articChildren;
  let add = false;
  let uuid = '';
  // check if articulations exist, as elements or attributes
  if (note.hasChildNodes() && (articChildren = note.querySelectorAll('artic')).length > 0) {
    // console.info('toggleArtic check children: ', articChildren);
    for (let articChild of articChildren) {
      let existingArtic = articChild.getAttribute('artic');
      if (existingArtic === artic) {
        articChild.remove();
        add = false;
      } else {
        add = true;
      }
    }
  } else {
    add = true;
  }
  if (add) {
    // add artic as element
    let articElement = document.createElementNS(dutils.meiNameSpace, 'artic');
    uuid = utils.generateXmlId('artic', xmlIdStyle);
    articElement.setAttributeNS(dutils.xmlNameSpace, 'xml:id', uuid);
    articElement.setAttribute('artic', artic);
    note.appendChild(articElement);
  } else if (note.querySelectorAll('artic').length === 0) {
    // remove text nodes when last artic in note/chord
    for (let i = note.childNodes.length - 1; i >= 0; i--) {
      if (note.childNodes[i].nodeType === Node.TEXT_NODE) {
        note.removeChild(note.childNodes[i]);
      }
    }
  }
  return uuid;
} // toggleArticForNote()

/**
 * Modifies an element's pitch up and down (i.e. manipulating @oct, @pname)
 * @param {Element} el
 * @param {number} deltaPitch (diatonic steps or chromatic steps, if flag below is set)
 * @param {boolean} shiftChromatically
 * @returns {Element} element with modified attributes
 * NOTE: when shifting chromatically, only semitones (+/-1) make sense!
 */
function pitchMover(v, el, deltaPitch, shiftChromatically = false) {
  let octValue = 4;
  let pnameValue = 'c';
  let accidValue = 'n';
  let octAttr;
  let pnameAttr;
  if (['note'].includes(el.nodeName)) {
    octAttr = 'oct';
    pnameAttr = 'pname';
  } else if (['rest', 'mRest', 'multiRest'].includes(el.nodeName)) {
    octAttr = 'oloc';
    pnameAttr = 'ploc';
  } else {
    return el;
  }

  // read attributes from element
  if (el.hasAttribute(octAttr)) octValue = parseInt(el.getAttribute(octAttr));
  if (el.hasAttribute(pnameAttr)) pnameValue = el.getAttribute(pnameAttr);

  // handle rests quickly and return
  if (octAttr === 'oloc') {
    let pi = att.pnames.indexOf(pnameValue) + deltaPitch;
    // secure octave transistion
    if (pi > att.pnames.length - 1) {
      pi -= att.pnames.length;
      octValue++;
    } else if (pi < 0) {
      pi += att.pnames.length;
      octValue--;
    }
    el.setAttribute(octAttr, octValue);
    el.setAttribute(pnameAttr, att.pnames[pi]);
    return el;
  } // treat rests

  // get key signature and create scale steps in base-40 system
  let keySig = dutils.getKeySigForNote(v.xmlDoc, el);
  // console.debug('Current keySig: ', keySig);
  let affectedNotes = dutils.getAffectedNotesFromKeySig(keySig);
  affectedNotes.b40numbers = affectedNotes.affectedNotes.map((n) => {
    let accid = affectedNotes.keySigAccid;
    if (n.length > 1) accid += n[1] === att.sharpSign ? 's' : 'f';
    return b40.pitchToBase40(n[0], accid);
  });
  let scaleShift = affectedNotes.affectedNotes.length * b40.intervals.P5;
  let scaleSteps =
    affectedNotes.keySigAccid === 'f'
      ? b40.diatonicSteps.map((v) => v - scaleShift)
      : b40.diatonicSteps.map((v) => v + scaleShift);
  scaleSteps = scaleSteps.map((v) => ((v % b40.base) + b40.base) % b40.base).sort((a, b) => a - b);
  // console.debug('Current scaleSteps: ', scaleSteps);

  accidValue =
    el.getAttribute('accid') ||
    el.querySelector('[accid]')?.getAttribute('accid') ||
    el.getAttribute('accid.ges') ||
    'n';

  // remove all possible accid information from element
  el.removeAttribute('accid');
  el.removeAttribute('accid.ges');
  let accidChild = el.querySelector('accid');
  if (accidChild) removeWithTextnodes(accidChild);

  // compute b40 number of current pitch
  let b40step = b40.pitchToBase40(pnameValue, accidValue, octValue) % b40.base;
  // console.debug('b40step: ' + b40step);

  let i = scaleSteps.indexOf(b40step);
  // console.debug('i: ' + i);

  if (Math.abs(deltaPitch) === 7) {
    // add/subtract 1 to octValue
    octValue = octValue + Math.sign(deltaPitch);
  } else {
    // moving downwards / upwards
    if (i >= 0) {
      let changeOctave = false;
      // find interval to next lower scale tone.
      let nextI = i + Math.sign(deltaPitch);
      let interval = 0;
      if (i === 0 && deltaPitch < 0) {
        nextI = scaleSteps.length - 1;
        interval = b40.base + scaleSteps[i] - scaleSteps[nextI];
        changeOctave = true;
      } else if (i === scaleSteps.length - 1 && deltaPitch > 0) {
        nextI = 0;
        interval = b40.base + scaleSteps[nextI] - scaleSteps[i];
        changeOctave = true;
      } else {
        interval = Math.abs(scaleSteps[i] - scaleSteps[nextI]);
      }
      if (shiftChromatically && interval === b40.intervals.M2) {
        // if chromatically and Major Second, take small step
        b40step = b40step + Math.sign(deltaPitch);
      } else {
        // or next step otherwise
        b40step = scaleSteps[nextI];
        if (changeOctave) octValue = octValue + Math.sign(deltaPitch);
      }
    } else {
      // find next higher/lower element and go to it
      let nextI;
      if (deltaPitch > 0) {
        nextI = scaleSteps.findIndex((s) => s > b40step);
        if (nextI < 0) {
          nextI = 0;
          octValue = octValue + 1;
        }
      } else {
        nextI = scaleSteps.findLastIndex((s) => s < b40step);
        if (nextI < 0) {
          nextI = scaleSteps.length - 1;
          octValue = octValue - 1;
        }
      }
      b40step = scaleSteps[nextI];
    }
  }

  const newPitch = b40.base40ToPitch(b40step);

  if (affectedNotes.b40numbers.includes(b40step)) {
    // add as accid.ges, when b40 pitch identical with a scaleStep
    el.setAttribute('accid.ges', newPitch.accidGes);
  } else if (
    (newPitch.accidGes && newPitch.accidGes !== 'n') ||
    affectedNotes.affectedNotes.map((n) => n[0]).includes(newPitch.pname)
    // Create new element for accid, when different accid than accected note or some other accid
  ) {
    let a = document.createElementNS(dutils.meiNameSpace, 'accid');
    a.setAttributeNS(dutils.xmlNameSpace, 'xml:id', utils.generateXmlId('accid', v.xmlIdStyle));
    a.setAttribute('accid', newPitch.accidGes);
    el.appendChild(a);
  }

  el.setAttribute(octAttr, octValue);
  el.setAttribute(pnameAttr, newPitch.pname);
  return el;
} // pitchMover()

/**
 * Moves an element across staves.
 * @param {CodeMirror} cm
 * @param {Element} el
 * @param {boolean} upwards
 */
function staffMover(cm, el, upwards = true) {
  let staff = el.closest('staff');
  let staffNo = -1;
  if (staff) staffNo = parseInt(staff.getAttribute('n'));
  // check existing staff attribute
  let staffNoAttr = -1;
  if (el.hasAttribute('staff')) {
    staffNoAttr = parseInt(el.getAttribute('staff'));
  }
  let newStaffNo = -1;
  if (upwards) {
    if (staffNoAttr > 0) newStaffNo = staffNoAttr - 1;
    else newStaffNo = staffNo - 1;
  } else {
    // downwards
    if (staffNoAttr > 0) newStaffNo = staffNoAttr + 1;
    else newStaffNo = staffNo + 1;
  }
  if (staffNo === newStaffNo) el.removeAttribute('staff');
  else el.setAttribute('staff', newStaffNo);
  replaceInEditor(cm, el, true);
} // staffMover()

/**
 * Finds all notes between two ids in the same staff and
 * sets @oct.ges and modifies @oct with deltaOct (1,-1, 2,...);
 * or, if set=false: remove @oct.ges and reset @oct
 * @param {CodeMirror} cm
 * @param {Document} xmlDoc
 * @param {string} id1
 * @param {string} id2
 * @param {string} disPlace ('below|above')
 * @param {string} dis (e.g. 8, 15, 22)
 * @param {boolean} add
 * @returns
 */
function findAndModifyOctaveElements(cm, xmlDoc, id1, id2, disPlace, dis, add = true) {
  let deltaOct = (parseInt(dis) - 1) / 7;
  if (disPlace === 'below') deltaOct *= -1; // normal logic: minus 1 when below
  if (add) deltaOct *= -1; // inverse logic: minus when adding above 8
  let n1 = xmlDoc.querySelector('[*|id="' + id1 + '"]');
  let st1 = n1.closest('staff');
  if (st1) {
    let staffNumber = st1.getAttribute('n');
    // find all staves with the same @n attribute
    let allStaves = xmlDoc.querySelectorAll('staff[n="' + staffNumber + '"]');
    let staffFound = false;
    let noteFound = false;
    // find staff with id1 in it
    for (let st of allStaves) {
      let child1 = st.querySelector('[*|id="' + id1 + '"]');
      if (child1) staffFound = true;
      if (!child1 && !staffFound) {
        continue;
      }
      if (staffFound) {
        // select notes after
        let notes = st.getElementsByTagName('note');
        for (let n of notes) {
          if (n.getAttribute('xml:id') === id1) {
            noteFound = true;
          }
          if (noteFound) {
            let oct = parseInt(n.getAttribute('oct'));
            if (add) {
              n.setAttribute('oct.ges', oct);
            } else {
              // remove
              n.removeAttribute('oct.ges');
            }
            n.setAttribute('oct', oct + deltaOct);
            replaceInEditor(cm, n);
          }
          if (n.getAttribute('xml:id') === id2) {
            return;
          }
        }
      }
    }
  }
  return;
} // findAndModifyOctaveElements()

/**
 * Determines staff numbers for a given element that spans
 * the relevant staff group that the element is inside.
 * @param {Viewer} v
 * @param {Element} element
 * @returns {Object} with staffNumbers and staffNumber as keys
 */
function getStaffNumbersForClosestStaffGroup(v, element) {
  if (!element) return null;
  let staffNumber;
  if (element.hasAttribute('startid')) {
    const startElement = v.xmlDoc.querySelector('[*|id="' + utils.rmHash(element.getAttribute('startid')) + '"]');
    if (startElement) {
      staffNumber = startElement.closest('staff')?.getAttribute('n');
    }
  } else if (element.hasAttribute('staff')) {
    staffNumber = element.getAttribute('staff');
  }
  if (staffNumber) {
    const staffList = v.xmlDoc.querySelector('scoreDef')?.querySelectorAll('staffDef');
    let staff;
    staffList.forEach((st) => {
      if (st.getAttribute('n') === staffNumber) {
        staff = st;
      }
    });
    if (staff) {
      const staffGroup = staff.closest('staffGrp');
      if (staffGroup) {
        let staffNumbers = [];
        staffGroup.querySelectorAll('staffDef').forEach((st) => {
          const n = st.getAttribute('n');
          if (n) staffNumbers.push(n);
        });
        return { staffNumber: staffNumber, staffNumbers: staffNumbers };
      }
    }
    return { staffNumber: staffNumber, staffNumbers: [] };
  }
} // findClosestStaffGroup()
