import * as att from './attribute-classes.js';
import { isLetsEncodeMode } from './lets-encode.js';
import * as dutils from './dom-utils.js';
import { selectItemInAnnotationList } from './enrichment-panel.js';
import * as pageRagenSelector from './page-range-selector.js';
import * as speed from './speed.js';
import * as utils from './utils.js';
import {
  getControlMenuState,
  showPdfButtons,
  setControlMenuState,
  setCheckbox,
  adjustCtrlMenuOverflow,
  updateSectionSelectValue,
} from './control-menu.js';
import * as icons from '../css/icons.js'; // { alert, download, info, success, verified, unverified, xCircleFill }
import * as facs from './facsimile.js';
import * as meiToolbox from './mei-toolbox.js';
//  drawFacsimile, highlightZone, zoomFacsimile
import {
  cm,
  cmd,
  handleEditorChanges,
  meiFileName,
  rngLoader,
  setSchematronDefault,
  setSchematronSchema,
  setValidatorEngine,
  stopSchematron,
  storage,
  tkVersion,
  tkVersionNumber,
  translator,
  validate,
  validator,
  validatorBlocksInterface,
  version,
  versionDate,
} from './main.js';
import { selectMarkup } from './markup.js';
import { startMidiTimeout } from './midi-player.js';
import { getNotationProportion, setNotationProportion, setOrientation } from './resizer.js';
import {
  commonSchemas,
  codeMirrorSettingsOptions,
  defaultNotationProportion,
  defaultNotationUpdateDelay,
  defaultSpeedMode,
  defaultTextFont,
  defaultViewerTimeoutDelay,
  fontList,
  isSafari,
  meiFriendSettingsOptions,
  platform,
  supportedVerovioVersions,
  textFontMinVerovioVersion,
  textFonts,
} from './defaults.js';
import * as icon from './../css/icons.js';

// elements that get handles when selected, and the handles' names, see Viewer.drawCurveHandles()
// (the elements on which Verovio draws start and end offsets, i.e., @startho, @endho, @startvo, @endvo);
// those in curveElements are drawn as a curve, on which the handles sit
const curveHandleElements = ['slur', 'tie', 'phrase', 'lv', 'hairpin', 'octave', 'trill'];
const curveElements = ['slur', 'tie', 'phrase', 'lv'];
// 'bulge' is the round handle beside the curve of a slur or phrase, for its height (@bulge)
const curveHandleNames = ['start', 'middle', 'bulge', 'end'];
const bulgeElements = ['slur', 'phrase']; // Verovio draws @bulge on these only

export default class Viewer {
  constructor(vrvWorker, spdWorker) {
    this.vrvWorker = vrvWorker;
    this.spdWorker = spdWorker;
    this.validatorInitialized = false;
    this.validatorWithSchema = false;
    this.currentSchema = ''; // URL
    this.currentMeiProfile = ''; // CMN, all, Basic, Mensural, Neume, anyStart, see defaults.js commonSchemas
    // this.currentMeiVersion = ''; // MEI version, e.g. '5.1', '4.0.1', TODO: implement
    this.xmlIdStyle; // xml:id style (Original, Base36, mei-friend)
    this.updateLinting; // CodeMirror function for linting
    this.currentPage = 1;
    this.pageCount = 0;
    this.selectedElements = [];
    // the handle of a selected slur or tie that Alt + arrow keys move, see drawCurveHandles()
    this.curveHandle = { id: '', which: 'middle' };
    this.linkedElements = []; // IDs of elements referenced by the current selection (orange)
    this.primaryLinkedElements = []; // IDs directly under cursor's linking attr (highlight color)
    this._linkedEditorMarks = []; // active { id, marker } CodeMirror TextMarkers for selected/linked elements
    this._linkedNavCurrentId = null; // id of the element currently targeted by jumpToLinkedMark()
    this.linkingAttrs = [...att.attLinking]; // populated from schema on load
    this.lastNoteId = '';
    this.notationNightMode = false;
    this.allowCursorActivity = true; // whether or not notation gets re-rendered after text changes
    this.allowNotationInteraction = true; // allow mouse drag-select and click on notation
    this.speedMode = defaultSpeedMode; // speed mode (just feeds on page to Verovio to reduce drawing time)
    this.parser = new DOMParser();
    this.xmlDoc;
    this.xmlDocOutdated = true; // to limit recalculation of DOM or pageLists
    this.toolkitDataOutdated = true; // to control re-loading of toolkit data in the worker
    this.pageBreaks = {}; // object of page number and last measure id '1': 'measure-000423', ...
    this.pageSpanners = {
      // object storing all time-spannind elements spanning across pages
      start: {},
      end: {},
    };
    // this.scoreDefList = []; // list of xmlNodes, one for each change, referenced by 5th element of pageList
    this.meiHeadRange = [];
    this.vrvOptions; // all verovio options
    this.vrvTimeout; // time out task for updating verovio settings
    this.timeoutDelay = defaultViewerTimeoutDelay; // ms, window in which concurrent clicks are treated as one update
    this.notationUpdateTimeout = null; // debounce timer for editor-driven re-rendering
    this.notationUpdateDelay = defaultNotationUpdateDelay;
    this.verovioIcon = document.getElementById('verovioIcon');
    this.breaksSelect = /** @type HTMLSelectElement */ (document.getElementById('breaksSelect'));
    this.choiceOrigRegSelect = document.getElementById('choiceOrigRegSelect'); //choice select control
    this.choiceSicCorrSelect = document.getElementById('choiceSicCorrSelect'); //choice select control
    this.substSelect = document.getElementById('substSelect'); //subst select control
    this.alertCloser;
    this.pdfMode = false;
    this.cmd2KeyPressed = false;
    this.controlMenuState = {};
    this.settingsReplaceFriendContainer = false; // whether or not the settings panel is over the mei-friend window (false) or replaces it (true)
    this.notationProportion = defaultNotationProportion; // remember proportion during pdf mode
    this.expansionId = ''; // id string of currently selected expansion element
    this.facsimileObserver = new MutationObserver(() => facs.loadFacsimile(this.xmlDoc));
  } // constructor() // constructor()

  // change options, load new data, render current page, add listeners, highlight
  updateAll(cm, options = {}, xmlId = '') {
    this.setVerovioOptions(options);
    let computePageBreaks = false;
    let p = this.currentPage;
    if (this.speedMode && Object.keys(this.pageBreaks).length === 0 && this.breaksSelect.value === 'auto') {
      computePageBreaks = true;
      p = 1; // request page one, but leave currentPage unchanged
    }
    if (this.speedMode && xmlId) {
      const breaksOption = this.breaksSelect.value;
      speed.getPageWithElement(this.xmlDoc, this.breaksValue(), xmlId, breaksOption).then((p) => {
        // not changeCurrentPage(): pageCount may still be that of the previous
        // breaks option and would reject a valid page; speedFilter() recounts
        if (p > 0 && p !== this.currentPage) {
          this.currentPage = p;
          if (storage && storage.supported) storage.page = this.currentPage;
        }
        this.postUpdateAllMessage(xmlId, p, computePageBreaks);
      });
    } else {
      this.postUpdateAllMessage(xmlId, p, computePageBreaks);
    }
  } // updateAll()

  // helper function to send a message to the worker
  postUpdateAllMessage(xmlId, p, computePageBreaks) {
    const mei = this.speedFilter(cm.getValue());
    // speedFilter() recounts the pages and resets currentPage when it is out of
    // range (e.g., after changing the breaks option); request the page the
    // excerpt was made for, or the result is dropped as belonging to another page
    if (this.speedMode && !computePageBreaks) p = this.currentPage;
    let message = {
      cmd: 'updateAll',
      options: this.vrvOptions,
      mei: mei,
      pageNo: p,
      xmlId: xmlId,
      speedMode: this.speedMode,
      computePageBreaks: computePageBreaks,
    };
    this.busy();
    this.vrvWorker.postMessage(message);
  } // postUpdateAllMessage()

  updateData(cm, setCursorToPageBeg = true, setFocusToVerovioPane = true, withMidiSeek = false) {
    let message = {
      breaks: this.breaksSelect.value,
      cmd: 'updateData',
      mei: this.speedFilter(cm.getValue()),
      pageNo: this.currentPage,
      xmlId: '',
      setCursorToPageBeginning: setCursorToPageBeg,
      setFocusToVerovioPane: setFocusToVerovioPane,
      speedMode: this.speedMode,
      withMidiSeek: withMidiSeek,
    };
    this.busy();
    this.vrvWorker.postMessage(message);
  } // updateData()

  updatePage(cm, page, xmlId = '', setFocusToVerovioPane = true, withMidiSeek = true) {
    if (this.changeCurrentPage(page) || xmlId) {
      if (!this.speedMode) {
        let message = {
          cmd: 'updatePage',
          pageNo: this.currentPage,
          xmlId: xmlId,
          setFocusToVerovioPane: setFocusToVerovioPane,
        };
        this.busy();
        this.vrvWorker.postMessage(message);
      } else {
        // speed mode
        this.loadXml(cm.getValue());
        if (xmlId) {
          speed
            .getPageWithElement(this.xmlDoc, this.breaksValue(), xmlId, this.breaksSelect.value)
            .then((pageNumber) => {
              this.changeCurrentPage(pageNumber);
              console.info('UpdatePage(speedMode=true): page: ' + this.currentPage + ', xmlId: ' + xmlId);
              this.updateData(cm, xmlId ? false : true, setFocusToVerovioPane);
            });
        } else {
          withMidiSeek = withMidiSeek && document.getElementById('showMidiPlaybackControlBar').checked;
          this.updateData(cm, xmlId ? false : true, setFocusToVerovioPane, withMidiSeek);
        }
      }
    }
    if (withMidiSeek && document.getElementById('showMidiPlaybackControlBar').checked) {
      // start a new midi playback time-out (re-rendering if we're in speedmode)
      startMidiTimeout(this.speedMode ? true : false);
    }
  } // updatePage()

  // update: options, redoLayout, page/xml:id, render page
  updateLayout(options = {}) {
    this.updateQuick(options, 'updateLayout');
  } // updateLayout()

  // update: options, page/xml:id, render page
  updateOption(options = {}) {
    this.updateQuick(options, 'updateOption');
  } // updateOption()

  // updateLayout and updateOption
  updateQuick(options, what) {
    // if (!this.speedMode) {
    let id = '';
    if (this.selectedElements[0]) id = this.selectedElements[0];
    this.setVerovioOptions(options);
    let message = {
      cmd: what,
      pageNo: this.currentPage,
      options: this.vrvOptions,
      speedMode: this.speedMode,
      toolkitDataOutdated: this.toolkitDataOutdated,
      xmlId: id,
    };
    // pass MEI through to worker, if tk is outDated or in speed mode
    if (this.speedMode || this.toolkitDataOutdated) {
      message.mei = this.speedFilter(cm.getValue());
    }
    this.busy();
    this.vrvWorker.postMessage(message);
  } // updateQuick()

  // central wrapper function for both speed mode and normal mode
  async getPageWithElement(xmlId) {
    let pageNumber = -1;
    if (this.speedMode) {
      pageNumber = speed.getPageWithElement(this.xmlDoc, this.breaksValue(), xmlId, this.breaksSelect.value);
    } else {
      pageNumber = await this.getPageWithElementFromVrvWorker(xmlId);
    }
    return pageNumber;
  } // getPageWithElement()

  // for normal mode
  getPageWithElementFromVrvWorker(xmlId) {
    let that = this;
    return new Promise(
      function (resolve) {
        let taskId = Math.random();
        const msg = {
          cmd: 'getPageWithElement',
          msg: xmlId,
          taskId: taskId,
        };
        that.vrvWorker.addEventListener('message', function handle(ev) {
          if (ev.data.cmd === 'pageWithElement' && ev.data.taskId === taskId) {
            let p = ev.data.msg;
            that.vrvWorker.removeEventListener('message', handle);
            resolve(p);
          }
        });
        that.vrvWorker.postMessage(msg);
      }.bind(that)
    );
  } // getPageWithElementFromVrvWorker()

  /**
   * with normal mode: load DOM and pass-through the MEI code;
   * with speed mode: load into DOM (if xmlDocOutdated) and
   * return MEI excerpt of currentPage page
   * (including dummy measures before and after current page by default)
   * @param {string} mei mei file in string format
   * @param {boolean} includeDummyMeasures
   * @param {boolean} forceReload
   * @returns
   */
  speedFilter(mei, includeDummyMeasures = true, forceReload = false, addColor = false) {
    let breaks = this.breaksValue();
    let breaksSelectVal = this.breaksSelect.value;
    if (!this.speedMode || breaksSelectVal === 'none') {
      if (addColor) {
        // add color to markup elements
        let tmpXmlDoc = dutils.addColorToMarkupElements(this.parser.parseFromString(mei, 'text/xml'));
        return new XMLSerializer().serializeToString(tmpXmlDoc);
      }
      return mei;
    }
    // update DOM only if encoding has been edited or
    this.loadXml(mei, forceReload);
    // create a deep clone of xml.Doc before filtering for markup
    // hard markup filters should never modify v.xmlDoc! (because non-displayed variants will get lost)
    // TODO: instead of cloning node, just work in this.xmlDoc and force reload when required
    let speedMeiDoc = this.xmlDoc.cloneNode(true);
    if (addColor) speedMeiDoc = dutils.addColorToMarkupElements(speedMeiDoc);
    const choiceOrigRegOption = this.choiceOrigRegSelect.value;
    const choiceSicCorrOption = this.choiceSicCorrSelect.value;
    const substOption = this.substSelect.value;
    // Check if any of the multilevel markup options have been changed:
    selectMarkup(speedMeiDoc, choiceOrigRegOption, ['orig', 'reg']); // select markup
    selectMarkup(speedMeiDoc, choiceSicCorrOption, ['sic', 'corr']);
    selectMarkup(speedMeiDoc, substOption, ['add', 'del']);

    // count pages from system/pagebreaks
    if (Array.isArray(breaks)) {
      // 'music body' (not 'music score') so breaks in any mdiv are counted, not just the first
      let music = speedMeiDoc.querySelector('music body');
      let elements;
      if (music) elements = music.querySelectorAll('measure, sb, pb');
      else return '';
      // count pages
      this.pageCount = 1; // pages are one-based
      // A break only ends a page when a measure has come since the last one that
      // did: a run of breaks with nothing between them (<sb/><pb/> opening a
      // section, say) is one break, as Verovio also engraves it. Same rule in
      // speed.js (readSection(), getPageWithElement()) and in speed-worker.js
      // (getPageNumberForElements()); the four counts have to agree.
      let measureSinceBreak = false;
      for (let e of elements) {
        if (e.nodeName === 'measure') {
          measureSinceBreak = true; // leading breaks are skipped: none has come yet
        } else if (measureSinceBreak && breaks.includes(e.nodeName) && dutils.countAsBreak(e)) {
          // within an app, count only breaks inside lem or 1st rdg
          this.pageCount++;
          measureSinceBreak = false;
        }
      }
      // breaks after the last measure open no page of their own, and count as one
      for (let e of Array.from(elements).reverse()) {
        if (e.nodeName === 'measure') break;
        if (breaks.includes(e.nodeName) && dutils.countAsBreak(e)) {
          this.pageCount--;
          break;
        }
      }
    }
    if (this.pageCount > 0 && (this.currentPage < 1 || this.currentPage > this.pageCount)) this.currentPage = 1;
    console.info('xmlDOM pages counted: currentPage: ' + this.currentPage + ', pageCount: ' + this.pageCount);
    // compute time-spanning elements object in speed-worker
    if (
      tkVersion &&
      this.pageSpanners.start &&
      Object.keys(this.pageSpanners.start).length === 0 &&
      (breaksSelectVal !== 'auto' || (this.pageBreaks && Object.keys(this.pageBreaks).length > 0))
    ) {
      // use worker solution with swift txml parsing
      let message = {
        cmd: 'listPageSpanningElements',
        mei: mei,
        breaks: breaks,
        breaksOpt: breaksSelectVal,
      };
      this.busy(true, true); // busy with anti-clockwise rotation
      this.spdWorker.postMessage(message);
      // this.pageSpanners = speed
      //   .listPageSpanningElements(this.xmlDoc, breaks, breaksSelectVal);
      // if (Object.keys(this.pageSpanners).length > 0)
      //   console.log('pageSpanners object size: ' +
      //     Object.keys(this.pageSpanners.start).length + ', ', this.pageSpanners);
      // else console.log('pageSpanners empty: ', this.pageSpanners);
    }
    // retrieve requested MEI page from DOM
    let excerpt = speed.getPageFromDom(speedMeiDoc, this.currentPage, breaks, this.pageSpanners, includeDummyMeasures);
    if (!excerpt && this.currentPage !== 1) {
      // The page count above and getPageFromDom() count pages the same way, so
      // this should not happen; fall back to the first page rather than hand
      // Verovio nothing to load ("Cannot load MEI data").
      console.warn('speedFilter(): no excerpt for page ' + this.currentPage + ', falling back to page 1');
      this.currentPage = 1;
      excerpt = speed.getPageFromDom(speedMeiDoc, 1, breaks, this.pageSpanners, includeDummyMeasures);
    }
    return excerpt;
  } // speedFilter()

  loadXml(mei, forceReload = false) {
    if (this.xmlDocOutdated || forceReload) {
      this.facsimileObserver.disconnect();
      this.xmlDoc = this.parser.parseFromString(mei, 'text/xml');
      this.xmlDocOutdated = false;
      let facsimile = this.xmlDoc.querySelector('facsimile');
      if (facsimile) {
        facs.loadFacsimile(this.xmlDoc);
        this.facsimileObserver.observe(facsimile, { attributes: true, childList: true, subtree: true });
      }
    }
  } // loadXml()

  // returns true if sb/pb elements are contained (more than the leading pb)
  containsBreaks() {
    let music = this.xmlDoc.querySelector('music');
    let elements;
    if (music) elements = music.querySelectorAll('measure, sb, pb');
    else return false;
    let countBreaks = false;
    for (let e of elements) {
      if (e.nodeName === 'measure') countBreaks = true; // skip leading breaks
      if (countBreaks && ['sb', 'pb'].includes(e.nodeName)) return true;
    }
    return false;
  } // containsBreaks()

  clear() {
    this.selectedElements = [];
    this.lastNoteId = '';
    this.currentPage = 1;
    this.pageCount = -1;
    this.pageBreaks = {};
    this.pageSpanners = {
      start: {},
      end: {},
    };
    this.expansionId = '';
  } // clear()

  // re-render MEI through Verovio, while removing or adding xml:ids
  reRenderMei(cm, removeIds = false) {
    let message = {
      cmd: 'reRenderMei',
      format: 'mei',
      mei: cm.getValue(),
      pageNo: this.currentPage,
      removeIds: removeIds,
    };
    if (false && !removeIds) message.xmlId = this.selectedElements[0]; // TODO
    this.busy();
    this.vrvWorker.postMessage(message);
  } // reRenderMei()

  computePageBreaks(cm) {
    let message = {
      cmd: 'computePageBreaks',
      options: this.vrvOptions,
      format: 'mei',
      mei: cm.getValue(),
    };
    this.busy();
    this.vrvWorker.postMessage(message);
  } // computePageBreaks()

  // update options in viewer from user interface
  setVerovioOptions(newOptions = {}) {
    if (Object.keys(newOptions).length > 0)
      this.vrvOptions = {
        ...newOptions,
      };
    let zoom = document.getElementById('verovioZoom');
    if (zoom) this.vrvOptions.scale = parseInt(zoom.value);
    let fontSel = document.getElementById('engravingFontSelect');
    if (fontSel) this.vrvOptions.font = fontSel.value;
    let bs = this.breaksSelect;
    if (bs) this.vrvOptions.breaks = bs.value;
    let choiceOrigRegSelect = this.choiceOrigRegSelect;
    let choiceSicCorrSelect = this.choiceSicCorrSelect;
    let substSelect = this.substSelect;
    // handle choice translation to Vervio options
    let choiceSelections = [...choiceOrigRegSelect.selectedOptions, ...choiceSicCorrSelect.selectedOptions];
    console.log('choiceSelections: ', choiceSelections);
    let choiceXpath = [];
    choiceSelections.forEach((opt) => {
      if (opt.value != '') {
        choiceXpath.push('./' + opt.value);
      }
    });
    if (choiceXpath.length > 0) {
      this.vrvOptions.choiceXPathQuery = choiceXpath;
    } else {
      delete this.vrvOptions.choiceXPathQuery;
    }
    // handle subst translation to Verovio options
    let substXpath = [];
    if (substSelect && substSelect.selectedOptions.length > 0 && substSelect.value !== '') {
      substXpath = ['./' + substSelect.value];
    }
    console.log('substXpath: ', substXpath);
    console.log('substSelect value: ', substSelect.value);
    console.log('substSelect.selectedOptions: ', substSelect.selectedOptions);
    if (substXpath.length > 0) {
      this.vrvOptions.substXPathQuery = substXpath;
    } else {
      delete this.vrvOptions.substXPathQuery;
    }
    console.log('!!!! ', this.vrvOptions);
    // update page dimensions, only if not in pdf mode
    if (this.pdfMode) {
      let vpw = document.getElementById('vrv-pageWidth');
      if (vpw) this.vrvOptions.pageWidth = vpw.value;
      let vph = document.getElementById('vrv-pageHeight');
      if (vph) this.vrvOptions.pageHeight = vph.value;
    } else {
      let dimensions = {};
      let vp = document.getElementById('verovio-panel');
      dimensions.width = vp.clientWidth;
      dimensions.height = vp.clientHeight;
      // console.info('client size: ' + dimensions.width + '/' + dimensions.height);
      if (this.vrvOptions.breaks !== 'none') {
        this.vrvOptions.pageWidth = Math.max(Math.floor(dimensions.width * (100 / this.vrvOptions.scale)), 100);
        this.vrvOptions.pageHeight = Math.max(Math.floor(dimensions.height * (100 / this.vrvOptions.scale)), 100);
      }
      // console.info('Vrv pageWidth/Height: ' + this.vrvOptions.pageWidth + '/' + this.vrvOptions.pageHeight);
    }
    // overwrite existing options if new ones are passed in
    // for (let key in newOptions) { this.vrvOptions[key] = newOptions[key]; }
    console.debug('Verovio options updated: ', this.vrvOptions);
  } // setVerovioOptions()

