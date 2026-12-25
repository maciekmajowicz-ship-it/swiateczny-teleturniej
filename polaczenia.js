// Pokój prowadzącego: uczestnicy z zaproszeń, telefony, telewizor bez kabla.
// Imiona i numery telefonów zostają na tym komputerze. Numerów nie wysyłamy nigdzie sami.
const POK={peer:null,kod:'',stan:'',proby:0,lobby:false,pol:new Map(),cast:null};const KP='pokoj-'+GRA,KG='gracze-'+GRA,BEZR=15*60e3;let GR=(wczytaj(KG)||[]).filter(p=>!p.prz);
// prz = telefon, który jest tylko wspólnym przyciskiem na stole (Familiada na telewizorze); nie potrzebuje imienia
const wspolny=()=>GRA==='familiada'&&TRYB==='tv';
const STRONA=location.protocol==='file:'?'https://maciekmajowicz-ship-it.github.io/swiateczny-teleturniej/':location.href.replace(/[^/]*$/,'');
const zapiszGr=()=>zachowaj(KG,GR),losowy=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>(x%36).toString(36)).join('');
const ladnyKod=()=>POK.kod.slice(0,3)+' '+POK.kod.slice(3),link=p=>STRONA+'gracz.html#'+POK.kod+(p?'.'+p.id:'');
// W trybie „Na telewizorze” telefony nie biorą udziału. Wyjątek: przycisk w Familiadzie.
const bezTel=()=>TRYB==='tv'&&['para','piec','dzies','floor'].includes(GRA);
const online=p=>[...POK.pol.values()].some(x=>x.g===p.id),polaczeni=()=>bezTel()?[]:GR.filter(p=>online(p)&&!(p.prz&&TRYB==='tel'));
// ——— które kolory są w tej grze ———
const KOLN=['Czerwoni','Niebiescy','Fioletowi','Pomarańczowi'];
function druzyny(){const s=typeof S==='undefined'?null:S;if(GRA==='para'&&s)return s.T.map(x=>x.n);if(GRA==='familiada')return s?s.n:KOLN.slice(0,2);if(['piec','dzies','floor'].includes(GRA))return[];return KOLN}
const dr=p=>{const n=druzyny().length;return wspolny()?'oba':p.d==='oba'?0:n?p.d%n:-1};
const zDruzyny=t=>polaczeni().filter(p=>dr(p)===t);
function nowyGracz(n,tel=''){const n4=Math.max(2,druzyny().length||2),ile=[...Array(n4)].map((_,i)=>GR.filter(p=>p.d===i).length);const p={id:losowy(8),n:n.trim().slice(0,14)||'Gracz',tel,d:ile.indexOf(Math.min(...ile))};GR.push(p);zapiszGr();return p}
// ——— pokój ———
function pokojStart(nowy){if(POK.peer&&!POK.peer.destroyed)return;// Każdy prowadzący ma własny kod. Karta pamięta swój, a zajęty kod gra sama wymienia na wolny.
 let k=null;try{k=sessionStorage.getItem(KP)}catch(e){}k=k||wczytaj(KP);POK.swoj=!nowy&&/^\d{6}$/.test(k);if(!POK.swoj)k=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);POK.kod=k;zachowaj(KP,k);try{sessionStorage.setItem(KP,k)}catch(e){}
 POK.stan='lacze';const p=POK.peer=new Peer(POKOJ_PRE+k);
 p.on('open',()=>{POK.stan='ok';POK.proby=0;POK.swoj=true;odswiez()});
 p.on('error',e=>{if(e.type==='unavailable-id'){p.destroy();if(!POK.swoj||++POK.proby>5){POK.proby=0;pokojStart(true)}else setTimeout(()=>pokojStart(),2000)}else if(['network','server-error','socket-error','socket-closed'].includes(e.type)&&!p.open){POK.stan='blad';odswiez()}});
 p.on('disconnected',()=>{const pr=()=>{if(!p.destroyed&&p.disconnected){try{p.reconnect()}catch(e){}setTimeout(pr,4000)}};setTimeout(pr,1500)});
 p.on('connection',c=>{c.on('data',d=>{try{odebrane(c,d)}catch(e){console.warn(e)}});const pa=()=>{if(POK.pol.delete(c))odswiez()};c.on('close',pa);c.on('error',pa)});odswiez()}
