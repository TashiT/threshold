// Turns TeX into plain SVG outlines (MathJax, New Computer Modern), so that every browser draws the same shapes and needs no math font.
const shapes=new Map();
exports.start=async()=>{const MathJax=require('@mathjax/src');
  await MathJax.init({loader:{load:['input/tex-base','[tex]/ams','[tex]/boldsymbol','output/svg']},tex:{packages:{'[+]':['ams','boldsymbol']},formatError:(j,e)=>{throw e}},
    output:{font:'mathjax-newcm'},svg:{font:'mathjax-newcm',fontCache:'none',linebreaks:{inline:false},displayOverflow:'overflow'},startup:{typeset:false}});
  exports.mj=MathJax};
exports.tex=async(s,display)=>{const M=exports.mj,n=await M.tex2svgPromise(s,{display,em:16,ex:8,containerWidth:1e5});let h=M.startup.adaptor.innerHTML(n);
  h=h.slice(h.indexOf('<svg'),h.lastIndexOf('</svg>')+6);
  if(/data-mjx-error|merror|<text/.test(h))throw Error('not in the math font: '+s+' '+h.match(/<text[\s\S]*?<\/text>/));
  const[x,y,w,H]=h.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),r=v=>+(v/1000).toFixed(3);
  h=h.slice(h.indexOf('>')+1,-6).replace(/<path([^>]*?) d="([^"]*)"([^>]*?)(\/>|><\/path>)/g,(_,a,d,b)=>{if(!d)return'';if(!shapes.has(d))shapes.set(d,'g'+shapes.size.toString(36));const t=(a+b).match(/transform="[^"]*"/);return`<use href="#${shapes.get(d)}"${t?' '+t[0]:''}/>`})
    .replace(/<(g|rect|use|svg)([^>]*)>/g,(_,t,a)=>`<${t}${a.replace(/ (data-[\w-]+|class|style|stroke|fill|stroke-width|role|focusable|aria-[\w-]+|xmlns\S*)="[^"]*"/g,'')}>`);
  const label=s.replace(/&/g,' ').replace(/[\\{}]/g,' ').replace(/"/g,'').replace(/</g,' less than ').replace(/\s+/g,' ').trim();
  return`<svg class="${display?'m d':'m'}" role="img" aria-label="${label}" viewBox="${x} ${y} ${w} ${H}" style="width:${r(w)}em;height:${r(H)}em;vertical-align:${r(-(H+y))}em">${h}</svg>`};
exports.defs=()=>`<svg id="shapes" aria-hidden="true"><defs>${[...shapes].map(([d,i])=>`<path id="${i}" d="${d}"/>`).join('')}</defs></svg>`;
