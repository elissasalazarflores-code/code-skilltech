/* ============================================================
   SkillTech · Recursos gráficos generativos
   Trama facetada, ilustración técnica lineal y X de LabXperience
   ============================================================ */
const SVGNS='http://www.w3.org/2000/svg';

/* ruido determinista: misma semilla = misma trama siempre */
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const lerp=(a,b,t)=>a+(b-a)*t;
function mezcla(c1,c2,t){
  const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
  const [r1,g1,b1]=h(c1),[r2,g2,b2]=h(c2);
  return `rgb(${Math.round(lerp(r1,r2,t))},${Math.round(lerp(g1,g2,t))},${Math.round(lerp(b1,b2,t))})`;
}

/* ---------- TRAMA FACETADA ----------------------------------
   Malla triangular con vértices desplazados. Cada faceta recibe
   luz según su orientación respecto a un foco, de modo que el
   relieve se lee tono sobre tono sin romper el rojo plano.      */
function facetas(opt){
  const {w,h,cols=7,rows=9,seed=7,luz=[0.14,0.10],
         base='#CB151D',hondo='#8E0E14',alto='#E8343B',
         fuerza=1,ancla=[1,0],reja=.30,radio=.80}=opt;
  const r=rng(seed), id='m'+Math.floor(Math.random()*1e9);
  const P=[];
  for(let j=0;j<=rows;j++){P.push([]);for(let i=0;i<=cols;i++){
    const bx=(i/cols)*w, by=(j/rows)*h, borde=(i===0||i===cols||j===0||j===rows);
    P[j].push([bx+(borde?0:(r()-.5)*w/cols*.78), by+(borde?0:(r()-.5)*h/rows*.78)]);
  }}
  let tri='';
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=P[j][i],b=P[j][i+1],c=P[j+1][i+1],d=P[j+1][i];
    for(const t of [[a,b,c],[a,c,d]]){
      const cx=(t[0][0]+t[1][0]+t[2][0])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3;
      // pseudo-normal de la faceta -> inclinación
      const nx=(t[1][1]-t[0][1])*(t[2][0]-t[0][0])-(t[1][0]-t[0][0])*(t[2][1]-t[0][1]);
      const incl=Math.max(-1,Math.min(1,nx/((w/cols)*(h/rows)*1.9)));
      const dist=Math.hypot(cx/w-luz[0],cy/h-luz[1]);
      let k=.52 - dist*.62 + incl*.30 + (r()-.5)*.14;      // 0 sombra · 1 luz
      k=Math.max(0,Math.min(1,.5+(k-.5)*fuerza));
      const col = k>=.5 ? mezcla(base,alto,(k-.5)*2*.9) : mezcla(hondo,base,k*2);
      tri+=`<polygon points="${t.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${col}"/>`;
    }
  }
  /* la trama nace en el ancla y se disuelve en el rojo plano, sin costura */
  const R=Math.hypot(w,h)*radio;
  const grad = `<radialGradient id="g${id}" gradientUnits="userSpaceOnUse"
         cx="${ancla[0]*w}" cy="${ancla[1]*h}" r="${R}">
         <stop offset="0"   stop-color="#fff" stop-opacity="1"/>
         <stop offset=".34" stop-color="#fff" stop-opacity=".92"/>
         <stop offset=".66" stop-color="#fff" stop-opacity=".46"/>
         <stop offset="1"   stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  return `<svg class="facetas" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"
     xmlns="${SVGNS}"><defs>${grad}
     <mask id="k${id}"><rect width="${w}" height="${h}" fill="url(#g${id})"/></mask></defs>
     <g mask="url(#k${id})">${tri}</g>
     <g mask="url(#k${id})" opacity="${reja}" fill="none" stroke="#fff" stroke-width=".7">
       ${tri.replace(/fill="[^"]*"/g,'')}</g></svg>`;
}

/* ---------- DIAGRAMA ESCALERA (lógica del PLC) ---------- */
function escalera(){return `
<svg viewBox="0 0 760 300" xmlns="${SVGNS}" fill="none" stroke="#fff"
     stroke-width="5" stroke-linecap="square" style="width:100%;height:auto">
  <!-- rieles -->
  <path d="M34 26V274M726 26V274"/>
  <!-- peldaño -->
  <path d="M34 150h132M226 150h132M418 150h138M604 150h122"/>
  <!-- contacto A (normalmente abierto) -->
  <path d="M166 108v84M226 108v84"/>
  <!-- contacto B -->
  <path d="M358 108v84M418 108v84"/>
  <!-- bobina de salida C -->
  <path d="M556 112a46 46 0 0 0 0 76M604 112a46 46 0 0 1 0 76"/>
  <g font-family="IBM Plex Sans" font-size="42" font-weight="600" fill="#fff" stroke="none"
     text-anchor="middle">
    <text x="196" y="86">A</text><text x="388" y="86">B</text><text x="580" y="86">C</text>
  </g>
  <g font-family="IBM Plex Sans" font-size="26" font-weight="500" fill="#fff" stroke="none"
     opacity=".72" text-anchor="middle">
    <text x="196" y="236">entrada</text><text x="388" y="236">entrada</text>
    <text x="580" y="236">salida</text>
  </g>
</svg>`}

/* Cuerpo con degradado y luz de borde: el equipo deja de ser mancha plana
   y queda iluminado por la misma clave que la escena. */
