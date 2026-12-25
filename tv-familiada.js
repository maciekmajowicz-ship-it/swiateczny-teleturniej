// Tablica z obracanymi kółkami (flip-dot), 30 × 10 znaków
{const W=180,H=90,PX=9;const GL={A:'ehhvhhh',B:'uhhuhhu',C:'ehgggHe'.toLowerCase(),D:'uhhhhhu',E:'vgguggv',F:'vgguggg',G:'ehgnhhf',H:'hhhvhhh',I:'e44444e',J:'72222ic',K:'hikokih',L:'ggggggv',M:'hrllhhh',N:'hhpljhh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlid',R:'uhhukih',S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',X:'hha4ahh',Y:'hhha444',Z:'v1248gv','Ł':'88aco8f',0:'ehhhhhe',1:'4c4444e',2:'eh1248v',3:'v2421he',4:'26aiv22',5:'vgu11he',6:'68guhhe',7:'v124888',8:'ehhehhe',9:'ehhf12c','.':'0000004',',':'0000448','-':'000e000','!':'4444404','?':'eh12404','/':'01248g0','+':'044v440','×':'0ha4ah0',':':'0cc0cc0',"'":'4480000'};
const AK={'Ą':['A',0,3],'Ę':['E',0,3],'Ć':['C',1],'Ń':['N',1],'Ó':['O',1],'Ś':['S',1],'Ź':['Z',1],'Ż':['Z',2]};
let cel,jest,ctx,kol=W,anim=0,zapal,zgas,plot,pop='';
const kropka=(b,x,y)=>{if(x>=0&&y>=0&&x<W&&y<H)b[y*W+x]=1};
function znak(b,x,y,c,k=1){const a=AK[c],g=GL[a?a[0]:c];if(!g)return;const pt=(i,j)=>{for(let m=0;m<k;m++)for(let n=0;n<k;n++)kropka(b,x+i*k+m,y+j*k+n)};for(let j=0;j<7;j++){const r=parseInt(g[j],32);for(let i=0;i<5;i++)if(r>>(4-i)&1)pt(i,j)}if(a){if(a[1]===1){pt(3,-2);pt(2,-1)}if(a[1]===2)pt(2,-2);if(a[2]){pt(3,7);pt(4,8)}}}
const tekst=(b,x,y,s,k=1)=>[...String(s).toUpperCase()].forEach((c,i)=>znak(b,x+i*6*k,y,c,k)),srodek=(b,y,s,k=1)=>tekst(b,Math.round((W-String(s).length*6*k+k)/2),y,s,k);
const krotko=t=>t.length>11?t.slice(0,10).trim()+'.':t;
const wiersz=r=>r*9+2;
function iks(b,x,y,w,h){for(let j=0;j<h;j++){const p=Math.round(j/(h-1)*(w-4));for(let g=0;g<4;g++){kropka(b,x+p+g,y+j);kropka(b,x+w-4-p+g,y+j)}}}
function rys(px){while(px--&&kol<W){for(let y=0;y<H;y++){const i=y*W+kol;if(cel[i]!==jest[i]){jest[i]=cel[i];ctx.drawImage(cel[i]?zapal:zgas,kol*PX,y*PX)}}kol++}}
function klatka(){rys(7);if(kol<W)anim=requestAnimationFrame(klatka);else anim=0}
function pokaz(b){cel=b;kol=0;if(!anim)anim=requestAnimationFrame(klatka)}
function kolko(c,sw){const k=document.createElement('canvas');k.width=k.height=PX;const x=k.getContext('2d');x.fillStyle='#0b0d0c';x.fillRect(0,0,PX,PX);x.beginPath();x.arc(PX/2,PX/2,PX*.43,0,7);x.fillStyle=c;x.fill();if(sw){x.beginPath();x.arc(PX*.4,PX*.38,PX*.16,0,7);x.fillStyle=sw;x.fill()}return k}
function tablica(){const b=new Uint8Array(W*H);
 if(v.ekran==='tytul'||v.ekran==='czekaj'){srodek(b,wiersz(1)+3,'FAMILIADA',3);if(v.n){srodek(b,wiersz(5)+4,v.n[0]);srodek(b,wiersz(6)+4,'KONTRA');srodek(b,wiersz(7)+4,v.n[1])}else srodek(b,wiersz(6),'ZARAZ ZACZYNAMY')}
 else if(v.ekran==='zasady'){srodek(b,wiersz(0),'ZASADY');['ZGADNIJ, CO MÓWIŁA WIĘKSZOŚĆ','POJEDYNEK: KTO LEPSZY, GRA','3 BŁĘDY I RYWALE PRZEJMUJĄ','RUNDA 4: PUNKTY ×2','OD RUNDY 5: PUNKTY ×3',`${v.cel} PUNKTÓW DAJE FINAŁ`].forEach((t,i)=>srodek(b,wiersz(2)+Math.round(i*11),t))}
  else if(v.ekran==='koniec'){const w=v.zw?.length===1?v.zw[0]:-1;srodek(b,wiersz(1),w<0?'REMIS!':'WYGRYWA DRUŻYNA');srodek(b,wiersz(3)+2,w<0?'BRAWO':v.n[w],(w<0?5:v.n[w].length)<=14&&(w<0?5:v.n[w].length)*12<W?2:1);srodek(b,wiersz(6)+2,`${v.pkt[0]} : ${v.pkt[1]}`,2)}
 else if(v.ekran==='gra'){const n=v.odp.length,y0=n>5?1:1;v.odp.forEach((o,i)=>{const y=wiersz(y0+i);tekst(b,15,y,i+1);if(o){tekst(b,27,y,o.t);tekst(b,15+25*6-String(o.p).length*6,y,o.p)}else{for(let x=0;x<18;x++)kropka(b,29+x*6,y+6);tekst(b,15+23*6,y,'--')}});
  const s='SUMA '+v.suma;tekst(b,15+25*6-s.length*6,wiersz(8),s);const strona=t=>t?W-12:1;
  if(v.kto!==null)for(let i=0;i<v.bl;i++)iks(b,strona(v.kto),14+i*21,11,15);if(v.duzy)iks(b,strona(1-v.kto),20,11,42)}
 else if(v.ekran==='final'){const f=v.fin;for(let k=0;k<5;k++){const y=wiersz(1)+Math.round(k*11),[a,c]=[f.w[0][k],f.w[1][k]];
   if(a?.z)for(let i=0;i<13;i++)for(let j=0;j<7;j+=2)kropka(b,2+i*6,y+j);else if(a){const t=krotko(a.t);tekst(b,2+(11-t.length)*6,y,t);if(a.p!==null)tekst(b,73+(2-String(a.p).length)*6,y,a.p)}else for(let i=0;i<11;i++)kropka(b,2+i*6,y+6);
   if(c){tekst(b,113,y,krotko(c.t));if(c.p!==null)tekst(b,96,y,c.p)}else for(let i=0;i<11;i++)kropka(b,116+i*6,y+6)}
  srodek(b,wiersz(8)+1,f.wyg?'WYGRANA! '+f.suma:'SUMA '+f.suma)}
 return b}
GRY.familiada={start(s){s.innerHTML=`<div class="fstudio"></div><div class="frama"><canvas width="${W*PX}" height="${H*PX}"></canvas></div><div class="fblysk" id="fbl"></div><div class="fmowi" hidden></div><div class="fzegar" hidden></div><div class="fminal" hidden>Czas minął!</div><div class="fdol"><div class="fp d0"><b></b><span></span></div><div class="fsr"></div><div class="fp d1"><b></b><span></span></div></div>`;ctx=q('.frama canvas').getContext('2d');zapal=kolko('#f3ee3a','#fffbb0');zgas=kolko('#1d211f');jest=new Uint8Array(W*H);cel=jest.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++)ctx.drawImage(zgas,x*PX,y*PX);plot='';pop=null},
 rysuj(){{const c=v.ekran==='gra'&&v.cz,e=q('.fzegar'),s=c?Math.ceil(c.ms/1000):0;e.hidden=!c;q('.fminal').hidden=!(c&&c.min);if(c){if(e.textContent!==String(s))e.textContent=s;e.style.setProperty('--pr',(c.ms/15000).toFixed(3));e.classList.toggle('malo',s<=5)}}
  const k=JSON.stringify([v.ekran,v.n,v.odp,v.suma,v.bl,v.duzy,v.kto,v.ekran==='koniec'?v.pkt:0,v.fin&&[v.fin.w,v.fin.suma,v.fin.wyg]]);if(k!==plot){plot=k;pokaz(tablica())}
  const p=document.querySelectorAll('.fp');p.forEach((e,i)=>{e.classList.toggle('akt',v.ekran==='final'?v.fin.kto===i:v.ekran==='gra'&&(v.f==='pojedynek'?v.tura===i:v.f==='przejecie'?v.kto===1-i:v.f==='koniec'?v.wyn===i:v.kto===i));const nz=v.n?.[i]||'';e.children[0].textContent=nz;e.children[0].style.fontSize=Math.min(42,330/Math.max(1,...nz.split(' ').map(x=>x.length))*1.28)+'px';e.children[1].textContent=v.pkt?.[i]??''});
  {const e=q('.fmowi'),x=v.ekran==='gra'&&v.mowi;e.hidden=!x;if(x){const s=v.mowi.t?`${v.mowi.n}: „${v.mowi.t}”`:`Odpowiada ${v.mowi.n}`;if(e.textContent!==s)e.textContent=s;e.classList.toggle('jest',!!v.mowi.t)}}
  q('.fdol').style.visibility=v.n?'':'hidden';
  let s='';if(v.ekran==='gra')s=(v.q?`<p>${esc(v.q)}</p>`:`<p>Runda ${v.runda}</p>`)+(v.mn>1?`<small>Punkty ×${v.mn}</small>`:'');if(v.ekran==='final')s=`<strong class="${v.fin.run?'leci':''}">${Math.ceil(v.fin.ms/1000)}</strong>`;if(q('.fsr').innerHTML!==s&&q('.fsr').dataset.s!==s){q('.fsr').dataset.s=s;q('.fsr').innerHTML=s}
  if(pop===null)pop=v.blysk?.id||'';else if(v.blysk&&v.blysk.id!==pop){pop=v.blysk.id;const e=q('#fbl');e.textContent='✕';e.className='fblysk s'+v.blysk.t;void e.offsetWidth;e.classList.add('on')}}}}
