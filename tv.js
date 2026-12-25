document.body.className='tv';const app=document.querySelector('#app');let v={ekran:'czekaj'},klucz='',teraz='';const GRY={};
app.innerHTML='<div id="scena"></div><button id="pelny">Kliknij, aby włączyć pełny ekran</button>';
const q=s=>document.querySelector(s),skala=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080);q('#scena').style.transform=`translate(-50%,-50%) scale(${k})`;const l=q('#lobby');if(l)l.style.transform=`translate(-50%,-50%) scale(${k})`};addEventListener('resize',skala);skala();
if(window.parent!==window)q('#pelny').remove();else{q('#pelny').onclick=()=>document.documentElement.requestFullscreen();document.onfullscreenchange=()=>q('#pelny').hidden=!!document.fullscreenElement}

GRY.menu={start(s){s.innerHTML='<div class="mtlo"></div><div class="mtyt"><h1>Wieczór<br>teleturniejów</h1><p>Zaraz zaczynamy</p></div><div class="mkule"><b>Para vs para</b><b>Familiada</b><b>5 sekund</b><b>1 z 10</b><b>The Floor</b></div>'},rysuj(){}};
function poczek(l){let e=q('#lobby');if(!l){e?.remove();return}if(!e){e=document.createElement('div');e.id='lobby';e.innerHTML='<div class="lqr"></div><div class="lpr"><h1>Dołącz do gry</h1><p>Zeskanuj aparatem albo wejdź na</p><p class="ladr"></p><p>i wpisz kod</p><strong></strong></div><div class="lkto"></div>';q('#app').append(e)}
 if(e.dataset.k!==l.kod){e.dataset.k=l.kod;const r=qrcode(0,'M');r.addData(l.link);r.make();e.querySelector('.lqr').innerHTML=r.createSvgTag({cellSize:4,margin:8,scalable:true});e.querySelector('strong').textContent=l.kod;e.querySelector('.ladr').textContent=l.adres}
 const s=JSON.stringify(l.g);if(e.dataset.g!==s){const by=new Set(JSON.parse(e.dataset.g||'[]').map(x=>x.n));e.dataset.g=s;e.querySelector('.lkto').innerHTML=l.g.length?l.g.map(x=>`<b class="d${x.d} ${by.has(x.n)?'':'nowy'}">${esc(x.n)}</b>`).join(''):'<p>Czekamy na pierwszą osobę</p>'}skala()}
// ——— przejścia między ekranami: zasłona wjeżdża, pod nią zmienia się ekran, potem zasłona odjeżdża ———
const RUCH=!matchMedia('(prefers-reduced-motion:reduce)').matches,NAZWA={menu:'Wieczór teleturniejów',para:'Para vs para',familiada:'Familiada',piec:'5 sekund',dzies:'1 z 10',floor:'The Floor'};let ekranK='',czeka=null,kurT=[];
const kluczEkranu=d=>{const x=d.v||{};return[d.gra,x.ekran,d.gra==='para'&&['zasady','gotowi','gra'].includes(x.ekran)?x.r:d.gra==='familiada'&&x.ekran==='gra'?x.runda:d.gra==='dzies'&&x.ekran==='etap'?x.et:d.gra==='floor'&&x.ekran==='gra'?(['przed','leci','stop','po'].includes(x.f)?'p'+(x.fin?.nr||''):'m'):'',x.ekran==='gotowi'?x.t:''].join('|')};
function jakie(d){const x=d.v||{},e=x.ekran,T=x.T?.[x.t];
 if(e==='final'&&d.gra==='para'||e==='koniec')return['blask','Mamy zwycięzcę!'];
 if(e==='wyniki')return['kurtyna','Tabela wyników'];
 if(e==='etap')return x.et===3?['blask','Wielki finał!']:['pasy','Etap '+x.et];
 if(d.gra==='floor'&&e==='gra'&&x.f==='przed')return['ukos',x.fin?'Finał, runda '+x.fin.nr:'Pojedynek!'];if(d.gra==='floor'&&e==='gra')return['zaluzja','The Floor'];
 if(e==='zasady')return['pasy',d.gra==='para'?'Runda '+(x.r+1):'Zasady'];
 if(e==='gotowi')return['ukos d'+x.t,T?.n||''];
 if(e==='final')return['blask','Wielki finał!'];
 if(e==='gra')return['ukos',d.gra==='familiada'?'Runda '+x.runda:'Gramy!'];
 return['zaluzja',NAZWA[d.gra]||'']}
function zaslona(d,podmien){const[typ,napis]=jakie(d);q('#przej')?.remove();kurT.forEach(clearTimeout);const e=document.createElement('div');e.id='przej';e.className='g-'+d.gra+' '+typ;e.setAttribute('aria-hidden','true');
 e.innerHTML=`<div class="pt">${'<i></i>'.repeat({pasy:8,zaluzja:6,kurtyna:2,ukos:3,blask:1}[typ.split(' ')[0]])}</div><b>${esc(napis)}</b>`;app.append(e);const b=e.querySelector('b');for(let f=15;f>5&&b.scrollWidth>innerWidth*.9;f--)b.style.fontSize=f+'vmin';
 kurT=[setTimeout(podmien,520),setTimeout(()=>e.classList.add('precz'),1150),setTimeout(()=>e.remove(),1850)]}
let zd=null,pelna=null;const przyjmij=d=>{poczek(d.lobby);const k=kluczEkranu(d),st=ekranK;ekranK=k;if(czeka){czeka=d;return}
 // czas już leci albo zadanie właśnie się odkrywa: wtedy bez zasłony
 const zegar=d.v?.run||d.v?.fin?.run||d.v?.f==='leci'||st.split('|')[1]==='gotowi'&&d.v?.ekran==='gra';
 if(RUCH&&st&&k!==st&&!zegar&&!q('#lobby')&&!document.hidden){czeka=d;zaslona(d,()=>{const x=czeka;czeka=null;zastosuj(x)})}else zastosuj(d)};
