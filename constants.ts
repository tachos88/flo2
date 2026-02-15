import { KnowledgeCard, ExerciseTip, NutritionTip } from './types';

export const KNOWLEDGE_CARDS: KnowledgeCard[] = [
  // Week 1
  { id: 'c1', day: 1, category: 'Slaap', title: "De kracht van een vast slaapritme", content: "Je lichaam heeft een interne klok, het zogenaamde circadiaans ritme. Door elke dag op dezelfde tijd naar bed te gaan en op te staan, help je je lichaam om sneller in slaap te vallen en dieper te slapen. Probeer deze week om elke avond binnen 30 minuten van dezelfde tijd naar bed te gaan." },
  { id: 'c2', day: 2, category: 'Voeding', title: "Water: je geheime wapen", content: "De meeste mensen drinken te weinig water. Dehydratie kan leiden tot vermoeidheid, hoofdpijn en concentratieproblemen. Start je dag met een groot glas water en probeer minimaal 1,5 tot 2 liter per dag te drinken. Tip: zet een fles water op je bureau als reminder." },
  { id: 'c3', day: 3, category: 'Beweging', title: "10 minuten is genoeg om te starten", content: "Je hoeft geen uur te sporten om gezonder te worden. Onderzoek toont aan dat zelfs 10 minuten matige beweging per dag al significante gezondheidsvoordelen oplevert. Begin klein: een wandeling om het blok, wat stretches, of een korte fietstrip. Het gaat om consistentie, niet om intensiteit." },
  { id: 'c4', day: 4, category: 'Mindset', title: "De 1% regel", content: "Grote veranderingen beginnen met kleine stappen. Als je elke dag maar 1% beter wordt, ben je aan het einde van het jaar 37 keer beter dan waar je begon. Focus niet op perfectie, maar op vooruitgang. Schrijf vanavond 3 kleine dingen op waar je trots op bent vandaag." },
  { id: 'c5', day: 5, category: 'Slaap', title: "Schermtijd en je slaapkwaliteit", content: "Het blauwe licht van je telefoon, tablet en laptop onderdrukt de aanmaak van melatonine, het slaaphormoon. Probeer minimaal 30 minuten voor het slapen je schermen weg te leggen. Lees een boek, doe een ademhalingsoefening of schrijf in een dagboek." },
  { id: 'c6', day: 6, category: 'Voeding', title: "De kracht van groenten bij elke maaltijd", content: "Groenten zitten vol vezels, vitamines en mineralen. Door bij elke maaltijd een portie groenten toe te voegen, verbeter je je spijsvertering, energieniveau en algehele gezondheid. Begin simpel: voeg morgen bij je lunch een handje sla of een tomaat toe." },
  { id: 'c7', day: 7, category: 'Beweging', title: "Zittend is het nieuwe roken", content: "Langdurig zitten verhoogt het risico op hart- en vaatziekten, diabetes en rugklachten. Probeer elke 30-60 minuten even op te staan. Zet een timer, loop even naar de keuken, doe een paar squats of rek je uit. Je lichaam zal je dankbaar zijn." },
  // Week 2
  { id: 'c8', day: 8, category: 'Mindset', title: "Gewoontes bouwen met habit stacking", content: "Koppel een nieuwe gewoonte aan iets dat je al doet. Bijvoorbeeld: 'Na mijn ochtendkoffie doe ik 5 minuten stretchen.' Dit heet habit stacking en het maakt het veel makkelijker om nieuwe routines vol te houden." },
  { id: 'c9', day: 9, category: 'Slaap', title: "De ideale slaapkamertemperatuur", content: "De optimale temperatuur voor je slaapkamer is tussen 16 en 18 graden. Een koele kamer helpt je lichaam om de kerntemperatuur te verlagen, wat essentieel is voor het inslapen. Zet vanavond je verwarming een graadje lager." },
  { id: 'c10', day: 10, category: 'Voeding', title: "Eiwitten: de bouwstenen van je lichaam", content: "Eiwitten zijn essentieel voor spierherstel, een verzadigd gevoel en een stabiele bloedsuikerspiegel. Goede bronnen zijn eieren, peulvruchten, vis, kip en zuivel. Zorg dat elke maaltijd een eiwitbron bevat." },
  { id: 'c11', day: 11, category: 'Beweging', title: "De ochtendwandeling", content: "Een wandeling van 10-15 minuten in de ochtend heeft enorme voordelen: het reguleert je bioritme door daglicht, het boost je energie en het verbetert je stemming. Probeer morgenochtend direct na het opstaan een blokje om te lopen." },
  { id: 'c12', day: 12, category: 'Mindset', title: "Dankbaarheid als superkracht", content: "Onderzoek toont aan dat mensen die dagelijks stilstaan bij waar ze dankbaar voor zijn, gelukkiger zijn en beter slapen. Schrijf elke avond 3 dingen op waar je dankbaar voor bent. Het mogen kleine dingen zijn." },
  { id: 'c13', day: 13, category: 'Voeding', title: "Suiker: de verborgen vijand", content: "Veel verwerkte producten bevatten verstopte suikers. Leer etiketten lezen en let op namen als glucose-fructosestroop, maltodextrine en sucrose. Probeer deze week één suikerrijk product te vervangen door een gezonder alternatief." },
  { id: 'c14', day: 14, category: 'Beweging', title: "Kracht van bodyweight oefeningen", content: "Je hebt geen sportschool nodig om sterker te worden. Oefeningen als squats, push-ups, planks en lunges kun je overal doen. Start met 3 sets van 8-10 herhalingen en bouw langzaam op. Consistentie is belangrijker dan intensiteit." },
];

