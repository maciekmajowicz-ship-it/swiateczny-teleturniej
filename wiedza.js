// Wiedza ogólna do gry „1 z 10”: poziom (1 łatwy, 2 średni, 3 trudny) | pytanie | odpowiedź. Możesz dopisywać własne.
// Stolice, pierwiastki, część książek, filmów i obrazów: Wikidane (CC0). Reszta: autor gry.
const WIEDZA = `
1|Ile nóg ma pająk?|Osiem
1|Ile dni ma rok przestępny?|366
1|Ile godzin ma doba?|24
1|Jak nazywa się najdłuższa rzeka w Polsce?|Wisła
1|Jaki jest najwyższy szczyt Polski?|Rysy
1|Które miasto było stolicą Polski przed Warszawą?|Kraków
1|Jak nazywa się hymn Polski?|Mazurek Dąbrowskiego
1|Jakie kolory ma flaga Polski?|Biały i czerwony
1|Kto napisał „Pana Tadeusza”?|Adam Mickiewicz
1|Kto napisał „Lalkę”?|Bolesław Prus
1|Kto napisał „Krzyżaków”?|Henryk Sienkiewicz
1|Kto napisał „Lokomotywę”?|Julian Tuwim
1|Jaka planeta jest najbliżej Słońca?|Merkury
1|Jaka jest największa planeta Układu Słonecznego?|Jowisz
1|Jak nazywa się naturalny satelita Ziemi?|Księżyc
1|Jakim gazem musimy oddychać, żeby żyć?|Tlenem
1|W ilu stopniach Celsjusza zamarza woda?|Zero
1|W ilu stopniach Celsjusza wrze woda na poziomie morza?|Sto
1|Jakie zwierzę jest największe na świecie?|Płetwal błękitny
1|Jakie zwierzę lądowe jest najszybsze?|Gepard
1|Jakie zwierzę jest najwyższe na świecie?|Żyrafa
1|Jak nazywa się młode krowy?|Cielę
1|Jak nazywa się młode konia?|Źrebię
1|Jak nazywa się młode owcy?|Jagnię
1|Co produkują pszczoły?|Miód
1|Jaki ptak jest w godle Polski?|Orzeł biały
1|Z czego robi się frytki?|Z ziemniaków
1|Z czego robi się twaróg?|Z mleka
1|Jaki owoc suszy się, żeby zrobić rodzynki?|Winogrona
1|Jaka przyprawa jest najdroższa na świecie?|Szafran
1|Z jakiego kraju pochodzi pizza?|Z Włoch
1|Z jakiego kraju pochodzi sushi?|Z Japonii
1|Ilu zawodników drużyny jest na boisku w piłce nożnej?|Jedenastu
1|Ilu zawodników drużyny jest na boisku w siatkówce?|Sześciu
1|Co ile lat odbywają się letnie igrzyska olimpijskie?|Co cztery lata
1|Ile kół jest na fladze olimpijskiej?|Pięć
1|W jakim sporcie zasłynął Adam Małysz?|W skokach narciarskich
1|W jakim sporcie zasłynęła Iga Świątek?|W tenisie
1|W jakim sporcie zasłynął Robert Kubica?|W wyścigach samochodowych
1|Kto pierwszy stanął na Księżycu?|Neil Armstrong
1|Jaki astronom z Torunia „wstrzymał Słońce, ruszył Ziemię”?|Mikołaj Kopernik
1|Kto odkrył polon i rad?|Maria Skłodowska-Curie z mężem
1|Na jakim instrumencie grał Fryderyk Chopin?|Na fortepianie
1|Ile strun ma zwykła gitara?|Sześć
1|Ile strun mają skrzypce?|Cztery
1|W którym roku Polska weszła do Unii Europejskiej?|2004
1|Kto był pierwszym królem Polski?|Bolesław Chrobry
1|Który władca przyjął chrzest w 966 roku?|Mieszko I
1|W którym roku wybuchła druga wojna światowa?|1939
1|Kiedy obchodzimy Święto Niepodległości?|11 listopada
1|Jaki dzień jest po Wielkiej Sobocie?|Wielkanoc
1|Ile lat ma wiek?|Sto
1|Ile lat ma dekada?|Dziesięć
1|Ile to jest tuzin?|Dwanaście
1|Ile to jest kopa?|Sześćdziesiąt
1|Ile boków ma sześciokąt?|Sześć
1|Ile stopni ma kąt prosty?|Dziewięćdziesiąt
1|Ile to jest 7 razy 8?|56
1|Ile to jest 9 razy 6?|54
1|Ile gramów ma kilogram?|Tysiąc
1|Ile centymetrów ma metr?|Sto
1|Ile dekagramów ma kilogram?|Sto
1|Jaki kolor powstanie z żółtego i niebieskiego?|Zielony
1|Jaki kolor powstanie z czerwonego i białego?|Różowy
1|Ile liter ma słowo „kot”?|Trzy
1|Jaka jest ostatnia litera polskiego alfabetu?|Ż
1|Komu w bajce rósł nos od kłamstwa?|Pinokio
1|Jaka dziewczynka niosła babci koszyk i spotkała wilka?|Czerwony Kapturek
1|Ilu krasnoludków mieszkało z Królewną Śnieżką?|Siedmiu
1|Co zgubił Kopciuszek na balu?|Pantofelek
1|Jaki miś lubi miód i mieszka w Stumilowym Lesie?|Kubuś Puchatek
1|Jak nazywa się pies z „Czterech pancernych”?|Szarik
1|Jakiego koloru jest Shrek?|Zielony
1|Kto mieszkał na Baker Street 221B?|Sherlock Holmes
1|Jaki zawód ma ktoś, kto leczy zwierzęta?|Weterynarz
1|Jaki zawód ma ktoś, kto naprawia buty?|Szewc
1|Jaki zawód ma ktoś, kto projektuje domy?|Architekt
1|Do jakiego lekarza idzie się z zębem?|Do dentysty
1|Jaki narząd pompuje krew?|Serce
1|Jaki narząd służy do oddychania?|Płuca
1|Ile palców ma człowiek u obu rąk?|Dziesięć
1|Nad jakim morzem leży Gdynia?|Nad Bałtykiem
1|W jakim mieście jest smok wawelski?|W Krakowie
1|Z jakiego miasta pochodzą pierniki kojarzone z Kopernikiem?|Z Torunia
1|W jakim mieście stoi Pałac Kultury i Nauki?|W Warszawie
1|W jakim mieście jest Spodek?|W Katowicach
1|W jakim mieście stoi Wieża Eiffla?|W Paryżu
1|W jakim kraju są piramidy w Gizie?|W Egipcie
1|Jaka waluta jest w Niemczech?|Euro
1|Jaka waluta jest w Stanach Zjednoczonych?|Dolar
1|Jaki ocean leży między Europą a Ameryką?|Atlantycki
1|Na jakim kontynencie leży Egipt?|W Afryce
1|Na jakim kontynencie żyją dziko kangury?|W Australii
1|Jaka pora roku zaczyna się w marcu?|Wiosna
1|Który miesiąc jest najkrótszy?|Luty
1|Jakie drzewo ma żołędzie?|Dąb
1|Jakie drzewo iglaste zrzuca igły na zimę?|Modrzew
1|Jakie warzywo jest głównym składnikiem bigosu?|Kapusta
1|Jakie zwierzę buduje tamy?|Bóbr
1|Jaki ptak przynosi dzieci w opowieściach?|Bocian
1|Jaki numer alarmowy działa w całej Unii Europejskiej?|112
1|Stolicą jakiego państwa jest Ankara?|Turcja
1|Stolicą jakiego państwa jest Paryż?|Francja
1|Stolicą jakiego państwa jest Waszyngton?|Stany Zjednoczone
1|Stolicą jakiego państwa jest Moskwa?|Rosja
1|Stolicą jakiego państwa jest Tokio?|Japonia
1|Stolicą jakiego państwa jest Rzym?|Włochy
1|Stolicą jakiego państwa jest Berlin?|Niemcy
1|Stolicą jakiego państwa jest Helsinki?|Finlandia
1|Stolicą jakiego państwa jest Pekin?|Chiny
1|Stolicą jakiego państwa jest Londyn?|Wielka Brytania
1|Stolicą jakiego państwa jest Madryt?|Hiszpania
1|Stolicą jakiego państwa jest Kair?|Egipt
1|Stolicą jakiego państwa jest Kijów?|Ukraina
1|Stolicą jakiego państwa jest Bruksela?|Belgia
1|Stolicą jakiego państwa jest Ateny?|Grecja
1|Stolicą jakiego państwa jest Wiedeń?|Austria
1|Stolicą jakiego państwa jest Lizbona?|Portugalia
1|Stolicą jakiego państwa jest Sztokholm?|Szwecja
1|Stolicą jakiego państwa jest Sofia?|Bułgaria
1|Stolicą jakiego państwa jest Mińsk?|Białoruś
1|Stolicą jakiego państwa jest Budapeszt?|Węgry
1|Stolicą jakiego państwa jest Zagrzeb?|Chorwacja
1|Stolicą jakiego państwa jest Praga?|Czechy
1|Stolicą jakiego państwa jest Wilno?|Litwa
1|Stolicą jakiego państwa jest Bukareszt?|Rumunia
1|Stolicą jakiego państwa jest Dublin?|Irlandia
1|Stolicą jakiego państwa jest Bratysława?|Słowacja
1|Jaki pierwiastek ma symbol Au?|Złoto
1|Jaki pierwiastek ma symbol Fe?|Żelazo
1|Jaki pierwiastek ma symbol Ag?|Srebro
1|Jaki pierwiastek ma symbol H?|Wodór
1|Jaki pierwiastek ma symbol O?|Tlen
1|Jaki pierwiastek ma symbol C?|Węgiel
1|Kto napisał „Władca Pierścieni”?|J.R.R. Tolkien
1|Kto napisał „Harry Potter i Kamień Filozoficzny”?|J.K. Rowling
1|Kto napisał „Mała syrenka”?|Hans Christian Andersen
1|Kto namalował „Dama z gronostajem”?|Leonardo da Vinci
1|Kto namalował „Mona Lisa”?|Leonardo da Vinci
2|Jaka jest druga co do długości rzeka w Polsce?|Odra
2|Jakie jest największe jezioro w Polsce?|Śniardwy
2|Jakie jest najgłębsze jezioro w Polsce?|Hańcza
2|Ile województw ma Polska?|Szesnaście
2|Z iloma państwami graniczy Polska?|Z siedmioma
2|Jaka jest stolica województwa podlaskiego?|Białystok
2|Jaka jest stolica województwa podkarpackiego?|Rzeszów
2|Jaki jest najwyższy szczyt Karkonoszy?|Śnieżka
2|Jaki jest najwyższy szczyt Bieszczadów w Polsce?|Tarnica
2|Jaki jest najwyższy szczyt świata?|Mount Everest
2|Jaki jest najwyższy szczyt Afryki?|Kilimandżaro
2|Jaki jest największy ocean?|Spokojny
2|Jakie państwo ma największą powierzchnię?|Rosja
2|Jakie jest najmniejsze państwo świata?|Watykan
2|Jaka rzeka płynie przez Paryż?|Sekwana
2|Jaka rzeka płynie przez Londyn?|Tamiza
2|Jaka rzeka płynie przez Rzym?|Tyber
2|Jaka rzeka płynie przez Wiedeń i Budapeszt?|Dunaj
2|Jaka jest największa pustynia gorąca na świecie?|Sahara
2|W jakim kraju leży Machu Picchu?|W Peru
2|W jakim kraju leży Petra?|W Jordanii
2|W jakim mieście jest Sagrada Família?|W Barcelonie
2|W jakim mieście jest Luwr?|W Paryżu
2|W jakim mieście jest Ermitaż?|W Petersburgu
2|W którym roku była bitwa pod Grunwaldem?|1410
2|W którym roku Polska odzyskała niepodległość?|1918
2|W którym roku uchwalono Konstytucję 3 maja?|1791
2|W którym roku wybuchło powstanie warszawskie?|1944
2|W którym roku wybuchło powstanie styczniowe?|1863
2|W którym roku wybuchło powstanie listopadowe?|1830
2|W którym roku Kolumb dopłynął do Ameryki?|1492
2|W którym roku upadł mur berliński?|1989
2|W którym roku człowiek wylądował na Księżycu?|1969
2|W którym roku zatonął „Titanic”?|1912
2|Który król przeniósł dwór z Krakowa do Warszawy?|Zygmunt III Waza
2|Kto był ostatnim królem Polski?|Stanisław August Poniatowski
2|Który król wygrał bitwę pod Wiedniem?|Jan III Sobieski
2|Który król „zastał Polskę drewnianą, a zostawił murowaną”?|Kazimierz Wielki
2|Kto był mężem królowej Jadwigi?|Władysław Jagiełło
2|Kto był pierwszym prezydentem USA?|Jerzy Waszyngton
2|Kto był pierwszym człowiekiem w kosmosie?|Jurij Gagarin
2|Kto był pierwszym Polakiem w kosmosie?|Mirosław Hermaszewski
2|Kto wynalazł telefon i opatentował go w 1876 roku?|Alexander Graham Bell
2|Kto wynalazł dynamit?|Alfred Nobel
2|Kto odkrył penicylinę?|Alexander Fleming
2|Kto sformułował teorię względności?|Albert Einstein
2|Kto sformułował prawo powszechnego ciążenia?|Isaac Newton
2|Kto zbudował pierwszą lampę naftową?|Ignacy Łukasiewicz
2|Kto napisał „Balladynę”?|Juliusz Słowacki
2|Kto napisał „Zemstę”?|Aleksander Fredro
2|Kto napisał „Wesele”?|Stanisław Wyspiański
2|Kto napisał „Chłopów”?|Władysław Reymont
2|Kto napisał „Ferdydurke”?|Witold Gombrowicz
2|Kto napisał „Przedwiośnie”?|Stefan Żeromski
2|Kto napisał „Solaris”?|Stanisław Lem
2|Kto napisał „Wiedźmina”?|Andrzej Sapkowski
2|Kto napisał „Romea i Julię”?|William Szekspir
2|Która polska poetka dostała Nobla w 1996 roku?|Wisława Szymborska
2|Kto namalował „Bitwę pod Grunwaldem”?|Jan Matejko
2|Kto wyrzeźbił „Dawida” we Florencji?|Michał Anioł
2|Kto skomponował „Cztery pory roku”?|Antonio Vivaldi
2|Kto skomponował operę „Halka”?|Stanisław Moniuszko
2|Kto skomponował „Czarodziejski flet”?|Wolfgang Amadeusz Mozart
2|Kto skomponował „Dla Elizy”?|Ludwig van Beethoven
2|Kto wyreżyserował „Pianistę”?|Roman Polański
2|Kto wyreżyserował „Popiół i diament”?|Andrzej Wajda
2|Kto wyreżyserował „Seksmisję”?|Juliusz Machulski
2|Kto wyreżyserował „Misia”?|Stanisław Bareja
2|Kto śpiewał „Dziwny jest ten świat”?|Czesław Niemen
2|Kto śpiewał „Małgośkę”?|Maryla Rodowicz
2|Jak nazywa się zespół Freddiego Mercury’ego?|Queen
2|Z jakiego miasta pochodzili Beatlesi?|Z Liverpoolu
2|Ile klawiszy ma standardowy fortepian?|88
2|Ile zębów ma dorosły człowiek z zębami mądrości?|32
2|Jaka jest największa kość człowieka?|Kość udowa
2|Jaki jest największy organ człowieka?|Skóra
2|Jaki organ wytwarza insulinę?|Trzustka
2|Jaka witamina powstaje w skórze na słońcu?|Witamina D
2|Jaki gaz przeważa w powietrzu?|Azot
2|Jaki jest wzór chemiczny wody?|H2O
2|Jaki jest wzór chemiczny soli kuchennej?|NaCl
2|Jaki metal jest płynny w temperaturze pokojowej?|Rtęć
2|Jaka jest najtwardsza naturalna substancja?|Diament
2|Jaką jednostką mierzy się prąd elektryczny?|Amperem
2|Jaką jednostką mierzy się siłę?|Niutonem
2|Jak nazywa się nauka o gwiazdach i planetach?|Astronomia
2|Jak nazywa się nauka o ptakach?|Ornitologia
2|Jak nazywa się nauka o owadach?|Entomologia
2|Która planeta słynie z pierścieni?|Saturn
2|Która planeta nazywana jest Czerwoną?|Mars
2|Ile planet ma Układ Słoneczny?|Osiem
2|Jaki ptak jest największy na świecie?|Struś
2|Jaki ssak potrafi aktywnie latać?|Nietoperz
2|Jaki ssak z kaczym dziobem składa jaja?|Dziobak
2|Ile serc ma ośmiornica?|Trzy
2|Jakie zwierzę jest na logo Ferrari?|Koń
2|Ile pól ma szachownica?|64
2|Ile kart ma talia do brydża?|52
2|Jaka figura szachowa porusza się tylko po skosie?|Goniec
2|Ile minut trwa mecz piłki nożnej bez dogrywki?|90
2|Ile kilometrów ma maraton, w zaokrągleniu?|42
2|W jakim kraju odbyły się pierwsze nowożytne igrzyska?|W Grecji
2|Kto zdobył złoto w rzucie młotem na trzech igrzyskach z rzędu?|Anita Włodarczyk
2|Jaka waluta jest w Japonii?|Jen
2|Jaka waluta jest w Czechach?|Korona czeska
2|Jaka waluta jest w Szwajcarii?|Frank szwajcarski
2|Jaki język jest urzędowy w Brazylii?|Portugalski
2|Jaki język jest urzędowy w Austrii?|Niemiecki
2|Kto był królem bogów w mitologii greckiej?|Zeus
2|Kto był greckim bogiem morza?|Posejdon
2|Jak nazywał się trójgłowy pies pilnujący Hadesu?|Cerber
2|Który bohater miał wrażliwą piętę?|Achilles
2|Z czego robi się tofu?|Z soi
2|Z czego robi się hummus?|Z ciecierzycy
2|Z jakiego kraju pochodzi feta?|Z Grecji
2|Ile to jest 15 procent z 200?|30
2|Ile to jest 12 do kwadratu?|144
2|Ile stopni ma suma kątów w trójkącie?|180
2|Jaka liczba rzymska oznacza 50?|L
2|Jaka liczba rzymska oznacza 500?|D
2|Stolicą jakiego państwa jest Nowe Delhi?|Indie
2|Stolicą jakiego państwa jest Canberra?|Australia
2|Stolicą jakiego państwa jest Ottawa?|Kanada
2|Stolicą jakiego państwa jest Tirana?|Albania
2|Stolicą jakiego państwa jest Brasilia?|Brazylia
2|Stolicą jakiego państwa jest Berno?|Szwajcaria
2|Stolicą jakiego państwa jest Santiago?|Chile
2|Stolicą jakiego państwa jest Teheran?|Iran
2|Stolicą jakiego państwa jest Algier?|Algieria
2|Stolicą jakiego państwa jest Buenos Aires?|Argentyna
2|Stolicą jakiego państwa jest Hanoi?|Wietnam
2|Stolicą jakiego państwa jest Bogota?|Kolumbia
2|Stolicą jakiego państwa jest Dżakarta?|Indonezja
2|Stolicą jakiego państwa jest Kabul?|Afganistan
2|Stolicą jakiego państwa jest Baku?|Azerbejdżan
2|Stolicą jakiego państwa jest Erywań?|Armenia
2|Stolicą jakiego państwa jest Islamabad?|Pakistan
2|Stolicą jakiego państwa jest Bangkok?|Tajlandia
2|Stolicą jakiego państwa jest Seul?|Korea Południowa
2|Stolicą jakiego państwa jest Reykjavik?|Islandia
2|Stolicą jakiego państwa jest Wellington?|Nowa Zelandia
2|Stolicą jakiego państwa jest Tallinn?|Estonia
2|Stolicą jakiego państwa jest Belgrad?|Serbia
2|Stolicą jakiego państwa jest Bagdad?|Irak
2|Stolicą jakiego państwa jest Rijad?|Arabia Saudyjska
2|Stolicą jakiego państwa jest Tbilisi?|Gruzja
2|Stolicą jakiego państwa jest Abudża?|Nigeria
2|Stolicą jakiego państwa jest Dhaka?|Bangladesz
2|Stolicą jakiego państwa jest Addis Abeba?|Etiopia
2|Stolicą jakiego państwa jest Caracas?|Wenezuela
2|Stolicą jakiego państwa jest Kuala Lumpur?|Malezja
2|Stolicą jakiego państwa jest Sarajewo?|Bośnia i Hercegowina
2|Jaki pierwiastek ma symbol Cu?|Miedź
2|Jaki pierwiastek ma symbol Al?|Glin
2|Jaki pierwiastek ma symbol He?|Hel
2|Jaki pierwiastek ma symbol N?|Azot
2|Jaki pierwiastek ma symbol S?|Siarka
2|Jaki pierwiastek ma symbol Li?|Lit
2|Jaki pierwiastek ma symbol Pb?|Ołów
2|Jaki pierwiastek ma symbol Sn?|Cyna
2|Jaki pierwiastek ma symbol Na?|Sód
2|Jaki pierwiastek ma symbol Hg?|Rtęć
2|Jaki pierwiastek ma symbol Be?|Beryl
2|Jaki pierwiastek ma symbol Ca?|Wapń
2|Jaki pierwiastek ma symbol Ne?|Neon
2|Jaki pierwiastek ma symbol Zn?|Cynk
2|Jaki pierwiastek ma symbol Mg?|Magnez
2|Jaki pierwiastek ma symbol Si?|Krzem
2|Jaki pierwiastek ma symbol K?|Potas
2|Jaki pierwiastek ma symbol U?|Uran
2|Jaki pierwiastek ma symbol F?|Fluor
2|Jaki pierwiastek ma symbol P?|Fosfor
2|Kto napisał „Folwark zwierzęcy”?|George Orwell
2|Kto napisał „Boska Komedia”?|Dante Alighieri
2|Kto napisał „Rok 1984”?|George Orwell
2|Kto napisał „Don Kichot”?|Miguel de Cervantes
2|Kto napisał „Mały Książę”?|Antoine de Saint-Exupéry
2|Kto napisał „Odyseja”?|Homer
2|Kto napisał „Proces”?|Franz Kafka
2|Kto napisał „Opowieść wigilijna”?|Charles Dickens
2|Kto napisał „Przygody Tomka Sawyera”?|Mark Twain
2|Kto napisał „W osiemdziesiąt dni dookoła świata”?|Juliusz Verne
2|Kto napisał „Mistrz i Małgorzata”?|Michaił Bułhakow
2|Kto napisał „Oliver Twist”?|Charles Dickens
2|Kto napisał „Kod Leonarda da Vinci”?|Dan Brown
2|Kto napisał „Faust”?|Johann Wolfgang von Goethe
2|Kto napisał „Stary człowiek i morze”?|Ernest Hemingway
2|Kto napisał „Alchemik”?|Paulo Coelho
2|Kto napisał „Wojna i pokój”?|Lew Tołstoj
2|Kto napisał „Duma i uprzedzenie”?|Jane Austen
2|Kto napisał „Zbrodnia i kara”?|Fiodor Dostojewski
2|Kto napisał „Anna Karenina”?|Lew Tołstoj
2|Kto wyreżyserował film „Lista Schindlera”?|Steven Spielberg
2|Kto wyreżyserował film „Titanic”?|James Cameron
2|Kto namalował „Guernica”?|Pablo Picasso
2|Kto namalował „Dziewczyna z perłą”?|Jan Vermeer
2|Kto namalował „Gwiaździsta noc”?|Vincent van Gogh
3|W którym roku był chrzest Polski?|966
3|W którym roku zawarto unię lubelską?|1569
3|W którym roku był pierwszy rozbiór Polski?|1772
3|W którym roku był trzeci rozbiór Polski?|1795
3|W którym roku była bitwa pod Waterloo?|1815
3|W którym roku wybuchła rewolucja francuska?|1789
3|W którym roku upadł Konstantynopol?|1453
3|W którym roku była bitwa pod Wiedniem?|1683
3|W którym roku założono Akademię Krakowską?|1364
3|Kto był ostatnim królem z dynastii Jagiellonów?|Zygmunt II August
3|Kto był pierwszym elekcyjnym królem Polski?|Henryk Walezy
3|Kto był pierwszym prezydentem Polski?|Gabriel Narutowicz
3|Jak nazywała się matka Zygmunta Augusta?|Bona Sforza
3|Kto był pierwszym cesarzem rzymskim?|Oktawian August
3|Kto dowodził wojskiem Kartaginy, które przeszło Alpy?|Hannibal
3|Kto złamał kod Enigmy razem z Różyckim i Zygalskim?|Marian Rejewski
3|Kto sformułował trzy prawa ruchu planet?|Johannes Kepler
3|Kto ułożył układ okresowy pierwiastków?|Dmitrij Mendelejew
3|Kto odkrył promienie X?|Wilhelm Röntgen
3|Kto opisał prawa dziedziczenia na grochu?|Grzegorz Mendel
3|Kto dowodził pierwszą wyprawą dookoła świata?|Ferdynand Magellan
3|Kto pierwszy dotarł na biegun południowy?|Roald Amundsen
3|Kto pierwszy zdobył Mount Everest z Tenzingiem?|Edmund Hillary
3|Kto jako pierwsza Polka zdobyła Mount Everest?|Wanda Rutkiewicz
3|Jaka jest najdłuższa rzeka w Azji?|Jangcy
3|Jakie jest najgłębsze jezioro świata?|Bajkał
3|Jaki jest najwyższy szczyt Ameryki Południowej?|Aconcagua
3|Jaki jest najwyższy szczyt Ameryki Północnej?|Denali
3|Jaka jest największa wyspa świata?|Grenlandia
3|Jaka jest najgłębsza część oceanów?|Rów Mariański
3|Jaka cieśnina oddziela Europę od Afryki?|Cieśnina Gibraltarska
3|Jaka cieśnina oddziela Azję od Ameryki?|Cieśnina Beringa
3|Nad jaką rzeką leży Kijów?|Nad Dnieprem
3|Nad jaką rzeką leży Lizbona?|Nad Tagiem
3|Nad jaką rzeką leży Bagdad?|Nad Tygrysem
3|Jaka jest stolica stanu Kalifornia?|Sacramento
3|Jaka była poprzednia stolica Brazylii?|Rio de Janeiro
3|Jaka jest waluta Węgier?|Forint
3|Jaka jest waluta Izraela?|Szekel
3|Jaka jest waluta Indii?|Rupia
3|Kto napisał „Nie-Boską komedię”?|Zygmunt Krasiński
3|Kto napisał „Treny”?|Jan Kochanowski
3|Kto napisał „Granicę”?|Zofia Nałkowska
3|Kto napisał „Sklepy cynamonowe”?|Bruno Schulz
3|Kto napisał „Medaliony”?|Zofia Nałkowska
3|Kto napisał „Inny świat”?|Gustaw Herling-Grudziński
3|Kto napisał „Dżumę”?|Albert Camus
3|Kto napisał „Makbeta”?|William Szekspir
3|Kto napisał „Świętoszka”?|Molier
3|Kto napisał „Cierpienia młodego Wertera”?|Johann Wolfgang von Goethe
3|Kto napisał „Jądro ciemności”?|Joseph Conrad
3|Za jaką powieść Reymont dostał Nobla?|Za „Chłopów”
3|Kto namalował „Babie lato”?|Józef Chełmoński
3|Kto namalował „Szał uniesień”?|Władysław Podkowiński
3|Kto namalował „Straż nocną”?|Rembrandt
3|Kto zaprojektował Sagradę Famílię?|Antoni Gaudí
3|Kto skomponował „Jezioro łabędzie”?|Piotr Czajkowski
3|Kto skomponował „Carmen”?|Georges Bizet
3|Kto skomponował „Traviatę”?|Giuseppe Verdi
3|Kto skomponował „Bolero”?|Maurice Ravel
3|Kto skomponował „Straszny dwór”?|Stanisław Moniuszko
3|Kto wyreżyserował „Dekalog”?|Krzysztof Kieślowski
3|Kto wyreżyserował „Idę”?|Paweł Pawlikowski
3|Kto wyreżyserował „Psychozę”?|Alfred Hitchcock
3|Kto wyreżyserował „Osiem i pół”?|Federico Fellini
3|Ile kości ma dorosły człowiek?|206
3|Ile chromosomów ma zdrowa komórka człowieka?|46
3|Jak nazywa się najmniejsza kość człowieka?|Strzemiączko
3|Jak nazywa się najgrubsze ścięgno człowieka?|Ścięgno Achillesa
3|Jak inaczej nazywa się witamina C?|Kwas askorbinowy
3|Jaki barwnik nadaje roślinom zielony kolor?|Chlorofil
3|Jaka jest liczba atomowa węgla?|Sześć
3|Jaki pierwiastek jest najczęstszy we wszechświecie?|Wodór
3|Jaką jednostką mierzy się opór elektryczny?|Omem
3|Jaką jednostką mierzy się częstotliwość?|Hercem
3|Jaka planeta jest najgorętsza w Układzie Słonecznym?|Wenus
3|Jaki jest największy księżyc Saturna?|Tytan
3|Jaka gwiazda jest najbliżej Słońca?|Proxima Centauri
3|Jak nazywa się nauka o grzybach?|Mykologia
3|Jak nazywa się nauka o herbach?|Heraldyka
3|Jak nazywa się nauka o monetach?|Numizmatyka
3|Jak nazywa się nauka o flagach?|Weksylologia
3|Jak nazywa się strach przed pająkami?|Arachnofobia
3|Jak nazywa się strach przed zamkniętą przestrzenią?|Klaustrofobia
3|Jak nazywa się wiersz z siedemnastu sylab z Japonii?|Haiku
3|Ile wersów ma sonet?|Czternaście
3|Jak nazywała się żona Odyseusza?|Penelopa
3|Kto był ojcem Ikara?|Dedal
3|Kto był rzymskim bogiem wojny?|Mars
3|Kto był egipskim bogiem słońca?|Ra
3|Kto był skandynawskim bogiem piorunów?|Thor
3|Ile lat trwała wojna trojańska?|Dziesięć
3|Jak nazywał się koń Aleksandra Wielkiego?|Bucefał
3|W jakim mieście co roku wręcza się Złote Lwy polskim filmom?|W Gdyni
3|W jakim mieście przyznaje się Złotą Palmę?|W Cannes
3|W jakim kraju urodził się Vincent van Gogh?|W Holandii
3|W jakim mieście urodził się Mozart?|W Salzburgu
3|W jakiej miejscowości urodził się Fryderyk Chopin?|W Żelazowej Woli
3|Ile wynosi pierwiastek z 169?|13
3|Jak nazywa się najdłuższy bok trójkąta prostokątnego?|Przeciwprostokątna
3|Jaka jest najmniejsza liczba pierwsza?|Dwa
3|Ile zer ma miliard?|Dziewięć
3|Jaka liczba rzymska oznacza rok 1410?|MCDX
3|Stolicą jakiego państwa jest Damaszek?|Syria
3|Stolicą jakiego państwa jest Nairobi?|Kenia
3|Stolicą jakiego państwa jest Rabat?|Maroko
3|Stolicą jakiego państwa jest Manila?|Filipiny
3|Stolicą jakiego państwa jest Ryga?|Łotwa
3|Stolicą jakiego państwa jest Kinszasa?|Demokratyczna Republika Konga
3|Stolicą jakiego państwa jest Chartum?|Sudan
3|Stolicą jakiego państwa jest Trypolis?|Libia
3|Stolicą jakiego państwa jest Lima?|Peru
3|Stolicą jakiego państwa jest Phnom Penh?|Kambodża
3|Stolicą jakiego państwa jest Lublana?|Słowenia
3|Stolicą jakiego państwa jest Bejrut?|Liban
3|Stolicą jakiego państwa jest Kiszyniów?|Mołdawia
3|Stolicą jakiego państwa jest Tunis?|Tunezja
3|Stolicą jakiego państwa jest Valletta?|Malta
3|Stolicą jakiego państwa jest Skopje?|Macedonia Północna
3|Stolicą jakiego państwa jest Nikozja?|Cypr
3|Stolicą jakiego państwa jest Luanda?|Angola
3|Stolicą jakiego państwa jest Akra?|Ghana
3|Stolicą jakiego państwa jest Mogadiszu?|Somalia
3|Stolicą jakiego państwa jest Katmandu?|Nepal
3|Stolicą jakiego państwa jest Montevideo?|Urugwaj
3|Stolicą jakiego państwa jest Ułan Bator?|Mongolia
3|Stolicą jakiego państwa jest Podgorica?|Czarnogóra
3|Stolicą jakiego państwa jest Biszkek?|Kirgistan
3|Stolicą jakiego państwa jest Dodoma?|Tanzania
3|Stolicą jakiego państwa jest Harare?|Zimbabwe
3|Stolicą jakiego państwa jest Antananarywa?|Madagaskar
3|Stolicą jakiego państwa jest Ndżamena?|Czad
3|Stolicą jakiego państwa jest Wientian?|Laos
3|Stolicą jakiego państwa jest Abu Zabi?|Zjednoczone Emiraty Arabskie
3|Stolicą jakiego państwa jest Windhuk?|Namibia
3|Stolicą jakiego państwa jest Quito?|Ekwador
3|Stolicą jakiego państwa jest Amman?|Jordania
3|Stolicą jakiego państwa jest Vaduz?|Liechtenstein
3|Jaki pierwiastek ma symbol Cl?|Chlor
3|Jaki pierwiastek ma symbol B?|Bor
3|Jaki pierwiastek ma symbol Ar?|Argon
3|Jaki pierwiastek ma symbol Ti?|Tytan
3|Jaki pierwiastek ma symbol Cr?|Chrom
3|Jaki pierwiastek ma symbol I?|Jod
3|Jaki pierwiastek ma symbol Co?|Kobalt
3|Jaki pierwiastek ma symbol As?|Arsen
3|Jaki pierwiastek ma symbol Mn?|Mangan
3|Jaki pierwiastek ma symbol Ni?|Nikiel
3|Jaki pierwiastek ma symbol Pt?|Platyna
3|Jaki pierwiastek ma symbol Kr?|Krypton
3|Jaki pierwiastek ma symbol V?|Wanad
3|Jaki pierwiastek ma symbol Ga?|Gal
3|Kto napisał „Alicja w Krainie Czarów”?|Lewis Carroll
3|Kto napisał „Chata wuja Toma”?|Harriet Beecher Stowe
3|Kto napisał „Pani Bovary”?|Gustave Flaubert
3|Kto napisał „Nowy wspaniały świat”?|Aldous Huxley
3|Kto napisał „Dekameron”?|Giovanni Boccaccio
3|Kto napisał „Diuna”?|Frank Herbert
3|Kto napisał „Portret Doriana Graya”?|Oscar Wilde
3|Kto napisał „Pinokio”?|Carlo Collodi
3|Kto napisał „Wielki Gatsby”?|Francis Scott Fitzgerald
3|Kto napisał „Ulisses”?|James Joyce
3|Kto napisał „Wyspa skarbów”?|Robert Louis Stevenson
3|Kto napisał „Podróże Guliwera”?|Jonathan Swift
3|Kto napisał „Buszujący w zbożu”?|J.D. Salinger
3|Kto napisał „Frankenstein”?|Mary Shelley
3|Kto napisał „Moby Dick”?|Herman Melville
3|Kto napisał „Nędznicy”?|Victor Hugo
3|Kto napisał „Sto lat samotności”?|Gabriel García Márquez
3|Kto wyreżyserował film „Incepcja”?|Christopher Nolan
3|Kto wyreżyserował film „Interstellar”?|Christopher Nolan
3|Kto wyreżyserował film „Powrót do przyszłości”?|Robert Zemeckis
3|Kto wyreżyserował film „Ojciec chrzestny”?|Francis Ford Coppola
3|Kto wyreżyserował film „Podziemny krąg”?|David Fincher
3|Kto wyreżyserował film „Dobry, zły i brzydki”?|Sergio Leone
3|Kto namalował „Pocałunek”?|Gustav Klimt
3|Kto namalował „Narodziny Wenus”?|Sandro Botticelli
3|Kto namalował „Trwałość pamięci”?|Salvador Dalí
3|Kto namalował „Impresja, wschód słońca”?|Claude Monet
3|Kto namalował „Ogród ziemskich rozkoszy”?|Hieronim Bosch
3|Kto namalował „Wolność wiodąca lud na barykady”?|Eugène Delacroix
3|Kto namalował „Śniadanie na trawie”?|Édouard Manet
3|Kto namalował „Panny z Awinionu”?|Pablo Picasso
3|Kto namalował „Panny dworskie”?|Diego Velázquez
`.trim().split('\n').map(l=>{const[p,q,o]=l.split('|');return{p:+p,q,o}});
