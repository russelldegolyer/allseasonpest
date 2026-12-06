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

  // Service pages: the big headline grows to fill the space it has
  var fitH = document.querySelector(".type-hero .h1");
  if (fitH) {
    var hero = fitH.closest(".type-hero"), body = fitH.parentNode, mq = window.matchMedia("(min-width: 900px)");
    var fit = function () {
      fitH.style.fontSize = "";
      // computers: as big as fits the first screen. Phones and tablets: as big as fits across the width.
      var room = mq.matches ? window.innerHeight - body.getBoundingClientRect().top - window.scrollY - (body.scrollHeight - fitH.offsetHeight) + 24 : 1e5;
      var lo = 32, hi = mq.matches ? 260 : 150;
      var cs = getComputedStyle(body), inner = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      for (var i = 0; i < 14; i++) {
        var mid = (lo + hi) / 2;
        fitH.style.fontSize = mid + "px";
        if (fitH.scrollWidth > inner || fitH.offsetHeight > room) hi = mid; else lo = mid;
      }
      // the italic leans past its box, so leave a little room for the slant
      fitH.style.fontSize = Math.floor(lo * .95) + "px";
    };
    var fitT = 0;
    window.addEventListener("resize", function () { clearTimeout(fitT); fitT = setTimeout(fit, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  }

  // Slide to open. Touch: swipe the knob across (or flick it past halfway) to go to the page; let go early and it springs back.
  // Mouse: a plain click slides the knob across for you. Keyboard: Enter opens the link as usual.
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5.5 12.5 4.5 4.5 8.5-10"/></svg>';
  Array.prototype.forEach.call(document.querySelectorAll(".swipe-go"), function (el) {
    var knob = el.querySelector(".slide-knob"), arrow = knob.innerHTML;
    var x0 = 0, y0 = 0, dx = 0, max = 0, active = false, horiz = false, done = false, id = null, mouse = false, lx = 0, lt = 0, v = 0;
    function measure() { max = el.clientWidth - knob.offsetWidth - 2 * knob.offsetLeft; }
    // the knob eases toward the finger each frame, so it glides instead of twitching
    var cur = 0, target = 0, raf = 0;
    function paint(val) { knob.style.transform = "translateX(" + val.toFixed(1) + "px)"; el.style.setProperty("--p", max ? (val / max).toFixed(3) : 0); }
    function follow() {
      cur += (target - cur) * .32;
      if (Math.abs(target - cur) < .3) cur = target;
      paint(cur);
      raf = cur === target ? 0 : requestAnimationFrame(follow);
    }
    function set(val, anim) {
      cancelAnimationFrame(raf); raf = 0;
      if (anim === "follow") { el.classList.remove("springing"); target = val; raf = requestAnimationFrame(follow); return; }
      el.classList.toggle("springing", !!anim);
      cur = target = val; paint(val);
    }
    function reset() { done = false; el.classList.remove("opened"); knob.innerHTML = arrow; set(0); }
    function open(wait) {
      done = true; measure(); set(max, true);
      setTimeout(function () { el.classList.add("opened"); knob.innerHTML = CHECK; }, wait - 200);
      setTimeout(function () { window.location.href = el.href; }, wait + 160);
      setTimeout(reset, wait + 1600);
    }
    el.addEventListener("pointerdown", function (e) {
      mouse = e.pointerType === "mouse";
      if (done || mouse) return;
      measure();
      x0 = lx = e.clientX; y0 = e.clientY; lt = e.timeStamp; dx = 0; v = 0; active = true; horiz = false; id = e.pointerId;
    });
    el.addEventListener("pointermove", function (e) {
      if (!active || e.pointerId !== id) return;
      var mx = e.clientX - x0, my = e.clientY - y0;
      if (!horiz) {
        if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) { active = false; return; }
        if (Math.abs(mx) < 6) return;
        horiz = true; el.classList.add("dragging"); el.classList.remove("nudge");
        try { el.setPointerCapture(id); } catch (err) {}
      }
      var dt = e.timeStamp - lt;
      if (dt > 0) { v = .6 * v + .4 * ((e.clientX - lx) / dt); lx = e.clientX; lt = e.timeStamp; }
      dx = Math.max(0, Math.min(max, mx)); set(dx, "follow");
    });
    function end() {
      if (!active) return; active = false; el.classList.remove("dragging");
      if (horiz && (dx >= max * .88 || (dx >= max * .45 && v > .55))) open(300);
      else set(0, true);
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("lostpointercapture", function (e) { if (e.target === el) end(); });
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    el.addEventListener("click", function (e) {
      if (e.detail === 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;   // Enter key, or open-in-new-tab
      e.preventDefault();
      if (done) return;
      if (mouse) { open(460); return; }
      if (!horiz) { el.classList.remove("nudge"); void el.offsetWidth; el.classList.add("nudge"); }
    });
    window.addEventListener("pageshow", reset);
    // one small nudge the first time it scrolls into view, to show it moves
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        setTimeout(function () { if (!active && !done) el.classList.add("nudge"); }, 350);
      }, { threshold: 1 });
      io.observe(el);
    }
  });

  // Seasons: open on the current season and mark the current month
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".season-seg"));
  if (!tabs.length) return;

  var sw = tabs[0].parentNode;
  var stage = sw.parentNode.classList.contains("season-stage") ? sw.parentNode : null;
  var shown = -1;

  // Season air: a few soft particles drifting behind the card. Snow in winter, pollen in spring,
  // fireflies in summer, leaves in fall. Only runs while the card is on screen, and never for reduced motion.
  var air = null;
  if (stage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    air = (function () {
      var cv = document.createElement("canvas");
      cv.className = "season-air"; cv.setAttribute("aria-hidden", "true");
      stage.insertBefore(cv, stage.firstChild);
      var ctx = cv.getContext("2d");
      if (!ctx) return null;
      var W = 0, H = 0, dpr = 1, ps = [], mode = "winter", next = null, fade = 0, visible = false, raf = 0, last = 0;
      var R = Math.random;
      function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = stage.clientWidth; H = stage.clientHeight;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function make(m, anywhere) {
        var p = { x: R() * W, y: anywhere ? R() * H : (m === "spring" ? H + 10 : -10), ph: R() * 6.28, s: .5 + R() };
        if (m === "winter") { p.r = .7 + R() * 1.6; p.vy = 9 + R() * 16; p.vx = -3 + R() * 6; p.a = .25 + R() * .45; }
        else if (m === "spring") { p.r = .8 + R() * 1.5; p.vy = -(4 + R() * 9); p.vx = 2 + R() * 7; p.a = .2 + R() * .4; }
        else if (m === "summer") { p.r = 1 + R() * 1.2; p.vy = -2 + R() * 4; p.vx = -4 + R() * 8; p.a = .5 + R() * .4; p.y = R() * H; }
        else { p.r = 2.2 + R() * 2.6; p.vy = 14 + R() * 18; p.vx = -8 + R() * 10; p.a = .28 + R() * .34; p.rot = R() * 6.28; p.vr = -1 + R() * 2; p.hue = R() < .5 ? "232,128,58" : "214,160,70"; }
        return p;
      }
      function fill() {
        var n = Math.max(10, Math.min(30, Math.round(W * H / 26000)));
        if (mode === "summer") n = Math.round(n * .6);
        if (mode === "fall") n = Math.round(n * .55);
        ps = []; for (var i = 0; i < n; i++) ps.push(make(mode, true));
      }
      function draw(t) {
        raf = 0;
        if (!visible || document.hidden) return;
        var dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
        // cross-fade when the season changes
        if (next) { fade -= dt * 3.2; if (fade <= 0) { mode = next; next = null; fill(); fade = 0; } }
        else if (fade < 1) fade = Math.min(1, fade + dt * 1.6);
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          p.ph += dt * p.s;
          p.x += (p.vx + Math.sin(p.ph) * (mode === "fall" ? 16 : mode === "summer" ? 9 : 5)) * dt;
          p.y += (p.vy + (mode === "summer" ? Math.cos(p.ph * .7) * 7 : 0)) * dt;
          if (p.y > H + 12 || p.y < -12 || p.x < -14 || p.x > W + 14) { ps[i] = p = make(mode, false); if (mode === "summer") { p.x = R() < .5 ? -8 : W + 8; } }
          var a = p.a * fade;
          if (mode === "winter") {
            ctx.fillStyle = "rgba(235,242,255," + a + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
          } else if (mode === "spring") {
            ctx.fillStyle = "rgba(200,240,190," + a + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
          } else if (mode === "summer") {
            var g = Math.pow(Math.max(0, Math.sin(p.ph * 1.3)), 3) * a;
            var gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
            gr.addColorStop(0, "rgba(255,226,140," + g + ")"); gr.addColorStop(.25, "rgba(255,200,90," + g * .35 + ")"); gr.addColorStop(1, "rgba(255,200,90,0)");
            ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 7, 0, 6.28); ctx.fill();
          } else {
            p.rot += p.vr * dt;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .45 + .35 * Math.abs(Math.sin(p.ph)));
            ctx.fillStyle = "rgba(" + p.hue + "," + a + ")"; ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.7, p.r, 0, 0, 6.28); ctx.fill(); ctx.restore();
          }
        }
        raf = requestAnimationFrame(draw);
      }
      function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); } }
      size(); fill();
      window.addEventListener("resize", function () { size(); fill(); });
      document.addEventListener("visibilitychange", kick);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; kick(); }, { rootMargin: "80px" }).observe(stage);
      } else { visible = true; kick(); }
      if ("ResizeObserver" in window) new ResizeObserver(function () { if (Math.abs(stage.clientHeight - H) > 4) size(); }).observe(stage);
      return {
        season: function (k, instant) {
          if (instant) { mode = k; next = null; fill(); fade = 0; }
          else if (k !== mode || next) { next = k; }
          kick();
        }
      };
    })();
  }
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
    if (air) air.season(key, !!instant);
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
    // while a finger or the mouse drags, the wheel leans with it
    function lean(dx) { sw.classList.add("drag"); sw.style.setProperty("--drag", Math.max(-110, Math.min(110, dx * .55)) + "px"); }
    function settle() { sw.classList.remove("drag"); sw.style.removeProperty("--drag"); }
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true; }, { passive: true });
    stage.addEventListener("touchmove", function (e) {
      if (!tracking) return;
      var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) lean(dx); else settle();
    }, { passive: true });
    stage.addEventListener("touchcancel", function () { tracking = false; settle(); }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (!tracking) return; tracking = false; settle();
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      var n = tabs.length, to = (shown + (dx < 0 ? 1 : n - 1)) % n;
      show(tabs[to].dataset.season, false, false, dx < 0 ? "next" : "prev");
    }, { passive: true });

    // the same with a mouse: drag the card left or right
    var mx = null;
    stage.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button === 0) { mx = e.clientX; } });
    stage.addEventListener("pointermove", function (e) { if (mx !== null && Math.abs(e.clientX - mx) > 8) { stage.classList.add("dragging"); lean(e.clientX - mx); } });
    window.addEventListener("pointerup", function (e) {
      if (mx === null) return;
      var dx = e.clientX - mx; mx = null; stage.classList.remove("dragging"); settle();
      if (Math.abs(dx) < 50) return;
      var n = tabs.length, to = (shown + (dx < 0 ? 1 : n - 1)) % n;
      show(tabs[to].dataset.season, false, false, dx < 0 ? "next" : "prev");
    });
  }

})();
