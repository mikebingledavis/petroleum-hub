/* Calendar engine shared by calendar-2026.html and calendar-2027.html.
   Reads window.GEO_DATA[window.CAL_YEAR] (from data-YYYY.js). */
(function () {
const CATS = {
  talk:     { label: "Luncheons & section meetings", color: "var(--c-talk)" },
  conf:     { label: "Conferences & workshops",   color: "var(--c-conf)" },
  club:     { label: "Training & licensing",      color: "var(--c-club)" },
  museum:   { label: "Webinars & lectures",       color: "var(--c-museum)" },
  social:   { label: "Socials, golf & clays",     color: "var(--c-social)" },
  industry: { label: "Regulators & industry",     color: "var(--c-industry)" }
};
const ST = { WY:"Wyoming", CO:"Colorado", UT:"Utah", MT:"Montana", ID:"Idaho", SD:"South Dakota", NE:"Nebraska", ND:"North Dakota", NM:"New Mexico" };
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const DATA = window.GEO_DATA[window.CAL_YEAR];
const EVENTS = DATA.events.slice();
const EXPECTED = DATA.expected || [];
EVENTS.forEach((e, i) => { e.id = "e" + i; e.status = e.status || "confirmed"; });
EVENTS.sort((a, b) => (a.date + (a.start || "99")).localeCompare(b.date + (b.start || "99")));
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function pad(n) { return String(n).padStart(2, "0"); }
function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function parse(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); }
const TODAY = ymd(new Date());
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function fmtTime(t) {
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + ":" + pad(m) + " " + ap;
}
function timeLabel(e) {
  if (e.end && e.end !== e.date) {
    const a = parse(e.date), b = parse(e.end);
    const span = MONTHS[a.getMonth()].slice(0, 3) + " " + a.getDate() + " – " + (a.getMonth() === b.getMonth() ? "" : MONTHS[b.getMonth()].slice(0, 3) + " ") + b.getDate();
    return span + (e.start ? " · from " + fmtTime(e.start) : "");
  }
  if (!e.start) return "Time TBA";
  return fmtTime(e.start) + (e.finish ? " – " + fmtTime(e.finish) : "");
}

function gcal(e) {
  const d0 = e.date.replace(/-/g, "");
  const endDay = e.end || e.date;
  let dates, tz = "";
  if (e.start) {
    let fin = e.finish;
    if (!fin) { const [h, m] = e.start.split(":").map(Number); const t = Math.min(h * 60 + m + 90, 23 * 60 + 59); fin = pad(Math.floor(t / 60)) + ":" + pad(t % 60); }
    dates = d0 + "T" + e.start.replace(":", "") + "00/" + endDay.replace(/-/g, "") + "T" + fin.replace(":", "") + "00";
    tz = "&ctz=America%2FDenver";
  } else {
    dates = d0 + "/" + addDays(endDay, 1).replace(/-/g, "");
  }
  const title = e.speaker ? e.title + " (" + e.speaker + ")" : e.title;
  const details = [
    e.org, e.note, e.cost ? "Cost: " + e.cost : "",
    e.online ? e.online.label + ": " + e.online.url : "",
    e.status !== "confirmed" ? "Date not final. Confirm with the host." : "",
    e.url
  ].filter(Boolean).join("\n");
  const loc = [e.place, e.city].filter(Boolean).join(", ");
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
    "&dates=" + dates + tz + "&details=" + encodeURIComponent(details) + "&location=" + encodeURIComponent(loc);
}

const state = { region: "all", cats: new Set(Object.keys(CATS)), q: "" };
function textMatch(parts) {
  if (!state.q) return true;
  const hay = parts.filter(Boolean).join(" ").toLowerCase();
  return state.q.split(/\s+/).every(w => hay.includes(w));
}
function matches(e, ignoreCats) {
  if (state.region !== "all" && e.region !== state.region) return false;
  if (!ignoreCats && !state.cats.has(e.cat)) return false;
  return textMatch([e.title, e.speaker, e.org, e.place, e.city, e.note, e.format]);
}

function renderStrata() {
  const counts = {};
  EVENTS.forEach(e => counts[e.cat] = (counts[e.cat] || 0) + 1);
  const bar = document.getElementById("strata");
  if (bar) bar.innerHTML = Object.keys(CATS).map(k => '<span style="flex:' + (counts[k] || 0) + ';background:' + CATS[k].color + '"></span>').join("");
  const n = r => EVENTS.filter(e => e.region === r).length;
  const cap = document.getElementById("strata-cap");
  if (cap) cap.textContent = EVENTS.length + " dated events · " + n("WY") + " in Wyoming · " + n("RM") + " elsewhere in the region · " + n("NAT") + " beyond the Rockies & online" + (EXPECTED.length ? " · " + EXPECTED.length + " more with dates to come" : "");
}

function renderChips() {
  const row = document.getElementById("chips");
  row.querySelectorAll(".chip").forEach(c => c.remove());
  Object.entries(CATS).forEach(([k, c]) => {
    const n = EVENTS.filter(e => e.cat === k && matches(e, true)).length;
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.id = "cat-" + k;
    b.style.setProperty("--c", c.color);
    b.setAttribute("aria-pressed", state.cats.has(k) ? "true" : "false");
    b.innerHTML = '<span class="sw"></span>' + esc(c.label) + ' <span class="n">' + n + '</span>';
    b.addEventListener("click", () => { state.cats.has(k) ? state.cats.delete(k) : state.cats.add(k); renderAll(); });
    row.appendChild(b);
  });
}

function renderNext(list) {
  const el = document.getElementById("next");
  const head = document.getElementById("next-h");
  const upcoming = list.filter(e => (e.end || e.date) >= TODAY).slice(0, 3);
  if (head) head.textContent = TODAY < DATA.start ? "First up in " + DATA.year : "Next up";
  if (!upcoming.length) {
    el.innerHTML = '<p class="ev-note">' + (TODAY > DATA.end ? "This calendar covered " + esc(DATA.label) + "." : "No upcoming events match these filters.") + '</p>';
    return;
  }
  el.innerHTML = upcoming.map(e => {
    const d = parse(e.date);
    const isToday = e.date <= TODAY && (e.end || e.date) >= TODAY;
    return '<button type="button" class="next-item" data-target="' + e.id + '">' +
      '<span class="next-when">' + (isToday ? '<span class="today-pill">Today</span> · ' : (e.end ? "" : DOW[d.getDay()] + " " + MONTHS[d.getMonth()].slice(0, 3) + " " + d.getDate() + " · ")) + esc(timeLabel(e)) + '</span>' +
      '<span class="next-title">' + esc(e.title) + '</span>' +
      '<span class="next-org">' + esc(e.org) + (e.city ? " · " + esc(e.city) : (e.format ? " · " + esc(e.format) : "")) + '</span></button>';
  }).join("");
  el.querySelectorAll(".next-item").forEach(b => b.addEventListener("click", () => jumpTo(b.dataset.target)));
}

function renderMonths(list) {
  const byDay = {};
  list.forEach(e => {
    let d = e.date;
    const last = e.end || e.date;
    while (d <= last) { (byDay[d] = byDay[d] || []).push(e); d = addDays(d, 1); }
  });
  const y = DATA.year;
  const html = DATA.months.map(m => {
    const first = new Date(y, m, 1);
    const daysIn = new Date(y, m + 1, 0).getDate();
    let monthCount = 0, cells = "";
    for (let i = 0; i < first.getDay(); i++) cells += '<span></span>';
    for (let day = 1; day <= daysIn; day++) {
      const key = y + "-" + pad(m + 1) + "-" + pad(day);
      const evs = byDay[key] || [];
      const out = key < DATA.start || key > DATA.end;
      monthCount += evs.filter(e => e.date === key).length;
      const cls = "day" + (out ? " out" : "") + (evs.length ? " has" : "") + (key === TODAY ? " today" : "");
      if (evs.length) {
        const dots = evs.slice(0, 6).map(e => '<span class="dot" style="--c:' + CATS[e.cat].color + '"></span>').join("");
        const dd = parse(key);
        const label = DOW[dd.getDay()] + " " + MONTHS[m] + " " + day + ", " + evs.length + " event" + (evs.length > 1 ? "s" : "");
        cells += '<button type="button" class="' + cls + '" data-day="' + key + '" aria-label="' + label + '">' + day + '<span class="dots">' + dots + '</span></button>';
      } else {
        cells += '<span class="' + cls + '">' + day + '</span>';
      }
    }
    return '<div class="month"><h3>' + MONTHS[m] + ' <span class="n">' + monthCount + ' event' + (monthCount === 1 ? "" : "s") + '</span></h3>' +
      '<div class="dows">' + DOW.map(d => '<span>' + d.slice(0, 2) + '</span>').join("") + '</div>' +
      '<div class="days">' + cells + '</div></div>';
  }).join("");
  const el = document.getElementById("months");
  el.innerHTML = html;
  el.querySelectorAll("button.day").forEach(b => b.addEventListener("click", () => jumpToDay(b.dataset.day)));
}

function regionTag(e) {
  if (e.region === "WY") return '<span class="tag wy">Wyoming</span>';
  const abbr = (e.city || "").split(", ").pop();
  if (e.region === "NAT") return '<span class="tag">Beyond the Rockies</span>';
  return '<span class="tag">' + esc(ST[abbr] || abbr || "Region") + '</span>';
}

function eventHTML(e) {
  const tags = [regionTag(e)];
  if (e.format) tags.push('<span class="tag online">' + esc(e.format) + '</span>');
  if (e.status === "recurring") tags.push('<span class="tag warn">Recurring · confirm date</span>');
  if (e.status === "tentative") tags.push('<span class="tag warn">Tentative</span>');
  if (e.status === "listing") tags.push('<span class="tag warn">From a published listing · confirm</span>');
  if (e.cost) tags.push('<span class="tag">' + esc(e.cost) + '</span>');
  const where = [e.place, e.city].filter(Boolean).join(", ");
  const past = (e.end || e.date) < TODAY ? " past" : "";
  const links = ['<a href="' + esc(e.url) + '" target="_blank" rel="noopener">Event details ↗</a>'];
  if (e.online) links.push('<a class="join" href="' + esc(e.online.url) + '" target="_blank" rel="noopener">' + esc(e.online.label) + ' ↗</a>');
  links.push('<a href="' + esc(gcal(e)) + '" target="_blank" rel="noopener">Add to Google Calendar ↗</a>');
  return '<article class="ev' + past + '" id="' + e.id + '">' +
    '<div class="ev-meta"><span class="ev-time">' + esc(timeLabel(e)) + '</span><span class="ev-cat" style="--c:' + CATS[e.cat].color + '">' + esc(CATS[e.cat].label) + '</span></div>' +
    '<h3 class="ev-title">' + esc(e.title) + '</h3>' +
    (e.speaker ? '<p class="ev-org">' + esc(e.speaker) + '</p>' : "") +
    '<p class="ev-org">' + esc(e.org) + (where ? ' · <span class="ev-where">' + esc(where) + '</span>' : "") + '</p>' +
    (e.note ? '<p class="ev-note">' + esc(e.note) + '</p>' : "") +
    '<div class="tags">' + tags.join("") + '</div>' +
    '<div class="ev-links">' + links.join("") + '</div>' +
    '</article>';
}

function renderAgenda(list) {
  const el = document.getElementById("agenda");
  if (!list.length) {
    el.innerHTML = '<div><h2>Agenda</h2><p class="empty">No events match these filters. Clear the filters to see everything.</p></div>';
    return;
  }
  const byMonth = {};
  list.forEach(e => { const k = e.date.slice(0, 7); (byMonth[k] = byMonth[k] || []).push(e); });
  el.innerHTML = Object.keys(byMonth).sort().map(mk => {
    const evs = byMonth[mk];
    const m = Number(mk.slice(5, 7)) - 1;
    const days = {};
    evs.forEach(e => (days[e.date] = days[e.date] || []).push(e));
    const rows = Object.keys(days).sort().map(dk => {
      const d = parse(dk);
      return '<div class="dayrow" id="d' + dk.replace(/-/g, "") + '">' +
        '<div class="datecol"><span class="dw">' + DOW[d.getDay()] + '</span><span class="dn">' + d.getDate() + '</span><span class="mn">' + MONTHS[m].slice(0, 3) + '</span></div>' +
        '<div class="evs">' + days[dk].map(eventHTML).join("") + '</div></div>';
    }).join("");
    return '<div class="agenda-month"><h2>' + MONTHS[m] + ' ' + mk.slice(0, 4) + ' <span class="n">' + evs.length + ' event' + (evs.length === 1 ? "" : "s") + '</span></h2>' + rows + '</div>';
  }).join("");
}

function renderExpected() {
  const el = document.getElementById("expected");
  if (!el) return;
  const items = EXPECTED.filter(x => (state.region === "all" || x.region === state.region) && textMatch([x.title, x.org, x.city, x.when, x.last]))
    .slice().sort((a, b) => a.month - b.month);
  const section = document.getElementById("expected-section");
  if (section) section.hidden = !EXPECTED.length;
  el.innerHTML = items.length ? items.map(x =>
    '<div class="radar-row"><div class="radar-when">' + esc(x.when) + '</div><div>' +
    '<p class="radar-t"><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title) + ' ↗</a></p>' +
    '<p class="radar-d">' + esc(x.org) + ' · ' + esc(x.city) + '. Last held: ' + esc(x.last) + '</p></div></div>'
  ).join("") : '<p class="empty">Nothing on the radar matches these filters.</p>';
}

function renderNotes() {
  const w = document.getElementById("weekly");
  if (w) w.innerHTML = (DATA.weekly || []).map(x => '<li>' + (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title) + '</a>' : esc(x.title)) + '<br><span>' + esc(x.detail) + '</span></li>').join("");
  const p = document.getElementById("pending");
  const pw = document.getElementById("pending-wrap");
  if (p) p.innerHTML = (DATA.pending || []).map(x => '<li>' + esc(x.title) + '<br><span>' + esc(x.detail) + '</span></li>').join("");
  if (pw) pw.hidden = !(DATA.pending || []).length;
}

