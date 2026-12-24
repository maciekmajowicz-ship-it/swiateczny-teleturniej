{const TLO=['#f0304a','#f0304a','#ff8a1f','#ffc81f','#8ad12f','#17c3b2'],KOL=['#ff4d6d','#2ec4b6','#ffb703','#8338ec','#3a86ff','#fb5607','#38b000','#d90fa0'];let k='';
GRY.piec={start(s){s.innerHTML='<div class="ptlo"></div><div class="psc"></div>';k=''},rysuj(){const s=Math.max(0,Math.ceil((v.ms||0)/1000)),leci=v.f==='leci',tlo=v.ekran!=='gra'?'#5b2be0':leci?TLO[s]:v.f==='dobrze'?'#17c37b':v.f==='czas'||v.f==='zle'?'#f0304a':'#5b2be0';
 const jasne=['#5b2be0','#f0304a'].includes(tlo);q('.ptlo').style.background=tlo;q('.psc').style.color=jasne?'#fff':'#160b33';
 const n=JSON.stringify([v.ekran,v.f,v.kto,v.h,v.tr,v.g,s,v.ost]);if(n!==k){k=n;const g=v.g||[];
 const pas=`<div class="pgr">${g.map((x,i)=>`<div class="${i===v.kto?'akt':''}" style="--k:${KOL[i]}"><b>${esc(x.n)}</b><span>${x.p}</span></div>`).join('')}</div>`;let h='';
 if(v.ekran==='czekaj'||v.ekran==='tytul')h=`<div class="ptyt"><strong>5</strong><h1>sekund</h1></div>${g.length?pas:''}`;
 else if(v.ekran==='zasady')h=`<div class="pzas"><h1>Zasady</h1><ol><li>Dostajesz hasło. Wymień trzy pasujące rzeczy.</li><li>Masz na to tylko 5 sekund.</li><li>Nie zdążysz? To samo hasło przechodzi na następnego gracza, bez powtórek.</li><li>Punkt dostaje ten, komu się uda.</li><li>Nikt nie dał rady? Punkt dla tego, kto zaczynał.</li><li>Wygrywa, kto pierwszy zdobędzie ${v.cel} punktów.</li></ol></div>`;
 else if(v.ekran==='koniec'){const m=Math.max(...g.map(x=>x.p)),w=g.filter(x=>x.p===m);h=`<div class="pkon"><p>${w.length>1?'Remis!':'Wygrywa'}</p><h1>${w.map(x=>esc(x.n)).join(' i ')}</h1></div>${pas}`}
 else{const z=v.f==='gotowi'?`<p>Teraz</p><h1>${esc(g[v.kto].n)}</h1>`:`<p>${v.f==='dobrze'?'Punkt: '+esc(g[v.ost??v.kto].n):v.f==='zle'?'Przejmuje następny gracz':v.f==='czas'?'Koniec czasu!':esc(g[v.kto].n)+', wymień trzy'}</p><h1 class="${v.h.length>38?'mn':''}">${esc(v.h)}</h1>`;
  h=`<div class="pgl"><div class="pzeg"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88"/><circle class="luk" cx="100" cy="100" r="88" pathLength="100"/></svg><strong class="${leci?'pum':''}">${leci?s:v.f==='czas'?0:v.f==='dobrze'?'✓':v.f==='zle'?'✕':5}</strong></div><div class="pha">${z}<div class="ptr">${[0,1,2].map(i=>`<i class="${i<v.tr?'on':''}">${i<v.tr?'✓':i+1}</i>`).join('')}</div></div></div>${pas}`}
 q('.psc').innerHTML=h}
 const l=q('.luk');if(l)l.style.strokeDashoffset=100-(leci?v.ms/50:v.f==='czas'?0:100)}}}
