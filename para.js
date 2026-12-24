let S=null,last=0,draft='',peek=false,nextT=null,katOtw=false;
const KEY='teleturniej-para-3',NAZWY=['Orły','Rekiny','Tygrysy','Sowy'],ILE=p=>[6,22,[0,6,8,10][p],5,4],CZAS=[0,1300,1800,2400];
// Kategorie do wyboru w danej rundzie: [nazwa, poziom]
const PULA=[OBRAZY,ALFABET,SLOWA,ZDANIA,KALAMBURY];
function kategorie(r){if(r===0)return [...new Set(OBRAZY.map(o=>o.k))].map(k=>[k,0]);if(r===2)return SLOWA.map(x=>[x.s,x.p]);return PULA[r].map(x=>[x.k,x.p])}
function zajete(r,t){const u=new Set();S.T.forEach((x,i)=>{const p=x.r[r];if(!p)return;if(r===1){if(i!==t)u.add(p.kat)}else if(r===2){if(i!==t)u.add(p.s)}else p.it.forEach((q,n)=>{if(i!==t||n<p.i)u.add(q.h)})});return u}
const wybierz=(l,n,u)=>{const a=tas(l.filter(x=>!u.has(x.h))),b=tas(l.filter(x=>u.has(x.h)));return [...a,...b].slice(0,n)};
function losuj(t,r,poz,kat){const u=zajete(r,t),n=S.ile[r],st=S.T[t].r[r],i=st?.i||0;
 if(r===1){const c=kat?ALFABET.find(a=>a.k===kat):null,l=ALFABET.filter(a=>a.p===poz),w=c||tas(l.filter(a=>!u.has(a.k)))[0]||tas(l)[0];const L=[...'ABCDEFGHIJKLMNOPRSTUWZ'];return{kat:c||!kat?w.k:kat,it:L.map((l,k)=>({l,p:c||!kat?w.s.split('|')[k]:''})),i:0,w:[]}}
 if(r===2){const l=SLOWA.filter(a=>a.p===poz),x=kat||(tas(l.filter(a=>!u.has(a.s)))[0]||tas(l)[0]).s;return{s:x,p:tas(WSZYSTKIE[x]?.czeste.split(' ').filter(w=>w.length>3)||[]),w:[],i:0}}
 let l;if(r===0){l=OBRAZY.filter(o=>kat?o.k===kat:o.p===poz);if(kat){const tenPoz=l.filter(o=>o.p<=poz);if(tenPoz.length>=n)l=tenPoz}}
 else l=PULA[r].filter(a=>kat?a.k===kat:a.p===poz).flatMap(a=>a.s.split('|').map(h=>({h})));
 let it=wybierz(l,n-i,u);if(r===0)it=it.map(o=>({...o,kol:tas([...Array(24).keys()])}));
 if(it.length<n-i)it=[...it,...wybierz(l,n-i-it.length,new Set())];
 return{it:[...(st?st.it.slice(0,i):[]),...it],i,odk:1,w:st?st.w.slice(0,i):[],kat:kat||''}}
const nietkniete=(t,r)=>{const p=S.T[t].r[r];return !p.i&&!p.w.some(Boolean)};
function zmienKat(k){if(S.run||nextT||ukonczone(S.t,S.r))return;if((S.r===1||S.r===2)&&!nietkniete(S.t,S.r)&&!confirm('Ta drużyna już zaczęła. Zmienić i zacząć tę rundę od nowa?'))return;S.T[S.t].r[S.r]=losuj(S.t,S.r,S.poz,k);S.msg=null;draft='';peek=false;zapisz();render()}
function zmienPoziom(p){if(S.run||nextT)return;S.poz=p;const n=ILE(p);for(let r=0;r<5;r++){if(S.T.every((_,t)=>nietkniete(t,r)))S.ile[r]=n[r];S.T.forEach((_,t)=>{if(nietkniete(t,r)){S.T[t].r[r]=undefined}});S.T.forEach((x,t)=>{if(!x.r[r])x.r[r]=losuj(t,r,p)})}S.msg=null;zapisz();render()}
function nowa(nazwy,min,poz){nieAuto();S={tryb:TRYB,max:min*6e4,kara:10,poz,ile:ILE(poz),T:nazwy.map(n=>({n,ms:min*6e4,r:[]})),r:0,t:0,run:false,ekran:'tytul',msg:null,bonus:false};
 for(let r=0;r<5;r++)S.T.forEach((x,t)=>{x.r[r]=losuj(t,r,poz)});dzwiek('wejscie');zapisz();render()}
