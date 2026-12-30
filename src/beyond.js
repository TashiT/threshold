// ---------- One in a million: the world leaves its square ----------
// Drawn on its own canvas, made only while it happens and thrown away after.
let laws=[],visitors=[],trip=null;
const DICE=new Uint32Array(1),rare=()=>crypto.getRandomValues(DICE)[0]/2**32<1e-6;
let watched=0; // milliseconds watched since the last roll: one roll for each second
const LENGTH=62,ease=(a,b,t)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*x*(x*(6*x-15)+10)};
const VERT=`#version 300 es
in vec2 a;uniform float k,turn,far,asp,size;uniform vec2 look,off;uniform vec3 at;out vec2 t;out vec3 at3,eye;out float dim;
const float PI=3.14159265;
void main(){float K=max(k,.004),U=(2.*a.x-1.)*PI,V=(1.-2.*a.y)*PI,su=sin(K*U/2.),sv=sin(K*V/2.),c=(1.-sin(K*PI)/(K*PI))/K;
 vec4 p=vec4(sin(K*U)/K,sin(K*V)/K,c-2.*su*su/K,c-2.*sv*sv/K);
 float C=cos(turn),S=sin(turn);p.zw=vec2(C*p.z-S*p.w,S*p.z+C*p.w);
 vec3 q=p.xyz*1.5/(1.5-p.w)*size+at;
 q.xz=vec2(cos(look.x)*q.x+sin(look.x)*q.z,cos(look.x)*q.z-sin(look.x)*q.x);q.yz=vec2(cos(look.y)*q.y-sin(look.y)*q.z,cos(look.y)*q.z+sin(look.y)*q.y);
 float d=far-q.z;t=a;at3=q;eye=vec3(-off*d/vec2(1.7/asp,1.7),far);dim=clamp(1.5-d/60.,0.,1.);gl_Position=vec4(1.7*q.x/asp+off.x*d,1.7*q.y+off.y*d,d-.2,d);}`;
const FRAG=`#version 300 es
precision highp float;in vec2 t;in vec3 at3,eye;in float dim;uniform sampler2D s;uniform float open,glow,hue;out vec4 o;
void main(){vec3 bg=vec3(.0392,.0471,.0863),x=texture(s,t).rgb,c=mix(x-bg,max(x-vec3(.09,.09,.14),0.)/(.3+max(x.r,max(x.g,x.b)))*.95,open);
 if(hue>0.){vec3 v=vec3(.57735);c=max(c*cos(hue)+cross(v,c)*sin(hue)+v*dot(v,c)*(1.-cos(hue)),0.);}
 vec2 g=t*18.,l=abs(fract(g-.5)-.5)/fwidth(g);c+=vec3(1.,.95,.85)*(1.-min(min(l.x,l.y),1.))*.12*open;
 vec3 n=normalize(cross(dFdx(at3),dFdy(at3)));float rim=pow(1.-abs(dot(n,normalize(eye-at3))),2.2);
 c+=(.55+.45*cos(6.2832*(t.x+t.y*2.+rim*.6+hue*.16+vec3(0.,.33,.62))))*(rim*.5+.035)*open;o=vec4(c*glow*dim,0.);}`;
const STARV=`#version 300 es
in vec3 a;uniform float far,asp,px;uniform vec2 look;out float b;
void main(){vec3 q=a;q.xz=vec2(cos(look.x)*q.x+sin(look.x)*q.z,cos(look.x)*q.z-sin(look.x)*q.x);q.yz=vec2(cos(look.y)*q.y-sin(look.y)*q.z,cos(look.y)*q.z+sin(look.y)*q.y);
 float d=far-q.z;b=.35+.65*fract(a.x*91.7);gl_Position=vec4(1.7*q.x/asp,1.7*q.y,d-.2,d);gl_PointSize=px*(1.+1.6*b);}`;
