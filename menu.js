function widok(){return{ekran:'menu'}}function klawisz(){return false}
app.innerHTML=pasek()+`<div class="menu"><section><h1>Wieczór teleturniejów</h1><p>Ty prowadzisz z laptopa, rodzina patrzy na telewizor. Otwórz okno na telewizor raz, a potem przełączaj gry u góry.</p>${ekranTV}</section><div class="karty">
<a href="para.html" class="kp"><h2>Para vs para</h2><p>5 rund na czas: obrazy, alfabet, słowa, zdania i kalambury. Od 2 do 4 drużyn.</p><b>Zagraj</b></a>
<a href="familiada.html" class="kf"><h2>Familiada</h2><p>Pojedynek, trzy błędy, przejęcie i finał. Dwie drużyny.</p><b>Zagraj</b></a>
<a href="5sekund.html" class="ks"><h2>5 sekund</h2><p>Wymień trzy rzeczy, zanim minie czas. Od 2 do 8 graczy.</p><b>Zagraj</b></a></div>
<ol class="jak"><li>Podłącz telewizor kablem HDMI i wciśnij Windows + P, a potem „Rozszerz”.</li><li>Kliknij „Otwórz okno na telewizor” i przeciągnij to okno na telewizor.</li><li>Kliknij w nim „pełny ekran” i wybierz grę.</li></ol></div>`;podepnijPasek();$('#tv').onclick=otworzTV;wyslij();
