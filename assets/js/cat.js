// A small pixel cat that lives on the page: it walks and runs in the empty space under the sidebar,
// leaps onto the paper thumbnails, sits, licks its nose, naps, plays with a ball, vibe codes, pushes a mug off a table and introduces itself. Click it to feed it, play with it or give it a cat tree;
// click it three times in a row and it bites.
// It never stops or walks over text.
// With reduced motion requested it just naps in the corner.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---------- Pixel art. Big head, tiny body. Every frame is a 40 x 28 grid; the cat faces right, feet on the bottom row. ----------
  var W = 40, H = 28;
  var INK = { K: '#4a3a36', D: '#66544e', B: '#93807a', W: '#fffaf5', S: '#eadbcf', G: '#d8c4b5', P: '#f6a9b6',
              R: '#fbc6cd', E: '#7cc4f2', N: '#2b2226', H: '#ffffff', T: '#ee6f86', Z: '#69a079',
              F: '#b5743f', M: '#e35e69', V: '#9c2f3f', Y: '#ffd66b', L: '#cbe8fa', A: '#aeb9b6', C: '#8a9693', O: '#e08a3c' };
  // ---------- Holidays: picked from the visitor's date, every year, nothing to update by hand. ----------
  // Add ?season=xmas, cny, halloween, bday, fei or none to the address to preview one.
  // Chinese New Year as month * 100 + day. Listed because browsers get some years wrong (2027 by a day); later years are worked out.
  var NEW_YEAR = { 2027: 206, 2028: 126, 2029: 213, 2030: 203, 2031: 123, 2032: 211, 2033: 131, 2034: 219, 2035: 208, 2036: 128, 2037: 215, 2038: 204, 2039: 124, 2040: 212 };
  function newYear(year) {
    if (NEW_YEAR[year]) return new Date(year, NEW_YEAR[year] / 100 - 1 | 0, NEW_YEAR[year] % 100);
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' });
      for (var i = 20; i < 54; i++) {          // it falls between 20 January and 22 February
        var out = {};
        f.formatToParts(new Date(year, 0, i, 12)).forEach(function (p) { out[p.type] = p.value; });
        if (out.month === '1' && out.day === '1') return new Date(year, 0, i);
      }
    } catch (e) {}
    return null;
  }
  function seasonOf(d) {
    var md = (d.getMonth() + 1) * 100 + d.getDate(), ny = newYear(d.getFullYear());
    if (md === 128) return 'bday';             // Socket's birthday comes before everything else
    if (md === 819) return 'fei';              // Fei's birthday
    if (md >= 1201 || md <= 106) return 'xmas';
    if (md >= 1025 && md <= 1031) return 'halloween';
    if (ny) {                                  // New Year's Eve to the Lantern Festival
      var day = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - ny) / 864e5);
      if (day >= -1 && day <= 14) return 'cny';
    }
    return '';
  }
  function greeting(d) {
    var md = (d.getMonth() + 1) * 100 + d.getDate();
    if (season === 'bday') return "It's my birthday!";
    if (season === 'fei') return "It's mommy's birthday!";
    if (season === 'cny') return 'Happy Chinese New Year!';
    if (season === 'halloween') return 'Trick or treat!';
    return md >= 1231 || md <= 106 ? 'Happy New Year!' : md > 1226 ? 'Happy holidays!' : 'Merry Christmas!';
  }
  var asked = (/[?&]season=(\w+)/.exec(location.search) || [])[1];
  var season = asked ? asked.replace('none', '') : seasonOf(new Date());
  var party = season === 'bday' || season === 'fei';
  var plain = false;                           // true while drawing frames that have their own headgear
  // Drawn on top of every head; ox, oy is the head's top left corner.
  function dress(g, ox, oy) {
    if (season === 'xmas') {
      g.lay(function (g) {                     // scarf
        g.box(ox + 4, oy + 14, 18, 2, 'Z'); [6, 11, 16].forEach(function (x) { g.box(ox + x, oy + 14, 2, 2, 'W'); });
        g.box(ox + 17, oy + 16, 3, 2, 'Z'); g.box(ox + 17, oy + 18, 3, 1, 'W');
      });
      if (!plain) g.lay(function (g) {         // hat, tip flopped to one side
        g.box(ox + 7, oy, 12, 1, 'M'); g.box(ox + 8, oy - 1, 11, 1, 'M'); g.box(ox + 10, oy - 2, 10, 1, 'M'); g.box(ox + 12, oy - 3, 7, 1, 'M');
        g.box(ox + 8, oy, 3, 1, 'V');
        g.box(ox + 6, oy + 1, 14, 2, 'W'); g.box(ox + 6, oy + 2, 14, 1, 'S');
        g.box(ox + 19, oy - 2, 3, 3, 'W');
      });
    }
    if (season === 'cny' && !plain) g.lay(function (g) {      // round cap with a gold button
      g.box(ox + 7, oy, 12, 1, 'M'); g.box(ox + 8, oy - 1, 10, 1, 'M'); g.box(ox + 10, oy - 2, 6, 1, 'M'); g.box(ox + 12, oy - 3, 2, 1, 'Y');
      g.box(ox + 7, oy + 1, 12, 1, 'Y'); g.box(ox + 12, oy, 2, 1, 'Y');
    });
    if (party && !plain) g.lay(function (g) {     // party hat
      [[8, 10], [9, 8], [10, 6], [11, 4], [12, 2]].forEach(function (a, i) { g.box(ox + a[0], oy + 1 - i, a[1], 1, i % 2 ? 'Y' : 'T'); });
      g.box(ox + 12, oy - 4, 2, 1, 'H'); g.box(ox + 7, oy + 2, 12, 1, 'E');
    });
    if (season === 'halloween' && !plain) g.lay(function (g) {   // little horns
      [[7, 6], [16, 18]].forEach(function (a) { g.box(ox + a[0], oy - 1, 3, 4, 'M'); g.box(ox + a[1], oy - 3, 2, 3, 'M'); g.box(ox + a[0], oy + 2, 3, 1, 'V'); });
    });
  }
  // Red padded jacket for the Chinese New Year: x, y, width, height of the torso.
  function jacket(x, y, w, h) {
    return function (g) {
      if (season !== 'cny') return;
      g.box(x, y, w, h, 'M'); g.box(x, y + h - 1, w, 1, 'Y');
      for (var i = x + 2; i < x + w - 1; i += 5) g.dot(i, y + (i % 2), 'V');
    };
  }

  // Left half of the face; the right half mirrors it.
  var FACE = ['..DD.........', '..DPDD.......', '..DPPDBBBBBBB', '..DDBBBBBBBBB', '.BBBBBBBBBBBB', '.BBBBBBBBBBBW',
              '.WBBBBBBBBBWW', '.WBBNNNBBBBWW', '.WBNNNNNBBWWW', '.WBNNNNNBBWWW', '.WBNEEENBWWWP', '.WWBEEEBWWKWK',
              '.WRRRWWWWWWKW', '..WWWWWWWWWWW', '...WWWWWWWWWW'];

  function Grid() { this.c = {}; }
  Grid.prototype.dot = function (x, y, k) { if (x >= 0 && y >= 0 && x < W && y < H) this.c[Math.round(y) * W + Math.round(x)] = k; };
  Grid.prototype.box = function (x, y, w, h, k) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) this.dot(x + i, y + j, k); };
  // Lay a shape on top, with a one-pixel dark outline around it.
  Grid.prototype.lay = function (draw) {
    var g = new Grid(), me = this; draw(g);
    Object.keys(g.c).forEach(function (n) {
      var x = n % W, y = n / W | 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        if (!(((y + d[1]) * W + x + d[0]) in g.c)) me.dot(x + d[0], y + d[1], 'K');
      });
    });
    Object.keys(g.c).forEach(function (n) { me.c[n] = g.c[n]; });
    if (draw.at) dress(this, draw.at[0], draw.at[1]);
    return this;
  };
  Grid.prototype.also = function (draw) { draw(this); return this; };
  function head(ox, oy, mood) {
    var f = function (g) {
      FACE.forEach(function (r, y) {
        for (var x = 0; x < 13; x++) if (r[x] !== '.') { g.dot(ox + x, oy + y, r[x]); g.dot(ox + 25 - x, oy + y, r[x]); }
      });
      [3, 18].forEach(function (e) {
        if (mood === 'shut') {
          g.box(ox + e, oy + 7, 5, 5, 'B');
          g.dot(ox + e, oy + 9, 'N'); g.box(ox + e + 1, oy + 10, 3, 1, 'N'); g.dot(ox + e + 4, oy + 9, 'N');
        } else { g.box(ox + e + 1, oy + 8, 2, 2, 'H'); g.dot(ox + e + 2, oy + 9, 'N'); }
      });
      if (mood === 'lick') { g.box(ox + 12, oy + 12, 2, 3, 'T'); }
      if (mood === 'talk') { g.box(ox + 12, oy + 12, 2, 2, 'T'); g.box(ox + 12, oy + 14, 2, 1, 'K'); }
      if (mood === 'lick2') { g.box(ox + 12, oy + 12, 2, 1, 'T'); }
    };
    f.at = [ox, oy];
    return f;
  }
  // Sitting: the head is 26 wide, the body a 5-row strip below it.
  // tilt: how far the head leans to one side, in rows per column
  function sit(mood, sway, nod, tilt) {
    return new Grid().lay(function (g) {                       // tail
      g.box(28, 23, 7, 4, 'D'); g.box(32, 17 - sway, 5, 9 + sway, 'D'); g.box(33, 16 - sway, 3, 1, 'D'); g.box(33, 18 - sway, 1, 3, 'B');
    }).lay(function (g) {                                      // body
      g.box(11, 21, 18, 2, 'W'); g.box(10, 23, 20, 4, 'W');
      g.box(10, 23, 2, 4, 'S'); g.box(28, 23, 2, 4, 'S');
      [13, 17, 22, 26].forEach(function (x) { g.box(x, 25, 1, 2, 'K'); });
    }).also(jacket(10, 21, 20, 4)).also(function (g) {
      if (!tilt) return g.lay(head(7, 6 + nod, mood));
      var h = new Grid().lay(head(7, 6 + nod, mood));
      Object.keys(h.c).forEach(function (n) { g.dot(n % W, (n / W | 0) + Math.round((n % W - 20) * tilt), h.c[n]); });
    }).also(function (g) {
      if (party && !plain) g.lay(function (g) {    // cake with a candle
        g.box(1, 23, 8, 4, 'P'); g.box(1, 23, 8, 1, 'H'); g.dot(2, 24, 'H'); g.dot(5, 24, 'H'); g.dot(7, 24, 'H'); g.box(1, 26, 8, 1, 'F');
        g.box(4, 20, 1, 3, 'E'); g.box(4, 18, 1, 2, 'Y');
      });
      if (season === 'cny' && !plain) g.lay(function (g) {     // red envelope
        g.box(3, 20, 6, 7, 'M'); g.box(3, 20, 6, 1, 'V'); g.box(5, 22, 2, 3, 'Y'); g.box(8, 23, 2, 2, 'W');
      });
    });
  }
  // Moving: the same head over a low body with stub legs.
  // up: height off the floor; legs: sideways reach of [far back, far front, near back, near front]
  function side(up, legs, tail, nod) {
    var b = 21 - up;
    function leg(x, reach, k) {
      return function (g) { for (var i = 0; i < 3; i++) g.box(Math.round(x + reach * i / 2), b + 3 + i, 4, 1, k); };
    }
    return new Grid().lay(function (g) {
      g.box(4, b - 1, 6, 4, 'D'); g.box(1, b - 6 - tail, 5, 7 + tail, 'D'); g.box(2, b - 7 - tail, 3, 1, 'D'); g.box(2, b - 5 - tail, 1, 3, 'B');
    }).lay(leg(12, legs[0], 'S')).lay(leg(27, legs[1], 'S'))
      .lay(function (g) {
        g.box(8, b - 1, 22, 4, 'W'); g.box(7, b, 24, 3, 'W'); g.box(7, b - 1, 6, 3, 'G'); g.box(7, b + 2, 3, 1, 'G');
        leg(8, legs[2], 'W')(g); leg(23, legs[3], 'W')(g);
      }).also(jacket(8, b - 1, 22, 4)).lay(head(11, b - 15 + nod, ''));
  }
  // Napping: chin on the floor, a small round back behind.
  function nap(breath, z) {
    var g = new Grid().lay(function (g) {
      g.box(6, 18 - breath, 14, 9 + breath, 'W'); g.box(4, 20 - breath, 16, 7 + breath, 'W');
      g.box(6, 18 - breath, 14, 6 + breath, 'G'); g.box(4, 20 - breath, 14, 4 + breath, 'G');
    }).also(jacket(6, 18 - breath, 14, 6)).lay(function (g) { g.box(3, 23, 12, 4, 'D'); g.box(2, 24, 2, 2, 'D'); g.box(5, 24, 6, 1, 'B'); })
      .lay(head(11, 12, 'shut'));
    if (z) { var a = 34, t = 9 - z * 2; g.box(a, t, 4, 1, 'Z'); g.dot(a + 2, t + 1, 'Z'); g.dot(a + 1, t + 2, 'Z'); g.box(a, t + 3, 4, 1, 'Z'); }
    return g;
  }
  // Eating: face goes down into a bowl whose food runs out.
  function eat(food, down) {
    return sit(down ? 'shut' : 'talk', food % 2, down).lay(function (g) {
      if (food) g.box(20 - food * 2, 22, food * 4, 1, 'F');
      g.box(13, 23, 14, 1, food ? 'F' : 'S'); g.box(13, 24, 14, 2, 'M'); g.box(14, 26, 12, 1, 'M'); g.box(18, 24, 4, 2, 'R');
    });
  }
  // Little devil, when teased too much: horns, bat wings, forked tail, glaring red eyes and fangs.
  // bite: 0 grin, 1 mouth wide open, 2 teeth shut
  function devil(bite, flap, nod) {
    var oy = 6 + nod;
    function both(g, x, y, w, h, k) { g.box(7 + x, oy + y, w, h, k); g.box(33 - x - w, oy + y, w, h, k); }   // mirrored on the face
    return new Grid().lay(function (g) {                       // wings
      [[7, 1], [32, -1]].forEach(function (a) {
        function w(i, y, h) { g.box(a[0] - a[1] * i, y - flap, 1, h, 'V'); }
        w(0, 17, 4); w(1, 16, 4); w(2, 15, 6); w(3, 14, 5); w(4, 13, 5); w(5, 12, 8);
      });
    }).lay(function (g) {                                      // tail with a spade tip
      g.box(28, 25, 7, 2, 'M'); g.box(34, 23, 2, 3, 'M');
      g.box(33, 22, 5, 1, 'M'); g.box(34, 21, 3, 1, 'M'); g.dot(35, 20, 'M');
    }).lay(function (g) {                                      // body
      g.box(11, 21, 18, 2, 'W'); g.box(10, 23, 20, 4, 'W');
      g.box(10, 23, 2, 4, 'S'); g.box(28, 23, 2, 4, 'S');
      [13, 17, 22, 26].forEach(function (x) { g.box(x, 25, 1, 2, 'K'); });
    }).lay(head(7, oy, '')).lay(function (g) {                 // horns
      both(g, 7, -1, 3, 4, 'M'); both(g, 6, -3, 2, 3, 'M'); both(g, 6, -4, 1, 1, 'M'); both(g, 7, 2, 3, 1, 'V');
    }).lay(function (g) {                                      // mouth
      if (bite === 1) { g.box(16, oy + 11, 8, 4, 'V'); g.box(18, oy + 13, 4, 2, 'T'); both(g, 9, 11, 1, 2, 'H'); both(g, 11, 11, 1, 1, 'H'); }
      else if (bite === 2) { g.box(16, oy + 12, 8, 2, 'H'); [17, 19, 20, 22].forEach(function (x, i) { g.dot(x, oy + 12 + i % 2, 'K'); }); }
      else { g.box(16, oy + 12, 8, 1, 'V'); both(g, 10, 12, 1, 2, 'H'); }
    }).also(function (g) {                                     // eyes under slanting brows
      both(g, 3, 7, 5, 5, 'B'); both(g, 3, 8, 5, 3, 'M'); both(g, 4, 11, 3, 1, 'M');
      both(g, 5, 8, 1, 3, 'N'); both(g, 4, 9, 1, 1, 'Y');
      both(g, 3, 6, 2, 1, 'K'); both(g, 4, 7, 3, 1, 'K'); both(g, 6, 8, 2, 1, 'K'); both(g, 7, 9, 1, 1, 'K');
    });
  }
  // Batting a ball: front paw lifted (0) or pushed out (1).
  function bat(out) {
    return sit('', 1, out).lay(function (g) {
      if (out) g.box(27, 22, 8, 3, 'W'); else g.box(27, 18, 4, 5, 'W');
      g.dot(out ? 34 : 28, out ? 23 : 18, 'P');
    });
  }
  // Vibe coding: shades and headphones on, nodding to the music while the laptop does the work; now and then a paw hits Enter.
  // nod: head down on the beat; note: where the music note is (0 none); tap: paw on the key; glint: light on the shades
  function vibe(nod, note, tap, glint) {
    var g = sit('', nod, nod).lay(function (g) {               // headphones
      g.box(14, 7 + nod, 12, 1, 'M'); g.box(12, 8 + nod, 3, 1, 'M'); g.box(25, 8 + nod, 3, 1, 'M');
      g.box(5, 12 + nod, 3, 6, 'M'); g.box(32, 12 + nod, 3, 6, 'M'); g.box(5, 13 + nod, 1, 4, 'R');
    }).also(function (g) {                                     // shades
      g.box(8, 12 + nod, 24, 2, 'N'); g.box(9, 14 + nod, 9, 3, 'N'); g.box(22, 14 + nod, 9, 3, 'N');
      g.box(10, 17 + nod, 7, 1, 'N'); g.box(23, 17 + nod, 7, 1, 'N');
      [11, 24].forEach(function (x) { x += glint * 2; g.dot(x + 1, 14 + nod, 'H'); g.dot(x, 15 + nod, 'H'); });
    }).lay(function (g) {                                      // lid seen from behind, with a glowing paw mark
      var k = nod ? 'L' : 'W';
      g.box(12, 21, 16, 5, 'A'); g.box(12, 21, 16, 1, 'S'); g.box(10, 26, 20, 1, 'C');
      g.box(19, 24, 2, 1, k); g.dot(18, 23, k); g.dot(21, 23, k); g.box(19, 22, 2, 1, k);
    });
    if (tap) g.lay(function (g) { g.box(28, tap === 1 ? 20 : 23, 4, 3, 'W'); });
    if (note) { var a = note % 2 ? 36 : 35, b = 9 - note * 2; g.box(a, b, 1, 4, 'Y'); g.box(a + 1, b, 2, 1, 'Y'); g.box(a - 1, b + 3, 2, 2, 'Y'); }
    return g;
  }
  // Small pictures written out as rows of colour keys.
  function icon(rows) {
    var c = document.createElement('canvas'), q;
    c.width = rows[0].length; c.height = rows.length; q = c.getContext('2d');
    rows.forEach(function (r, y) { r.split('').forEach(function (k, x) { if (INK[k]) { q.fillStyle = INK[k]; q.fillRect(x, y, 1, 1); } }); });
    return c;
  }
  function bare(draw) { return function (a, b, c, d) { plain = true; var g = draw(a, b, c, d); plain = false; return g; }; }
  devil = bare(devil); vibe = bare(vibe);
  function paint(g) {
    var c = document.createElement('canvas'), q;
    c.width = W; c.height = H; q = c.getContext('2d');
    Object.keys(g.c).forEach(function (n) { q.fillStyle = INK[g.c[n]]; q.fillRect(n % W, n / W | 0, 1, 1); });
    return c;
  }
  // act: [milliseconds per frame, frames]
  var F = {
    sit: [260, [sit('', 0, 0), sit('', 0, 0), sit('', 1, 0), sit('', 1, 0), sit('', 2, 0), sit('', 2, 0), sit('', 1, 0), sit('shut', 1, 0)]],
    lick: [170, [sit('lick2', 0, 0), sit('lick', 0, 0), sit('lick', 1, 0), sit('lick2', 1, 0)]],
    talk: [190, [sit('talk', 0, 0), sit('', 0, 0), sit('talk', 1, 0), sit('', 1, 0), sit('', 2, 0), sit('talk', 2, 0), sit('', 1, 0), sit('shut', 0, 0)]],
    eat: [330, [eat(3, 0), eat(3, 2), eat(3, 3), eat(2, 0), eat(2, 2), eat(2, 3), eat(1, 0), eat(1, 2), eat(1, 3), eat(0, 2), eat(0, 3), eat(0, 0)]],
    peek: [320, [sit('', 0, 1, 0.17), sit('', 0, 1, 0.17), sit('', 1, 1, 0.17), sit('', 2, 1, 0.17), sit('', 1, 1, 0.17), sit('shut', 0, 1, 0.17)]],
    pet: [180, [sit('shut', 0, 0), sit('shut', 2, 1)]],
    walk: [130, [side(0, [-2, 2, 2, -2], 0, 0), side(1, [0, 0, 0, 0], 0, 0), side(0, [2, -2, -2, 2], 1, 0), side(1, [0, 0, 0, 0], 1, 0)]],
    run: [80, [side(3, [-4, 4, -5, 5], 0, 0), side(1, [-1, 2, -2, 3], 1, 0), side(0, [4, -4, 3, -3], 2, 1), side(2, [2, -1, 3, 0], 1, 0)]],
    jump: [100, [side(3, [-4, 4, -5, 5], 2, 0)]],
    devil: [130, [devil(0, 0, 0), devil(0, 1, 0), devil(0, 2, 0), devil(0, 1, 0)]],
    bite: [110, [devil(1, 2, 0), devil(1, 1, 0), devil(2, 0, 1), devil(2, 1, 1)]],
    bat: [130, [bat(0), bat(1), bat(1)]],
    work: [260, [vibe(0, 1, 0, 0), vibe(1, 1, 0, 0), vibe(0, 2, 0, 0), vibe(1, 2, 0, 1), vibe(0, 3, 0, 1), vibe(1, 3, 0, 0), vibe(0, 4, 1, 0), vibe(1, 0, 2, 0)]],
    nap: [700, [nap(0, 0), nap(1, 1), nap(0, 2), nap(1, 3)]]
  };
  Object.keys(F).forEach(function (k) { F[k][1] = F[k][1].map(paint); });

  var cat = document.createElement('div');
  cat.className = 'cat';
  cat.setAttribute('aria-hidden', 'true');
  var view = document.createElement('canvas'), pen, shown = null;
  view.width = W; view.height = H; pen = view.getContext('2d');
  var hit = document.createElement('b');       // clickable area, tighter than the canvas
  var say = document.createElement('div');     // speech bubble
  say.className = 'cat-say';
  function line(text) { say.innerHTML = '<span lang="en">' + text + '</span>'; }
  function intro() { say.innerHTML = '<span lang="zh">我是稞稞</span><span lang="en">I\'m Socket</span>'; }
  intro();
  var menu = document.createElement('div');    // opens when the cat is clicked
  menu.className = 'cat-say cat-menu';
  [['Feed', ['..EEEE...E', '.EEEEEE.EE', 'ENEEEEEEEE', '.EEEEEE.EE', '..EEEE...E'], feed],
   ['Play', ['.....KKKK..', '...KK....K.', '.KK......K.', 'K.......TTT', '........TZT', '........T.T'], play],
   ['Cat tree', ['ZZZZZ.....', '..S.......', '..G..ZZZZZ', '..S....S..', '..G....G..', '..S....S..', 'KKKKKKKKKK'], giveTree],
   ['Mug', ['KKKKKKK..', 'KFFFFFK..', 'KWWWWWKKK', 'KWMWMWK.K', 'KWMMMWK.K', 'KWWMWWKKK', 'KSSSSSK..', '.KKKKK...'], giveMug],
   ['Vibe code', ['.KKKKKKKK.', '.KEEEEEEK.', '.KEHHEEEK.', '.KEEEHHEK.', '.KEEEEEEK.', '.KKKKKKKK.', 'KAAAAAAAAK', 'KKKKKKKKKK'], startWork]
  ].forEach(function (m) {
    var b = document.createElement('button');
    b.type = 'button'; b.tabIndex = -1;
    b.appendChild(icon(m[1]));
    b.appendChild(document.createTextNode(m[0]));
    b.addEventListener('click', function () { closeMenu(); m[2](performance.now()); });
    menu.appendChild(b);
  });
  cat.appendChild(view); cat.appendChild(hit); cat.appendChild(say); cat.appendChild(menu);
  document.body.appendChild(cat);

  // ---------- Behaviour ----------
  var x = 90, y = 0, dir = 1, perch = null;   // perch: the thumbnail it stands on, or null for the floor
  var act = 'sit', began = 0, until = 0, goal = null, leap = null, last = 0, mouse = null, mouseAt = -1e9;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function floor() { return document.documentElement.clientHeight; }
  function top(p) { return p ? p.getBoundingClientRect().top + 2 : floor(); }
  // Rectangles of all visible text, used to keep the cat off the words.
  function textRects() {
    var out = [], h = floor(), range = document.createRange();
    var walk = document.createTreeWalker(document.querySelector('.wrapper'), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      if (!walk.currentNode.nodeValue.trim() || walk.currentNode.parentNode.closest('.badge')) continue;
      range.selectNodeContents(walk.currentNode);
      [].forEach.call(range.getClientRects(), function (r) { if (r.bottom > 0 && r.top < h) out.push(r); });
    }
    return out;
  }
  // Longest stretch of a thumbnail's top edge where the cat covers no text; null if there is none.
  function clearStretch(p, words) {
    var r = p.getBoundingClientRect(), mid = r.left + r.width / 2;
    if (p.className === 'cat-step') return [mid - 3, mid + 3];
    if (p.className === 'cat-desk') return [r.left + 24, r.left + 80];
    var half = HALF(), tall = half * 1.25, best = null, from = null;
    for (var c = r.left + half; c <= r.right - half + 6; c += 6) {
      var hits = c > r.right - half || words.some(function (t) {
        return t.right > c - half - 4 && t.left < c + half + 4 && t.bottom > r.top - tall && t.top < r.top - 2;
      });
      if (!hits && from === null) from = c;
      if (hits && from !== null) {
        if (!best || c - 6 - from > best[1] - best[0]) best = [from, c - 6];
        from = null;
      }
    }
    return best;
  }
  function HALF() { return view.getBoundingClientRect().width / 2; }
  // The floor is only the empty space under the sidebar; on phones there is none.
  function floorSpan() {
    var left = document.querySelector('section').getBoundingClientRect().left, half = HALF();
    var side = document.querySelector('header .social-icons').getBoundingClientRect();
    if (getComputedStyle(document.querySelector('header')).position !== 'fixed') return null;
    if (side.bottom > floor() - half * 1.7) return null;
    return left - half * 2 > 120 ? [half + 6, left - half - 6] : null;
  }
  var stretch = null;                                   // clear part of the current perch, relative to its left edge
  function span(p) {
    if (!p) return floorSpan() || [x, x];
    if (p === perch && stretch) { var l = p.getBoundingClientRect().left; return [l + stretch[0], l + stretch[1]]; }
    return clearStretch(p, textRects());
  }
  function spots() {
    var words = textRects();
    return [].filter.call(document.querySelectorAll('.teaser, .cat-step'), function (p) {
      return p !== perch && usable(p) && clearStretch(p, words);
    });
  }
  function clamp(v, s) { return Math.max(s[0], Math.min(s[1], v)); }
  function usable(p) { var t = top(p); return t > 95 && t < floor() - 40; }
  function set(name, ms, now) { act = name; began = now; until = now + ms; say.classList.toggle('on', name === 'talk'); if (name !== 'sit' && name !== 'pet') closeMenu(); }
  function closeMenu() { menu.classList.remove('on'); }
  function face(tx) { if (Math.abs(tx - x) > 2) dir = tx > x ? 1 : -1; }

  function jump(p, tx, now) {
    dropBall();
    face(tx);
    var d = Math.hypot(tx - x, top(p) - y);
    leap = { x0: x, y0: y, x1: tx, p: p, t: now, ms: Math.min(950, 380 + d * 0.9), up: 45 + d * 0.12 };
    perch = p; goal = null; stretch = null; after = null;
    if (p) { var c = clearStretch(p, textRects()), l = p.getBoundingClientRect().left; stretch = c ? [c[0] - l, c[1] - l] : [tx - l, tx - l]; }
    set('jump', 1e9, now);
  }
  function go(tx, run, now, p) {
    goal = { x: tx, v: run ? 230 : 55, p: p };
    face(tx);
    set(run ? 'run' : 'walk', 1e9, now);
  }
  // Put the bubble above the cat, or beside it, wherever it covers no text. False if there is no such place.
  var nextTalk = 0;
  function placeBubble(el, force) {
    var words = textRects(), w = el.offsetWidth, h = el.offsetHeight, half = HALF(), box = view.getBoundingClientRect();
    var right = perch ? document.documentElement.clientWidth : document.querySelector('section').getBoundingClientRect().left;
    var left = clamp(x - w / 2, [8, right - w - 8]), low = y - h - 6;
    var tries = [['up', left, y - box.height - h - 4], ['right', x + half + 4, low], ['left', x - half - w - 4, low]];
    if (force) tries.push(tries[0].concat(true));       // asked for by a click: show it above in any case
    for (var i = 0; i < tries.length; i++) {
      var l = tries[i][1], t = tries[i][2], any = tries[i][3];
      if (!any && (l < 6 || l + w > right - 6 || t < 6)) continue;
      if (!any && words.some(function (r) { return r.right > l - 4 && r.left < l + w + 4 && r.bottom > t - 3 && r.top < t + h + 3; })) continue;
      el.dataset.side = tries[i][0];
      el.style.left = Math.round(l - x) + 'px';
      el.style.top = Math.round(t - y) + 'px';
      el.style.setProperty('--tip', Math.round(x - l) + 'px');
      return true;
    }
    return false;
  }
  function speak(text, ms, now) {
    line(text);
    if (placeBubble(say)) set('talk', ms, now); else set('pet', ms, now);
  }

  // ---------- Feeding and playing ----------
  var after = null, wantMenu = false, wantBite = false, clicks = [];          // after: what to do when the current act ends
  function openMenu(now) {
    dropBall();
    wantMenu = false; goal = null; after = null; route = [];
    set('sit', 8000, now);
    menu.children[3].hidden = !deskFits();
    menu.children[2].hidden = !treeFits();
    menu.children[2].lastChild.nodeValue = tree ? 'Put tree away' : 'Cat tree';
    placeBubble(menu, true);
    menu.classList.add('on');
  }
  function feed(now) {
    goal = null;
    set('eat', 3960, now);
    after = function (t) { hearts(3); speak('Yum!', 2000, t); after = function (u) { set('lick', 1500, u); }; };
  }

  // The cat tree: three shelves the cat can stand on, in the empty space under the sidebar. Remembered between visits.
  var tree = null, route = [];                 // route: shelves still to climb
  function balloon(k) { return ['..KKK..', '.KkkkK.', 'KkHkkkK', 'KkkkkkK', 'KkkkkkK', '.KkkkK.', '..KkK..', '...K...', '...K...', '..K....', '..K....', '...K...', '...K...'].map(function (r) { return r.replace(/k/g, k); }); }
  function drawTree() {
    var c = document.createElement('canvas'), q, k;
    c.width = 60; c.height = 80; q = c.getContext('2d');
    var felt = { cny: 'M', halloween: 'D' }[season] || 'Z';
    function box(x, y, w, h, ink) { q.fillStyle = INK[ink]; q.fillRect(x, y, w, h); }
    function put(x, y, rows) { q.drawImage(icon(rows), x, y); }
    function post(x, y) { box(x - 1, y, 7, 78 - y, 'K'); for (k = y; k < 77; k++) box(x, k, 5, 1, k % 3 ? 'G' : 'F'); }
    function shelf(x, y) { box(x, y - 1, 30, 7, 'K'); box(x - 1, y, 32, 5, 'K'); box(x, y, 30, 5, felt); box(x + 1, y, 28, 1, season === 'cny' ? 'Y' : 'S'); }
    post(12, 10); post(44, 34);
    shelf(1, 6); shelf(29, 31); shelf(1, 54);
    if (!season || season === 'xmas') { box(54, 36, 1, 8, 'K'); } if (!season) { box(52, 44, 5, 5, 'K'); box(53, 43, 3, 7, 'K'); box(53, 44, 3, 5, 'M'); box(52, 45, 5, 3, 'M'); box(53, 45, 1, 1, 'R'); }
    box(2, 74, 56, 6, 'K'); box(3, 75, 54, 4, felt); box(3, 75, 54, 1, season === 'cny' ? 'Y' : 'S');
    if (season === 'xmas') {
      [[1, 6], [29, 31], [1, 54]].forEach(function (a, n) {
        box(a[0] + 1, a[1], 28, 1, 'H'); [3, 10, 17, 25].forEach(function (k) { box(a[0] + k, a[1] + 1, 3, 1, 'H'); });      // snow
        for (k = 0; k < 6; k++) { var ly = a[1] + 6 + (k % 2 ? 2 : 1); box(a[0] + 2 + k * 5, a[1] + 6, 1, ly - a[1] - 5, 'K'); box(a[0] + 1 + k * 5, ly, 2, 2, ['M', 'Y', 'E'][(k + n) % 3]); }   // lights
      });
      [16, 24, 32, 40, 64].forEach(function (y) { box(11, y, 3, 2, 'Z'); box(13, y + 1, 3, 2, 'Z'); box(15, y + 2, 3, 2, 'Z'); });   // garland
      put(10, 2, ['....K....', '...KYK...', '.KKYYYKK.', 'KYYYYYYYK', '.KYYYYYK.', '.KYYKYYK.', '.KYK.KYK.', '..K...K..']);
      put(51, 43, ['..KKK..', '.KMMMK.', 'KMRMMMK', 'KYYYYYK', 'KMMMMMK', '.KMMMK.', '..KKK..']);
    }
    if (season === 'cny') {
      var lamp = ['....K....', '..KYYYK..', '.KMMMMMK.', 'KMRMYMMMK', 'KMRMYMMMK', 'KMMMYMMMK', '.KMMMMMK.', '..KYYYK..', '....Y....', '...Y.Y...', '...Y.Y...'];
      box(26, 12, 1, 5, 'K'); put(22, 17, lamp);
      box(54, 37, 1, 5, 'K'); put(50, 42, lamp);
      put(9, 36, ['.....K.....', '....KMK....', '...KMMMK...', '..KMYYYMK..', '.KMMMYMMMK.', 'KMMYYYYYMMK', '.KMMMYMMMK.', '..KMYYYMK..', '...KMMMK...', '....KMK....', '.....K.....']);
    }
    if (party) {
      [[1, 6], [29, 31], [1, 54]].forEach(function (a, n) {    // bunting
        for (k = 0; k < 5; k++) { var c = ['T', 'Y', 'E', 'Z'][(k + n) % 4]; box(a[0] + 1 + k * 6, a[1] + 6, 4, 1, c); box(a[0] + 2 + k * 6, a[1] + 7, 2, 2, c); }
      });
      put(23, 62, balloon('T')); put(31, 60, balloon('E')); put(51, 61, balloon('Y'));
    }
    if (season === 'halloween') {
      box(54, 37, 1, 5, 'K'); put(48, 42, ['K...........K', 'KK...K.K...KK', 'KKKK.KKK.KKKK', 'KKKKKYKYKKKKK', '.KK.KKKKK.KK.', '......K......']);
      put(20, 61, ['......KK.....', '.....KZK.....', '..KKKKZKKKK..', '.KOOFOOOFOOK.', 'KOOFOOOOOFOOK', 'KOOKKOOOKKOOK', 'KOOKYOOOKYOOK', 'KOOFOOKOOFOOK', 'KOKYKYKYKYKOK', 'KOOKKKKKKKOOK', '.KOOFOOOFOOK.', '..KKKKKKKKK..']);
      [[1, 6], [29, 31], [1, 54]].forEach(function (a) { [4, 12, 20, 27].forEach(function (k, n) { box(a[0] + k, a[1] + 5, 2, 2 + n % 2 * 2, 'O'); }); });
    }
    return c;
  }
  function treeFits() {
    var side = document.querySelector('header .social-icons').getBoundingClientRect();
    return !!floorSpan() && floor() - 160 - HALF() * 1.4 > side.bottom;
  }
  function putTree(grow) {
    tree = document.createElement('div');
    tree.className = 'cat-tree' + (grow ? ' grow' : '');
    tree.setAttribute('aria-hidden', 'true');
    tree.appendChild(drawTree());
    [[1, 54], [29, 31], [1, 6]].forEach(function (a) {      // bottom, middle, top
      var step = document.createElement('div');
      step.className = 'cat-step'; step.style.left = a[0] * 2 + 'px'; step.style.top = a[1] * 2 + 'px';
      tree.appendChild(step);
    });
    document.body.appendChild(tree);
    fitTree();
  }
  function fitTree() {
    if (!tree) return;
    tree.style.display = treeFits() ? '' : 'none';
    tree.style.left = Math.max(16, document.querySelector('section').getBoundingClientRect().left - 340) + 'px';
  }
  function remember(on) { try { on ? localStorage.setItem('cat-tree', '1') : localStorage.removeItem('cat-tree'); } catch (e) {} }
  function giveTree(now) {
    route = [];
    if (tree) {                                // already there: take it down
      var onIt = perch && perch.className === 'cat-step', s = floorSpan();
      tree.remove(); tree = null; remember(false);
      if (onIt) jump(null, clamp(x + 60, s), now); else set('sit', 1200, now);
      return;
    }
    putTree(true); remember(true); hearts(4);
    speak('For me?!', 1700, now);
    after = function (t) {
      if (!tree) return decide(t);
      route = [].slice.call(tree.querySelectorAll('.cat-step'));
      climb(t);
    };
  }
  function climb(now) {
    var p = route.shift(), r = p.getBoundingClientRect();
    if (!usable(p)) { route = []; return decide(now); }
    jump(p, r.left + r.width / 2, now);
    if (!route.length) route.push(null);       // null marks the top
  }
  function landed(now) {
    if (desk && perch === desk.el) return eye(now);
    if (!route.length) return;
    if (route[0] === null) { route = []; hearts(3); return speak('I love it!', 2400, now); }
    set('sit', 320, now); after = climb;
  }

  // Teased too much: it turns into a little devil, lunges at the pointer with its teeth, then changes back.
  function shout(text) { line(text); if (placeBubble(say)) say.classList.add('on'); }
  function wicked() { return act === 'devil' || act === 'bite'; }
  function turn(now) {
    dropBall();
    wantMenu = wantBite = false; goal = null; route = []; closeMenu();
    puff(); set('devil', 1000, now); shout('Grrr!');
    after = function (t) {
      if (mouse) face(mouse.x);
      leap = { x0: x, y0: y, x1: clamp(x + dir * 30, span(perch)), p: perch, t: t, ms: 420, up: 26, then: bitten };
      set('bite', 1e9, t);
    };
  }
  function bitten(now) {
    set('bite', 1300, now); shout('Bite!');
    after = function (t) {
      set('devil', 1500, t);
      after = function (u) { puff(); speak('Just kidding!', 2200, u); };
    };
  }
  function puff() {
    for (var i = 0; i < 8; i++) {
      var s = document.createElement('em');
      s.style.setProperty('--dx', Math.round(Math.cos(i * 0.785) * 44) + 'px');
      s.style.setProperty('--dy', Math.round(Math.sin(i * 0.785) * 34) + 'px');
      cat.appendChild(s);
      setTimeout(s.remove.bind(s), 600);
    }
  }

  // The wand: a stick held at the pointer, a string, and a feather that swings after it.
  var wand = document.createElement('div'), toy = icon(['..K..', '.TTT.', 'TTETT', 'TEZET', 'TEZET', 'T.Z.T', '..Z..']);
  wand.className = 'cat-wand'; wand.setAttribute('aria-hidden', 'true');
  wand.innerHTML = '<u></u><s></s>'; wand.appendChild(toy);
  var stick = wand.children[0], string = wand.children[1], game = null;
  function play(now) {
    route = []; goal = null; after = null;
    game = { end: now + 16000, rest: now + 400, held: false, tx: x + 40, ty: y - 110, x: x + 40, y: y - 80, vx: 0, vy: 0 };
    document.body.appendChild(wand);
    if (perch && floorSpan()) { var s = floorSpan(); jump(null, clamp(x - 160, s), now); }
  }
  function stopPlay(now) {
    game = null; wand.remove(); hearts(3);
    if (!leap) speak('So fun!', 2200, now);
  }
  function swing(now, dt) {
    if (!game.held) { game.tx = x + Math.sin(now / 520) * 90; game.ty = y - 105 + Math.sin(now / 310) * 22; }   // nobody moving it
    game.vx += ((game.tx - game.x) * 60 - game.vx * 5) * dt;
    game.vy += ((game.ty + 38 - game.y) * 90 - game.vy * 7) * dt;
    game.x += game.vx * dt; game.y += game.vy * dt;
    var dx = game.x - game.tx, dy = game.y - game.ty, len = Math.hypot(dx, dy);
    if (len > 62) { dx *= 62 / len; dy *= 62 / len; game.x = game.tx + dx; game.y = game.ty + dy; }   // the string does not stretch
    stick.style.transform = 'translate(' + game.tx + 'px,' + game.ty + 'px) rotate(-52deg)';
    string.style.width = Math.hypot(dx, dy) + 'px';
    string.style.transform = 'translate(' + game.tx + 'px,' + game.ty + 'px) rotate(' + Math.atan2(dy, dx) + 'rad)';
    toy.style.transform = 'translate(' + (game.x - 7.5) + 'px,' + game.y + 'px) rotate(' + clamp(-game.vx / 500, [-0.7, 0.7]) + 'rad)';
    if (leap && Math.hypot(game.x - x, game.y - (y - 36)) < 34 && now > (game.caught || 0)) {   // got it
      game.caught = now + 900; heart(); game.vx += dir * 420; game.vy -= 260;
    }
  }
  function chase(now, dt) {
    var tx = clamp(game.x, span(perch)), d = tx - x;
    if (Math.abs(game.x - x) > 2) dir = game.x > x ? 1 : -1;
    if (Math.abs(d) > 16) {
      if (act !== 'run') set('run', 1e9, now);
      x += Math.sign(d) * Math.min(Math.abs(d), 270 * dt);
    } else if (now > game.rest) {               // underneath it: pounce
      var up = clamp(y - 36 - game.y, [18, perch ? 40 : 130]);
      leap = { x0: x, y0: y, x1: tx, p: perch, t: now, ms: 330 + up * 2, up: up };
      game.rest = now + 330 + up * 2 + rnd(250, 800);
      set('jump', 1e9, now);
    } else if (act !== 'sit') set('sit', 1e9, now);
  }
  // Vibe coding for a while, then it approves whatever came out.
  var nextWork = performance.now() + 16000, DONE = ['LGTM!', 'Accept all!', 'Ship it!'];
  function startWork(now) {
    nextWork = now + rnd(45000, 75000);
    goal = null; dir = 1;
    set('work', 3200, now); shout('Vibe coding...');
    after = function (t) {
      set('work', rnd(4000, 7000), t);
      after = function (u) { set('work', 2300, u); shout(DONE[Math.random() * DONE.length | 0]); };
    };
  }

  // Mischief: a side table with a mug appears, the cat hops up, eyes the mug, and paws it over the edge.
  var FLOAT = 0.25;                            // how often the mug falls up instead of down
  var desk = null, nextMug = performance.now() + 24000;
  function deskFits() { return !!floorSpan() && floor() - 60 - HALF() * 1.7 > document.querySelector('header .social-icons').getBoundingClientRect().bottom; }
  function placeDesk() {
    if (!desk) return;
    desk.el.style.display = deskFits() ? '' : 'none';
    desk.el.style.left = document.querySelector('section').getBoundingClientRect().left - 176 + 'px';
  }
  function mischief(now) {
    var el = document.createElement('div'), t = document.createElement('canvas'), q;
    t.width = 52; t.height = 28; q = t.getContext('2d');
    [[0, 0, 52, 6, 'K'], [5, 5, 6, 23, 'K'], [41, 5, 6, 23, 'K'], [10, 16, 32, 5, 'K'],
     [1, 1, 50, 4, 'F'], [1, 1, 50, 1, 'G'], [6, 6, 4, 21, 'F'], [42, 6, 4, 21, 'F'], [10, 17, 32, 3, 'F'], [6, 6, 1, 21, 'G'], [42, 6, 1, 21, 'G']
    ].forEach(function (b) { q.fillStyle = INK[b[4]]; q.fillRect(b[0], b[1], b[2], b[3]); });
    var mug = icon(['KKKKKKK..', 'KFFFFFK..', 'KWWWWWKKK', 'KWMWMWK.K', 'KWMMMWK.K', 'KWWMWWKKK', 'KWWWWSK..', 'KSSSSSK..', '.KKKKK...']);
    el.className = 'cat-desk'; el.setAttribute('aria-hidden', 'true');
    mug.className = 'cat-mug';
    el.appendChild(t); el.appendChild(mug);
    document.body.appendChild(el);
    desk = { el: el, mug: mug, x: 32, to: 32, fall: 0, v: 0, spin: 0, paw: 0, pushes: 0, state: 'on' };
    placeDesk();
    var left = el.getBoundingClientRect().left;
    goal = null; face(left + 50);
    set('sit', 900, now);
    after = function (u) { if (desk && deskFits()) jump(desk.el, left + 68, u); else decide(u); };
  }
  function giveMug(now) {                       // from the menu
    if (desk) clearDesk();
    nextMug = now + rnd(50000, 80000);
    if (!perch) return mischief(now);
    var s = floorSpan();
    jump(null, clamp(x, s), now); nextMug = 0;  // comes down first, then starts
  }
  function eye(now) { dir = -1; set('sit', 1300, now); after = swat; }
  function swat(now) {
    if (!desk || perch !== desk.el || desk.state !== 'on') return decide(now);
    dir = -1; desk.paw = now + 190; desk.pushes++;
    set('bat', 390, now);
    after = desk.pushes < 2 ? function (t) {     // looks away as if nothing happened, then moves up for the second push
      dir = 1; set('sit', 900, t);
      after = function (u) { go(desk.el.getBoundingClientRect().left + 50, false, u); after = swat; };
    } : function (t) {
      dir = -1; set('sit', 900, t);
      after = function (u) { if (desk && desk.state === 'flying') speak('Anti-gravity!', 3400, u); else speak('Oops!', 2400, u); };
    };
  }
  function moveMug(now, dt) {
    var d = desk;
    if (d.state === 'flying') return;
    if (d.paw && now > d.paw) { d.paw = 0; if (act === 'bat') d.to = d.pushes < 2 ? 14 : -14; }
    if (d.state === 'on') {
      d.x = Math.max(d.to, d.x - 120 * dt);
      if (d.x <= -10) { if (Math.random() < FLOAT) { d.state = 'flying'; flyAway(d.mug); return; } d.state = 'falling'; }
    } else if (d.state === 'falling') {
      d.v += 800 * dt; d.fall += d.v * dt; d.x -= 40 * dt; d.spin += 420 * dt;
      if (d.fall >= 54) { d.state = 'broken'; d.mug.remove(); smash(d); }
    }
    d.mug.style.transform = 'translate(' + Math.round(d.x) + 'px,' + Math.round(d.fall) + 'px) rotate(' + -Math.floor(d.spin / 90) * 90 + 'deg)';
  }
  // Dips, thinks better of it, then drifts to the empty left margin and up out of the window.
  function flyAway(mug) {
    var r = mug.getBoundingClientRect(), side = document.querySelector('header .social-icons').getBoundingClientRect().bottom;
    function at(px, py, turn) { return 'translate(' + Math.round(px) + 'px,' + Math.round(py) + 'px) rotate(' + turn + 'deg)'; }
    mug.className = 'cat-mug flying';
    mug.style.transform = '';
    document.body.appendChild(mug);
    mug.animate([
      { transform: at(r.left, r.top, 0), easing: 'ease-out' },
      { transform: at(r.left - 10, r.top + 22, -20), easing: 'ease-in-out', offset: 0.1 },
      { transform: at(r.left - 14, r.top + 10, 12), easing: 'ease-in', offset: 0.24 },
      { transform: at(16, side + 30, -160), easing: 'linear', offset: 0.62 },
      { transform: at(16, -40, -360) }
    ], { duration: 5200, fill: 'both' }).onfinish = function () { mug.remove(); };
  }
  function smash(d) {
    var pool = document.createElement('s');
    pool.style.left = d.x - 6 + 'px';
    d.el.appendChild(pool);
    [[-26, -20], [-12, -34], [6, -30], [18, -16], [-2, -14]].forEach(function (a, i) {
      var bit = document.createElement('i');
      bit.style.left = d.x + 6 + 'px';
      bit.style.background = INK[i === 1 ? 'M' : i === 3 ? 'S' : 'W'];
      bit.style.setProperty('--dx', a[0] + 'px'); bit.style.setProperty('--up', a[1] + 'px');
      d.el.appendChild(bit);
    });
  }
  function clearDesk() {
    var el = desk.el;
    desk = null; el.classList.add('gone');
    setTimeout(function () { el.remove(); }, 500);
  }

  // Every so often it plays with a little plastic ball on its own: bats it, watches it roll, runs after it.
  var ball = null, nextBall = performance.now() + 9000, pellet = icon(
    ['..KKKKK..', '.KMMMMMK.', 'KMRMMKMMK', 'KMMMMMMMK', 'KMKMMMKMK', 'KMMMMMMMK', 'KMMMKMMMK', '.KMMMMMK.', '..KKKKK..']);
  pellet.className = 'cat-ball'; pellet.setAttribute('aria-hidden', 'true');
  function ballFits(s) { return s[1] - s[0] > HALF() * 2.2 && !(perch && /cat-(step|desk)/.test(perch.className)); }
  function startBall(now) {
    var s = span(perch), side = s[1] - x > x - s[0] ? 1 : -1, u = HALF() / 40;
    ball = { x: x + side * 60 * u, h: 38 * u, vx: side * 50 * u, vh: 0, turn: 0, rest: now + 500, hit: 0, end: now + rnd(10000, 15000) };
    pellet.classList.remove('gone');
    document.body.appendChild(pellet);
    set('sit', 1e9, now);
  }
  function dropBall() { if (ball) { ball = null; pellet.remove(); } }
  function roll(dt) {
    var s = span(perch), u = HALF() / 40, a = s[0] - 30 * u, b = s[1] + 30 * u;       // may reach a little past the cat's own range
    ball.vh -= 900 * dt; ball.h += ball.vh * dt;
    if (ball.h <= 0) { ball.h = 0; ball.vh = ball.vh < -60 ? -ball.vh * 0.55 : 0; ball.vx *= 1 - 0.7 * dt; }
    ball.x += ball.vx * dt; ball.turn += ball.vx * dt / (9 * u);
    if (ball.x < a) { ball.x = a; ball.vx = Math.abs(ball.vx) * 0.7; }
    if (ball.x > b) { ball.x = b; ball.vx = -Math.abs(ball.vx) * 0.7; }
    pellet.style.transform = 'translate(' + Math.round(ball.x) + 'px,' + Math.round(top(perch) - ball.h) + 'px) translate(-50%,-100%) rotate(' + Math.round(ball.turn / 1.571) * 90 + 'deg)';
  }
  function chaseBall(now, dt) {
    var s = span(perch), u = HALF() / 40, d = ball.x - x;
    if (now > ball.end) {                       // had enough
      pellet.classList.add('gone'); ball = null;
      setTimeout(function () { if (!ball) pellet.remove(); }, 500);
      return set(Math.random() < 0.5 ? 'lick' : 'sit', 1800, now);
    }
    if (ball.hit) {                             // paw on its way
      if (now < ball.hit) return;
      var ahead = dir > 0 ? s[1] - ball.x : ball.x - s[0], way = ahead < 40 * u ? -dir : dir;     // off the wall when cornered
      ball.vx = way * rnd(170, 330) * u; ball.vh = rnd(70, 210) * Math.sqrt(u);
      ball.hit = 0; ball.rest = now + rnd(450, 900);
      return;
    }
    if (now < ball.rest) { if (act !== 'sit' && now > began + 390) set('sit', 1e9, now); if (act === 'sit') face(ball.x); return; }
    face(ball.x);
    if (Math.abs(d) < 36 * u) {
      if (ball.h < 26 * u) { set('bat', 1e9, now); ball.hit = now + 150; }
      return;
    }
    if (act !== 'run') set('run', 1e9, now);
    x = clamp(x + Math.sign(d) * 210 * u * dt, s);
  }

  // Very rarely a banana slug, UC Santa Cruz's mascot Sammy, crawls along the floor under the sidebar.
  // One visit in twenty, at most once. Add ?slug to the address to see it now.
  var slug = null, nextSlug = /[?&]slug\b/.test(location.search) ? 0 : Math.random() < 0.05 ? performance.now() + rnd(20000, 70000) : Infinity;
  function startSlug(now) {
    nextSlug = Infinity;
    slug = document.createElement('div');
    slug.className = 'cat-slug'; slug.setAttribute('aria-hidden', 'true');
    [['...................Y..Y..', '...................KY.YK.', '.......KKKKKKK.....KYYYK.', '....KKKYYYYYYYKKKKKYYYYYK', '..KKYYYYFYYYYYYYYYYYNYYYK', 'KKYYYYYYYYYYFYYYYYYYYYYYK', 'KOOYYYOOYYYOOYYYOOYYYOOK.', '.KKKKKKKKKKKKKKKKKKKKKK..'],
     ['...................Y..Y..', '..........KKKKK....KY.YK.', '.......KKKYYYYYKK..KYYYK.', '.....KKYYYYYYYYYYKKYYYYYK', '....KYYYYFYYYYYYYYYYNYYYK', '...KYYYYYYYYYFYYYYYYYYYYK', '...KOYYOOYYYOOYYOOYYYOOK.', '....KKKKKKKKKKKKKKKKKKK..']
    ].forEach(function (rows) { slug.appendChild(icon(rows)); });
    slug.x = -50;
    document.body.appendChild(slug);
    var s = floorSpan();
    if (!perch && x < s[1] - 90) go(rnd(s[1] - 60, s[1]), false, now);       // make room
    else set('lick', 2000, now);
    after = watch;
  }
  function watch(now) {
    if (!slug) return decide(now);
    if (slug.x < 50) { face(slug.x); set('sit', 400, now); after = watch; return; }
    face(slug.x + 25); set('peek', 4200, now);
    after = function (t) { set('peek', 2600, t); shout('Hi, Sammy!'); };
  }
  function crawl(now, dt) {
    var s = floorSpan(), end = document.querySelector('section').getBoundingClientRect().left - 62;
    if (!s) { slug.remove(); slug = null; return; }
    var long = Math.floor(now / 560) % 2;      // stretch, then pull up behind
    slug.x += (long ? 26 : 8) * dt;
    slug.children[0].style.opacity = long; slug.children[1].style.opacity = 1 - long;
    slug.style.transform = 'translateX(' + Math.round(slug.x) + 'px)';
    if (slug.x > end) { var el = slug; slug = null; el.classList.add('gone'); setTimeout(function () { el.remove(); }, 900); }
  }

  // Late at night on the visitor's clock (11 pm to 6 am) it is sleepy, and wonders why you are not.
  var nextYawn = performance.now() + 7000, nextGreet = performance.now() + 5000;
  function night() { var h = new Date().getHours(); return h >= 23 || h < 6; }
  function decide(now) {
    intro();
    if (desk) {                                 // done with the table: hop down, then it goes away
      if (perch === desk.el && floorSpan()) return jump(null, clamp(x + 120, floorSpan()), now);
      clearDesk();
    }
    if (now > nextSlug && floorSpan()) return startSlug(now);
    if (now > nextTalk && placeBubble(say)) {
      nextTalk = now + rnd(18000, 32000);
      return set('talk', 4200, now);
    }
    if (season && now > nextGreet) { nextGreet = now + rnd(50000, 80000); return speak(greeting(new Date()), 3200, now); }
    if (night()) {
      if (now > nextYawn) { nextYawn = now + rnd(60000, 100000); return speak('Still up?', 3000, now); }
      if (Math.random() < 0.5) return set('nap', rnd(8000, 14000), now);
    }
    var s = span(perch), r = Math.random();
    if (now > nextMug && !perch && deskFits()) { nextMug = now + rnd(50000, 80000); return mischief(now); }
    if (now > nextWork) return startWork(now);
    if (now > nextBall && ballFits(s)) { nextBall = now + rnd(28000, 50000); return startBall(now); }
    if (r < 0.3) {
      var list = spots();
      if (perch && floorSpan()) list.push(null);
      if (list.length) {
        var p = list[Math.random() * list.length | 0], ps = span(p), tx = rnd(ps[0], ps[1]);
        var near = clamp(tx + (x < tx ? -140 : 140), s);
        if (Math.abs(x - tx) > 180 && Math.abs(near - x) > 5) go(near, true, now, { p: p, x: tx });
        else jump(p, tx, now);
        return;
      }
    }
    if (r < 0.65 && !perch) return go(now - mouseAt < 4000 ? clamp(mouse.x, s) : rnd(s[0], s[1]), true, now);
    if (r < 0.8) return go(rnd(s[0], s[1]), false, now);
    if (r < 0.88) return set('sit', rnd(2500, 5000), now);
    if (r < 0.95) return set('lick', 2200, now);
    set('nap', rnd(6000, 11000), now);
  }

  function draw(now) {
    var set = F[act], f = set[1][Math.floor(Math.max(0, now - began) / set[0]) % set[1].length];
    if (f !== shown) { pen.clearRect(0, 0, W, H); pen.drawImage(f, 0, 0); shown = f; }
    cat.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    view.style.transform = 'scaleX(' + dir + ')';
  }
  // Nowhere free of text: fade out, and come back on the next clear thumbnail.
  var hidden = false, look = 0;
  function hide() { hidden = true; dropBall(); if (desk) clearDesk(); wantBite = wantMenu = false; after = null; route = []; closeMenu(); if (game) { game = null; wand.remove(); } goal = leap = null; cat.classList.add('away'); }
  function returnIfRoom(now) {
    if (now < look) return;
    look = now + 500;
    var home = floorSpan(), p = home ? null : spots()[0];
    if (!home && !p) return;
    perch = null; stretch = null;
    if (home) { x = rnd(home[0], home[1]); y = floor(); }
    else { var s = span(p); x = rnd(s[0], s[1]); y = top(p); jump(p, x, now); leap = null; }
    hidden = false; cat.classList.remove('away');
    set('sit', 1500, now);
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (slug) crawl(now, dt);
    if (hidden) { returnIfRoom(now); requestAnimationFrame(frame); return; }
    if (leap) {
      var k = Math.min(1, (now - leap.t) / leap.ms), y1 = top(leap.p);
      x = leap.x0 + (leap.x1 - leap.x0) * k;
      y = leap.y0 + (y1 - leap.y0) * k - Math.sin(k * Math.PI) * (leap.up + Math.abs(y1 - leap.y0) * 0.15);
      if (k === 1 && leap.then) { var then = leap.then; leap = null; then(now); }
      else if (k === 1) { leap = null; set('sit', rnd(500, 1500), now); if (wantBite) turn(now); else if (wantMenu) openMenu(now); else landed(now); }
    } else {
      y = top(perch);
      if (perch ? !usable(perch) : !floorSpan()) {        // perch scrolled away, or no empty floor here
        var home = floorSpan();
        if (home) { y = Math.max(-40, Math.min(floor(), y)); jump(null, rnd(home[0], home[1]), now); }
        else hide();
      } else if (game) {
        chase(now, dt);
      } else if (ball) {
        chaseBall(now, dt);
      } else if (goal) {
        var step = goal.v * dt, d = goal.x - x;
        if (Math.abs(d) <= step) {
          x = goal.x;
          var next = goal.p; goal = null;
          if (next && (!next.p || usable(next.p))) jump(next.p, next.x, now);
          else set('sit', rnd(1200, 3000), now);
        } else x += step * (d > 0 ? 1 : -1);
      } else {
        x = clamp(x, span(perch));
        if (now > until) { closeMenu(); var f = after; after = null; if (f) f(now); else decide(now); }
      }
    }
    if (game) { swing(now, dt); if (now > game.end) stopPlay(now); }
    if (ball) roll(dt);
    if (desk) moveMug(now, dt);
    draw(now);
    requestAnimationFrame(frame);
  }

  function heart() {
    var h = document.createElement('i');
        h.style.setProperty('--dx', rnd(-46, 46) + 'px');
    cat.appendChild(h);
    setTimeout(function () { h.remove(); }, 1300);
  }

  // The portrait dresses up as well; the photo itself is untouched.
  var portrait = document.querySelector('header .avatar');
  function pin(name, rows) {
    var wide = Math.max.apply(null, rows.map(function (r) { return r.length; }));
    var c = icon(rows.map(function (r) { return (r + '.'.repeat(wide)).slice(0, wide); }));
    c.className = 'avatar-pin ' + name; c.setAttribute('aria-hidden', 'true');
    c.style.width = wide * 3 + 'px';
    portrait.appendChild(c);
  }
  if (portrait && season === 'xmas') pin('hat', ['.........KKKKKK', '.......KKMMMMMMKK', '......KMMMMMMMMMMK', '.....KMMMMMMMMMMMMK', '....KMMMMMMMMVKKMKKK', '....KMMMMMMMMVK.KWWWK', '...KMMMMMMMMMVK.KWWWK', '...KMMMMMMMMMVK..KKK',
    '..KKKKKKKKKKKKKK', '.KWWWWWWWWWWWWWWK', '.KWWWWWWWWWWWWWWK', '.KSSSSSSSSSSSSSSK', '..KKKKKKKKKKKKKK']);
  if (portrait && season === 'cny') {
    pin('hat', ['........KK', '.......KYYK', '.......KYYK', '.....KKKKKKKK', '...KKMMMVVMMMKK', '..KMMMMMVVMMMMMK', '.KMRMMMMVVMMMMMMK', '.KMRMMMMVVMMMMMMK', '.KMMMMMMVVMMMMMMK', 'KKKKKKKKKKKKKKKKKK', 'KYYYYYYYMMYYYYYYYK', 'KYYYYYYYMMYYYYYYYK', '.KKKKKKKKKKKKKKKK']);
    pin('lamp', ['....K', '....K', '....K', '..KKKKK', '..KYYYK', '.KMMMMMK', 'KMRMYMMMK', 'KMRMYMMMK', 'KMRMYMMMK', 'KMMMYMMMK', '.KMMMMMK', '..KYYYK', '..KKYKK', '....Y', '...Y.Y', '...Y.Y']);
  }
  if (portrait && season === 'fei') {
    ['T', 'E', 'Y'].forEach(function (ink, n) { pin('balloon b' + n, balloon(ink)); });
    pin('party', ['.......KKK', '......KWWWK', '......KWWWK', '.......KKK', '......KTTTK', '......KTTTK', '.....KYYYYYK', '.....KYYYYYK', '....KEEEEEEEK', '....KEEEEEEEK', '...KTTTTTTTTTK', '...KTTTTTTTTTK', '..KYYYYYYYYYYYK', '..KYYYYYYYYYYYK', '.KWWWWWWWWWWWWWK', '.KKKKKKKKKKKKKKK']);
  }
  if (portrait && season === 'halloween') pin('horns', ['.KK..............KK', 'KMK..............KMK', 'KMMK............KMMK', 'KMMK............KMMK', 'KMMMK..........KMMMK', '.KMMMK........KMMMK', '.KVMMMK......KMMMVK', '..KVVVK......KVVVK', '...KKK........KKK']);

  // A few slow pixel snowflakes behind the text at Christmas. All crosses: single dots read as stray punctuation.
  if (season === 'xmas' && !still) {
    var sky = document.createElement('div');
    sky.className = 'snow'; sky.setAttribute('aria-hidden', 'true');
    for (var n = 0, many = innerWidth > 760 ? 12 : 6; n < many; n++) {
      var flake = icon(['.W.', 'WWW', '.W.']), fall = rnd(32, 52);
      flake.style.cssText = 'left:' + (n + Math.random()) / many * 100 + '%;width:' + (n % 3 ? 6 : 9) + 'px;--drift:' + rnd(-40, 40) + 'px;animation-duration:' + fall + 's;animation-delay:' + -Math.random() * fall + 's';
      sky.appendChild(flake);
    }
    document.body.appendChild(sky);
  }

  if (still) {
    dir = -1; act = 'nap';
    var place = function () { var s = floorSpan(); cat.classList.toggle('away', !s); if (s) { x = s[1]; y = floor(); draw(0); } };
    addEventListener('resize', place); place();
    return;
  }
  addEventListener('pointermove', function (e) { mouse = { x: e.clientX, y: e.clientY }; mouseAt = performance.now(); });
  function hearts(n) { for (var i = 0; i < n; i++) setTimeout(heart, i * 130); }
  hit.addEventListener('click', function () {
    var now = performance.now();
    if (game) return stopPlay(now);
    if (wicked()) return;
    clicks = clicks.filter(function (t) { return now - t < 1800; }).concat(now);
    if (clicks.length > 2) { clicks = []; if (leap) wantBite = true; else turn(now); return; }   // third quick click
    if (act === 'eat') return hearts(1);
    if (menu.classList.contains('on')) { closeMenu(); return set('pet', 1500, now); }
    hearts(3);
    if (leap) wantMenu = true; else openMenu(now);
  });
  function hold(e) { if (game && !cat.contains(e.target)) { game.held = true; game.tx = e.clientX; game.ty = e.clientY; } }
  addEventListener('pointermove', hold);
  addEventListener('pointerdown', function (e) {
    hold(e);
    if (!cat.contains(e.target) && menu.classList.contains('on')) { closeMenu(); until = 0; }
  });
  addEventListener('resize', fitTree);
  addEventListener('resize', placeDesk);
  try { if (localStorage.getItem('cat-tree')) putTree(false); } catch (e) {}
  y = floor();
  last = performance.now();
  if (floorSpan()) { x = floorSpan()[0]; go(floorSpan()[1], true, last); } else hide();
  requestAnimationFrame(frame);
})();
