/**
 * Dividing words into syllables with hyphenation patterns, and marking up
 * plain lyrics text with them (the Hyphenate button of the Lyrics tab of the
 * MEI toolbox).
 *
 * The patterns are those of TeX (the hyph-utf8 package, see
 * ../deps/hyphenation/ and ../deps/LICENSE_hyph-utf8): one file per language,
 * read as it is and loaded when the language is first used. They are applied
 * with F. M. Liang's algorithm (Word Hy-phen-a-tion by Com-put-er, Stanford
 * 1983), as TeX applies them.
 *
 * Sung text is divided differently from printed text: every syllable gets a
 * note, also one of a single letter (A-men, U-fer), which printed text never
 * splits off. The pattern files are made for printed text and are meant to
 * keep two letters at either end of a word; within those two letters they
 * allow breaks that are no syllables (Chris-t, s-tark). Here every break the
 * patterns allow is taken, as long as there is a vowel on both sides of it
 * (see wordBreaks()).
 *
 * Nothing in this file touches the editor or the page, so that the scripts
 * that measure the patterns against real encodings run this very code.
 */

/**
 * The languages on offer, by the primary subtag of their language tag (as in
 * xml:lang). Only languages are listed for which the patterns gave at least
 * 97% of the words of real encodings the right number of syllables.
 *   file: the pattern file in ../deps/hyphenation/
 *   exceptions: a file there with words that the patterns get wrong, each
 *     with its hyphens, in a \hyphenation{} block as TeX has it. English needs
 *     one: its patterns miss a third of the breaks between syllables.
 *   apostropheBreak: a word is divided after an apostrophe that stands for a
 *     vowel dropped inside it (German: heil'-ge, mächt'-ger)
 *   digraphs: pairs of vowels that the patterns divide and that are one
 *     syllable as a rule. The patterns for liturgical Latin expect the
 *     ligatures of liturgical books and take a plain "ae" for two syllables.
 *   setAside: patterns of the file that are not used, by their letters. The
 *     French file forbids, for printed text, the very breaks that sung French
 *     needs: after a first vowel (.é4, 'a4: é-cou-ter, l'a-mour; also .con4,
 *     .cons4 and .cul4, which keep rude words from the end of a line), and
 *     before a last mute syllable (4te. 4tes. 2tent.: jet-te, bel-les).
 *   rules: 'french' for the rules of sung French on top of the patterns, see
 *     frenchBreaks()
 */
const frenchVowels = 'aeiouyàâäéèêëîïôöùûüœæ';
export const languages = {
  en: { file: 'hyph-en-us.tex', exceptions: 'exceptions-en-us.tex' },
  fr: {
    file: 'hyph-fr.tex',
    setAside: new RegExp("^(?:[.'][" + frenchVowels + ']|\\.cons?|\\.cul)$|(?:e|es|ent)\\.$'),
    rules: 'french',
  },
  de: { file: 'hyph-de-1996.tex', apostropheBreak: true },
  it: { file: 'hyph-it.tex' },
  la: { file: 'hyph-la-x-liturgic.tex', digraphs: ['ae', 'oe'] },
};

// The forms of the apostrophe that texts have, besides ' itself: the typographic one (U+2019),
// the modifier letter (U+02BC), the opening quotation mark (U+2018), and the acute (U+00B4)
// and grave accents that stand in for it.
const apostropheForms = String.fromCharCode(0x2019, 0x02bc, 0x2018, 0x00b4) + '`';
const otherApostrophes = new RegExp('[' + apostropheForms + ']', 'g');
// a word inside a stretch of text: letters, with apostrophes between or after them
const wordPattern = new RegExp(
  "[\\p{L}\\p{M}]+(?:['" + apostropheForms + "][\\p{L}\\p{M}]+)*['" + apostropheForms + ']?',
  'gu'
);
// letters, with the apostrophe that may end them (l', qu', hab')
const wordWithApostrophe = new RegExp("\\p{L}+['" + apostropheForms + ']?', 'gu');
const combiningMark = /\p{M}/u;
const vowels = /[aeiouyæœø]/;

