/* ADCL motion layer — EPC page. ~1 KB gzipped, no dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('js-motion')) return; // reduced motion / no IntersectionObserver

  try {
    var all = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    // 1. Tag the pieces of each project card and give them a stagger index (--i).
    all('.proj').forEach(function (p) {
      var i = 0;
      ['.tag', 'h2'].forEach(function (s) {
        var el = p.querySelector(s);
        if (el) { el.classList.add('rv'); el.style.setProperty('--i', i++); }
      });
      all('dl > dt, dl > dd', p).forEach(function (el, k) {
        el.classList.add('rv');
        el.style.setProperty('--i', i + Math.floor(k / 2)); // dt + dd of one row share a delay
      });
    });

    // 2. Total bar: animated count-up, but keep the real value readable for screen readers.
    var totalB = document.querySelector('.total b');
    var count = null;
    if (totalB) {
      var finalText = totalB.textContent.trim();
      var m = finalText.match(/(\d+(?:\.\d+)?)/);
      if (m) {
        var target = parseFloat(m[1]);
        var dec = (m[1].split('.')[1] || '').length;
        var pre = finalText.slice(0, m.index), post = finalText.slice(m.index + m[1].length);
        totalB.innerHTML = '<span class="sr-only"></span><span aria-hidden="true"></span>';
        totalB.firstChild.textContent = finalText;
        var vis = totalB.lastChild;
        vis.textContent = pre + (0).toFixed(dec) + post;
        count = function () {
          var t0 = null, dur = 1300;
          (function tick(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); // easeOutCubic
            vis.textContent = pre + (target * e).toFixed(dec) + post;
            if (p < 1) requestAnimationFrame(tick); else vis.textContent = finalText;
          })(performance.now ? performance.now() : 0);
        };
      }
    }

    // 3. One observer reveals everything once, when ~15% is on screen.
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        io.unobserve(el);
        if (el.classList.contains('proj')) setTimeout(function () { el.classList.add('done'); }, 1900);
        if (el.classList.contains('total') && count) count();
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    all('.note-box, .proj, .total').forEach(function (el) { io.observe(el); });
  } catch (err) {
    // Never leave content hidden if something goes wrong.
    root.classList.remove('js-motion');
    if (window.console) console.warn('motion.js disabled:', err);
  }
})();
