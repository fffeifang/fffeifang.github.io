// Pixel confetti in the site's colours: click a paper's acceptance rate.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var COLOURS = ['#e35e69', '#f6e6ca', '#69a079', '#eabcac', '#93c7a3', '#ffd66b'];
  function burst(px, py) {
    for (var i = 0; i < 46; i++) {
      var bit = document.createElement('i'), size = Math.random() < 0.5 ? 6 : 8;
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = 70 + Math.random() * 120;
      var dx = Math.cos(a) * v, up = Math.sin(a) * v, fall = 130 + Math.random() * 120;
      bit.className = 'egg-bit';
      bit.style.cssText = 'left:' + px + 'px;top:' + py + 'px;width:' + size + 'px;height:' + (Math.random() < 0.4 ? size / 2 : size) + 'px;background:' + COLOURS[i % COLOURS.length];
      document.body.appendChild(bit);
      bit.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1, easing: 'cubic-bezier(.15,.7,.4,1)' },
        { transform: 'translate(' + dx + 'px,' + up + 'px) rotate(180deg)', opacity: 1, offset: 0.35, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: 'translate(' + dx * 1.35 + 'px,' + (up + fall) + 'px) rotate(450deg)', opacity: 0 }
      ], { duration: 1300 + Math.random() * 700, fill: 'both' }).onfinish = bit.remove.bind(bit);
    }
  }
  // On Fei's birthday the portrait wears a party hat: confetti once on arrival, and again on a click.
  if (document.querySelector('.avatar-pin.party')) {
    var portrait = document.querySelector('header .avatar');
    var cheer = function () { var b = portrait.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2); };
    portrait.classList.add('egg');
    portrait.addEventListener('click', cheer);
    setTimeout(cheer, 900);
  }
  [].forEach.call(document.querySelectorAll('.publication-note-inline'), function (note) {
    if (!/acceptance rate/i.test(note.textContent)) return;
    note.classList.add('egg');
    note.addEventListener('click', function (e) { burst(e.clientX, e.clientY); });
  });
})();
