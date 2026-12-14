/* Rockies Petroleum Engineering Hub: events for the rest of 2026 (Nov 25 – Dec 31).
   Calendar for petroleum engineers (drilling, completions, production, reservoir, EOR/CO2, facilities)
   in Wyoming, the Rocky Mountains and beyond: SPE section luncheons, conferences and workshops,
   training and PE licensing, distinguished lectures and webinars, socials, and
   conservation-commission hearings.
   To add an event, copy one line and change the fields:
   date / end (YYYY-MM-DD), start / finish (24-hour, Mountain Time), title, speaker, org, place, city,
   region: "WY" (Wyoming), "RM" (rest of Rocky Mountain region) or "NAT" (beyond the Rockies & online),
   cat: talk (luncheons & section meetings) | conf (conferences & workshops) | club (training & licensing) |
        museum (webinars & distinguished lectures) | social (socials, golf & clays) | industry (regulators & industry),
   format: "Virtual" or "Hybrid" (leave out for in person),
   status: "recurring" | "tentative" | "listing" (leave out when the date is confirmed),
   online: { url, label } for virtual registration or join links. */
window.GEO_DATA = window.GEO_DATA || {};
(function () {
const SPE_CAL = "https://www.spe.org/en/events/calendar/";
const DENVER_SPE = "https://denverspe.org/event/";
const ND_DOCKETS = "https://www.dmr.nd.gov/oilgas/dockets/2026/";
const ND_NOTE = "Bakken spacing, pooling, commingling and disposal cases are heard on the docket; check the docket and supplements for the case list. Hearings are held at the Oil & Gas Division in Bismarck and can be followed live from the division site.";
const BOGC = "https://dnrc.mt.gov/BOGC/hearing-information/";
const ECMC = "https://ecmc.colorado.gov/hearings/attend-the-upcoming-hearing";
const ECMC_NOTE = "Colorado ECMC hearings are usually held on Wednesdays; this date follows that pattern. The ECMC site blocked automated checking, so confirm the date, start time and agenda on the hearings calendar.";
window.GEO_DATA[2026] = {
  year: 2026,
  start: "2026-11-25",
  end: "2026-12-31",
  months: [10, 11],
  label: "Nov 25 – Dec 31, 2026",
  events: [
  // ---- Wyoming ----
  { date:"2026-11-30", start:"08:00", finish:"10:00", title:"EOR Insights: The State of Business in Wyoming", speaker:"Renny MacKay, President, Wyoming Business Alliance", org:"UW Enhanced Oil Recovery Institute (EORI)", place:"Online", city:"", region:"WY", cat:"museum", format:"Virtual", cost:"Free; registration required", note:"Part of EORI's EOR Insights series. The join link is sent in the registration confirmation email.", url:"https://www.eoriwyoming.org/events/eori-events/eor-insights-15", online:{ url:"https://www.eoriwyoming.org/events/eor-insights-15/individual-registration", label:"Register (EORI)" } },
  { date:"2026-12-08", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:"The commission holds hearings in person on the second Tuesday of each month at 9 AM; this date follows that rule and wasn't posted as a separate listing. A YouTube link is posted on the WOGCC site during hearings, and remote testimony can be arranged in advance. Check the Hearing Docket for spacing, pooling, EOR unit and disposal applications.", url:"https://wogcc.wyo.gov/" },
  { date:"2026-12-10", start:"07:30", finish:"16:00", title:"18th Annual Wildlife & Reclamation Conference", org:"Petroleum Association of Wyoming", place:"Ramkota Hotel, 800 N Poplar", city:"Casper, WY", region:"WY", cat:"conf", cost:"Members $125 · non-members $200 · students $50", note:"Well-site and pipeline reclamation, sage grouse, UW reclamation research, seed mixes, and AI and satellite imagery for reclamation monitoring. Registration and light breakfast from 7:30 AM.", url:"https://pawyo.org/reclamation-conference/" },

  // ---- Rest of the Rocky Mountain region ----
  { date:"2026-12-02", title:"Utah Board of Oil, Gas & Mining hearing", org:"Utah Board of Oil, Gas and Mining", city:"Salt Lake City, UT", region:"RM", cat:"industry", note:"On the board's posted hearing schedule. Start time and agenda not posted; the board page also links a canceled-meeting notice without saying which meeting it covers, so confirm before going.", url:"https://ogm.utah.gov/board-home/" },
  { date:"2026-12-02", title:"Colorado ECMC hearing", org:"Colorado Energy & Carbon Management Commission", city:"Denver, CO", region:"RM", cat:"industry", status:"recurring", note:ECMC_NOTE, url:ECMC },
  { date:"2026-12-03", start:"16:00", finish:"19:00", title:"AADE Denver Chapter Happy Hour", org:"AADE Rocky Mountain (Denver) Chapter", place:"Thirsty Lion", city:"Denver, CO", region:"RM", cat:"social", cost:"Free; RSVP", note:"Billed as the pre-game for the chapter Christmas party. The listing names the Thirsty Lion but not which location.", url:"https://aaderockies.org/free-events" },
  { date:"2026-12-08", start:"17:30", finish:"19:30", title:"SPE Young Professionals Holiday Party: Après-Ski", org:"SPE Denver Section", place:"Snowbahn Indoor Ski + Snowboard Center, 6955 S York St #404", city:"Centennial, CO", region:"RM", cat:"social", cost:"Free; RSVP on Humanitix", note:"Say in your RSVP whether you plan to ski. Sponsored by FORCE and Energy Tubulars.", url:DENVER_SPE + "spe-young-professional-holiday-party-apres-ski/" },
  { date:"2026-12-09", title:"Colorado ECMC hearing", org:"Colorado Energy & Carbon Management Commission", city:"Denver, CO", region:"RM", cat:"industry", status:"recurring", note:ECMC_NOTE, url:ECMC },
  { date:"2026-12-09", start:"14:00", title:"Montana Board of Oil & Gas Conservation business meeting", org:"Montana Board of Oil and Gas Conservation", place:"Board hearing room, 2535 St. Johns Ave", city:"Billings, MT", region:"RM", cat:"industry", note:"Business meetings are held at 2 PM the Wednesday before each hearing; this date follows that rule.", url:BOGC },
  { date:"2026-12-10", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:"Board hearing room, 2535 St. Johns Ave", city:"Billings, MT", region:"RM", cat:"industry", note:"Application deadline was Nov 5 at noon.", url:BOGC },
  { date:"2026-12-10", title:"Filing deadline: Utah Board of Oil, Gas & Mining January hearing", org:"Utah Board of Oil, Gas and Mining", place:"Division of Oil, Gas and Mining", city:"Salt Lake City, UT", region:"RM", cat:"industry", note:"Last day to file a request for agency action for the Jan 27, 2027 board hearing.", url:"https://ogm.utah.gov/board-home/" },
  { date:"2026-12-15", start:"06:45", finish:"08:30", title:"Denver Rescue Mission breakfast volunteer shift", org:"SPE Denver Section", place:"Denver Rescue Mission, 2222 Lawrence St", city:"Denver, CO", region:"RM", cat:"social", note:"Monthly section service project (third Tuesday). RSVP requested; volunteers must be 14 or older, and under-18s need an adult chaperone.", url:DENVER_SPE + "denver-rescue-mission-breakfast-volunteer-shift-5/" },
  { date:"2026-12-15", start:"08:00", finish:"11:30", title:"Traylor Academy Science Fair: volunteer judging", org:"SPE Denver Section", place:"Traylor Academy, 2900 S Ivan Way", city:"Denver, CO", region:"RM", cat:"social", note:"Section outreach: volunteers judge and talk with elementary students at the school science fair. Sign-up is on SignUpGenius; the section page said all 21 judging slots were filled as of Dec 8.", url:DENVER_SPE + "traylor-academy-science-fair-volunteer-judging/" },
  { date:"2026-12-16", title:"Colorado ECMC hearing", org:"Colorado Energy & Carbon Management Commission", city:"Denver, CO", region:"RM", cat:"industry", status:"recurring", note:ECMC_NOTE, url:ECMC },
  { date:"2026-12-16", start:"11:30", finish:"13:00", title:"SPE Distinguished Lecture: Developing Polycrystalline Diamond Cutters for Hard Rock and Geothermal Drilling", speaker:"Neil Haddock, US Synthetic", org:"SPE Denver Section", place:"Paris Ballroom, Hotel Monaco, 1717 Champa St", city:"Denver, CO", region:"RM", cat:"museum", cost:"Tickets on Humanitix (price not shown)", note:"December general meeting. 2026–27 SPE Distinguished Lecturer on improving PDC cutter performance in hard rock, including granite, for oil and gas and geothermal wells.", url:DENVER_SPE + "spe-denver-general-meeting-december-2026/", online:{ url:"https://events.humanitix.com/spe-denver-general-meeting-december-2026", label:"Tickets (Humanitix)" } },
  { date:"2026-12-16", title:"North Dakota Industrial Commission oil & gas hearing", org:"North Dakota Industrial Commission · Oil & Gas Division", place:"N.D. Oil & Gas Division, 1000 E Calgary Ave", city:"Bismarck, ND", region:"RM", cat:"industry", note:"Wednesday docket (with a supplement). Start time wasn't readable from the docket PDF; the Thursday docket starts 9 AM Central. " + ND_NOTE, url:ND_DOCKETS + "docket121626.pdf", online:{ url:"https://www.dmr.nd.gov/oilgas/", label:"Oil & Gas Division" } },
  { date:"2026-12-17", start:"08:00", title:"North Dakota Industrial Commission oil & gas hearing", org:"North Dakota Industrial Commission · Oil & Gas Division", place:"N.D. Oil & Gas Division, 1000 E Calgary Ave", city:"Bismarck, ND", region:"RM", cat:"industry", note:"9 AM Central. Thursday docket (with a supplement). " + ND_NOTE, url:ND_DOCKETS + "docket121726.pdf", online:{ url:"https://www.dmr.nd.gov/oilgas/", label:"Oil & Gas Division" } },

  // ---- National & online ----
  { date:"2026-11-30", end:"2026-12-03", title:"SPE Thermal Well Integrity and Production Symposium", org:"Society of Petroleum Engineers", place:"Fairmont Banff Springs Hotel", city:"Banff, AB", region:"NAT", cat:"conf", cost:"Member and non-member rates in CAD on the registration page", note:"Thermal (SAGD/steam) well construction, casing and cement design, wellhead integrity, production optimization and liability management. Daily times not checked.", url:"https://www.spe-events.org/symposium/thermal-well-integrity-and-production" },
  { date:"2026-12-07", end:"2026-12-09", title:"32nd Annual CO2 Conference", org:"CO2 Conference (Midland)", place:"Bush Convention Center", city:"Midland, TX", region:"NAT", cat:"conf", status:"listing", note:"The long-running Permian CO2 EOR and CCUS meeting. Dates and venue come from the AOGR industry calendar; the conference site blocked automated checking, so confirm on co2conference.net.", url:"https://www.aogr.com/web-exclusives/calendar/2026" },
  { date:"2026-12-08", end:"2026-12-11", title:"SPE Forum: Scalable Geothermal Strategies", org:"Society of Petroleum Engineers", city:"Galveston, TX", region:"NAT", cat:"conf", note:"SPE forum on scaling up geothermal development. Times not listed.", url:SPE_CAL },
  { date:"2026-12-17", start:"08:00", finish:"09:00", title:"Energy Resource Development in Alaska via Academia-Government-Industry Partnerships", speaker:"Dr. Abhijit Dandekar (University of Alaska Fairbanks); moderator Dr. Andrei Popa (Chevron)", org:"SPE Research & Development Technical Section", place:"Online (Zoom)", city:"", region:"NAT", cat:"museum", format:"Virtual", note:"Listed as 9 AM Central; times shown here are Mountain. End time assumed one hour. Cost not listed.", url:"https://connect.spe.org/rdts/events/webinars", online:{ url:"https://us06web.zoom.us/webinar/register/WN_zMXVlU0ySG-pYp0ASudZPg#/registration", label:"Register (Zoom)" } }
  ],
  weekly: [
    { title:"WOGCC hearings", url:"https://wogcc.wyo.gov/", detail:"Second Tuesday of each month at 9 AM in Casper, in person, with a YouTube stream. Filing deadlines are on the Hearing Docket page." },
    { title:"Colorado ECMC hearings", url:ECMC, detail:"Commission hearings are usually held on Wednesdays, with agendas posted about a week ahead. The 2026 holiday schedule wasn't confirmed." },
    { title:"North Dakota oil & gas hearings", url:"https://www.dmr.nd.gov/oilgas/docketindex.asp", detail:"The Industrial Commission's Oil & Gas Division hears dockets on a Wednesday and Thursday each month in Bismarck (9 AM Central), with supplements posted before each hearing." },
    { title:"SPE Denver Section general meetings", url:"https://denverspe.org/events/list/", detail:"Monthly lunch meetings (11:30 AM – 1 PM) in downtown Denver, often with an SPE Distinguished Lecturer; tickets on Humanitix. The section also runs a Denver Rescue Mission breakfast shift on the third Tuesday of each month." },
    { title:"SPE Wyoming Petroleum Section luncheons", url:"https://www.spe.org/en/chapter/5569/", detail:"Friday lunch talks in Casper (lunch 11:15 AM, talk noon; $25 in early 2026). Reservations go through the Wyoming Geological Association office (307-237-0027) by noon Tuesday. Venues vary; the section's 2026–27 schedule wasn't found online." }
  ],
  pending: [
    { title:"AADE Rocky Mountain Chapter Christmas party", detail:"The Dec 3 happy hour is billed as the pre-game for the chapter Christmas party, but the party's date and venue are only visible to signed-in members at aaderockies.org." },
    { title:"SPE Wyoming Petroleum, Powder River Basin and Williston Basin sections", detail:"No public December 2026 meeting listings found. Check wyoming.spe.org, the Powder River Basin Section (Gillette) and willistonbasin.spe.org, or ask section officers." },
    { title:"Wyoming DEQ Class VI (CO2 storage) permit hearings", detail:"No December 2026 public hearing found on DEQ's Class VI page. Notices are posted on DEQ's Water Quality public-notice page and its Class VI email list." },
    { title:"Wyoming Enhanced Oil Recovery Commission", detail:"The last posted meeting was Nov 11, 2026 (virtual). No December meeting or 2027 dates posted yet." }
  ]
};
})();