function odebrane(c,d){if(!d||typeof d!=='object')return;
 if(d.hej&&typeof d.hej==='object'){const h=d.hej;
  if(h.tv){POK.pol.set(c,{tv:true,cz:Date.now()});odswiez();return wyslij()}
  let p=GR.find(p=>p.id===h.id);const im=String(h.n||'').trim();if(TRYB==='tel'&&!im&&(!p||p.prz)){c.send({imie:1});return}if(p?.prz&&im){GR=GR.filter(x=>x!==p);p=null}if(!p&&!im){GR=GR.filter(x=>!x.prz||online(x));p=nowyGracz('Przycisk');p.prz=1;p.d=-1;if(/^[a-z0-9]{8,20}$/.test(h.id||''))p.id=h.id;zapiszGr()}if(!p){if(!h.n||GR.length>=24){c.send({odrzut:1});return}p=nowyGracz(String(h.n));if(/^[a-z0-9]{8,20}$/.test(h.id||'')){p.id=h.id;zapiszGr()}}
  for(const[k,x]of POK.pol)if(x.g===p.id&&k!==c){POK.pol.delete(k);try{k.close()}catch(e){}}
  POK.pol.set(c,{g:p.id,cz:Date.now()});dzwiek('punkty');odswiez();return wyslij()}
 const x=POK.pol.get(c);if(!x)return;x.cz=Date.now();if(d.ping){c.send({pong:1});return}ruch();if(!x.g)return;const p=GR.find(p=>p.id===x.g);if(p&&!bezTel()&&typeof odGracza==='function')odGracza(p,d)}
setInterval(()=>{let z=false;for(const[c,x]of POK.pol)if(Date.now()-x.cz>12000){POK.pol.delete(c);try{c.close()}catch(e){}z=true}if(z)odswiez()},3000);
const bezMs=(k,x)=>k==='ms'?undefined:x;
const poczekalnia=()=>POK.lobby&&POK.stan==='ok'?{kod:ladnyKod(),adres:(STRONA+'gracz.html').replace('https://',''),link:link(),g:GR.filter(online).map(p=>({n:p.n,d:druzyny().length?dr(p):-1}))}:null;
function rozeslij(m){m.lobby=poczekalnia();if(POK.cast?.state==='connected'){const t=JSON.stringify({...m,zdal:1}),k=JSON.stringify(m,bezMs),n=performance.now();if(k!==POK.ck||(t!==POK.ct&&n-POK.cn>250)){POK.ck=k;POK.ct=t;POK.cn=n;try{POK.cast.send(t)}catch(e){}}}
 if(!POK.pol.size)return;const n=performance.now();
 for(const[c,x]of POK.pol){if(!c.open)continue;let o={...m,zdal:1};if(x.g){const p=GR.find(p=>p.id===x.g);if(!p)continue;if(p.prz&&TRYB==='tel'){try{c.send({imie:1})}catch(e){}continue}const t=druzyny(),d=dr(p);o.ja={id:p.id,n:p.n,d,dn:d==='oba'?'':t[d]||''};o.tryb=GRA==='menu'?'':TRYB;o.dt=t;if(bezTel()){o.v={ekran:'czekaj'};o.tylkoTV=1}else if(typeof dlaGracza==='function'&&S)Object.assign(o,dlaGracza(p,o.v))}
  const k=JSON.stringify(o,bezMs),t=JSON.stringify(o);if(k!==x.k||(t!==x.t&&n-(x.n||0)>250)){x.k=k;x.t=t;x.n=n;try{c.send(JSON.parse(t))}catch(e){}}}}
