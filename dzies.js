// 1 z 10: panel prowadzącego. Etap 1: po dwa pytania. Etap 2: kto odpowie dobrze, wskazuje następnego. Finał: zgłaszanie, potem wskazywanie.
const KEY='dzies-1',CZAS=10000;let S=null,cofka=[],last=0,tik=0;
const zapisz=()=>zachowaj(KEY,S),krok=()=>{cofka.push(JSON.stringify(S));if(cofka.length>60)cofka.shift()},zrob=f=>{krok();f();zapisz();render()};
const zywi=()=>S.g.flatMap((x,i)=>x.out?[]:[i]),ilu=n=>n>=5?3:2,Q=()=>S.q===null?null:WIEDZA[S.q];
const PZ=[[1,'Łatwy'],[2,'Średni'],[3,'Trudny'],['r','Coraz trudniej'],['m','Wszystko']];
function losPyt(){const p=S.poz==='r'?S.et:S.poz;let l=WIEDZA.map((_,i)=>i).filter(i=>p==='m'||WIEDZA[i].p===p),w=l.filter(i=>!S.uzyte.includes(i));if(!w.length){S.uzyte=S.uzyte.filter(i=>!l.includes(i));w=l}const i=tas(w)[0];S.uzyte.push(i);zachowaj('dzies-uzyte',S.uzyte);return i}
function nowa(u){nieAuto();S={tryb:TRYB,g:u.g.map(x=>({n:x.n,a:x.a,sz:3,pk:0,ok:0,tr:0,out:0,et:0})),poz:u.poz,ileF:u.ileF,zost:u.ileF,fi:ilu(u.g.length),uzyte:wczytaj('dzies-uzyte')||[],et:1,nr:0,kolej:-1,nom:null,jeden:false,wyl:0,ekran:'tytul',kon:false};nastepny();cofka=[];dzwiek('wejscie');zapisz();render()}
const MOZE=['pyt','leci','czas'];
// ——— przebieg ———
function nastepny(){S.q=null;S.ost=null;S.ms=CZAS;S.f='gotowi';S.wyb=S.buz=false;S.kto=null;const n=S.g.length;
 if(S.et===1){if(S.nr<2*n){S.kto=S.nr%n;return}if(S.g.some(x=>x.ok))S.g.forEach(x=>{if(!x.ok){x.out=++S.wyl;x.et=1}});S.et=2;S.ekran='etap';if(zywi().length>S.fi)return kto2();return doFinalu()}
 if(S.et===2)return zywi().length<=S.fi?doFinalu():kto2();
 if(zywi().length<=1||S.zost<=0)return meta();if(S.nom!==null)S.wyb=true;else S.buz=true}
