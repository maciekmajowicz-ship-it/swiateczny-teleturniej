const SUCHARY=`Co mówi ściana do ściany? Spotkajmy się w rogu.
Dlaczego komputer poszedł do lekarza? Bo złapał wirusa.
Co robi krawiec na meczu? Kibicuje na okrętkę.
Jak się nazywa kot, który lata? Kotolot.
Dlaczego bałwan nie chodzi do sauny? Bo zawsze wychodzi z niej załamany i mokry.
Co mówi jeden karp do drugiego przed Wigilią? Nie bierz wanny, weź prysznic.
Dlaczego choinka nie umie szyć? Bo ciągle gubi igły.
Co mówi zero do ósemki? Ładny pasek.
Jaki jest ulubiony owoc żołnierza? Granat.
Dlaczego rower nie może sam stać? Bo jest dwa koła zmęczony.
Co robi elektryk na scenie? Buduje napięcie.
Dlaczego renifer Rudolf nie gra w pokera? Bo nos go zdradza.
Co mówi pączek do pączka? Coś ty taki nadziany?
Jak bałwan jeździ do pracy? Na lodzie.
Dlaczego zegar dostał naganę? Bo się guzdrał z minutami.
Co robi pszczoła na siłowni? Bzyka na bicepsy.
Jaki jest szczyt cierpliwości? Czekać, aż karp sam wyjdzie z wanny.
Dlaczego matematyk nie lubi lasu? Bo tam same pierwiastki z drzewa.
Co mówi barszcz do uszek? Słucham was całym talerzem.
Dlaczego duch nie kłamie? Bo widać go na wylot.
Co ma wspólnego Mikołaj z teściową? Też sprawdza, czy było grzecznie.
Czemu ogórek nie poszedł na imprezę? Bo był skiszony.
Co mówi winda do windy? Chyba coś mnie bierze, raz jestem w górze, raz w dole.
Dlaczego piernik ma dużo znajomych? Bo jest dobrze przyprawiony.
Jak się nazywa pies magika? Labrakadabrador.
Dlaczego książka od matematyki jest smutna? Bo ma za dużo problemów.
Co robi kucharz, gdy się nudzi? Zabija czas tłuczkiem.
Co mówi serwetka do obrusa? Przykryj mnie, bo zmarznę.
Dlaczego ryby nie grają w tenisa? Bo boją się siatki.
Co mówi śledź do śledzia w słoiku? Ale tu dzisiaj kwaśna atmosfera.
Dlaczego sernik wygrał konkurs? Bo miał najlepszy spód.
Co mówi kalendarz pod koniec grudnia? Moje dni są policzone.
Dlaczego pilot do telewizora chodzi na terapię? Bo wszyscy go naciskają.
Co robi drzewo w internecie? Loguje się.
Co mówi bombka do lampki? Ty to masz jasny umysł, a ja jestem pusta w środku.
Dlaczego Mikołaj ma zawsze dobry humor? Bo wie, gdzie wszyscy mieszkają.`.split('\n').map(x=>{const i=x.indexOf('? ')+1;return{q:x.slice(0,i),o:x.slice(i+1)}});