const zapisz=()=>zachowaj(KEY,S);
const P=()=>S.T[S.t].r[S.r],ukonczone=(t,r)=>S.T[t].r[r].i>=S.ile[r];
const nastepna=()=>{for(let k=1;k<S.T.length;k++){const t=(S.t+k)%S.T.length;if(!ukonczone(t,S.r)&&S.T[t].ms>0)return t}return -1};
const oczekuje=()=>S.ekran==='gra'&&(!!S.czeka||trzebaWybrac())&&!S.run&&!S.msg&&!ukonczone(S.t,S.r);
function widok(){ // to, co idzie na telewizor: nigdy nie zawiera tajnych haseł
 if(!S)return{ekran:'czekaj'};
 const p=P(),v={ekran:S.ekran,r:S.r,t:S.t,run:S.run,max:S.max,T:S.T.map((x,i)=>({n:x.n,ms:x.ms,zrob:Math.min(x.r[S.r].i,S.ile[S.r])})),ile:S.ile[S.r],draft,msg:S.msg,i:p.i,koniec:ukonczone(S.t,S.r)};
 if(oczekuje()){v.ekran='gotowi';if(S.r===4&&zDruzyny(S.t).length)v.pokaz={n:pokazuje()?.n||'',jest:!trzebaWybrac()};return v} // zadanie dopiero po włączeniu czasu
 if(S.ekran==='gra'){const it=p.it?.[p.i];
  if(S.r===0&&it){v.img=it.img;v.odk=S.msg?.odp?it.kol:(S.run||p.odk>1)?it.kol.slice(0,p.odk):[]}
  if(S.r===1){v.kat=p.kat;v.lit=p.it.map((x,i)=>({l:x.l,w:p.w[i]}))}
  if(S.r===2){v.s=p.s;v.w=p.w}
  if(S.r===3&&it&&(S.run||S.msg))v.h=it.h;
  if(S.r===4&&it)v.slow=it.h.split(' ').length}
 if(S.ekran==='final'){const m=Math.max(...S.T.map(x=>x.ms));v.zw=S.T.flatMap((x,i)=>x.ms===m?[i]:[])}
 if(S.ekran==='wyniki')v.tab=tabela();
 return v}
