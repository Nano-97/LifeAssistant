// Menu della settimana, ricette e lista spesa per reparto (dal piano settimanale).
// Se il foglio manda un piano più recente (dati.piano.menu / dati.piano.spesa), l'app usa quello.
const MENU_SETTIMANE = [];
MENU_SETTIMANE.push({
  settimana: '2026-11-23',
  // 1 = lunedì ... 0 = domenica
  giorni: {
    1: { colazione: 'col-lun', pranzo: 'Mensa', spuntino: "Banana e mandorle, prima dell'allenamento", cena: 'salmone' },
    2: { colazione: 'col-mar', pranzo: 'Mensa', spuntino: 'Yogurt greco con miele', cena: 'frittata' },
    3: { colazione: 'col-mer', pranzo: 'Mensa', spuntino: 'Pane integrale con hummus', cena: 'zuppa' },
    4: { colazione: 'col-gio', pranzo: 'Mensa', spuntino: 'Mandarini e noci', cena: 'merluzzo' },
    5: { colazione: 'col-ven', pranzo: 'Mensa', spuntino: "Banana con un cucchiaio di burro d'arachidi", cena: 'libero' },
    6: { colazione: 'col-sab', pranzo: 'pasta-broccoli', spuntino: 'Yogurt greco con frutta', cena: 'burger' },
    0: { colazione: 'col-dom', pranzo: 'risotto', spuntino: 'Mela e mandorle', cena: 'piadina' }
  },
  ricette: {
    'col-lun': { nome: 'Yogurt greco con avena, banana e noci', tempo: '3 min',
      ingredienti: ['170 g di yogurt greco', "3 cucchiai di fiocchi d'avena", '1 banana', 'Una manciata di noci'], passi: ['Metti tutto in una ciotola e mescola.'] },
    'col-mar': { nome: 'Pane integrale tostato, 2 uova strapazzate, mandarini', tempo: '8 min',
      ingredienti: ['2 uova', '2 fette di pane integrale', '2 mandarini'], passi: ['Tosta il pane.', 'Strapazza le uova in padella a fuoco basso per 2-3 minuti, sala.'] },
    'col-mer': { nome: "Porridge d'avena col latte, banana e burro d'arachidi", tempo: '6 min',
      ingredienti: ["50 g di fiocchi d'avena", '250 ml di latte', '1 banana', "1 cucchiaio di burro d'arachidi"], passi: ['Cuoci avena e latte a fuoco medio per 4-5 minuti, mescolando.', "Aggiungi la banana a rondelle e il burro d'arachidi."] },
    'col-gio': { nome: 'Yogurt greco con avena, mela e mandorle', tempo: '3 min',
      ingredienti: ['170 g di yogurt greco', "3 cucchiai di fiocchi d'avena", '1 mela a pezzi', 'Una manciata di mandorle'], passi: ['Metti tutto in una ciotola e mescola.'] },
    'col-ven': { nome: 'Pane integrale tostato con ricotta e miele, un frutto', tempo: '4 min',
      ingredienti: ['2 fette di pane integrale', '80 g di ricotta', '1 cucchiaino di miele', '1 frutto'], passi: ['Tosta il pane, spalma la ricotta e un filo di miele.'] },
    'col-sab': { nome: "Porridge d'avena col latte, mela a pezzetti e noci", tempo: '6 min',
      ingredienti: ["50 g di fiocchi d'avena", '250 ml di latte', '1 mela a pezzetti', 'Una manciata di noci'], passi: ['Cuoci avena, latte e mela a fuoco medio per 5 minuti, mescolando.', 'Completa con le noci.'] },
    'col-dom': { nome: "2 uova strapazzate, pane integrale, spremuta d'arancia", tempo: '10 min',
      ingredienti: ['2 uova', '2 fette di pane integrale', '2-3 arance'], passi: ['Spremi le arance.', 'Strapazza le uova a fuoco basso 2-3 minuti e servi con il pane tostato.'] },
    salmone: {
      nome: 'Salmone al forno, patate e zucchine', tempo: '25 min',
      ingredienti: ['1 trancio di salmone (150 g)', '150 g di patate', '1 zucchina', 'Olio, sale, limone, rosmarino'],
      passi: ['Forno a 200 °C. Taglia le patate a cubetti piccoli e le zucchine a rondelle, condisci con olio, sale e rosmarino.', 'Inforna le patate per 10 minuti, poi aggiungi zucchine e salmone (sale e limone sopra).', 'Cuoci altri 12-15 minuti, finché il salmone si sfalda.']
    },
    frittata: {
      nome: 'Frittata di spinaci e ricotta, pane integrale, insalata', tempo: '20 min',
      ingredienti: ['3 uova', '150 g di spinaci (anche surgelati)', '80 g di ricotta', '1 cucchiaio di grana', 'Pane integrale, insalata mista'],
      passi: ['Salta gli spinaci in padella con un filo d\'olio per 3-4 minuti, sala.', 'Sbatti uova, ricotta e grana, unisci gli spinaci.', 'Versa in padella antiaderente, coperchio, fuoco basso 6-7 minuti; gira con un piatto e altri 2 minuti.', 'Servi con pane e insalata.']
    },
    zuppa: {
      nome: 'Pasta e lenticchie rosse con carote, in una pentola sola', tempo: '20 min',
      ingredienti: ['1/2 cipolla, 1 carota e un pezzo di sedano', '80 g di lenticchie rosse', 'Circa 700 ml di acqua o brodo', '60 g di pasta integrale (giorno di riposo)', '1 cucchiaio di grana', 'Olio', 'Pane integrale (a scelta)'],
      passi: ['Trita le verdure e soffriggile 3-4 minuti in pentola con un filo d\'olio.', 'Aggiungi le lenticchie e l\'acqua (o brodo) e cuoci 10 minuti.', 'Butta la pasta nella stessa pentola e cuoci per il tempo della confezione.', 'Finisci con il grana e un filo d\'olio a crudo.']
    },
    merluzzo: {
      nome: 'Merluzzo con pomodorini e olive, cous cous, broccoli', tempo: '20 min',
      ingredienti: ['200 g di filetti di merluzzo', '8 pomodorini', 'Una manciata di olive', '70 g di cous cous', '200 g di broccoli', 'Aglio, olio'],
      passi: ['Cuoci i broccoli a cimette in acqua salata 6-7 minuti.', 'In padella: olio, aglio, pomodorini tagliati e olive per 3 minuti, poi il merluzzo con coperchio 6-8 minuti.', 'Cous cous: stessa quantità di acqua bollente salata, copri 5 minuti e sgrana con una forchetta.']
    },
    libero: { nome: 'Pasto libero (pizza, uscita)', tempo: '', ingredienti: [], passi: ['Goditela, senza sensi di colpa.'] },
    'pasta-broccoli': {
      nome: 'Pasta integrale con broccoli, acciughe e pangrattato', tempo: '20 min',
      ingredienti: ['90 g di pasta integrale', '250 g di broccoli', '3 filetti di acciuga', '2 cucchiai di pangrattato', 'Aglio, olio, peperoncino'],
      passi: ['Cuoci i broccoli nell\'acqua della pasta per 5 minuti, poi butta la pasta nella stessa acqua.', 'In padella: olio, aglio e acciughe finché si sciolgono; tosta a parte il pangrattato.', 'Scola pasta e broccoli, saltali in padella e finisci con il pangrattato.']
    },
    burger: {
      nome: 'Burger di manzo, patate dolci al forno, insalata', tempo: '30 min',
      ingredienti: ['150 g di macinato di manzo', '1-2 patate dolci', 'Insalata', 'Sale, pepe, olio'],
      passi: ['Forno a 200 °C: patate dolci a spicchi con olio e sale per 25 minuti.', 'Forma il burger, sale e pepe; piastra o padella ben calda 3-4 minuti per lato.', 'Servi con l\'insalata.']
    },
    risotto: {
      nome: 'Risotto alla zucca e grana', tempo: '25 min',
      ingredienti: ['80 g di riso', '200 g di zucca a cubetti', '1/2 cipolla', 'Brodo vegetale caldo', '2 cucchiai di grana'],
      passi: ['Soffriggi la cipolla, aggiungi la zucca e un mestolo di brodo, cuoci 5 minuti.', 'Tosta il riso 1 minuto, poi brodo un mestolo alla volta per 16-18 minuti.', 'Fuori dal fuoco manteca con il grana.']
    },
    piadina: {
      nome: 'Piadina con bresaola, rucola e grana, yogurt con frutta', tempo: '5 min',
      ingredienti: ['1 piadina', '80 g di bresaola', 'Rucola', 'Scaglie di grana', 'Yogurt greco e frutta'],
      passi: ['Scalda la piadina in padella 1 minuto per lato.', 'Farcisci con bresaola, rucola e grana.', 'Dessert: yogurt greco con frutta.'],
      nota: "Stasera prepara anche la zuppa di lenticchie rosse e cavolo nero per mercoledì. Zuppa (2 porzioni, 40 min): 160 g di lenticchie rosse secche, 150 g di cavolo nero, 1 carota, 1/2 cipolla, 1 costa di sedano, 1 spicchio d'aglio, 1 l d'acqua o brodo vegetale, 2 cucchiai d'olio, sale. 1) Trita fini cipolla, carota e sedano; al cavolo nero togli la costola, taglialo a strisce di 1 cm e lavalo. 2) Scalda 1 cucchiaio d'olio con l'aglio schiacciato e fai appassire il trito 5 minuti a fuoco medio. 3) Aggiungi le lenticchie sciacquate, il cavolo nero e il litro d'acqua. 4) Al bollore abbassa, coperchio socchiuso, 20-25 minuti mescolando ogni tanto (mezzo bicchiere d'acqua se si asciuga). 5) Sala, togli l'aglio, dividi in 2: una in frigo per mercoledì (4 giorni), una in freezer."
    }
  },
  // Reparti nell'ordine predefinito: l'ordine dei corridoi lo sistemi dall'app.
  spesa: [
    { reparto: 'Frutta e verdura', voci: ['Banane (5)', 'Mele (4)', 'Mandarini (1 kg)', "Arance da spremuta (3)", 'Rucola (1 busta)', 'Insalata mista (2 buste)', 'Pomodorini (250 g)', 'Zucchine (2)', 'Broccoli (600 g)', 'Zucca (400 g)', 'Patate (300 g)', 'Patate dolci (2)', 'Carote (4)', 'Cipolle (2)', 'Sedano', 'Aglio', 'Limone'] },
    { reparto: 'Pane e forno', voci: ['Pane integrale', 'Piadine (1 confezione)'] },
    { reparto: 'Carne e salumi', voci: ['Macinato di manzo (150 g)', 'Bresaola (80 g)'] },
    { reparto: 'Pesce', voci: ['Salmone (1 trancio, 150 g)'] },
    { reparto: 'Latticini e uova', voci: ['Uova (10)', 'Yogurt greco bianco (1 kg)', 'Latte (1 l)', 'Ricotta (350 g)', 'Grana (150 g)'] },
    { reparto: 'Pasta, riso e cereali', voci: ['Riso da risotto (500 g)', 'Pasta integrale (500 g)', 'Cous cous (500 g)', 'Fiocchi d\'avena (500 g)'] },
    { reparto: 'Legumi e conserve', voci: ['Lenticchie rosse secche (500 g)', 'Acciughe sott\'olio', 'Olive', 'Hummus'] },
    { reparto: 'Colazione e frutta secca', voci: ['Burro d\'arachidi', 'Mandorle e noci (200 g)', 'Miele'] },
    { reparto: 'Olio, condimenti e brodo', voci: ['Pangrattato', 'Olio extravergine (se finito)', 'Brodo vegetale (se finito)'] },
    { reparto: 'Surgelati', voci: ['Filetti di merluzzo (200 g)', 'Spinaci (300 g)'] }
  ]
});

