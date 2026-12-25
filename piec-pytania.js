// Hasła do gry „5 sekund”. Każde czyta się: „Wymień trzy…”. Kategoria, a w niej poziomy: 1 łatwy, 2 średni, 3 trudny.
const PIEC = {
"Jedzenie":{
 1:`zupy|ciasta|smaki lodów|dodatki do pizzy|rzeczy na grilla|śniadania|napoje gorące|napoje gazowane|wędliny|owoce i warzywa do soku`,
 2:`potrawy z ziemniaków|rodzaje makaronu|gatunki serów|przyprawy|sosy|rodzaje pieczywa|rzeczy, które dodajesz do sałatki|potrawy z jajek|cukierki lub batoniki|rzeczy, które smażymy|dania kuchni włoskiej|rzeczy, które jemy łyżką`,
 3:`potrawy na ostro|orzechy lub bakalie|kiszonki|rodzaje kaszy|dania kuchni azjatyckiej|polskie sery regionalne|ryby jedzone na święta`},
"Zwierzęta":{
 1:`zwierzęta z gospodarstwa|zwierzęta z zoo|ptaki|ryby|zwierzęta leśne|zwierzęta, które pływają|odgłosy zwierząt|zwierzęta domowe|rzeczy, które robi pies`,
 2:`rasy psów|owady|zwierzęta z Afryki|zwierzęta nocne|zwierzęta z rogami|bardzo szybkie zwierzęta|bardzo powolne zwierzęta|zwierzęta większe od konia|zwierzęta na literę K`,
 3:`gady lub płazy|zwierzęta z Australii|zwierzęta z paskami lub cętkami|zwierzęta mniejsze od myszy|psy lub koty z bajek|zwierzęta, które składają jaja|drapieżne ptaki|zwierzęta wymarłe`},
"Dom i rzeczy":{
 1:`rzeczy w łazience|rzeczy w lodówce|meble|narzędzia|rzeczy na prąd|rzeczy ze szkła|rzeczy z drewna|sprzęty kuchenne`,
 2:`rzeczy w szufladzie|rzeczy z metalu|rzeczy, które się tłuką|rzeczy, które się świecą|rzeczy, które się psują|środki czystości|rzeczy na ścianie|rzeczy na balkonie|rzeczy w garażu|rzeczy, które ciągle giną|rzeczy miękkie`,
 3:`rzeczy, które mają nogi|rzeczy pod łóżkiem|rzeczy, które się otwiera|rzeczy w kształcie koła|rzeczy ostre|rzeczy, które mają zęby, ale nie gryzą|rzeczy cięższe od człowieka`},
"Geografia":{
 1:`państwa w Europie|stolice Europy|polskie miasta|polskie rzeki|sąsiadów Polski|miasta nad morzem|zimne kraje`,
 2:`państwa w Azji|polskie góry lub szczyty|polskie województwa|jeziora|wyspy|morza lub oceany|miasta we Włoszech|miasta w Hiszpanii|miasta w USA|państwa na literę B`,
 3:`państwa w Afryce|miasta w Niemczech|państwa na literę M|góry na świecie|państwa z czerwonym kolorem na fladze|pustynie lub gorące miejsca|dzielnice Warszawy|stolice w Azji|państwa bez dostępu do morza|stany USA`},
"Film i seriale":{
 1:`polskie seriale|polskich aktorów|polskie aktorki|filmy animowane|bohaterów kreskówek|programy telewizyjne|teleturnieje|bajki Disneya`,
 2:`komedie|filmy akcji|horrory|postacie z „Harry’ego Pottera”|postacie ze „Shreka”|aktorów z Hollywood|aktorki z Hollywood|superbohaterów|polskie filmy|seriale o lekarzach lub policji|prezenterów telewizyjnych`,
 3:`filmy z sequelami|postacie z „Gwiezdnych wojen”|złoczyńców|filmy, na których się płacze|filmy wojenne|filmy, które dostały Oscara|filmy Barei`},
"Muzyka":{
 1:`instrumenty muzyczne|polskich piosenkarzy|polskie piosenkarki|polskie zespoły|tańce|piosenki weselne|piosenki dla dzieci`,
 2:`zagraniczne zespoły|piosenki o miłości|gatunki muzyki|instrumenty strunowe|raperów|gwiazdy rocka|piosenki na karaoke|stacje radiowe`,
 3:`instrumenty dęte|kompozytorów|przeboje lat 80.|piosenki Maryli Rodowicz|piosenki z imieniem w tytule|opery|rodzaje tańców latynoskich`},
"Sport":{
 1:`sporty zespołowe|sporty zimowe|sporty wodne|polskich piłkarzy|polskich sportowców|sporty z piłką|ćwiczenia`,
 2:`zagranicznych piłkarzy|kluby piłkarskie|sporty walki|rzeczy na siłowni|marki sportowe|rzeczy, które mówi trener|dyscypliny olimpijskie|rzeczy potrzebne na rower`,
 3:`polskich skoczków narciarskich|sporty z rakietą|konkurencje lekkoatletyczne|stadiony lub miasta z drużyną piłkarską|tenisistów lub tenisistki|kluby Ekstraklasy|miasta letnich igrzysk`},
"Szkoła i nauka":{
 1:`przedmioty szkolne|planety|figury geometryczne|języki obce|rzeczy w piórniku|wymówki, gdy nie masz zadania|rzeczy, które robi się na przerwie`,
 2:`lektury szkolne|polskich pisarzy|wynalazki|kości lub mięśnie|narządy wewnętrzne|wiersze lub poetów|jednostki miary|słowa po angielsku na literę S`,
 3:`pierwiastki chemiczne|polskich królów|części mowy|słynnych naukowców|daty z historii Polski|wojny lub bitwy|słowa po niemiecku|polskich noblistów|greckich bogów`},
"Ludzie i życie":{
 1:`zawody|imiona żeńskie|imiona męskie|członków rodziny|części ciała|hobby|rzeczy, które robisz rano|rzeczy, które robisz przed snem|prezenty na urodziny`,
 2:`imiona na literę M|polskie nazwiska|rzeczy, które robi się na weselu|rzeczy, które mówi mama|rzeczy, które mówi teściowa|powody do radości|powody do kłótni|postanowienia noworoczne|miejsca na pierwszą randkę|rzeczy, których boją się ludzie`,
 3:`komplementy|złe nawyki|przesądy|zawody w mundurze|znaki zodiaku|zawody, których już nie ma|rzeczy, które robi się tylko raz w życiu`},
"Śmieszne":{
 1:`wymówki, gdy się spóźnisz|rzeczy, które śmierdzą|sposoby na kaca|nieudane prezenty|rzeczy, które robi leń|wymówki, by nie zmywać|rzeczy, które zawsze się gubią|sposoby na nudę`,
 2:`rzeczy, których nie wolno mówić żonie|rzeczy, których nie wolno mówić szefowi|rzeczy, które robisz w pracy zamiast pracować|rzeczy, które robisz, gdy nikt nie patrzy|powody, by uciec z randki|rzeczy, których nie zjesz nawet za sto złotych|rzeczy, które robi pijany wujek|rzeczy, których nie zabierzesz na randkę|powody, by nie iść na siłownię|rzeczy, których nie mówi się teściowej|powody, żeby wyjść z imprezy|rzeczy, o które kłócą się małżeństwa|rzeczy, które robi się w ukryciu przed dziećmi|rzeczy, które denerwują w kolejce`,
 3:`dziwne imiona dla psa|rzeczy, które mówisz, gdy uderzysz się w palec|sposoby, by obudzić sąsiada|najgorsze miejsca na oświadczyny|rzeczy, które mówi pijany do taksówkarza|kłamstwa, które mówi każdy|teksty na podryw`},
"PRL i historia":{
 1:`rzeczy na kartki|samochody z PRL-u|seriale z PRL-u|zabawy z podwórka|bajki z dawnych lat|potrawy z baru mlecznego`,
 2:`rzeczy z Peweksu|sprzęty z PRL-u|polskich królów|prezydentów Polski|dawne zawody|rzeczy z muzeum|wynalazki z XX wieku|legendy polskie|rzeczy z domu babci`,
 3:`słynne kobiety w historii|prezydentów USA|starożytne ludy|polskie powstania lub bitwy|dyktatorów lub wodzów|stare monety lub waluty`},
"Marki i zakupy":{
 1:`marki samochodów|marki telefonów|marki ubrań|marki butów|sklepy spożywcze|rzeczy z apteki|produkty w puszce|produkty w słoiku|rzeczy z piekarni`,
 2:`sklepy z meblami lub elektroniką|marki czekolady|marki piwa|sieci restauracji|banki|stacje benzynowe|rzeczy, które kosztują mniej niż 5 złotych|rzeczy, które kupujesz bez potrzeby|aplikacje w telefonie|strony internetowe|rzeczy z działu z nabiałem|rzeczy, które leżą przy kasie|rzeczy, które kupujesz na wagę|rzeczy z mrożonek|rzeczy, które zawsze zapominasz kupić|rzeczy, które kupujesz na promocji|sposoby płacenia`,
 3:`marki kosmetyków|marki zegarków|rzeczy droższe niż samochód|firmy kurierskie lub transportowe|rzeczy ze sklepu budowlanego|marki wody mineralnej`},
"Podróże i wakacje":{
 1:`rzeczy na plaży|rzeczy pod namiot|rzeczy w walizce|środki transportu|pamiątki z wakacji|kraje na wakacje|rzeczy w hotelu|rzeczy, które robisz nad morzem`,
 2:`kurorty nad Bałtykiem|rzeczy na lotnisku|rzeczy w górach|rzeczy w samolocie|sposoby na nudę w podróży|zabytki w Polsce|atrakcje w wesołym miasteczku|rzeczy, o których zapominasz|wyspy|noclegi na wyjeździe|rzeczy, bez których nie ma biwaku|atrakcje w górach|rzeczy, które psują urlop`,
 3:`zabytki na świecie|parki narodowe|zdania, które warto znać po angielsku|linie lotnicze|polskie jeziora|szczyty w Polsce`},
"Przyroda":{
 1:`kwiaty|drzewa|warzywa|owoce|rzeczy zielone|rzeczy żółte|pory roku|miesiące`,
 2:`grzyby|zjawiska pogodowe|rzeczy, które rosną w lesie|rzeczy, które rosną w ogrodzie|rzeczy na niebie|rzeczy, które robi się jesienią|rzeczy, które robi się wiosną`,
 3:`owoce tropikalne|zioła|rzeczy w jeziorze lub rzece|kamienie szlachetne|klęski żywiołowe|rodzaje chmur lub zjawisk pogodowych`},
"Słowa i litery":{
 1:`słowa na literę B|słowa na literę Z|słowa rymujące się z „kotek”|słowa rymujące się z „dom”|słowa trzyliterowe|zdrobnienia|imiona na literę K`,
 2:`słowa na literę Ł|słowa rymujące się z „lato”|słowa z podwójną literą|słowa z „rz”|słowa z „ch”|czasowniki na literę P|przysłowia|słowa młodzieżowe|słowa pochodzące z angielskiego`,
 3:`słowa kończące się na „-ość”|słowa z „ż” w środku|przymiotniki na literę M|przysłowia ze zwierzęciem|imiona kończące się na inną literę niż „a”|słowa kończące się na „-izm”|słowa, które brzmią tak samo od tyłu|słowa z trzema literami „a”`},
"Ciało i zdrowie":{
 1:`części twarzy|rzeczy z apteczki|domowe sposoby na przeziębienie|ćwiczenia|rzeczy do mycia|części nogi`,
 2:`specjalizacje lekarzy|choroby dziecięce|zdrowe nawyki|rzeczy, które psują zęby|powody, by iść do lekarza`,
 3:`kości człowieka|narządy wewnętrzne|witaminy|części dłoni lub ręki|rzeczy z gabinetu dentysty|zmysły człowieka`},
"Bajki i baśnie":{
 1:`postacie z „Kubusia Puchatka”|polskie dobranocki|księżniczki Disneya|postacie ze „Smerfów”|zwierzęta z bajek|postacie z „Shreka”`,
 2:`czarne charaktery z bajek|postacie z „Krainy lodu”|magiczne przedmioty z baśni|postacie z „Kopciuszka” lub „Czerwonego Kapturka”|bajki o księżniczkach|rzeczy, które robi czarownica|filmy animowane z ostatnich lat|przedmioty z bajki o Aladynie`,
 3:`baśnie Andersena|wiersze Brzechwy lub Tuwima|filmy Pixara|bajki ze zwierzęciem w tytule|bohaterów „Pana Tadeusza”|krasnoludki od Królewny Śnieżki`},
"Różne":{
 1:`kolory|dni tygodnia|napoje|ubrania na zimę|rzeczy na literę K|zabawki|bajki dla dzieci|sporty|rzeczy, które są białe|rzeczy, które są okrągłe|rzeczy w damskiej torebce|słodycze|dodatki do kanapki|sztućce lub naczynia|rzeczy, które mają koła|rzeczy w kuchni|rzeczy, które świecą`,
 2:`rzeczy, które kupisz w aptece|rzeczy, które pachną|gry planszowe|gry karciane|rzeczy, które się psują w domu|filmy z Jamesem Bondem lub o szpiegach|drinki lub koktajle|rzeczy, które zabierzesz pod namiot|sławnych sportowców|powody, by zadzwonić na policję|zwierzęta z Australii lub Afryki|rzeczy, które się zbiera|zespoły muzyczne|rzeczy, które masz w telefonie|rzeczy, które robi się w sylwestra|rzeczy, które można zgubić|rzeczy, które robi tata w garażu`,
 3:`wyrazy z „rz” po spółgłosce|dzieła Szekspira|rzeczy, których nie da się kupić|malarzy|waluty inne niż euro i złoty|miasta zaczynające się na literę P poza Polską|rzeczy, które istnieją, ale ich nie widać|parki narodowe w Polsce|polskie województwa na literę P lub W|powieści Sienkiewicza|cuda świata|słowa bez litery A, E i O|rodzaje kawy we włoskiej kawiarni|dyscypliny zimowej olimpiady|rzeczy, które są droższe niż samochód`}
};
