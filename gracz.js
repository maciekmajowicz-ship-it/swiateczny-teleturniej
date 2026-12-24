const $=s=>document.querySelector(s);let K=null,m=null,od=0,klucz='',wpis='',bylaKolej=false,klikniete=false,koniecL=false;
const pam=(k,x)=>{try{if(x===undefined)return localStorage.getItem(k);localStorage.setItem(k,x)}catch(e){return null}};
const[,hk,hid]=location.hash.match(/^#(\d{6})(?:\.([a-z0-9]{8,20}))?$/)||[];let id=hid||pam('gracz-id');if(!id){id=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>(x%36).toString(36)).join('');pam('gracz-id',id)}
$('#k').value=hk?hk.slice(0,3)+' '+hk.slice(3):'';$('#n').value=pam('gracz-n')||'';if(hid){$('#pola').hidden=true;$('#wtyt').textContent='Masz zaproszenie do gry!'}
addEventListener('resize',()=>dopasuj('#panel h1,#panel h2,.przyciski button'));
function wyjdz(){K?.zamknij();K=null;m=null;klucz='';wpis='';document.body.removeAttribute('class');$('#gra').hidden=true;$('#wejscie').hidden=false;$('#wej').disabled=false;$('#blad').textContent='Jesteś poza pokojem. Możesz wrócić w każdej chwili.'}
$('#wyjdz').onclick=()=>{if(confirm('Wyjść z pokoju?'))wyjdz()};
swieze();$('#kr1').onclick=$('#kr2').onclick=()=>$('#szuf').hidden=false;$('#szuf').onclick=e=>{const a=e.target.closest('a');if(!a){if(!e.target.closest('nav'))$('#szuf').hidden=true;return}if(a.getAttribute('aria-current')){e.preventDefault();$('#szuf').hidden=true}else if(m&&!confirm('Wyjść z pokoju i przejść dalej?'))e.preventDefault()};addEventListener('keydown',e=>{if(e.key==='Escape')$('#szuf').hidden=true});
const drz=x=>{try{navigator.vibrate?.(x)}catch(e){}};
$('#wejscie').onsubmit=e=>{e.preventDefault();const k=$('#k').value.replace(/\D/g,''),n=$('#n').value.trim();if(k.length!==6){$('#blad').textContent='Kod ma 6 cyfr. Prowadzący pokaże go na telewizorze.';return}if(!hid&&!n){$('#blad').textContent='Wpisz swoje imię.';$('#n').focus();return}
 pam('gracz-n',n);nieGas();K?.zamknij();koniecL=false;$('#wej').disabled=true;K=Klient(k,{id,n:hid?'':n},{dane(d){m=d;od=performance.now();if(!d.tele)return;$('#wejscie').hidden=true;$('#gra').hidden=false;doTV();rys()},stan});};
function stan(s){const t={lacze:'Łączę…',brak:'Nie mogę się połączyć. Sprawdź internet, próbuję dalej.',zly:'Prowadzący nie otworzył jeszcze tego pokoju. Czekam na niego.',odrzut:'To zaproszenie już nie działa. Poproś prowadzącego o nowe.'}[s];if(s==='odrzut'){$('#gra').hidden=true;$('#wejscie').hidden=false}
 if(t)$('#blad').textContent=t;if(['odrzut','brak','zly'].includes(s))$('#wej').disabled=false;const l=$('#lacze');l.textContent=s==='ok'?'':'Łączę ponownie…'}
const doTV=()=>{if(m)$('#tv').contentWindow?.postMessage({...m,lobby:null,zdal:0,v:plynnie(m.gra,m.v,od)||m.v},'*')};
addEventListener('message',e=>{if(e.data?.czesc&&e.source===$('#tv').contentWindow)doTV()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&K)nieGas()});
const zegar=()=>{const v=plynnie(m.gra,m.v,od)||m.v;return m.gra==='para'?mmss(v.T[v.t].ms):m.gra==='piec'?(v.ms/1000).toFixed(1).replace('.',','):String(Math.ceil(v.fin.ms/1000))};
setInterval(()=>{if(!m)return;const z=$('#zeg');if(z){document.body.style.setProperty('--pr',ulamek());const t=zegar();if(z.textContent!==t)z.textContent=t}if(plynnie(m.gra,m.v,od))doTV()},50);
const ulamek=()=>{const v=plynnie(m.gra,m.v,od)||m.v;return Math.min(1,m.gra==='para'?v.T[v.t].ms/v.max:m.gra==='piec'?v.ms/5000:v.fin.ms/(v.fin.gr?20000:15000)).toFixed(3)};
const CZEKAM='<div class="czekam" aria-hidden="true"><i></i><i></i><i></i></div>';
const duzy=(a,b='',k='')=>`<section class="kom ${k}"><h1>${a}</h1>${b?`<p>${b}</p>`:''}</section>`;
const fiz=(a,b)=>`<section class="fiz"><small>Zadanie na żywo</small><h1>${a}</h1><p>${b}</p></section>`;
const lista=l=>`<ol class="wyniki">${l.sort((a,b)=>b.s-a.s).map(x=>`<li class="${x.d>=0?'d'+x.d:''}"><b>${esc(x.n)}</b><span>${esc(x.t)}</span></li>`).join('')}</ol>`;
const PANEL={
menu:()=>duzy(`Cześć, ${esc(m.ja.n)}!`,'Jesteś w pokoju. Prowadzący zaraz wybierze grę.')+CZEKAM,
para(v){if(v.ekran==='czekaj'||v.ekran==='tytul')return duzy('Para vs para',v.T?`Grasz w drużynie ${esc(m.ja.dn)}.`:'Zaraz zaczynamy.');const R=RUNDY[v.r],n=esc(v.T[v.t].n);
 if(v.ekran==='zasady')return`<section class="zas"><small>Runda ${v.r+1}</small><h1>${R.n}</h1><p>${R.o.replace('{n}',v.ile)}</p><ul>${R.z.map(x=>`<li>${x}</li>`).join('')}</ul></section>`;
 if(v.ekran==='wyniki'||v.ekran==='final')return duzy(v.ekran==='final'?'Koniec gry':'Ile czasu zostało')+lista(v.T.map((x,i)=>({n:x.n,s:x.ms,t:mmss(x.ms),d:i})));
 if(v.ekran==='gotowi')return m.tajne?`<section class="tajne"><small>Pokazujesz Ty. Nikomu nie mów!</small><h1>${esc(m.tajne)}</h1><p>Przygotuj się. Zaczniesz, gdy ruszy czas.</p></section>`:duzy(m.moja?'Wasza kolej!':`Teraz gra ${n}`,`${R.n}. ${m.moja?v.pokaz&&!v.pokaz.jest?'Ustalcie, kto pokazuje, i powiedzcie prowadzącemu. Hasło trafi na telefon tej osoby.':v.pokaz?.n?`Pokazuje ${esc(v.pokaz.n)}. Odłóżcie telefony i patrzcie.`:'Przygotujcie się, zadanie pojawi się razem z czasem.':'Zaraz zaczynają.'}`,m.moja?'moja':'')+CZEKAM;
 const z=`<div class="czas ${v.run?'leci':''}"><span id="zeg"></span><small>${v.run?(m.moja?'Wasz czas leci':'Gra '+n):'Czas stoi'}</small></div>`;
 if(v.msg?.typ==='czas')return z+duzy('Koniec czasu!');if(v.koniec)return z+duzy(`Brawo, ${n}!`,'Ta runda jest skończona.');
 const odp=v.msg?.odp?duzy(esc(v.msg.odp),v.msg.typ==='ok'?'Dobrze!':v.msg.nowe?'Pominięte, −10 sekund. Zaraz nowe hasło!':'Pas, −10 sekund',v.msg.typ==='ok'?'dobrze':'zle'):'';
 const pole=(o,t)=>m.moja?`<form id="fo"><label>${t}<input id="o" maxlength="40" autocomplete="off" autocapitalize="off" enterkeyhint="send" value="${esc(wpis)}" ${m.pisz?'':'disabled'}></label><button ${m.pisz?'':'disabled'}>Wyślij</button></form>${v.msg?.typ==='zle'?`<p class="zla">Nie: ${esc(v.msg.txt)}. ${esc(v.msg.czemu||'')}</p>`:''}`:`<p class="cicho">${o}</p>`;
 if(v.r===0)return z+(odp||`<h2>Co jest na obrazie?</h2>`+pole(`Zgaduje drużyna ${n}. Nie podpowiadaj!`,'Powiedz na głos albo wpisz'));
 if(v.r===1)return z+`<h2>${esc(v.kat)}</h2><div class="litery">${v.lit.map(x=>`<i class="${x.w?(x.w.ok?'ok':'pas'):''}">${x.l}</i>`).join('')}</div><p class="cicho">${m.moja?'Mówcie słowa na głos. Prowadzący zaznacza litery.':`Odpowiada drużyna ${n}.`}</p>`;
 if(v.r===2)return z+`<div class="klocki" style="--n:${v.s.length}">${[...v.s].map(c=>`<i>${c}</i>`).join('')}</div>`+pole(`Układa drużyna ${n}.`,`Wasze słowo (${v.w.length} z ${v.ile})`)+`<p class="slowa">${v.w.map(x=>`<span class="${x.ok?'ok':'pas'}">${esc(x.t)}</span>`).join('')}</p>`;
 if(v.r===3)return z+(odp||fiz(m.moja?(v.h?esc(v.h):'Przygotujcie się'):`Mówi drużyna ${n}`,m.moja?'Opiszcie hasło na zmianę, po jednym słowie na głos. Nie pokazujcie telefonu prowadzącemu.':'Odłóż telefon i słuchaj. Bez podpowiadania.'));
 if(odp)return z+odp;
 if(m.tajne)return z+`<section class="tajne"><small>Pokazujesz Ty. Nikomu nie mów!</small><h1>${esc(m.tajne)}</h1><p>Pokaż hasło bez słów i bez dźwięków.</p></section>`;
 return z+fiz(m.moja?'Zgadujecie!':'Kalambury',m.pok?`Odłóż telefon i patrz: pokazuje ${esc(m.pok)}.${m.moja?' Zgadujcie na głos.':''}`:'Odłóż telefon i patrz na osobę, która pokazuje.')},
familiada(v){const n=v.n?.map(esc);if(v.ekran==='czekaj'||v.ekran==='tytul')return duzy('Familiada',n?`Grasz w drużynie ${esc(m.ja.dn)}.`:'Zaraz zaczynamy.');
 if(v.ekran==='zasady')return`<section class="zas"><h1>Zasady</h1><ul><li>Zgadnij, co odpowiedziało najwięcej osób.</li><li>Pojedynek: kto pierwszy naciśnie, ten odpowiada.</li><li>Trzy błędy i przeciwnicy mogą przejąć punkty.</li><li>${v.cel} punktów daje finał.</li></ul></section>`;
 const pk=lista([0,1].map(i=>({n:v.n[i],s:v.pkt[i],t:v.pkt[i],d:i})));if(v.ekran==='koniec')return duzy('Koniec gry')+pk;
 if(v.ekran==='final'){const f=v.fin,w=n[f.kto];return`<div class="czas ${f.run?'leci':''}"><span id="zeg"></span><small>Finał: ${w}</small></div>`+(f.wyg?duzy('Wygrana!',f.suma+' punktów','dobrze'):fiz(f.gr?'Odpowiada druga osoba':'Odpowiada pierwsza osoba',m.zakryte?'Odpowiedzi są u Ciebie zakryte, bo druga osoba nie może ich znać.':'Odłóż telefon i słuchaj. Bez podpowiadania.'))}
 const dw=m.ja.d==='oba'?[0,1]:[m.ja.d];
 if(v.f==='pojedynek'&&(m.moj||m.ja.d==='oba')){const s=v.zgl;return`<h2>${m.klik?'Znasz odpowiedź? Naciśnij!':s===null?'Czekaj':dw.includes(s)&&dw.length===1?'Masz pierwszeństwo, odpowiadaj!':dw.length===1?'Za późno, byli szybsi':'Pierwsi: '+n[s]}</h2><div class="przyciski">${dw.map(t=>`<button data-t="${t}" class="d${t} ${s===null?'':s===t?'wyg':'nie'}">${n[t]}</button>`).join('')}</div>`}
 const moi=m.ja.d==='oba'||v.kto===m.ja.d;let t='';
 if(v.f==='pojedynek')t=duzy('Pojedynek',m.para[0]&&m.para[1]?`${esc(m.para[0])} kontra ${esc(m.para[1])}`:'Do przycisków podchodzi po jednej osobie.');
 else if(v.f==='decyzja')t=duzy(moi?'Gracie czy oddajecie?':`Decyduje ${n[v.kto]}`,moi?'Naradźcie się i powiedzcie prowadzącemu.':'');
 else if(v.f==='gra')t=duzy(moi?'Wasza kolej':`Odpowiada ${n[v.kto]}`,v.bl===2?(moi?'Macie dwa błędy. Uważajcie!':'Mają dwa błędy. Naradzajcie się po cichu!'):moi?'Odpowiadacie po kolei, bez podpowiadania.':`Błędy: ${v.bl} z 3`,moi?'moja':'');
 else if(v.f==='przejecie')t=duzy(moi&&m.ja.d!=='oba'?'Trzy błędy':'Możecie przejąć punkty!',moi&&m.ja.d!=='oba'?'Przeciwnicy mają jedną odpowiedź.':`Jedna wspólna odpowiedź za ${v.suma} pkt.`);
 else if(v.f==='koniec')t=duzy(`+${v.suma} pkt`,`Rundę wygrywa ${n[v.wyn]}`,v.wyn===m.ja.d?'dobrze':'');else t=duzy('Zmiana pytania');
 return(v.q?`<h2>${esc(v.q)}</h2>`:'')+t+pk},
piec(v){if(v.ekran==='czekaj'||v.ekran==='tytul'||!v.g)return duzy('5 sekund','Zaraz zaczynamy.');const w=lista(v.g.map(x=>({n:x.n,s:x.p,t:x.p,d:-1})));if(v.ekran==='koniec')return duzy('Koniec gry')+w;
 if(v.ekran==='zasady')return`<section class="zas"><h1>Zasady</h1><ul><li>Wymień trzy rzeczy w 5 sekund.</li><li>Nie zdążysz? Gra następna osoba, już z nowym hasłem.</li><li>Wygrywa, kto pierwszy zdobędzie ${v.cel} punktów.</li></ul></section>`;
 const g=esc(v.g[v.kto].n),k=v.f==='dobrze'?'dobrze':v.f==='zle'||v.f==='czas'?'zle':'';const h=v.f==='gotowi'?duzy(m.moja?'Twoja kolej!':`Teraz ${g}`,m.moja?'Przygotuj się. Hasło za chwilę.':m.nast?'Potem Ty.':'',m.moja?'moja':''):duzy(esc(v.h),v.f==='dobrze'?`Punkt: ${esc(v.g[v.ost??v.kto].n)}`:v.f==='zle'?'Nie udało się.':m.moja?'Wymień trzy, na głos!':`Odpowiada ${g}.${m.nast?' Potem Ty.':''}`,k);
 return(v.f==='leci'||v.f==='haslo'||v.f==='czas'?`<div class="ring"><span id="zeg"></span></div><div class="kropki">${[0,1,2].map(i=>`<i class="${i<v.tr?'on':''}">${i<v.tr?'✓':i+1}</i>`).join('')}</div>`:'')+h+w}};