// Settimana 30/11 - 6/12: frutta e verdura di stagione.
MENU_SETTIMANE.push({
  settimana: '2026-11-30',
  giorni: {
    1: { colazione: 'c1', pranzo: 'Mensa', spuntino: 'Cachi e mandorle', cena: 'pollo' },
    2: { colazione: 'c2', pranzo: 'Mensa', spuntino: 'Yogurt greco e miele', cena: 'frittata-porri' },
    3: { colazione: 'c3', pranzo: 'Mensa', spuntino: 'Pera e pane integrale', cena: 'zuppa-cavolonero' },
    4: { colazione: 'c4', pranzo: 'Mensa', spuntino: 'Pane integrale con hummus', cena: 'merluzzo-carciofi' },
    5: { colazione: 'c5', pranzo: 'Mensa', spuntino: 'Cachi e noci', cena: 'libero' },
    6: { colazione: 'c6', pranzo: 'pasta-cavolfiore', spuntino: 'Yogurt greco e kiwi', cena: 'polpette' },
    0: { colazione: 'c7', pranzo: 'risotto-radicchio', spuntino: 'Mela e mandorle', cena: 'piadina-cotto' }
  },
  ricette: {
    c1: { nome: 'Yogurt greco con avena, kiwi e noci', tempo: '3 min', ingredienti: ['170 g di yogurt greco', "3 cucchiai di fiocchi d'avena", '1 kiwi', 'Una manciata di noci'], passi: ['Metti tutto in una ciotola e mescola.'] },
    c2: { nome: "Pane integrale, 2 uova strapazzate, spremuta d'arancia", tempo: '10 min', ingredienti: ['2 uova', '2 fette di pane integrale', '2 arance'], passi: ['Spremi le arance.', 'Strapazza le uova a fuoco basso 2-3 minuti e servi con il pane tostato.'] },
    c3: { nome: "Porridge d'avena col latte, pera e burro d'arachidi", tempo: '6 min', ingredienti: ["50 g di fiocchi d'avena", '250 ml di latte', '1 pera', "1 cucchiaio di burro d'arachidi"], passi: ['Cuoci avena e latte 4-5 minuti, mescolando.', "Aggiungi la pera a pezzetti e il burro d'arachidi."] },
    c4: { nome: 'Yogurt greco con avena, cachi e mandorle', tempo: '3 min', ingredienti: ['170 g di yogurt greco', "3 cucchiai di fiocchi d'avena", '1 cachi', 'Una manciata di mandorle'], passi: ['Metti tutto in una ciotola e mescola.'] },
    c5: { nome: 'Pane integrale con ricotta e miele, mandarini', tempo: '4 min', ingredienti: ['2 fette di pane integrale', '80 g di ricotta', '1 cucchiaino di miele', '2 mandarini'], passi: ['Tosta il pane, spalma la ricotta e un filo di miele.'] },
    c6: { nome: "Porridge d'avena col latte, mela e noci", tempo: '6 min', ingredienti: ["50 g di fiocchi d'avena", '250 ml di latte', '1 mela a pezzetti', 'Una manciata di noci'], passi: ['Cuoci avena, latte e mela 5 minuti, mescolando.', 'Completa con le noci.'] },
    c7: { nome: '2 uova strapazzate, pane integrale, kiwi', tempo: '8 min', ingredienti: ['2 uova', '2 fette di pane integrale', '1 kiwi'], passi: ['Strapazza le uova a fuoco basso 2-3 minuti e servi con il pane tostato.'] },
    "pollo": {"nome": "Pollo al limone, patate al forno, insalata di finocchi e arance", "tempo": "40 min", "ingredienti": ["180 g di petto di pollo", "250 g di patate", "1 finocchio", "1 arancia", "1/2 limone", "Rosmarino (se ce l'hai)", "1 cucchiaio e mezzo d'olio (15 g)", "Sale e pepe"], "passi": ["Accendi il forno a 200 °C ventilato. Taglia le patate a cubi di 2 cm, condiscile con 1 cucchiaino d'olio, sale e rosmarino, stendile su una teglia con carta forno e cuoci 35 minuti, girandole a metà.", "Taglia il pollo a fette spesse 1 cm. Mettilo in un piatto con il succo del mezzo limone, un po' di scorza grattugiata, 1 cucchiaino d'olio e pepe, per 10 minuti.", "Quando mancano 10 minuti alle patate, scalda bene una padella antiaderente e cuoci il pollo 3-4 minuti per lato. Nell'ultimo minuto versa la marinata e 2 cucchiai d'acqua: si forma una salsina. Sala alla fine.", "Affetta sottile il finocchio. Pela l'arancia togliendo anche la pellicina bianca e tagliala a spicchi. Condisci con 1 cucchiaino d'olio, sale e pepe."]},
    "frittata-porri": {"nome": "Frittata di porri e grana, pane integrale, radicchio", "tempo": "20 min", "ingredienti": ["3 uova", "1 porro (circa 150 g)", "20 g di grana grattugiato", "1 cucchiaio d'olio (10 g)", "1/2 cespo di radicchio", "60 g di pane integrale", "Sale, pepe, aceto"], "passi": ["Togli al porro la parte verde più dura e la radice, taglialo a rondelle di mezzo centimetro e lavalo bene sotto l'acqua.", "In una padella antiaderente da 20 cm scalda 1 cucchiaino d'olio, aggiungi il porro e 3 cucchiai d'acqua, copri e cuoci a fuoco medio 8 minuti finché è morbido.", "Sbatti le uova con il grana, un pizzico di sale e pepe. Versale sui porri, abbassa il fuoco e cuoci con il coperchio 6-7 minuti, finché la superficie è quasi rappresa.", "Girala aiutandoti con il coperchio o un piatto e cuoci ancora 2 minuti.", "Taglia il radicchio a striscioline e condiscilo con il resto dell'olio, sale e un goccio d'aceto. Servi con il pane."]},
    "zuppa-cavolonero": {"nome": "Zuppa di lenticchie rosse e cavolo nero, crostini", "tempo": "5 min (preparata domenica 29)", "ingredienti": ["1 porzione di zuppa preparata domenica", "2 fette di pane integrale", "1 filo d'olio a crudo"], "passi": ["Scalda la zuppa in un pentolino a fuoco medio per 5 minuti, mescolando. Se è troppo densa aggiungi 2-3 cucchiai d'acqua.", "Tosta il pane e aggiungi un filo d'olio a crudo."], "nota": "Preparazione di domenica (2 porzioni, 40 min): 160 g di lenticchie rosse secche, 150 g di cavolo nero, 1 carota, 1/2 cipolla, 1 costa di sedano, 1 spicchio d'aglio, 1 l d'acqua o brodo vegetale, 2 cucchiai d'olio, sale. 1) Trita fini cipolla, carota e sedano; al cavolo nero togli la costola, taglialo a strisce di 1 cm e lavalo. 2) Scalda 1 cucchiaio d'olio con l'aglio schiacciato e fai appassire il trito 5 minuti a fuoco medio. 3) Aggiungi le lenticchie sciacquate, il cavolo nero e il litro d'acqua. 4) Al bollore abbassa, coperchio socchiuso, 20-25 minuti mescolando ogni tanto (mezzo bicchiere d'acqua se si asciuga). 5) Sala, togli l'aglio, dividi in 2: una in frigo per mercoledì (4 giorni), una in freezer."},
    "merluzzo-carciofi": {"nome": "Merluzzo al forno, carciofi in padella, cous cous", "tempo": "35 min", "ingredienti": ["200 g di filetti di merluzzo", "3 carciofi (o 200 g surgelati)", "70 g di cous cous", "1/2 limone", "1 spicchio d'aglio", "1 cucchiaio e mezzo d'olio (15 g)", "Sale"], "passi": ["Accendi il forno a 200 °C.", "Carciofi freschi: togli le foglie esterne dure finché arrivi a quelle chiare, taglia le punte e pela il gambo. Dividili in 8 spicchi, togli la peluria interna e mettili in acqua con il succo di mezzo limone, così non anneriscono.", "In padella scalda 1 cucchiaino d'olio con l'aglio, aggiungi i carciofi scolati, 100 ml d'acqua e un pizzico di sale. Copri e cuoci a fuoco medio 15 minuti (10 se surgelati), finché una forchetta entra facilmente.", "Metti il merluzzo su una teglia con carta forno, condiscilo con 1 cucchiaino d'olio, sale e un po' di scorza di limone. Inforna per 12-15 minuti.", "Cous cous: mettilo in una ciotola con 1 cucchiaino d'olio e un pizzico di sale, versa sopra 100 ml d'acqua bollente, copri con un piatto per 5 minuti e sgranalo con una forchetta."], "nota": "Se il merluzzo è surgelato, mettilo in frigo a scongelare la sera prima."},
    "libero": {"nome": "Pasto libero (pizza, uscita)", "tempo": "", "ingredienti": [], "passi": ["Goditela, senza sensi di colpa."]},
    "pasta-cavolfiore": {"nome": "Pasta integrale con cavolfiore, acciughe e pangrattato", "tempo": "25 min", "ingredienti": ["90 g di pasta integrale corta", "250 g di cavolfiore", "4 filetti di acciughe sott'olio", "1 spicchio d'aglio", "20 g di pangrattato", "1 cucchiaio e mezzo d'olio (15 g)", "Peperoncino (se ti piace)"], "passi": ["Metti a bollire 2 litri d'acqua con poco sale, perché le acciughe sono già salate.", "Dividi il cavolfiore in cimette piccole, circa 2 cm.", "Tosta il pangrattato in padella con 1 cucchiaino d'olio, a fuoco medio, mescolando, per 2-3 minuti finché è dorato. Mettilo da parte.", "Butta il cavolfiore nell'acqua che bolle e cuocilo 7 minuti. Poi aggiungi la pasta nella stessa pentola e cuoci per il tempo della confezione.", "Nella padella scalda 1 cucchiaio d'olio con l'aglio schiacciato e le acciughe, a fuoco basso per 2 minuti finché si sciolgono. Togli l'aglio.", "Scola pasta e cavolfiore tenendo un mestolo d'acqua di cottura. Saltali in padella 1-2 minuti con un po' di quell'acqua, schiacciando qualche cimetta per fare una crema.", "Impiatta e cospargi con il pangrattato."]},
    "polpette": {"nome": "Polpette di manzo al sugo, spinaci saltati, pane integrale", "tempo": "35 min", "ingredienti": ["200 g di macinato di manzo", "1 uovo", "20 g di pangrattato", "10 g di grana", "250 ml di passata di pomodoro", "2 spicchi d'aglio", "300 g di spinaci", "1 cucchiaio e mezzo d'olio (15 g)", "60 g di pane integrale", "Origano, sale e pepe"], "passi": ["In una ciotola impasta con le mani macinato, uovo, pangrattato, grana, un pizzico di sale e pepe. Forma 8 polpette grandi come una noce.", "In una padella con i bordi alti scalda 1 cucchiaio d'olio con 1 spicchio d'aglio, aggiungi la passata, 100 ml d'acqua, un pizzico di sale e l'origano.", "Quando il sugo bolle metti dentro le polpette, copri e cuoci a fuoco basso 20 minuti, girandole a metà cottura.", "Spinaci freschi: lavali e cuocili in padella con 1 cucchiaino d'olio e l'altro spicchio d'aglio per 4-5 minuti, girando. Se surgelati, cuocili ancora congelati con 2 cucchiai d'acqua per 8 minuti.", "Sala gli spinaci alla fine e servi tutto con il pane per il sugo."]},
    "risotto-radicchio": {"nome": "Risotto al radicchio e grana", "tempo": "30 min", "ingredienti": ["90 g di riso da risotto (Carnaroli o Arborio)", "1/2 cespo di radicchio (circa 120 g)", "1/2 cipolla", "600 ml di brodo vegetale", "20 g di grana grattugiato", "1 cucchiaio d'olio (10 g)", "5 g di burro (se ce l'hai)"], "passi": ["Scalda il brodo in un pentolino e tienilo caldo a fuoco basso.", "Taglia il radicchio a striscioline e trita fine la cipolla.", "In una pentola scalda l'olio e fai appassire la cipolla a fuoco medio per 3 minuti.", "Aggiungi il riso e tostalo 2 minuti mescolando, poi metà del radicchio.", "Versa il brodo un mestolo alla volta, aggiungendone altro solo quando il precedente è assorbito, e mescola spesso. Ci vogliono 16-18 minuti.", "Due minuti prima della fine aggiungi il resto del radicchio.", "Togli dal fuoco, aggiungi grana e burro, mescola e lascia riposare 1 minuto con il coperchio."]},
    "piadina-cotto": {"nome": "Piadina con prosciutto cotto, rucola e ricotta", "tempo": "5 min", "ingredienti": ["1 piadina", "80 g di prosciutto cotto", "50 g di ricotta", "Rucola (circa 20 g)"], "passi": ["Scalda la piadina in una padella asciutta 1 minuto per lato.", "Spalma la ricotta su metà piadina, aggiungi prosciutto e rucola, chiudi a mezzaluna e servi subito."]}
  },
  spesa: [
    { reparto: 'Frutta e verdura', voci: ['Kiwi (6)', 'Cachi (4)', 'Pere (4)', 'Mele (3)', 'Arance (4)', 'Mandarini (1 kg)', 'Limoni (2)', 'Cavolo nero (1 mazzo)', 'Cavolfiore (1 piccolo)', 'Finocchi (2)', 'Carciofi (3, o 1 busta surgelati)', 'Porri (2)', 'Radicchio (2 cespi)', 'Spinaci (300 g)', 'Rucola (1 busta)', 'Insalata mista (1 busta)', 'Patate (500 g)', 'Carote (4)', 'Cipolle e sedano (se finiti)'] },
    { reparto: 'Pane e forno', voci: ['Pane integrale', 'Piadine (1 confezione)'] },
    { reparto: 'Carne e salumi', voci: ['Petto di pollo (200 g)', 'Macinato di manzo (200 g)', 'Prosciutto cotto (80 g)'] },
    { reparto: 'Pesce', voci: ['Merluzzo (200 g, anche surgelato)'] },
    { reparto: 'Latticini e uova', voci: ['Uova (10)', 'Yogurt greco bianco (1 kg)', 'Latte (1 l)', 'Ricotta (250 g)', 'Grana (se finito)'] },
    { reparto: 'Pasta, riso e cereali', voci: ["Avena (se finita)", 'Pasta integrale (se finita)', 'Cous cous (se finito)', 'Riso da risotto (se finito)'] },
    { reparto: 'Legumi e conserve', voci: ['Passata di pomodoro (1)', 'Hummus', 'Acciughe (se finite)'] },
    { reparto: 'Colazione e frutta secca', voci: ["Burro d'arachidi (se finito)", 'Mandorle e noci (se finite)', 'Miele (se finito)'] },
    { reparto: 'Olio, condimenti e brodo', voci: ['Pangrattato (se finito)', 'Aglio (se finito)', 'Origano (se finito)', 'Aceto (se finito)', 'Brodo vegetale, granulare o dado (se finito)'] },
    { reparto: 'Surgelati', voci: [] }
  ]
});