const TK=['#c3202c','#1f63c9','#7a3fb5','#b85f04'];
function tabela(){const l=S.T.map((x,i)=>{const w=x.r.flatMap(r=>r.w).filter(Boolean);return{n:x.n,k:TK[i],ms:x.ms,c:[w.filter(y=>y.ok).length,w.filter(y=>!y.ok).length,mmss(x.ms)]}}).sort((a,b)=>b.ms-a.ms);l.forEach(x=>x.m=1+l.filter(y=>y.ms>x.ms).length);return{tyt:koniecPary()?'Wyniki końcowe':'Wyniki',kol:['Zaliczone','Nieudane','Został czas'],w:l.map(({ms,...x})=>x)}}
// Koniec, gdy każda drużyna skończyła wszystkie rundy albo straciła cały czas. Rundy, których nikt nie ruszył, można pominąć.
function koniecPary(){const r=[0,1,2,3,4],ruszona=k=>S.T.some((_,t)=>!nietkniete(t,k));return S.T.every((x,t)=>x.ms<=0||r.every(k=>ukonczone(t,k)||(k<4&&S.r===4&&!ruszona(k))))}
setInterval(()=>{if(!S||S.run||nextT||S.ekran!=='gra')return;const k=koniecPary();if(!k){S.kon=false;return}if(S.kon)return;S.kon=true;zapisz();zaplanuj(1900,()=>{if(S?.ekran==='gra'&&koniecPary())ekran('final')})},400);
function stop(cicho){if(S.run){S.run=false;if(!cicho)dzwiek('stop')}}
function startStop(){if(!S)return;if(S.run)stop();else{if(S.T[S.t].ms<=0||ukonczone(S.t,S.r)||S.msg?.odp)return;if(trzebaWybrac()){S.ekran='gra';S.czeka=true;S.msg=null;zapisz();render();const e=$('.ktopok');e?.classList.add('trzes');e?.scrollIntoView({block:'nearest'});return}S.ekran='gra';S.run=true;S.czeka=false;S.msg=null;last=performance.now();dzwiek('start')}zapisz();render()}
function druzyna(t){anulujNext();stop(true);S.t=t;S.czeka=true;if(S.ekran!=='zasady')S.ekran='gra';S.msg=null;draft='';peek=false;zapisz();render()}
function runda(r){anulujNext();stop(true);S.r=r;S.ekran='zasady';S.msg=null;draft='';peek=false;if(r===3&&!S.bonus){S.bonus=true;S.T.forEach(x=>x.ms+=6e4);S.msg={typ:'info',txt:'Bonus: +1 minuta dla każdej drużyny!'}}zapisz();render()}
function ekran(e){anulujNext();stop(true);S.ekran=e;S.msg=null;if(e==='gra')S.czeka=nietkniete(S.t,S.r);nieAuto();if(e==='final'){S.kon=true;dzwiek('wielka');zaplanuj(CZAS_WYGRANEJ,()=>{if(S?.ekran==='final'){dzwiek('punkty');ekran('wyniki')}})}zapisz();render()}
function anulujNext(){if(nextT){clearTimeout(nextT);nextT=null;dalej()}}
// Kalambury: pominięte hasło niczego nie zalicza, drużyna dostaje nowe i gra dalej, aż zgadnie
function noweHaslo(){const p=P(),st=p.it[p.i].h;(p.skip??=[]).push(st);const u=new Set([...S.T.flatMap(x=>[...(x.r[4]?.it||[]).map(q=>q.h),...(x.r[4]?.skip||[])])]),z=f=>PULA[4].filter(f).flatMap(a=>a.s.split('|')).filter(h=>!u.has(h));let l=z(a=>p.kat?a.k===p.kat:a.p===S.poz);if(!l.length)l=z(a=>a.p===S.poz);if(!l.length)l=z(()=>true);if(!l.length)l=PULA[4].flatMap(a=>a.s.split('|')).filter(h=>h!==st);p.it[p.i]={h:tas(l)[0]};S.msg=null;draft='';last=performance.now()}
function dalej(){if(S.msg?.nowe)return noweHaslo();const p=P();p.i++;p.odk=1;S.msg=null;draft='';peek=false;if(ukonczone(S.t,S.r))stop(true);else nowyPokazujacy();last=performance.now()}
function zakoncz(ok,txt,odp){ // rundy z jednym hasłem: pokaż odpowiedź, zegar w tym czasie stoi
 const p=P();p.w.push({ok});S.msg={typ:ok?'ok':'pas',txt,odp};dzwiek(ok?'ok':'zle');
 nextT=setTimeout(()=>{nextT=null;dalej();zapisz();render()},2600);zapisz();render()}
