/* Checks the site before it is published. Exits with an error if anything is broken.
   1. HTML that browsers would have to guess at (unclosed tags, repeated ids, bad attributes)
   2. Script errors and missing files when each page opens in Chrome
   3. Links between the site's own pages, including #sections, and image files
   4. Entries in the data files (dates, times, categories, web addresses) */
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HtmlValidate } from "html-validate";
import { openPages, PAGES, ROOT } from "./browser.mjs";
import { checkData } from "./check-data.mjs";

const config = JSON.parse(await readFile(new URL("./config.json", import.meta.url), "utf8"));
const problems = [];
const report = (file, message, line) => problems.push({ file, message, line });

const validator = new HtmlValidate({
  root: true,
  extends: ["html-validate:standard"],
  rules: config.htmlRules
});
for (const name of PAGES) {
  const { results } = await validator.validateFile(join(ROOT, name));
  for (const r of results) for (const m of r.messages) if (m.severity === 2) report(name, m.message + " (" + m.ruleId + ")", m.line);
}

const pages = await openPages();

function checkLocal(from, link, what) {
  const [path, hash] = link.split("#");
  const target = decodeURIComponent(path.split("?")[0]).replace(/^\.?\//, "") || (path ? "index.html" : from);
  if (!existsSync(join(ROOT, target))) return report(from, what + " points to a file that isn't in the site: " + link);
  if (!hash || !pages[target]) return;
  const known = pages[target].ids.includes(decodeURIComponent(hash)) || (config.scriptHashes[target] || []).includes(hash);
  if (!known) report(from, what + " points to a section that isn't on " + target + ": #" + hash);
}

for (const [name, page] of Object.entries(pages)) {
  page.errors.forEach(e => report(name, e));
  page.repeatedIds.forEach(id => report(name, 'More than one element has the id "' + id + '" once the page has loaded'));
  for (const { href, text } of page.links) {
    const label = 'Link "' + text + '"';
    if (!href) report(name, label + " has no address");
    else if (/^(mailto|tel):/.test(href)) continue;
    else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(href)) {
      if (!URL.canParse(href, "https://example.org") || !/^(https?:)?\/\//i.test(href)) report(name, label + " has a bad address: " + href);
    } else checkLocal(name, href, label);
  }
  for (const { src, alt } of page.images) {
    if (!src) report(name, "An image has no file");
    else if (!/^(https?:|data:)/.test(src)) checkLocal(name, src, "Image");
    if (alt === null) report(name, "Image " + src + " has no alt text");
  }
}

checkData(pages, report);

const seen = new Set();
for (const p of problems) {
  const text = p.file + (p.line ? ":" + p.line : "") + "  " + p.message;
  if (seen.has(text)) continue;
  seen.add(text);
  console.log(text);
  if (process.env.GITHUB_ACTIONS) {
    const clean = p.message.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
    console.log("::error file=" + p.file + (p.line ? ",line=" + p.line : "") + "::" + clean);
  }
}
console.log(seen.size ? "\n" + seen.size + " problem(s) found." : PAGES.length + " pages checked, no problems found.");
process.exitCode = seen.size ? 1 : 0;
