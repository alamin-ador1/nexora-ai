// Copies the JS-rendered plan cards and plan guide into index.html as static HTML,
// so search engines and link previews see the prices. Run after changing `plans`:
//   node tools/prerender.js
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const file = path.join(__dirname, "..", "index.html");
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.route(/^https?:/, r => r.abort());
  await p.goto("file://" + file);
  await p.evaluate(() => document.querySelectorAll("[data-clone]").forEach(e => e.remove()));
  const out = await p.evaluate(() => ({ plans: document.getElementById("plans").innerHTML, plans2: document.getElementById("plans2").innerHTML }));
  await b.close();
  let s = fs.readFileSync(file, "utf8");
  for (const k of ["plans", "plans2"]) {
    const re = new RegExp(`<!--${k}-->[\\s\\S]*?<!--/${k}-->`);
    if (!re.test(s)) throw new Error("marker missing: " + k);
    s = s.replace(re, () => `<!--${k}-->${out[k].replace(/<!--\/?\w+-->/g, "")}<!--/${k}-->`);
  }
  fs.writeFileSync(file, s);
  console.log("prerendered plans");
})();
