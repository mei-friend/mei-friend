/**
 * Makes app/static/deps/hyphenation/exceptions-en-us.tex: the English words whose number of
 * syllables the TeX hyphenation patterns get wrong, each with its hyphens, for the Hyphenate
 * button of the Lyrics tab (see app/static/lib/hyphenation.js).
 *
 * The divisions come from the Moby Hyphenation List by Grady Ward, which is in the public
 * domain (Project Gutenberg ebook 3204). It is not part of this repository; fetch
 * https://www.gutenberg.org/files/3204/files/mhyph.txt (2.6 MB) and pass its path:
 *
 *   node tools/make-hyphenation-exceptions.mjs path/to/mhyph.txt [longest word, default 10]
 *
 * Run it again when hyph-en-us.tex or the way hyphenation.js applies the patterns changes.
 *
 * A word is listed if the patterns, applied as the app applies them, give it another number
 * of syllables than the list does. A wrong number puts every syllable after it on the wrong
 * note, a break in another place does not, so words that only differ in the place are left
 * to the patterns, which keeps the file small. Words longer than the limit are left out,
 * too: measured on 74,000 words of sung English, a limit of ten letters loses nothing, one
 * of eight does.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [mobyPath, limit = '10'] = process.argv.slice(2);
if (!mobyPath) {
  console.error('Usage: node tools/make-hyphenation-exceptions.mjs path/to/mhyph.txt [longest word]');
  process.exit(1);
}
const maxLength = Number(limit);
const directory = new URL('../app/static/deps/hyphenation/', import.meta.url);
const library = new URL('../app/static/lib/hyphenation.js', import.meta.url);
const { parsePatterns, hyphenateWord } = await import(library.href);
// the patterns alone: the exceptions of the pattern file are not used beside this list
const patterns = parsePatterns(readFileSync(new URL('hyph-en-us.tex', directory), 'utf8'), '');

// In the list, byte 165 stands between the syllables of a word. Entries of several words, with
// hyphens or with accented letters are left out, and so is the capital of a name.
const separator = String.fromCharCode(165);
const syllables = (divided) => divided.split('-').length;
// About 470 words are in the list twice, with different numbers of syllables. The fuller
// division is as often a foreign namesake (gra-ve, fi-ne, sa-ke, Sa-id) as it is the word's
// syllables (o-ver), so the one with fewer syllables is taken, except for the words below,
// which sung English has in the fuller form (seen in the songs and hymns that the lists were
// measured on).
const fuller = ['anon', 'babel', 'egypt', 'elect', 'foundation', 'fuel', 'over', 'ruin'];
const divisions = new Map();
for (const line of readFileSync(mobyPath, 'latin1').split('\r\n')) {
  if (!line || [...line].some((c) => c !== separator && !/[A-Za-z]/.test(c))) continue;
  const divided = line.toLowerCase().split(separator).join('-');
  const word = divided.replace(/-/g, '');
  if (word.length > maxLength) continue;
  const known = divisions.get(word);
  const better = fuller.includes(word) ? (a, b) => a > b : (a, b) => a < b;
  if (!known || better(syllables(divided), syllables(known))) divisions.set(word, divided);
}
const exceptions = [];
for (const [word, divided] of divisions) {
  if (syllables(hyphenateWord(word, patterns)) !== syllables(divided)) exceptions.push(divided);
}
exceptions.sort();

const header = `% Exceptions to the TeX hyphenation patterns for American English (hyph-en-us.tex),
% for dividing sung text into syllables: the words of up to ${maxLength} letters to which the patterns,
% applied as mei-friend applies them (app/static/lib/hyphenation.js), give the wrong number of
% syllables. ${exceptions.length} words.
%
% The divisions are those of the Moby Hyphenation List by Grady Ward, taken over unchanged
% (in lower case). That list is in the public domain: "Public Domain material by grant from
% the author, January, 2001." (Project Gutenberg ebook 3204,
% https://www.gutenberg.org/ebooks/3204)
%
% Made by tools/make-hyphenation-exceptions.mjs of mei-friend. Do not edit by hand.
`;
const file = new URL('exceptions-en-us.tex', directory);
writeFileSync(file, header + '\\hyphenation{\n' + exceptions.join('\n') + '\n}\n');
console.log(`${divisions.size} words of the list read, ${exceptions.length} written to ${fileURLToPath(file)}`);