function cuerpoDefs(id){return `<defs>
  <linearGradient id="${id}" x1="0" y1="0" x2=".82" y2="1">
    <stop offset="0"   stop-color="#4C4C58"/>
    <stop offset=".30" stop-color="#232329"/>
    <stop offset=".70" stop-color="#101014"/>
    <stop offset="1"   stop-color="#050507"/></linearGradient>
  <filter id="h${id}" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="6"/></filter></defs>`}
function conBorde(id,masas){return `
  <g transform="translate(-4,-5)" filter="url(#h${id})" fill="none" stroke="#FFB3B3"
     stroke-width="9" opacity=".50" stroke-linejoin="round">${masas}</g>
  <g fill="url(#${id})" stroke="rgba(255,255,255,.10)" stroke-width="1.5"
     stroke-linejoin="round">${masas}</g>`}

/* ---------- ENTRENADOR DE AUTOMATIZACIÓN ---------- */
function entrenador(){
  const masas=`<path d="M52 44h36v452H52zM792 44h36v452h-36z"/>
    <path d="M52 44h776v30H52z"/>
    <path d="M96 86h688v378H96z"/>
    <circle cx="70" cy="536" r="38"/><circle cx="810" cy="536" r="38"/>`;
  return `<svg viewBox="-20 -20 900 640" xmlns="${SVGNS}" style="width:100%;height:auto"
     stroke-linejoin="round" stroke-linecap="round">
  ${cuerpoDefs('cuE')}
  ${conBorde('cuE',masas)}
  <g fill="none" stroke="#fff" stroke-width="5">
    <path d="M96 86h688v378H96z"/>
    <circle cx="70" cy="536" r="17"/><circle cx="810" cy="536" r="17"/>
    <path d="M128 118h168v266H128z"/>
    <path d="M128 162h168M128 340h168"/>
    <g stroke-width="4"><path d="M156 118v44M184 118v44M212 118v44M240 118v44M268 118v44
                                 M156 340v44M184 340v44M212 340v44M240 340v44M268 340v44"/></g>
    <g stroke-width="7" stroke-linecap="round">
      <path d="M152 196h20M152 226h20M152 256h20M152 286h20M152 316h20"/></g>
    <path d="M332 118h252v158H332z"/>
    <path d="M356 240l54-50 46 34 50-66 42 32" stroke-width="4"/>
    <path d="M332 310h252v74H332z"/>
    <g stroke-width="4"><path d="M368 310v74M404 310v74M440 310v74M476 310v74M512 310v74M548 310v74"/></g>
    <circle cx="662" cy="152" r="28"/><circle cx="738" cy="152" r="28"/>
    <circle cx="700" cy="268" r="48"/><circle cx="700" cy="268" r="30"/>
    <path d="M636 350h128" stroke-width="4"/>
  </g>
  <g fill="#fff"><circle cx="662" cy="152" r="12"/></g>
</svg>`}

/* ---------- SIMULACIÓN Y REALIDAD VIRTUAL ---------- */
function visorRV(){
  const masas=`<path d="M40 40h470v326H40z"/>
    <path d="M232 366h86v54h-86zM158 420h234v30H158z"/>
    <path d="M580 206h232a36 36 0 0 1 36 36v112a36 36 0 0 1-36 36h-68l-38-38h-20l-38 38h-68a36 36 0 0 1-36-36V242a36 36 0 0 1 36-36z"/>`;
  return `<svg viewBox="-20 -20 900 500" xmlns="${SVGNS}" style="width:100%;height:auto"
     stroke-linejoin="round" stroke-linecap="round">
  ${cuerpoDefs('cuV')}
  ${conBorde('cuV',masas)}
  <g fill="none" stroke="#fff" stroke-width="5">
    <path d="M40 40h470v326H40z"/><path d="M40 100h470"/>
    <path d="M92 310h110v-80h112v-66h122"/>
    <path d="M92 310v-46M202 230v-36M314 164v-40"/>
    <circle cx="92" cy="246" r="18"/><circle cx="202" cy="176" r="18"/><circle cx="314" cy="106" r="18"/>
    <path d="M370 310h110M370 272h76M370 234h94" opacity=".7" stroke-width="4"/>
    <path d="M614 258h76v66h-76zM706 258h76v66h-76z"/>
    <path d="M580 238l-44-26M848 238l40-26" stroke-width="4" opacity=".7"/>
  </g>
  <g fill="#fff"><circle cx="74" cy="70" r="9"/><circle cx="106" cy="70" r="9"/><circle cx="138" cy="70" r="9"/></g>
</svg>`}

/* ---------- X DE LABXPERIENCE ---------- */
function equisLabX(opt={}){
  const {t=34, aOver=true, c1='#CB151D', c2='#8E0E14', borde='none'}=opt;
  const A=`0,0 ${t},0 100,100 ${100-t},100`;          // ↘
  const B=`100,0 ${100-t},0 0,100 ${t},100`;          // ↙
  const o=(p,f)=>`<polygon points="${p}" fill="${f}" stroke="${borde}" stroke-width=".6"/>`;
  return `<svg viewBox="0 0 100 100" xmlns="${SVGNS}" preserveAspectRatio="none"
    style="width:100%;height:100%;display:block">
    ${aOver? o(B,c2)+o(A,c1) : o(A,c2)+o(B,c1)}</svg>`;
}

/* ---------- utilidades de montaje ---------- */
function pon(sel,html){document.querySelector(sel).insertAdjacentHTML('afterbegin',html)}