/**
 * Reads a TeX pattern file.
 * @param {string} tex the content of the file
 * @param {string|null} exceptionsTex the content of the language's file of
 * exceptions, if it has one. It takes the place of the exceptions in the
 * pattern file itself, which are choices for line breaks, not syllables (TeX
 * leaves 'present' whole, since it may be pre-sent or pres-ent).
 * @param {RegExp|null} setAside patterns whose letters match are left out (see
 * `languages`); the file itself stays as it is
 * @returns {Object} patterns: Map from the letters of a pattern to its numbers
 * (one per gap, so one more than letters); maxLength: the longest pattern;
 * exceptions: Map from a word to the positions of its breaks; apostrophe:
 * whether the patterns know the apostrophe (French, Italian); combining:
 * whether they write accents as combining marks (liturgical Latin)
 */
export function parsePatterns(tex, exceptionsTex = null, setAside = null) {
  // the words of a block of a TeX file, without its comments (the header and its licence, too)
  const block = (source, name) => {
    const match = source.replace(/%.*$/gm, '').match(new RegExp('\\\\' + name + '\\s*\\{([^}]*)\\}'));
    return match ? match[1].split(/\s+/).filter(Boolean) : [];
  };
  const patterns = new Map();
  let maxLength = 0;
  let apostrophe = false;
  let combining = false;
  for (const pattern of block(tex, 'patterns')) {
    let letters = '';
    const numbers = [0];
    for (let k = 0; k < pattern.length; k++) {
      const c = pattern[k];
      if (c >= '0' && c <= '9') {
        numbers[numbers.length - 1] = Number(c);
      } else {
        letters += c;
        numbers.push(0);
      }
    }
    if (setAside && setAside.test(letters)) continue;
    patterns.set(letters, numbers);
    if (letters.length > maxLength) maxLength = letters.length;
    if (letters.includes("'")) apostrophe = true;
    if (combiningMark.test(letters)) combining = true;
  }
  const exceptions = new Map();
  for (const word of block(exceptionsTex === null ? tex : exceptionsTex, 'hyphenation')) {
    const breaks = [];
    let letters = '';
    for (const c of word) {
      if (c === '-') breaks.push(letters.length);
      else letters += c;
    }
    exceptions.set(letters, breaks);
  }
  return { patterns, maxLength, exceptions, apostrophe, combining };
} // parsePatterns()

// whether a stretch of a word has a vowel, accented or not
function hasVowel(text) {
  return vowels.test(text.normalize('NFD').toLowerCase());
} // hasVowel()

// the positions in a word (written as the patterns write it) where the patterns allow a break
function patternBreaks(word, p) {
  const known = p.exceptions.get(word);
  if (known) return known;
  const w = '.' + word + '.';
  const numbers = new Array(w.length + 1).fill(0);
  for (let i = 0; i < w.length; i++) {
    const end = Math.min(w.length, i + p.maxLength);
    for (let j = i + 1; j <= end; j++) {
      const found = p.patterns.get(w.slice(i, j));
      if (!found) continue;
      for (let k = 0; k < found.length; k++) if (found[k] > numbers[i + k]) numbers[i + k] = found[k];
    }
  }
  const breaks = [];
  // the gap before the letter word[i] is the gap i + 1 of w; an odd number allows a break
  for (let i = 1; i < word.length; i++) if (numbers[i + 1] % 2 === 1) breaks.push(i);
  return breaks;
} // patternBreaks()

const frenchVowel = '[' + frenchVowels + ']';
const frenchRules = {
  ill: new RegExp('ill(?=' + frenchVowel + ')', 'g'),
  betweenVowels: new RegExp('[aeou]y(?=' + frenchVowel + ')', 'g'),
  ays: /ays/g,
  liquidI: /[bcdfgkptv][lr]i(?=[aeéèêoâôu])/g,
  liquidOu: /[bcdfgkptv][lr]ou(?=[aeéèêi])(?!ill)/g,
  liquidU: /[bcdfgkptv][lr]u(?=[aeéèêo])/g,
  acuteBefore: new RegExp('é(?=' + frenchVowel + ')', 'g'),
  accentAfter: /[aoeuéû](?=[éèê])/g,
  diaeresis: new RegExp(frenchVowel + '(?=[ïëü])', 'g'),
  lastMute: /(?:e|es)$/,
  // Words that begin with an aspirated h, before which a mute e is sung (la haine, le héros):
  // their stems, as far as lyrics are likely to have them. Spelling does not tell the two h apart.
  aspirated: new RegExp(
    '^(?:haut|hais|hait|haï|hain|hâl|hât|hasard|hameau|hanch|hant|hard|harp|héros|hériss|héron|hêtre|heurt|' +
      'hibou|hideu|hiss|hoch|hont|honni|hors|houl|hurl|hutte|huit|huée|huer|haie|halte|hache|hagard|haillon|' +
      'hausse|havre|hennis)'
  ),
};

