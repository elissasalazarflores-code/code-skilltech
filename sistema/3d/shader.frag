#version 300 es
precision highp float;
out vec4 fragColor;

uniform vec2  uRes;
uniform float uTime;
uniform int   uModo;      // 0 cristal · 1 engrane · 2 cápsulas y esferas · 3 equis
uniform vec3  uLuz;       // dirección de la luz clave
uniform vec3  uTinte;     // absorción del vidrio
uniform float uRot;
uniform int   uMuestras;

#define MAXD 42.0
#define EPS  0.0007

mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}

/* ---------- primitivas ---------- */
float sdSphere(vec3 p,float r){return length(p)-r;}
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdTorus(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
float sdCapsule(vec3 p,vec3 a,vec3 b,float r){
  vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdCyl(vec3 p,float h,float r){
  vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);
  return min(max(d.x,d.y),0.)+length(max(d,0.));}

/* ---------- gema facetada: la trama de la marca llevada a volumen ----------
   Tallado real: mesa, corona, cintura y pabellón, con facetas repetidas
   en polar a 8 y a 16 caras.                                            */
float sdCristal(vec3 p,float r){
  float a=atan(p.z,p.x);
  float k=6.2831853/8.0;
  float rad1=length(p.xz)*cos(mod(a+k*.5,k)-k*.5);   // radio plegado, facetas pares
  float rad2=length(p.xz)*cos(mod(a,k)-k*.5);        // facetas intercaladas
  float d=-1e9;
  d=max(d, p.y - r*0.34);                                        // mesa
  d=max(d, dot(vec2(rad1, p.y), vec2(0.745,0.667)) - r*0.735);   // corona
  d=max(d, dot(vec2(rad2, p.y), vec2(0.835,0.550)) - r*0.790);   // corona intercalada
  d=max(d, rad1 - r*0.955);                                      // cintura
  d=max(d, rad2 - r*0.985);
  d=max(d, dot(vec2(rad1,-p.y), vec2(0.520,0.854)) - r*0.760);   // pabellón
  d=max(d, dot(vec2(rad2,-p.y), vec2(0.610,0.792)) - r*0.800);
  return d*0.70;
}

/* ---------- engrane ---------- */
float sdEngrane(vec3 p,float r,float h){
  float a=atan(p.z,p.x);
  float k=6.2831853/14.0;
  float ang=mod(a+k*.5,k)-k*.5;
  vec3 q=vec3(cos(ang),p.y/length(vec3(1)),sin(ang))*0.0;
  vec2 pr=vec2(cos(ang),sin(ang))*length(p.xz);
  float dientes=sdBox(vec3(pr.x-r*1.02,p.y,pr.y),vec3(r*.16,h,r*.085));
  float cuerpo=sdCyl(p,h,r);
  float hueco =sdCyl(p,h*2.,r*.30);
  float d=min(cuerpo,dientes);
  return max(d,-hueco);
}

/* ---------- X de LabXperience en volumen ---------- */
float sdEquis(vec3 p,float s){
  vec3 a=p; a.xy=rot( .7854)*a.xy;
  vec3 b=p; b.xy=rot(-.7854)*b.xy;
  float d=min(sdBox(a,vec3(s*.17,s,s*.17)), sdBox(b,vec3(s*.17,s,s*.17)));
  return d-s*.035;
}

/* ---------- escena ---------- */
float mapa(vec3 p){
  vec3 q=p; q.xz=rot(uRot)*q.xz; q.yz=rot(uModo==0?.46:.26)*q.yz;
  if(uModo==0) return sdCristal(q,1.18);
  if(uModo==1) return sdEngrane(q,0.96,0.17);
  if(uModo==3) return sdEquis(q,0.92);
  // cápsulas y esferas flotantes repartidas en formato vertical
  float d=sdCapsule(q,vec3(-1.26, 1.62,-.45),vec3(-.52, 2.12, .25),.165);
  d=min(d,sdCapsule(q,vec3(  .62,-1.95, .15),vec3( 1.30,-1.42,-.35),.165));
  d=min(d,sdCapsule(q,vec3( 1.04, 1.18,-.55),vec3( 1.52, .58, .10),.140));
  d=min(d,sdCapsule(q,vec3(-1.42,-.30, .30),vec3(-0.92,-.92,-.20),.135));
  d=min(d,sdCapsule(q,vec3( -.20, 2.42, .10),vec3(  .46, 2.02,-.25),.125));
  d=min(d,sdSphere(q-vec3(-0.86,-1.58, .35),.40));
  d=min(d,sdSphere(q-vec3( 0.28, 1.08,-.25),.26));
  d=min(d,sdSphere(q-vec3( 1.34,-0.42, .40),.22));
  d=min(d,sdSphere(q-vec3(-1.30, 0.72,-.30),.18));
  d=min(d,sdSphere(q-vec3( 0.52,-0.70, .20),.15));
  return d;
}

vec3 normal(vec3 p){
  vec2 e=vec2(EPS,0.);
  return normalize(vec3(mapa(p+e.xyy)-mapa(p-e.xyy),
                        mapa(p+e.yxy)-mapa(p-e.yxy),
                        mapa(p+e.yyx)-mapa(p-e.yyx)));
}

float marcha(vec3 ro,vec3 rd,float signo){
  float t=.02;
  for(int i=0;i<150;i++){
    float d=mapa(ro+rd*t)*signo;
    if(d<EPS) return t;
    t+=max(d*.86,EPS);
    if(t>MAXD) break;
  }
  return -1.;
}

float sombra(vec3 ro,vec3 rd){
  float r=1.,t=.06;
  for(int i=0;i<48;i++){
    float h=mapa(ro+rd*t);
    if(h<0.0012) return 0.08;
    r=min(r,11.*h/t); t+=clamp(h,.02,.42);
    if(t>9.) break;
  }
  return clamp(r,0.08,1.);
}

/* Entorno de estudio. El vidrio solo se lee como vidrio si tiene algo
   que reflejar: una luz clave dura, un relleno suave y bandas de taller. */
vec3 entorno(vec3 rd){
  float h=rd.y*.5+.5;
  vec3 col=mix(vec3(.013,.002,.003), vec3(.30,.022,.028), pow(h,1.6));
  col=mix(col, vec3(.46,.035,.042), smoothstep(.46,.54,h)*.5);   // horizonte

  vec3 L=normalize(uLuz);
  float d=max(dot(rd,L),0.);
  col+=vec3(1.,.84,.78)*pow(d,420.)*17.;      // núcleo de la clave
  col+=vec3(1.,.58,.52)*pow(d,48.)*2.0;       // halo
  col+=vec3(.9,.42,.40)*pow(d,8.)*.30;

  vec3 F=normalize(vec3(-L.x,.12,-L.z));      // relleno opuesto
  col+=vec3(.70,.09,.11)*pow(max(dot(rd,F),0.),22.)*1.1;

  // bandas verticales de taller: dan estructura a la refracción
  float b=sin(atan(rd.x,rd.z)*7.0)*.5+.5;
  col+=vec3(.55,.06,.07)*pow(b,10.)*smoothstep(.1,.75,h)*.85;
  return col;
}

/* Un canal de refracción. Con un índice por canal aparece la dispersión. */
vec3 canal(vec3 p,vec3 n,vec3 rd,float ior,vec3 abso){
  vec3 r=refract(rd,n,1./ior);
  if(dot(r,r)<1e-5) return entorno(reflect(rd,n));
  vec3 q=p-n*.012; vec3 acc=vec3(1.);
  for(int i=0;i<3;i++){
    float t=marcha(q,r,-1.);
    if(t<0.) break;
    vec3 pe=q+r*t; vec3 ne=-normal(pe);
    acc*=exp(-abso*t*1.25);
    vec3 o=refract(r,ne,ior);
    if(dot(o,o)<1e-5){ r=reflect(r,ne); q=pe-ne*.012; continue; }  // reflexión total
    return entorno(o)*acc;
  }
  return entorno(r)*acc;
}

void main(){
  vec3 acc=vec3(0.); float accA=0.;
  int N=uMuestras;
  for(int sy=0;sy<3;sy++) for(int sx=0;sx<3;sx++){
    if(sx>=N||sy>=N) continue;
    vec2 off=(vec2(float(sx),float(sy))+.5)/float(N);
    vec2 uv=(gl_FragCoord.xy+off-.5*uRes)/uRes.y;

    vec3 ro=vec3(0.,0.,6.30);
    vec3 rd=normalize(vec3(uv,-2.05));
    vec3 L=normalize(uLuz);

    float t=marcha(ro,rd,1.);
    if(t<0.){ continue; }

    vec3 p=ro+rd*t, n=normal(p);
    float co=max(dot(n,-rd),0.);
    float fres=.05+.95*pow(1.-co,4.6);

    vec3 R=reflect(rd,n);
    vec3 refl=entorno(R)*sombra(p+n*.03,L);
    refl+=vec3(1.,.90,.86)*pow(max(dot(R,L),0.),42.)*2.4;

    vec3 refr=vec3(canal(p,n,rd,1.440,uTinte).r,
                   canal(p,n,rd,1.472,uTinte).g,
                   canal(p,n,rd,1.508,uTinte).b);

    vec3 col=mix(refr,refl,fres);
    col+=vec3(1.,.36,.34)*pow(1.-co,7.)*1.35;          // luz de borde
    col+=vec3(1.,.95,.90)*pow(max(dot(R,L),0.),900.)*7.;  // chispa especular

    acc+=col; accA+=1.;
  }
  float total=float(uMuestras*uMuestras);
  if(accA<.5){ fragColor=vec4(0.); return; }
  vec3 col=acc/total;
  float a=accA/total;
  col=col/max(a,.001);
  col=pow(max(col,0.),vec3(1./2.2));          // gamma
  fragColor=vec4(col*a,a);                     // premultiplicado
}
