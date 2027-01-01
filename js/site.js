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

  // Service names that stick under the header: mark the one that is stuck, so only it gets its dark strip
  var heads = Array.prototype.slice.call(document.querySelectorAll(".svc-head"));
  if (heads.length) {
    var marking = false;
    function stuck() {
      marking = false;
      var on = heads.map(function (h) {
        var c = getComputedStyle(h);
        return c.position === "sticky" && h.getBoundingClientRect().top <= parseFloat(c.top) + 1;
      });
      heads.forEach(function (h, i) { h.classList.toggle("is-stuck", on[i]); });
    }
    function mark() { if (!marking) { marking = true; requestAnimationFrame(stuck); } }
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    stuck();
  }

  // Header: the towns we serve, one at a time
  var locW = document.querySelector(".locs-w");
  if (locW && !locW.hasAttribute("data-still")) {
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
        try { el.setPointerCapture(id); } catch {}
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
    // a small nudge when it scrolls into view, then again every 5 s while it stays on screen,
    // until it's been swiped. Pauses when off screen or the tab is hidden.
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var seen = false, used = false, tick = 0;
      function nudge() {
        if (used || active || done || document.hidden) return;
        el.classList.remove("nudge"); void el.offsetWidth; el.classList.add("nudge");
      }
      el.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") used = true; });
      var io = new IntersectionObserver(function (es) {
        clearInterval(tick); tick = 0;
        if (!es[0].isIntersecting || used) return;
        if (!seen) { seen = true; setTimeout(nudge, 350); }
        tick = setInterval(nudge, 5000);
      }, { threshold: 1 });
      io.observe(el);
    }
  });

  // Season card ("What's out right now"): a wheel of season names over a ruler of the year.
  // Opens on the current season, marks today on the ruler, and turns by tap, arrow keys, swipe or drag.
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".yr-tab"));
  if (!tabs.length) return;
  var wheel = tabs[0].parentNode, stage = wheel.parentNode.parentNode;
  if (!stage || !stage.classList.contains("yr")) return;
  var keys = tabs.map(function (t) { return t.dataset.season; });
  var shown = -1;

  // Season air: drawn only in the sky at the top of the card. Snow with depth in winter, drifting pollen
  // in spring, fireflies in summer, tumbling leaves in fall. Runs only while the card is on screen, and
  // never for reduced motion.
  var air = null;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    air = (function () {
      var top = stage.querySelector(".yr-top");
      var cv = document.createElement("canvas");
      cv.className = "yr-air"; cv.setAttribute("aria-hidden", "true");
      stage.insertBefore(cv, top);
      var ctx = cv.getContext("2d");
      if (!ctx) return null;
      var W = 0, H = 0, dpr = 1, ps = [], mode = "winter", next = null, fade = 0, visible = false, raf = 0, last = 0;
      var R = Math.random, TAU = 6.2832;
      var LEAF = ["232,128,58", "214,160,70", "196,84,44", "240,176,96"];
      function sprite(rgb) {
        var c = document.createElement("canvas"); c.width = c.height = 64;
        var x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, "rgba(" + rgb + ",1)"); g.addColorStop(.22, "rgba(" + rgb + ",.6)"); g.addColorStop(1, "rgba(" + rgb + ",0)");
        x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c;
      }
      var SPR = { winter: sprite("236,243,255"), spring: sprite("214,246,170"), summer: sprite("255,214,110") };
      // snowflakes: six arms with two pairs of branches each, a soft glow behind
      function flake() {
        var c = document.createElement("canvas"); c.width = c.height = 64;
        var x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 30);
        g.addColorStop(0, "rgba(220,232,255,.35)"); g.addColorStop(1, "rgba(220,232,255,0)");
        x.fillStyle = g; x.fillRect(0, 0, 64, 64);
        x.translate(32, 32); x.strokeStyle = "#f1f6ff"; x.lineCap = "round"; x.lineWidth = 2.6;
        for (var k = 0; k < 6; k++) {
          x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -24);
          x.moveTo(0, -10); x.lineTo(-6, -16); x.moveTo(0, -10); x.lineTo(6, -16);
          x.moveTo(0, -17); x.lineTo(-4, -21); x.moveTo(0, -17); x.lineTo(4, -21);
          x.stroke(); x.rotate(Math.PI / 3);
        }
        return c;
      }
      var FLAKE = flake();
      function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = stage.clientWidth; H = top.offsetHeight + 72;
        cv.style.height = H + "px";
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function make(m, anywhere) {
        var z = Math.pow(R(), 1.5); // 0 far, 1 near
        var p = { x: R() * W, y: R() * H, z: z, ph: R() * TAU, s: .4 + R() * .9 };
        if (m === "winter") { p.r = 3 + z * 7; p.vy = 10 + z * 28; p.vx = -4 + R() * 3; p.a = .3 + z * .6; p.amp = 4 + z * 10; p.rot = R() * TAU; p.vr = (-.6 + R() * 1.2); if (!anywhere) p.y = -12; }
        else if (m === "spring") { p.r = 1.6 + z * 4.2; p.vy = -(3 + z * 10); p.vx = 3 + z * 9; p.a = .2 + z * .5; p.amp = 5; if (!anywhere) { p.y = H + 8; } }
        else if (m === "summer") { p.r = 3 + z * 3; p.a = .55 + z * .4; p.vx = -5 + R() * 10; p.vy = -3 + R() * 6; p.amp = 9; if (!anywhere) p.x = R() < .5 ? -10 : W + 10; }
        else { p.r = 4 + z * 5; p.vy = 14 + z * 22; p.vx = -10 + R() * 8; p.a = .45 + z * .45; p.amp = 18; p.rot = R() * TAU; p.vr = -1.2 + R() * 2.4; p.hue = LEAF[(R() * LEAF.length) | 0]; if (!anywhere) p.y = -12; }
        return p;
      }
      function fill() {
        var area = W * H, n = mode === "winter" ? area / 6500 : mode === "spring" ? area / 7000 : mode === "summer" ? area / 16000 : area / 12000;
        var cap = mode === "winter" ? [20, 64] : mode === "spring" ? [16, 56] : mode === "summer" ? [7, 18] : [8, 24];
        n = Math.max(cap[0], Math.min(cap[1], Math.round(n)));
        ps = []; for (var i = 0; i < n; i++) ps.push(make(mode, true));
      }
      function draw(t) {
        raf = 0;
        if (!visible || document.hidden) return;
        var dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
        if (next) { fade -= dt * 3.2; if (fade <= 0) { mode = next; next = null; fill(); fade = 0; } }
        else if (fade < 1) fade = Math.min(1, fade + dt * 1.4);
        ctx.clearRect(0, 0, W, H);
        var spr = SPR[mode];
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          p.ph += dt * p.s;
          p.x += (p.vx + Math.sin(p.ph) * p.amp) * dt;
          p.y += (p.vy + (mode === "summer" ? Math.cos(p.ph * .7) * 8 : 0)) * dt;
          if (p.y > H + 14 || p.y < -14 || p.x < -16 || p.x > W + 16) ps[i] = p = make(mode, false);
          var a = p.a * fade;
          if (mode === "winter") {
            p.rot += p.vr * dt;
            ctx.globalAlpha = a; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.drawImage(FLAKE, -p.r, -p.r, p.r * 2, p.r * 2); ctx.restore();
          } else if (mode === "spring") {
            ctx.globalAlpha = a * (.55 + .45 * Math.sin(p.ph * 2.2)); ctx.drawImage(spr, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
          } else if (mode === "summer") {
            var g = Math.pow(Math.max(0, Math.sin(p.ph * 1.2)), 2.5), r = p.r * (1.5 + 3.5 * g);
            ctx.globalAlpha = a * g * .85; ctx.drawImage(spr, p.x - r, p.y - r, r * 2, r * 2);
            ctx.globalAlpha = a * (.15 + .85 * g); ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.1, 0, TAU); ctx.fill();
          } else {
            p.rot += p.vr * dt;
            var flip = Math.cos(p.ph * 1.5); if (Math.abs(flip) < .18) flip = flip < 0 ? -.18 : .18;
            ctx.globalAlpha = a;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, flip);
            ctx.fillStyle = "rgb(" + p.hue + ")"; ctx.beginPath();
            ctx.moveTo(-p.r, 0); ctx.quadraticCurveTo(0, -p.r * .72, p.r, 0); ctx.quadraticCurveTo(0, p.r * .72, -p.r, 0); ctx.fill();
            ctx.strokeStyle = "rgba(60,24,8,.55)"; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-p.r * 1.25, 0); ctx.lineTo(p.r * .7, 0); ctx.stroke();
            ctx.restore();
          }
        }
        ctx.globalAlpha = 1;
        raf = requestAnimationFrame(draw);
      }
      function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); } }
      size(); fill();
      // Phones fire "resize" while scrolling (the address bar grows and shrinks). Ignore those: only a real
      // width or layout change resizes the canvas, and the flakes keep their places, stretched to the new size.
      window.addEventListener("resize", function () {
        var w0 = W, h0 = H;
        if (stage.clientWidth === w0 && top.offsetHeight + 72 === h0) return;
        size();
        for (var i = 0; i < ps.length; i++) { ps[i].x *= W / (w0 || W); ps[i].y *= H / (h0 || H); }
      });
      document.addEventListener("visibilitychange", kick);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; kick(); }, { rootMargin: "80px" }).observe(stage);
      } else { visible = true; kick(); }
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
    var idx = keys.indexOf(key), n = tabs.length;
    // which way the wheel turns: the short way round, unless a swipe says otherwise
    if (!dir && shown >= 0) { var d = (idx - shown + n) % n; dir = d === 0 ? "" : d <= n / 2 ? "next" : "prev"; }
    stage.dataset.season = key;
    stage.dataset.dir = instant ? "" : (dir || "");
    // each name's place on the wheel: 0 is the middle, -1 left, 1 right, and 2 or -2 is out of sight on that side
    var plan = tabs.map(function (t, i) {
      var o = ((i - idx + n + 1) % n) - 1, was = parseInt(t.dataset.o, 10), to = o, pre = null;
      if (isNaN(was)) was = o;
      if (o === 2) to = was < 0 ? -2 : 2;
      else if (Math.abs(was) === 2 && Math.abs(was - o) > 1) pre = o < 0 ? -2 : o > 0 ? 2 : (dir === "prev" ? -2 : 2);
      return { t: t, to: to, pre: pre };
    });
    plan.forEach(function (m) {
      if (instant || m.pre !== null) { m.t.classList.add("no-anim"); m.t.dataset.o = m.pre !== null ? m.pre : m.to; }
    });
    wheel.offsetWidth;
    plan.forEach(function (m) { m.t.classList.remove("no-anim"); m.t.dataset.o = m.to; });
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

  var today = new Date(), month = today.getMonth(); // 0 = January
  var current = month === 11 || month <= 1 ? "winter" : month <= 4 ? "spring" : month <= 7 ? "summer" : "fall";

  // the ruler: a needle marks today, and tapping any month turns to its season
  var nowEl = stage.querySelector(".yr-now");
  if (nowEl) {
    var dim = new Date(today.getFullYear(), month + 1, 0).getDate();
    nowEl.style.setProperty("--t", ((month + (today.getDate() - .5) / dim) / 12).toFixed(4));
    nowEl.hidden = false;
  }
  Array.prototype.forEach.call(stage.querySelectorAll(".yr-m"), function (m) {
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

  // Swipe left or right anywhere on the card to turn the wheel; while a finger or the mouse drags, the wheel leans with it
  var sx = 0, sy = 0, tracking = false;
  function lean(dx) { wheel.classList.add("drag"); wheel.style.setProperty("--drag", Math.max(-110, Math.min(110, dx * .55)) + "px"); }
  function settle() { wheel.classList.remove("drag"); wheel.style.removeProperty("--drag"); }
  function turn(dx) { var n = tabs.length, to = (shown + (dx < 0 ? 1 : n - 1)) % n; show(keys[to], false, false, dx < 0 ? "next" : "prev"); }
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
    turn(dx);
  }, { passive: true });

  // the same with a mouse: drag the card left or right
  var mx = null;
  stage.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button === 0) { mx = e.clientX; } });
  stage.addEventListener("pointermove", function (e) { if (mx !== null && Math.abs(e.clientX - mx) > 8) { stage.classList.add("dragging"); lean(e.clientX - mx); } });
  window.addEventListener("pointerup", function (e) {
    if (mx === null) return;
    var dx = e.clientX - mx; mx = null; stage.classList.remove("dragging"); settle();
    if (Math.abs(dx) >= 50) { turn(dx); dragged = Date.now(); }
  });
  // the pest tiles are links with pictures: the browser's own drag would take over the mouse, so the card keeps it
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
  // a drag that turned the wheel must not also follow the link or tab it started on
  var dragged = 0;
  stage.addEventListener("click", function (e) { if (Date.now() - dragged < 250) { e.preventDefault(); e.stopPropagation(); } }, true);

})();
