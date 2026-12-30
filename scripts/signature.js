/* The Stardust signature: a layout that divides where the light falls (split), and a quiet field
   of small tiles
   behind the cards (field). One shared WebGL context paints every canvas; each canvas runs only
   while it is on screen. */
import {
  hex, still, loop, pointer,
} from './dom.js';

/* five steps from the ground to the light, then the accent */
const TONE = {
  night: ['#121B2E', '#16233F', '#1E489D', '#5D82CC', '#E7A52D', '#E7A52D'],
  dawn: ['#121B2E', '#1E489D', '#6F92DC', '#D6E2F8', '#FFFFFF', '#E7A52D'],
  dusk: ['#FFFFFF', '#E3EAF7', '#8FA9DA', '#1E489D', '#121B2E', '#E7A52D'],
  gold: ['#FFFFFF', '#FBF1DB', '#F6D9A0', '#EDB850', '#E7A52D', '#1E489D'],
  noon: ['#FFFFFF', '#E9EFF9', '#B5C8EA', '#5D82CC', '#1E489D', '#E7A52D'],
  clay: ['#FFFFFF', '#FAEDE8', '#EFC4BA', '#DE8E85', '#D07168', '#1E489D'],
  sage: ['#FFFFFF', '#EDF2EC', '#C5D3C3', '#9BB39A', '#7D9A7C', '#E7A52D'],
  nightfall: ['#FFFFFF', '#D6E2F8', '#6F92DC', '#1E489D', '#121B2E', '#E7A52D'],
  first: ['#FFFFFF', '#E9EFF9', '#8FA9DA', '#1E489D', '#E7A52D', '#E7A52D'],
};
const HEAD = `#extension GL_OES_standard_derivatives : enable
precision highp float;uniform float t,mode,pr,fx,seed,dpr,low,mv;uniform vec2 R;uniform vec3 ptr,c0,c1,c2,c3,c4,ca;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float se(vec2 p,float k){p=abs(p)+1e-4;return pow(pow(p.x,k)+pow(p.y,k),1./k);}
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 c=mix(c0,c1,clamp(x,0.,1.));c=mix(c,c2,clamp(x-1.,0.,1.));c=mix(c,c3,clamp(x-2.,0.,1.));return mix(c,c4,smoothstep(.38,.62,x-3.));}
/* where the one light stands, in px from the bottom left */
vec2 src(){return mode<.5?vec2(R.x*(.5+.36*fx),R.y*.02):mode<1.5?vec2(R.x*.5,0.):vec2(R.x*(.5+.3*sin(seed*2.4)),R.y*.16);}
/* how much light falls on p: a four-pointed star, never a round glow */
float light(vec2 p){float l;vec2 o=src();
if(mode<.5){float s=se((p-o)/vec2(max(R.x*.62,520.),R.y*.86*low),.6+.03*sin(t*.4));l=clamp(1.-s,0.,1.);l=l*l*.55+l*.6;}
else if(mode<1.5){float y=p.y/R.y;float s=se((p-o)/vec2(R.x*.62,R.y*mix(.62,1.5,pr)),mix(.62,2.6,pr));l=max(1.12-1.12*smoothstep(0.,1.,s),1.35-y*mix(4.6,1.75,pr));l*=smoothstep(1.,.80,y);l=clamp(l,0.,1.2);}
else{float s=se((p-o)/vec2(max(R.x*.85,420.),R.y*.78),.72+.03*sin(t*.4+seed));l=clamp(1.-s,0.,1.);l*=smoothstep(.98,.6,p.y/R.y);}
float d=se((p-ptr.xy*R)/(mode>1.5?150.:210.),.62);l+=ptr.z*.42*clamp(1.-d,0.,1.)*(mode>1.5?1.:.9);return l;}
`;
const FS = {
  /* a quiet field of small tiles that sways behind the content, never darker than a tint: one
     material, a different movement for each card (data-move) */
  field: `float H(vec2 p){float a=t*.8;vec2 c=vec2(R.x*.5,R.y*.42);float h;
      if(mv<.5){float d=length(p-vec2(R.x*.24,R.y*.44));h=sin(d*.021-a*1.05)*(.45+.55*exp(-d/520.));}
      else if(mv<1.5)h=.75*sin(p.x*.015+a*.62+1.3*sin(p.y*.010+a*.34))+.25*sin(p.y*.021-a*.5);
      else if(mv<2.5){vec2 q=p*.0072-vec2(a*.17,a*.07);h=(vn(q)+.5*vn(q*2.1+7.)-.75)*2.3;}
      else if(mv<3.5){vec2 q=p-c;float d=length(q)+30.;h=sin(2.*atan(q.y,q.x)+3.1*log(d)-a*.72);}
      else if(mv<4.5){float y=abs(p.y-R.y*.36);h=sin(y*.030-a*.95+.5*sin(p.x*.011+a*.3));}
      else{h=sin(p.y*.017-a*.72+2.6*vn(vec2(p.x*.006,a*.10)));}
      vec2 e=p-ptr.xy*R;h+=ptr.z*.5*exp(-dot(e,e)/15000.)*(.6+.4*sin(length(e)*.045-a*2.2));return clamp(h,-1.2,1.3);}
    void main(){vec2 p=gl_FragCoord.xy/dpr;float C=22.;vec2 id=floor(p/C);float top=smoothstep(1.,.12,p.y/R.y);vec3 c=mix(c0,c1,top*.9);
    for(int j=-1;j<=1;j+=1)for(int i=-1;i<=1;i+=1){vec2 n=id+vec2(float(i),float(j));vec2 m=(n+.5)*C;float r=h1(n+seed);float h=H(m);vec2 g=vec2(H(m+vec2(9.,0.))-h,H(m+vec2(0.,9.))-h);
      float k=smoothstep(-1.05,1.05,h);float on=smoothstep(.88,.30,m.y/R.y+.08*(r-.5));float half_=C*(.045+.165*k)*on;if(half_<.4)continue;
      vec2 o=g*C*1.1;o=clamp(o,-C*.3,C*.3);float an=clamp((g.x-g.y)*2.6,-.8,.8);vec2 q=p-m-o;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;float d=max(abs(q.x),abs(q.y))-half_;
      vec3 s=ramp(.22+.50*k*(.55+.45*top)+.05*(r-.5));s+=dot(g,vec2(-.7,.7))*.34;if(r>.972)s=mix(s,ca,.35+.65*k);
      c=mix(c,s,clamp(.5-d*dpr,0.,1.)*(.07+.17*k));}
    gl_FragColor=vec4(c,1.);}`,
  /* a layout that cuts itself finer where light and pointer are */
  split: `float D(vec2 p,float l){float x=1.30*exp(-pow((l-.42)*2.5,2.))+.25*l;x+=ptr.z*.9*clamp(1.-se((p-ptr.xy*R)/260.,.7),0.,1.);return x*(.72+.5*vn(p*.006+vec2(t*.05,seed*3.)));}
    void main(){vec2 p=gl_FragCoord.xy/dpr;float S=mode<.5?max(R.y/3.,220.):mode<1.5?max(R.y/2.6,200.):max(R.y/3.,150.);vec2 off=vec2(R.x*.5,0.);vec2 id=floor((p-off)/S);vec2 m=(id+.5)*S+off;float a=1.,lv=0.;float L=light(m);
    for(int i=0;i<5;i+=1){float dm=D(m,light(m))*5.4-float(i)-h1(id+float(i)*7.+seed)*1.1;if(dm<=0.)break;a=clamp(dm*1.6,0.,1.);S*=.5;id=floor((p-off)/S);vec2 q=(id+.5)*S+off;L=mix(L,light(q),a);m=q;lv+=1.;}
    float r=h1(id*1.7+lv*13.+seed);vec2 u=(p-off)-id*S;vec2 ed=min(u,S-u);float line=mix(.0,mode<.5?1.:1.,lv<.5?1.:a);
    float tone=L*1.02+(r-.5)*(mode<.5?.10:.13)*smoothstep(.02,.2,L)*(1.-smoothstep(.9,1.05,L));vec3 c=ramp(tone);
    /* some cells hold a fragment of a page: a title, a picture, a button */
    vec2 v=u/S;float big=smoothstep(26.,54.,S);vec3 ink=mix(c,mode<.5||tone>.62?vec3(1.):c4,.30);float lit=smoothstep(.06,.22,L)*(1.-smoothstep(.86,1.,L));
    if(r>.80&&r<.90){float b=step(.16,v.x)*(step(v.x,.74)*step(abs(v.y-.70),.075)+step(v.x,.84)*step(abs(v.y-.48),.03)+step(v.x,.62)*step(abs(v.y-.36),.03));c=mix(c,ink,clamp(b,0.,1.)*big*lit);}
    else if(r>.72&&r<=.80){float b=step(.14,v.x)*step(v.x,.86)*step(.2,v.y)*step(v.y,.8);c=mix(c,mix(ink,c,v.y),b*big*lit*.9);}
    else if(r>.965)c=mix(c,ca,smoothstep(.10,.3,L)*(1.-smoothstep(.9,1.,L)));
    float cut=1.-clamp((min(ed.x,ed.y)-.35*line)*dpr+.5,0.,1.);vec3 lc=mode<.5?mix(c,c0,.75):mode<1.5?mix(c,mix(c0,c4,smoothstep(.45,.7,tone)),.6):mix(c,vec3(1.),.8);c=mix(c,lc,cut*line*smoothstep(.0,.12,L+.02));gl_FragColor=vec4(c,1.);}`,
};
let painter = null;
function gl() {
  if (painter) return painter;
  const cv = document.createElement('canvas');
  const g = cv.getContext('webgl', {
    alpha: false,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!g) return null;
  g.getExtension('OES_standard_derivatives');
  const sh = (ty, s) => {
    const o = g.createShader(ty);
    g.shaderSource(o, s);
    g.compileShader(o);
    if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o));
    return o;
  };
  const b = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, b);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
  const P = {};
  const prog = (k) => {
    if (P[k]) return P[k];
    const p = g.createProgram();
    g.attachShader(
      p,
      sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),
    );
    g.attachShader(p, sh(g.FRAGMENT_SHADER, HEAD + FS[k]));
    g.bindAttribLocation(p, 0, 'a');
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const at = {};
    P[k] = {
      p,
      u: (n) => {
        if (!(n in at)) at[n] = g.getUniformLocation(p, n);
        return at[n];
      },
    };
    return P[k];
  };
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  painter = (k, dst, o) => {
    const w = dst.width;
    const h = dst.height;
    if (cv.width < w || cv.height < h) {
      cv.width = Math.max(cv.width, w);
      cv.height = Math.max(cv.height, h);
    }
    const q = prog(k);
    g.viewport(0, 0, w, h);
    g.useProgram(q.p);
    g.uniform1f(q.u('t'), o.t);
    g.uniform1f(q.u('mode'), o.mode);
    g.uniform1f(q.u('pr'), o.pr);
    g.uniform1f(q.u('fx'), o.fx);
    g.uniform1f(q.u('seed'), o.seed);
    g.uniform1f(q.u('dpr'), o.dpr);
    g.uniform1f(q.u('low'), o.low);
    g.uniform1f(q.u('mv'), o.mv);
    g.uniform2f(q.u('R'), w / o.dpr, h / o.dpr);
    g.uniform3f(q.u('ptr'), o.ptr.x, 1 - o.ptr.y, o.ptr.on);
    ['c0', 'c1', 'c2', 'c3', 'c4', 'ca'].forEach((n, i) => g.uniform3fv(q.u(n), o.tone[i]));
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    dst.getContext('2d', { alpha: false }).drawImage(cv, 0, cv.height - h, w, h, 0, 0, w, h);
  };
  return painter;
}

