// Familiada: panel prowadzącego. Zasady jak w telewizji (pojedynek, 3 błędy, przejęcie, runda 4 ×2, od 5 ×3, finał 15 i 20 s, 200 pkt)
const KEY='familiada-1';let S=null,cofka=[],last=0,wpis=['','','','',''],tikS=0;
const zapisz=()=>zachowaj(KEY,S),krok=()=>{cofka.push(JSON.stringify(S));if(cofka.length>40)cofka.shift()};
const Q=()=>FAMILIADA[S.q],inna=t=>1-t,mnoznik=r=>r<4?1:r===4?2:3;
function losujPyt(){let l=FAMILIADA.map((q,i)=>i).filter(i=>FAMILIADA[i].p===S.poz&&!S.uzyte.includes(i));if(!l.length)l=FAMILIADA.map((q,i)=>i).filter(i=>!S.uzyte.includes(i));if(!l.length){S.uzyte=[];l=FAMILIADA.map((q,i)=>i)}const i=tas(l)[0];S.uzyte.push(i);return i}
function czysta(){Object.assign(S,{f:'pojedynek',zgl:null,tura:null,poj:[null,null],proby:0,kto:null,odk:[],bl:0,duzy:false,suma:0,wyn:null,pokaz:false})}
function nowa(n,cel,poz){nieAuto();S={n,cel,poz,pkt:[0,0],runda:1,uzyte:[],ekran:'tytul',fin:null};S.q=losujPyt();czysta();cofka=[];dzwiek('wejscie');zapisz();render()}
function zrob(f){krok();f();zapisz();render()}
function widok(){if(!S)return{ekran:'czekaj'};const v={ekran:S.ekran,zw:S.ekran==='koniec'?zwyc():null,n:S.n,pkt:S.pkt,runda:S.runda,mn:mnoznik(S.runda),cel:S.cel};
 if(S.ekran==='gra'){const o=Q().o;Object.assign(v,{q:S.pokaz?Q().q:'',odp:o.map((x,i)=>S.odk.includes(i)?x:null),suma:S.suma,bl:S.bl,duzy:S.duzy,kto:S.kto,f:S.f,tura:S.tura,zgl:S.zgl,wyn:S.wyn,blysk:S.blysk})}
 if(S.ekran==='wyniki')v.tab=tabela();
 if(S.ekran==='final'){const F=S.fin;v.fin={kto:F.kto,gr:F.gr,ms:F.ms,run:F.run,w:[0,1].map(g=>g===0&&F.gr===1&&!F.po?[0,1,2,3,4].map(()=>({z:1})):[0,1,2,3,4].map(k=>{const x=F.w[g][k],s=F.ods[g];return s>k*2+1?{t:x?.t||'------',p:x?.p||0}:s>k*2?{t:x?.t||'------',p:null}:null})),suma:sumaF(),wyg:F.wyg}}
 return v}
const zwyc=()=>S.fin?.koniec?[S.fin.kto]:S.pkt[0]===S.pkt[1]?[0,1]:[S.pkt[0]>S.pkt[1]?0:1];
function tabela(){const z=zwyc(),F=S.fin?.koniec,l=[0,1].map(t=>({n:S.n[t],k:['#c3202c','#1f63c9'][t],m:z.includes(t)?1:2,c:[S.pkt[t],...(F?[S.fin.kto===t?sumaF():'–']:[])]})).sort((a,b)=>a.m-b.m);return{tyt:F?'Wyniki końcowe':'Wyniki',kol:['Punkty',...(F?['Finał']:[])],w:l,dop:F?(S.fin.wyg?'Finał wygrany!':'W finale zabrakło '+(200-sumaF())+' pkt'):''}}
function pokazKoniec(){nieAuto();if(S.fin)S.fin.run=false;S.ekran='koniec';dzwiek('wielka');zapisz();render();zaplanuj(CZAS_WYGRANEJ,()=>{if(S?.ekran==='koniec'){dzwiek('punkty');S.ekran='wyniki';zapisz();render()}})}
const sumaF=()=>[0,1].reduce((a,g)=>a+S.fin.w[g].reduce((b,x,k)=>b+(S.fin.ods[g]>k*2+1?(x?.p||0):0),0),0);
// ——— rundy ———
function zglos(t){if(S.ekran!=='gra'||S.f!=='pojedynek'||S.zgl!==null)return;zrob(()=>{S.zgl=S.tura=t;S.pokaz=true;dzwiek('beczka')})}
function wygrywa(t){S.wyn=t;S.pkt[t]+=S.suma;S.f='koniec';setTimeout(()=>dzwiek('runda'),650)}
function poPojedynku(){const[a,b]=S.poj,t=S.tura,o=inna(t);
 if(S.poj[t]===0||S.poj[o]!==null){if(a===99&&b===99){S.proby++;S.poj=[null,null];S.tura=S.zgl;if(S.proby>=2)S.f='zmiana';return}
  S.kto=(a??99)<(b??99)?0:1;S.f=S.odk.length===Q().o.length?'gra':'decyzja'}else S.tura=o}