// Settimana 7-13 dicembre (martedì 8 festa: pranzo a casa).
MENU_SETTIMANE.push({
  "settimana": "2026-12-07",
  "giorni": {
    "1": {
      "colazione": "c1",
      "pranzo": "Mensa",
      "spuntino": "Pera e mandorle, prima dell'allenamento",
      "cena": "salmone"
    },
    "2": {
      "colazione": "c2",
      "pranzo": "pasta-ceci",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "uova-purgatorio"
    },
    "3": {
      "colazione": "c3",
      "pranzo": "Mensa",
      "spuntino": "Pane integrale e cachi, prima del padel",
      "cena": "pasta-ceci-bis"
    },
    "4": {
      "colazione": "c4",
      "pranzo": "Mensa",
      "spuntino": "Mela e noci, prima dell'allenamento",
      "cena": "tacchino"
    },
    "5": {
      "colazione": "c5",
      "pranzo": "Mensa",
      "spuntino": "Yogurt greco con miele",
      "cena": "libero"
    },
    "6": {
      "colazione": "c6",
      "pranzo": "pasta-cavolonero",
      "spuntino": "Cachi e mandorle, dopo la seduta C",
      "cena": "merluzzo-umido"
    },
    "0": {
      "colazione": "c7",
      "pranzo": "risotto-zucca",
      "spuntino": "Pane integrale con hummus",
      "cena": "piadina-bresaola"
    }
  },
  "ricette": {
    "c1": {
      "nome": "Yogurt greco con avena, kiwi e noci",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 kiwi",
        "15 g di noci"
      ],
      "passi": [
        "Taglia il kiwi a pezzetti.",
        "Metti in una ciotola yogurt, avena, kiwi e noci spezzettate e mescola."
      ]
    },
    "c2": {
      "nome": "Pane integrale, 2 uova strapazzate, spremuta d'arancia",
      "tempo": "10 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "2 arance",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Spremi le arance.",
        "Sbatti le uova con un pizzico di sale.",
        "Scalda l'olio in padella antiaderente a fuoco basso, versa le uova e mescola con una spatola per 2-3 minuti, finché sono rapprese ma ancora morbide.",
        "Servi con il pane tostato."
      ]
    },
    "c3": {
      "nome": "Porridge d'avena col latte, mela e burro d'arachidi",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 mela",
        "15 g di burro d'arachidi (1 cucchiaio)"
      ],
      "passi": [
        "Taglia la mela a cubetti di 1 cm.",
        "In un pentolino metti avena, latte e mela, porta a bollore e cuoci a fuoco basso 4-5 minuti, mescolando, finché è cremoso.",
        "Versa in una ciotola e aggiungi il burro d'arachidi."
      ]
    },
    "c4": {
      "nome": "Yogurt greco con avena, cachi e mandorle",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 cachi",
        "15 g di mandorle"
      ],
      "passi": [
        "Apri il cachi e prendi la polpa con un cucchiaio.",
        "Mescola in una ciotola con yogurt, avena e mandorle."
      ]
    },
    "c5": {
      "nome": "Pane integrale con ricotta e miele, mandarini",
      "tempo": "4 min",
      "ingredienti": [
        "60 g di pane integrale (2 fette)",
        "80 g di ricotta",
        "1 cucchiaino di miele (7 g)",
        "2 mandarini"
      ],
      "passi": [
        "Tosta il pane.",
        "Spalma la ricotta e aggiungi un filo di miele. Mandarini a parte."
      ]
    },
    "c6": {
      "nome": "Porridge d'avena col latte, pera e noci",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 pera",
        "15 g di noci"
      ],
      "passi": [
        "Taglia la pera a cubetti di 1 cm.",
        "In un pentolino cuoci avena, latte e pera 4-5 minuti a fuoco basso dal bollore, mescolando.",
        "Completa con le noci spezzettate."
      ]
    },
    "c7": {
      "nome": "2 uova strapazzate, pane integrale, kiwi",
      "tempo": "8 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "1 kiwi",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Sbatti le uova con un pizzico di sale.",
        "Cuocile in padella con l'olio a fuoco basso per 2-3 minuti, mescolando.",
        "Servi con il pane tostato e il kiwi."
      ]
    },
    "salmone": {
      "nome": "Salmone al forno con patate e broccoli",
      "tempo": "40 min",
      "ingredienti": [
        "180 g di filetto di salmone",
        "250 g di patate",
        "250 g di broccoli",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Rosmarino (se ce l'hai), sale e pepe"
      ],
      "passi": [
        "Accendi il forno a 200 °C ventilato. Taglia le patate a cubi di 2 cm, condiscile con 1 cucchiaino d'olio, sale e rosmarino, stendile su una teglia con carta forno e inforna.",
        "Dividi i broccoli in cimette di 3 cm; pela il gambo e taglialo a rondelle. Dopo 10 minuti aggiungili nella teglia accanto alle patate con 1 cucchiaino d'olio e un pizzico di sale. Gira tutto.",
        "Dopo altri 8 minuti metti nella teglia il salmone, con la pelle verso il basso, con sale, pepe, un po' di scorza di limone grattugiata e 1 cucchiaino d'olio.",
        "Cuoci ancora 12 minuti: il salmone è pronto quando si sfalda con la forchetta. Servi con il succo del mezzo limone."
      ]
    },
    "pasta-ceci": {
      "nome": "Pasta e ceci (2 porzioni: una per mercoledì)",
      "tempo": "35 min",
      "ingredienti": [
        "160 g di pasta corta (ditalini o mista)",
        "1 scatola di ceci da 400 g (240 g sgocciolati)",
        "1/2 cipolla",
        "1 carota",
        "1 spicchio d'aglio",
        "1 rametto di rosmarino",
        "30 g di passata di pomodoro (2 cucchiai)",
        "700 ml di brodo vegetale caldo",
        "2 cucchiai d'olio (20 g)",
        "20 g di grana grattugiato",
        "Sale e pepe"
      ],
      "passi": [
        "Trita fini cipolla e carota.",
        "In una pentola scalda 1 cucchiaio d'olio con l'aglio schiacciato e il rosmarino, aggiungi il trito e fallo appassire a fuoco medio per 5 minuti.",
        "Aggiungi i ceci sciacquati e la passata, mescola per 2 minuti.",
        "Versa il brodo, porta a bollore e cuoci 10 minuti. Togli aglio e rosmarino e frulla metà dei ceci con il frullatore a immersione (o schiacciali con una forchetta): la base diventa cremosa.",
        "Butta la pasta direttamente nella pentola e cuocila per il tempo della confezione più 1-2 minuti, mescolando spesso. Se si asciuga troppo aggiungi mezzo bicchiere d'acqua calda. Assaggia e sala.",
        "Servi una porzione con l'olio rimasto a crudo, metà del grana e pepe. Metti l'altra in un contenitore in frigo per mercoledì sera (si tiene 3 giorni)."
      ],
      "nota": "Martedì 8 è festa (Immacolata): niente mensa, pranzo a casa."
    },
    "uova-purgatorio": {
      "nome": "Uova in purgatorio, pane integrale, insalata di finocchi",
      "tempo": "20 min",
      "ingredienti": [
        "2 uova",
        "250 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "60 g di pane integrale",
        "1 finocchio",
        "1/2 limone",
        "1 cucchiaio d'olio (10 g)",
        "Origano e sale"
      ],
      "passi": [
        "In una padella da 20 cm scalda 1 cucchiaino d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale e l'origano e cuoci 8 minuti a fuoco medio-basso.",
        "Togli l'aglio, fai due incavi nel sugo con un cucchiaio e rompi un uovo in ciascuno.",
        "Copri e cuoci 6-7 minuti a fuoco basso, finché l'albume è bianco e il tuorlo ancora morbido.",
        "Intanto affetta sottile il finocchio e condiscilo con il resto dell'olio, sale e il succo di limone.",
        "Servi con il pane tostato per la scarpetta."
      ]
    },
    "pasta-ceci-bis": {
      "nome": "Pasta e ceci (la porzione di martedì)",
      "tempo": "5 min",
      "ingredienti": [
        "1 porzione di pasta e ceci preparata martedì",
        "1 filo d'olio a crudo",
        "10 g di grana",
        "2 mandarini"
      ],
      "passi": [
        "Scalda la pasta e ceci in un pentolino con 50 ml d'acqua, 4-5 minuti a fuoco medio, mescolando.",
        "Completa con olio a crudo e grana. Mandarini come dessert."
      ],
      "nota": "Sera del padel: cena pronta in 5 minuti al rientro."
    },
    "tacchino": {
      "nome": "Tacchino al limone, broccoli all'aglio e riso",
      "tempo": "25 min",
      "ingredienti": [
        "180 g di fettine di petto di tacchino",
        "70 g di riso basmati",
        "300 g di broccoli",
        "1 spicchio d'aglio",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Sale e pepe"
      ],
      "passi": [
        "Metti a bollire 1 litro d'acqua salata e cuoci il riso 10-12 minuti, poi scolalo.",
        "Dividi i broccoli in cimette. In padella scalda 1 cucchiaino d'olio con l'aglio, aggiungi i broccoli, 100 ml d'acqua e un pizzico di sale, copri e cuoci 8-10 minuti a fuoco medio. Togli il coperchio negli ultimi 2 minuti per asciugare.",
        "Scalda bene un'altra padella con 1 cucchiaino d'olio e cuoci il tacchino 2-3 minuti per lato.",
        "Negli ultimi 30 secondi versa il succo del mezzo limone e 2 cucchiai d'acqua: si forma una salsina. Sala, pepa e servi con riso e broccoli, con il resto dell'olio a crudo."
      ]
    },
    "libero": {
      "nome": "Pasto libero (pizza, uscita)",
      "tempo": "",
      "ingredienti": [],
      "passi": [
        "Goditela, senza sensi di colpa."
      ]
    },
    "pasta-cavolonero": {
      "nome": "Pasta integrale con cavolo nero, salsiccia e grana",
      "tempo": "25 min",
      "ingredienti": [
        "90 g di pasta integrale corta",
        "1 salsiccia (circa 100 g)",
        "150 g di cavolo nero (mezzo mazzo)",
        "1 spicchio d'aglio",
        "15 g di grana grattugiato",
        "1 cucchiaino d'olio (4 g)",
        "Peperoncino (se ti piace)"
      ],
      "passi": [
        "Metti a bollire 2 litri d'acqua con il sale.",
        "Al cavolo nero togli la costola centrale, taglia le foglie a strisce di 1 cm e lavale. Buttale nell'acqua che bolle e dopo 5 minuti aggiungi la pasta: cuoci per il tempo della confezione.",
        "Intanto togli il budello alla salsiccia e sbriciolala in padella con l'olio e l'aglio. Cuoci 6-7 minuti a fuoco medio, finché è dorata. Togli l'aglio.",
        "Scola pasta e cavolo nero tenendo mezzo mestolo d'acqua di cottura. Saltali 1 minuto in padella con la salsiccia e l'acqua tenuta da parte.",
        "Togli dal fuoco, aggiungi il grana e il peperoncino e mescola."
      ]
    },
    "merluzzo-umido": {
      "nome": "Merluzzo in umido al pomodoro, pane integrale, radicchio",
      "tempo": "25 min",
      "ingredienti": [
        "200 g di filetti di merluzzo",
        "200 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "6 olive (se ce le hai)",
        "60 g di pane integrale",
        "1/2 cespo di radicchio",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Origano, sale, aceto"
      ],
      "passi": [
        "In una padella con i bordi alti scalda 1 cucchiaio d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale, origano e olive e cuoci 5 minuti.",
        "Taglia il merluzzo in 3-4 pezzi e adagialo nel sugo. Copri e cuoci 8-10 minuti a fuoco basso, senza girarlo, finché si sfalda.",
        "Taglia il radicchio a striscioline e condiscilo con il resto dell'olio, sale e un goccio d'aceto.",
        "Servi con il pane per il sugo."
      ],
      "nota": "Se il merluzzo è surgelato, mettilo in frigo a scongelare venerdì sera."
    },
    "risotto-zucca": {
      "nome": "Risotto alla zucca e rosmarino",
      "tempo": "30 min",
      "ingredienti": [
        "90 g di riso da risotto (Carnaroli o Arborio)",
        "200 g di zucca già pulita",
        "1/2 cipolla",
        "600 ml di brodo vegetale",
        "20 g di grana grattugiato",
        "1 cucchiaio d'olio (10 g)",
        "5 g di burro (se ce l'hai)",
        "Rosmarino"
      ],
      "passi": [
        "Scalda il brodo in un pentolino e tienilo caldo a fuoco basso.",
        "Taglia la zucca a cubetti di 1 cm e trita fine la cipolla.",
        "In una pentola scalda l'olio e fai appassire la cipolla a fuoco medio per 3 minuti. Aggiungi la zucca, il rosmarino e un mestolo di brodo e cuoci 8 minuti, finché la zucca è morbida; schiacciane metà con il cucchiaio.",
        "Aggiungi il riso e mescola 1 minuto.",
        "Versa il brodo un mestolo alla volta, aggiungendone altro solo quando il precedente è assorbito, e mescola spesso. Ci vogliono 16-18 minuti.",
        "Togli dal fuoco, aggiungi grana e burro, mescola e lascia riposare 1 minuto con il coperchio."
      ]
    },
    "piadina-bresaola": {
      "nome": "Piadina con bresaola, rucola e grana",
      "tempo": "5 min",
      "ingredienti": [
        "1 piadina",
        "70 g di bresaola",
        "20 g di rucola",
        "20 g di grana a scaglie",
        "1/2 limone"
      ],
      "passi": [
        "Scalda la piadina in una padella asciutta 1 minuto per lato.",
        "Farcisci metà piadina con bresaola, rucola e grana, aggiungi qualche goccia di limone, chiudi a mezzaluna e servi subito."
      ]
    }
  },
  "spesa": [
    {
      "reparto": "Frutta e verdura",
      "voci": [
        "Kiwi (5)",
        "Cachi (4)",
        "Pere (3)",
        "Mele (3)",
        "Arance (4)",
        "Mandarini (1 kg)",
        "Limoni (2)",
        "Broccoli (2, circa 600 g)",
        "Finocchi (1)",
        "Cavolo nero (1 mazzo, se finito)",
        "Radicchio (1 cespo)",
        "Zucca (1 spicchio, circa 300 g)",
        "Rucola (1 busta)",
        "Patate (300 g)",
        "Carote e cipolle (se finite)"
      ]
    },
    {
      "reparto": "Pane e forno",
      "voci": [
        "Pane integrale",
        "Piadine (se finite)"
      ]
    },
    {
      "reparto": "Carne e salumi",
      "voci": [
        "Fettine di petto di tacchino (180 g)",
        "Salsiccia (1, circa 100 g)",
        "Bresaola (70 g)"
      ]
    },
    {
      "reparto": "Pesce",
      "voci": [
        "Filetto di salmone (180 g)",
        "Merluzzo (200 g, anche surgelato)"
      ]
    },
    {
      "reparto": "Latticini e uova",
      "voci": [
        "Uova (6)",
        "Yogurt greco bianco (1 kg)",
        "Latte (1 l)",
        "Ricotta (100 g)",
        "Grana (se finito)"
      ]
    },
    {
      "reparto": "Pasta, riso e cereali",
      "voci": [
        "Pasta corta, ditalini o mista (500 g)",
        "Riso basmati (se finito)",
        "Riso da risotto (se finito)",
        "Pasta integrale (se finita)",
        "Avena (se finita)"
      ]
    },
    {
      "reparto": "Legumi e conserve",
      "voci": [
        "Ceci in scatola (1 da 400 g)",
        "Passata di pomodoro (1)",
        "Hummus",
        "Olive (facoltative)"
      ]
    },
    {
      "reparto": "Colazione e frutta secca",
      "voci": [
        "Burro d'arachidi (se finito)",
        "Mandorle e noci (se finite)",
        "Miele (se finito)"
      ]
    },
    {
      "reparto": "Olio, condimenti e brodo",
      "voci": [
        "Brodo vegetale (se finito)",
        "Aglio (se finito)",
        "Rosmarino (se non ce l'hai)"
      ]
    },
    {
      "reparto": "Surgelati",
      "voci": []
    }
  ]
});


