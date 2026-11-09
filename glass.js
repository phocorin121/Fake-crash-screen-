/* Original generated glass textures; see assets/GENERATION_PROMPTS.md. */
(() => {
  'use strict';
  const atlas = new Image();
  let loaded = false;
  const ready = new Promise(resolve => {
    atlas.onload = () => { loaded = true; resolve(true); window.dispatchEvent(new Event('glassready')); };
    atlas.onerror = () => { resolve(false); window.dispatchEvent(new Event('glassready')); };
  });
  atlas.src = 'assets/glass-damage.webp';
  function draw(c, x, y, extent, hole = false, angle = 0) {
    if (!loaded) return;
    const cell = atlas.naturalHeight;
    c.save(); c.translate(x, y); c.rotate(angle);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(atlas, hole ? cell : 0, 0, cell, cell, -extent / 2, -extent / 2, extent, extent);
    c.restore();
  }
  function preview(canvas, hole = false, compact = false) {
    const width = canvas.clientWidth || 350, height = compact ? 95 : 220, ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio; canvas.height = height * ratio;
    const c = canvas.getContext('2d'); c.scale(ratio, ratio);
    c.fillStyle = '#f5f4f0'; c.fillRect(0, 0, width, height);
    draw(c, width / 2, height / 2, hole ? height * 1.45 : width * 1.15, hole, -.15);
  }
  window.Glass = { ready, isReady: () => loaded, draw, preview };
})();
