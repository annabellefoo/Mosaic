(function () {
  "use strict";

  /* ---------- Data (copied from the Figma design) ---------- */
  var CATS = {
    maintenance: "Maintenance",
    pitch: "Pitch Work",
    uiux: "UI/UX",
    edm: "EDM"
  };

  // left/top/width are the pill positions on the 1920px-wide timeline artboard.
  var PROJECTS = [
    { id: "capella",   name: "Capella Hotels & Resorts", short: "Capella Hotels and Resorts", cat: "maintenance", date: "MAY – DEC 2025", img: "images/project-capella.jpg",   bar: { l: 232.8, t: 1033.3, w: 848 } },
    { id: "ethical",   name: "Australian Ethical Super", short: "Australian Ethical Super",   cat: "pitch",       date: "OCT 2025",           img: "images/project-ethical.jpg",   bar: { l: 854.2, t: 1131.3, w: 190 } },
    { id: "eightcap",  name: "Eightcap",                 short: "Eightcap",                   cat: "uiux",        date: "NOV - FEB 2026",     img: "images/project-eightcap.jpg",  bar: { l: 958.5, t: 1224.3, w: 386 } },
    { id: "nissan",    name: "Nissan",                   short: "Nissan",                     cat: "edm",         date: "JAN 2026",           img: "images/project-nissan.jpg",    bar: { l: 1200.8, t: 1320.3, w: 99 } },
    { id: "helium",    name: "KFC Helium + Loyalty",     short: "KFC Helium + Loyalty",       cat: "uiux",        date: "FEB - JUL",          img: "images/project-helium.jpg",    bar: { l: 1342.1, t: 1417.6, w: 349 } },
    { id: "armadillo", name: "Armadillo",                short: "Armadillo",                  cat: "pitch",       date: "OCT 2025",           img: "images/project-armadillo.jpg", bar: { l: 854.2, t: 1086.3, w: 118 } },
    { id: "shaver",    name: "Shaver Shop",              short: "Shaver Shop",                cat: "pitch",       date: "NOV - FEB 2026",     img: "images/project-shaver.jpg",    bar: { l: 853.1, t: 1176.1, w: 137 } },
    { id: "spotlight", name: "Spotlight",                short: "Spotlight",                  cat: "edm",         date: "JAN 2026",           img: "images/project-spotlight.jpg", bar: { l: 1198.5, t: 1272.3, w: 126 } },
    { id: "kwench",    name: "KFC Kwench Microsite",     short: "KFC Kwench",                 cat: "uiux",        date: "JAN - MAR 2026",     img: "images/project-kwench.jpg",    bar: { l: 1318.6, t: 1368.9, w: 245 } }
  ];
  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  // Welcome ring: 18 tiles. rot = the tile's own rotation in the design; s = its bounding box.
  var TILES = [
    { rot: -9.42,   s: 184.03 }, { rot: 10.57,   s: 186.64 }, { rot: 30.62,  s: 219.19 },
    { rot: 50.51,   s: 225.23 }, { rot: 70,      s: 205.07 }, { rot: 89.92,  s: 160.22 },
    { rot: 110,     s: 205.08 }, { rot: 129.85,  s: 225.36 }, { rot: 149.86, s: 218.71 },
    { rot: 170.14,  s: 185.03 }, { rot: -169.85, s: 185.69 }, { rot: -150,   s: 218.56 },
    { rot: -129.92, s: 225.39 }, { rot: -109.56, s: 204.33 }, { rot: -89.65, s: 160.98 },
    { rot: -69.58,  s: 205.77 }, { rot: -49.73,  s: 225.5, yellow: true }, { rot: -29.48, s: 218.03 }
  ];

  var MONTHS = ["MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "JAN", "FEB", "MAR", "APR", "MAY"];

  /* ---------- Helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ---------- Build: ring ---------- */
  var ring = document.getElementById("ring");
  TILES.forEach(function (t, i) {
    var pos = -10 + 20 * i;
    var n = el("div", "tile" + (t.yellow ? " yellow" : ""));
    n.style.setProperty("--pos", pos);
    n.style.setProperty("--rot", t.rot);
    n.style.setProperty("--s", t.s);
    n.appendChild(el("div", "mint"));
    var img = new Image();
    img.alt = "";
    img.onload = function () { n.classList.add("has-img"); };
    img.onerror = function () { img.remove(); };
    img.src = "images/tile-" + String(i + 1).padStart(2, "0") + ".png";
    n.appendChild(img);
    ring.appendChild(n);
  });

  /* ---------- Build: legend ---------- */
  var legend = document.getElementById("legend");
  Object.keys(CATS).forEach(function (k) {
    var c = el("div", "chip cat-" + k, '<span class="dot"></span>' + CATS[k]);
    c.dataset.legend = k;
    legend.appendChild(c);
  });
  var tstage = document.getElementById("terminal-stage");
  legend.addEventListener("mouseover", function (e) {
    var c = e.target.closest("[data-legend]");
    if (!c) return;
    tstage.classList.add("filtering");
    tstage.querySelectorAll("[data-cat]").forEach(function (n) {
      n.classList.toggle("match", n.dataset.cat === c.dataset.legend);
    });
  });
  legend.addEventListener("mouseleave", function () { tstage.classList.remove("filtering"); });

  /* ---------- Build: timeline view ---------- */
  var tl = document.getElementById("view-timeline");
  var X0 = 238.3, STEP = 120.23;
  MONTHS.forEach(function (m, i) {
    var x = X0 + i * STEP;
    var g = el("div", "gridline" + (i === 0 || i === 8 || i === 12 ? " edge" : ""));
    g.style.left = x + "px";
    tl.appendChild(g);
  });
  tl.appendChild(el("div", "axis"));
  MONTHS.forEach(function (m, i) {
    var d = el("div", "month" + (i === 12 ? " last" : ""), "<i></i><span>" + m + "</span>");
    d.style.left = X0 + i * STEP + "px";
    tl.appendChild(d);
  });
  [["2025", 0], ["2026", 8]].forEach(function (y) {
    var d = el("div", "year", "<span>" + y[0] + "</span>");
    d.style.left = X0 + y[1] * STEP - 2 + "px";
    tl.appendChild(d);
  });
  PROJECTS.forEach(function (p) {
    var b = el("div", "bar cat-" + p.cat, '<span class="dot"></span>' + esc(p.short));
    b.dataset.cat = p.cat;
    b.style.left = p.bar.l + "px";
    b.style.top = p.bar.t + "px";
    b.style.minWidth = p.bar.w + "px";
    tl.appendChild(b);
  });

  /* ---------- Build: cards view ---------- */
  var cv = document.getElementById("view-cards");
  var ROW1 = ["capella", "ethical", "eightcap", "nissan", "helium"];
  var ROW2 = ["armadillo", "shaver", "spotlight", "kwench"];
  var W = 202, H = 269, GAP = 140;
  var R1X = 175, R1Y = 800.3, R2X = 392, R2Y = 1160.8;

  // dotted connectors drawn first so they sit behind the cards
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "links");
  svg.setAttribute("viewBox", "0 0 1920 1750");
  function link(x1, y1, x2, y2) {
    var p = document.createElementNS(NS, "path");
    var my = (y1 + y2) / 2;
    p.setAttribute("d", "M" + x1 + " " + y1 + " C" + x1 + " " + my + " " + x2 + " " + my + " " + x2 + " " + y2);
    svg.appendChild(p);
  }
  ROW1.forEach(function (id, i) {
    var x1 = R1X + i * (W + GAP);
    if (ROW2[i]) { link(x1 + W * 0.85, R1Y + H, R2X + i * (W + GAP), R2Y); }           // down to the next row
    if (i > 0)   { link(R2X + (i - 1) * (W + GAP) + W * 0.8, R2Y, x1 + W * 0.25, R1Y + H); } // back up
  });
  cv.appendChild(svg);

  function card(p, x, y) {
    var c = el("button", "card cat-" + p.cat);
    c.dataset.cat = p.cat;
    c.style.left = x + "px";
    c.style.top = y + "px";
    c.type = "button";
    c.innerHTML =
      '<div class="card-img"></div>' +
      '<div class="card-body">' +
      '<div class="card-tag"><span class="dot"></span>' + CATS[p.cat] + "</div>" +
      '<div class="card-title">' + esc(p.name) + "</div>" +
      '<div class="card-date">' + p.date + "</div></div>";
    var img = new Image();
    img.alt = "";
    img.onerror = function () { img.remove(); };
    img.src = p.img;
    c.firstChild.appendChild(img);
    if (window.MODALS && window.MODALS[p.id]) {
      c.addEventListener("click", function () { openModal(p.id, c); });
    } else {
      c.classList.add("no-modal");
    }
    cv.appendChild(c);
  }
  ROW1.forEach(function (id, i) { card(byId[id], R1X + i * (W + GAP), R1Y); });
  ROW2.forEach(function (id, i) { card(byId[id], R2X + i * (W + GAP), R2Y); });


  /* ---------- Project modals (content from modals.js) ---------- */
  var modalEl = null, modalScroll = null, modalCloseBtn = null, modalOpener = null;

  function mImg(id, n, cls) {
    var d = el("div", "m-img " + cls);
    var img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () { d.classList.add("has-img"); };
    img.onerror = function () { img.remove(); };
    img.src = "images/modal-" + id + "-" + n + ".jpg";
    d.appendChild(img);
    return d;
  }
  function mParas(list, cls) {
    var box = el("div", cls || "m-paras");
    (Array.isArray(list) ? list : [list]).forEach(function (t) { box.appendChild(el("p", null, esc(t))); });
    return box;
  }
  function mSection(s) {
    var d = el("div", "m-sec");
    d.appendChild(el("p", "m-label", esc(s.label)));
    d.appendChild(mParas(s.paras, "m-paras" + (s.tight ? " tight" : "")));
    return d;
  }

  function buildModal(id) {
    var m = window.MODALS[id], n = 0;
    function next() { return ++n; }
    var root = el("div", "m-body");

    var head = el("div", "m-head");
    var h2 = el("div", "m-heading");
    h2.style.gap = m.hg + "px";
    h2.appendChild(el("p", "m-eyebrow", esc(m.eyebrow)));
    h2.appendChild(el("h2", "m-title", esc(m.title)));
    head.appendChild(h2);
    var meta = el("div", "m-meta");
    meta.innerHTML =
      '<div><p class="m-k">Role</p><p class="m-role cat-' + m.role.cat + '"><span class="dot"></span>' + esc(m.role.label) + "</p></div>" +
      '<div><p class="m-k">Timeline</p><p class="m-time">' + esc(m.timeline) + "</p></div>";
    head.appendChild(meta);
    root.appendChild(head);

    var col = el("div", "m-col");
    function render(b, host) {
      if (b.t === "text") {
        var g = el("div", "m-textgroup");
        b.sections.forEach(function (s) { g.appendChild(mSection(s)); });
        host.appendChild(g);
      } else if (b.t === "sec") {
        host.appendChild(mSection(b));
      } else if (b.t === "img") {
        host.appendChild(mImg(id, next(), "full h" + b.h));
      } else if (b.t === "ci") {
        var w = el("div", "m-ci");
        w.appendChild(mImg(id, next(), "full h" + b.h));
        w.appendChild(mParas(b.cap, "m-cap"));
        host.appendChild(w);
      } else if (b.t === "p") {
        var p = mParas(b.text, "m-cap loose");
        p.style.maxWidth = (b.w || 736) + "px";
        host.appendChild(p);
      } else if (b.t === "row") {
        var r = el("div", "m-row");
        r.appendChild(mImg(id, next(), "half h574"));
        var c2 = el("div", "m-rcol");
        c2.appendChild(mImg(id, next(), "half h356"));
        var cap = mParas(b.cap, "m-cap" + (b.align === "end" ? " end" : ""));
        c2.appendChild(cap);
        r.appendChild(c2);
        host.appendChild(r);
      } else if (b.t === "pair") {
        var w2 = el("div", "m-pairwrap");
        var pr = el("div", "m-pair");
        pr.appendChild(mImg(id, next(), "half h" + b.h));
        pr.appendChild(mImg(id, next(), "half h" + b.h));
        w2.appendChild(pr);
        if (b.cap) w2.appendChild(mParas(b.cap, "m-cap"));
        host.appendChild(w2);
      } else if (b.t === "group") {
        var gr = el("div", "m-group");
        b.items.forEach(function (it) { render(it, gr); });
        host.appendChild(gr);
      }
    }
    m.blocks.forEach(function (b) { render(b, col); });
    root.appendChild(col);
    return root;
  }

  function ensureModal() {
    if (modalEl) return;
    modalEl = el("div", "modal");
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.hidden = true;
    modalEl.innerHTML =
      '<div class="modal-backdrop"></div>' +
      '<div class="modal-frame"><div class="modal-card">' +
      '<div class="modal-scroll"><div class="m-hero"></div><div class="m-content"></div></div>' +
      '<button class="modal-close" type="button" aria-label="Close">' +
      '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg>' +
      "</button></div></div>";
    document.body.appendChild(modalEl);
    modalScroll = modalEl.querySelector(".modal-scroll");
    modalCloseBtn = modalEl.querySelector(".modal-close");
    modalEl.querySelector(".modal-backdrop").addEventListener("click", closeModal);
    modalCloseBtn.addEventListener("click", closeModal);
    window.addEventListener("keydown", function (e) {
      if (!modalEl.hidden && e.key === "Escape") { e.preventDefault(); closeModal(); }
    });
  }

  function openModal(id, opener) {
    ensureModal();
    var m = window.MODALS[id];
    var hero = modalEl.querySelector(".m-hero");
    hero.innerHTML = "";
    var hi = new Image();
    hi.alt = "";
    hi.onload = function () { hero.classList.add("has-img"); };
    hi.onerror = function () { hi.remove(); };
    hi.src = "images/modal-" + id + "-hero.jpg";
    hero.classList.remove("has-img");
    hero.appendChild(hi);
    var content = modalEl.querySelector(".m-content");
    content.innerHTML = "";
    content.appendChild(buildModal(id));
    modalEl.setAttribute("aria-label", m.title);
    modalScroll.scrollTop = 0;
    modalOpener = opener || null;
    modalEl.hidden = false;
    document.documentElement.classList.add("modal-open");
    void modalEl.offsetWidth;
    modalEl.classList.add("show");
    modalCloseBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove("show");
    document.documentElement.classList.remove("modal-open");
    var done = function () { modalEl.hidden = true; };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else setTimeout(done, 220);
    if (modalOpener) { try { modalOpener.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------- Scaling: every screen is designed at 1920px wide ---------- */
  var root = document.documentElement;
  function fit() {
    var k = window.innerWidth / 1920;
    root.style.setProperty("--k", k);
    root.style.setProperty("--stage-h", Math.max(1080, window.innerHeight / k));
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- Routing ---------- */
  var body = document.body;

  /* ---------- Loading screen: type a word live, press Enter ---------- */
  var input = document.getElementById("typing-input");
  var prompt = document.getElementById("loader-prompt");
  var bar = document.getElementById("loader-bar");
  var row = document.getElementById("typed-row");
  var typed = document.getElementById("typed");
  var MAX_W = 1730; // widest the word may be, in design px (it starts at the cursor, x = 94)
  var cursorOn = false; // the cursor only appears after the first Enter
  var TYPED_SIZE = 538.88; // typed word size in design px (was 546.88, now 8 smaller)

  function renderTyped() {
    var text = input.value;
    var has = text.length > 0;
    prompt.hidden = has;
    bar.hidden = has || !cursorOn;
    row.hidden = !has;
    if (!has) return;
    typed.textContent = text;
    row.style.fontSize = TYPED_SIZE + "px";
    var w = row.getBoundingClientRect().width / (parseFloat(getComputedStyle(root).getPropertyValue("--k")) || 1);
    if (w > MAX_W) row.style.fontSize = (TYPED_SIZE * MAX_W / w) + "px";
  }
  function focusInput() { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }

  input.addEventListener("input", function () {
    if (!cursorOn) { input.value = ""; } // nothing is typed until the cursor has appeared
    renderTyped();
  });
  input.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (!cursorOn) {                    // 1st Enter: the cursor appears
      cursorOn = true;
      renderTyped();
    } else if (location.hash === "#base") {  // 2nd Enter: land on Mosaic
      show("base");
    } else {
      location.hash = "#base";
    }
  });
  // keep the keyboard attached to the loading screen
  document.addEventListener("click", function () {
    if (body.dataset.screen === "loader") focusInput();
  });
  document.addEventListener("keydown", function (e) {
    if (body.dataset.screen === "loader" && document.activeElement !== input &&
        !e.metaKey && !e.ctrlKey && !e.altKey) { focusInput(); }
  });
  function resetLoader() {
    cursorOn = false;
    input.value = "";
    renderTyped();
    focusInput();
  }

  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.dataset.nav === name);
    });
  }
  function setView(v) {
    tstage.dataset.view = v;
    document.querySelectorAll(".switch-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.view === v);
    });
  }
  // the video only plays while the typing (loading) screen is on screen (saves the browser work)
  var bgVideo = document.getElementById("bg-video");
  function tryPlay() {
    var p = bgVideo.play();
    if (p && p.catch) p.catch(function () {});
  }
  function syncVideo(screen) {
    if (!bgVideo) return;
    if (screen === "loader") { tryPlay(); } else { bgVideo.pause(); }
  }
  if (bgVideo) {
    bgVideo.muted = true;              // muted videos are allowed to start by themselves
    bgVideo.defaultMuted = true;
    // if the browser held the video back, start it the moment it can (data ready, tab visible, first touch/key)
    function nudge() { if (body.dataset.screen === "loader" && bgVideo.paused) tryPlay(); }
    ["loadeddata", "canplay", "canplaythrough", "pause"].forEach(function (ev) { bgVideo.addEventListener(ev, nudge); });
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, nudge, { passive: true, capture: true }); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) nudge(); });
  }

  // film-grain texture, drawn once on the fly (no image file needed)
  (function makeGrain() {
    var c = document.createElement("canvas"), n = 160;
    c.width = c.height = n;
    var g = c.getContext("2d"), img = g.createImageData(n, n), d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var v = Math.random() < 0.5 ? 0 : 255;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = Math.random() * 46; // low opacity = "slightly" grainy
    }
    g.putImageData(img, 0, 0);
    root.style.setProperty("--grain", "url(" + c.toDataURL("image/png") + ")");
  })();
  function show(screen) {
    body.dataset.screen = screen;
    syncVideo(screen);
    setNav(screen);
    window.scrollTo(0, 0);
  }

  var firstLoad = true;
  function route() {
    var h = (location.hash || "").replace("#", "");
    var startIntro = h === "intro" || (firstLoad && (h === "" || h === "base"));
    firstLoad = false;
    if (startIntro) {
      // every refresh, and the top-left logo, starts the typing intro
      show("loader");
      resetLoader();
    } else if (h === "terminal" || h === "terminal/cards") {
      setView(h === "terminal/cards" ? "cards" : (tstage.dataset.view || "timeline"));
      show("terminal");
    } else {
      show("base");
    }
  }
  window.addEventListener("hashchange", route);

  document.querySelectorAll(".switch-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      history.replaceState(null, "", b.dataset.view === "cards" ? "#terminal/cards" : "#terminal");
      setView(b.dataset.view);
    });
  });

  setView("timeline");
  route();
})();
