var tk;
var tkOptions;
var tkUrl;

// Capture Verovio's emscripten log output so warnings/errors (e.g.
// "scoreDef missing key signature" or "[Error] The tree of the MEI data
// cannot be parsed") can be surfaced to the user. Verovio routes its
// internal log lines through console.warn (warnings) and console.error
// (errors) in the JS bundle; the worker's own diagnostic messages all
// carry a "VerovioWorker:" prefix so they can be filtered out.
let pendingVerovioWarnings = [];
let pendingVerovioErrors = [];
let captureActive = false;
// Tracks whether the current command actually re-parsed MEI via tk.loadData().
// Only operations that re-load data can produce a fresh, authoritative warning
// list — layout-only operations (e.g. resizer-driven updateLayout) must not
// be allowed to clear the previous warning state.
let loadDataInvoked = false;
const _origConsoleWarn = console.warn;
const _origConsoleError = console.error;
function _formatConsoleArgs(args) {
  return Array.prototype.map
    .call(args, (a) => {
      if (a instanceof Error) return a.toString();
      if (typeof a === 'object' && a !== null) {
        try {
          return JSON.stringify(a);
        } catch (e) {
          return String(a);
        }
      }
      return String(a);
    })
    .join(' ');
}
console.warn = function () {
  if (captureActive) pendingVerovioWarnings.push(_formatConsoleArgs(arguments));
  _origConsoleWarn.apply(console, arguments);
};
console.error = function () {
  const msg = _formatConsoleArgs(arguments);
  if (captureActive && msg.indexOf('VerovioWorker:') === -1) {
    pendingVerovioErrors.push(msg);
  }
  _origConsoleError.apply(console, arguments);
};

// music font list: otf for PDF export; fonts with SMuFL metadata are those
// Verovio no longer bundles (toolkits with registerMusicFont() ship only
// Leipzig and Bravura), registered at runtime from mei-friend's own copies
let fontList = {
  Leipzig: { otf: 'https://raw.githubusercontent.com/rism-digital/leipzig/main/Leipzig.otf' },
  Bravura: { otf: 'https://raw.githubusercontent.com/steinbergmedia/bravura/master/redist/otf/Bravura.otf' },
  Gootville: { otf: '../fonts/Gootville/Gootville.otf', metadata: '../fonts/Gootville/gootville_metadata.json' },
  Leland: { otf: '../fonts/Leland/Leland.otf', metadata: '../fonts/Leland/leland_metadata.json' },
  Petaluma: { otf: '../fonts/Petaluma/Petaluma.otf', metadata: '../fonts/Petaluma/petaluma_metadata.json' },
};
let registeredFonts = new Set(); // music fonts registration was attempted for, per toolkit instance

// text font list: fonts for Verovio's fontText option (Verovio 6.5.0 or
// later), registered at runtime from mei-friend's own copies; files in the
// order regular, italic, bold, bold italic. Tinos comes with Verovio.
// Keep in sync with textFonts in defaults.js.
const textFontPath = '../fonts/text/';
const defaultTextFont = 'Tinos';
const textFontStyles = ['Roman', 'Italic', 'Bold', 'BoldItalic']; // suffixes of the PDF font names
let textFontList = {
  Edwin: { dir: 'Edwin', files: ['Edwin-Roman.otf', 'Edwin-Italic.otf', 'Edwin-Bold.otf', 'Edwin-BdIta.otf'] },
  Arimo: { dir: 'Arimo', files: ['Arimo-Regular.ttf', 'Arimo-Italic.ttf', 'Arimo-Bold.ttf', 'Arimo-BoldItalic.ttf'] },
  'Libertinus Serif': {
    dir: 'LibertinusSerif',
    files: [
      'LibertinusSerif-Regular.ttf',
      'LibertinusSerif-Italic.ttf',
      'LibertinusSerif-Bold.ttf',
      'LibertinusSerif-BoldItalic.ttf',
    ],
  },
  'Petaluma Script': { dir: 'PetalumaScript', files: ['PetalumaScript.otf'] },
};
let textFontsSupported = false; // whether the loaded toolkit offers a choice of text fonts
let registeredTextFonts = new Set(); // text fonts registered successfully, per toolkit instance
let failedTextFonts = new Set(); // text fonts that could not be registered, per toolkit instance
let currentTextFont = defaultTextFont; // text font the toolkit instance is set to
let textFontBuffers = {}; // font files by text font name, kept for the PDF export

