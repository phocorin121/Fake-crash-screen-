/* Original display simulations and generated fingerprint texture. See ASSET_LICENSES.md. */
(() => {
  'use strict';
  const supported = new Set(['bleed', 'glitch', 'pixels', 'backlight', 'smudge', 'dust', 'battery']);
  const random = (a, b) => a + Math.random() * (b - a);
  const prints = new Image();
  let printsLoaded = false;
  const ready = new Promise(resolve => {
    prints.onload = () => { printsLoaded = true; resolve(true); window.dispatchEvent(new Event('screenfxready')); };
    prints.onerror = () => { resolve(false); window.dispatchEvent(new Event('screenfxready')); };
  });
  prints.src = 'assets/fingerprints.webp';
  const lcd = new Image();
  let lcdLoaded = false;
  const lcdReady = new Promise(resolve => {
    lcd.onload = () => { lcdLoaded = true; resolve(true); window.dispatchEvent(new Event('screenfxready')); };
    lcd.onerror = () => { resolve(false); window.dispatchEvent(new Event('screenfxready')); };
  });
  lcd.src = 'assets/lcd-damage.webp';
  const localized = {
    en: { battery: 'Simulated low battery', off: 'Simulated power off' },
    ja: { battery: '残り1％の演出です', off: '充電切れの演出です' }
  };
  function fingerprint(x, y) {
    return { x, y, extent: random(155, 195), a: random(-.7, .7), variant: Math.random() < .5 ? 0 : 1, alpha: .48 };
  }
  function speck(x, y, index) {
    return { x, y, r: random(.8, 2), a: random(0, Math.PI * 2), len: random(6, 14), kind: index % 4, bubble: index % 3 === 0, seed: random(0, 10) };
  }
  function init(type, s, W, H) {
    if (!supported.has(type)) return;
    s.marks = [];
    if (type === 'bleed') s.marks.push({ x: W * .72, y: H * .63, r: Math.min(W, H) * .13, born: -2200, a: 2.7 });
    if (type === 'pixels') for (let i = 0; i < 25; i++) s.marks.push({ x: random(20, W - 20), y: random(35, H - 35), c: i % 5, cluster: i < 4 });
    if (type === 'glitch') { s.glitchEpoch = -1; s.glitchOffset = 0; s.bands = []; }
    if (type === 'backlight') s.marks.push({ x: -.04, y: .19, rx: .48, ry: .46, c: '189,193,228' }, { x: 1.03, y: .81, rx: .53, ry: .55, c: '225,204,169' }, { x: .18, y: 1.06, rx: .35, ry: .31, c: '160,177,219' });
    if (type === 'smudge') s.marks.push(fingerprint(W * .38, H * .35), { ...fingerprint(W * .68, H * .66), alpha: .32 });
    if (type === 'dust') for (let i = 0; i < 20; i++) s.marks.push(speck(W * (.12 + (i * .137) % .76), H * (.18 + (i * .193) % .66), i));
    if (type === 'battery') { s.batteryLevel = 1; s.batteryOff = false; }
  }
  function interact(type, s, x, y, move) {
    if (!supported.has(type)) return false;
    if (type === 'smudge') {
      if (!move) s.marks.push(fingerprint(x, y));
      else {
        for (const m of s.marks) if (Math.hypot(m.x - x, m.y - y) < m.extent * .45) m.alpha *= .72;
        s.marks = s.marks.filter(m => m.alpha > .025);
        s.wipeCount = (s.wipeCount || 0) + 1;
      }
      if (s.marks.length > 36) s.marks.shift();
    } else if (!move && type === 'dust') {
      s.marks.push(speck(x, y, s.marks.length)); if (s.marks.length > 60) s.marks.shift();
    } else if (!move && type === 'bleed') {
      s.marks.push({ x, y, r: 14, born: s.time, a: random(0, 7) }); if (s.marks.length > 18) s.marks.shift();
    } else if (!move && type === 'pixels') {
      for (let i = 0; i < 8; i++) s.marks.push({ x: x + random(-30, 30), y: y + random(-30, 30), c: i % 5, cluster: i < 2 });
      if (s.marks.length > 300) s.marks.splice(0, s.marks.length - 300);
    } else if (!move && type === 'glitch') s.glitchOffset++;
    return true;
  }
  function bleed(c, s, W, H, strength, speed) {
    if (!lcdLoaded) return;
    for (const m of s.marks) {
      const r = Math.min(Math.min(W, H) * .48, m.r + Math.max(0, s.time - m.born) * .009 * speed) * strength;
      const extent = r * 3;
      c.drawImage(lcd, m.x - extent * .68, m.y - extent * .68, extent, extent);
    }
  }
  function glitch(c, s, W, H, strength, reduced) {
    const epoch = reduced ? 0 : Math.floor(s.time / 320) + (s.glitchOffset || 0);
    const rebuild = s.glitchEpoch !== epoch || !s.glitchSurface || s.glitchSurface.width !== c.canvas.width || s.glitchSurface.height !== c.canvas.height;
    if (rebuild) {
      s.glitchEpoch = epoch;
      const ratio = c.canvas.width / W;
      if (!s.snapshot || s.snapshot.width !== c.canvas.width || s.snapshot.height !== c.canvas.height) {
        s.snapshot = document.createElement('canvas'); s.snapshot.width = c.canvas.width; s.snapshot.height = c.canvas.height;
        s.glitchSurface = document.createElement('canvas'); s.glitchSurface.width = c.canvas.width; s.glitchSurface.height = c.canvas.height;
      }
      const source = s.snapshot.getContext('2d'); source.clearRect(0, 0, s.snapshot.width, s.snapshot.height); source.drawImage(c.canvas, 0, 0);
      const g = s.glitchSurface.getContext('2d'); g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(s.snapshot, 0, 0, W, H);
      s.bands = Array.from({ length: 5 }, (_, i) => ({ y: H * (.12 + i * .173) + Math.sin(epoch * .4 + i) * 4, h: 3 + i * 5, shift: Math.sin(i * 4 + epoch) * 25 }));
      for (const [i, band] of s.bands.entries()) {
        g.drawImage(s.snapshot, 0, band.y * ratio, W * ratio, Math.min(band.h, H - band.y) * ratio, band.shift * strength, band.y, W, band.h);
        g.fillStyle = ['#18202b75', '#ab254c65', '#127a8d65'][i % 3]; g.fillRect(0, band.y, W, Math.max(1.3, band.h * .2));
      }
      const bandY = H * .43 + Math.sin(epoch * .2) * 3, bandH = Math.min(65, H * .12);
      g.fillStyle = '#1b2632d9'; g.fillRect(W * .07, bandY, W * .93, bandH);
      for (let i = 0; i < 190; i++) {
        g.fillStyle = ['#7e9faba0', '#51394f95', '#b5c1b799', '#0b1019b0'][i % 4];
        g.fillRect(W * .07 + ((i * 37 + epoch * 11) % Math.max(1, W * .93)), bandY + (i * 7.7) % bandH, 1 + i % 5, .6 + i % 2);
      }
      g.fillStyle = '#6a1e7766'; g.fillRect(0, bandY - 2, W, 1);
      g.fillStyle = '#1e9fbb77'; g.fillRect(0, bandY + bandH + 1, W, 1);
      g.fillStyle = '#11172738'; g.fillRect(W * .71, 0, 3, H);
      g.fillStyle = '#e8417e55'; g.fillRect(W * .71 + 3, 0, .8, H);
      g.fillStyle = '#297c9d22'; for (let y = 2; y < H; y += 4) g.fillRect(0, y, W, .35);
    }
    c.drawImage(s.glitchSurface, 0, 0, W, H);
  }
  function pixels(c, s, strength) {
    const colors = ['#030405', '#ef354f', '#38db71', '#3977ed', '#eeeef7'];
    for (const m of s.marks) {
      const unit = Math.max(1, Math.min(2.3, 1.45 * strength));
      c.fillStyle = colors[m.c]; c.fillRect(Math.round(m.x), Math.round(m.y), unit, unit);
      if (m.cluster) for (let i = 0; i < 7; i++) {
        c.fillStyle = i % 3 ? colors[m.c] : '#080a0f';
        c.fillRect(Math.round(m.x) + (i % 3 - 1) * unit, Math.round(m.y) + (Math.floor(i / 3) - 1) * unit, unit, unit);
      }
    }
  }
  function backlight(c, s, W, H, strength) {
    c.fillStyle = '#07090f'; c.fillRect(0, 0, W, H);
    for (const m of s.marks) {
      c.save(); c.translate(m.x * W, m.y * H); c.scale(m.rx * W, m.ry * H);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, 'rgba(' + m.c + ',' + Math.min(.48, .32 * strength) + ')');
      g.addColorStop(.35, 'rgba(' + m.c + ',' + Math.min(.24, .14 * strength) + ')');
      g.addColorStop(1, 'rgba(' + m.c + ',0)');
      c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
    }
  }
  function smudge(c, s, strength) {
    if (!printsLoaded) return;
    const cell = prints.naturalHeight;
    for (const m of s.marks) {
      c.save(); c.translate(m.x, m.y); c.rotate(m.a); c.globalAlpha = Math.min(.75, m.alpha * strength);
      c.drawImage(prints, m.variant * cell, 0, cell, cell, -m.extent / 2, -m.extent / 2, m.extent, m.extent); c.restore();
    }
  }
  function dust(c, s, strength, W, H) {
    for (const m of s.marks) {
      c.save(); c.translate(m.x, m.y); c.rotate(m.a);
      if (m.bubble) {
        c.strokeStyle = '#89939975'; c.lineWidth = .65; c.beginPath(); c.ellipse(0, 0, 5 + m.r * 2.3, 3 + m.r * 1.8, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = '#ffffffb0'; c.beginPath(); c.ellipse(-.4, -.6, 5 + m.r * 2.3, 3 + m.r * 1.8, 0, 3.4, 5.6); c.stroke();
      }
      c.lineCap = 'round'; c.strokeStyle = '#292929a8'; c.fillStyle = '#302c27';
      if (m.kind < 2) {
        c.lineWidth = Math.max(.65, m.r * .65) * strength; c.beginPath(); c.moveTo(-m.len / 2, 0); c.bezierCurveTo(-m.len * .2, -2, m.len * .15, 2.1, m.len / 2, .5); c.stroke();
      } else {
        c.beginPath(); c.ellipse(0, 0, m.r * strength, m.r * .65 * strength, .3, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#99918488'; c.fillRect(-.5, -m.r * .5, 1, .6);
      }
      c.restore();
    }
    c.strokeStyle = '#c2c7c94d'; c.lineWidth = .7; c.strokeRect(3, 3, W - 6, H - 6);
  }
  function battery(c, s, W, H, speed, lang, preview) {
    const text = localized[lang] || localized.en;
    const elapsed = s.time * speed, level = preview || elapsed < 6500 ? 1 : 0;
    s.batteryLevel = level; s.batteryOff = level === 0;
    c.fillStyle = '#050609'; c.fillRect(0, 0, W, H);
    if (level) {
      const bw = Math.min(140, W * .38), bh = bw * .43, bx = (W - bw) / 2, by = H * .32;
      c.strokeStyle = '#c8cbd1'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(bx, by, bw, bh, 8); c.stroke();
      c.fillStyle = '#c8cbd1'; c.fillRect(bx + bw + 4, by + bh * .33, 5, bh * .34);
      c.fillStyle = '#de4553'; c.fillRect(bx + 5, by + 5, Math.max(2.5, bw * .01), bh - 10);
      c.textAlign = 'center'; c.fillStyle = '#eef0f4'; c.font = '500 ' + Math.min(44, H * .07) + 'px system-ui'; c.fillText('1%', W / 2, by + bh + Math.min(67, H * .13));
      c.fillStyle = '#8e949f'; c.font = '12px system-ui'; c.fillText(text.battery, W / 2, by + bh + Math.min(100, H * .22));
    } else {
      c.textAlign = 'center'; c.fillStyle = '#777d88'; c.font = '12px system-ui'; c.fillText(text.off, W / 2, H * .81);
    }
  }
  function draw(type, c, s, W, H, options = {}) {
    const strength = Number(options.strength) || 1, speed = Number(options.speed) || 1;
    if (type === 'bleed') bleed(c, s, W, H, strength, speed);
    if (type === 'glitch') glitch(c, s, W, H, strength, options.reduced);
    if (type === 'pixels') pixels(c, s, strength);
    if (type === 'backlight') backlight(c, s, W, H, strength);
    if (type === 'smudge') smudge(c, s, strength);
    if (type === 'dust') dust(c, s, strength, W, H);
    if (type === 'battery') battery(c, s, W, H, speed, options.lang || 'en', options.preview);
  }
  function preview(canvas, type, lang, compact = false, strength = 1) {
    const W = canvas.clientWidth || 350, H = compact ? 95 : 220, ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * ratio; canvas.height = H * ratio;
    const c = canvas.getContext('2d'); c.scale(ratio, ratio); c.fillStyle = '#f0f0ec'; c.fillRect(0, 0, W, H);
    const s = { marks: [], time: 1100 }; init(type, s, W, H);
    if (type === 'smudge') for (const m of s.marks) m.extent = compact ? 110 : 165;
    draw(type, c, s, W, H, { strength, lang, reduced: true, preview: true });
  }
  window.ScreenEffects = { supported, init, interact, draw, preview, ready, readyFor: type => type === 'bleed' ? lcdReady : ready, isReady: type => type === 'bleed' ? lcdLoaded : type === 'smudge' ? printsLoaded : true };
})();