const MODE = { hero: 0, dawn: 1, card: 2 };

/**
 * A canvas that the signature paints.
 * @param {string} scene hero | dawn | card (cards get the field of tiles, the others the split)
 * @param {object} o tone (a palette of TONE), seed, move (which way the field moves, 0 to 5), low
 * (how high the light
 *   reaches), max (how far the day comes), hears (the element whose pointer it follows), day
 *   (dawn: how far the day has come, 0 to 1.5, said by canvas.rise(day) and not by the scroll)
 */
// eslint-disable-next-line import/prefer-default-export
export function signature(scene, o) {
  const cv = document.createElement('canvas');
  cv.className = 'sig';
  cv.setAttribute('aria-hidden', 'true');
  const paint = gl();
  if (!paint) return cv;
  const mode = MODE[scene];
  const s = {
    mode,
    seed: o.seed || 0,
    pr: o.day || 0,
    fx: 0,
    dpr: 1,
    low: o.low || 1,
    mv: o.move || 0,
    ptr: pointer(o.hears),
    tone: TONE[o.tone].map(hex),
    t: (o.seed || 0) * 3 + 4,
  };
  let last = '';
  /* 0 = night, 1 = day: how far the canvas has come up the window */
  const risen = () => {
    const r = cv.getBoundingClientRect();
    const way = window.innerHeight * 0.55 + r.height * 0.75;
    return Math.max(0, Math.min(1, (window.innerHeight - r.top) / way - 0.12));
  };
  const kick = loop(cv, (_, dt) => {
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    if (!w || !h) return;
    s.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    s.ptr.step(dt, 6);
    s.t += dt * (mode === 2 ? 0.7 + s.ptr.on : 1);
    const to = o.day === undefined ? risen() * (o.max || 1) : o.day;
    s.pr += (to - s.pr) * (still ? 1 : 1 - Math.exp(-dt * (o.day === undefined ? 8 : 2.2)));
    const key = `${w}x${h}x${s.dpr}`;
    if (key !== last) {
      cv.width = Math.round(w * s.dpr);
      cv.height = Math.round(h * s.dpr);
      last = key;
    }
    paint(mode === 2 ? 'field' : 'split', cv, s);
  });
  cv.rise = (day) => {
    o.day = day;
    kick();
  };
  /* other colours: for a look with another ground (looks.js) */
  cv.retone = (name) => {
    s.tone = TONE[name || o.tone].map(hex);
    if (last) paint(mode === 2 ? 'field' : 'split', cv, s);
  };
  /* one frame, for a copy of a canvas that has not been on screen yet */
  cv.draw = () => {
    if (last || !cv.clientWidth) return;
    s.dpr = 1;
    s.pr = 0.8 * (o.max || 1);
    cv.width = cv.clientWidth;
    cv.height = cv.clientHeight;
    paint(mode === 2 ? 'field' : 'split', cv, s);
  };
  if (still) {
    new ResizeObserver(kick).observe(cv);
    if (mode === 1) window.addEventListener('scroll', kick, { passive: true });
  }
  return cv;
}