loadVerovio = () => {
  /* create the worker toolkit instance */
  console.info('VerovioWorker: Loading toolkit...');
  try {
    tk = new verovio.toolkit();
    // Wrap loadData so we can distinguish data-reloading commands from
    // layout-only ones in the message dispatcher below.
    const _origLoadData = tk.loadData.bind(tk);
    tk.loadData = function (...args) {
      loadDataInvoked = true;
      return _origLoadData(...args);
    };
    // Wrap setOptions so that a music font the toolkit does not bundle is
    // registered before it is selected (otherwise Verovio falls back to
    // Leipzig), and likewise a text font. Toolkits without a choice of text
    // fonts never get to see the fontText option.
    registeredFonts = new Set();
    registeredTextFonts = new Set();
    failedTextFonts = new Set();
    currentTextFont = defaultTextFont;
    textFontsSupported = toolkitSupportsTextFonts();
    const musicFontsRegistrable = typeof tk.registerMusicFont === 'function';
    const _origSetOptions = tk.setOptions.bind(tk);
    tk.setOptions = function (options) {
      if (options && musicFontsRegistrable && options.font) registerMusicFont(options.font);
      if (options && 'fontText' in options) {
        options = { ...options };
        if (textFontsSupported && !registerTextFont(options.fontText)) options.fontText = defaultTextFont;
        // leave the option out when unsupported, or when unchanged (setting it makes Verovio redo the layout)
        if (!textFontsSupported || options.fontText === currentTextFont) delete options.fontText;
        else currentTextFont = options.fontText;
      }
      return _origSetOptions(options);
    };
    tkOptions = {};
    let message = {
      cmd: 'vrvLoaded',
      version: tk.getVersion(),
      availableOptions: tk.getAvailableOptions(),
      url: tkUrl,
    };
    console.info('Verovio Toolkit ' + message.version + ' loaded.');
    postMessage(message);
  } catch (err) {
    const msg = 'loadVerovio: ' + err;
    console.error('VerovioWorker:', msg);
    postMessage({ cmd: 'error', msg });
  }
};

