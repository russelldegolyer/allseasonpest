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
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Seasons: open on the current season and mark the current month
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".season-seg"));
  if (!tabs.length) return;

  function show(key, focus) {
    tabs.forEach(function (t) {
      var on = t.dataset.season === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById("season-" + t.dataset.season).hidden = !on;
      if (on && focus) t.focus();
    });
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
  show(current);
})();
