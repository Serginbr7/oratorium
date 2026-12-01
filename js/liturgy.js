// Calendário Romano universal de 1962. Datas móveis calculadas; festas fixas só as de data/feasts.js. Sempre conferir o Ordo.
const D=86400000,U=(y,m,d)=>Date.UTC(y,m-1,d)/D;
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return U(y,mo,da)}
const dow=n=>new Date(n*D).getUTCDay();
const WD=["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
const MO=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
function advent(y){const n=U(y,11,27);return n+(7-dow(n))%7}
function movable(y){const E=easter(y),P=E+49,A=advent(y),m={},s=(n,name,cls,col)=>m[n]={name,cls,col};
const o=U(y,10,31);s(o-dow(o),"Nosso Senhor Jesus Cristo Rei","I","white");
s(A,"1º Domingo do Advento","I","violet");s(A+7,"2º Domingo do Advento","I","violet");s(A+14,"Domingo Gaudete (3º do Advento)","I","rose");s(A+21,"4º Domingo do Advento","I","violet");
s(E-63,"Domingo da Septuagésima","II","violet");s(E-56,"Domingo da Sexagésima","II","violet");s(E-49,"Domingo da Quinquagésima","II","violet");s(E-46,"Quarta-feira de Cinzas","I","violet");
s(E-42,"1º Domingo da Quaresma","I","violet");s(E-35,"2º Domingo da Quaresma","I","violet");s(E-28,"3º Domingo da Quaresma","I","violet");s(E-21,"Domingo Laetare (4º da Quaresma)","I","rose");
s(E-14,"Domingo da Paixão","I","violet");s(E-7,"Domingo de Ramos","I","red");s(E-3,"Quinta-feira Santa","I","white");s(E-2,"Sexta-feira Santa","I","black");s(E-1,"Sábado Santo","I","violet");
s(E,"Domingo da Ressurreição (Páscoa)","I","white");s(E+7,"Domingo in Albis (Oitava da Páscoa)","I","white");s(E+39,"Ascensão do Senhor","I","white");
s(P,"Domingo de Pentecostes","I","red");s(P+7,"Santíssima Trindade","I","white");s(P+11,"Corpus Christi","I","white");s(P+19,"Sagrado Coração de Jesus","I","white");return m}
function season(n){const y=new Date(n*D).getUTCFullYear(),E=easter(y),P=E+49;
if(n>=advent(y))return n>=U(y,12,25)?"Tempo do Natal":"Advento";if(n<=U(y,1,5))return"Tempo do Natal";
if(n<E-63)return"Tempo depois da Epifania";if(n<E-46)return"Septuagésima";if(n<E-14)return"Quaresma";if(n<E-7)return"Tempo da Paixão";if(n<E)return"Semana Santa";if(n<P)return"Tempo Pascal";return"Tempo depois de Pentecostes"}
function info(y,m,d){const n=U(y,m,d),w=dow(n),s=season(n),mv=movable(y)[n],fx=(window.FEASTS||{})[String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0")]||null;let main=mv||null;
if(!main&&w===0){const E=easter(y),P=E+49,A=advent(y);
if(s==="Tempo depois de Pentecostes"){const np=(n-P)/7,na=25-(A-n)/7;main=np<=23?{name:np+"º Domingo depois de Pentecostes",cls:"II",col:"green"}:na>=24?{name:"24º Domingo depois de Pentecostes",cls:"II",col:"green"}:{name:"Domingo depois da Epifania (retomado) — conferir o Ordo",cls:"II",col:"green"}}
else if(s==="Tempo depois da Epifania"){const k=Math.floor((n-U(y,1,6)-1)/7)+1;main=k===1?{name:"Sagrada Família",cls:"II",col:"white"}:{name:k+"º Domingo depois da Epifania",cls:"II",col:"green"}}
else if(s==="Tempo Pascal")main={name:(Math.round((n-E)/7)+1)+"º Domingo depois da Páscoa — conferir o Ordo",cls:"",col:"white"};
else main={name:"Domingo no Tempo do Natal — conferir o Ordo",cls:"",col:"white"}}
return{n,y,m,d,w,season:s,main,fixed:fx,paschal:s==="Tempo Pascal"}}
