/**
 * The Worker for Schematron validation: validates an encoding against the Schematron
 * rules embedded in its RelaxNG schema, with SaxonJS and SchXslt2 (see
 * ../schematron/README.md for the steps and the files they use).
 *
 * Answers to setSchema() and validate() behind a WorkerProxy. For the common MEI schemas
 * the validating stylesheet comes compiled (../schematron/compiled/), and the worker is
 * started as schematron-worker.js?saxon=rt, with the small SaxonJS that only runs
 * compiled stylesheets. For any other schema, the full SaxonJS compiles the stylesheet,
 * anew for each run as it keeps no compiled form, which takes several seconds. Large
 * encodings take long in both cases; a run that is no longer wanted is ended by
 * terminating the worker.
 *
 * SaxonJS is made for a page, not for a worker: it looks for window and document, and
 * reads XML with DOMParser. xmldom provides these here, so that SaxonJS runs as it is.
 */

self.window = self;
importScripts('../deps/xmldom.min.js', '../deps/saxes.min.js');
// DOMParser, XMLSerializer, Node, Element, Document, ... as a page has them
for (const name of Object.keys(xmldom)) {
  if (/^[A-Z]/.test(name) && !(name in self)) self[name] = xmldom[name];
}
self.document = new xmldom.DOMImplementation().createDocument('http://www.w3.org/1999/xhtml', 'html', null);
self.document.addEventListener = () => {};
self.document.baseURI = self.location.href;
const runtimeOnly = new URLSearchParams(self.location.search).get('saxon') === 'rt';
importScripts(runtimeOnly ? '../deps/SaxonJS2.rt.js' : '../deps/SaxonJS2.js');

const svrlNamespace = 'http://purl.oclc.org/dsdl/svrl';
const xmlSchemaType = /Q\{http:\/\/www\.w3\.org\/2001\/XMLSchema\}/g;

let stylesheets = null; // promise of the compiled stylesheets {extract, transpile}
let validator = ''; // XSLT that validates against the rules of the current schema
let compiledValidator = null; // or its compiled form (SEF), where there is one

const methods = {
  setSchema,
  validate,
};

/**
 * Loads the compiled stylesheets, once
 * @returns {Promise<Object>} {extract, transpile}, each as text
 */
function loadStylesheets() {
  if (!stylesheets) {
    const load = async (name) => {
      const response = await fetch('../schematron/' + name + '.sef.json');
      if (!response.ok) throw new Error('Cannot load ' + name + '.sef.json: ' + response.status);
      return response.text();
    };
    stylesheets = Promise.all([load('extract'), load('transpile')]).then(([extract, transpile]) => ({
      extract,
      transpile,
    }));
  }
  return stylesheets;
} // loadStylesheets()

/**
 * Runs a compiled stylesheet on a document
 * @param {string} stylesheet text of a stylesheet compiled for SaxonJS (SEF)
 * @param {string} source XML
 * @returns {string} the result, serialized
 */
function transform(stylesheet, source) {
  return SaxonJS.transform({ stylesheetText: stylesheet, sourceText: source, destination: 'serialized' }, 'sync')
    .principalResult;
} // transform()

/**
 * Reads the Schematron rules embedded in a RelaxNG schema and prepares validating
 * against them
 * @param {string} rng content of the schema file
 * @param {string} compiled URL of the compiled validating stylesheet of this schema,
 * if there is one; the rules are not read from the schema then
 * @returns {Promise<number>} number of assertions and reports found (1 for a compiled
 * stylesheet); -1 if the schema could not be read
 */
async function setSchema(rng, compiled = '') {
  validator = '';
  compiledValidator = null;
  try {
    if (compiled) {
      const response = await fetch(compiled);
      if (!response.ok) throw new Error('Cannot load ' + compiled + ': ' + response.status);
      compiledValidator = await response.json();
      return 1;
    }
    if (runtimeOnly) throw new Error('this worker runs compiled stylesheets only');
    const { extract, transpile } = await loadStylesheets();
    const schema = transform(extract, rng);
    const tests = (schema.match(/<(\w+:)?(assert|report)\b/g) || []).length;
    if (tests === 0) return 0;
    validator = transform(transpile, schema)
      // SaxonJS 2.7 does not compile type names written as Q{namespace}local in @as,
      // which is how SchXslt2 writes them: give them a prefix instead
      .replace(xmlSchemaType, 'xs:')
      .replace('<stylesheet ', '<stylesheet xmlns:xs="http://www.w3.org/2001/XMLSchema" ');
    return tests;
  } catch (err) {
    console.error('schematron-worker: cannot read schema: ', err);
    return -1;
  }
} // setSchema()

