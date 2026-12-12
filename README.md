# Basic for Safelight

The Develop **Basic** panel: Exposure, Contrast, Highlights, Shadows, Whites,
Blacks, Texture, Clarity, Dehaze, Vibrance and Saturation, with Auto Tone.

- **Auto** sets Exposure, Whites and Blacks from the photo's histogram, and
  pulls Highlights or Shadows back when they clip, as one Undo step. It
  leaves Contrast alone. It waits for the photo's first rendered frame.
- **Exposure** runs from −5 to +5 stops in tenths; every other slider from
  −100 to 100. Double-click a slider to put it back.
- **Highlight Detail** under Highlights and **Shadow Detail** under Shadows
  add or soften fine detail in the bright and dark bands. They are off by
  default; turn them on in Preferences ▸ Basic. Each is labelled **Detail**
  so its row fits the label column; Preferences ▸ Basic can show the full
  names instead, which may wrap.
- Masks get relative Exposure, Contrast, Highlights, Shadows, Whites, Blacks,
  Vibrance and Saturation of their own.

Right-click the panel's header and choose **Reset to defaults** to put every
slider back as one step.

Until Safelight 3.2.0 this panel was built in. It keeps the built-in panel's
id (`core.basic`), so layouts saved before then keep it where it was, and
photos keep their adjustments. Safelight 3.2.0 carried the detail sliders'
Interface preference over to Preferences ▸ Basic. While the extension is off
or uninstalled, photos show without Basic's adjustments; Develop says so for
photos that had them. The default highlight roll-off and the camera match's
shadows lift are part of Basic's tone too, so they go with it. Masks' own
tone keeps rendering either way.

## Languages

From 3.2.0, on Safelight 3.2.11 or newer, the panel and Preferences ▸ Basic follow Safelight's language: English, French, German, Simplified Chinese and Traditional Chinese. The translations are in `locales/`, keyed by the English text. Undo's step names stay in English, because they are saved with the edit.

## Resting blocks

From 3.1.0, on Safelight 3.2.1 or newer, the live view leaves a block of Basic out of the develop shader while its sliders are at 0, so an untouched slider group costs no drawing time: Whites, Blacks & Contrast and Dehaze, Clarity & Texture on every line, and on lines 2 and 3 Highlight & Shadow Detail and Vibrance & Saturation too (line 1 runs those two at 0, and they clip). The tone block never rests: at 0 it still applies the default highlight roll-off and the camera match's shadows lift. The picture is the same either way, and thumbnails and exports always run every block.

## Release lines

A release's major version is its line, the process version its stage text was
written for. Line 1 carries process version 1's text; lines 2 and 3 carry
version 2's (Basic has no version 3 text).

## Development

```bash
npm install
npm run typecheck
npm run build    # dist/index.js, the file Safelight loads
npm test         # vitest; the bundle checks read dist/, so build first
npm run check    # all three, in that order
```

`test/basic.test.tsx` pins each line's stage text with the same hashes as
Safelight's own copy (`src/rendering/webgl/essential-stages.test.ts` in the
app). Change both together.
