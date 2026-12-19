// LOGIKA: indeks akun (primary key), penjumlahan, dan rasio keuangan.
const Y1=2022,Y2=2023;
const DB=new Map(AKUN.map(([kode,nama,g,a,b,info])=>[kode,{kode,nama,g,grup:GRUP[g],info,v:{[Y1]:a,[Y2]:b},lap:+kode[0]<4?"Neraca":"Laba Rugi"}]));
const akun=[...DB.values()];
const sum=(gs,y)=>akun.filter(a=>gs.includes(a.g)).reduce((s,a)=>s+a.v[y],0);
const fmt=n=>(n<0?"(":"")+Math.abs(n).toLocaleString("id-ID")+(n<0?")":"");
const tril=n=>(n/1000).toLocaleString("id-ID",{minimumFractionDigits:1,maximumFractionDigits:1})+" T";
const pct=(a,b)=>b?(a-b)/Math.abs(b)*100:0;
function ringkas(y){
  const aset=sum(["11","12"],y),al=sum(["11"],y),lp=sum(["21"],y),liab=lp+sum(["22"],y),eku=sum(["31"],y);
  const jual=sum(["41"],y),lk=jual+sum(["51"],y),lu=lk+sum(["61"],y),lsp=lu+sum(["71"],y),lb=lsp+sum(["81"],y);
  return {aset,al,lp,liab,eku,jual,lk,lu,lsp,lb,lancar:al/lp,der:liab/eku,mk:lk/jual*100,mb:lb/jual*100,roa:lb/aset*100};
}
