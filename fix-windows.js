const fs = require('fs');
const path = require('path');

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (let f of fs.readdirSync(dir)) {
    let p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.mjs') || p.endsWith('.js')) {
      let c = fs.readFileSync(p, 'utf8');
      if (c.includes('.wasm?module')) {
        console.log(`Fixing WASM import in ${p}`);
        fs.writeFileSync(p, c.replace(/\.wasm\?module/g, '.wasm'), 'utf8');
      }
    }
  }
}

console.log('Running Windows build fix for Cloudflare...');
walk('.open-next');
console.log('Windows build fix complete.');
