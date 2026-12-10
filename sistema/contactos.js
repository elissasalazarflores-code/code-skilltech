const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
(async()=>{
 const dir=process.argv[2], out=process.argv[3], w=+(process.argv[4]||380);
 const fl=fs.readdirSync(dir).filter(f=>f.endsWith('.png')).sort();
 const cards=fl.map(f=>`<figure><img src="${f}"><figcaption>${f}</figcaption></figure>`).join('');
 const tmp=path.join(dir,'_contactos.html');
 fs.writeFileSync(tmp,`<meta charset="utf-8"><style>body{margin:0;background:#303030;font:12px monospace;color:#ddd;
   display:flex;flex-wrap:wrap;gap:14px;padding:14px;align-items:flex-start}
   figure{margin:0}img{width:${w}px;display:block;background:#000}
   figcaption{padding:6px 2px}</style>${cards}`);
 const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:w*4+80,height:1200},deviceScaleFactor:1});
 await p.goto('file://'+path.resolve(tmp));
 await p.waitForTimeout(600);
 await p.screenshot({path:out,fullPage:true});
 await b.close(); fs.unlinkSync(tmp);
})();
