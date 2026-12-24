// Familiada: panel prowadzącego. Zasady jak w telewizji (pojedynek, 3 błędy, przejęcie, runda 4 ×2, od 5 ×3, finał 15 i 20 s, 200 pkt)
const KEY='familiada-1';let S=null,cofka=[],last=0,wpis=['','','','',''],tikS=0;
const zapisz=()=>zachowaj(KEY,S),krok=()=>{cofka.push(JSON.stringify(S));if(cofka.length>40)cofka.shift()};
const Q=()=>FAMILIADA[S.q],inna=t=>1-t,mnoznik=r=>r<4?1:r===4?2:3;
const KATF=()=>[['','Wszystkie'],...FAMKAT.map(k=>[k,k])];
function losujPyt(){const w=FAMILIADA.map((q,i)=>i),z=f=>w.filter(i=>f(FAMILIADA[i])&&!S.uzyte.includes(i)),k=q=>!S.kat||q.k===S.kat;let l=z(q=>k(q)&&q.p===S.poz);if(!l.length&&S.kat)l=z(k);if(!l.length)l=z(q=>q.p===S.poz);if(!l.length)l=z(()=>true);if(!l.length){S.uzyte=[];l=w}const i=tas(l)[0];S.uzyte.push(i);return i}
function czysta(){Object.assign(S,{f:'pojedynek',zgl:null,tura:null,poj:[null,null],proby:0,kto:null,odk:[],bl:0,duzy:false,suma:0,wyn:null,pokaz:false,para:[null,null],teraz:null,prop:null,juz:null,klikN:'',klikI:''})}
function nowa(n,cel,poz,kat){nieAuto();S={tryb:TRYB,byl:{},byo:{},nr:0,n,cel,poz,kat:kat||'',pkt:[0,0],runda:1,uzyte:[],ekran:'tytul',fin:null};S.q=losujPyt();czysta();cofka=[];dzwiek('wejscie');zapisz();render()}
function zrob(f){krok();f();zapisz();render()}
function widok(){if(!S)return{ekran:'czekaj'};const v={ekran:S.ekran,zw:S.ekran==='koniec'?zwyc():null,n:S.n,pkt:S.pkt,runda:S.runda,mn:mnoznik(S.runda),cel:S.cel};
 if(S.ekran==='gra'){const o=Q().o;Object.assign(v,{q:S.pokaz?Q().q:'',odp:o.map((x,i)=>S.odk.includes(i)?x:null),suma:S.suma,bl:S.bl,duzy:S.duzy,kto:S.kto,f:S.f,tura:S.tura,zgl:S.zgl,wyn:S.wyn,blysk:S.blysk,klikN:S.klikN||'',klikI:S.klikI||''});const m=odpowiada();if(m)v.mowi={n:m.n,t:S.prop?.t||''}}
 if(S.ekran==='wyniki')v.tab=tabela();
 if(S.ekran==='final'){const F=S.fin;v.fin={kto:F.kto,gr:F.gr,ms:F.ms,max:F.max||(F.gr?20000:15000),run:F.run,w:[0,1].map(g=>g===0&&F.gr===1&&!F.po?[0,1,2,3,4].map(()=>({z:1})):[0,1,2,3,4].map(k=>{const x=F.w[g][k],s=F.ods[g];return s>k*2+1?{t:x?.t||'------',p:x?.p||0}:s>k*2?{t:x?.t||'------',p:null}:null})),suma:sumaF(),wyg:F.wyg}}
 return v}
const zwyc=()=>S.fin?.koniec?[S.fin.kto]:S.pkt[0]===S.pkt[1]?[0,1]:[S.pkt[0]>S.pkt[1]?0:1];
function tabela(){const z=zwyc(),F=S.fin?.koniec,l=[0,1].map(t=>({n:S.n[t],k:['#c3202c','#1f63c9'][t],m:z.includes(t)?1:2,c:[S.pkt[t],...(F?[S.fin.kto===t?sumaF():'–']:[])]})).sort((a,b)=>a.m-b.m);return{tyt:F?'Wyniki końcowe':'Wyniki',kol:['Punkty',...(F?['Finał']:[])],w:l,dop:F?(S.fin.wyg?'Finał wygrany!':'W finale zabrakło '+(200-sumaF())+' pkt'):''}}
function pokazKoniec(){nieAuto();if(S.fin)S.fin.run=false;S.ekran='koniec';dzwiek('wielka');zapisz();render();zaplanuj(CZAS_WYGRANEJ,()=>{if(S?.ekran==='koniec'){dzwiek('punkty');S.ekran='wyniki';zapisz();render()}})}
const sumaF=()=>[0,1].reduce((a,g)=>a+S.fin.w[g].reduce((b,x,k)=>b+(S.fin.ods[g]>k*2+1?(x?.p||0):0),0),0);
// ——— rundy ———
function zglos(t,p){if(S.ekran!=='gra'||S.f!=='pojedynek'||S.zgl!==null)return;zrob(()=>{S.zgl=S.tura=t;S.pokaz=true;S.klikN=p?.n||'';S.klikI=p?.id||'';[0,1].forEach(i=>stempel('byl',doPojedynku(i)));dzwiek('beczka')})}
function wygrywa(t){S.wyn=t;S.pkt[t]+=S.suma;S.f='koniec';setTimeout(()=>dzwiek('runda'),650)}
function poPojedynku(){const[a,b]=S.poj,t=S.tura,o=inna(t);
 if(S.poj[t]===0||S.poj[o]!==null){if(a===99&&b===99){S.proby++;S.poj=[null,null];S.tura=S.zgl;if(S.proby>=2)S.f='zmiana';return}
  S.kto=(a??99)<(b??99)?0:1;S.f=S.odk.length===Q().o.length?'gra':'decyzja'}else S.tura=o}
