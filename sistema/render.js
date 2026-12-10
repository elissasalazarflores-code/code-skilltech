const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const svg = (f, cls) => fs.readFileSync(f,'utf8')
  .replace(/<\?xml[^>]*\?>/,'').trim().replace('<svg ', `<svg class="${cls}" `);

(async () => {
  const dir = process.argv[2] || 'piezas/semana-01';
  const out = process.argv[3] || 'salidas/semana-01';
  const only = process.argv[4];
  fs.mkdirSync(out, {recursive:true});
  const LB = svg('marca/logo/skilltech-sin-slogan-blanco.svg','logo');
  const LC = svg('marca/logo/skilltech-sin-slogan-color.svg','logo');
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.html') && !f.startsWith('_'))
                  .filter(f=>!only||f.includes(only)).sort();
  const browser = await chromium.launch({args:['--no-sandbox','--force-color-profile=srgb',
    '--font-render-hinting=none']});
  for (const f of files) {
    // se escribe un temporal en la misma carpeta para que las rutas relativas funcionen
    const tmp = path.join(dir, '_r_'+f);
    fs.writeFileSync(tmp, fs.readFileSync(path.join(dir,f),'utf8')
      .replace(/<!--LOGO-BLANCO-->/g, LB).replace(/<!--LOGO-COLOR-->/g, LC));
    const page = await browser.newPage({viewport:{width:1400,height:1800}, deviceScaleFactor:1});
    const errs=[]; page.on('pageerror',e=>errs.push(e.message));
    await page.goto('file://'+path.resolve(tmp), {waitUntil:'load'});
    await page.evaluate(()=>{ if (window.montar) window.montar(); });
    await page.evaluate(()=>Promise.all([...document.images]
      .filter(i=>!i.complete).map(i=>new Promise(r=>{i.onload=i.onerror=r}))));
    await page.waitForFunction(()=>document.fonts.ready.then(()=>true));
    await page.waitForTimeout(320);
    const el = await page.$('.arte');
    const box = await el.boundingBox();
    await el.screenshot({path: path.join(out, f.replace('.html','.png'))});
    console.log(`${f.padEnd(32)} ${Math.round(box.width)}×${Math.round(box.height)}` + (errs.length?`  ⚠ ${errs[0]}`:''));
    await page.close(); fs.unlinkSync(tmp);
  }
  await browser.close();
})();
