// Service and town pages: the big headline grows to fill the space it has.
// Loaded right after the headline (not deferred) so it is sized before the page is first drawn.
(function () {
  "use strict";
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

})();