export const EXERCISE_TIPS: ExerciseTip[] = [
  { id: 'e1', title: "5 minuten ochtend stretch routine", level: "Beginner", duration: "5 min", description: "Begin je dag met nekrollingen, schoudercirkels, hamstring stretch, en een zachte twist. Houd elke stretch 15-20 seconden vast." },
  { id: 'e2', title: "Wandel challenge: 7000 stappen", level: "Beginner", duration: "45 min", description: "Probeer vandaag 7000 stappen te halen. Neem de trap, wandel tijdens een telefoongesprek, of maak een ommetje na het eten." },
  { id: 'e3', title: "Bureaustoelworkout", level: "Beginner", duration: "10 min", description: "Zittende beenliften, stoelpush-ups, zittende twists en staande kuitraises. Perfect voor tussen het werk door." },
  { id: 'e4', title: "HIIT voor beginners", level: "Gemiddeld", duration: "15 min", description: "30 seconden actief, 30 seconden rust. Oefeningen: jumping jacks, squats, mountain climbers, burpees. 3 rondes." },
  { id: 'e5', title: "Yoga flow voor ontspanning", level: "Beginner", duration: "20 min", description: "Child's pose, cat-cow, downward dog, warrior I en II, en savasana. Focus op je ademhaling en beweeg rustig." },
  { id: 'e6', title: "Core workout zonder crunches", level: "Gemiddeld", duration: "15 min", description: "Plank (30 sec), side plank (20 sec per kant), dead bug (10 per kant), bird dog (10 per kant). 3 sets." },
  { id: 'e7', title: "Avondwandeling voor betere slaap", level: "Beginner", duration: "20 min", description: "Een rustige wandeling na het avondeten helpt je spijsvertering en bereidt je lichaam voor op de nacht. Laat je telefoon thuis." },
  { id: 'e8', title: "Trappenworkout", level: "Gevorderd", duration: "15 min", description: "Zoek een trap met minstens 20 treden. Loop 5x op en neer in stevig tempo, afgewisseld met 10 squats boven. Rust 1 minuut tussen sets." },
];

export const NUTRITION_TIPS: NutritionTip[] = [
  { id: 'n1', category: 'Ontbijt', title: "Overnight oats met fruit", description: "Mix havermout met yoghurt en een scheutje melk. Voeg vers fruit en een lepel noten toe. Zet het 's avonds in de koelkast en geniet 's ochtends van een kant-en-klaar ontbijt vol vezels en eiwitten." },
  { id: 'n2', category: 'Lunch', title: "De perfecte lunchsalade", description: "Bouw je salade op met: een basis van groene bladgroenten, een eiwitbron (ei, kip, tonijn), complexe koolhydraten (quinoa, zoete aardappel), gezonde vetten (avocado, olijfolie) en kleur (paprika, tomaat)." },
  { id: 'n3', category: 'Diner', title: "One-pan zalm met groenten", description: "Leg een zalmfilet op een bakplaat met broccoli, zoete aardappel en courgette. Besprenkel met olijfolie en kruiden. 20 minuten in de oven op 200°C. Simpel, gezond en weinig afwas." },
  { id: 'n4', category: 'Snacks', title: "Gezonde snack swaps", description: "Vervang chips door noten, snoep door vers fruit, koekjes door rijstwafels met pindakaas, en frisdrank door water met citroen of komkommer. Kleine veranderingen, groot verschil." },
  { id: 'n5', category: 'Ontbijt', title: "Eiwitrijk roerei", description: "Klop 2-3 eieren met een scheutje melk. Bak op laag vuur met spinazie en tomaat. Serveer op volkoren toast. Binnen 10 minuten klaar en houdt je verzadigd tot de lunch." },
  { id: 'n6', category: 'Lunch', title: "Meal prep zondag", description: "Bereid op zondag alvast 3-4 lunches voor de week. Kook een grote batch rijst of quinoa, gril wat kip en snij groenten. Verdeel over bakjes. Scheelt tijd, geld en voorkomt ongezonde keuzes." },
  { id: 'n7', category: 'Diner', title: "Groentecurry in 20 minuten", description: "Fruit ui en knoflook aan, voeg currypasta toe, dan een blik kokosmelk en je favoriete groenten (kikkererwten, spinazie, paprika). Serveer met rijst. Voedzaam, smaakvol en plantaardig." },
  { id: 'n8', category: 'Snacks', title: "Smoothie als tussendoortje", description: "Blend een banaan, handvol spinazie, schep pindakaas, scheut havermelk en eventueel een schep eiwitpoeder. Vullend, voedzaam en perfect als je weinig tijd hebt." },
];

export const SUGGESTED_GOALS = {
  Slaap: [
    "Elke nacht minimaal 7 uur slapen",
    "Voor 23:00 in bed liggen",
    "30 minuten voor het slapen geen scherm",
    "Een vast slaapritme aanhouden"
  ],
  Voeding: [
    "Elke dag minimaal 2 liter water drinken",
    "Bij elke maaltijd groenten eten",
    "Minder suiker en bewerkte producten",
    "Zelf koken in plaats van bestellen"
  ],
  Beweging: [
    "Elke dag minimaal 30 minuten bewegen",
    "7000 stappen per dag halen",
    "3x per week een workout doen",
    "Elke dag stretchen"
  ],
  Mindset: [
    "Dagelijks een dankbaarheidsoefening doen",
    "10 minuten per dag mediteren of ademhalingsoefening",
    "Positieve affirmaties gebruiken",
    "Wekelijks reflecteren op mijn voortgang"
  ]
};