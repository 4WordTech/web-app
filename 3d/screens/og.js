// Draws the social share image from the live hero drawing. Start the site first, then:
// npx -y -p playwright-core node 3d/screens/og.js [http://localhost:3000]
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await p.goto(process.argv[2] || "http://localhost:3000");
  const svg = await p.locator("main svg[role=img]").first().evaluate((e) => e.outerHTML);
  const logo = fs.readFileSync(path.join(__dirname, "../../public/brand/logo-wordmark-ink.svg"), "utf8").replace(/<\?xml.*?\?>/, "");
  const card = await b.newPage({ viewport: { width: 1200, height: 630 } }); // fresh page: the site's CSP blocks web fonts
  await card.setContent(`<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&display=swap" rel="stylesheet">
<style>*{margin:0}body{background:#fcfbf8;color:#16130f;font-family:"Host Grotesk";width:1200px;height:630px;position:relative;overflow:hidden}
.l{position:absolute;left:56px;top:48px}.l svg{height:56px;width:auto}h1{position:absolute;left:64px;top:216px;font-weight:500;font-size:78px;line-height:1.04;letter-spacing:-.035em}
p{position:absolute;left:66px;top:408px;width:470px;font-size:26px;line-height:1.45;color:#69645a}.s{position:absolute;right:56px;top:34px}.s svg{height:566px;width:auto;overflow:visible}</style>
<div class="l">${logo}</div><h1>Software, built<br>layer by layer.</h1><p>Websites, apps, cloud and AI, designed, built and run by one studio.</p><div class="s">${svg}</div>`, { waitUntil: "networkidle" });
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: path.join(__dirname, "../../src/app/opengraph-image.png") });
  await b.close();
})();
