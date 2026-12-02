['util','gens_num','gens_frac','gens_geo','lessons','topics','exam'].forEach(f=>require('../js/'+f+'.js'));
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&minus;/g,'-').replace(/&times;/g,'x').replace(/&divide;/g,'/').replace(/&[a-z#0-9]+;/g,' ').trim();
let bad=0,n=0,bys={};
function fail(tag,info){bad++;bys[tag]=(bys[tag]||0)+1;if(bys[tag]<=3)console.log('FAIL',tag,info);}
function chk(q,ctx){
  n++;
  const all=[q.q].concat(q.steps||[],q.mc||[]).join(' ');
  if(/undefined|NaN|Infinity|\[object|null/.test(all)) fail('junk',ctx+' '+plain(q.q).slice(0,100));
  if(q.a.t==='mc'){
    if(!q.mc||q.mc.length<2) return fail('mc<2',ctx);
    const tx=q.mc.map(plain); if(new Set(tx).size!==tx.length) fail('dupopt',ctx+' '+plain(q.q).slice(0,80)+' '+tx);
    if(!(q.a.i>=0&&q.a.i<q.mc.length)) fail('idx',ctx);
    else { const at=plain(U.ansText(q)); if(at!==tx[q.a.i]&&!tx[q.a.i].includes(at)&&!at.includes(tx[q.a.i])) fail('ansText!=opt',ctx+' '+at+' vs '+tx[q.a.i]); }
    const qt=plain(q.q);
    // oracles
    let m;
    if((m=qt.match(/yang manakah nombor (genap|ganjil)/))){const ev=m[1]==='genap';const ok=tx.filter(t=>((+t.replace(/\D/g,''))%2===0)===ev);if(ok.length!==1)fail('oddeven',qt+tx);}
    if((m=qt.match(/yang manakah nombor (perdana|gubahan)/))){const pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};const want=m[1]==='perdana';const ok=tx.filter(t=>pr(+t)===want);if(ok.length!==1)fail('prime',qt+tx);}
    if((m=qt.match(/yang manakah (lebih besar|lebih kecil)/))){const fr=tx.map(t=>{const a=t.match(/(\d+)\s*\/\s*(\d+)/);return a?+a[1]/+a[2]:NaN});const big=m[1]==='lebih besar';const best=big?Math.max(...fr):Math.min(...fr);if(fr.filter(x=>Math.abs(x-best)<1e-9).length!==1||Math.abs(fr[q.a.i]-best)>1e-9)fail('fraccmp',qt+tx);}
  } else if(q.a.t==='n'&&!Number.isFinite(q.a.v)) fail('nonfinite',ctx);
  else if(q.a.t==='n'&&q.a.v<0&&!/suhu|negatif/i.test(plain(q.q))) fail('negans',ctx+' '+plain(q.q).slice(0,90)+' '+q.a.v);
}
// 1. kurikulum
for(let y=1;y<=6;y++)for(const s of CURRICULUM.all(y))for(let L=1;L<=3;L++)for(let i=0;i<50;i++){const r=U.rng(s.id+'|'+L+'|'+i);const g=s.g[i%s.g.length];chk(G[g[0]](r,L,g[1]),y+' '+s.id+' '+g[0]);}
console.log('curriculum done',n,'bad',bad);
// 2. semua kertas
for(let y=1;y<=6;y++)for(const j of ['UPSA','UASA'])for(let s=1;s<=10;s++){const P=EXAM.build(y,j,s);P.items.forEach(it=>chk(it.q,y+j+s+' no'+it.no));}
console.log('total',n,'bad',bad,JSON.stringify(bys));