// Settimana 14-20 dicembre: ripete la settimana precedente, saltata.
MENU_SETTIMANE.push({
  "settimana": "2026-12-14",
  "giorni": {
    "1": {
      "colazione": "c1",
      "pranzo": "Mensa",
      "spuntino": "Pera e mandorle, prima dell'allenamento",
      "cena": "salmone"
    },
    "2": {
      "colazione": "c2",
      "pranzo": "Mensa",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "pasta-ceci"
    },
    "3": {
      "colazione": "c3",
      "pranzo": "Mensa",
      "spuntino": "Pane integrale e cachi, prima del padel",
      "cena": "pasta-ceci-bis"
    },
    "4": {
      "colazione": "c4",
      "pranzo": "Mensa",
      "spuntino": "Mela e noci, prima dell'allenamento",
      "cena": "tacchino"
    },
    "5": {
      "colazione": "c5",
      "pranzo": "Mensa",
      "spuntino": "Yogurt greco con miele",
      "cena": "libero"
    },
    "6": {
      "colazione": "c6",
      "pranzo": "pasta-cavolonero",
      "spuntino": "Cachi e mandorle, dopo la seduta C",
      "cena": "merluzzo-umido"
    },
    "0": {
      "colazione": "c7",
      "pranzo": "risotto-zucca",
      "spuntino": "Pane integrale con hummus",
      "cena": "uova-purgatorio"
    }
  },
  "ricette": {
    "c1": {
      "nome": "Yogurt greco con avena, kiwi e noci",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 kiwi",
        "15 g di noci"
      ],
      "passi": [
        "Taglia il kiwi a pezzetti.",
        "Metti in una ciotola yogurt, avena, kiwi e noci spezzettate e mescola."
      ]
    },
    "c2": {
      "nome": "Pane integrale, 2 uova strapazzate, spremuta d'arancia",
      "tempo": "10 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "2 arance",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Spremi le arance.",
        "Sbatti le uova con un pizzico di sale.",
        "Scalda l'olio in padella antiaderente a fuoco basso, versa le uova e mescola con una spatola per 2-3 minuti, finché sono rapprese ma ancora morbide.",
        "Servi con il pane tostato."
      ]
    },
    "c3": {
      "nome": "Porridge d'avena col latte, mela e burro d'arachidi",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 mela",
        "15 g di burro d'arachidi (1 cucchiaio)"
      ],
      "passi": [
        "Taglia la mela a cubetti di 1 cm.",
        "In un pentolino metti avena, latte e mela, porta a bollore e cuoci a fuoco basso 4-5 minuti, mescolando, finché è cremoso.",
        "Versa in una ciotola e aggiungi il burro d'arachidi."
      ]
    },
    "c4": {
      "nome": "Yogurt greco con avena, cachi e mandorle",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 cachi",
        "15 g di mandorle"
      ],
      "passi": [
        "Apri il cachi e prendi la polpa con un cucchiaio.",
        "Mescola in una ciotola con yogurt, avena e mandorle."
      ]
    },
    "c5": {
      "nome": "Pane integrale con ricotta e miele, mandarini",
      "tempo": "4 min",
      "ingredienti": [
        "60 g di pane integrale (2 fette)",
        "80 g di ricotta",
        "1 cucchiaino di miele (7 g)",
        "2 mandarini"
      ],
      "passi": [
        "Tosta il pane.",
        "Spalma la ricotta e aggiungi un filo di miele. Mandarini a parte."
      ]
    },
    "c6": {
      "nome": "Porridge d'avena col latte, pera e noci",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 pera",
        "15 g di noci"
      ],
      "passi": [
        "Taglia la pera a cubetti di 1 cm.",
        "In un pentolino cuoci avena, latte e pera 4-5 minuti a fuoco basso dal bollore, mescolando.",
        "Completa con le noci spezzettate."
      ]
    },
    "c7": {
      "nome": "2 uova strapazzate, pane integrale, kiwi",
      "tempo": "8 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "1 kiwi",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Sbatti le uova con un pizzico di sale.",
        "Cuocile in padella con l'olio a fuoco basso per 2-3 minuti, mescolando.",
        "Servi con il pane tostato e il kiwi."
      ]
    },
    "salmone": {
      "nome": "Salmone al forno con patate e broccoli",
      "tempo": "40 min",
      "ingredienti": [
        "180 g di filetto di salmone",
        "250 g di patate",
        "250 g di broccoli",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Rosmarino (se ce l'hai), sale e pepe"
      ],
      "passi": [
        "Accendi il forno a 200 °C ventilato. Taglia le patate a cubi di 2 cm, condiscile con 1 cucchiaino d'olio, sale e rosmarino, stendile su una teglia con carta forno e inforna.",
        "Dividi i broccoli in cimette di 3 cm; pela il gambo e taglialo a rondelle. Dopo 10 minuti aggiungili nella teglia accanto alle patate con 1 cucchiaino d'olio e un pizzico di sale. Gira tutto.",
        "Dopo altri 8 minuti metti nella teglia il salmone, con la pelle verso il basso, con sale, pepe, un po' di scorza di limone grattugiata e 1 cucchiaino d'olio.",
        "Cuoci ancora 12 minuti: il salmone è pronto quando si sfalda con la forchetta. Servi con il succo del mezzo limone."
      ]
    },
    "pasta-ceci": {
      "nome": "Pasta e ceci (2 porzioni: una per mercoledì)",
      "tempo": "35 min",
      "ingredienti": [
        "160 g di pasta corta (ditalini o mista)",
        "1 scatola di ceci da 400 g (240 g sgocciolati)",
        "1/2 cipolla",
        "1 carota",
        "1 spicchio d'aglio",
        "1 rametto di rosmarino",
        "30 g di passata di pomodoro (2 cucchiai)",
        "700 ml di brodo vegetale caldo",
        "2 cucchiai d'olio (20 g)",
        "20 g di grana grattugiato",
        "Sale e pepe"
      ],
      "passi": [
        "Trita fini cipolla e carota.",
        "In una pentola scalda 1 cucchiaio d'olio con l'aglio schiacciato e il rosmarino, aggiungi il trito e fallo appassire a fuoco medio per 5 minuti.",
        "Aggiungi i ceci sciacquati e la passata, mescola per 2 minuti.",
        "Versa il brodo, porta a bollore e cuoci 10 minuti. Togli aglio e rosmarino e frulla metà dei ceci con il frullatore a immersione (o schiacciali con una forchetta): la base diventa cremosa.",
        "Butta la pasta direttamente nella pentola e cuocila per il tempo della confezione più 1-2 minuti, mescolando spesso. Se si asciuga troppo aggiungi mezzo bicchiere d'acqua calda. Assaggia e sala.",
        "Servi una porzione con l'olio rimasto a crudo, metà del grana e pepe. Metti l'altra in un contenitore in frigo per mercoledì sera (si tiene 3 giorni)."
      ]
    },
    "uova-purgatorio": {
      "nome": "Uova in purgatorio, pane integrale, insalata di finocchi",
      "tempo": "20 min",
      "ingredienti": [
        "2 uova",
        "250 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "60 g di pane integrale",
        "1 finocchio",
        "1/2 limone",
        "1 cucchiaio d'olio (10 g)",
        "Origano e sale"
      ],
      "passi": [
        "In una padella da 20 cm scalda 1 cucchiaino d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale e l'origano e cuoci 8 minuti a fuoco medio-basso.",
        "Togli l'aglio, fai due incavi nel sugo con un cucchiaio e rompi un uovo in ciascuno.",
        "Copri e cuoci 6-7 minuti a fuoco basso, finché l'albume è bianco e il tuorlo ancora morbido.",
        "Intanto affetta sottile il finocchio e condiscilo con il resto dell'olio, sale e il succo di limone.",
        "Servi con il pane tostato per la scarpetta."
      ]
    },
    "pasta-ceci-bis": {
      "nome": "Pasta e ceci (la porzione di martedì)",
      "tempo": "5 min",
      "ingredienti": [
        "1 porzione di pasta e ceci preparata martedì",
        "1 filo d'olio a crudo",
        "10 g di grana",
        "2 mandarini"
      ],
      "passi": [
        "Scalda la pasta e ceci in un pentolino con 50 ml d'acqua, 4-5 minuti a fuoco medio, mescolando.",
        "Completa con olio a crudo e grana. Mandarini come dessert."
      ],
      "nota": "Sera del padel: cena pronta in 5 minuti al rientro."
    },
    "tacchino": {
      "nome": "Tacchino al limone, broccoli all'aglio e riso",
      "tempo": "25 min",
      "ingredienti": [
        "180 g di fettine di petto di tacchino",
        "70 g di riso basmati",
        "300 g di broccoli",
        "1 spicchio d'aglio",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Sale e pepe"
      ],
      "passi": [
        "Metti a bollire 1 litro d'acqua salata e cuoci il riso 10-12 minuti, poi scolalo.",
        "Dividi i broccoli in cimette. In padella scalda 1 cucchiaino d'olio con l'aglio, aggiungi i broccoli, 100 ml d'acqua e un pizzico di sale, copri e cuoci 8-10 minuti a fuoco medio. Togli il coperchio negli ultimi 2 minuti per asciugare.",
        "Scalda bene un'altra padella con 1 cucchiaino d'olio e cuoci il tacchino 2-3 minuti per lato.",
        "Negli ultimi 30 secondi versa il succo del mezzo limone e 2 cucchiai d'acqua: si forma una salsina. Sala, pepa e servi con riso e broccoli, con il resto dell'olio a crudo."
      ]
    },
    "libero": {
      "nome": "Pasto libero (pizza, uscita)",
      "tempo": "",
      "ingredienti": [],
      "passi": [
        "Goditela, senza sensi di colpa."
      ]
    },
    "pasta-cavolonero": {
      "nome": "Pasta integrale con cavolo nero, salsiccia e grana",
      "tempo": "25 min",
      "ingredienti": [
        "90 g di pasta integrale corta",
        "1 salsiccia (circa 100 g)",
        "150 g di cavolo nero (mezzo mazzo)",
        "1 spicchio d'aglio",
        "15 g di grana grattugiato",
        "1 cucchiaino d'olio (4 g)",
        "Peperoncino (se ti piace)"
      ],
      "passi": [
        "Metti a bollire 2 litri d'acqua con il sale.",
        "Al cavolo nero togli la costola centrale, taglia le foglie a strisce di 1 cm e lavale. Buttale nell'acqua che bolle e dopo 5 minuti aggiungi la pasta: cuoci per il tempo della confezione.",
        "Intanto togli il budello alla salsiccia e sbriciolala in padella con l'olio e l'aglio. Cuoci 6-7 minuti a fuoco medio, finché è dorata. Togli l'aglio.",
        "Scola pasta e cavolo nero tenendo mezzo mestolo d'acqua di cottura. Saltali 1 minuto in padella con la salsiccia e l'acqua tenuta da parte.",
        "Togli dal fuoco, aggiungi il grana e il peperoncino e mescola."
      ]
    },
    "merluzzo-umido": {
      "nome": "Merluzzo in umido al pomodoro, pane integrale, radicchio",
      "tempo": "25 min",
      "ingredienti": [
        "200 g di filetti di merluzzo",
        "200 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "6 olive (se ce le hai)",
        "60 g di pane integrale",
        "1/2 cespo di radicchio",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Origano, sale, aceto"
      ],
      "passi": [
        "In una padella con i bordi alti scalda 1 cucchiaio d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale, origano e olive e cuoci 5 minuti.",
        "Taglia il merluzzo in 3-4 pezzi e adagialo nel sugo. Copri e cuoci 8-10 minuti a fuoco basso, senza girarlo, finché si sfalda.",
        "Taglia il radicchio a striscioline e condiscilo con il resto dell'olio, sale e un goccio d'aceto.",
        "Servi con il pane per il sugo."
      ],
      "nota": "Se il merluzzo è surgelato, mettilo in frigo a scongelare venerdì sera."
    },
    "risotto-zucca": {
      "nome": "Risotto alla zucca e rosmarino",
      "tempo": "30 min",
      "ingredienti": [
        "90 g di riso da risotto (Carnaroli o Arborio)",
        "200 g di zucca già pulita",
        "1/2 cipolla",
        "600 ml di brodo vegetale",
        "20 g di grana grattugiato",
        "1 cucchiaio d'olio (10 g)",
        "5 g di burro (se ce l'hai)",
        "Rosmarino"
      ],
      "passi": [
        "Scalda il brodo in un pentolino e tienilo caldo a fuoco basso.",
        "Taglia la zucca a cubetti di 1 cm e trita fine la cipolla.",
        "In una pentola scalda l'olio e fai appassire la cipolla a fuoco medio per 3 minuti. Aggiungi la zucca, il rosmarino e un mestolo di brodo e cuoci 8 minuti, finché la zucca è morbida; schiacciane metà con il cucchiaio.",
        "Aggiungi il riso e mescola 1 minuto.",
        "Versa il brodo un mestolo alla volta, aggiungendone altro solo quando il precedente è assorbito, e mescola spesso. Ci vogliono 16-18 minuti.",
        "Togli dal fuoco, aggiungi grana e burro, mescola e lascia riposare 1 minuto con il coperchio."
      ]
    }
  },
  "spesa": [
    {
      "reparto": "Frutta e verdura",
      "voci": [
        "Kiwi (5)",
        "Cachi (4)",
        "Pere (3)",
        "Mele (3)",
        "Arance (4)",
        "Mandarini (1 kg)",
        "Limoni (2)",
        "Broccoli (2, circa 600 g)",
        "Finocchi (1)",
        "Cavolo nero (1 mazzo, se finito)",
        "Radicchio (1 cespo)",
        "Zucca (1 spicchio, circa 300 g)",
        "Patate (300 g)",
        "Carote e cipolle (se finite)"
      ]
    },
    {
      "reparto": "Pane e forno",
      "voci": [
        "Pane integrale"
      ]
    },
    {
      "reparto": "Carne e salumi",
      "voci": [
        "Fettine di petto di tacchino (180 g)",
        "Salsiccia (1, circa 100 g)"
      ]
    },
    {
      "reparto": "Pesce",
      "voci": [
        "Filetto di salmone (180 g)",
        "Merluzzo (200 g, anche surgelato)"
      ]
    },
    {
      "reparto": "Latticini e uova",
      "voci": [
        "Uova (6)",
        "Yogurt greco bianco (1 kg)",
        "Latte (1 l)",
        "Ricotta (100 g)",
        "Grana (se finito)"
      ]
    },
    {
      "reparto": "Pasta, riso e cereali",
      "voci": [
        "Pasta corta, ditalini o mista (500 g)",
        "Riso basmati (se finito)",
        "Riso da risotto (se finito)",
        "Pasta integrale (se finita)",
        "Avena (se finita)"
      ]
    },
    {
      "reparto": "Legumi e conserve",
      "voci": [
        "Ceci in scatola (1 da 400 g)",
        "Passata di pomodoro (1)",
        "Hummus",
        "Olive (facoltative)"
      ]
    },
    {
      "reparto": "Colazione e frutta secca",
      "voci": [
        "Burro d'arachidi (se finito)",
        "Mandorle e noci (se finite)",
        "Miele (se finito)"
      ]
    },
    {
      "reparto": "Olio, condimenti e brodo",
      "voci": [
        "Brodo vegetale (se finito)",
        "Aglio (se finito)",
        "Rosmarino (se non ce l'hai)"
      ]
    },
    {
      "reparto": "Surgelati",
      "voci": []
    }
  ]
});


