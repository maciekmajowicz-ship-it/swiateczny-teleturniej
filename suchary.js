const SUCHARY=`Co mówi ściana do ściany? Spotkajmy się w rogu.
Dlaczego komputer poszedł do lekarza? Bo złapał wirusa.
Co robi krawiec na meczu? Kibicuje na okrętkę.
Jak się nazywa kot, który lata? Kotolot.
Dlaczego lodówka nie chodzi na imprezy? Bo szybko ją zamykają.
Co mówi jedna ryba do drugiej? Nic, ma wodę w ustach.
Dlaczego jeż nie kupuje balonów? Bo szybko traci do nich cierpliwość.
Co mówi zero do ósemki? Ładny pasek.
Jaki jest ulubiony owoc żołnierza? Granat.
Dlaczego rower nie może sam stać? Bo jest dwa koła zmęczony.
Co robi elektryk na scenie? Buduje napięcie.
Dlaczego pomidor nie gra w pokera? Bo od razu się czerwieni.
Co mówi pączek do pączka? Coś ty taki nadziany?
Jak informatyk wychodzi z domu? Przez Windows.
Dlaczego zegar dostał naganę? Bo się guzdrał z minutami.
Co robi pszczoła na siłowni? Bzyka na bicepsy.
Jaki jest szczyt cierpliwości? Czekać, aż teściowa sama skończy rozmowę.
Dlaczego matematyk nie lubi lasu? Bo tam same pierwiastki z drzewa.
Co mówi zupa do łyżki? Tylko nie rób fal.
Dlaczego duch nie kłamie? Bo widać go na wylot.
Co mówi termometr do lekarza? Panie doktorze, ja też mam stopnie.
Czemu ogórek nie poszedł na imprezę? Bo był skiszony.
Co mówi winda do windy? Chyba coś mnie bierze, raz jestem w górze, raz w dole.
Dlaczego kura przeszła na emeryturę? Bo zniosła już wszystko.
Jak się nazywa pies magika? Labrakadabrador.
Dlaczego książka od matematyki jest smutna? Bo ma za dużo problemów.
Co robi kucharz, gdy się nudzi? Zabija czas tłuczkiem.
Co mówi serwetka do obrusa? Przykryj mnie, bo zmarznę.
Dlaczego ryby nie grają w tenisa? Bo boją się siatki.
Co mówi śledź do śledzia w słoiku? Ale tu dzisiaj kwaśna atmosfera.
Dlaczego sernik wygrał konkurs? Bo miał najlepszy spód.
Co mówi kalendarz pod koniec roku? Moje dni są policzone.
Dlaczego pilot do telewizora chodzi na terapię? Bo wszyscy go naciskają.
Co robi drzewo w internecie? Loguje się.
Co mówi żarówka do świeczki? Ty to się szybko wypalasz.
Dlaczego listonosz zawsze wygrywa? Bo ma dobre adresy.`.split('\n').map(x=>{const i=x.indexOf('? ')+1;return{q:x.slice(0,i),o:x.slice(i+1)}});
