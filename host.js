const $=s=>document.querySelector(s),app=$('#app');document.body.className='host';
const tas=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S=null,tvWin=null,last=0,draft='',peek=false,nextT=null,ac=null;
const KEY='teleturniej-swieta-2';
function dzwiek(k){try{ac=ac||new AudioContext();ac.resume();const nut={ok:[[660,0],[880,.1],[1320,.2]],zle:[[180,0],[140,.15]],start:[[523,0],[784,.12]],stop:[[784,0],[523,.12]],koniec:[[440,0],[330,.25],[220,.5]],final:[[523,0],[659,.15],[784,.3],[1047,.45],[784,.65],[1047,.8]],tik:[[1000,0]]}[k];
 for(const[f,t]of nut){const o=ac.createOscillator(),g=ac.createGain();o.type=k==='zle'?'sawtooth':'triangle';o.frequency.value=f;const s=ac.currentTime+t,d=k==='tik'?.05:.28;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(k==='tik'?.05:.22,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}}catch(e){}}
function nowa(n1,n2,min){
 const ob=tas(OBRAZY),al=tas(ALFABET),sl=tas(SLOWA),zd=tas(ZDANIA),ka=tas(KALAMBURY);
 const T=[0,1].map(t=>({n:[n1,n2][t],ms:min*6e4,r:[
  {it:ob.slice(t*6,t*6+6).map(o=>({...o,kol:tas([...Array(24).keys()])})),i:0,odk:1,w:[]},
  {kat:al[t].k,it:Object.entries(al[t].l).map(([l,p])=>({l,p})),i:0,w:[]},
  {s:sl[t].s,p:tas([...new Set(sl[t].p)].filter(w=>zLiter(w,sl[t].s))),w:[],i:0},
  {it:zd.slice(t*5,t*5+5).map(h=>({h})),i:0,w:[]},
  {it:ka.slice(t*4,t*4+4).map(h=>({h})),i:0,w:[]}]}));
 S={max:min*6e4,kara:10,T,r:0,t:0,run:false,ekran:'tytul',msg:null,bonus:false};zapisz();render()}
const zapisz=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const P=()=>S.T[S.t].r[S.r],ukonczone=(t,r)=>S.T[t].r[r].i>=RUNDY[r].ile;
function widok(){ // to, co idzie na telewizor: nigdy nie zawiera tajnych haseł
 if(!S)return{ekran:'czekaj'};
 const p=P(),v={ekran:S.ekran,r:S.r,t:S.t,run:S.run,max:S.max,T:S.T.map((x,i)=>({n:x.n,ms:x.ms,zrob:Math.min(x.r[S.r].i,RUNDY[S.r].ile)})),draft,msg:S.msg,i:p.i,koniec:ukonczone(S.t,S.r)};
 if(S.ekran==='gra'){const it=p.it?.[p.i];
  if(S.r===0&&it){v.img=it.img;v.odk=S.msg?.odp?it.kol:(S.run||p.odk>1)?it.kol.slice(0,p.odk):[]}
  if(S.r===1){v.kat=p.kat;v.lit=p.it.map((x,i)=>({l:x.l,w:p.w[i]}))}
  if(S.r===2){v.s=p.s;v.w=p.w}
  if(S.r===3&&it&&(S.run||S.msg))v.h=it.h;
  if(S.r===4&&it)v.slow=it.h.split(' ').length}
 return v}
function wyslij(){const m={tele:1,v:widok()};if(tvWin&&!tvWin.closed)tvWin.postMessage(m,'*');const f=$('#podglad');if(f)f.contentWindow?.postMessage(m,'*');const l=$('#tvstan');if(l){const on=tvWin&&!tvWin.closed;l.textContent=on?'Telewizor podłączony':'Otwórz okno na telewizor';l.classList.toggle('on',!!on)}}
addEventListener('message',e=>{if(e.data?.czesc){if(e.source!==$('#podglad')?.contentWindow)tvWin=e.source;wyslij()}});
function otworzTV(){tvWin=window.open('index.html#tv','teleturniejTV','popup,width=1100,height=650,left='+(screen.availLeft+screen.availWidth+20)+',top=40');setTimeout(wyslij,600)}
function stop(cicho){if(S.run){S.run=false;if(!cicho)dzwiek('stop')}}
function startStop(){if(!S)return;if(S.run)stop();else{if(S.T[S.t].ms<=0||ukonczone(S.t,S.r)||S.msg?.odp)return;S.ekran='gra';S.run=true;S.msg=null;last=performance.now();dzwiek('start')}zapisz();render()}
function druzyna(t){anulujNext();stop(true);S.t=t;S.msg=null;draft='';peek=false;zapisz();render()}
function runda(r){anulujNext();stop(true);S.r=r;S.ekran='zasady';S.msg=null;draft='';peek=false;if(r===3&&!S.bonus){S.bonus=true;S.T.forEach(x=>x.ms+=6e4);S.msg={typ:'info',txt:'Prezent pod choinkę: +1 minuta dla każdej drużyny!'}}zapisz();render()}
function ekran(e){anulujNext();stop(true);S.ekran=e;S.msg=null;if(e==='final')dzwiek('final');zapisz();render()}
function anulujNext(){if(nextT){clearTimeout(nextT);nextT=null;dalej()}}
function dalej(){const p=P();p.i++;p.odk=1;S.msg=null;draft='';peek=false;if(ukonczone(S.t,S.r))stop(true);last=performance.now()}
function zakoncz(ok,txt,odp){ // rundy z jednym hasłem: pokaż odpowiedź, zegar w tym czasie stoi
 const p=P();p.w.push({ok});S.msg={typ:ok?'ok':'pas',txt,odp};dzwiek(ok?'ok':'zle');
 nextT=setTimeout(()=>{nextT=null;dalej();zapisz();render()},2600);zapisz();render()}
function zle(txt,czemu=''){S.msg={typ:'zle',txt,czemu,id:Math.random()};dzwiek('zle');draft='';render()}
const obrazTrwa=()=>S.run||P().odk>1;
function sprawdz(sila){if(S.r===0&&!obrazTrwa())return;if(S.ekran!=='gra'||nextT||ukonczone(S.t,S.r)||(!S.run&&!sila))return;const p=P(),x=draft.trim(),it=p.it?.[p.i];
 if(S.r===0||S.r>=3){if(sila||pasuje(x,[it.h,...(it.ok||[])]))zakoncz(true,x||it.h,it.h);else if(x)zle(x);return}
 if(!x||S.r===1)return;
 {if(p.w.some(w=>male(w.t)===male(x))||male(x)===male(p.s))return zle(x,'To słowo już było.');if(!sila&&!zLiter(x,p.s)){const b=brakuje(x,p.s);return zle(x,b?'Brakuje liter: '+b:'Za krótkie słowo.')}if(!sila&&WSZYSTKIE[p.s]&&!lista(p.s).all.includes(male(x)))return zle(x,'Nie ma go w słowniku. „Zalicz” i tak je uzna.');p.w.push({t:x,ok:true})}
 dzwiek('ok');dalej();zapisz();render()}
function cofnijLitere(n){const p=P();if(p.w[n]&&!p.w[n].ok)S.T[S.t].ms+=p.w[n].k;p.w[n]=null}
function litera(n,ok=true){const p=P();if(S.r!==1||S.ekran!=='gra')return;if(p.w[n])cofnijLitere(n);else{if(!S.run)return;if(ok)p.w[n]={t:'',ok};else{const T=S.T[S.t],k=Math.min(T.ms,S.kara*1000);T.ms-=k;p.w[n]={t:p.it[n].p.split(',')[0],ok,k}}p.ost=n;dzwiek(ok?'ok':'zle')}poLiterze()}
function poLiterze(){const p=P();p.i=p.w.filter(Boolean).length;S.msg=null;if(ukonczone(S.t,S.r))stop(true);zapisz();render()}
const LISTY={};let cale=false,przew=0;
function lista(s){if(!LISTY[s]){const q=WSZYSTKIE[s];const c=q?q.czeste.split(' '):SLOWA.find(o=>o.s===s)?.p.filter(w=>zLiter(w,s))||[],r=q?q.reszta.split(' '):[];LISTY[s]={c,all:[...c,...r].sort((a,b)=>a.localeCompare(b,'pl'))}}return LISTY[s]}
function slowo(x){const p=P();if(S.r!==2||S.ekran!=='gra')return;const i=p.w.findIndex(q=>male(q.t)===x);if(i>=0){if(!p.w[i].ok)return;p.w.splice(i,1);p.i=p.w.length}else{if(!S.run||ukonczone(S.t,S.r))return;p.w.push({t:x,ok:true});dzwiek('ok');dalej()}draft='';zapisz();render()}
function rysujSlowa(){const b=$('#slowa');if(!b)return;const p=P(),L=lista(p.s),f=male(draft),u=new Set(p.w.map(q=>male(q.t)));let l=f?[...L.all.filter(w=>w.startsWith(f)),...L.all.filter(w=>w.indexOf(f)>0)]:cale?L.all:L.c;const ile=l.length;if(f)l=l.slice(0,300);
 $('#ileslow').textContent=f?`Pasuje do „${f}”: ${ile}`:cale?`Wszystkie słowa: ${ile}`:`Częste słowa: ${ile}`;$('#cale').textContent=cale?'Pokaż tylko częste':`Pokaż wszystkie (${L.all.length})`;$('#cale').hidden=!!f;
 b.innerHTML=l.map(w=>`<button data-w="${w}" class="${u.has(w)?'ok':''}" ${S.run||u.has(w)?'':'disabled'}>${w}</button>`).join('')||'<p>Nie ma takiego słowa w słowniku.</p>'}
function pas(){if(S.ekran!=='gra'||nextT||(S.r===0?!obrazTrwa():!S.run)||S.r===1||ukonczone(S.t,S.r))return;const T=S.T[S.t],p=P();T.ms=Math.max(0,T.ms-S.kara*1000);
 if(S.r===2){const h=p.p.find(w=>!p.w.some(q=>male(q.t)===male(w)));p.w.push({t:h||'pas',ok:false});dzwiek('zle');dalej()}
 else return zakoncz(false,'Pas',p.it[p.i].h);
 zapisz();render()}
function cofnij(){const p=P();if(nextT||!p.i)return;if(S.r===1){let n=p.ost;if(!p.w[n])n=p.w.findLastIndex(Boolean);cofnijLitere(n);return poLiterze()}p.i--;p.w.pop();p.odk=1;S.msg=null;draft='';zapisz();render()}
function czas(t,s){S.T[t].ms=Math.max(0,S.T[t].ms+s*1000);if(S.msg?.typ==='czas'&&S.T[S.t].ms>0)S.msg=null;zapisz();render()}
function ustawCzas(t){stop(true);render();const x=prompt('Ile czasu ma mieć drużyna '+S.T[t].n+'? Wpisz minuty, np. 8, albo minuty i sekundy, np. 8:30',mmss(S.T[t].ms).split(',')[0]);if(x===null)return;
 const m=x.trim().match(/^(\d{1,2})(?::([0-5]?\d))?$/);if(!m){alert('Nie rozumiem tego czasu. Wpisz np. 8 albo 8:30.');return}
 S.T[t].ms=(+m[1]*60+ +(m[2]||0))*1000;S.max=Math.max(...S.T.map(q=>q.ms),6e4);if(S.msg?.typ==='czas'&&S.T[S.t].ms>0)S.msg=null;zapisz();render()}
let krok=0,sek=0;
setInterval(()=>{if(!S||!S.run)return;const n=performance.now(),d=n-last;last=n;if(nextT)return;const T=S.T[S.t];T.ms-=d;
 if(S.r===0){krok+=d;if(krok>1300){krok=0;const p=P();if(p.odk<24)p.odk++}}
 const s=Math.ceil(T.ms/1000);if(s!==sek){sek=s;if(s<=10&&s>0)dzwiek('tik');zapisz()}
 if(T.ms<=0){T.ms=0;S.run=false;S.msg={typ:'czas',txt:'Koniec czasu!'};dzwiek('koniec');zapisz();render();return}
 document.querySelectorAll('.zeg').forEach((e,i)=>e.textContent=mmss(S.T[i].ms));wyslij()},33);
function setup(){let z=null;try{z=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 app.innerHTML=`<form class="setup"><h1>Świąteczny teleturniej</h1><p>Dwie drużyny po dwie osoby. Wpisz nazwy i zaczynamy.</p>
 <label>Pierwsza drużyna<input id="n1" maxlength="18" value="Renifery"></label><label>Druga drużyna<input id="n2" maxlength="18" value="Bałwany"></label>
 <label>Czas dla każdej drużyny na cały teleturniej (minuty)<input id="min" type="number" min="1" max="90" step="1" value="10" required></label><div class="rz">${[5,7,10,15,20].map(m=>`<button type="button" class="b" data-m="${m}">${m} min</button>`).join('')}</div>
 <button class="b glowny">Nowa gra</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}</form>`;
 $('form').onsubmit=e=>{e.preventDefault();nowa($('#n1').value.trim()||'Renifery',$('#n2').value.trim()||'Bałwany',+$('#min').value)};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>$('#min').value=b.dataset.m);
 if(z)$('#wzn').onclick=()=>{S=z;S.run=false;if(S.msg?.odp)dalej();render()}}
function rama(){app.innerHTML=`<header><div id="druz"></div></header><main><section id="lewa"></section><aside>
 <button class="b" id="tv"><span id="tvstan"></span></button><div class="pod"><iframe id="podglad" src="index.html#tv" title="Podgląd telewizora"></iframe><div id="zasl">Podgląd ukryty, bo to Ty zgadujesz hasło</div></div>
 <h3>Runda</h3><div id="rundy"></div><h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="wyniki">Wyniki</button><button class="b" data-e="final">Zwycięzcę</button></div>
 <button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;
 $('#tv').onclick=otworzTV;app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>ekran(b.dataset.e));
 $('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){anulujNext();S=null;localStorage.removeItem(KEY);render()}}}
function render(){if(!S){setup();return}if(!$('#lewa'))rama();
 $('#druz').innerHTML=S.T.map((x,t)=>`<div class="dr d${t} ${S.t===t?'akt':''}"><button class="wyb" data-t="${t}"><small>${S.t===t?'Teraz gra':'Kliknij, aby wybrać'}</small><b>${esc(x.n)}</b></button><span class="zeg">${mmss(x.ms)}</span><div class="kor"><button data-c="${t},30" title="Dodaj 30 sekund">+30 s</button><button data-c="${t},-10" title="Odejmij 10 sekund">−10 s</button><button data-u="${t}">Ustaw czas</button><button data-n="${t}">Zmień nazwę</button></div></div>`).join('');
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>druzyna(+b.dataset.t));
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>czas(...b.dataset.c.split(',').map(Number)));
 app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>ustawCzas(+b.dataset.u));
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const t=+b.dataset.n;stop(true);const n=prompt('Nazwa drużyny',S.T[t].n);if(n?.trim())S.T[t].n=n.trim().slice(0,18);zapisz();render()});
 $('#rundy').innerHTML=RUNDY.map((r,i)=>`<button class="b ${i===S.r?'wybr':''}" data-r="${i}">${i+1}. ${r.n}<i>${[0,1].map(t=>ukonczone(t,i)?'✓':'·').join(' ')}</i></button>`).join('');
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>runda(+b.dataset.r));
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 $('#zasl').hidden=!(S.r===3&&S.ekran==='gra'&&!peek);
 const p=P(),R=RUNDY[S.r],kon=ukonczone(S.t,S.r),it=p.it?.[p.i];let zad='';
 if(kon){const o=1-S.t,ob=ukonczone(o,S.r);zad=`<p class="tajne">Gotowe!</p><p>${!ob?`Teraz kolej na: <b>${esc(S.T[o].n)}</b>`:S.r<4?'Obie drużyny skończyły tę rundę.':'To była ostatnia runda.'}</p><button class="b glowny" id="nast">${!ob?'Wybierz drugą drużynę':S.r<4?'Następna runda':'Pokaż zwycięzcę'}</button>`}
 else{if(S.r===0)zad=`<small>Na obrazie jest</small><p class="tajne">${esc(it.h)}</p>`;
 if(S.r===1)zad=`<small>Kategoria</small><p class="tajne">${esc(p.kat)}</p><div class="lit">${p.it.map((x,n)=>`<div class="${p.w[n]?(p.w[n].ok?'ok':'pas'):''}"><button data-l="${n}" ${S.run||p.w[n]?'':'disabled'}><b>${x.l}</b><span>${esc(x.p)}</span></button>${p.w[n]?`<button class="nie" data-l="${n}">Cofnij</button>`:`<button class="nie" data-x="${n}" ${S.run?'':'disabled'}>Nieudane</button>`}</div>`).join('')}</div>`;
 if(S.r===2)zad=`<small>Układają słowa z liter</small><p class="tajne">${p.s}</p>`;
 if(S.r===3)zad=`<small>Usiądź tyłem do telewizora i zgaduj</small><p class="tajne">${peek||S.msg?.odp?esc(it.h):'? ? ?'}</p><button class="b" id="peek">${peek?'Ukryj hasło':'Podejrzyj hasło'}</button>`;
 if(S.r===4)zad=`<small>Pokaż to hasło tylko osobie, która będzie je odgrywać</small><p class="tajne">${esc(it.h)}</p>`}
 $('#lewa').innerHTML=`<div class="nag"><h2>${R.n}</h2><span>${Math.min(p.i+(kon||S.r===1?0:1),R.ile)} z ${R.ile}</span></div><div class="zad">${zad}</div>
 ${S.msg?`<p class="kom ${S.msg.typ}">${({ok:'Dobrze: ',zle:'Nie zgadza się: ',pas:'Pas. ',czas:'',info:''})[S.msg.typ]}${esc(S.msg.typ==='pas'?S.msg.odp:S.msg.txt)}${S.msg.czemu?'. '+esc(S.msg.czemu):''}</p>`:'<p class="kom"></p>'}
 <input id="odp" ${S.r<2?'hidden':''} autocomplete="off" spellcheck="false" placeholder="${S.run?'Wpisz, co mówią, i wciśnij Enter':'Najpierw włącz czas'}" ${kon?'disabled':''}>
 ${S.r===0&&!kon?`<div class="ocena"><button id="tak" ${obrazTrwa()&&!nextT?'':'disabled'}>Zgadli<kbd>F4</kbd></button><button id="niee" ${obrazTrwa()&&!nextT?'':'disabled'}>Nie zgadli, −${S.kara} s<kbd>F8</kbd></button></div>`:''}
 <div class="akcje"><button class="b stopstart ${S.run?'stoi':''}" id="ss">${S.run?'Zatrzymaj czas':'Włącz czas'}<kbd>F2</kbd></button><button class="b dobrze" id="dob" ${S.r<2?'hidden':''}>Zalicz<kbd>F4</kbd></button><button class="b" id="pas" ${S.r<2?'hidden':''}>Pas, −${S.kara} s<kbd>F8</kbd></button><button class="b cichy" id="cof">Cofnij ostatnie</button></div>
 <p class="pom">${S.r===0?'Zielony zalicza hasło, czerwony odejmuje 10 sekund. Po obu gra pokazuje odpowiedź i sama przechodzi do następnego obrazu.':S.r===1?(S.run?'<b>Wciskaj litery na klawiaturze.</b> Litera: zaliczona. Shift + litera: nieudana, −10 sekund. Backspace: cofnij ostatnią.':'Włącz czas (F2), a potem wciskaj na klawiaturze litery, które usłyszysz.'):S.r===2?'Klikaj słowa z listy poniżej albo pisz: lista sama się zawęża, a Enter zalicza. Drugie kliknięcie cofa.':'Enter sprawdza odpowiedź. „Zalicz” uznaje ją nawet wtedy, gdy gra się nie zgadza.'}</p>${S.r===2&&!kon?'<div class="nagsl"><h3 id="ileslow"></h3><button class="b cichy" id="cale"></button></div><div id="slowa"></div>':''}`;
 if($('#slowa')){rysujSlowa();$('#slowa').scrollTop=przew;$('#slowa').onscroll=()=>{przew=$('#slowa').scrollTop};$('#slowa').onclick=e=>{const w=e.target.dataset.w;if(w)slowo(w)};$('#cale').onclick=()=>{cale=!cale;przew=0;rysujSlowa();$('#slowa').scrollTop=0}}
 const o=$('#odp');o.value=draft;if(!kon&&S.r>1)o.focus();if($('#tak')){$('#tak').onclick=()=>sprawdz(true);$('#niee').onclick=pas}app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>litera(+b.dataset.l));app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>litera(+b.dataset.x,false));o.oninput=()=>{draft=o.value;if(S.msg&&!S.msg.odp&&draft){S.msg=null;$('.kom').textContent='';$('.kom').className='kom'}rysujSlowa();wyslij()};o.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sprawdz(false)}};
 $('#ss').onclick=startStop;$('#dob').onclick=()=>sprawdz(true);$('#pas').onclick=pas;$('#cof').onclick=cofnij;
 if($('#peek'))$('#peek').onclick=()=>{peek=!peek;render()};
 if($('#nast'))$('#nast').onclick=()=>{const o=1-S.t;if(!ukonczone(o,S.r))druzyna(o);else if(S.r<4)runda(S.r+1);else ekran('final')};
 wyslij()}
function klawisz(k,shift){ // zwraca true, gdy klawisz coś zrobił
 if(!S)return false;const f={F2:startStop,F4:()=>sprawdz(true),F8:pas}[k];if(f){f();return true}
 if(S.r!==1||S.ekran!=='gra')return false;
 if(k==='Backspace'){cofnij();return true}
 const n=P().it.findIndex(x=>x.l===k.toUpperCase());if(n<0||!S.run||P().w[n])return false;
 litera(n,!shift);return true}
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;if(e.repeat){if(/^F[248]$/.test(e.key))e.preventDefault();return}if(klawisz(e.key,e.shiftKey))e.preventDefault()});
addEventListener('message',e=>{if(e.data?.klaw&&e.source===tvWin)klawisz(String(e.data.klaw),!!e.data.shift)});
setInterval(()=>{if(S)wyslij()},1000);render();