// Settimana 21-27 dicembre (Natale): settimana leggera, 24-26 feste.
MENU_SETTIMANE.push({
  "settimana": "2026-12-21",
  "giorni": {
    "1": {
      "colazione": "c1",
      "pranzo": "Mensa",
      "spuntino": "Pera e mandorle, prima dell'allenamento",
      "cena": "salmone"
    },
    "2": {
      "colazione": "c2",
      "pranzo": "Mensa",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "pasta-ceci"
    },
    "3": {
      "colazione": "c3",
      "pranzo": "Mensa",
      "spuntino": "Pane integrale e cachi, prima del padel",
      "cena": "pasta-ceci-bis"
    },
    "4": {
      "colazione": "c4",
      "pranzo": "Mensa",
      "spuntino": "Mela e noci",
      "cena": "feste"
    },
    "5": {
      "colazione": "c5",
      "pranzo": "feste",
      "spuntino": "Mandarini",
      "cena": "feste"
    },
    "6": {
      "colazione": "c6",
      "pranzo": "feste",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "uova-purgatorio"
    },
    "0": {
      "colazione": "c7",
      "pranzo": "risotto-zucca",
      "spuntino": "Pane integrale con hummus",
      "cena": "merluzzo-umido"
    }
  },
  "ricette": {
    "c1": {
      "nome": "Yogurt greco con avena, kiwi e noci",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 kiwi",
        "15 g di noci"
      ],
      "passi": [
        "Taglia il kiwi a pezzetti.",
        "Metti in una ciotola yogurt, avena, kiwi e noci spezzettate e mescola."
      ]
    },
    "c2": {
      "nome": "Pane integrale, 2 uova strapazzate, spremuta d'arancia",
      "tempo": "10 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "2 arance",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Spremi le arance.",
        "Sbatti le uova con un pizzico di sale.",
        "Scalda l'olio in padella antiaderente a fuoco basso, versa le uova e mescola con una spatola per 2-3 minuti, finché sono rapprese ma ancora morbide.",
        "Servi con il pane tostato."
      ]
    },
    "c3": {
      "nome": "Porridge d'avena col latte, mela e burro d'arachidi",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 mela",
        "15 g di burro d'arachidi (1 cucchiaio)"
      ],
      "passi": [
        "Taglia la mela a cubetti di 1 cm.",
        "In un pentolino metti avena, latte e mela, porta a bollore e cuoci a fuoco basso 4-5 minuti, mescolando, finché è cremoso.",
        "Versa in una ciotola e aggiungi il burro d'arachidi."
      ]
    },
    "c4": {
      "nome": "Yogurt greco con avena, cachi e mandorle",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 cachi",
        "15 g di mandorle"
      ],
      "passi": [
        "Apri il cachi e prendi la polpa con un cucchiaio.",
        "Mescola in una ciotola con yogurt, avena e mandorle."
      ]
    },
    "c5": {
      "nome": "Pane integrale con ricotta e miele, mandarini",
      "tempo": "4 min",
      "ingredienti": [
        "60 g di pane integrale (2 fette)",
        "80 g di ricotta",
        "1 cucchiaino di miele (7 g)",
        "2 mandarini"
      ],
      "passi": [
        "Tosta il pane.",
        "Spalma la ricotta e aggiungi un filo di miele. Mandarini a parte."
      ]
    },
    "c6": {
      "nome": "Porridge d'avena col latte, pera e noci",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 pera",
        "15 g di noci"
      ],
      "passi": [
        "Taglia la pera a cubetti di 1 cm.",
        "In un pentolino cuoci avena, latte e pera 4-5 minuti a fuoco basso dal bollore, mescolando.",
        "Completa con le noci spezzettate."
      ]
    },
    "c7": {
      "nome": "2 uova strapazzate, pane integrale, kiwi",
      "tempo": "8 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "1 kiwi",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Sbatti le uova con un pizzico di sale.",
        "Cuocile in padella con l'olio a fuoco basso per 2-3 minuti, mescolando.",
        "Servi con il pane tostato e il kiwi."
      ]
    },
    "salmone": {
      "nome": "Salmone al forno con patate e broccoli",
      "tempo": "40 min",
      "ingredienti": [
        "180 g di filetto di salmone",
        "250 g di patate",
        "250 g di broccoli",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Rosmarino (se ce l'hai), sale e pepe"
      ],
      "passi": [
        "Accendi il forno a 200 °C ventilato. Taglia le patate a cubi di 2 cm, condiscile con 1 cucchiaino d'olio, sale e rosmarino, stendile su una teglia con carta forno e inforna.",
        "Dividi i broccoli in cimette di 3 cm; pela il gambo e taglialo a rondelle. Dopo 10 minuti aggiungili nella teglia accanto alle patate con 1 cucchiaino d'olio e un pizzico di sale. Gira tutto.",
        "Dopo altri 8 minuti metti nella teglia il salmone, con la pelle verso il basso, con sale, pepe, un po' di scorza di limone grattugiata e 1 cucchiaino d'olio.",
        "Cuoci ancora 12 minuti: il salmone è pronto quando si sfalda con la forchetta. Servi con il succo del mezzo limone."
      ]
    },
    "pasta-ceci": {
      "nome": "Pasta e ceci (2 porzioni: una per mercoledì)",
      "tempo": "35 min",
      "ingredienti": [
        "160 g di pasta corta (ditalini o mista)",
        "1 scatola di ceci da 400 g (240 g sgocciolati)",
        "1/2 cipolla",
        "1 carota",
        "1 spicchio d'aglio",
        "1 rametto di rosmarino",
        "30 g di passata di pomodoro (2 cucchiai)",
        "700 ml di brodo vegetale caldo",
        "2 cucchiai d'olio (20 g)",
        "20 g di grana grattugiato",
        "Sale e pepe"
      ],
      "passi": [
        "Trita fini cipolla e carota.",
        "In una pentola scalda 1 cucchiaio d'olio con l'aglio schiacciato e il rosmarino, aggiungi il trito e fallo appassire a fuoco medio per 5 minuti.",
        "Aggiungi i ceci sciacquati e la passata, mescola per 2 minuti.",
        "Versa il brodo, porta a bollore e cuoci 10 minuti. Togli aglio e rosmarino e frulla metà dei ceci con il frullatore a immersione (o schiacciali con una forchetta): la base diventa cremosa.",
        "Butta la pasta direttamente nella pentola e cuocila per il tempo della confezione più 1-2 minuti, mescolando spesso. Se si asciuga troppo aggiungi mezzo bicchiere d'acqua calda. Assaggia e sala.",
        "Servi una porzione con l'olio rimasto a crudo, metà del grana e pepe. Metti l'altra in un contenitore in frigo per mercoledì sera (si tiene 3 giorni)."
      ]
    },
    "uova-purgatorio": {
      "nome": "Uova in purgatorio, pane integrale, insalata di finocchi",
      "tempo": "20 min",
      "ingredienti": [
        "2 uova",
        "250 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "60 g di pane integrale",
        "1 finocchio",
        "1/2 limone",
        "1 cucchiaio d'olio (10 g)",
        "Origano e sale"
      ],
      "passi": [
        "In una padella da 20 cm scalda 1 cucchiaino d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale e l'origano e cuoci 8 minuti a fuoco medio-basso.",
        "Togli l'aglio, fai due incavi nel sugo con un cucchiaio e rompi un uovo in ciascuno.",
        "Copri e cuoci 6-7 minuti a fuoco basso, finché l'albume è bianco e il tuorlo ancora morbido.",
        "Intanto affetta sottile il finocchio e condiscilo con il resto dell'olio, sale e il succo di limone.",
        "Servi con il pane tostato per la scarpetta."
      ]
    },
    "pasta-ceci-bis": {
      "nome": "Pasta e ceci (la porzione di martedì)",
      "tempo": "5 min",
      "ingredienti": [
        "1 porzione di pasta e ceci preparata martedì",
        "1 filo d'olio a crudo",
        "10 g di grana",
        "2 mandarini"
      ],
      "passi": [
        "Scalda la pasta e ceci in un pentolino con 50 ml d'acqua, 4-5 minuti a fuoco medio, mescolando.",
        "Completa con olio a crudo e grana. Mandarini come dessert."
      ],
      "nota": "Sera del padel: cena pronta in 5 minuti al rientro."
    },
    "merluzzo-umido": {
      "nome": "Merluzzo in umido al pomodoro, pane integrale, radicchio",
      "tempo": "25 min",
      "ingredienti": [
        "200 g di filetti di merluzzo",
        "200 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "6 olive (se ce le hai)",
        "60 g di pane integrale",
        "1/2 cespo di radicchio",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Origano, sale, aceto"
      ],
      "passi": [
        "In una padella con i bordi alti scalda 1 cucchiaio d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale, origano e olive e cuoci 5 minuti.",
        "Taglia il merluzzo in 3-4 pezzi e adagialo nel sugo. Copri e cuoci 8-10 minuti a fuoco basso, senza girarlo, finché si sfalda.",
        "Taglia il radicchio a striscioline e condiscilo con il resto dell'olio, sale e un goccio d'aceto.",
        "Servi con il pane per il sugo."
      ],
      "nota": "Se il merluzzo è surgelato, mettilo in frigo a scongelare sabato sera."
    },
    "risotto-zucca": {
      "nome": "Risotto alla zucca e rosmarino",
      "tempo": "30 min",
      "ingredienti": [
        "90 g di riso da risotto (Carnaroli o Arborio)",
        "200 g di zucca già pulita",
        "1/2 cipolla",
        "600 ml di brodo vegetale",
        "20 g di grana grattugiato",
        "1 cucchiaio d'olio (10 g)",
        "5 g di burro (se ce l'hai)",
        "Rosmarino"
      ],
      "passi": [
        "Scalda il brodo in un pentolino e tienilo caldo a fuoco basso.",
        "Taglia la zucca a cubetti di 1 cm e trita fine la cipolla.",
        "In una pentola scalda l'olio e fai appassire la cipolla a fuoco medio per 3 minuti. Aggiungi la zucca, il rosmarino e un mestolo di brodo e cuoci 8 minuti, finché la zucca è morbida; schiacciane metà con il cucchiaio.",
        "Aggiungi il riso e mescola 1 minuto.",
        "Versa il brodo un mestolo alla volta, aggiungendone altro solo quando il precedente è assorbito, e mescola spesso. Ci vogliono 16-18 minuti.",
        "Togli dal fuoco, aggiungi grana e burro, mescola e lascia riposare 1 minuto con il coperchio."
      ]
    },
    "feste": {
      "nome": "Pranzo o cena delle feste (libero)",
      "tempo": "",
      "ingredienti": [],
      "passi": [
        "Goditi le feste. Il giorno dopo un piatto di verdura e una camminata di 30 minuti bastano a ripartire."
      ]
    }
  },
  "spesa": [
    {
      "reparto": "Frutta e verdura",
      "voci": [
        "Kiwi (5)",
        "Cachi (4)",
        "Pere (3)",
        "Mele (3)",
        "Arance (4)",
        "Mandarini (1 kg)",
        "Limoni (2)",
        "Broccoli (1, circa 300 g)",
        "Finocchi (1)",
        "Radicchio (1 cespo)",
        "Zucca (1 spicchio, circa 300 g)",
        "Patate (300 g)",
        "Carote e cipolle (se finite)"
      ]
    },
    {
      "reparto": "Pane e forno",
      "voci": [
        "Pane integrale"
      ]
    },
    {
      "reparto": "Carne e salumi",
      "voci": []
    },
    {
      "reparto": "Pesce",
      "voci": [
        "Filetto di salmone (180 g)",
        "Merluzzo (200 g, anche surgelato)"
      ]
    },
    {
      "reparto": "Latticini e uova",
      "voci": [
        "Uova (6)",
        "Yogurt greco bianco (1 kg)",
        "Latte (1 l)",
        "Ricotta (100 g)",
        "Grana (se finito)"
      ]
    },
    {
      "reparto": "Pasta, riso e cereali",
      "voci": [
        "Pasta corta, ditalini o mista (500 g)",
        "Riso da risotto (se finito)",
        "Avena (se finita)"
      ]
    },
    {
      "reparto": "Legumi e conserve",
      "voci": [
        "Ceci in scatola (1 da 400 g)",
        "Passata di pomodoro (1)",
        "Hummus",
        "Olive (facoltative)"
      ]
    },
    {
      "reparto": "Colazione e frutta secca",
      "voci": [
        "Burro d'arachidi (se finito)",
        "Mandorle e noci (se finite)",
        "Miele (se finito)"
      ]
    },
    {
      "reparto": "Olio, condimenti e brodo",
      "voci": [
        "Brodo vegetale (se finito)",
        "Aglio (se finito)",
        "Rosmarino (se non ce l'hai)"
      ]
    },
    {
      "reparto": "Surgelati",
      "voci": []
    }
  ]
});


