/* ============================================================
   EDIT YOUR DETAILS HERE. Everything on the page comes from this file.
   Leave a text field as "" to hide that part.
   ============================================================ */
const CONFIG = {
  // Celebrant and occasion
  name: "Orianna",
  pageTitle: "Orianna's 7th Birthday",       // browser tab title
  coverTop: "You're Invited!",               // line above the envelope
  coverHint: "Tap to Open",                  // line under the envelope
  heroKicker: "A Fairytale Celebration for",
  heroNumber: "7",
  heroSuffix: "th",
  heroWord: "Birthday",
  birthdayLabel: "7th Birthday",             // small text on the envelope card
  occasion: "Fairytale Birthday Party",
  heroSubtitle: "Step into an enchanted kingdom and celebrate with our little fairy princess.",
  photo: "image/orianna-hero.jpg",
  photoPos: "50% 30%",                       // where her face sits in the arch ("x% y%")

  // Music + sound effects (the song starts when the envelope is tapped)
  music: "audio/song.mp3",                   // change to your own .mp3 any time
  musicVolume: 0.45,                         // 0 (silent) to 1 (full)
  soundEffects: true,                        // chime when opening, sparkle when sliding photos

  // Date and place (Philippine time)
  dateISO: "2026-12-20T13:00:00+08:00",
  durationHours: 4,                          // length of the calendar event (change if needed)
  timeZone: "Asia/Manila",
  dateText: "",                              // leave empty to build it from dateISO
  partyTime: "1:00 PM",
  venueName: "Terrazza de Sto. Tomas Clubhouse",
  venueAddress: "Sto. Tomas City",
  venuePin: "",                              // optional exact pin like "14.1067, 121.1410" for better directions

  // Messages
  inviteMessage: "Once upon a time, a little girl turned seven. With grateful hearts, we invite you to join Orianna in an enchanted kingdom of castles, butterflies, fairy wings and starlight wishes for her very special day.",
  closingMessage: "Your presence will make our fairytale even more magical. We can't wait to celebrate with you!",
  hostsLabel: "",                            // e.g. "With love, her parents"
  hosts: "",                                 // e.g. "Mr. & Mrs. Surname"  (hidden when empty)
  family: "Orianna",                         // signature at the bottom

  // The Court of Seven (hidden when the list is empty)
  courtEyebrow: "Her special people",
  courtTitle: "The Court of Seven",
  courtMessage: "Seven friends and family in each group, all part of Orianna's fairytale day.",
  court: [
    { title: "7th Gentlemen of the Clan", names: ["Kuya Khalil", "Kuya Iko", "Drake", "Kuya Stifler", "Tyler", "Jayes", "Sebastian"] },
    { title: "7th Starlight Wishes", names: ["Avery", "Alodia", "Bria Allison", "Tiffany", "Jairyx", "Raila", "Pia"] },
    { title: "7th Pops of Color", names: ["JC", "Zion", "Adam", "Julio", "Gabe", "Claude", "Lukas"] },
    { title: "7th Enchanted Treasures", names: ["Nala", "Alcy", "Amaris", "Jada", "Livia", "Sandrine", "Bella"] }
  ],

  // Dress code (set dressTheme to "" to hide the section)
  dressTheme: "Fairytale Pastels",
  dressNote: "Soft lilac, pink, mint and white would look lovely in our photos.",
  dressColors: [
    { name: "Lilac", hex: "#d9c2f3" },
    { name: "Blush", hex: "#f9c9e0" },
    { name: "Mint", hex: "#cdeed7" },
    { name: "Cream", hex: "#fff6e3" },
    { name: "White", hex: "#ffffff" }
  ],

  // Gift guide: set giftMessage to "" to hide. Add { label, value } rows for GCash, bank, etc.
  giftEyebrow: "A little note",
  giftTitle: "Gift Guide",
  giftMessage: "",
  giftDetails: [
    // { label: "GCash", value: "09XX XXX XXXX" }
  ],

  // RSVP / questions (shown only when you fill in a link or a number)
  greetEyebrow: "Will you join us?",
  greetTitle: "RSVP",
  greetMessage: "Please let us know if you can make it so we can save you a seat in the garden.",
  greetingLink: "",                          // e.g. a Messenger link
  greetButton: "Message Us",
  contactName: "",
  contactNumber: "",

  // Slideshow
  galleryEyebrow: "Our little fairy",
  galleryTitle: "Sweet Moments",
  photoFocus: "50% 25%",
  slideSeconds: 4.5,                         // seconds per photo; 0 turns auto-play off
  photos: [
    { src: "image/little-flower.jpg", caption: "Little flower" },
    { src: "image/little-scholar.jpg", caption: "Little scholar" },
    { src: "image/fairy-princess.jpg", caption: "Fairy princess" }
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
    blush: "#fbd3e6",
    mint: "#d5f1de",
    sky: "#dbe8ff",
    ink: "#41294f"
  }
};
/* ============================ end of settings ============================ */
