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
DZW.wielka=()=>{for(let i=0;i<16;i++){ton(82,i*.045,.09,'sine',.1+i*.014,60)}const a=[[392,523,659],[392,523,659],[392,523,659],[523,659,784],[440,587,698],[523,659,784],[587,784,988],[523,784,1047]],t=[.8,.98,1.16,1.34,1.85,2.2,2.55,2.95];a.forEach((n,i)=>blacha(n,t[i],i===7?2.2:i===3?.45:.17,.13));[131,131,131,196,175,196,98,131].forEach((f,i)=>ton(f,t[i],i===7?1.8:.25,'triangle',.26));szum(1.34,.8,6500,.13,.7);szum(2.95,1.8,6500,.17,.7);[2093,2637,3136,4186].forEach((f,i)=>dzwon(f,3.1+i*.12,.9,.07));for(let i=0;i<260;i++)szum(3+Math.random()*7*(1-i/900),.05+Math.random()*.05,900+Math.random()*1900,.15*Math.random()+.03,1.4)};
// Koniec gry: najpierw zwycięzca z konfetti, a po chwili sama wchodzi tabela wyników
const CZAS_WYGRANEJ=13000;let autoT=0;const zaplanuj=(ms,f)=>{clearTimeout(autoT);autoT=setTimeout(f,ms)},nieAuto=()=>clearTimeout(autoT);
DZW.suchar=()=>{ton(150,0,.13,'sine',.4,90);szum(0,.09,1800,.2);ton(120,.2,.15,'sine',.42,75);szum(.2,.09,1500,.2);szum(.46,.9,7500,.16,.7)};
function dzwiek(k,...a){try{if(glos>0)DZW[k](...a)}catch(e){console.warn(e)}}
function wyslij(){const m={tele:1,gra:GRA,v:widok()},on=tvWin&&!tvWin.closed;rozeslij(m);if(on)tvWin.postMessage(m,'*');const f=$('#podglad');if(f)f.contentWindow?.postMessage(m,'*');const l=$('#tvstan');if(l){const x=tvOn()||'Otwórz okno na telewizor';if(l.textContent!==x)l.textContent=x;l.classList.toggle('on',!!tvOn())}}
addEventListener('message',e=>{const d=e.data;if(d?.czesc){if(e.source!==$('#podglad')?.contentWindow)tvWin=e.source;wyslij()}else if(d?.klaw&&e.source===tvWin)klawisz(String(d.klaw),!!d.shift)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;const pole=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!=='range';if(e.repeat){if(/^F[248]$/.test(e.key)||(!pole&&e.key===' '))e.preventDefault();return}if(pole&&!/^F\d/.test(e.key))return;if(klawisz(e.key,e.shiftKey))e.preventDefault()});
function otworzTV(){tvWin=window.open('tv.html','teleturniejTV','popup,width=1100,height=650,left='+(screen.availLeft+screen.availWidth+20)+',top=40');setTimeout(wyslij,600)}
const ik=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,IKONY={menu:ik('<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>'),para:ik('<path d="M7 3h10v3h4c0 5-2 7-5 7.500A5 5 0 0 1 13 16v2h4v3H7v-3h4v-2a5 5 0 0 1-3-2.500C5 13 3 11 3 6h4z"/>'),familiada:ik('<path d="M3 4h18v13H3zM8 19h8v2H8z"/><path d="M6 8h8M6 12h8M17 8h1M17 12h1" stroke="var(--wn)" stroke-width="2"/>'),piec:ik('<path d="M9 1h6v3H9z"/><circle cx="12" cy="13.500" r="8.500"/><path d="M12 9v5l3 2" stroke="var(--wn)" stroke-width="2" fill="none"/>'),tel:ik('<path d="M7 1h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z"/><path d="M8 5h8v11H8z" fill="var(--wn)"/>')};
const GRYLISTA=[['menu','index.html','Menu'],['para','para.html','Para vs para'],['familiada','familiada.html','Familiada'],['piec','5sekund.html','5 sekund'],['tel','gracz.html','Dołącz']];
const pasek=()=>`<nav id="nawig"><button type="button" id="kreski" aria-expanded="false" aria-label="Menu gier"><i></i><i></i><i></i></button><div id="ntlo"></div><div class="nzak"><b class="nnag">W co gramy?</b>${GRYLISTA.map(([k,u,n])=>`<a href="${u}" ${k===GRA?'aria-current="page"':''}>${IKONY[k]}${n}</a>`).join('')}</div><span class="npr"><button id="nt" data-okno="T">${IKONY.familiada}Telewizor</button>${GRA==='menu'?'':'<button id="nu" class="tylkotel" data-okno="U">Uczestnicy</button>'}</span><div id="glosnosc"><button type="button" id="cisza"></button><label><i aria-hidden="true">${'<b></b>'.repeat(12)}</i><input type="range" min="0" max="1" step=".05" value="${glos}" aria-label="Głośność"></label><output></output></div></nav>`;
let glosPrzed=glos||.8;
function szuflada(x){$('#nawig')?.classList.toggle('otw',x);$('#kreski')?.setAttribute('aria-expanded',!!x)}
addEventListener('keydown',e=>{if(e.key==='Escape')szuflada(false)});
function podepnijPasek(){odswiez();swieze();$('#kreski').onclick=()=>szuflada(!$('#nawig').classList.contains('otw'));$('#ntlo').onclick=()=>szuflada(false);const g=$('#glosnosc input');const ust=x=>{glos=x;if(wyj)wyj.gain.value=glos;try{localStorage.setItem('glos',glos)}catch(e){}rysG()},rysG=()=>{$('#glosnosc').classList.toggle('cicho',!glos);g.value=glos;document.querySelectorAll('#glosnosc b').forEach((b,i)=>b.classList.toggle('on',glos>0&&i<Math.max(1,Math.round(glos*12))));$('#glosnosc output').textContent=glos?Math.round(glos*100)+'%':'Cisza';const c=$('#cisza');c.setAttribute('aria-label',glos?'Wycisz':'Włącz dźwięk');c.innerHTML=ik('<path d="M3 9h4l6-5v16l-6-5H3z"/>'+(glos?'<path d="M16 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>':'<path d="m16 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'))};if(g){g.oninput=()=>ust(+g.value);rysG();$('#cisza').onclick=()=>{if(glos){glosPrzed=glos;ust(0)}else{ust(glosPrzed);dzwiek('punkty')}$('#cisza').blur()}};if(g)g.onchange=()=>{dzwiek('punkty');g.blur()}}
const ekranTV=`<button class="b" id="tv"><span id="tvstan"></span></button><div class="pod"><iframe id="podglad" src="tv.html" title="Podgląd telewizora"></iframe><div id="zasl" hidden>Podgląd ukryty, bo to Ty zgadujesz hasło</div></div><button class="b" id="tvinne">Kabel, bez kabla, kod</button>`;
const zakladki=(nazwa,opcje,wyb,kl='')=>`<div class="zakl ${kl}" role="group">${opcje.map(([w,t])=>`<button type="button" data-${nazwa}="${w}" aria-pressed="${String(w)===String(wyb)}">${t}</button>`).join('')}</div>`;
const wczytaj=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},zachowaj=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}};
setInterval(()=>wyslij(),1000);
const uczTu='<div class="tylkotel uczbox"><h3>Uczestnicy</h3><div id="wgrze"></div><button type="button" class="b" data-okno="U">Zaproś do gry</button></div>';
// ——— dwa osobne tryby: na telewizorze albo na telefonach ———
let TRYB=wczytaj('tryb')==='tel'?'tel':'tv';
const JAKGRA={
para:{tv:[['Wszyscy patrzą na telewizor','Zadania i zegary są na dużym ekranie. Telefony nie są potrzebne.'],['Mówią na głos','Ty słuchasz i klikasz na laptopie, co zaliczyć.'],['Kalambury','Osoba, która pokazuje, podchodzi do Ciebie i czyta hasło.']],
tel:[['Każdy ma swój telefon','Zaproś graczy linkiem albo kodem i przydziel ich do drużyn.'],['Odpowiadają na telefonie','Obrazy i słowa z liter wpisują sami. Alfabet i zdania mówią na głos.'],['Kalambury','Wybierasz, kto pokazuje, a hasło widzi tylko telefon tej osoby.']]},
familiada:{tv:[['Tablica jest na telewizorze','Wszystko odkrywasz Ty, na laptopie. Nikogo nie trzeba zapraszać.'],['Jeden wspólny przycisk','Telefon leży na stole: pół ekranu czerwone, pół niebieskie. Wystarczy wpisać kod.'],['Kto pierwszy, ten odpowiada','Od razu widzisz, która drużyna była szybsza. Odpowiada na głos.']],
tel:[['Wołasz do stołu','Wskazujesz po jednej osobie z drużyny i to ich telefony stają się przyciskiem. Gra podpowiada, czyja kolej.'],['Odpowiedź wpisują na telefonie','Kto ma swoją kolej, widzi pole do pisania. Reszta czeka.'],['Ty zatwierdzasz','Widzisz, kto nacisnął pierwszy i co wpisał. Jednym kliknięciem odkrywasz odpowiedź albo dajesz błąd.']]},
piec:{tv:[['Hasło jest na telewizorze','Wszyscy patrzą na jeden ekran. Telefony nie są potrzebne.'],['Trzy odpowiedzi na głos','Ty włączasz czas i klikasz każdą dobrą odpowiedź.'],['Następna osoba','Gra sama mówi, czyja kolej, i losuje nowe hasło.']],
tel:[['Każdy ma swój telefon','Zaproś graczy i kliknij „Wstaw uczestników z pokoju”.'],['Telefon woła do gry','Pokazuje „Twoja kolej”, hasło i zegar. Telewizor nie jest potrzebny.'],['Odpowiadają na głos','W 5 sekund nie da się tego wpisać, więc trafienia klikasz Ty.']]}};
const trybTresc=()=>`<h3>Jak chcecie grać?</h3><div class="tryby">${[['tv','Na telewizorze','Jeden duży ekran, wszystko klikasz Ty',IKONY.familiada],['tel','Na telefonach','Każdy gra na swoim telefonie',IKONY.tel]].map(([k,n,o,i])=>`<button type="button" data-tryb="${k}" aria-pressed="${TRYB===k}">${i}<b>${n}</b><span>${o}</span></button>`).join('')}</div><ol class="jakgra">${JAKGRA[GRA][TRYB].map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
const wyborTrybu=()=>`<section id="wybtryb">${trybTresc()}</section>`;
function ustawTryb(t){TRYB=t;zachowaj('tryb',t);POK.lobby=false;const e=$('#wybtryb');if(e)e.innerHTML=trybTresc();odswiez();wyslij()}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-tryb]')?.dataset.tryb;if(t&&t!==TRYB)ustawTryb(t)});
// Ekran startowy gry: o co chodzi i jak to działa
const OPISY={para:['Para vs para','Każda drużyna ma jeden zegar na pięć rund. Kto gra szybciej i lepiej, temu zostaje więcej czasu.',[['Zegar','Leci tylko wtedy, gdy drużyna gra. Zła odpowiedź albo pas zabiera 10 sekund.'],['Pięć rund','Zasłonięty obraz, alfabet, słowo ze słowa, zdanie na zmianę i kalambury.'],['Wygrana','Po ostatniej rundzie wygrywa drużyna, której zostało najwięcej czasu.']]],
familiada:['Familiada','Nie szukaj mądrej odpowiedzi. Zgadnij, co powiedziało najwięcej osób.',[['Pojedynek','Po jednej osobie z drużyny. Kto pierwszy naciśnie przycisk, ten odpowiada.'],['Gra','Drużyna odkrywa odpowiedzi. Po trzech błędach rywale mogą przejąć całą pulę.'],['Finał','Dwie osoby, pięć pytań, 15 i 20 sekund. Razem trzeba zdobyć 200 punktów.']]],
piec:['5 sekund','Wymień trzy rzeczy, zanim skończy się czas. Hasła są proste, zegar już nie.',[['Hasło','Prowadzący czyta je na głos, np. „Wymień trzy zupy”.'],['5 sekund','Trzy dobre odpowiedzi dają punkt. Mówić trzeba na głos i szybko.'],['Nie udało się?','Bez punktu. Następna osoba dostaje zupełnie nowe hasło.']]]};
const opisGry=()=>{const[t,o,k]=OPISY[GRA];return`<div class="opis o-${GRA}"><div class="oin"><h1>${t}</h1><p>${o}</p><ol>${k.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div></div>`};