function odkryj(i){if(S.ekran!=='gra'||S.odk.includes(i)||i>=Q().o.length||S.f==='zmiana'||S.f==='decyzja'||(S.f==='pojedynek'&&S.tura===null))return;
 zrob(()=>{S.odk.push(i);S.blysk=null;dzwiek('dzynk');if(S.f==='koniec')return;S.suma+=Q().o[i].p*mnoznik(S.runda);
 if(S.f==='pojedynek'){S.poj[S.tura]=i;poPojedynku()}else if(S.f==='przejecie')wygrywa(inna(S.kto));else if(S.odk.length===Q().o.length)wygrywa(S.kto)})}
function blad(){if(S.ekran!=='gra'||!['pojedynek','gra','przejecie'].includes(S.f)||(S.f==='pojedynek'&&S.tura===null))return;
 zrob(()=>{dzwiek('blad');if(S.f==='pojedynek'){S.blysk={t:S.tura,id:Math.random()};S.poj[S.tura]=99;poPojedynku()}else if(S.f==='gra'){S.bl++;if(S.bl>=3)S.f='przejecie'}else{S.duzy=true;wygrywa(S.kto)}})}
const gramy=t=>zrob(()=>{S.kto=t;S.f='gra';dzwiek('punkty')});
const zmienPyt=i=>zrob(()=>{S.q=i??losujPyt();if(!S.uzyte.includes(S.q))S.uzyte.push(S.q);czysta()});
const dalej=()=>zrob(()=>{S.runda++;S.q=losujPyt();czysta();dzwiek('runda')});
// ——— finał ———
const doFinalu=t=>zrob(()=>{const q=[];for(let i=0;i<5;i++)q.push(losujPyt());wpis=['','','','',''];S.fin={kto:t,q,gr:0,ms:15000,run:false,w:[[],[]],ods:[0,0],po:false,koniec:false,wyg:false};S.ekran='final';dzwiek('wejscie')});
function finStart(){const F=S.fin;if(F.run){F.run=false;dzwiek('stop')}else if(F.ms>0&&!F.ods[F.gr]){F.run=true;last=performance.now();dzwiek('start')}zapisz();render()}
const powt=(k,t)=>S.fin.gr===1&&S.fin.w[0][k]?.p>0&&norm(S.fin.w[0][k].t)===norm(t);
function finOdp(k,t,p){const F=S.fin;if(F.ods[F.gr])return;if(t&&powt(k,t)){dzwiek('powtorka');return}F.w[F.gr][k]=t?{t,p}:null;zapisz();render()}
function odslon(){const F=S.fin;if(F.run)return;const s=F.ods[F.gr];if(s>=10)return;
 zrob(()=>{const G=S.fin;G.ods[G.gr]++;if(G.gr===1)G.po=true;if(s%2===0)dzwiek('dzynk');else dzwiek(G.w[G.gr][(s-1)/2]?.p?'punkty':'blad');if(G.ods[G.gr]===10&&(G.gr===1||sumaF()>=200)){G.wyg=sumaF()>=200;G.koniec=true;setTimeout(()=>dzwiek(G.wyg?'wygrana':'runda'),700);zaplanuj(6000,()=>{if(S?.ekran==='final'&&S.fin?.koniec)pokazKoniec()})}})}
