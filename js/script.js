(function () {
  var C = CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- colors ----------
  var map = { lilac: "--lilac", lilacDeep: "--lilac-deep", ivory: "--ivory", cream: "--cream", gold: "--gold", goldDeep: "--gold-deep", plum: "--plum", plumDeep: "--plum-deep", pink: "--pink", blush: "--blush", mint: "--mint", sky: "--sky", ink: "--ink" };
  Object.keys(map).forEach(function (k) { if (C.colors && C.colors[k]) document.documentElement.style.setProperty(map[k], C.colors[k]); });

  // ---------- date helpers ----------
  var when = new Date(C.dateISO);
  var dateText = C.dateText || when.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: C.timeZone });

  function dirUrl(place, addr, pin) {
    var dest = pin && /^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(pin) ? pin.replace(/\s+/g, "") : place + ", " + addr;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest);
  }

  // ---------- text ----------
  document.title = C.pageTitle || (C.name + "'s Invitation");
  $("coverTop").textContent = C.coverTop;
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

  var hp = $("heroPhoto");
  if (C.photo) {
    hp.src = C.photo; hp.alt = C.name;
    hp.style.objectPosition = C.photoPos || "50% 30%";
  } else { hp.parentNode.hidden = true; }

  // ---------- event card ----------
  (function () {
    var card = $("cardParty");
    card.querySelector('[data-f="when"]').textContent = dateText + " · " + C.partyTime;
    card.querySelector('[data-f="venue"]').textContent = C.venueName;
    card.querySelector('[data-f="address"]').textContent = C.venueAddress;
    card.querySelector('[data-f="dir"]').href = dirUrl(C.venueName, C.venueAddress, C.venuePin);
    var end = new Date(when.getTime() + (C.durationHours || 4) * 3600000);
    function g(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    $("calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(C.pageTitle || "Birthday Party") +
      "&dates=" + g(when) + "/" + g(end) +
      "&details=" + encodeURIComponent("Fairytale birthday party at " + C.venueName + ", " + C.venueAddress + ". Party starts at " + C.partyTime + ".") +
      "&location=" + encodeURIComponent(C.venueName + ", " + C.venueAddress);
  })();

  // ---------- court of seven ----------
  (function () {
    var list = Array.isArray(C.court) ? C.court : [];
    if (!list.length) { $("court").hidden = true; return; }
    $("courtEyebrow").textContent = C.courtEyebrow || "";
    $("courtTitle").textContent = C.courtTitle || "";
    $("courtMsg").textContent = C.courtMessage || "";
    list.forEach(function (grp) {
      var card = document.createElement("article"); card.className = "court-card";
      var h = document.createElement("h3"); h.textContent = grp.title;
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
      card.appendChild(h); card.appendChild(rule); card.appendChild(ol);
      $("courtGrid").appendChild(card);
    });
  })();

  // ---------- dress code ----------
  if (!C.dressTheme) { $("dress").hidden = true; }
  else {
    (C.dressColors || []).forEach(function (c) {
      var d = document.createElement("div"); d.className = "sw";
      var i = document.createElement("i"); i.style.background = c.hex; i.setAttribute("role", "img"); i.setAttribute("aria-label", c.name);
      var s = document.createElement("span"); s.textContent = c.name;
      d.appendChild(i); d.appendChild(s); $("swatches").appendChild(d);
    });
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
    if (num) {
      $("contactLabel").textContent = C.contactName ? "Contact " + C.contactName : "Contact";
      $("contactText").textContent = num; $("contactLine").hidden = false;
    }
  })();

  // ---------- butterflies + falling sparkles ----------
  var fl = $("flutter");
  var spots = [
    { x: "8%", y: "72%", s: "28px", d: "16s", l: "0s", c1: "#c084fc", c2: "#f472b6" },
    { x: "84%", y: "64%", s: "22px", d: "19s", l: "-5s", c1: "#f472b6", c2: "#a78bfa" },
    { x: "70%", y: "88%", s: "32px", d: "22s", l: "-9s", c1: "#a78bfa", c2: "#f9a8d4" },
    { x: "22%", y: "92%", s: "20px", d: "18s", l: "-3s", c1: "#f9a8d4", c2: "#c084fc" },
    { x: "46%", y: "80%", s: "24px", d: "24s", l: "-12s", c1: "#e879f9", c2: "#fbcfe8" }
  ];
  spots.forEach(function (p) {
    var b = document.createElement("div"); b.className = "bf";
    b.style.setProperty("--x", p.x); b.style.setProperty("--y", p.y); b.style.setProperty("--s", p.s);
    b.style.setProperty("--d", p.d); b.style.setProperty("--l", p.l);
    b.style.setProperty("--c1", p.c1); b.style.setProperty("--c2", p.c2);
    b.innerHTML = '<svg viewBox="0 0 40 32"><use href="#butterfly"/></svg>';
    fl.appendChild(b);
  });
  for (var pi = 0; pi < 14; pi++) {
    var sp = document.createElement("i"); sp.className = "spk";
    sp.style.setProperty("--px", (3 + pi * 7) + "%");
    sp.style.setProperty("--sz", (9 + (pi % 4) * 3) + "px");
    sp.style.setProperty("--d", (14 + (pi * 7) % 11) + "s");
    sp.style.setProperty("--l", "-" + ((pi * 5) % 17) + "s");
    sp.style.setProperty("--sw", (pi % 2 ? 40 : -40) + "px");
    fl.appendChild(sp);
  }
  for (var ti = 0; ti < 14; ti++) {
    var st = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    st.setAttribute("class", "tw"); st.setAttribute("viewBox", "-10 -10 20 20");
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
      im.alt = p.caption || (C.name + " photo " + (i + 1));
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
      cap.textContent = photos[cur].caption || "";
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
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    rvs.forEach(function (el) { io.observe(el); });
    setTimeout(function () { rvs.forEach(function (el) { el.classList.add("show"); }); }, 7000);
  } else { rvs.forEach(function (el) { el.classList.add("show"); }); }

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
  function tick() {
    var diff = when.getTime() - Date.now();
    if (diff <= 0) {
      $("count").hidden = true;
      var done = $("cdDone"); done.hidden = false; done.textContent = "The fairytale celebration is here!";
      return false;
    }
    var s = Math.floor(diff / 1000);
    dEl.textContent = pad(Math.floor(s / 86400));
    hEl.textContent = pad(Math.floor(s % 86400 / 3600));
    mEl.textContent = pad(Math.floor(s % 3600 / 60));
    sEl.textContent = pad(s % 60);
    return true;
  }
  if (tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }
})();
