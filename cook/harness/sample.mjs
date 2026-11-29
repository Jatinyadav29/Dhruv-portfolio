// usage: node sample.mjs img x y [img x y ...]  -> prints rgb at points (5x5 avg)
import { createRequire } from "node:module"; import { readFileSync } from "node:fs";
const require = createRequire("/private/tmp/claude-502/-Users-omen-Desktop-Programing-Sheryians-3-0-Portfolios/ceb3ea2f-fcae-4a02-8c56-551ef23b1826/scratchpad/pw/");
const { chromium } = require("playwright");
const a = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage();
for (let i = 0; i < a.length; i += 3) {
  const src = "data:image/" + (a[i].endsWith("png") ? "png" : "jpeg") + ";base64," + readFileSync(a[i]).toString("base64");
  const v = await p.evaluate(async ([src, x, y]) => { const im = new Image(); im.src = src; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d"); g.drawImage(im, 0, 0); const d = g.getImageData(x - 2, y - 2, 5, 5).data; let s = [0, 0, 0]; for (let k = 0; k < d.length; k += 4) { s[0] += d[k]; s[1] += d[k + 1]; s[2] += d[k + 2]; } return s.map((q) => Math.round(q / 25)); }, [src, +a[i + 1], +a[i + 2]]);
  console.log(a[i].split("/").slice(-2).join("/"), a[i + 1], a[i + 2], "rgb(" + v + ")");
}
await b.close();
