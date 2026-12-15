# Love Words Flower — Next.js port

A peony-rose made only of sentences that mean “I love you”, in 117 languages, each in its
own script. ~22,000 sentences gather out of the dark, form a bud, rise on a growing stem
and open layer by layer into a full bloom above a black mirror. There is no flower model:
every petal, leaf and the stem are sentences.

Ported from the Vite + React Three Fiber original to **Next.js (App Router)**.

## How to run it

1. Install Node.js 20.9+ from nodejs.org.
2. In a terminal inside this folder:
   ```bash
   npm install
   npm run dev
   ```
   and open the localhost link.
3. Fonts — Option A (default, easiest): `src/fonts/manifest.json` contains `[]`.
   The flower uses the fonts already on your computer.
4. The camera shows “I Love You” at 18 seconds, then moves to “मैं तुमसे प्यार करता हूँ” at 23 seconds.
   After 34 seconds, you can **drag to orbit** and **scroll to zoom** into the
   petals and read every sentence. Press **R** to replay.
   `?seek=18&pause` freezes any moment. `?view=radius,az,el,ty` sets the camera.

## Option B: exact fonts

```bash
mkdir fontsrc
cd fontsrc
npm pack @fontsource/cormorant-garamond @fontsource/noto-serif @fontsource/noto-serif-devanagari @fontsource/noto-serif-bengali @fontsource/noto-serif-jp @fontsource/noto-serif-kr @fontsource/noto-serif-sc @fontsource/noto-serif-tc @fontsource/noto-naskh-arabic @fontsource/noto-serif-thai @fontsource/noto-serif-hebrew @fontsource/noto-serif-tamil @fontsource/noto-serif-telugu @fontsource/noto-serif-gujarati @fontsource/noto-serif-kannada @fontsource/noto-serif-malayalam @fontsource/noto-serif-gurmukhi @fontsource/noto-serif-oriya @fontsource/noto-nastaliq-urdu @fontsource/noto-serif-sinhala @fontsource/noto-serif-khmer @fontsource/noto-serif-armenian @fontsource/noto-serif-georgian @fontsource/noto-serif-ethiopic @fontsource/noto-serif-lao @fontsource/noto-serif-myanmar
# Windows PowerShell:
# Get-ChildItem *.tgz | % { $d = $_.Name -replace '.tgz$',''; mkdir $d; tar -xzf $_.Name -C $d }
# Mac / Linux: for f in *.tgz; do d="${f%.tgz}"; mkdir "$d"; tar -xzf "$f" -C "$d"; done
cd ..
pip install fonttools brotli
python tools/build_fonts.py fontsrc
```

This writes subset `.woff2` files to `public/fonts/` and a manifest to
`src/fonts/manifest.json`. The app loads them via `FontFace` at runtime.

## Project structure (Next.js)

```
app/
  page.tsx      → client page, loads the flower with ssr:false
  layout.tsx    → title “The language of love”
  globals.css   → full-screen dark stage
src/
  components/
    FlowerApp.jsx        (was App.jsx: fonts → atlas → flower guides → Canvas)
    Experience.jsx       (scene, lights, fog, bloom + vignette, master timeline)
    TypographyFlower.jsx (all sentences: one instanced geometry, 2 draw calls)
    CameraController.jsx (scripted camera, then free orbit + zoom)
    ReflectiveFloor.jsx  (glossy black mirror + contact shadows)
    ParticleSystem.jsx   (warm dust)
  animations/growthTimeline.js
  shaders/wordShaders.js
  utils/
    fonts.js · textAtlas.js · petalCoordinates.js · typographyPlacement.js
    languageData.json
  fonts/manifest.json
public/fonts/  (subset .woff2 files with option B)
tools/build_fonts.py
```

## Easy things to change

- Add your own language: add a line to `src/utils/languageData.json`
  (with option B, rerun `build_fonts.py`).
- Glow colours: `vNeon` in `src/shaders/wordShaders.js`.
- Petal count/shape: the `NP` loop in `src/utils/petalCoordinates.js`.
- Density: `density` in `src/components/FlowerApp.jsx` (phones use 0.6 automatically).
- Timing/camera: `src/animations/growthTimeline.js`. Mirror: `ReflectiveFloor.jsx`.

Made with Claude + code. If you make your own version, tag Arpita Tech AI.
