document.body.className='tv';const app=document.querySelector('#app');let v={ekran:'czekaj'},klucz='',teraz='';const GRY={};
app.innerHTML='<div id="scena"></div><button id="pelny">Kliknij, aby włączyć pełny ekran</button>';
const q=s=>document.querySelector(s),skala=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080);q('#scena').style.transform=`translate(-50%,-50%) scale(${k})`};addEventListener('resize',skala);skala();
if(window.parent!==window)q('#pelny').remove();else{q('#pelny').onclick=()=>document.documentElement.requestFullscreen();document.onfullscreenchange=()=>q('#pelny').hidden=!!document.fullscreenElement}

GRY.menu={start(s){s.innerHTML='<div class="mtlo"></div><div class="mtyt"><h1>Wieczór<br>teleturniejów</h1><p>Zaraz zaczynamy</p></div><div class="mkule"><b>Para vs para</b><b>Familiada</b><b>5 sekund</b></div>'},rysuj(){}};
addEventListener('message',e=>{const d=e.data;if(!d?.tele)return;const g=GRY[d.gra]?d.gra:'menu';if(g!==teraz){teraz=g;klucz='';document.body.className='tv t-'+g;q('#scena').innerHTML='';GRY[g].start(q('#scena'))}v=d.v||{ekran:'czekaj'};GRY[g].rysuj()});
document.body.className='tv t-menu';GRY.menu.start(q('#scena'));teraz='menu';
const kto=()=>(window.parent!==window?parent:opener)?.postMessage({czesc:1},'*');setTimeout(kto,0);setInterval(kto,2000);
if(window.parent===window)addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!/^(F[248]|Backspace|Enter|[a-z0-9 ])$/i.test(e.key))return;if(e.target.id==='pelny')return;e.preventDefault();opener?.postMessage({klaw:e.key,shift:e.shiftKey},'*')});