const drugi=()=>zrob(()=>{const F=S.fin;F.gr=1;F.ms=20000;F.run=false;wpis=['','','','','']});
setInterval(()=>{const F=S?.fin;if(!F?.run||S.ekran!=='final')return;const n=performance.now();F.ms-=n-last;last=n;const s=Math.ceil(F.ms/1000);if(s!==tikS){tikS=s;if(s>0)dzwiek('tik')}if(F.ms<=0){F.ms=0;F.run=false;dzwiek('blad');zapisz();render()}else{const e=$('#finz');if(e)e.textContent=s}wyslij()},50);
// ——— ekran prowadzącego ———
function setup(){const z=wczytaj(KEY),u=wczytaj('fam-ust')||{n:['Czerwoni','Niebiescy'],cel:300,poz:1};const rys=()=>{app.innerHTML=pasek()+opisGry()+`<form class="setup"><h2>Ustawienia gry</h2>
 <div class="nazwy"><label class="k0">Drużyna czerwona<input id="n0" maxlength="14" value="${esc(u.n[0])}"></label><label class="k1">Drużyna niebieska<input id="n1" maxlength="14" value="${esc(u.n[1])}"></label></div><section id="famtel"></section>
 <h3>Poziom pytań</h3>${zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],u.poz)}<h3>Ile punktów daje finał</h3>${zakladki('cel',[[100,'100, krótko'],[200,'200'],[300,'300, jak w TV']],u.cel)}
 <button class="b glowny">Zaczynamy</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}<p class="pom">Punkty przy odpowiedziach są przygotowane na potrzeby gry, a nie z prawdziwej ankiety.</p></form>`;podepnijPasek();
 const cz=()=>{u.n=[$('#n0').value,$('#n1').value]};app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{cz();u.poz=+b.dataset.poz;rys()});app.querySelectorAll('[data-cel]').forEach(b=>b.onclick=()=>{cz();u.cel=+b.dataset.cel;rys()});
 $('form').onsubmit=e=>{e.preventDefault();cz();u.n=u.n.map((x,i)=>x.trim()||['Czerwoni','Niebiescy'][i]);zachowaj('fam-ust',u);nowa(u.n,u.cel,u.poz)};if(z)$('#wzn').onclick=()=>{S=z;if(S.fin)S.fin.run=false;render()}};rys()}
function panelRundy(){const q=Q(),T=t=>`<b class="tk${t}">${esc(S.n[t])}</b>`;let co='',btn='';
 if(S.f==='pojedynek'&&S.zgl===null){co='Przeczytaj pytanie. Kto pierwszy się zgłosił?';btn=`<button class="duzy k0" data-zgl="0">${esc(S.n[0])}<kbd>A</kbd></button><button class="duzy k1" data-zgl="1">${esc(S.n[1])}<kbd>L</kbd></button>`}
 else if(S.f==='pojedynek')co=`Pojedynek: odpowiada ${T(S.tura)}. Kliknij odpowiedź na liście albo „Błąd”.`;
 else if(S.f==='decyzja'){co=`Pojedynek wygrywa ${T(S.kto)}. Gracie czy oddajecie pytanie?`;btn=`<button class="duzy zielony" id="gramy">Gramy</button><button class="duzy szary" id="oddaj">Oddajemy</button>`}
 else if(S.f==='gra')co=`Odpowiada ${T(S.kto)}. Błędy: ${S.bl} z 3.${S.bl===2?` ${T(inna(S.kto))} może się już naradzać.`:''}`;
 else if(S.f==='przejecie')co=`Trzy błędy! ${T(inna(S.kto))} ma jedną odpowiedź, żeby przejąć ${S.suma} pkt.`;
 else if(S.f==='zmiana'){co='Cztery złe odpowiedzi. Zmieniamy pytanie.';btn='<button class="duzy zielony" id="inne">Nowe pytanie</button>'}
 else{const g=S.pkt.findIndex(x=>x>=S.cel);co=`Rundę wygrywa ${T(S.wyn)}: +${S.suma} pkt. ${S.odk.length<q.o.length?'Odkryj pozostałe odpowiedzi (bez punktów).':''}`;btn=(g>=0?`<button class="duzy zielony" data-fin="${g}">Finał: ${esc(S.n[g])}</button>`:'')+`<button class="duzy ${g>=0?'szary':'zielony'}" id="dalej">Następna runda</button>`}
 const klik=!['zmiana','decyzja'].includes(S.f)&&!(S.f==='pojedynek'&&S.tura===null);
 return`<div class="nag"><h2>Runda ${S.runda}${mnoznik(S.runda)>1?`, punkty ×${mnoznik(S.runda)}`:''}</h2><span>W puli: ${S.suma}</span></div><p class="pytanie">${esc(q.q)}</p><div class="rz"><button class="b" id="pokaz">${S.pokaz?'Ukryj pytanie na TV':'Pokaż pytanie na TV'}</button><button class="b" id="zmien">Zmień pytanie</button></div>
 <p class="co">${co}</p>${btn?`<div class="duze">${btn}</div>`:''}
 <div class="fodp">${q.o.map((o,i)=>`<button data-o="${i}" class="${S.odk.includes(i)?'jest':''}" ${klik&&!S.odk.includes(i)?'':'disabled'}><kbd>${i+1}</kbd><span>${esc(o.t)}</span><b>${o.p}</b></button>`).join('')}</div>
 <div class="akcje"><button class="b blad" id="blad" ${klik&&S.f!=='koniec'?'':'disabled'}>Błąd<kbd>X</kbd></button><button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij<kbd>Backspace</kbd></button></div>`}
