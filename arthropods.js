/* Original AI-generated photo textures with cached mesh animation. See ASSET_LICENSES.md. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  // Length is the default body length in CSS pixels, independent of DPR.
  const species = [
    ['roach', 'German Cockroach', 'チャバネゴキブリ', 26, 3, '#77502c', 39],
    ['ant', 'Japanese Black Ant (Trail)', 'クロヤマアリ（行列）', 7, 3, '#292320', 25],
    ['spider', 'Huntsman Spider', 'アシダカグモ', 20, 4, '#776553', 30],
    ['centipede', 'House Centipede', 'ゲジ', 30, 15, '#ac915f', 40],
    ['silverfish', 'Silverfish', 'セイヨウシミ', 12, 3, '#a7adaf', 31],
    ['ladybug', 'Seven-spot Ladybird', 'ナナホシテントウ', 7, 3, '#a62f23', 10],
    ['beetle', 'Scarab Beetle', 'コガネムシ', 18, 3, '#415b35', 13],
    ['fruitfly', 'Fruit Fly', 'キイロショウジョウバエ', 3, 3, '#ba9961', 15],
    ['moth', 'Indianmeal Moth', 'ノシメマダラメイガ', 10, 3, '#a27b61', 11],
    ['mosquito', 'Asian Tiger Mosquito', 'ヒトスジシマカ', 5, 3, '#49413b', 17],
    ['giantcentipede', 'Giant Centipede', 'オオムカデ', 62, 21, '#793d2b', 32],
    ['camelspider', 'Camel Spider', 'ヒヨケムシ', 28, 4, '#b49668', 35],
    ['vinegaroon', 'Vinegaroon', 'サソリモドキ', 30, 4, '#4f4238', 13],
    ['whipspider', 'Tailless Whip Scorpion', 'ウデムシ', 20, 4, '#665744', 18],
    ['waterbug', 'Giant Water Bug', 'タガメ', 42, 3, '#5b573f', 11],
    ['molecricket', 'Mole Cricket', 'ケラ', 28, 3, '#98764f', 15],
    ['millipede', 'Giant Millipede', 'オオヤスデ', 68, 40, '#4d3d30', 8],
    ['earwig', 'Earwig', 'ハサミムシ', 17, 3, '#694333', 22],
    ['giantroach', 'Giant Cockroach', 'オオゴキブリ', 44, 3, '#54321f', 24],
    ['scorpion', 'Scorpion', 'サソリ', 30, 4, '#977c51', 14],
    ['booklouse', 'Booklouse', 'チャタテムシ', 1.8, 3, '#c7b596', 7],
    ['springtail', 'Springtail', 'トビムシ', 2, 3, '#706b77', 9],
    ['mite', 'Red Velvet Mite', 'タカラダニ', 1.5, 4, '#bc3726', 5],
    ['flea', 'Cat Flea', 'ネコノミ', 2.5, 3, '#693c27', 12],
    ['thrips', 'Thrips', 'アザミウマ', 1.4, 3, '#ab8d53', 6],
    ['aphid', 'Aphid', 'アブラムシ', 2.5, 3, '#90a95c', 5],
    ['weevil', 'Rice Weevil', 'コクゾウムシ', 4, 3, '#5a4534', 7],
    ['carpetbeetle', 'Varied Carpet Beetle', 'ヒメマルカツオブシムシ', 3, 3, '#66513b', 6]
  ].map(([id, en, ja, length, pairs, color, speed]) => ({ id, en, ja, length, pairs, color, speed }));
  const byId = Object.fromEntries(species.map(s => [s.id, s]));
  const groups = ['small', 'medium', 'large'];
  species.forEach(p => { p.group = p.length <= 7 ? 'small' : p.length <= 30 ? 'medium' : 'large'; });
  function displayLength(type, group) {
    const length = (byId[type] || byId.roach).length;
    if (group === 'small') return Math.max(16, Math.min(20, length * 2.4));
    if (group === 'medium') return Math.max(28, Math.min(42, length * 1.4));
    if (group === 'large') return Math.max(56, Math.min(84, length * 1.2));
    return length;
  }
  const lengthOf = e => displayLength(e.type, e.group);
  const cache = new Map();
  const random = (a, b) => a + Math.random() * (b - a);
  const angleDelta = a => Math.atan2(Math.sin(a), Math.cos(a));
  const segmented = new Set(['centipede', 'giantcentipede', 'millipede']);
  const bodyFractions = [.72,.72,.40,.80,.58,.64,.75,.62,.75,.55,.82,.62,.55,.48,.72,.65,.90,.75,.75,.50,.72,.65,.55,.70,.80,.62,.72,.66];
  species.forEach((p, index) => { p.cell = index; p.bodyFraction = bodyFractions[index]; });
  const atlas = new Image();
  let loaded = false, loadError = false;
  const ready = new Promise(resolve => {
    atlas.onload = () => { loaded = true; resolve(true); window.dispatchEvent(new Event('arthropodsready')); };
    atlas.onerror = () => { loadError = true; resolve(false); window.dispatchEvent(new Event('arthropodsready')); };
  });
  atlas.src = 'assets/arthropods-photo.webp';

  function getArt(p) {
    if (cache.has(p.id)) return cache.get(p.id);
    if (!loaded) return null;
    const cell = atlas.naturalWidth / 4, base = document.createElement('canvas');
    base.width = base.height = 192;
    const c = base.getContext('2d');
    c.translate(96, 96);
    if (p.id === 'flea') c.rotate(Math.PI / 2);
    c.drawImage(atlas, p.cell % 4 * cell, Math.floor(p.cell / 4) * cell, cell, cell, -96, -96, 192, 192);
    const shadow = document.createElement('canvas'); shadow.width = shadow.height = 192;
    const sc = shadow.getContext('2d');
    sc.filter = 'blur(1.4px)'; sc.drawImage(base, 0, 0); sc.filter = 'none';
    sc.globalCompositeOperation = 'source-in'; sc.fillStyle = '#00000038'; sc.fillRect(0, 0, 192, 192);
    const art = { base, shadow, frames: new Map() }; cache.set(p.id, art); return art;
  }

  function triangle(c, source, src, dst) {
    const [a, b, d] = src, [A, B, D] = dst;
    const det = (b.x - a.x) * (d.y - a.y) - (d.x - a.x) * (b.y - a.y);
    const m11 = ((B.x - A.x) * (d.y - a.y) - (D.x - A.x) * (b.y - a.y)) / det;
    const m21 = ((D.x - A.x) * (b.x - a.x) - (B.x - A.x) * (d.x - a.x)) / det;
    const m12 = ((B.y - A.y) * (d.y - a.y) - (D.y - A.y) * (b.y - a.y)) / det;
    const m22 = ((D.y - A.y) * (b.x - a.x) - (B.y - A.y) * (d.x - a.x)) / det;
    const mx = (A.x + B.x + D.x) / 3, my = (A.y + B.y + D.y) / 3;
    c.save(); c.beginPath();
    for (const [i, v] of dst.entries()) {
      const dx = v.x - mx, dy = v.y - my, distance = Math.hypot(dx, dy) || 1;
      const x = v.x + dx / distance * .35, y = v.y + dy / distance * .35;
      if (i) c.lineTo(x, y); else c.moveTo(x, y);
    }
    c.closePath(); c.clip();
    c.transform(m11, m12, m21, m22, A.x - m11 * a.x - m21 * a.y, A.y - m12 * a.x - m22 * a.y);
    c.drawImage(source, 0, 0); c.restore();
  }

  function gaitFrame(p, art, frame) {
    if (art.frames.has(frame)) return art.frames.get(frame);
    const target = document.createElement('canvas'); target.width = target.height = 192;
    const c = target.getContext('2d'), phase = frame / 8 * TAU;
    const xs = [0, .16, .32, .43, .5, .57, .68, .84, 1];
    const ys = Array.from({ length: 13 }, (_, i) => i / 12);
    const core = ['ladybug', 'beetle', 'waterbug', 'carpetbeetle', 'giantroach'].includes(p.id) ? .26 : .13;
    const point = (x, y, animated) => {
      if (!animated) return { x: x * 192, y: y * 192 };
      const side = x < .5 ? -1 : 1;
      const weight = Math.max(0, Math.min(1, (Math.abs(x - .5) - core) / (.48 - core)));
      const leg = Math.min(p.pairs - 1, Math.floor(y * p.pairs));
      const cycle = phase + (segmented.has(p.id) ? y * p.pairs * .85 : leg % 2 * Math.PI) + (side > 0 ? Math.PI : 0);
      const sweep = Math.sin(cycle);
      const wave = segmented.has(p.id) ? Math.sin(y * 8 - phase) * .75 : 0;
      return {
        x: x * 192 + wave + side * weight * Math.max(0, Math.cos(cycle)) * -2,
        y: y * 192 + weight * sweep * (p.id === 'spider' ? 6 : 4)
      };
    };
    for (let row = 0; row < ys.length - 1; row++) for (let col = 0; col < xs.length - 1; col++) {
      const uv = [[xs[col], ys[row]], [xs[col + 1], ys[row]], [xs[col + 1], ys[row + 1]], [xs[col], ys[row + 1]]];
      const src = uv.map(([x, y]) => point(x, y, false)), dst = uv.map(([x, y]) => point(x, y, true));
      triangle(c, art.base, [src[0], src[1], src[2]], [dst[0], dst[1], dst[2]]);
      triangle(c, art.base, [src[0], src[2], src[3]], [dst[0], dst[2], dst[3]]);
    }
    art.frames.set(frame, target); return target;
  }

  function draw(c, e, magnify = 1) {
    const p = byId[e.type] || byId.roach, art = getArt(p);
    if (!art) return;
    const extent = lengthOf(e) / p.bodyFraction * e.size * magnify;
    const frame = ((Math.floor(e.phase / TAU * 8) % 8) + 8) % 8;
    c.save(); c.translate(e.x, e.y); c.rotate(e.a + Math.PI / 2);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(art.shadow, -extent / 2 + .6, -extent / 2 + .8, extent, extent);
    c.drawImage(gaitFrame(p, art, frame), -extent / 2, -extent / 2, extent, extent);
    c.restore();
  }

  function enter(e, W, H, initial) {
    const margin = Math.max(8, lengthOf(e) * e.size * .7);
    const edge = Math.floor(random(0, 4));
    e.x = edge === 0 ? -margin : edge === 1 ? W + margin : random(0, W);
    e.y = edge === 2 ? -margin : edge === 3 ? H + margin : random(0, H);
    if (initial) { e.x = random(W * .12, W * .88); e.y = random(H * .17, H * .83); }
    e.a = initial ? random(-Math.PI, Math.PI) : Math.atan2(H * .5 - e.y, W * .5 - e.x) + random(-.65, .65);
    e.target = e.a; e.age = 0; e.wait = initial ? 0 : random(.2, 1.5);
  }
  function create(type, size, W, H, index = 0, group = null) {
    const p = byId[type] || byId.roach;
    const e = { type: p.id, size, group, phase: random(0, TAU), velocity: 0, decision: random(.3, 2), pause: 0, seed: random(0, TAU), alarm: 0 };
    enter(e, W, H, index < 3); return e;
  }
  function step(entities, dtMs, W, H, speed, trail = false) {
    const dt = Math.min(dtMs, 40) / 1000;
    for (let index = 0; index < entities.length; index++) {
      const e = entities[index], p = byId[e.type];
      e.age += dt; e.wait -= dt;
      if (e.wait > 0) continue;
      e.decision -= dt; e.pause -= dt; e.alarm = Math.max(0, e.alarm - dt); e.hop = Math.max(0, (e.hop || 0) - dt);
      if (e.decision <= 0) {
        e.decision = random(.7, 2.8) / speed;
        e.target += random(-1.15, 1.15);
        if (Math.random() < (p.id === 'millipede' ? .06 : .28) && !e.alarm) e.pause = random(.25, p.id === 'spider' ? 1.8 : 1.1);
        if ((p.id === 'flea' || p.id === 'springtail') && Math.random() < .35) { e.hop = .14; e.pause = 0; }
      }
      let target = e.target + Math.sin(e.age * 1.3 + e.seed) * .22;
      if (trail && !e.alarm) {
        const pathY = H * .5 + Math.sin(e.x / 100) * 16;
        target = Math.atan2((pathY - e.y) * .8, 24);
      }
      // Local separation is limited to the 10-entity cap, so this stays inexpensive.
      for (const other of entities) {
        if (other === e || other.wait > 0) continue;
        const dx = e.x - other.x, dy = e.y - other.y, distance = Math.hypot(dx, dy);
        const spacing = Math.max(5, (lengthOf(e) * e.size + lengthOf(other) * other.size) * .65);
        if (distance > .01 && distance < spacing) target += angleDelta(Math.atan2(dy, dx) - target) * (1 - distance / spacing) * .75;
      }
      const turn = Math.max(-dt * 2.8, Math.min(dt * 2.8, angleDelta(target - e.a)));
      e.a = angleDelta(e.a + turn);
      const desired = e.pause > 0 && !e.alarm ? 0 : p.speed * speed * (e.hop > 0 ? 10 : e.alarm ? 1.65 : .8 + .2 * Math.sin(e.age * 2 + e.seed));
      e.velocity += (desired - e.velocity) * Math.min(1, dt * (e.hop > 0 ? 30 : 7));
      const distance = e.velocity * dt;
      e.x += Math.cos(e.a) * distance; e.y += Math.sin(e.a) * distance;
      // Foot cycles follow distance travelled; a paused animal plants its feet.
      e.phase += distance / Math.max(1.3, lengthOf(e) * e.size * .28) * TAU;
      const margin = Math.max(25, lengthOf(e) * e.size * 1.8);
      if (e.x < -margin || e.x > W + margin || e.y < -margin || e.y > H + margin) {
        enter(e, W, H, false);
        if (trail) { e.x = -10; e.y = H * .5; e.a = e.target = 0; }
      }
    }
    for (let i = 0; i < entities.length; i++) for (let j = i + 1; j < entities.length; j++) {
      const a = entities[i], b = entities[j];
      if (a.wait > 0 || b.wait > 0) continue;
      const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy);
      const minimum = Math.max(2.5, (lengthOf(a) * a.size + lengthOf(b) * b.size) * .32);
      if (distance < minimum) {
        const push = (minimum - distance) * .5, nx = distance ? dx / distance : 1, ny = distance ? dy / distance : 0;
        a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      }
    }
  }
  function flee(entities, x, y) {
    for (const e of entities) {
      if (Math.hypot(e.x - x, e.y - y) < 180) {
        e.target = Math.atan2(e.y - y, e.x - x); e.alarm = 1.2; e.pause = 0;
        if (e.type === 'flea' || e.type === 'springtail') e.hop = .14;
      }
    }
  }
  function preview(canvas, type, language, group = null) {
    const c = canvas.getContext('2d'), w = canvas.clientWidth || 350, h = 220, dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr; c.scale(dpr, dpr);
    const examples = group === 'small' ? ['mite', 'weevil', 'aphid'] : group === 'large' ? ['giantroach', 'giantcentipede', 'waterbug'] : ['roach', 'spider', 'centipede'];
    const ids = type === 'mixed' || type === 'mixedAll' ? examples : [byId[type] ? type : 'spider'];
    for (let i = 0; i < ids.length; i++) {
      const p = byId[ids[i]], x = w * (i + .5) / ids.length;
      draw(c, { type: p.id, x, y: 100, a: 0, phase: 1.1, size: 1, group }, (ids.length === 1 ? 62 : Math.min(58, w / ids.length * p.bodyFraction * .85)) / displayLength(p.id, group));
      c.fillStyle = '#47514f'; c.font = '11px system-ui'; c.textAlign = 'center';
      c.fillText(p[language] || p.en, x, 204, w / ids.length - 12);
    }
  }
  window.Arthropods = { species, byId, groups, displayLength, create, draw, step, flee, preview, ready, isReady: () => loaded, hasLoadError: () => loadError, cacheSize: () => cache.size, frameCacheSize: () => [...cache.values()].reduce((sum, art) => sum + art.frames.size, 0) };
})();
