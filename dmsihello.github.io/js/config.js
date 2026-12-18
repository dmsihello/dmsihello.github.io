/* ==========================================================================
   DMSI SITE SETTINGS: the only file you need to edit to
   (1) switch on the Apply buttons and (2) add photos to the galleries.
   ========================================================================== */

window.DMSI_CONFIG = {

  /* ---- 1. GOOGLE FORM LINKS FOR APPLICATIONS ----------------------------
     Paste the link to your Google Form between the quotation marks.
     - "us"      : DMSI US (Kalamazoo)
     - "uk"      : DMSI UK (Leeds)
     - "general" : used by any Apply button that has no edition-specific link
                   (so one form for both editions? fill in only "general").
     Leave a link empty ("") and its button shows "Applications opening soon".
     Once a link is filled in, every Apply button on the site switches on. */
  applyForms: {
    general: "",
    us: "https://forms.gle/ihqQkdpT5qwtiLTs8",
    uk: "https://forms.gle/bqDPWUjjxcqevZ4J8"
  },

  /* Label on the Apply buttons, and the text shown while a form is not set. */
  applyLabel: "Apply now",
  closedLabel: "Applications opening soon"
};

/* ---- 2. PHOTO GALLERIES -------------------------------------------------
   Save a photo into the matching folder under assets/gallery/, then add a line
   for it below. Each line looks like:
     { src: "assets/gallery/year-by-year/2026/leeds-01.jpg",
       alt: "Describe the photo for screen-reader users",
       caption: "Optional caption shown under the photo",
       region: "uk" },                       <- "us" or "uk" (optional)
   Lightning-talk photos can also carry a  year: 2025  so visitors can filter.
   Tip: resize photos to about 1600 pixels wide before uploading. */

window.DMSI_GALLERIES = {

  /* Year by Year page: one gallery per year */
  "year-2026":    [ ],
  "year-2025":    [ ],
  "year-2024":    [ ],
  "year-earlier": [ ],

  /* Lightning Talks page */
  "lightning-talks": [ ]
};


/* ---- 3. LIGHTNING-TALK PHOTOS -------------------------------------------
   To show a photo on the Lightning Talks page, type its ID (the name on the
   contact sheet, e.g. "leeds-2026-04") between the brackets below, in quotes,
   separated by commas. Example:
     window.DMSI_LIGHTNING_IDS = ["leeds-2026-04", "kalamazoo-2026-05"];
   The photo and its caption are taken from the catalogue underneath. */
window.DMSI_LIGHTNING_IDS = [
  "dc-2023-02",
  "kalamazoo-2026-03",
  "kalamazoo-2026-04",
  "kalamazoo-2026-07",
  "kalamazoo-2026-08",
  "leeds-2025-01",
  "south-bend-2024-02",
  "south-bend-2024-03",
  "south-bend-2024-04",
  "south-bend-2024-05",
  "south-bend-2024-06"
];