function panelFinalu(){const F=S.fin,g=F.gr,s=F.ods[g];let co=F.koniec?(F.wyg?`Wygrana! ${sumaF()} punktów.`:`Koniec finału: ${sumaF()} punktów, zabrakło ${200-sumaF()}.`):s===10?'Pierwsza osoba skończyła. Zawołaj drugą, tablica zakryje odpowiedzi.':s?'Odsłaniaj odpowiedzi po kolei.':g?'Druga osoba, 20 sekund. Nie może powtórzyć odpowiedzi pierwszej.':'Pierwsza osoba, 15 sekund. Druga wychodzi z pokoju.';
 return`<div class="nag"><h2>Finał: ${esc(S.n[F.kto])}</h2><span>Razem: ${sumaF()} z 200</span></div><p class="co">${co}</p>
 <div class="akcje finakc">${s||F.koniec?'':`<button class="b stopstart ${F.run?'stoi':''}" id="finstart" ${F.ms<=0?'disabled':''}>${F.run?'Zatrzymaj czas':'Włącz czas'}<kbd>F2</kbd></button><strong id="finz">${Math.ceil(F.ms/1000)}</strong>`}${s<10&&!F.run?`<button class="b dobrze" id="odslon">${s%2?'Pokaż punkty':'Odsłoń odpowiedź'}<kbd>Enter</kbd></button>`:''}${s===10&&!g&&!F.koniec?'<button class="b dobrze" id="drugi">Druga osoba</button>':''}<button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij</button></div>
 ${F.q.map((qi,k)=>{const q=FAMILIADA[qi],w=F.w[g][k];return`<div class="fpyt"><p>${k+1}. ${esc(q.q)}</p><div>${q.o.map((o,i)=>`<button data-f="${k},${i}" class="${w?.t===o.t?'wybr':''}" ${s?'disabled':''} ${powt(k,o.t)?'data-powt="1"':''}>${esc(o.t)} <b>${o.p}</b></button>`).join('')}<input data-w="${k}" id="w${k}" maxlength="11" aria-label="Inna odpowiedź na pytanie ${k+1}" placeholder="inna (0 pkt)" value="${esc(w&&!w.p?w.t:wpis[k])}" ${s?'disabled':''}></div></div>`}).join('')}`}
