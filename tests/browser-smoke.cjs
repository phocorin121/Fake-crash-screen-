const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'docs', 'validation');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const results = [];
let browser, server;
let performanceReport;
const persistenceReport={};

async function test(name, run) {
  const start = Date.now();
  await run();
  results.push({ name, status: 'passed', milliseconds: Date.now() - start });
  console.log('PASS: ' + name);
}

(async () => {
  fs.mkdirSync(output, { recursive: true });
  server = spawn(process.execPath, ['tools/serve.cjs'], { cwd: root, env: { ...process.env, PORT: '4174' }, stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve); server.once('error', reject);
    server.once('exit', code => { if (code) reject(Error('Test server failed: ' + code)); });
  });
  browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : fs.existsSync(edge) ? { executablePath: edge } : {}) });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await context.addInitScript(() => {
    let seed = 72913;
    Math.random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  });
  const page = await context.newPage(), errors = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => requests.push(req.url()));
  await page.goto('http://127.0.0.1:4174');
  await page.evaluate(() => { lang = 'en'; settings = { sound: 0, vibrate: 0 }; save(); render(); });
  const home = async () => {
    await page.evaluate(() => { if (selected === '__explore_live') exitExplore(); exit(); selected = null; settings.delay = 0; render(); });
  };
  const open = async id => { await home(); await page.locator(`[data-id="${id}"]`).click(); };
  const start = async () => { await page.locator('#start').click(); await page.waitForTimeout(90); };
  const stageVisible = () => page.locator('#stage').isVisible();

  await test('All 18 home cards open the matching preview and start experience', async () => {
    const ids = await page.locator('[data-id]').evaluateAll(nodes => nodes.map(n => n.dataset.id));
    assert.equal(ids.length, 18);
    for (const id of ids) {
      await open(id);
      assert.equal(await page.evaluate(() => selected), id);
      assert.ok(await page.locator('h1').textContent());
      assert.ok(!(await page.locator('body').innerText()).includes('undefined'), id + ' has translated visible labels');
      await start();
      if (id === 'explore') {
        assert.ok(await page.locator('#exploreGrid').isVisible());
        assert.match(await page.locator('.explore-disclaimer').textContent(), /Fictional/);
        await page.locator('#exploreExit').click();
      } else {
        assert.ok(await stageVisible(), id);
        assert.equal(await page.evaluate(() => getComputedStyle(document.body).overflow), 'hidden');
        const painted = await page.evaluate(() => ctx.getImageData(5, 150, 1, 1).data[3]);
        assert.ok(painted > 0, id + ' painted canvas');
        await page.touchscreen.tap(150, 300);
        assert.equal(await page.locator('#reset').count(), 0);
        await page.keyboard.press('Escape');
        assert.equal(await stageVisible(), false);
        assert.notEqual(await page.evaluate(() => getComputedStyle(document.body).overflow), 'hidden');
      }
    }
  });

  await test('Three size screens contain all 28 exact bilingual species names and readable sizes; mixed and preferences persist', async () => {
    const expected = require('./fixtures/species-v9.json'), visited = [];
    assert.deepEqual(await page.evaluate(() => Arthropods.species.map(({ id, ja, en }) => ({ id, ja, en }))), expected);
    for (const [group, card, lo, hi] of [['small','bugs-small',16,20],['medium','bugs',28,42],['large','bugs-large',56,84]]) {
      await open(card);
      const catalogue = await page.evaluate(group => Arthropods.species.filter(p => p.group === group).map(({ id, en, ja }) => ({ id, en, ja })), group);
      assert.ok(catalogue.length > 0);
      assert.equal(await page.locator('[data-key^="bugType"] option').count(), catalogue.length + 2);
      for (const p of catalogue) {
        visited.push(p.id);
        assert.equal(await page.locator('[data-key^="bugType"] option[value="' + p.id + '"]').textContent(), p.en);
        await page.locator('[data-key^="bugType"]').selectOption(p.id);
        await start();
        assert.ok(await page.evaluate(({ id, group, lo, hi }) => state.entities.every(e => e.type === id && e.group === group && Arthropods.displayLength(e.type, e.group) >= lo && Arthropods.displayLength(e.type, e.group) <= hi && Number.isFinite(e.x) && Number.isFinite(e.y)), { id:p.id,group,lo,hi }));
        await page.keyboard.press('Escape');
      }
      await page.locator('#language').selectOption('ja');
      for (const p of catalogue) assert.equal(await page.locator('[data-key^="bugType"] option[value="' + p.id + '"]').textContent(), p.ja);
      await page.locator('#language').selectOption('en');
      await page.locator('[data-key^="bugType"]').selectOption('mixed');
      await start();
      assert.ok(await page.evaluate(group => state.entities.every(e => Arthropods.byId[e.type].group === group), group));
      await page.keyboard.press('Escape');
    }
    assert.equal(new Set(visited).size, 28);
    await open('bugs');
    await page.locator('[data-key^="bugType"]').selectOption('mixedAll');
    await page.locator('[data-key="count"]').selectOption('10');
    await page.locator('[data-key="bugScale"]').selectOption('1.6');
    await page.locator('[data-key="speed"]').selectOption('1.7');
    await page.locator('#language').selectOption('ja');
    await start();
    assert.equal(await page.evaluate(() => state.entities.length), 10);
    assert.ok(await page.evaluate(() => state.entities.every(e => e.size === 1.6)));
    await page.keyboard.press('Escape'); await page.reload(); await page.locator('[data-id="bugs"]').click();
    for (const [key, value] of Object.entries({ bugTypeMedium:'mixedAll', count:'10', bugScale:'1.6', speed:'1.7' })) assert.equal(await page.locator('[data-key="' + key + '"]').inputValue(), value);
    assert.equal(await page.locator('#language').inputValue(), 'ja');
    await page.evaluate(() => { lang='en'; settings={sound:0,vibrate:0}; save(); render(); });
  });

  await test('Settings opens Settings; localized controls, saved preferences and malformed storage recover', async () => {
    await home(); await page.locator('#settings').click();
    assert.equal(await page.locator('h1').textContent(), 'Settings');
    assert.equal(await page.locator('#start').count(), 0);
    await page.locator('[data-key="sound"]').selectOption('0');
    await page.locator('[data-key="vibrate"]').selectOption('0');
    await page.reload(); await page.locator('#settings').click();
    assert.equal(await page.locator('[data-key="sound"]').inputValue(), '0');
    await page.locator('#language').selectOption('ja');
    assert.equal(await page.locator('h1').textContent(), '設定');
    await page.evaluate(() => { localStorage.prefs = '{bad'; localStorage.lang = 'unsupported'; });
    await page.reload();
    assert.equal(await page.locator('[data-id]').count(), 18);
    await page.evaluate(() => { lang = 'en'; settings = { sound: 0, vibrate: 0 }; save(); render(); });
  });

  await test('Taps, fog/smudge swipes, bubble dragging, restart and tap-to-flee work', async () => {
    for (const id of ['broken', 'hole', 'bleed', 'green', 'pixels']) {
      await open(id); await start();
      const before = await page.evaluate(() => state.marks.length);
      await page.touchscreen.tap(180, 350);
      assert.ok(await page.evaluate(n => state.marks.length > n, before), id);
      await page.keyboard.press('Escape'); await start();
      assert.equal(await page.evaluate(() => state.marks.length), id === 'green' ? 2 : id === 'pixels' ? 25 : id === 'bleed' ? 1 : 0);
    }
    for (const id of ['fog', 'peel']) {
      await open(id); await start();
      await page.mouse.move(100, 300); await page.mouse.down();
      await page.mouse.move(280, 450, { steps: 14 }); await page.mouse.up();
      assert.ok(await page.evaluate(() => state.marks.some(m => m.x > 200 && m.y > 350)), id);
    }
    await open('bugs'); await start();
    await page.evaluate(() => { state.entities[0].x = 170; state.entities[0].y = 350; });
    await page.touchscreen.tap(150, 350);
    assert.ok(await page.evaluate(() => state.entities[0].alarm > 0));
  });

  await test('Two-second exit survives small finger jitter; ordinary taps/swipes do not exit', async () => {
    await open('bugs'); await start();
    await page.touchscreen.tap(150, 350); await page.waitForTimeout(2150);
    assert.ok(await stageVisible());
    await page.mouse.move(80, 300); await page.mouse.down(); await page.mouse.move(240, 320, { steps: 8 });
    await page.waitForTimeout(2150); assert.ok(await stageVisible()); await page.mouse.up();
    await page.evaluate(() => {
      window.exitTiming = {};
      stage.addEventListener('pointerdown', () => {
        exitTiming.begin = performance.now();
        setTimeout(() => { exitTiming.visibleAt1600 = stage.style.display === 'block'; }, 1600);
      }, { once: true });
      const observer = new MutationObserver(() => {
        if (stage.style.display === 'none') { exitTiming.elapsed = performance.now() - exitTiming.begin; observer.disconnect(); }
      });
      observer.observe(stage, { attributes: true, attributeFilter: ['style'] });
    });
    await page.mouse.move(170, 360); await page.mouse.down();
    await page.waitForTimeout(400); await page.mouse.move(172, 362);
    await page.waitForTimeout(1900); await page.mouse.up();
    const timing = await page.evaluate(() => exitTiming);
    assert.ok(timing.visibleAt1600, 'Must remain visible before two seconds');
    assert.ok(timing.elapsed >= 1990 && timing.elapsed < 2800, JSON.stringify(timing));
    assert.equal(await stageVisible(), false);
  });

  await test('Delayed starts wait five seconds; cancelled countdowns stay cancelled; Explore honors delay and long press', async () => {
    await open('broken'); await page.locator('[data-key="delay"]').selectOption('5'); await start();
    assert.ok(await page.locator('#countdown').isVisible());
    await page.waitForTimeout(4200); assert.equal(await page.evaluate(() => running), false);
    await page.waitForTimeout(900); assert.equal(await page.evaluate(() => running), true);
    await page.keyboard.press('Escape');
    await start(); await page.mouse.move(150, 300); await page.mouse.down();
    await page.waitForTimeout(2100); await page.mouse.up();
    await page.waitForTimeout(3200); assert.equal(await stageVisible(), false); assert.equal(await page.evaluate(() => running), false);
    await open('explore'); await page.locator('[data-key="delay"]').selectOption('5'); await start();
    assert.equal(await page.locator('#exploreGrid').count(), 0);
    await page.waitForTimeout(5100); assert.ok(await page.locator('#exploreGrid').isVisible());
    await page.mouse.move(170, 300); await page.mouse.down(); await page.waitForTimeout(2120); await page.mouse.up();
    assert.equal(await page.locator('#exploreGrid').count(), 0);
    assert.equal(await page.evaluate(() => selected), 'explore');
  });

  await test('Android back contract closes modal, feed subview, live effect and preview in order', async () => {
    await open('explore'); await start();
    await page.locator('[data-feed-view="search"]').first().click();
    await page.locator('[data-feed-action="create"]').first().click();
    assert.equal(await page.evaluate(() => handleAppBack()), true);
    assert.equal(await page.locator('dialog[open]').count(), 0);
    assert.equal(await page.evaluate(() => exploreSession.view), 'search');
    assert.equal(await page.evaluate(() => handleAppBack()), true);
    assert.equal(await page.evaluate(() => exploreSession.view), 'home');
    assert.equal(await page.evaluate(() => handleAppBack()), true);
    assert.equal(await page.evaluate(() => selected), 'explore');
    assert.equal(await page.evaluate(() => handleAppBack()), true);
    assert.equal(await page.evaluate(() => selected), null);
    assert.equal(await page.evaluate(() => handleAppBack()), false);
    await open('bleed'); await start();
    assert.equal(await page.evaluate(() => handleAppBack()), true);
    assert.equal(await stageVisible(), false);
    assert.equal(await page.evaluate(() => selected), 'bleed');
  });

  await test('Native share receives selected language; Web sharing has no dummy URL and localizes failures', async () => {
    await home();
    await page.evaluate(() => {
      window.AndroidHost={shareApp: language => { window.sharedLanguage=language; }};
      lang='ja'; render();
    });
    await page.locator('#share').click();
    assert.equal(await page.evaluate(() => sharedLanguage), 'ja');
    await page.evaluate(() => { delete window.AndroidHost; Object.defineProperty(navigator,'share',{configurable:true,value:async payload=>{window.sharedPayload=payload;throw Error('test');}}); });
    await page.locator('#share').click();
    assert.match(await page.locator('#shareStatus').textContent(), /共有できませんでした/);
    assert.ok(!JSON.stringify(await page.evaluate(() => sharedPayload)).includes('http'));
    await page.evaluate(() => { delete navigator.share; lang='en'; render(); });
  });

  await test('All seven fictional Explore themes, feed growth and language changes work', async () => {
    for (const theme of ['crypto', 'dolls', 'potato', 'hobbies', 'women', 'men', 'animals']) {
      await open('explore'); await page.locator('[data-key="exploreTheme"]').selectOption(theme); await start();
      assert.ok(await page.locator('#exploreGrid .explore-tile').count() >= 18);
      await page.locator('#language').selectOption('ja');
      assert.match(await page.locator('.explore-disclaimer').textContent(), /架空/);
      await page.locator('#language').selectOption('en');
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await page.waitForFunction(() => document.querySelectorAll('#exploreGrid .explore-tile').length > 18, null, { timeout: 5000 });
      assert.ok(await page.locator('#exploreGrid .explore-tile').count() > 18);
      await page.locator('#exploreExit').click();
    }
  });

  await test('Reduced motion freezes creatures but preserves tap and exit; hidden-tab handler pauses animation', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open('bugs'); await start();
    const positions = await page.evaluate(() => state.entities.map(e => [e.x, e.y, e.phase]));
    await page.waitForTimeout(400);
    assert.deepEqual(await page.evaluate(() => state.entities.map(e => [e.x, e.y, e.phase])), positions);
    assert.equal(await page.evaluate(() => raf), 0);
    assert.equal(await page.locator('#reset').count(), 0); await page.keyboard.press('Escape');
    await open('broken'); await start(); await page.touchscreen.tap(150, 350);
    assert.equal(await page.evaluate(() => state.marks.length), 1);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open('bugs'); await start();
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')); });
    const time = await page.evaluate(() => state.time);
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(() => state.time), time);
    assert.equal(await page.evaluate(() => raf), 0);
    await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
    await page.waitForTimeout(90); assert.ok(await page.evaluate(t => state.time > t && state.time - t < 200, time));
  });

  await test('Gait stops with planted feet, turning is bounded, edges re-enter, ants avoid overlap and cache is bounded', async () => {
    const report = await page.evaluate(() => {
      const e = Arthropods.create('spider', 1, 390, 844, 0); e.pause = 100; e.decision = 100; e.velocity = 0;
      const phase = e.phase; Arthropods.step([e], 16, 390, 844, 1);
      const planted = phase === e.phase;
      e.pause = 0; e.target = e.a + 2; const angle = e.a; Arthropods.step([e], 40, 390, 844, 1);
      const turn = Math.abs(Math.atan2(Math.sin(e.a - angle), Math.cos(e.a - angle)));
      e.x = 2000; Arthropods.step([e], 16, 390, 844, 1);
      const entered = e.x < 500 && e.wait > 0;
      const ants = Array.from({ length: 10 }, (_, i) => { const a = Arthropods.create('ant', 1, 390, 844, 0); a.x = 20 + i * 18; a.y = 420; a.a = a.target = 0; return a; });
      for (let i = 0; i < 300; i++) Arthropods.step(ants, 16, 390, 844, 1, true);
      const distances = ants.flatMap((a, i) => ants.slice(i + 1).map(b => Math.hypot(a.x - b.x, a.y - b.y)));
      const c = document.createElement('canvas'); c.width = c.height = 200; const g = c.getContext('2d');
      const silhouettes = Arthropods.species.map(p => { g.clearRect(0, 0, 200, 200); Arthropods.draw(g, { type: p.id, x: 100, y: 100, a: 0, phase: 1, size: 1 }, 40 / p.length); return c.toDataURL(); });
      return { planted, turn, entered, minAntDistance: Math.min(...distances), uniqueModels: new Set(silhouettes).size, cachedModels: Arthropods.cacheSize() };
    });
    assert.ok(report.planted); assert.ok(report.turn <= .113); assert.ok(report.entered);
    assert.ok(report.minAntDistance >= 4, JSON.stringify(report));
    assert.equal(report.uniqueModels, 28); assert.equal(report.cachedModels, 28);
    assert.ok(await page.evaluate(() => Arthropods.isReady() && Arthropods.frameCacheSize() <= 224));
  });

  await test('320px phone, tablet, desktop and DPR 2 layouts preserve controls and resize state', async () => {
    for (const size of [{ width: 320, height: 568 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
      await page.setViewportSize(size); await open('bugs');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await start();
      assert.equal(await page.evaluate(() => canvas.width), size.width * 2);
      const count = await page.evaluate(() => state.entities.length);
      await page.setViewportSize({ width: size.width + 1, height: size.height });
      assert.equal(await page.evaluate(() => state.entities.length), count);
      await page.keyboard.press('Escape');
    }
    await page.setViewportSize({ width: 390, height: 844 });
  });

  await test('Battery simulation reaches zero and restarting restores it', async () => {
    await open('battery'); await start();
    await page.evaluate(() => { state.time = 16000; });
    await page.waitForFunction(() => state.batteryLevel === 0, null, { timeout: 2000 });
    assert.equal(await page.evaluate(() => state.batteryLevel), 0);
    await page.keyboard.press('Escape'); await start(); await page.waitForTimeout(40);
    assert.equal(await page.evaluate(() => state.batteryLevel), 1);
  });

  await test('Ten millipedes render with bounded caching; desktop frame timings recorded', async () => {
    await open('bugs-large');
    await page.locator('[data-key^="bugType"]').selectOption('millipede');
    await page.locator('[data-key="count"]').selectOption('10');
    await start();
    performanceReport = await page.evaluate(async () => {
      const original = frame, durations = [], intervals = [];
      let previous = 0;
      frame = now => { const begin = performance.now(); original(now); durations.push(performance.now() - begin); if (previous) intervals.push(now - previous); previous = now; };
      await new Promise(resolve => setTimeout(resolve, 2500));
      frame = original;
      const sorted = durations.slice().sort((a, b) => a - b);
      return { sample: '10 photo-textured millipedes; desktop headless Edge, touch emulation, DPR 2', frames: durations.length, averageFps: 1000 * intervals.length / intervals.reduce((a, b) => a + b, 0), medianRenderMs: sorted[Math.floor(sorted.length * .5)], p95RenderMs: sorted[Math.floor(sorted.length * .95)], cacheEntries: Arthropods.cacheSize() };
    });
    assert.ok(performanceReport.frames > 0);
    assert.ok(performanceReport.cacheEntries <= 28);
    console.log('TIMINGS: ' + JSON.stringify(performanceReport));
  });

  await test('Photo sprites are transparent, reset button is absent, backgrounds and uploaded photos persist', async () => {
    await open('bugs'); await start();
    assert.equal(await page.locator('#reset').count(), 0);
    assert.ok(await page.evaluate(() => Arthropods.isReady()));
    await page.keyboard.press('Escape');
    await page.locator('[data-key="background"]').selectOption('screen'); await start();
    await page.evaluate(() => { state.entities=[]; backdrop(); });
    assert.equal(await page.evaluate(() => ctx.getImageData(5, 150, 1, 1).data[3]), 0);
    await page.keyboard.press('Escape');
    await page.locator('[data-key="background"]').selectOption('dark'); await start();
    await page.evaluate(() => { state.entities=[]; backdrop(); });
    assert.deepEqual(await page.evaluate(() => Array.from(ctx.getImageData(5, 150, 1, 1).data)), [22, 24, 25, 255]);
    await page.keyboard.press('Escape');
    await page.locator('#background-file').setInputFiles(path.join(output, 'before-spider.png'));
    await page.waitForFunction(() => cfg('background') === 'photo' && !!readPreference('backgroundImage', ''));
    await start(); await page.keyboard.press('Escape'); await page.reload();
    await page.locator('[data-id="bugs"]').click();
    assert.equal(await page.locator('[data-key="background"]').inputValue(), 'photo');
    await start(); await page.waitForFunction(() => backgroundImage?.complete);
    assert.ok(await page.evaluate(() => ctx.getImageData(5, 150, 1, 1).data[3] > 0));
    await page.keyboard.press('Escape'); await page.locator('[data-key="background"]').selectOption('light');
  });

  await test('Photographic glass previews load, taps place cracks/holes, and static effects stop redrawing', async () => {
    for (const id of ['broken', 'hole']) {
      await open(id);
      assert.ok(await page.evaluate(() => Glass.isReady()));
      assert.ok(await page.locator('#damage-specimen').isVisible());
      await start(); await page.touchscreen.tap(180, 350); await page.waitForTimeout(100);
      assert.equal(await page.evaluate(() => state.marks.length), 1);
      assert.equal(await page.evaluate(() => raf), 0);
      if (id === 'hole') assert.ok(await page.evaluate(() => {
        const p = ctx.getImageData(180 * dpr, 350 * dpr, 1, 1).data;
        return p[0] < 30 && p[1] < 30 && p[2] < 30 && p[3] > 240;
      }));
    }
  });

  await test('Requested display effects have real previews and visible initial state; battery starts at 1%; dry-water stains are removed', async () => {
    await home();
    assert.equal(await page.locator('[data-id="waterstain"]').count(), 0);
    for (const id of ['bleed','glitch','pixels','backlight','smudge','dust','battery']) {
      await open(id);
      assert.ok(await page.locator('#screen-specimen').isVisible());
      const button = await page.locator('#start').boundingBox();
      assert.ok(button.y >= 0 && button.y + button.height <= 844, id + ' launch button is immediately available');
      await start();
      if (id === 'bleed') {
        assert.ok(await page.evaluate(() => ScreenEffects.isReady('bleed') && state.marks.length === 1));
        const before = await page.evaluate(() => canvas.toDataURL()); await page.touchscreen.tap(130,300); await page.waitForTimeout(90);
        assert.notEqual(await page.evaluate(() => canvas.toDataURL()), before);
      }
      if (id === 'glitch') assert.ok(await page.evaluate(() => !!state.glitchSurface && state.bands.length === 5));
      if (id === 'pixels') {
        assert.equal(await page.evaluate(() => state.marks.length), 25);
        assert.equal(await page.evaluate(() => raf), 0);
      }
      if (id === 'backlight') {
        const contrast = await page.evaluate(() => {
          const edge=ctx.getImageData(2*dpr,Math.round(H*.19)*dpr,1,1).data;
          const center=ctx.getImageData(Math.round(W*.5)*dpr,Math.round(H*.5)*dpr,1,1).data;
          return edge[0]-center[0];
        });
        assert.ok(contrast > 10);
      }
      if (id === 'battery') assert.equal(await page.evaluate(() => state.batteryLevel), 1);
      await page.keyboard.press('Escape');
    }
  });

  await test('Fingerprint ridges can be added and wiped; protector dust is visible, tappable, and restartable', async () => {
    await open('smudge'); await start();
    assert.ok(await page.evaluate(() => ScreenEffects.isReady('smudge') && state.marks.length === 2));
    await page.touchscreen.tap(180,350);
    const alpha = await page.evaluate(() => state.marks.reduce((sum,m)=>sum+m.alpha,0));
    await page.mouse.move(90,350); await page.mouse.down(); await page.mouse.move(290,350,{steps:20}); await page.mouse.up();
    assert.ok(await page.evaluate(before => state.wipeCount > 0 && state.marks.reduce((sum,m)=>sum+m.alpha,0) < before,alpha));
    await open('dust'); await start();
    assert.equal(await page.evaluate(() => state.marks.length),20);
    const before = await page.evaluate(() => canvas.toDataURL());
    await page.touchscreen.tap(180,350); await page.waitForTimeout(70);
    assert.equal(await page.evaluate(() => state.marks.length),21);
    assert.notEqual(await page.evaluate(() => canvas.toDataURL()),before);
    await page.keyboard.press('Escape'); await start(); assert.equal(await page.evaluate(() => state.marks.length),20);
  });

  await test('Fictional photo posts open and close; all feed themes use the packaged image atlas', async () => {
    await open('explore'); await start();
    assert.match(await page.locator('.explore-note').textContent(), /Fictional/);
    assert.match(await page.locator('#exploreGrid .explore-photo image').first().getAttribute('href'), /assets\/(?:crypto|dolls|potato|hobbies|women|men|animals)-feed\.webp/);
    await page.locator('#exploreGrid .explore-tile').first().click();
    assert.ok(await page.locator('#explorePost').isVisible());
    assert.match(await page.locator('#explorePost').textContent(), /Fictional photo posts/);
    await page.locator('#closePost').click();
    assert.equal(await page.locator('#explorePost').isVisible(),false);
    await page.locator('#exploreExit').click();
  });

  await test('Reference LCD columns and dense failed-display rows render across the screen with reduced-motion stability', async () => {
    await open('bleed'); await start();
    const lcd=await page.evaluate(()=>{
      const y=Math.round(H*.6)*dpr,pixels=ctx.getImageData(0,y,Math.round(W*.5)*dpr,1).data;
      let colored=0;for(let i=0;i<pixels.length;i+=4)if(Math.max(...pixels.slice(i,i+3))-Math.min(...pixels.slice(i,i+3))>14)colored++;
      return {colored,columns:state.lcdColumns,band:state.marks[0].w/W,raf};
    });
    assert.ok(lcd.colored>60);assert.ok(lcd.columns>100);assert.ok(lcd.band>.4&&lcd.band<.5);assert.equal(lcd.raf,0);
    await page.emulateMedia({reducedMotion:'reduce'});
    await open('glitch');await start();
    const fault=await page.evaluate(()=>{
      const center=ctx.getImageData(Math.round(W*.5)*dpr,Math.round(H*.5)*dpr,1,1).data;
      const dark=ctx.getImageData(Math.round(W*.18)*dpr,Math.round(H*.5)*dpr,1,1).data;
      return {rows:state.glitchRows,bands:state.bands.length,contrast:center[0]+center[1]+center[2]-dark[0]-dark[1]-dark[2],raf};
    });
    assert.ok(fault.rows>1000);assert.equal(fault.bands,5);assert.ok(fault.contrast>15);assert.equal(fault.raf,0);
    const still=await page.evaluate(()=>canvas.toDataURL());await page.waitForTimeout(350);
    assert.equal(await page.evaluate(()=>canvas.toDataURL()),still);
    await page.keyboard.press('Escape');await page.emulateMedia({reducedMotion:'no-preference'});
  });

  await test('Battery caption uses the exact remaining-1-percent wording in both languages', async () => {
    await open('battery');await start();
    const rendered=await page.evaluate(()=>{
      const original=ctx.fillText,words=[];
      ctx.fillText=function(text,...args){words.push(text);return original.call(this,text,...args)};
      try{ScreenEffects.draw('battery',ctx,state,W,H,{lang:'ja',speed:1});ScreenEffects.draw('battery',ctx,state,W,H,{lang:'en',speed:1})}
      finally{ctx.fillText=original}
      return words;
    });
    assert.ok(rendered.includes('残り1%'));assert.ok(rendered.includes('Remaining 1%'));
    assert.ok(!rendered.some(word=>word.includes('の演出です')));
    await page.keyboard.press('Escape');
  });

  await test('Standalone spider is merged into Medium; hair replaces eyelashes and starts at one strand', async () => {
    await home();assert.equal(await page.locator('[data-id="spider"]').count(),0);assert.equal(await page.locator('[data-id="eyelash"]').count(),0);
    await open('bugs');await page.locator('[data-key^="bugType"]').selectOption('spider');await start();
    assert.ok(await page.evaluate(()=>state.entities.every(e=>e.type==='spider'&&e.group==='medium')));
    await open('hair');assert.equal(await page.locator('[data-key="hairCount"]').inputValue(),'1');await start();
    assert.equal(await page.evaluate(()=>state.hairs.length),1);
    assert.ok(await page.evaluate(()=>state.hairs[0].len>100));
    await page.touchscreen.tap(180,350);assert.equal(await page.evaluate(()=>state.hairs.length),2);
    await page.keyboard.press('Escape');await start();assert.equal(await page.evaluate(()=>state.hairs.length),1);
    await page.keyboard.press('Escape');await page.locator('[data-key="hairCount"]').selectOption('3');await start();
    assert.equal(await page.evaluate(()=>state.hairs.length),3);
    await page.keyboard.press('Escape');await page.reload();await page.locator('[data-id="hair"]').click();
    assert.equal(await page.locator('[data-key="hairCount"]').inputValue(),'3');
    await page.locator('[data-key="hairCount"]').selectOption('1');
  });

  await test('All seven themes have 32 unique portrait posts, a finite end, and 224 distinct decoded photographs', async () => {
    const decodedPhotos=new Set();
    for(const theme of ['crypto','dolls','potato','hobbies','women','men','animals']){
      await open('explore');await page.locator('[data-key="exploreTheme"]').selectOption(theme);
      assert.ok((await page.locator('.preview .feed-mini image').first().getAttribute('href')).endsWith(theme+'-feed.webp'));
      await start();
      for(let i=0;i<3&&(await page.locator('#exploreGrid .explore-tile').count())<32;i++){
        const count=await page.locator('#exploreGrid .explore-tile').count();await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
        await page.waitForFunction(previous=>document.querySelectorAll('#exploreGrid .explore-tile').length>previous,count,{timeout:5000});
      }
      const tiles=await page.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.postId,photo:n.dataset.photo,theme:n.dataset.theme,caption:n.dataset.caption,atlas:n.querySelector('image').getAttribute('href'),ratio:n.getBoundingClientRect().height/n.getBoundingClientRect().width,views:n.dataset.views})));
      assert.equal(tiles.length,32);assert.equal(new Set(tiles.map(t=>t.id)).size,32);assert.equal(new Set(tiles.map(t=>t.photo)).size,32);assert.equal(new Set(tiles.map(t=>t.caption)).size,32);
      assert.equal(tiles.filter(t=>t.atlas.endsWith(theme+'-snapshots.webp')).length,16);
      assert.ok(tiles.every(t=>t.theme===theme&&t.ratio>1.25&&t.ratio<1.4));
      assert.equal(await page.locator('#feedMore').count(),0);assert.ok(await page.locator('.feed-end').isVisible());
      await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));await page.waitForTimeout(100);assert.equal(await page.locator('#exploreGrid .explore-tile').count(),32);
      assert.equal(await page.locator('#exploreGrid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),3);
      for(const suffix of ['feed','snapshots']){
        const fingerprints=await page.evaluate(async ({theme,suffix})=>{
          const image=new Image();image.src='assets/'+theme+'-'+suffix+'.webp';await image.decode();
          if(Math.abs(image.naturalWidth/image.naturalHeight-.75)>.005)throw Error('Atlas is not 3:4: '+theme);
          const c=document.createElement('canvas');c.width=12;c.height=16;const g=c.getContext('2d');
          return Array.from({length:16},(_,i)=>{g.drawImage(image,i%4*image.width/4,Math.floor(i/4)*image.height/4,image.width/4,image.height/4,0,0,12,16);return c.toDataURL()});
        },{theme,suffix});assert.equal(new Set(fingerprints).size,16);fingerprints.forEach(p=>decodedPhotos.add(p));
      }
      await page.locator('#exploreGrid .explore-tile').nth(9).click();
      assert.equal(await page.locator('#explorePost image').getAttribute('href'),tiles[9].atlas);assert.equal(await page.locator('#explorePost p').first().textContent(),tiles[9].caption);
      assert.equal(await page.locator('#explorePost .post-views').getAttribute('data-views'),tiles[9].views);
      await page.locator('#closePost').click();await page.locator('#language').selectOption('ja');
      assert.equal(await page.locator('#exploreGrid .explore-tile').count(),32);assert.equal(new Set(await page.locator('#exploreGrid .tile-copy').allTextContents()).size,32);
      await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(output,'v6-explore-'+theme+'.png'),scale:'css'});
      await page.locator('#language').selectOption('en');await page.locator('#exploreExit').click();
    }
    assert.equal(decodedPhotos.size,224);
  });

  await test('Post view counts stay fixed across navigation, reload and Japanese/English formatting', async () => {
    await open('explore');await page.locator('[data-key="exploreTheme"]').selectOption('crypto');await start();
    const first=page.locator('#exploreGrid [data-post-id="crypto:0"]');
    assert.equal(await first.getAttribute('data-views'),'184000');
    assert.equal(await first.locator('.tile-views').textContent(),'◉ 184K');
    const before=await page.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>[n.dataset.postId,n.dataset.views]));
    await page.locator('#language').selectOption('ja');
    assert.equal(await first.locator('.tile-views').textContent(),'◉ 18.4万');
    assert.deepEqual(await page.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>[n.dataset.postId,n.dataset.views])),before);
    await page.locator('.feed-nav [data-feed-view="search"]').click();await page.locator('#feedQuery').fill('コインとマーケット');
    assert.equal(await page.locator('#exploreGrid .explore-tile').count(),1);assert.equal(await first.getAttribute('data-views'),'184000');
    await first.click();assert.equal(await page.locator('#explorePost .post-views').getAttribute('data-views'),'184000');
    await page.keyboard.press('Escape');assert.equal(await page.locator('#explorePost').isVisible(),false);
    assert.equal(await page.evaluate(()=>selected),'__explore_live');
    await page.reload();await page.locator('[data-id="explore"]').click();await start();
    assert.equal(await page.locator('#exploreGrid [data-post-id="crypto:0"]').getAttribute('data-views'),'184000');
    await page.locator('#language').selectOption('en');
  });

  await test('All five navigation buttons, both top actions, search/filter, keyboard entry and dialog dismissal work', async () => {
    await open('explore');await start();
    assert.equal(await page.locator('.feed-nav button').count(),5);
    assert.equal(await page.locator('.feed-nav button svg').count(),5);
    await page.locator('.feed-top-actions [data-feed-view="search"]').click();
    assert.ok(await page.locator('#feedQuery').isVisible());
    await page.locator('#feedQuery').fill('zzzzzz-no-post');assert.equal(await page.locator('#exploreGrid .explore-tile').count(),0);
    await page.locator('#feedQuery').press('Backspace');assert.equal(await page.evaluate(()=>selected),'__explore_live');
    await page.locator('#feedQuery').fill('');await page.locator('#feedThemeFilter').selectOption('potato');
    assert.ok(await page.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.every(n=>n.dataset.theme==='potato')));
    assert.equal(await page.locator('#feedResultCount').textContent(),'32 posts');
    await page.locator('.feed-nav [data-feed-action="create"]').click();assert.ok(await page.locator('#exploreComposer').isVisible());
    await page.locator('#postCaption').fill('A caption');await page.locator('#postCaption').press('Backspace');
    assert.equal(await page.locator('#postCaption').inputValue(),'A captio');
    assert.equal(await page.evaluate(()=>selected),'__explore_live');
    await page.keyboard.press('Escape');assert.equal(await page.locator('#exploreComposer').isVisible(),false);
    await page.locator('.feed-top-actions [data-feed-view="likes"]').click();assert.ok(await page.locator('.feed-empty').isVisible());
    await page.locator('.feed-nav [data-feed-view="profile"]').click();assert.ok(await page.locator('.feed-profile').isVisible());
    await page.locator('.feed-nav [data-feed-view="home"]').click();assert.equal(await page.locator('.feed-nav [aria-current="page"]').getAttribute('data-feed-view'),'home');
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:844});
      const boxes=await page.locator('.feed-nav button').evaluateAll(nodes=>nodes.map(n=>{const b=n.getBoundingClientRect();return {x:b.x,right:b.right,y:b.y,bottom:b.bottom,w:b.width,h:b.height}}));
      assert.ok(boxes.every(b=>b.x>=0&&b.right<=width&&b.y>=0&&b.bottom<=844&&b.w>=44&&b.h>=44));
    }
    await page.setViewportSize({width:390,height:844});
  });

  await test('Likes save to a working favorites screen, survive reload and can be removed', async () => {
    await open('explore');await page.locator('[data-key="exploreTheme"]').selectOption('animals');await start();
    const id=await page.locator('#exploreGrid .explore-tile').first().getAttribute('data-post-id');
    await page.locator('#exploreGrid .explore-tile').first().click();await page.locator('#likePost').click();
    assert.equal(await page.locator('#likePost').getAttribute('aria-pressed'),'true');
    await page.locator('#closePost').click();await page.locator('.feed-nav [data-feed-view="likes"]').click();
    assert.equal(await page.locator('#exploreGrid .explore-tile').count(),1);assert.equal(await page.locator('#exploreGrid .explore-tile').getAttribute('data-post-id'),id);
    await page.reload();await page.locator('[data-id="explore"]').click();await start();await page.locator('.feed-nav [data-feed-view="likes"]').click();
    assert.equal(await page.locator('#exploreGrid .explore-tile').getAttribute('data-post-id'),id);
    await page.locator('#exploreGrid .explore-tile').click();await page.locator('#likePost').click();assert.equal(await page.locator('#likePost').getAttribute('aria-pressed'),'false');
    await page.locator('#closePost').click();assert.equal(await page.locator('#exploreGrid .explore-tile').count(),0);
    assert.ok(await page.locator('.feed-empty').isVisible());
  });

  await test('Local photo creation, escaped captions and profile persistence work without network uploads', async () => {
    await open('explore');await start();await page.locator('.feed-nav [data-feed-action="create"]').click();
    const caption='<img src=x onerror=alert(1)> ローカルの写真';
    await page.locator('#postCaption').fill(caption);
    const png=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=160;c.height=200;const g=c.getContext('2d');g.fillStyle='#90887d';g.fillRect(0,0,160,200);g.fillStyle='#587968';g.fillRect(20,30,70,120);return c.toDataURL('image/png').split(',')[1]});
    await page.locator('#postImage').setInputFiles({name:'local-demo.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
    await page.locator('#postImagePreview').waitFor({state:'visible'});await page.locator('#saveFeedPost').click();
    assert.equal(await page.locator('#exploreComposer').isVisible(),false);assert.ok(await page.locator('.feed-profile').isVisible());
    assert.match(await page.locator('.explore-note').textContent(),/includes your local photos/);
    assert.equal(await page.locator('#exploreGrid .explore-tile').count(),1);
    assert.equal(await page.locator('#exploreGrid .tile-copy').textContent(),caption);
    assert.equal(await page.locator('#exploreGrid img').count(),1);
    assert.match(await page.locator('#exploreGrid img').getAttribute('src'),/^data:image\/jpeg;base64,/);
    const id=await page.locator('#exploreGrid .explore-tile').getAttribute('data-post-id');
    await page.reload();await page.locator('[data-id="explore"]').click();await start();await page.locator('.feed-nav [data-feed-view="profile"]').click();
    assert.equal(await page.locator('#exploreGrid .explore-tile').getAttribute('data-post-id'),id);
    await page.locator('#exploreGrid .explore-tile').click();assert.equal(await page.locator('#explorePost p').first().textContent(),caption);
    assert.match(await page.locator('#explorePost .post-fiction').textContent(),/your local photo/);
    await page.locator('#closePost').click();await page.locator('#language').selectOption('ja');
    assert.match(await page.locator('.feed-profile').textContent(),/自分の投稿: 1/);await page.locator('#language').selectOption('en');
  });

  await test('Failed local saves show errors and preserve the form; malformed feed storage recovers', async () => {
    await open('explore');await start();await page.locator('#exploreGrid .explore-tile').first().click();
    await page.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('Full','QuotaExceededError')}});
    await page.locator('#likePost').click();assert.equal(await page.locator('#likePost').getAttribute('aria-pressed'),'false');assert.match(await page.locator('#postSaveStatus').textContent(),/Could not save/);
    await page.locator('#closePost').click();await page.locator('.feed-nav [data-feed-action="create"]').click();
    await page.locator('#postCaption').fill('Keep this draft');
    await page.locator('#postImage').setInputFiles({name:'tiny.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aB1sAAAAASUVORK5CYII=','base64')});
    await page.locator('#postImagePreview').waitFor({state:'visible'});await page.locator('#saveFeedPost').click();
    assert.ok(await page.locator('#exploreComposer').isVisible());assert.equal(await page.locator('#postCaption').inputValue(),'Keep this draft');assert.match(await page.locator('#composerStatus').textContent(),/Could not save/);
    await page.reload();await page.evaluate(()=>localStorage.setItem('exploreData','broken json'));await page.reload();
    await page.locator('[data-id="explore"]').click();await start();await page.locator('.feed-nav [data-feed-view="profile"]').click();assert.equal(await page.locator('#exploreGrid .explore-tile').count(),1);
    await page.evaluate(()=>{for(const key of Object.keys(localStorage))if(key==='exploreData'||key.startsWith('explorePost:')||key.startsWith('exploreLike:'))localStorage.removeItem(key);exploreData=null});await page.locator('#exploreExit').click();
  });

  const reviewPng='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aB1sAAAAASUVORK5CYII=';
  const openFeedOn=async target=>{
    await target.goto('http://127.0.0.1:4174/');
    await target.locator('#language').selectOption('en');
    await target.locator('[data-id="explore"]').click();await target.locator('#start').click();
    await target.locator('#exploreGrid').waitFor();
  };
  const preparePostOn=async (target,caption)=>{
    await target.locator('.feed-nav [data-feed-action="create"]').click();
    await target.locator('#postCaption').fill(caption);
    await target.locator('#postImage').setInputFiles({name:'regression.png',mimeType:'image/png',buffer:Buffer.from(reviewPng,'base64')});
    await target.locator('#postImagePreview').waitFor({state:'visible'});
  };
  const makeReviewContext=async ()=>{
    const shared=await browser.newContext({viewport:{width:390,height:844}});
    shared.on('page',target=>{target.on('pageerror',error=>errors.push(error.message));target.on('request',req=>requests.push(req.url()))});
    return shared;
  };

  await test('Two tabs preserve legacy photos, independent posts and likes; storage updates do not erase a draft', async () => {
    const shared=await makeReviewContext();
    try{
      const a=await shared.newPage(),b=await shared.newPage();
      await a.goto('http://127.0.0.1:4174/');
      const legacy={posts:[{id:'local:legacy-1',image:'data:image/png;base64,'+reviewPng,caption:'Existing saved photo',theme:'crypto'}],likes:['crypto:0']};
      await a.evaluate(data=>localStorage.setItem('exploreData',JSON.stringify(data)),legacy);
      await openFeedOn(a);await openFeedOn(b);
      await b.locator('.feed-nav [data-feed-view="profile"]').click();
      assert.equal(await b.locator('#exploreGrid .explore-tile').count(),1);
      await preparePostOn(a,'From tab A');await a.locator('#saveFeedPost').click();
      await b.waitForFunction(()=>document.querySelectorAll('#exploreGrid .explore-tile').length===2);
      await b.locator('.feed-nav [data-feed-view="home"]').click();
      await b.locator('[data-post-id="crypto:1"]').click();await b.locator('#likePost').click();await b.locator('#closePost').click();
      await a.waitForFunction(()=>document.querySelector('.feed-profile')?.textContent.includes('Liked posts: 2'));
      await preparePostOn(a,'Draft survives another tab');
      await b.locator('[data-post-id="crypto:2"]').click();await b.locator('#likePost').click();await b.locator('#closePost').click();
      await a.waitForFunction(()=>document.querySelector('.feed-profile')?.textContent.includes('Liked posts: 3'));
      assert.ok(await a.locator('#exploreComposer').isVisible());
      assert.equal(await a.locator('#postCaption').inputValue(),'Draft survives another tab');
      assert.equal(await a.locator('#postImage').evaluate(input=>input.files.length),1);
      await a.locator('#closeComposer').click();
      await a.locator('.feed-nav [data-feed-view="likes"]').click();await a.locator('[data-post-id="crypto:0"]').click();await a.locator('#likePost').click();await a.locator('#closePost').click();
      await b.locator('.feed-nav [data-feed-view="profile"]').click();
      await b.waitForFunction(()=>document.querySelector('.feed-profile')?.textContent.includes('Liked posts: 2'));
      await preparePostOn(b,'From tab B');await b.locator('#saveFeedPost').click();
      for(const target of [a,b]){
        await openFeedOn(target);await target.locator('.feed-nav [data-feed-view="profile"]').click();
        assert.equal(await target.locator('#exploreGrid .explore-tile').count(),3);
        assert.deepEqual(new Set(await target.locator('#exploreGrid .tile-copy').allTextContents()),new Set(['Existing saved photo','From tab A','From tab B']));
        await target.locator('.feed-nav [data-feed-view="likes"]').click();
        assert.deepEqual(new Set(await target.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>n.dataset.postId))),new Set(['crypto:1','crypto:2']));
      }
      assert.deepEqual(await a.evaluate(()=>JSON.parse(localStorage.getItem('exploreData'))),legacy);
      persistenceReport.legacyAndLiveTabs={preservedLegacyPhotos:1,photosAfterReloadInEachTab:3,likesAfterReloadInEachTab:2,draftAndPhotoSelectionPreserved:true,legacyRecordUnchanged:true};
    }finally{await shared.close()}
  });

  await test('Concurrent posts and stale-tab likes preserve all records even when storage events are delayed', async () => {
    const shared=await makeReviewContext();
    await shared.addInitScript(()=>window.addEventListener('storage',event=>event.stopImmediatePropagation()));
    try{
      const a=await shared.newPage(),b=await shared.newPage();await openFeedOn(a);await openFeedOn(b);
      await Promise.all([preparePostOn(a,'Concurrent A'),preparePostOn(b,'Concurrent B')]);
      await Promise.all([a.locator('#saveFeedPost').click(),b.locator('#saveFeedPost').click()]);
      for(const target of [a,b]){
        await openFeedOn(target);await target.locator('.feed-nav [data-feed-view="profile"]').click();
        assert.equal(await target.locator('#exploreGrid .explore-tile').count(),2);
      }
      await preparePostOn(a,'Third photo');await a.locator('#saveFeedPost').click();
      await b.locator('.feed-nav [data-feed-view="home"]').click();
      await b.locator('[data-post-id="crypto:0"]').click();await b.locator('#likePost').click();await b.locator('#closePost').click();
      await a.locator('.feed-nav [data-feed-view="home"]').click();await a.locator('[data-post-id="crypto:1"]').click();
      await b.locator('[data-post-id="crypto:2"]').click();
      await Promise.all([a.locator('#likePost').click(),b.locator('#likePost').click()]);
      await a.locator('#closePost').click();await b.locator('#closePost').click();
      for(const target of [a,b]){
        await openFeedOn(target);await target.locator('.feed-nav [data-feed-view="profile"]').click();
        assert.equal(await target.locator('#exploreGrid .explore-tile').count(),3);
        await target.locator('.feed-nav [data-feed-view="likes"]').click();
        assert.deepEqual(new Set(await target.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>n.dataset.postId))),new Set(['crypto:0','crypto:1','crypto:2']));
      }
      persistenceReport.concurrentTabs={concurrentPhotosSaved:2,photosAfterStaleTabLike:3,distinctLikesAfterConcurrentWrites:3,storageEventsBlocked:true};
    }finally{await shared.close()}
  });

  await test('Backspace in selects and anywhere in the composer keeps the draft and chosen image; Escape still works', async () => {
    await open('explore');await start();await preparePostOn(page,'Keep this caption');
    await page.locator('#postTheme').selectOption('animals');
    for(const selector of ['#postTheme','#postImage','#closeComposer','#saveFeedPost']){
      await page.locator(selector).focus();await page.keyboard.press('Backspace');
      assert.ok(await page.locator('#exploreComposer').isVisible(),selector);
      assert.equal(await page.locator('#postCaption').inputValue(),'Keep this caption');
      assert.equal(await page.locator('#postTheme').inputValue(),'animals');
      assert.equal(await page.locator('#postImage').evaluate(input=>input.files.length),1);
      assert.equal(await page.evaluate(()=>selected),'__explore_live');
    }
    await page.keyboard.press('Escape');assert.equal(await page.locator('#exploreComposer').isVisible(),false);
    assert.equal(await page.evaluate(()=>selected),'__explore_live');
    await page.locator('.feed-nav [data-feed-view="search"]').click();await page.locator('#feedThemeFilter').focus();await page.keyboard.press('Backspace');
    assert.equal(await page.evaluate(()=>selected),'__explore_live');assert.ok(await page.locator('#feedQuery').isVisible());
    await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>selected),'explore');
    persistenceReport.backspace={composerStayedOpen:true,captionPreserved:true,selectedThemePreserved:true,chosenPhotoPreserved:true,searchSelectStayedInFeed:true,escapeDismissesDialogThenExits:true};
  });

  await test('Offline file opening keeps all screens and models available; no external runtime requests', async () => {
    const offline = await browser.newContext({ offline: true });
    const local = await offline.newPage();
    await local.goto(require('node:url').pathToFileURL(path.join(root, 'index.html')).href);
    assert.equal(await local.locator('[data-id]').count(), 18);
    await local.locator('[data-id="bugs"]').click(); await local.locator('#start').click();
    assert.equal(await local.evaluate(() => Arthropods.species.length), 28);
    for(const theme of ['crypto','dolls','potato','hobbies','women','men','animals'])for(const suffix of ['feed','snapshots']){
      const size=await local.evaluate(async ({theme,suffix})=>{const image=new Image();image.src='assets/'+theme+'-'+suffix+'.webp';await image.decode();return image.naturalWidth},{theme,suffix});
      assert.ok(size>=1000,theme+' opens offline');
    }
    await offline.close();
    assert.ok(requests.every(url => url.startsWith('http://127.0.0.1:4174/') || url.startsWith('blob:http://127.0.0.1:4174/') || url.startsWith('data:image/')));
  });

  // Repeatable visual evidence, with positions fixed only for screenshots.
  await page.evaluate(() => { settings = { type: 'spider', count: 3, sound: 0, vibrate: 0 }; lang = 'ja'; });
  await open('bugs'); await page.screenshot({ path: path.join(output, 'after-preview.png'), fullPage: true, scale: 'css' });
  for (const type of ['spider', 'centipede']) {
    await page.evaluate(type => { exit(); settings.type = type; render(); start(); state.entities.forEach((e, i) => { e.x = 90 + i * 100; e.y = 240 + i * 140; e.a = e.target = .3; e.wait = 0; }); }, type);
    await page.waitForTimeout(350); await page.screenshot({ path: path.join(output, 'after-' + type + '.png'), scale: 'css' });
  }
  for (const id of ['broken', 'hole']) {
    await open(id);
    await page.screenshot({ path: path.join(output, 'after-' + id + '-preview.png'), fullPage: true, scale: 'css' });
    await start(); await page.touchscreen.tap(195, 350); await page.waitForTimeout(120);
    await page.screenshot({ path: path.join(output, 'after-' + id + '.png'), scale: 'css' });
  }
  for (const id of ['bleed','glitch','hair','pixels','backlight','battery','smudge','dust','bugs-small','bugs','bugs-large','explore']) {
    await page.evaluate(() => { settings={sound:0,vibrate:0,count:5}; lang='ja'; });
    await open(id); await start(); await page.waitForTimeout(200);
    await page.screenshot({path:path.join(output,'v4-'+id+'.png'),scale:'css'});
    if(id==='explore')await page.locator('#exploreExit').click();
  }
  await home(); await page.screenshot({path:path.join(output,'v4-home.png'),fullPage:true,scale:'css'});
  await page.setViewportSize({ width: 1200, height: 1420 });
  await page.evaluate(() => {
    exit(); document.body.innerHTML = '<canvas id="gallery"></canvas>';
    const c = document.getElementById('gallery'); c.width = 1200; c.height = 1420;
    const g = c.getContext('2d'); g.fillStyle = '#eeeae3'; g.fillRect(0, 0, 1200, 1420);
    Arthropods.species.forEach((p, i) => {
      const x = 150 + i % 4 * 300, y = 120 + Math.floor(i / 4) * 200;
      Arthropods.draw(g, { type: p.id, x, y, a: 0, phase: 1.2, size: 1, group:p.group }, 48 / Arthropods.displayLength(p.id,p.group));
      g.textAlign = 'center'; g.fillStyle = '#27302d'; g.font = '15px system-ui'; g.fillText(p.en, x, y + 64);
      g.fillStyle = '#606963'; g.font = '12px system-ui'; g.fillText(p.ja + ' · ' + p.group + ' · ' + Math.round(Arthropods.displayLength(p.id,p.group)) + ' CSS px', x, y + 84);
    });
  });
  await page.screenshot({ path: path.join(output, 'anatomy-gallery.png'), scale: 'css' });
  assert.deepEqual(errors, [], 'Browser exceptions');
  const report = { browser: await browser.version(), viewport: '390×844, DPR 2; 320×568, 768×1024, 1440×900', results, performance: performanceReport, browserErrors: errors, note: 'Desktop headless browser with touch emulation; no Android APK/AAB or physical-device validation.' };
  fs.writeFileSync(path.join(output, 'browser-results.json'), JSON.stringify(report, null, 2) + '\n');
  fs.writeFileSync(path.join(output, 'persistence-results.json'), JSON.stringify(persistenceReport, null, 2) + '\n');
  console.log('PASS: ' + results.length + ' browser checks, no browser exceptions');
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { if (browser) await browser.close(); if (server) server.kill(); });
