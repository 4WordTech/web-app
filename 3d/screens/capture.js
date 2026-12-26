// Captures the app screens used as 3D textures.
// Needs playwright-core and Chrome: npx -y -p playwright-core node 3d/screens/capture.js
const { chromium } = require("playwright-core");
const path = require("path");
const { pathToFileURL } = require("url");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const open = async (file, width, height) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(pathToFileURL(path.join(__dirname, file)).href, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    return page;
  };
  const screens = await open("screens.html", 1700, 1000);
  for (const id of ["pay", "care", "book", "done", "code"])
    await screens.locator(`#${id}`).screenshot({ path: path.join(__dirname, `${id}.png`) });
  await browser.close();
})();