function odkryj(i){if(S.ekran!=='gra'||S.odk.includes(i)||i>=Q().o.length||S.f==='zmiana'||S.f==='decyzja'||(S.f==='pojedynek'&&S.tura===null))return;
 zrob(()=>{poRuchu();S.odk.push(i);S.blysk=null;dzwiek('dzynk');if(S.f==='koniec')return;S.suma+=Q().o[i].p*mnoznik(S.runda);
 if(S.f==='pojedynek'){S.poj[S.tura]=i;poPojedynku()}else if(S.f==='przejecie')wygrywa(inna(S.kto));else if(S.odk.length===Q().o.length)wygrywa(S.kto)})}
function blad(){if(S.ekran!=='gra'||!['pojedynek','gra','przejecie'].includes(S.f)||(S.f==='pojedynek'&&S.tura===null))return;
 zrob(()=>{poRuchu();dzwiek('blad');if(S.f==='pojedynek'){S.blysk={t:S.tura,id:Math.random()};S.poj[S.tura]=99;poPojedynku()}else if(S.f==='gra'){S.bl++;if(S.bl>=3)S.f='przejecie'}else{S.duzy=true;wygrywa(S.kto)}})}
const gramy=t=>zrob(()=>{S.kto=t;S.f='gra';S.teraz=null;dzwiek('punkty')});
const zmienPyt=i=>zrob(()=>{S.q=i??losujPyt();if(!S.uzyte.includes(S.q))S.uzyte.push(S.q);czysta()});
const dalej=()=>zrob(()=>{S.runda++;S.q=losujPyt();czysta();dzwiek('runda')});
// ——— finał ———
const doFinalu=t=>zrob(()=>{const q=[];for(let i=0;i<5;i++)q.push(losujPyt());wpis=['','','','',''];S.fin={kto:t,q,gr:0,ms:15000,run:false,w:[[],[]],ods:[0,0],po:false,koniec:false,wyg:false};const l=ludzie(t);S.fin.os=[l[0]?.id||'brak',l[1]?.id||'brak'];finPrzygotuj(0);S.ekran='final';dzwiek('wejscie')});
function finStart(){const F=S.fin;if(F.run){F.run=false;dzwiek('stop')}else if(F.ms>0&&!F.ods[F.gr]){F.run=true;last=performance.now();dzwiek('start')}zapisz();render()}
const powt=(k,t)=>S.fin.gr===1&&S.fin.w[0][k]?.p>0&&norm(S.fin.w[0][k].t)===norm(t);
function finOdp(k,t,p){const F=S.fin;if(F.ods[F.gr])return;if(t&&powt(k,t)){dzwiek('powtorka');return}F.w[F.gr][k]=t?{t,p}:null;zapisz();render()}
function odslon(){const F=S.fin;if(F.run)return;const s=F.ods[F.gr];if(s>=10)return;
 zrob(()=>{const G=S.fin;G.ods[G.gr]++;if(G.gr===1)G.po=true;if(s%2===0)dzwiek('dzynk');else dzwiek(G.w[G.gr][(s-1)/2]?.p?'punkty':'blad');if(G.ods[G.gr]===10&&(G.gr===1||sumaF()>=200)){G.wyg=sumaF()>=200;G.koniec=true;setTimeout(()=>dzwiek(G.wyg?'wygrana':'runda'),700);zaplanuj(6000,()=>{if(S?.ekran==='final'&&S.fin?.koniec)pokazKoniec()})}})}
const drugi=()=>zrob(()=>{const F=S.fin;finPrzygotuj(1);wpis=['','','','','']});
setInterval(()=>{const F=S?.fin;if(!F?.run||S.ekran!=='final')return;const n=performance.now();F.ms-=n-last;last=n;const s=Math.ceil(F.ms/1000);if(s!==tikS){tikS=s;if(s>0)dzwiek('tik')}if(F.ms<=0){F.ms=0;F.run=false;dzwiek('blad');zapisz();render()}else{const e=$('#finz');if(e)e.textContent=s}wyslij()},50);
// ——— ekran prowadzącego ———
function setup(){const z=wczytaj(KEY),u=wczytaj('fam-ust')||{n:['Czerwoni','Niebiescy'],cel:300,poz:1};const rys=()=>{app.innerHTML=pasek()+opisGry()+`<form class="setup"><h2>Ustawienia gry</h2>${wyborTrybu()}
 <div class="nazwy"><label class="k0">Drużyna czerwona<input id="n0" maxlength="14" value="${esc(u.n[0])}"></label><label class="k1">Drużyna niebieska<input id="n1" maxlength="14" value="${esc(u.n[1])}"></label></div><section id="famtel"></section>
 <h3>Poziom pytań</h3>${zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],u.poz)}<h3>Kategoria pytań</h3>${zakladki('kat',KATF(),u.kat||'','kafle')}<h3>Ile punktów daje finał</h3>${zakladki('cel',[[100,'100, krótko'],[200,'200'],[300,'300, jak w TV']],u.cel)}
 <button class="b glowny">Zaczynamy</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}<p class="pom">Punkty przy odpowiedziach są przygotowane na potrzeby gry, a nie z prawdziwej ankiety.</p></form>`;podepnijPasek();
 const cz=()=>{u.n=[$('#n0').value,$('#n1').value]};app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{cz();u.poz=+b.dataset.poz;rys()});app.querySelectorAll('[data-kat]').forEach(b=>b.onclick=()=>{cz();u.kat=b.dataset.kat;rys()});app.querySelectorAll('[data-cel]').forEach(b=>b.onclick=()=>{cz();u.cel=+b.dataset.cel;rys()});
 $('form').onsubmit=e=>{e.preventDefault();cz();u.n=u.n.map((x,i)=>x.trim()||['Czerwoni','Niebiescy'][i]);zachowaj('fam-ust',u);nowa(u.n,u.cel,u.poz,u.kat)};if(z)$('#wzn').onclick=()=>{S=z;if(z.tryb&&z.tryb!==TRYB)ustawTryb(z.tryb);if(S.fin)S.fin.run=false;render()}};rys()}