// Settimana 28 dicembre - 3 gennaio: 31 sera libero, 1 gennaio festa.
MENU_SETTIMANE.push({
  "settimana": "2026-12-28",
  "giorni": {
    "0": {
      "colazione": "c7",
      "pranzo": "pasta-cavolonero",
      "spuntino": "Pane integrale con hummus",
      "cena": "tacchino"
    },
    "1": {
      "colazione": "c1",
      "pranzo": "Mensa",
      "spuntino": "Pera e mandorle, prima dell'allenamento",
      "cena": "salmone"
    },
    "2": {
      "colazione": "c2",
      "pranzo": "Mensa",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "pasta-ceci"
    },
    "3": {
      "colazione": "c3",
      "pranzo": "Mensa",
      "spuntino": "Pane integrale e cachi, prima del padel",
      "cena": "pasta-ceci-bis"
    },
    "4": {
      "colazione": "c4",
      "pranzo": "Mensa",
      "spuntino": "Mela e noci",
      "cena": "feste"
    },
    "5": {
      "colazione": "c5",
      "pranzo": "feste",
      "spuntino": "Mandarini",
      "cena": "uova-purgatorio"
    },
    "6": {
      "colazione": "c6",
      "pranzo": "risotto-zucca",
      "spuntino": "Yogurt greco con kiwi",
      "cena": "merluzzo-umido"
    }
  },
  "ricette": {
    "c1": {
      "nome": "Yogurt greco con avena, kiwi e noci",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 kiwi",
        "15 g di noci"
      ],
      "passi": [
        "Taglia il kiwi a pezzetti.",
        "Metti in una ciotola yogurt, avena, kiwi e noci spezzettate e mescola."
      ]
    },
    "c2": {
      "nome": "Pane integrale, 2 uova strapazzate, spremuta d'arancia",
      "tempo": "10 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "2 arance",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Spremi le arance.",
        "Sbatti le uova con un pizzico di sale.",
        "Scalda l'olio in padella antiaderente a fuoco basso, versa le uova e mescola con una spatola per 2-3 minuti, finché sono rapprese ma ancora morbide.",
        "Servi con il pane tostato."
      ]
    },
    "c3": {
      "nome": "Porridge d'avena col latte, mela e burro d'arachidi",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 mela",
        "15 g di burro d'arachidi (1 cucchiaio)"
      ],
      "passi": [
        "Taglia la mela a cubetti di 1 cm.",
        "In un pentolino metti avena, latte e mela, porta a bollore e cuoci a fuoco basso 4-5 minuti, mescolando, finché è cremoso.",
        "Versa in una ciotola e aggiungi il burro d'arachidi."
      ]
    },
    "c4": {
      "nome": "Yogurt greco con avena, cachi e mandorle",
      "tempo": "3 min",
      "ingredienti": [
        "170 g di yogurt greco",
        "30 g di fiocchi d'avena",
        "1 cachi",
        "15 g di mandorle"
      ],
      "passi": [
        "Apri il cachi e prendi la polpa con un cucchiaio.",
        "Mescola in una ciotola con yogurt, avena e mandorle."
      ]
    },
    "c5": {
      "nome": "Pane integrale con ricotta e miele, mandarini",
      "tempo": "4 min",
      "ingredienti": [
        "60 g di pane integrale (2 fette)",
        "80 g di ricotta",
        "1 cucchiaino di miele (7 g)",
        "2 mandarini"
      ],
      "passi": [
        "Tosta il pane.",
        "Spalma la ricotta e aggiungi un filo di miele. Mandarini a parte."
      ]
    },
    "c6": {
      "nome": "Porridge d'avena col latte, pera e noci",
      "tempo": "7 min",
      "ingredienti": [
        "50 g di fiocchi d'avena",
        "250 ml di latte",
        "1 pera",
        "15 g di noci"
      ],
      "passi": [
        "Taglia la pera a cubetti di 1 cm.",
        "In un pentolino cuoci avena, latte e pera 4-5 minuti a fuoco basso dal bollore, mescolando.",
        "Completa con le noci spezzettate."
      ]
    },
    "c7": {
      "nome": "2 uova strapazzate, pane integrale, kiwi",
      "tempo": "8 min",
      "ingredienti": [
        "2 uova",
        "60 g di pane integrale (2 fette)",
        "1 kiwi",
        "1 cucchiaino d'olio (4 g)",
        "Sale"
      ],
      "passi": [
        "Sbatti le uova con un pizzico di sale.",
        "Cuocile in padella con l'olio a fuoco basso per 2-3 minuti, mescolando.",
        "Servi con il pane tostato e il kiwi."
      ]
    },
    "salmone": {
      "nome": "Salmone al forno con patate e broccoli",
      "tempo": "40 min",
      "ingredienti": [
        "180 g di filetto di salmone",
        "250 g di patate",
        "250 g di broccoli",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Rosmarino (se ce l'hai), sale e pepe"
      ],
      "passi": [
        "Accendi il forno a 200 °C ventilato. Taglia le patate a cubi di 2 cm, condiscile con 1 cucchiaino d'olio, sale e rosmarino, stendile su una teglia con carta forno e inforna.",
        "Dividi i broccoli in cimette di 3 cm; pela il gambo e taglialo a rondelle. Dopo 10 minuti aggiungili nella teglia accanto alle patate con 1 cucchiaino d'olio e un pizzico di sale. Gira tutto.",
        "Dopo altri 8 minuti metti nella teglia il salmone, con la pelle verso il basso, con sale, pepe, un po' di scorza di limone grattugiata e 1 cucchiaino d'olio.",
        "Cuoci ancora 12 minuti: il salmone è pronto quando si sfalda con la forchetta. Servi con il succo del mezzo limone."
      ]
    },
    "pasta-ceci": {
      "nome": "Pasta e ceci (2 porzioni: una per mercoledì)",
      "tempo": "35 min",
      "ingredienti": [
        "160 g di pasta corta (ditalini o mista)",
        "1 scatola di ceci da 400 g (240 g sgocciolati)",
        "1/2 cipolla",
        "1 carota",
        "1 spicchio d'aglio",
        "1 rametto di rosmarino",
        "30 g di passata di pomodoro (2 cucchiai)",
        "700 ml di brodo vegetale caldo",
        "2 cucchiai d'olio (20 g)",
        "20 g di grana grattugiato",
        "Sale e pepe"
      ],
      "passi": [
        "Trita fini cipolla e carota.",
        "In una pentola scalda 1 cucchiaio d'olio con l'aglio schiacciato e il rosmarino, aggiungi il trito e fallo appassire a fuoco medio per 5 minuti.",
        "Aggiungi i ceci sciacquati e la passata, mescola per 2 minuti.",
        "Versa il brodo, porta a bollore e cuoci 10 minuti. Togli aglio e rosmarino e frulla metà dei ceci con il frullatore a immersione (o schiacciali con una forchetta): la base diventa cremosa.",
        "Butta la pasta direttamente nella pentola e cuocila per il tempo della confezione più 1-2 minuti, mescolando spesso. Se si asciuga troppo aggiungi mezzo bicchiere d'acqua calda. Assaggia e sala.",
        "Servi una porzione con l'olio rimasto a crudo, metà del grana e pepe. Metti l'altra in un contenitore in frigo per mercoledì sera (si tiene 3 giorni)."
      ]
    },
    "uova-purgatorio": {
      "nome": "Uova in purgatorio, pane integrale, insalata di finocchi",
      "tempo": "20 min",
      "ingredienti": [
        "2 uova",
        "250 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "60 g di pane integrale",
        "1 finocchio",
        "1/2 limone",
        "1 cucchiaio d'olio (10 g)",
        "Origano e sale"
      ],
      "passi": [
        "In una padella da 20 cm scalda 1 cucchiaino d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale e l'origano e cuoci 8 minuti a fuoco medio-basso.",
        "Togli l'aglio, fai due incavi nel sugo con un cucchiaio e rompi un uovo in ciascuno.",
        "Copri e cuoci 6-7 minuti a fuoco basso, finché l'albume è bianco e il tuorlo ancora morbido.",
        "Intanto affetta sottile il finocchio e condiscilo con il resto dell'olio, sale e il succo di limone.",
        "Servi con il pane tostato per la scarpetta."
      ]
    },
    "pasta-ceci-bis": {
      "nome": "Pasta e ceci (la porzione di martedì)",
      "tempo": "5 min",
      "ingredienti": [
        "1 porzione di pasta e ceci preparata martedì",
        "1 filo d'olio a crudo",
        "10 g di grana",
        "2 mandarini"
      ],
      "passi": [
        "Scalda la pasta e ceci in un pentolino con 50 ml d'acqua, 4-5 minuti a fuoco medio, mescolando.",
        "Completa con olio a crudo e grana. Mandarini come dessert."
      ],
      "nota": "Sera del padel: cena pronta in 5 minuti al rientro."
    },
    "tacchino": {
      "nome": "Tacchino al limone, broccoli all'aglio e riso",
      "tempo": "25 min",
      "ingredienti": [
        "180 g di fettine di petto di tacchino",
        "70 g di riso basmati",
        "300 g di broccoli",
        "1 spicchio d'aglio",
        "1/2 limone",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Sale e pepe"
      ],
      "passi": [
        "Metti a bollire 1 litro d'acqua salata e cuoci il riso 10-12 minuti, poi scolalo.",
        "Dividi i broccoli in cimette. In padella scalda 1 cucchiaino d'olio con l'aglio, aggiungi i broccoli, 100 ml d'acqua e un pizzico di sale, copri e cuoci 8-10 minuti a fuoco medio. Togli il coperchio negli ultimi 2 minuti per asciugare.",
        "Scalda bene un'altra padella con 1 cucchiaino d'olio e cuoci il tacchino 2-3 minuti per lato.",
        "Negli ultimi 30 secondi versa il succo del mezzo limone e 2 cucchiai d'acqua: si forma una salsina. Sala, pepa e servi con riso e broccoli, con il resto dell'olio a crudo."
      ]
    },
    "pasta-cavolonero": {
      "nome": "Pasta integrale con cavolo nero, salsiccia e grana",
      "tempo": "25 min",
      "ingredienti": [
        "90 g di pasta integrale corta",
        "1 salsiccia (circa 100 g)",
        "150 g di cavolo nero (mezzo mazzo)",
        "1 spicchio d'aglio",
        "15 g di grana grattugiato",
        "1 cucchiaino d'olio (4 g)",
        "Peperoncino (se ti piace)"
      ],
      "passi": [
        "Metti a bollire 2 litri d'acqua con il sale.",
        "Al cavolo nero togli la costola centrale, taglia le foglie a strisce di 1 cm e lavale. Buttale nell'acqua che bolle e dopo 5 minuti aggiungi la pasta: cuoci per il tempo della confezione.",
        "Intanto togli il budello alla salsiccia e sbriciolala in padella con l'olio e l'aglio. Cuoci 6-7 minuti a fuoco medio, finché è dorata. Togli l'aglio.",
        "Scola pasta e cavolo nero tenendo mezzo mestolo d'acqua di cottura. Saltali 1 minuto in padella con la salsiccia e l'acqua tenuta da parte.",
        "Togli dal fuoco, aggiungi il grana e il peperoncino e mescola."
      ]
    },
    "merluzzo-umido": {
      "nome": "Merluzzo in umido al pomodoro, pane integrale, radicchio",
      "tempo": "25 min",
      "ingredienti": [
        "200 g di filetti di merluzzo",
        "200 ml di passata di pomodoro",
        "1 spicchio d'aglio",
        "6 olive (se ce le hai)",
        "60 g di pane integrale",
        "1/2 cespo di radicchio",
        "1 cucchiaio e mezzo d'olio (15 g)",
        "Origano, sale, aceto"
      ],
      "passi": [
        "In una padella con i bordi alti scalda 1 cucchiaio d'olio con l'aglio per 1 minuto. Aggiungi la passata, 50 ml d'acqua, un pizzico di sale, origano e olive e cuoci 5 minuti.",
        "Taglia il merluzzo in 3-4 pezzi e adagialo nel sugo. Copri e cuoci 8-10 minuti a fuoco basso, senza girarlo, finché si sfalda.",
        "Taglia il radicchio a striscioline e condiscilo con il resto dell'olio, sale e un goccio d'aceto.",
        "Servi con il pane per il sugo."
      ],
      "nota": "Se il merluzzo è surgelato, mettilo in frigo a scongelare venerdì sera."
    },
    "risotto-zucca": {
      "nome": "Risotto alla zucca e rosmarino",
      "tempo": "30 min",
      "ingredienti": [
        "90 g di riso da risotto (Carnaroli o Arborio)",
        "200 g di zucca già pulita",
        "1/2 cipolla",
        "600 ml di brodo vegetale",
        "20 g di grana grattugiato",
        "1 cucchiaio d'olio (10 g)",
        "5 g di burro (se ce l'hai)",
        "Rosmarino"
      ],
      "passi": [
        "Scalda il brodo in un pentolino e tienilo caldo a fuoco basso.",
        "Taglia la zucca a cubetti di 1 cm e trita fine la cipolla.",
        "In una pentola scalda l'olio e fai appassire la cipolla a fuoco medio per 3 minuti. Aggiungi la zucca, il rosmarino e un mestolo di brodo e cuoci 8 minuti, finché la zucca è morbida; schiacciane metà con il cucchiaio.",
        "Aggiungi il riso e mescola 1 minuto.",
        "Versa il brodo un mestolo alla volta, aggiungendone altro solo quando il precedente è assorbito, e mescola spesso. Ci vogliono 16-18 minuti.",
        "Togli dal fuoco, aggiungi grana e burro, mescola e lascia riposare 1 minuto con il coperchio."
      ]
    },
    "feste": {
      "nome": "Cenone o pranzo delle feste (libero)",
      "tempo": "",
      "ingredienti": [],
      "passi": [
        "Goditi le feste. Il giorno dopo un piatto di verdura e una camminata di 30 minuti bastano a ripartire."
      ]
    }
  },
  "spesa": [
    {
      "reparto": "Frutta e verdura",
      "voci": [
        "Kiwi (5)",
        "Cachi (4)",
        "Pere (3)",
        "Mele (3)",
        "Arance (4)",
        "Mandarini (1 kg)",
        "Limoni (2)",
        "Broccoli (2, circa 600 g)",
        "Finocchi (1)",
        "Cavolo nero (1 mazzo, se finito)",
        "Radicchio (1 cespo)",
        "Zucca (1 spicchio, circa 300 g)",
        "Patate (300 g)",
        "Carote e cipolle (se finite)"
      ]
    },
    {
      "reparto": "Pane e forno",
      "voci": [
        "Pane integrale"
      ]
    },
    {
      "reparto": "Carne e salumi",
      "voci": [
        "Fettine di petto di tacchino (180 g)",
        "Salsiccia (1, circa 100 g)"
      ]
    },
    {
      "reparto": "Pesce",
      "voci": [
        "Filetto di salmone (180 g)",
        "Merluzzo (200 g, anche surgelato)"
      ]
    },
    {
      "reparto": "Latticini e uova",
      "voci": [
        "Uova (6)",
        "Yogurt greco bianco (1 kg)",
        "Latte (1 l)",
        "Ricotta (100 g)",
        "Grana (se finito)"
      ]
    },
    {
      "reparto": "Pasta, riso e cereali",
      "voci": [
        "Pasta corta, ditalini o mista (500 g)",
        "Riso basmati (se finito)",
        "Riso da risotto (se finito)",
        "Pasta integrale (se finita)",
        "Avena (se finita)"
      ]
    },
    {
      "reparto": "Legumi e conserve",
      "voci": [
        "Ceci in scatola (1 da 400 g)",
        "Passata di pomodoro (1)",
        "Hummus",
        "Olive (facoltative)"
      ]
    },
    {
      "reparto": "Colazione e frutta secca",
      "voci": [
        "Burro d'arachidi (se finito)",
        "Mandorle e noci (se finite)",
        "Miele (se finito)"
      ]
    },
    {
      "reparto": "Olio, condimenti e brodo",
      "voci": [
        "Brodo vegetale (se finito)",
        "Aglio (se finito)",
        "Rosmarino (se non ce l'hai)"
      ]
    },
    {
      "reparto": "Surgelati",
      "voci": []
    }
  ]
});

// Sceglie la settimana: per il menu quella che contiene la data, per la spesa da sabato quella successiva.
function settimanaPer(data, candidati) {
  const g = new Date(data); g.setHours(12, 0, 0, 0); g.setDate(g.getDate() - ((g.getDay() + 6) % 7));
  const lun = g.getFullYear() + '-' + String(g.getMonth() + 1).padStart(2, '0') + '-' + String(g.getDate()).padStart(2, '0');
  const ok = candidati.filter((m) => m && m.settimana && m.settimana <= lun).sort((a, b) => (a.settimana < b.settimana ? 1 : -1));
  return ok[0] || candidati[0];
}
