// Telefony jako przyciski w Familiadzie. Połączenie idzie prosto między urządzeniami (WebRTC), serwer PeerJS tylko je kojarzy po kodzie.
const PRE='wieczor-teleturniejow-',TEL={peer:null,kod:'',l:[],stan:'',proby:0};
const adresTel=()=>(location.protocol==='file:'?'https://maciekmajowicz-ship-it.github.io/swiateczny-teleturniej/':location.href.replace(/[^/]*$/,''))+'telefon.html';
function qrSvg(){const q=qrcode(0,'M');q.addData(adresTel()+'#'+TEL.kod);q.make();return q.createSvgTag({cellSize:4,margin:8,scalable:true})}
function telStart(nowy){if(TEL.peer&&!TEL.peer.destroyed)return;let k=null;try{k=sessionStorage.getItem('fam-kod')}catch(e){}TEL.kod=!nowy&&k||String(1000+Math.random()*9000|0);try{sessionStorage.setItem('fam-kod',TEL.kod)}catch(e){}
 TEL.stan='lacze';const p=TEL.peer=new Peer(PRE+TEL.kod);
 p.on('open',()=>{TEL.stan='ok';TEL.proby=0;rysujTel()});
 p.on('error',e=>{if(e.type==='unavailable-id'){p.destroy();TEL.proby++;setTimeout(()=>telStart(TEL.proby>5),2500)}else if(['network','server-error','socket-error','socket-closed'].includes(e.type)){TEL.stan='blad';rysujTel()}});
 p.on('disconnected',()=>{if(!p.destroyed)setTimeout(()=>{if(!p.destroyed&&p.disconnected)p.reconnect()},2000)});
 p.on('connection',c=>{c.on('data',d=>telDane(c,d));const pa=()=>{const x=TEL.l.find(x=>x.c===c);if(x){x.on=false;rysujTel()}};c.on('close',pa);c.on('error',pa)});rysujTel()}
function telDane(c,d){if(!d||typeof d!=='object')return;
 if(typeof d.id==='string'){let x=TEL.l.find(x=>x.id===d.id);if(!x){if(TEL.l.length>=12)return;x={id:d.id.slice(0,40),nr:TEL.l.length+1,kolor:'oba',sam:true};const auto=TEL.l.filter(y=>y.sam);TEL.l.push(x);if(TEL.l.length===2&&auto.length===1){auto[0].kolor=0;x.kolor=1}else if(TEL.l.length>2)x.kolor=TEL.l.filter(y=>y.kolor===0).length>TEL.l.filter(y=>y.kolor===1).length?1:0}
  if(x.c&&x.c!==c)try{x.c.close()}catch(e){}x.c=c;x.on=true;dzwiek('punkty');rysujTel();rozsyl(true);return}
 const x=TEL.l.find(x=>x.c===c);if(!x)return;x.czas=Date.now();if(d.ping){c.send({pong:1});return}
 if((d.klik===0||d.klik===1)&&(x.kolor==='oba'||x.kolor===d.klik)&&S)zglos(d.klik)}
let telOst='';function rozsyl(zawsze){const b=S?{n:S.n,stan:S.ekran==='gra'&&S.f==='pojedynek'&&S.zgl===null?'gotowe':S.ekran==='gra'&&S.f==='pojedynek'?'zgloszone':'czekaj',zgl:S.ekran==='gra'&&S.f==='pojedynek'?S.zgl:null}:{n:['Czerwoni','Niebiescy'],stan:'czekaj',zgl:null};const k=JSON.stringify([b,TEL.l.map(x=>x.kolor)]);if(!zawsze&&k===telOst)return;telOst=k;TEL.l.forEach(x=>{if(x.on&&x.c?.open)x.c.send({...b,kolor:x.kolor,nr:x.nr})})}
function rysujTel(){const e=$('#telefony');if(!e)return;if(!TEL.peer){e.innerHTML='<button class="b" id="telon">Włącz przyciski w telefonach</button>';$('#telon').onclick=()=>telStart();return}
 e.innerHTML=(TEL.stan==='ok'?`<div class="kod"><strong>${TEL.kod}</strong><span>Na telefonie: zakładka „Telefon”, wpisz ten kod.</span></div><button class="b ${S?.ekran==='kod'?'wybr':''}" id="telkod">${S?.ekran==='kod'?'Schowaj kod':'Pokaż kod i QR na TV'}</button>`:TEL.stan==='blad'?'<p class="tbl">Brak połączenia z internetem. Możesz używać klawiszy A i L.</p><button class="b" id="telznow">Spróbuj ponownie</button>':'<p>Łączę…</p>')
 +TEL.l.map((x,i)=>`<div class="tel ${x.on?'':'off'}"><span>Telefon ${x.nr}${x.on?'':' (rozłączony)'}</span>${[[0,'Czerwony'],[1,'Niebieski'],['oba','Oba']].map(([k,n])=>`<button data-tel="${i}" data-kol="${k}" class="tk-${k}" aria-pressed="${x.kolor===k}">${n}</button>`).join('')}</div>`).join('');
 const k=$('#telkod');if(k)k.onclick=()=>{if(!S)return;if(S.ekran==='kod')S.ekran=S.przed||'gra';else{S.przed=S.ekran;S.ekran='kod'}zapisz();render()};const z=$('#telznow');if(z)z.onclick=()=>{TEL.peer.destroy();TEL.peer=null;telStart()};
 e.querySelectorAll('[data-tel]').forEach(b=>b.onclick=()=>{const x=TEL.l[+b.dataset.tel];x.sam=false;x.kolor=b.dataset.kol==='oba'?'oba':+b.dataset.kol;rysujTel();rozsyl()})}
addEventListener('pagehide',()=>TEL.peer?.destroy());
try{if(sessionStorage.getItem('fam-kod'))setTimeout(()=>telStart(),300)}catch(e){}
