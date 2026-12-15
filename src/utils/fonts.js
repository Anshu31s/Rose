// Loads subset fonts (Option B) or falls back to system fonts (Option A).
// Next.js port: no import.meta.glob — manifest lives in src/fonts/manifest.json.
// When manifest is [] we just use system fonts (Windows/Mac cover most scripts).
import manifest from '../fonts/manifest.json';

const FALLBACK =
  '"Nirmala UI","Noto Sans","Segoe UI","Yu Gothic","Malgun Gothic","Microsoft YaHei","Leelawadee UI",serif';

export async function loadFonts() {
  const stacks = Object.fromEntries([
    "latin", "greek", "devanagari", "bengali", "jp", "kr", "sc", "tc",
    "arabic", "thai", "hebrew", "tamil", "telugu", "gujarati", "kannada",
    "malayalam", "gurmukhi", "oriya", "urdu", "sinhala", "khmer", "armenian",
    "georgian", "ethiopic", "lao", "myanmar",
  ].map((key) => [key, FALLBACK]));
  stacks.latin = 'Georgia, "Times New Roman", ' + FALLBACK;
  if (!manifest || manifest.length === 0) return stacks;
  for (const key in stacks) stacks[key] = [];
  // Option B: manifest entries { family, key, file } with .woff2 next to manifest.
  // Files are served from /fonts/ (copy src/fonts/*.woff2 into public/fonts/).
  await Promise.all(
    manifest.map(async (m) => {
      (stacks[m.key] = stacks[m.key] || []).push(m.family);
      try {
        const face = new FontFace(m.family, `url(/fonts/${m.file})`, {
          weight: '600',
          style: 'normal',
        });
        await face.load();
        document.fonts.add(face);
      } catch (e) {
        console.warn('font failed', m.family, e);
      }
    })
  );
  for (const k in stacks) {
    stacks[k] = [...stacks[k].sort().map((f) => `"${f}"`), FALLBACK].join(',');
  }
  return stacks;
}
