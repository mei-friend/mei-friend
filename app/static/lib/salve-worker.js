/**
 * The Worker for XML validation with salve (https://github.com/salve-iterum/salve),
 * a RelaxNG validator written in JavaScript. It answers to the same messages as
 * validator-worker.js (libxml2), so that either can sit behind a WorkerProxy:
 * onRuntimeInitialized(), setRelaxNGSchema(), validateNG().
 *
 * salve does not read XML itself; it is told about the document through events
 * (enterStartTag, attributeName, attributeValue, leaveStartTag, text, endTag), and its
 * errors carry no position. Both come from the saxes parser here, which also reports
 * where a document is not well-formed.
 */

importScripts('../deps/salve-annos.min.js', '../deps/saxes.min.js');

const salve = self['salve-annos'];
const xmlNamespace = 'http://www.w3.org/XML/1998/namespace';
const maxMessageLength = 300; // characters; lists of expected names can get very long

let grammar = null; // the schema, as read by setRelaxNGSchema()

const methods = {
  setRelaxNGSchema,
  validateNG,
};

/**
 * Reads a RelaxNG schema (in XML syntax) into the validator
 * @param {string} data content of the schema file
 * @returns {Promise<boolean>} whether the schema was read
 */
async function setRelaxNGSchema(data) {
  grammar = null;
  // salve asks for the schema by URL (and for whatever the schema includes); the text
  // is already here, so it is handed over under a URL that is never fetched
  const resourceLoader = {
    load: async (url) => ({ url, getText: async () => data }),
  };
  try {
    const result = await salve.convertRNGToPattern(new URL('https://schema.invalid/schema.rng'), {
      createManifest: false,
      manifestHashAlgorithm: 'SHA-1', // not used without a manifest
      resourceLoader,
      idCheck: true, // values of type ID have to be unique in the document
    });
    result.warnings.forEach((w) => console.warn('salve-worker: ' + w));
    grammar = result.pattern;
  } catch (err) {
    console.error('salve-worker: cannot read schema: ', err);
  }
  return grammar !== null;
} // setRelaxNGSchema()

/**
 * Validates an encoding against the schema read before
 * @param {string} xml
 * @returns {string} validation messages as JSON: [{line, message}]
 */
function validateNG(xml) {
  if (!grammar) return '[]';
  const messages = [];
  const malformed = []; // where the encoding is not well-formed
  const parser = new saxes.SaxesParser({ xmlns: true, position: true });
  const resolver = new salve.DefaultNameResolver();
  const walker = grammar.newWalker(resolver);
  const stack = []; // open elements: {uri, local, line}
  let rootNamespace = null;
  let text = ''; // text since the last tag
  let tagLine = 1; // line the current start tag begins at
  let tagEndLine = 1; // line the last tag ended at

  // how names are shown: without namespace as long as it is the one of the encoding
  const showName = (name) => {
    if (typeof name.ns !== 'string' || typeof name.name !== 'string') return name.toString();
    if (name.ns === '' || name.ns === rootNamespace) return name.name;
    if (name.ns === xmlNamespace) return 'xml:' + name.name;
    return '{' + name.ns + '}' + name.name;
  };
  const showElement = (el) => '<' + showName({ ns: el.uri, name: el.local }) + '>';

  const addMessages = (errors, line, context) => {
    for (const err of errors) {
      let message = err.toStringWithNames(err.getNames().map(showName));
      if (message.length > maxMessageLength) message = message.slice(0, maxMessageLength) + '…';
      if (context) message += ' (' + context + ')';
      messages.push({ line: typeof line === 'function' ? line() : line, message });
    }
  };

  const fire = (event, args, line, context) => {
    if (malformed.length > 0) return; // salve expects events of a well-formed document
    const errors = walker.fireEvent(event, args);
    if (errors) addMessages(errors, line, context);
  };

  const flushText = () => {
    if (text === '') return;
    const parent = stack[stack.length - 1];
    const content = text;
    const from = tagEndLine;
    // the line of the first character that is not white space
    const line = () => from + (/^\s*/.exec(content)[0].match(/\n/g) || []).length;
    fire('text', [text], line, parent ? 'in ' + showElement(parent) : '');
    text = '';
  };

  parser.on('error', (err) => {
    malformed.push({ line: parser.line, message: err.message.replace(/^\d+:\d+: /, '') });
  });
  parser.on('opentagstart', () => {
    // the parser has just read the character after the name of the element
    const lastCharacter = xml[parser.position - 1];
    tagLine = parser.line - (lastCharacter === '\n' || lastCharacter === '\r' ? 1 : 0);
  });
  parser.on('opentag', (node) => {
    flushText();
    const parent = stack[stack.length - 1];
    const element = { uri: node.uri, local: node.local, line: tagLine };
    if (rootNamespace === null) rootNamespace = node.uri;
    const attributes = Object.values(node.attributes);
    resolver.enterContext();
    for (const a of attributes) {
      if (a.name === 'xmlns') resolver.definePrefix('', a.value);
      else if (a.prefix === 'xmlns') resolver.definePrefix(a.local, a.value);
    }
    const inElement = 'in ' + showElement(element);
    fire('enterStartTag', [node.uri, node.local], tagLine, parent ? 'in ' + showElement(parent) : '');
    for (const a of attributes) {
      if (a.name === 'xmlns' || a.prefix === 'xmlns') continue;
      fire('attributeName', [a.uri, a.local], tagLine, inElement);
      const value = a.value.length > 40 ? a.value.slice(0, 40) + '…' : a.value;
      fire('attributeValue', [a.value], tagLine, a.name + '="' + value + '" ' + inElement);
    }
    fire('leaveStartTag', [], tagLine, inElement);
    stack.push(element);
    tagEndLine = parser.line;
  });
  parser.on('text', (t) => (text += t));
  parser.on('cdata', (t) => (text += t));
  parser.on('closetag', () => {
    flushText();
    const element = stack.pop();
    // what an element lacks at its end is reported where the element starts
    fire('endTag', [element.uri, element.local], element.line, 'in ' + showElement(element));
    resolver.leaveContext();
    tagEndLine = parser.line;
  });

  parser.write(xml);
  const lastLine = parser.line;
  parser.close();
  if (malformed.length > 0) return JSON.stringify(malformed);

  const errors = walker.end();
  if (errors) addMessages(errors, lastLine, '');
  return JSON.stringify(messages);
} // validateNG()

// Listen to messages send to this worker
addEventListener(
  'message',
  async function (event) {
    const { taskId, method, args } = event.data;
    let result = null;
    // nothing to wait for at 'onRuntimeInitialized': the libraries are loaded by now
    if (method !== 'onRuntimeInitialized') {
      const fn = methods[method || null];
      if (fn) {
        try {
          result = await fn.apply(null, args || []);
        } catch (err) {
          console.error('salve-worker: ' + method + '() failed: ', err);
        }
      } else {
        console.warn('salve-worker: unknown method', method);
      }
    }
    // Always respond to worker calls with postMessage
    postMessage({ taskId, method, result });
  },
  false
);