function render(){if(!S){setup();wyslij();return}if(S.ekran==='kod')S.ekran='gra';const fok=document.activeElement?.id;
 if(!$('#lewa')){app.innerHTML=pasek()+`<header><div id="druz"></div></header><main><section id="lewa"></section><aside><section id="famtel"></section>${ekranTV}<h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="final">Finał</button><button class="b" data-e="koniec">Zwycięzcę</button><button class="b" data-e="wyniki">Wyniki</button></div><h3>Poziom kolejnych pytań</h3><div id="poziomy"></div><details id="lista"><summary>Wybierz pytanie z listy</summary><div></div></details><h3>Dźwięki</h3><div class="rz">${[['wejscie','Czołówka'],['brawa','Brawa'],['blad','Błąd'],['dzynk','Dobra']].map(([k,n])=>`<button class="b" data-dz="${k}">${n}</button>`).join('')}</div><button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;podepnijPasek();
  $('#tv').onclick=otworzTV;app.querySelectorAll('[data-dz]').forEach(b=>b.onclick=()=>dzwiek(b.dataset.dz));
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(b.dataset.e==='final'&&!S.fin){const g=S.pkt[0]>=S.pkt[1]?0:1;if(confirm('Przejść od razu do finału? Zagra: '+S.n[g]))doFinalu(g);return}if(b.dataset.e==='koniec')return pokazKoniec();nieAuto();if(S.fin)S.fin.run=false;S.ekran=b.dataset.e;zapisz();render()});
  $('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){S=null;cofka=[];localStorage.removeItem(KEY);render()}};
  $('#lista').ontoggle=()=>{if($('#lista').open)$('#lista div').innerHTML=[1,2,3].map(p=>`<h4>${POZIOMY[p]}</h4>`+FAMILIADA.map((q,i)=>q.p===p?`<button data-q="${i}">${esc(q.q)}</button>`:'').join('')).join('')};
  $('#lista').onclick=e=>{const i=e.target.dataset?.q;if(i===undefined)return;if(S.ekran==='final')return;if(S.odk.length&&S.f!=='koniec'&&!confirm('Ta runda już trwa. Zmienić pytanie?'))return;S.ekran='gra';zmienPyt(+i)}}
 rysujPrzyciski();$('#druz').innerHTML=S.n.map((n,t)=>`<div class="dr d${t} ${(S.ekran==='final'?S.fin.kto===t:S.kto===t||S.tura===t&&S.f==='pojedynek')?'akt':''}"><div class="wyb"><small>Punkty</small><b>${esc(n)}</b></div><span class="zeg">${S.pkt[t]}</span><div class="kor"><button data-p="${t},5">+5</button><button data-p="${t},-5">−5</button><button data-n="${t}" class="szer">Zmień nazwę</button></div></div>`).join('');
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const[t,x]=b.dataset.p.split(',').map(Number);zrob(()=>S.pkt[t]=Math.max(0,S.pkt[t]+x))});
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const t=+b.dataset.n,n=prompt('Nazwa drużyny',S.n[t]);if(n?.trim())zrob(()=>S.n[t]=n.trim().slice(0,14))});
 $('#poziomy').innerHTML=zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],S.poz);app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{S.poz=+b.dataset.poz;zapisz();render()});
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 $('#lewa').innerHTML=S.ekran==='final'?panelFinalu():S.ekran==='gra'?panelRundy():`<div class="nag"><h2>${S.ekran==='koniec'?'Mamy zwycięzcę!':S.ekran==='wyniki'?'Tabela wyników':S.ekran==='zasady'?'Zasady na telewizorze':'Witamy w Familiadzie'}</h2></div><p class="co">${S.ekran==='zasady'?'Przeczytaj zasady na głos, potem pokaż grę.':S.ekran==='koniec'?'Na telewizorze leci konfetti. Tabela wyników pokaże się sama za chwilę.':S.ekran==='wyniki'?'Na telewizorze jest tabela wyników.':'Na telewizorze widać tablicę tytułową.'}</p><div class="duze"><button class="duzy zielony" id="dogry">${S.fin?'Wróć do finału':'Pokaż grę'}</button></div>`;
 $('#lewa').insertAdjacentHTML('beforeend',`<section id="sciaga" aria-label="Ściąga prowadzącego">${S.ekran==='gra'||S.ekran==='final'?sciaga():''}</section>`);
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};
 app.querySelectorAll('[data-zgl]').forEach(b=>b.onclick=()=>zglos(+b.dataset.zgl));app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>odkryj(+b.dataset.o));app.querySelectorAll('[data-fin]').forEach(b=>b.onclick=()=>doFinalu(+b.dataset.fin));
 on('#gramy',()=>gramy(S.kto));on('#oddaj',()=>gramy(inna(S.kto)));on('#inne',()=>zmienPyt());on('#zmien',()=>{if(!S.odk.length||S.f==='koniec'||confirm('Ta runda już trwa. Zmienić pytanie?'))zmienPyt()});on('#dalej',dalej);on('#blad',blad);on('#cofnij',cofnij);on('#pokaz',()=>{S.pokaz=!S.pokaz;zapisz();render()});on('#dogry',()=>{S.ekran=S.fin?'final':'gra';zapisz();render()});
 on('#finstart',finStart);on('#odslon',odslon);on('#drugi',drugi);
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.f.split(',').map(Number),o=FAMILIADA[S.fin.q[k]].o[i],w=S.fin.w[S.fin.gr][k];wpis[k]='';w?.t===o.t?finOdp(k,null):finOdp(k,o.t,o.p)});
 app.querySelectorAll('[data-w]').forEach(e=>{e.oninput=()=>{const k=+e.dataset.w,x=e.value.trim();wpis[k]=e.value;S.fin.w[S.fin.gr][k]=x?{t:x,p:0}:null;app.querySelectorAll(`[data-f^="${k},"]`).forEach(b=>b.classList.remove('wybr'));zapisz()};e.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();ev.stopPropagation();($('#w'+(+e.dataset.w+1))||e).focus()}}});
 if(fok&&/^w\d$/.test(fok)&&$('#'+fok)&&!$('#'+fok).disabled)$('#'+fok).focus();wyslij()}
function cofnij(){if(!cofka.length)return;nieAuto();const run=S.fin?.run;S=JSON.parse(cofka.pop());if(S.fin&&run)S.fin.run=false;zapisz();render()}
function klawisz(k){if(!S)return false;const l=k.toLowerCase();if(S.ekran==='final'){if(k==='F2'){if(!S.fin.ods[S.fin.gr])finStart();return true}if(k==='Enter'&&!S.fin.run&&document.activeElement?.tagName!=='BUTTON'){if(S.fin.ods[S.fin.gr]<10)odslon();return true}return false}
 if(S.ekran!=='gra')return false;if(k==='Backspace'){cofnij();return true}if(l==='a'){zglos(0);return true}if(l==='l'){zglos(1);return true}if(l==='x'){blad();return true}if(/^[1-6]$/.test(k)){odkryj(+k-1);return true}return false}
// ——— telefony uczestników ———
// Do pojedynku podchodzi za każdym razem kolejna osoba z drużyny.
const doPojedynku=t=>{const l=zDruzyny(t);return l.length?l[(S.runda-1+S.proby)%l.length]:null};
// Domyślnie naciska każdy telefon. Można ograniczyć do osób, które podeszły do pojedynku.
let FP=wczytaj('fam-kto')||'wszyscy';const mozeKlik=p=>FP==='wszyscy'||p.d==='oba'||doPojedynku(dr(p))?.id===p.id;
const uzbrojony=p=>S.ekran==='gra'&&S.f==='pojedynek'&&S.zgl===null&&mozeKlik(p);
function rysujPrzyciski(){const e=$('#famtel');if(!e)return;const l=[...GR].sort((a,b)=>online(b)-online(a));
 e.innerHTML=`<h3>Przyciski w telefonach</h3>`+(!POK.peer?'<p>Telefony zamienią się w czerwony i niebieski przycisk. Gra sama pokaże, kto nacisnął pierwszy.</p><button type="button" class="b glowny" data-ft="start">Włącz przyciski w telefonach</button>':POK.stan==='ok'?`<div class="ftkod"><strong>${ladnyKod()}</strong><span>Na telefonie: „Dołącz”, potem ten kod.</span></div><button type="button" class="b ${POK.lobby?'wybr':'glowny'}" data-ft="qr">${POK.lobby?'Schowaj kod z telewizora':'Pokaż kod QR na telewizorze'}</button>`:POK.stan==='lacze'?'<p>Włączam…</p>':'<p>Nie udało się połączyć. Możesz używać klawiszy A i L.</p><button type="button" class="b" data-okno="U">Sprawdź pokój</button>')
 +'<button type="button" class="b" data-okno="U">Zaproś do gry</button>'+(l.length?l.map(p=>`<div class="ftel ${online(p)?'on':''}"><b>${esc(p.n)}</b><small>${online(p)?'połączony':'niepołączony'}</small><div>${[[0,'Czerwony'],[1,'Niebieski'],['oba','Oba']].map(([k,n])=>`<button type="button" class="fk${k}" data-ft="kol,${p.id},${k}" aria-pressed="${dr(p)===k}">${n}</button>`).join('')}</div></div>`).join('')+`<small>Kto może nacisnąć</small><div class="zakl"><button type="button" data-ft="kto,wszyscy" aria-pressed="${FP==='wszyscy'}">Każdy</button><button type="button" data-ft="kto,para" aria-pressed="${FP==='para'}">Tylko po jednym</button></div>`:'')}
document.addEventListener('click',e=>{const k=e.target.closest?.('[data-ft]')?.dataset.ft;if(!k)return;const[a,b,c]=k.split(',');if(a==='start')pokojStart();if(a==='qr')POK.lobby=!POK.lobby;if(a==='kol'){const p=GR.find(p=>p.id===b);if(p)p.d=c==='oba'?c:+c;zapiszGr()}if(a==='kto'){FP=b;zachowaj('fam-kto',b)}odswiez();if($('#sciaga')&&S)$('#sciaga').innerHTML=['gra','final'].includes(S.ekran)?sciaga():'';wyslij()});
function dlaGracza(p,v){const d=dr(p),para=[0,1].map(t=>doPojedynku(t)?.n||''),o={para,moj:S.f==='pojedynek'&&mozeKlik(p),klik:uzbrojony(p)};
 // druga osoba z finału nie może podejrzeć odpowiedzi pierwszej
 if(v.fin&&S.fin.gr===0&&!S.fin.koniec&&(d===S.fin.kto||d==='oba')){o.v={...v,fin:{...v.fin,w:[[0,1,2,3,4].map(()=>({z:1})),v.fin.w[1]],suma:'?'}};o.zakryte=true}return o}
function odGracza(p,d){if(!S||!uzbrojony(p)||(d.klik!==0&&d.klik!==1))return;const t=dr(p);if(t==='oba'||t===d.klik)zglos(d.klik)}
let uczK='';function poUczestnikach(){rysujPrzyciski();const k=polaczeni().map(p=>p.id+p.d).join();if(k!==uczK){uczK=k;if($('#sciaga'))$('#sciaga').innerHTML=sciaga()}}
// ——— ściąga prowadzącego ———
let such=tas([...SUCHARY.keys()]),suchO=false;
function sciaga(){const n=S.n,q=Q(),kto=[0,1].map(t=>doPojedynku(t)?.n),para=kto[0]&&kto[1]?`${kto[0]} i ${kto[1]}`:'po jednej osobie z każdej drużyny',o=S.kto===null?0:inna(S.kto);let mow='',rob='',war=[];
 const brak=[0,1].map(t=>Math.max(0,S.cel-S.pkt[t]));
 if(S.ekran==='final'){const F=S.fin,s=F.ods[F.gr],b=Math.max(0,200-sumaF());
  mow=F.koniec?(F.wyg?'Mamy to! Wielkie brawa dla zwycięzców!':'Niewiele zabrakło. Brawa za walkę!'):s===10?'Zapraszam drugą osobę!':s?(s%2?'Ile osób odpowiedziało tak samo?':'Sprawdzamy następną odpowiedź.'):F.gr?'Masz 20 sekund. Jeśli usłyszysz sygnał, podaj inną odpowiedź.':'Masz 15 sekund na pięć pytań. Czas rusza po pierwszym pytaniu.';
  rob=F.koniec?'Kliknij „Zwycięzcę”, żeby zakończyć grę na telewizorze.':s===10?'Kliknij „Druga osoba”. Tablica zakryje pierwsze odpowiedzi.':s?'Enter odsłania na zmianę odpowiedź i punkty.':F.run?'Klikaj odpowiedź, którą słyszysz. Inną wpisz w pole. Brak odpowiedzi: czytaj dalej.':'Przeczytaj pierwsze pytanie i wciśnij F2.';
  war=[`Do wygranej brakuje ${b} pkt.`,F.gr?`Druga osoba musi zdobyć średnio ${Math.ceil(b/5)} pkt na pytanie.`:'Druga osoba nie może słyszeć odpowiedzi. Niech wyjdzie z pokoju.']}
 else{const zost=q.o.filter((_,i)=>!S.odk.includes(i)),pz=zost.reduce((a,x)=>a+x.p,0),m=mnoznik(S.runda);
  if(S.f==='pojedynek'&&S.zgl===null){mow=S.pokaz?q.q:`${FP==='wszyscy'?'Obie drużyny':'Do pojedynku zapraszam: '+para}${FP==='wszyscy'?', ręce na przyciski!':'. Ręce na przyciski!'}`;rob='Przeczytaj pytanie. Telefony same pokażą, kto był pierwszy. Bez telefonów: A to czerwoni, L to niebiescy.'}
  else if(S.f==='pojedynek'){mow=`${n[S.tura]}, słucham!`;rob='Jest na liście: kliknij ją lub wciśnij jej numer. Nie ma: X. Po odpowiedzi numer 1 pojedynek od razu się kończy.'}
  else if(S.f==='decyzja'){mow=`${n[S.kto]}, gracie czy oddajecie?`;rob='Kto gra, ten odpowiada po kolei i może popełnić trzy błędy.'}
  else if(S.f==='gra'){mow=S.bl===2?`${n[S.kto]}, macie dwa błędy. ${n[o]}, naradzajcie się!`:`Kolejna osoba z drużyny ${n[S.kto]}, proszę.`;rob='Teraz odpowiada jedna osoba, bez podpowiadania. Na odpowiedź daj około 5 sekund.'}
  else if(S.f==='przejecie'){mow=`${n[o]}, jedna wspólna odpowiedź. Co mówicie?`;rob='Trafią: biorą całą pulę. Nie trafią: pula zostaje u przeciwników.'}
  else if(S.f==='zmiana'){mow='Trudne pytanie! Bierzemy następne.';rob='Kliknij „Nowe pytanie”.'}
  else{mow=`${S.suma} punktów dla drużyny ${n[S.wyn]}! Zobaczmy, czego zabrakło.`;rob='Odkryj resztę odpowiedzi od dołu, potem „Następna runda”.'}
  war=[S.f==='koniec'?'':`Zakryte: ${zost.length} odp. za ${pz*m} pkt.`,...[0,1].map(t=>`${n[t]}: ${brak[t]?`do finału ${brak[t]} pkt`:'mają już finał'}.`),m>1?`Punkty w tej rundzie liczą się ×${m}.`:'','Uznaj odpowiedź, która znaczy to samo, np. „kompot” zamiast „kompot z suszu”.'].filter(Boolean)}
 const c=SUCHARY[such[0]];
 return`<div class="scm"><h3>Powiedz</h3><blockquote>${esc(mow)}</blockquote></div><div><h3>Zrób</h3><p>${esc(rob)}</p></div><div><h3>Warto wiedzieć</h3><ul>${war.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="sucharek"><h3>Suchar na przerwę</h3><p>${esc(c.q)} ${suchO?`<b>${esc(c.o)}</b>`:''}</p><div class="rz"><button class="b" data-such="o">${suchO?'Ba-dum-tss':'Pokaż puentę'}</button><button class="b" data-such="n">Inny suchar</button></div></div>`}
document.addEventListener('click',e=>{const k=e.target.dataset?.such;if(!k||!S)return;if(k==='n'){such.push(such.shift());suchO=false}else if(suchO)dzwiek('suchar');else suchO=true;$('#sciaga').innerHTML=sciaga()});
render();rysujPrzyciski();