function kto2(){if(S.nom!==null){S.wyb=true;return}const z=zywi();S.kto=z.find(i=>i>S.kolej)??z[0];S.kolej=S.kto}
function doFinalu(){S.et=3;S.nom=null;S.jeden=false;S.zost=S.ileF;zywi().forEach(i=>{const x=S.g[i];x.pk=x.sz;x.sz=3;x.tr=0});S.ekran='etap';S.wyb=false;S.kto=null;if(zywi().length<=1)return meta();S.buz=true}
function meta(){if(!S.kon){S.kon=true;zywi().forEach(i=>S.g[i].pk+=S.g[i].sz*10)}S.buz=S.wyb=false;setTimeout(()=>{if(S?.kon&&S.ekran!=='koniec'&&S.ekran!=='wyniki')pokazKoniec()},60)}
const zadaj=()=>zrob(()=>{S.q=losPyt();S.f='pyt';S.ms=CZAS;dzwiek('punkty')});
function licz(){S.f='leci';S.ms=CZAS;last=performance.now();tik=10;dzwiek('start')}
const mozna=i=>S.ekran==='gra'&&!S.g[i]?.out&&!!S.g[i]&&(S.f==='gotowi'&&S.wyb&&(S.et===3||i!==S.nom)||S.f==='pyt'&&S.buz&&S.kto===null);
function klikGracz(i){if(!mozna(i))return;if(S.wyb)zrob(()=>{S.kto=i;S.wyb=false;S.q=losPyt();S.f='pyt';S.ms=CZAS;dzwiek('punkty')});else zrob(()=>{S.kto=i;licz();dzwiek('beczka')})}
function ocena(ok){if(S.ekran!=='gra'||!MOZE.includes(S.f)||S.kto===null)return;zrob(()=>{const i=S.kto,x=S.g[i];let pk=0;S.f=ok?'dobrze':'zle';dzwiek(ok?'sukces':'blad');
 if(S.et===1){S.nr++;if(ok)x.ok++;else x.sz--}
 else if(S.et===2){if(ok)S.nom=i;else strata(i)}
 else{S.zost--;const sam=S.nom===i;if(S.nom===null){if(ok){pk=10;x.tr++;if(S.jeden||x.tr>=3){S.nom=i;S.jeden=false}}else strata(i)}else if(ok){pk=sam&&zywi().length>1?20:10;S.nom=i}else{strata(i);if(sam){S.nom=null;S.jeden=true}}x.pk+=pk}
 S.ost={kto:i,ok,pk,out:!!x.out}})}
function strata(i){const x=S.g[i];x.sz--;if(x.sz<=0){x.sz=0;x.out=++S.wyl;x.et=S.et}}
const nikt=()=>{if(S.f==='pyt'&&S.buz)zrob(()=>{S.zost--;S.f='nikt';dzwiek('porazka')})};
function dalej(){if(S.ekran==='koniec'||S.ekran==='wyniki')return;if(S.ekran!=='gra'){zrob(()=>{S.ekran=S.ekran==='etap'?'gra':'etap';dzwiek('runda')});return}
 if(S.f==='gotowi'){if(!S.wyb)zadaj()}else if(S.f==='pyt'){if(S.kto!==null)zrob(licz)}else if(['dobrze','zle','nikt'].includes(S.f))zrob(nastepny)}
