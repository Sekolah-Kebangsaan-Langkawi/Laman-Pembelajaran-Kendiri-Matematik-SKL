['util','gens_num','gens_frac','gens_geo','lessons','topics','exam'].forEach(f=>require('../js/'+f+'.js'));
let bad=0,n=0;const sig={};
for(const k of EXAM.keys()){const [y,j,s]=k.split('|');try{const P=EXAM.build(+y,j,+s);n++;
 if(P.total!==50){console.log('TOTAL',k,P.total);bad++}
 P.items.forEach(it=>{ if(!it.q||!it.q.a) {console.log('NOQ',k,it.no);bad++} if(it.q.a.t==='mc'&&it.q.mc.length<3){console.log('MC<3',k,it.no,it.q.mc);bad++} });
 const sg=P.items.map(i=>i.q.q).join('|'); if(sig[sg]){console.log('DUP',k,sig[sg]);bad++} sig[sg]=k;
 if(P.y<4){ const A=P.items.filter(i=>i.part==='A'); if(A.length!==20) {console.log('A!=20',k);bad++} }
 else { const a=P.items.filter(i=>i.part==='A').reduce((x,i)=>x+i.marks,0); if(a!==26){console.log('A!=26',k,a);bad++} }
}catch(e){console.log('ERR',k,e.message);bad++}}
console.log('papers',n,'bad',bad);
const P=EXAM.build(5,'UPSA',1);console.log(EXAM.jsu(P).tot, P.items.length, EXAM.coverage(5,'UPSA'));
const P2=EXAM.build(2,'UASA',3);console.log(P2.items.slice(0,3).map(i=>i.q.q.replace(/<[^>]+>/g,'')+' => '+i.q.mc));