function zle(txt,czemu=''){S.msg={typ:'zle',txt,czemu,id:Math.random()};dzwiek('zle');draft='';render()}
const obrazTrwa=()=>S.run||P().odk>1;
function sprawdz(sila){if(S.r===0&&!obrazTrwa())return;if(S.ekran!=='gra'||nextT||ukonczone(S.t,S.r)||(!S.run&&!sila))return;const p=P(),x=draft.trim(),it=p.it?.[p.i];
 if(S.r===0||S.r>=3){if(sila||pasuje(x,[it.h,...(it.ok||[])]))zakoncz(true,x||it.h,it.h);else if(x)zle(x);return}
 if(!x||S.r===1)return;
 {if(p.w.some(w=>male(w.t)===male(x))||male(x)===male(p.s))return zle(x,'To słowo już było.');if(!sila&&!zLiter(x,p.s)){const b=brakuje(x,p.s);return zle(x,b?'Brakuje liter: '+b:'Za krótkie słowo.')}if(!sila&&WSZYSTKIE[p.s]&&!lista(p.s).all.includes(male(x)))return zle(x,'Nie ma go w polskim słowniku. „Zalicz” i tak je uzna.');p.w.push({t:x,ok:true})}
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
function pas(){if(!S||S.ekran!=='gra'||nextT||(S.r===0?!obrazTrwa():!S.run)||S.r===1||ukonczone(S.t,S.r))return;const T=S.T[S.t],p=P();T.ms=Math.max(0,T.ms-S.kara*1000);
 if(S.r===2){const L=WSZYSTKIE[p.s]&&lista(p.s).c,h=p.p.find(w=>(!L||L.includes(w))&&!p.w.some(q=>male(q.t)===male(w)));p.w.push({t:h||'pas',ok:false});dzwiek('zle');dalej()}
 else if(S.r===4){S.msg={typ:'pas',txt:'Pas',odp:p.it[p.i].h,nowe:true};dzwiek('zle');nextT=setTimeout(()=>{nextT=null;dalej();zapisz();render()},2600)}
 else return zakoncz(false,'Pas',p.it[p.i].h);
 zapisz();render()}
function cofnij(){const p=P();if(nextT||!p.i)return;if(S.r===1){let n=p.ost;if(!p.w[n])n=p.w.findLastIndex(Boolean);cofnijLitere(n);return poLiterze()}p.i--;p.w.pop();p.odk=1;S.msg=null;draft='';nowyPokazujacy();zapisz();render()}
function czas(t,s){S.T[t].ms=Math.max(0,S.T[t].ms+s*1000);if(S.msg?.typ==='czas'&&S.T[S.t].ms>0)S.msg=null;zapisz();render()}
function ustawCzas(t){stop(true);render();const x=prompt('Ile czasu ma mieć drużyna '+S.T[t].n+'? Wpisz minuty, np. 8, albo minuty i sekundy, np. 8:30',mmss(S.T[t].ms).split(',')[0]);if(x===null)return;
 const m=x.trim().match(/^(\d{1,2})(?::([0-5]?\d))?$/);if(!m){alert('Nie rozumiem tego czasu. Wpisz np. 8 albo 8:30.');return}
 S.T[t].ms=(+m[1]*60+ +(m[2]||0))*1000;S.max=Math.max(...S.T.map(q=>q.ms),6e4);if(S.msg?.typ==='czas'&&S.T[S.t].ms>0)S.msg=null;zapisz();render()}
let krok=0,sek=0;
setInterval(()=>{if(!S||!S.run)return;const n=performance.now(),d=n-last;last=n;if(nextT)return;const T=S.T[S.t];T.ms-=d;
 if(S.r===0){krok+=d;if(krok>CZAS[S.poz]){krok=0;const p=P();if(p.odk<24)p.odk++}}
 const s=Math.ceil(T.ms/1000);if(s!==sek){sek=s;if(s<=10&&s>0)dzwiek('tik');zapisz()}
 if(T.ms<=0){T.ms=0;S.run=false;S.msg={typ:'czas',txt:'Koniec czasu!'};dzwiek('koniec');zapisz();render();return}
 document.querySelectorAll('.zeg').forEach((e,i)=>e.textContent=mmss(S.T[i].ms));wyslij()},33);
function setup(){const z=wczytaj(KEY),u=wczytaj('para-ust')||{ile:2,n:NAZWY,min:10,poz:1};u.n=u.n.map(x=>{const i=['Renifery','Bałwany','Pierniki','Śnieżynki'].indexOf(x);return i<0?x:NAZWY[i]});
 const rys=()=>{app.innerHTML=pasek()+opisGry()+`<form class="setup"><h2>Ustawienia gry</h2>${wyborTrybu()}
 <h3>Ile drużyn</h3>${zakladki('ile',[[2,'2 drużyny'],[3,'3 drużyny'],[4,'4 drużyny']],u.ile)}<div class="nazwy">${[...Array(u.ile)].map((_,i)=>`<label class="k${i}">Drużyna ${i+1}<input data-n="${i}" maxlength="18" value="${esc(u.n[i])}"></label>`).join('')}</div>
 <h3>Poziom</h3>${zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],u.poz)}
 <label>Czas dla każdej drużyny na cały teleturniej (minuty)<input id="min" type="number" min="1" max="90" step="1" value="${u.min}" required></label><div class="rz">${[7,10,12,15,20].map(m=>`<button type="button" class="b" data-m="${m}">${m} min</button>`).join('')}</div>
 <section class="zapr">${uczTu}</section><button class="b glowny">Nowa gra</button>${z?'<button type="button" class="b" id="wzn">Wróć do przerwanej gry</button>':''}</form>`;podepnijPasek();
 const czytaj=()=>{app.querySelectorAll('[data-n]').forEach(e=>u.n[+e.dataset.n]=e.value);u.min=+$('#min').value||10};
 $('form').onsubmit=e=>{e.preventDefault();czytaj();zachowaj('para-ust',u);nowa(u.n.slice(0,u.ile).map((x,i)=>x.trim()||NAZWY[i]),u.min,u.poz)};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>$('#min').value=b.dataset.m);
 app.querySelectorAll('[data-ile]').forEach(b=>b.onclick=()=>{czytaj();u.ile=+b.dataset.ile;rys()});app.querySelectorAll('[data-poz]').forEach(b=>b.onclick=()=>{czytaj();u.poz=+b.dataset.poz;rys()});
 if(z)$('#wzn').onclick=()=>{S=z;if(z.tryb&&z.tryb!==TRYB)ustawTryb(z.tryb);S.run=false;if(S.msg?.odp)dalej();render()}};rys()}