// Każda gra ma własny pokój. Przy przejściu do innej gry telewizor idzie za prowadzącym, a telefony wychodzą z pokoju.
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]'),h=a?.getAttribute('href')||'',g=GRYLISTA.find(x=>h.split('?')[0]===x[1]);if(!g||g[0]===GRA||g[0]==='tel'||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!POK.pol.size)return;e.preventDefault();const kn='pokoj-'+g[0];let k=null;try{k=sessionStorage.getItem(kn)}catch(x){}k=k||wczytaj(kn);if(!/^\d{6}$/.test(k))k=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);zachowaj(kn,k);try{sessionStorage.setItem(kn,k)}catch(x){}for(const[c,x]of POK.pol)try{c.send(x.tv?{kodtv:k}:{zamk:1})}catch(q){}setTimeout(()=>location.href=a.href,300)});
// Gra się zaczęła i przez 15 minut nic się nie dzieje: czyścimy tylko ten pokój. Sama gra zostaje do wznowienia.
let ostRuch=Date.now(),ruchZap=0;function ruch(){ostRuch=Date.now();if(ostRuch-ruchZap>15000){ruchZap=ostRuch;zachowaj('ruch-'+GRA,{t:ostRuch,gra:typeof S!=='undefined'&&!!S})}}
function wyczyscPokoj(){for(const[c]of POK.pol)try{c.send({zamk:2})}catch(e){}POK.pol.clear();GR=[];zapiszGr();POK.lobby=false;const p=POK.peer;POK.peer=null;POK.stan='';POK.kod='';try{localStorage.removeItem(KP);sessionStorage.removeItem(KP)}catch(e){}setTimeout(()=>{try{p?.destroy()}catch(e){}},400);ruchZap=0;odswiez();$('#pokwyg')?.remove();document.body.insertAdjacentHTML('beforeend','<div id="pokwyg" class="hdmi" role="status"><p><b>Pokój wyczyszczony.</b> Przez 15 minut nic się nie działo. Gra jest zapisana, a do nowego pokoju zaproś graczy jeszcze raz.</p><button class="b glowny">Rozumiem</button></div>');$('#pokwyg button').onclick=()=>$('#pokwyg').remove()}
['pointerdown','keydown'].forEach(x=>addEventListener(x,ruch,true));
setInterval(()=>{if(GRA==='menu'||typeof S==='undefined'||!S||!(POK.peer||GR.length))return;if(S.f==='leci'||S.run||S.fin?.run)ruch();if(Date.now()-ostRuch>BEZR){ostRuch=Date.now();wyczyscPokoj()}},5000);
{const r=wczytaj('ruch-'+GRA);if(r?.gra&&Date.now()-r.t>BEZR){GR=[];zapiszGr();try{localStorage.removeItem(KP);sessionStorage.removeItem(KP)}catch(e){}}}
addEventListener('pagehide',()=>{try{POK.peer?.destroy()}catch(e){}});
// ——— Chromecast i telewizory z Google TV ———
const adresCast=()=>new URL('tv.html?cast=1',location.href).href;let castReq=null,castJest=null;const OPERA=/OPR\//.test(navigator.userAgent),castEdge=/Windows/.test(navigator.userAgent)&&(OPERA||!('PresentationRequest'in window)||location.protocol!=='https:');
if('PresentationRequest'in window&&location.protocol==='https:'&&!OPERA)try{castReq=new PresentationRequest([adresCast()]);navigator.presentation.defaultRequest=castReq;castReq.getAvailability().then(a=>{const f=()=>{castJest=a.value;if($('#oknoT').open)rysujT()};a.onchange=f;f()}).catch(()=>{});castReq.onconnectionavailable=e=>castMam(e.connection);const id=wczytaj('cast');if(id)castReq.reconnect(id).then(castMam).catch(()=>zachowaj('cast',null))}catch(e){castReq=null}
function castMam(c){POK.cast=c;POK.ck='';zachowaj('cast',c.id);c.onconnect=()=>{POK.ck='';odswiez();wyslij()};c.onmessage=()=>{POK.ck='';wyslij()};c.onclose=c.onterminate=()=>{if(POK.cast===c)POK.cast=null;odswiez()};odswiez()}
const tvOn=()=>POK.cast?.state==='connected'?'Chromecast podłączony':[...POK.pol.values()].some(x=>x.tv)?'Telewizor podłączony przez internet':tvWin&&!tvWin.closed?'Telewizor podłączony':'';
// Rozłącza każdy podłączony telewizor: Chromecast, okno na drugim ekranie i przeglądarkę z kodem
function rozlaczTV(){const c=POK.cast;POK.cast=null;zachowaj('cast',null);if(c)try{c.terminate()}catch(e){}if(tvWin&&!tvWin.closed)try{tvWin.close()}catch(e){}tvWin=null;for(const[k,x]of POK.pol)if(x.tv){try{k.send({odrzut:1})}catch(e){}POK.pol.delete(k)}POK.lobby=false;odswiez();wyslij();komunikatTV('Telewizor rozłączony.')}
// ——— drugi ekran: okno od razu ląduje na telewizorze na pełnym ekranie ———
async function naDrugiEkran(){let e=null;try{const s=await getScreenDetails();e=s.screens.find(x=>x!==s.currentScreen&&!x.isPrimary)||s.screens.find(x=>x!==s.currentScreen)}catch(x){return komunikatTV('Przeglądarka nie dostała zgody na zarządzanie oknami. Kliknij jeszcze raz i wybierz „Zezwól”.')}
 if(!e)return komunikatTV('Nie widzę drugiego ekranu. Połącz telewizor (Windows + K), wciśnij Windows + P i wybierz „Rozszerz”.');
 const w=window.open('tv.html','teleturniejTV',`popup,left=${e.availLeft},top=${e.availTop},width=${e.availWidth},height=${e.availHeight},fullscreen`);if(!w)return komunikatTV('Przeglądarka zablokowała okno. Kliknij jeszcze raz.');tvWin=w;setTimeout(wyslij,600);komunikatTV('Gotowe, gra jest na telewizorze.')}