function cofnij(){if(!cofka.length)return;nieAuto();S=JSON.parse(cofka.pop());if(S.f==='leci'){S.f='pyt';S.ms=CZAS;if(S.buz)S.kto=null}zapisz();render()}
setInterval(()=>{if(S?.f!=='leci'||S.ekran!=='gra')return;const n=performance.now();S.ms-=n-last;last=n;const s=Math.ceil(S.ms/1000);if(s!==tik){tik=s;if(s>0)dzwiek(s<4?'sek':'tik',s)}if(S.ms<=0){S.ms=0;S.f='czas';dzwiek('klakson');zapisz();render();return}const e=$('#pz');if(e)e.textContent=s;wyslij()},50);
// ——— koniec ———
function zwyc(){const z=zywi();if(z.length===1)return z;const l=z.length?z:S.g.map((_,i)=>i),w=i=>S.et===3?S.g[i].pk:S.g[i].sz,m=Math.max(...l.map(w));return l.filter(i=>w(i)===m)}
function tabela(){const z=zwyc(),et=x=>x.out?x.et:S.et,l=S.g.map((x,i)=>({x,i,w:z.includes(i)?1:0})).sort((a,b)=>b.w-a.w||et(b.x)-et(a.x)||b.x.pk-a.x.pk||(b.x.out||99)-(a.x.out||99));return{tyt:S.kon?'Wyniki końcowe':'Wyniki',kol:['Etap','Punkty'],w:l.map((o,k)=>({n:o.x.n,k:KOLG[o.i],m:o.w?1:k+1,c:[et(o.x)===3?'Finał':'Etap '+et(o.x),et(o.x)===3?o.x.pk:'–']}))}}
function pokazKoniec(){nieAuto();S.ekran='koniec';dzwiek('wielka');zapisz();render();zaplanuj(CZAS_WYGRANEJ,()=>{if(S?.ekran==='koniec'){dzwiek('punkty');S.ekran='wyniki';zapisz();render()}})}
function widok(){if(!S)return{ekran:'czekaj'};const po=['dobrze','zle','nikt'].includes(S.f);return{ekran:S.ekran,et:S.et,f:S.f,g:S.g.map(x=>({n:x.n,a:x.a,sz:x.sz,pk:x.pk,out:!!x.out})),kto:S.kto,nom:S.nom,wyb:S.wyb,buz:S.buz,q:S.ekran==='gra'&&Q()?Q().q:'',odp:S.ekran==='gra'&&po?Q().o:'',ms:S.ms,zost:S.zost,fi:S.fi,nr:S.nr,ost:S.ost,zw:S.ekran==='koniec'?zwyc():null,tab:S.ekran==='wyniki'?tabela():null}}
// ——— ustawienia ———
function setup(){const z=wczytaj(KEY),u=wczytaj('dzies-ust')||{g:['Mama','Tata','Babcia','Dziadek','Ola','Kuba'].map((n,i)=>({n,a:[1,0,4,3,8,10][i]})),poz:1,ileF:20};
 const rys=()=>{app.innerHTML=pasek()+opisGry()+`<form class="setup"><h2>Ustawienia gry</h2>${wyborTrybu()}${ZAW.html(u,2,10,undefined,'Kliknij ludzika, żeby go zmienić. Najlepiej gra się od 5 osób.')}<h3>Poziom pytań</h3>${zakladki('poz',PZ,u.poz)}<h3>Pytań w finale</h3>${zakladki('ilef',[[10,'10'],[20,'20'],[30,'30'],[40,'40, jak w TV']],u.ileF)}<section class="zapr">${uczTu}</section><button class="b glowny">Zaczynamy</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}</form>`;podepnijPasek();ZAW.podepnij(u,10,rys);
 app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{ZAW.cz(u);u.poz=+b.dataset.poz||b.dataset.poz;rys()});app.querySelectorAll('[data-ilef]').forEach(b=>b.onclick=()=>{ZAW.cz(u);u.ileF=+b.dataset.ilef;rys()});
 $('form').onsubmit=e=>{e.preventDefault();ZAW.cz(u);u.g=ZAW.gotowi(u);zachowaj('dzies-ust',u);nowa(u)};if(z)$('#wzn').onclick=()=>{S=z;if(z.tryb&&z.tryb!==TRYB)ustawTryb(z.tryb);if(S.f==='leci'){S.f='pyt';S.ms=CZAS;if(S.buz)S.kto=null}render()}};rys()}
// ——— ekran prowadzącego ———
const lampy=x=>`<span class="lampy" aria-label="Szanse: ${x.sz}">${[0,1,2].map(i=>`<i class="${i<x.sz&&!x.out?'on':''}"></i>`).join('')}</span>`;
const stan=()=>{const g=S.g,k=S.kto===null?null:esc(g[S.kto].n),nm=S.nom===null?null:esc(g[S.nom].n);if(S.kon)return'Koniec gry.';return{gotowi:S.wyb?`<b>${nm}</b> wskazuje, kto odpowiada. Kliknij tę osobę${S.et===3?'. Może też wziąć pytanie na siebie, wtedy jest za 20 punktów':''}.`:S.buz?'Pytanie do wszystkich finalistów. Kto pierwszy się zgłosi, odpowiada.':`Teraz odpowiada <b>${k}</b>. Pokaż pytanie i przeczytaj je na głos.`,
 pyt:S.buz?'Przeczytaj pytanie i kliknij osobę, która zgłosiła się pierwsza. Czas ruszy sam.':`Przeczytaj pytanie, potem włącz 10 sekund. Odpowiada <b>${k}</b>.`,leci:`Odpowiada <b>${k}</b>. Czas leci.`,czas:`Czas minął! <b>${k}</b> nie zdąża z odpowiedzią. Kliknij „Źle” albo „Dobrze”, jeśli odpowiedź jednak padła w czasie.`,
 dobrze:`Dobrze!${S.ost?.pk?` +${S.ost.pk} punktów.`:''} ${S.et===1?'':S.nom===S.kto?`<b>${k}</b> wskazuje następną osobę.`:''}`,zle:S.ost?.out?`Źle. <b>${k}</b> odpada z gry.`:`Źle. <b>${k}</b> traci szansę.`,nikt:'Nikt nie wiedział. Nikt nie traci szansy.'}[S.f]};
