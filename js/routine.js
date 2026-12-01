const now=new Date(),Y=now.getFullYear(),M=now.getMonth()+1,Dd=now.getDate(),KEY="orat-prog-"+Y+"-"+M+"-"+Dd,inf=info(Y,M,Dd),open=new Set();
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
try{Object.keys(localStorage).filter(k=>k.startsWith("orat-prog-")&&k!==KEY).forEach(k=>localStorage.removeItem(k))}catch(e){}
const ang=()=>inf.paschal?["Regina Caeli","Regina Caeli","regina"]:["Angelus","Angelus Domini","angelus"];
const items=s=>s.i.map(it=>it[0]==="__ANG__"?ang():it[0]==="__NOITE__"?NOITE[(now.getDay()+6)%7]:it);
function render(){const l=Lang.get(),k=l==="la"?1:0,st=ld();let tot=0,dn=0;
document.getElementById("routine").innerHTML=ROUTINE.map((s,si)=>`<details data-s="${si}"${open.has(si)?" open":""}><summary>${s.t} — ${esc(s.h[k])}</summary>${items(s).map((it,ii)=>{const id=si+"-"+ii,ck=st[id];tot++;if(ck)dn++;const p=it[2]&&PRAYERS.find(x=>x.id===it[2]);
return `<label class="chk"><input type="checkbox" data-id="${id}"${ck?" checked":""}><span>${esc(it[k])}</span></label>`+(p?`<details style="margin-left:2rem"><summary style="font-size:1rem">Ler o texto</summary>${prayerHTML(p,l)}</details>`:"")}).join("")}</details>`).join("");
document.getElementById("pbar").style.width=Math.round(dn/tot*100)+"%";document.getElementById("ptxt").textContent=dn+"/"+tot;
document.querySelectorAll("#routine>details").forEach(d=>d.addEventListener("toggle",e=>{if(e.target!==d)return;d.open?open.add(+d.dataset.s):open.delete(+d.dataset.s)}));
document.querySelectorAll("input[data-id]").forEach(c=>c.onchange=()=>{const o=ld();o[c.dataset.id]=c.checked;sv(o);render()})}
document.addEventListener("DOMContentLoaded",()=>{document.getElementById("date").textContent=WD[now.getDay()]+", "+Dd+" de "+MO[M-1]+" de "+Y;
document.getElementById("lit").textContent=inf.season;const a=[inf.main,inf.fixed].filter(Boolean);
document.getElementById("feast").textContent=a.length?a.map(x=>x.name+(x.cls?" (Classe "+x.cls+")":"")).join(" · "):"Consulte o Ordo para o santo ou a memória do dia.";render()});
document.addEventListener("langchange",render);
