# Schematron validation

Files used by `lib/schematron-worker.js`, which validates an encoding against the
Schematron rules embedded in its RelaxNG schema:

1. `extract.sef.json` collects the embedded rules (`sch:ns`, `sch:let`, `sch:pattern`,
   `sch:rule`, `sch:diagnostics`) into one Schematron schema.
   Some rules of MEI look through the whole encoding for every node they check (the
   targets of `@startid`, `@endid`, `@plist` and `@staff`, the `staffDef` before a
   `staff`), which takes many minutes for a large encoding. `extract.xsl` rewrites
   these lookups to use keys, with the same result (see the comments there).
2. `transpile.sef.json`, the [SchXslt2](https://codeberg.org/SchXslt/schxslt2)
   transpiler, turns that schema into an XSLT stylesheet that validates.
3. SaxonJS (`deps/SaxonJS2.js`) compiles that stylesheet and runs it on the encoding,
   which gives a report in SVRL.

The `*.sef.json` files are stylesheets compiled for SaxonJS with
[xslt3](https://www.npmjs.com/package/xslt3) 2.7.0. To build them anew:

```sh
npm install xslt3
# SchXslt2 1.11.4: src/main/resources/content/transpile.xsl (MIT, see LICENSE_SchXslt2)
npx xslt3 -xsl:transpile.xsl -export:transpile.sef.json -nogo \
  '{http://dmaus.name/ns/2023/schxslt}compact-report=true' \
  '{http://dmaus.name/ns/2023/schxslt}terminate-validation-on-error=false'
npx xslt3 -xsl:extract.xsl -export:extract.sef.json -nogo
```

xslt3 answers `Invalid parameter key` to the two static parameters and applies them
nevertheless. `compact-report` leaves everything but failed assertions, successful
reports and errors out of the report; `terminate-validation-on-error` set to false
lets validation go on after an error in the expression of a rule.

## Compiled rules of the common MEI schemas

SaxonJS compiles the validating stylesheet anew for every validation and keeps no
compiled form, which takes about six seconds for the rules of MEI. For the schemas named
by `schematronCompiledSchemas` in `lib/defaults.js`, steps 1 and 2 and the compilation
are therefore done beforehand: `compiled/<schema>-<version>.sef.json`. The worker then
runs these with `deps/SaxonJS2.rt.js`, the small SaxonJS that only runs compiled
stylesheets. To build them anew, or for further schemas (to be added in both places):

```sh
npm install saxon-js xslt3
node /path/to/app/static/schematron/build-compiled.js
```