function panelRundy(){const q=Q(),T=t=>`<b class="tk${t}">${esc(S.n[t])}</b>`;let co='',btn='';
 if(S.f==='pojedynek'&&S.zgl===null){const pp=[0,1].map(doPojedynku);co=TRYB==='tel'&&pp[0]&&pp[1]?`Przeczytaj pytanie. Przycisk mają: <b class="tk0">${esc(pp[0].n)}</b> i <b class="tk1">${esc(pp[1].n)}</b>.`:'Przeczytaj pytanie. Kto pierwszy się zgłosił?';btn=`<button class="duzy k0" data-zgl="0">${esc(S.n[0])}<kbd>A</kbd></button><button class="duzy k1" data-zgl="1">${esc(S.n[1])}<kbd>L</kbd></button>`}
 else if(S.f==='pojedynek')co=`Pojedynek: odpowiada ${T(S.tura)}. Kliknij odpowiedź na liście albo „Błąd”.`;
 else if(S.f==='decyzja'){co=`Pojedynek wygrywa ${T(S.kto)}. Gracie czy oddajecie pytanie?`;btn=`<button class="duzy zielony" id="gramy">Gramy</button><button class="duzy szary" id="oddaj">Oddajemy</button>`}
 else if(S.f==='gra')co=`Odpowiada ${T(S.kto)}. Błędy: ${S.bl} z 3.${S.bl===2?` ${T(inna(S.kto))} może się już naradzać.`:''}`;
 else if(S.f==='przejecie')co=`Trzy błędy! ${T(inna(S.kto))} ma jedną odpowiedź, żeby przejąć ${S.suma} pkt.`;
 else if(S.f==='zmiana'){co='Cztery złe odpowiedzi. Zmieniamy pytanie.';btn='<button class="duzy zielony" id="inne">Nowe pytanie</button>'}
 else{const g=S.pkt.findIndex(x=>x>=S.cel);co=`Rundę wygrywa ${T(S.wyn)}: +${S.suma} pkt. ${S.odk.length<q.o.length?'Odkryj pozostałe odpowiedzi (bez punktów).':''}`;btn=(g>=0?`<button class="duzy zielony" data-fin="${g}">Finał: ${esc(S.n[g])}</button>`:'')+`<button class="duzy ${g>=0?'szary':'zielony'}" id="dalej">Następna runda</button>`}
 const mow=odpowiada(),pierw=S.f==='pojedynek'&&S.zgl!==null&&S.klikN?`<div class="pierwszy k${S.zgl}"><small>Pierwszy sygnał</small><b>${esc(S.klikN)}</b><span>${esc(S.n[S.zgl])}</span></div>`:'';
 const klik=!['zmiana','decyzja'].includes(S.f)&&!(S.f==='pojedynek'&&S.tura===null);
 return`<div class="nag"><h2>Runda ${S.runda}${mnoznik(S.runda)>1?`, punkty ×${mnoznik(S.runda)}`:''}</h2><span>W puli: ${S.suma}</span></div><p class="pytanie">${esc(q.q)}</p><div class="rz"><button class="b" id="pokaz">${S.pokaz?'Ukryj pytanie na TV':'Pokaż pytanie na TV'}</button><button class="b" id="zmien">Zmień pytanie</button></div>
 ${pierw}<p class="co">${co}</p>${mow?S.prop?`<div class="propo"><p>${esc(S.prop.n)} odpowiada: <b>„${esc(S.prop.t)}”</b></p><div>${S.prop.i>=0?`<button class="duzy zielony" id="ptak">Odkryj: ${esc(q.o[S.prop.i].t)}, ${q.o[S.prop.i].p}<kbd>Enter</kbd></button>`:''}<button class="duzy k0" id="pnie">Nie ma na tablicy<kbd>X</kbd></button></div><small>${S.prop.i>=0?'Gra znalazła pasującą odpowiedź.':'Gra nie znalazła takiej odpowiedzi. Jeśli znaczy to samo co któraś z listy, kliknij ją poniżej.'}</small></div>`:`<div class="propo czeka"><p>Czekam, aż <b>${esc(mow.n)}</b> wpisze odpowiedź na telefonie.</p>${S.f!=='pojedynek'&&ludzie(dr(mow)).length>1?'<button class="b" id="pnast">Następna osoba</button>':''}</div>`:''}${btn?`<div class="duze">${btn}</div>`:''}
 <div class="fodp">${q.o.map((o,i)=>`<button data-o="${i}" class="${S.odk.includes(i)?'jest':''}" ${klik&&!S.odk.includes(i)?'':'disabled'}><kbd>${i+1}</kbd><span>${esc(o.t)}</span><b>${o.p}</b></button>`).join('')}</div>
 <div class="akcje"><button class="b blad" id="blad" ${klik&&S.f!=='koniec'?'':'disabled'}>Błąd<kbd>X</kbd></button><button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij<kbd>Backspace</kbd></button></div>`}
