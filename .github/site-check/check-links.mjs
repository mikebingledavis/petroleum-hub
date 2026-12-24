/* Checks the links to other websites. Slow, and other sites can be down or block robots, so this runs
   once a month and on pull requests, separately from check-site.mjs.
   "Broken" means the page or the website is gone (404, 410 or no such address).
   Anything else, such as 403 or a timeout, is listed as "couldn't check" and never fails the run.
   With --warn, broken links are reported without failing. */
import { appendFile } from "node:fs/promises";
import { openPages } from "./browser.mjs";

const WARN_ONLY = process.argv.includes("--warn");
/* "Add to Google Calendar" links, which the pages build themselves. */
const SKIP = [/^https:\/\/calendar\.google\.com\/calendar\/render/];
/* Says plainly what it is; some sites refuse robots, and that is their choice. */
const AGENT = "Mozilla/5.0 (compatible; site-link-check/1.0)";
const GONE = new Set([404, 410]);
const wait = ms => new Promise(ok => setTimeout(ok, ms));

const links = new Map();
for (const [name, page] of Object.entries(await openPages())) {
  for (const { href, text, past } of page.links) {
    /* Organizers often take pages down once an event is over. */
    if (past || !/^https?:\/\//.test(href || "") || SKIP.some(s => s.test(href))) continue;
    const url = href.split("#")[0];
    if (!links.has(url)) links.set(url, { url, text, pages: new Set() });
    links.get(url).pages.add(name);
  }
}

async function visit(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(25000),
      headers: { "user-agent": AGENT, accept: "text/html,application/xhtml+xml,*/*;q=0.8", "accept-language": "en-US,en;q=0.8" }
    });
    await res.body?.cancel();
    return { ok: res.ok, gone: GONE.has(res.status), why: "HTTP " + res.status };
  } catch (e) {
    const code = e.cause?.code || e.name;
    return { ok: false, gone: code === "ENOTFOUND", why: code === "ENOTFOUND" ? "no such website" : code };
  }
}

/* One request at a time to each website, up to 12 websites at once. */
const byHost = Map.groupBy(links.values(), l => new URL(l.url).host);
const queue = [...byHost.values()];
async function worker() {
  for (let group; (group = queue.pop());) {
    for (const link of group) {
      link.result = await visit(link.url);
      if (!link.result.ok) { await wait(3000); link.result = await visit(link.url); }
      await wait(400);
    }
  }
}
await Promise.all(Array.from({ length: 12 }, worker));

const all = [...links.values()];
const broken = all.filter(l => l.result.gone);
const unsure = all.filter(l => !l.result.ok && !l.result.gone);
const row = l => "- " + l.url + " (" + l.result.why + ") on " + [...l.pages].join(", ") + ': "' + l.text + '"';
const summary = [
  "## Links to other websites", "",
  all.length + " checked, " + broken.length + " broken, " + unsure.length + " couldn't be checked.", "",
  ...(broken.length ? ["### Broken", ...broken.map(row), ""] : []),
  ...(unsure.length ? ["### Couldn't check (open these yourself if in doubt)", ...unsure.map(row), ""] : [])
].join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
if (broken.length && process.env.GITHUB_ACTIONS) {
  console.log("::" + (WARN_ONLY ? "warning" : "error") + "::" + broken.length + " broken link(s). See the run summary for the list.");
}
process.exitCode = broken.length && !WARN_ONLY ? 1 : 0;
