// Pytania do Familiady. p = poziom: 1 łatwy, 2 średni, 3 trudny.
// Punkty są wymyślone przez autora gry (szacunkowe), nie pochodzą z prawdziwej ankiety.
const FAMILIADA = `
1|Co stawiamy na wigilijnym stole?|Barszcz:31,Karp:26,Pierogi:18,Opłatek:9,Kompot z suszu:7,Kutia:4
1|Co wieszamy na choince?|Bombki:42,Lampki:22,Łańcuch:14,Cukierki:8,Gwiazdę:7,Aniołki:4
1|Jakie zwierzę trzymamy w domu?|Pies:41,Kot:35,Chomik:9,Rybki:7,Papuga:4,Królik:3
1|Co robimy rano po przebudzeniu?|Myjemy zęby:29,Pijemy kawę:26,Idziemy do WC:19,Jemy śniadanie:12,Ubieramy się:8
1|Co kładziemy na kanapkę?|Ser:33,Szynkę:29,Pomidora:14,Masło:11,Dżem:6,Jajko:4
1|Wymień owoc, który jest czerwony.|Jabłko:36,Truskawka:32,Wiśnia:12,Malina:9,Arbuz:5
1|Co można znaleźć w damskiej torebce?|Portfel:28,Szminkę:24,Telefon:19,Klucze:13,Chusteczki:9,Lusterko:4
1|Na co ludzie najczęściej narzekają?|Na pogodę:27,Na pieniądze:24,Na pracę:19,Na zdrowie:14,Na polityków:11
1|Co robi babcia, gdy przyjeżdżają wnuki?|Gotuje:39,Piecze ciasto:24,Przytula:14,Daje pieniądze:12,Opowiada:7
1|Jaki prezent mężczyzna dostaje na święta?|Skarpety:34,Perfumy:27,Koszulę:12,Krawat:10,Alkohol:9,Zegarek:4
1|Co zabieramy na plażę?|Ręcznik:36,Krem:21,Parawan:16,Strój kąpielowy:12,Wodę:7,Okulary:5
1|Gdzie chowamy pieniądze w domu?|W skarpecie:29,W szafie:22,Pod materacem:18,W książce:13,W sejfie:9,W słoiku:4
1|Co robimy, gdy boli nas głowa?|Bierzemy tabletkę:48,Kładziemy się:24,Pijemy wodę:13,Robimy okład:6,Idziemy na spacer:5
1|Jaką zupę Polacy jedzą najczęściej?|Rosół:41,Pomidorową:28,Żurek:11,Ogórkową:9,Barszcz:6
1|Co robi kot?|Śpi:35,Miauczy:27,Mruczy:15,Łapie myszy:11,Drapie:7
1|Z czym kojarzy się zima?|Ze śniegiem:44,Z mrozem:20,Ze świętami:15,Z nartami:10,Z bałwanem:7
1|Co robimy w sylwestra?|Tańczymy:30,Pijemy szampana:26,Fajerwerki:22,Oglądamy TV:11,Składamy życzenia:7
1|Wymień coś, co jest w każdej kuchni.|Lodówka:32,Kuchenka:24,Garnki:15,Stół:12,Zlew:9,Czajnik:5
1|Co dzieci robią na przerwie w szkole?|Biegają:31,Jedzą:25,Rozmawiają:18,Siedzą w telefonie:14,Odpisują zadania:8
1|Do czego dolewamy mleko?|Do kawy:46,Do płatków:25,Do herbaty:10,Do ciasta:9,Do kakao:6
2|Co mówi mąż, gdy żona wraca z zakupów?|Ile to kosztowało:37,Co kupiłaś:24,Znowu buty:13,Ładne:11,Co na obiad:8
2|Za co można dostać mandat?|Za prędkość:44,Za parkowanie:23,Za brak pasów:12,Za telefon:9,Czerwone światło:7
2|Co ludzie robią w kolejce do lekarza?|Rozmawiają:28,Siedzą w telefonie:24,Narzekają:19,Czytają:14,Kłócą się:9
2|Czego Polak nie wyrzuci, bo się przyda?|Reklamówek:33,Słoików:24,Kabli:16,Starych ubrań:11,Pudełek:9,Śrubek:4
2|Co psuje się w samochodzie?|Akumulator:27,Silnik:22,Hamulce:18,Żarówka:14,Opona:12
2|O co kłócą się małżeństwa?|O pieniądze:36,O sprzątanie:21,O dzieci:15,O teściową:13,O pilota:8
2|Co robimy, gdy zgaśnie światło?|Zapalamy świeczkę:37,Szukamy latarki:22,Sprawdzamy korki:18,Idziemy spać:10,Dzwonimy:7
2|Po czym poznać, że ktoś się zakochał?|Uśmiecha się:29,Buja w obłokach:22,Rumieni się:15,Nie je:12,Nosi kwiaty:10,Stroi się:6
2|Co kojarzy się z PRL-em?|Kolejki:32,Kartki:23,Maluch:16,Ocet na półkach:10,Pralka Frania:9,Syrenka:5
2|Jaki zawód budzi największe zaufanie?|Strażak:38,Lekarz:22,Pielęgniarka:15,Nauczyciel:12,Ratownik:8
2|Wymień powód spóźnienia do pracy.|Korki:36,Zaspanie:33,Autobus:13,Dzieci:9,Awaria auta:6
2|Co goście robią na weselu?|Tańczą:33,Piją:26,Jedzą:17,Śpiewają:10,Plotkują:8
2|Czego uczymy się przez całe życie?|Cierpliwości:26,Języków:22,Gotowania:17,Oszczędzania:14,Prowadzenia auta:10
2|Co można robić przez telefon?|Rozmawiać:39,Pisać SMS-y:21,Robić zdjęcia:14,Grać:11,Płacić:9
2|Co odkładamy na ostatnią chwilę?|Zakupy świąteczne:28,Naukę:24,Sprzątanie:18,Rachunki:14,PIT:11
2|Jaka rzecz zawsze ginie w domu?|Skarpetka:34,Klucze:26,Pilot:18,Okulary:11,Długopis:7
2|Co kupujemy na stacji oprócz paliwa?|Hot doga:36,Kawę:27,Papierosy:13,Napój:11,Płyn do szyb:8
3|Co robi człowiek, który wygrał w totolotka?|Kupuje dom:28,Milczy o tym:23,Jedzie w podróż:19,Rzuca pracę:15,Kupuje auto:10
3|Jakie słowo pada w każdym horoskopie?|Miłość:32,Pieniądze:22,Zdrowie:18,Praca:12,Gwiazdy:9
3|Co można złamać oprócz nogi?|Serce:31,Prawo:19,Obietnicę:15,Rękę:14,Ołówek:10,Szyfr:6
3|Co ma skrzydła, ale nie jest ptakiem?|Samolot:38,Motyl:19,Anioł:15,Nietoperz:11,Wiatrak:8,Okno:4
3|Co rośnie, choć nikt tego nie podlewa?|Ceny:33,Włosy:21,Chwasty:16,Długi:12,Dzieci:11
3|Z czego Polacy są dumni?|Z historii:25,Ze sportowców:23,Z papieża:19,Z kuchni:15,Z gościnności:12
3|Co można stracić w jednej chwili?|Życie:27,Pieniądze:24,Zaufanie:17,Pracę:13,Głowę:10
3|Co kojarzy się z numerem siedem?|Szczęście:35,Dni tygodnia:22,Krasnoludki:16,Grzechy główne:12,Cuda świata:9
3|Czego nie wypada robić przy stole?|Bekać:29,Mlaskać:23,Trzymać telefonu:19,Dłubać w nosie:13,Gadać z jedzeniem:11
3|Co można zrobić z niczego?|Zupę:24,Awanturę:23,Zabawę:17,Problem:15,Plotkę:12
3|O czym się marzy w poniedziałek?|O piątku:36,O spaniu:26,O urlopie:17,O kawie:12,O wygranej:5
3|Co ma ucho, a nie słyszy?|Kubek:34,Igła:26,Garnek:17,Torba:9,Dzbanek:8
3|Co można rzucić, nie używając rąk?|Palenie:33,Spojrzenie:19,Pracę:17,Okiem:12,Dziewczynę:10
3|Kto wstaje najwcześniej?|Piekarz:35,Rolnik:27,Kogut:13,Mleczarz:11,Babcia:8
3|Co zawsze przychodzi za późno?|Autobus:27,Wypłata:23,Mądrość:16,Pociąg:15,Przeprosiny:9
`.trim().split('\n').map(l=>{const[p,q,o]=l.split('|');return{p:+p,q,o:o.split(',').map(x=>{const i=x.lastIndexOf(':');return{t:x.slice(0,i),p:+x.slice(i+1)}})}});
