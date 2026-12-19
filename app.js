// TAMPILAN: tab, tabel, kartu ringkasan, dan pencarian kode akun.
const $=s=>document.querySelector(s);
let tab="ringkasan";
const d1=(a,b)=>{const p=pct(Math.abs(a),Math.abs(b));return (p>=0?"▲ ":"▼ ")+Math.abs(p).toFixed(1)+"%"};
const tip=t=>`<div class="tip"><b>Cara baca:</b> ${t}</div>`;
const kpi=(j,a,b,fm=tril,ket="")=>`<div class="card kpi"><span>${j}</span><b>${fm(b)}</b><em class="${b>=a?"up":"down"}">${b>=a?"▲":"▼"} ${Math.abs(pct(b,a)).toFixed(1)}% dibanding ${Y1}</em>${ket?`<p>${ket}</p>`:""}</div>`;

const baris=a=>`<tr class="a" data-k="${a.kode}"><td><span class="k">${a.kode}</span></td><td>${a.nama}</td><td class="r">${fmt(a.v[Y1])}</td><td class="r">${fmt(a.v[Y2])}</td><td class="r d">${d1(a.v[Y2],a.v[Y1])}</td></tr>`;
const grup=g=>`<tr class="g"><td colspan="5">${GRUP[g]}</td></tr>`+akun.filter(a=>a.g===g).map(baris).join("");
const sub=(l,f,c="s")=>`<tr class="${c}"><td></td><td>${l}</td><td class="r">${fmt(f(Y1))}</td><td class="r">${fmt(f(Y2))}</td><td class="r d">${d1(f(Y2),f(Y1))}</td></tr>`;
const tabel=r=>`<div class="card scroll"><table><thead><tr><th>Kode</th><th>Akun</th><th class="r">${Y1}</th><th class="r">${Y2}</th><th class="r">Perubahan</th></tr></thead><tbody>${r}</tbody></table></div>`;

