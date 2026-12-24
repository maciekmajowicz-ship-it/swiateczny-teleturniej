// 5 sekund: panel prowadzącego. Zasady jak w grze planszowej: 3 odpowiedzi w 5 sekund, a jak się nie uda, gra następny gracz, z nowym hasłem
const KEY='piec-1';let S=null,cofka=[],last=0,tik=0;const KOL=['#ff4d6d','#2ec4b6','#ffb703','#8338ec','#3a86ff','#fb5607','#38b000','#d90fa0'];
const zapisz=()=>zachowaj(KEY,S),krok=()=>{cofka.push(JSON.stringify(S));if(cofka.length>40)cofka.shift()},zrob=f=>{krok();f();zapisz();render()};
const PULE=[[1,'Łatwy'],[2,'Średni'],[3,'Trudny'],['m','Mieszany'],['s','Świąteczny']];
function haslo(){let l=(S.poz==='m'?[1,2,3]:[S.poz]).flatMap(p=>PIEC[p].split('|')),w=l.filter(x=>!S.uzyte.includes(x));if(!w.length){S.uzyte=S.uzyte.filter(x=>!l.includes(x));w=l}const h=tas(w)[0];S.uzyte.push(h);return h}
function nowa(n,cel,poz){S={g:n.map(x=>({n:x,p:0})),cel,poz,uzyte:[],kto:0,od:0,proby:0,f:'gotowi',ms:5000,tr:0,ekran:'tytul',ost:null};S.h=haslo();cofka=[];dzwiek('wejscie');zapisz();render()}
function widok(){if(!S)return{ekran:'czekaj'};return{ekran:S.ekran,g:S.g,cel:S.cel,kto:S.kto,f:S.f,ms:S.ms,tr:S.tr,h:S.f==='gotowi'?'':S.h,ost:S.ost,proby:S.proby}}
const nast=i=>(i+1)%S.g.length;
function dalej(){if(S.ekran==='koniec')return;if(S.ekran!=='gra'){S.ekran='gra';zapisz();render();return}
 if(S.f==='gotowi')zrob(()=>{S.f='haslo';dzwiek('punkty')});
 else if(S.f==='haslo')zrob(()=>{S.f='leci';S.ms=5000;S.tr=0;last=performance.now();tik=5;dzwiek('sek',5)});
 else if(S.f==='dobrze')zrob(()=>{S.od=S.kto=nast(S.od);S.proby=0;S.h=haslo();S.f='gotowi';S.ost=null;S.tr=0;S.ms=5000});
 else if(S.f==='zle')zrob(()=>{S.od=S.kto=nast(S.kto);S.proby=0;S.h=haslo();S.f='gotowi';S.ost=null;S.tr=0;S.ms=5000})}