function rama(){app.innerHTML=pasek()+`<header><div id="druz"></div></header><main><section id="lewa"></section><aside>${ekranTV}
 ${uczTu}<h3>Runda</h3><div id="rundy"></div><h3>Poziom rund, które się nie zaczęły</h3><div id="poziomy"></div><h3>Na telewizorze pokaż</h3><div class="rz"><button class="b" data-e="tytul">Tytuł</button><button class="b" data-e="zasady">Zasady</button><button class="b" data-e="gra">Grę</button><button class="b" data-e="wyniki">Wyniki</button><button class="b" data-e="final">Zwycięzcę</button></div>
 <button class="b cichy" id="nowa">Zakończ i zacznij nową grę</button></aside></main>`;podepnijPasek();
 $('#tv').onclick=otworzTV;app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>ekran(b.dataset.e));
 $('#nowa').onclick=()=>{if(confirm('Zakończyć tę grę i zacząć nową?')){anulujNext();S=null;localStorage.removeItem(KEY);render()}}}
function render(){if(!S){setup();return}if(!$('#lewa'))rama();
 $('#druz').className='ile'+S.T.length;$('#poziomy').innerHTML=zakladki('poz',[[1,'Łatwy'],[2,'Średni'],[3,'Trudny']],S.poz);app.querySelectorAll('[data-poz]').forEach(b=>{b.disabled=S.run;b.onclick=()=>zmienPoziom(+b.dataset.poz)});
 $('#druz').innerHTML=S.T.map((x,t)=>`<div class="dr d${t} ${S.t===t?'akt':''}"><button class="wyb" data-t="${t}"><small>${S.t===t?'Teraz gra':'Kliknij, aby wybrać'}</small><b>${esc(x.n)}</b></button><span class="zeg">${mmss(x.ms)}</span><div class="kor"><button data-c="${t},30" title="Dodaj 30 sekund">+30 s</button><button data-c="${t},-10" title="Odejmij 10 sekund">−10 s</button><button data-u="${t}">Ustaw czas</button><button data-n="${t}">Zmień nazwę</button></div></div>`).join('');
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>druzyna(+b.dataset.t));
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>czas(...b.dataset.c.split(',').map(Number)));
 app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>ustawCzas(+b.dataset.u));
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const t=+b.dataset.n;stop(true);const n=prompt('Nazwa drużyny',S.T[t].n);if(n?.trim())S.T[t].n=n.trim().slice(0,18);zapisz();render()});
 $('#rundy').innerHTML=RUNDY.map((r,i)=>`<button class="b ${i===S.r?'wybr':''}" data-r="${i}">${i+1}. ${r.n}<i>${S.T.map((_,t)=>ukonczone(t,i)?'✓':'·').join(' ')}</i></button>`).join('');
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>runda(+b.dataset.r));
 app.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('wybr',b.dataset.e===S.ekran));
 $('#zasl').hidden=!(S.r===3&&S.ekran==='gra'&&!peek);
 const p=P(),R=RUNDY[S.r],kon=ukonczone(S.t,S.r),it=p.it?.[p.i];let zad='';
 if(kon){const o=nastepna(),ob=o<0;zad=`<p class="tajne">Gotowe!</p><p>${!ob?`Teraz kolej na: <b>${esc(S.T[o].n)}</b>`:S.r<4?'Wszyscy skończyli tę rundę.':'To była ostatnia runda.'}</p><button class="b glowny" id="nast">${!ob?'Następna drużyna':S.r<4?'Następna runda':'Pokaż zwycięzcę'}</button>`}
 else{if(S.r===0)zad=`<small>Na obrazie jest</small><p class="tajne">${esc(it.h)}</p>`;
 if(S.r===1)zad=`<small>Kategoria</small><p class="tajne">${esc(p.kat)}</p><div class="lit">${p.it.map((x,n)=>`<div class="${p.w[n]?(p.w[n].ok?'ok':'pas'):''}"><button data-l="${n}" ${S.run||p.w[n]?'':'disabled'}><b>${x.l}</b><span>${esc(x.p)}</span></button>${p.w[n]?`<button class="nie" data-l="${n}">Cofnij</button>`:`<button class="nie" data-x="${n}" ${S.run?'':'disabled'}>Nieudane</button>`}</div>`).join('')}</div>`;
 if(S.r===2)zad=`<small>Układają słowa z liter</small><p class="tajne">${p.s}</p>`;
 if(S.r===3)zad=`<small>Usiądź tyłem do telewizora i zgaduj</small><p class="tajne">${peek||S.msg?.odp?esc(it.h):'? ? ?'}</p><button class="b" id="peek">${peek?'Ukryj hasło':'Podejrzyj hasło'}</button>`;
 if(S.r===4)zad=`<small>${pokazuje()?`Hasło jest na telefonie: ${esc(pokazuje().n)}`:trzebaWybrac()?'Hasło czeka. Nikt go jeszcze nie widzi':'Pokaż to hasło tylko osobie, która będzie je odgrywać'}</small><p class="tajne">${esc(it.h)}</p>${zDruzyny(S.t).length?`<div class="ktopok ${trzebaWybrac()?'pyta':''}"><b>${trzebaWybrac()?'Kto pokazuje? Kliknij, a hasło trafi na telefon tej osoby.':'Pokazuje'}</b><div>${zDruzyny(S.t).map(x=>`<button class="b ${pokazuje()?.id===x.id?'wybr':''}" data-pok="${x.id}">${esc(x.n)}</button>`).join('')}<button class="b ${!trzebaWybrac()&&!pokazuje()?'wybr':''}" data-pok="brak">Ktoś bez telefonu</button></div></div>`:''}`}
 $('#lewa').innerHTML=`<div class="nag"><h2>${R.n}</h2><span>${Math.min(p.i+(kon||S.r===1?0:1),S.ile[S.r])} z ${S.ile[S.r]}</span></div><div class="zad">${zad}</div>${kon?'':`<details id="kateg" ${katOtw?'open':''}><summary>${S.r===2?'Wybierz słowo':'Wybierz kategorię'} dla: ${esc(S.T[S.t].n)}${S.r!==2&&p.kat?` <b>${esc(p.kat)}</b>`:''}</summary><div class="kategorie">${[0,1,2,3].map(z=>{const l=kategorie(S.r).filter(x=>x[1]===z);return l.length?`<div>${z?`<h4>${POZIOMY[z]}</h4>`:''}${l.map(([k])=>`<button data-k="${esc(k)}" class="${k===(S.r===2?p.s:p.kat)?'wybr':''}" ${S.run?'disabled':''}>${esc(k)}</button>`).join('')}</div>`:''}).join('')}${S.r===1?`<form id="wlasna"><input maxlength="40" aria-label="Własna kategoria" placeholder="Własna kategoria"><button class="b" ${S.run?'disabled':''}>Ustaw</button></form>`:''}</div></details>`}
 ${S.msg?`<p class="kom ${S.msg.typ}">${({ok:'Dobrze: ',zle:'Nie zgadza się: ',pas:S.msg.nowe?'Pominięte, za chwilę nowe hasło: ':'Pas. ',czas:'',info:''})[S.msg.typ]}${esc(S.msg.typ==='pas'?S.msg.odp:S.msg.txt)}${S.msg.czemu?'. '+esc(S.msg.czemu):''}</p>`:'<p class="kom"></p>'}
 <input id="odp" ${S.r<2?'hidden':''} autocomplete="off" spellcheck="false" placeholder="${S.run?'Wpisz, co mówią, i wciśnij Enter':'Najpierw włącz czas'}" ${kon?'disabled':''}>
 ${S.r===0&&!kon?`<div class="ocena"><button id="tak" ${obrazTrwa()&&!nextT?'':'disabled'}>Zgadli<kbd>F4</kbd></button><button id="niee" ${obrazTrwa()&&!nextT?'':'disabled'}>Nie zgadli, −${S.kara} s<kbd>F8</kbd></button></div>`:''}
 <div class="akcje"><button class="b stopstart ${S.run?'stoi':''}" id="ss">${S.run?'Zatrzymaj czas':'Włącz czas'}<kbd>F2</kbd></button><button class="b dobrze" id="dob" ${S.r<2?'hidden':''}>Zalicz<kbd>F4</kbd></button><button class="b" id="pas" ${S.r<2?'hidden':''}>${S.r===4?'Nowe hasło':'Pas'}, −${S.kara} s<kbd>F8</kbd></button><button class="b cichy" id="cof">Cofnij ostatnie</button></div>
 ${oczekuje()?`<p class="co">Na telewizorze: „Teraz gra ${esc(S.T[S.t].n)}”. ${trzebaWybrac()?'Drużyna ustala, kto pokazuje. Wybierz tę osobę powyżej.':'Zadanie pokaże się, gdy włączysz czas.'}</p>`:''}
 <p class="pom">${S.r===0?'Zielony zalicza hasło, czerwony odejmuje 10 sekund. Po obu gra pokazuje odpowiedź i sama przechodzi do następnego obrazu.':S.r===1?(S.run?'<b>Wciskaj litery na klawiaturze.</b> Litera: zaliczona. Shift + litera: nieudana, −10 sekund. Backspace: cofnij ostatnią.':'Wybierz kategorię, włącz czas (F2), a potem wciskaj na klawiaturze litery, które usłyszysz.'):S.r===2?'Klikaj słowa z listy poniżej albo pisz: lista sama się zawęża, a Enter zalicza. Drugie kliknięcie cofa.':'Enter sprawdza odpowiedź. „Zalicz” uznaje ją nawet wtedy, gdy gra się nie zgadza.'}</p>${S.r===2&&!kon?'<div class="nagsl"><h3 id="ileslow"></h3><button class="b cichy" id="cale"></button></div><div id="slowa"></div>':''}`;
 if($('#kateg')){$('#kateg').ontoggle=e=>{if(e.target.isConnected)katOtw=e.target.open};app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>zmienKat(b.dataset.k));if($('#wlasna'))$('#wlasna').onsubmit=e=>{e.preventDefault();const x=$('#wlasna input').value.trim();if(x)zmienKat(x)}}
 if($('#slowa')){rysujSlowa();$('#slowa').scrollTop=przew;$('#slowa').onscroll=()=>{przew=$('#slowa').scrollTop};$('#slowa').onclick=e=>{const w=e.target.dataset.w;if(w)slowo(w)};$('#cale').onclick=()=>{cale=!cale;przew=0;rysujSlowa();$('#slowa').scrollTop=0}}
 dopasuj('.tajne');const o=$('#odp');o.value=draft;if(!kon&&S.r>1)o.focus();if($('#tak')){$('#tak').onclick=()=>sprawdz(true);$('#niee').onclick=pas}app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>litera(+b.dataset.l));app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>litera(+b.dataset.x,false));o.oninput=()=>{draft=o.value;if(S.msg&&!S.msg.odp&&draft){S.msg=null;$('.kom').textContent='';$('.kom').className='kom'}rysujSlowa();wyslij()};o.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sprawdz(false)}};
 $('#ss').onclick=startStop;$('#dob').onclick=()=>sprawdz(true);$('#pas').onclick=pas;$('#cof').onclick=cofnij;
 app.querySelectorAll('[data-pok]').forEach(b=>b.onclick=()=>{S.pok={i:P().i,t:S.t,id:b.dataset.pok};if(!S.run&&S.ekran!=='gra'){S.ekran='gra';S.czeka=true}zapisz();render()});
 if($('#peek'))$('#peek').onclick=()=>{peek=!peek;render()};
 if($('#nast'))$('#nast').onclick=()=>{const o=nastepna();if(o>=0)druzyna(o);else if(S.r<4)runda(S.r+1);else ekran('final')};
 wyslij()}
