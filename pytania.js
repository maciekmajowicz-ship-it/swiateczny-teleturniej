// Tu możesz zmieniać hasła. "ok" = inne odpowiedzi, które gra też uzna.
const OBRAZY = [
 {img:'choinka',h:'Choinka',ok:['drzewko','świerk','jodła']},{img:'balwan',h:'Bałwan'},
 {img:'renifer',h:'Renifer',ok:['renifery']},{img:'piernik',h:'Pierniki',ok:['piernik','pierniczki','ciastka']},{img:'barszcz',h:'Barszcz',ok:['barszcz czerwony','barszcz z uszkami']},
 {img:'pierogi',h:'Pierogi',ok:['pieróg']},{img:'karp',h:'Karp',ok:['ryba']},{img:'szopka',h:'Szopka krakowska',ok:['szopka']},{img:'oplatek',h:'Opłatek',ok:['opłatki']},
 {img:'bombka',h:'Bombka',ok:['bombki']},{img:'sanki',h:'Sanki',ok:['sanie']},
 {img:'papiez',h:'Jan Paweł II',ok:['papież','jan paweł drugi','wojtyła','karol wojtyła']},{img:'malysz',h:'Adam Małysz',ok:['małysz']},{img:'lewandowski',h:'Robert Lewandowski',ok:['lewandowski','lewy']},
 {img:'rodowicz',h:'Maryla Rodowicz',ok:['rodowicz','maryla']},{img:'krawczyk',h:'Krzysztof Krawczyk',ok:['krawczyk']},{img:'walesa',h:'Lech Wałęsa',ok:['wałęsa']},{img:'gessler',h:'Magda Gessler',ok:['gessler']},
 {img:'palac',h:'Pałac Kultury',ok:['pałac kultury i nauki','pkin']},{img:'wawel',h:'Wawel',ok:['zamek na wawelu','zamek królewski na wawelu']},{img:'morskieoko',h:'Morskie Oko'},
 {img:'eiffel',h:'Wieża Eiffla',ok:['wieża eifla','paryż']},{img:'bigben',h:'Big Ben',ok:['londyn']},{img:'koloseum',h:'Koloseum',ok:['rzym']},
 {img:'wiewiorka',h:'Wiewiórka'},{img:'bocian',h:'Bocian'},{img:'maluch',h:'Maluch',ok:['fiat 126p','fiat 126','mały fiat','fiat']},{img:'slon',h:'Słoń'},
 {img:'makowiec',h:'Makowiec',ok:['makownik','ciasto z makiem']},{img:'kominek',h:'Kominek'},{img:'narty',h:'Narty',ok:['narciarz','narciarstwo']},
];
// Kategoria: litera -> przykładowa odpowiedź (widzisz ją tylko Ty)
const ALFABET = [
 {k:'Zawody',l:{A:'aktor, aptekarz',B:'budowlaniec, bibliotekarz',C:'cukiernik, cieśla',D:'dentysta, dziennikarz',E:'elektryk, ekonomista',F:'fryzjer, fotograf',G:'górnik, geodeta',H:'hydraulik, handlowiec',I:'informatyk, inżynier',J:'jubiler, jogin',K:'kucharz, kierowca',L:'lekarz, listonosz',M:'mechanik, murarz',N:'nauczyciel, notariusz',O:'ogrodnik, optyk',P:'piekarz, policjant',R:'rolnik, ratownik',S:'strażak, sprzedawca',T:'taksówkarz, tłumacz',U:'urzędnik, urolog',W:'weterynarz, wychowawca',Z:'zegarmistrz, zdun'}},
 {k:'Marki (auta, sklepy, jedzenie)',l:{A:'Audi, Adidas',B:'BMW, Bosch',C:'Citroen, Coca-Cola',D:'Dacia, Danone',E:'Empik, Electrolux',F:'Fiat, Ford',G:'Google, Gillette',H:'Honda, Hochland',I:'Ikea, Intel',J:'Jeep, Jacobs',K:'Kia, Knorr',L:'Lidl, Lego',M:'Mercedes, Milka',N:'Nivea, Nike',O:'Opel, Orlen',P:'Peugeot, Pepsi',R:'Renault, Rossmann',S:'Skoda, Samsung',T:'Toyota, Tymbark',U:'Uber, Umbro',W:'Wedel, Winiary',Z:'Zara, Zelmer'}},
 {k:'Imiona',l:{A:'Anna, Adam',B:'Barbara, Bartek',C:'Celina, Cezary',D:'Danuta, Darek',E:'Ewa, Edward',F:'Filip, Franciszek',G:'Grażyna, Grzegorz',H:'Halina, Henryk',I:'Irena, Igor',J:'Jan, Jadwiga',K:'Krystyna, Kasia',L:'Leszek, Lucyna',M:'Maria, Marek',N:'Natalia, Norbert',O:'Olga, Oskar',P:'Piotr, Paulina',R:'Robert, Renata',S:'Stanisław, Sylwia',T:'Teresa, Tomek',U:'Urszula, Ula',W:'Wanda, Wojtek',Z:'Zofia, Zbyszek'}},
 {k:'Jedzenie i picie',l:{A:'arbuz, ananas',B:'barszcz, bigos',C:'chleb, cebula',D:'dżem, drożdżówka',E:'eklerka, espresso',F:'frytki, fasola',G:'gołąbki, grzyby',H:'herbata, hamburger',I:'imbir, indyk',J:'jajko, jabłko',K:'karp, kompot',L:'lody, lemoniada',M:'makowiec, masło',N:'naleśniki, nektarynka',O:'ogórek, orzechy',P:'pierogi, piernik',R:'ryba, rosół',S:'sernik, sałatka',T:'tort, truskawki',U:'uszka, udko',W:'woda, winogrona',Z:'ziemniaki, zupa'}},
 {k:'Miasta w Polsce',l:{A:'Augustów, Andrychów',B:'Białystok, Bydgoszcz',C:'Częstochowa, Chorzów',D:'Dębica, Darłowo',E:'Elbląg, Ełk',F:'Frombork, Frampol',G:'Gdańsk, Gdynia',H:'Hel, Hajnówka',I:'Inowrocław, Iława',J:'Jelenia Góra, Jarosław',K:'Kraków, Katowice',L:'Lublin, Legnica',M:'Malbork, Mielec',N:'Nowy Sącz, Nysa',O:'Olsztyn, Opole',P:'Poznań, Płock',R:'Rzeszów, Radom',S:'Szczecin, Sopot',T:'Toruń, Tarnów',U:'Ustka, Ustroń',W:'Warszawa, Wrocław',Z:'Zakopane, Zamość'}},
];
// Z liter długiego słowa układa się nowe. "p" = podpowiedzi
const SLOWA = [
 {s:'KOLĘDOWANIE',p:['kolano','woda','lew','lina','kino','okno','kolęda','wino','lody','lato','koło','dno','kawa','kolano','noc','wiadro','lek','dom','kleik','indeks','idea','wanna','nowe','wilk','akwen','kolej','kwiat','olej']},
 {s:'BOŻONARODZENIE',p:['żona','noże','narodzenie','obóz','dzban','brzeg','broda','brzoza','zebra','noże','róża','rano','rana','zero','bardzo','boże','zadanie','rodzina','bar','dno','nora','dzień','barani','ziarno','ozdoba','radio','bez']},
 {s:'PIERNICZKOWY',p:['piernik','koc','krzew','piwo','wino','kino','pies','ryk','koń','nic','wieprz','kropi','piec','nerki','rower','cenik','pion','ikona','cynk','piec','krew','zero','kier','noc','owce','promyk']},
 {s:'CZEKOLADOWNIK',p:['czekolada','kolano','czek','okno','woda','kino','wino','lew','koc','kawa','oko','lina','wilk','nic','noc','lodowiec','wdowiec','cena','cień','kwiat','zdanie','lek','klan','niedola','ulica','owca','dzwon','walec']},
];
const ZDANIA = ['Choinka','Karp','Babcia','Prezent','Bałwan','Kominek','Kolęda','Pierogi','Rosół','Kot','Wakacje','Telewizor','Listonosz','Śnieg','Dentysta','Wesele','Rower','Parasol','Kościół','Kawa'];
const KALAMBURY = ['Ubieranie choinki','Lepienie pierogów','Święty Mikołaj','Lepienie bałwana','Łowienie ryb','Dzielenie się opłatkiem','Pakowanie prezentu','Jazda na nartach','Śpiewanie kolęd','Odśnieżanie samochodu','Mycie okien','Granie na gitarze','Rozmowa przez telefon','Jazda na sankach','Drapanie kota','Obieranie ziemniaków'];
