// Captures the project screens in the site's quiet palette, into public/screens.
// Needs playwright-core and Chrome, like capture.js. Convert to webp with 3d/prints.py.
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
const map = { "#0047AB": "#16130f", "#0B1220": "#16130f", "#667085": "#6b665c", "#F1F5F9": "#f0eee8", "#e4e9f1": "#e6e2d9", "#d8e0eb": "#e0dcd2", "#dbe2ec": "#ddd8cd", "#d5deec": "#e3dfd6", "#eaf1fc": "#e6eafd", "#a8b3c7": "#b5afa3", "#cfe0fb": "#3b3a55", "#a9b3c2": "#aaa498", "#e3f3ea": "#deecdb", "#11603a": "#2f5230", "#fdf0d5": "#fbeac2" };
(async () => {
  let html = fs.readFileSync(path.join(__dirname, "screens.html"), "utf8");
  for (const [a, b] of Object.entries(map)) html = html.replaceAll(a, b);
  html = html.replaceAll("Sora", "Host Grotesk").replaceAll("Inter", "Host Grotesk").replace("Host+Grotesk", "Host Grotesk")
    .replace(/family=[^"]*display=swap/, "family=Host+Grotesk:wght@400;500;600&display=swap")
    .replace("</style>", `h1,h2,.d{font-weight:500}.bars i.k{background:#aab7f6}#pay aside{background:#f7f5f0;color:#16130f;border-right:1px solid #e6e2d9}#pay aside p{color:#6b665c}#pay aside p.on{background:#dfe5fd;color:#16130f}
.ap.k{background:#cdd6fb;color:#16130f}.ap.n{background:#dcecd9;color:#16130f}.ap.n small{color:#3d4f3c}.btn,.ap,.ok,.slot div,.day div,.big{border-radius:6px!important}#done{background:#cdd6fb!important;color:#16130f!important}</style>`);
  const b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 } });
  await p.setContent(html, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const out = path.join(__dirname, "../renders/quiet");
  fs.mkdirSync(out, { recursive: true });
  for (const id of ["pay", "care", "book", "done"]) await p.locator(`#${id}`).screenshot({ path: path.join(out, `${id}.png`) });
  await b.close();
})();
