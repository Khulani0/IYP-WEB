(function () {
  var d = document;
  var mast = d.getElementById('masthead'), bar = d.getElementById('bar'), ov = d.getElementById('overlay'), closeBtn = d.getElementById('menu-close');

  // Compact bar slides in once the masthead has scrolled out of view.
  function onScroll() { if (bar && mast) bar.classList.toggle('show', mast.getBoundingClientRect().bottom < 0); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Contents overlay: above everything, own Close button, focus kept inside while open.
  var openers = d.querySelectorAll('[data-menu-open]'), opener = null;
  function setMenu(open, restore) {
    ov.classList.toggle('open', open);
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open); });
    d.body.classList.toggle('menu-open', open);
    if (open) setTimeout(function () { closeBtn && closeBtn.focus(); }, 60);
    else if (restore !== false && opener) opener.focus();
  }
  if (ov) {
    openers.forEach(function (b) { b.addEventListener('click', function () { opener = b; setMenu(true); }); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    d.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('open')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key === 'Tab') {
        var f = ov.querySelectorAll('a[href], button, input'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    ov.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false, false); });
  }

  // Ticker pause control.
  var tk = d.getElementById('ticker'), tp = d.getElementById('ticker-pause');
  if (tk && tp) tp.addEventListener('click', function () {
    var p = tk.classList.toggle('paused');
    tp.setAttribute('aria-pressed', p);
    tp.setAttribute('aria-label', p ? 'Play the moving headlines' : 'Pause the moving headlines');
  });

  // Horizontal rails: arrows and edge fade follow the scroll position.
  d.querySelectorAll('[data-rail]').forEach(function (sc) {
    var btns = d.querySelectorAll('[aria-controls="' + sc.id + '"]');
    function upd() {
      var max = sc.scrollWidth - sc.clientWidth - 2, atStart = sc.scrollLeft <= 2, atEnd = sc.scrollLeft >= max;
      sc.classList.toggle('not-start', !atStart); sc.classList.toggle('at-end', atEnd);
      btns.forEach(function (b) { b.disabled = b.getAttribute('data-dir') === '-1' ? atStart : atEnd; });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var c = sc.firstElementChild, step = c ? c.getBoundingClientRect().width + 22 : sc.clientWidth;
        sc.scrollBy({ left: Number(b.getAttribute('data-dir')) * step * Math.max(1, Math.floor(sc.clientWidth / step)), behavior: 'smooth' });
      });
    });
    sc.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  });

  // Reading progress fallback where CSS scroll timelines are not supported.
  var pb = d.getElementById('progress');
  if (pb && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
    var prog = function () { var h = d.documentElement.scrollHeight - innerHeight; pb.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; };
    prog(); window.addEventListener('scroll', prog, { passive: true });
  }

  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = b.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }).catch(function () { window.prompt('Copy this link', u); });
    });
  });
})();
