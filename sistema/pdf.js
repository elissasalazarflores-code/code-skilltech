const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
(async()=>{
 const dir=process.argv[2], patron=process.argv[3], out=process.argv[4];
 const fl=fs.readdirSync(dir).filter(f=>f.startsWith(patron)&&f.endsWith('.png')).sort();
 if(!fl.length){console.error('sin láminas');process.exit(1)}
 const W=1080/96, H=1350/96;   // px -> pulgadas a 96 dpi
 const tmp=path.join(dir,'_pdf.html');
 fs.writeFileSync(tmp,`<meta charset="utf-8"><style>
   @page{size:${W}in ${H}in;margin:0}
   html,body{margin:0;padding:0}
   img{display:block;width:${W}in;height:${H}in;page-break-after:always}
   img:last-child{page-break-after:auto}</style>`+
   fl.map(f=>`<img src="${f}">`).join(''));
 const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage();
 await p.goto('file://'+path.resolve(tmp));
 await p.waitForTimeout(700);
 await p.pdf({path:out, width:`${W}in`, height:`${H}in`, printBackground:true, margin:{top:0,right:0,bottom:0,left:0}});
 await b.close(); fs.unlinkSync(tmp);
 console.log(`${out}  ${fl.length} páginas  ${fl.join(', ')}`);
})();