window.DMSI_PHOTOS = {
 "dc-2023-01": {
  "alt": "A speaker at a podium in the NYU Washington DC event room, with US and NYU flags behind",
  "caption": "NYU Washington DC, 22 February 2023",
  "region": "us",
  "year": 2023
 },
 "dc-2023-02": {
  "alt": "A presenter at the podium beside a large screen showing a digital manuscript library website",
  "caption": "NYU Washington DC, 22 February 2023",
  "region": "us",
  "year": 2023
 },
 "south-bend-2024-01": {
  "alt": "Participants around a table of manuscripts while an illuminated page is projected on screen",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-02": {
  "alt": "A speaker at a lectern beside a projected manuscript page and its description",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-03": {
  "alt": "A presenter in front of a slide about recovering text through multispectral photography",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-04": {
  "alt": "An audience seated in a classroom listening to presentations",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-05": {
  "alt": "Participants working at laptops along a counter during an afternoon workshop",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-06": {
  "alt": "An instructor presenting a medieval illustration on a wall screen to workshop participants",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "south-bend-2024-07": {
  "alt": "A small group around a seminar table during a workshop",
  "caption": "University of Notre Dame, South Bend, 13 March 2024",
  "region": "us",
  "year": 2024
 },
 "boston-2025-01": {
  "alt": "Participants and instructors gathered around tables of manuscripts and a book cradle in a library reading room",
  "caption": "Digitization Workshop, Cambridge &amp; Boston, 19 March 2025",
  "region": "us",
  "year": 2025
 },
 "boston-2025-02": {
  "alt": "An illuminated manuscript page with a painted miniature and decorated borders",
  "caption": "Digitization Workshop, Cambridge &amp; Boston, 19 March 2025",
  "region": "us",
  "year": 2025
 },
 "boston-2025-03": {
  "alt": "An instructor photographing a small object inside a light tent on a tripod",
  "caption": "Photogrammetry for Artefacts, Cambridge &amp; Boston, 19 March 2025",
  "region": "us",
  "year": 2025
 },
 "boston-2025-04": {
  "alt": "Participants working together at laptops in a library reading room",
  "caption": "Photogrammetry for Artefacts, Cambridge &amp; Boston, 19 March 2025",
  "region": "us",
  "year": 2025
 },
 "leeds-2025-01": {
  "alt": "A presenter pointing at a projected slide of medieval shorthand characters",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-02": {
  "alt": "A presenter beside a screen showing a manuscript page next to its transcription",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-03": {
  "alt": "A presenter with a slide showing a pie chart of manuscripts by item type",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-04": {
  "alt": "A projected network graph of linked people and places during a presentation",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-05": {
  "alt": "Participants at laptops looking at projected manuscript illuminations",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-06": {
  "alt": "A speaker gesturing in front of a projected map of a medieval journey",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-07": {
  "alt": "Presenters standing before a slide on low-cost multispectral imaging of manuscripts",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "leeds-2025-08": {
  "alt": "Presenters beside a screen showing a video call with remote participants",
  "caption": "University of Leeds, 11 July 2025",
  "region": "uk",
  "year": 2025
 },
 "kalamazoo-2026-01": {
  "alt": "Participants in a lecture hall at the opening session, with the DMSI US 2026 title slide projected",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-02": {
  "alt": "The Legacy Collections Center building at Western Michigan University under a cloudy sky",
  "caption": "Legacy Collections Center, Western Michigan University, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-03": {
  "alt": "A presenter beside a projected aerial photograph of an archaeological site",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-04": {
  "alt": "A presenter beside a projected overhead photograph of a domed ceiling",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-05": {
  "alt": "A presenter beside a slide titled An Embodied Medieval Experience",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-06": {
  "alt": "A group photo of DMSI participants standing in front of a projection screen",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-07": {
  "alt": "Presenters speaking to participants beside a slide on troubleshooting research",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "kalamazoo-2026-08": {
  "alt": "A projected manuscript image and transcription during a workshop session",
  "caption": "Western Michigan University, Kalamazoo, 13 May 2026",
  "region": "us",
  "year": 2026
 },
 "leeds-2026-01": {
  "alt": "A presenter at the front of a room beside a slide about open datasets for medieval studies",
  "caption": "University of Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-02": {
  "alt": "A full room of participants listening to a presentation",
  "caption": "University of Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-03": {
  "alt": "Participants seated at tables during a session on local language models",
  "caption": "University of Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-04": {
  "alt": "Presenters in front of a slide titled Nodegoat Curious",
  "caption": "University of Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-05": {
  "alt": "A presenter beside a screen showing photographs of manuscripts",
  "caption": "University of Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-06": {
  "alt": "Participants chatting at the evening reception",
  "caption": "Evening reception, Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 },
 "leeds-2026-07": {
  "alt": "Two attendees talking by the doors to an outdoor terrace at the reception",
  "caption": "Evening reception, Leeds, 10 July 2026",
  "region": "uk",
  "year": 2026
 }
};

(function () {
  var out = [];
  (window.DMSI_LIGHTNING_IDS || []).forEach(function (id) {
    var p = window.DMSI_PHOTOS[id];
    if (p) out.push({ src: 'assets/photos/' + id + '.jpg', alt: p.alt, caption: p.caption, region: p.region, year: p.year });
  });
  if (out.length) window.DMSI_GALLERIES['lightning-talks'] = out;
})();