function plus(){if(S.f!=='leci'&&S.f!=='czas')return;S.tr++;dzwiek('trafione',S.tr);if(S.tr>=3)zalicz();else{zapisz();render()}}
function minus(){if((S.f==='leci'||S.f==='czas')&&S.tr){S.tr--;zapisz();render()}}
function punkt(i){S.g[i].p++;if(S.g[i].p>=S.cel){S.ekran='koniec';setTimeout(()=>dzwiek('wygrana'),500)}}
function zalicz(){if(!['leci','czas'].includes(S.f))return;zrob(()=>{S.tr=3;S.f='dobrze';S.ost=S.kto;dzwiek('sukces');punkt(S.kto)})}
function nieudane(){if(!['leci','czas'].includes(S.f))return;zrob(()=>{dzwiek('porazka');S.f='zle'})}
const inne=()=>{if(['gotowi','haslo'].includes(S.f))zrob(()=>{S.h=haslo()})};
setInterval(()=>{if(S?.f!=='leci'||S.ekran!=='gra')return;const n=performance.now();S.ms-=n-last;last=n;const s=Math.ceil(S.ms/1000);if(s!==tik){tik=s;if(s>0)dzwiek('sek',s)}if(S.ms<=0){S.ms=0;S.f='czas';dzwiek('klakson');zapisz();render();return}const e=$('#pz');if(e)e.textContent=(S.ms/1000).toFixed(1).replace('.',',');wyslij()},33);
function setup(){const z=wczytaj(KEY),u=wczytaj('piec-ust')||{n:['Mama','Tata','Babcia','Ja'],cel:10,poz:1};const rys=()=>{app.innerHTML=pasek()+opisGry()+`<form class="setup"><h2>Ustawienia gry</h2>
 <h3>Gracze albo drużyny (od 2 do 8)</h3><div class="nazwy">${u.n.map((x,i)=>`<label style="--k:${KOL[i]}">Gracz ${i+1}<span class="zx"><input data-g="${i}" maxlength="14" value="${esc(x)}">${u.n.length>2?`<button type="button" class="b" data-usun="${i}" aria-label="Usuń gracza ${i+1}">✕</button>`:''}</span></label>`).join('')}</div>${u.n.length<8?'<button type="button" class="b" id="dodaj">Dodaj gracza</button>':''}${GR.length>1?`<button type="button" class="b" id="zpok">Wstaw uczestników z pokoju (${Math.min(8,GR.length)})</button>`:''}
 <h3>Poziom haseł</h3>${zakladki('poz',PULE,u.poz)}<h3>Do ilu punktów</h3>${zakladki('cel',[[5,'5'],[10,'10'],[15,'15'],[20,'20']],u.cel)}
 <button class="b glowny">Zaczynamy</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}</form>`;podepnijPasek();
 const cz=()=>{u.n=[...app.querySelectorAll('[data-g]')].map(e=>e.value)};app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{cz();u.poz=+b.dataset.poz||b.dataset.poz;rys()});app.querySelectorAll('[data-cel]').forEach(b=>b.onclick=()=>{cz();u.cel=+b.dataset.cel;rys()});
 app.querySelectorAll('[data-usun]').forEach(b=>b.onclick=()=>{cz();u.n.splice(+b.dataset.usun,1);rys()});if($('#zpok'))$('#zpok').onclick=()=>{u.n=(polaczeni().length>1?polaczeni():GR).slice(0,8).map(p=>p.n);rys()};if($('#dodaj'))$('#dodaj').onclick=()=>{cz();u.n.push('');rys();app.querySelector(`[data-g="${u.n.length-1}"]`).focus()};
 $('form').onsubmit=e=>{e.preventDefault();cz();u.n=u.n.map((x,i)=>x.trim()||'Gracz '+(i+1));zachowaj('piec-ust',u);nowa(u.n,u.cel,u.poz)};if(z)$('#wzn').onclick=()=>{S=z;if(S.f==='leci')S.f='haslo';render()}};rys()}
