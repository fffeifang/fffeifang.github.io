// The browser tab icon: the pixel cat's big head, bobbing, blinking and licking its nose.
// Drawn on a 16 x 16 grid so it stays sharp at tab size. Browsers that ignore icon changes (Safari)
// and visitors who prefer reduced motion keep the still picture, assets/img/favicon-cat.png.
(function () {
  var INK = { K: '#4a3a36', D: '#66544e', B: '#93807a', W: '#fffaf5', P: '#f6a9b6', R: '#fbc6cd',
              E: '#7cc4f2', N: '#2b2226', H: '#ffffff', T: '#ee6f86' };
  // Left half of the face; the right half mirrors it.
  var FACE = ['.KK.....', 'KDDK....', 'KDPDKKKK', 'KDPPBBBB', 'KDBBBBBB', 'KBBBBBBB', 'KBBBBBBW', 'KBNNNBBW',
              'KBNHNBWW', 'KWNENBWW', 'KWEEEWWP', 'KRRWWWKW', 'KWWWWWWK', '.KWWWWWW', '..KKKKKK'];
  var SHUT = { 7: 'KBBBBBBW', 8: 'KBBBBBWW', 9: 'KWNBNBWW', 10: 'KWBNBWWP' };
  var LICK = { 11: 'KRRWWWKT', 12: 'KWWWWWKT', 13: '.KWWWWWT' };
  function frame(change, down) {
    var c = document.createElement('canvas'), q = c.getContext('2d');
    c.width = c.height = 32;
    FACE.forEach(function (row, y) {
      row = change[y] || row;
      for (var x = 0; x < 8; x++) if (INK[row[x]]) {
        q.fillStyle = INK[row[x]];
        q.fillRect(x * 2, (y + down) * 2, 2, 2); q.fillRect(30 - x * 2, (y + down) * 2, 2, 2);
      }
    });
    return c.toDataURL('image/png');
  }
  var link = document.querySelector('link[rel="icon"]');
  if (!link || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var up = frame({}, 0), low = frame({}, 1), shut = frame(SHUT, 1), lick = frame(LICK, 0), lickLow = frame(LICK, 1);
  var loop = [up, low, up, low, shut, low, up, low, up, lick, lickLow, lick, lickLow, up, low, shut], i = 0;
  setInterval(function () { link.href = loop[i++ % loop.length]; }, 350);
})();
