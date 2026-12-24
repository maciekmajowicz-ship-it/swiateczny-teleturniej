const RUNDY=[
 {n:'Zasłonięty obraz',o:'Obraz odsłania się kawałek po kawałku. Powiedzcie, co na nim jest!',ile:6},
 {n:'Alfabet',o:'Mówcie na głos słowa z kategorii, po jednym na każdą literę. Kolejność dowolna! Litera nieudana to 10 sekund mniej.',ile:22},
 {n:'Słowo ze słowa',o:'Z liter długiego słowa ułóżcie 6 nowych, krótszych słów.',ile:6},
 {n:'Zdanie na zmianę',o:'Opiszcie hasło jednym zdaniem, mówiąc na zmianę po jednym słowie. Prowadzący siedzi tyłem do telewizora i zgaduje.',ile:5},
 {n:'Kalambury',o:'Jedna osoba pokazuje bez słów, druga zgaduje. Hasło podejrzyj u prowadzącego.',ile:4}];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s).toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const mmss=ms=>{const c=Math.max(0,Math.ceil(ms/10)),d=n=>String(n).padStart(2,'0');return Math.floor(c/6000)+':'+d(Math.floor(c/100)%60)+','+d(c%100)};
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
const pasuje=(x,l)=>{x=norm(x);return !!x&&l.some(o=>{o=norm(o);return x===o||(o.length>=5&&lev(x,o)<=(o.length>9?2:1))})};
// polskie znaki nie muszą się zgadzać (łatwa wersja)
const zLiter=(w,s)=>{const a=[...norm(s)];w=norm(w).replace(/ /g,'');return w.length>1&&[...w].every(c=>{const i=a.indexOf(c);if(i<0)return false;a.splice(i,1);return true})};