function panelFinalu(){const F=S.fin,g=F.gr,s=F.ods[g];let co=F.koniec?(F.wyg?`Wygrana! ${sumaF()} punktów.`:`Koniec finału: ${sumaF()} punktów, zabrakło ${200-sumaF()}.`):s===10?'Pierwsza osoba skończyła. Zawołaj drugą, tablica zakryje odpowiedzi.':s?'Odsłaniaj odpowiedzi po kolei.':g?`Druga osoba, ${F.max/1000||20} sekund. Nie może powtórzyć odpowiedzi pierwszej.`:`Pierwsza osoba, ${F.max/1000||15} sekund. ${finalista(0)?'Druga nie patrzy w telewizor.':'Druga wychodzi z pokoju.'}`;
 return`<div class="nag"><h2>Finał: ${esc(S.n[F.kto])}</h2><span>Razem: ${sumaF()} z 200</span></div><p class="co">${co}</p>${ludzie(F.kto).length&&!s&&!F.run&&F.ms===F.max?`<div class="ktopok"><b>Kto odpowiada? Pytania pojawią się na telefonie tej osoby.</b><div>${ludzie(F.kto).map(x=>`<button class="b ${F.os?.[g]===x.id?'wybr':''}" data-os="${x.id}" ${g&&F.os?.[0]===x.id?'disabled':''}>${esc(x.n)}</button>`).join('')}<button class="b ${finalista(g)?'':'wybr'}" data-os="brak">Na głos, bez telefonu</button></div></div>`:''}
 <div class="akcje finakc">${s||F.koniec?'':`<button class="b stopstart ${F.run?'stoi':''}" id="finstart" ${F.ms<=0?'disabled':''}>${F.run?'Zatrzymaj czas':'Włącz czas'}<kbd>F2</kbd></button><strong id="finz">${Math.ceil(F.ms/1000)}</strong>`}${s<10&&!F.run?`<button class="b dobrze" id="odslon">${s%2?'Pokaż punkty':'Odsłoń odpowiedź'}<kbd>Enter</kbd></button>`:''}${s===10&&!g&&!F.koniec?'<button class="b dobrze" id="drugi">Druga osoba</button>':''}<button class="b" id="cofnij" ${cofka.length?'':'disabled'}>Cofnij</button></div>
 ${F.q.map((qi,k)=>{const q=FAMILIADA[qi],w=F.w[g][k];return`<div class="fpyt"><p>${k+1}. ${esc(q.q)}</p><div>${q.o.map((o,i)=>`<button data-f="${k},${i}" class="${w?.t===o.t?'wybr':''}" ${s?'disabled':''} ${powt(k,o.t)?'data-powt="1"':''}>${esc(o.t)} <b>${o.p}</b></button>`).join('')}<input data-w="${k}" id="w${k}" maxlength="11" aria-label="Inna odpowiedź na pytanie ${k+1}" placeholder="inna (0 pkt)" value="${esc(w&&!w.p?w.t:wpis[k])}" ${s?'disabled':''}></div></div>`}).join('')}`}