const STARF=`#version 300 es
precision highp float;in float b;uniform float glow;out vec4 o;void main(){float r=length(gl_PointCoord-.5);o=vec4(vec3(1.,.96,.9)*b*glow*smoothstep(.5,.1,r),0.);}`;
function engine(cv){
  const g=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return null;
  const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}
    g.bindAttribLocation(p,0,'a');g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return{p,u}};
  const mesh=n=>{const v=new Float32Array((n+1)**2*2),e=new Uint32Array(n*n*6);let i=0;for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){v[i++]=x/n;v[i++]=y/n}i=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=y*(n+1)+x;e.set([q,q+1,q+n+1,q+1,q+n+2,q+n+1],i);i+=6}
    const a=g.createVertexArray();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,e,g.STATIC_DRAW);return{a,n:e.length}};
  const W1=prog(VERT,FRAG),W2=prog(STARV,STARF),near=mesh(140),small=mesh(72),r=rng(7);
  const st=new Float32Array(2100);for(let i=0;i<2100;i+=3){const z=r()*2-1,q=r()*TAU,d=45+r()*60,m=Math.sqrt(1-z*z);st[i]=m*Math.cos(q)*d;st[i+1]=z*d;st[i+2]=m*Math.sin(q)*d}
  const sa=g.createVertexArray();g.bindVertexArray(sa);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,st,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);
  const others=Array.from({length:34},()=>{const z=r()*1.7-.85,q=r()*TAU,d=15+r()*30,m=Math.sqrt(1-z*z);return{at:[m*Math.cos(q)*d,z*d,m*Math.sin(q)*d],size:.5+r()*.7,turn:r()*TAU,rate:.15+r()*.4,hue:.4+r()*5.5}});
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.disable(g.DEPTH_TEST);g.clearColor(10/255,12/255,22/255,1);
  return{draw(pic,s){const w=cv.width,h=cv.height,asp=w/h;g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,pic);g.generateMipmap(g.TEXTURE_2D);
    if(s.sky>0){g.useProgram(W2.p);g.bindVertexArray(sa);g.uniform1f(W2.u.far,s.far);g.uniform1f(W2.u.asp,asp);g.uniform2f(W2.u.look,...s.look);g.uniform1f(W2.u.px,Math.max(1.5,h/500));g.uniform1f(W2.u.glow,s.sky);g.drawArrays(g.POINTS,0,700)}
    g.useProgram(W1.p);const u=W1.u,put=(m,k,turn,size,at,open,glow,hue,off)=>{g.bindVertexArray(m.a);g.uniform1f(u.k,k);g.uniform1f(u.turn,turn);g.uniform1f(u.size,size);g.uniform3f(u.at,...at);g.uniform1f(u.open,open);g.uniform1f(u.glow,glow);g.uniform1f(u.hue,hue);g.uniform2f(u.off,...off);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_INT,0)};
    g.uniform1f(u.far,s.far);g.uniform1f(u.asp,asp);g.uniform2f(u.look,...s.look);
    if(s.others>0)for(const q of others)put(small,1,q.turn+q.rate*s.t,q.size,q.at,1,s.others,q.hue,[0,0]);
    put(near,s.k,s.turn,1,[0,0,0],s.open,1,0,s.off)},end(){g.getExtension('WEBGL_lose_context')?.loseContext()}};
}
const SAY=[[1.5,8,'The edges let go.'],[15,22,'This is the shape your world always had.'],[31,38,'It is not the only one.'],[56,61,'Something came back with you.']];
function leave(rehearsal){
  if(trip)return;const cv=el('canvas',{className:'sky'}),words=el('p',{className:'skywords'}),b=el('button',{textContent:'Come back',className:'skyback',onclick:()=>{if(trip)trip.skip=true}}),box=el('div',{id:'beyond'},cv,words,b);if(rehearsal)box.append(el('p',{className:'skynote',textContent:'Rehearsal'}));
  const pic=el('canvas',{width:900,height:900});let eng=null;try{eng=engine(cv)}catch(e){console.warn('No 3D here',e.message)}
  document.body.append(box);if(art)shut();$('big').className='';
  trip={t:0,rehearsal,eng,cv,box,words,pic,x:pic.getContext('2d'),calm:matchMedia('(prefers-reduced-motion:reduce)').matches,last:performance.now()};
  if(!eng){trip.t=LENGTH-6;trip.words.textContent=SAY[3][2];words.style.opacity=1}
  requestAnimationFrame(()=>box.classList.add('on'));
}
function fly(now){
  const q=trip;q.t+=Math.min(.1,(now-q.last)/1000);q.last=now;let t=q.t;
  if(q.skip&&t<LENGTH-1.2)t=q.t=LENGTH-1.2;
  if(t>LENGTH-1.2){q.box.classList.remove('on');if(!q.came){q.came=true;arrive(q.rehearsal)}}
  if(t>LENGTH){q.eng?.end();q.box.remove();trip=null;panel();return}
  const s=SAY.find(([a,b])=>t>=a&&t<b);if(s)q.words.textContent=s[2];if(q.eng)q.words.style.opacity=s?1:0;
  if(!q.eng)return;
  const d=Math.min(devicePixelRatio||1,1.5),bw=innerWidth,bh=innerHeight,f=Math.min(d,1700/Math.max(bw,bh)),cw=Math.round(bw*f),ch=Math.round(bh*f);if(q.cv.width!==cw||q.cv.height!==ch){q.cv.width=cw;q.cv.height=ch}
  const r=$('stage').getBoundingClientRect(),home=1.7*Math.PI*bh/r.height,k=ease(3,14,t)*(1-ease(45,56,t)),m=Math.min(1,bw/bh);
  const wide=9.5/m,away=ease(3,14,t)*(1-ease(46,57,t)),out=ease(24,36,t)*(1-ease(41,51,t));
  const x=q.x;x.fillStyle='#0a0c16';x.fillRect(0,0,900,900);x.drawImage(w.canvas,0,0);x.drawImage(old.canvas,0,0);x.drawImage(life.canvas,0,0);
  const calm=q.calm;
  q.eng.draw(q.pic,{t,k:calm?away:k,turn:calm?.35*away:TAU*ease(15,45,t),far:home+(wide-home)*away+(calm?0:17*out),look:calm?[.5*away,.55*away]:[away*(.6+.11*(t-3))*(1-ease(44,57,t)),away*(.62+.25*Math.sin(t*.13))],
    open:ease(3,9,t)*(1-ease(51,57,t)),sky:ease(9,20,t)*(1-ease(48,56,t)),others:ease(22,34,t)*(1-ease(45,53,t))*.6,off:[(2*(r.left+r.width/2)/bw-1)*(1-away),(1-2*(r.top+r.height/2)/bh)*(1-away)]});
}
// What stays behind. It answers to no law: no gravity, no pushes, no swallowing, no end.
function arrive(rehearsal){
  const n=[0,1,2].map(()=>syl()).join(''),a=Math.random()*TAU,v={name:n[0].toUpperCase()+n.slice(1),when:Date.now(),x:450,y:450,a,seen:0};
  if(rehearsal)v.until=performance.now()+45000;visitors.push(v);if(!rehearsal){const real=visitors.filter(v=>!v.until);if(real.length>5)visitors.splice(visitors.indexOf(real[0]),1);keep()}
  say(rehearsal?`${v.name}, just for this rehearsal.`:`${v.name} came back with you. It answers to no law.`);
}
function moveVisitors(now){visitors=visitors.filter(v=>!v.until||now<v.until);for(const v of visitors){v.x=(v.x+.35*Math.cos(v.a)+W)%W;v.y=(v.y+.35*Math.sin(v.a)+W)%W;v.seen++}}
function drawVisitors(){
  for(const v of visitors){const T=v.seen*.006,C=Math.cos(T),S=Math.sin(T),fade=Math.min(1,v.seen/120);life.save();life.translate(v.x,v.y);life.globalCompositeOperation='lighter';life.lineWidth=1.3;
    for(const eta of[.45,.785,1.12])for(let j=0;j<9;j++){const xi=j/9*TAU;life.strokeStyle=`hsla(${xi/TAU*360+T*20},75%,82%,${.62*fade})`;life.beginPath();
      for(let i=0;i<=36;i++){const al=i/36*TAU,x=Math.cos(eta)*Math.cos(al+xi),y0=Math.cos(eta)*Math.sin(al+xi),z=Math.sin(eta)*Math.cos(al),w0=Math.sin(eta)*Math.sin(al),y=C*y0-S*w0,u=S*y0+C*w0,g=72/(1.45-u);life.lineTo(x*g,(y*.8+z*.6)*g)}
      life.stroke()}
    life.restore()}
}