function render(){if(!S){setup();wyslij();return}
 if(!$('#lewa')){app.innerHTML=pasek()+`<main><section id="lewa"></section><aside>${ekranTV}${uczTu}<h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="koniec">Zwycięzcę</button></div><h3>Poziom kolejnych haseł</h3><div id="poziomy"></div><h3>Punkty</h3><div id="pkt"></div><button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;podepnijPasek();$('#tv').onclick=otworzTV;
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(S.f==='leci')S.f='haslo';S.ekran=b.dataset.e;if(S.ekran==='koniec')dzwiek('wygrana');zapisz();render()});$('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){S=null;cofka=[];localStorage.removeItem(KEY);render()}}}
 $('#poziomy').innerHTML=zakladki('poz',PULE,S.poz);app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{if(S.f==='leci')return;S.poz=+b.dataset.poz||b.dataset.poz;if(S.f==='gotowi')S.h=haslo();zapisz();render()});
 $('#pkt').innerHTML=S.g.map((x,i)=>`<div class="${i===S.kto?'akt':''}" style="--k:${KOL[i]}"><button data-kto="${i}">${esc(x.n)}</button><button class="b" data-p="${i},-1" aria-label="Odejmij punkt">−</button><b>${x.p}</b><button class="b" data-p="${i},1" aria-label="Dodaj punkt">+</button></div>`).join('');
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const[i,x]=b.dataset.p.split(',').map(Number);zrob(()=>S.g[i].p=Math.max(0,S.g[i].p+x))});app.querySelectorAll('[data-kto]').forEach(b=>b.onclick=()=>{if(S.f!=='leci')zrob(()=>{S.kto=S.od=+b.dataset.kto;S.proby=0;if(['dobrze','zle','czas'].includes(S.f)){S.h=haslo();S.f='gotowi'}S.tr=0;S.ost=null;S.ms=5000})});
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 const g=S.g[S.kto],oc=['leci','czas'].includes(S.f),koniec=S.ekran==='koniec';const nap=S.ekran!=='gra'?'Pokaż grę':{gotowi:'Pokaż hasło',haslo:'Start, 5 sekund',dobrze:'Następny gracz',zle:`Następny gracz: ${esc(S.g[nast(S.kto)].n)}`}[S.f];
 $('#lewa').innerHTML=`<div class="nag"><h2>${koniec?'Koniec gry':`Odpowiada: ${esc(g.n)}`}</h2><span>Gramy do ${S.cel}</span></div><div class="zad"><small>Wymień trzy</small><p class="tajne">${esc(S.h)}</p></div>
 <p class="co">${koniec?'Zwycięzca jest na telewizorze.':{gotowi:'Hasło widzisz tylko Ty. Pokaż je i przeczytaj na głos.',haslo:'Przeczytaj hasło na głos i od razu włącz czas.',leci:'Klikaj „Dobra odpowiedź” za każdą poprawną.',czas:'Czas minął. Zdążył czy nie?',dobrze:`Punkt: ${esc(S.g[S.ost??0].n)}!`,zle:'Nie udało się. Następna osoba dostanie nowe hasło.'}[S.f]}</p>
 ${oc?`<div class="licz"><strong id="pz">${(S.ms/1000).toFixed(1).replace('.',',')}</strong><div>${[0,1,2].map(i=>`<i class="${i<S.tr?'on':''}"></i>`).join('')}</div></div><div class="duze"><button class="duzy zielony" id="plus">Dobra odpowiedź<kbd>Spacja</kbd></button><button class="duzy k0" id="nie">Nie udało się<kbd>X</kbd></button></div><div class="akcje"><button class="b dobrze" id="zal">Zalicz wszystko<kbd>Enter</kbd></button><button class="b" id="minus" ${S.tr?'':'disabled'}>Odejmij jedną</button></div>`:koniec?'':`<div class="duze"><button class="duzy zielony" id="dal">${nap}<kbd>Spacja</kbd></button></div>`}
 <div class="akcje">${['gotowi','haslo'].includes(S.f)?'<button class="b" id="inne">Zmień hasło</button>':''}<button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij<kbd>Backspace</kbd></button></div>`;
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};dopasuj('.tajne');on('#dal',dalej);on('#plus',plus);on('#nie',nieudane);on('#zal',zalicz);on('#minus',minus);on('#inne',inne);on('#cofnij',cofnij);wyslij()}
function cofnij(){if(!cofka.length)return;S=JSON.parse(cofka.pop());if(S.f==='leci'){S.f='czas';S.ms=0}zapisz();render()}
// ——— telefony uczestników ———
function dlaGracza(p){const i=S.g.findIndex(x=>norm(x.n)===norm(p.n));return{moja:i===S.kto&&S.ekran==='gra',nr:i,nast:i>=0&&i===nast(S.kto)}}
function klawisz(k){if(!S)return false;if(k===' '){if(S.ekran==='gra'&&['leci','czas'].includes(S.f))plus();else dalej();return true}if(S.ekran!=='gra'&&k!=='Backspace')return false;if(k==='Enter'&&['leci','czas'].includes(S.f)){zalicz();return true}if(k.toLowerCase()==='x'){nieudane();return true}if(k==='Backspace'){cofnij();return true}return false}
render();