function vRingkasan(){
  const a=ringkas(Y1),b=ringkas(Y2),v=k=>DB.get(k).v[Y2];
  const hpp=-sum(["51"],Y2)/b.jual*100,opx=-sum(["61"],Y2)/b.jual*100;
  const rasio=[
    ["Rasio lancar",b.lancar.toFixed(2)+"x","Aset yang cepat cair dibanding utang jangka pendek. Di atas 1x artinya cukup untuk menutup utang setahun ke depan."],
    ["Utang terhadap ekuitas",b.der.toFixed(2)+"x","Setiap Rp1 modal, ada utang Rp"+b.der.toFixed(2)+". Makin kecil, makin ringan beban utangnya."],
    ["Margin laba kotor",b.mk.toFixed(1)+"%","Dari tiap Rp100 penjualan, sisa Rp"+b.mk.toFixed(1)+" setelah dikurangi biaya membuat barang."],
    ["Imbal hasil aset (ROA)",b.roa.toFixed(1)+"%","Dari tiap Rp100 aset, perusahaan menghasilkan laba Rp"+b.roa.toFixed(1)+" per tahun."]];
  return tip("kartu di bawah merangkum kondisi perusahaan. Panah hijau ▲ berarti naik dibanding "+Y1+". Klik tab Neraca atau Laba Rugi untuk angka lengkapnya.")
  +`<div class="grid">${kpi("Total aset",a.aset,b.aset,tril,"Semua yang dimiliki perusahaan.")}${kpi("Penjualan neto",a.jual,b.jual,tril,"Total hasil jualan setahun.")}${kpi("Laba bersih",a.lb,b.lb,tril,"Untung akhir setelah semua biaya dan pajak.")}${kpi("Margin laba bersih",a.mb,b.mb,x=>x.toFixed(1)+"%","Porsi penjualan yang jadi untung.")}</div>`
  +`<div class="grid2"><div class="card"><h3>Perbandingan laba (triliun Rp)</h3>${batang([{l:"Laba kotor",a:a.lk,b:b.lk},{l:"Laba usaha",a:a.lu,b:b.lu},{l:"Laba bersih",a:a.lb,b:b.lb}])}</div>`
  +`<div class="card"><h3>Ke mana setiap Rp100 penjualan ${Y2} pergi?</h3>${tumpuk([{l:"Biaya membuat barang",v:hpp},{l:"Biaya operasi (jual & admin)",v:opx},{l:"Bunga, pajak, dan lainnya",v:100-hpp-opx-b.mb},{l:"Laba bersih",v:b.mb}])}</div>`
  +`<div class="card"><h3>Isi aset ${Y2}</h3>${donut([{l:"Aset lancar",v:b.al},{l:"Aset tetap",v:v("1201")},{l:"Goodwill & tak berwujud",v:v("1202")},{l:"Investasi & lainnya",v:v("1203")+v("1204")}],tril(b.aset))}</div>`
  +`<div class="card"><h3>Sumber dana ${Y2}</h3>${donut([{l:"Utang jangka pendek",v:b.lp},{l:"Utang jangka panjang",v:b.liab-b.lp},{l:"Ekuitas (modal)",v:b.eku}],tril(b.aset))}</div></div>`
  +`<h2>Rasio keuangan ${Y2}</h2><div class="grid">${rasio.map(r=>`<div class="card kpi"><span>${r[0]}</span><b>${r[1]}</b><p>${r[2]}</p></div>`).join("")}</div>`;
}
function vNeraca(){
  const R=ringkas;
  return tip("Neraca adalah foto kondisi keuangan di satu tanggal. Rumusnya: <b>Aset = Liabilitas + Ekuitas</b>. Aset adalah yang dimiliki, liabilitas adalah utang, ekuitas adalah modal. Klik baris untuk melihat artinya.")
  +tabel(grup("11")+sub("Total aset lancar",y=>sum(["11"],y))+grup("12")+sub("Total aset tidak lancar",y=>sum(["12"],y))+sub("TOTAL ASET",y=>R(y).aset,"t")
  +grup("21")+sub("Total liabilitas jangka pendek",y=>sum(["21"],y))+grup("22")+sub("Total liabilitas jangka panjang",y=>sum(["22"],y))+sub("Total liabilitas",y=>R(y).liab)
  +grup("31")+sub("Total ekuitas",y=>R(y).eku)+sub("TOTAL LIABILITAS DAN EKUITAS",y=>R(y).liab+R(y).eku,"t"))
  +`<p class="note">${[Y1,Y2].every(y=>R(y).aset===R(y).liab+R(y).eku)?"✓ Neraca seimbang di kedua tahun (Aset = Liabilitas + Ekuitas).":"✗ Neraca tidak seimbang, periksa data."}</p>`;
}
function vLaba(){
  const R=ringkas;
  return tip("Laba rugi menceritakan perjalanan setahun: dari penjualan, dikurangi berbagai biaya, sampai tersisa laba bersih. Angka dalam tanda kurung ( ) adalah biaya.")
  +tabel(grup("41")+grup("51")+sub("Laba kotor",y=>R(y).lk)+grup("61")+sub("Laba usaha",y=>R(y).lu)+grup("71")+sub("Laba sebelum pajak",y=>R(y).lsp)+grup("81")+sub("LABA TAHUN BERJALAN",y=>R(y).lb,"t"));
}
function vAkun(){
  return tip("Setiap akun punya <b>kode unik</b> (primary key). Digit pertama menunjukkan jenisnya: 1 aset, 2 liabilitas, 3 ekuitas, 4 pendapatan, 5-8 biaya dan lainnya.")
  +`<div class="card scroll"><table><thead><tr><th>Kode</th><th>Nama akun</th><th>Kelompok</th><th>Arti singkat</th></tr></thead><tbody>${akun.map(a=>`<tr class="a" data-k="${a.kode}"><td><span class="k">${a.kode}</span></td><td>${a.nama}</td><td>${a.grup}</td><td class="d">${a.info}</td></tr>`).join("")}</tbody></table></div>`;
}
const VIEW={ringkasan:vRingkasan,neraca:vNeraca,laba:vLaba,akun:vAkun};
function render(){$("#view").innerHTML=VIEW[tab]();document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===tab))}

function detail(k){
  const a=DB.get(k);
  $("#hasil").innerHTML=`<div class="card detail"><span class="k">${a.kode}</span><h3 style="font-size:17px;margin:8px 0">${a.nama}</h3><p style="margin:0 0 10px;color:var(--mute)">${a.info}</p><div class="dg"><div>Laporan<b>${a.lap}</b></div><div>Kelompok<b>${a.grup}</b></div><div>${Y1}<b>${fmt(a.v[Y1])}</b></div><div>${Y2}<b>${fmt(a.v[Y2])}</b></div><div>Perubahan<b>${d1(a.v[Y2],a.v[Y1])}</b></div></div></div>`;
  tab=a.lap==="Neraca"?"neraca":"laba";render();
  const r=document.querySelector(`#view tr[data-k="${k}"]`);if(r){r.classList.add("hl");r.scrollIntoView({block:"center",behavior:"smooth"})}
}
$("#q").oninput=e=>{
  const v=e.target.value.trim().toLowerCase();
  if(!v){$("#hasil").innerHTML="";return}
  if(DB.has(v))return detail(v); // pencarian langsung lewat primary key
  const m=akun.filter(a=>a.kode.startsWith(v)||a.nama.toLowerCase().includes(v)).slice(0,8);
  $("#hasil").innerHTML=m.length?m.map(a=>`<div class="chip" data-k="${a.kode}"><span class="k">${a.kode}</span>${a.nama}</div>`).join(""):`<div class="chip">Akun tidak ditemukan</div>`;
};
$("#tabs").onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;$("#hasil").innerHTML="";$("#q").value="";render()}};
document.addEventListener("click",e=>{const el=e.target.closest("[data-k]");if(el){$("#q").value=el.dataset.k;detail(el.dataset.k)}});
render();
