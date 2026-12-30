// node drawing.js Threshold.html : the five drawing formulas, written again from the page's text, against the points the page draws.
const src=require('fs').readFileSync(process.argv[2],'utf8'),TAU=2*Math.PI,cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const {KINDS,rng}=new Function('TAU',cut('function rng','\nconst hsl')+';'+cut('const hsl','// Each kind')+cut('const KINDS','const KIND=')+';return{KINDS,rng}')(TAU);
const run=(k,seed)=>{const U=[],r=rng(seed),log=[];const x=new Proxy({},{get:(t,m)=>(...a)=>{log.push([m,...a])},set:()=>true});KINDS[k](x,()=>{const u=r();U.push(u);return u},0,600);return{U,log}};
let worst=0,n=0;const eq=(a,b)=>{n++;worst=Math.max(worst,Math.abs(a-b));if(!(Math.abs(a-b)<1e-7))throw Error(`differs: ${a} ${b}`)},fl=Math.floor;
for(let s=1;s<=12;s++){
 {const{U,log}=run(0,s*77),[a,b,c,d]=U.slice(-4).map(u=>6*u-3);let x=.1,y=.1;const p=log.filter(l=>l[0]==='fillRect');eq(p.length,40000);for(const q of p){[x,y]=[Math.sin(a*y)-Math.cos(b*x),Math.sin(c*x)-Math.cos(d*y)];eq(q[1],125*x);eq(q[2],125*y)}}
 {const{U,log}=run(1,s*77),m=2*(1+fl(7*U[0])),n1=.3+3*U[1],n2=.3+6*U[2],w=.2*(U[3]-.5),rho=f=>(Math.abs(Math.cos(m*f/4))**n2+Math.abs(Math.sin(m*f/4))**n2)**(-1/n1);let top=0;for(let i=0;i<400;i++)top=Math.max(top,rho(i/400*TAU));
  const p=log.filter(l=>l[0]==='lineTo');eq(p.length,36*401);p.forEach((q,i)=>{const k=fl(i/401)+1,f=(i%401)/400*TAU,R=7.4*k*rho(f)/top;eq(q[1],R*Math.cos(f+k*w));eq(q[2],R*Math.sin(f+k*w))})}
 {const{U,log}=run(2,s*77),f=[0,1,2,3].map(i=>1+fl(5*U[2*i])+.03*(U[2*i+1]-.5)),o=[0,1,2,3].map(i=>TAU*U[8+i]);let c=-1;for(const l of log){if(l[0]==='beginPath'){c++;l.i=0;var j=0}if(l[0]!=='lineTo')continue;const t=.03*(200*c+j++),K=135*Math.exp(-.006*t),S=i=>Math.sin(f[i]*t+o[i]);eq(l[1],K*(S(0)+S(1)));eq(l[2],K*(S(2)+S(3)))}}
 {const{U,log}=run(3,s*77),arms=3+fl(9*U[0]),al=.2+1.3*U[1],h=.6+.15*U[2],ka=.6*(U[3]-.5);let i=0;const q=log.filter(l=>['quadraticCurveTo','rotate','translate'].includes(l[0]));
  const br=(L,d)=>{const[,cx,cy,ex,ey]=q[i++];for(const t of[.2,.5,.9]){eq(2*t*(1-t)*cx+t*t*ex,L*t);eq(2*t*(1-t)*cy+t*t*ey,2*ka*L*t*(1-t))}if(d===6)return;for(const g of[-1,1]){eq(q[i++][1],L);eq(q[i++][1],g*al+ka);br(h*L,d+1)}};
  for(let a=0;a<arms;a++){eq(q[i++][1],a/arms*TAU);br(280*(1-h),0)}eq(i,q.length)}
 {const{U,log}=run(4,s*77),N=150+fl(200*U[0]),k=2+fl(60*U[1]),rh=.3+.7*U[2],P=i=>[270*Math.cos(TAU*i/N),270*Math.sin(TAU*i/N)],p=log.filter(l=>l[0]==='lineTo');eq(p.length,2*N);for(let i=0;i<N;i++){const a=P(i),b=P(i*k%N);eq(p[2*i][1],a[0]);eq(p[2*i][2],a[1]);eq(p[2*i+1][1],rh*b[0]);eq(p[2*i+1][2],rh*b[1])}}
}
console.log('all five drawing formulas match,',n,'checks, biggest gap',worst.toExponential(1));
