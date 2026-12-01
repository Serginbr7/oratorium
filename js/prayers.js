const cats=(document.querySelector("main").dataset.cats||"").split("|");
function render(){const l=Lang.get();document.getElementById("list").innerHTML=cats.map(c=>`<h2>${esc(c)}</h2>`+PRAYERS.filter(p=>p.cat===c).map(p=>`<div class="prayer">${prayerHTML(p,l)}</div>`).join("")).join("")}
document.addEventListener("langchange",render);document.addEventListener("DOMContentLoaded",render);
