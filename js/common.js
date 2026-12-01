const PAGES=[["index.html","Regra Diária"],["calendario.html","Calendário Litúrgico"],["oracoes.html","Orações"],["pos-missa.html","Orações após a Santa Missa"],["musicas.html","Músicas e Partituras"]];
const Lang={get(){try{return localStorage.getItem("orat-lang")||"pt"}catch(e){return"pt"}},
set(l){try{localStorage.setItem("orat-lang",l)}catch(e){};document.dispatchEvent(new Event("langchange"));Lang.btn()},
btn(){const b=document.getElementById("langBtn");if(b)b.textContent=Lang.get()==="pt"?"Ver em Latim":"Ver em Português"}};
function esc(s){return String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}
document.addEventListener("DOMContentLoaded",()=>{const cur=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<header class="top"><a class="brand" href="index.html">Oratorium</a><nav aria-label="Principal">${PAGES.map(p=>`<a href="${p[0]}"${p[0]===cur?' aria-current="page"':""}>${p[1]}</a>`).join("")}</nav></header>`);
const b=document.getElementById("langBtn");if(b){b.onclick=()=>Lang.set(Lang.get()==="pt"?"la":"pt");Lang.btn()}});
