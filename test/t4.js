require('../js/util.js'); require('../js/gens_num.js'); require('../js/gens_frac.js'); require('../js/gens_geo.js'); require('../js/lessons.js'); require('../js/topics.js');
let bad=0,cnt=0;
for(let y=1;y<=6;y++){ for(const s of CURRICULUM.all(y)){
  if(!LESSONS[s.k]){console.log('NOLESSON',y,s.id,s.k);bad++;}
  for(let L=1;L<=3;L++){ for(let i=0;i<50;i++){ const r=U.rng(s.id+'|'+L+'|'+i); const g=s.g[i%s.g.length]; let q;
    try{ q=G[g[0]](r,L,g[1]); cnt++; if(!q.q||!q.a||!q.steps||!q.steps.length) throw new Error('shape'); 
      if(q.a.t!=='mc'){ const txt=U.ansText(q).replace(/<[^>]+>/g,''); let input=txt;
        if(q.a.t==='f') input=U.ftxt(q.a.n,q.a.d); if(q.a.t==='time') input=q.a.h+':'+String(q.a.m).padStart(2,'0'); if(q.a.t==='xy') input=q.a.x+','+q.a.y; if(q.a.t==='ratio') input=q.a.p.join(':'); if(q.a.t==='qr') input=q.a.q+' baki '+q.a.r; if(q.a.t==='pair') input=q.a.v.join(' '); if(q.a.t==='n') input=String(Number.isInteger(q.a.v)?q.a.v:+q.a.v.toFixed(6));
        if(!(g[0]==='mixImp')&&!U.check(q,input).ok) throw new Error('selffail '+txt+' / '+input); }
    }catch(e){ if(bad<15)console.log('ERR',y,s.id,g[0],L,i,e.message.slice(0,100)); bad++; break; } } } } }
console.log('questions',cnt,'bad',bad);
