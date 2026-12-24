const RUNDY=[
 {n:'Zasłonięty obraz',o:'Obraz odsłania się kawałek po kawałku. Zgadnijcie, co na nim jest.',ile:6,z:['Macie 6 obrazów. Im szybciej zgadniecie, tym więcej czasu zostanie.','Nie wiecie? Tracicie 10 sekund i pokazujemy następny obraz.','Zegar jest jeden na cały teleturniej i leci tylko wtedy, gdy gracie.']},
 {n:'Alfabet',o:'Podajcie po jednym słowie z kategorii na każdą literę.',ile:22,z:['Na przykład owoce: A jak ananas, B jak banan, C jak cytryna.','Litery mogą być w dowolnej kolejności. Mówcie głośno i wyraźnie.','Nie macie pomysłu na jakąś literę? Tracicie za nią 10 sekund.']},
 {n:'Słowo ze słowa',o:'Z liter długiego słowa ułóżcie {n} nowych słów.',ile:6,z:['Na przykład ze słowa KOMPUTER: krem, port, tempo.','Litery mogą być w dowolnej kolejności, każda tyle razy, ile jest w słowie.','Liczą się tylko litery ze słowa. Nie ma w nim Ń? Słowo z Ń się nie zalicza.','Nie macie pomysłu? Pas kosztuje 10 sekund.']},
 {n:'Zdanie na zmianę',o:'Opiszcie hasło jednym zdaniem, mówiąc na zmianę po jednym słowie.',ile:5,z:['Na przykład „pies”: To – zwierzę – które – głośno – szczeka.','Prowadzący siedzi tyłem do telewizora i zgaduje hasło.','Nie wolno powiedzieć hasła ani słowa bardzo podobnego.','Macie 5 haseł. Pas kosztuje 10 sekund.']},
 {n:'Kalambury',o:'Jedna osoba pokazuje hasło bez słów, druga zgaduje.',ile:4,z:['Pokazujący podchodzi do prowadzącego i czyta hasło po cichu.','Nie wolno mówić ani wydawać dźwięków.','Po każdym haśle zamieniacie się rolami.','Musicie zgadnąć 4 hasła. Nie idzie? Nowe hasło kosztuje 10 sekund.']}];
const POLECENIA=['Powiedzcie, co jest na obrazie','Jedno słowo na każdą literę','Ułóżcie słowa z tych liter','Opisujcie na zmianę, po jednym słowie','Pokazuj bez słów, reszta zgaduje'];
const dopasuj=(sel,min=14)=>document.querySelectorAll(sel).forEach(e=>{e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize);for(let i=0;i<40&&f>min&&e.scrollWidth>e.clientWidth+1;i++){f*=.94;e.style.fontSize=f+'px'}});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s).toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const mmss=ms=>{const c=Math.max(0,Math.ceil(ms/10)),d=n=>String(n).padStart(2,'0');return Math.floor(c/6000)+':'+d(Math.floor(c/100)%60)+','+d(c%100)};
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
const pasuje=(x,l)=>{x=norm(x);return !!x&&l.some(o=>{o=norm(o);return x===o||(o.length>=5&&lev(x,o)<=(o.length>9?2:1))})};
// polskie znaki się liczą: Ń to nie N, a każdej litery można użyć tyle razy, ile jest w słowie
const male=s=>String(s).normalize('NFC').toLocaleLowerCase('pl').replace(/\s+/g,'');
const zLiter=(w,s)=>{const a=[...male(s)];w=male(w);return w.length>1&&[...w].every(c=>{const i=a.indexOf(c);if(i<0)return false;a.splice(i,1);return true})};
const brakuje=(w,s)=>{const a=[...male(s)];return [...new Set([...male(w)].filter(c=>{const i=a.indexOf(c);if(i<0)return true;a.splice(i,1);return false}))].map(c=>c.toLocaleUpperCase('pl')).join(', ')};