/**
 * The breaks of a French word as it is sung, from those that the patterns
 * give. Sung French differs from the printed word in three ways:
 *  - A mute e at the end of a word is a syllable with a note of its own
 *    (jet-te, bel-les, char-ment, vi-e). The patterns that forbid that break
 *    are set aside (see `languages`); after a vowel the break is added here.
 *  - It is none where the next word begins with a vowel or a mute h: the e is
 *    elided, its consonants go with the syllable before, and the next word
 *    begins on the next note (ten-dre, but tendre et). Scores write it so.
 *  - Printed French does not divide between two vowels. Where spelling and
 *    sound leave no doubt that they are two syllables, the break is added:
 *    fil-le, feuil-le (ll after i); ra-yon, pa-ys; pri-er, ou-bli-er, trou-er,
 *    cru-el (after a consonant and l or r); o-cé-an, po-ète, jou-é (é, è, ê
 *    beside a vowel); na-ïf, No-ël (diaeresis).
 * Left to the user, since the setting decides: vowels that verse may count as
 * one or two (vi-si-on, ri-ant, mys-té-ri-eux), and a mute e that a setting
 * does not sing (later songs often give "rose" one note).
 * @param {string} seen the word in lower case, accents as part of the letters
 * @param {number[]} found the positions that the patterns give
 * @param {string} next the word that follows on the same line with nothing but
 * spaces between, else ''
 * @returns {number[]} positions in `seen`, ascending
 */
function frenchBreaks(seen, found, next) {
  let breaks = found.filter((b, n) => b > 0 && b < seen.length && found.indexOf(b) === n);
  const add = (at, ...near) => {
    if (at <= 0 || at >= seen.length || [at, ...near].some((b) => breaks.includes(b))) return;
    if (hasVowel(seen.slice(0, at)) && hasVowel(seen.slice(at))) breaks.push(at);
  };
  const each = (rule, action) => {
    for (const match of seen.matchAll(rule)) action(match.index);
  };
  const afterQOrG = (i) => seen[i] === 'u' && (seen[i - 1] === 'q' || seen[i - 1] === 'g');
  each(frenchRules.ill, (i) => add(i + 2, i + 1, i + 3));
  each(frenchRules.betweenVowels, (i) => add(i + 1, i + 2));
  each(frenchRules.ays, (i) => add(i + 1, i + 2));
  each(frenchRules.liquidI, (i) => add(i + 3));
  each(frenchRules.liquidOu, (i) => add(i + 4));
  each(frenchRules.liquidU, (i) => add(i + 3));
  each(frenchRules.acuteBefore, (i) => add(i + 1));
  each(frenchRules.accentAfter, (i) => !afterQOrG(i) && add(i + 1)); // not qué, gué
  each(frenchRules.diaeresis, (i) => !afterQOrG(i) && add(i + 1)); // not aiguë
  // vi-e, ai-mé-es: a last e or es after a vowel; in que and gue the u belongs to the consonant
  const mute = frenchRules.lastMute.exec(seen);
  if (mute && mute.index > 0) {
    const before = seen[mute.index - 1];
    if (frenchVowels.includes(before) && before !== 'e' && !afterQOrG(mute.index - 1)) add(mute.index);
  }
  breaks.sort((a, b) => a - b);
  // a syllable needs a vowel: of two breaks with none between them the first stays (i-nes-pé-ré)
  let from = 0;
  breaks = breaks.filter((b) => {
    if (!hasVowel(seen.slice(from, b))) return false;
    from = b;
    return true;
  });
  // elision: the last syllable has no vowel but its mute e, and the next word begins with a vowel
  if (next && breaks.length > 0 && seen.endsWith('e')) {
    const before = seen.slice(breaks[breaks.length - 1], -1).replace(/[qg]u/, 'q');
    const following = next.toLowerCase().normalize('NFC');
    const vowelNext =
      following[0] === 'h' ? !frenchRules.aspirated.test(following) : frenchVowels.includes(following[0]);
    if (vowelNext && !hasVowel(before)) breaks.pop();
  }
  return breaks;
} // frenchBreaks()

