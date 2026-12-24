// Wspólne dla paneli prowadzącego: dźwięki, okno telewizora, menu, cofanie
const $=s=>document.querySelector(s),app=$('#app');document.body.className='host';
const tas=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const POZIOMY=['','Łatwy','Średni','Trudny'];
let ac=null,wyj=null,tvWin=null,glos=.8;try{glos=+(localStorage.getItem('glos')??.8)}catch(e){}
function audio(){if(!ac){ac=new AudioContext();const k=ac.createDynamicsCompressor();wyj=ac.createGain();wyj.gain.value=glos;wyj.connect(k).connect(ac.destination)}ac.resume();return ac}
function ton(f,t=0,d=.25,typ='triangle',g=.22,f2){const a=audio(),o=a.createOscillator(),v=a.createGain(),s=a.currentTime+t;o.type=typ;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);v.gain.setValueAtTime(.0001,s);v.gain.exponentialRampToValueAtTime(g,s+.008);v.gain.setValueAtTime(g,s+d*.4);v.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(v).connect(wyj);o.start(s);o.stop(s+d+.03)}
let szumBuf=null;function szum(t,d,f,g,q=1){const a=audio();if(!szumBuf){szumBuf=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const x=szumBuf.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const n=a.createBufferSource(),b=a.createBiquadFilter(),v=a.createGain(),s=a.currentTime+t;n.buffer=szumBuf;b.type='bandpass';b.frequency.value=f;b.Q.value=q;v.gain.setValueAtTime(g,s);v.gain.exponentialRampToValueAtTime(.0001,s+d);n.connect(b).connect(v).connect(wyj);n.start(s,Math.random()*1.5);n.stop(s+d+.02)}
const dzwon=(f,t=0,d=1.1,g=.2)=>{ton(f,t,d,'sine',g);ton(f*2.76,t,d*.5,'sine',g*.35);ton(f*5.4,t,d*.2,'sine',g*.15)};
const blacha=(n,t,d,g=.1)=>n.forEach(f=>{ton(f,t,d,'sawtooth',g*.55);ton(f*1.004,t,d,'square',g*.3)});
const DZW={
 ok(){ton(660,0);ton(880,.1);ton(1320,.2,.35)},zle(){ton(180,0,.28,'sawtooth');ton(140,.15,.35,'sawtooth')},start(){ton(523,0,.15);ton(784,.12)},stop(){ton(784,0,.15);ton(523,.12)},
 koniec(){ton(440,0,.3);ton(330,.25,.3);ton(220,.5,.6)},tik(){ton(1000,0,.05,'triangle',.07)},
 final(){[523,659,784,1047,784,1047].forEach((f,i)=>blacha([f,f/2],i*.15,i===5?1:.17));DZW.brawa()},
 brawa(){for(let i=0;i<110;i++)szum(.2+Math.random()*3*(1-i/300),.05+Math.random()*.05,900+Math.random()*1900,.16*Math.random()+.03,1.4)},
 // Familiada
 dzynk(){for(let i=0;i<14;i++)szum(i*.022,.02,3200+i*90,.12,3);dzwon(1319,.3);dzwon(1760,.4,1.3)},
 punkty(){dzwon(1047,0,.7);dzwon(1568,.08,.9)},
 blad(){[104,110,156].forEach(f=>ton(f,0,.85,'sawtooth',.2));szum(0,.5,300,.12)},
 beczka(){ton(620,0,.5,'square',.13);ton(930,0,.5,'square',.08)},
 powtorka(){ton(392,0,.16,'square',.13);ton(392,.22,.3,'square',.13)},
 wejscie(){const c=[[262,330,392],[349,440,523],[392,494,587],[523,659,784]];[[0,0,.16],[0,.2,.16],[1,.4,.3],[0,.8,.16],[2,1,.3],[2,1.35,.12],[3,1.5,.9]].forEach(([i,t,d])=>blacha(c[i],t,d,.12));[131,131,175,131,196,262].forEach((f,i)=>ton(f,i*.27,.22,'triangle',.24));for(let i=0;i<7;i++)szum(i*.2,.05,6000,.08)},
 runda(){blacha([392,494,587],0,.14);blacha([392,494,587],.17,.14);blacha([523,659,784],.34,.6);szum(.34,.4,5000,.09)},
 wygrana(){[[392,494],[523,659],[659,784],[784,1047],[659,784],[784,1047],[1047,1319]].forEach((a,i)=>blacha(a,i*.16,i===6?1.4:.18,.14));DZW.brawa()},
 // 5 sekund
 sek(n=5){ton(420+(5-n)*150,0,.09,'square',.12);szum(0,.03,2500,.14)},pol(){ton(300,0,.04,'square',.05)},
 trafione(n=1){ton(520*Math.pow(1.26,n),0,.13,'triangle',.26);ton(1040*Math.pow(1.26,n),.05,.16,'sine',.16)},
 klakson(){ton(233,0,.7,'sawtooth',.2,196);ton(277,0,.7,'sawtooth',.16,233);ton(110,0,.7,'square',.12,92)},
 sukces(){[523,659,784,1047].forEach((f,i)=>ton(f,i*.07,.3,'triangle',.24));dzwon(2093,.28,.8,.12);szum(.28,.35,6500,.1)},
 porazka(){[392,370,349].forEach((f,i)=>ton(f,i*.2,.19,'sawtooth',.12));ton(330,.6,.7,'sawtooth',.13,290)}
};
function dzwiek(k,...a){try{if(glos>0)DZW[k](...a)}catch(e){console.warn(e)}}
function wyslij(){const m={tele:1,gra:GRA,v:widok()},on=tvWin&&!tvWin.closed;if(on)tvWin.postMessage(m,'*');const f=$('#podglad');if(f)f.contentWindow?.postMessage(m,'*');const l=$('#tvstan');if(l){const x=on?'Telewizor podłączony':'Otwórz okno na telewizor';if(l.textContent!==x)l.textContent=x;l.classList.toggle('on',!!on)}}
addEventListener('message',e=>{const d=e.data;if(d?.czesc){if(e.source!==$('#podglad')?.contentWindow)tvWin=e.source;wyslij()}else if(d?.klaw&&e.source===tvWin)klawisz(String(d.klaw),!!d.shift)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const pole=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!=='range';if(e.repeat){if(/^F[248]$/.test(e.key)||(!pole&&e.key===' '))e.preventDefault();return}if(pole&&!/^F\d/.test(e.key))return;if(klawisz(e.key,e.shiftKey))e.preventDefault()});
function otworzTV(){tvWin=window.open('tv.html','teleturniejTV','popup,width=1100,height=650,left='+(screen.availLeft+screen.availWidth+20)+',top=40');setTimeout(wyslij,600)}
const GRYLISTA=[['menu','index.html','Menu'],['para','para.html','Para vs para'],['familiada','familiada.html','Familiada'],['piec','5sekund.html','5 sekund'],['tel','telefon.html','Telefon']];
const pasek=()=>`<nav id="nawig">${GRYLISTA.map(([k,u,n])=>`<a href="${u}" ${k===GRA?'aria-current="page"':''}>${n}</a>`).join('')}<label id="glosnosc">Dźwięk<input type="range" min="0" max="1" step=".05" value="${glos}"></label></nav>`;
function podepnijPasek(){const g=$('#glosnosc input');if(g)g.oninput=()=>{glos=+g.value;if(wyj)wyj.gain.value=glos;try{localStorage.setItem('glos',glos)}catch(e){}};if(g)g.onchange=()=>{dzwiek('punkty');g.blur()}}
const ekranTV=`<button class="b" id="tv"><span id="tvstan"></span></button><div class="pod"><iframe id="podglad" src="tv.html" title="Podgląd telewizora"></iframe><div id="zasl" hidden>Podgląd ukryty, bo to Ty zgadujesz hasło</div></div>`;
const zakladki=(nazwa,opcje,wyb)=>`<div class="zakl" role="group">${opcje.map(([w,t])=>`<button type="button" data-${nazwa}="${w}" aria-pressed="${String(w)===String(wyb)}">${t}</button>`).join('')}</div>`;
const wczytaj=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},zachowaj=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}};
setInterval(()=>wyslij(),1000);