  // accepts number or string (first, last, forwards, backwards)
  changeCurrentPage(newPage) {
    let targetpage = -1;
    if (Number.isInteger(newPage)) {
      targetpage = newPage;
      // console.info('targetPage: ', targetpage);
    } else if (typeof newPage === 'string') {
      newPage = newPage.toLowerCase();
      if (newPage === 'first') {
        targetpage = 1;
      } else if (newPage === 'last') {
        targetpage = this.pageCount;
      } else if (newPage === 'forwards') {
        if (this.currentPage < this.pageCount) {
          targetpage = this.currentPage + 1;
        }
      } else if (newPage === 'backwards') {
        if (this.currentPage > 1) {
          targetpage = this.currentPage - 1;
        }
      }
    }
    // if within a sensible range, update and return true
    if (targetpage > 0 && targetpage <= this.pageCount && targetpage != this.currentPage) {
      this.currentPage = targetpage;
      if (storage && storage.supported) storage.page = this.currentPage;
      this.updatePageNumDisplay();
      return true;
    }
    // dont update and return false otherwise
    return false;
  } // changeCurrentPage()

  updatePageNumDisplay() {
    let pg = this.pageCount < 0 ? '?' : this.pageCount;
    document.getElementById('pagination1').innerHTML = translator.lang.pagination1.html;
    document.getElementById('pagination2').innerHTML = `&nbsp;${this.currentPage}&nbsp;`;
    document.getElementById('pagination3').innerHTML = translator.lang.pagination3.html;
    document.getElementById('pagination4').innerHTML = `&nbsp;${pg}`;
    pageRagenSelector.updatePageRangeSelector(this);
  } // updatePageNumDisplay()

  // set cursor to first note id in page, taking st/ly of id, if possible
  setCursorToPageBeginning(cm) {
    this.selectedElements = [];
    if (!this.allowNotationInteraction) return;
    let id = this.lastNoteId;
    let stNo, lyNo;
    let sc;
    if (id === '') {
      let note = document.querySelector('.note');
      if (note) {
        id = note.getAttribute('id');
      } else {
        return '';
      }
    } else {
      sc = cm.getSearchCursor(new RegExp(`xml:id=["']${id}["']`));
      if (sc.findNext()) {
        const p = sc.from();
        stNo = utils.getElementAttributeAbove(cm, p.line, 'staff')[0];
        lyNo = utils.getElementAttributeAbove(cm, p.line, 'layer')[0];
        let m = document.querySelector('.measure');
        // console.info('setCursorToPgBg st/ly;m: ' + stNo + '/' + lyNo + '; ', m);
        if (m) {
          id = dutils.getFirstInMeasure(m, dutils.navElsSelector, stNo, lyNo);
        } else {
          id = document.querySelector('.note');
          let staff = document.querySelector('.staff');
          if (staff) {
            id = dutils.getFirstInMeasure(staff, dutils.navElsSelector, stNo, lyNo);
          }
        }
      }
    }
    utils.setCursorToId(cm, id);
    // console.info('setCrsrToPgBeg(): lastNoteId: ' + this.lastNoteId + ', new id: ' + id);
    if (!this.selectedElements.includes(id)) this.selectedElements.push(id);
    this.lastNoteId = id;
    return id;
  } // setCursorToPageBeginning()

  addNotationEventListeners(cm) {
    let vp = document.getElementById('verovio-panel');
    if (vp) {
      // exclude g elements from the shape definition <defs>
      // (g.spanning: a further part of an element drawn over a break, which has its id as a class only)
      let elements = vp.querySelector('.page-margin')?.querySelectorAll('g[id],rect[id],text[id],g.spanning');
      elements.forEach((item) => {
        item.addEventListener('click', (event) => this.handleClickOnNotation(event, cm));
      });
    }
  } // addNotationEventListeners()

  /**
   * Handles mouse click events on notation elements.
   * @param {Event} event
   * @param {CodeMirror} cm
   * @returns nothing
   */
  handleClickOnNotation(event, cm) {
    if (!this.allowNotationInteraction) return;
    event.stopImmediatePropagation();
    this.hideAlerts();
    this.allowCursorActivity = false;

    // determine id of clicked element (i.e. the element that the click handler is attached to)
    let itemId = String(event.currentTarget.id);
    if (!itemId && event.currentTarget.classList.contains('spanning')) {
      // a further part of an element drawn over a system or page break, see getDrawnParts()
      itemId = [...event.currentTarget.classList].find((name) => name.startsWith('id-'))?.slice(3) || '';
    }
    if (!itemId || itemId === 'undefined') {
      console.warn('handleClickOnNotation() Cannot find id for clicked element ', event);
      return;
    }
    // take chord rather than note xml:id, when ALT is pressed
    let chordId = utils.insideParent(itemId);
    if (event.altKey && chordId) {
      itemId = chordId;
    }
    // select tuplet when clicking on tupletNum
    if (event.currentTarget.getAttribute('class') === 'tupletNum') {
      itemId = utils.insideParent(itemId, 'tuplet');
    }

    let msg = 'handleClickOnNotation() ';
    if ((platform.startsWith('mac') && event.metaKey) || event.ctrlKey) {
      if (this.selectedElements.includes(itemId)) {
        this.selectedElements.splice(this.selectedElements.indexOf(itemId), 1);
        msg += 'removed: ' + itemId + ', size: ' + this.selectedElements.length;
      } else {
        this.selectedElements.push(itemId);
        msg += 'added: ' + itemId + ', size: ' + this.selectedElements.length;
      }
    } else {
      // set cursor position in buffer
      let found = utils.setCursorToId(cm, itemId);
      if (!found) {
        this.showMissingIdsWarning(event.currentTarget.classList.item(0));
      }
      this.selectedElements = [];
      this.selectedElements.push(itemId);
      msg += 'Added as first element: ' + itemId;
    }

    // select current element in markup annotation list, if panel visible
    if (document.getElementById('annotationPanel').style.display !== 'none') {
      selectItemInAnnotationList(itemId);
    }

    //console.log(msg);
    console.log('handleClickOnNotation() selectedElements: ', this.selectedElements);
    if (document.getElementById('showLinkedElements')?.checked) {
      this.primaryLinkedElements = [];
      this.linkedElements = this.resolveLinkedElements(this.selectedElements);
    }
    this.scrollSvgTo(cm, event);
    this.updateHighlight(cm);
    if (document.getElementById('showMidiPlaybackControlBar').checked) {
      console.log('Viewer.handleClickOnNotation(): HANDLE CLICK MIDI TIMEOUT');
      startMidiTimeout();
    }
    this.setFocusToVerovioPane();

    // set lastNoteId to @startid of control element
    let startid = this.xmlDoc.querySelector('[*|id="' + itemId + '"]')?.getAttribute('startid');
    this.lastNoteId = startid ? utils.rmHash(startid) : itemId;
    this.allowCursorActivity = true;
  } // handleClickOnNotation()

  showMissingIdsWarning(nodeName = '') {
    if (
      [
        'note',
        'rest',
        'chord',
        'mRest',
        'multiRest',
        'beam',
        'tuplet',
        //'accid',
        //'artic',
        'bTrem',
        'fTrem',
        'ambNote',
        'mRpt',
        'mRpt2',
        'halfmRpt',
      ]
        .concat(att.modelControlEvents)
        .includes(nodeName)
    ) {
      this.showAlert(
        translator.lang.missingIdsWarningAlert.text +
          ' (' +
          translator.lang.manipulateMenuTitle.text +
          '&mdash;' +
          translator.lang.addIdsText.text +
          ')',
        'warning'
      );
    }
  } // showMissingIdsWarning()

  // when cursor pos in editor changed, update notation location / highlight
  cursorActivity(cm, forceFlip = false) {
    if (this.allowCursorActivity) {
      let id = utils.getElementIdAtCursor(cm);
      // console.log('cursorActivity forceFlip: ' + forceFlip + ' to: ' + id);
      this.selectedElements = [];
      this.linkedElements = [];
      this.primaryLinkedElements = [];
      // immediately clear stale linked-element marks/nav buttons; re-populated
      // below via updateHighlight() if the cursor landed on a linking element
      this.updateLinkedEditorMarks(cm);
      this.updateLinkedElementNav(cm);
      if (id) {
        const xmlEl = this.xmlDoc?.querySelector('[*|id="' + id + '"]');
        const isHeaderElement = !!(xmlEl && xmlEl.closest('meiHead'));
        if (!isHeaderElement) {
          // avoid attempting page flip to header elements
          if (!this.selectedElements.includes(id)) this.selectedElements.push(id);
          if (document.getElementById('showLinkedElements')?.checked) {
            const attrIds = this._getLinkedAttrAtCursor(cm);
            if (attrIds !== null) {
              // cursor is on a linking attribute: show that target in primary color,
              // remaining linked elements from the element in orange
              this.primaryLinkedElements = attrIds;
              const all = this.resolveLinkedElements(this.selectedElements);
              this.linkedElements = all.filter((id) => !attrIds.includes(id));
            } else {
              this.primaryLinkedElements = [];
              this.linkedElements = this.resolveLinkedElements(this.selectedElements);
            }
          }
          let fl = document.getElementById('flipCheckbox');
          if (
            !document.querySelector('g#' + utils.escapeXmlId(id)) && // when not on current page
            ((fl && fl.checked) || forceFlip)
          ) {
            this.updatePage(cm, '', id, false);
          } else {
            // on current page
            this.scrollSvgTo(cm);
            this.updateHighlight(cm);
          }
        }

        // check if id is inside a markup element, if panel visible
        if (document.getElementById('annotationPanel').style.display !== 'none') {
          selectItemInAnnotationList(id);
        }
      }
      console.log('cursorActivity() selectedElements: ', this.selectedElements);
    }
  } // cursorActivity()

  /**
   * Scroll notation SVG (and facsimile zone if there) into view,
   * both vertically and horizontally
   * @param {string|CodeMirror} cmOrId
   * @param {MouseEvent} ev
   * @returns
   */
  scrollSvgTo(cmOrId, ev = null) {
    let vp = document.getElementById('verovio-panel');
    let fp = document.getElementById('facsimile-panel');
    // retrieve current id from CodeMirror or use string
    let id = typeof cmOrId === 'string' ? cmOrId : utils.getElementIdAtCursor(cmOrId);
    if (!id || !vp || !fp) return;

    let scrollNotation = true;
    let scrollFacsimile = true;
    // check event target
    if (ev) {
      let target = ev.target;
      if (target.closest('#verovio-panel')) {
        scrollNotation = false;
      } else if (target.closest('#facsimile-panel')) {
        scrollFacsimile = false;
      }
    }
    if (scrollNotation) {
      // search element in notation SVG and scroll to it
      let el = document.querySelector('g#' + utils.escapeXmlId(id));
      if (el) dutils.scrollTo(vp, el);
    }

    // search element in facsimile SVG and scroll to it
    let sfp = document.getElementById('showFacsimilePanel');
    if (sfp && sfp.checked && scrollFacsimile) {
      let rect = document.querySelector('rect#' + id);
      if (rect) dutils.scrollTo(fp, rect);
    }
  } // scrollSvgTo()

  // when editor emits changes, update notation rendering
  // Editor-driven calls (forceUpdate=false) are debounced so that rapid
  // mid-typing edits don't trigger Verovio on every keystroke. Force-update
  // calls (manual button, live-update toggle) bypass the debounce and the
  // well-formedness pre-check so the user always gets immediate feedback.
  notationUpdated(cm, forceUpdate = false) {
    if (this.notationUpdateTimeout) {
      clearTimeout(this.notationUpdateTimeout);
      this.notationUpdateTimeout = null;
    }
    if (forceUpdate) {
      this._performNotationUpdate(cm, true);
    } else {
      this.notationUpdateTimeout = setTimeout(() => {
        this.notationUpdateTimeout = null;
        this._performNotationUpdate(cm, false);
      }, this.notationUpdateDelay);
    }
  } // notationUpdated()

  _performNotationUpdate(cm, forceUpdate) {
    if (document.getElementById('showMidiPlaybackControlBar').checked) {
      cmd.toggleMidiPlaybackControlBar();
    }
    this.xmlDocOutdated = true;
    this.toolkitDataOutdated = true;
    const mei = cm.getValue();
    this.checkSchema(mei);
    let ch = document.getElementById('liveUpdateCheckbox');
    if ((this.allowCursorActivity && ch && ch.checked) || forceUpdate) {
      // For non-forced renders, cheaply check XML well-formedness first.
      // Skipping malformed input avoids a Verovio "Cannot load MEI data"
      // round-trip and the badge that goes with it during normal typing.
      if (!forceUpdate && !this.isWellFormedXml(mei)) {
        const msg = translator?.lang?.notationStaleXmlInvalid?.text || 'Rendering paused — waiting for valid XML';
        this.setNotationStale(msg);
        return;
      }
      this.setRespSelectOptions();
      this.updateData(cm, false, false);
    }
  } // _performNotationUpdate()

