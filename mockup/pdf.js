/* Convierte el deck a PDF apaisado, una diapositiva por página.
   uso: node mockup/pdf.js                                        */
const {chromium} = require('playwright');
const path = require('path');

(async () => {
  const raiz = path.dirname(__dirname);
  const html = path.join(raiz, 'mockup', 'SkillTech-semana-01-presentacion.html');
  const sal  = path.join(raiz, 'mockup', 'SkillTech-semana-01-presentacion.pdf');

  const nav = await chromium.launch({args: ['--no-sandbox', '--force-color-profile=srgb',
                                            '--font-render-hinting=none']});
  const pag = await nav.newPage({viewport: {width: 1600, height: 900}});
  await pag.goto('file://' + html);
  await pag.waitForTimeout(1500);
  // en papel se ven todas, no solo la activa
  await pag.emulateMedia({media: 'print'});
  await pag.pdf({path: sal, width: '1600px', height: '900px', printBackground: true,
                 margin: {top: 0, right: 0, bottom: 0, left: 0}, pageRanges: '1-11'});
  await nav.close();
  console.log(path.relative(raiz, sal));
})();