/**
 * The places where a word is divided into syllables.
 * @param {string} word letters, and apostrophes between or after them
 * @param {Object} p patterns, as parsePatterns() returns them
 * @param {Object} language an entry of `languages`: apostropheBreak, digraphs, rules
 * @param {string} next the word that follows on the same line with nothing but
 * spaces between, if any: French elides a mute e before a vowel
 * @returns {number[]} the positions in `word` before which a hyphen goes, ascending
 */
export function wordBreaks(word, p, language = {}, next = '') {
  // The patterns are in lower case, and in one normal form: accents as part of the letter, or
  // (liturgical Latin) as combining marks. `at` leads from the word as the patterns see it
  // back to the word as it is written; a break is only possible where a letter begins.
  let seen = '';
  const at = [];
  let position = 0;
  for (const letter of word.match(/\P{M}\p{M}*/gu) || []) {
    const normal = letter
      .toLowerCase()
      .normalize(p.combining ? 'NFD' : 'NFC')
      .replace(otherApostrophes, "'");
    for (let k = 0; k < normal.length; k++) at.push(k === 0 ? position : -1);
    seen += normal;
    position += letter.length;
  }

  const found = []; // positions in `seen`
  // The breaks of a stretch of letters that sung text can use: a syllable needs a vowel, so
  // there has to be one on both sides. That lets a single letter be a syllable (A-men), and
  // drops what the patterns allow at the edge of a word only because TeX never breaks there.
  const divide = (stretch, offset) => {
    for (const b of patternBreaks(stretch, p)) {
      if (hasVowel(stretch.slice(0, b)) && hasVowel(stretch.slice(b))) found.push(offset + b);
    }
  };
  if (p.apostrophe || !seen.includes("'")) {
    divide(seen, 0);
  } else {
    // The patterns do not know the apostrophe: the stretches between apostrophes are divided
    // as words of their own.
    const pieces = seen.split("'");
    let start = 0;
    pieces.forEach((piece, n) => {
      divide(piece, start);
      start += piece.length + 1; // after the apostrophe
      // an apostrophe with a syllable on either side stands for a vowel that was dropped
      const following = n + 1 < pieces.length ? pieces[n + 1] : '';
      if (language.apostropheBreak && hasVowel(piece) && hasVowel(following)) found.push(start);
    });
  }

  const places = language.rules === 'french' ? frenchBreaks(seen, found, next) : found;
  const breaks = [];
  for (const b of places) {
    if (b <= 0 || b >= seen.length || at[b] < 0) continue;
    if (seen[b] === "'") continue; // an apostrophe belongs to what it follows
    if (language.digraphs) {
      // "ae" as one syllable, unless the second vowel carries an accent of its own (a-é-ris)
      let before = b - 1;
      while (before > 0 && combiningMark.test(seen[before])) before--;
      const accented = b + 1 < seen.length && combiningMark.test(seen[b + 1]);
      if (!accented && language.digraphs.includes(seen[before] + seen[b])) continue;
    }
    if (!breaks.includes(at[b])) breaks.push(at[b]);
  }
  return breaks.sort((a, b) => a - b);
} // wordBreaks()

/**
 * A word with its hyphens. The parameters are those of wordBreaks().
 * @returns {string}
 */
export function hyphenateWord(word, p, language = {}, next = '') {
  let result = '';
  let from = 0;
  for (const b of wordBreaks(word, p, language, next)) {
    result += word.slice(from, b) + '-';
    from = b;
  }
  return result + word.slice(from);
} // hyphenateWord()

const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r';
// the word that follows on the same line, with nothing but spaces between
const followingWord = /^[ \t]+([\p{L}\p{M}]+)/u;

/**
 * Puts hyphens between the syllables of the words of a lyrics text, in the
 * plain-text syntax of lyrics.parseLyricsText(). It only ever adds hyphens:
 *  - a word that already has a hyphen is left as it is, also where it goes on
 *    after further hyphens, underscores or an asterisk (fro - - her), so that what the user
 *    has divided or corrected stays, and a second run changes nothing;
 *  - underscores, asterisks, syllables in braces and words with a backslash
 *    are not touched;
 *  - spaces, line breaks, punctuation and capitals stay as they are.
 * @param {string} text
 * @param {Object} p patterns, as parsePatterns() returns them
 * @param {Object} language an entry of `languages`
 * @param {number} from
 * @param {number} to only words that reach into [from, to) are divided; the
 * whole text where from equals to
 * @returns {{text: string, divided: number, kept: number, whole: number}}
 * the new text; the number of words that were divided, that were left alone
 * because they had hyphens, and that the patterns leave in one piece
 */
