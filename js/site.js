// All Season Pest Control
(function () {
  // iPhone Safari only shows the pressed state on buttons when the page listens for touches
  document.addEventListener("touchstart", function () {}, { passive: true });

  // Phone menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      document.documentElement.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    function closeMenu(refocus) {
      nav.classList.remove("is-open");
      document.documentElement.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      if (refocus) toggle.focus();
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu(true);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) closeMenu(false);
    });
  }


  // Swipe carousels: arrow buttons on computers, native swiping on phones
  document.querySelectorAll("[data-carousel]").forEach(function (car) {
    var track = car.querySelector(".car-track");
    var btns = car.querySelectorAll(".car-btn");
    function step() { var s = track.querySelector(".slide"); var g = parseFloat(getComputedStyle(track).columnGap) || 12; return s ? s.getBoundingClientRect().width + g : 300; }
    var bar = document.createElement("div");
    bar.className = "car-progress"; bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = "<span></span>";
    car.appendChild(bar);
    var fill = bar.firstChild;
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      var vis = track.clientWidth / track.scrollWidth;
      fill.style.width = Math.max(vis * 100, 12) + "%";
      fill.style.transform = "translateX(" + (max > 0 ? (track.scrollLeft / max) * ((1 / Math.max(vis, .12)) - 1) * 100 : 0) + "%)";
      btns.forEach(function (b) {
        b.disabled = b.dataset.dir === "-1" ? track.scrollLeft <= 2 : track.scrollLeft >= max;
      });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () { track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: "smooth" }); });
    });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    // On a computer the row can also be grabbed and dragged with the mouse
    var down = false, moved = false, x0 = 0, s0 = 0;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; car.classList.add("dragging"); }
      track.scrollLeft = s0 - dx;
    });
    function release() {
      if (!down) return;
      down = false;
      if (!moved) return;
      car.classList.remove("dragging");
      var st = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / st) * st, behavior: "smooth" });
    }
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    track.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });

  // Long reviews show seven lines with a button for the rest
  document.querySelectorAll(".review").forEach(function (card) {
    var q = card.querySelector("blockquote");
    if (!q || q.scrollHeight <= q.clientHeight + 2) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "more"; b.textContent = "Read more"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function () {
      var open = card.classList.toggle("is-open");
      b.textContent = open ? "Show less" : "Read more";
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    q.insertAdjacentElement("afterend", b);
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // A paragraph that lights up as it scrolls through the screen. Newer browsers do this in CSS alone (.lit); this is the fallback
  var lit = document.querySelector("[data-lit]");
  var cssLit = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  if (lit && !cssLit && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var words = lit.textContent.trim().split(/\s+/);
    lit.setAttribute("aria-label", lit.textContent.trim());
    lit.innerHTML = words.map(function (w) { return '<span class="lit-w" aria-hidden="true">' + w + "</span>"; }).join(" ");
    var spans = lit.querySelectorAll(".lit-w"), ticking = false;
    function light() {
      ticking = false;
      var r = lit.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.88 - r.top) / (r.height + vh * 0.38);
      var n = Math.round(Math.max(0, Math.min(1, p)) * spans.length);
      for (var i = 0; i < spans.length; i++) spans[i].classList.toggle("on", i < n);
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(light); } }, { passive: true });
    window.addEventListener("resize", light);
    light();
  }

  // The header only gets its dark backing once the page has moved, so the top photo runs up behind it
  var root = document.documentElement, wasScrolled = null;
  function scrolled() { var on = window.scrollY > 12; if (on !== wasScrolled) { wasScrolled = on; root.classList.toggle("scrolled", on); } }
  window.addEventListener("scroll", scrolled, { passive: true });
  scrolled();

  // Header: the towns we serve, one at a time
  var locW = document.querySelector(".locs-w");
  if (locW) {
    var towns = ["Jonesboro", "Lake City", "Brookland", "Paragould", "Bono"], ti = 0;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setInterval(function () {
      if (document.hidden) return;
      ti = (ti + 1) % towns.length;
      if (still) { locW.textContent = towns[ti]; return; }
      locW.classList.add("out");
      setTimeout(function () {
        locW.textContent = towns[ti];
        locW.classList.remove("out"); locW.classList.add("pre");
        locW.offsetWidth; locW.classList.remove("pre");
      }, 320);
    }, 2600);
  }

  // Seasons: open on the current season and mark the current month
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".season-seg"));
  if (!tabs.length) return;

  // A highlight that glides to the selected season
  var sw = tabs[0].parentNode;
  var thumb = document.createElement("span");
  thumb.className = "switch-thumb no-anim"; thumb.setAttribute("aria-hidden", "true");
  sw.insertBefore(thumb, sw.firstChild);
  sw.classList.add("has-thumb");
  function place(instant) {
    var on = sw.querySelector('[aria-selected="true"]');
    if (!on) return;
    if (instant) thumb.classList.add("no-anim");
    thumb.style.width = on.offsetWidth + "px";
    thumb.style.height = on.offsetHeight + "px";
    thumb.style.transform = "translate(" + on.offsetLeft + "px," + on.offsetTop + "px)";
    if (instant) { thumb.offsetWidth; thumb.classList.remove("no-anim"); }
  }
  window.addEventListener("resize", function () { place(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(true); });

  var stage = sw.parentNode.classList.contains("season-stage") ? sw.parentNode : null;
  var shown = -1;
  function show(key, focus, instant, dir) {
    var idx = tabs.map(function (t) { return t.dataset.season; }).indexOf(key), n = tabs.length;
    if (stage) {
      // which way the wheel turns: the short way round, unless a swipe says otherwise
      if (!dir && shown >= 0) { var d = (idx - shown + n) % n; dir = d === 0 ? "" : d <= n / 2 ? "next" : "prev"; }
      stage.dataset.season = key;
      stage.dataset.dir = instant ? "" : (dir || "");
    }
    tabs.forEach(function (t, i) {
      // position on the wheel: 0 is the middle, -1 left, 1 right, 2 is out of sight behind
      var o = ((i - idx + n + 1) % n) - 1;
      var was = parseInt(t.dataset.o, 10);
      t.classList.toggle("no-anim", !!instant || (!isNaN(was) && Math.abs(o - was) > 1));
      t.dataset.o = o; t.style.setProperty("--o", o);
    });
    sw.offsetWidth;
    tabs.forEach(function (t) { t.classList.remove("no-anim"); });
    shown = idx;
    tabs.forEach(function (t) {
      var on = t.dataset.season === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById("season-" + t.dataset.season).hidden = !on;
      if (on && focus) t.focus();
    });
    place(instant);
  }

  var month = new Date().getMonth(); // 0 = January
  var current = month === 11 || month <= 1 ? "winter" : month <= 4 ? "spring" : month <= 7 ? "summer" : "fall";
  var nowMonth = document.querySelector('.season-months [data-month="' + month + '"]');
  if (nowMonth) {
    nowMonth.classList.add("is-now");
    nowMonth.setAttribute("aria-label", nowMonth.textContent + ", this month");
  }

  // the year strip: this month gets a marker, and tapping any month turns to its season
  var ym = document.querySelectorAll(".ym");
  Array.prototype.forEach.call(ym, function (m) {
    if (+m.dataset.m === month) m.classList.add("is-now");
    m.addEventListener("click", function () { show(m.dataset.s); });
  });

  tabs.forEach(function (t, i) {
    if (t.dataset.season === current) {
      var flag = document.createElement("span");
      flag.className = "now-flag";
      flag.textContent = "Now";
      t.appendChild(flag);
    }
    t.addEventListener("click", function () { show(t.dataset.season); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        show(next.dataset.season, true);
        e.preventDefault();
      }
    });
  });
  show(current, false, true);

  // Swipe left or right anywhere on the season card to turn the wheel
  if (stage) {
    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (!tracking) return; tracking = false;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      var n = tabs.length, to = (shown + (dx < 0 ? 1 : n - 1)) % n;
      show(tabs[to].dataset.season, false, false, dx < 0 ? "next" : "prev");
    }, { passive: true });

    // the same with a mouse: drag the card left or right
    var mx = null;
    stage.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button === 0) { mx = e.clientX; } });
    stage.addEventListener("pointermove", function (e) { if (mx !== null && Math.abs(e.clientX - mx) > 8) stage.classList.add("dragging"); });
    window.addEventListener("pointerup", function (e) {
      if (mx === null) return;
      var dx = e.clientX - mx; mx = null; stage.classList.remove("dragging");
      if (Math.abs(dx) < 50) return;
      var n = tabs.length, to = (shown + (dx < 0 ? 1 : n - 1)) % n;
      show(tabs[to].dataset.season, false, false, dx < 0 ? "next" : "prev");
    });
  }

})();
