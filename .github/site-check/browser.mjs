/* Serves the site folder locally and opens its pages in Chrome.
   Requests to other sites are answered with empty stand-ins, so results don't depend on
   the news feed, Google Fonts or the network. */
import { createServer } from "node:http";
import { existsSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const PAGES = readdirSync(ROOT).filter(f => f.endsWith(".html")).sort();

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".ico": "image/x-icon"
};

function chromePath() {
  const found = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
  ].find(p => p && existsSync(p));
  if (!found) throw new Error("Chrome not found. Set CHROME_PATH to the Chrome program file.");
  return found;
}

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const file = normalize(join(ROOT, path === "/" ? "index.html" : path));
      if (!file.startsWith(ROOT + sep)) throw new Error("outside the site");
      const body = await readFile(file);
      res.writeHead(200, { "content-type": TYPES[extname(file).toLowerCase()] || "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404).end("Not found");
    }
  });
  return new Promise(ok => server.listen(0, "127.0.0.1", () => ok(server)));
}

function standIn(request) {
  const headers = { "access-control-allow-origin": "*" };
  if (request.resourceType() === "stylesheet") return { status: 200, headers, contentType: "text/css", body: "" };
  if (["fetch", "xhr"].includes(request.resourceType())) return { status: 200, headers, contentType: "application/json", body: "{}" };
  return { status: 204, headers };
}

/* Opens every page and returns, for each: script errors, missing files, element ids, links, images and data. */
export async function openPages() {
  const server = await startServer();
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
  const results = {};
  try {
    for (const name of PAGES) {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push("Script error: " + (e.stack || e.message || String(e)).split("\n").slice(0, 2).join(" ").replaceAll(origin + "/", "")));
      page.on("console", m => {
        /* Missing files are reported below, with their name. */
        if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) errors.push("Console error: " + m.text());
      });
      page.on("response", r => {
        if (r.url().startsWith(origin) && r.status() >= 400 && !r.url().endsWith("/favicon.ico")) errors.push("Missing file: " + r.url().slice(origin.length + 1));
      });
      await page.setRequestInterception(true);
      page.on("request", r => (/^(data|blob):/.test(r.url()) || r.url().startsWith(origin) ? r.continue() : r.respond(standIn(r))));
      await page.goto(origin + "/" + name, { waitUntil: "load" });
      await new Promise(ok => setTimeout(ok, 300));
      const found = await page.evaluate(() => {
        const ids = [...document.querySelectorAll("[id]")].map(e => e.id);
        return {
          ids,
          repeatedIds: [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))],
          links: [...document.querySelectorAll("a")].map(a => ({ href: a.getAttribute("href"), text: a.textContent.replace(/\s+/g, " ").trim().slice(0, 60), past: !!a.closest(".ev.past") })),
          images: [...document.querySelectorAll("img")].map(i => ({ src: i.getAttribute("src"), alt: i.getAttribute("alt") })),
          calendars: window.GEO_DATA || window.CYBER_DATA || null,
          paleo: window.PALEO || null
        };
      });
      results[name] = { errors, ...found };
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  return results;
}