export function hyphenateLyricsText(text, p, language = {}, from = 0, to = 0) {
  const all = from >= to;
  const result = { text: '', divided: 0, kept: 0, whole: 0 };
  // the index of the brace that closes the one at `open`, or -1 (as the parser has it)
  const closingBrace = (open) => {
    for (let k = open + 1; k < text.length; k++) {
      if (text[k] === '\\') k++;
      else if (text[k] === '}') return k;
    }
    return -1;
  };
  let continuing = false; // the syllable before leads on with a hyphen: we are inside a divided word
  let i = 0;
  while (i < text.length) {
    if (isSpace(text[i])) {
      result.text += text[i++];
      continue;
    }
    if (text[i] === '{' && closingBrace(i) > 0) {
      // a syllable in braces, with the connector that may follow it
      let j = closingBrace(i) + 1;
      continuing = text[j] === '-';
      if (text[j] === '-' || text[j] === '_') j++;
      result.text += text.slice(i, j);
      i = j;
      continue;
    }
    // a stretch up to the next space, or to a brace that begins a syllable
    let j = i;
    let escaped = false;
    while (j < text.length && !isSpace(text[j])) {
      if (text[j] === '\\') {
        escaped = true;
        j += 2;
      } else if (text[j] === '{' && j > i && '-_*'.includes(text[j - 1]) && closingBrace(j) > 0) {
        break;
      } else {
        j++;
      }
    }
    j = Math.min(j, text.length);
    const stretch = text.slice(i, j);
    const inRange = all || (i < to && j > from);
    if (!/\p{L}/u.test(stretch)) {
      // connectors and notes without a syllable, on their own: a run of connectors with a hyphen
      // leads on, the others leave things as they are (fro - - her, fro- _ her)
      if (/^[-_]*-[-_]*$/.test(stretch)) continuing = true;
      result.text += stretch;
    } else if (escaped || stretch.includes('-') || continuing) {
      if (inRange && !escaped && !continuing) result.kept++;
      // a run of connectors at the end leads on where it has a hyphen (fro-_ her)
      continuing = /-[-_]*$/.test(stretch);
      result.text += stretch;
    } else if (!inRange) {
      continuing = false;
      result.text += stretch;
    } else {
      // an underscore or asterisk ends a syllable, and with it the word
      result.text += stretch.replace(wordPattern, (word, offset) => {
        // French looks at the next word: no punctuation, line break, underscore or asterisk between
        const end = i + offset + word.length;
        const next = language.rules ? followingWord.exec(text.slice(end, end + 60)) : null;
        const divided = hyphenateWord(word, p, language, next ? next[1] : '');
        if (divided === word) result.whole++;
        else result.divided++;
        return divided;
      });
      continuing = false;
    }
    i = j;
  }
  return result;
} // hyphenateLyricsText()

const loaded = new Map(); // language code -> Promise of its patterns

/**
 * The patterns of a language, fetched and read when they are first asked for.
 * @param {string} code a key of `languages`
 * @returns {Promise<Object>} as parsePatterns() returns them
 */
export function loadPatterns(code) {
  if (!languages[code]) return Promise.reject(new Error('No hyphenation patterns for ' + code));
  if (!loaded.has(code)) {
    const text = (file) =>
      fetch(new URL('../deps/hyphenation/' + file, import.meta.url)).then((response) => {
        if (!response.ok) throw new Error(response.status + ' ' + response.statusText);
        return response.text();
      });
    const language = languages[code];
    const promise = Promise.all([text(language.file), language.exceptions ? text(language.exceptions) : null]).then(
      ([tex, exceptionsTex]) => parsePatterns(tex, exceptionsTex, language.setAside || null)
    );
    promise.catch(() => loaded.delete(code)); // so that a later click tries again
    loaded.set(code, promise);
  }
  return loaded.get(code);
} // loadPatterns()

