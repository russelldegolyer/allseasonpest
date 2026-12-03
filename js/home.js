// Homepage scroll motion. Everything here is extra: the page reads fine without it.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling (desktop and touch both keep native feel; Lenis only smooths wheel input)
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var el = document.querySelector(a.getAttribute("href"));
        if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -90 }); }
      });
    });
  }

  var headerH = function () { var h = document.querySelector(".site-header"); return h ? h.offsetHeight : 0; };
  var mm = gsap.matchMedia();

  // Hero: the photo starts full screen, then slides into its slanted panel as you scroll
  mm.add("(min-width: 900px)", function () {
    gsap.set(".cine-media", { width: "100%", clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" });
    gsap.set(".cine-shade", { opacity: 1 });
    gsap.set(".cine-slash", { opacity: 0 });
    var tl = gsap.timeline({
      scrollTrigger: { trigger: ".cine", start: "top top+=" + headerH(), end: "+=90%", scrub: 0.6, pin: true, anticipatePin: 1 }
    });
    tl.to(".cine-media", { width: "47%", clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%)", ease: "power2.inOut" }, 0)
      .fromTo(".cine-media img", { scale: 1.12 }, { scale: 1, ease: "none" }, 0)
      .to(".cine-shade", { opacity: 0, ease: "none" }, 0)
      .to(".cine-slash", { opacity: 1, ease: "none", duration: 0.25 }, 0.75)
      .to(".cine-cue", { opacity: 0, ease: "none", duration: 0.2 }, 0);

    // Field guide rail moves sideways while the section is pinned
    var fg = document.querySelector(".fg"), track = document.querySelector(".fg-track");
    if (fg && track) {
      fg.classList.add("is-pinned");
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      gsap.to(track, {
        x: function () { return -dist(); }, ease: "none",
        scrollTrigger: { trigger: ".fg", start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.8, invalidateOnRefresh: true }
      });
      return function () { fg.classList.remove("is-pinned"); };
    }
  });

  // Statement reads in word by word
  var words = gsap.utils.toArray(".stmt .w");
  if (words.length) {
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: ".stmt", start: "top 72%", end: "bottom 55%", scrub: true }
    });
  }

  // Service cards: each one settles back as the next slides over it
  var cards = gsap.utils.toArray(".stack-card");
  cards.forEach(function (card, i) {
    var next = cards[i + 1];
    if (!next) return;
    gsap.to(card, {
      scale: 0.93, filter: "brightness(0.55)", ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true }
    });
  });

  // Truck photo drifts slightly behind the service-area box
  gsap.fromTo(".area img", { yPercent: -6, scale: 1.12 }, {
    yPercent: 6, ease: "none",
    scrollTrigger: { trigger: ".area", start: "top bottom", end: "bottom top", scrub: true }
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
