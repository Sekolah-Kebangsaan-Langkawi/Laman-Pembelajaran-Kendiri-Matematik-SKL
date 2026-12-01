require('../js/util.js'); require('../js/gens_num.js'); require('../js/gens_frac.js'); require('../js/gens_geo.js');
const txt=s=>String(s).replace(/<[^>]+>/g,'').replace(/&minus;/g,'-').replace(/&times;/g,'*').replace(/&divide;/g,'/').replace(/&[a-z]+;/g,' ').replace(/ /g,'');
let bad=0;
function chk(name,cond,info){ if(!cond){bad++; if(bad<15)console.log('FAIL',name,info);} }
for(let L=1;L<=3;L++)for(let s=1;s<=300;s++){
  let r=U.rng('o'+L+s), q;
  q=G.add(r,L,{d:4}); let t=txt(q.q); let m=t.match(/^([\d]+) \+ ([\d]+)( \+ ([\d]+))?/); if(m) chk('add',(+m[1])+(+m[2])+(+(m[4]||0))===q.a.v,t);
  r=U.rng('p'+L+s); q=G.sub(r,L,{d:4}); t=txt(q.q); m=t.match(/^(\d+) - (\d+) = /); if(m) chk('sub',(+m[1])-(+m[2])===q.a.v,t);
  r=U.rng('q'+L+s); q=G.mul(r,L,{d:3,by:['one','two','p10']}); t=txt(q.q); m=t.match(/^(\d+) \* (\d+) = /); if(m) chk('mul',(+m[1])*(+m[2])===q.a.v,t);
  r=U.rng('r'+L+s); q=G.div(r,L,{d:4,by:['one','two','p10'],rem:true}); t=txt(q.q); m=t.match(/^(\d+) \/ (\d+) = /); if(m){ const a=+m[1],b=+m[2]; if(q.a.t==='qr') chk('divqr',Math.floor(a/b)===q.a.q&&a%b===q.a.r,t); else chk('div',a/b===q.a.v&&a%b===0,t);} 
  r=U.rng('s'+L+s); q=G.comb(r,L,{kinds:['as','md','mix','br']}); t=txt(q.q).replace(/ = \?/,''); try{ const v=eval(t.replace(/(\d)\s+(\d)/g,'$1$2')); chk('comb',v===q.a.v&&Number.isInteger(v)&&v>=0,t+' => '+v+' vs '+q.a.v);}catch(e){chk('combparse',false,t)}
  r=U.rng('t'+L+s); q=G.fracAS(r,L,{mixed:true}); chk('fracAS',q.a.n>0&&q.a.d>0,'');
  r=U.rng('u'+L+s); q=G.round(r,L,{to:[10,100,1000],d:5}); t=txt(q.q); m=t.match(/(\d+) kepada (\w+)/); if(m){const n=+m[1], to={puluh:10,ratus:100,ribu:1000}[m[2]]; chk('round',Math.round(n/to+1e-9)*to===q.a.v,t);}
  r=U.rng('v'+L+s); q=G.timeSpan(r,L,{}); chk('ts',q.a.t!=='time'||(q.a.h>=1&&q.a.h<=12&&q.a.m<60),'');
}
console.log('oracle bad',bad);