function flash(el) {
  if (!el) return;
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  setTimeout(() => el.classList.remove("flash"), 1900);
}
function jumpTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  flash(el);
}
function jumpToDay(key) {
  let el = document.getElementById("d" + key.replace(/-/g, ""));
  if (!el) {
    const e = EVENTS.find(x => matches(x) && x.date <= key && (x.end || x.date) >= key);
    if (e) el = document.getElementById(e.id);
  }
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  flash(el);
}

function renderAll() {
  const list = EVENTS.filter(e => matches(e));
  renderChips();
  renderNext(list);
  renderMonths(list);
  renderAgenda(list);
  renderExpected();
  const filtered = state.region !== "all" || state.q || state.cats.size !== Object.keys(CATS).length;
  document.getElementById("count").textContent = filtered ? "Showing " + list.length + " of " + EVENTS.length + " dated events" : "Showing all " + EVENTS.length + " dated events";
  document.getElementById("reset").hidden = !filtered;
}

document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
  state.region = b.dataset.region;
  document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  renderAll();
}));
document.getElementById("q").addEventListener("input", ev => { state.q = ev.target.value.trim().toLowerCase(); renderAll(); });
document.getElementById("reset").addEventListener("click", () => {
  state.region = "all"; state.q = ""; state.cats = new Set(Object.keys(CATS));
  document.getElementById("q").value = "";
  document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x.dataset.region === "all" ? "true" : "false"));
  renderAll();
});

/* Deep links: #wyoming, #region, #online preset the region; #e12 jumps to an event. */
const HASH_REGION = { wyoming: "WY", region: "RM", online: "NAT" };
const hash = (location.hash || "").slice(1);
if (HASH_REGION[hash]) {
  state.region = HASH_REGION[hash];
  document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x.dataset.region === state.region ? "true" : "false"));
}

renderStrata();
renderNotes();
renderAll();
if (/^e\d+$/.test(hash)) setTimeout(() => jumpTo(hash), 60);
})();