const zastosuj=d=>{zd=d.zdal?{gra:d.gra,v:d.v,t:performance.now()}:null;const g=GRY[d.gra]?d.gra:'menu';if(g!==teraz){teraz=g;klucz='';document.body.className='tv t-'+g;q('#scena').innerHTML='';GRY[g].start(q('#scena'))}v=d.v||{ekran:'czekaj'};GRY[g].rysuj();koniecGry(g)};
const MIEJSCA=['1.','2.','3.'];let bylKoniec=null;
function koniecGry(g){const w=v.ekran===(g==='para'?'final':'koniec');if(w&&bylKoniec===false)konfetti(q('#scena'));if(!w)q('.konfetti')?.remove();bylKoniec=w;
 let e=q('#tabw');if(v.ekran!=='wyniki'||!v.tab){e?.remove();return}if(!e){e=document.createElement('div');e.id='tabw';q('#scena').append(e)}const s=JSON.stringify(v.tab);if(e.dataset.s===s)return;e.dataset.s=s;const t=v.tab,b=t.w[0]?.m;
 e.innerHTML=`<h1>${esc(t.tyt)}</h1><table class="ile${t.w.length}"><thead><tr><th></th><th></th>${t.kol.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.w.map((x,i)=>`<tr class="${x.m===1?'lider':''}" style="--k:${x.k};--i:${t.w.length-i}"><td>${x.m}</td><td>${esc(x.n)}</td>${x.c.map(y=>`<td>${esc(y)}</td>`).join('')}</tr>`).join('')}</tbody></table>${t.dop?`<p>${esc(t.dop)}</p>`:''}`;zmiesc(e)}
// Zmniejsza tabelę, aż zmieszczą się wszystkie drużyny, także z długimi nazwami
function zmiesc(e){const t=e.querySelector('table'),st=getComputedStyle(e),w=e.clientWidth-parseFloat(st.paddingLeft)*2;let f=62;const zle=()=>t.offsetWidth>w+1||t.scrollWidth>w+1||e.scrollHeight>e.clientHeight+1||[...e.children].reduce((s,x)=>s+x.offsetHeight+34,-34)>e.clientHeight-parseFloat(st.paddingTop)*2;t.style.fontSize=f+'px';while(f>24&&zle())t.style.fontSize=(f-=2)+'px'}
addEventListener('message',e=>{if(e.data?.tele&&(e.source===parent||e.source===opener))przyjmij(e.data)});
setInterval(()=>{if(!zd||zd.gra!==teraz)return;const n=plynnie(zd.gra,zd.v,zd.t);if(n){v=n;GRY[teraz].rysuj()}},40);
document.body.className='tv t-menu';GRY.menu.start(q('#scena'));teraz='menu';
const kto=()=>(window.parent!==window?parent:opener)?.postMessage({czesc:1},'*');setTimeout(kto,0);setInterval(kto,2000);
if(window.parent===window)addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!/^(F[248]|Backspace|Enter|[a-z0-9 ])$/i.test(e.key))return;if(e.target.id==='pelny')return;e.preventDefault();opener?.postMessage({klaw:e.key,shift:e.shiftKey},'*')});

// ——— telewizor bez kabla ———
function skrypt(u){return new Promise((r,x)=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=x;document.head.append(s)})}
if(window.parent===window&&navigator.presentation?.receiver)navigator.presentation.receiver.connectionList.then(l=>{const nowe=c=>{c.onmessage=e=>{try{przyjmij(JSON.parse(e.data))}catch(x){}};try{c.send('czesc')}catch(e){}};l.connections.forEach(nowe);l.onconnectionavailable=e=>nowe(e.connection);q('#pelny')?.remove()});
else if(window.parent===window&&!opener&&!/cast=1/.test(location.search)){let dane=false;app.insertAdjacentHTML('beforeend','<form id="tvkod"><h1>Wpisz kod pokoju</h1><p>Prowadzący widzi go w oknie „Telewizor”.</p><input id="tvk" inputmode="numeric" maxlength="7" autocomplete="off" aria-label="Kod pokoju" placeholder="000 000"><button>Połącz</button><p id="tvb" role="status"></p></form>');
 const start=async k=>{q('#tvb').textContent='Łączę…';try{await skrypt('lib/peerjs.min.js')}catch(e){q('#tvb').textContent='Brak internetu.';return}start.k?.zamknij();try{sessionStorage.setItem('tvkod',k)}catch(e){}start.k=Klient(k,{tv:1},{dane(d){if(d.kodtv)return start(d.kodtv);if(!dane){dane=true;nieGas()}q('#tvkod').hidden=true;if(d.tele)przyjmij(d)},stan(s){if(s==='odrzut'||/^zamk/.test(s)){try{sessionStorage.removeItem('tvkod')}catch(e){}dane=false;poczek(null);q('#tvkod').hidden=false;q('#tvb').textContent='Prowadzący rozłączył ten telewizor.'}if(s==='brak')q('#tvb').textContent='Ten telewizor albo sieć nie pozwala się połączyć. Użyj kabla albo Windows + K.';if(s==='zly')q('#tvb').textContent='Nie ma pokoju z takim kodem.'}})};
 q('#tvkod').onsubmit=e=>{e.preventDefault();const k=q('#tvk').value.replace(/\D/g,'');if(k.length!==6){q('#tvb').textContent='Kod ma 6 cyfr.';return}start(k)};q('#tvk').focus();let k='';try{k=sessionStorage.getItem('tvkod')||''}catch(e){}if(k){q('#tvk').value=k;start(k)}}
