// Łączy telefon gracza albo telewizor z pokojem prowadzącego (WebRTC, kojarzenie po kodzie przez PeerJS).
const POKOJ_PRE='wieczor-teleturniejow-';
function Klient(kod,hej,na){let peer=null,con=null,odb=0,byl=false,cz=0,koniec=false;
 const K={wyslij(d){if(con?.open){con.send(d);return true}return false},zamknij(){koniec=true;clearTimeout(cz);clearInterval(tk);try{peer?.destroy()}catch(e){}}};
 function znow(ms=1500){if(koniec)return;if(byl)na.stan('znow');clearTimeout(cz);cz=setTimeout(polacz,ms)}
 function polacz(){if(koniec)return;clearTimeout(cz);cz=setTimeout(()=>{if(!con?.open){if(!byl)na.stan('brak');polacz()}},8000);try{con?.close()}catch(e){}
  const idz=()=>{const c=con=peer.connect(POKOJ_PRE+kod,{reliable:true});c.on('open',()=>{if(c!==con)return;odb=Date.now();c.send({hej})});
   c.on('data',d=>{if(c!==con||koniec)return;odb=Date.now();if(d?.pong)return;if(d?.imie){K.zamknij();na.stan('imie');return}if(d?.zamk){K.zamknij();na.stan('zamk'+d.zamk);return}if(d?.odrzut){K.zamknij();na.stan('odrzut');return}if(!byl){byl=true}na.stan('ok');na.dane(d)});c.on('close',()=>{if(c===con)znow()});c.on('error',()=>{if(c===con)znow()})};
  if(peer&&!peer.destroyed&&peer.open)idz();else{try{peer?.destroy()}catch(e){}const p=peer=new Peer();p.on('open',idz);p.on('error',e=>{if(p!==peer||koniec)return;if(e.type==='peer-unavailable'&&!byl){na.stan('zly');znow(3000)}else znow()})}}
 const tk=setInterval(()=>{if(!con?.open)return;try{con.send({ping:1})}catch(e){}if(byl&&Date.now()-odb>9000){odb=Date.now();znow(100)}},2500);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!con?.open)znow(100)});
 na.stan('lacze');polacz();return K}
const nieGas=()=>{try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}};
// Zegary płynnie idą także między paczkami danych
function plynnie(gra,v,odKiedy){const d=performance.now()-odKiedy,m=x=>Math.max(0,x-d);
 if(gra==='para'&&v.run&&v.ekran==='gra')return{...v,T:v.T.map((x,i)=>i===v.t?{...x,ms:m(x.ms)}:x)};
 if(gra==='piec'&&v.f==='leci'&&v.ekran==='gra')return{...v,ms:m(v.ms)};
 if(gra==='dzies'&&v.f==='leci'&&v.ekran==='gra')return{...v,ms:m(v.ms)};if(gra==='floor'&&v.f==='leci'&&v.ekran==='gra')return{...v,ms:v.ms.map((x,i)=>i===v.tura?m(x):x)};if(gra==='familiada'&&v.ekran==='gra'&&v.cz?.run)return{...v,cz:{...v.cz,ms:m(v.cz.ms)}};
 if(gra==='familiada'&&v.ekran==='final'&&v.fin?.run)return{...v,fin:{...v.fin,ms:m(v.fin.ms)}};return null}
