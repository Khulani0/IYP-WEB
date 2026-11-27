(function () {
  var d = document;
  var mast = d.getElementById('masthead'), btn = d.getElementById('menu-btn'), ov = d.getElementById('overlay'), closeBtn = d.getElementById('menu-close');

  // Compact bar slides in once the full masthead has scrolled out of view.
  var bar0 = d.getElementById('stickybar');
  function stick() { if (bar0 && mast) { var show = mast.getBoundingClientRect().bottom < 0; bar0.classList.toggle('show', show); } }
  stick(); window.addEventListener('scroll', stick, { passive: true });

  // Menu overlay: sits above the masthead with its own Close button. Focus stays inside while open.
  function focusables() { return ov.querySelectorAll('a[href], button, input'); }
  var openers = d.querySelectorAll('[data-menu-open]'), opener = btn;
  function setMenu(open) {
    ov.classList.toggle('open', open);
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open); });
    d.body.classList.toggle('menu-open', open);
    if (open) setTimeout(function () { closeBtn && closeBtn.focus(); }, 60);
    else if (opener) opener.focus();
  }
  if (ov) {
    openers.forEach(function (b) { b.addEventListener('click', function () { opener = b; setMenu(true); }); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    d.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('open')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key === 'Tab') {
        var f = focusables(), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    ov.addEventListener('click', function (e) { if (e.target.closest('a')) { ov.classList.remove('open'); d.body.classList.remove('menu-open'); openers.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); } });
  }

  // Ticker pause control.
  var tk = d.getElementById('ticker'), tp = d.getElementById('ticker-pause');
  if (tk && tp) tp.addEventListener('click', function () {
    var p = tk.classList.toggle('paused');
    tp.setAttribute('aria-pressed', p);
    tp.setAttribute('aria-label', p ? 'Play the moving headlines' : 'Pause the moving headlines');
  });

  // Horizontal scrollers: edge fade and arrow state follow the scroll position.
  d.querySelectorAll('[data-scroller]').forEach(function (sc) {
    var btns = d.querySelectorAll('[aria-controls="' + sc.id + '"]');
    function upd() {
      var max = sc.scrollWidth - sc.clientWidth - 2;
      var atStart = sc.scrollLeft <= 2, atEnd = sc.scrollLeft >= max;
      sc.classList.toggle('not-start', !atStart);
      sc.classList.toggle('at-end', atEnd);
      btns.forEach(function (b) { b.disabled = b.getAttribute('data-scroll') === '-1' ? atStart : atEnd; });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var card = sc.firstElementChild, step = card ? card.getBoundingClientRect().width + 20 : sc.clientWidth * 0.8;
        var n = Math.max(1, Math.floor(sc.clientWidth / step));
        sc.scrollBy({ left: Number(b.getAttribute('data-scroll')) * step * n, behavior: 'smooth' });
      });
    });
    sc.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  });

  // Scroll reveals.
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Reading progress bar on articles.
  var bar = d.getElementById('progress');
  if (bar) {
    var art = d.querySelector('[data-article]');
    var prog = function () { var r = art.getBoundingClientRect(), t = r.height - window.innerHeight; var p = Math.min(1, Math.max(0, -r.top / (t > 0 ? t : 1))); bar.style.transform = 'scaleX(' + p + ')'; };
    prog(); window.addEventListener('scroll', prog, { passive: true });
  }

  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = b.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }).catch(function () { window.prompt('Copy this link', u); });
    });
  });
})();