// ——— telefony uczestników ———
// Drużyna ustala, kto pokazuje, a prowadzący go wybiera. Dopiero wtedy hasło trafia na jego telefon.
function pokazuje(){const w=S.pok;return w&&w.t===S.t&&w.i===P().i&&zDruzyny(S.t).find(p=>p.id===w.id)||null}
function trzebaWybrac(){if(S.r!==4||ukonczone(S.t,4)||!zDruzyny(S.t).length)return false;const w=S.pok;return !(w&&w.t===S.t&&w.i===P().i&&(w.id==='brak'||pokazuje()))}
function nowyPokazujacy(){if(trzebaWybrac()){stop(true);S.czeka=true}}
function dlaGracza(p){const d=dr(p),it=P().it?.[P().i],o={moja:d===S.t,pisz:d===S.t&&S.run&&!nextT&&(S.r===0||S.r===2)};
 if(S.r===4&&S.ekran==='gra'&&it&&!S.msg?.odp&&!ukonczone(S.t,4)){const k=pokazuje();o.pok=k?.n||'';if(k?.id===p.id)o.tajne=it.h}return o}
function odGracza(p,d){if(typeof d.odp!=='string'||!S||dr(p)!==S.t||!S.run||nextT||S.ekran!=='gra'||![0,2].includes(S.r))return;const h=draft;draft=d.odp.replace(/\s+/g,' ').trim().slice(0,40);if(!draft)return;sprawdz(false);if(!nextT)draft=h;render()}
let uczK='';function poUczestnikach(){const k=polaczeni().map(p=>p.id+dr(p)).join();if(k!==uczK){uczK=k;if(S?.r===4&&$('#lewa')&&!S.run)render()}}
function klawisz(k,shift){ // zwraca true, gdy klawisz coś zrobił
 if(!S)return false;const f={F2:startStop,F4:()=>sprawdz(true),F8:pas}[k];if(f){f();return true}
 if(S.r!==1||S.ekran!=='gra')return false;
 if(k==='Backspace'){cofnij();return true}
 const n=P().it.findIndex(x=>x.l===k.toUpperCase());if(n<0||!S.run||P().w[n])return false;
 litera(n,!shift);return true}
render();