// HDMI albo ekran bezprzewodowy: gdy pojawi się drugi ekran, sami to zauważamy
let ekranBył=!!screen.isExtended;
async function nowyEkran(){const e=!!screen.isExtended;if(e===ekranBył)return;ekranBył=e;if($('#oknoT').open)rysujT();if(!e){$('#hdmi')?.remove();return}pokazHdmi()}
async function pokazHdmi(){if($('#hdmi')||(POK.cast?.state==='connected'))return;let zgoda=false;try{zgoda=(await navigator.permissions.query({name:'window-management'})).state==='granted'}catch(e){}
 if(zgoda){try{const s=await getScreenDetails(),x=s.screens.find(x=>x!==s.currentScreen);if(tvWin&&!tvWin.closed&&x){tvWin.moveTo(x.availLeft,x.availTop);tvWin.resizeTo(x.availWidth,x.availHeight);return}}catch(e){}}
 document.body.insertAdjacentHTML('beforeend','<div id="hdmi" role="status"><p><b>Wykryto drugi ekran.</b> Pokazać na nim grę?</p><button class="b glowny" id="hdtak">Pokaż na telewizorze</button><button class="b cichy" id="hdnie">Nie teraz</button></div>');
 $('#hdtak').onclick=()=>{$('#hdmi').remove();'getScreenDetails'in window?naDrugiEkran():otworzTV()};$('#hdnie').onclick=()=>$('#hdmi').remove()}