const tabP=t=>duzy(esc(t.tyt),esc(t.dop||''))+`<ol class="wyniki">${t.w.map(x=>`<li style="background:${x.k}"><b>${x.m}. ${esc(x.n)}</b><span>${esc(x.c.at(t.kol.includes('Punkty')?0:-1))}</span></li>`).join('')}</ol>`;
let bylaWyg=false;
function rys(){const v=m.v,g=PANEL[m.gra]?m.gra:'menu',nr=g==='piec'?m.nr:m.ja.d,wyg=!!v.zw?.includes(nr);if(wyg&&!bylaWyg){konfetti(document.body);drz([100,60,100,60,300])}bylaWyg=wyg;document.body.className='g-'+g+(typeof m.ja.d==='number'&&m.ja.d>=0&&g!=='piec'?' j'+m.ja.d:'')+(g==='para'&&v.ekran==='gra'&&v.r===3||m.tajne?' sekret':'');$('#ktoja').innerHTML=`<b>${esc(m.ja.n)}</b><span>${esc(m.ja.dn&&g!=='menu'&&g!=='piec'?m.ja.dn:{piec:'5 sekund'}[g]||'Wieczór teleturniejów')}</span>`;$('#awatar').textContent=[...m.ja.n][0]||'?';$('#ekran').classList.toggle('schowany',!(g==='menu'||g==='familiada'&&['gra','final','koniec'].includes(v.ekran)||g==='para'&&v.ekran==='gra'&&v.r===0));
 const kolej=!!(m.klik||m.tajne||g==='piec'&&m.moja||g==='para'&&m.moja&&v.run);if(kolej&&!bylaKolej)drz([80,60,80]);bylaKolej=kolej;
 const k=JSON.stringify([m.gra,v,m.ja,m.moja,m.pisz,m.tajne,m.pok,m.klik,m.moj,m.para,m.nast,m.zakryte],(a,b)=>['ms','draft','odk','img','max','blysk'].includes(a)&&!(a==='ms'&&v.ekran==='wyniki')?undefined:b);
 if(k!==klucz){klucz=k;const f=document.activeElement?.id==='o';let h;try{h=v.ekran==='wyniki'&&v.tab?tabP(v.tab):v.zw&&typeof nr==='number'&&nr>=0?duzy(wyg?(v.zw.length>1?'Remis!':g==='piec'?'Wygrywasz!':'Wygraliście!'):'Koniec gry',wyg?'Gratulacje!':`Wygrywa ${esc(v.zw.map(i=>g==='para'?v.T[i].n:g==='piec'?v.g[i].n:v.n[i]).join(' i '))}. Zaraz tabela wyników.`,wyg?'moja':''):PANEL[g](v)}catch(e){console.warn(e);h=duzy('Chwileczkę…')}$('#panel').innerHTML=h;dopasuj('#panel h1,#panel h2,.przyciski button,.slowa span');const o=$('#o');
  if(o){o.oninput=()=>wpis=o.value;if((f||koniecL)&&!o.disabled){o.focus();o.setSelectionRange(99,99)}$('#fo').onsubmit=e=>{e.preventDefault();const x=o.value.trim();if(!x||!m.pisz)return;K.wyslij({odp:x});wpis='';o.value='';koniecL=true}}
  document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(!m.klik||klikniete)return;klikniete=true;setTimeout(()=>klikniete=false,600);K.wyslij({klik:+b.dataset.t});drz(60)}))}
 const z=$('#zeg');if(z)z.textContent=zegar()}
