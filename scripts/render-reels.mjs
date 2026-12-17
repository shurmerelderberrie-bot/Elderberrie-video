// Renders every composition in the "Reels" folder to social/reels/new/.
//
//   node scripts/render-reels.mjs                 render all reels
//   node scripts/render-reels.mjs pun-cards ...   render only these ids
//   node scripts/render-reels.mjs --stills DIR    one contact image per
//                                                 scene instead, for checking
//
// Set BROWSER to a Chrome binary to skip Remotion's own download.
import { bundle } from "@remotion/bundler";
import {
  getCompositions,
  renderMedia,
  renderStill,
} from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const stillsAt = args.indexOf("--stills");
const stillsDir = stillsAt >= 0 ? args[stillsAt + 1] : null;
const only = args.filter(
  (a, i) => !a.startsWith("--") && (stillsAt < 0 || i !== stillsAt + 1),
);

const browserExecutable = process.env.BROWSER || null;
const outDir = path.resolve("social/reels/new");
fs.mkdirSync(outDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const all = await getCompositions(serveUrl, { browserExecutable });
// Reel ids, read from src/Reels/reels.ts
const spec = fs.readFileSync(path.resolve("src/Reels/reels.ts"), "utf8");
const REEL_IDS = [
  ...spec.matchAll(/^\s+id: "([a-z0-9-]+)"|spotlight\("([a-z0-9-]+)"/gm),
].map((m) => m[1] ?? m[2]);
const reels = all.filter(
  (c) => REEL_IDS.includes(c.id) && (only.length === 0 || only.includes(c.id)),
);

for (const comp of reels) {
  if (stillsDir) {
    fs.mkdirSync(stillsDir, { recursive: true });
    const n = 6;
    for (let i = 0; i < n; i++) {
      const frame = Math.round(((i + 0.6) / n) * (comp.durationInFrames - 1));
      await renderStill({
        composition: comp,
        serveUrl,
        output: path.join(stillsDir, `${comp.id}-${i}.png`),
        frame,
        scale: 0.3,
        browserExecutable,
      });
    }
    console.log("stills", comp.id);
    continue;
  }
  const output = path.join(outDir, `${comp.id}.mp4`);
  const started = Date.now();
  await renderMedia({
    composition: comp,
    serveUrl,
    codec: "h264",
    pixelFormat: "yuv420p",
    crf: 20,
    outputLocation: output,
    browserExecutable,
    concurrency: 4,
  });
  console.log(
    `${comp.id}.mp4`,
    `${(comp.durationInFrames / 30).toFixed(1)}s`,
    `rendered in ${Math.round((Date.now() - started) / 1000)}s`,
  );
}
