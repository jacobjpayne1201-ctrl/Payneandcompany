/* ─────────────────────────────────────────────────────────────────────────
   FOR LEASE — every space shown in the "For Lease" section lives here.

   To ADD a space:    copy one { ... } block below, paste it into the list,
                      and change the details. Keep the comma between blocks.
   To REMOVE a space: delete its { ... } block (or set  hidden: true ).
   To MARK IT LEASED: set  status: "Leased"  — it stays on the page, greyed.

   Fields
     id        short unique name, letters/numbers/dashes only
     type      "Retail", "Office", "Industrial", "Flex" … (filter buttons are
               made automatically from whatever types you use)
     status    "Available Now", "Coming Soon", "Leased"
     title     usually the street address
     city      shown under the title
     size      e.g. "1,296 SF"          (leave "" if unknown)
     rent      e.g. "$2,000 / month"    (leave "" to show "Call for pricing")
     lease     e.g. "NNN", "Gross", "Modified Gross"
     summary   one or two sentences for the card
     details   longer description shown when someone opens the listing
     specs     any extra rows for the details table: [ "Label", "Value" ]
     note      optional highlighted line (a special, a concession, etc.)
     photos    [ "images/file-name.jpg", "Short description of the photo" ]
               First photo is the cover. Put the image files in /images.
               The description is read aloud to blind visitors, so say what
               the photo shows (e.g. "Private office with window"), not "photo 1".
               Leave the list empty  []  to show a "Photos coming soon" panel.
   ───────────────────────────────────────────────────────────────────────── */

window.LISTINGS = [
  {
    id: "2105-templeton-gap",
    type: "Retail",
    status: "Available Now",
    title: "2105 Templeton Gap Road",
    city: "Colorado Springs, Colorado",
    size: "1,296 SF",
    rent: "$2,000 / month",
    lease: "NNN",
    summary:
      "Freestanding retail building with its own parking on a busy east-side corridor. Ready for a tenant to finish to their own use.",
    details:
      "A freestanding retail building with its own parking, sitting on one of the busier east-side corridors in town. Open main floor with stained concrete and track lighting, a front room with arched windows, a private office, a back service area, and a restroom. Ready for a tenant to move in and finish to their own use.",
    specs: [
      ["Building", "1,296 SF (per assessor)"],
      ["Best Use", "Retail, office, or service"],
      ["Parking", "Dedicated off-street"],
      ["Availability", "Immediate"],
    ],
    note: "Year one taxes and insurance included in the $2,000.",
    photos: [
      ["images/2105-tgap-exterior-front.jpg", "Front exterior and parking lot"],
      ["images/2105-tgap-interior-main.jpg", "Main floor looking toward the front room"],
      ["images/2105-tgap-interior-open.jpg", "Open main floor with stained concrete"],
      ["images/2105-tgap-front-room.jpg", "Front room with arched windows"],
      ["images/2105-tgap-office.jpg", "Private office"],
      ["images/2105-tgap-back-room.jpg", "Back service area with utility sink"],
      ["images/2105-tgap-restroom.jpg", "Restroom"],
      ["images/2105-tgap-exterior-side.jpg", "Side exterior"],
    ],
  },

  {
    // ▼ OFFICE SPACE — fill in the address, size, rent and photos, then
    //   change status to "Available Now".
    id: "office-space",
    type: "Office",
    status: "Coming Soon",
    title: "Office Space",
    city: "Colorado Springs, Colorado",
    size: "",
    rent: "",
    lease: "",
    summary:
      "Private office space owned and managed by Payne & Company. Details and photos coming soon — reach out to be first in line.",
    details:
      "Office space owned and managed directly by Payne & Company. We're finishing the details now. Reach out and we'll walk you through the space, the terms, and the timing before it's listed anywhere else.",
    specs: [
      ["Best Use", "Professional office"],
    ],
    note: "",
    photos: [],
  },
];