function render(){if(!S){setup();wyslij();return}
 if(!$('#lewa')){app.innerHTML=pasek()+`<main><section id="lewa"></section><aside>${ekranTV}${uczTu}<h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="koniec">Zwycięzcę</button><button class="b" data-e="wyniki">Wyniki</button></div><details class="popr"><summary>Popraw szanse i punkty</summary><div id="pkt"></div></details><button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;podepnijPasek();$('#tv').onclick=otworzTV;
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(S.f==='leci'){S.f='czas';S.ms=0}if(b.dataset.e==='koniec')return pokazKoniec();nieAuto();S.ekran=b.dataset.e;zapisz();render()});$('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){nieAuto();S=null;cofka=[];localStorage.removeItem(KEY);render()}}}
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 $('#pkt').innerHTML=S.g.map((x,i)=>`<div style="--k:${KOLG[i]}"><span class="pn">${esc(x.n)}</span><button class="b" data-s="${i},-1" aria-label="Zabierz szansę: ${esc(x.n)}">−</button>${lampy(x)}<button class="b" data-s="${i},1" aria-label="Dodaj szansę: ${esc(x.n)}">+</button>${S.et===3?`<button class="b" data-p="${i},-10">−10</button><b>${x.pk}</b><button class="b" data-p="${i},10">+10</button>`:''}</div>`).join('');
 app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.s.split(',').map(Number);zrob(()=>{const x=S.g[i];x.sz=Math.max(0,Math.min(3,x.sz+d));if(d>0){x.out=0;x.et=0}else if(!x.sz&&!x.out){x.out=++S.wyl;x.et=S.et}})});app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.p.split(',').map(Number);zrob(()=>S.g[i].pk=Math.max(0,S.g[i].pk+d))});
 const ek=S.ekran,q=Q(),oc=MOZE.includes(S.f)&&S.kto!==null,etn=S.et===3?'Finał':'Etap '+S.et;let h='';
 if(ek!=='gra'){const op={tytul:'Na telewizorze jest ekran tytułowy.',zasady:'Przeczytaj zasady na głos, potem idź dalej.',etap:{1:'Etap 1: każdy dostaje dwa pytania. Zła odpowiedź zabiera szansę. Kto nie odpowie na żadne, odpada.',2:`Etap 2: kto odpowie dobrze, wskazuje następną osobę. Gramy, aż zostanie ${S.fi===3?'trójka':'dwójka'}.`,3:'Finał: każdy ma znowu trzy szanse. Trzy dobre odpowiedzi dają prawo wskazywania.'}[S.et],koniec:'Na telewizorze leci konfetti. Tabela wyników pokaże się sama za chwilę.',wyniki:'Na telewizorze jest tabela wyników.'}[ek];
  h=`<div class="nag"><h2>${ek==='koniec'?'Mamy zwycięzcę!':ek==='wyniki'?'Tabela wyników':etn}</h2></div><p class="co">${op}</p>${ek==='koniec'||ek==='wyniki'?'':`<div class="duze"><button class="duzy zielony" id="dal">${ek==='etap'?'Gramy':'Dalej'}<kbd>Spacja</kbd></button></div>`}`}
 else{h=`<div class="nag"><h2>${etn}</h2><span>${S.et===1?`Pytanie ${Math.min(2*S.g.length,S.nr+(S.ost?0:1))} z ${2*S.g.length}`:S.et===2?`W grze: ${zywi().length}, do finału ${S.fi}`:`Zostało pytań: ${S.zost}`}</span></div>${q?`<div class="wied"><p class="pytanie">${esc(q.q)}</p><p class="wodp"><small>Odpowiedź, widzisz ją tylko Ty</small><b>${esc(q.o)}</b></p></div>`:''}
  <p class="co ${S.f==='czas'?'minal':''}">${stan()}</p>${S.f==='leci'?`<div class="licz"><strong id="pz">${Math.ceil(S.ms/1000)}</strong></div>`:''}
  <div class="duze">${oc?`${S.f==='pyt'?'<button class="duzy" id="dal" style="--k:#1f6f86">Start, 10 sekund<kbd>Spacja</kbd></button>':''}<button class="duzy zielony" id="dob">Dobrze<kbd>Enter</kbd></button><button class="duzy k0" id="zle">Źle<kbd>X</kbd></button>`:S.f==='pyt'?'<button class="duzy szary" id="nik">Nikt się nie zgłosił</button>':S.wyb&&S.f==='gotowi'||S.kon?'':`<button class="duzy zielony" id="dal">${S.f==='gotowi'?'Pokaż pytanie':'Dalej'}<kbd>Spacja</kbd></button>`}</div>
  <div class="gr10 ${S.g.some((_,i)=>mozna(i))?'wybor':''}">${S.g.map((x,i)=>`<button data-kl="${i}" ${mozna(i)?'':'disabled'} class="${x.out?'out':''} ${S.kto===i?'akt':''} ${S.nom===i?'nom':''}" style="--k:${KOLG[i]}">${ludzik(x.a)}<b>${esc(x.n)}</b>${lampy(x)}${S.et===3&&!x.out?`<span>${x.pk} pkt</span>`:''}<kbd>${(i+1)%10}</kbd></button>`).join('')}</div>
  <div class="akcje">${S.f==='pyt'?'<button class="b" id="inne">Zmień pytanie</button>':''}<button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij<kbd>Backspace</kbd></button></div>`}
 $('#lewa').innerHTML=h;const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};on('#dal',dalej);on('#dob',()=>ocena(true));on('#zle',()=>ocena(false));on('#nik',nikt);on('#cofnij',cofnij);on('#inne',()=>zrob(()=>{S.q=losPyt()}));app.querySelectorAll('[data-kl]').forEach(b=>b.onclick=()=>klikGracz(+b.dataset.kl));wyslij()}
function klawisz(k){if(!S)return false;if(k===' '){dalej();return true}if(k==='Backspace'){cofnij();return true}if(S.ekran!=='gra')return false;if(k==='Enter'){if(MOZE.includes(S.f)&&S.kto!==null){ocena(true);return true}return false}if(k.toLowerCase()==='x'){ocena(false);return true}if(/^\d$/.test(k)){klikGracz((+k+9)%10);return true}return false}
// ——— telefony ———
const nrGracza=p=>S.g.findIndex(x=>norm(x.n)===norm(p.n));
function dlaGracza(p){const i=nrGracza(p),gra=S.ekran==='gra';return{nr:i,moja:gra&&i>=0&&S.kto===i,klik:gra&&i>=0&&S.buz&&S.f==='pyt'&&S.kto===null&&!S.g[i].out,wsk:gra&&i>=0&&S.wyb&&S.f==='gotowi'&&S.nom===i?S.g.flatMap((_,j)=>mozna(j)?[j]:[]):null}}
function odGracza(p,d){if(!S)return;const i=nrGracza(p);if(i<0)return;if(d.klik!==undefined&&S.buz&&S.kto===null)klikGracz(i);else if(Number.isInteger(d.wsk)&&S.wyb&&S.nom===i)klikGracz(d.wsk)}
render();