addEventListener(
  'message',
  function (e) {
    pendingVerovioWarnings = [];
    pendingVerovioErrors = [];
    captureActive = true;
    loadDataInvoked = false;
    let result = e.data;
    // console.log('verovio-worker: result: ', result);
    result.forceUpdate = false;
    if (!tk && e.data.cmd !== 'loadVerovio') {
      captureActive = false;
      return result;
    }
    console.log('VerovioWorker received: "' + result.cmd + '" (' + Math.random() + ').');
    switch (result.cmd) {
      case 'loadVerovio':
        tkUrl = result.url;
        if (tk) tk.destroy();
        // here we attempt to delete/destroy the toolkit module...
        if (typeof verovio !== 'undefined' && 'module' in verovio) delete verovio.module;
        importScripts(tkUrl);
        if (['3.7.0*', '3.8.1*', '3.9.0*', '3.10.0*'].includes(result.msg)) {
          console.log('Load Verovio 3.10.0 or earlier');
          Module.onRuntimeInitialized = loadVerovio;
        } else {
          verovio.module.onRuntimeInitialized = loadVerovio;
        }
        return;
      case 'updateAll':
        try {
          tkOptions = result.options;
          let breaks = tkOptions.breaks;
          if (result.speedMode && !result.computePageBreaks && tkOptions.breaks != 'none') {
            tkOptions.breaks = 'encoded';
          }
          tk.setOptions(tkOptions);
          let r = tk.loadData(result.mei);
          if (!r) {
            postError(result, 'updateAll', 'Cannot load MEI data.');
            break;
          }
          result.mei = '';
          result.toolkitDataOutdated = false;
          if (result.xmlId && !result.speedMode) {
            result.pageNo = Math.max(1, parseInt(tk.getPageWithElement(result.xmlId)));
            result.forceUpdate = true;
          }
          if (!result.speedMode) {
            result.pageCount = tk.getPageCount();
            if (result.pageNo > result.pageCount) {
              // fewer pages than before (e.g., after changing the breaks option):
              // the viewer has to adopt the new page number, or it drops the result
              result.pageNo = result.pageCount;
              result.forceUpdate = true;
            }
          }
          let pg = result.speedMode && result.pageNo > 1 ? 2 : result.pageNo;
          result.svg = tk.renderToSVG(pg);
          result.cmd = 'updated';
          if (result.speedMode) {
            tkOptions.breaks = breaks;
            tk.setOptions({ breaks: breaks }); // reset breaks options
          }
        } catch (err) {
          postError(result, 'updateAll', err);
        }
        break;
      case 'updateData':
        try {
          let breaks = result.breaks;
          if (result.speedMode && result.breaks != 'none') {
            result.breaks = 'encoded';
          }
          tk.setOptions({
            breaks: result.breaks,
          });
          let r = tk.loadData(result.mei);
          if (!r) {
            postError(result, 'updateData', 'Cannot load MEI data.');
            break;
          }
          result.mei = '';
          result.toolkitDataOutdated = false;
          if (result.xmlId && !result.speedMode) {
            result.pageNo = Math.max(1, parseInt(tk.getPageWithElement(result.xmlId)));
            result.forceUpdate = true;
          }
          if (!result.speedMode && result.pageNo > tk.getPageCount()) {
            result.pageNo = Math.min(result.pageNo, tk.getPageCount());
            result.forceUpdate = true;
          }
          let pg = result.speedMode && result.pageNo > 1 ? 2 : result.pageNo;
          result.svg = tk.renderToSVG(pg);
          result.pageCount = tk.getPageCount();
          result.cmd = 'updated';
          if (result.speedMode) {
            tkOptions.breaks = breaks;
            tk.setOptions({ breaks: breaks }); // reset breaks options
          }
        } catch (err) {
          postError(result, 'updateData', err);
        }
        break;
      case 'updatePage':
        try {
          if (result.toolkitDataOutdated) {
            console.log('!!!Verovio Worker ' + result.cmd + ': re-loading MEI because toolkitDataOutdated!!!');
            tk.loadData(result.mei);
            result.toolkitDataOutdated = false;
          }
          result.setCursorToPageBeginning = true;
          if (result.xmlId && !result.speedMode) {
            result.pageNo = Math.max(1, parseInt(tk.getPageWithElement(result.xmlId)));
            result.setCursorToPageBeginning = false;
            result.forceUpdate = true;
          }
          if (!result.speedMode && result.pageNo > tk.getPageCount()) {
            result.pageNo = Math.min(result.pageNo, tk.getPageCount());
            result.forceUpdate = true;
          }
          result.svg = tk.renderToSVG(result.pageNo);
          result.cmd = 'updated';
        } catch (err) {
          postError(result, 'updatePage', err);
        }
        break;
      // updateOption, updateLayout
      case 'updateOption': // just update option without redoing layout
      case 'updateLayout': // update option and layout
        try {
          tkOptions = result.options;
          let breaks = tkOptions.breaks;
          if (result.speedMode && tkOptions.breaks !== 'none') {
            tkOptions.breaks = 'encoded';
          }
          tk.setOptions(tkOptions);
          if (result.toolkitDataOutdated) {
            console.log('!!!Verovio Worker ' + result.cmd + ': re-loading MEI because toolkitDataOutdated!!!');
            tk.loadData(result.mei);
            result.toolkitDataOutdated = false;
          }
          result.mei = '';
          if (result.cmd === 'updateLayout') tk.redoLayout();
          result.setCursorToPageBeginning = true;
          if (result.xmlId && !result.speedMode) {
            result.pageNo = Math.max(1, parseInt(tk.getPageWithElement(result.xmlId)));
            result.forceUpdate = true;
          }
          if (result.xmlId) result.setCursorToPageBeginning = false;
          if (!result.speedMode && result.pageNo > tk.getPageCount()) {
            result.pageNo = Math.min(result.pageNo, tk.getPageCount());
            result.forceUpdate = true;
          }
          let pg = result.speedMode && result.pageNo > 1 ? 2 : result.pageNo;
          result.svg = tk.renderToSVG(pg);
          result.pageCount = tk.getPageCount();
          result.cmd = 'updated';
          if (result.speedMode) {
            tkOptions.breaks = breaks;
            tk.setOptions({ breaks: breaks }); // reset breaks options
          }
        } catch (err) {
          postError(result, result.cmd, err);
        }
        break;
      case 'importData': // all non-MEI formats
        try {
          tk.setOptions({
            inputFrom: result.format,
          });
          let r = tk.loadData(result.mei);
          if (!r) {
            postError(result, 'importData', 'Cannot import data.');
            break;
          }
          result = {
            cmd: 'mei',
            mei: tk.getMEI(),
            pageCount: tk.getPageCount(),
            toolkitDataOutdated: false,
          };
          if (tkOptions) {
            tk.setOptions(tkOptions);
          }
        } catch (err) {
          postError(result, 'importData', err);
        }
        break;
      case 'importBinaryData': // compressed XML format
        console.log('importBinaryData ' + result.mei.byteLength + ' / ', result.mei);
        try {
          tk.setOptions({
            inputFrom: result.format,
          });
          // tk.loadZipDataBase64(result.mei);
          let r = tk.loadZipDataBuffer(result.mei, result.mei.byteLength);
          if (!r) {
            postError(result, 'importBinaryData', 'Cannot import compressed data.');
            break;
          }
          result = {
            cmd: 'mei',
            mei: tk.getMEI(),
            pageCount: tk.getPageCount(),
          };
          if (tkOptions) {
            tk.setOptions(tkOptions);
          }
        } catch (err) {
          postError(result, 'importBinaryData', err);
        }
        break;
      case 'reRenderMei':
        try {
          let r = tk.loadData(result.mei);
          if (!r) {
            postError(result, 'reRenderMei', 'Cannot load MEI data.');
            break;
          }
          result.setCursorToPageBeginning = true;
          if (result.xmlId && !result.removeIds) {
            result.pageNo = Math.max(1, parseInt(tk.getPageWithElement(result.xmlId)));
            result.setCursorToPageBeginning = false;
          }
          result.svg = tk.renderToSVG(result.pageNo);
          result.pageCount = tk.getPageCount();
          if (result.removeIds)
            result.mei = tk.getMEI({
              removeIds: result.removeIds,
            });
          else result.mei = tk.getMEI();
          result.cmd = 'updated';
          result.toolkitDataOutdated = false;
        } catch (err) {
          postError(result, 'reRenderMei', err);
        }
        break;
      case 'expandMei': // the encoding as Verovio expands it, for the Expand tab of the MEI toolbox
        // Loads the encoding with expandAlways (and the expansion asked for; without
        // one, Verovio takes the first or generates one) and returns it as MEI. The
        // toolkit is left with its own options and marked outdated, so that the next
        // update loads the encoding as it is shown again.
        try {
          tk.setOptions({ ...tkOptions, expandAlways: true, expandNever: false, expand: result.expand || '' });
          result.mei = tk.loadData(result.mei) ? tk.getMEI() : '';
        } catch (err) {
          console.info('VerovioWorker expandMei: ' + err);
          result.mei = '';
        }
        try {
          tk.setOptions({
            ...tkOptions,
            expandAlways: !!tkOptions.expandAlways,
            expandNever: !!tkOptions.expandNever,
            expand: tkOptions.expand || '',
          });
        } catch (err) {
          console.info('VerovioWorker expandMei: ' + err);
        }
        // what Verovio logged belongs to this side load, not to the notation shown
        result.log = [...pendingVerovioErrors, ...pendingVerovioWarnings].join('\n');
        pendingVerovioErrors = [];
        pendingVerovioWarnings = [];
        loadDataInvoked = false;
        result.toolkitDataOutdated = true;
        result.cmd = 'expandedMei';
        break;
      case 'navigatePage': // for a page turn during navigation
        try {
          // returns original message plus svg
          if (result.speedMode) {
            let breaks = result.breaks;
            tk.setOptions({ breaks: 'encoded' });
            tk.loadData(result.mei);
            result.mei = '';
            result.toolkitDataOutdated = false;
            tk.setOptions({ breaks: breaks });
          }
          let pg = result.speedMode && result.pageNo > 1 ? 2 : result.pageNo;
          result.svg = tk.renderToSVG(pg);
        } catch (err) {
          postError(result, 'navigatePage', err);
        }
        break;
      case 'computePageBreaks': // compute page breaks
        try {
          // console.log('Worker computePageBreaks started');
          tkOptions = result.options;
          tk.setOptions(tkOptions);
          tk.loadData(result.mei);
          result.pageCount = tk.getPageCount();
          result.pageBreaks = {};
          for (let p = 1; p <= result.pageCount; p++) {
            // one-based page numbers
            updateProgressbar((100 * p) / result.pageCount, 'pageBreaks');
            // console.log('Progress: ' + p / result.pageCount * 100 + '%')
            let svgText = tk.renderToSVG(p);
            let it = svgText // find all measures
              .matchAll(/g([^>]+)(?:class=)(?:['"])(?:measure|system)(?:['"])/g);
            let j = -1; // breaks within a page
            let breaks = [];
            for (let i of it) {
              // console.info('worker:computePageBreaks: ' + String(i[0]));
              if (i[0].includes('system')) j++;
              breaks[j] = String(i[1])
                .match(/(['"])[^'"]*\1/)[0]
                .replace(/['"]/g, '');
            }
            result.pageBreaks[p] = breaks;
          }
          // console.log('Worker computePageBreaks: ', result.pageBreaks);
        } catch (err) {
          postError(result, 'computePageBreaks', err);
        }
        break;
      case 'exportMidi': // re-load data and export MIDI base-64 string
        try {
          const isV6 = result.tkVersionNumber >= 6.0;
          tkOptions = result.options;
          tk.setOptions(tkOptions);
          if (result.toolkitDataOutdated || result.speedMode || result.expand) {
            // "Dirty" load: parse the MEI with breaks='none' + the requested
            // expansion so renderToMIDI sees the right structure cheaply.
            let bOpt = tkOptions.breaks;
            tk.setOptions({ breaks: 'none', expand: result.expand });
            tk.loadData(result.mei);
            // Restore breaks but keep `expand` set — renderToMIDI consults
            // current options, so clearing it here would make Verovio fall
            // back to the first/default expansion regardless of selection.
            tk.setOptions({ breaks: bOpt });
          }
          result.midi = tk.renderToMIDI();
          if (result.requestTimemap) result.timemap = tk.renderToTimemap();
          // v6+: MIDI/timemap may contain expanded ids even without an explicit
          // expand option, because Verovio auto-generates a default <expansion>.
          // Always surface the map so the midi player can resolve expanded ids
          // back to notated ids for highlighting/page-follow in the unexpanded SVG.
          if (isV6 || result.expand) {
            result.expansionMap = tk.renderToExpansionMap();
          }
          result.cmd = result.requestTimemap ? 'midiPlayback' : 'downloadMidiFile';
          if (result.toolkitDataOutdated || result.speedMode || result.expand) {
            // Mirror of the entry condition: if we did the dirty load above,
            // restore the toolkit's data with the user's actual options so
            // subsequent updatePage / getPageWithElement calls run against
            // the user's intended layout. Otherwise the breaks='none' /
            // expand=<id> state lingers and surfaces as "entire piece on one
            // system" plus broken auto-page-turn during playback (#188).
            tk.setOptions({ ...tkOptions, expand: '' });
            tk.loadData(result.mei);
            result.toolkitDataOutdated = false;
          }
        } catch (err) {
          postError(result, 'exportMidi', err);
        }
        break;
      case 'exportMeiBasic':
        tk.setOptions(result.options);
        tk.setOptions({ breaks: 'none' });
        tk.loadData(result.mei);
        result.meiBasic = tk.getMEI({ basic: true });
        tk.setOptions({ breaks: result.options.breaks });
        result.cmd = 'meiBasicExported';
        result.toolkitDataOutdated = true;
        break;
      case 'exportMusicXml': // Verovio 6.5.0 or later
        result.musicXml = '';
        try {
          if (typeof tk.exportToMusicXML !== 'function') throw new Error('not supported by this Verovio version');
          tk.setOptions(result.options);
          tk.setOptions({ breaks: 'none' });
          tk.loadData(result.mei);
          result.toolkitDataOutdated = true;
          tk.setOptions({ breaks: result.options.breaks });
          // an encoding Verovio cannot load is reported as for the notation
          if (pendingVerovioErrors.length === 0) {
            const warnings = pendingVerovioWarnings.length;
            result.musicXml = tk.exportToMusicXML(); // empty string on failure
            // what the export logs concerns the exported file, not the notation
            result.log = pendingVerovioErrors.concat(pendingVerovioWarnings.splice(warnings));
            pendingVerovioErrors = [];
          }
        } catch (err) {
          console.error('VerovioWorker: exportMusicXml: ' + err);
          result.log = [String(err)];
        }
        delete result.mei; // no need to send the encoding back
        result.cmd = 'musicXmlExported';
        break;
      case 'renderPdf':
        if (typeof PDFDocument === 'undefined') {
          // importScripts('https://github.com/foliojs/pdfkit/releases/download/v0.12.1/pdfkit.standalone.js');
          importScripts('../pdfkit/pdfkit.standalone.js');
        }
        if (typeof SVGtoPDF === 'undefined') {
          // importScripts('https://alafr.github.io/SVG-to-PDFKit/examples/pdfkit.js');
          importScripts('../pdfkit/svgtopdf.js');
        }
        if (typeof blobStream === 'undefined') {
          // importScripts('https://alafr.github.io/SVG-to-PDFKit/examples/blobstream.js');
          importScripts('../pdfkit/blob-stream.js');
        }
        updateProgressbar(100 / result.pages.length, 'PDF');

        tkOptions = result.options;
        tkOptions.scale = 100;
        tkOptions.svgViewBox = true;
        // const mm2pt = 1 / (0.352777778 * 10);
        const mm2pt = 1 / (254 / 72);
        // Verovio has tenth of mm as SVG unit (unless mmOption is set)

        let pdfFormat = [];
        pdfFormat.push(tkOptions.pageWidth * mm2pt);
        pdfFormat.push(tkOptions.pageHeight * mm2pt);
        let pdfOrientation = tkOptions.pageWidth < tkOptions.pageHeight ? 'portrait' : 'landscape';
        console.log('Width/Height: ' + pdfFormat[0] + '/' + pdfFormat[1] + ', ' + pdfOrientation);

        const doc = new PDFDocument({
          autoFirstPage: false,
          compress: true,
          size: pdfFormat,
          layout: pdfOrientation,
        });

        // create PDF file
        doc.info = {
          Title: result.title.split('/').pop(),
          Author: 'Created by mei-friend',
          Subject: 'Version ' + result.version + ' (' + result.versionDate + ')',
          Keywords: 'Music encoding, MEI, mei-friend, public-domain',
          CreationDate: new Date(),
        };

        // text font for the PDF: the selected one, if the toolkit could register it
        let pdfTextFont = '';
        if (textFontsSupported && tkOptions.fontText in textFontList && registerTextFont(tkOptions.fontText)) {
          pdfTextFont = tkOptions.fontText;
        }

        // fetch font into a font buffer and await registration
        fetch(fontList[tkOptions.font].otf)
          .then((response) => response.arrayBuffer())
          .then((fontBuffer) => {
            doc.registerFont(tkOptions.font, fontBuffer);
            if (pdfTextFont) {
              const buffers = textFontBuffers[pdfTextFont];
              textFontStyles.forEach((style, i) =>
                doc.registerFont(pdfTextFont + '-' + style, buffers[i] || buffers[0])
              );
            }

            // create stream
            const stream = doc.pipe(blobStream());

            // Font callback and buffer for pdfkit
            let fontCallback = function (family, bold, italic, fontOptions) {
              if (
                family === 'VerovioText' ||
                family === 'Leipzig' ||
                family === 'Petaluma' ||
                family === 'Gootville' ||
                family === 'Leland' ||
                family === 'Bravura'
              ) {
                return family;
              }
              if (family.match(/(?:^|,)\s*sans-serif\s*$/) || true) {
                // Times, unless the text is set in the selected text font (first family in the list)
                let font = 'Times';
                const firstFamily = String(family || '')
                  .split(',')[0]
                  .trim()
                  .replace(/^['"]|['"]$/g, '');
                if (pdfTextFont && firstFamily === pdfTextFont) font = pdfTextFont;
                if (bold && italic) {
                  return font + '-BoldItalic';
                }
                if (bold && !italic) {
                  return font + '-Bold';
                }
                if (!bold && italic) {
                  return font + '-Italic';
                }
                if (!bold && !italic) {
                  return font + '-Roman';
                }
              }
            };
            let options = {};
            options.fontCallback = fontCallback;

            try {
              tk.setOptions(tkOptions);
              let breaks = tkOptions.breaks;

              if (result.speedMode) {
                tk.setOptions({ breaks: 'encoded' });
              }
              tk.loadData(result.msg);
              result.toolkitDataOutdated = true;

              // add pages to the file
              let c = 0;
              for (p of result.pages) {
                updateProgressbar((100 * ++c) / result.pages.length, 'PDF');
                let svg = tk.renderToSVG(p);
                doc.addPage();
                SVGtoPDF(doc, svg, 0, 0, options);
                console.log('vrvWorker adding page ' + p + '/' + result.pages.length + '.');
              }
              if (result.speedMode) {
                tk.setOptions({ breaks: breaks });
              }
            } catch (err) {
              const msg = 'renderPdf: ' + err;
              console.error('VerovioWorker:', msg);
              postMessage({ cmd: 'error', msg });
            }
            doc.end();
            result.cmd = '';

            stream.on('finish', function () {
              // get a blob you can do whatever you like with
              result.blob = stream.toBlob('application/pdf');
              result.cmd = 'pdfBlob';
              postMessage(result);
            });
          });
        break;
      case 'getTimeForElement':
        console.log('worker: getTimeForElement: ', result.msg);
        try {
          result = {
            cmd: 'timeForElement',
            msg: tk.getTimeForElement(result.msg),
            id: result.msg,
            triggerMidiSeekTo: result.triggerMidiSeekTo,
          };
        } catch (err) {
          postError(result, 'getTimeForElement', err);
        }
        break;
      case 'getPageWithElement':
        try {
          const pageNo = tk.getPageWithElement(result.msg);
          result = {
            cmd: 'pageWithElement',
            msg: pageNo,
            xmlId: result.msg,
            taskId: result.taskId,
            type: result.type,
          };
        } catch (err) {
          postError(result, 'getPageWithElement', err);
        }
        break;
      case 'getElementAttr':
        try {
          result = {
            cmd: 'elementAttr',
            msg: tk.getElementAttr(result.mei),
          };
        } catch (err) {
          postError(result, 'getElementAttr', err);
        }
        break;
      case 'stop':
        result = {
          cmd: 'stopped',
          msg: 'Worker stopped: ' + result.msg + '.',
        };
        close(); // Terminates the worker.
        break;
      default:
        result = {
          cmd: result.cmd,
          msg: 'Unknown command: ' + result.msg,
        };
    }
    // Verovio's own [Error] log lines went via console.error and are
    // distinct from our wrapper's postError. Merge them into the outgoing
    // result so they reach the error badge instead of the warning badge.
    if (pendingVerovioErrors.length > 0 && result) {
      const captured = pendingVerovioErrors.join('\n');
      if (result.cmd === 'error') {
        result.msg = result.msg ? result.msg + '\n' + captured : captured;
      } else {
        result.cmd = 'error';
        result.msg = captured;
      }
      pendingVerovioErrors = [];
    }
    if (result) {
      postMessage(result);
    }
    captureActive = false;
    // Only emit warning state when MEI was actually re-parsed; otherwise we
    // would erroneously clear warnings on layout-only operations like the
    // resizer's updateLayout. An empty msg signals "no warnings — clear".
    if (loadDataInvoked) {
      postMessage({ cmd: 'warning', msg: pendingVerovioWarnings.join('\n') });
      pendingVerovioWarnings = [];
    }
  },
  false
);

/**
 * Registers a music font that the toolkit does not bundle, once per toolkit
 * instance. Loads synchronously (allowed in workers), as the message handler
 * calls setOptions synchronously.
 * @param {string} fontName (e.g., 'Leland')
 */
function registerMusicFont(fontName) {
  const font = fontList[fontName];
  if (!font || !font.metadata || registeredFonts.has(fontName)) return;
  registeredFonts.add(fontName);
  try {
    const family = tk.registerMusicFont(fetchSync(font.otf, 'arraybuffer'), fetchSync(font.metadata));
    if (!family) throw new Error('rejected by Verovio');
    console.info('VerovioWorker: Registered music font ' + family + '.');
  } catch (err) {
    // console.warn surfaces to the user with Verovio's own warnings
    console.warn('Could not load music font ' + fontName + ' (' + err.message + '); using Leipzig instead.');
  }
} // registerMusicFont()

/**
 * Whether the loaded toolkit offers a choice of text fonts: Verovio 6.5.0 or
 * later (registerTextFont() and the fontText option).
 * @returns {boolean}
 */
function toolkitSupportsTextFonts() {
  const [major, minor] = String(tk.getVersion())
    .split('.')
    .map((n) => parseInt(n, 10));
  return (major > 6 || (major === 6 && minor >= 5)) && typeof tk.registerTextFont === 'function';
} // toolkitSupportsTextFonts()

/**
 * Registers the style files of a text font with the toolkit, once per
 * toolkit instance, under the name of the font in textFontList. Loads
 * synchronously, as registerMusicFont() does.
 * @param {string} fontName (e.g., 'Edwin')
 * @returns {boolean} false if the font is unknown or could not be registered
 */
function registerTextFont(fontName) {
  if (fontName === defaultTextFont || registeredTextFonts.has(fontName)) return true;
  if (failedTextFonts.has(fontName)) return false; // warned already
  const font = textFontList[fontName];
  try {
    if (!font) throw new Error('unknown font');
    if (!textFontBuffers[fontName]) {
      textFontBuffers[fontName] = font.files.map((file) =>
        fetchSync(textFontPath + font.dir + '/' + file, 'arraybuffer')
      );
    }
    textFontBuffers[fontName].forEach((buffer) => {
      if (!tk.registerTextFont(buffer, fontName)) throw new Error('rejected by Verovio');
    });
    registeredTextFonts.add(fontName);
    console.info('VerovioWorker: Registered text font ' + fontName + '.');
    return true;
  } catch (err) {
    failedTextFonts.add(fontName);
    // console.warn surfaces to the user with Verovio's own warnings
    console.warn(
      'Could not load text font ' + fontName + ' (' + err.message + '); using ' + defaultTextFont + ' instead.'
    );
    return false;
  }
} // registerTextFont()

function fetchSync(url, responseType = '') {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url, false);
  xhr.responseType = responseType;
  xhr.send();
  if (xhr.status !== 200) throw new Error(url + ': HTTP ' + xhr.status);
  return xhr.response;
} // fetchSync()

function postError(result, context, err) {
  const msg = context + ': ' + err;
  console.error('VerovioWorker:', msg);
  result.cmd = 'error';
  result.msg = msg;
}

function updateProgressbar(percentage, fileFormat) {
  postMessage({
    cmd: 'updateProgressbar',
    percentage: percentage,
    fileFormat: fileFormat,
  });
}
