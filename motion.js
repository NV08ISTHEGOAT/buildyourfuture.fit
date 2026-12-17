/* (c) 2026 Build Your Future. All rights reserved. Not open source. EULA: https://exvale.club/eula.html */
// Motion for exvale.club: hero entrance, scroll reveals, card tilt + shine, tab fades, scroll progress bar.
// Devices set to "reduce motion" (Windows: Animation effects off) get soft fades only: nothing moves, tilts or zooms.
// Without this file the pages look the same, just still.
(function () {
  var less = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) && !/[?&]motion=full\b/.test(location.search);
  var doc = document.documentElement;
  doc.classList.add("motion");
  if (less) doc.classList.add("less");

  var css = [
    // scroll progress bar
    ".mx-progress{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);",
    "background:linear-gradient(90deg,#7090FF,#7B5CFF,#34D399);z-index:100;pointer-events:none}",
    // reveal on scroll
    ".motion .mx{opacity:0;transform:translateY(26px) scale(.985);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}",
    ".motion .mx.in{opacity:1;transform:none}",
    // hero entrance
    "@keyframes mxUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}",
    "@keyframes mxPop{from{opacity:0;transform:translateY(24px) scale(.94) rotate(-2deg)}to{opacity:1;transform:none}}",
    ".motion .mx-hero>*{animation:mxUp .9s cubic-bezier(.2,.7,.2,1) both}",
    ".motion .mx-hero>*:nth-child(2){animation-delay:.12s}.motion .mx-hero>*:nth-child(3){animation-delay:.24s}",
    ".motion .mx-hero>*:nth-child(4){animation-delay:.36s}.motion .mx-hero>*:nth-child(5){animation-delay:.48s}",
    ".motion .mx-hero>*:nth-child(n+6){animation-delay:.6s}",
    ".motion .mx-pop{animation:mxPop 1.1s .35s cubic-bezier(.2,.7,.2,1) both}",
    // big headings: gradient sweep under the text once they show
    ".motion h1.mx-shine,.motion h2.mx-sweep.in{background-image:linear-gradient(100deg,currentColor 40%,#9db0ff 50%,currentColor 60%);",
    "background-size:250% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;",
    "animation:mxSweep 1.6s .3s ease both}",
    "@keyframes mxSweep{from{background-position:100% 0}to{background-position:0 0}}",
    // product cards: lift, tilt, image zoom, light that follows the pointer
    ".motion .product{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease,border-color .35s ease;transform-style:preserve-3d;will-change:transform;position:relative}",
    ".motion .product:hover{box-shadow:0 22px 50px -18px rgba(112,144,255,.55);border-color:rgba(112,144,255,.55)}",
    ".motion .product .img{overflow:hidden}",
    ".motion .product .img img{transition:transform .7s cubic-bezier(.2,.7,.2,1)}",
    ".motion .product:hover .img img{transform:scale(1.06)}",
    ".motion .product::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;",
    "background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(140,160,255,.16),transparent 45%)}",
    ".motion .product:hover::after{opacity:1}",
    // cards on the home page: small lift
    ".motion .card{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease,border-color .35s ease}",
    ".motion .card:hover{transform:translateY(-4px);box-shadow:0 18px 40px -20px rgba(112,144,255,.5)}",
    // buttons: a light sweep on hover
    ".motion .btn,.motion .buy,.motion .cta-mini{position:relative;overflow:hidden}",
    ".motion .btn::before,.motion .buy::before,.motion .cta-mini::before{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;",
    "background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:skewX(-20deg);transition:left .6s ease;pointer-events:none}",
    ".motion .btn:hover::before,.motion .buy:hover::before,.motion .cta-mini:hover::before{left:130%}",
    // tabs: panels fade up when you switch, the active tab gets a soft glow
    "@keyframes mxPanel{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}",
    ".motion .tabpanel:not([hidden]){animation:mxPanel .5s cubic-bezier(.2,.7,.2,1)}",
    ".motion .tabs a{transition:color .2s,background .25s,transform .2s,box-shadow .3s}",
    ".motion .tabs a:active{transform:scale(.95)}",
    ".motion .tabs a.on{box-shadow:0 6px 22px -6px rgba(123,92,255,.8)}",
    // size finder results pop in one by one
    "@keyframes mxRow{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}",
    ".motion .fits a{animation:mxRow .45s cubic-bezier(.2,.7,.2,1) both}",
    ".motion .fits a b{transition:transform .2s}.motion .fits a:hover b{transform:scale(1.12)}",
    // reduce motion: keep the fades, drop every movement
    ".less .mx,.less .mx.in,.less .product,.less .product:hover,.less .card:hover,.less .fits a b,.less .tabs a:active{transform:none!important}",
    ".less .product:hover .img img{transform:none}",
    "@keyframes mxFade{from{opacity:0}to{opacity:1}}",
    ".less .mx-hero>*,.less .mx-pop,.less .tabpanel:not([hidden]),.less .fits a{animation-name:mxFade}",
    ".less h1.mx-shine,.less h2.mx-sweep.in{animation:none;background:none;-webkit-text-fill-color:currentColor}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    // hero entrance (home page + store)
    var hero = document.querySelector(".hero .wrap > div:first-child") || document.querySelector(".hero > div:first-child");
    if (hero) hero.classList.add("mx-hero");
    var h1 = document.querySelector(".hero h1");
    if (h1) h1.classList.add("mx-shine");
    var art = document.querySelector(".hero .lookbook, .hero .phone, .hero .mock, .hero .wrap > div:nth-child(2)");
    if (art && art !== hero) art.classList.add("mx-pop");

    // scroll reveal: everything below the hero, staggered per row
    var sel = "main section .label, main section h2, main section .intro, main .grid > *, main .steps > *, main .card, " +
              "main .faq .q, main .finder, main .signup, main table.specs, main .video, main .guides, main .closer .wrap > *";
    var els = [].slice.call(document.querySelectorAll(sel)).filter(function (el) {
      return !el.closest(".hero") && !el.closest(".mx") && !el.closest(".shoptabs");
    });
    var seen = window.IntersectionObserver && new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        seen.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) {
      var p = el.parentElement, i = p ? [].indexOf.call(p.children, el) : 0;
      if (p && (p.classList.contains("grid") || p.classList.contains("steps") || p.classList.contains("faq"))) {
        el.style.setProperty("--d", Math.min(i % 4, 3) * 0.09 + "s");
      }
      el.classList.add("mx");
      // shine only on plain headings (no buttons inside, not the ones that already have a gradient)
      if (el.tagName === "H2" && !el.childElementCount && !el.closest(".closer, .lockband")) el.classList.add("mx-sweep");
      if (seen) seen.observe(el); else el.classList.add("in");
    });
    // safety net: never leave anything invisible (old browsers, printing, odd layouts)
    setTimeout(function () {
      els.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add("in");
      });
    }, 1500);
    window.addEventListener("beforeprint", function () { els.forEach(function (el) { el.classList.add("in"); }); });

    // product cards: tilt toward the pointer + light spot (mouse only, phones just get the reveal)
    if (!less && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      [].forEach.call(document.querySelectorAll(".product"), function (card) {
        card.addEventListener("pointermove", function (e) {
          var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", x * 100 + "%");
          card.style.setProperty("--my", y * 100 + "%");
          card.style.transform = "perspective(900px) translateY(-6px) rotateX(" + ((0.5 - y) * 6).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 7).toFixed(2) + "deg)";
        });
        card.addEventListener("pointerleave", function () { card.style.transform = ""; });
      });
    }

    // scroll progress bar
    var bar = document.createElement("div");
    bar.className = "mx-progress";
    document.body.appendChild(bar);
    var ticking = false;
    function prog() {
      ticking = false;
      var max = doc.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true });
    prog();
  });
})();
