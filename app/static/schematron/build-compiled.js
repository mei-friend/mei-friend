/**
 * Compiles the Schematron rules of the common MEI schemas into stylesheets for SaxonJS
 * (compiled/<schema>-<version>.sef.json), so that schematron-worker.js does not have to
 * compile them for every validation. Run with Node from a directory in which saxon-js
 * and xslt3 are installed (see README.md):
 *
 *   node /path/to/app/static/schematron/build-compiled.js [version ...]
 *
 * Without arguments, all schemas are compiled; with MEI versions as arguments (5.0),
 * only those of these versions.
 *
 * The schemas compiled here have to be those named by schematronCompiledSchemas in
 * lib/defaults.js.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const SaxonJS = require(require.resolve('saxon-js', { paths: [process.cwd()] }));

const schemas = {
  '4.0.1': ['mei-all', 'mei-all_anyStart', 'mei-CMN', 'mei-Mensural', 'mei-Neumes'],
  '5.0': ['mei-all', 'mei-all_anyStart', 'mei-basic', 'mei-CMN', 'mei-Mensural', 'mei-Neumes'],
  5.1: ['mei-all', 'mei-all_anyStart', 'mei-basic', 'mei-CMN', 'mei-Mensural', 'mei-Neumes'],
};
const here = __dirname;
const out = path.join(here, 'compiled');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'schematron-'));

const transform = (stylesheet, sourceText) =>
  SaxonJS.transform(
    { stylesheetFileName: path.join(here, stylesheet), sourceText, destination: 'serialized' },
    'sync'
  ).principalResult;

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const versions = process.argv.slice(2);
  for (const [version, names] of Object.entries(schemas)) {
    if (versions.length > 0 && !versions.includes(version)) continue;
    for (const name of names) {
      const url = 'https://music-encoding.org/schema/' + version + '/' + name + '.rng';
      const response = await fetch(url);
      if (!response.ok) throw new Error(url + ': ' + response.status);
      // the same steps as setSchema() in lib/schematron-worker.js
      const schema = transform('extract.sef.json', await response.text());
      const tests = (schema.match(/<(\w+:)?(assert|report)\b/g) || []).length;
      const validator = transform('transpile.sef.json', schema)
        .replace(/Q\{http:\/\/www\.w3\.org\/2001\/XMLSchema\}/g, 'xs:')
        .replace('<stylesheet ', '<stylesheet xmlns:xs="http://www.w3.org/2001/XMLSchema" ');
      const xsl = path.join(tmp, name + '-' + version + '.xsl');
      const sef = path.join(out, name + '-' + version + '.sef.json');
      fs.writeFileSync(xsl, validator);
      execFileSync('npx', ['xslt3', '-xsl:' + xsl, '-export:' + sef, '-nogo', '-relocate:on'], { stdio: 'inherit' });
      console.log(`${name}-${version}: ${tests} assertions and reports, ${(fs.statSync(sef).size / 1024).toFixed(0)} kB`);
    }
  }
  fs.rmSync(tmp, { recursive: true });
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
