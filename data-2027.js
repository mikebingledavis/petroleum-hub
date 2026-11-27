/* Rockies Petroleum Engineering Hub: events for 2027, Rocky Mountains and beyond. Same fields as data-2026.js.
   "expected" lists annual conferences, meetings and socials whose 2027 dates aren't announced yet.
   When a date is announced, move the item into "events" with its date. */
window.GEO_DATA = window.GEO_DATA || {};
(function () {
const SPE_CAL = "https://www.spe.org/en/events/calendar/";
const WOGCC = "https://wogcc.wyo.gov/";
const WOGCC_NOTE = "The commission holds hearings in person on the second Tuesday of each month at 9 AM; this date follows that rule and isn't posted as a separate listing. YouTube stream during hearings; check the Hearing Docket for the agenda.";
const BOGC = "https://dnrc.mt.gov/BOGC/hearing-information/";
const BOGC_PLACE = "Board hearing room, 2535 St. Johns Ave";
const BOGC_NOTE = "Business meeting at 2 PM the Wednesday before. Application deadline (noon): ";
window.GEO_DATA[2027] = {
  year: 2027,
  start: "2027-01-01",
  end: "2027-12-31",
  months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  label: "January – December 2027",
  events: [
  // ---- Wyoming ----
  { date:"2027-01-12", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-02-09", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-03-09", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-04-13", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-05-11", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-06-08", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-07-13", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-08-10", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-09-14", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-10-12", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE + " Falls during SPE ATCE in Denver.", url:WOGCC },
  { date:"2027-11-09", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },
  { date:"2027-12-14", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", place:"WOGCC, 2211 King Blvd", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:WOGCC_NOTE, url:WOGCC },

  // ---- Rest of the Rocky Mountain region ----
  { date:"2027-01-19", start:"06:45", finish:"08:30", title:"Denver Rescue Mission breakfast volunteer shift", org:"SPE Denver Section", place:"Denver Rescue Mission, 2222 Lawrence St", city:"Denver, CO", region:"RM", cat:"social", note:"Monthly section service project on the third Tuesday (also Feb 16, Mar 16, Apr 20, May 18, Jun 15 and Jul 20 on the section calendar). RSVP requested; ages 14+.", url:"https://denverspe.org/event/denver-rescue-mission-breakfast-volunteer-shift-6/" },
  { date:"2027-01-27", title:"Utah Board of Oil, Gas & Mining hearing", org:"Utah Board of Oil, Gas and Mining", city:"Salt Lake City, UT", region:"RM", cat:"industry", note:"Filing deadline for requests for agency action: Dec 10, 2026. Start time not posted. The rest of the 2027 schedule isn't posted yet.", url:"https://ogm.utah.gov/board-home/" },
  { date:"2027-02-11", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "Jan 7.", url:BOGC },
  { date:"2027-04-08", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "Mar 4.", url:BOGC },
  { date:"2027-04-20", end:"2027-04-22", title:"SPE Workshop: Unconventional Horizontal Well Completions", org:"Society of Petroleum Engineers", city:"Colorado Springs, CO", region:"RM", cat:"conf", note:"Appears to follow SPE's workshop series on unconventional completions optimization and parent-child interaction (2025 Salt Lake City, 2026 Santa Fe). Venue and fees not checked.", url:SPE_CAL },
  { date:"2027-06-10", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "May 6.", url:BOGC },
  { date:"2027-06-21", end:"2027-06-25", title:"API Summer Exploration & Production Standards Meeting", org:"American Petroleum Institute", city:"Salt Lake City, UT", region:"RM", cat:"conf", status:"listing", note:"Committee week for API upstream standards (drilling, completions, production equipment). From the AOGR industry calendar; confirm on events.api.org.", url:"https://events.api.org/2027-summer-exploration-and-production-standards-meeting/" },
  { date:"2027-08-12", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "Jul 8.", url:BOGC },
  { date:"2027-09-14", end:"2027-09-16", title:"North Dakota Petroleum Council Annual Meeting", org:"North Dakota Petroleum Council", city:"Minot, ND", region:"RM", cat:"conf", note:"Venue not posted yet. The 2026 meeting (Sep 15–16, Watford City) drew about 400.", url:"https://ndoil.org/annual-meeting" },
  { date:"2027-10-07", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "Sep 2.", url:BOGC },
  { date:"2027-10-11", end:"2027-10-13", title:"SPE Annual Technical Conference and Exhibition (ATCE 2027)", org:"Society of Petroleum Engineers", place:"Colorado Convention Center, 700 14th St", city:"Denver, CO", region:"RM", cat:"conf", note:"SPE's flagship meeting comes to Denver. Technical program, registration and call for proposals on atce.org.", url:"https://atce.org/" },
  { date:"2027-11-14", title:"Western Energy Alliance 41st Annual Wildcatter of the Year Gala", org:"Western Energy Alliance", city:"Denver, CO", region:"RM", cat:"social", status:"listing", note:"Date from the AOGR industry calendar; venue and time not posted. Confirm on the Alliance calendar.", url:"https://members.westernenergyalliance.org/alliance-calendar" },
  { date:"2027-12-02", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:BOGC_PLACE, city:"Billings, MT", region:"RM", cat:"industry", note:BOGC_NOTE + "Oct 28.", url:BOGC },

  // ---- National & online ----
  { date:"2027-02-02", end:"2027-02-04", title:"SPE Hydraulic Fracturing Technology Conference and Exhibition", org:"Society of Petroleum Engineers", place:"The Woodlands Waterway Marriott Hotel & Convention Center", city:"The Woodlands, TX", region:"NAT", cat:"conf", note:"Early-bird registration through Jan 6, 2027.", url:"https://www.spe-events.org/hydraulicfracturing" },
  { date:"2027-02-18", end:"2027-02-20", title:"SPE North America Student Symposium & PetroBowl", org:"Society of Petroleum Engineers · University of Tulsa student chapter", place:"Keplinger Hall, University of Tulsa", city:"Tulsa, OK", region:"NAT", cat:"conf", note:"Theme: Beyond the Barrel. For SPE student members; PetroBowl registered separately.", url:"https://www.spe.org/events/spe-north-america-student-symposium/2027/" },
  { date:"2027-03-09", end:"2027-03-11", title:"SPE/IADC International Drilling Conference and Exhibition", org:"SPE & IADC", place:"Stavanger Forum", city:"Stavanger, Norway", region:"NAT", cat:"conf", note:"The main SPE/IADC drilling conference; held in Stavanger in odd years (2026 was in Galveston).", url:SPE_CAL },
  { date:"2027-03-23", end:"2027-03-24", title:"SPE/ICoTA Well Intervention Conference and Exhibition", org:"SPE & ICoTA", city:"The Woodlands, TX", region:"NAT", cat:"conf", note:"Coiled tubing and well intervention.", url:SPE_CAL },
  { date:"2027-03-31", end:"2027-04-01", title:"SPE Workshop: Refracturing", org:"Society of Petroleum Engineers", city:"San Antonio, TX", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-04-05", end:"2027-04-07", title:"SPE Workshop: Drilling and Completions", org:"Society of Petroleum Engineers", city:"Banff, AB", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-04-13", end:"2027-04-14", title:"AADE National Technical Conference & Exhibition", org:"American Association of Drilling Engineers", place:"Bush Convention Center, 105 N Main St", city:"Midland, TX", region:"NAT", cat:"conf", url:"https://aade.org/about-aade/aade-calendar/aade-national-technical-conference-exhibition-2027" },
  { date:"2027-04-26", end:"2027-04-29", title:"Williston Basin Petroleum Conference", org:"Williston Basin Petroleum Conference (Saskatchewan & North Dakota)", place:"Delta Hotels Regina", city:"Regina, SK", region:"NAT", cat:"conf", note:"Bakken/Williston Basin conference, alternating between North Dakota and Saskatchewan. Main program Apr 27–28; core workshop Apr 26 and polymer flooding short course Apr 29 (separate registration, PTRC offices).", url:"https://wbpc.ca" },
  { date:"2027-05-03", end:"2027-05-05", title:"URTeC 2027 (Unconventional Resources Technology Conference)", org:"SPE, AAPG & SEG", place:"Reliant Park", city:"Houston, TX", region:"NAT", cat:"conf", note:"Co-located with OTC.", url:"https://urtec.org/" },
  { date:"2027-05-03", end:"2027-05-05", title:"Offshore Technology Conference (OTC 2027)", org:"OTC", place:"Reliant Park", city:"Houston, TX", region:"NAT", cat:"conf", note:"Co-located with URTeC.", url:"https://2027.otcnet.org" },
  { date:"2027-05-25", end:"2027-05-27", title:"SPE Western Regional Meeting", org:"Society of Petroleum Engineers", city:"Anchorage, AK", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-09-21", end:"2027-09-23", title:"SPE Permian Basin Energy Conference and Exhibition", org:"Society of Petroleum Engineers", city:"Midland, TX", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-09-28", end:"2027-09-29", title:"IADC/SPE Managed Pressure Drilling & Underbalanced Operations Conference", org:"IADC & SPE", city:"Dallas, TX", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-09-29", title:"NCEES PE Petroleum exam", org:"NCEES", place:"Pearson VUE test centers", city:"", region:"NAT", cat:"club", cost:"$400 to NCEES (state board fees extra)", note:"Offered once a year, computer-based: 85 questions in an 8.5-hour exam (9.5-hour appointment). Get board approval and book a Pearson seat early; seats can be reserved up to a year ahead.", url:"https://ncees.org/exams/pe-exam/petroleum/" },
  { date:"2027-11-01", end:"2027-11-03", title:"SPE Montney/Duvernay Symposium", org:"Society of Petroleum Engineers", city:"Banff, AB", region:"NAT", cat:"conf", url:SPE_CAL },
  { date:"2027-11-29", end:"2027-12-02", title:"SPE Thermal Well Integrity and Production Symposium", org:"Society of Petroleum Engineers", city:"Banff, AB", region:"NAT", cat:"conf", url:SPE_CAL }
  ],
  expected: [
    { month:1, when:"Monthly, Sept–May", title:"SPE Denver Section general meetings", org:"SPE Denver Section", last:"Dec 16, 2026 (Hotel Monaco, DL Neil Haddock)", city:"Denver, CO", region:"RM", url:"https://denverspe.org/events/list/" },
    { month:3, when:"Quarterly", title:"Wyoming Enhanced Oil Recovery Commission meetings", org:"Enhanced Oil Recovery Commission", last:"Nov 11, 2026 (virtual)", city:"Casper, WY / online", region:"WY", url:"https://eorc.wy.gov/meetings.html" },
    { month:3, when:"Mid-March", title:"SPE Canadian Energy Technology Conference", org:"SPE Canada", last:"Mar 12–13, 2026 (Calgary)", city:"Calgary, AB", region:"NAT", url:"https://www.spe-events.org/canadianenergytechnology" },
    { month:4, when:"Mid-April", title:"Jocko Evans SPE Technical Symposium & Golf Tournament", org:"Montana Tech SPE student chapter", last:"Apr 16–18, 2026 (31st annual)", city:"Butte, MT", region:"RM", url:"https://www.mtech.edu/student-life/clubs/spe/symposium/index.html" },
    { month:8, when:"August", title:"SPE Denver Golf Tournament", org:"SPE Denver Section", last:"Aug 7, 2026 (The Ridge at Castle Pines North)", city:"Castle Pines, CO", region:"RM", url:"https://events.humanitix.com/2026-denver-spe-golf-tournament" },
    { month:8, when:"Mid-August", title:"PAW Annual Meeting & golf tournament", org:"Petroleum Association of Wyoming", last:"Aug 17–18, 2026 (Sheridan Inn, Sheridan)", city:"Wyoming", region:"WY", url:"https://pawyo.org/annual-meeting/" },
    { month:9, when:"September", title:"Western Energy Alliance Annual Meeting", org:"Western Energy Alliance", last:"Sep 10–11, 2025", city:"TBA", region:"RM", url:"https://westernenergyalliance.org/" },
    { month:10, when:"Fall", title:"Rockies Petroleum Conference (COGA, PAW & UPA)", org:"COGA, Petroleum Association of Wyoming & Utah Petroleum Association", last:"Aug 27–28, 2025 (Laramie); AOGR lists October 2027 in Denver, unconfirmed", city:"Denver, CO", region:"RM", url:"https://pawyo.org/rpc-agenda" },
    { month:10, when:"October", title:"Wyoming's Energy Future Symposium", org:"UW School of Energy Resources & Wold Foundation", last:"Oct 22, 2026", city:"Wyoming", region:"WY", url:"https://www.uwyo.edu/ser/events/conferences/wyomings-energy-future/index.html" },
    { month:10, when:"October", title:"COGA Energy Summit", org:"Colorado Oil & Gas Association", last:"Oct 9, 2025", city:"Denver, CO", region:"RM", url:"https://www.coga.org/" },
    { month:12, when:"Early December", title:"Midland CO2 Conference", org:"CO2 Conference", last:"Dec 7–9, 2026 (32nd annual, Bush Convention Center)", city:"Midland, TX", region:"NAT", url:"https://www.aogr.com/web-exclusives/calendar/2026" },
    { month:12, when:"December", title:"PAW Wildlife & Reclamation Conference", org:"Petroleum Association of Wyoming", last:"Dec 10, 2026 (18th annual, Ramkota, Casper)", city:"Casper, WY", region:"WY", url:"https://pawyo.org/reclamation-conference/" },
    { month:12, when:"December", title:"SPE Denver Young Professionals holiday party", org:"SPE Denver Section", last:"Dec 8, 2026 (Snowbahn, Centennial)", city:"Denver area, CO", region:"RM", url:"https://denverspe.org/events/list/" }
  ],
  weekly: [
    { title:"WOGCC hearings", url:WOGCC, detail:"Second Tuesday of each month at 9 AM in Casper, in person, with a YouTube stream. Check the Hearing Docket for filing deadlines." },
    { title:"Colorado ECMC hearings", url:"https://ecmc.colorado.gov/hearings/attend-the-upcoming-hearing", detail:"Usually Wednesdays in Denver; agendas posted about a week ahead on the ECMC hearings calendar." },
    { title:"North Dakota oil & gas hearings", url:"https://www.dmr.nd.gov/oilgas/docketindex.asp", detail:"Monthly Wednesday and Thursday dockets in Bismarck (9 AM Central). The 2027 hearing schedule is linked from the docket index." },
    { title:"Section luncheons & lectures", url:"https://www.spe.org/dl/current-distinguished-lecturers/", detail:"SPE Denver holds monthly lunch meetings; the SPE Wyoming Petroleum Section holds Friday lunch talks in Casper (RSVP via the WGA office). The 2026–27 SPE Distinguished Lecturers tour sections through May 2027. AADE Rocky Mountain posts quarterly tech talks for members at aaderockies.org." },
    { title:"Webinars", url:"https://www.eoriwyoming.org/events", detail:"EORI's EOR Insights series (free, roughly quarterly), the SPE/IOGCC regulator webinar series (Wednesdays, every one to two months) and SPE technical-section webinars on SPE Connect." }
  ],
  pending: []
};
})();
