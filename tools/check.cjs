const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  new vm.Script(match[1], { filename: 'index.html inline script' });
}
for (const file of ['arthropods.js', 'glass.js', 'screen-effects.js', 'explore.js', 'secret-message.js', 'tools/serve.cjs', 'tools/check.cjs', 'tests/browser-smoke.cjs', 'tests/endless-light.cjs', 'tests/secret-message.cjs', 'tests/secret-pair.cjs', 'tests/qa-regressions.cjs']) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  new vm.Script(source, { filename: file });
  if (source.split('\n').some(line => /[\t ]+$/.test(line))) throw Error('Trailing whitespace: ' + file);
  if (!source.endsWith('\n')) throw Error('Missing final newline: ' + file);
}
console.log('PASS: JavaScript syntax and whitespace checks');
