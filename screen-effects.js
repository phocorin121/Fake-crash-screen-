/* Original display simulations and generated fingerprint texture. See ASSET_LICENSES.md. */
(() => {
  'use strict';
  const supported = new Set(['bleed', 'glitch', 'pixels', 'backlight', 'smudge', 'dust', 'battery', 'hair']);
  const random = (a, b) => a + Math.random() * (b - a);
  const prints = new Image();
  let printsLoaded = false;
  const ready = new Promise(resolve => {
    prints.onload = () => { printsLoaded = true; resolve(true); window.dispatchEvent(new Event('screenfxready')); };
    prints.onerror = () => { resolve(false); window.dispatchEvent(new Event('screenfxready')); };
  });
  prints.src = 'assets/fingerprints.webp';
  const localized = {
    en: { battery: 'Remaining 1%', off: 'Simulated power off' },
    ja: { battery: '残り1%', off: '充電切れの演出です' }
  };
  function fingerprint(x, y) {
    return { x, y, extent: random(155, 195), a: random(-.7, .7), variant: Math.random() < .5 ? 0 : 1, alpha: .48 };
  }
  function speck(x, y, index) {
    return { x, y, r: random(.8, 2), a: random(0, Math.PI * 2), len: random(6, 14), kind: index % 4, bubble: index % 3 === 0, seed: random(0, 10) };
  }
  function init(type, s, W, H, options = {}) {
    if (!supported.has(type)) return;
    s.marks = []; s.displayWidth = W; s.displayHeight = H;
    if (type === 'bleed') s.marks.push({ x: W * .035, w: W * .43, a: 2.7 });
    if (type === 'pixels') for (let i = 0; i < 25; i++) s.marks.push({ x: random(20, W - 20), y: random(35, H - 35), c: i % 5, cluster: i < 4 });
    if (type === 'glitch') { s.glitchEpoch = -1; s.glitchOffset = 0; s.bands = []; }
    if (type === 'backlight') s.marks.push(
      { x: -.015, y: .19, rx: .24, ry: .19, c: '245,243,224', a: .95 },
      { x: 1.015, y: .82, rx: .20, ry: .13, c: '218,229,246', a: .68 },
      { x: .80, y: 1.008, rx: .16, ry: .075, c: '239,233,211', a: .42 }
    );
    if (type === 'smudge') s.marks.push(fingerprint(W * .38, H * .35), { ...fingerprint(W * .68, H * .66), alpha: .32 });
    if (type === 'dust') for (let i = 0; i < 20; i++) s.marks.push(speck(W * (.12 + (i * .137) % .76), H * (.18 + (i * .193) % .66), i));
    if (type === 'hair') s.hairs = Array.from({length: Math.max(1,Math.min(10,Number(options.hairCount)||1))}, () => makeHair(random(W*.3,W*.7),random(H*.25,H*.7),W));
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
      s.marks.push({ x: Math.max(0,x-s.displayWidth*.06), w: s.displayWidth*random(.07,.16), a: random(0,7) }); if (s.marks.length > 18) s.marks.shift();
    } else if (!move && type === 'pixels') {
      for (let i = 0; i < 8; i++) s.marks.push({ x: x + random(-30, 30), y: y + random(-30, 30), c: i % 5, cluster: i < 2 });
      if (s.marks.length > 300) s.marks.splice(0, s.marks.length - 300);
    } else if (!move && type === 'glitch') s.glitchOffset++;
    else if (!move && type === 'hair' && s.hairs.length < 10) s.hairs.push(makeHair(x,y,s.displayWidth));
    return true;
  }
  const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  function surface(s, key, c) {
    if (!s[key] || s[key].width !== c.canvas.width || s[key].height !== c.canvas.height) {
      s[key] = document.createElement('canvas'); s[key].width = c.canvas.width; s[key].height = c.canvas.height; return true;
    }
    return false;
  }
  function bleed(c, s, W, H, strength) {
    const resized = surface(s, 'lcdSurface', c);
    const key = W + ':' + H + ':' + strength + ':' + s.marks.map(m=>m.x+','+m.w+','+m.a).join(';');
    if (resized || s.lcdKey !== key) {
      s.lcdKey = key; s.lcdColumns = 0;
      const ratio = c.canvas.width / W, g = s.lcdSurface.getContext('2d');
      g.setTransform(ratio,0,0,ratio,0,0); g.clearRect(0,0,W,H);
      // Healthy columns keep the selected content, with the pale horizontal wash in reference 1.
      g.fillStyle = '#8b969e22'; g.fillRect(W*.49,0,W*.51,H);
      for(let i=0;i<9;i++){
        g.fillStyle = i%3===0?'#67778128':'#d1d8de38';
        g.fillRect(W*.48,H*(.06+i*.036),W*.52,H*(.008+hash(i)*.018));
      }
      const colors = ['#91a69e','#32b478','#426ad2','#9963bd','#c34a76','#7d963e','#b6c3bd','#368eaa'];
      for(const [bandIndex,m] of s.marks.entries()){
        const width=Math.min(W*.7,m.w*Math.max(.6,strength)),x=Math.max(0,Math.min(W-width,m.x));
        g.fillStyle='#06090b';g.fillRect(x,0,width,H);
        let column=0;
        for(let xx=0;xx<width;xx+=.85){
          const seed=column+bandIndex*143+m.a*17,v=hash(seed);
          if(v>.22){
            g.globalAlpha=.38+hash(seed+11)*.6;
            g.fillStyle=colors[Math.floor(hash(seed+7)*colors.length)];
            g.fillRect(x+xx,0,.35+hash(seed+31)*.8,H);
            if(v>.8){g.fillStyle='#d5e0d7';g.fillRect(x+xx+.45,0,.3,H)}
          }
          column++;s.lcdColumns++;
        }
        g.globalAlpha=1;
        // Irregular dark interruptions stay fixed, rather than flickering over the whole display.
        for(let i=0;i<27;i++){
          g.fillStyle='#020609a0';
          g.fillRect(x+hash(i+m.a)*width,H*hash(i+91+m.a),.5+hash(i+3)*2,2+hash(i+14)*H*.09);
        }
        g.fillStyle='#d2d9d184';g.fillRect(x,0,.8,H);
        g.fillStyle='#06090bc0';g.fillRect(x+width-1.4,0,1.4,H);
      }
    }
    c.drawImage(s.lcdSurface,0,0,W,H);
  }
  function glitch(c, s, W, H, strength, reduced) {
    const epoch=reduced?0:Math.floor(s.time/650)+(s.glitchOffset||0);
    const resized=surface(s,'glitchSurface',c);
    if(resized||s.glitchEpoch!==epoch){
      s.glitchEpoch=epoch;
      const ratio=c.canvas.width/W,g=s.glitchSurface.getContext('2d');
      g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,W,H);
      // Keep the chosen wallpaper/content faintly visible beneath the failed LCD matrix.
      g.drawImage(c.canvas,0,0,W,H);
      g.fillStyle='#071c2ab8';g.fillRect(0,0,W,H);
      const glow=g.createLinearGradient(0,0,W,H);
      glow.addColorStop(0,'#57385d38');glow.addColorStop(.47,'#67bfa638');glow.addColorStop(1,'#16477d38');
      g.fillStyle=glow;g.fillRect(0,0,W,H);
      const palette=['#a9d6c578','#275a9b8c','#171c39aa','#84bcab68','#d3e2ce60','#2b696c90'];
      const pitch=.65;s.glitchRows=Math.ceil(H/pitch);
      for(let i=0;i<s.glitchRows;i++){
        const y=i*pitch,v=hash(i+19);
        g.fillStyle=palette[Math.floor(v*palette.length)];
        g.fillRect(0,y,W,.25+hash(i+8)*.43);
        if(i%31===0){g.fillStyle='#061124b0';g.fillRect(W*hash(i+6)*.15,y,W*(.55+hash(i+13)*.45),1.3)}
        if(i%67===0){g.fillStyle='#367da76b';g.fillRect(0,y,W,2)}
      }
      s.bands=[{x:.15,w:.085},{x:.25,w:.012},{x:.745,w:.08},{x:.84,w:.012},{x:.9,w:.018}];
      for(const [j,band]of s.bands.entries()){
        const x=W*band.x,width=W*band.w;
        g.fillStyle=j%2?'#251336cc':'#071021df';g.fillRect(x,0,width,H);
        g.fillStyle=j%2?'#a56aa580':'#a7d0b882';g.fillRect(x+width,0,.7,H);
        for(let yy=0,i=0;yy<H;yy+=2.1,i++){
          if(hash(i+j*41)>.36){g.fillStyle=palette[(i+j)%palette.length];g.fillRect(x,yy,width,.45)}
        }
      }
      // Small displaced rows add motion; the high-contrast matrix itself remains stable.
      for(let i=0;i<5;i++){
        const y=H*(.14+i*.17),shift=reduced?0:Math.sin(epoch*.25+i)*2.5*strength;
        if(shift)g.drawImage(c.canvas,0,y*ratio,c.canvas.width,1.5*ratio,shift,y,W,1.5);
      }
    }
    c.drawImage(s.glitchSurface,0,0,W,H);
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
    const resized=surface(s,'backlightSurface',c),key=W+':'+H+':'+strength;
    if(resized||s.backlightKey!==key){
      s.backlightKey=key;
      const ratio=c.canvas.width/W,g=s.backlightSurface.getContext('2d');
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.scale(ratio,ratio);
      for(const m of s.marks){
        for(let layer=0;layer<4;layer++){
          // Uneven lobes and a narrow pressure point at the bezel; no flicker.
          const scale=layer===0?1:layer===1?.57:layer===2?.26:.07;
          g.save();g.translate((m.x+(layer===1?.012:0))*W,(m.y+(layer===1?.026:layer===2?-.012:0))*H);
          g.scale(m.rx*W*scale,m.ry*H*(layer===3?.44:scale));
          const glow=g.createRadialGradient(0,0,0,0,0,1);
          const alpha=Math.min(.86,[.17,.24,.44,.78][layer]*m.a*strength);
          glow.addColorStop(0,'rgba('+m.c+','+alpha+')');
          glow.addColorStop(.38,'rgba('+m.c+','+(alpha*.55)+')');glow.addColorStop(1,'rgba('+m.c+',0)');
          g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore();
        }
      }
    }
    // Blend the cached light into the selected background instead of erasing it.
    c.save();c.globalCompositeOperation='screen';c.drawImage(s.backlightSurface,0,0,W,H);c.restore();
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
  function makeHair(x,y,W){
    return {x,y,len:random(Math.min(105,W*.32),Math.min(220,W*.58)),a:random(-Math.PI,Math.PI),bend:random(-.22,.22)};
  }
  function hair(c,s,strength){
    for(const h of s.hairs||[]){
      c.save();c.translate(h.x,h.y);c.rotate(h.a);c.lineCap='round';
      const L=h.len,curve=t=>{
        const u=1-t;
        return {x:u*u*u*(-L*.5)+3*u*u*t*(-L*.23)+3*u*t*t*(L*.22)+t*t*t*(L*.5),y:3*u*u*t*(L*h.bend)+3*u*t*t*(-L*.11)+t*t*t*(-L*.05)};
      };
      c.shadowColor='#09080935';c.shadowBlur=.8;c.shadowOffsetY=.45;
      const color=c.createLinearGradient(-L*.5,0,L*.5,0);color.addColorStop(0,'#4b372ba0');color.addColorStop(.16,'#211a17e0');color.addColorStop(.75,'#211a17c0');color.addColorStop(1,'#3a2c1e18');
      c.strokeStyle=color;
      for(let i=0;i<40;i++){
        const p=curve(i/40),q=curve((i+1)/40);c.lineWidth=Math.max(.16,(.85-i/55)*Math.min(1.3,strength));
        c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();
      }
      c.restore();
    }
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
    if (type === 'bleed') bleed(c, s, W, H, strength);
    if (type === 'glitch') glitch(c, s, W, H, strength, options.reduced);
    if (type === 'pixels') pixels(c, s, strength);
    if (type === 'backlight') backlight(c, s, W, H, strength);
    if (type === 'smudge') smudge(c, s, strength);
    if (type === 'dust') dust(c, s, strength, W, H);
    if (type === 'battery') battery(c, s, W, H, speed, options.lang || 'en', options.preview);
    if (type === 'hair') hair(c,s,strength);
  }
  function preview(canvas, type, lang, compact = false, strength = 1, options = {}) {
    const W = canvas.clientWidth || 350, H = compact ? 95 : 220, ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * ratio; canvas.height = H * ratio;
    const c = canvas.getContext('2d'); c.scale(ratio, ratio); c.fillStyle = type==='backlight'?'#101217':'#f0f0ec'; c.fillRect(0, 0, W, H);
    const s = { marks: [], time: 1100 }; init(type, s, W, H, options);
    if (type === 'hair') for(const [i,h] of s.hairs.entries()){
      h.x=s.hairs.length===1?W*.5:W*(.32+(i%3)*.18);h.y=s.hairs.length===1?H*.48:H*(.28+Math.floor(i/3)*.15);
      h.a=.12+i*.37;h.len=Math.min(W*.72,H*1.2);
    }
    if (type === 'smudge') for (const m of s.marks) m.extent = compact ? 110 : 165;
    draw(type, c, s, W, H, { strength, lang, reduced: true, preview: true });
  }
  window.ScreenEffects = { supported, init, interact, draw, preview, ready, readyFor: () => ready, isReady: type => type === 'smudge' ? printsLoaded : true };
})();