// The small words of each language on offer, by which detectLanguage() tells them apart: articles,
// pronouns, prepositions, conjunctions, and those that end in an apostrophe (l', d', qu'; written
// with it here, since what FOLLOWS an apostrophe is another matter: wer's, it's, don't). Sung text
// is full of them. The Latin list holds the small words of liturgical texts as well.
const smallWords = {
  en:
    'the and of to a in is that it i you he she we they my thy thee thou his her our your me him us for with on ' +
    'at by from not no be are was were have has had will shall do did all but so as this what when where who ' +
    'how if then there o oh',
  fr:
    'le la les un une des et de du au aux je tu il elle nous vous ils ne pas que qui dans pour sur est mon ma ' +
    'mes ton ta tes son sa ses ce cette ces où si mais ou en y se me te à ô plus comme sans avec ' +
    "l' d' j' qu' n' s' m' t' c'",
  de:
    'der die das und ich du er sie es wir ihr nicht ein eine einen einem einer den dem des in im zu zum zur ' +
    'mit auf ist bin bist sind war mein dein sein mich mir dich dir sich ihn ihm so wie was wenn wo da doch ' +
    'nur noch auch von vom an am aus bei für o ach',
  it:
    'il lo la i gli le un una e è di a da in con su per che non mi ti si ci vi me te se ma o del della dei al ' +
    'alla nel nella io tu lui lei noi voi mio mia tuo tua suo sua più come quando dove qui là sì no ah ' +
    "l' d' dell' nell' ch' un' m' t' s' c' v'",
  la:
    'et in est non qui quae quod ad de cum te tu nos me se sed ut per ex ab pro si nec neque aut vel sunt es ' +
    'esse hic haec hoc ille eius ejus nobis tibi mihi meus tuus deus deo domine dominus gloria o tua tuam tuo ' +
    'tuum tui tuis mea meam meo meum mei meis noster nostra nostrum eum eam eos ei eis quam quem quo cuius ' +
    'super sicut usque enim autem ergo quia quoniam omnes omnis omnia a e',
};
let languagesOfWord = null; // Map from a small word to the languages that have it, made on first use

/**
 * Guesses the language of a lyrics text, among the languages on offer, from
 * its small words. A word counts for each language that has it, and the less
 * the more languages share it (la, in, me). A guess is made only if some word
 * speaks for it and no other language comes close: a line or two of text are
 * needed as a rule, and a wrong guess is rarer than none.
 * @param {string} text plain text, or lyrics in the syntax of
 * lyrics.parseLyricsText(): hyphens, underscores, asterisks and braces are
 * looked through
 * @returns {string} a key of `languages`, or '' for no guess
 */
export function detectLanguage(text) {
  if (!languagesOfWord) {
    languagesOfWord = new Map();
    for (const code of Object.keys(smallWords)) {
      if (!languages[code]) continue;
      for (const word of smallWords[code].split(' ')) {
        if (!languagesOfWord.has(word)) languagesOfWord.set(word, []);
        languagesOfWord.get(word).push(code);
      }
    }
  }
  const scores = {};
  // syllables are joined again (wun-der-schö-nen); an apostrophe ends a word and stays with it
  // (l'amour: l', amour), and a word that is not listed with it is looked up without (hab', ein')
  const words = String(text || '').normalize('NFC').toLowerCase().replace(/-/g, '').match(wordWithApostrophe) || [];
  for (let word of words) {
    word = word.replace(otherApostrophes, "'");
    if (word.endsWith("'") && !languagesOfWord.has(word)) word = word.slice(0, -1);
    const codes = languagesOfWord.get(word);
    if (codes) for (const code of codes) scores[code] = (scores[code] || 0) + 1 / codes.length;
  }
  const ranked = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
  if (ranked.length === 0 || scores[ranked[0]] < 1) return '';
  if (ranked.length > 1 && scores[ranked[0]] < 1.25 * scores[ranked[1]]) return '';
  return ranked[0];
} // detectLanguage()

/**
 * The language on offer that a language tag names, or ''.
 * @param {string} tag as in xml:lang: de, de-AT, la, lat, ...
 * @returns {string} a key of `languages`
 */
export function languageForTag(tag) {
  const primary = String(tag || '')
    .trim()
    .toLowerCase()
    .split(/[-_]/)[0];
  // ISO 639-2, as older encodings have it
  const threeLetter = { eng: 'en', fra: 'fr', fre: 'fr', deu: 'de', ger: 'de', ita: 'it', lat: 'la' };
  const code = threeLetter[primary] || primary;
  return languages[code] ? code : '';
} // languageForTag()
