// Pytania do Familiady: poziom (1 łatwy, 2 średni, 3 trudny) | kategoria | pytanie | odpowiedzi z punktami | źródło ankiety.
// Ze źródłem: prawdziwe głosy z ankiety. Bez źródła: punkty szacunkowe, przygotowane przez autora gry.
// ProtoQA: github.com/iesl/protoqa-data, licencja CC BY 4.0, odpowiedzi zebrane od ok. 100 osób, przetłumaczone i skrócone.
const FAMILIADA = `
1|Prawdziwe ankiety|Jaka zupa jest królową polskich zup?|Rosół:57,Pomidorowa:22,Żurek:12,Ogórkowa:3,Barszcz czerwony:3,Krupnik:2|Ariadna dla o2.pl, 2026, 1090 osób
1|Prawdziwe ankiety|Jakie jest ulubione ciasto Polaków?|Sernik:45,Szarlotka:24,Makowiec:11,Karpatka:10,Murzynek:5,Piernik:3|sonda Onet Gotowanie, 2012
1|Prawdziwe ankiety|Jaki smak lodów lubimy najbardziej?|Śmietankowe:19,Czekoladowe:16,Waniliowe:16,Truskawkowe:15,Sorbet owocowy:12,Słony karmel:10|Ariadna, 2026, do 3 wskazań, przeliczone na 100
1|Prawdziwe ankiety|Jakie zwierzę mamy w domu?|Pies:46,Kot:34,Rybki:8,Papuga:3,Królik:2,Chomik:2|Biostat dla Zwierzaki.info, 2024, 1000 osób, przeliczone na 100
2|Prawdziwe ankiety|Którego zwierzęcia Polacy boją się najbardziej?|Węża:20,Niedźwiedzia:11,Szczura:10,Psa:10,Szerszenia:8,Pająka:8|TNS OBOP dla Animal Planet, 2009, 1005 osób
2|Prawdziwe ankiety|Co denerwuje kierowcę u innych kierowców?|Nieuprzejmość:29,Brak migacza:19,Wyprzedzanie:16,Wymuszanie:14,Niezdecydowanie:12,Wolna jazda:11|Homo Homini dla mobile.eu, 2011, 1000 osób
2|Prawdziwe ankiety|Co robi kierowca, gdy stoi w korku?|Dzwoni:42,Dłubie w nosie:14,Przeklina:14,Poprawia wygląd:12,Je lub pije:4|Homo Homini dla mobile.eu, 2011, 1000 osób
1|Prawdziwe ankiety|Jakie postanowienie robimy na Nowy Rok?|Więcej ruchu:20,Oszczędzanie:15,Schudnąć:12,Czas dla rodziny:10,Rzucić palenie:9,Nauczyć się czegoś:9|Ariadna dla WP, 2024, 1134 osoby
2|Prawdziwe ankiety|O co w domu kłócimy się przez pieniądze?|O drożyznę:45,O oszczędności:20,O niskie zarobki:17,O rozrzutność:16|Quality Watch dla BIG InfoMonitor, 1068 osób
2|Prawdziwe ankiety|Co denerwuje nas u sąsiadów?|Głośna muzyka:20,Krzyki:19,Palenie:18,Hałas dzieci:16,Śmieci na klatce:15,Remonty:12|badanie Morizon, 2017
1|Prawdziwe ankiety|Co Polacy robią w wolnym czasie?|Czytają:27,Oglądają TV:18,Uprawiają sport:18,Spacerują:16,Odpoczywają:14,Pracują w ogrodzie:13|CBOS, 2026, 938 osób
1|Prawdziwe ankiety|Z kim najchętniej spędzamy wolny czas?|Z partnerem:43,Sami:21,Z dziećmi:16,Ze znajomymi:13|CBOS, 2026, 938 osób
1|Prawdziwe ankiety|Co byś zrobił najpierw po wygranej w lotto?|Kupił mieszkanie:33,Pomógł bliskim:25,Wyjechał:10,Pomógł ubogim:4|Ariadna dla WP, 2019
1|Prawdziwe ankiety|Jaki prezent chcemy dostać na święta?|Pieniądze:23,Komputer:14,Wyjazd:13,Kosmetyki:12,Telefon:11,Grę planszową:11|Ceneo, 2026, 267 osób
2|Prawdziwe ankiety|W jaki przesąd wierzą Polacy?|Trzymanie kciuków:23,Rozbite lustro:18,Kominiarz:16,Koniczyna:15,Czarny kot:14,Witanie w progu:14|CBOS, 2018, 999 osób, przeliczone na 100
1|Prawdziwe ankiety|Jaki sport Polacy śledzą regularnie?|Piłkę nożną:23,Siatkówkę:18,Tenis:12,Skoki narciarskie:11|CBOS, 2026, 800 osób
1|Prawdziwe ankiety|Co robimy przed wyjściem do pracy?|Myjemy się:43,Jemy śniadanie:30,Ubieramy się:7,Bierzemy klucze:7,Czeszemy się:5|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Co zrobisz z mleka, jajek, cukru i śmietany?|Ciasto:75,Tartę:9,Lody:7,Naleśniki:6|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Jakie warzywo jest wielkie jak głowa?|Dynia:54,Kapusta:21,Melon lub arbuz:17,Cukinia:4|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Jaki sport wymaga dużo sprzętu?|Futbol amerykański:36,Hokej:23,Piłka nożna:14,Baseball:8,Golf:5,Wyścigi:4|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Na co można przerobić garaż?|Pokój zabaw:29,Sklep lub firmę:17,Warsztat:11,Kino lub bar:10,Sypialnię:8,Magazyn:6|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Co wplątuje się we włosy?|Guma do żucia:23,Grzebień:21,Opaska:16,Owady:10,Kurz:10,Liść:7|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Co jest w biurze, a nie ma tego w domu?|Kserokopiarka:37,Szafa na akta:15,Służbowy komputer:13,Zszywacz:11,Kalkulator:10,Niszczarka:5|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Jakiego ubrania nikomu nie pożyczysz?|Bielizny:84,Swetra:5,Skarpetek:5,Zegarka:3|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Co sklepy rozdają za darmo?|Jedzenie:34,Próbki:26,Bony:14,Napoje:7,Ulotki:5,Perfumy:4|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Jaką potrawę robi się z serem?|Pizzę:27,Makaron z serem:25,Hamburgera:11,Sernik:9,Lasagne:8,Fondue:3|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Po co zakładamy rękawiczki?|Zimno lub gorąco:38,Sprzątanie:12,Badanie lekarskie:10,Ochrona dłoni:9,Ciężka praca:8,Sport:7|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Co w domu często wymieniamy na nowe?|Żarówki:23,Papier toaletowy:15,Środki czystości:9,Jedzenie:8,Meble:8,Dywan i zasłony:7|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Kto pracuje w nocy?|Stróż:63,Lekarz:13,Barman:8,Policjant:6,Piekarz:5|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Czego rodzice zabraniają dzieciom?|Hałasować:31,Pić alkoholu:11,Bić się:11,Kraść:9,Biegać:9,Kłamać:8|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Jakie zwierzę skacze?|Kangur:30,Żaba:15,Królik:12,Konik polny:7|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Co stoi w sklepie obok płatków?|Ciastka:39,Mleko:26,Owsianka:13,Chleb:3,Orzechy:3|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Co jest potrzebne do zrobienia pizzy?|Ser:47,Mąka:32,Pomidory:13,Salami:2|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Dlaczego ktoś woli kota od psa?|Jest cichszy:22,Jest czystszy:17,Jest mniejszy:12,Jest słodki:9,Alergia na psy:8,Łapie myszy:7|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Jakie zwierzę uczymy sztuczek?|Psa:87,Małpę:8,Delfina:2,Papugę:2|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Co robimy na fotelu u dentysty?|Otwieramy usta:23,Leżymy:21,Rozmyślamy:15,Rozmawiamy:10,Płaczemy:9,Bierzemy telefon:6|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Dlaczego kierowca zjeżdża na pobocze?|Awaria auta:28,Telefon:15,Wypadek:12,Toaleta:10,Policja:6,Senność:3|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Jakie zwierzę, oprócz ptaka, trzyma się w klatce?|Chomika:40,Małpę:14,Królika:11,Węża:10,Mysz:5,Lwa:4|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Czego przestajemy się bać, gdy dorośniemy?|Ciemności:26,Duchów:14,Śmierci:12,Klaunów:9,Potwora z szafy:9,Baby Jagi:8|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Od czego można schudnąć?|Od sportu:35,Od głodówki:30,Od smutku:12,Od choroby:6,Od tabletek:4,Od stresu:4|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Co łamiemy lub tłuczemy celowo?|Talerz:40,Kopertę:8,Jajko:6,Ołówek:6,Wazon:6,Makaron:5|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Co kończy przyjaźń?|Zdrada:43,Kłótnia:20,Obłuda:11,Miłość:8,Pieniądze:4|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Po czym widać, że dwie osoby się przyjaźnią?|Są serdeczne:35,Ufają sobie:19,Są zawsze razem:12,Dużo rozmawiają:12,Żartują:4|ProtoQA, ok. 100 osób z USA
2|Prawdziwe ankiety|Co pamiętamy nawet na starość?|Pierwszą miłość:30,Rodziców:20,Imiona:14,Dzieciństwo:12,Urodziny:6,Podróże:5|ProtoQA, ok. 100 osób z USA
1|Prawdziwe ankiety|Za co szkoła wzywa rodziców?|Złe zachowanie:33,Bójkę:30,Chorobę dziecka:16,Złe oceny:6,Wagary:6,Pochwałę:2|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Na co narzekamy u trenera na siłowni?|Jest za surowy:41,Mało mnie pilnuje:15,Jest niemiły:13,Źle tłumaczy:10,Brzydko pachnie:7|ProtoQA, ok. 100 osób z USA
3|Prawdziwe ankiety|Przez co można zmienić lot powrotny?|Pilną sprawę:33,Złą pogodę:29,Chorobę:7,Brak paszportu:6,Opóźnienie:6,Pracę:6|ProtoQA, ok. 100 osób z USA
1|Dom|Jakie zwierzę trzymamy w domu?|Pies:41,Kot:35,Chomik:9,Rybki:7,Papuga:4,Królik:3|
1|Dom|Co robimy rano po przebudzeniu?|Myjemy zęby:29,Pijemy kawę:26,Idziemy do WC:19,Jemy śniadanie:12,Ubieramy się:8|
1|Dom|Gdzie chowamy pieniądze w domu?|W skarpecie:29,W szafie:22,Pod materacem:18,W książce:13,W sejfie:9,W słoiku:4|
1|Dom|Wymień coś, co jest w każdej kuchni.|Lodówka:32,Kuchenka:24,Garnki:15,Stół:12,Zlew:9,Czajnik:5|
1|Dom|Co stoi w łazience?|Pralka:29,Wanna:25,Umywalka:18,Toaleta:14,Prysznic:9|
1|Dom|Co robimy wieczorem przed snem?|Myjemy zęby:31,Oglądamy TV:25,Czytamy:16,Kąpiemy się:14,Nastawiamy budzik:9|
1|Dom|Czego najbardziej nie lubimy sprzątać?|Łazienki:34,Okien:24,Kuchni:16,Piekarnika:13,Podłogi:8|
2|Dom|Czego Polak nie wyrzuci, bo się przyda?|Reklamówek:33,Słoików:24,Kabli:16,Starych ubrań:11,Pudełek:9,Śrubek:4|
2|Dom|Co robimy, gdy zgaśnie światło?|Zapalamy świeczkę:37,Szukamy latarki:22,Sprawdzamy korki:18,Idziemy spać:10,Dzwonimy:7|
2|Dom|Jaka rzecz zawsze ginie w domu?|Skarpetka:34,Klucze:26,Pilot:18,Okulary:11,Długopis:7|
2|Dom|Co słychać zza ściany u sąsiada?|Muzykę:29,Kłótnię:24,Wiertarkę:21,Psa:14,Telewizor:8|
2|Dom|Co trzymamy na balkonie?|Kwiaty:35,Pranie:24,Rower:17,Krzesła:13,Graty:7|
3|Dom|Co w domu psuje się w najgorszym momencie?|Pralka:33,Lodówka:22,Piec:17,Kran:13,Internet:10|
1|Jedzenie|Co kładziemy na kanapkę?|Ser:33,Szynkę:29,Pomidora:14,Masło:11,Dżem:6,Jajko:4|
1|Jedzenie|Wymień owoc, który jest czerwony.|Jabłko:36,Truskawka:32,Wiśnia:12,Malina:9,Arbuz:5|
1|Jedzenie|Jaką zupę Polacy jedzą najczęściej?|Rosół:41,Pomidorową:28,Żurek:11,Ogórkową:9,Barszcz:6|
1|Jedzenie|Do czego dolewamy mleko?|Do kawy:46,Do płatków:25,Do herbaty:10,Do ciasta:9,Do kakao:6|
1|Jedzenie|Z czym jemy pierogi?|Z mięsem:31,Z serem:26,Z kapustą:18,Ze śmietaną:12,Z jagodami:9|
1|Jedzenie|Co kładziemy na pizzę?|Ser:34,Szynkę:22,Pieczarki:18,Salami:14,Oliwki:7|
1|Jedzenie|Jaki jest najpopularniejszy smak lodów?|Śmietankowy:30,Czekoladowy:28,Truskawkowy:18,Waniliowy:14,Pistacjowy:7|
1|Jedzenie|Co kupujemy w piekarni?|Chleb:44,Bułki:27,Drożdżówkę:12,Pączka:9,Rogala:5|
2|Jedzenie|Co jemy na poprawę humoru?|Czekoladę:46,Lody:22,Pizzę:13,Chipsy:9,Ciasto:7|
2|Jedzenie|Co zamawiamy na wynos?|Pizzę:41,Kebab:24,Sushi:14,Burgera:12,Chińszczyznę:6|
2|Jedzenie|Od czego płaczemy w kuchni?|Od cebuli:58,Od oparzenia:14,Od chrzanu:12,Od dymu:8,Od skaleczenia:4|
2|Jedzenie|Czego dziecko nie chce zjeść?|Szpinaku:32,Brokułów:26,Zupy:17,Ryby:12,Wątróbki:8|
3|Jedzenie|Co smakuje lepiej na drugi dzień?|Bigos:44,Gołąbki:19,Gulasz:14,Pizza:12,Leczo:6|
3|Jedzenie|Co jemy palcami, choć nie wypada?|Kurczaka:33,Frytki:24,Pizzę:19,Sałatkę:9,Tort:8|
1|Rodzina i miłość|Co robi babcia, gdy przyjeżdżają wnuki?|Gotuje:39,Piecze ciasto:24,Przytula:14,Daje pieniądze:12,Opowiada:7|
1|Rodzina i miłość|Co mężczyzna najczęściej dostaje w prezencie?|Skarpety:34,Perfumy:27,Koszulę:12,Krawat:10,Alkohol:9,Zegarek:4|
1|Rodzina i miłość|Co dajemy ukochanej osobie?|Kwiaty:42,Czekoladki:20,Biżuterię:16,Perfumy:11,Buziaka:8|
1|Rodzina i miłość|Co mówi mama do dziecka?|Posprzątaj:28,Ubierz czapkę:24,Zjedz obiad:19,Odrób lekcje:16,Kocham cię:9|
2|Rodzina i miłość|Co mówi mąż, gdy żona wraca z zakupów?|Ile to kosztowało:37,Co kupiłaś:24,Znowu buty:13,Ładne:11,Co na obiad:8|
2|Rodzina i miłość|O co kłócą się małżeństwa?|O pieniądze:36,O sprzątanie:21,O dzieci:15,O teściową:13,O pilota:8|
2|Rodzina i miłość|Po czym poznać, że ktoś się zakochał?|Uśmiecha się:29,Buja w obłokach:22,Rumieni się:15,Nie je:12,Nosi kwiaty:10,Stroi się:6|
2|Rodzina i miłość|Dokąd idziemy na pierwszą randkę?|Do kina:33,Do restauracji:27,Na spacer:19,Na kawę:15,Na lody:4|
2|Rodzina i miłość|Co dziecko robi, gdy rodzice śpią?|Gra:28,Ogląda bajki:26,Je słodycze:17,Rozrabia:15,Budzi ich:10|
3|Rodzina i miłość|Co mówi teściowa do zięcia?|Schudłeś:24,Napraw to:22,Zjedz jeszcze:19,Pilnuj córki:16,Kiedy wnuki:14|
3|Rodzina i miłość|Po czym poznać dobrego męża?|Sprząta:28,Słucha:23,Zarabia:19,Gotuje:14,Pamięta daty:12|
1|Praca i szkoła|Co dzieci robią na przerwie w szkole?|Biegają:31,Jedzą:25,Rozmawiają:18,Siedzą w telefonie:14,Odpisują zadania:8|
1|Praca i szkoła|Co nosimy w plecaku do szkoły?|Książki:36,Zeszyty:24,Piórnik:18,Kanapki:13,Strój na WF:6|
1|Praca i szkoła|Jaki przedmiot szkolny jest najtrudniejszy?|Matematyka:47,Fizyka:21,Chemia:16,Polski:7,Historia:5|
1|Praca i szkoła|Kim dzieci chcą zostać w przyszłości?|Strażakiem:27,Piłkarzem:24,Lekarzem:17,Policjantem:15,Youtuberem:12|
2|Praca i szkoła|Jaki zawód budzi największe zaufanie?|Strażak:38,Lekarz:22,Pielęgniarka:15,Nauczyciel:12,Ratownik:8|
2|Praca i szkoła|Wymień powód spóźnienia do pracy.|Korki:36,Zaspanie:33,Autobus:13,Dzieci:9,Awaria auta:6|
2|Praca i szkoła|Co robimy w pracy, gdy szef nie patrzy?|Pijemy kawę:29,Siedzimy w sieci:26,Plotkujemy:20,Jemy:12,Śpimy:8|
2|Praca i szkoła|Co znajduje się na biurku?|Komputer:38,Długopis:21,Kubek:16,Telefon:13,Papiery:9|
2|Praca i szkoła|Za co uczeń dostaje uwagę?|Za gadanie:35,Za telefon:24,Za spóźnienie:16,Za bójkę:12,Za ściąganie:9|
3|Praca i szkoła|O czym się marzy w poniedziałek?|O piątku:36,O spaniu:26,O urlopie:17,O kawie:12,O wygranej:5|
3|Praca i szkoła|Co powiedzieć, żeby dostać podwyżkę?|Mam inną ofertę:31,Ciężko pracuję:25,Mam dzieci:16,Wszystko drożeje:14,Proszę:9|
3|Praca i szkoła|Co robi się na nudnym zebraniu?|Rysuje:27,Ziewa:24,Patrzy w telefon:22,Myśli o obiedzie:14,Kiwa głową:9|
1|Podróże i samochód|Co zabieramy na plażę?|Ręcznik:36,Krem:21,Parawan:16,Strój kąpielowy:12,Wodę:7,Okulary:5|
1|Podróże i samochód|Dokąd Polacy jeżdżą na wakacje?|Nad morze:35,W góry:22,Do Chorwacji:14,Do Grecji:12,Na Mazury:11|
1|Podróże i samochód|Co zabieramy w góry?|Buty:31,Plecak:25,Kurtkę:15,Wodę:13,Kanapki:9,Mapę:4|
1|Podróże i samochód|Jakiej marki auto widać najczęściej?|Skoda:26,Toyota:25,Volkswagen:20,Opel:14,Ford:9|
2|Podróże i samochód|Za co można dostać mandat?|Za prędkość:44,Za parkowanie:23,Za brak pasów:12,Za telefon:9,Czerwone światło:7|
2|Podróże i samochód|Co psuje się w samochodzie?|Akumulator:27,Silnik:22,Hamulce:18,Żarówka:14,Opona:12|
2|Podróże i samochód|Co kupujemy na stacji oprócz paliwa?|Hot doga:36,Kawę:27,Papierosy:13,Napój:11,Płyn do szyb:8|
2|Podróże i samochód|Czego zapominamy spakować na wyjazd?|Szczoteczki:33,Ładowarki:28,Kremu:14,Bielizny:12,Dokumentów:9|
2|Podróże i samochód|Co robimy podczas długiej jazdy autem?|Słuchamy muzyki:36,Rozmawiamy:21,Śpimy:18,Jemy:12,Śpiewamy:8|
2|Podróże i samochód|Jaką pamiątkę przywozimy z wakacji?|Magnes:41,Muszelki:19,Zdjęcia:15,Alkohol:12,Kubek:8|
3|Podróże i samochód|Czego boimy się w samolocie?|Katastrofy:35,Turbulencji:27,Wysokości:17,Startu:10,Płaczu dziecka:7|
3|Podróże i samochód|Co drażni nas u innych kierowców?|Brak migacza:29,Trąbienie:22,Wolna jazda:19,Pośpiech:15,Parkowanie:11|
1|Zdrowie i ciało|Co robimy, gdy boli nas głowa?|Bierzemy tabletkę:48,Kładziemy się:24,Pijemy wodę:13,Robimy okład:6,Idziemy na spacer:5|
1|Zdrowie i ciało|Co pomaga na przeziębienie?|Herbata z cytryną:31,Czosnek:22,Leki:18,Łóżko:14,Miód:11|
1|Zdrowie i ciało|Co myjemy najczęściej?|Ręce:48,Zęby:21,Włosy:13,Twarz:10,Nogi:4|
2|Zdrowie i ciało|Co ludzie robią w kolejce do lekarza?|Rozmawiają:28,Siedzą w telefonie:24,Narzekają:19,Czytają:14,Kłócą się:9|
2|Zdrowie i ciało|Co robimy, żeby schudnąć?|Ćwiczymy:33,Mniej jemy:28,Biegamy:18,Nie jemy słodyczy:12,Pijemy wodę:6|
2|Zdrowie i ciało|Czego boimy się u dentysty?|Bólu:37,Borowania:29,Wyrywania:15,Rachunku:10,Zastrzyku:7|
2|Zdrowie i ciało|Co pomaga zasnąć?|Książka:26,Liczenie baranów:23,Cisza:18,Ciepłe mleko:16,Tabletka:12|
3|Zdrowie i ciało|Co na starość robi się dłuższe?|Nos:28,Uszy:24,Opowieści:18,Lista leków:15,Wizyta w WC:9|
1|Zwierzęta i przyroda|Co robi kot?|Śpi:35,Miauczy:27,Mruczy:15,Łapie myszy:11,Drapie:7|
1|Zwierzęta i przyroda|Jakie zwierzę mieszka na wsi?|Krowa:36,Kura:22,Świnia:16,Koń:13,Koza:7|
1|Zwierzęta i przyroda|Jakie zwierzę zobaczymy w zoo?|Lwa:29,Słonia:27,Małpę:18,Żyrafę:15,Tygrysa:7|
1|Zwierzęta i przyroda|Z czym kojarzy się zima?|Ze śniegiem:46,Z mrozem:22,Z nartami:12,Z bałwanem:9,Z sankami:6|
1|Zwierzęta i przyroda|Z czym kojarzy się lato?|Ze słońcem:33,Z wakacjami:27,Z morzem:16,Z upałem:13,Z lodami:7|
1|Zwierzęta i przyroda|Co zbieramy w lesie?|Grzyby:52,Jagody:22,Maliny:9,Szyszki:8,Drewno:5|
1|Zwierzęta i przyroda|Co robi pies, gdy pan wraca do domu?|Merda ogonem:34,Szczeka:25,Skacze:20,Liże:12,Biegnie:7|
2|Zwierzęta i przyroda|Jakiego zwierzęcia ludzie się boją?|Pająka:34,Węża:29,Myszy:13,Szczura:11,Psa:8|
2|Zwierzęta i przyroda|Co mamy w ogródku?|Kwiaty:31,Trawę:22,Pomidory:17,Drzewa:14,Grilla:11|
3|Zwierzęta i przyroda|Co ma skrzydła, ale nie jest ptakiem?|Samolot:38,Motyl:19,Anioł:15,Nietoperz:11,Wiatrak:8,Okno:4|
3|Zwierzęta i przyroda|Jakie zwierzę jest symbolem mądrości?|Sowa:62,Słoń:11,Lis:10,Wąż:7,Delfin:6|
1|Zabawa i kultura|Co robimy w sylwestra?|Tańczymy:30,Pijemy szampana:26,Fajerwerki:22,Oglądamy TV:11,Składamy życzenia:7|
1|Zabawa i kultura|Co robimy na urodzinach?|Śpiewamy sto lat:29,Jemy tort:27,Tańczymy:16,Dajemy prezenty:15,Składamy życzenia:9|
1|Zabawa i kultura|Co jemy w kinie?|Popcorn:63,Nachosy:15,Chipsy:9,Żelki:7,Czekoladę:3|
1|Zabawa i kultura|Jaki sport Polacy oglądają najchętniej?|Piłkę nożną:42,Skoki narciarskie:22,Siatkówkę:18,Tenis:11,Żużel:4|
1|Zabawa i kultura|Na czym gra muzyk?|Na gitarze:33,Na pianinie:27,Na skrzypcach:15,Na perkusji:13,Na trąbce:7|
2|Zabawa i kultura|Co goście robią na weselu?|Tańczą:33,Piją:26,Jedzą:17,Śpiewają:10,Plotkują:8|
2|Zabawa i kultura|Co robi się na grillu?|Je kiełbasę:34,Pije piwo:26,Rozmawia:16,Smaży karkówkę:13,Odpoczywa:8|
2|Zabawa i kultura|W co gramy z rodziną?|W karty:32,W chińczyka:23,W szachy:14,W kalambury:13,W Monopoly:12|
2|Zabawa i kultura|Co widzimy w cyrku?|Klauna:35,Akrobatów:23,Żonglera:15,Zwierzęta:14,Magika:9|
2|Zabawa i kultura|Co robi publiczność na koncercie?|Śpiewa:30,Klaszcze:26,Tańczy:17,Krzyczy:13,Nagrywa:10|
3|Zabawa i kultura|Co jest w każdej komedii romantycznej?|Pocałunek:33,Ślub:22,Kłótnia:16,Deszcz:12,Przyjaciółka:11|
3|Zabawa i kultura|Czego potrzebuje bohater kryminału?|Broni:26,Śladów:23,Lupy:18,Alibi:14,Kapelusza:12|
1|Polska i PRL|Z czego słynie Kraków?|Z Wawelu:34,Ze smoka:25,Z rynku:17,Z obwarzanków:14,Z hejnału:7|
1|Polska i PRL|Z czego słynie Zakopane?|Z gór:33,Z oscypków:26,Z Krupówek:20,Ze skoczni:12,Z górali:7|
2|Polska i PRL|Co kojarzy się z PRL-em?|Kolejki:32,Kartki:23,Maluch:16,Ocet na półkach:10,Pralka Frania:9,Syrenka:5|
2|Polska i PRL|Co kiedyś stało w każdym salonie?|Meblościanka:35,Telewizor:23,Dywan:16,Paprotka:13,Kryształy:10|
2|Polska i PRL|Na co ludzie najczęściej narzekają?|Na pogodę:27,Na pieniądze:24,Na pracę:19,Na zdrowie:14,Na polityków:11|
3|Polska i PRL|Z czego Polacy są dumni?|Z historii:25,Ze sportowców:23,Z papieża:19,Z kuchni:15,Z gościnności:12|
3|Polska i PRL|Co Polak robi najlepiej?|Narzeka:33,Pracuje:21,Gotuje:16,Świętuje:14,Kombinuje:12|
3|Polska i PRL|Co było kiedyś lepsze?|Muzyka:26,Jedzenie:23,Zabawa:18,Sąsiedzi:15,Ceny:13|
1|Pieniądze i zakupy|Co można znaleźć w damskiej torebce?|Portfel:28,Szminkę:24,Telefon:19,Klucze:13,Chusteczki:9,Lusterko:4|
1|Pieniądze i zakupy|Co kupujemy w każdym tygodniu?|Chleb:35,Mleko:23,Masło:14,Jajka:13,Ser:10|
1|Pieniądze i zakupy|Co kupujemy w aptece?|Leki:41,Witaminy:20,Plastry:15,Syrop:12,Krem:8|
2|Pieniądze i zakupy|Co można robić przez telefon?|Rozmawiać:39,Pisać SMS-y:21,Robić zdjęcia:14,Grać:11,Płacić:9|
2|Pieniądze i zakupy|Co odkładamy na ostatnią chwilę?|Prezenty:28,Naukę:24,Sprzątanie:18,Rachunki:14,PIT:11|
2|Pieniądze i zakupy|Na co odkładamy pieniądze?|Na wakacje:32,Na mieszkanie:25,Na samochód:20,Na czarną godzinę:13,Na remont:7|
3|Pieniądze i zakupy|Co robi człowiek, który wygrał w totolotka?|Kupuje dom:28,Milczy o tym:23,Jedzie w podróż:19,Rzuca pracę:15,Kupuje auto:10|
3|Pieniądze i zakupy|Na co szkoda pieniędzy?|Na papierosy:32,Na mandaty:21,Na alkohol:17,Na hazard:15,Na gadżety:9|
2|Podchwytliwe|Czego uczymy się przez całe życie?|Cierpliwości:26,Języków:22,Gotowania:17,Oszczędzania:14,Prowadzenia auta:10|
3|Podchwytliwe|Jakie słowo pada w każdym horoskopie?|Miłość:32,Pieniądze:22,Zdrowie:18,Praca:12,Gwiazdy:9|
3|Podchwytliwe|Co można złamać oprócz nogi?|Serce:31,Prawo:19,Obietnicę:15,Rękę:14,Ołówek:10,Szyfr:6|
3|Podchwytliwe|Co rośnie, choć nikt tego nie podlewa?|Ceny:33,Włosy:21,Chwasty:16,Długi:12,Dzieci:11|
3|Podchwytliwe|Co można stracić w jednej chwili?|Życie:27,Pieniądze:24,Zaufanie:17,Pracę:13,Głowę:10|
3|Podchwytliwe|Co kojarzy się z numerem siedem?|Szczęście:35,Dni tygodnia:22,Krasnoludki:16,Grzechy główne:12,Cuda świata:9|
3|Podchwytliwe|Czego nie wypada robić przy stole?|Bekać:29,Mlaskać:23,Trzymać telefonu:19,Dłubać w nosie:13,Mówić z jedzeniem:11|
3|Podchwytliwe|Co można zrobić z niczego?|Zupę:24,Awanturę:23,Zabawę:17,Problem:15,Plotkę:12|
3|Podchwytliwe|Co ma ucho, a nie słyszy?|Kubek:34,Igła:26,Garnek:17,Torba:9,Dzbanek:8|
3|Podchwytliwe|Co można rzucić, nie używając rąk?|Palenie:33,Spojrzenie:19,Pracę:17,Okiem:12,Dziewczynę:10|
3|Podchwytliwe|Kto wstaje najwcześniej?|Piekarz:35,Rolnik:27,Kogut:13,Mleczarz:11,Babcia:8|
3|Podchwytliwe|Co zawsze przychodzi za późno?|Autobus:27,Wypłata:23,Mądrość:16,Pociąg:15,Przeprosiny:9|
3|Podchwytliwe|Co ma zęby, ale nie gryzie?|Grzebień:41,Piła:24,Widelec:13,Zamek:11,Zębatka:7|
3|Podchwytliwe|Co można otworzyć bez klucza?|Okno:27,Butelkę:22,Książkę:19,Lodówkę:16,Oczy:12|
3|Podchwytliwe|Co leci, choć nie ma skrzydeł?|Czas:39,Piłka:20,Balon:17,Rakieta:13,Woda:7|
`.trim().split('\n').map(l=>{const[p,k,q,o,z]=l.split('|');return{p:+p,k,q,z:z||'',o:o.split(',').map(x=>{const i=x.lastIndexOf(':');return{t:x.slice(0,i),p:+x.slice(i+1)}})}});
const FAMKAT=[...new Set(FAMILIADA.map(q=>q.k))];