function render(){if(!S){setup();wyslij();return}if(S.ekran==='kod')S.ekran='gra';const fok=document.activeElement?.id;
 if(!$('#lewa')){app.innerHTML=pasek()+`<header><div id="druz"></div></header><main><section id="lewa"></section><aside><section id="famtel"></section>${ekranTV}<h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="final">Finał</button><button class="b" data-e="koniec">Zwycięzcę</button><button class="b" data-e="wyniki">Wyniki</button></div><h3>Poziom kolejnych pytań</h3><div id="poziomy"></div><h3>Kategoria kolejnych pytań</h3><div id="katf"></div><details id="lista"><summary>Wybierz pytanie z listy</summary><div></div></details><h3>Dźwięki</h3><div class="rz">${[['wejscie','Czołówka'],['brawa','Brawa'],['blad','Błąd'],['dzynk','Dobra']].map(([k,n])=>`<button class="b" data-dz="${k}">${n}</button>`).join('')}</div><button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;podepnijPasek();
  $('#tv').onclick=otworzTV;app.querySelectorAll('[data-dz]').forEach(b=>b.onclick=()=>dzwiek(b.dataset.dz));
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(b.dataset.e==='final'&&!S.fin){const g=S.pkt[0]>=S.pkt[1]?0:1;if(confirm('Przejść od razu do finału? Zagra: '+S.n[g]))doFinalu(g);return}if(b.dataset.e==='koniec')return pokazKoniec();nieAuto();if(S.fin)S.fin.run=false;S.ekran=b.dataset.e;zapisz();render()});
  $('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){S=null;cofka=[];localStorage.removeItem(KEY);render()}};
  $('#lista').ontoggle=()=>{if($('#lista').open)$('#lista div').innerHTML=FAMKAT.map(k=>`<h4>${esc(k)}</h4>`+FAMILIADA.map((q,i)=>q.k===k?`<button data-q="${i}">${esc(q.q)}</button>`:'').join('')).join('')};
  $('#lista').onclick=e=>{const i=e.target.dataset?.q;if(i===undefined)return;if(S.ekran==='final')return;if(S.odk.length&&S.f!=='koniec'&&!confirm('Ta runda już trwa. Zmienić pytanie?'))return;S.ekran='gra';zmienPyt(+i)}}
 rysujPrzyciski();$('#druz').innerHTML=S.n.map((n,t)=>`<div class="dr d${t} ${(S.ekran==='final'?S.fin.kto===t:S.kto===t||S.tura===t&&S.f==='pojedynek')?'akt':''}"><div class="wyb"><small>Punkty</small><b>${esc(n)}</b></div><span class="zeg">${S.pkt[t]}</span><div class="kor"><button data-p="${t},5">+5</button><button data-p="${t},-5">−5</button><button data-n="${t}" class="szer">Zmień nazwę</button></div></div>`).join('');
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const[t,x]=b.dataset.p.split(',').map(Number);zrob(()=>S.pkt[t]=Math.max(0,S.pkt[t]+x))});
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const t=+b.dataset.n,n=prompt('Nazwa drużyny',S.n[t]);if(n?.trim())zrob(()=>S.n[t]=n.trim().slice(0,14))});
 $('#poziomy').innerHTML=zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],S.poz);app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{S.poz=+b.dataset.poz;zapisz();render()});$('#katf').innerHTML=`<select id="katw" aria-label="Kategoria kolejnych pytań">${KATF().map(([w,t])=>`<option value="${esc(w)}" ${w===(S.kat||'')?'selected':''}>${esc(t)}</option>`).join('')}</select>`;$('#katw').onchange=e=>{S.kat=e.target.value;zapisz()};
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 $('#lewa').innerHTML=S.ekran==='final'?panelFinalu():S.ekran==='gra'?panelRundy():`<div class="nag"><h2>${S.ekran==='koniec'?'Mamy zwycięzcę!':S.ekran==='wyniki'?'Tabela wyników':S.ekran==='zasady'?'Zasady na telewizorze':'Witamy w Familiadzie'}</h2></div><p class="co">${S.ekran==='zasady'?'Przeczytaj zasady na głos, potem pokaż grę.':S.ekran==='koniec'?'Na telewizorze leci konfetti. Tabela wyników pokaże się sama za chwilę.':S.ekran==='wyniki'?'Na telewizorze jest tabela wyników.':'Na telewizorze widać tablicę tytułową.'}</p><div class="duze"><button class="duzy zielony" id="dogry">${S.fin?'Wróć do finału':'Pokaż grę'}</button></div>`;
 $('#lewa').insertAdjacentHTML('beforeend',`<section id="sciaga" aria-label="Ściąga prowadzącego">${S.ekran==='gra'||S.ekran==='final'?sciaga():''}</section>`);
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};
 app.querySelectorAll('[data-zgl]').forEach(b=>b.onclick=()=>zglos(+b.dataset.zgl));app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>odkryj(+b.dataset.o));app.querySelectorAll('[data-fin]').forEach(b=>b.onclick=()=>doFinalu(+b.dataset.fin));
 on('#gramy',()=>gramy(S.kto));on('#oddaj',()=>gramy(inna(S.kto)));on('#inne',()=>zmienPyt());on('#zmien',()=>{if(!S.odk.length||S.f==='koniec'||confirm('Ta runda już trwa. Zmienić pytanie?'))zmienPyt()});on('#dalej',dalej);on('#blad',blad);on('#cofnij',cofnij);on('#pokaz',()=>{S.pokaz=!S.pokaz;zapisz();render()});on('#dogry',()=>{S.ekran=S.fin?'final':'gra';zapisz();render()});
 on('#ptak',()=>odkryj(S.prop.i));on('#pnie',blad);on('#pnast',()=>zrob(poRuchu));app.querySelectorAll('[data-os]').forEach(b=>b.onclick=()=>zrob(()=>{S.fin.os[S.fin.gr]=b.dataset.os;finPrzygotuj(S.fin.gr)}));on('#finstart',finStart);on('#odslon',odslon);on('#drugi',drugi);
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.f.split(',').map(Number),o=FAMILIADA[S.fin.q[k]].o[i],w=S.fin.w[S.fin.gr][k];wpis[k]='';w?.t===o.t?finOdp(k,null):finOdp(k,o.t,o.p)});
 app.querySelectorAll('[data-w]').forEach(e=>{e.oninput=()=>{const k=+e.dataset.w,x=e.value.trim();wpis[k]=e.value;S.fin.w[S.fin.gr][k]=x?{t:x,p:0}:null;app.querySelectorAll(`[data-f^="${k},"]`).forEach(b=>b.classList.remove('wybr'));zapisz()};e.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();ev.stopPropagation();($('#w'+(+e.dataset.w+1))||e).focus()}}});
 if(fok&&/^w\d$/.test(fok)&&$('#'+fok)&&!$('#'+fok).disabled)$('#'+fok).focus();wyslij()}
function cofnij(){if(!cofka.length)return;nieAuto();const run=S.fin?.run;S=JSON.parse(cofka.pop());if(S.fin&&run)S.fin.run=false;zapisz();render()}
function klawisz(k){if(!S)return false;const l=k.toLowerCase();if(S.ekran==='final'){if(k==='F2'){if(!S.fin.ods[S.fin.gr])finStart();return true}if(k==='Enter'&&!S.fin.run&&document.activeElement?.tagName!=='BUTTON'){if(S.fin.ods[S.fin.gr]<10)odslon();return true}return false}
 if(S.ekran!=='gra')return false;if(k==='Enter'&&S.prop?.i>=0&&document.activeElement?.tagName!=='BUTTON'){odkryj(S.prop.i);return true}if(k==='Backspace'){cofnij();return true}if(l==='a'){zglos(0);return true}if(l==='l'){zglos(1);return true}if(l==='x'){blad();return true}if(/^[1-6]$/.test(k)){odkryj(+k-1);return true}return false}
// ——— telefony uczestników ———
// Tryb „Na telewizorze”: telefon jest tylko przyciskiem, naciska każdy, prowadzący klika resztę.
// Tryb „Na telefonach”: gra sama wyznacza osoby po kolei, a odpowiedzi wpisuje się na telefonie.
const ludzie=t=>TRYB==='tel'?zDruzyny(t):[];
const dawno=(t,m)=>{S[m]||={};return[...ludzie(t)].sort((a,b)=>(S[m][a.id]||0)-(S[m][b.id]||0))[0]||null};
const stempel=(m,p)=>{if(!p)return;S.nr=(S.nr||0)+1;(S[m]||={})[p.id]=S.nr};
// Do przycisku podchodzi za każdym razem kolejna osoba z drużyny. Gdy zagrają wszyscy, kolejka rusza od nowa.
function doPojedynku(t){if(!S||t===null||t==='oba')return null;S.para||=[null,null];let p=ludzie(t).find(x=>x.id===S.para[t]);if(!p){p=dawno(t,'byl');if(p)S.para[t]=p.id}return p}
function odpowiada(){if(!S||TRYB!=='tel'||S.ekran!=='gra')return null;if(S.f==='pojedynek')return S.tura===null?null:doPojedynku(S.tura);const t=S.f==='gra'?S.kto:S.f==='przejecie'?inna(S.kto):null;if(t===null)return null;let p=ludzie(t).find(x=>x.id===S.teraz);if(!p){p=dawno(t,'byo');S.teraz=p?.id||null}return p}
function poRuchu(){stempel('byo',odpowiada());S.teraz=null;S.prop=null;S.juz=null}
const mozeKlik=p=>TRYB==='tv'||doPojedynku(dr(p))?.id===p.id;
const uzbrojony=p=>S.ekran==='gra'&&S.f==='pojedynek'&&S.zgl===null&&mozeKlik(p);
const slowaZ=t=>norm(t).split(' ').filter(w=>w.length>3);
function znajdz(x,l){let i=l.findIndex(o=>pasuje(x,[o.t]));if(i<0){const w=slowaZ(x);i=l.findIndex(o=>slowaZ(o.t).some(a=>w.some(b=>pasuje(a,[b]))))}return i}
// finał na telefonie: pytania po kolei, pominięte wracają na koniec
const finalista=g=>S?.fin&&TRYB==='tel'?zDruzyny(S.fin.kto).find(p=>p.id===S.fin.os?.[g])||null:null;
const czasF=g=>finalista(g)?(g?50000:40000):g?20000:15000;
function finPrzygotuj(g){const F=S.fin;F.gr=g;F.run=false;F.ms=F.max=czasF(g);F.kol=[0,1,2,3,4];F.powt=false}
function finTel(d){const F=S.fin,k=F.kol?.[0];if(!F.run||d.k!==k)return;const x=String(d.odp||'').replace(/\s+/g,' ').trim().slice(0,30);F.powt=false;
 if(!x)F.kol.push(F.kol.shift());else{const o=FAMILIADA[F.q[k]].o,i=znajdz(x,o),t=i<0?x.slice(0,11):o[i].t;if(powt(k,t)){F.powt=true;dzwiek('powtorka');render();return}F.w[F.gr][k]={t,p:i<0?0:o[i].p};F.kol.shift();if(!F.kol.length){F.run=false;dzwiek('stop')}}zapisz();render()}
function dlaGracza(p,v){const d=dr(p),r={klik:uzbrojony(p),moj:S.f==='pojedynek'&&mozeKlik(p),para:[0,1].map(t=>doPojedynku(t)?.n||'')};if(TRYB==='tv')return r;
 const o=odpowiada(),F=S.fin;r.f={ja:o?.id===p.id,dec:S.ekran==='gra'&&S.f==='decyzja'&&doPojedynku(S.kto)?.id===p.id,juz:S.juz===p.id};r.pisz=r.f.ja&&!S.prop;
 if(S.ekran==='final'&&F&&!F.koniec){const x=finalista(F.gr);r.f.kto=x?.n||'';if(x?.id===p.id){r.f.fin=true;if(F.run&&F.kol?.length){r.f.k=F.kol[0];r.f.q=FAMILIADA[F.q[F.kol[0]]].q;r.f.zost=F.kol.length;r.f.powt=!!F.powt;r.pisz=true}}}
 // druga osoba z finału nie może podejrzeć odpowiedzi pierwszej
 if(v.fin&&S.fin.gr===0&&!S.fin.koniec&&d===S.fin.kto){r.v={...v,fin:{...v.fin,w:[[0,1,2,3,4].map(()=>({z:1})),v.fin.w[1]],suma:'?'}};r.zakryte=true}return r}
function odGracza(p,d){
 if(TRYB==='tv'&&(d.kol===0||d.kol===1)){p.d=d.kol;zapiszGr();odswiez();wyslij();return}
 if(!S)return;if(d.klik===0||d.klik===1){const t=dr(p);if(uzbrojony(p)&&(t==='oba'||t===d.klik))zglos(d.klik,p);return}
 if(TRYB!=='tel')return;
 if(d.dec===0||d.dec===1){if(S.ekran==='gra'&&S.f==='decyzja'&&doPojedynku(S.kto)?.id===p.id)gramy(d.dec?S.kto:inna(S.kto));return}
 if(typeof d.odp!=='string')return;if(S.ekran==='final'){if(finalista(S.fin.gr)?.id===p.id)finTel(d);return}
 const x=d.odp.replace(/\s+/g,' ').trim().slice(0,30);if(!x||S.prop||odpowiada()?.id!==p.id)return;const i=znajdz(x,Q().o);if(i>=0&&S.odk.includes(i)){S.juz=p.id;zapisz();wyslij();return}
 S.juz=null;S.prop={n:p.n,t:x,i};dzwiek('punkty');zapisz();render()}
// ——— panel telefonów u prowadzącego ———
function rysujPrzyciski(){const e=$('#famtel');if(!e)return;const tv=TRYB==='tv',l=[...GR].filter(p=>!tv||online(p)).sort((a,b)=>online(b)-online(a)),kol=tv?[[0,'Czerwony'],[1,'Niebieski'],['oba','Oba']]:[[0,druzyny()[0]],[1,druzyny()[1]]];
 e.innerHTML=`<h3>${tv?'Przycisk w telefonie':'Gracze na telefonach'}</h3>`+(!POK.peer?`<p>${tv?'Telefon zamieni się w wielki przycisk. Zobaczysz tu, kto nacisnął pierwszy.':'Każdy gracz odpowiada na swoim telefonie. Najpierw otwórz pokój.'}</p><button type="button" class="b glowny" data-ft="start">${tv?'Włącz przycisk':'Otwórz pokój'}</button>`:POK.stan==='ok'?`<div class="ftkod"><strong>${ladnyKod()}</strong><span>Na telefonie: „Dołącz”, potem ten kod.</span></div><button type="button" class="b ${POK.lobby?'wybr':'glowny'}" data-ft="qr">${POK.lobby?'Schowaj kod z telewizora':'Pokaż kod QR na telewizorze'}</button>`:POK.stan==='lacze'?'<p>Włączam…</p>':`<p>Nie udało się połączyć. Sprawdź internet i czy gra nie jest otwarta w drugim oknie.${tv?' Możesz też używać klawiszy A i L.':''}</p><button type="button" class="b" data-ft="znow">Spróbuj ponownie</button>`)
 +(tv?'':'<button type="button" class="b" data-okno="U">Zaproś do gry</button>')+l.map(p=>`<div class="ftel ${online(p)?'on':''}"><b>${esc(p.n)}</b><small>${online(p)?S&&S.ekran==='gra'&&!tv&&(S.f==='pojedynek'&&S.zgl===null?doPojedynku(dr(p))?.id===p.id:odpowiada()?.id===p.id)?'teraz gra':'połączony':'niepołączony'}</small><div class="${tv?'':'dwa'}">${kol.map(([k,n])=>`<button type="button" class="fk${k}" data-ft="kol,${p.id},${k}" aria-pressed="${dr(p)===k}">${esc(n)}</button>`).join('')}</div></div>`).join('')}
document.addEventListener('click',e=>{const k=e.target.closest?.('[data-ft]')?.dataset.ft;if(!k)return;const[a,b,c]=k.split(',');if(a==='start')pokojStart();if(a==='znow'){POK.peer?.destroy();POK.peer=null;POK.proby=0;pokojStart()}if(a==='qr')POK.lobby=!POK.lobby;if(a==='kol'){const p=GR.find(p=>p.id===b);if(p)p.d=c==='oba'?c:+c;zapiszGr()}odswiez();if(S&&$('#lewa')&&!S.fin?.run)render();else wyslij()});
let uczK='';function poUczestnikach(){rysujPrzyciski();const k=polaczeni().map(p=>p.id+p.d).join();if(k!==uczK){uczK=k;if(S&&$('#lewa')&&!S.fin?.run)setTimeout(()=>{if(S)render()})}}
// ——— ściąga prowadzącego ———
let such=tas([...SUCHARY.keys()]),suchO=false;
function sciaga(){const n=S.n,q=Q(),tel=TRYB==='tel',kto=[0,1].map(t=>doPojedynku(t)?.n),para=kto[0]&&kto[1]?`${kto[0]} i ${kto[1]}`:'po jednej osobie z każdej drużyny',o=S.kto===null?0:inna(S.kto);let mow='',rob='',war=[];
 const brak=[0,1].map(t=>Math.max(0,S.cel-S.pkt[t]));
 if(S.ekran==='final'){const F=S.fin,s=F.ods[F.gr],b=Math.max(0,200-sumaF());
  mow=F.koniec?(F.wyg?'Mamy to! Wielkie brawa dla zwycięzców!':'Niewiele zabrakło. Brawa za walkę!'):s===10?'Zapraszam drugą osobę!':s?(s%2?'Ile osób odpowiedziało tak samo?':'Sprawdzamy następną odpowiedź.'):F.gr?`Masz ${F.max/1000||20} sekund. Jeśli usłyszysz sygnał, podaj inną odpowiedź.`:`Masz ${F.max/1000||15} sekund na pięć pytań.${finalista(0)?'':' Czas rusza po pierwszym pytaniu.'}`;
  rob=F.koniec?'Kliknij „Zwycięzcę”, żeby zakończyć grę na telewizorze.':s===10?'Kliknij „Druga osoba”. Tablica zakryje pierwsze odpowiedzi.':s?'Enter odsłania na zmianę odpowiedź i punkty.':finalista(F.gr)?(F.run?'Odpowiedzi same wpadają z telefonu. Możesz je poprawić, zanim je odsłonisz.':F.kol?.length===0||F.ms<F.max?'Sprawdź odpowiedzi, potem odsłaniaj je Enterem.':'Wciśnij F2. Pytania pokażą się na telefonie jedno po drugim.'):F.run?'Klikaj odpowiedź, którą słyszysz. Inną wpisz w pole. Brak odpowiedzi: czytaj dalej.':'Przeczytaj pierwsze pytanie i wciśnij F2.';
  war=[`Do wygranej brakuje ${b} pkt.`,F.gr?`Druga osoba musi zdobyć średnio ${Math.ceil(b/5)} pkt na pytanie.`:'Druga osoba nie może słyszeć odpowiedzi. Niech wyjdzie z pokoju.']}
 else{const zost=q.o.filter((_,i)=>!S.odk.includes(i)),pz=zost.reduce((a,x)=>a+x.p,0),m=mnoznik(S.runda);
  if(S.f==='pojedynek'&&S.zgl===null){mow=S.pokaz?q.q:tel?`Do pojedynku zapraszam: ${para}. Ręce na przyciski!`:'Obie drużyny, ręce na przyciski!';rob='Przeczytaj pytanie. Telefony same pokażą, kto był pierwszy. Bez telefonów: A to czerwoni, L to niebiescy.'}
  else if(S.f==='pojedynek'){mow=`${n[S.tura]}, słucham!`;rob=(odpowiada()?'Odpowiedź przyjdzie z telefonu. Enter odkrywa, X to błąd.':'Jest na liście: kliknij ją lub wciśnij jej numer. Nie ma: X.')+' Po odpowiedzi numer 1 pojedynek od razu się kończy.'}
  else if(S.f==='decyzja'){mow=`${n[S.kto]}, gracie czy oddajecie?`;rob='Kto gra, ten odpowiada po kolei i może popełnić trzy błędy.'}
  else if(S.f==='gra'){mow=S.bl<2&&odpowiada()?`${odpowiada().n}, proszę o odpowiedź.`:S.bl===2?`${n[S.kto]}, macie dwa błędy. ${n[o]}, naradzajcie się!`:`Kolejna osoba z drużyny ${n[S.kto]}, proszę.`;rob=odpowiada()?'Gra sama wskazuje kolejną osobę. Enter odkrywa odpowiedź, X to błąd.':'Teraz odpowiada jedna osoba, bez podpowiadania. Na odpowiedź daj około 5 sekund.'}
  else if(S.f==='przejecie'){mow=`${n[o]}, jedna wspólna odpowiedź. Co mówicie?`;rob='Trafią: biorą całą pulę. Nie trafią: pula zostaje u przeciwników.'}
  else if(S.f==='zmiana'){mow='Trudne pytanie! Bierzemy następne.';rob='Kliknij „Nowe pytanie”.'}
  else{mow=`${S.suma} punktów dla drużyny ${n[S.wyn]}! Zobaczmy, czego zabrakło.`;rob='Odkryj resztę odpowiedzi od dołu, potem „Następna runda”.'}
  war=[S.f==='koniec'?'':`Zakryte: ${zost.length} odp. za ${pz*m} pkt.`,...[0,1].map(t=>`${n[t]}: ${brak[t]?`do finału ${brak[t]} pkt`:'mają już finał'}.`),m>1?`Punkty w tej rundzie liczą się ×${m}.`:'','Uznaj odpowiedź, która znaczy to samo, np. „kompot” zamiast „kompot z suszu”.'].filter(Boolean)}
 const c=SUCHARY[such[0]];
 return`<div class="scm"><h3>Powiedz</h3><blockquote>${esc(mow)}</blockquote></div><div><h3>Zrób</h3><p>${esc(rob)}</p></div><div><h3>Warto wiedzieć</h3><ul>${war.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="sucharek"><h3>Suchar na przerwę</h3><p>${esc(c.q)} ${suchO?`<b>${esc(c.o)}</b>`:''}</p><div class="rz"><button class="b" data-such="o">${suchO?'Ba-dum-tss':'Pokaż puentę'}</button><button class="b" data-such="n">Inny suchar</button></div></div>`}
document.addEventListener('click',e=>{const k=e.target.dataset?.such;if(!k||!S)return;if(k==='n'){such.push(such.shift());suchO=false}else if(suchO)dzwiek('suchar');else suchO=true;$('#sciaga').innerHTML=sciaga()});
render();rysujPrzyciski();
