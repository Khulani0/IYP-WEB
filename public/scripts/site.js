(function () {
  var d = document;
  var mast = d.getElementById('masthead'), bar = d.getElementById('bar'), ov = d.getElementById('overlay'), closeBtn = d.getElementById('menu-close');

  // Compact bar slides in once the masthead has scrolled out of view.
  // Watched with an observer, so nothing reads the page layout while it loads.
  if (bar && mast && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { bar.classList.toggle('show', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(mast);
  }

  // The compact bar shows the section links only when all of them fit on one line between the wordmark and the buttons.
  // They are measured at their natural width (the list never shrinks), so this holds at any window width, text size or font.
  // When they do not fit the list is hidden (and leaves the tab order); the wordmark, Contents and the button stay.
  var barNav = bar && bar.querySelector('nav'), barList = barNav && barNav.firstElementChild;
  if (barNav && barList) {
    var fitLinks = function () { bar.classList.toggle('links-off', barList.offsetWidth + 24 > barNav.clientWidth); };
    fitLinks();
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(fitLinks); ro.observe(barNav); ro.observe(barList); }
    else window.addEventListener('resize', fitLinks);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitLinks);
  }

  // Contents overlay: above everything, own Close button, focus kept inside while open.
  var openers = d.querySelectorAll('[data-menu-open]'), opener = null;
  // Keyboard users land on Close; mouse and touch users get focus on the panel itself, so no focus ring flashes.
  function setMenu(open, restore, byKeyboard) {
    ov.classList.toggle('open', open);
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open); });
    d.body.classList.toggle('menu-open', open);
    if (open) setTimeout(function () { (byKeyboard && closeBtn ? closeBtn : ov).focus({ preventScroll: true }); }, 60);
    else if (restore !== false && opener) opener.focus({ preventScroll: true });
  }
  if (ov) {
    openers.forEach(function (b) { b.addEventListener('click', function (e) { opener = b; setMenu(true, true, e.detail === 0); }); });
    if (closeBtn) closeBtn.addEventListener('click', function (e) { setMenu(false, e.detail === 0); });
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

  // Sideways strips (the section links on phones): the edge fades follow the scroll position, and a link that takes focus
  // is scrolled clear of the fades, because browsers leave a half-hidden link where it is.
  d.querySelectorAll('[data-rail]').forEach(function (sc) {
    function upd() {
      sc.classList.toggle('not-start', sc.scrollLeft > 2);
      sc.classList.toggle('at-end', sc.scrollLeft >= sc.scrollWidth - sc.clientWidth - 2);
    }
    sc.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    // The strip starts with the current section in view, so a reader on the fifth section does not see it hidden off to the right.
    var cur = sc.querySelector('[aria-current]');
    if (cur) sc.scrollLeft = Math.max(0, cur.offsetLeft - (sc.clientWidth - cur.offsetWidth) / 2);
    sc.addEventListener('focusin', function (e) {
      var r = e.target.getBoundingClientRect(), c = sc.getBoundingClientRect(), m = 44;
      if (r.left < c.left + m) sc.scrollBy({ left: r.left - c.left - m });
      else if (r.right > c.right - m) sc.scrollBy({ left: r.right - c.right + m });
    });
    requestAnimationFrame(upd);
  });

  // Reading progress fallback where CSS scroll timelines are not supported.
  var pb = d.getElementById('progress');
  if (pb && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
    var prog = function () { var h = d.documentElement.scrollHeight - innerHeight; pb.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; };
    requestAnimationFrame(prog); window.addEventListener('scroll', prog, { passive: true });
  }

  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = b.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }).catch(function () { window.prompt('Copy this link', u); });
    });
  });
})();