/**
 * Validates an encoding against the rules read before
 * @param {string} xml
 * @returns {string} validation messages as JSON:
 * [{line, message, severity: 'error'|'warning', source: 'schematron'}]
 */
function validate(xml) {
  if (!validator && !compiledValidator) return '[]';
  let results;
  try {
    let report; // SVRL
    if (compiledValidator) {
      report = SaxonJS.transform(
        { stylesheetInternal: compiledValidator, sourceText: xml, destination: 'serialized' },
        'sync'
      ).principalResult;
    } else {
      // the stylesheet is given as source and compiled by fn:transform()
      report = SaxonJS.XPath.evaluate(
        `transform(map{'stylesheet-text': $validator, 'source-node': parse-xml($xml),
           'delivery-format': 'serialized', 'cache': false()})?output`,
        null,
        { params: { validator, xml } }
      );
    }
    // what the report says, as JSON
    const json = SaxonJS.XPath.evaluate(
      `serialize(array{
         for $m in parse-xml($report)//(svrl:failed-assert | svrl:successful-report | svrl:error)
         return map{
           'kind': local-name($m),
           'location': string($m/@location),
           'role': string($m/@role),
           'text': normalize-space(if ($m/svrl:text) then string-join($m/svrl:text, ' ') else string($m))
         }
       }, map{'method': 'json'})`,
      null,
      { params: { report }, namespaceContext: { svrl: svrlNamespace } }
    );
    results = JSON.parse(json);
  } catch (err) {
    // an encoding that is not well-formed ends here; the schema validator reports that
    console.warn('schematron-worker: validation failed: ', err && err.message ? err.message : err);
    return '[]';
  }
  if (results.length === 0) return '[]';

  const lines = linesOfElements(xml, new Set(results.map((r) => elementPath(r.location))));
  const messages = results.map((r) => {
    const role = r.role.toLowerCase();
    return {
      line: lines.get(elementPath(r.location)) || 1,
      message: r.kind === 'error' ? 'Error in rule: ' + r.text : r.text,
      severity: /^(warn|info|hint|note)/.test(role) ? 'warning' : 'error',
      source: 'schematron',
    };
  });
  return JSON.stringify(messages);
} // validate()

/**
 * The element a location of the report is at or within. Locations are written as by
 * fn:path(): /Q{namespace}mei[1]/Q{namespace}music[1]/@n
 * @param {string} location
 * @returns {string} the leading steps that name elements
 */
function elementPath(location) {
  const match = /^(?:\/Q\{[^}]*\}[^/[]+\[\d+\])+/.exec(location);
  return match ? match[0] : '';
} // elementPath()

/**
 * Finds the lines at which elements start
 * @param {string} xml
 * @param {Set<string>} paths of the elements, as given by elementPath()
 * @returns {Map<string, number>} line (starting at 1) by path
 */
function linesOfElements(xml, paths) {
  const lines = new Map();
  const parser = new saxes.SaxesParser({ xmlns: true, position: true });
  const stack = [{ path: '', counts: new Map() }]; // open elements, below the document
  let tagLine = 1;
  parser.on('error', () => {});
  parser.on('opentagstart', () => {
    // the parser has just read the character after the name of the element
    const lastCharacter = xml[parser.position - 1];
    tagLine = parser.line - (lastCharacter === '\n' || lastCharacter === '\r' ? 1 : 0);
  });
  parser.on('opentag', (node) => {
    const parent = stack[stack.length - 1];
    const name = 'Q{' + node.uri + '}' + node.local;
    const count = (parent.counts.get(name) || 0) + 1;
    parent.counts.set(name, count);
    const path = parent.path + '/' + name + '[' + count + ']';
    if (paths.has(path)) lines.set(path, tagLine);
    stack.push({ path, counts: new Map() });
  });
  parser.on('closetag', () => stack.pop());
  parser.write(xml).close();
  return lines;
} // linesOfElements()

// Listen to messages send to this worker
addEventListener(
  'message',
  async function (event) {
    const { taskId, method, args } = event.data;
    if (!taskId) return;
    let result = null;
    const fn = methods[method || null];
    if (fn) {
      try {
        result = await fn.apply(null, args || []);
      } catch (err) {
        console.error('schematron-worker: ' + method + '() failed: ', err);
      }
    } else {
      console.warn('schematron-worker: unknown method', method);
    }
    // Always respond to worker calls with postMessage
    postMessage({ taskId, method, result });
  },
  false
);
