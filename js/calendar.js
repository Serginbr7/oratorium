let yr=new Date().getFullYear()===2027?2027:2026,mo=new Date().getMonth()+1,sel=null;
const COL={white:"Branco",red:"Vermelho",green:"Verde",violet:"Roxo",black:"Preto",rose:"Rosa"};
function show(d){sel=d;const i=info(yr,mo,d),m=i.main,f=i.fixed;
document.getElementById("detail").innerHTML=`<h2>${WD[i.w]}, ${d} de ${MO[mo-1]} de ${yr}</h2><p class="meta">${i.season}</p>`+[m,f].filter(Boolean).map(x=>`<p><b>${esc(x.name)}</b><br>Classe ${x.cls||"— (conferir o Ordo)"} · Cor: ${COL[x.col]||"conferir o Ordo"}</p>`).join("")+(!m&&!f?"<p>Feria ou memória de santo: consulte o Ordo para o grau e a cor.</p>":"")+(m&&f?'<p class="note">Duas celebrações no mesmo dia: a precedência segue as rubricas de 1962 — confira o Ordo.</p>':"");draw()}
function draw(){document.getElementById("mt").textContent=MO[mo-1]+" "+yr;document.getElementById("yr").value=yr;
const first=new Date(Date.UTC(yr,mo-1,1)).getUTCDay(),n=new Date(Date.UTC(yr,mo,0)).getUTCDate();let h=WD.map(w=>`<div class="h">${w.slice(0,3)}</div>`).join("")+"<span></span>".repeat(first);
for(let d=1;d<=n;d++){const i=info(yr,mo,d),x=i.main||i.fixed;h+=`<button data-d="${d}" class="${i.w===0?"sun ":""}${x&&x.cls==="I"?"f1 ":""}${sel===d?"sel":""}" aria-label="${d} de ${MO[mo-1]}">${d}${x?`<i class="c-${x.col}"></i>`:""}</button>`}
const g=document.getElementById("grid");g.innerHTML=h;g.querySelectorAll("button").forEach(b=>b.onclick=()=>show(+b.dataset.d))}
document.addEventListener("DOMContentLoaded",()=>{
document.getElementById("prev").onclick=()=>{if(mo===1&&yr===2027){yr=2026;mo=12}else if(mo>1)mo--;else return;sel=null;draw()};
document.getElementById("next").onclick=()=>{if(mo===12&&yr===2026){yr=2027;mo=1}else if(mo<12)mo++;else return;sel=null;draw()};
document.getElementById("yr").onchange=e=>{yr=+e.target.value;sel=null;draw()};
document.getElementById("today").onclick=()=>{const n=new Date();yr=Math.min(2027,Math.max(2026,n.getFullYear()));mo=n.getMonth()+1;show(n.getDate())};draw()});
