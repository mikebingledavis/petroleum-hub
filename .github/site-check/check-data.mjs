/* Checks the entries in the site's data files, read from the opened pages. */
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const isTime = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const isUrl = s => typeof s === "string" && /^https?:\/\/[^\s]+$/.test(s) && URL.canParse(s);

function checkEvent(e, year, cats, say) {
  if (!e.title) say("has no title");
  if (!e.org) say("has no org");
  if (!isDate(e.date)) return say("date should be a real day written YYYY-MM-DD: " + e.date);
  if (e.end !== undefined && !isDate(e.end)) say("end should be a real day written YYYY-MM-DD: " + e.end);
  else if (e.end < e.date) say("ends before it starts: " + e.date + " to " + e.end);
  /* An event already under way when the calendar starts is fine. */
  if ((e.end || e.date) < year.start || e.date > year.end) say("date " + e.date + " is outside this calendar (" + year.start + " to " + year.end + ")");
  for (const k of ["start", "finish"]) if (e[k] !== undefined && !isTime(e[k])) say(k + " should be a 24-hour time such as 09:00: " + e[k]);
  if (e.finish && !e.start) say("has a finish time but no start time");
  if (e.start && e.finish && (!e.end || e.end === e.date) && e.finish <= e.start) say("finishes before it starts: " + e.start + " to " + e.finish);
  if (!cats.includes(e.cat)) say('unknown cat "' + e.cat + '". Use one of: ' + cats.join(", "));
  if (!["WY", "RM", "NAT"].includes(e.region)) say('unknown region "' + e.region + '". Use WY, RM or NAT');
  if (e.format && !["Virtual", "Hybrid"].includes(e.format)) say('unknown format "' + e.format + '". Use Virtual or Hybrid');
  if (e.status && !["confirmed", "recurring", "tentative", "listing"].includes(e.status)) say('unknown status "' + e.status + '"');
  if (!isUrl(e.url)) say("needs a full web address in url: " + e.url);
  if (e.online && (!isUrl(e.online.url) || !e.online.label)) say("online needs a full url and a label");
}

export function checkData(pages, report) {
  for (const [name, page] of Object.entries(pages)) {
    const year = name.match(/^calendar-(\d{4})\.html$/)?.[1];
    if (year) {
      const file = "data-" + year + ".js";
      const data = page.calendars?.[year];
      if (!data) { report(file, "No data was loaded for " + year); continue; }
      const cats = page.ids.filter(id => id.startsWith("cat-")).map(id => id.slice(4));
      const seen = new Set();
      for (const e of data.events) {
        const say = m => report(file, 'Event "' + e.title + '" (' + e.date + "): " + m);
        checkEvent(e, data, cats, say);
        const key = [e.title, e.date, e.start, e.org, e.city, e.speaker].join("|");
        if (seen.has(key)) say("is listed twice");
        seen.add(key);
      }
      for (const x of data.expected || []) {
        const say = m => report(file, 'Expected event "' + x.title + '": ' + m);
        if (!isUrl(x.url)) say("needs a full web address in url: " + x.url);
        for (const k of ["title", "org", "city", "when", "last"]) if (!x[k]) say("has no " + k);
        if (!(x.month >= 1 && x.month <= 13)) say("month should be a number from 1 to 12: " + x.month);
      }
    }
  }
  const paleo = pages["index.html"]?.paleo;
  if (!paleo) return;
  const oneOf = { area: ["WY", "RM", "PL", "BEY"], keep: ["yes", "no", "some", "ask"] };
  for (const [list, kinds, needed] of [["DIGS", ["research", "quarry"], ["org", "unit", "what", "format", "season", "cost", "ages"]], ["SITES", ["park", "museum"], ["unit", "d"]]]) {
    const seen = new Set();
    for (const x of paleo[list]) {
      const say = m => report("data.js", list + ' entry "' + x.n + '": ' + m);
      for (const k of ["n", "city", ...needed]) if (!x[k]) say("has no " + k);
      if (!kinds.includes(x.kind)) say('unknown kind "' + x.kind + '". Use ' + kinds.join(" or "));
      if (!oneOf.area.includes(x.area)) say('unknown area "' + x.area + '"');
      if (list === "DIGS" && !oneOf.keep.includes(x.keep)) say('unknown keep "' + x.keep + '"');
      if (x.url !== undefined && !isUrl(x.url)) say("url should be a full web address: " + x.url);
      if (seen.has(x.n + x.city)) say("is listed twice");
      seen.add(x.n + x.city);
    }
  }
}
