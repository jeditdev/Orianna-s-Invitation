(function () {
  var C = CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- colors ----------
  var map = { lilac: "--lilac", lilacDeep: "--lilac-deep", ivory: "--ivory", cream: "--cream", gold: "--gold", goldDeep: "--gold-deep", plum: "--plum", plumDeep: "--plum-deep", pink: "--pink", rose: "--rose", blush: "--blush", mint: "--mint", sky: "--sky", ink: "--ink" };
  Object.keys(map).forEach(function (k) { if (C.colors && C.colors[k]) document.documentElement.style.setProperty(map[k], C.colors[k]); });

  // ---------- date helpers ----------
  var when = new Date(C.dateISO);
  var dateText = C.dateText || when.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: C.timeZone });

  function fmtTime(d) { return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: C.timeZone }); }
  var endTime = new Date(when.getTime() + (C.durationHours || 4) * 3600000);
  var timeText = isNaN(when.getTime()) ? C.partyTime : (C.durationHours ? fmtTime(when) + " – " + fmtTime(endTime) : fmtTime(when));
  var pageLink = /^https?:/.test(location.protocol) ? location.origin + location.pathname : "";
  var isPin = function (pin) { return !!pin && /^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(pin); };
  function wazeUrl(place, addr, pin) {
    return isPin(pin)
      ? "https://waze.com/ul?ll=" + encodeURIComponent(pin.replace(/\s+/g, "")) + "&navigate=yes"
      : "https://waze.com/ul?q=" + encodeURIComponent(place + ", " + addr) + "&navigate=yes";
  }
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|Viber|MicroMessenger/i.test(navigator.userAgent || "");

  function dirUrl(place, addr, pin) {
    var dest = pin && /^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(pin) ? pin.replace(/\s+/g, "") : place + ", " + addr;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest);
  }

  // ---------- text ----------
  document.title = C.pageTitle || (C.name + "'s Invitation");
  $("coverTop").textContent = C.coverTop;
  (function () {
    try {
      var g = new URLSearchParams(location.search).get(C.guestParam || "to");
      g = g ? g.replace(/[<>]/g, "").trim().slice(0, 40) : "";
      if (g) { $("coverTo").textContent = (C.guestGreeting || "Dear {name},").replace("{name}", g); $("coverTo").hidden = false; }
    } catch (e) { }
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", "You are invited to " + C.name + "'s " + C.occasion.toLowerCase() + " on " + dateText + " at " + C.venueName + ".");
  })();
  $("coverHint").textContent = C.coverHint;
  $("cardTop").textContent = C.birthdayLabel;
  $("cardName").textContent = C.name;
  $("cardBot").textContent = dateText;
  $("heroKicker").textContent = C.heroKicker;
  $("babyName").textContent = C.name + "'s";
  $("heroNumber").textContent = C.heroNumber;
  $("heroSuffix").textContent = C.heroSuffix;
  $("heroWord").textContent = C.heroWord;
  $("heroSub").textContent = C.heroSubtitle;
  $("occasion").textContent = C.occasion;
  $("inviteMsg").textContent = C.inviteMessage;
  $("dateTitle").textContent = dateText;
  $("closeMsg").textContent = C.closingMessage;
  $("family").textContent = C.family;
  $("dressTheme").textContent = C.dressTheme;
  $("dressNote").textContent = C.dressNote;

  if (C.hosts) {
    $("hostsBlock").hidden = false;
    $("hostsLabel").textContent = C.hostsLabel || "";
    $("hosts").textContent = C.hosts;
  }

  document.querySelectorAll(".real-fairy").forEach(function (el) {
    if (C.fairyStyle === "cutout") el.classList.add("cutout");
    var im = el.querySelector(".rf-photo"); if (im && C.fairyPhoto && im.getAttribute("src") !== C.fairyPhoto) im.src = C.fairyPhoto;
  });
  if (C.fairyDecor === false) document.querySelectorAll(".fairy-break").forEach(function (el) { el.hidden = true; });
  var hp = $("heroPhoto");
  if (C.photo) {
    hp.src = C.photo; hp.alt = C.name;
    hp.style.objectPosition = C.photoPos || "50% 30%";
  } else { hp.parentNode.hidden = true; }

  // ---------- event card ----------
  (function () {
    var card = $("cardParty");
    card.querySelector('[data-f="when"]').textContent = dateText;
    card.querySelector('[data-f="time"]').textContent = timeText;
    if (C.timeZoneLabel) { var tzEl = card.querySelector('[data-f="tz"]'); tzEl.textContent = C.timeZoneLabel; tzEl.hidden = false; }
    if (C.wazeButton !== false) { var wz = $("wazeBtn"); wz.href = wazeUrl(C.venueName, C.venueAddress, C.venuePin); wz.hidden = false; }
    card.querySelector('[data-f="venue"]').textContent = C.venueName;
    card.querySelector('[data-f="address"]').textContent = C.venueAddress;
    card.querySelector('[data-f="dir"]').href = dirUrl(C.venueName, C.venueAddress, C.venuePin);
    var end = endTime;
    var details = "Fairytale birthday party at " + C.venueName + ", " + C.venueAddress + ". Party starts at " + C.partyTime + (C.timeZoneLabel ? " (" + C.timeZoneLabel + ")" : "") + "." + (pageLink ? " Invitation: " + pageLink : "");
    function g(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    $("calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(C.pageTitle || "Birthday Party") +
      "&dates=" + g(when) + "/" + g(end) +
      "&details=" + encodeURIComponent(details) +
      "&location=" + encodeURIComponent(C.venueName + ", " + C.venueAddress);

    // One button: iPhone/iPad/Mac get a .ics file (opens Apple Calendar), everyone else opens Google Calendar.
    var isApple = /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent || "") && !inApp;
    if (isApple) $("calBtn").addEventListener("click", function (e) {
      e.preventDefault();
      function esc(t) { return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
      var lines = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Birthday Invitation//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:" + g(when) + "-invitation@birthday",
        "DTSTAMP:" + g(new Date()),
        "DTSTART:" + g(when),
        "DTEND:" + g(end),
        "SUMMARY:" + esc(C.pageTitle || "Birthday Party"),
        "DESCRIPTION:" + esc(details),
        "LOCATION:" + esc(C.venueName + ", " + C.venueAddress),
        "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:The party is tomorrow!", "END:VALARM",
        "END:VEVENT", "END:VCALENDAR"
      ];
      var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var el = document.createElement("a");
      el.href = url; el.download = "birthday-invitation.ics";
      document.body.appendChild(el); el.click();
      setTimeout(function () { document.body.removeChild(el); URL.revokeObjectURL(url); }, 1500);
    });
  })();

  // ---------- program + good to know ----------
  (function () {
    var prog = Array.isArray(C.program) ? C.program : [];
    if (prog.length) {
      $("programBox").hidden = false;
      $("programTitle").textContent = C.programTitle || "Program of the Day";
      prog.forEach(function (it) {
        var li = document.createElement("li");
        var t = document.createElement("b"); t.textContent = it.time || "";
        var w = document.createElement("span"); w.textContent = it.what || "";
        li.appendChild(t); li.appendChild(w); $("programList").appendChild(li);
      });
    }
    var notes = Array.isArray(C.notes) ? C.notes : [];
    if (notes.length) {
      $("notesBox").hidden = false;
      $("notesTitle").textContent = C.notesTitle || "Good to Know";
      notes.forEach(function (n) { var li = document.createElement("li"); li.textContent = n; $("notesList").appendChild(li); });
    }
  })();

  // ---------- court of seven ----------
  (function () {
    var list = Array.isArray(C.court) ? C.court : [];
    if (!list.length) { $("court").hidden = true; return; }
    $("courtEyebrow").textContent = C.courtEyebrow || "";
    $("courtTitle").textContent = C.courtTitle || "";
    $("courtMsg").textContent = C.courtMessage || "";
    if (C.courtNote) { $("courtNote").textContent = C.courtNote; $("courtNote").hidden = false; }
    list.forEach(function (grp) {
      var gi = list.indexOf(grp) % 4;
      var card = document.createElement("article"); card.className = "court-card tone-" + gi;
      var ico = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      ico.setAttribute("class", "court-ico"); ico.setAttribute("aria-hidden", "true");
            ico.innerHTML = '<use href="#' + ["crown", "star", "bloom", "butterfly"][gi] + '"/>';
      var h = document.createElement("h3"); h.textContent = grp.title;
      var attire = null;
      if (grp.attire) { attire = document.createElement("p"); attire.className = "attire"; attire.textContent = grp.attire; }
      var rule = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      rule.setAttribute("class", "rule"); rule.setAttribute("viewBox", "0 0 120 12"); rule.setAttribute("aria-hidden", "true");
      rule.innerHTML = '<path d="M4 6 H48 M72 6 H116" stroke="#dfae3f" stroke-width="2" stroke-linecap="round"/><path d="M60 0 L63 5 L68 6 L63 7 L60 12 L57 7 L52 6 L57 5Z" fill="#dfae3f"/>';
      var ol = document.createElement("ol");
      grp.names.forEach(function (n, i) {
        var li = document.createElement("li");
        var num = document.createElement("i"); num.textContent = (i + 1) + ".";
        var nm = document.createElement("span"); nm.textContent = n;
        li.appendChild(num); li.appendChild(nm); ol.appendChild(li);
      });
      card.appendChild(ico); card.appendChild(h); if (attire) card.appendChild(attire); card.appendChild(rule); card.appendChild(ol);
      var gl = document.createElement("div"); gl.className = "glit"; gl.setAttribute("aria-hidden", "true");
      for (var gk = 0; gk < 16; gk++) {
        var g = document.createElement("i");
        g.style.setProperty("--gx", ((gk * 29 + gi * 13 + 7) % 90 + 5) + "%");
        g.style.setProperty("--gy", ((gk * 47 + gi * 19 + 11) % 88 + 6) + "%");
        g.style.setProperty("--gs", (5 + (gk % 4) * 3) + "px");
        g.style.setProperty("--gd", (2.2 + (gk % 5) * 0.7) + "s");
        g.style.setProperty("--gl", "-" + ((gk * 0.37) % 3).toFixed(2) + "s");
        gl.appendChild(g);
      }
      card.appendChild(gl);
      if (grp.info) {
        var inf = document.createElement("p"); inf.className = "court-info"; inf.textContent = grp.info; inf.hidden = true;
        var hint = document.createElement("button"); hint.type = "button"; hint.className = "court-tap"; hint.textContent = "Tap for details";
        hint.setAttribute("aria-expanded", "false");
        hint.addEventListener("click", function () {
          var open = inf.hidden; inf.hidden = !open;
          hint.textContent = open ? "Hide details" : "Tap for details";
          hint.setAttribute("aria-expanded", open ? "true" : "false");
          card.classList.toggle("opened", open);
        });
        card.appendChild(inf); card.appendChild(hint);
      }
      ["tl", "tr", "bl", "br"].forEach(function (pos) {
        var o = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        o.setAttribute("class", "orn " + pos); o.setAttribute("viewBox", "0 0 60 60"); o.setAttribute("aria-hidden", "true");
        o.innerHTML = '<use href="#orn"/>'; card.appendChild(o);
      });
      ["top", "bot"].forEach(function (pos) {
        var cr = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        cr.setAttribute("class", "crest " + pos); cr.setAttribute("viewBox", "0 0 60 24"); cr.setAttribute("aria-hidden", "true");
        cr.innerHTML = '<use href="#crest"/>'; card.appendChild(cr);
      });
      $("courtGrid").appendChild(card);
    });
  })();

  // ---------- dress code ----------
  if (!C.dressTheme) { $("dress").hidden = true; }
  else {
    (C.dressColors || []).forEach(function (c) {
      var d = document.createElement("div"); d.className = "sw";
      var i = document.createElement("i"); i.style.background = c.hex;
      var hx = String(c.hex || "").replace("#", ""); if (hx.length === 3) hx = hx.replace(/./g, "$&$&");
      if (hx.length === 6 && (0.299 * parseInt(hx.substr(0, 2), 16) + 0.587 * parseInt(hx.substr(2, 2), 16) + 0.114 * parseInt(hx.substr(4, 2), 16)) / 255 > 0.88) i.className = "light"; i.setAttribute("role", "img"); i.setAttribute("aria-label", c.name);
      var s = document.createElement("span"); s.textContent = c.name;
      d.appendChild(i); d.appendChild(s); $("swatches").appendChild(d);
    });
    if (C.dressAvoid) { $("dressAvoid").textContent = C.dressAvoid; $("dressAvoidBox").hidden = false; }
  }

  // ---------- gifts ----------
  (function () {
    if (!C.giftMessage) return;
    $("gift").hidden = false;
    $("giftEyebrow").textContent = C.giftEyebrow || "";
    $("giftTitle").textContent = C.giftTitle || "Gift Guide";
    $("giftMsg").textContent = C.giftMessage;
    (C.giftDetails || []).forEach(function (g) {
      var d = document.createElement("div"); d.className = "gift-item";
      var s = document.createElement("small"); s.textContent = g.label;
      var p = document.createElement("p"); p.textContent = g.value;
      d.appendChild(s); d.appendChild(p); $("giftList").appendChild(d);
    });
  })();

  // ---------- RSVP / contact ----------
  (function () {
    var link = C.greetingLink, num = C.contactNumber;
    if (!link && !num) return;
    $("greet").hidden = false;
    $("greetEyebrow").textContent = C.greetEyebrow || "";
    $("greetTitle").textContent = C.greetTitle || "RSVP";
    $("greetMsg").textContent = C.greetMessage || "";
    if (link) { var b = $("greetBtn"); b.href = link; b.textContent = C.greetButton || "Message Us"; b.hidden = false; }
    if (C.rsvpBy) { $("rsvpBy").textContent = "Kindly reply by " + C.rsvpBy; $("rsvpBy").hidden = false; }
    if (num) {
      var digits = String(num).replace(/[^\d+]/g, "");
      var intl = digits.replace(/^\+/, "").replace(/^0/, "63");           // 0917... -> 63917...
      $("contactLabel").textContent = C.contactName ? "Contact " + C.contactName : "Contact";
      var ct = $("contactText"); ct.textContent = num; ct.href = "tel:+" + intl;
      $("contactLine").hidden = false;
      if (C.contactViber !== false) { var vb = $("viberBtn"); vb.href = "viber://chat?number=%2B" + intl; vb.hidden = false; }
    }
  })();

  // ---------- butterflies + falling sparkles ----------
  var fl = $("flutter");
  var lite = (window.innerWidth < 560) || ((navigator.hardwareConcurrency || 8) <= 4);
  var spots = [
    { x: "8%", y: "72%", s: "28px", d: "16s", l: "0s", c1: "#c084fc", c2: "#f472b6" },
    { x: "84%", y: "64%", s: "22px", d: "19s", l: "-5s", c1: "#f472b6", c2: "#a78bfa" },
    { x: "70%", y: "88%", s: "32px", d: "22s", l: "-9s", c1: "#a78bfa", c2: "#f9a8d4" },
    { x: "22%", y: "92%", s: "20px", d: "18s", l: "-3s", c1: "#f9a8d4", c2: "#c084fc" },
    { x: "46%", y: "80%", s: "24px", d: "24s", l: "-12s", c1: "#e879f9", c2: "#fbcfe8" }
  ];
  spots.slice(0, lite ? 3 : spots.length).forEach(function (p) {
    var b = document.createElement("div"); b.className = "bf";
    b.style.setProperty("--x", p.x); b.style.setProperty("--y", p.y); b.style.setProperty("--s", p.s);
    b.style.setProperty("--d", p.d); b.style.setProperty("--l", p.l);
    b.style.setProperty("--c1", p.c1); b.style.setProperty("--c2", p.c2);
    b.innerHTML = '<svg viewBox="0 0 40 32"><use href="#butterfly"/></svg>';
    fl.appendChild(b);
  });
  for (var pi = 0; pi < (lite ? 16 : 34); pi++) {
    var sp = document.createElement("i"); sp.className = "spk";
    sp.style.setProperty("--px", ((3 + pi * 7) % 97) + "%");
    if (pi % 3 === 1) sp.className += " pink"; else if (pi % 3 === 2) sp.className += " white";
    sp.style.setProperty("--sz", (9 + (pi % 4) * 3) + "px");
    sp.style.setProperty("--d", (14 + (pi * 7) % 11) + "s");
    sp.style.setProperty("--l", "-" + ((pi * 5) % 17) + "s");
    sp.style.setProperty("--sw", (pi % 2 ? 40 : -40) + "px");
    fl.appendChild(sp);
  }
  for (var ti = 0; ti < (lite ? 14 : 30); ti++) {
    var st = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    st.setAttribute("class", "tw");
    st.style.setProperty("--x", ((ti * 37 + 11) % 96) + "%");
    st.style.setProperty("--y", ((ti * 53 + 7) % 90) + "%");
    st.style.setProperty("--s", (8 + (ti % 4) * 3) + "px");
    st.style.setProperty("--l", "-" + ((ti * 7) % 30) / 10 + "s");
    st.innerHTML = '<use href="#star"/>';
    fl.appendChild(st);
  }
  if (reduce) fl.hidden = true;

  // ---------- sounds (made with the Web Audio API, no files needed) ----------
  var AC = null, muted = false;
  function ac() {
    if (!AC) { var A = window.AudioContext || window.webkitAudioContext; if (A) AC = new A(); }
    if (AC && AC.state === "suspended") AC.resume();
    return AC;
  }
  function bell(freq, at, dur, vol) {
    if (muted || C.soundEffects === false) return;
    var a = ac(); if (!a) return;
    var t = a.currentTime + at;
    var o1 = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(), g2 = a.createGain();
    o1.type = "sine"; o2.type = "sine"; o1.frequency.value = freq; o2.frequency.value = freq * 2.76;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.value = 0.22;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(a.destination);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function chime() { [1047, 1319, 1568, 2093, 2637].forEach(function (f, i) { bell(f, i * 0.11, 1.8, 0.11); }); }
  function twinkle() { bell(1976, 0, 0.7, 0.05); bell(2637, 0.08, 0.7, 0.04); }

  // ---------- background song ----------
  var audio = null, musicBtn = null;
  function startMusic() {
    if (!C.music || audio) return;
    audio = new Audio(C.music);
    audio.loop = true; audio.preload = "auto";
    audio.volume = (typeof C.musicVolume === "number") ? C.musicVolume : 0.45;
    musicBtn = document.createElement("button");
    musicBtn.type = "button"; musicBtn.className = "music-btn"; musicBtn.hidden = true;
    musicBtn.setAttribute("aria-label", "Pause music"); musicBtn.textContent = "♪";
    document.body.appendChild(musicBtn);
    function sync() {
      var on = !audio.paused;
      muted = !on;
      musicBtn.classList.toggle("off", !on);
      musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
    }
    audio.addEventListener("play", sync); audio.addEventListener("pause", sync);
    audio.addEventListener("error", function () { musicBtn.hidden = true; muted = false; });
    musicBtn.addEventListener("click", function () { if (audio.paused) { audio.play().catch(function () { }); } else { audio.pause(); } });
    var p = audio.play();
    if (p && p.then) p.then(function () { musicBtn.hidden = false; sync(); }).catch(function () { musicBtn.hidden = false; sync(); });
    else musicBtn.hidden = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && !audio.paused) { audio.pause(); audio._auto = true; }
      else if (!document.hidden && audio._auto) { audio._auto = false; audio.play().catch(function () { }); }
    });
  }

  // ---------- envelope ----------
  var cover = $("cover"), env = $("env"), opened = false;
  function burst() {
    if (reduce) return;
    var r = env.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.45;
    for (var i = 0; i < 22; i++) {
      var s = document.createElement("i"); s.className = "burst";
      var a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 150;
      s.style.left = cx + "px"; s.style.top = cy + "px";
      s.style.setProperty("--bx", Math.cos(a) * d + "px"); s.style.setProperty("--by", Math.sin(a) * d + "px");
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 1400); })(s);
    }
  }
  function finishOpen() {
    document.documentElement.classList.remove("locked");
    window.scrollTo(0, 0);
    cover.classList.add("gone");
    setTimeout(function () { cover.style.display = "none"; }, 1000);
  }
  env.addEventListener("click", function () {
    if (opened) return;
    opened = true;
    ac(); chime(); burst();
    cover.classList.add("opening");
    env.classList.add("open");
    env.setAttribute("aria-label", "Invitation opening");
    setTimeout(finishOpen, reduce ? 150 : 2200);
    startMusic();
  });

  // ---------- slideshow ----------
  $("galEyebrow").textContent = C.galleryEyebrow;
  $("galTitle").textContent = C.galleryTitle;
  (function () {
    var photos = Array.isArray(C.photos) ? C.photos : [];
    if (!photos.length) { $("gallery").hidden = true; return; }

    var root = $("show"), track = $("showTrack"), dots = $("showDots");
    var cap = $("showCap"), prev = $("showPrev"), next = $("showNext");
    var frame = $("showFrame");
    var slides = [], dotEls = [];
    var cur = 0, timer = null, inView = false;
    var transitionTimer = null, transitioning = false, queuedSteps = 0;
    var reduceMotion = reduce;

    // Pre-create every slide and start loading images early. This avoids a
    // blank/flickering frame when the carousel advances to an unloaded photo.
    photos.forEach(function (p, i) {
      var slide = document.createElement("div");
      slide.className = "show-slide";
      slide.setAttribute("aria-hidden", "true");

      var im = document.createElement("img");
      im.alt = (p.caption || (C.name + " photo " + (i + 1))) + (p.age ? ", " + p.age : "");
      im.decoding = "async";
      im.loading = "eager";
      im.src = p.src;
      im.style.objectPosition = p.pos || C.photoFocus || "50% 25%";
      slide.appendChild(im);
      track.appendChild(slide);
      slides.push(slide);

      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show photo " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i, true);
        resetAutoPlay();
      });
      dots.appendChild(dot);
      dotEls.push(dot);
    });

    function stopAutoPlay() {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
    }

    function scheduleAutoPlay() {
      stopAutoPlay();
      var sec = Number(C.slideSeconds);
      if (!inView || document.hidden || reduceMotion ||
          !isFinite(sec) || sec <= 0 || photos.length < 2) return;

      // Schedule the next move only after the previous transition has settled.
      timer = setTimeout(function () {
        timer = null;
        requestStep(1, false);
      }, sec * 1000);
    }

    function resetAutoPlay() {
      scheduleAutoPlay();
    }

    function render(index, sound) {
      cur = (index + photos.length) % photos.length;
      slides.forEach(function (slide, i) {
        var active = i === cur;
        slide.classList.toggle("on", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      dotEls.forEach(function (dot, i) {
        if (i === cur) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      cap.textContent = (photos[cur].caption || "") + (photos[cur].age ? " · " + photos[cur].age : "");
      if (sound) twinkle();
    }

    function finishTransition() {
      transitioning = false;
      if (transitionTimer !== null) {
        clearTimeout(transitionTimer);
        transitionTimer = null;
      }

      if (queuedSteps !== 0) {
        var step = queuedSteps > 0 ? 1 : -1;
        queuedSteps -= step;
        beginStep(step, true);
      } else {
        scheduleAutoPlay();
      }
    }

    function beginStep(step, sound) {
      if (photos.length < 2) return;
      transitioning = true;
      render(cur + step, sound);

      // Match the CSS fade duration (1s), with a small settling margin.
      transitionTimer = setTimeout(finishTransition, reduceMotion ? 0 : 1050);
    }

    function requestStep(step, sound) {
      if (photos.length < 2) return;
      stopAutoPlay();
      if (transitioning) {
        // Queue rapid taps/swipes rather than interrupting an in-flight fade.
        queuedSteps += step;
        return;
      }
      beginStep(step, sound);
    }

    function goTo(index, sound) {
      if (photos.length < 2) return;
      stopAutoPlay();
      if (transitioning) {
        // A direct dot selection supersedes pending directional requests.
        queuedSteps = 0;
        if (transitionTimer !== null) clearTimeout(transitionTimer);
        transitionTimer = null;
        transitioning = false;
      }
      var target = (index + photos.length) % photos.length;
      if (target === cur) {
        scheduleAutoPlay();
        return;
      }
      transitioning = true;
      render(target, sound);
      transitionTimer = setTimeout(finishTransition, reduceMotion ? 0 : 1050);
    }

    prev.addEventListener("click", function () {
      requestStep(-1, true);
    });
    next.addEventListener("click", function () {
      requestStep(1, true);
    });

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        requestStep(-1, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        requestStep(1, true);
      }
    });

    var touchStartX = null;
    frame.addEventListener("touchstart", function (e) {
      touchStartX = (e.target.closest && e.target.closest(".show-nav"))
        ? null : e.touches[0].clientX;
    }, { passive: true });

    frame.addEventListener("touchend", function (e) {
      if (touchStartX !== null && e.changedTouches && e.changedTouches.length) {
        var dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) requestStep(dx < 0 ? 1 : -1, true);
      }
      touchStartX = null;
    }, { passive: true });

    if (photos.length < 2) {
      prev.hidden = true;
      next.hidden = true;
      dots.hidden = true;
    }

    render(0, false);

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        inView = !!(entries[0] && entries[0].isIntersecting);
        if (inView) scheduleAutoPlay();
        else stopAutoPlay();
      }, { threshold: 0.25 });
      observer.observe(root);
    } else {
      inView = true;
      scheduleAutoPlay();
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAutoPlay();
      else scheduleAutoPlay();
    });
  })();

  // ---------- scroll reveal ----------
  var rvs = Array.prototype.slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    rvs.forEach(function (el) { io.observe(el); });
    setTimeout(function () { rvs.forEach(function (el) { el.classList.add("seen"); }); }, 7000);
  } else { rvs.forEach(function (el) { el.classList.add("seen"); }); }

  // ---------- scroll progress bar ----------
  if (!reduce) {
    var bar = document.createElement("div"); bar.className = "scroll-bar"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
    var busy = false;
    window.addEventListener("scroll", function () {
      if (busy) return; busy = true;
      requestAnimationFrame(function () {
        busy = false;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", h > 0 ? Math.min(1, (window.scrollY || 0) / h) : 0);
      });
    }, { passive: true });
  }

  // ---------- countdown ----------
  var dEl = $("cd-d"), hEl = $("cd-h"), mEl = $("cd-m"), sEl = $("cd-s");
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function sparkleBurst(el) {
    if (reduce || !el) return;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < 34; i++) {
      var sp = document.createElement("i"); sp.className = "burst";
      var a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 190;
      sp.style.left = cx + "px"; sp.style.top = cy + "px";
      sp.style.setProperty("--bx", Math.cos(a) * d + "px"); sp.style.setProperty("--by", Math.sin(a) * d + "px");
      document.body.appendChild(sp);
      (function (e) { setTimeout(function () { e.remove(); }, 1400); })(sp);
    }
  }
  var wasRunning = false, burstDone = false;
  function tick() {
    var diff = when.getTime() - Date.now();
    if (diff <= 0) {
      $("count").hidden = true;
      var done = $("cdDone"); done.hidden = false; done.textContent = "The fairytale celebration is here!";
      if (!burstDone) {
        burstDone = true;
        if (wasRunning) { sparkleBurst(done); }                     // countdown just hit zero while the page is open
        else if ("IntersectionObserver" in window) {                 // page opened after the party started: burst when it scrolls into view
          var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { sparkleBurst(done); io.disconnect(); } }, { threshold: .6 });
          io.observe(done);
        }
      }
      return false;
    }
    wasRunning = true;
    var s = Math.floor(diff / 1000);
    dEl.textContent = pad(Math.floor(s / 86400));
    hEl.textContent = pad(Math.floor(s % 86400 / 3600));
    mEl.textContent = pad(Math.floor(s % 3600 / 60));
    sEl.textContent = pad(s % 60);
    return true;
  }
  if (tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }
})();