// All Season Pest Control
(function () {
  var root = document.documentElement;

  // Hero entrance: start once the fonts are in, so the headline doesn't jump mid-animation
  function ready() { root.classList.add("is-ready"); }
  if (document.fonts && document.fonts.ready) {
    var done = false;
    var go = function () { if (!done) { done = true; requestAnimationFrame(ready); } };
    document.fonts.ready.then(go);
    setTimeout(go, 900);
  } else {
    ready();
  }

  // iPhone Safari only shows the pressed state on buttons when the page listens for touches
  document.addEventListener("touchstart", function () {}, { passive: true });

  // Header gets more compact once the page is scrolled
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Phone menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    function closeMenu(refocus) {
      nav.classList.remove("is-open");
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

  function show(key, focus, instant) {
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
})();
