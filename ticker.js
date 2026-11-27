/* Hub news ticker.
   Shows recent headlines for one topic in a thin scrolling bar under the site's top bar.
   Headlines come from the "Hub news feeds" page on rockymountaingeologist.com
   (https://rockymountaingeologist.com/hub-news/), which pulls Google News searches with
   WordPress RSS blocks. Edit that page to change a topic's search.

   Use:  <script src="ticker.js" data-topic="paleo" data-label="Paleo news" data-accent="#d0784e" defer></script>
   Topics: geology | paleo | landman | cyber | petroleum (any group with id "news-<topic>" on that page) */
(function () {
  "use strict";
  var me = document.currentScript;
  if (!me) return;
  var TOPIC = me.getAttribute("data-topic") || "geology";
  var LABEL = me.getAttribute("data-label") || "Latest news";
  var ACCENT = me.getAttribute("data-accent") || "#e0a63a";
  var API = "https://public-api.wordpress.com/wp/v2/sites/194026445/pages/438?_fields=content,modified";
  var SOURCE_PAGE = "https://rockymountaingeologist.com/hub-news/";
  var CACHE_KEY = "rmg-news-v3";
  var CACHE_MS = 30 * 60 * 1000;
  var MAX_ITEMS = 10;

  function store(get, val) {
    try {
      if (get) return JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      localStorage.setItem(CACHE_KEY, JSON.stringify(val));
    } catch (e) { return null; }
  }

  function decode(s) {
    var t = document.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }

  /* Parse the rendered page into { geology:[...], paleo:[...], ... }. */
  function parse(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var out = {};
    Array.prototype.map.call(doc.querySelectorAll('[id^="news-"]'), function (el) {
      return el.id.slice(5);
    }).forEach(function (topic) {
      var box = doc.getElementById("news-" + topic);
      var items = [];
      if (box) {
        box.querySelectorAll(".wp-block-rss__item").forEach(function (li) {
          var a = li.querySelector(".wp-block-rss__item-title a");
          if (!a) return;
          var full = decode(a.textContent || "").trim();
          var title = full, src = "";
          var m = full.match(/^(.{20,})\s[–—-]\s([^–—]{2,80})$/);
          if (m) { title = m[1].trim(); src = m[2].trim(); }
          var time = li.querySelector("time");
          items.push({
            t: title,
            s: src,
            u: a.getAttribute("href"),
            d: time ? (time.getAttribute("datetime") || "") : ""
          });
        });
      }
      items.sort(function (x, y) { return (y.d || "").localeCompare(x.d || ""); });
      out[topic] = items.slice(0, MAX_ITEMS);
    });
    return out;
  }

  function ago(iso) {
    if (!iso) return "";
    var then = Date.parse(iso);
    if (isNaN(then)) return "";
    var h = Math.round((Date.now() - then) / 3600000);
    if (h < 1) return "just now";
    if (h < 24) return h + "h ago";
    var d = Math.round(h / 24);
    return d === 1 ? "yesterday" : d + " days ago";
  }

  /* ---------- styles (scoped to .rmg-ticker) ---------- */
  var css =
    ".rmg-ticker{--tk-accent:" + ACCENT + ";position:relative;display:flex;align-items:stretch;gap:0;background:#16181b;color:#ece7dc;" +
    "border-bottom:1px solid #2a2e33;font:500 13px/1.3 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;min-height:38px;overflow:hidden}" +
    ".rmg-ticker *{box-sizing:border-box}" +
    ".rmg-ticker .tk-label{flex:none;display:flex;align-items:center;gap:8px;padding:0 14px;background:#0f1113;color:#ece7dc;" +
    "font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;border-right:1px solid #2a2e33;text-decoration:none}" +
    ".rmg-ticker .tk-dot{width:8px;height:8px;border-radius:50%;background:var(--tk-accent);box-shadow:0 0 0 3px rgba(255,255,255,.06)}" +
    ".rmg-ticker .tk-view{position:relative;flex:1;min-width:0;overflow:hidden;" +
    "-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%)}" +
    ".rmg-ticker .tk-track{display:flex;align-items:center;height:100%;width:max-content;animation:rmgtk var(--tk-dur,60s) linear infinite}" +
    ".rmg-ticker.paused .tk-track,.rmg-ticker:hover .tk-track,.rmg-ticker:focus-within .tk-track{animation-play-state:paused}" +
    "@keyframes rmgtk{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
    ".rmg-ticker .tk-item{display:inline-flex;align-items:baseline;gap:8px;padding:10px 22px 10px 0;white-space:nowrap;color:#ece7dc;text-decoration:none}" +
    ".rmg-ticker .tk-item::before{content:'';width:5px;height:5px;margin-right:4px;border-radius:1px;background:var(--tk-accent);transform:translateY(-2px) rotate(45deg);flex:none}" +
    ".rmg-ticker .tk-item:hover .tk-t,.rmg-ticker .tk-item:focus .tk-t{text-decoration:underline;text-underline-offset:3px}" +
    ".rmg-ticker .tk-item:focus{outline:2px solid var(--tk-accent);outline-offset:-2px}" +
    ".rmg-ticker .tk-s{color:#a9a296;font-weight:400}" +
    ".rmg-ticker .tk-btn{flex:none;border:0;border-left:1px solid #2a2e33;background:#0f1113;color:#ece7dc;padding:0 12px;cursor:pointer;" +
    "font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase}" +
    ".rmg-ticker .tk-btn:hover{color:var(--tk-accent)}" +
    ".rmg-ticker .tk-btn:focus-visible{outline:2px solid var(--tk-accent);outline-offset:-2px}" +
    ".rmg-ticker .tk-msg{padding:10px 14px;color:#a9a296;white-space:nowrap}" +
    ".rmg-ticker.static .tk-view{overflow-x:auto;-webkit-mask-image:none;mask-image:none}" +
    ".rmg-ticker.static .tk-track{animation:none}" +
    "@media (max-width:640px){.rmg-ticker .tk-label .tk-txt{display:none}.rmg-ticker .tk-label{padding:0 12px}}" +
    "@media (prefers-reduced-motion:reduce){.rmg-ticker .tk-track{animation:none}.rmg-ticker .tk-view{overflow-x:auto;-webkit-mask-image:none;mask-image:none}}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- build the bar ---------- */
  var bar = document.createElement("section");
  bar.className = "rmg-ticker";
  bar.setAttribute("aria-label", LABEL);
  bar.innerHTML =
    '<a class="tk-label" href="' + SOURCE_PAGE + '#news-' + TOPIC + '" target="_blank" rel="noopener" title="All recent headlines">' +
    '<span class="tk-dot" aria-hidden="true"></span><span class="tk-txt"></span></a>' +
    '<div class="tk-view"><div class="tk-track"><span class="tk-msg">Loading headlines…</span></div></div>' +
    '<button type="button" class="tk-btn" aria-pressed="false">Pause</button>';
  bar.querySelector(".tk-txt").textContent = LABEL;
  var track = bar.querySelector(".tk-track");
  var btn = bar.querySelector(".tk-btn");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { bar.classList.add("static"); btn.hidden = true; }

  btn.addEventListener("click", function () {
    var p = bar.classList.toggle("paused");
    btn.textContent = p ? "Play" : "Pause";
    btn.setAttribute("aria-pressed", p ? "true" : "false");
  });

  function mount() {
    var top = document.querySelector(".topbar");
    if (top && top.parentNode) top.parentNode.insertBefore(bar, top.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function render(items) {
    if (!items || !items.length) {
      track.innerHTML = '<span class="tk-msg">No new headlines right now. <a href="' + SOURCE_PAGE + '" style="color:inherit">See recent news</a>.</span>';
      btn.hidden = true;
      return;
    }
    var one = items.map(function (it) {
      var when = ago(it.d);
      return '<a class="tk-item" href="' + esc(it.u) + '" target="_blank" rel="noopener">' +
        '<span class="tk-t">' + esc(it.t) + '</span>' +
        (it.s || when ? '<span class="tk-s">' + esc([it.s, when].filter(Boolean).join(" · ")) + '</span>' : "") +
        '</a>';
    }).join("");
    if (reduce) {
      track.innerHTML = one;
      return;
    }
    /* Two copies so the loop is seamless; the copy is hidden from screen readers and keyboard. */
    track.innerHTML = '<div style="display:flex">' + one + '</div><div style="display:flex" aria-hidden="true">' +
      one.replace(/<a /g, '<a tabindex="-1" ') + '</div>';
    var w = track.firstChild.getBoundingClientRect().width || 2000;
    track.style.setProperty("--tk-dur", Math.max(30, Math.round(w / 55)) + "s");
  }

  var cached = store(true);
  var fresh = cached && cached.at && (Date.now() - cached.at < CACHE_MS) && cached.data;
  if (cached && cached.data) render(cached.data[TOPIC]);
  if (fresh) return;

  fetch(API, { credentials: "omit" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) {
      var data = parse((j && j.content && j.content.rendered) || "");
      store(false, { at: Date.now(), data: data });
      render(data[TOPIC]);
    })
    .catch(function () {
      if (!(cached && cached.data)) {
        track.innerHTML = '<span class="tk-msg">Headlines are unavailable right now. <a href="' + SOURCE_PAGE + '" style="color:inherit">See recent news</a>.</span>';
        btn.hidden = true;
      }
    });
})();
