// GRAFIK SVG buatan sendiri (tanpa library).
const WARNA=["#0f8b8d","#56b8b0","#f2b04c","#7a8bd8","#e5806a"];
function donut(items,tengah){
  const tot=items.reduce((s,i)=>s+i.v,0);let off=25;
  const arc=items.map((i,n)=>{const p=i.v/tot*100;const c=`<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${WARNA[n]}" stroke-width="6" stroke-dasharray="${p} ${100-p}" stroke-dashoffset="${off}"/>`;off-=p;return c}).join("");
  const leg=items.map((i,n)=>`<li><i style="background:${WARNA[n]}"></i>${i.l}<b>${(i.v/tot*100).toFixed(1)}%</b></li>`).join("");
  return `<div class="donut"><svg viewBox="0 0 42 42">${arc}<text x="21" y="22.5" text-anchor="middle" class="ctr">${tengah}</text></svg><ul>${leg}</ul></div>`;
}
function batang(rows){ // rows: [{l, a (2022), b (2023)}]
  const max=Math.max(...rows.flatMap(r=>[r.a,r.b])),H=105,w=28,n=v=>(v/1000).toLocaleString("id-ID",{maximumFractionDigits:1});
  const g=rows.map((r,i)=>{const x=22+i*92,ha=r.a/max*H,hb=r.b/max*H;
    return `<rect x="${x}" y="${130-ha}" width="${w}" height="${ha}" rx="4" fill="${WARNA[1]}"/><rect x="${x+w+4}" y="${130-hb}" width="${w}" height="${hb}" rx="4" fill="${WARNA[0]}"/>`
    +`<text class="v" x="${x+w/2}" y="${126-ha}" text-anchor="middle">${n(r.a)}</text><text class="v" x="${x+w*1.5+4}" y="${126-hb}" text-anchor="middle">${n(r.b)}</text>`
    +`<text x="${x+w+2}" y="146" text-anchor="middle">${r.l}</text>`}).join("");
  return `<svg class="bar" viewBox="0 0 290 154">${g}</svg><div class="lg"><span><i style="background:${WARNA[1]}"></i> ${Y1}</span><span><i style="background:${WARNA[0]}"></i> ${Y2}</span></div>`;
}
function tumpuk(segs){ // segs: [{l, v (persen)}]
  const bar=segs.map((s,i)=>`<div style="width:${s.v}%;background:${WARNA[i]}">${s.v>=8?s.v.toFixed(0):""}</div>`).join("");
  const li=segs.map((s,i)=>`<li><i style="background:${WARNA[i]};width:10px;height:10px;border-radius:3px;display:inline-block"></i>${s.l}<b>Rp${s.v.toFixed(1)}</b></li>`).join("");
  return `<div class="stack">${bar}</div><ul class="sl">${li}</ul>`;
}
