/* ADCL — category galleries. Loads assets/data/products.json, shows 12 cards per batch, images lazy. */
(function () {
  'use strict';
  var BATCH = 12;
  var galleries = Array.prototype.slice.call(document.querySelectorAll('.gal[data-gallery]'));
  if (!galleries.length) return;

  function message(g, text) {
    var p = document.createElement('p');
    p.className = 'gal-msg';
    p.textContent = text;
    g.parentNode.insertBefore(p, g.nextSibling);
  }

  function build(g, items) {
    var more = g.parentNode.querySelector('.more');
    var btn = more && more.querySelector('button');
    var count = null, shown = 0;

    if (more) {
      count = document.createElement('p');
      count.className = 'count';
      count.setAttribute('aria-live', 'polite');
      more.insertBefore(count, btn);
    }

    function render() {
      var first = null, frag = document.createDocumentFragment();
      items.slice(shown, shown + BATCH).forEach(function (p, i) {
        var fig = document.createElement('figure');
        var box = document.createElement('div');
        box.className = 'im';
        var img = new Image();
        img.src = p.s; img.alt = p.n; img.width = p.w; img.height = p.h;
        img.loading = 'lazy'; img.decoding = 'async';
        box.appendChild(img);
        var cap = document.createElement('figcaption');
        cap.textContent = p.n;
        fig.appendChild(box); fig.appendChild(cap);
        fig.style.animationDelay = (i * 40) + 'ms';
        if (!first) { fig.tabIndex = -1; first = fig; }
        frag.appendChild(fig);
      });
      g.appendChild(frag);
      shown = Math.min(shown + BATCH, items.length);
      if (more) more.hidden = shown >= items.length;
      if (count) count.textContent = 'Showing ' + shown + ' of ' + items.length;
      return first;
    }

    render();
    if (btn) btn.addEventListener('click', function () {
      var f = render();
      if (f) f.focus({ preventScroll: true }); // keyboard users land on the first new card
    });
  }

  fetch('assets/data/products.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      galleries.forEach(function (g) {
        var items = data[g.getAttribute('data-gallery')] || [];
        if (items.length) build(g, items); else message(g, 'Product gallery coming soon.');
      });
    })
    .catch(function () {
      galleries.forEach(function (g) { message(g, 'Product gallery is temporarily unavailable.'); });
    });
})();
