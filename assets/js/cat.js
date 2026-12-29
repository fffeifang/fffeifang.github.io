// A small pixel cat that lives on the page: it walks and runs in the empty space under the sidebar,
// leaps onto the paper thumbnails, sits, licks its nose, naps and introduces itself. Click it to feed it, play with it or give it a cat tree;
// click it three times in a row and it bites.
// It never stops or walks over text.
// With reduced motion requested it just naps in the corner.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---------- Pixel art. Big head, tiny body. Every frame is a 40 x 28 grid; the cat faces right, feet on the bottom row. ----------
  var W = 40, H = 28;
  var INK = { K: '#4a3a36', D: '#66544e', B: '#93807a', W: '#fffaf5', S: '#eadbcf', G: '#d8c4b5', P: '#f6a9b6',
              R: '#fbc6cd', E: '#7cc4f2', N: '#2b2226', H: '#ffffff', T: '#ee6f86', Z: '#69a079',
              F: '#b5743f', M: '#e35e69', V: '#9c2f3f', Y: '#ffd66b' };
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
    return this;
  };
  Grid.prototype.also = function (draw) { draw(this); return this; };
  function head(ox, oy, mood) {
    return function (g) {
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
  }
  // Sitting: the head is 26 wide, the body a 5-row strip below it.
  function sit(mood, sway, nod) {
    return new Grid().lay(function (g) {                       // tail
      g.box(28, 23, 7, 4, 'D'); g.box(32, 17 - sway, 5, 9 + sway, 'D'); g.box(33, 16 - sway, 3, 1, 'D'); g.box(33, 18 - sway, 1, 3, 'B');
    }).lay(function (g) {                                      // body
      g.box(11, 21, 18, 2, 'W'); g.box(10, 23, 20, 4, 'W');
      g.box(10, 23, 2, 4, 'S'); g.box(28, 23, 2, 4, 'S');
      [13, 17, 22, 26].forEach(function (x) { g.box(x, 25, 1, 2, 'K'); });
    }).lay(head(7, 6 + nod, mood));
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
      }).lay(head(11, b - 15 + nod, ''));
  }
  // Napping: chin on the floor, a small round back behind.
  function nap(breath, z) {
    var g = new Grid().lay(function (g) {
      g.box(6, 18 - breath, 14, 9 + breath, 'W'); g.box(4, 20 - breath, 16, 7 + breath, 'W');
      g.box(6, 18 - breath, 14, 6 + breath, 'G'); g.box(4, 20 - breath, 14, 4 + breath, 'G');
    }).lay(function (g) { g.box(3, 23, 12, 4, 'D'); g.box(2, 24, 2, 2, 'D'); g.box(5, 24, 6, 1, 'B'); })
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
  // Small pictures written out as rows of colour keys.
  function icon(rows) {
    var c = document.createElement('canvas'), q;
    c.width = rows[0].length; c.height = rows.length; q = c.getContext('2d');
    rows.forEach(function (r, y) { r.split('').forEach(function (k, x) { if (INK[k]) { q.fillStyle = INK[k]; q.fillRect(x, y, 1, 1); } }); });
    return c;
  }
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
    pet: [180, [sit('shut', 0, 0), sit('shut', 2, 1)]],
    walk: [130, [side(0, [-2, 2, 2, -2], 0, 0), side(1, [0, 0, 0, 0], 0, 0), side(0, [2, -2, -2, 2], 1, 0), side(1, [0, 0, 0, 0], 1, 0)]],
    run: [80, [side(3, [-4, 4, -5, 5], 0, 0), side(1, [-1, 2, -2, 3], 1, 0), side(0, [4, -4, 3, -3], 2, 1), side(2, [2, -1, 3, 0], 1, 0)]],
    jump: [100, [side(3, [-4, 4, -5, 5], 2, 0)]],
    devil: [130, [devil(0, 0, 0), devil(0, 1, 0), devil(0, 2, 0), devil(0, 1, 0)]],
    bite: [110, [devil(1, 2, 0), devil(1, 1, 0), devil(2, 0, 1), devil(2, 1, 1)]],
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
   ['Cat tree', ['ZZZZZ.....', '..S.......', '..G..ZZZZZ', '..S....S..', '..G....G..', '..S....S..', 'KKKKKKKKKK'], giveTree]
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
    wantMenu = false; goal = null; after = null; route = [];
    set('sit', 8000, now);
    menu.lastChild.hidden = !treeFits();
    menu.lastChild.lastChild.nodeValue = tree ? 'Put tree away' : 'Cat tree';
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
  function drawTree() {
    var c = document.createElement('canvas'), q, k;
    c.width = 60; c.height = 80; q = c.getContext('2d');
    function box(x, y, w, h, ink) { q.fillStyle = INK[ink]; q.fillRect(x, y, w, h); }
    function post(x, y) { box(x - 1, y, 7, 78 - y, 'K'); for (k = y; k < 77; k++) box(x, k, 5, 1, k % 3 ? 'G' : 'F'); }
    function shelf(x, y) { box(x, y - 1, 30, 7, 'K'); box(x - 1, y, 32, 5, 'K'); box(x, y, 30, 5, 'Z'); box(x + 1, y, 28, 1, 'S'); }
    post(12, 10); post(44, 34);
    shelf(1, 6); shelf(29, 31); shelf(1, 54);
    box(54, 36, 1, 8, 'K'); box(52, 44, 5, 5, 'K'); box(53, 43, 3, 7, 'K'); box(53, 44, 3, 5, 'M'); box(52, 45, 5, 3, 'M'); box(53, 45, 1, 1, 'R');
    box(2, 74, 56, 6, 'K'); box(3, 75, 54, 4, 'Z'); box(3, 75, 54, 1, 'S');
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
    if (!route.length) return;
    if (route[0] === null) { route = []; hearts(3); return speak('I love it!', 2400, now); }
    set('sit', 320, now); after = climb;
  }

  // Teased too much: it turns into a little devil, lunges at the pointer with its teeth, then changes back.
  function shout(text) { line(text); if (placeBubble(say)) say.classList.add('on'); }
  function wicked() { return act === 'devil' || act === 'bite'; }
  function turn(now) {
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
  function decide(now) {
    intro();
    if (now > nextTalk && placeBubble(say)) {
      nextTalk = now + rnd(18000, 32000);
      return set('talk', 4200, now);
    }
    var s = span(perch), r = Math.random();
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
  function hide() { hidden = true; wantBite = wantMenu = false; after = null; route = []; closeMenu(); if (game) { game = null; wand.remove(); } goal = leap = null; cat.classList.add('away'); }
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
    draw(now);
    requestAnimationFrame(frame);
  }

  function heart() {
    var h = document.createElement('i');
        h.style.setProperty('--dx', rnd(-46, 46) + 'px');
    cat.appendChild(h);
    setTimeout(function () { h.remove(); }, 1300);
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
  try { if (localStorage.getItem('cat-tree')) putTree(false); } catch (e) {}
  y = floor();
  last = performance.now();
  if (floorSpan()) { x = floorSpan()[0]; go(floorSpan()[1], true, last); } else hide();
  requestAnimationFrame(frame);
})();
