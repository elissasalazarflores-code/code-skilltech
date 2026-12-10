/* Renderiza los objetos 3D de la marca por raymarching (WebGL2 + SwiftShader). */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const FRAG = fs.readFileSync(path.join(__dirname,'shader.frag'),'utf8');
const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;

async function render(page, {w,h,modo,luz,tinte,rot,muestras,salida}) {
  const png = await page.evaluate(async ([FRAG,VERT,o]) => {
    const c = document.createElement('canvas');
    c.width=o.w; c.height=o.h;
    const gl = c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,
                                     preserveDrawingBuffer:true});
    const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);
      if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));return x};
    const pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));
    gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(pr,'a');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const U=n=>gl.getUniformLocation(pr,n);
    gl.uniform2f(U('uRes'),o.w,o.h);
    gl.uniform1i(U('uModo'),o.modo);
    gl.uniform3f(U('uLuz'),...o.luz);
    gl.uniform3f(U('uTinte'),...o.tinte);
    gl.uniform1f(U('uRot'),o.rot);
    gl.uniform1i(U('uMuestras'),o.muestras);
    gl.viewport(0,0,o.w,o.h);
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES,0,3);
    const err=gl.getError(); if(err) throw new Error('GL error '+err);
    return c.toDataURL('image/png');
  }, [FRAG,VERT,{w,h,modo,luz,tinte,rot,muestras}]);
  fs.mkdirSync(path.dirname(salida),{recursive:true});
  fs.writeFileSync(salida, Buffer.from(png.split(',')[1],'base64'));
  return salida;
}

(async()=>{
  const b=await chromium.launch({args:['--no-sandbox','--use-gl=swiftshader',
    '--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:64,height:64}});
  await p.goto('about:blank');
  const trabajos=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
  for(const t of trabajos){
    const t0=Date.now();
    await render(p,t);
    console.log(`${path.basename(t.salida).padEnd(34)} ${t.w}×${t.h}  ${((Date.now()-t0)/1000).toFixed(1)}s`);
  }
  await b.close();
})().catch(e=>{console.error('FALLO:',e.message);process.exit(1)});
