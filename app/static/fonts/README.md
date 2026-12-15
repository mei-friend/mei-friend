# Fonts

## Music fonts

SMuFL music fonts that Verovio no longer bundles. From the Verovio release that introduced runtime font
registration (`toolkit.registerMusicFont()`), only Leipzig and Bravura come with the toolkit; mei-friend registers
the fonts below from here when one is selected. The PDF export uses the same files.

| Font                         | Source                                                                                                            | Licence                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Gootville 1.3                | [Verovio `fonts/Gootville`](https://github.com/rism-digital/verovio/tree/develop/fonts/Gootville) (glyph subset)  | SIL OFL 1.1, [OFL.txt](Gootville/OFL.txt)     |
| Leland 0.80                  | [Verovio `fonts/Leland`](https://github.com/rism-digital/verovio/tree/develop/fonts/Leland) (glyph subset)        | SIL OFL 1.1, [LICENSE.txt](Leland/LICENSE.txt) |
| Petaluma 1.1                 | [steinbergmedia/petaluma](https://github.com/steinbergmedia/petaluma/tree/master/redist)                          | SIL OFL 1.1, [OFL.txt](Petaluma/OFL.txt)      |

Each folder holds the font (`.otf`) and its SMuFL metadata (`<name>_metadata.json`), which `registerMusicFont()`
requires. Gootville and Leland are the subsets Verovio rendered with before the change, so the engraving looks the
same as with earlier toolkit versions.

## Text fonts

Fonts for text in the notation (headers, lyrics, tempo, directives), in [text/](text/). They are offered through
Verovio's `fontText` option with Verovio 6.5.0 or later, which bundles Tinos only; mei-friend registers the fonts
below with `toolkit.registerTextFont()` when one is selected, and fetches them on first use only. The notation
panel, the PDF export and the SVG download use the same files. The files are unmodified.

| Font                  | Source                                                                                                       | Licence                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Edwin 0.54            | [MuseScoreFonts/Edwin](https://github.com/MuseScoreFonts/Edwin)                                              | SIL OFL 1.1, [LICENSE.txt](text/Edwin/LICENSE.txt)       |
| Arimo                 | [googlefonts/Arimo `fonts/ttf`](https://github.com/googlefonts/Arimo/tree/main/fonts/ttf)                    | SIL OFL 1.1, [OFL.txt](text/Arimo/OFL.txt)               |
| Libertinus Serif      | [google/fonts `ofl/libertinusserif`](https://github.com/google/fonts/tree/main/ofl/libertinusserif)          | SIL OFL 1.1, [OFL.txt](text/LibertinusSerif/OFL.txt)     |
| Petaluma Script 1.1   | [steinbergmedia/petaluma](https://github.com/steinbergmedia/petaluma/tree/master/redist)                     | SIL OFL 1.1, [OFL.txt](text/PetalumaScript/OFL.txt)      |

Arimo is metric-compatible with Arial, which is proprietary and cannot be offered. Petaluma Script has a single
style; bold and italic fall back to it. Verovio registers static fonts only (no variable fonts). To add a font,
put its files here and list them in `textFonts` (`lib/defaults.js`) and `textFontList` (`lib/verovio-worker.js`).
