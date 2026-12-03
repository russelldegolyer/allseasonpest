// All Season Pest Control
(function () {
  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Seasons: pick the current season automatically, allow switching
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".season-tab"));
  if (!tabs.length) return;

  function show(key) {
    tabs.forEach(function (t) {
      var on = t.dataset.season === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById("season-" + t.dataset.season).hidden = !on;
    });
  }

  var m = new Date().getMonth(); // 0 = Jan
  var current = m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "fall";
  tabs.forEach(function (t) {
    if (t.dataset.season === current) {
      var badge = document.createElement("span");
      badge.className = "now";
      badge.textContent = "• Now";
      t.appendChild(badge);
    }
    t.addEventListener("click", function () { show(t.dataset.season); });
    t.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(t);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        show(n.dataset.season); n.focus(); e.preventDefault();
      }
    });
  });
  show(current);
})();