if('onchange'in screen)screen.addEventListener('change',nowyEkran);setInterval(nowyEkran,2000);
if(ekranBył)setTimeout(()=>{if(!tvOn())pokazHdmi()},3500);
const komunikatTV=t=>{const e=$('#tvkom');if(e)e.textContent=t};
// ——— okna: Telewizor i Uczestnicy ———
document.body.insertAdjacentHTML('beforeend','<dialog id="oknoT" class="okno" aria-labelledby="oTt"></dialog><dialog id="oknoU" class="okno" aria-labelledby="oUt"></dialog>');
document.querySelectorAll('.okno').forEach(o=>o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-zam]'))o.close()}));
function otworzOkno(k){const o=$(k==='T'?'#oknoT':'#oknoU');if(!POK.peer)pokojStart();k==='T'?rysujT():rysujU();if(!o.open)o.showModal()}
function rysujT(){const o=$('#oknoT'),ext=screen.isExtended,st=tvOn();o.innerHTML=`<div class="onag"><h2 id="oTt">Połącz telewizor</h2><button class="zam" data-zam aria-label="Zamknij">✕</button></div><p class="ost ${st?'on':''}">${st||'Telewizor jeszcze niepodłączony. Wybierz jeden sposób.'}</p>${st?'<button class="b blad" id="tvroz">Rozłącz telewizor</button>':''}
 <div class="spos"><section class="shd"><h3>Kabel HDMI</h3><p>Podłącz kabel. Gra sama wykryje telewizor i zaproponuje pokazanie na nim gry. Jeśli telewizor pokazuje to samo co laptop, wciśnij <kbd>Windows</kbd> + <kbd>P</kbd> i wybierz „Rozszerz”.</p>${'getScreenDetails'in window?`<button class="b glowny" id="hd2">Pokaż na telewizorze</button>`:'<button class="b glowny" id="zw2">Otwórz okno na telewizor</button>'}<p class="uw">${ext?'Drugi ekran wykryty.':'Drugi ekran jeszcze niewykryty.'}</p></section><section><h3>Chromecast lub Google TV</h3><p>Kliknij i wybierz telewizor z listy. Ekran graczy włączy się na nim sam.</p>${castReq?`<button class="b glowny" id="castuj">Wyślij na telewizor</button><p class="uw">${castJest?'Telewizor jest w zasięgu.':'Lista otwiera się pusta. Poczekaj kilka sekund, a telewizor się pojawi. Musi być włączony i w tej samej sieci.'}</p>`:castEdge?`<p>Ta przeglądarka tego nie potrafi. Otwórz grę w Edge i tam wróć do tego okna.</p><a class="b glowny" href="microsoft-edge:${STRONA}index.html">Otwórz w Edge</a>`:'<p class="uw">Otwórz grę z linku w Chrome albo Edge na komputerze.</p>'}</section>
 <section><h3>Samsung, LG i inne</h3><ol><li>Wciśnij <kbd>Windows</kbd> + <kbd>K</kbd> i wybierz telewizor.</li><li>Wciśnij <kbd>Windows</kbd> + <kbd>P</kbd> i wybierz „Rozszerz”.</li><li>Kliknij przycisk poniżej.</li></ol>${'getScreenDetails'in window?`<button class="b glowny" id="drugi2">Pokaż na drugim ekranie</button>`:'<button class="b glowny" id="zwykle">Otwórz okno na telewizor</button>'}</section>
 <section><h3>Przeglądarka w telewizorze</h3><p>Otwórz na telewizorze ten adres i wpisz kod pokoju.</p><p class="adr">${esc((STRONA+'tv').replace('https://',''))}</p>${POK.stan==='ok'?`<strong class="kodd">${ladnyKod()}</strong>`:'<p class="uw">Łączę pokój…</p>'}<p class="uw">Starsze telewizory mogą tego nie obsłużyć. Wtedy użyj sposobu z Windows + K.</p></section></div><p id="tvkom" role="status"></p>`;
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};on('#castuj',()=>castReq.start().then(c=>{castMam(c)}).catch(e=>komunikatTV(e.name==='NotFoundError'?'Nie znalazłem telewizora z Chromecastem w tej sieci Wi-Fi. Spróbuj drugiego sposobu.':'Nie wybrano telewizora.')));on('#drugi2',naDrugiEkran);on('#zwykle',otworzTV);on('#tvroz',rozlaczTV);on('#hd2',naDrugiEkran);on('#zw2',otworzTV)}
const nrTel=t=>{let x=t.replace(/[^\d+]/g,'');if(x.startsWith('00'))x='+'+x.slice(2);if(/^\d{9}$/.test(x))x='+48'+x;return/^\+\d{8,15}$/.test(x)?x:''};
const tresc_=p=>`Cześć ${p.n}! Zapraszam Cię do gry „${OPISY[GRA]?.[0]||'Wieczór teleturniejów'}”. Kliknij link i jesteś w grze: ${link(p)}`;
function rysujU(){const o=$('#oknoU'),t=druzyny(),st=o.querySelector('#ulista')?.scrollTop||0,akt=document.activeElement?.id,w=['#unaz','#utel'].map(s=>$(s)?.value||'');
 o.innerHTML=`<div class="onag"><h2 id="oUt">Uczestnicy</h2><button class="zam" data-zam aria-label="Zamknij">✕</button></div>
 <div class="pokoj">${POK.stan==='ok'?`<div><small>Kod pokoju</small><strong class="kodd">${ladnyKod()}</strong></div><p>Na telefonie: ${esc((STRONA+'gracz.html').replace('https://',''))}</p><button class="b ${POK.lobby?'wybr':''}" id="ulobby">${POK.lobby?'Schowaj kod z telewizora':'Pokaż kod QR na telewizorze'}</button>`:POK.stan==='zajety'?'<p>Ten pokój jest otwarty w innym oknie. Zamknij tamto okno albo utwórz nowy kod.</p><button class="b" id="unowy">Nowy kod</button>':POK.stan==='blad'?'<p>Brak internetu. Sama gra działa dalej, telefony i zaproszenia nie.</p><button class="b" id="uznow">Spróbuj ponownie</button>':'<p>Otwieram pokój…</p>'}</div>
 <form id="udod"><label>Imię<input id="unaz" maxlength="14" required autocomplete="off"></label><label>Numer telefonu (nieobowiązkowo)<input id="utel" type="tel" maxlength="20" autocomplete="off" placeholder="600 100 200"></label><button class="b glowny">Dodaj</button><p id="ublad" role="alert"></p></form>
 <div id="ulista">${GR.some(p=>!p.prz)?GR.filter(p=>!p.prz).map(p=>`<div class="ucz ${online(p)?'on':''}"><div class="uim"><b>${esc(p.n)}</b><small>${online(p)?'W grze':p.tel?esc(p.tel):'Czeka na dołączenie'}</small></div>
  <div class="udr">${t.map((n,i)=>`<button data-ud="${p.id},${i}" class="d${i}" aria-pressed="${dr(p)===i}">${esc(n)}</button>`).join('')}</div>
  <div class="uzap">${p.tel?`<a class="b" target="_blank" rel="noopener" href="https://wa.me/${p.tel.slice(1)}?text=${encodeURIComponent(tresc_(p))}">WhatsApp</a><a class="b" href="sms:${p.tel}?&body=${encodeURIComponent(tresc_(p))}">SMS</a>`:''}<button class="b" data-uk="${p.id}">Kopiuj link</button><button class="b cichy" data-uu="${p.id}" aria-label="Usuń: ${esc(p.n)}">Usuń</button></div></div>`).join(''):'<p class="pusto">Dodaj pierwszą osobę albo pokaż kod QR na telewizorze. Kto go zeskanuje, pojawi się tutaj sam.</p>'}</div>`;
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};on('#ulobby',()=>{POK.lobby=!POK.lobby;odswiez();wyslij()});on('#unowy',()=>{POK.proby=0;pokojStart(true)});on('#uznow',()=>{POK.peer.destroy();POK.peer=null;pokojStart()});
 $('#unaz').value=w[0];$('#utel').value=w[1];$('#udod').onsubmit=e=>{e.preventDefault();const tel=$('#utel').value.trim(),nr=nrTel(tel);if(tel&&!nr){$('#ublad').textContent='Ten numer wygląda na niepełny. Wpisz 9 cyfr albo numer z +48.';return}nowyGracz($('#unaz').value,nr);$('#unaz').value=$('#utel').value='';odswiez();$('#unaz').focus()};
 o.querySelectorAll('[data-ud]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.ud.split(',');GR.find(p=>p.id===i).d=d==='oba'?d:+d;zapiszGr();odswiez();wyslij()});
 o.querySelectorAll('[data-uk]').forEach(b=>b.onclick=async()=>{const l=link(GR.find(p=>p.id===b.dataset.uk));try{await navigator.clipboard.writeText(l);b.textContent='Skopiowano'}catch(e){prompt('Skopiuj link:',l)}});
 o.querySelectorAll('[data-uu]').forEach(b=>b.onclick=()=>{const p=GR.find(p=>p.id===b.dataset.uu);if(!confirm('Usunąć uczestnika '+p.n+'? Link z zaproszenia przestanie działać.'))return;GR=GR.filter(x=>x!==p);for(const[c,x]of POK.pol)if(x.g===p.id){try{c.send({odrzut:1})}catch(e){}POK.pol.delete(c)}zapiszGr();odswiez()});
 $('#ulista').scrollTop=st;if(akt&&o.open&&/^u/.test(akt))$('#'+akt)?.focus()}
