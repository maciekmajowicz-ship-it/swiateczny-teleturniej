const N=24;const LAMPKI='<svg viewBox="0 0 1920 110"><path d="'+[...Array(6)].map((_,i)=>`M${i*320} 12Q${i*320+160} 78 ${i*320+320} 12`).join('')+'" fill="none" stroke="#0a261d" stroke-width="5"/></svg>'+[...Array(N)].map((_,i)=>{const x=(i+.5)/N*1920,u=(x%320)/320,y=12+4*33*u*(1-u);return`<i style="left:${x}px;top:${y}px" class="k${i%4}"></i>`}).join('');
const snieg=[...Array(40)].map(()=>`<i style="left:${Math.random()*100}%;--s:${6+Math.random()*12}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s"></i>`).join('');let paraObr=false;

function tresc(){const R=RUNDY[v.r];
 if(v.ekran==='czekaj')return'<div class="srodek"><h1>Para vs para</h1><p>Zaraz zaczynamy</p></div>';
 if(v.ekran==='tytul')return`<div class="srodek"><h1>Para vs para</h1><p class="vs">${v.T.map((x,i)=>`<b class="d${i}">${esc(x.n)}</b>`).join(v.T.length===2?' kontra ':' ')}</p></div>`;
 if(v.ekran==='zasady')return`<div class="srodek regul"><h2>Runda ${v.r+1}</h2><h1>${R.n}</h1><p>${R.o.replace('{n}',v.ile)}</p>${R.z?`<ul class="zas">${R.z.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${v.msg?`<p class="info">${esc(v.msg.txt)}</p>`:''}</div>`;
 if(v.ekran==='gotowi')return`<div class="srodek gotowi"><h2>Runda ${v.r+1}: ${R.n}</h2><p>Teraz gra</p><h1 class="d${v.t}">${esc(v.T[v.t].n)}</h1><p>${v.pokaz&&!v.pokaz.jest?'Ustalcie, kto pokazuje':v.pokaz?.n?`Pokazuje: ${esc(v.pokaz.n)}`:'Przygotujcie się!'}</p></div>`;if(v.ekran==='wyniki')return'';if(v.ekran==='final'){const l=v.T.map((x,i)=>({...x,i})).sort((a,b)=>b.ms-a.ms),w=l.filter(x=>x.ms===l[0].ms);
  if(v.ekran==='final')return`<div class="srodek final"><h2>${w.length>1?'Remis!':'Wygrywa drużyna'}</h2><h1>${w.map(x=>esc(x.n)).join(' i ')}</h1><p>Zostało ${mmss(l[0].ms)}</p><p class="info">Wesołych Świąt!</p></div>`;
  return`<div class="srodek"><h1>Ile czasu zostało</h1><div class="wyn w${l.length}">${l.map(x=>`<div class="d${x.i}"><b>${esc(x.n)}</b><span>${mmss(x.ms)}</span></div>`).join('')}</div></div>`}
 if(v.msg?.typ==='czas')return'<div class="srodek"><h1>Koniec czasu!</h1></div>';
 if(v.koniec)return`<div class="srodek"><h1>Brawo, ${esc(v.T[v.t].n)}!</h1><p>${R.n}: gotowe</p></div>`;
 const g=`<div class="gora"><span>${R.n}</span><b>${POLECENIA[v.r]}</b><span>${v.r===1?v.i:v.i+1} z ${v.ile}</span></div>`;
 if(v.r===0)return g+`<div class="obraz"><img class="tlo" src="img/${v.img}.jpg"><img src="img/${v.img}.jpg"><div class="siatka">${[...Array(24)].map((_,i)=>`<i data-k="${i}"></i>`).join('')}</div></div>`;
 if(v.r===1)return g+`<h1 class="kat">${esc(v.kat)}</h1><div class="litery">${v.lit.map((x,i)=>`<div class="${x.w?(x.w.ok?'ok':'pas'):''}"><b>${x.l}</b><span>${esc(x.w?.t)}</span></div>`).join('')}</div>`;
 if(v.r===2)return g+`<div class="dlugie">${[...v.s].map(c=>`<b>${c}</b>`).join('')}</div><div class="slowa ${v.ile>6?'duzo':''}">${[...Array(v.ile)].map((_,i)=>`<div class="${v.w[i]?(v.w[i].ok?'ok':'pas'):''}">${esc(v.w[i]?.t)}</div>`).join('')}</div>`;
 if(v.r===3)return g+`<div class="srodek"><h1 class="haslo">${v.h?esc(v.h):'Przygotujcie się'}</h1></div>`;
 return g+`<div class="srodek"><p>${v.msg?.nowe?'Pominięte. Zaraz nowe hasło!':v.msg?.odp?'Hasło':'Tyle słów ma hasło'}</p><h1 class="haslo">${v.msg?.odp?esc(v.msg.odp):v.slow===1?'1 słowo':v.slow+(v.slow<5?' słowa':' słów')}</h1></div>`}
function rysujPara(){q('#scena').classList.toggle('wiele',(v.T?.length||0)>2);const k=JSON.stringify([v.ekran,v.pokaz,v.r,v.t,v.i,v.koniec,v.msg?.typ==='czas',v.msg?.odp,v.img,v.lit,v.w,v.h,v.T?.map(x=>x.n),v.ekran==='wyniki'||v.ekran==='final'?v.T.map(x=>mmss(x.ms)):0]);
 if(k!==klucz){klucz=k;q('#sc').innerHTML=tresc();dopasuj('#sc h1,#sc .litery span,#sc .slowa div,#sc .wyn b')}
 if(v.odk)document.querySelectorAll('.siatka i').forEach(e=>e.classList.toggle('odk',v.odk.includes(+e.dataset.k)));
 if(!v.T){q('#dol').innerHTML='';return}
 const m=v.msg,gra=v.ekran==='gra'&&v.r!==1&&!v.koniec&&m?.typ!=='czas';
 const typ=m?.typ==='ok'?'ok':m?.typ==='zle'?'zle':m?.typ==='pas'?'pas':'';const txt=typ==='pas'?m.odp:typ==='ok'?(m.odp||m.txt):typ?m.txt:v.draft;
 const dh=v.T.map((x,i)=>`<div class="dr d${i} ${v.t===i?'akt':''} ${x.ms<=30000?'malo':''}"><b>${esc(x.n)}</b><span class="zegar"></span><small>${v.t===i&&v.ekran==='gra'?(v.run?'gra':'czas stoi'):''}</small></div>`);
 const od=`<div class="odp ${typ}" ${gra&&(v.r||typ)?'':'style="visibility:hidden"'}>${txt?esc(txt):'<em>Wasza odpowiedź</em>'}</div>`,h=v.T.length>2?od+`<div class="zeg4">${dh.join('')}</div>`:dh[0]+od+dh[1];
 if(q('#dol').dataset.h!==h){q('#dol').dataset.h=h;q('#dol').innerHTML=h;dopasuj('.odp',30)}
 document.querySelectorAll('#dol .zegar').forEach((e,i)=>e.textContent=mmss(v.T[i].ms));
 const cz=v.T[v.t].ms/v.max*N;document.querySelectorAll('#lampki i').forEach((e,i)=>e.classList.toggle('zg',i>=cz))}
GRY.para={start(s){s.innerHTML='<div id="snieg">'+snieg+'</div><div id="lampki">'+LAMPKI+'</div><div id="sc"></div><div id="dol"></div>';if(!paraObr){paraObr=true;OBRAZY.forEach(o=>{new Image().src='img/'+o.img+'.jpg'})}},rysuj:rysujPara};
