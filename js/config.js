/* ============================================================
   EDIT YOUR DETAILS HERE. Everything on the page comes from this file.
   Leave a text field as "" to hide that part.
   Lines marked  >>> FILL IN <<<  are details only you know.
   ============================================================ */
const CONFIG = {
  // Celebrant and occasion
  name: "Orianna",
  pageTitle: "Orianna's 7th Birthday",       // browser tab title
  coverTop: "You're Invited!",               // line above the envelope
  coverHint: "Tap to Open",                  // line under the envelope
  guestParam: "to",                          // personal links: yoursite.com/?to=Tita+Maria  ->  "Dear Tita Maria,"
  guestGreeting: "Dear {name},",             // {name} is replaced by the guest's name
  heroKicker: "A Fairytale Celebration for",
  heroNumber: "7",
  heroSuffix: "th",
  heroWord: "Birthday",
  birthdayLabel: "7th Birthday",             // small text on the envelope card
  occasion: "Fairytale Birthday Party",
  heroSubtitle: "Step into an enchanted kingdom and celebrate with our little fairy princess.",
  photo: "image/orianna-hero.webp",
  photoPos: "50% 30%",                       // where her face sits in the arch ("x% y%")

  // The fairy on the envelope screen and at the bottom of the page
  fairyPhoto: "image/fairy.webp",     // swap in any photo of a fairy (your own, or one you have the rights to use)
  fairyStyle: "cutout",                      // "circle" = round portrait with wings; "cutout" = a fairy photo with a transparent background (PNG/WebP), shown as is

  fairyDecor: true,                          // extra little fairies between the sections (false hides them)

  // Music + sound effects (the song starts when the envelope is tapped)
  music: "audio/song.mp3",                   // change to your own .mp3 any time
  musicVolume: 0.45,                         // 0 (silent) to 1 (full)
  soundEffects: true,                        // chime when opening, sparkle when sliding photos

  // Date and place (Philippine time)
  dateISO: "2026-12-20T13:00:00+08:00",
  durationHours: 4,                          // party length: sets the end time and the calendar event
  timeZone: "Asia/Manila",
  timeZoneLabel: "Philippine Time",          // shown after the time ("" to hide)
  dateText: "",                              // leave empty to build it from dateISO
  partyTime: "1:00 PM",
  venueName: "Terrazza de Sto. Tomas Clubhouse",
  venueAddress: "Sto. Tomas City",           // >>> FILL IN <<< full street address, barangay, province
  venuePin: "14.099168, 121.152149",                              // >>> FILL IN <<< exact pin like "14.1067, 121.1410" (right-click the spot in Google Maps and tap the coordinates)
  wazeButton: true,                          // adds a "Waze" button next to directions

  // Program of the day (shown under the venue card; hidden when empty)
  programTitle: "Program of the Day",
  program: [
    // >>> FILL IN <<< e.g.
    // { time: "1:00 PM", what: "Guest arrival and welcome" },
    // { time: "1:30 PM", what: "Opening program" },
    // { time: "2:30 PM", what: "Games and fairy activities" },
    // { time: "3:30 PM", what: "Lunch and cake" }
  ],

  // Good-to-know notes (hidden when empty)
  notesTitle: "Good to Know",
  notes: [
    // >>> FILL IN <<< e.g.
    // "Parking is available at the clubhouse.",
    // "Siblings are welcome.",
    // "Please tell us about any food allergies when you RSVP.",
    // "The party goes on rain or shine."
  ],

  // Messages
  inviteMessage: "Once upon a time, a little girl turned seven. With grateful hearts, we invite you to join Orianna in an enchanted kingdom of castles, butterflies, fairy wings and starlight wishes for her very special day.",
  closingMessage: "Your presence will make our fairytale even more magical. We can't wait to celebrate with you!",
  hostsLabel: "",                            // e.g. "With love, her parents"
  hosts: "",                                 // e.g. "Mr. & Mrs. Surname"  (hidden when empty)
  family: "Orianna's Family",                // >>> CHECK <<< signature at the bottom, e.g. "Mommy, Daddy & Orianna"

  // The Court of Seven (hidden when the list is empty)
  courtEyebrow: "Her special people",
  courtTitle: "The Court of Seven",
  courtMessage: "Seven friends and family in each group, all part of Orianna's fairytale day.",
  courtNote: "",                             // >>> FILL IN <<< e.g. "Court members, please arrive by 12:00 NN for the group photo."
  court: [
    // optional per group:  attire: "Lilac"   (shown under the group name)
    // optional per group:  info: "Please arrive by 12:00 NN for photos."   (adds a "Tap for details" button on that plaque)
    { title: "7 Gentlemen of the Clan", names: ["Kuya Khalil", "Kuya Iko", "Drake", "Kuya Stifler", "Tyler", "Jayes", "Sebastian"] },
    { title: "7 Starlight Wishes", names: ["Avery", "Alodia", "Bria Allison", "Tiffany", "Jairyx", "Raila", "Pia"] },
    { title: "7 Pops of Color", names: ["JC", "Zion", "Adam", "Julio", "Gabe", "Claude", "Lukas"] },
    { title: "7 Enchanted Treasures", names: ["Nala", "Alcy", "Amaris", "Jada", "Livia", "Sandrine", "Bella"] }
  ],

  // Dress code (set dressTheme to "" to hide the section)
  dressTheme: "Fairytale Pastels",
  dressNote: "Soft lilac, pink, dusty rose, mint and white would look lovely in our photos.",
  dressColors: [
    { name: "Lilac", hex: "#d9c2f3" },
    { name: "Blush", hex: "#f9c9e0" },
    { name: "Dusty Rose", hex: "#d4a0b4" },
    { name: "Mint", hex: "#cdeed7" },
    { name: "Cream", hex: "#fff6e3" },
    { name: "White", hex: "#ffffff" }
  ],

  dressAvoid: "Please kindly avoid black and neon colors.",   // set to "" to hide

  // Gift guide: set giftMessage to "" to hide. Add { label, value } rows for GCash, bank, etc.
  giftEyebrow: "A little note",
  giftTitle: "Gift Guide",
  giftMessage: "Your presence is the greatest gift of all. Thank you for celebrating with us.",
  giftDetails: [
    // { label: "GCash", value: "09XX XXX XXXX" }
  ],

  // RSVP / questions (shown only when you fill in a link or a number)
  greetEyebrow: "Will you join us?",
  greetTitle: "RSVP",
  greetMessage: "Please let us know if you can make it so we can save you a seat at the party.",
  rsvpBy: "",                                // >>> FILL IN <<< e.g. "December 10, 2026"  ->  "Kindly reply by December 10, 2026"
  greetingLink: "",                          // >>> FILL IN <<< e.g. your Messenger link: https://m.me/yourpage
  greetButton: "Message Us",
  contactName: "",                           // e.g. "Mommy Anna"
  contactNumber: "",                         // >>> FILL IN <<< e.g. "0917 123 4567"  (becomes tap-to-call)
  contactViber: true,                        // also shows a Viber button when a number is set

  // Slideshow
  galleryEyebrow: "Our little fairy",
  galleryTitle: "Sweet Moments",
  photoFocus: "50% 25%",
  slideSeconds: 4.5,                         // seconds per photo; 0 turns auto-play off
  photos: [
    // age is optional and appears next to the caption, e.g. age: "Age 2"
    { src: "image/little-flower.webp", caption: "Little flower", age: "" },
    { src: "image/little-scholar.webp", caption: "Little scholar", age: "" }
    // add more:  { src: "image/your-photo.webp", caption: "Fairy princess", age: "Now 7" }
  ],

  // Page colors
  colors: {
    lilac: "#e9d8fd",
    lilacDeep: "#c7a6ee",
    ivory: "#fffaf6",
    cream: "#fff4e0",
    gold: "#dfae3f",
    goldDeep: "#7d5a0c",
    plum: "#6a2c91",
    plumDeep: "#4a1a6b",
    pink: "#c2185b",
    rose: "#b8667f",                         // dusty rose, taken from her gown
    blush: "#fbd3e6",
    mint: "#d5f1de",
    sky: "#dbe8ff",
    ink: "#41294f"
  }
};
/* ============================ end of settings ============================ */