const opisTV=()=>{const b=$('#tvinne');if(b){const x=tvOn()?'Rozłącz telewizor':'Kabel, bez kabla, kod';if(b.textContent!==x)b.textContent=x}};
document.addEventListener('click',e=>{if(e.target.id==='tvinne')tvOn()?rozlaczTV():otworzOkno('T')});
function odswiez(){document.body.classList.toggle('tryb-tv',TRYB==='tv'&&GRA!=='menu');const u=$('#nu'),t=$('#nt');if(u){const n=polaczeni().length;u.textContent=n?`Uczestnicy: ${n}`:'Uczestnicy';u.classList.toggle('on',!!n)}if(t)t.classList.toggle('on',!!tvOn());opisTV();
 if($('#oknoU').open)rysujU();if($('#oknoT').open)rysujT();const w=$('#wgrze');if(w)w.innerHTML=GR.some(p=>!p.prz)?GR.filter(p=>!p.prz).map(p=>`<span class="zet ${online(p)?'on':''} d${dr(p)}">${esc(p.n)}</span>`).join(''):'<p class="uw">Nikogo jeszcze nie ma. Gra działa też bez telefonów.</p>';if(typeof poUczestnikach==='function')poUczestnikach()}
document.addEventListener('click',e=>{const k=e.target.closest?.('[data-okno]')?.dataset.okno;if(k)otworzOkno(k)});
setInterval(()=>{const t=$('#nt');if(t)t.classList.toggle('on',!!tvOn());opisTV()},1500);
if(wczytaj(KP))setTimeout(()=>pokojStart(),200);