  // Quick well-formedness check using DOMParser. Different browsers wrap
  // syntax errors in differently-namespaced <parsererror> elements, so
  // search across the known variants.
  isWellFormedXml(mei) {
    try {
      const doc = this.parser.parseFromString(mei, 'text/xml');
      if (!doc) return false;
      if (doc.getElementsByTagName('parsererror').length) return false;
      if (doc.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'parsererror').length) return false;
      if (doc.getElementsByTagNameNS('http://www.mozilla.org/newlayout/xml/parsererror.xml', 'parsererror').length)
        return false;
      return true;
    } catch (e) {
      return false;
    }
  } // isWellFormedXml()

  // Populate a notation badge (error or warning) with one or more messages.
  // Splits `reason` on newlines, switches the prefix between singular and
  // plural forms, prepends the count when more than one, and fills the
  // expandable details list. Auto-reveals a previously hidden label only
  // when the message set has actually changed.
  _populateNotationBadge(badge, reason, singularKey, pluralKey) {
    const wasVisible = badge.style.display !== 'none';
    const prev = badge.dataset.currentMessage || '';
    const textChanged = prev !== reason;
    badge.style.display = '';
    // Only the round icon shows the full message listing on hover; the
    // summary/details get the click-to-expand hint via refreshExpansionTooltip().
    const iconEl = badge.querySelector('.badge-icon');
    if (iconEl) iconEl.title = reason;
    badge.setAttribute('aria-label', reason);
    const lines = (reason || '').split('\n').filter((l) => l.trim().length > 0);
    const first = lines[0] || '';
    const firstEl = badge.querySelector('.badge-message-first');
    if (firstEl) firstEl.textContent = first;
    const countEl = badge.querySelector('.badge-count');
    if (countEl) countEl.textContent = lines.length > 1 ? `${lines.length} ` : '';
    const prefixEl = badge.querySelector('.badge-prefix');
    if (prefixEl) {
      const key = lines.length > 1 ? pluralKey : singularKey;
      prefixEl.textContent = (translator.lang[key] && translator.lang[key].text) || '';
    }
    const details = badge.querySelector('.badge-details');
    if (details) {
      details.innerHTML = '';
      if (lines.length > 1) {
        for (const line of lines) {
          const li = document.createElement('li');
          li.textContent = line;
          details.appendChild(li);
        }
      }
    }
    if (lines.length > 1) {
      badge.classList.add('has-multiple');
    } else {
      badge.classList.remove('has-multiple');
      badge.classList.remove('expanded');
    }
    badge.dataset.currentMessage = reason;
    if (!wasVisible || textChanged) badge.classList.remove('label-hidden');
    // Refresh the click-zone tooltip ("X Verovio warnings: click to expand"
    // etc.) now that count / prefix / has-multiple reflect the new state.
    if (typeof badge.refreshExpansionTooltip === 'function') badge.refreshExpansionTooltip();
  } // _populateNotationBadge()

  // Mark the notation pane as stale: dim the SVG and surface a small badge
  // with the given message(s). Preserves the previously-rendered SVG.
  // `reason` may contain multiple errors joined by '\n'.
  setNotationStale(reason) {
    const panel = document.getElementById('verovio-panel');
    if (panel) panel.classList.add('notation-stale');
    const badge = document.getElementById('notation-error-badge');
    if (badge) {
      this._populateNotationBadge(badge, reason, 'notationErrorBadgeLabel', 'notationErrorBadgeLabelPlural');
    }
    // Error visible — warning (if any) drops back below it.
    const warningBadge = document.getElementById('notation-warning-badge');
    if (warningBadge) warningBadge.classList.remove('float-up');
    const sb = document.getElementById('statusBar');
    if (sb) sb.innerHTML = reason;
    this.busy(false);
  } // setNotationStale()

  // Clear the stale state — but only if the current editor content is
  // actually well-formed. Operations like updateLayout (triggered by the
  // resizer) make the worker emit 'updated' using its cached MEI even when
  // the editor has since become malformed; without this guard the badge
  // would clear despite the user's current XML still being broken.
  clearNotationStale() {
    if (cm && !this.isWellFormedXml(cm.getValue())) return;
    const panel = document.getElementById('verovio-panel');
    if (panel) panel.classList.remove('notation-stale');
    const badge = document.getElementById('notation-error-badge');
    if (badge) {
      badge.style.display = 'none';
      badge.classList.remove('expanded');
      delete badge.dataset.currentMessage;
    }
    // No error showing — let a visible warning float up under the logo.
    const warningBadge = document.getElementById('notation-warning-badge');
    if (warningBadge && warningBadge.style.display !== 'none') {
      warningBadge.classList.add('float-up');
    }
  } // clearNotationStale()

  // Verovio render-time warnings (e.g. structural advisories). Shown as a
  // small orange badge that does NOT dim the SVG — the render succeeded.
  // `reason` may contain multiple warnings joined by '\n'.
  setNotationWarning(reason) {
    const badge = document.getElementById('notation-warning-badge');
    if (!badge) return;
    this._populateNotationBadge(badge, reason, 'notationWarningBadgeLabel', 'notationWarningBadgeLabelPlural');
    // Float up under the Verovio logo when no error badge is shown.
    const errorBadge = document.getElementById('notation-error-badge');
    const errorVisible = errorBadge && errorBadge.style.display !== 'none';
    badge.classList.toggle('float-up', !errorVisible);
  } // setNotationWarning()

  clearNotationWarning() {
    const badge = document.getElementById('notation-warning-badge');
    if (!badge) return;
    badge.style.display = 'none';
    badge.classList.remove('expanded');
    badge.classList.remove('float-up');
    delete badge.dataset.currentMessage;
  } // clearNotationWarning()

  /**
   * Returns the referenced IDs when the CodeMirror cursor is on or inside a
   * linking attribute (name, '=', or value) from this.linkingAttrs; null otherwise.
   * @param {CodeMirror} cm
   * @returns {string[]|null}
   */
  _getLinkedAttrAtCursor(cm) {
    const cursor = cm.getCursor();
    const line = cm.getLine(cursor.line);
    const ch = cursor.ch;
    const attrNames = this.linkingAttrs.join('|');
    const attrRe = new RegExp(`\\b(${attrNames})\\s*=\\s*["']([^"']*)["']`, 'g');
    let match;
    while ((match = attrRe.exec(line)) !== null) {
      if (ch >= match.index && ch <= match.index + match[0].length) {
        return match[2]
          .trim()
          .split(/\s+/)
          .map((v) => utils.rmHash(v))
          .filter(Boolean);
      }
    }
    return null;
  } // _getLinkedAttrAtCursor()

  /**
   * Given an array of primary element IDs, returns the IDs of elements they
   * reference via any attribute in this.linkingAttrs (hash-prefixes stripped).
   * The primary IDs themselves are excluded from the result.
   * @param {string[]} ids
   * @returns {string[]}
   */
  resolveLinkedElements(ids) {
    if (!this.xmlDoc || !ids || ids.length === 0) return [];
    const linked = new Set();
    for (const id of ids) {
      const el = this.xmlDoc.querySelector(`[*|id="${CSS.escape(id)}"]`);
      if (!el) continue;
      for (const attr of this.linkingAttrs) {
        const val = el.getAttribute(attr);
        // split handles both single-value attrs (startid/endid) and multi-value (plist)
        if (val)
          val
            .trim()
            .split(/\s+/)
            .forEach((v) => linked.add(utils.rmHash(v)));
      }
    }
    ids.forEach((id) => linked.delete(id)); // don't repeat primary IDs
    return [...linked].filter(Boolean);
  } // resolveLinkedElements()

  /**
   * Locates the opening tag of the element with the given xml:id in the
   * editor text, returning its {from, to} range, or null if not found.
   * @param {CodeMirror} cm
   * @param {string} fullText result of cm.getValue(), passed in so callers
   *   locating several ids only fetch it once
   * @param {string} id
   * @returns {{from: CodeMirror.Position, to: CodeMirror.Position}|null}
   */
  _findTagRange(cm, fullText, id) {
    let idx = fullText.indexOf(`xml:id="${id}"`);
    if (idx < 0) idx = fullText.indexOf(`xml:id='${id}'`);
    if (idx < 0) return null;

    const pos = cm.posFromIndex(idx);
    const lineText = cm.getLine(pos.line);

    // Walk back to find the opening < of the element tag on this line
    const tagStart = lineText.lastIndexOf('<', pos.ch);
    if (tagStart < 0) return null;

    // Walk forward (up to 5 lines) to find the closing > of the opening tag
    let endLine = pos.line;
    let endCh = -1;
    for (let l = pos.line; l <= Math.min(pos.line + 5, cm.lastLine()); l++) {
      const lt = cm.getLine(l);
      const searchFrom = l === pos.line ? pos.ch : 0;
      const closeIdx = lt.indexOf('>', searchFrom);
      if (closeIdx >= 0) {
        endLine = l;
        endCh = closeIdx + 1;
        break;
      }
    }
    if (endCh < 0) return null;

    return { from: { line: pos.line, ch: tagStart }, to: { line: endLine, ch: endCh } };
  } // _findTagRange()

  /**
   * Applies CodeMirror TextMarker highlights to the opening tags of the
   * currently selected (source) element(s) (cm-linked-root-element) and all
   * elements they link to (cm-primary-linked-element / cm-linked-element),
   * clearing any previous marks first. Unlike the notation's .highlighted
   * class — which only sits on whatever's currently under the cursor — these
   * marks persist regardless of cursor position, so the selected/linking
   * element stays visually distinct in the editor text even while Up/Down/
   * arrow navigation (see jumpToLinkedMark()) moves the cursor elsewhere.
   * @param {CodeMirror} cm
   */
  updateLinkedEditorMarks(cm) {
    if (this._linkedEditorMarks) {
      this._linkedEditorMarks.forEach(({ marker }) => marker.clear());
    }
    this._linkedEditorMarks = [];
    this._linkedNavCurrentId = null;
    if (this._linkedNavCurrentMark) {
      this._linkedNavCurrentMark.clear();
      this._linkedNavCurrentMark = null;
    }
    if (!cm || (this.linkedElements.length === 0 && this.primaryLinkedElements.length === 0)) return;

    const fullText = cm.getValue();
    const markIds = [
      ...this.selectedElements.map((id) => ({ id, cls: 'cm-linked-root-element' })),
      ...this.primaryLinkedElements.map((id) => ({ id, cls: 'cm-primary-linked-element' })),
      ...this.linkedElements.map((id) => ({ id, cls: 'cm-linked-element' })),
    ];
    for (const { id, cls } of markIds) {
      const range = this._findTagRange(cm, fullText, id);
      if (!range) continue;
      this._linkedEditorMarks.push({ id, marker: cm.markText(range.from, range.to, { className: cls }) });
    }
  } // updateLinkedEditorMarks()

  /**
   * Returns the currently selected element(s) and all linked-element marks as
   * {id, from, to} items, sorted by document position, for cycling through
   * with jumpToLinkedMark().
   * @returns {Array<{id: string, from: CodeMirror.Position, to: CodeMirror.Position}>}
   */
  getNavigableItems() {
    return (this._linkedEditorMarks || [])
      .map(({ id, marker }) => {
        const range = marker.find();
        return range ? { id, ...range } : null;
      })
      .filter(Boolean)
      .sort((a, b) => a.from.line - b.from.line || a.from.ch - b.from.ch);
  } // getNavigableItems()

  /**
   * Whether the given {from, to} range is entirely within the editor's
   * current scroll viewport (used by jumpToLinkedMark() to only scroll when
   * the jump target is actually offscreen).
   * @param {CodeMirror} cm
   * @param {{from: CodeMirror.Position, to: CodeMirror.Position}} range
   * @returns {boolean}
   */
  _isRangeVisible(cm, range) {
    const scrollInfo = cm.getScrollInfo();
    const top = cm.charCoords(range.from, 'local').top;
    const bottom = cm.charCoords(range.to, 'local').bottom;
    return top >= scrollInfo.top && bottom <= scrollInfo.top + scrollInfo.clientHeight;
  } // _isRangeVisible()

  /**
   * Moves the editor cursor and notation view to the next (direction=1) or
   * previous (direction=-1) element in the linking chain — the originally
   * selected element plus everything it links to — cycling in array order
   * (by id, not by re-deriving positions from the cursor, which was fragile
   * for the backward direction) and wrapping around at the ends. The
   * newly-targeted element is marked with cm-linked-nav-current /
   * nav-current-highlight-box (highlightColor) so it's clear which one is
   * current. The originally selected element(s) are explicitly re-asserted
   * as .highlighted on every jump, so they stay visibly selected throughout
   * navigation instead of being dropped along the way.
   *
   * Also deliberately does NOT touch this.selectedElements/linkedElements/
   * primaryLinkedElements: those still anchor the chain established by the
   * original selection, so repeated jumps keep cycling that same chain
   * instead of collapsing to whatever the newly-visited element links to on
   * its own (which would strand navigation at the first plain note reached).
   * @param {CodeMirror} cm
   * @param {number} direction 1 to jump forward/down, -1 to jump backward/up
   */
  jumpToLinkedMark(cm, direction) {
    const items = this.getNavigableItems();
    if (!cm || items.length === 0) return;

    let currentIndex = this._linkedNavCurrentId
      ? items.findIndex((item) => item.id === this._linkedNavCurrentId)
      : -1;
    if (currentIndex < 0) {
      // no active nav target yet: start adjacent to the originally selected element
      currentIndex = items.findIndex((item) => this.selectedElements.includes(item.id));
      if (currentIndex < 0) currentIndex = 0;
    }
    const target = items[(currentIndex + direction + items.length) % items.length];

    // suppress the normal cursorActivity recompute triggered by moving the
    // cursor below (mirrors handleClickOnNotation's use of the same flag).
    // When this runs via the Up/Down keymap, CodeMirror's own keydown handler
    // has already opened an operation (see codemirror.js's `on(inp, "keydown",
    // operation(cm, onKeyDown))`), so cm.setCursor() here doesn't fire
    // cursorActivity synchronously — it's queued for that OUTER operation's
    // end, which lands right after this function returns. Re-enabling the
    // flag synchronously at the end would be too early and let that queued,
    // now-unsuppressed call wipe the chain state right after the jump; a
    // setTimeout defers re-enabling until after it has already fired.
    this.allowCursorActivity = false;
    cm.setCursor(target.from);
    // only scroll the editor when the target isn't already fully visible —
    // unlike utils.setCursorToId(), don't re-center an on-screen jump target
    if (!this._isRangeVisible(cm, target)) {
      cm.scrollIntoView(null, Math.round(cm.getScrollInfo().clientHeight / 2));
    }
    this.scrollSvgTo(target.id);

    // keep the originally selected element(s) visibly selected throughout
    // navigation — jumping between linked elements must not deselect them
    for (const rootId of this.selectedElements) {
      document.querySelectorAll('#' + utils.escapeXmlId(rootId)).forEach((e) => {
        e.classList.add('highlighted');
        e.querySelectorAll('g').forEach((g) => g.classList.add('highlighted'));
      });
    }

    this._linkedNavCurrentMark?.clear();
    this._linkedNavCurrentMark = cm.markText(target.from, target.to, { className: 'cm-linked-nav-current' });
    this._linkedNavCurrentId = target.id;
    this.drawLinkedBoxes(); // reflect the new nav target in the notation's rounded boxes
    this.updateLinkedElementNav(cm);
    setTimeout(() => {
      this.allowCursorActivity = true;
    }, 0);
  } // jumpToLinkedMark()

  /**
   * Shows/hides the up/down "jump to linked element" buttons depending on
   * whether there's anything to cycle through (the selected element plus at
   * least one linked element), and (de)activates the Up/Down keyboard
   * shortcuts on cm while that's the case. Called whenever the linked-element
   * highlight changes or the editor scrolls, so the shortcuts and buttons
   * appear as soon as a linking element is selected/clicked, and disappear
   * as soon as that selection is gone.
   * @param {CodeMirror} cm
   */
  updateLinkedElementNav(cm) {
    const up = document.getElementById('linkedNavUp');
    const down = document.getElementById('linkedNavDown');
    if (!up || !down) return;

    const items = cm ? this.getNavigableItems() : [];
    const show = items.length > 1; // more than just the selected element itself
    up.classList.toggle('hidden', !show);
    down.classList.toggle('hidden', !show);

    if (!show) {
      if (this._linkedNavKeyMap) {
        // remove it from the editor it was added to: callers may pass no cm here
        // (e.g. updateHighlight() from the notation's drag selector), and dropping
        // the reference without removing it left Up/Down captured for good
        this._linkedNavKeyMapCm?.removeKeyMap(this._linkedNavKeyMap);
        this._linkedNavKeyMap = null;
        this._linkedNavKeyMapCm = null;
      }
      if (this._linkedNavCurrentMark) {
        this._linkedNavCurrentMark.clear();
        this._linkedNavCurrentMark = null;
      }
      if (this._linkedNavCurrentId) {
        this._linkedNavCurrentId = null;
        this.drawLinkedBoxes(); // remove any stale "current" box from the notation
      }
      return;
    }

    // keep the buttons clear of CodeMirror's own scrollbars, which overlay the
    // right/bottom edges of the editor only when the content actually scrolls
    const wrapper = cm.getWrapperElement();
    const vScrollbar = wrapper.querySelector('.CodeMirror-vscrollbar');
    const hScrollbar = wrapper.querySelector('.CodeMirror-hscrollbar');
    const vWidth = vScrollbar && vScrollbar.offsetWidth > 0 ? vScrollbar.offsetWidth : 0;
    const hHeight = hScrollbar && hScrollbar.offsetHeight > 0 ? hScrollbar.offsetHeight : 0;
    // the --editorOffset* variables skip the MEI toolbox (cf. resizer.sizeEncodingPanel())
    up.style.right = down.style.right = `calc(${6 + vWidth}px + var(--editorOffsetRight, 0px))`;
    down.style.bottom = `calc(${6 + hHeight}px + var(--editorOffsetBottom, 0px))`;

    if (!this._linkedNavKeyMap) {
      // pass the keys on to normal cursor movement whenever there is nothing to
      // jump to, so that a stale key map can never swallow Up/Down
      const jump = (direction) => {
        if (this.getNavigableItems().length < 2) return CodeMirror.Pass;
        this.jumpToLinkedMark(cm, direction);
      };
      this._linkedNavKeyMap = {
        Up: () => jump(-1),
        Down: () => jump(1),
      };
      this._linkedNavKeyMapCm = cm;
      cm.addKeyMap(this._linkedNavKeyMap);
    }
    // Esc deactivating this navigation is handled centrally in
    // cmd.escapeKeyPressed() (main.js), via the global body keydown
    // listener — CodeMirror's own key handling doesn't stop propagation for
    // handled keys, so that listener fires too, regardless of what has
    // focus (the editor or one of the arrow buttons).
  } // updateLinkedElementNav()

  /**
   * Deactivates linked-element navigation for the current selection (called
   * from cmd.escapeKeyPressed() in main.js on Esc): clears the chain
   * (this.linkedElements / primaryLinkedElements), which removes the persistent editor marks,
   * notation boxes, and the arrow buttons/Up/Down shortcuts. The originally
   * selected element itself stays selected/highlighted as a normal
   * selection. Navigation reactivates the usual way — clicking the element
   * again, or moving the cursor back onto it — since neither of those is
   * touched here.
   * @param {CodeMirror} cm
   */
  deactivateLinkedNav(cm) {
    this.linkedElements = [];
    this.primaryLinkedElements = [];
    this.updateLinkedEditorMarks(cm);
    this.drawLinkedBoxes();
    this.updateLinkedElementNav(cm);
  } // deactivateLinkedNav()

  /**
   * Highlights currently selected elements or the element at cursor in CodeMirror.
   * If cm is left out, all are cleared
   * @param {CodeMirror} cm
   */
  /**
   * Draws a rounded-rectangle overlay in the Verovio SVG around each linked element,
   * using getBoundingClientRect() to convert screen coordinates to SVG space so the
   * result is correct regardless of nested transforms or CSS zoom.
   * The overlay group is appended last so it renders on top.
   */
  drawLinkedBoxes() {
    const existing = document.getElementById('linked-highlight-overlay');
    if (existing) existing.remove();

    if (this.linkedElements.length === 0 && this.primaryLinkedElements.length === 0) return;

    const svgRoot = document.querySelector('#verovio-panel svg');
    if (!svgRoot) return;

    // Append the overlay to .page-margin so it shares the exact coordinate
    // system used by all notation elements and staff-line paths.
    const pageSvg = svgRoot.querySelector('svg[viewBox]') || svgRoot;
    const pageMargin = pageSvg.querySelector('.page-margin') || pageSvg;

    // getScreenCTM() on .page-margin accounts for the viewBox scaling of the
    // parent <svg> AND the translate() on .page-margin itself.  Inverting it
    // converts getBoundingClientRect() screen coords into .page-margin's local
    // coordinate system — consistent across Chrome, Firefox and Safari.
    const ctm = pageMargin.getScreenCTM();
    if (!ctm) return;
    const invCTM = ctm.inverse();

    // For non-rotated SVGs invCTM.a = SVG units per CSS pixel.
    const pxToSVG = invCTM.a;

    // All visual constants expressed as desired CSS pixels, converted to SVG units.
    const pad = 4 * pxToSVG; // ~4 px padding
    const rx = 5 * pxToSVG; // ~5 px corner radius

    // Staff-line paths are in the same coordinate system — use stroke-width directly.
    const staffLinePath = pageMargin.querySelector('.staff path');
    const staffLineSW = staffLinePath ? parseFloat(staffLinePath.getAttribute('stroke-width')) : 0;
    const strokeWidth = staffLineSW > 0 ? staffLineSW : pxToSVG;

    const overlay = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    overlay.id = 'linked-highlight-overlay';

    const boxIds = [
      ...this.primaryLinkedElements.map((id) => ({ id, cls: 'primary-linked-highlight-box' })),
      ...this.linkedElements.map((id) => ({ id, cls: 'linked-highlight-box' })),
    ];
    if (this._linkedNavCurrentId && !boxIds.some((b) => b.id === this._linkedNavCurrentId)) {
      // the nav target may be the selected/source element, which otherwise
      // has no rounded box of its own (just the plain .highlighted fill)
      boxIds.push({ id: this._linkedNavCurrentId, cls: '' });
    }
    for (const { id, cls } of boxIds) {
      const el = document.querySelector('#' + utils.escapeXmlId(id));
      if (!el) continue;
      const eb = el.getBoundingClientRect();
      if (eb.width === 0 && eb.height === 0) continue; // not on current page

      // Convert screen-space corners to .page-margin local coords via inverse CTM.
      const pt1 = pageSvg.createSVGPoint();
      pt1.x = eb.left;
      pt1.y = eb.top;
      const pt2 = pageSvg.createSVGPoint();
      pt2.x = eb.right;
      pt2.y = eb.bottom;
      const p1 = pt1.matrixTransform(invCTM);
      const p2 = pt2.matrixTransform(invCTM);

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', p1.x - pad);
      rect.setAttribute('y', p1.y - pad);
      rect.setAttribute('width', p2.x - p1.x + 2 * pad);
      rect.setAttribute('height', p2.y - p1.y + 2 * pad);
      rect.setAttribute('rx', rx);
      rect.setAttribute('ry', rx);
      rect.setAttribute('stroke-width', strokeWidth);
      // layer the "current nav target" class on top so it stands out among the others
      rect.setAttribute('class', (id === this._linkedNavCurrentId ? `${cls} nav-current-highlight-box` : cls).trim());
      overlay.appendChild(rect);
    }

    if (overlay.childElementCount > 0) pageMargin.appendChild(overlay);
  } // drawLinkedBoxes()

  /**
   * The element whose handles are to be shown: the one selected element, if it is one of
   * curveHandleElements (slur, tie, hairpin, ...), drawn on the current page, and has an end
   * of its own in the encoding (a trill without extender, for one, has none).
   * @returns {string} its id, or '' if there is none
   */
  getCurveHandleElementId() {
    if (this.selectedElements.length !== 1 || !this.selectedElements[0]) return '';
    const id = this.selectedElements[0];
    const g = this.getDrawnParts(id)[0];
    if (!g || !curveHandleElements.some((name) => g.classList.contains(name))) return '';
    const element = this.xmlDoc?.querySelector('[*|id="' + id + '"]');
    if (element && !['endid', 'tstamp2', 'dur'].some((name) => element.hasAttribute(name))) return '';
    return id;
  } // getCurveHandleElementId()

  /**
   * The groups that Verovio draws for an element on the current page. One that runs over
   * a system or page break is drawn in several parts: the first has the element's id, each
   * further one (class "spanning") has it only as a class, "id-" and the id.
   * @param {string} id
   * @returns {Element[]} in the order of the notation
   */
  getDrawnParts(id) {
    if (!id) return [];
    return [
      ...document.querySelectorAll(
        '#verovio-panel g#' + utils.escapeXmlId(id) + ', #verovio-panel g.spanning.id-' + CSS.escape(id)
      ),
    ];
  } // getDrawnParts()

  /**
   * Whether the end of an element (its @endid, or the measure its @tstamp2 points into) is on
   * the current page, i.e., whether its last part drawn here is its last part altogether.
   * @param {string} id
   * @returns {boolean} true also if it cannot be told
   */
  endsOnCurrentPage(id) {
    const element = this.xmlDoc?.querySelector('[*|id="' + id + '"]');
    if (!element) return true;
    const drawn = (i) => !!document.querySelector('#verovio-panel #' + utils.escapeXmlId(i));
    const endId = utils.rmHash(element.getAttribute('endid') || '');
    if (endId) return drawn(endId);
    const measuresOn = parseInt((element.getAttribute('tstamp2') || '').match(/^\s*(\d+)m\s*\+/)?.[1] || '0');
    const measure = element.closest('measure');
    if (!measuresOn || !measure) return true;
    const measures = [...this.xmlDoc.querySelectorAll('measure')];
    const endMeasureId = measures[measures.indexOf(measure) + measuresOn]?.getAttribute('xml:id');
    return endMeasureId ? drawn(endMeasureId) : true;
  } // endsOnCurrentPage()

  /**
   * Which handle of the element with that id is selected, i.e., which pair of attributes
   * Alt + arrow keys change: 'start' (@startho, @startvo), 'end' (@endho, @endvo) or
   * 'middle' (@ho, @vo; also for all elements that have no handles).
   * @param {string} id
   * @returns {string} 'start' | 'middle' | 'end', or 'bulge' for the curve's height (@bulge)
   */
  getCurveHandle(id) {
    return id && id === this.curveHandle.id && id === this.getCurveHandleElementId()
      ? this.curveHandle.which
      : 'middle';
  } // getCurveHandle()

  /**
   * Selects the handle to the left or right of the selected one, or the one named.
   * @param {number|string} step -1 (left), 1 (right), or 'start' | 'middle' | 'end'
   * @returns {boolean} false if no handles are shown (so that the key can do something else)
   */
  selectCurveHandle(step) {
    const id = this.getCurveHandleElementId();
    if (!id || id !== this.curveHandle.id || !document.getElementById('curve-handle-overlay')) return false;
    this.commitCurveHandleNudge(); // what the keys moved belongs to the handle selected so far
    if (curveHandleNames.includes(step)) {
      this.curveHandle.which = step;
    } else {
      // of the handles shown: an element drawn in several parts has not all of them on a page
      const shown = [...document.querySelectorAll('#curve-handle-overlay rect')].map((rect) => rect.dataset.handle);
      const order = curveHandleNames.filter((name) => shown.includes(name));
      const i = order.indexOf(this.curveHandle.which) + step;
      if (i >= 0 && i < order.length) this.curveHandle.which = order[i];
    }
    // the squares stay in place (a press on one must end on the same one), only the filling changes
    document
      .querySelectorAll('#curve-handle-overlay rect')
      .forEach((rect) => rect.classList.toggle('selected', rect.dataset.handle === this.curveHandle.which));
    return true;
  } // selectCurveHandle()

  /**
   * Draws three small squares on a selected slur, tie or other element of curveHandleElements,
   * one at each end and one in the middle. The filled one is selected and is what Alt + arrow keys move: the ends through
   * @startho/@startvo and @endho/@endvo, the middle (the whole curve) through @ho/@vo.
   * Left and right arrow keys, or a click, select another handle. A newly selected
   * element starts with the middle handle; a redraw of the same element keeps the handle.
   */
  drawCurveHandles() {
    document.getElementById('curve-handle-overlay')?.remove();
    this._curveHandleGeometry = null;
    const id = this.getCurveHandleElementId();
    if (!id) {
      this.curveHandle = { id: '', which: 'middle' };
      document.getElementById('curve-handle-ghost')?.remove();
      this._curveGhost = null;
      return;
    }
    if (id !== this.curveHandle.id) this.curveHandle = { id: id, which: 'middle' };

    const svgRoot = document.querySelector('#verovio-panel svg');
    const pageSvg = svgRoot?.querySelector('svg[viewBox]') || svgRoot;
    const pageMargin = pageSvg?.querySelector('.page-margin');
    const ctm = pageMargin?.getScreenCTM();
    if (!ctm) return;
    const invCTM = ctm.inverse();
    const pxToSVG = invCTM.a; // SVG units per CSS pixel

    // An element that runs over a system or page break is drawn in several parts
    // (getDrawnParts()). Each part gets a middle handle, as @ho/@vo are the element's; the
    // start handle sits on the part with the true start, the end handle on the part with the
    // true end, if they are on this page. The ends at a break have no offset of their own
    // in MEI and get no handle.
    const parts = [];
    const drawn = this.getDrawnParts(id);
    const endsHere = this.endsOnCurrentPage(id);
    // where along the curve its @bulge is given, in percent (first pair)
    const bulgeAttribute = this.xmlDoc?.querySelector('[*|id="' + id + '"]')?.getAttribute('bulge') || '';
    const bulgePair = bulgeAttribute
      .trim()
      .split(/\s+/)
      .map((value) => parseFloat(value)); // "3 50%"
    const bulgePosition = bulgePair.length >= 2 && bulgePair[1] > 0 && bulgePair[1] < 100 ? bulgePair[1] : 50;
    drawn.forEach((g, i) => {
      const part = { g: g, hasStart: g.hasAttribute('id'), hasEnd: i === drawn.length - 1 && endsHere };
      const path = curveElements.some((name) => g.classList.contains(name)) ? g.querySelector('path') : null;
      const n = (path?.getAttribute('d')?.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      // the points of a hairpin's lines: a tip at one end, two points above each other at the other
      const line = g.classList.contains('hairpin') ? g.querySelector('polyline') : null;
      const points = [...(line ? g.querySelectorAll('polyline') : [])]
        .flatMap((l) => (l.getAttribute('points') || '').trim().split(/\s+/))
        .map((point) => point.split(',').map(Number))
        .filter((point) => point.length === 2 && !point.some(isNaN));
      if (n.length >= 8) {
        // A curve as Verovio draws it: "M start C c1 c2 end C c3 c4 start", the outer and the
        // inner edge of the curve (a dashed or dotted one has the first half only).
        // point of a cubic Bézier curve at t = 0.5
        const mid = (o) => ({
          x: (n[o] + 3 * n[o + 2] + 3 * n[o + 4] + n[o + 6]) / 8,
          y: (n[o + 1] + 3 * n[o + 3] + 3 * n[o + 5] + n[o + 7]) / 8,
        });
        let middle = mid(0);
        if (n.length >= 14) {
          const inner = mid(6);
          middle = { x: (middle.x + inner.x) / 2, y: (middle.y + inner.y) / 2 };
        }
        // into the coordinates of .page-margin
        const m = invCTM.multiply(path.getScreenCTM());
        const toPage = (x, y) => new DOMPoint(x, y).matrixTransform(m);
        Object.assign(part, { start: toPage(n[0], n[1]), middle: toPage(middle.x, middle.y), end: toPage(n[6], n[7]) });
        // An S-shaped curve (@curvedir="mixed" on a slur across staves) has its control points
        // on either side of the line from start to end. It gets no bulge handle: with @bulge
        // Verovio gives the S-shape up.
        const side = (x, y) => Math.sign((x - n[0]) * (n[7] - n[1]) - (y - n[1]) * (n[6] - n[0]));
        const mixed = side(n[2], n[3]) * side(n[4], n[5]) < 0;
        if (bulgeElements.some((name) => g.classList.contains(name)) && n[6] !== n[0] && !mixed) {
          // The place of the first pair of @bulge along the line from start to end (the middle,
          // if there is none): the point of the curve's centre line there, found by halving
          const at = n[0] + (bulgePosition / 100) * (n[6] - n[0]);
          const point = (o, t) => ({
            x:
              (1 - t) ** 3 * n[o] +
              3 * (1 - t) ** 2 * t * n[o + 2] +
              3 * (1 - t) * t ** 2 * n[o + 4] +
              t ** 3 * n[o + 6],
            y:
              (1 - t) ** 3 * n[o + 1] +
              3 * (1 - t) ** 2 * t * n[o + 3] +
              3 * (1 - t) * t ** 2 * n[o + 5] +
              t ** 3 * n[o + 7],
          });
          let [low, high] = [0, 1];
          for (let i = 0; i < 20; i++) {
            const t = (low + high) / 2;
            (point(0, t).x - at) * (n[6] - n[0]) < 0 ? (low = t) : (high = t);
          }
          let apex = point(0, (low + high) / 2);
          if (n.length >= 14) {
            const inner = point(6, 1 - (low + high) / 2); // the inner edge runs back
            apex = { x: (apex.x + inner.x) / 2, y: (apex.y + inner.y) / 2 };
          }
          part.apex = toPage(apex.x, apex.y);
          // how far the apex is from the line, along the line's normal (pointing upwards on the page)
          const length = Math.hypot(part.end.x - part.start.x, part.end.y - part.start.y);
          const along = { x: (part.end.x - part.start.x) / length, y: (part.end.y - part.start.y) / length };
          part.normal = along.x >= 0 ? { x: along.y, y: -along.x } : { x: -along.y, y: along.x };
          part.along = along;
          part.length = length;
          part.height = (part.apex.x - part.start.x) * part.normal.x + (part.apex.y - part.start.y) * part.normal.y;
          // the handle stands off the curve, on its outer side
          const off = (part.height >= 0 ? 1 : -1) * 11 * pxToSVG;
          part.bulge = { x: part.apex.x + off * part.normal.x, y: part.apex.y + off * part.normal.y };
        }
      } else if (points.length >= 2) {
        // a hairpin, which may be slanted: its left and right end, each at the mean height of the points there
        const xs = points.map((point) => point[0]);
        const endAt = (x) => {
          const ys = points.filter((point) => Math.abs(point[0] - x) < 1).map((point) => point[1]);
          return { x: x, y: ys.reduce((sum, y) => sum + y, 0) / ys.length };
        };
        const left = endAt(Math.min(...xs));
        const right = endAt(Math.max(...xs));
        const m = invCTM.multiply(line.getScreenCTM());
        const toPage = (x, y) => new DOMPoint(x, y).matrixTransform(m);
        Object.assign(part, {
          start: toPage(left.x, left.y),
          middle: toPage((left.x + right.x) / 2, (left.y + right.y) / 2),
          end: toPage(right.x, right.y),
        });
      } else {
        // anything else (octave, trill): left, centre and right of what is drawn, at mid-height
        const box = g.getBoundingClientRect();
        if (box.width === 0 && box.height === 0) return;
        const toPage = (x) => new DOMPoint(x, (box.top + box.bottom) / 2).matrixTransform(invCTM);
        Object.assign(part, {
          start: toPage(box.left),
          middle: toPage((box.left + box.right) / 2),
          end: toPage(box.right),
        });
      }
      parts.push(part);
    });
    if (parts.length === 0) return;
    // the handle selected may not be on this page
    const present = (which) =>
      which === 'middle' ||
      parts.some((part) => (which === 'start' ? part.hasStart : which === 'end' ? part.hasEnd : !!part.bulge));
    if (!present(this.curveHandle.which)) this.curveHandle.which = 'middle';

    const size = 7 * pxToSVG; // 7 px wide
    const overlay = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    overlay.id = 'curve-handle-overlay';
    const rects = []; // the squares, with the part and the place on it they belong to
    parts.forEach((part) => {
      curveHandleNames.forEach((which) => {
        if ((which === 'start' && !part.hasStart) || (which === 'end' && !part.hasEnd)) return;
        if (which === 'bulge' && !part.bulge) return;
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        const home = { x: part[which].x - size / 2, y: part[which].y - size / 2 };
        rect.setAttribute('x', home.x);
        rect.setAttribute('y', home.y);
        rect.setAttribute('width', size);
        rect.setAttribute('height', size);
        rect.setAttribute('stroke-width', 1.5 * pxToSVG);
        if (which === 'bulge') rect.setAttribute('rx', size / 2); // round, to tell it from the offsets
        rect.setAttribute('class', 'curve-handle' + (which === this.curveHandle.which ? ' selected' : ''));
        rect.dataset.handle = which;
        // a press selects the handle, and a drag from there moves it; the press is kept from
        // the notation, which would take it for a new selection
        rect.addEventListener('mousedown', (ev) => {
          // (not preventDefault(): the press itself gives the notation the focus, and with it the keys)
          ev.stopPropagation();
          this.selectCurveHandle(which);
          if (ev.button === 0) this.startCurveHandleDrag(ev, which, rect);
        });
        ['mouseup', 'click'].forEach((type) => rect.addEventListener(type, (ev) => ev.stopPropagation()));
        overlay.appendChild(rect);
        rects.push({ rect: rect, part: part, handle: which, home: home });
      });
    });
    pageMargin.appendChild(overlay);

    // what a ghost is drawn from, see showCurveHandleGhost()
    this._curveHandleGeometry = {
      id: id,
      parts: parts,
      // drawn in more than one part (here or on another page), and of a kind for which it is
      // known how Verovio lets the offsets act on the ends at a break
      split:
        !(parts.length === 1 && parts[0].hasStart && parts[0].hasEnd) &&
        ['slur', 'phrase'].some((name) => parts[0].g.classList.contains(name)),
      pageMargin: pageMargin,
      invCTM: invCTM,
      unit: this.getVirtualUnit(parts[0].g),
      rects: rects,
      // the curve's height as drawn, for a first @bulge to start from, see getCurveBulge()
      bulge: parts[0].bulge
        ? { height: Math.abs(parts[0].height) / this.getVirtualUnit(parts[0].g), above: parts[0].height >= 0 }
        : null,
    };
    // a ghost that Verovio's drawing has not replaced yet stays, and the squares with it
    const shown = this._curveGhost;
    if (shown && shown.id === id && shown.g === parts[0].g) {
      this.showCurveHandleGhost(shown.which, shown.ho, shown.vo);
    } else {
      document.getElementById('curve-handle-ghost')?.remove();
      this._curveGhost = null;
    }
  } // drawCurveHandles()

  /**
   * The length of one virtual unit (half the distance between two staff lines, the unit
   * of @ho, @vo etc.) in the coordinates of the SVG, measured on the staff lines nearest to
   * the element.
   * @param {Element} g element in the notation
   * @returns {number}
   */
  getVirtualUnit(g) {
    const staff = g?.closest('.measure')?.querySelector('.staff') || document.querySelector('#verovio-panel .staff');
    const ys = [...(staff?.querySelectorAll(':scope > path') || [])]
      .map((line) => parseFloat(line.getAttribute('d')?.match(/-?\d+(?:\.\d+)?/g)?.[1]))
      .filter((y) => !isNaN(y));
    const distance = ys.length > 1 ? Math.abs(ys[1] - ys[0]) : 0;
    return distance > 0 ? distance / 2 : 90; // Verovio's default
  } // getVirtualUnit()

  /**
   * The height of the selected curve as it is drawn, for a first @bulge to start from.
   * @returns {{height: number, above: boolean}|null} height in virtual units; above: the curve arches upwards
   */
  getCurveBulge() {
    return this._curveHandleGeometry?.bulge || null;
  } // getCurveBulge()

  /**
   * Shows where a handle is going, without Verovio: as it takes too long to draw the
   * notation anew at every movement, a ghost stands in for it, a copy of what is drawn,
   * shifted (middle handle) or stretched and sheared so that the moved end goes along and
   * the other end stays. The squares go with it. The ghost stays until Verovio has drawn
   * the notation anew (the new SVG has none), or until it is shown with no offset.
   * @param {string} which 'start' | 'middle' | 'end'
   * @param {number} ho offset to the right of what is drawn, in virtual units
   * @param {number} vo offset upwards of what is drawn, in virtual units
   */
  showCurveHandleGhost(which, ho, vo) {
    document.getElementById('curve-handle-ghost')?.remove();
    this._curveGhost = null;
    const geometry = this._curveHandleGeometry;
    if (!geometry) return;
    const { parts, pageMargin, unit, rects } = geometry;
    const dx = ho * unit;
    const dy = -vo * unit; // y runs downwards in the SVG
    // How far the two ends of each part go. In one piece: the moved end all the way, the
    // other not at all, both with the middle handle. A slur or phrase drawn in several parts,
    // as Verovio (6.5.0) does it: an end at a break goes half the way up or down with either
    // true end and never sideways with it; @vo lifts everything, @ho shifts the ends at
    // the break only. Other elements in several parts: the part with the moved end only.
    const full = { x: dx, y: dy };
    const none = { x: 0, y: 0 };
    const half = { x: 0, y: dy / 2 };
    const lifted = { x: 0, y: dy };
    parts.forEach((part) => {
      part.apexBy = null;
      if (which === 'bulge') {
        // The ends stay, the apex goes up or down by the height and along the line by the
        // place (half a unit to the side stands for 5 percent of the line, see editor.changeBulge())
        part.startBy = part.endBy = none;
        if (part.bulge) {
          const shift = ho * 0.1 * part.length;
          part.apexBy = { x: shift * part.along.x, y: shift * part.along.y + dy };
        }
      } else if (which === 'middle') {
        part.startBy = geometry.split && part.hasStart ? lifted : full;
        part.endBy = geometry.split && part.hasEnd ? lifted : full;
      } else {
        const atBreak = geometry.split ? half : none;
        const [moved, other] = which === 'start' ? ['hasStart', 'hasEnd'] : ['hasEnd', 'hasStart'];
        const movedBy = part[moved] ? full : atBreak;
        const otherBy = part[other] ? none : atBreak;
        [part.startBy, part.endBy] = which === 'start' ? [movedBy, otherBy] : [otherBy, movedBy];
      }
    });
    // the squares go with their place on their part
    rects.forEach(({ rect, part, handle, home }) => {
      const by =
        handle === 'start'
          ? part.startBy
          : handle === 'end'
            ? part.endBy
            : part.apexBy || { x: (part.startBy.x + part.endBy.x) / 2, y: (part.startBy.y + part.endBy.y) / 2 };
      rect.setAttribute('x', home.x + by.x);
      rect.setAttribute('y', home.y + by.y);
    });
    if (!ho && !vo) return;
    const ghost = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    ghost.id = 'curve-handle-ghost';
    ghost.setAttribute('class', 'curve-handle-ghost');
    parts.forEach((part) => {
      const { startBy, endBy, apexBy } = part;
      if (!startBy.x && !startBy.y && !endBy.x && !endBy.y && !apexBy) return; // stays as it is
      if (apexBy && Math.abs(part.height) < 1) return; // (a flat curve cannot be scaled)
      const copy = part.g.cloneNode(true);
      [copy, ...copy.querySelectorAll('*')].forEach((el) => {
        el.removeAttribute('id');
        el.classList.remove('highlighted');
        // (a further part of a split element has its id as a class: the copy is not one, see getDrawnParts())
        [...el.classList].filter((name) => name.startsWith('id-')).forEach((name) => el.classList.remove(name));
      });
      // stretched and sheared along x, so that the start goes by startBy and the end by endBy
      const xs = part.start.x;
      const length = part.end.x - xs;
      let matrix = [1, 0, 0, 1, startBy.x, startBy.y]; // shifted
      if (Math.abs(length) > 1) {
        const kx = (endBy.x - startBy.x) / length;
        const ky = (endBy.y - startBy.y) / length;
        matrix = [1 + kx, ky, 0, 1, startBy.x - kx * xs, startBy.y - ky * xs];
      }
      if (apexBy) {
        // every point goes as the apex does, in proportion to its distance from the line start to end
        const { normal, height, start } = part;
        const k = { x: apexBy.x / height, y: apexBy.y / height };
        const d0 = normal.x * start.x + normal.y * start.y;
        matrix = [1 + k.x * normal.x, k.y * normal.x, k.x * normal.y, 1 + k.y * normal.y, -k.x * d0, -k.y * d0];
      }
      copy.setAttribute('transform', 'matrix(' + matrix.join(' ') + ')');
      ghost.appendChild(copy);
    });
    pageMargin.insertBefore(ghost, document.getElementById('curve-handle-overlay'));
    this._curveGhost = { id: geometry.id, which: which, ho: ho, vo: vo, g: parts[0].g };
  } // showCurveHandleGhost()

  /**
   * The offset a ghost shows for that handle at present, i.e., what was moved and is
   * not drawn by Verovio yet (written to the encoding or not).
   * @param {string} which 'start' | 'middle' | 'end'
   * @returns {{ho: number, vo: number}}
   */
  shownCurveHandleOffset(which) {
    const shown = this._curveGhost;
    const geometry = this._curveHandleGeometry;
    return shown && geometry && shown.id === geometry.id && shown.which === which && shown.g === geometry.parts[0].g
      ? { ho: shown.ho, vo: shown.vo }
      : { ho: 0, vo: 0 };
  } // shownCurveHandleOffset()

  /**
   * Moves the selected handle by a step, as Alt + arrow keys do. Only the ghost moves
   * (showCurveHandleGhost()); the steps are added up and written to the encoding in one go,
   * for Verovio to draw, when the Alt key is released (commitCurveHandleNudge()): also at
   * any other key or mouse press, when the window loses the focus, or after two seconds
   * without a further step. Esc drops the steps not yet written.
   * @param {string} direction "up" | "down" | "left" | "right"
   * @param {number} increment in virtual units
   * @returns {boolean} false if no handles are shown (the offset is then written at once)
   */
  nudgeCurveHandle(direction, increment = 0.5) {
    const id = this.getCurveHandleElementId();
    if (!id || id !== this.curveHandle.id || this._curveHandleGeometry?.id !== id) return false;
    if (!cmd.canShiftVisualOffset(direction)) return true; // not on this handle of this element
    const which = this.curveHandle.which;
    const ho = direction === 'right' ? increment : direction === 'left' ? -increment : 0;
    const vo = direction === 'up' ? increment : direction === 'down' ? -increment : 0;
    const shown = this.shownCurveHandleOffset(which);
    if (!this._curveNudge) this._curveNudge = { which: which, ho: 0, vo: 0 };
    this._curveNudge.ho += ho;
    this._curveNudge.vo += vo;
    this.showCurveHandleGhost(which, shown.ho + ho, shown.vo + vo);

    if (!this._curveNudgeListening) {
      this._curveNudgeListening = true;
      document.addEventListener('keyup', (ev) => ev.key === 'Alt' && this.commitCurveHandleNudge(), true);
      document.addEventListener(
        'keydown',
        (ev) => {
          if (!this._curveNudge || ev.key === 'Alt') return;
          const step = ev.altKey && ev.key.startsWith('Arrow') && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey;
          if (!step) this.commitCurveHandleNudge(ev.key !== 'Escape');
        },
        true
      );
      document.addEventListener('mousedown', () => this.commitCurveHandleNudge(), true);
      window.addEventListener('blur', () => this.commitCurveHandleNudge());
    }
    clearTimeout(this._curveNudgeTimeout);
    this._curveNudgeTimeout = setTimeout(() => this.commitCurveHandleNudge(), 2000);
    return true;
  } // nudgeCurveHandle()

  /**
   * Writes the steps added up by nudgeCurveHandle() to the encoding, or drops them.
   * @param {boolean} apply false to drop them
   */
  commitCurveHandleNudge(apply = true) {
    clearTimeout(this._curveNudgeTimeout);
    const nudge = this._curveNudge;
    if (!nudge) return;
    this._curveNudge = null;
    if (apply) {
      // the ghost and the squares stay where they are until the notation is drawn anew
      if (nudge.ho || nudge.vo) cmd.moveVisualOffset(nudge.ho, nudge.vo);
    } else {
      const shown = this.shownCurveHandleOffset(nudge.which);
      this.showCurveHandleGhost(nudge.which, shown.ho - nudge.ho, shown.vo - nudge.vo);
    }
  } // commitCurveHandleNudge()

  /**
   * Moves a handle with the mouse: the ghost follows it (showCurveHandleGhost()), in steps
   * of half a virtual unit as the keys. Only when the button is released, the offset goes
   * into the encoding and Verovio draws the notation. Esc gives the drag up.
   * @param {MouseEvent} ev the press on the handle
   * @param {string} which 'start' | 'middle' | 'end'
   * @param {Element} dragged the square that was pressed
   */
  startCurveHandleDrag(ev, which, dragged = null) {
    this.commitCurveHandleNudge();
    const geometry = this._curveHandleGeometry;
    if (!geometry) return;
    const step = 0.5; // virtual units, as the keys
    // directions in which this handle of this element can be moved at all
    const horizontal = cmd.canShiftVisualOffset('right');
    const vertical = cmd.canShiftVisualOffset('up');
    // what an earlier move shows already, not drawn by Verovio yet
    const base = this.shownCurveHandleOffset(which);
    const from = { x: ev.clientX, y: ev.clientY };
    let ho = 0;
    let vo = 0;

    const snap = (distance) => Math.round(distance / geometry.unit / step) * step;
    // the bulge handle goes along the line by 5 percent of its length for each step
    const sideways = which === 'bulge' ? (geometry.parts.find((part) => part.bulge)?.length || 0) / 10 / step : 0;
    const move = (e) => {
      e.stopPropagation();
      e.preventDefault();
      ho = horizontal ? snap((e.clientX - from.x) * geometry.invCTM.a) : 0;
      if (horizontal && sideways) ho = Math.round(((e.clientX - from.x) * geometry.invCTM.a) / sideways) * step;
      vo = vertical ? -snap((e.clientY - from.y) * geometry.invCTM.d) : 0;
      dragged?.classList.add('dragged');
      this.showCurveHandleGhost(which, base.ho + ho, base.vo + vo);
    };
    const end = (apply) => {
      document.removeEventListener('mousemove', move, true);
      document.removeEventListener('mouseup', up, true);
      document.removeEventListener('keydown', key, true);
      this._endCurveHandleDrag = null;
      dragged?.classList.remove('dragged');
      if (apply && (ho || vo)) {
        // the ghost and the squares stay where they are until the notation is drawn anew
        cmd.moveVisualOffset(ho, vo);
      } else if (this._curveHandleGeometry === geometry) {
        this.showCurveHandleGhost(which, base.ho, base.vo);
      }
    };
    const up = (e) => {
      e.stopPropagation();
      // the click that follows may land beside the square: it is not one on the notation
      const swallow = (click) => click.stopPropagation();
      document.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => document.removeEventListener('click', swallow, true), 0);
      end(true);
    };
    const key = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      end(false);
    };
    this._endCurveHandleDrag?.(false); // a drag that never saw its mouse button released
    this._endCurveHandleDrag = end;
    document.addEventListener('mousemove', move, true);
    document.addEventListener('mouseup', up, true);
    document.addEventListener('keydown', key, true);
  } // startCurveHandleDrag()

  updateHighlight(cm) {
    // clear existing highlighted classes
    let highlighted = document.querySelectorAll('.highlighted');
    highlighted.forEach((e) => e.classList.remove('highlighted'));

    // create array of id strings from selectedElements or from cursor position
    let ids = [];
    if (this.selectedElements.length > 0) {
      this.selectedElements.forEach((item) => ids.push(item));
    } else if (cm) {
      ids.push(utils.getElementIdAtCursor(cm));
      console.log('updateHighlight() take id from cursor: ' + ids[0]);
    }
    // console.info('updateHighlight() ids: ', ids);

    // keep the section-navigation dropdown in sync with the current position,
    // regardless of how it was reached (encoding cursor, notation click, page/note
    // navigation, etc.) -- updateHighlight() runs after all of them.
    updateSectionSelectValue(this.xmlDoc, ids[0]);

    // highlight those elements
    for (let id of ids) {
      if (id) {
        let el = document.querySelectorAll('#' + utils.escapeXmlId(id)); // was: 'g#'+id
        // console.log('updatehighlight() el list: ', el);
        if (el) {
          el.forEach((e) => {
            // console.log('updatehighlight() e: ', e);
            if (e.nodeName === 'rect' && e.closest('#facsimile-panel')) {
              facs.highlightZone(e);
            } else if (e.hasAttribute('data-facs')) {
              let ref = utils.rmHash(e.getAttribute('data-facs'));
              if (ref) {
                let zone = document.getElementById(ref);
                if (zone) facs.highlightZone(zone);
              }
            }
            e.classList.add('highlighted');
            e.querySelectorAll('g').forEach((g) => g.classList.add('highlighted'));
          });
        }
        // the further parts of an element drawn over a system or page break
        document.querySelectorAll('#verovio-panel g.spanning.id-' + CSS.escape(id)).forEach((g) => {
          g.classList.add('highlighted');
          g.querySelectorAll('g').forEach((child) => child.classList.add('highlighted'));
        });
      }
    }

    if (document.getElementById('showLinkedElements')?.checked) {
      // mark linked elements in the CodeMirror editor (also resets nav state,
      // so must run before drawLinkedBoxes() picks up the current nav target)
      this.updateLinkedEditorMarks(cm);
      // draw rounded boxes around linked elements in the notation
      this.drawLinkedBoxes();
    }
    // handles on a selected slur or tie
    this.drawCurveHandles();
    // show/hide jump-to-linked-element buttons and (de)activate Up/Down shortcuts
    this.updateLinkedElementNav(cm);
    // the Lyrics tab of the MEI toolbox marks the syllables of the selected notes in its text
    meiToolbox.showLyricsSelection();
  } // updateHighlight()

  setNotationColors(matchTheme = false, alwaysBW = false) {
    // work-around that booleans retrieved from storage are strings
    if (typeof matchTheme === 'string') matchTheme = matchTheme === 'true';
    if (typeof alwaysBW === 'string') alwaysBW = alwaysBW === 'true';
    let rt = document.querySelector(':root');
    if (alwaysBW) {
      rt.style.setProperty('--notationBackgroundColor', 'var(--defaultNotationBackgroundColor)');
      rt.style.setProperty('--notationColor', 'var(--defaultNotationColor)');
      rt.style.setProperty('--highlightColor', 'var(--defaultHighlightColor)');
      return;
    }
    if (matchTheme) {
      let cm = window.getComputedStyle(document.querySelector('.CodeMirror'));
      rt.style.setProperty('--notationBackgroundColor', cm.backgroundColor);
      rt.style.setProperty('--notationColor', cm.color);
      let cmAtt = document.querySelector('.cm-attribute');
      if (cmAtt) rt.style.setProperty('--highlightColor', window.getComputedStyle(cmAtt).color);
    } else {
      rt.style.setProperty('--notationBackgroundColor', 'var(--defaultBackgroundColor)');
      rt.style.setProperty('--notationColor', 'var(--defaultTextColor)');
      rt.style.setProperty('--highlightColor', 'var(--defaultHighlightColor)');
    }
  } // setNotationColors()

  // sets the color scheme of the active theme
  setMenuColors() {
    let rt = document.querySelector(':root');
    let cm = window.getComputedStyle(document.querySelector('.CodeMirror'));
    rt.style.setProperty('--backgroundColor', cm.backgroundColor);
    // rt.style.setProperty('color', cm.color);
    rt.style.setProperty('--textColor', cm.color);
    let j = 0;
    cm.backgroundColor
      .slice(4, -1)
      .split(',')
      .forEach((i) => (j += parseInt(i)));
    j /= 3;
    // console.log('setMenuColors lightness: ' + j + ', ' + ((j < 128) ? 'dark' : 'bright') + '.');
    let els = document.querySelectorAll('.CodeMirror-scrollbar-filler');
    let owl = document.getElementById('mei-friend-logo');
    let owlSrc = owl.getAttribute('src');
    owlSrc = owlSrc.substring(0, owlSrc.lastIndexOf('/') + 1);
    if (env === environments.staging) {
      owlSrc += 'staging-';
    } else if (env === environments.testing) {
      owlSrc += 'testing-';
    }
    let splashOwl = document.getElementById('splashLogo');
    let splashOwlSrc = splashOwl.getAttribute('src'); // splash logo does not adjust with environment
    splashOwlSrc = splashOwlSrc.substring(0, splashOwlSrc.lastIndexOf('/') + 1);
    if (j < 128) {
      // dark
      // wake up owl
      owlSrc += 'menu-logo' + (isSafari ? '.png' : '.svg');
      splashOwlSrc += 'menu-logo' + (isSafari ? '.png' : '.svg');
      els.forEach((el) => el.style.setProperty('filter', 'invert(.8)'));
      rt.style.setProperty('--settingsLinkBackgroundColor', utils.brighter(cm.backgroundColor, 21));
      rt.style.setProperty('--settingsLinkHoverColor', utils.brighter(cm.backgroundColor, 36));
      rt.style.setProperty('--settingsBackgroundColor', utils.brighter(cm.backgroundColor, 36));
      rt.style.setProperty('--settingsBackgroundAlternativeColor', utils.brighter(cm.backgroundColor, 24));
      rt.style.setProperty('--controlMenuBackgroundColor', utils.brighter(cm.backgroundColor, 8));
      rt.style.setProperty('--navbarBackgroundColor', utils.brighter(cm.backgroundColor, 50));
      rt.style.setProperty('--dropdownHeadingColor', utils.brighter(cm.backgroundColor, 70));
      rt.style.setProperty('--dropdownBackgroundColor', utils.brighter(cm.backgroundColor, 50));
      rt.style.setProperty('--validationStatusBackgroundColor', utils.brighter(cm.backgroundColor, 50, 0.3));
      rt.style.setProperty('--dropdownBorderColor', utils.brighter(cm.backgroundColor, 100));
      let att = document.querySelector('.cm-attribute');
      if (att) rt.style.setProperty('--keyboardShortCutColor', utils.brighter(window.getComputedStyle(att).color, 40));
      let tag = document.querySelector('.cm-tag');
      if (tag) rt.style.setProperty('--fileStatusColor', utils.brighter(window.getComputedStyle(tag).color, 40));
      let str = document.querySelector('.cm-string');
      if (str) {
        rt.style.setProperty('--fileStatusChangedColor', utils.brighter(window.getComputedStyle(str).color, 40));
        rt.style.setProperty('--fileStatusWarnColor', utils.brighter(window.getComputedStyle(str).color, 10));
      }
      rt.style.setProperty(
        '--annotationPanelBackgroundColor',
        window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelDarkBackgroundColor')
      );
      // utils.brighter(window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelBackgroundColor'), -40));
      rt.style.setProperty(
        '--annotationPanelLinkBackgroundColor',
        utils.brighter(window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelDarkBackgroundColor'), -25)
      );
      rt.style.setProperty(
        '--annotationPanelHoverColor',
        utils.brighter(window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelDarkBackgroundColor'), -35)
      );
      rt.style.setProperty('--annotationPanelTextColor', 'white');
      rt.style.setProperty(
        '--annotationPanelBorderColor',
        utils.brighter(window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelDarkBackgroundColor'), 30)
      );
    } else {
      // bright mode
      // sleepy owl
      owlSrc += 'menu-logo-asleep' + (isSafari ? '.png' : '.svg');
      splashOwlSrc += 'menu-logo-asleep' + (isSafari ? '.png' : '.svg');
      els.forEach((el) => el.style.removeProperty('filter'));
      rt.style.setProperty('--settingsLinkBackgroundColor', utils.brighter(cm.backgroundColor, -16));
      rt.style.setProperty('--settingsLinkHoverColor', utils.brighter(cm.backgroundColor, -24));
      rt.style.setProperty('--settingsBackgroundColor', utils.brighter(cm.backgroundColor, -36));
      rt.style.setProperty('--settingsBackgroundAlternativeColor', utils.brighter(cm.backgroundColor, -24));
      rt.style.setProperty('--controlMenuBackgroundColor', utils.brighter(cm.backgroundColor, -8));
      rt.style.setProperty('--navbarBackgroundColor', utils.brighter(cm.backgroundColor, -50));
      rt.style.setProperty('--dropdownHeadingColor', utils.brighter(cm.backgroundColor, -70));
      rt.style.setProperty('--dropdownBackgroundColor', utils.brighter(cm.backgroundColor, -50));
      rt.style.setProperty('--validationStatusBackgroundColor', utils.brighter(cm.backgroundColor, -50, 0.3));
      rt.style.setProperty('--dropdownBorderColor', utils.brighter(cm.backgroundColor, -100));
      let att = document.querySelector('.cm-attribute');
      if (att) rt.style.setProperty('--keyboardShortCutColor', utils.brighter(window.getComputedStyle(att).color, -40));
      let tag = document.querySelector('.cm-tag');
      if (tag) rt.style.setProperty('--fileStatusColor', utils.brighter(window.getComputedStyle(tag).color, -40));
      let str = document.querySelector('.cm-string');
      if (str) {
        rt.style.setProperty('--fileStatusChangedColor', utils.brighter(window.getComputedStyle(str).color, -40));
        rt.style.setProperty('--fileStatusWarnColor', utils.brighter(window.getComputedStyle(str).color, -10));
      }
      rt.style.setProperty(
        '--annotationPanelBackgroundColor',
        window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelBackgroundColor')
      );
      rt.style.setProperty(
        '--annotationPanelLinkBackgroundColor',
        window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelLinkBackgroundColor')
      );
      rt.style.setProperty(
        '--annotationPanelHoverColor',
        window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelHoverColor')
      );
      rt.style.setProperty(
        '--annotationPanelTextColor',
        window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelTextColor')
      );
      rt.style.setProperty(
        '--annotationPanelBorderColor',
        utils.brighter(window.getComputedStyle(rt).getPropertyValue('--defaultAnnotationPanelBackgroundColor'), -30)
      );
    }
    if (isLetsEncodeMode()) {
      // In Let's Encode mode Eulise keeps her perch but wears the joint logo.
      // Only a light and a dark variant exist, so this deliberately bypasses the
      // environment prefix and the asleep state; the Safari pixel fallback applies
      // as everywhere else.
      const owlDir = owlSrc.substring(0, owlSrc.lastIndexOf('/') + 1);
      owlSrc = owlDir + 'mei-friend-lets-encode' + (j < 128 ? '-dark' : '') + (isSafari ? '.png' : '.svg');
    }
    owl.setAttribute('src', owlSrc);
    splashOwl.setAttribute('src', splashOwlSrc);
  } // setMenuColors()

  // Control zoom of notation display and update Verovio layout
  zoom(delta, storage = null) {
    let zoomCtrl = document.getElementById('verovioZoom');
    if (zoomCtrl) {
      if (delta <= 30)
        // delta only up to 30% difference
        zoomCtrl.value = parseInt(zoomCtrl.value) + delta;
      // otherwise take it as the scaling value
      else zoomCtrl.value = delta;
      if (storage && storage.supported) storage.scale = zoomCtrl.value;
      this.updateLayout();
    }
  } // zoom()

  // change font size of editor panel (sign is direction
  // or percent when larger than 30)
  changeEditorFontSize(delta) {
    let zf = document.getElementById('zoomFont');
    let value = delta;
    if (delta < 30) value = parseInt(zf.value) + delta;
    value = Math.min(300, Math.max(45, value)); // 45---300, see #zoomFont
    document.getElementById('encoding').style.fontSize = value + '%';
    zf.value = value;
    cm.refresh(); // to align selections with new font size (24 Sept 2022)
  } // changeEditorFontSize()

  // set focus to verovioPane in order to ensure working key bindings
  setFocusToVerovioPane() {
    let el = document.getElementById('verovio-panel');
    // el.setAttribute('tabindex', '-1');
    el.focus();
  } // setFocusToVerovioPane()

  /**
   * Switch focus between notation panel and encoding panel
   * @param {CodeMirror} cm
   */
  switchFocusBetweenNotationAndEncoding(cm) {
    let vrvP = document.getElementById('notation');
    if (document.activeElement.closest('#notation')) {
      console.debug('Viewer.switchFocusBetweenNotationAndEncoding(): Switching now to encoding.', cm);
      cm.focus();
    } else {
      console.debug('Viewer.switchFocusBetweenNotationAndEncoding(): Switching to now notation.', vrvP);
      vrvP.focus();
    }
  } // switchFocusBetweenNotationAndEncoding()

  showSettingsPanel() {
    let sp = document.getElementById('settingsPanel');
    if (sp.style.display !== 'block') sp.style.display = 'block';
    sp.classList.remove('out');
    sp.classList.add('in');
    document.getElementById('showSettingsButton').style.visibility = 'hidden';
    if (this.settingsReplaceFriendContainer) setOrientation(cm, '', '', this);
  } // showSettingsPanel()

  hideSettingsPanel() {
    let sp = document.getElementById('settingsPanel');
    sp.classList.add('out');
    sp.classList.remove('in');
    document.getElementById('showSettingsButton').style.visibility = 'visible';
    if (this.settingsReplaceFriendContainer) setOrientation(cm, '', '', this);
  } // hideSettingsPanel()

  toggleSettingsPanel(ev = null) {
    if (ev) {
      console.log('stop propagation');
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    let sp = document.getElementById('settingsPanel');
    if (sp.classList && sp.classList.contains('in')) {
      this.hideSettingsPanel();
    } else {
      this.showSettingsPanel();
    }
  } // toggleSettingsPanel()

  // same as showSettingsPanel, but with Verovio tab activated
  showVerovioTabInSettingsPanel() {
    let containingElement = document.getElementById('settingsPanel');
    const tabId = 'verovioSettings';
    for (let cont of containingElement.getElementsByClassName('tabcontent')) {
      cont.style.display = cont.id === tabId ? 'block' : 'none';
    }
    // remove class "active" from tablinks except for current target
    for (let tab of containingElement.getElementsByClassName('tablink')) {
      tab.id === 'verovioOptionsTab' ? tab.classList.add('active') : tab.classList.remove('active');
    }
    this.showSettingsPanel();
  } // showVerovioTabInSettingsPanel()

  // Switches Viewer to pdfMode
  pageModeOn() {
    this.pdfMode = true;
    this.controlMenuState = getControlMenuState();
    console.log('pageModeOn: state ', this.controlMenuState);

    // modify vrv options
    this.vrvOptions.mmOutput = true;
    document.getElementById('vrv-mmOutput').checked = true;
    this.vrvOptions.adjustPageHeight = false;
    document.getElementById('vrv-adjustPageHeight').checked = false;

    setCheckbox('controlMenuFlipToPageControls', false);
    setCheckbox('controlMenuUpdateNotation', false);
    setCheckbox('controlMenuFontSelector', true);
    setCheckbox('controlMenuNavigateArrows', false);
    setCheckbox('toggleSpeedMode', false);

    // hide editor and other panels
    this.notationProportion = getNotationProportion();
    setNotationProportion(1);
    this.hideEditorPanel();

    // behavior of settings panel
    this.settingsReplaceFriendContainer = true;
    cmd.hideFacsimilePanel();
    cmd.hideAnnotationPanel();
    this.showVerovioTabInSettingsPanel(); // make vrv settings visible

    showPdfButtons(true);
    this.updateTextFontSelect();
    this.allowNotationInteraction = false;
    document.getElementById('friendContainer')?.classList.add('pdfMode');

    // show the full page; the scale before is set again by pageModeOff()
    let zoomCtrl = document.getElementById('verovioZoom');
    if (zoomCtrl) {
      if (!this.scaleBeforePdfMode) this.scaleBeforePdfMode = zoomCtrl.value; // not if in pdfMode already
      zoomCtrl.value = this.fullPageScale();
    }

    // turn off markup coloring when not to be exported to PDF
    let markupToPDF = document.getElementById('markupToPDF').checked;
    att.modelTranscriptionLike.forEach((element) => {
      let col = document.getElementById(element + 'Color').value;
      this.setHighlightColorProperty(element, markupToPDF, col, true);
    });
    // for each visible .control-menu, adjust overflow
    let ctrlMenus = document.querySelectorAll('.control-menu');
    ctrlMenus.forEach((ctrlMenu) => {
      if (ctrlMenu.style.display !== 'none') {
        adjustCtrlMenuOverflow(ctrlMenu);
      }
    });
  } // pageModeOn()

  // Switches back from pdfMode
  pageModeOff() {
    setControlMenuState(this.controlMenuState);
    // set vrv options back
    this.vrvOptions.mmOutput = false;
    document.getElementById('vrv-mmOutput').checked = false;
    this.vrvOptions.adjustPageHeight = true;
    document.getElementById('vrv-adjustPageHeight').checked = true;
    // settings behavior to default
    this.settingsReplaceFriendContainer = false;

    if (this.pdfMode) {
      // show editor panel with previous proportion
      setNotationProportion(this.notationProportion);
      this.showEditorPanel();
      // hide panels
      this.hideSettingsPanel();
      showPdfButtons(false);

      // turn on markup coloring when not to be exported to PDF
      let showMarkup = document.getElementById('showMarkup').checked;
      att.modelTranscriptionLike.forEach((element) => {
        let col = document.getElementById(element + 'Color').value;
        this.setHighlightColorProperty(element, showMarkup, col, true);
      });

      document.getElementById('friendContainer')?.classList.remove('pdfMode');
      // back to the scale before pdfMode (read by setVerovioOptions())
      let zoomCtrl = document.getElementById('verovioZoom');
      if (zoomCtrl && this.scaleBeforePdfMode) zoomCtrl.value = this.scaleBeforePdfMode;
      this.scaleBeforePdfMode = null;
      setOrientation(cm, '', '', this);
      this.allowNotationInteraction = true;
    }
    this.pdfMode = false;
    this.updateTextFontSelect();
    adjustCtrlMenuOverflow();
  } // pageModeOff()

  // Returns the scale at which a full page of the Verovio page settings fits
  // into the notation panel in pdfMode, where Verovio's mmOutput gives the
  // SVG its size in mm (page size in tenths of mm, times scale).
  fullPageScale() {
    let zoomCtrl = document.getElementById('verovioZoom');
    let vp = document.getElementById('verovio-panel');
    let width = parseFloat(document.getElementById('vrv-pageWidth')?.value);
    let height = parseFloat(document.getElementById('vrv-pageHeight')?.value);
    if (!zoomCtrl || !vp || !(width > 0) || !(height > 0)) return zoomCtrl ? zoomCtrl.value : 100;
    if (document.getElementById('vrv-landscape')?.checked) [width, height] = [height, width];
    const pxPerTenthMm = 96 / 254; // CSS pixels per tenth of a millimetre
    let scale = Math.floor(
      Math.min(vp.clientHeight / (height * pxPerTenthMm), vp.clientWidth / (width * pxPerTenthMm)) * 100
    );
    return Math.min(Math.max(scale, parseInt(zoomCtrl.min)), parseInt(zoomCtrl.max));
  } // fullPageScale()

  // Shows the text font selector of the notation control menu in pdfMode,
  // if the toolkit offers a choice of text fonts, and sets it to the text
  // font of the Verovio settings.
  updateTextFontSelect() {
    let ctrls = document.getElementById('textFontControls');
    let select = document.getElementById('textFontSelect');
    if (!ctrls || !select) return;
    let setting = document.getElementById('vrv-fontText'); // absent with toolkits before 6.5.0
    if (setting) select.value = setting.value;
    ctrls.style.display = this.pdfMode && setting ? 'inherit' : 'none';
  } // updateTextFontSelect()

  saveAsPdf() {
    this.vrvWorker.postMessage({
      cmd: 'renderPdf',
      msg: this.speedFilter(cm.getValue(), undefined, undefined, document.getElementById('markupToPDF').checked),
      title: meiFileName,
      version: version,
      versionDate: versionDate,
      options: this.vrvOptions,
      speedMode: this.speedMode,
      pages: pageRagenSelector.getPages(),
    });
  } // saveAsPdf()

  showEditorPanel() {
    const encPanel = document.getElementById('encoding');
    if (encPanel) encPanel.style.display = 'flex';
    const rzr = document.getElementById('dragMe');
    if (rzr) rzr.style.display = 'flex';
  } // showEditorPanel()

  hideEditorPanel() {
    const encPanel = document.getElementById('encoding');
    if (encPanel) encPanel.style.display = 'none';
    const rzr = document.getElementById('dragMe');
    if (rzr) rzr.style.display = 'none';
  } // hideEditorPanel()

  toggleMidiPlaybackControlBar() {
    const midiPlaybackControlBar = document.getElementById('midiPlaybackControlBar');
    const showMidiPlaybackControlBar = document.getElementById('showMidiPlaybackControlBar');
    midiPlaybackControlBar.style.display = showMidiPlaybackControlBar.checked ? 'flex' : 'none';
    this.applySpeedModeUi();
    setOrientation(cm);
    midiPlaybackControlBar.focus();
  } // toggleMidiPlaybackControlBar()

  /**
   * Reflect the current speedMode in the MIDI-bar indicator and in the
   * expansion dropdown. In speed mode we force Verovio's expandNever and
   * disable the dropdown so the user can't pick an expansion that contradicts
   * the page-only rendering. Leaving speed mode just re-enables the dropdown;
   * the user can change the expansion again from there.
   */
  applySpeedModeUi() {
    const wrapper = document.getElementById('midiSpeedmodeIndicatorWrapper');
    const indicatorTitle =
      translator?.lang?.midiSpeedmodeIndicator?.description ||
      'Speed mode is active; only playing MIDI for current page. To play the entire encoding, uncheck this box.';
    if (wrapper) {
      wrapper.style.display = this.speedMode ? 'inline-flex' : 'none';
      // Mirror the indicator span's translated title onto the wrapper and the
      // checkbox so hovering any part of the control shows the same tooltip
      // (the translator's id-based auto-translate only reaches the span).
      wrapper.title = indicatorTitle;
    }
    const cb = document.getElementById('midiSpeedmodeCheckbox');
    if (cb) {
      cb.checked = this.speedMode;
      cb.title = indicatorTitle;
    }
    const barSel = document.getElementById('controlbar-midi-expansion-selector');
    if (this.speedMode) {
      if (tkVersionNumber >= 6.0 && this.getExpansionMode() !== 'never') {
        this.setExpansionMode('never', { reRender: false });
      }
      if (barSel) {
        barSel.disabled = true;
        barSel.title =
          translator?.lang?.midiExpansionSelectorDisabledTitle?.text ||
          'Disabled in speed mode (only the current page is rendered).';
      }
    } else if (barSel) {
      barSel.disabled = false;
      barSel.title = translator?.lang?.midiExpansionSelectorTitle?.text || 'Select expansion element for MIDI playback';
    }
  } // applySpeedModeUi()

  toggleAnnotationPanel() {
    setOrientation(cm);
    if (this.speedMode && this.breaksSelect.value === 'auto') {
      this.pageBreaks = {};
      this.updateAll(cm);
    } else {
      this.updateLayout();
    }
  } // toggleAnnotationPanel()

  // show or hide GitHub actions (at the branch level in the GitHub menu) if they are available
  setGithubActionsDisplay() {
    const els = [...document.querySelectorAll('.workflow'), ...document.querySelectorAll('.actionsDivider')];
    const display = document.getElementById('enableGithubActions').checked ? 'block' : 'none';
    els.forEach((e) => {
      // check for e, as it will be null if no GH Actions currently exist
      // (e.g., none in repo, or we aren't at branch level in GH menu)
      if (e) {
        e.style.display = display;
        const container = e.closest('a');
        if (container) container.style.display = display;
      }
    });
  } // setGithubActionsDisplay()

  // go through current active tab of settings menu and filter option items (make invisible)
  applySettingsFilter() {
    const filterSettingsString = document.getElementById('filterSettings').value;
    const resetButton = document.getElementById('filterReset');
    if (resetButton) resetButton.style.visibility = 'hidden';

    // current active tab
    const activeTabButton = document.querySelector('#settingsPanel .tablink.active');
    if (activeTabButton) {
      const activeTab = document.getElementById(activeTabButton.dataset.tab);
      if (activeTab) {
        // restore any previously filtered out settings
        const optionsList = activeTab.querySelectorAll('div.optionsItem,details');
        let i = 0;
        optionsList.forEach((opt) => {
          opt.classList.remove('odd');
          opt.style.display = 'flex'; // reset to active...
          if (opt.nodeName.toLowerCase() === 'details') {
            i = 0; // reset counter at each details element
          } else {
            opt.dataset.tab = activeTab.id;
            const optInput = opt.querySelector('input,select');
            const optLabel = opt.querySelector('label');
            // if we're filtering and don't have a match
            if (
              filterSettingsString &&
              optInput &&
              optLabel &&
              !(
                optInput.id.toLowerCase().includes(filterSettingsString.toLowerCase()) ||
                optLabel.innerText.toLowerCase().includes(filterSettingsString.toLowerCase())
              )
            ) {
              opt.style.display = 'none'; // filter out
            } else {
              // add class "odd" to every other displayed element
              if (++i % 2 === 1) opt.classList.add('odd');
            }
          }
        });

        // additional filter-specific layout modifications
        if (filterSettingsString) {
          // remove dividing lines
          activeTab.querySelectorAll('hr.options-line').forEach((l) => (l.style.display = 'none'));
          // open all flaps
          activeTab.querySelectorAll('details').forEach((d) => {
            d.setAttribute('open', 'true');
            if (!d.querySelector('div.optionsItem[style="display: flex;"]')) d.style.display = 'none';
          });
          if (resetButton) resetButton.style.visibility = 'visible';
        } else {
          // show dividing lines
          activeTab.querySelectorAll('hr.options-line').forEach((l) => (l.style.display = 'block'));
          activeTab.querySelectorAll('details').forEach((d) => (d.style.display = 'block'));
          // open only the first flap
          // Array.from(activeTab.getElementsByTagName("details")).forEach((d, ix) => {
          //   if (ix === 0)
          //     d.setAttribute("open", "true");
          //   else
          //     d.removeAttribute("open");
          // })
        }
      }
    }
  } // applySettingsFilter()

  addMeiFriendOptionsToSettingsPanel(restoreFromLocalStorage = true) {
    // NOTE: object meiFriendSettingsOptions from defaults.js
    let mfs = document.getElementById('meiFriendSettings');
    let addListeners = false; // add event listeners only the first time
    let rt = document.querySelector(':root');
    if (!/\w/g.test(mfs.innerHTML)) addListeners = true;
    mfs.innerHTML =
      '<div class="settingsHeader" id="meiFriendSettingsHeader">' +
      translator.lang.meiFriendSettingsHeader.text +
      '</div>';
    let storage = window.localStorage;
    let currentHeader;
    Object.keys(meiFriendSettingsOptions).forEach((opt) => {
      let o = meiFriendSettingsOptions[opt];
      // Let's Encode settings are meaningless outside a campaign hand-off
      if (o.letsEncodeOnly && !isLetsEncodeMode()) return;
      let value = o.default;
      if (storage.hasOwnProperty('mf-' + opt)) {
        if (restoreFromLocalStorage && opt !== 'showMidiPlaybackControlBar') {
          // WG: showMidiPlaybackControlBar always default
          value = storage['mf-' + opt];
          if (typeof value === 'string' && (value === 'true' || value === 'false')) value = value === 'true';
        } else {
          delete storage['mf-' + opt];
        }
      }
      let checkedMarkup;
      // set default values for mei-friend settings
      switch (opt) {
        case 'selectToolkitVersion':
          this.vrvWorker.postMessage({
            cmd: 'loadVerovio',
            msg: value,
            url:
              value in supportedVerovioVersions
                ? supportedVerovioVersions[value].url
                : supportedVerovioVersions[o.default].url,
          });
          break;
        case 'selectIdStyle':
          this.xmlIdStyle = value;
          break;
        //        case 'selectLanguage':
        //          let langCode = value.slice(0, 2).toLowerCase();
        //          translator.changeLanguage(langCode);
        //          translateLanguageSelection();
        //          break;
        case 'toggleSpeedMode':
          this.applySpeedModeUi();
          break;
        case 'showMarkup':
          att.modelTranscriptionLike.forEach((element) => {
            this.setHighlightColorProperty(element, false, '', true);
          });
          break;
        case 'suppliedColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('supplied', checkedMarkup, value, true);
          break;
        case 'unclearColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('unclear', checkedMarkup, value, true);
          break;
        case 'sicColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('sic', checkedMarkup, value, true);
          break;
        case 'corrColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('corr', checkedMarkup, value, true);
          break;
        case 'origColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('orig', checkedMarkup, value, true);
          break;
        case 'regColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('reg', checkedMarkup, value, true);
          break;
        case 'addColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('add', checkedMarkup, value, true);
          break;
        case 'delColor':
          checkedMarkup = document.getElementById('showMarkup').checked;
          this.setHighlightColorProperty('del', checkedMarkup, value, true);
          break;
        case 'controlMenuFontSelector':
          document.getElementById('engravingFontControls').style.display = value ? 'inherit' : 'none';
          break;
        case 'controlMenuSpeedmodeCheckbox':
          document.getElementById('speedDiv').style.display = value ? 'flex' : 'none';
          break;
        case 'controlMenuNavigateArrows':
          document.getElementById('navigationControls').style.display = value ? 'inherit' : 'none';
          break;
        case 'controlMenuFlipToPageControls':
          document.getElementById('flipCheckbox').style.display = value ? 'inherit' : 'none';
          document.getElementById('flipButton').style.display = value ? 'inherit' : 'none';
          break;
        case 'controlMenuUpdateNotation':
          document.getElementById('updateControls').style.display = value ? 'flex' : 'none';
          break;
        case 'facsimileZoomInput':
          document.getElementById('facsimileZoom').value = value;
          break;
        case 'showFacsimileFullPage':
          document.getElementById('facsimileFullPageCheckbox').checked = value;
          break;
        case 'editFacsimileZones':
          document.getElementById('facsimileEditZonesCheckbox').checked = value;
          break;
        case 'showFacsimileZones':
          document.getElementById('facsimileShowZonesCheckbox').checked = value;
          break;
        case 'showMidiPlaybackControlBar':
          // do nothing, as it is always the default display: none
          break;
      }
      let div = this.createOptionsItem(opt, o, value);
      if (div) {
        if (div.classList.contains('optionsSubHeading')) {
          currentHeader = div;
          mfs.appendChild(currentHeader);
        } else if (currentHeader) {
          currentHeader.appendChild(div);
        } else {
          mfs.appendChild(div);
        }
      }
    });
    mfs.innerHTML +=
      '<input type="button" title="Reset to mei-friend defaults" id="mfReset" class="resetButton" value="Default" />';

    // add change listeners to mei-friend settings
    if (addListeners) {
      mfs.addEventListener('input', (ev) => {
        console.log('meiFriend settings event listener: ', ev);
        let option = ev.target.id;
        let value = ev.target.value;
        if (ev.target.type === 'checkbox') value = ev.target.checked;
        if (ev.target.type === 'number') value = parseFloat(value);
        let checkedMarkup = document.getElementById('showMarkup').checked;
        switch (option) {
          case 'selectToolkitVersion':
            this.vrvWorker.postMessage({
              cmd: 'loadVerovio',
              msg: value,
              url: supportedVerovioVersions[value].url,
            });
            break;
          case 'selectIdStyle':
            this.xmlIdStyle = value;
            break;
          case 'selectLanguage':
            let langCode = value.slice(0, 2).toLowerCase();
            translator.changeLanguage(langCode);
            break;
          case 'toggleSpeedMode':
            let sb = document.getElementById('speedCheckbox');
            if (sb) {
              sb.checked = value;
              sb.dispatchEvent(new Event('change'));
            }
            break;
          case 'showAnnotations':
            this.updateLayout();
            break;
          case 'showAnnotationPanel':
            this.toggleAnnotationPanel();
            break;
          case 'showMidiPlaybackControlBar':
            cmd.toggleMidiPlaybackControlBar(false);
            break;
          case 'selectMidiExpansion':
            // v6+: the dropdown is the canonical expandNever switch.
            // Empty value → set expandNever. Real value while in expandNever →
            // exit it so MIDI follows the new selection.
            if (!value && tkVersionNumber >= 6.0 && this.getExpansionMode() !== 'never') {
              this.setExpansionMode('never');
              break;
            }
            if (value && tkVersionNumber >= 6.0 && this.getExpansionMode() === 'never') {
              this.setExpansionMode('default', { reRender: false });
            }
            this.updateSelectMidiExpansion();
            if (document.getElementById('showMidiPlaybackControlBar').checked) {
              startMidiTimeout(true);
            }
            break;
          case 'enableGithubActions':
            this.setGithubActionsDisplay();
            break;
          case 'showFacsimilePanel':
            value ? cmd.showFacsimilePanel() : cmd.hideFacsimilePanel();
            break;
          case 'showMeiToolbox':
            value ? cmd.showMeiToolbox() : cmd.hideMeiToolbox();
            break;
          case 'selectMeiToolboxOrientation':
            setOrientation(cm, '', '', this);
            break;
          case 'selectFacsimilePanelOrientation':
            facs.drawFacsimile();
            break;
          case 'facsimileZoomInput':
            facs.zoomFacsimile();
            break;
          case 'showFacsimileFullPage':
            document.getElementById('facsimileFullPageCheckbox').checked = value;
            facs.drawFacsimile();
            break;
          case 'showFacsimileZones':
            document.getElementById('facsimileShowZonesCheckbox').checked = value;
            if (!value && document.getElementById('editFacsimileZones').checked) {
              document.getElementById('editFacsimileZones').click();
            }
            facs.drawFacsimile();
            break;
          case 'editFacsimileZones':
            document.getElementById('facsimileEditZonesCheckbox').checked = value;
            if (value && !document.getElementById('showFacsimileZones').checked) {
              document.getElementById('showFacsimileZones').click();
            }
            facs.drawFacsimile();
            break;
          case 'showFacsimileTitles':
            facs.drawFacsimile();
            break;
          case 'showMarkup':
            // switch only if not in pdfMode
            if (!this.pdfMode) {
              att.modelTranscriptionLike.forEach((element) => {
                let col = document.getElementById(element + 'Color').value;
                this.setHighlightColorProperty(element, value, col, false);
              });
            }
            break;
          case 'markupToPDF':
            // switch only if in pdfMode
            if (this.pdfMode) {
              att.modelTranscriptionLike.forEach((element) => {
                let col = document.getElementById(element + 'Color').value;
                this.setHighlightColorProperty(element, value, col, false);
              });
            }
            break;
          case 'showMarkup':
            att.modelTranscriptionLike.forEach((element) => {
              let col = document.getElementById(element + 'Color').value;
              this.setHighlightColorProperty(element, value, col, false);
            });
            break;
          case 'suppliedColor':
            this.setHighlightColorProperty('supplied', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'unclearColor':
            this.setHighlightColorProperty('unclear', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'sicColor':
            this.setHighlightColorProperty('sic', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'corrColor':
            this.setHighlightColorProperty('corr', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'origColor':
            this.setHighlightColorProperty('orig', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'regColor':
            this.setHighlightColorProperty('reg', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'addColor':
            this.setHighlightColorProperty('add', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'delColor':
            this.setHighlightColorProperty('del', checkedMarkup, document.getElementById(option).value, false);
            break;
          case 'controlMenuFontSelector':
            document.getElementById('engravingFontControls').style.display = document.getElementById(
              'controlMenuFontSelector'
            ).checked
              ? 'inherit'
              : 'none';
            break;
          case 'controlMenuSpeedmodeCheckbox':
            document.getElementById('speedDiv').style.display = document.getElementById('controlMenuSpeedmodeCheckbox')
              .checked
              ? 'flex'
              : 'none';
            break;
          case 'controlMenuNavigateArrows':
            document.getElementById('navigationControls').style.display = document.getElementById(
              'controlMenuNavigateArrows'
            ).checked
              ? 'inherit'
              : 'none';
            break;
          case 'controlMenuFlipToPageControls':
            const v = document.getElementById('controlMenuFlipToPageControls').checked;
            document.getElementById('flipCheckbox').style.display = v ? 'inherit' : 'none';
            document.getElementById('flipButton').style.display = v ? 'inherit' : 'none';
            break;
          case 'controlMenuUpdateNotation':
            const u = document.getElementById('controlMenuUpdateNotation').checked;
            document.getElementById('updateControls').style.display = u ? 'flex' : 'none';
            break;
          case 'supplyWorkpackageGithubActionsConfiguration':
            console.log('Update to GitHub Actions configuration URL');
            if (this.urlResolveTimeout) clearTimeout(this.urlResolveTimeout);
            const workpackageParams = 'githubActionsWorkpackageConfigParams';
            this.urlResolveTimeout = utils.checkAndRetrieveJson(ev.target);
            break;
        }
        if (meiFriendSettingsOptions[option] && value === meiFriendSettingsOptions[option].default) {
          delete storage['mf-' + option]; // remove from storage object when default value
        } else {
          storage['mf-' + option] = value; // save changes in localStorage object
        }
      });
      // add event listener for details toggling
      // this.addToggleListener(mfs, 'mf-');
      // let storageSuffix = 'mf-';
      // mfs.addEventListener('toggle', (ev) => {
      //   console.log('ToggleListener: ', ev.target);
      //   if (ev.target.hasAttribute('type') && ev.target.getAttribute('type') === 'header') {
      //     let option = ev.target.id;
      //     let value = ev.target.hasAttribute('open') ? true : false;
      //     if (value === optionsToShow[option].default) {
      //       delete storage[storageSuffix + option]; // remove from storage object when default value
      //     } else {
      //       storage[storageSuffix + option] = value; // save changes in localStorage object
      //     }
      //   }
      // });
      // add event listener for reset button
      mfs.addEventListener('click', (ev) => {
        switch (ev.target.id) {
          case 'mfReset':
            this.addMeiFriendOptionsToSettingsPanel(false);
            this.applySettingsFilter();
            break;
        }
      });
    }
    const customConfigInput = document.getElementById('supplyWorkpackageGithubActionsConfiguration');
    if (customConfigInput && customConfigInput.value) {
      utils.checkAndRetrieveJson(customConfigInput, 0);
    }
  } // addMeiFriendOptionsToSettingsPanel()

  /**
   *
   * @param {string} elementName (such as 'supplied', 'unclear', 'sic', 'corr', 'orig', 'reg', 'add', 'del')
   * @param {boolean} checkedMarkup whether the markup is shown in notation
   * @param {string} colorValue the color value to set (e.g. #e69500)
   * @param {boolean} setDefault
   */
  setHighlightColorProperty(elementName, checkedMarkup, colorValue, setDefault = false) {
    let rt = document.querySelector(':root');
    if (setDefault) {
      let upperCaseElementName = elementName.charAt(0).toUpperCase() + elementName.slice(1);
      rt.style.setProperty(
        '--default' + upperCaseElementName + 'Color',
        checkedMarkup ? colorValue : 'var(--notationColor)'
      );
      rt.style.setProperty(
        '--default' + upperCaseElementName + 'HighlightedColor',
        checkedMarkup ? utils.brighter(colorValue, -50) : 'var(--highlightColor)'
      );
      rt.style.setProperty(
        '--' + elementName + 'BgColor',
        checkedMarkup ? 'var(--' + elementName + 'Color)' : 'var(--annotationPanelBackgroundColor)'
      );
    }

    rt.style.setProperty('--' + elementName + 'Color', checkedMarkup ? colorValue : 'var(--notationColor)');
    rt.style.setProperty(
      '--' + elementName + 'HighlightedColor',
      checkedMarkup ? utils.brighter(colorValue, -50) : 'var(--highlightColor)'
    );
    rt.style.setProperty(
      '--' + elementName + 'BgColor',
      checkedMarkup ? 'var(--' + elementName + 'Color)' : 'var(--annotationPanelBackgroundColor)'
    );
  }

  addCmOptionsToSettingsPanel(mfDefaults, restoreFromLocalStorage = true) {
    // NOTE: codeMirrorSettingsOptions in defaults.js
    let storage = window.localStorage;
    let cmsp = document.getElementById('editorSettings');
    let addListeners = false; // add event listeners only the first time
    let currentHeader;
    if (!/\w/g.test(cmsp.innerHTML)) addListeners = true;
    cmsp.innerHTML =
      '<div class="settingsHeader" id="editorSettingsHeader">' + translator.lang.editorSettingsHeader.text + '</div>';
    Object.keys(codeMirrorSettingsOptions).forEach((opt) => {
      let o = codeMirrorSettingsOptions[opt];
      let value = o.default;
      if (mfDefaults.hasOwnProperty(opt)) {
        value = mfDefaults[opt];
        if (opt === 'matchTags' && typeof value === 'object') value = true;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches && opt === 'theme') {
        value = mfDefaults['defaultDarkTheme']; // take a dark scheme for dark mode
      }
      if (storage.hasOwnProperty('cm-' + opt)) {
        if (restoreFromLocalStorage) value = storage['cm-' + opt];
        else delete storage['cm-' + opt];
      }
      let div = this.createOptionsItem(opt, o, value);
      if (div) {
        if (div.classList.contains('optionsSubHeading')) {
          currentHeader = div;
          cmsp.appendChild(currentHeader);
        } else if (currentHeader) {
          currentHeader.appendChild(div);
        } else {
          cmsp.appendChild(div);
        }
      }
      this.applyEditorOption(cm, opt, value);
    });
    cmsp.innerHTML +=
      '<input type="button" title="Reset to mei-friend defaults" id="cmReset" class="resetButton" value="Default" />';

    if (addListeners) {
      // add change listeners
      cmsp.addEventListener('input', (ev) => {
        let option = ev.target.id;
        let value = ev.target.value;
        if (ev.target.type === 'checkbox') value = ev.target.checked;
        if (ev.target.type === 'number') value = parseFloat(value);
        this.applyEditorOption(
          cm,
          option,
          value,
          storage.hasOwnProperty('cm-matchTheme') ? storage['cm-matchTheme'] : mfDefaults['matchTheme']
        );
        if (option === 'theme' && storage.hasOwnProperty('cm-matchTheme')) {
          this.setNotationColors(
            storage.hasOwnProperty('cm-matchTheme') ? storage['cm-matchTheme'] : mfDefaults['matchTheme']
          );
        }
        if (
          (mfDefaults.hasOwnProperty(option) &&
            option !== 'theme' &&
            mfDefaults[option].toString() === value.toString()) ||
          (option === 'theme' &&
            (window.matchMedia('(prefers-color-scheme: dark)').matches
              ? mfDefaults.defaultDarkTheme
              : mfDefaults.defaultBrightTheme) === value.toString())
        ) {
          delete storage['cm-' + option]; // remove from storage object when default value
        } else {
          storage['cm-' + option] = value; // save changes in localStorage object
        }
        if (option === 'schematronValidate' || option === 'schemaValidate') {
          // validate anew, with or without the schema or its Schematron rules
          if (option === 'schematronValidate' && !value) stopSchematron();
          if (document.getElementById('autoValidate').checked) {
            validate(cm.getValue(), this.updateLinting, {
              forceValidate: true,
            });
          } else {
            this.setValidationStatusToManual();
          }
        }
        if (['autoValidate', 'schemaValidate', 'validatorEngine', 'schematronValidate'].includes(option)) {
          this.updateValidationOptions();
        }
        if (option === 'autoValidate') {
          // validate if auto validation is switched on again
          if (value) {
            if (validatorBlocksInterface()) {
              // on Safari, each validation blocks the interface (see validator-main.js)
              this.showAlert(translator.lang.safariAutoValidateWarning.text, 'warning');
            }
            validate(cm.getValue(), this.updateLinting, {
              forceValidate: true,
            });
          } else {
            this.setValidationStatusToManual();
          }
        }
      });
      // add event listener for details toggling
      // this.addToggleListener(cmsp, optionsToShow, 'cm-');
      // reset CodeMirror options to default
      cmsp.addEventListener('click', (ev) => {
        if (ev.target.id === 'cmReset') {
          this.addCmOptionsToSettingsPanel(mfDefaults, false);
          this.applySettingsFilter();
          // once the defaults that depend on the schema are set (see applyEditorOption())
          setTimeout(() => this.updateValidationOptions(), 10);
        }
      });
      // automatically switch color scheme, if on default schemes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (ev) => {
        // system changes from dark to bright or otherway round
        if (!storage.hasOwnProperty('cm-theme')) {
          // only if not changed by user
          let matchTheme = storage.hasOwnProperty('cm-matchTheme')
            ? storage['cm-matchTheme']
            : mfDefaults['cm-matchTheme'];
          if (ev.matches) {
            // event listener for dark/bright mode changes
            document.getElementById('theme').value = mfDefaults['defaultDarkTheme'];
            this.applyEditorOption(cm, 'theme', mfDefaults['defaultDarkTheme'], matchTheme);
          } else {
            document.getElementById('theme').value = mfDefaults['defaultBrightTheme'];
            this.applyEditorOption(cm, 'theme', mfDefaults['defaultBrightTheme'], matchTheme);
          }
        }
      });
    }
  } // addCmOptionsToSettingsPanel()

  clearVrvOptionsSettingsPanel() {
    this.vrvOptions = {};
    document.getElementById('verovioSettings').innerHTML = '';
  } // clearVrvOptionsSettingsPanel()

  // initializes the settings panel by filling it with content
  addVrvOptionsToSettingsPanel(tkAvailableOptions, defaultVrvOptions, restoreFromLocalStorage = true) {
    // skip these options (in part because they are handled in control menu)
    let skipList = ['breaks', 'engravingDefaults', 'expand', 'svgAdditionalAttribute', 'handwrittenFont'];
    let vsp = document.getElementById('verovioSettings');
    let addListeners = false; // add event listeners only the first time
    if (!/\w/g.test(vsp.innerHTML)) addListeners = true;
    vsp.innerHTML = '<div class="settingsHeader" id="verovioSettingsHeader">Verovio Settings</div>';
    let storage = window.localStorage;

    Object.keys(tkAvailableOptions.groups).forEach((grp, i) => {
      let group = tkAvailableOptions.groups[grp];
      let groupId = group.name.replaceAll(' ', '_');
      // skip these two groups: base handled by mei-friend; sel to be thought (TODO)
      if (!group.name.startsWith('Base short') && !group.name.startsWith('Element selectors')) {
        let details = document.createElement('details');
        details.innerHTML += `<summary id="vrv-${groupId}">${group.name}</summary>`;
        Object.keys(group.options).forEach((opt) => {
          let o = group.options[opt]; // vrv available options
          let value = o.default; // available options defaults
          if (defaultVrvOptions.hasOwnProperty(opt)) {
            // mei-friend vrv defaults
            value = defaultVrvOptions[opt];
          }
          if (storage.hasOwnProperty('vrv-' + opt)) {
            if (restoreFromLocalStorage) value = storage['vrv-' + opt];
            else delete storage['vrv-' + opt];
          }
          if (opt === 'fontText') {
            // choice of text fonts only with toolkits that support it
            if (tkVersionNumber < textFontMinVerovioVersion) return;
            if (!(value in textFonts)) value = defaultTextFont;
            this.vrvOptions.fontText = value;
            utils.loadTextFont(value);
          }
          if (!skipList.includes(opt)) {
            let div = this.createOptionsItem('vrv-' + opt, o, value);
            if (div) details.appendChild(div);
          }
          // set all options so that toolkit is always completely cleared
          if (['bool', 'int', 'double', 'std::string-list', 'array'].includes(o.type)) {
            this.vrvOptions[opt.split('vrv-').pop()] = value;
          }
        });
        if (i === 1) details.setAttribute('open', 'true');
        vsp.appendChild(details);
      }
    });

    vsp.innerHTML +=
      '<input type="button" title="Reset to mei-friend defaults" id="vrvReset" class="resetButton" value="Default" />';
    this.updateTextFontSelect(); // toolkit or settings may have changed
    if (addListeners) {
      // add change listeners
      vsp.addEventListener('input', (ev) => {
        let opt = ev.target.id;
        let value = ev.target.value;
        if (ev.target.type === 'checkbox') value = ev.target.checked;
        if (ev.target.type === 'number') value = parseFloat(value);
        // Route v6 expansion checkboxes through the central normaliser so the
        // midi-bar radio, dropdown, and the other checkbox stay in sync and
        // can never both be checked at once.
        if (opt === 'vrv-expandAlways' || opt === 'vrv-expandNever') {
          let mode = 'default';
          if (opt === 'vrv-expandAlways' && value) mode = 'always';
          else if (opt === 'vrv-expandNever' && value) mode = 'never';
          this.setExpansionMode(mode);
          return;
        }
        this.vrvOptions[opt.split('vrv-').pop()] = value;
        if (
          defaultVrvOptions.hasOwnProperty(opt) && // TODO check vrv default values
          defaultVrvOptions[opt].toString() === value.toString()
        ) {
          delete storage[opt]; // remove from storage object when default value
        } else {
          storage[opt] = value; // save changes in localStorage object
        }
        if (opt === 'vrv-font') {
          document.getElementById('engravingFontSelect').value = value;
        } else if (opt === 'vrv-fontText') {
          utils.loadTextFont(value);
          this.updateTextFontSelect();
        } else if (this.pdfMode && ['vrv-pageHeight', 'vrv-pageWidth', 'vrv-landscape'].includes(opt)) {
          // keep the full page in view when its format changes
          document.getElementById('verovioZoom').value = this.fullPageScale();
        } else if (opt.startsWith('vrv-midi')) {
          if (document.getElementById('showMidiPlaybackControlBar').checked) {
            startMidiTimeout(true);
          }
          return; // skip updating notation when midi options changed
        }
        window.clearTimeout(this.vrvTimeout);
        this.vrvTimeout = window.setTimeout(() => this.updateLayout(this.vrvOptions), this.timeoutDelay);
      });
      // add event listener for details toggling
      // this.addToggleListener(vsp, 'vrv-');
      // add listener for the reset button
      vsp.addEventListener('click', (ev) => {
        if (ev.target.id === 'vrvReset') {
          this.addVrvOptionsToSettingsPanel(tkAvailableOptions, defaultVrvOptions, false);
          this.applyExpansionModeVisibility();
          this.updateLayout(this.vrvOptions);
          this.applySettingsFilter();
          if (document.getElementById('showMidiPlaybackControlBar').checked) {
            startMidiTimeout(true);
          }
        }
      });
    }
  } // addVrvOptionsToSettingsPanel()

  // TODO: does not get called (WG., 12 Okt 2022)
  // adds an event listener to the targetNode, to listen to 'header' elements (details/summary)
  // and storing this information in local storage, using the storageSuffix in the variable name
  addToggleListener(targetNode, optionsToShow, storageSuffix = 'mf-') {
    targetNode.addEventListener('toggle', (ev) => {
      console.log('ToggleListener: ', ev.target);
      if (ev.target.hasAttribute('type') && ev.target.getAttribute('type') === 'header') {
        let option = ev.target.id;
        let value = ev.target.hasAttribute('open') ? true : false;
        if (value === optionsToShow[option].default) {
          delete storage[storageSuffix + option]; // remove from storage object when default value
        } else {
          storage[storageSuffix + option] = value; // save changes in localStorage object
        }
      }
    });
  }

  /**
   * Brings what depends on the validation options up to date: the schema validator
   * can only be chosen while schema validation is switched on, and the Validate tab
   * of the MEI toolbox mirrors the options.
   */
  updateValidationOptions() {
    const engine = document.getElementById('validatorEngine');
    const schemaValidate = document.getElementById('schemaValidate');
    if (engine && schemaValidate) {
      engine.disabled = !schemaValidate.checked;
      engine.closest('.optionsItem')?.classList.toggle('disabled', !schemaValidate.checked);
    }
    meiToolbox.syncValidationOptions();
  } // updateValidationOptions()

  // Apply options to CodeMirror object and handle other specialized options
  applyEditorOption(cm, option, value, matchTheme = false) {
    switch (option) {
      case 'zoomFont':
        this.changeEditorFontSize(value);
        break;
      case 'matchTheme':
        this.setNotationColors(value);
        break;
      case 'showLinkedElements':
        if (!value) {
          this.linkedElements = [];
          this.primaryLinkedElements = [];
          document.getElementById('linked-highlight-overlay')?.remove();
          this.updateLinkedEditorMarks(cm);
          this.updateLinkedElementNav(cm);
        }
        break;
      case 'validatorEngine':
        setValidatorEngine(value);
        break;
      case 'schematronValidate':
        // read from its checkbox when validating (see validateSchematron() in main.js);
        // its default depends on the schema, and is set once the settings panel is built
        setTimeout(() => setSchematronDefault());
        break;
      case 'schemaValidate':
        // read from its checkbox when validating (see validate() in main.js)
        setTimeout(() => this.updateValidationOptions());
        break;
      case 'matchTags':
        cm.setOption(
          option,
          value
            ? {
                bothTags: true,
              }
            : {}
        );
        break;
      case 'tabSize':
        cm.setOption('indentUnit', value); // sync tabSize and indentUnit
        cm.setOption(option, value);
        break;
      default:
        if (value === 'true' || value === 'false') value = value === 'true';
        cm.setOption(option, value);
        if (option === 'theme') {
          this.setMenuColors();
          this.setNotationColors(matchTheme);
        }
    }
  } // applyEditorOption()

  /**
   * Creates an option div with a label and input/select depending of o.keys
   * @param {string} opt (e.g. 'vrv-pageHeight', 'controlMenuFlipToPageControls')
   * @param {Object} o
   * @param {string} optDefault
   * @returns {Element}
   */
  createOptionsItem(opt, o, optDefault) {
    if (o.type === 'header') {
      // create a details>summary structure instead of header
      let details = document.createElement('details');
      details.classList.add('optionsSubHeading');
      details.open = o.hasOwnProperty('default') ? optDefault : true;
      details.setAttribute('id', opt);
      details.setAttribute('type', 'header');
      let summary = document.createElement('summary');
      summary.setAttribute('title', o.description);
      summary.innerText = o.title;
      details.appendChild(summary);
      return details;
    }
    let div = document.createElement('div');
    div.classList.add('optionsItem');

    // add radio button for current options item
    if ('radioId' in o && 'radioName' in o) {
      let radio = document.createElement('input');
      radio.setAttribute('type', 'radio');
      radio.setAttribute('name', o.radioName);
      radio.setAttribute('id', o.radioId);
      radio.classList.add('radio');
      div.appendChild(radio);
      if ('radioChecked' in o && o.radioChecked) {
        radio.setAttribute('checked', 'true');
      }
    }

    // label
    let label = document.createElement('label');
    let title = o.description;
    if (o.default || o.min || o.max) {
      let values = [];
      if (o.min) values.push('min: ' + o.min);
      if (o.max) values.push('max: ' + o.max);
      if (o.default) values.push('default: ' + o.default);
      title += ' (' + values.join(', ') + ')';
    }
    label.setAttribute('title', title);
    label.setAttribute('for', 'radioId' in o ? o.radioId : opt);
    label.innerText = o.title;
    div.appendChild(label);

    // input
    let input;
    let step = 0.05;
    switch (o.type) {
      case 'bool':
        input = document.createElement('input');
        input.setAttribute('type', 'checkbox');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        if (
          (typeof optDefault === 'string' && optDefault === 'true') ||
          (typeof optDefault === 'boolean' && optDefault)
        )
          input.setAttribute('checked', true);
        break;
      case 'int':
        step = 1;
      case 'double':
        input = document.createElement('input');
        input.setAttribute('type', 'number');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        let optKeys = Object.keys(o);
        if (optKeys.includes('min')) input.setAttribute('min', o.min);
        if (optKeys.includes('max')) input.setAttribute('max', o.max);
        input.setAttribute('step', optKeys.includes('step') ? o.step : step);
        input.setAttribute('value', optDefault);
        break;
      case 'std::string':
        if (opt.endsWith('font')) {
          input = document.createElement('select');
          input.setAttribute('name', opt);
          input.setAttribute('id', opt);
          fontList.forEach((str, i) =>
            input.add(new Option(str, str, fontList.indexOf(optDefault) === i ? true : false))
          );
        } else if (opt === 'vrv-fontText') {
          input = document.createElement('select');
          input.setAttribute('name', opt);
          input.setAttribute('id', opt);
          Object.keys(textFonts).forEach((str) => input.add(new Option(str, str, str === optDefault)));
        }
        break;
      case 'select':
      case 'std::string-list':
        input = document.createElement('select');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        o.values.forEach((value, i) => {
          let label = 'labels' in o ? o.labels.at(i) : value;
          let option = new Option(label, value, o.values.indexOf(optDefault) === i ? true : false);
          if ('valuesDescriptions' in o) option.title = o.valuesDescriptions[i];
          input.add(option);
        });
        break;
      case 'color':
        input = document.createElement('input');
        input.setAttribute('type', 'color');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        input.setAttribute('value', optDefault);
        break;
      case 'line':
        div.removeChild(label);
        div.classList.remove('optionsItem');
        let line = document.createElement('hr');
        line.classList.add(o.title);
        div.appendChild(line);
        break;
      case 'button':
        label.textContent = '';
        label.setAttribute('title', '');
        input = document.createElement('input');
        input.setAttribute('type', 'button');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        input.setAttribute('value', o.title);
        input.setAttribute('title', o.description);
        break;
      case 'string':
        input = document.createElement('input');
        input.setAttribute('type', 'text');
        input.setAttribute('name', opt);
        input.setAttribute('id', opt);
        if (opt === 'supplyWorkpackageGithubActionsConfiguration') {
          input.classList.add('preventKeyBindings');
        }
        const normalizedStringValue =
          optDefault === false || optDefault === 'false' || optDefault == null ? '' : optDefault;
        input.setAttribute('value', normalizedStringValue);
        input.setAttribute('placeholder', o.placeholder ? o.placeholder : '');
        input.setAttribute('size', o.size ? o.size : '30');
        if (opt === 'supplyWorkpackageGithubActionsConfiguration' && normalizedStringValue) {
          utils.checkAndRetrieveJson(input, 0);
        }
        break;
      default:
        console.log(
          'Creating Verovio Options: Unhandled data type: ' +
            o.type +
            ', title: ' +
            o.title +
            ' [' +
            o.type +
            '], default: [' +
            optDefault +
            ']'
        );
    }
    if (input) div.appendChild(input);
    return input || o.type === 'header' || o.type === 'line' ? div : null;
  } // createOptionsItem()

  // add responsibility statement to resp select dropdown
  setRespSelectOptions() {
    this.loadXml(cm.getValue()); // loads if outdated
    let rs = document.getElementById('respSelect');
    if (rs) {
      let value = rs.value;
      while (rs.length > 0) rs.options.remove(0);

      //add empty default
      rs.add(new Option('(none)', ''));

      let optEls = this.xmlDoc.querySelectorAll('corpName[*|id],persName[*|id]');
      optEls.forEach((el) => {
        if (el.closest('respStmt')) {
          // only if inside a respStmt
          let id = el.getAttribute('xml:id');
          let name = el.innerHTML;
          rs.add(new Option(name, id, id === value ? true : false, id === value ? true : false));
        }
      });
    }
  } // setRespSelectOptions()

  // add MIDI playback expansion to select input
  setMidiExpansionOptions() {
    let expandSelect = document.getElementById('selectMidiExpansion');
    if (expandSelect) {
      while (expandSelect.options.length > 0) expandSelect.remove(0); // clear existing options
    }
    // add options to midi controlbar expansion selector
    let vrvOption = document.getElementById('controlbar-midi-expansion-selector');
    if (vrvOption) {
      while (vrvOption.options.length > 0) vrvOption.remove(0); // clear existing options
    }
    const noExpansionLabel = translator?.lang?.noExpansionOption?.text || 'No expansion';
    dutils.generateExpansionList(this.xmlDoc, 'music score', noExpansionLabel).forEach((str, i) => {
      if (expandSelect) {
        expandSelect.add(new Option(str[0], str[1]));
      }
      if (vrvOption) {
        vrvOption.add(new Option(str[0], str[1]));
      }
    });
    // v6+: auto-pick the first real expansion when in default/always mode so
    // the user doesn't have to manually select one. No-op on <v6 or 'never'.
    if (tkVersionNumber >= 6.0 && this.getExpansionMode() !== 'never') {
      this.setExpansionMode(this.getExpansionMode(), { reRender: false });
    }
  } // setMidiExpansionOptions()

  // navigate forwards/backwards/upwards/downwards in the DOM, as defined
  // by 'dir' an by 'incrementElementName'
  navigate(cm, incElName = 'note', dir = 'forwards') {
    console.info('navigate(): lastNoteId: ', this.lastNoteId);
    this.allowCursorActivity = false;
    let id = this.lastNoteId;
    if (id === '') {
      // empty note id
      id = this.setCursorToPageBeginning(cm); // re-defines lastNotId
      if (!id) {
        this.allowCursorActivity = true;
        return;
      }
    }
    let element;
    id = utils.escapeXmlId(id);
    if (id) element = document.querySelector('g#' + id);
    if (!element) {
      // element off-screen
      this.setCursorToPageBeginning(cm); // re-defines lastNotId
      id = utils.escapeXmlId(this.lastNoteId);
      if (id) element = document.querySelector('g#' + id);
    }
    if (!element) {
      this.allowCursorActivity = true;
      return;
    }
    console.info('Navigate ' + dir + ' ' + incElName + '-wise for: ', element);
    let x = dutils.getX(element);
    let y = dutils.getY(element);
    let measure = element.closest('.measure');
    // in case no measure element is found
    if (!measure) {
      let firstNote = document.querySelector('.measure').querySelector('.note');
      if (firstNote) id = firstNote.getAttribute('id');
    } else {
      // find elements starting from current note id, element- or measure-wise
      if (incElName === 'note' || incElName === 'measure') {
        id = dutils.getIdOfNextSvgElement(element, dir, undefined, incElName);
        if (!id) {
          // when no id on screen, turn page
          let what = 'first'; // first/last note within measure
          if (dir === 'backwards' && incElName !== 'measure') what = 'last';
          let lyNo = 1;
          let layer = element.closest('.layer');
          if (layer) lyNo = layer.getAttribute('data-n');
          let staff = element.closest('.staff');
          let stNo = staff.getAttribute('data-n');
          this.navigateBeyondPage(cm, dir, what, stNo, lyNo, y);
          this.allowCursorActivity = true;
          return;
        }
      }

      // up/down in layers
      if (incElName === 'layer') {
        // console.info('navigate(u/d): x/y: ' + x + '/' + y + ', el: ', element);
        let els = Array.from(measure.querySelectorAll(dutils.navElsSelector));
        els.sort(function (a, b) {
          if (Math.abs(dutils.getX(a) - x) > Math.abs(dutils.getX(b) - x)) return 1;
          if (Math.abs(dutils.getX(a) - x) < Math.abs(dutils.getX(b) - x)) return -1;
          if (dutils.getY(a) < dutils.getY(b)) return dir === 'upwards' ? 1 : -1;
          if (dutils.getY(a) > dutils.getY(b)) return dir === 'upwards' ? -1 : 1;
          return 0;
        });
        // console.info('els: ', els);
        let found = false;
        let yy = 0;
        for (let e of els) {
          // go thru all elements to find closest in x/y space
          if (found) {
            yy = dutils.getY(e);
            if (dir === 'upwards' && yy >= y) continue;
            if (dir === 'downwards' && yy <= y) continue;
            id = e.getAttribute('id');
            break;
          }
          if (e.getAttribute('id') === element.getAttribute('id')) found = true;
        }
      } // up/down in layers

      console.info('navigate() found this ID: ' + id);
    }
    // update cursor position in MEI file (buffer)
    utils.setCursorToId(cm, id);
    // this.allowCursorActivityToTextposition(txtEdr); TODO
    if (id) {
      this.selectedElements = [];
      if (!this.selectedElements.includes(id)) this.selectedElements.push(id);
      this.lastNoteId = id;
      if (document.getElementById('showMidiPlaybackControlBar').checked) {
        startMidiTimeout();
      }
    }
    this.allowCursorActivity = true;
    this.scrollSvgTo(cm);
    this.updateHighlight(cm);

    // check if id is inside a markup element, if panel visible
    if (document.getElementById('annotationPanel').style.display !== 'none') {
      selectItemInAnnotationList(id);
    }
  } // navigate()

  // turn page for navigation and return svg directly
  navigateBeyondPage(cm, dir = 'forwards', what = 'first', stNo = 1, lyNo = 1, y = 0) {
    if (!this.changeCurrentPage(dir)) return; // turn page
    let message = {
      breaks: this.vrvOptions.breaks,
      cmd: 'navigatePage',
      pageNo: this.currentPage,
      dir: dir,
      what: what,
      stNo: stNo,
      lyNo: lyNo,
      y: y,
    };
    if (this.speedMode) {
      message.mei = this.speedFilter(cm.getValue());
      message.speedMode = this.speedMode;
    }
    this.busy();
    this.vrvWorker.postMessage(message);
  }

  getTimeForElement(id, triggerMidiSeekTo = false) {
    let that = this;
    let promise = new Promise(
      function (resolve) {
        let message = {
          cmd: 'getTimeForElement',
          msg: id,
          triggerMidiSeekTo: triggerMidiSeekTo,
        };
        that.vrvWorker.addEventListener('message', function handle(ev) {
          if ((ev.data.cmd = message.cmd)) {
            ev.target.removeEventListener('message', handle);
            resolve(ev.data.cmd);
          }
        });
        that.vrvWorker.postMessage(message);
      }.bind(that)
    );
    promise.then(function (time) {
      return time;
    });
  }

  findFirstNoteInSelection() {
    let firstNote;
    for (const elId of this.selectedElements) {
      let el = document.getElementById(elId);
      if (el) {
        if (el.classList.contains('note')) {
          firstNote = el;
          break;
        } else {
          const childNotes = el.getElementsByClassName('note');
          if (childNotes.length) {
            firstNote = childNotes[0];
            break;
          }
        }
      } else {
        console.warn("Couldn't find selected element on page: ", elId, this.selectedElements);
      }
    }
    return firstNote;
  }

  findClosestNoteInChord(id, y) {
    if (id) {
      // if id within chord, find y-closest note to previous
      let ch = document.querySelector('g#' + utils.escapeXmlId(id)).closest('.chord');
      if (ch) {
        // console.info('back/forwards within a chord (y: ' + y + '), ', ch);
        let diff = Number.MAX_VALUE;
        ch.querySelectorAll('.note').forEach((item) => {
          let newDiff = Math.abs(dutils.getY(item) - y);
          // console.info('note: diff: ' + newDiff, item);
          if (newDiff <= diff) {
            diff = newDiff;
            id = item.getAttribute('id');
          }
        });
      }
    }
  }

  updateSelectMidiExpansion() {
    this.expansionId = document.getElementById('selectMidiExpansion').value;
    let mes = document.getElementById('controlbar-midi-expansion-selector');
    if (mes) mes.value = this.expansionId;
  }

  /**
   * Derive the current expansion mode ('default' | 'always' | 'never') from
   * vrvOptions. Used to seed the UI on load and to reconcile state.
   */
  getExpansionMode() {
    if (this.vrvOptions && this.vrvOptions.expandNever) return 'never';
    if (this.vrvOptions && this.vrvOptions.expandAlways) return 'always';
    return 'default';
  }

  /**
   * Set the Verovio expansion mode across vrvOptions, localStorage, and the
   * settings-tab checkboxes / MIDI-bar dropdown. No-op on Verovio <6.0 since
   * expandAlways/expandNever are v6+.
   * @param {'default'|'always'|'never'} mode
   * @param {{reRender?: boolean}} [opts]
   */
  setExpansionMode(mode, { reRender = true } = {}) {
    if (tkVersionNumber < 6.0) return;
    const expandAlways = mode === 'always';
    const expandNever = mode === 'never';
    this.vrvOptions.expandAlways = expandAlways;
    this.vrvOptions.expandNever = expandNever;
    const ls = window.localStorage;
    if (expandAlways) ls['vrv-expandAlways'] = true;
    else delete ls['vrv-expandAlways'];
    if (expandNever) ls['vrv-expandNever'] = true;
    else delete ls['vrv-expandNever'];
    // settings-tab checkboxes (may be absent before first render). Mutual
    // exclusion is enforced by clearing the opposing checkbox when one is
    // turned on — both remain clickable so the user can toggle freely.
    const alwaysCb = document.getElementById('vrv-expandAlways');
    const neverCb = document.getElementById('vrv-expandNever');
    if (alwaysCb) alwaysCb.checked = expandAlways;
    if (neverCb) neverCb.checked = expandNever;
    // MIDI-bar dropdown is the canonical expansion picker. On 'never' the
    // value is cleared (so it shows "No expansion") but the dropdown stays
    // enabled — picking any other option clears expandNever automatically,
    // so disabling here would needlessly trap the user.
    const barSel = document.getElementById('controlbar-midi-expansion-selector');
    const settingsSel = document.getElementById('selectMidiExpansion');
    if (barSel && expandNever) barSel.value = '';
    if (settingsSel && expandNever) settingsSel.value = '';
    if (expandNever) {
      this.expansionId = '';
    } else {
      const current = settingsSel?.value ?? barSel?.value ?? this.expansionId ?? '';
      if (!current) {
        const pickFrom = settingsSel || barSel;
        const firstReal = pickFrom ? Array.from(pickFrom.options).find((o) => o.value) : null;
        if (firstReal) {
          this.expansionId = firstReal.value;
          if (settingsSel) settingsSel.value = firstReal.value;
          if (barSel) barSel.value = firstReal.value;
        }
      }
    }
    if (reRender) {
      window.clearTimeout(this.vrvTimeout);
      this.vrvTimeout = window.setTimeout(() => this.updateLayout(this.vrvOptions), this.timeoutDelay);
      if (document.getElementById('showMidiPlaybackControlBar')?.checked) {
        startMidiTimeout(true);
      }
    }
  } // setExpansionMode()

  /**
   * Reconcile expansion-mode UI state on toolkit (re)load. No-op pre-v6.
   */
  applyExpansionModeVisibility() {
    if (tkVersionNumber >= 6.0) {
      this.setExpansionMode(this.getExpansionMode(), { reRender: false });
    }
    this.applySpeedModeUi();
  } // applyExpansionModeVisibility()

  busy(active = true, speedWorker = false) {
    let direction = speedWorker ? 'anticlockwise' : 'clockwise';
    if (active) this.verovioIcon.classList.add(direction);
    else this.verovioIcon.classList.remove(direction);
  }

  breaksValue() {
    let breaksSelectVal = this.breaksSelect.value;
    switch (breaksSelectVal) {
      case 'auto':
        return {
          ...this.pageBreaks,
        };
      case 'line':
        return ['sb', 'pb'];
      case 'encoded':
        return ['pb'];
      default:
        return '';
    }
  }

  /**
   * Sets disabled to offItems (and removes it to onItems) of
   * current element and its previous sibling (label)
   * @param {Array[string]} onItems (array of ids)
   * @param {Array[string]} offItems (array of ids)
   */
  setDisablednessInOptionsItem(onItems, offItems) {
    offItems.forEach((offItem) => {
      if (offItem) {
        let off = document.getElementById(offItem);
        if (off) {
          off.disabled = true;
          off.classList.add('disabled');
          off.previousSibling?.classList.add('disabled');
        }
      }
    });
    onItems.forEach((onItem) => {
      if (onItem) {
        let on = document.getElementById(onItem);
        if (on) {
          on.disabled = false;
          on.classList.remove('disabled');
          on.previousSibling?.classList.remove('disabled');
        }
      }
    });
  } // setDisplayInOptionsItem()

  // show alert to user in #alertOverlay
  // type: ['error'] 'warning' 'info' 'success'
  // disappearAfter: in milliseconds, when negative, no time out
  showAlert(message, type = 'error', disappearAfter = 30000) {
    if (this.alertCloser) clearTimeout(this.alertCloser);
    let alertOverlay = document.getElementById('alertOverlay');
    let alertIcon = document.getElementById('alertIcon');
    let alertMessage = document.getElementById('alertMessage');
    alertIcon.innerHTML = icons.alertFill; // error as default icon
    alertOverlay.classList.remove('warning');
    alertOverlay.classList.remove('info');
    alertOverlay.classList.remove('success');
    switch (type) {
      case 'warning':
        alertOverlay.classList.add('warning');
        alertIcon.innerHTML = icons.alert;
        break;
      case 'info':
        alertOverlay.classList.add('info');
        alertIcon.innerHTML = icons.info;
        break;
      case 'success':
        alertOverlay.classList.add('success');
        alertIcon.innerHTML = icons.success;
        break;
    }
    alertMessage.innerHTML = message;
    alertOverlay.style.display = 'flex';
    this.setFocusToVerovioPane();
    if (disappearAfter > 0) {
      this.alertCloser = setTimeout(() => (alertOverlay.style.display = 'none'), disappearAfter);
    }
  } // showAlert()

  /**
   * Show a blocking user prompt in #promptOverlay
   * Similar to showAlert(), but with buttons; a backdrop (#promptBackdrop) blocks
   * the rest of the page until one of the buttons is chosen.
   * Keyboard: focus is put on the cancel button (or the first button), Tab cycles
   * through the buttons, ESC activates the cancel button. All other key strokes
   * are kept away from the page behind the prompt.
   * @param {string} message user message (HTML)
   * @param {Array<{label: string, event: Function, cancel?: boolean}>} buttons button
   *        labels and onclick functions; the button with cancel: true is triggered by ESC
   * @param {*} type ['error'] 'warning' 'info'
   */
  showUserPrompt(message, buttons, type = 'error') {
    let promptOverlay = document.getElementById('promptOverlay');
    let promptIcon = document.getElementById('promptIcon');
    let promptMessage = document.getElementById('promptMessage');
    let promptButtons = document.getElementById('promptButtons');
    promptButtons.textContent = '';
    promptIcon.innerHTML = icons.alertFill; // error as default icon
    promptOverlay.classList.remove('warning');
    promptOverlay.classList.remove('info');
    switch (type) {
      case 'warning':
        promptOverlay.classList.add('warning');
        promptIcon.innerHTML = icons.alert;
        break;
      case 'info':
        promptOverlay.classList.add('info');
        promptIcon.innerHTML = icons.info;
        break;
    }
    promptMessage.innerHTML = message;

    let cancelButton = null;
    const buttonElements = buttons.map((button) => {
      let newButton = document.createElement('button');
      newButton.classList.add('promptButton');
      newButton.textContent = button.label;
      newButton.addEventListener('click', button.event);
      if (button.cancel) {
        newButton.classList.add('promptCancelButton');
        cancelButton = newButton;
      }
      promptButtons.appendChild(newButton);
      return newButton;
    });
    promptButtons.style.display = 'block';

    // remove handler of a previous prompt, if still active
    if (this.promptKeyHandler) window.removeEventListener('keydown', this.promptKeyHandler, true);
    if (!promptOverlay.contains(document.activeElement)) this.promptPreviousFocus = document.activeElement;
    this.promptKeyHandler = (ev) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        if (cancelButton) cancelButton.click();
      } else if (ev.key === 'Tab') {
        // keep focus within the prompt buttons
        ev.preventDefault();
        ev.stopPropagation();
        if (buttonElements.length === 0) return;
        let i = buttonElements.indexOf(document.activeElement);
        i = i < 0 ? 0 : (i + (ev.shiftKey ? -1 : 1) + buttonElements.length) % buttonElements.length;
        buttonElements[i].focus();
      } else if (!promptOverlay.contains(ev.target)) {
        // block all other key strokes (editor, keyboard shortcuts) while prompt is shown
        ev.preventDefault();
        ev.stopPropagation();
      }
    };
    window.addEventListener('keydown', this.promptKeyHandler, true);

    document.getElementById('promptBackdrop').style.display = 'block';
    promptOverlay.style.display = 'flex';
    (cancelButton || buttonElements[0])?.focus();
  } // showUserPrompt()

  /**
   * Hides the user prompt and its backdrop, and returns focus to where it was
   * @param {string} modalid
   */
  hideUserPrompt(modalid = 'promptOverlay') {
    document.getElementById(modalid).style.display = 'none';
    document.getElementById('promptBackdrop').style.display = 'none';
    if (this.promptKeyHandler) {
      window.removeEventListener('keydown', this.promptKeyHandler, true);
      this.promptKeyHandler = null;
    }
    if (this.promptPreviousFocus && document.contains(this.promptPreviousFocus)) this.promptPreviousFocus.focus();
    this.promptPreviousFocus = null;
  } // hideUserPrompt()

  // Update alert message of #alertOverlay
  updateAlert(newMsg) {
    let alertOverlay = document.getElementById('alertOverlay');
    alertOverlay.querySelector('span#alertMessage').innerHTML += '<br />' + newMsg;
  } // updateAlert()

  // Hide all alert windows, such as alert overlay
  hideAlerts() {
    let btns = document.getElementsByClassName('alertCloseButton');
    for (let b of btns) {
      if (this.alertCloser) clearTimeout(this.alertCloser);
      b.parentElement.style.display = 'none';
    }
  } // hideAlerts()

  // close all annotationMultiTools/MarkupDropDownContent
  hideAnnotationMarkupDropDownContent() {
    Array.from(document.getElementsByClassName('markup-dropdown-content')).forEach((el) => (el.style.display = 'none'));
  } // hideAnnotationMarkupDropDownContent()

  /**
   * Method to check from MEI header whether the XML schema filename
   * has changed, as stored in this.currentSchema
   * @param {string} mei
   * @returns
   */
  async checkSchema(mei) {
    // console.log('Validation: checking for schema...')
    const hasNameSpacePattern =
      /<\?xml-model\b[^>]*schematypens\s*=\s*["']http:\/\/relaxng\.org\/ns\/structure\/1\.0["']/;
    const hasSchemaMatch = hasNameSpacePattern.exec(mei);
    if (hasSchemaMatch) {
      // schema namespace found, now extract schema file name and load it
      const schemaUrlPattern = /<\?xml-model\b[^>]*href=["']([^"']*)["']/;
      const schemaUrlMatch = schemaUrlPattern.exec(mei);
      if (schemaUrlMatch && schemaUrlMatch[1] !== this.currentSchema) {
        this.currentSchema = schemaUrlMatch[1];
        console.log('Viewer.checkSchema(): New schema ' + this.currentSchema);
        if (await this.replaceSchema(this.currentSchema)) {
          return;
        }
      }
    } else {
      // if no schema namespace, but an MEI version in the mei tag, load common schema
      const meiVersionPattern = /<mei\b[^>]*meiversion=["']([^"']*)["']/;
      const meiVersionMatch = meiVersionPattern.exec(mei);
      if (meiVersionMatch && meiVersionMatch[1]) {
        let sch = commonSchemas['All'][meiVersionMatch[1]];
        if (sch) {
          if (sch !== this.currentSchema) {
            this.currentSchema = sch;
            console.log(
              'Viewer.checkSchema(): No schema file, but @meiversion ' + meiVersionMatch[1] + '. Taking common schema.'
            );
            await this.replaceSchema(this.currentSchema);
          } else {
            // console.log('Validation: same schema.');
          }
          return;
        }
      }
      // nothing at all
      console.error('Viewer.checkSchema(): ' + translator.lang.noSchemaFound.text);
      this.currentSchema = '';
      this.throwSchemaError({ schemaFile: translator.lang.noSchemaFound.text });
      return;
    }
  } // checkSchema()

  /**
   * The MEI profile of a schema, taken from its file name, which has to be that of
   * a common MEI schema exactly (file names are case sensitive: mei-CMN.rng is a
   * common schema, mei-cmn.rng is not)
   * @param {string} schemaUrl
   * @returns {string} key of commonSchemas (see defaults.js); empty if not a common schema
   */
  static commonSchemaProfile(schemaUrl) {
    const fileName = (schemaUrl || '').split('/').pop();
    return (
      Object.keys(commonSchemas).find((profile) =>
        Object.values(commonSchemas[profile]).some((url) => url.split('/').pop() === fileName)
      ) || ''
    );
  } // commonSchemaProfile()

  /**
   * Loads and replaces XML schema; throws errors if not found/CORS error,
   * update validation-status icon
   * @param {string*} schemaFileName
   * @returns {boolean} success
   */
  async replaceSchema(schemaFileName) {
    if (!this.validatorInitialized) {
      return false;
    }

    // determine current schema profile (e.g., all, CMN, basic, mensural, neumes, anystart)
    this.currentMeiProfile = Viewer.commonSchemaProfile(schemaFileName);
    if (this.currentMeiProfile) {
      console.log('Viewer.replaceSchema(): Current MEI profile: ' + this.currentMeiProfile);
    }

    let vs = document.getElementById('validation-status');
    vs.innerHTML = icons.download;
    let msg = translator.lang.loadingSchema.text + ' ' + schemaFileName;
    vs.setAttribute('title', msg);
    Viewer.changeStatus(vs, 'wait', ['error', 'ok', 'manual']);
    Viewer.updateSchemaStatusDisplay('wait', schemaFileName, msg);

    console.log('Viewer.replaceSchema(): ' + schemaFileName);
    let data; // content of schema file
    try {
      const response = await fetch(schemaFileName);
      if (!response.ok) {
        // schema not found
        this.throwSchemaError({
          response: response,
          schemaFile: schemaFileName,
        });
        return false;
      }
      data = await response.text();
      const res = await validator.setRelaxNGSchema(data);
      if (!res) throw new Error('not a RelaxNG schema the validator can read');
      setSchematronSchema(data);
    } catch (err) {
      this.throwSchemaError({
        err: translator.lang.errorLoadingSchema.text + ': ' + err,
        schemaFile: schemaFileName,
      });
      return false;
    }
    msg = translator.lang.schemaLoaded.text + ' ' + schemaFileName;
    vs.setAttribute('title', msg);
    vs.innerHTML = icons.unverified;
    this.validatorWithSchema = true;
    const autoValidate = document.getElementById('autoValidate');
    if (autoValidate && autoValidate.checked) {
      validate(cm.getValue(), this.updateLinting, true);
    } else {
      this.setValidationStatusToManual();
    }
    console.log('New schema loaded to validator', schemaFileName);
    rngLoader.setRelaxNGSchema(data);
    cm.options.hintOptions.schemaInfo = rngLoader.tags;
    console.log('New schema loaded for auto completion', schemaFileName);
    Viewer.updateSchemaStatusDisplay('ok', schemaFileName, msg);
    return true;
  } // replaceSchema()

  /**
   * Throws an schema error and updates validation-status icon
   * @param {Object} msgObj
   */
  throwSchemaError(msgObj) {
    this.validatorWithSchema = false;
    setSchematronSchema('');
    if (this.updateLinting && typeof this.updateLinting === 'function') {
      // clear validation error reports in CodeMirror
      this.updateLinting(cm, []);
    }
    // Remove schema from validator and hinting / code completion
    rngLoader.clearRelaxNGSchema();
    console.log('Schema removed from validator', this.currentSchema);
    cm.options.hintOptions = {};
    console.log('Schema removed from auto completion', this.currentSchema);
    // construct error message
    let msg = '';
    if (msgObj.hasOwnProperty('response'))
      msg =
        translator.lang.schemaNotFound.text + ' (' + msgObj.response.status + ' ' + msgObj.response.statusText + '): ';
    if (msgObj.hasOwnProperty('err')) msg = msgObj.err + ' ';
    if (msgObj.hasOwnProperty('schemaFile')) msg += msgObj.schemaFile;
    // set icon to unverified and error color
    let vs = document.getElementById('validation-status');
    vs.innerHTML = icons.unverified;
    vs.setAttribute('title', msg);
    console.warn(msg);
    Viewer.changeStatus(vs, 'error', ['wait', 'ok', 'manual']);
    Viewer.updateSchemaStatusDisplay('error', '', msg);
  } // throwSchemaError()

  /**
   * Helper function that adds addedClassName (string) after having removed
   * removedClasses (array of strings) from el (DOM element)
   * @param {Element} el
   * @param {string} addedClassName
   * @param {Array<string>} removedClasses
   */
  static changeStatus(el, addedClassName = '', removedClasses = []) {
    removedClasses.forEach((c) => el.classList.remove(c));
    el.classList.add(addedClassName);
  } // changeStatus()

  /**
   * Updates schema status display
   * @param {string} status
   * @param {string} schemaName
   * @param {string} msg
   */
  static updateSchemaStatusDisplay(status = 'ok', schemaName, msg = '') {
    let el = document.getElementById('schemaStatus');
    if (el) {
      el.title = msg;
      switch (status) {
        case 'ok':
          Viewer.changeStatus(el, 'ok', ['error', 'manual', 'wait']);
          // pretty-printing for known schemas from music-encoding.org
          const profile = Viewer.commonSchemaProfile(schemaName);
          if (profile && schemaName.includes('music-encoding.org')) {
            let noChars = 3;
            if (profile === 'Neumes' || profile === 'Mensural') noChars = 4;
            if (profile === 'Basic') noChars = 5;
            let schemaVersion = schemaName.split('/').at(-2);
            el.innerHTML = profile.slice(0, noChars).toUpperCase() + ' ' + schemaVersion;
          } else {
            el.innerHTML = schemaName.split('/').pop().split('.').at(0);
          }
          break;
        case 'wait': // downloading schema
          Viewer.changeStatus(el, 'wait', ['ok', 'manual', 'error']);
          el.innerHTML = '&nbsp;&#11015;&nbsp;'; // #8681 #8615
          break;
        case 'error': // no schema in MEI or @meiversion
          Viewer.changeStatus(el, 'error', ['ok', 'manual', 'wait']);
          el.innerHTML = '&nbsp;?&nbsp;';
          break;
      }
    }
  } // updateSchemaStatusDisplay()

  /**
   * Sets the validation status icon to 'not validated': the encoding has changed
   * since, or has not been validated at all. A click on the icon validates.
   */
  setValidationStatusToManual() {
    let vs = document.getElementById('validation-status');
    vs.innerHTML = icons.unverified;
    vs.style.cursor = 'pointer';
    vs.classList.remove('schematronRunning');
    vs.setAttribute('title', translator.lang.notValidated.text);
    Viewer.changeStatus(vs, 'manual', ['wait', 'ok', 'error']);
    if (this.updateLinting && typeof this.updateLinting === 'function') {
      this.updateLinting(cm, []); // clear errors in CodeMirror
    }
  } // setValidationStatusToManual()

  /**
   * Validates on demand, whatever the 'Auto validation' setting says
   */
  manualValidate() {
    validate(cm.getValue(), undefined, {
      forceValidate: true,
    });
  } // manualValidate()

  /**
   * Click on the validation status icon: validates when the encoding is not
   * validated, and shows the Validate tab of the MEI toolbox with the report
   * (or hides the toolbox, when that tab is showing already)
   */
  validationStatusClicked() {
    const vs = document.getElementById('validation-status');
    if (vs.classList.contains('manual')) {
      this.manualValidate();
      meiToolbox.openToolbox('validate');
    } else {
      meiToolbox.toggleToolbox('validate');
    }
  } // validationStatusClicked()

  /**
   * Highlight validation results in CodeMirror editor linting system, show them
   * in the validation status icon, and list them in the Validate tab of the MEI
   * toolbox, schema validation and Schematron validation each under a line that
   * states its result and time.
   * @param {string} mei
   * @param {Object} schema schema validation: {state: 'done'|'off', messages:
   * [{line, message}], duration} (messages and duration in ms with state 'done')
   * @param {Object} schematron Schematron validation: {state:
   * 'running'|'done'|'off'|'noRules', messages: [{line, message, severity}],
   * duration} (messages and duration with state 'done'); the state '' leaves it
   * out of the report
   * @returns
   */
  highlightValidation(mei, schema, schematron = { state: '' }) {
    let lines;
    let found = [];

    try {
      lines = mei.split('\n');
    } catch (err) {
      console.log('Could not split MEI json:', err);
      return;
    }

    const byLine = (a, b) => a.line - b.line;
    const schemaMessages = schema.state === 'done' ? schema.messages || [] : [];
    schemaMessages.sort(byLine);
    const schematronMessages = schematron.state === 'done' ? schematron.messages || [] : [];
    schematronMessages.sort(byLine);
    const count = schemaMessages.length + schematronMessages.length;

    // when which validation came to its result: schema validation whenever its
    // messages are new, Schematron validation when it is done
    const now = new Date().toLocaleTimeString();
    if (schematron.state !== 'done' || !this.schemaValidationTime) this.schemaValidationTime = now;
    if (schematron.state === 'done') this.schematronValidationTime = now;

    // parse error messages into an array for CodeMirror
    schemaMessages.concat(schematronMessages).forEach((m) => {
      let line = Math.min(Math.max(m.line - 1, 0), lines.length - 1);
      found.push({
        from: new CodeMirror.Pos(line, 0),
        to: new CodeMirror.Pos(line, lines[line].length),
        severity: m.severity || 'error',
        message: (m.source === 'schematron' ? 'Schematron: ' : '') + m.message,
      });
    });
    if (this.updateLinting && typeof this.updateLinting === 'function') {
      this.updateLinting(cm, found);
    }

    // update overall status of validation
    const running = schematron.state === 'running';
    const anyDone = schema.state === 'done' || schematron.state === 'done';
    let vs = document.getElementById('validation-status');
    vs.style.cursor = 'pointer';
    if (!anyDone && running) {
      // nothing to show yet but that Schematron validation is under way
      Viewer.changeStatus(vs, 'wait', ['error', 'ok', 'manual']);
      vs.innerHTML = icons.clock;
      vs.querySelector('svg').classList.add('clockwise');
    } else if (!anyDone) {
      // nothing is validated: both validations are switched off
      Viewer.changeStatus(vs, 'manual', ['wait', 'ok', 'error']);
      vs.innerHTML = icons.unverified;
    } else if (count === 0) {
      Viewer.changeStatus(vs, 'ok', ['error', 'wait', 'manual']);
      vs.innerHTML = icons.verified;
    } else {
      Viewer.changeStatus(vs, 'error', ['wait', 'ok', 'manual']);
      vs.innerHTML = icons.alert;
      vs.innerHTML += '<span>' + count + '</span>';
    }
    // a second, turning icon while Schematron validation is under way
    vs.classList.toggle('schematronRunning', running);
    if (running && anyDone) {
      vs.innerHTML += '<span class="schematronBusy">' + icons.clock + '</span>';
      vs.querySelector('.schematronBusy svg').classList.add('clockwise');
    }

    this.validationResult = { schema, schematron, schemaMessages, schematronMessages, since: Date.now() };
    this.reportValidation();
  } // highlightValidation()

  /**
   * States the result of the last validation in the title attribute of the status
   * icon and in the Validate tab of the MEI toolbox, in the current language
   * @param {boolean} sameResult true to state a result anew that is reported
   * already (after a change of language) rather than a new one
   */
  reportValidation(sameResult = false) {
    if (!this.validationResult) return;
    const { schema, schematron, schemaMessages, schematronMessages, since } = this.validationResult;
    const lang = translator.lang;
    const vs = document.getElementById('validation-status');
    // not when the status icon states something else by now (not validated, no schema, ...)
    if (sameResult && vs.getAttribute('title') !== this.validationTitle) return;
    // the result of each validation in one line: what the report says above its
    // messages, and the title attribute of the status icon. When it came to that
    // result and how long it took are kept apart, as the report sets them smaller.
    const took = (ms) => (ms < 1000 ? Math.round(ms) + ' ms' : (ms / 1000).toFixed(1) + ' s');
    const section = (name, validation, messages, time) => {
      let text = name + ': ';
      let meta = '';
      if (validation.state === 'running') text += lang.schematronValidationRunning.text;
      else if (validation.state === 'off') text += lang.validationSwitchedOff.text;
      else if (validation.state === 'noRules') text += lang.schematronValidationNoRules.text;
      else {
        text += messages.length === 0 ? lang.noErrors.text : messages.length + ' ' + lang.validationMessages.text;
        meta = time + (typeof validation.duration === 'number' ? ' \u00b7 ' + took(validation.duration) : '');
      }
      return {
        state: validation.state === 'done' ? (messages.length === 0 ? 'ok' : 'error') : validation.state,
        text: text,
        meta: meta,
        since: since, // when a validation under way was reported as such
        messages: messages,
      };
    };
    const sections = [section(lang.schemaValidation.text, schema, schemaMessages, this.schemaValidationTime)];
    if (schematron.state) {
      sections.push(
        section(lang.schematronValidation.text, schematron, schematronMessages, this.schematronValidationTime)
      );
    }
    const title = lang.validatedAgainst.text + ' ' + this.currentSchema;
    this.validationTitle = [title].concat(sections.map((s) => s.text + (s.meta ? ' (' + s.meta + ')' : ''))).join('\n');
    vs.setAttribute('title', this.validationTitle);
    meiToolbox.showValidation({ title, sections }, sameResult);
  } // reportValidation()

  /**
   * Starts a new run of a check in the Check tab of the MEI toolbox (see
   * mei-toolbox.js), which lists entries added through addCodeCheckerEntry(data).
   * @param {string|Function} title, or a function that returns it in the current language
   */
  initCodeCheckerPanel(title = 'Code Checker') {
    meiToolbox.startRun('check', title);
  } // initCodeCheckerPanel()

  /**
   * Adds an entry to the result list of the current MEI toolbox run
   * @param {Object} data {xmlId, html, correct}, with optional fix callback correct()
   */
  addCodeCheckerEntry(data) {
    meiToolbox.addEntry(data);
  } // addCodeCheckerEntry()

  /**
   * Finishes the current MEI toolbox run
   * @param {string} allGoodString shown when no entries were found
   */
  finalizeCodeCheckerPanel(allGoodString = translator.lang.codeCheckerNoAccidMessagesFound.text) {
    meiToolbox.finishRun(allGoodString);
  } // finalizeCodeCheckerPanel()

  /**
   * Clears the results in the MEI toolbox; the panel itself stays open or closed
   */
  resetCodeCheckerPanel() {
    meiToolbox.resetToolbox();
  } // resetCodeCheckerPanel()
} // class Viewer
