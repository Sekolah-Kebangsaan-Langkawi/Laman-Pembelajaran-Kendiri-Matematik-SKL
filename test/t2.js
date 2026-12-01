require('../js/util.js'); require('../js/gens_num.js'); require('../js/gens_frac.js'); require('../js/gens_geo.js');
const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,' ');
const names=Object.keys(G).filter(k=>k!=='H');
let bad=0;
for(const g of names){ for(const L of [1,2,3]){ for(let s=1;s<=80;s++){ const r=U.rng(g+L+s); let q; const p={d:3,dp:2,kinds:undefined};
  try{ q=G[g](r,L,g==='measOp'?{fam:['m','kg','l','jam'],ops:['+','-','*','/']}:g==='clock'?{}:g==='mul'?{by:['one','two','p10']}:g==='div'?{by:['one','two','p10'],rem:true}:g==='comb'?{kinds:['as','md','mix','br']}:g==='story'?{ops:'+-*/'}:g==='shape2d'?{shapes:['segi tiga','segi empat sama','segi empat tepat','bulatan','segi lima','segi enam','segi lapan']}:g==='perim'?{kinds:['rect','sq','L','miss']}:g==='area'?{kinds:['rect','sq','tri','L']}:g==='volume'?{kinds:['cuboid','cube','liq']}:g==='fracMul'?{kinds:['whole','frac','mixed']}:g==='fracDiv'?{kinds:['whole','frac','wf']}:g==='money'?{kinds:['add','sub','mul','div','change'],hi:100}:g==='biz'?{kinds:['profit','loss','disc']}:g==='pct'?{kinds:['of','part','whole']}:g==='conv'?{}:g==='fracAS'?{mixed:true}:g==='solid'?{prop:true,solids:['kubus','kuboid','prisma segi tiga','piramid','silinder','kon','sfera']}:g==='stats'?{}:g==='ratio'?{}:g==='decMD'?{}:g==='bar'?{mean:true}:{});}
  catch(e){ console.log('ERR',g,L,s,e.message.slice(0,120)); bad++; break;}
  if(!q.steps||!q.steps.length||!q.a||!q.q){console.log('BAD',g);bad++;break;}
  if(q.a.t==='mc'&&(!q.mc||q.mc.length<2)){console.log('MCBAD',g,L,s);bad++;break;}
  // jawapan sendiri mesti lulus semakan
  if(q.a.t!=='mc'){ const txt=U.ansText(q).replace(/<[^>]+>/g,''); 
     let input=txt; if(q.a.t==='f') input=U.ftxt(q.a.n,q.a.d); if(q.a.t==='time') input=q.a.h+':'+String(q.a.m).padStart(2,'0'); if(q.a.t==='xy') input=q.a.x+','+q.a.y; if(q.a.t==='ratio') input=q.a.p.join(':'); if(q.a.t==='qr') input=q.a.q+' baki '+q.a.r; if(q.a.t==='pair') input=q.a.v.join(' ');
     if(q.a.t==='n') input=String(Number.isInteger(q.a.v)?q.a.v:+q.a.v.toFixed(6));
     const c=U.check(q,input); if(!c.ok){ console.log('SELFFAIL',g,L,s,strip(q.q).slice(0,80),'| ans',txt,'| input',input); bad++; break;} }
  if(s===3&&L===2) console.log('['+g+'] '+strip(q.q).slice(0,160)+' => '+strip(U.ansText(q)));
 }}}
console.log('generators',names.length,'bad',bad);
