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
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.html')).filter(f=>!only||f.includes(only)).sort();
  const browser = await chromium.launch({args:['--no-sandbox']});
  for (const f of files) {
    const page = await browser.newPage({viewport:{width:1400,height:1800}, deviceScaleFactor:1});
    const errs=[]; page.on('pageerror',e=>errs.push(e.message));
    let html = fs.readFileSync(path.join(dir,f),'utf8')
      .replace(/<!--LOGO-BLANCO-->/g, LB).replace(/<!--LOGO-COLOR-->/g, LC);
    await page.goto('file://'+path.resolve(dir,f));                 // fija la base para el CSS
    await page.setContent(html, {waitUntil:'load'});
    await page.addStyleTag({path:'sistema/sistema.css'});
    await page.addScriptTag({path:'sistema/recursos.js'});
    await page.evaluate(()=>{ if (window.montar) window.montar(); });
    await page.waitForFunction(()=>document.fonts.ready.then(()=>true));
    await page.waitForTimeout(220);
    const el = await page.$('.arte');
    const box = await el.boundingBox();
    await el.screenshot({path: path.join(out, f.replace('.html','.png'))});
    console.log(`${f.padEnd(32)} ${Math.round(box.width)}×${Math.round(box.height)}` + (errs.length?`  ⚠ ${errs[0]}`:''));
    await page.close();
  }
  await browser.close();
})();
