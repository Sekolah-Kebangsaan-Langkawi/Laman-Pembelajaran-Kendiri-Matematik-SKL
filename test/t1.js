require('../js/util.js'); require('../js/gens_num.js');
const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,' ');
const cfg={val:{d:4},words2num:{d:5},num2words:{d:5},expand:{d:5},cmp:{d:5},round:{to:[10,100,1000],d:5},pattern:{max:100},oddeven:{},prime:{},fsg:{},add:{d:3},sub:{d:3},mul:{by:['one','two','p10'],d:3},div:{by:['one','two','p10'],d:4,rem:true},sifir:{},comb:{kinds:['as','md','mix','br']},anu:{},story:{ops:'+-*/',d:3}};
let bad=0;
for(const g in cfg){ for(const L of [1,2,3]){ for(let s=1;s<=60;s++){ const r=U.rng(g+L+s); let q; try{ q=G[g](r,L,cfg[g]); }catch(e){ console.log('ERR',g,L,s,e.message); bad++; break;} if(!q.steps||!q.steps.length||!q.a) {console.log('BAD',g);bad++;}
 if(s===1&&L===2) console.log('['+g+'] '+strip(q.q)+' => '+U.ansText(q)+'\n  '+q.steps.slice(0,3).map(strip).join(' | ').slice(0,300));
 }}}
console.log('bad',bad);
