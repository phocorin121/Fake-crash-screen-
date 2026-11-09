/* Original procedural artwork. See ASSET_LICENSES.md. No network assets. */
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
  const cache = new Map();
  const segmented = new Set(['centipede', 'giantcentipede', 'millipede']);
  const arachnids = new Set(['spider', 'camelspider', 'vinegaroon', 'whipspider', 'scorpion', 'mite']);
  const random = (a, b) => a + Math.random() * (b - a);
  const angleDelta = a => Math.atan2(Math.sin(a), Math.cos(a));

  function line(c, points, color, width = .65) {
    c.strokeStyle = color; c.lineWidth = width; c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  }
  function oval(c, x, y, rx, ry, color, light = '#ffffff25') {
    const g = c.createLinearGradient(x - rx, y, x + rx, y + ry * .3);
    g.addColorStop(0, '#18120f'); g.addColorStop(.25, color);
    g.addColorStop(.48, light); g.addColorStop(.58, color); g.addColorStop(1, '#241b16');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill();
  }
  function plate(c, x, y, rx, ry, color) {
    oval(c, x, y, rx, ry, color, color);
    c.strokeStyle = '#e6c89b45'; c.lineWidth = .4;
    c.beginPath(); c.ellipse(x, y - .3, rx * .85, ry * .8, 0, Math.PI, TAU); c.stroke();
  }
  function wing(c, side, y, length, width, tint) {
    c.save(); c.translate(side * 3, y); c.rotate(-side * .22);
    c.fillStyle = tint; c.strokeStyle = '#c6cfc078'; c.lineWidth = .4;
    c.beginPath(); c.ellipse(side * width * .5, length * .38, width, length * .64, side * -.15, 0, TAU); c.fill(); c.stroke();
    for (let i = 0; i < 4; i++) line(c, [[0, -2], [side * (2 + i * width * .3), length * (.3 + i * .14)]], '#d4dbce55', .35);
    c.restore();
  }
  function pincers(c, color, wide = 18) {
    for (const s of [-1, 1]) {
      line(c, [[s * 5, -13], [s * wide, -22], [s * (wide + 2), -32]], color, 2.1);
      oval(c, s * (wide + 2), -31, 3, 5, color, color);
      line(c, [[s * wide, -34], [s * (wide - 1), -39], [s * (wide + 2), -37]], color, 1);
      line(c, [[s * (wide + 4), -33], [s * (wide + 4), -38], [s * (wide + 2), -37]], color, .9);
    }
  }

  function paintBody(c, p) {
    const id = p.id, col = p.color;
    if (segmented.has(id)) {
      // Moving segments are composed separately; only the head is cached here.
      oval(c, 0, -26, id === 'millipede' ? 3.4 : 4.5, 3.5, col, col);
      if (id === 'centipede') {
        for (let i = -1; i <= 1; i++) line(c, [[i * 1.5, -28], [i * 1.4, 24]], '#342c2250', .5);
      }
      return;
    }
    if (id === 'spider' || id === 'camelspider' || id === 'whipspider' || id === 'vinegaroon' || id === 'scorpion' || id === 'mite') {
      const broad = id === 'mite' ? 11 : id === 'whipspider' ? 10 : 8;
      oval(c, 0, 10, broad, id === 'mite' ? 12 : 11, col, col);
      oval(c, 0, -8, id === 'whipspider' ? 9 : 7, 8, col, col);
      if (id !== 'mite') {
        for (let i = 0; i < 5; i++) {
          line(c, [[-5, i * 3 + 2], [0, i * 3 + 4], [5, i * 3 + 2]], '#221b1755', .9);
        }
        for (const s of [-1, 1]) {
          line(c, [[s * 2, -14], [s * 3, -19], [s * 5, -17]], col, 1.4);
          for (let j = 0; j < 3; j++) {
            c.fillStyle = '#181716'; c.beginPath(); c.arc(s * (1.4 + j * 1.3), -12 - (j % 2), .6, 0, TAU); c.fill();
          }
        }
        line(c, [[0, -14], [0, -3]], '#dac49b77', 1);
      }
      if (id === 'camelspider') {
        for (const s of [-1, 1]) {
          oval(c, s * 3, -18, 3.2, 5.5, '#ad7645', '#c6a176');
          line(c, [[s * 5, -12], [s * 13, -22], [s * 12, -31]], col, 2);
        }
      }
      if (id === 'whipspider' || id === 'vinegaroon' || id === 'scorpion') pincers(c, col, id === 'whipspider' ? 14 : 18);
      if (id === 'vinegaroon') {
        c.strokeStyle = '#8b7766'; c.lineWidth = .6; c.beginPath(); c.moveTo(0, 21); c.bezierCurveTo(3, 30, -5, 40, 2, 51); c.stroke();
      }
      if (id === 'scorpion') {
        const tail = [[2, 20], [10, 25], [21, 22], [27, 13], [28, 3], [25, -7], [20, -14], [14, -17]];
        line(c, tail, col, 5);
        tail.forEach(([x, y], i) => plate(c, x, y, 3.5 - i * .18, 4 - i * .2, col));
        line(c, [[14, -19], [9, -22], [8, -18]], '#3a2c1e', 1.2);
      }
      if (id === 'mite') {
        for (let i = 0; i < 90; i++) {
          const a = i * 2.4, r = Math.sqrt(i / 90);
          line(c, [[Math.cos(a) * 10 * r, 7 + Math.sin(a) * 13 * r], [Math.cos(a) * (10 * r + .7), 7 + Math.sin(a) * (13 * r + .7)]], '#ed6d3d90', .38);
        }
      }
      if (id === 'spider') {
        for (let i = 0; i < 50; i++) {
          const y = -12 + i * .65, s = i % 2 ? 1 : -1;
          line(c, [[s * 6, y], [s * (7 + Math.sin(i) * 1.2), y - .7]], '#b19b7355', .35);
        }
      }
      return;
    }
    if (id === 'ant') {
      oval(c, 0, 12, 5.2, 8, col, '#635549');
      oval(c, 0, 1, 1.8, 2.2, col, col); oval(c, 0, -5, 3, 5.2, col, col);
      oval(c, 0, -15, 5, 5.2, col, '#746355');
      for (const s of [-1, 1]) line(c, [[s * 2, -18], [s * 4, -21], [s * 2, -23]], '#171411', .8);
      return;
    }
    if (id === 'silverfish' || id === 'springtail' || id === 'earwig' || id === 'thrips') {
      const widths = id === 'silverfish' ? [4.2, 4.5, 4.8, 4.4, 3.7, 3, 2.2, 1.3] : id === 'thrips' ? [2.4, 2.8, 2.7, 2.5, 2.4, 2, 1.7, 1] : [4, 4.4, 4.5, 4.5, 4, 3.7, 3.4, 2.8];
      widths.forEach((w, i) => plate(c, 0, -7 + i * 3.5, w, 2.6, col));
      oval(c, 0, -14, 3.7, 4.5, col, col);
      if (id === 'silverfish') {
        for (const s of [-1, 0, 1]) line(c, [[s, 20], [s * 11, 36]], '#afbab899', .5);
        for (let i = 0; i < 60; i++) {
          const y = -9 + i % 15 * 1.8, x = Math.sin(i * 5) * (4 - (y + 9) / 10);
          line(c, [[x, y], [x + .7, y + .7]], '#f1f1e88a', .35);
        }
      }
      if (id === 'earwig') {
        for (const s of [-1, 1]) {
          c.strokeStyle = '#513326'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(s * 2.5, 19); c.bezierCurveTo(s * 10, 28, s * 5, 35, s * 1.2, 33); c.stroke();
        }
        oval(c, 0, -6, 5, 7, '#392b22', '#7f6546'); line(c, [[0, -12], [0, 0]], '#160f0e', .55);
      }
      if (id === 'springtail') line(c, [[-1, 18], [-3, 9], [0, 13], [3, 9], [1, 18]], '#bbb5b377', .65);
      if (id === 'thrips') {
        for (const s of [-1, 1]) {
          line(c, [[s * 2, -8], [s * 3, 17]], '#e0d1a7aa', 1.1);
          for (let i = 0; i < 20; i++) line(c, [[s * 3, -6 + i], [s * 6, -4 + i]], '#e4dcb96a', .35);
        }
      }
      return;
    }
    if (id === 'mosquito' || id === 'fruitfly' || id === 'moth') {
      if (id === 'moth') {
        for (const s of [-1, 1]) {
          c.fillStyle = '#b1a28c'; c.beginPath(); c.moveTo(0, -13); c.lineTo(s * 11, 20); c.lineTo(s * 2, 23); c.closePath(); c.fill();
          c.fillStyle = '#81503b'; c.beginPath(); c.moveTo(s * 4, -1); c.lineTo(s * 11, 20); c.lineTo(s * 2, 23); c.lineTo(s, 1); c.closePath(); c.fill();
          for (let i = 0; i < 35; i++) line(c, [[s * (2 + i % 5), i * .6], [s * (3 + i % 5), i * .6 + .7]], i % 3 ? '#d0a2715c' : '#2b242288', .55);
          line(c, [[s, -10], [s * 8, 18]], '#e0c9a555', .5);
        }
        oval(c, 0, -9, 2, 6, col, col);
      } else {
        oval(c, 0, 7, id === 'fruitfly' ? 5 : 2.6, 12, col, col);
        for (let i = 0; i < 6; i++) line(c, [[-3, i * 3], [3, i * 3]], id === 'mosquito' ? '#e4dfc89c' : '#5f3c25', 1.1);
        for (const s of [-1, 1]) wing(c, s, -6, id === 'fruitfly' ? 23 : 25, id === 'fruitfly' ? 5.7 : 3.5, '#bdc8b544');
        oval(c, 0, -8, 4, 6, '#565047', '#b1a588');
        oval(c, 0, -16, 3, 3, col, col);
        if (id === 'fruitfly') for (const s of [-1, 1]) oval(c, s * 2.5, -17, 2, 2.5, '#9d3724', '#d08048');
        if (id === 'mosquito') {
          line(c, [[0, -19], [0, -36]], '#a3947d', .7);
          line(c, [[0, -13], [0, -4]], '#ebe9da', 1.2);
        }
      }
      return;
    }
    const wide = id === 'waterbug' ? 11 : id === 'ladybug' ? 12 : id === 'booklouse' ? 6 : id === 'flea' ? 4.7 : id === 'weevil' ? 6 : 9;
    const long = id === 'ladybug' || id === 'carpetbeetle' ? 13 : 17;
    oval(c, 0, 4, wide, long, col, id === 'beetle' ? '#a7ac54' : col);
    if (id === 'roach' || id === 'giantroach' || id === 'molecricket' || id === 'flea' || id === 'aphid') {
      for (let i = 0; i < 7; i++) {
        c.strokeStyle = '#281b1677'; c.lineWidth = .6; c.beginPath(); c.ellipse(0, -6 + i * 3.4, wide * .87, 2, 0, 0, Math.PI); c.stroke();
      }
    }
    if (['roach', 'beetle', 'waterbug', 'weevil', 'carpetbeetle', 'ladybug', 'molecricket'].includes(id)) {
      line(c, [[0, -9], [0, 19]], '#1b1b1bb9', .6);
      if (id !== 'ladybug' && id !== 'carpetbeetle') for (const s of [-1, 1]) for (let i = 1; i <= 5; i++) {
        line(c, [[s * i * 1.2, -6], [s * i * 1.4, 9], [s * i * .6, 18]], '#c6b48838', .4);
      }
    }
    if (id === 'waterbug') line(c, [[-9, -8], [7, 15], [9, 18], [-6, 9], [8, -8]], '#c2ae7b88', .8);
    if (id === 'ladybug') {
      for (const [x, y, r] of [[0, -5, 2.2], [-6, 0, 2], [6, 0, 2], [-7, 8, 1.8], [7, 8, 1.8], [-3.5, 13, 1.7], [3.5, 13, 1.7]]) {
        c.fillStyle = '#161713'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      }
    }
    if (id === 'carpetbeetle') for (let i = 0; i < 145; i++) {
      const a = i * 2.399, r = Math.sqrt(i / 145);
      c.fillStyle = ['#cdbd8c', '#251f1b', '#9f8252', '#e1d4b0'][i % 4];
      c.fillRect(Math.cos(a) * 8 * r, 4 + Math.sin(a) * 12 * r, .9, 1.2);
    }
    oval(c, 0, -12, wide * .7, 5, id === 'ladybug' ? '#1b211b' : col, col);
    oval(c, 0, -18, id === 'booklouse' ? 5.5 : 3.6, 3.9, id === 'booklouse' ? '#b99d72' : col, col);
    if (id === 'ladybug') for (const s of [-1, 1]) oval(c, s * 5.5, -12, 2.3, 2, '#d4d1b9', '#d4d1b9');
    if (id === 'roach') for (const s of [-1, 1]) line(c, [[s * 2, -16], [s * 2.8, -9]], '#241a12', 1.4);
    if (id === 'weevil') {
      oval(c, 0, -24, 1.5, 5, '#4a3828', '#93724f');
      for (const s of [-1, 1]) oval(c, s * 4, 5, 1.3, 2.2, '#b2844c', '#b2844c');
    }
    if (id === 'aphid') for (const s of [-1, 1]) line(c, [[s * 5, 11], [s * 7, 17]], '#4d6235', 1);
    if (id === 'molecricket') for (const s of [-1, 1]) {
      oval(c, s * 10, -15, 4.5, 4, '#9d794f', '#b49a6f');
      for (let i = 0; i < 4; i++) line(c, [[s * (8 + i * 1.4), -17], [s * (8 + i * 1.6), -22]], '#64482f', 1);
    }
  }

  function getArt(p) {
    if (cache.has(p.id)) return cache.get(p.id);
    const body = document.createElement('canvas'); body.width = 264; body.height = 384;
    const c = body.getContext('2d'); c.scale(3, 3); c.translate(44, 74); c.lineCap = 'round'; c.lineJoin = 'round';
    paintBody(c, p);
    // Deterministic cuticle grain is baked once, including the translucent wings.
    // Multiplying existing pixels preserves the antialiased transparent outline.
    const pixels = c.getImageData(0, 0, body.width, body.height);
    let noise = 1729 + p.id.length;
    for (let i = 0; i < pixels.data.length; i += 4) {
      noise = (Math.imul(noise, 1664525) + 1013904223) >>> 0;
      const grain = .93 + (noise / 4294967296) * .14;
      for (let channel = 0; channel < 3; channel++) pixels.data[i + channel] *= grain;
    }
    c.putImageData(pixels, 0, 0);
    const shadow = document.createElement('canvas'); shadow.width = 88; shadow.height = 128;
    const sc = shadow.getContext('2d'); sc.translate(44, 74);
    sc.fillStyle = '#00000030'; sc.beginPath(); sc.ellipse(1, 2, segmented.has(p.id) ? 5 : 9, segmented.has(p.id) ? 28 : 19, 0, 0, TAU); sc.fill();
    const segment = document.createElement('canvas'); segment.width = 48; segment.height = 24;
    const sg = segment.getContext('2d'); sg.scale(3, 3); sg.translate(8, 4);
    plate(sg, 0, 0, p.id === 'centipede' ? 3 : 4.5, 2.3, p.color);
    const art = { body, shadow, segment }; cache.set(p.id, art); return art;
  }

  function drawLegs(c, p, phase, hopping) {
    const many = segmented.has(p.id), spider = arachnids.has(p.id);
    for (const side of [-1, 1]) for (let i = 0; i < p.pairs; i++) {
      const fraction = p.pairs === 1 ? 0 : i / (p.pairs - 1);
      let y = many ? -23 + fraction * 46 : -11 + fraction * (spider ? 15 : 20);
      let hip = many ? (p.id === 'centipede' ? 2.8 : 4) : spider ? 5.5 : 4;
      const cycle = ((phase / TAU + (many ? i * .135 : (i % 2) * .5) + (side === 1 ? .5 : 0)) % 1 + 1) % 1;
      // A longer stance slides the foot backwards relative to the moving body;
      // a shorter raised swing returns it forwards. Tripod/tetrapod phases alternate.
      const stance = .64, swing = Math.max(0, (cycle - stance) / (1 - stance));
      const sweep = cycle < stance ? -1 + 2 * cycle / stance : Math.cos(swing * Math.PI);
      const lift = cycle < stance ? 0 : Math.sin(swing * Math.PI);
      let reach = p.id === 'centipede' ? 15 + fraction * 9 : many ? p.id === 'millipede' ? 5 : 8 : spider ? 26 + Math.sin(fraction * Math.PI) * 4 : 12;
      if (p.id === 'mosquito') reach = 28;
      if (p.id === 'flea' && i === 2) reach = 20;
      if (hopping) reach *= .55;
      const sensory = (p.id === 'whipspider' || p.id === 'vinegaroon') && i === 0;
      if (sensory) reach = p.id === 'whipspider' ? 60 : 30;
      const rake = many ? 3 : -12 + fraction * 24;
      const stride = sensory ? Math.sin(phase * .22) * 3 : sweep * (many ? 2 : spider ? 5 : 4);
      const bendX = side * (hip + reach * .66), bendY = y + rake * .65 + stride * .4 - (spider ? 3 : 1);
      const footX = side * (hip + reach - lift * 1.5), footY = y + rake + stride;
      if (many) hip += Math.sin(fraction * 7 - phase * .25) * .55 * side;
      const width = sensory ? .45 : many ? p.id === 'millipede' ? .65 : .8 : p.id === 'mosquito' ? .65 : spider ? 1.6 : 1.1;
      line(c, [[side * hip, y], [bendX, bendY]], p.color, p.id === 'flea' && i === 2 ? 2.5 : p.id === 'waterbug' && i === 0 ? 2.1 : width);
      line(c, [[bendX, bendY], [footX, footY], [footX + side * 1.3, footY - 1.3]], '#796e55', width * .58);
      // Quiet bands, joint highlights and tibial bristles, visible in detail view.
      if (p.id === 'mosquito') for (const t of [.25, .65]) {
        const x = bendX + (footX - bendX) * t, yy = bendY + (footY - bendY) * t;
        line(c, [[x, yy], [x + side * 1.1, yy + 1.1]], '#ded9c8', .7);
      }
      if (p.id === 'spider' || p.id === 'roach' || p.id === 'giantroach') for (let j = 1; j <= 3; j++) {
        const t = j / 4, x = bendX + (footX - bendX) * t, yy = bendY + (footY - bendY) * t;
        line(c, [[x, yy], [x + side * 1.2, yy - 1.1]], '#b6a08088', .3);
      }
    }
  }

  function draw(c, e, magnify = 1) {
    const p = byId[e.type] || byId.roach, size = p.length / 40 * e.size * magnify;
    const art = getArt(p);
    c.save(); c.translate(e.x, e.y); c.rotate(e.a + Math.PI / 2); c.scale(size, size);
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.drawImage(art.shadow, -43, -72, 88, 128);
    drawLegs(c, p, e.phase, e.hop > 0);
    if (!arachnids.has(p.id) && p.id !== 'waterbug' && p.id !== 'flea') {
      const long = ['roach', 'giantroach', 'silverfish'].includes(p.id), ant = p.id === 'ant';
      const base = p.id === 'weevil' ? -25 : -19;
      for (const s of [-1, 1]) {
        const sway = Math.sin(e.phase * .27 + s) * 2;
        const short = ['ladybug', 'beetle', 'fruitfly', 'carpetbeetle'].includes(p.id);
        const elbowX = ant || p.id === 'weevil' ? 9 : short ? 3 : 5;
        const tipX = long ? 13 : short ? 4 : ant ? 7 : 9;
        line(c, [[s * 2, base], [s * elbowX, base - (long ? 11 : short ? 3 : 6)], [s * tipX + sway * (short ? .3 : 1), base - (long ? 22 : short ? 5 : 11)]], '#b39b72', .5);
        if (p.id === 'beetle' || p.id === 'ladybug') line(c, [[s * tipX, base - 4], [s * (tipX + 1), base - 6]], p.color, 1.4);
      }
    }
    if (segmented.has(p.id)) {
      const n = p.id === 'millipede' ? 23 : p.id === 'centipede' ? 15 : 21;
      for (let i = n - 1; i >= 0; i--) {
        const y = -22 + i / (n - 1) * 46, x = Math.sin(i / n * 7 - e.phase * .25) * .55;
        c.drawImage(art.segment, x - 8, y - 4, 16, 8);
      }
      for (const s of [-1, 1]) line(c, [[s * 2, 24], [s * (p.id === 'centipede' ? 18 : 8), 36]], p.color, .7);
    }
    c.drawImage(art.body, -44, -74, 88, 128);
    c.restore();
  }

  function enter(e, W, H, initial) {
    const p = byId[e.type], margin = Math.max(8, p.length * e.size * .7);
    const edge = Math.floor(random(0, 4));
    e.x = edge === 0 ? -margin : edge === 1 ? W + margin : random(0, W);
    e.y = edge === 2 ? -margin : edge === 3 ? H + margin : random(0, H);
    if (initial) { e.x = random(W * .12, W * .88); e.y = random(H * .17, H * .83); }
    e.a = initial ? random(-Math.PI, Math.PI) : Math.atan2(H * .5 - e.y, W * .5 - e.x) + random(-.65, .65);
    e.target = e.a; e.age = 0; e.wait = initial ? 0 : random(.2, 1.5);
  }
  function create(type, size, W, H, index = 0) {
    const p = byId[type] || byId.roach;
    const e = { type: p.id, size, phase: random(0, TAU), velocity: 0, decision: random(.3, 2), pause: 0, seed: random(0, TAU), alarm: 0 };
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
        const spacing = Math.max(5, (p.length * e.size + byId[other.type].length * other.size) * .65);
        if (distance > .01 && distance < spacing) target += angleDelta(Math.atan2(dy, dx) - target) * (1 - distance / spacing) * .75;
      }
      const turn = Math.max(-dt * 2.8, Math.min(dt * 2.8, angleDelta(target - e.a)));
      e.a = angleDelta(e.a + turn);
      const desired = e.pause > 0 && !e.alarm ? 0 : p.speed * speed * (e.hop > 0 ? 10 : e.alarm ? 1.65 : .8 + .2 * Math.sin(e.age * 2 + e.seed));
      e.velocity += (desired - e.velocity) * Math.min(1, dt * (e.hop > 0 ? 30 : 7));
      const distance = e.velocity * dt;
      e.x += Math.cos(e.a) * distance; e.y += Math.sin(e.a) * distance;
      // Foot cycles follow distance travelled; a paused animal plants its feet.
      e.phase += distance / Math.max(1.3, p.length * e.size * .28) * TAU;
      const margin = Math.max(25, p.length * e.size * 1.8);
      if (e.x < -margin || e.x > W + margin || e.y < -margin || e.y > H + margin) {
        enter(e, W, H, false);
        if (trail) { e.x = -10; e.y = H * .5; e.a = e.target = 0; }
      }
    }
    for (let i = 0; i < entities.length; i++) for (let j = i + 1; j < entities.length; j++) {
      const a = entities[i], b = entities[j];
      if (a.wait > 0 || b.wait > 0) continue;
      const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy);
      const minimum = Math.max(2.5, (byId[a.type].length * a.size + byId[b.type].length * b.size) * .32);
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
  function preview(canvas, type, language) {
    const c = canvas.getContext('2d'), w = canvas.clientWidth || 350, h = 160, dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr; c.scale(dpr, dpr);
    const ids = type === 'mixed' ? ['roach', 'spider', 'centipede'] : [byId[type] ? type : 'spider'];
    for (let i = 0; i < ids.length; i++) {
      const p = byId[ids[i]], x = w * (i + .5) / ids.length;
      draw(c, { type: p.id, x, y: 77, a: 0, phase: 1.1, size: 1 }, 42 / p.length);
      c.fillStyle = '#bdc2d4'; c.font = '11px system-ui'; c.textAlign = 'center';
      c.fillText(p[language] || p.en, x, 145, w / ids.length - 12);
    }
  }
  window.Arthropods = { species, byId, create, draw, step, flee, preview, cacheSize: () => cache.size };
})();
