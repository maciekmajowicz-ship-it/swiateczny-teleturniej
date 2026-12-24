document.body.className='tv';const app=document.querySelector('#app');let v={ekran:'czekaj'},klucz='';
app.innerHTML='<div id="scena"><div id="lampki"></div><div id="sc"></div><div id="dol"></div></div><button id="pelny">Kliknij, aby włączyć pełny ekran</button>';
const q=s=>document.querySelector(s),skala=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080);q('#scena').style.transform=`translate(-50%,-50%) scale(${k})`};addEventListener('resize',skala);skala();
const N=24;q('#lampki').innerHTML='<svg viewBox="0 0 1920 110"><path d="'+[...Array(6)].map((_,i)=>`M${i*320} 12Q${i*320+160} 78 ${i*320+320} 12`).join('')+'" fill="none" stroke="#0a261d" stroke-width="5"/></svg>'+[...Array(N)].map((_,i)=>{const x=(i+.5)/N*1920,u=(x%320)/320,y=12+4*33*u*(1-u);return`<i style="left:${x}px;top:${y}px" class="k${i%4}"></i>`}).join('');
if(window.parent!==window)q('#pelny').remove();else{q('#pelny').onclick=()=>document.documentElement.requestFullscreen();document.onfullscreenchange=()=>q('#pelny').hidden=!!document.fullscreenElement}
OBRAZY.forEach(o=>{new Image().src='img/'+o.img+'.jpg'});
const snieg=[...Array(40)].map(()=>`<i style="left:${Math.random()*100}%;--s:${6+Math.random()*12}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s"></i>`).join('');q('#scena').insertAdjacentHTML('afterbegin','<div id="snieg">'+snieg+'</div>');
function tresc(){const R=RUNDY[v.r];
 if(v.ekran==='czekaj')return'<div class="srodek"><h1>Świąteczny teleturniej</h1><p>Zaraz zaczynamy</p></div>';
 if(v.ekran==='tytul')return`<div class="srodek"><h1>Świąteczny teleturniej</h1><p class="vs"><b class="d0">${esc(v.T[0].n)}</b> kontra <b class="d1">${esc(v.T[1].n)}</b></p></div>`;
 if(v.ekran==='zasady')return`<div class="srodek regul"><h2>Runda ${v.r+1}</h2><h1>${R.n}</h1><p>${R.o}</p>${R.z?`<ul class="zas">${R.z.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${v.msg?`<p class="info">${esc(v.msg.txt)}</p>`:''}</div>`;
 if(v.ekran==='wyniki'||v.ekran==='final'){const [a,b]=v.T,w=a.ms===b.ms?-1:a.ms>b.ms?0:1;
  if(v.ekran==='final')return`<div class="srodek final"><h2>${w<0?'Remis!':'Wygrywa drużyna'}</h2><h1>${w<0?esc(a.n)+' i '+esc(b.n):esc(v.T[w].n)}</h1><p>${w<0?'Obie drużyny mają tyle samo czasu.':`Zostało im ${mmss(v.T[w].ms)}`}</p><p class="info">Wesołych Świąt!</p></div>`;
  return`<div class="srodek"><h1>Ile czasu zostało</h1><div class="wyn">${v.T.map((x,i)=>`<div class="d${i}"><b>${esc(x.n)}</b><span>${mmss(x.ms)}</span></div>`).join('')}</div></div>`}
 if(v.msg?.typ==='czas')return'<div class="srodek"><h1>Koniec czasu!</h1></div>';
 if(v.koniec)return`<div class="srodek"><h1>Brawo, ${esc(v.T[v.t].n)}!</h1><p>${R.n}: gotowe</p></div>`;
 const g=`<div class="gora"><span>${R.n}</span><span>${v.r===1?v.i:v.i+1} z ${R.ile}</span></div>`;
 if(v.r===0)return g+`<div class="obraz"><img class="tlo" src="img/${v.img}.jpg"><img src="img/${v.img}.jpg"><div class="siatka">${[...Array(24)].map((_,i)=>`<i data-k="${i}"></i>`).join('')}</div></div>`;
 if(v.r===1)return g+`<h1 class="kat">${esc(v.kat)}</h1><div class="litery">${v.lit.map((x,i)=>`<div class="${x.w?(x.w.ok?'ok':'pas'):''}"><b>${x.l}</b><span>${esc(x.w?.t)}</span></div>`).join('')}</div>`;
 if(v.r===2)return g+`<div class="dlugie">${[...v.s].map(c=>`<b>${c}</b>`).join('')}</div><div class="slowa">${[...Array(R.ile)].map((_,i)=>`<div class="${v.w[i]?(v.w[i].ok?'ok':'pas'):''}">${esc(v.w[i]?.t)}</div>`).join('')}</div>`;
 if(v.r===3)return g+`<div class="srodek"><p>Opiszcie na zmianę, po jednym słowie</p><h1 class="haslo">${v.h?esc(v.h):'Przygotujcie się'}</h1></div>`;
 return g+`<div class="srodek"><p>${v.msg?.odp?'Hasło':'Pokazuj bez słów'}</p><h1 class="haslo">${v.msg?.odp?esc(v.msg.odp):v.slow===1?'1 słowo':v.slow+(v.slow<5?' słowa':' słów')}</h1></div>`}
function rysuj(){const k=JSON.stringify([v.ekran,v.r,v.t,v.i,v.koniec,v.msg?.typ==='czas',v.msg?.odp,v.img,v.lit,v.w,v.h,v.T?.map(x=>x.n),v.ekran==='wyniki'||v.ekran==='final'?v.T.map(x=>mmss(x.ms)):0]);
 if(k!==klucz){klucz=k;q('#sc').innerHTML=tresc()}
 if(v.odk)document.querySelectorAll('.siatka i').forEach(e=>e.classList.toggle('odk',v.odk.includes(+e.dataset.k)));
 if(!v.T){q('#dol').innerHTML='';return}
 const m=v.msg,gra=v.ekran==='gra'&&v.r!==1&&!v.koniec&&m?.typ!=='czas';
 const typ=m?.typ==='ok'?'ok':m?.typ==='zle'?'zle':m?.typ==='pas'?'pas':'';const txt=typ==='pas'?m.odp:typ==='ok'?(m.odp||m.txt):typ?m.txt:v.draft;
 const dh=v.T.map((x,i)=>`<div class="dr d${i} ${v.t===i?'akt':''} ${x.ms<=30000?'malo':''}"><b>${esc(x.n)}</b><span class="zegar"></span><small>${v.t===i&&v.ekran==='gra'?(v.run?'gra':'czas stoi'):''}</small></div>`);
 const h=dh[0]+`<div class="odp ${typ}" ${gra&&(v.r||typ)?'':'style="visibility:hidden"'}>${txt?esc(txt):'<em>Wasza odpowiedź</em>'}</div>`+dh[1];
 if(q('#dol').dataset.h!==h){q('#dol').dataset.h=h;q('#dol').innerHTML=h}
 document.querySelectorAll('#dol .zegar').forEach((e,i)=>e.textContent=mmss(v.T[i].ms));
 const cz=v.T[v.t].ms/v.max*N;document.querySelectorAll('#lampki i').forEach((e,i)=>e.classList.toggle('zg',i>=cz))}
addEventListener('message',e=>{if(e.data?.tele){v=e.data.v;rysuj()}});rysuj();
const kto=()=>(window.parent!==window?parent:opener)?.postMessage({czesc:1},'*');kto();setInterval(kto,2000);
if(window.parent===window)addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!/^(F[248]|Backspace|[a-z])$/i.test(e.key))return;e.preventDefault();opener?.postMessage({klaw:e.key,shift:e.shiftKey},'*')});
