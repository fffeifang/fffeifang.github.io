// The stripe along the top fills up as the page is read, and paper figures open larger on a click.
(function () {
  var root = document.documentElement, bar = document.createElement('div'), queued = false;
  bar.className = 'read-bar'; bar.setAttribute('aria-hidden', 'true');
  bar.appendChild(document.createElement('i'));
  document.body.appendChild(bar);
  function fill() {
    queued = false;
    var way = root.scrollHeight - innerHeight;
    bar.firstChild.style.transform = 'scaleX(' + (way > 4 ? Math.min(1, Math.max(0, scrollY / way)) : 1) + ')';
  }
  function soon() { if (!queued) { queued = true; requestAnimationFrame(fill); } }
  addEventListener('scroll', soon, { passive: true });
  addEventListener('resize', soon);
  addEventListener('load', soon);
  fill();

  var box = document.createElement('dialog');
  if (!box.showModal) return;
  var big = document.createElement('img'), shut = document.createElement('button');
  box.className = 'figure-box';
  shut.type = 'button'; shut.textContent = '\u00d7'; shut.setAttribute('aria-label', 'Close');
  box.appendChild(big); box.appendChild(shut);
  document.body.appendChild(box);
  box.addEventListener('click', function (e) { if (e.target !== big) box.close(); });      // anywhere but the figure
  box.addEventListener('wheel', function (e) { if (!e.ctrlKey) e.preventDefault(); }, { passive: false });   // keep the page behind still; ctrl is a pinch

  [].forEach.call(document.querySelectorAll('.teaser'), function (img) {
    var title = img.closest('.pub-row').querySelector('.title').textContent.trim();
    img.tabIndex = 0; img.title = 'Click to enlarge';
    img.setAttribute('role', 'button'); img.setAttribute('aria-label', 'Enlarge figure: ' + title);
    function open() {
      big.src = img.currentSrc || img.src; big.alt = 'Figure from ' + title;
      box.setAttribute('aria-label', title);
      box.showModal();
    }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
})();
