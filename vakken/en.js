/* Engels: toets leesvaardigheid (2 dec 2026 overgezet uit de losse oefenapp 'Engels leesvaardigheid oefenen').
   Drie onderdelen (par): vh = de vaardigheden (leesstrategieën, signaalwoorden, verwijswoorden, woorden raden),
   ta = oefenteksten 1–3, tb = oefenteksten 4–6. De teksten zijn zelfgemaakt in de stijl van een leestoets;
   de echte toets heeft andere teksten, maar dezelfde soorten vragen.
   Vragen bij een tekst zijn de eigen vraagsoort 'lees' (drawLees): de tekst staat erbij, na het antwoord wordt de zin
   waar het antwoord staat geel. k = mc (a + f), tf (Juist/Onjuist) of zin (z = [alinea, zin] aantikken in de tekst).
   Paragraaftoets van een tekst-onderdeel = 2 hele teksten, vragen in volgorde (ptIds); proeftoets = 3 hele teksten (proefIds). */
window.VAKDATA=window.VAKDATA||{};
VAKDATA.en=(()=>{
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const T={
t1:{titel:"Back on the wall",soort:"Krantenartikel",p:[
"Last Saturday, fifteen-year-old Isla Murray from Leeds won the junior bouldering championship in Sheffield.|It was a surprising result, because only eight months ago she could not even hold a pen.",
"In March, Isla slipped on an icy path on her way to school and fell on her left arm.|At the hospital, the doctors told her that her wrist was broken in two places.|“I was shocked,” she says. “My first thought was not about the pain. It was: what about my climbing?”",
"For six weeks her arm was in plaster.|Isla found this period extremely frustrating.|She could not train, and she watched her friends from the climbing club improve while she sat at home.|“I felt envious, and then I felt ashamed of feeling envious,” she admits.",
"Her coach, Dan Okafor, did not let her give up, however.|He gave her exercises for her legs and her other arm, and he asked her to study videos of top climbers.|“Climbing is not only about strength,” he explains. “It is also about reading the wall and planning your moves. Isla could still train her brain.”",
"When the plaster came off, Isla’s wrist was weak and stiff.|It took another three months before she could climb without pain.|Nevertheless, she entered the championship in October, mainly to see how far she would get.|To her own surprise, she reached the final and won it.",
"What is her advice for other young people with an injury?|“Don’t compare yourself with others all the time,” she says. “Focus on what you can still do. That’s how I got through it.”"]},
t2:{titel:"My month without social media",soort:"Blog (mening)",sub:"by Sam, 16",p:[
"Last month I did something that most of my friends thought was crazy: I deleted all my social media apps for thirty days.|I didn’t do it because a teacher or my parents told me to.|I did it because I noticed that I felt tired and grumpy every evening, and I wanted to find out why.",
"The first week was the hardest.|I kept picking up my phone without thinking, and every time I saw the empty screen I felt a bit stupid.|I was also worried that I would miss important news from my friends.|As it turned out, the important news reached me anyway, because my friends simply texted me or told me at school.",
"In the second week, something changed.|I started reading again, which I hadn’t done for years.|I also went to bed earlier, so I was less tired in the morning.|My mum said I was much easier to talk to, although I think she was exaggerating a little.",
"Of course, not everything was better.|I missed a few jokes that everyone in my class was talking about, and I felt left out once or twice.|Moreover, organising things with my football team was a lot more difficult without the group chat.",
"Now that the month is over, I have put two apps back on my phone.|However, I have turned off all notifications, and I only check them after dinner.|I’m not saying that social media is bad.|What I am saying is this: try a break yourself, even if it’s just for a week.|You might be surprised by what you find out about yourself."]},
t3:{titel:"Riverside Climbing Centre",soort:"Informatiebord / folder",lines:true,p:[
"<b>Opening hours</b>|Monday to Friday: 3 pm – 10 pm|Saturday and Sunday: 9 am – 6 pm|Closed on 25 and 26 December and on 1 January.",
"<b>Prices</b>|Adults (18+): £12 per visit|Young people (11–17): £8 per visit|Children (6–10): £6 per visit, only with an adult who is also climbing|Shoe hire: £3 (chalk is free)",
"<b>Beginners</b>|Never climbed before? Book a Taster Session (£15, 90 minutes, shoes included).|Sessions start every Saturday and Sunday at 10 am and 2 pm.|Under 16? You need a form signed by a parent or guardian.",
"<b>Young Climbers Club</b>|For climbers aged 11–17 who have done at least one Taster Session.|Every Wednesday from 4.30 pm to 6 pm.|£40 for a term of eight weeks.",
"<b>Please note</b>|Climbers under 14 may not use the top rope area without a member of staff.|Food is not allowed on the climbing floor, but our café is open until 30 minutes before closing time.|No booking is needed for normal visits, except during school holidays."]},
t4:{titel:"Why do we blush?",soort:"Informatieve tekst",p:[
"Your cheeks turn red, your face feels hot and you wish the ground would open up and swallow you.|Almost everybody knows this feeling.|Blushing usually happens when we feel embarrassed, for example when we make a mistake in front of a group or when someone gives us a compliment.",
"But what actually happens in your body?|When you feel embarrassed, your body releases adrenaline, the same substance that it produces when you are frightened.|This makes the small blood vessels in your face wider, so more blood flows through them.|As a result, your skin looks red.",
"Scientists have long been puzzled by blushing.|Charles Darwin, the famous biologist, called it the most peculiar and the most human of all expressions.|He was right that it is unusual in nature: as far as we know, no other animal blushes.",
"So why do humans do it?|One theory is that blushing works as a kind of apology without words.|When people see someone blush after a mistake, they tend to judge that person less harshly.|In other words, the red face shows that you know you did something wrong and that you care about what others think.",
"Some people blush very easily, and they often find it a real problem.|They try to avoid situations in which they might blush, such as speaking in class.|Unfortunately, this tends to make things worse, because the fear of blushing can itself cause a blush.|Experts say it helps to accept the blush instead of fighting it: the less you worry, the less often it happens."]},
t5:{titel:"The noise upstairs",soort:"Verhaal",p:[
"Lily was alone in the house for the first time.|Her parents had gone to a wedding and would not be back until midnight.|“You’re thirteen, you’ll be fine,” her dad had said, and Lily had agreed, feeling rather proud.",
"At first everything was great.|She ordered a pizza, watched two episodes of her favourite series and ate far too much ice cream.|Then, at about ten o’clock, she heard it: a soft thud above her head, followed by a scratching sound.",
"Lily froze.|Nobody else was home.|Her heart was beating so fast that she could hear it in her ears.|She thought about calling her parents, but she didn’t want them to think she was still a baby.",
"Slowly, she took the torch from the kitchen drawer and climbed the stairs.|The scratching was coming from her brother’s room.|Her hand was shaking as she pushed open the door.",
"Two green eyes looked at her from the top of the wardrobe.|It was Biscuit, the neighbours’ cat, who must have come in through the open window.|Lily laughed so hard that she had to sit down on the bed.|When her parents came home, she decided not to tell them about the evening, apart from the pizza."]},
t6:{titel:"Ask Amira",soort:"Adviesrubriek (brief + antwoord)",p:[
"Dear Amira,|My best friend Jess and I have been friends since primary school.|A few weeks ago I won a writing competition, and since then Jess has been acting strangely.|She hardly talks to me at lunch, and yesterday she made a nasty joke about my story in front of the whole class.|I don’t understand it, because I didn’t do anything wrong.|Should I just forget about her and find new friends?|– Confused, 13",
"Dear Confused,|First of all: congratulations on winning the competition!|You should be proud of that.",
"It sounds as if Jess might be envious.|That doesn’t make her behaviour OK, but it may help you understand it.|Sometimes when a friend achieves something, we feel left behind, even if we are happy for them at the same time.",
"Before you give up on a long friendship, I would talk to Jess, preferably when you are alone.|Don’t start by accusing her.|Instead, tell her how her joke made you feel and ask her if something is wrong.|She might be relieved that you brought it up.",
"If she keeps hurting you after that, then it’s fine to spend more time with other people.|A real friend is someone who is happy when good things happen to you.|Good luck! – Amira"]}
};

const OQ=[
/* --- Leesstrategieën --- */
{id:"str1",s:"str",k:"mc",q:"Je wilt in een dienstregeling opzoeken hoe laat de laatste trein naar Utrecht gaat. Hoe lees je?",o:["Zoekend lezen: je zoekt snel één gegeven","Intensief lezen: je leest alles heel precies","Globaal lezen: je zoekt de hoofdgedachte","Oriënterend lezen: je kijkt alleen naar de titel"],u:"Je zoekt één tijd. Dan scan je snel tot je hem vindt: zoekend lezen.",v:{q:"Welke leesstrategie past bij: in een folder snel de openingstijd van een winkel vinden?"}},
{id:"str2",s:"str",k:"mc",q:"Je wilt weten waar een tekst ongeveer over gaat, voordat je hem helemaal leest. Waar kijk je naar?",o:["Titel, tussenkopjes, plaatjes en de eerste en laatste alinea","Alle woorden die je niet kent","Alleen de laatste zin van de tekst","De naam van de schrijver"],u:"Dat is oriënterend lezen: in een minuut weet je het onderwerp.",v:{q:"Wat lees je bij oriënterend lezen?"}},
{id:"str3",s:"str",k:"mc",q:"Een vraag luidt: 'Wat is de belangrijkste boodschap van de tekst?' Welke strategie heb je nodig?",o:["Globaal lezen","Zoekend lezen","Alleen de eerste zin lezen","Elk woord vertalen"],u:"Hoofdgedachte of boodschap = globaal lezen: de hele tekst in grote lijnen. Kijk extra naar de laatste alinea, daar staat vaak de conclusie.",v:{q:"Bij welke strategie let je vooral op de hoofdgedachte van de hele tekst?"}},
{id:"str4",s:"str",k:"mc",q:"Een vraag luidt: 'Wat bedoelt de schrijver met “it” in alinea 3?' Hoe lees je dan?",o:["Intensief: precies die zin en de zin ervoor","Globaal: de hele tekst snel doorlezen","Oriënterend: alleen de titel","Je gokt, want verwijswoorden kun je niet opzoeken"],u:"Bij een vraag over één woord of zin lees je dat stukje heel precies: intensief lezen.",v:{q:"Welke strategie gebruik je als een vraag gaat over de betekenis van één zin?"}},
{id:"str5",s:"str",k:"mc",q:"Wat doe je het beste als eerste bij een leestoets?",o:["Titel en vragen lezen, zodat je weet waar je op moet letten","Elk onbekend woord opzoeken","De hele tekst twee keer heel precies lezen","Meteen de vragen beantwoorden met wat je al weet"],u:"Als je de vragen al kent, lees je de tekst gerichter en ben je sneller.",v:{q:"Waarom is het slim om eerst de vragen te lezen?",o:["Dan weet je waar je bij het lezen op moet letten","Dan hoef je de tekst niet te lezen","Dan kun je de antwoorden raden","Dan weet je hoe lang de tekst is"]}},
{id:"str6",s:"str",k:"mc",q:"Je kent een woord in de tekst niet. Wat doe je eerst?",o:["Kijken of je het nodig hebt voor de vraag; zo ja, raden uit de zinnen eromheen","Stoppen met lezen, want dan snap je de tekst niet","Altijd het woord in je woordenboek opzoeken","De vraag overslaan"],u:"Je hoeft lang niet alle woorden te kennen. Alleen als een vraag erover gaat, raad je de betekenis uit de context.",v:{q:"Wat is de beste aanpak bij een onbekend woord in een leestekst?"}},
{id:"str7",s:"str",k:"mc",q:"Een vraag luidt: 'Wat vindt de schrijver van…?' Waar baseer je je antwoord op?",o:["Alleen op wat in de tekst staat","Op wat jij er zelf van vindt","Op wat je erover weet van tv of internet","Op wat het meest logisch klinkt"],u:"Bij een leestoets telt alleen de tekst. Een antwoord dat 'waar' is maar niet in de tekst staat, is fout.",v:{q:"Een antwoord klopt volgens jouw eigen kennis, maar staat niet in de tekst. Is het dan goed?",o:["Nee, alleen wat in de tekst staat telt","Ja, als het waar is","Ja, als je het kunt uitleggen","Alleen bij open vragen"]}},
{id:"str8",s:"str",k:"mc",q:"In de tekst staat 'usually' (meestal). Een antwoord zegt 'altijd'. Wat weet je dan?",o:["Dat antwoord is waarschijnlijk fout","Dat antwoord is zeker goed","Het maakt niet uit, het betekent hetzelfde","Dan moet je gokken"],u:"Let op woorden als altijd, nooit, alle, alleen. Als de tekst voorzichtiger is (meestal, sommige), klopt zo'n antwoord niet.",v:{q:"Waarom moet je opletten bij antwoorden met 'nooit' of 'altijd'?",o:["Vaak is de tekst voorzichtiger, dus dan klopt het antwoord niet","Die antwoorden zijn altijd goed","Die woorden komen nooit in teksten voor","Omdat ze te lang zijn"]}},
{id:"str9",s:"str",k:"mc",q:"Waar staat de kern van een alinea vaak?",o:["In de eerste zin (soms de laatste)","Altijd in de middelste zin","In de titel van de tekst","In de zin met de meeste moeilijke woorden"],u:"De eerste zin van een alinea (de kernzin) zegt vaak waar de alinea over gaat. De rest geeft voorbeelden of uitleg.",v:{q:"Je wilt snel weten waar een alinea over gaat. Welke zin lees je dan eerst?",o:["De eerste zin","De langste zin","De zin met een getal","De zin met een citaat"]}},
{id:"str10",s:"str",k:"mc",q:"Een vraag noemt 'alinea 4'. Waar zoek je het antwoord?",o:["In alinea 4; lees ook het eind van alinea 3 als het niet duidelijk is","Overal in de tekst","Alleen in de eerste zin van de tekst","In de laatste alinea"],u:"Als een vraag een alinea noemt, staat het antwoord bijna altijd dáár. Zo hoef je niet de hele tekst opnieuw te lezen.",v:{q:"Wat is slim als een vraag zegt 'In alinea 2 staat…'?"}},

/* --- Signaalwoorden --- */
{id:"sig1",s:"sig",k:"mc",q:"I was really tired. ____, I couldn’t sleep.",o:["However","Therefore","For example","Moreover"],u:"Moe zijn en toch niet slapen: dat is een tegenstelling → however.",v:{q:"Welk verband geeft 'however' aan?",o:["tegenstelling","gevolg","voorbeeld","opsomming"]}},
{id:"sig2",s:"sig",k:"mc",q:"It was raining, ____ we stayed inside.",o:["so","although","unless","for example"],u:"De regen zorgt ervoor dat we binnen blijven: gevolg → so.",v:{q:"Welk verband geeft 'so' aan in: 'It was raining, so we stayed inside'?",o:["gevolg","tegenstelling","voorwaarde","tijd"]}},
{id:"sig3",s:"sig",k:"mc",q:"We stayed inside ____ it was raining.",o:["because","so","however","instead"],u:"De regen is de reden: oorzaak → because.",v:{q:"Welk woord geeft een oorzaak of reden aan?",o:["because","so","however","finally"]}},
{id:"sig4",s:"sig",k:"mc",q:"____ she was ill, she went to school.",o:["Although","Because","So","Therefore"],u:"Ziek, en tóch naar school: tegenstelling → although (hoewel).",v:{q:"Wat betekent 'although'?",o:["hoewel","omdat","daarom","bovendien"]}},
{id:"sig5",s:"sig",k:"mc",q:"There are many ways to relax, ____ reading or going for a walk.",o:["such as","however","unless","as a result"],u:"Lezen en wandelen zijn voorbeelden → such as (zoals).",v:{q:"Welk verband geeft 'such as' aan?",o:["voorbeeld","tegenstelling","gevolg","conclusie"]}},
{id:"sig6",s:"sig",k:"mc",q:"You won’t pass the test ____ you study.",o:["unless","because","although","so"],u:"Je haalt het niet, tenzij je leert: voorwaarde → unless (tenzij).",v:{q:"Wat betekent 'unless'?",o:["tenzij","omdat","hoewel","dus"]}},
{id:"sig7",s:"sig",k:"mc",q:"The film was boring. ____, it was far too long.",o:["Moreover","However","Instead","As a result"],u:"Er komt nog een nadeel bij: aanvulling → moreover (bovendien).",v:{q:"Wat betekent 'moreover'?",o:["bovendien","maar","daarom","in plaats daarvan"]}},
{id:"sig8",s:"sig",k:"mc",q:"He didn’t take the bus. ____, he walked.",o:["Instead","Moreover","Because","For instance"],u:"Hij liep in plaats van de bus te nemen → instead (in plaats daarvan).",v:{q:"Wat betekent 'instead'?",o:["in plaats daarvan","daarna","bovendien","toch"]}},
{id:"sig9",s:"sig",k:"mc",q:"____ the bad weather, the match went on.",o:["Despite","Because of","So","Unless"],u:"Slecht weer en tóch spelen: tegenstelling → despite (ondanks). Let op: 'because of' zou betekenen dat het weer de oorzaak is.",v:{q:"Wat betekent 'despite'?",o:["ondanks","vanwege","tenzij","bovendien"]}},
{id:"sig10",s:"sig",k:"mc",q:"She trained every day. ____, she won the race.",o:["As a result","However","Although","For example"],u:"Door het trainen won ze: gevolg → as a result.",v:{q:"Welk verband geeft 'as a result' aan?",o:["gevolg","tegenstelling","voorbeeld","voorwaarde"]}},
{id:"sig11",s:"sig",k:"mc",q:"Welk verband geeft 'nevertheless' aan?",o:["tegenstelling (toch, desondanks)","gevolg","voorbeeld","tijd"],u:"Nevertheless = toch, desondanks. Net als however: er komt iets wat je niet verwacht.",v:{q:"Welk woord betekent ongeveer hetzelfde als 'nevertheless'?",o:["however","therefore","moreover","for example"]}},
{id:"sig12",s:"sig",k:"mc",q:"Welk verband geeft 'therefore' aan?",o:["gevolg / conclusie (daarom)","tegenstelling","voorbeeld","opsomming"],u:"Therefore = daarom. Wat erna komt, is het gevolg of de conclusie.",v:{q:"Wat betekent 'therefore'?",o:["daarom","toch","bijvoorbeeld","hoewel"]}},
{id:"sig13",s:"sig",k:"mc",q:"Welk verband geeft 'whereas' aan in: 'Tom loves maths, whereas his sister hates it'?",o:["tegenstelling (terwijl, daarentegen)","tijd","oorzaak","voorbeeld"],u:"Whereas zet twee dingen tegenover elkaar: Tom vindt het leuk, zijn zus niet.",v:{q:"Wat betekent 'whereas'?",o:["terwijl (daarentegen)","omdat","daarom","daarna"]}},
{id:"sig14",s:"sig",k:"mc",q:"Welk verband geeft 'in other words' aan?",o:["uitleg: hetzelfde nog eens in andere woorden","tegenstelling","gevolg","tijd"],u:"In other words = met andere woorden. Erna komt een uitleg, vaak makkelijker gezegd. Handig bij 'wat bedoelt de schrijver'-vragen!",v:{q:"Na welk signaalwoord volgt een uitleg van wat er net stond?",o:["in other words","however","as a result","unless"]}},
{id:"sig15",s:"sig",k:"mc",q:"Welk verband geeft 'due to' aan in: 'The train was late due to the snow'?",o:["oorzaak (vanwege, door)","gevolg","tegenstelling","voorwaarde"],u:"Due to = door, vanwege. De sneeuw is de oorzaak.",v:{q:"Wat betekent 'due to'?",o:["vanwege, door","ondanks","in plaats van","behalve"]}},
{id:"sig16",s:"sig",k:"mc",q:"Welk verband geeft 'in short' aan?",o:["conclusie / samenvatting (kortom)","voorbeeld","tegenstelling","oorzaak"],u:"In short = kortom. Daarna komt vaak de hoofdgedachte van de tekst!",v:{q:"Na welk woord staat vaak de hoofdgedachte of conclusie?",o:["in short","for instance","because","although"]}},

/* --- Verwijswoorden --- */
{id:"ver1",s:"ver",k:"mc",ps:"My brother bought a new bike last week. <b>It</b> was very expensive, but he loves it.",q:"Waar verwijst <b>It</b> naar?",o:["de nieuwe fiets","vorige week","mijn broer","het kopen"],u:"Vervang 'It' door 'the new bike': The new bike was very expensive. Dat klopt.",v:{q:"Wat was er erg duur?"}},
{id:"ver2",s:"ver",k:"mc",ps:"Many teenagers sleep too little. <b>This</b> can lead to problems at school.",q:"Waar verwijst <b>This</b> naar?",o:["het feit dat veel tieners te weinig slapen","de tieners","de school","de problemen"],u:"'This' kan naar een hele zin verwijzen: dát tieners te weinig slapen, kan tot problemen leiden.",v:{q:"Wat kan volgens deze zinnen tot problemen op school leiden?"}},
{id:"ver3",s:"ver",k:"mc",ps:"The students who won the prize were invited to London. They had to give a speech <b>there</b>.",q:"Waar verwijst <b>there</b> naar?",o:["Londen","de prijs","de school","de toespraak"],u:"'There' verwijst naar een plaats. De enige plaats in de zin ervoor is London.",v:{q:"Waar moesten de leerlingen een toespraak houden?"}},
{id:"ver4",s:"ver",k:"mc",ps:"Scientists tested two kinds of chocolate. The first was sweet; the second was bitter. Most people preferred <b>the latter</b>.",q:"Waar verwijst <b>the latter</b> naar?",o:["de tweede, bittere chocolade","de eerste, zoete chocolade","de wetenschappers","beide soorten chocolade"],u:"The former = de eerste van twee, the latter = de laatste (tweede) van twee.",v:{q:"Welke chocolade vonden de meeste mensen het lekkerst?"}},
{id:"ver5",s:"ver",k:"mc",ps:"Cats sleep up to sixteen hours a day, <b>which</b> means they are awake for only eight hours.",q:"Waar verwijst <b>which</b> naar?",o:["het feit dat katten tot zestien uur per dag slapen","de katten","de acht uur","een dag"],u:"Na een komma verwijst 'which' vaak naar de hele zin ervoor.",v:{q:"Wat betekent dat katten maar acht uur wakker zijn?"}},
{id:"ver6",s:"ver",k:"mc",ps:"Our school has a new rule: no phones in class. Most teachers like <b>the idea</b>, but many students don’t.",q:"Waar verwijst <b>the idea</b> naar?",o:["de nieuwe regel: geen telefoons in de klas","de school","de leraren","de leerlingen"],u:"Ook een gewoon zelfstandig naamwoord als 'the idea' of 'this problem' kan terugverwijzen.",v:{q:"Waar zijn de meeste leraren blij mee?"}},
{id:"ver7",s:"ver",k:"mc",ps:"Mark gave the book to Peter because <b>he</b> had already read it.",q:"Waar verwijst <b>he</b> naar?",o:["Mark","Peter","het boek","iemand anders"],u:"Logisch nadenken: wie geeft een boek weg dat hij al gelezen heeft? Mark.",v:{q:"Wie had het boek al gelezen?"}},
{id:"ver8",s:"ver",k:"mc",ps:"Plastic bags are cheap and easy to use. However, they are a big problem for sea animals, as these often mistake <b>them</b> for food.",q:"Waar verwijst <b>them</b> naar?",o:["de plastic tassen","de zeedieren","het eten","de mensen"],u:"Zeedieren (these) zien plastic tassen (them) aan voor eten.",v:{q:"Wat zien zeedieren vaak aan voor eten?"}},
{id:"ver9",s:"ver",k:"mc",ps:"My grandparents live in a small village. <b>Those</b> who live there all know each other.",q:"Waar verwijst <b>Those</b> naar?",o:["de mensen die in het dorp wonen","mijn grootouders","de huizen","de dorpen"],u:"'Those who…' = de mensen die… Het gaat om alle inwoners van het dorp.",v:{q:"Wie kennen elkaar allemaal?"}},

/* --- Woorden raden --- */
{id:"ctx1",s:"ctx",k:"mc",ps:"After the long walk, we were <b>famished</b>, so we ate everything on the table.",q:"Wat betekent <b>famished</b>?",o:["uitgehongerd","verdrietig","bang","verveeld"],u:"Ze aten alles op (so = gevolg): dus ze hadden enorme honger.",v:{q:"Welk woord in de zin betekent 'heel erg hongerig'?",o:["famished","walk","table","everything"]}},
{id:"ctx2",s:"ctx",k:"mc",ps:"The museum was so <b>crowded</b> that we could hardly move.",q:"Wat betekent <b>crowded</b>?",o:["heel druk, vol mensen","heel stil","heel donker","heel duur"],u:"Je kunt je bijna niet bewegen: dus het is er heel vol.",v:{q:"Welk woord in de zin betekent 'vol met mensen'?",o:["crowded","hardly","museum","move"]}},
{id:"ctx3",s:"ctx",k:"mc",ps:"Don’t touch the stove! It’s <b>scorching</b>.",q:"Wat betekent <b>scorching</b>?",o:["gloeiend heet","heel vies","kapot","nieuw"],u:"Waarom mag je een fornuis niet aanraken? Omdat het heet is.",v:{q:"Welk woord in de zin betekent 'gloeiend heet'?",o:["scorching","stove","touch","don’t"]}},
{id:"ctx4",s:"ctx",k:"mc",ps:"She was <b>reluctant</b> to jump into the cold lake, so she waited on the shore for ten minutes.",q:"Wat betekent <b>reluctant</b>?",o:["met tegenzin, aarzelend","enthousiast","verplicht","snel"],u:"Ze wachtte tien minuten: ze had er dus niet veel zin in.",v:{q:"Welk woord in de zin betekent 'met tegenzin'?",o:["reluctant","shore","waited","cold"]}},
{id:"ctx5",s:"ctx",k:"mc",ps:"The thief was <b>apprehended</b> by the police two streets away.",q:"Wat betekent <b>apprehended</b>?",o:["opgepakt, gearresteerd","gezien","gezocht","geholpen"],u:"Wat doet de politie met een dief, twee straten verder? Oppakken.",v:{q:"Welk woord in de zin betekent 'opgepakt'?",o:["apprehended","thief","streets","away"]}},
{id:"ctx6",s:"ctx",k:"mc",ps:"Unlike her outgoing sister, Emma is quite <b>timid</b> and rarely speaks in class.",q:"Wat betekent <b>timid</b>?",o:["verlegen","grappig","slim","boos"],u:"'Unlike' = in tegenstelling tot. Haar zus is extravert, Emma praat zelden: dus verlegen.",v:{q:"Welk woord in de zin betekent 'verlegen'?",o:["timid","outgoing","rarely","unlike"]}},
{id:"ctx7",s:"ctx",k:"mc",ps:"The old bridge <b>collapsed</b> during the storm, and the river carried away the pieces.",q:"Wat betekent <b>collapsed</b>?",o:["stortte in","werd gebouwd","werd geverfd","ging open"],u:"De rivier nam de stukken mee: de brug is dus ingestort.",v:{q:"Welk woord in de zin betekent 'stortte in'?",o:["collapsed","carried","storm","pieces"]}},
{id:"ctx8",s:"ctx",k:"mc",ps:"I was <b>baffled</b> by the question; I had no idea what the teacher wanted.",q:"Wat betekent <b>baffled</b>?",o:["verbijsterd, ik snapte het niet","blij","beledigd","verveeld"],u:"Na de puntkomma staat de uitleg: ik had geen idee wat de leraar wilde.",v:{q:"Welk woord in de zin betekent 'verbijsterd, ik snapte er niets van'?",o:["baffled","question","idea","wanted"]}},
{id:"ctx9",s:"ctx",k:"mc",ps:"His explanation was so <b>vague</b> that nobody understood what he meant.",q:"Wat betekent <b>vague</b>?",o:["vaag","grappig","kort","slim"],u:"Lijkt op Nederlands! En niemand begreep het: dus vaag.",v:{q:"Welk woord in de zin betekent 'vaag'?",o:["vague","explanation","nobody","meant"]}},

/* --- Tekst 1 --- */
{id:"t1a",s:"t1",k:"mc",q:"Waarom noemt de schrijver de overwinning van Isla <i>surprising</i> (alinea 1)?",o:["Acht maanden eerder had ze een zware blessure.","Ze had nog nooit aan een wedstrijd meegedaan.","Ze was de jongste deelnemer.","Ze had niet getraind voor de wedstrijd."],bw:[0,1],u:"Na 'because' staat de reden: acht maanden geleden kon ze nog niet eens een pen vasthouden.",v:{q:"Wat maakte de winst van Isla zo bijzonder, volgens alinea 1?"}},
{id:"t1b",s:"t1",k:"mc",q:"Hoe raakte Isla geblesseerd?",o:["Ze gleed uit op een gladde stoep.","Ze viel tijdens het klimmen.","Ze struikelde op school over een tas.","Ze werd aangereden op weg naar school."],bw:[1,0],u:"'slipped on an icy path' = uitglijden op een ijzig pad. Klimmen klinkt logisch, maar staat er niet!",v:{q:"Wat gebeurde er in maart met Isla?"}},
{id:"t1c",s:"t1",k:"zin",q:"Waar maakte Isla zich de meeste zorgen over toen ze hoorde dat haar pols gebroken was? Tik de zin aan die dat laat zien.",z:[1,2],u:"Haar eerste gedachte ging niet over de pijn, maar over het klimmen.",v:{q:"In welke zin lees je wat Isla als eerste dacht in het ziekenhuis? Tik hem aan."}},
{id:"t1d",s:"t1",k:"mc",q:"<i>“I felt envious, and then I felt ashamed of feeling envious”</i> (alinea 3). Wat bedoelt Isla?",o:["Ze was jaloers op haar vrienden en schaamde zich daar later voor.","Ze was boos dat haar vrienden niet langskwamen.","Ze schaamde zich voor haar gebroken arm.","Haar vrienden waren jaloers op haar."],bw:[2,3],u:"envious = jaloers, ashamed = beschaamd. Ze was jaloers omdat haar vrienden beter werden (zin ervoor).",v:{q:"Welk gevoel had Isla eerst, en welk gevoel kwam daarna (alinea 3)?",o:["Eerst jaloezie, daarna schaamte.","Eerst schaamte, daarna jaloezie.","Eerst boosheid, daarna opluchting.","Eerst verdriet, daarna trots."]}},
{id:"t1e",s:"t1",k:"mc",q:"In de eerste zin van alinea 4 staat <i>however</i>. Welk verband geeft dat hier aan?",o:["Tegenstelling: Isla was gefrustreerd, maar haar coach liet haar niet opgeven.","Oorzaak: de coach was de reden van haar blessure.","Voorbeeld: de coach is een voorbeeld van een vriend.","Opsomming: nog een probleem van Isla."],bw:[3,0],u:"Alinea 3 is negatief (frustratie, jaloezie). Alinea 4 begint de ommekeer: tegenstelling.",v:{q:"Wat is het verband tussen alinea 3 en alinea 4?"}},
{id:"t1f",s:"t1",k:"mc",q:"Waarom moest Isla van haar coach video's van topklimmers bekijken?",o:["Zo kon ze toch haar hoofd trainen: de muur lezen en bewegingen plannen.","Zodat ze haar vrienden minder zou missen.","Omdat de dokter het verbood om te sporten.","Om te zien welke fouten andere klimmers maken."],bw:[3,2],u:"De coach legt het zelf uit: klimmen gaat ook over 'reading the wall and planning your moves'.",v:{q:"Wat bedoelt de coach met 'Isla could still train her brain'?"}},
{id:"t1g",s:"t1",k:"tf",q:"Juist of onjuist? Isla deed mee aan het kampioenschap omdat ze zeker wist dat ze kon winnen.",a:false,bw:[4,2],u:"Ze deed vooral mee om te zien hoe ver ze zou komen ('mainly to see how far she would get'). En ze was zelf verrast dat ze won.",v:{q:"Juist of onjuist? Isla had verwacht dat ze de finale zou winnen."}},
{id:"t1h",s:"t1",k:"mc",q:"Welke titel past het beste bij de tekst?",o:["From broken wrist to champion","Dangerous icy paths in Leeds","Why climbing is a dangerous sport","A coach with strict rules"],u:"De hele tekst gaat over Isla's weg van blessure naar winst. De andere titels gaan over een klein detail.",v:{q:"Wat is het onderwerp van de hele tekst?",o:["Hoe Isla na een gebroken pols toch kampioen werd","Hoe gevaarlijk gladde wegen zijn","Waarom klimmen gevaarlijk is","Hoe streng klimcoaches zijn"]}},
{id:"t1i",s:"t1",k:"mc",q:"Wat is het belangrijkste advies van Isla in de laatste alinea?",o:["Kijk naar wat je nog wél kunt, en vergelijk jezelf niet steeds met anderen.","Ga na een blessure zo snel mogelijk weer sporten.","Zoek een goede coach.","Train vooral je benen als je arm gebroken is."],bw:[5,1],u:"'Focus on what you can still do' en 'don't compare yourself with others'.",v:{q:"Wat raadt Isla andere jongeren met een blessure aan?"}},

/* --- Tekst 2 --- */
{id:"t2a",s:"t2",k:"mc",q:"Waarom stopte Sam een maand met sociale media?",o:["Hij wilde weten waarom hij zich 's avonds moe en chagrijnig voelde.","Zijn ouders vonden dat hij te veel op zijn telefoon zat.","Een leraar had het als opdracht gegeven.","Zijn vrienden hadden hem uitgedaagd."],bw:[0,2],u:"Hij zegt juist dat het NIET van een leraar of zijn ouders kwam (zin 2). De reden staat in zin 3.",v:{q:"Wat was voor Sam de reden om zijn apps te verwijderen?"}},
{id:"t2b",s:"t2",k:"tf",q:"Juist of onjuist? Sam heeft belangrijk nieuws van zijn vrienden gemist.",a:false,bw:[1,3],u:"Hij was er bang voor, maar 'the important news reached me anyway': zijn vrienden appten of vertelden het op school.",v:{q:"Juist of onjuist? Het belangrijke nieuws van zijn vrienden kwam toch bij Sam terecht."},vA:true},
{id:"t2c",s:"t2",k:"mc",q:"<i>“I started reading again, which I hadn’t done for years.”</i> Waar verwijst <i>which</i> naar?",o:["naar het lezen","naar de tweede week","naar het vroeg naar bed gaan","naar zijn telefoon"],bw:[2,1],u:"Vervang 'which': ik las weer, en lezen had ik al jaren niet gedaan.",v:{q:"Wat had Sam al jaren niet gedaan (alinea 3)?"}},
{id:"t2d",s:"t2",k:"mc",q:"Sam schrijft over zijn moeder: <i>“although I think she was exaggerating a little”</i>. Wat bedoelt hij?",o:["Hij vindt dat zijn moeder het iets mooier maakt dan het was.","Hij is het helemaal met zijn moeder eens.","Zijn moeder was boos op hem.","Zijn moeder praatte te veel."],bw:[2,3],u:"exaggerate = overdrijven. 'although' = hoewel: hij is het er dus niet helemaal mee eens.",v:{q:"Is Sam het helemaal eens met wat zijn moeder zegt (alinea 3)?",o:["Nee, hij vindt dat ze een beetje overdrijft.","Ja, helemaal.","Nee, hij vindt dat ze liegt.","Dat zegt hij niet."]}},
{id:"t2e",s:"t2",k:"mc",q:"Waar gaat alinea 4 over?",o:["De nadelen van de maand zonder sociale media.","De voordelen van de maand zonder sociale media.","Hoe hij de apps weer installeerde.","Wat zijn moeder ervan vond."],bw:[3,0],u:"De kernzin is de eerste zin: 'not everything was better'. Daarna volgen nadelen.",v:{q:"Welke zin geeft het beste weer waar alinea 4 over gaat?",o:["Niet alles was beter.","Alles werd beter.","Sociale media zijn slecht.","Hij ging vroeger naar bed."]}},
{id:"t2f",s:"t2",k:"zin",q:"Tik de zin aan waarin Sam vertelt hoe hij sociale media nu gebruikt.",z:[4,1],u:"Meldingen uit, en alleen na het eten kijken.",v:{q:"In welke zin staat wat Sam nu anders doet met de apps die hij terugzette? Tik hem aan."}},
{id:"t2g",s:"t2",k:"mc",q:"Wat is het doel van de schrijver met deze tekst?",o:["De lezer overhalen om zelf ook een pauze te proberen.","De lezer informeren over de gevaren van sociale media.","De lezer vermaken met een grappig verhaal.","Uitleggen hoe je apps verwijdert."],bw:[4,3],u:"De laatste alinea is een oproep: 'try a break yourself'. Hij zegt zelfs dat sociale media niet slecht zijn.",v:{q:"Wat wil Sam vooral bereiken bij de lezer?"}},
{id:"t2h",s:"t2",k:"mc",q:"Wat betekent <i>Moreover</i> in alinea 4?",o:["bovendien: er komt nog een nadeel bij","daarom","maar","bijvoorbeeld"],bw:[3,2],u:"Eerst het nadeel van de grappen, dan nog een nadeel (de groepsapp van voetbal).",v:{q:"Welk verband geeft 'Moreover' aan in alinea 4?",o:["opsomming: nog een nadeel","tegenstelling","gevolg","voorbeeld"]}},

/* --- Tekst 3 --- */
{id:"t3a",s:"t3",k:"mc",q:"Je wilt op een dinsdag na school gaan klimmen. Vanaf hoe laat kan dat?",o:["15.00 uur","9.00 uur","16.30 uur","10.00 uur"],bw:[0,1],u:"Monday to Friday: 3 pm = 15.00 uur.",v:{q:"Hoe laat gaat het klimcentrum open op een doordeweekse dag?"}},
{id:"t3b",s:"t3",k:"mc",q:"Jij (14) gaat met je broertje van 9 en je moeder naar het klimcentrum. Je moeder klimt zelf niet. Mag je broertje klimmen?",o:["Nee, kinderen van 6–10 mogen alleen klimmen met een volwassene die ook klimt.","Ja, als jij met hem meeklimt.","Ja, als hij een ingevuld formulier heeft.","Ja, maar alleen met een medewerker erbij."],bw:[1,3],u:"Jij bent 14, geen 'adult'. En je moeder klimt niet. Lees zulke voorwaarden heel precies.",v:{q:"Wat is de regel voor kinderen van 6 tot 10 jaar?"}},
{id:"t3c",s:"t3",k:"mc",q:"Je bent 13 en hebt nog nooit geklommen. Wat heb je nodig voor een Taster Session?",o:["Een formulier dat je ouder of verzorger heeft getekend.","Eigen klimschoenen.","Lid zijn van de Young Climbers Club.","Een volwassene die meeklimt."],bw:[2,3],u:"Under 16 → form signed by a parent or guardian. Schoenen zitten er juist bij in.",v:{q:"Wat moeten beginners onder de 16 meenemen?"}},
{id:"t3d",s:"t3",k:"mc",q:"Jij (15) komt een keer gewoon klimmen en huurt schoenen. Hoeveel betaal je?",o:["£11","£8","£12","£15"],bw:[1,2],u:"Young people (11–17): £8 + shoe hire £3 = £11. Krijt is gratis.",v:{q:"Je bent 15. Wat kost een bezoek mét huurschoenen?"}},
{id:"t3e",s:"t3",k:"tf",q:"Juist of onjuist? Voor een gewoon bezoek in de kerstvakantie moet je van tevoren reserveren.",a:true,bw:[4,3],u:"'No booking is needed … except during school holidays.' Except = behalve. In de vakantie dus wél reserveren.",v:{q:"Juist of onjuist? In de schoolvakanties hoef je niet te reserveren."},vA:false},
{id:"t3f",s:"t3",k:"zin",q:"Je wilt bij de Young Climbers Club. Tik de zin aan die zegt wat je eerst gedaan moet hebben.",z:[3,1],u:"Je moet minstens één Taster Session hebben gedaan.",v:{q:"Welke zin noemt de voorwaarde om bij de Young Climbers Club te mogen? Tik hem aan."}},
{id:"t3g",s:"t3",k:"mc",q:"Je bent 13. Mag je zonder medewerker in de top rope area klimmen?",o:["Nee, onder de 14 mag dat alleen met een medewerker.","Ja, vanaf 11 jaar mag dat.","Ja, als je een Taster Session hebt gedaan.","Ja, als je ouder meekomt."],bw:[4,1],u:"Under 14 → not without a member of staff.",v:{q:"Vanaf welke leeftijd mag je zonder medewerker in de top rope area?",o:["vanaf 14 jaar","vanaf 11 jaar","vanaf 16 jaar","vanaf 18 jaar"]}},
{id:"t3h",s:"t3",k:"mc",q:"Welke leesstrategie gebruik je het beste bij deze tekst?",o:["Zoekend lezen: je zoekt gericht één gegeven.","Intensief lezen: alles woord voor woord.","Globaal lezen: de hoofdgedachte zoeken.","Je leest alleen de titel."],u:"Bij een folder of bord lees je niet alles. Je zoekt het stukje dat bij je vraag hoort (kopjes helpen!).",v:{q:"Hoe lees je een folder met openingstijden en prijzen het slimst?"}},

/* --- Tekst 4 --- */
{id:"t4a",s:"t4",k:"mc",q:"Wat is volgens alinea 1 een voorbeeld van een situatie waarin mensen blozen?",o:["Als iemand je een compliment geeft.","Als je hard hebt gesport.","Als je boos bent op iemand.","Als het warm is."],bw:[0,2],u:"Na 'for example' staan twee voorbeelden: een fout maken voor een groep, en een compliment krijgen.",v:{q:"Welk voorbeeld van blozen noemt de schrijver in alinea 1?"}},
{id:"t4b",s:"t4",k:"mc",q:"<i>“This makes the small blood vessels in your face wider”</i> (alinea 2). Waar verwijst <i>This</i> naar?",o:["de adrenaline die je lichaam aanmaakt","je gezicht","het bang zijn","het blozen"],bw:[1,1],u:"Kijk in de zin ervoor: je lichaam maakt adrenaline aan. Dát maakt de bloedvaatjes wijder.",v:{q:"Wat zorgt er volgens alinea 2 voor dat de bloedvaatjes in je gezicht wijder worden?"}},
{id:"t4c",s:"t4",k:"mc",q:"<i>“Scientists have long been puzzled by blushing.”</i> Wat betekent <i>puzzled</i> hier?",o:["verbaasd: ze begrepen het niet goed","geïnteresseerd","boos","blij"],bw:[2,0],u:"Een puzzel moet je nog oplossen. Daarna volgt dat blozen raar en uniek is: wetenschappers snappen het niet goed.",v:{q:"Wat bedoelt de schrijver met 'Scientists have long been puzzled by blushing'?",o:["Wetenschappers begrijpen al lang niet goed waarom we blozen.","Wetenschappers vinden blozen een leuk spel.","Wetenschappers blozen zelf vaak.","Wetenschappers weten precies hoe blozen werkt."]}},
{id:"t4d",s:"t4",k:"tf",q:"Juist of onjuist? Volgens de tekst blozen sommige apen ook.",a:false,bw:[2,2],u:"'as far as we know, no other animal blushes'. Misschien denk je dat apen op ons lijken, maar het gaat om wat in de tekst staat.",v:{q:"Juist of onjuist? Voor zover we weten, blozen alleen mensen."},vA:true},
{id:"t4e",s:"t4",k:"mc",q:"Wat is volgens de theorie in alinea 4 de functie van blozen?",o:["Het werkt als een soort excuus zonder woorden.","Het laat zien dat je boos bent.","Het beschermt je huid tegen de zon.","Het maakt je minder bang."],bw:[3,1],u:"'a kind of apology without words'. In de laatste zin legt 'in other words' het nog eens uit.",v:{q:"Waarom blozen mensen, volgens de theorie in alinea 4?"}},
{id:"t4f",s:"t4",k:"zin",q:"Tik de zin aan die uitlegt waarom het vermijden van zulke situaties het blozen erger maakt.",z:[4,2],u:"Na 'because' staat de reden: de angst om te blozen kan zelf een blos veroorzaken.",v:{q:"In welke zin van alinea 5 staat een oorzaak? Tik hem aan."}},
{id:"t4g",s:"t4",k:"mc",q:"Wat is het doel van deze tekst?",o:["Informeren: uitleggen wat blozen is en waarom we het doen.","Overtuigen dat blozen slecht is.","Vermaken met grappige verhalen.","Aanraden om naar een dokter te gaan."],u:"De tekst legt uit (wat gebeurt er, waarom). Er staat geen mening of oproep in.",v:{q:"Wat voor soort tekst is dit?",o:["Een informatieve tekst","Een betoog","Een verhaal","Een advertentie"]}},
{id:"t4h",s:"t4",k:"mc",q:"In alinea 2 staat <i>As a result</i>. Welk verband geeft dat aan?",o:["gevolg: daardoor ziet je huid er rood uit","tegenstelling","voorbeeld","tijd"],bw:[1,3],u:"Meer bloed in je gezicht → als gevolg daarvan ziet je huid er rood uit.",v:{q:"Waarom ziet je huid er rood uit als je bloost (alinea 2)?",o:["Omdat er meer bloed door de bloedvaatjes stroomt.","Omdat het warm is.","Omdat je bang bent.","Omdat je huid dunner wordt."]}},

/* --- Tekst 5 --- */
{id:"t5a",s:"t5",k:"mc",q:"Hoe voelde Lily zich toen haar vader zei dat ze alleen thuis kon blijven?",o:["Een beetje trots.","Bang.","Verveeld.","Teleurgesteld."],bw:[0,2],u:"'feeling rather proud' = nogal trots.",v:{q:"Welk gevoel had Lily aan het begin van de avond (alinea 1)?"}},
{id:"t5b",s:"t5",k:"mc",q:"Wat hoorde Lily rond tien uur?",o:["Een plof boven haar hoofd en daarna gekras.","De voordeur die openging.","Haar broer die thuiskwam.","Een telefoon die ging."],bw:[1,2],u:"'a soft thud above her head, followed by a scratching sound'.",v:{q:"Welke geluiden hoorde Lily (alinea 2)?"}},
{id:"t5c",s:"t5",k:"mc",q:"<i>“Lily froze.”</i> (alinea 3) Wat betekent dat hier?",o:["Ze bleef doodstil staan van schrik.","Ze had het ijskoud.","Ze rende weg.","Ze begon te gillen."],bw:[2,0],u:"Letterlijk 'bevriezen', maar hier: verstijven van schrik. De zinnen erna (hart klopt snel) laten dat zien.",v:{q:"Wat deed Lily meteen nadat ze het geluid hoorde?"}},
{id:"t5d",s:"t5",k:"mc",q:"Waarom belde Lily haar ouders niet?",o:["Ze wilde niet dat ze zouden denken dat ze nog een klein kind was.","Haar telefoon was leeg.","Ze wilde de bruiloft niet verpesten.","Ze dacht dat het haar broer was."],bw:[2,3],u:"'she didn't want them to think she was still a baby'. De bruiloft klinkt logisch, maar staat er niet.",v:{q:"Wat hield Lily tegen om haar ouders te bellen?"}},
{id:"t5e",s:"t5",k:"zin",q:"Tik de zin aan waaruit blijkt dat Lily nog steeds bang was toen ze boven kwam.",z:[3,2],u:"Haar hand trilde ('was shaking') toen ze de deur openduwde.",v:{q:"In welke zin van alinea 4 zie je aan haar lichaam dat Lily bang is? Tik hem aan."}},
{id:"t5f",s:"t5",k:"mc",q:"Waar kwam het geluid vandaan?",o:["Van de kat van de buren, die door het open raam was binnengekomen.","Van haar broer, die stiekem thuis was.","Van een inbreker.","Van de wind tegen het raam."],bw:[4,1],u:"'It was Biscuit, the neighbours' cat'.",v:{q:"Wie of wat is Biscuit?",o:["De kat van de buren.","De kat van Lily.","Haar broer.","De hond van de buren."]}},
{id:"t5g",s:"t5",k:"mc",q:"Lily vertelde haar ouders alleen over de pizza. Wat is daarvoor de meest waarschijnlijke reden, als je naar de hele tekst kijkt?",o:["Ze schaamde zich een beetje dat ze zo bang was geweest.","De pizza was het enige wat ze die avond had gedaan.","Ze was de rest vergeten.","Haar ouders wilden het niet horen."],bw:[2,3],u:"Ze wilde al niet dat haar ouders dachten dat ze een baby was (alinea 3). Dus vertelt ze liever niet dat ze bang was.",v:{q:"Waarom zwijgt Lily over de kat en het geluid, denk je? Kies wat het beste past bij de tekst."}},

/* --- Tekst 6 --- */
{id:"t6a",s:"t6",k:"mc",q:"Wat is het probleem van <i>Confused</i>?",o:["Haar beste vriendin doet sinds kort onaardig tegen haar.","Ze heeft een schrijfwedstrijd verloren.","Ze heeft geen vrienden op school.","Ze heeft ruzie met haar hele klas."],bw:[0,2],u:"Jess doet vreemd: ze praat nauwelijks met haar en maakt een gemene grap.",v:{q:"Waarom schrijft Confused een brief aan Amira?"}},
{id:"t6b",s:"t6",k:"mc",q:"Wanneer begon Jess vreemd te doen?",o:["Nadat de schrijfster een schrijfwedstrijd had gewonnen.","Sinds de basisschool.","Nadat ze ruzie hadden gehad.","Sinds ze in een andere klas zitten."],bw:[0,2],u:"'since then' verwijst naar het winnen van de wedstrijd.",v:{q:"Waar verwijst 'since then' naar in de brief van Confused?"}},
{id:"t6c",s:"t6",k:"mc",q:"Wat denkt Amira dat de oorzaak is van het gedrag van Jess?",o:["Jess is misschien jaloers.","Jess is boos om iets wat Confused zei.","Jess heeft problemen thuis.","Jess wil nieuwe vrienden."],bw:[2,0],u:"'It sounds as if Jess might be envious.' Envious = jaloers.",v:{q:"Welk gevoel heeft Jess volgens Amira misschien?"}},
{id:"t6d",s:"t6",k:"tf",q:"Juist of onjuist? Amira vindt het gedrag van Jess begrijpelijk en dus niet erg.",a:false,bw:[2,1],u:"'That doesn't make her behaviour OK': het helpt alleen om het te begrijpen. Begrijpen is iets anders dan goedvinden.",v:{q:"Juist of onjuist? Volgens Amira is het gedrag van Jess niet OK, ook al kun je het misschien begrijpen."},vA:true},
{id:"t6e",s:"t6",k:"mc",q:"Wat raadt Amira als eerste aan?",o:["Alleen met Jess praten en vertellen hoe de grap voelde.","Meteen nieuwe vrienden zoeken.","De mentor om hulp vragen.","Jess ook voor de klas uitlachen."],bw:[3,0],u:"'Before you give up … I would talk to Jess, preferably when you are alone.' Nieuwe vrienden komt pas later, áls Jess blijft kwetsen.",v:{q:"Wat moet Confused doen vóórdat ze de vriendschap opgeeft?"}},
{id:"t6f",s:"t6",k:"zin",q:"Tik de zin aan waarin Amira zegt wat je beter NIET kunt doen in het gesprek.",z:[3,1],u:"'Don't start by accusing her': begin niet met haar te beschuldigen.",v:{q:"In welke zin staat een waarschuwing voor het gesprek met Jess? Tik hem aan."}},
{id:"t6g",s:"t6",k:"mc",q:"Wat betekent <i>Instead</i> in alinea 4?",o:["in plaats daarvan","daarna","bovendien","daarom"],bw:[3,2],u:"Niet beschuldigen, maar in plaats daarvan vertellen hoe je je voelde.",v:{q:"Welk verband geeft 'Instead' aan in alinea 4?",o:["tegenstelling: dit in plaats van dat","gevolg","opsomming","tijd"]}},
{id:"t6h",s:"t6",k:"mc",q:"Wat voor soort tekst is dit?",o:["Een brief aan een adviesrubriek, met een antwoord.","Een nieuwsbericht.","Een verhaal.","Een advertentie."],u:"Een lezer stelt een vraag (Dear Amira…) en Amira geeft advies (Dear Confused…).",v:{q:"Wie schreef alinea 2 tot en met 5?",o:["Amira, de adviseur","Confused","Jess","Een journalist"]}}
];

const SW=`however|maar, echter|tegenstelling
although / though|hoewel|tegenstelling
nevertheless|toch, desondanks|tegenstelling
despite / in spite of|ondanks|tegenstelling
whereas / while|terwijl (daarentegen)|tegenstelling
instead|in plaats daarvan|tegenstelling
on the other hand|aan de andere kant|tegenstelling
because|omdat|oorzaak
because of / due to|vanwege, door|oorzaak
since / as|aangezien, omdat|oorzaak
so|dus, zodat|gevolg
therefore|daarom|gevolg / conclusie
as a result|als gevolg daarvan|gevolg
that's why|daarom|gevolg
for example / for instance|bijvoorbeeld|voorbeeld
such as|zoals|voorbeeld
moreover / what's more|bovendien|aanvulling
in addition / besides|daarnaast, bovendien|aanvulling
also / too / as well|ook|aanvulling
first / then / finally|eerst / daarna / ten slotte|volgorde
after / before / while|na / voordat / terwijl|tijd
unless|tenzij|voorwaarde
if / provided that|als / op voorwaarde dat|voorwaarde
in other words|met andere woorden|uitleg
in short / to sum up|kortom|conclusie
so that / in order to|zodat / om te|doel`.split("\n").map(l=>l.split("|"));

/* ---------- onderdelen: [id, par, nr, naam, sub, kleur] ---------- */
const TXT=new Set(['t1','t2','t3','t4','t5','t6']);
const DEF=[
 ['str','vh','1','Leesstrategieën','Hoe pak je een tekst slim aan?','--c4'],
 ['sig','vh','2','Signaalwoorden','however, therefore, although …','--c2'],
 ['ver','vh','3','Verwijswoorden','Waar slaat it, this, they op?','--c3'],
 ['ctx','vh','4','Woorden raden uit de tekst','Onbekend woord? Kijk eromheen.','--c6'],
 ['t1','ta','5','Tekst 1: Back on the wall','Krantenartikel','--c1'],
 ['t2','ta','6','Tekst 2: My month without social media','Blog met een mening','--c5'],
 ['t3','ta','7','Tekst 3: Riverside Climbing Centre','Informatiebord: zoekend lezen','--c4'],
 ['t4','tb','8','Tekst 4: Why do we blush?','Informatieve tekst','--c7'],
 ['t5','tb','9','Tekst 5: The noise upstairs','Verhaal','--c3'],
 ['t6','tb','10','Tekst 6: Ask Amira','Adviesrubriek','--c6']];

/* tekst met genummerde alinea's; o.tap = zinnen aantikken, o.ev = [alinea, zin] geel, o.nope = fout aangetikt */
function tekstHtml(tid,o={}){const t=T[tid];
  return `<div class="lt-txt${t.lines?' lines':''}${o.full?' full':''}"><h3>${t.titel}</h3>${t.sub?`<p class="sub">${t.sub}</p>`:''}`+
  t.p.map((p,pi)=>`<p><span class="lt-pn">${pi+1}</span>`+p.split('|').map((s,si)=>{let c='lt-sn';if(o.tap)c+=' tap';
    if(o.ev&&o.ev[0]===pi&&o.ev[1]===si)c+=' ev';if(o.nope&&o.nope[0]===pi&&o.nope[1]===si)c+=' nope';
    return `<span class="${c}" data-p="${pi}" data-s="${si}">${s}</span>`}).join(' ')+'</p>').join('')+'</div>'}

const groepen={};SW.forEach(r=>{(groepen[r[2]]=groepen[r[2]]||[]).push(r)});
const RULES={
 str:[['1 Oriënterend lezen','titel, tussenkopjes, plaatjes, eerste en laatste alinea','Waar gaat de tekst over?'],
  ['2 Lees de vragen','Dan weet je waar je bij het lezen op moet letten.',''],
  ['3 Globaal lezen','de hele tekst één keer rustig','Wat is de hoofdgedachte?'],
  ['4 Zoekend lezen','zoek het stukje dat bij een vraag hoort','bijv. "alinea 3", een naam of een getal'],
  ['5 Intensief lezen','lees dat stukje heel precies, plus de zin ervoor en erna',''],
  ['Valkuil: het staat niet in de tekst','Iets wat logisch of waar klinkt, maar niet in de tekst staat, is fout.',''],
  ['Valkuil: absolute woorden','always, never, all, only','Zegt de tekst usually of some? Dan klopt zo\'n antwoord niet.'],
  ['Valkuil: not, except, unless','in de tekst én in de vraag','Eén woordje draait de betekenis om.'],
  ['Valkuil: half goed','Lees de hele zin van een antwoord.','Vaak klopt de eerste helft en de tweede helft niet.'],
  ['Noemt de vraag een alinea?','Zoek daar, niet in de hele tekst.',''],
  ['Hoofdgedachte / beste titel','globaal lezen; kijk naar de eerste en laatste alinea','Het antwoord gaat over de héle tekst, niet over een detail.'],
  ['Doel van de schrijver','informeren (uitleggen), overtuigen (mening, oproep), vermaken (verhaal), instrueren (stappen)',''],
  ['Wat bedoelt de schrijver met …?','Lees de zin ervoor en erna.','Let op signaalwoorden als in other words.'],
  ['Juist of onjuist?','Zoek de zin in de tekst. Staat het er precies zo?','Pas op voor "bijna goed".']],
 sig:[['Wat doen signaalwoorden?','Ze laten zien hoe zinnen samenhangen. Na however komt het tegenovergestelde, na therefore een gevolg.','Bij vragen over "wat bedoelt de schrijver" staat het antwoord vaak net ná zo\'n woord. Oefen ze ook met de kaartjes.'],
  ...Object.keys(groepen).map(g=>[g,groepen[g].map(r=>`<i>${r[0]}</i> (${r[1]})`).join(', '),''])],
 ver:[['Verwijswoorden','it, they, them, this, that, these, those, which, who, there','Ze verwijzen naar iets wat er al eerder stond.'],
  ['Zo vind je het','Zoek terug in de tekst: meestal staat het in de zin ervoor.','Controleer: vervang het verwijswoord door je antwoord. Klopt de zin nog?'],
  ['which na een komma','verwijst vaak naar de hele zin ervoor',''],
  ['the former / the latter','de eerste van twee / de laatste van twee','']],
 ctx:[['Onbekend woord?','Meestal hoef je het niet te kennen.','Alleen als een vraag erover gaat, moet je de betekenis raden.'],
  ['Raad uit de context','Kijk naar de zin eromheen: wat zou er logisch staan?',''],
  ['Hulp','signaalwoorden (unlike, so, but) en woorden die op Nederlands lijken','vague = vaag']]};
DEF.forEach(d=>{if(TXT.has(d[0]))RULES[d[0]]=[
  ['Zo pak je het aan','Lees eerst de titel en de vragen. Lees daarna de tekst één keer helemaal. Zoek dan per vraag het stukje waar het antwoord staat.','Bij elke vraag staat de tekst erbij. Na je antwoord wordt de zin waar het antwoord staat geel.'],
  ['Soort tekst',T[d[0]].soort,''],
  ['De tekst (rustig lezen, zonder vragen)',tekstHtml(d[0],{full:true}),'Deze oefentekst is zelfgemaakt in de stijl van een leestoets. Op de echte toets staan andere teksten, met dezelfde soorten vragen.']]});
const SECS=DEF.map(d=>({id:d[0],par:d[1],nr:d[2],name:d[3],sub:d[4],c:d[5],rules:RULES[d[0]]}));

/* ---------- vragen omzetten naar het formaat van de oefenmotor ---------- */
const Q=OQ.map(x=>{const d=DEF.find(s=>s[0]===x.s),r={id:x.id,o:x.s,nr:TXT.has(x.s)?'Tekst '+x.s.slice(1):d[3],u:x.u};
  if(TXT.has(x.s)){Object.assign(r,{type:'lees',tk:x.s,k:x.k,q:x.q,bw:x.bw});
    if(x.k==='mc'){r.a=x.o[0];r.f=x.o.slice(1)}
    if(x.k==='tf'){r.a=x.a?'Juist':'Onjuist';r.f=[x.a?'Onjuist':'Juist']}
    if(x.k==='zin')r.z=x.z;
    if(x.v){r.v={q:x.v.q};
      if(x.k==='mc'&&x.v.o){r.v.a=x.v.o[0];r.v.f=x.v.o.slice(1)}
      if(x.k==='tf'&&x.vA!==undefined){r.v.a=x.vA?'Juist':'Onjuist';r.v.f=[x.vA?'Onjuist':'Juist']}}}
  else{const ps=x.ps?`<p class="lt-ps">${x.ps}</p>`:'';r.q=x.q+ps;r.a=x.o[0];r.f=x.o.slice(1);
    if(x.v){r.v={q:x.v.q+ps};if(x.v.o){r.v.a=x.v.o[0];r.v.f=x.v.o.slice(1)}}}
  return r});

/* ---------- eigen vraagsoort: vraag bij een tekst ---------- */
function drawLees(q,it,box,api){
  const S=it._l=it._l||{ord:q.k==='tf'?['Juist','Onjuist']:q.k==='mc'?shuf([q.a,...q.f]):null};
  const ev=q.k==='zin'?q.z:q.bw,klaar=!!S.klaar,lijst=Q.filter(x=>x.o===q.o);
  box.innerHTML=`<div class="stack">
    ${klaar?'':`<details class="denk"><summary>Alle vragen bij deze tekst (lees ze eerst)</summary><ol class="lt-ql">${lijst.map(x=>`<li>${x.q}</li>`).join('')}</ol></details>`}
    ${q.k==='zin'&&!klaar?'<span class="tag">Tik in de tekst op de goede zin</span>':''}
    ${tekstHtml(q.tk,{tap:q.k==='zin'&&!klaar,ev:klaar?ev:null,nope:S.nope})}
    ${S.ord?`<span class="tag">${q.k==='tf'?'Juist of onjuist?':'Kies het goede antwoord'}</span><div class="opts">${S.ord.map((o,j)=>`<button class="opt${klaar?(o===q.a?' ok':j===S.j?' bad':' dim'):''}" data-j="${j}"${klaar?' disabled':''}>${o}</button>`).join('')}</div>`:''}
  </div>`;
  const tb=box.querySelector('.lt-txt');
  if(klaar){const e=tb.querySelector('.ev');if(e)tb.scrollTop=Math.max(0,e.offsetTop-40);return}
  const af=(ok,jij)=>{S.klaar=1;api.redraw();
    api.finish(ok,`<div class="fb ${ok?'ok':'bad'}"><div class="head">${ok?'Goed!':'Niet goed'}</div>${ok?'':`<div>Het goede antwoord is: <b>${q.k==='zin'?'de zin die nu geel is':q.a}</b></div>`}<div>${q.u}</div>${ev?`<div class="why">Het antwoord staat in alinea ${ev[0]+1} (geel in de tekst).</div>`:''}</div>`,jij)};
  box.querySelectorAll('.opt[data-j]').forEach(b=>b.onclick=()=>{S.j=+b.dataset.j;const k=S.ord[S.j];af(k===q.a,k)});
  box.querySelectorAll('.lt-sn.tap').forEach(sp=>sp.onclick=()=>{const p=+sp.dataset.p,s=+sp.dataset.s,ok=p===q.z[0]&&s===q.z[1];if(!ok)S.nope=[p,s];af(ok,'Alinea '+(p+1)+': '+sp.textContent)});
}

const vanTekst=t=>Q.filter(x=>x.o===t).map(x=>x.id);

/* ---------- oefentoets op papier (PrintToets): 2 hele teksten met al hun vragen + 4 vragen over de vaardigheden ---------- */
const zinVan=(tid,z)=>T[tid].p[z[0]].split('|')[z[1]];
function tekstPrint(tid,n){const t=T[tid];
  return `<h3>Tekst ${n}: ${t.titel}</h3><p class="pv-ts">${t.soort}${t.sub?' · '+t.sub:''}</p>`+
    t.p.map((p,i)=>`<p><b class="pv-an">${i+1}</b> `+p.split('|').join(t.lines?'<br>':' ')+'</p>').join('')}
function leesVorm(q,shufF){const bw=q.k==='zin'?q.z:q.bw,waar=bw?`<small> (alinea ${bw[0]+1}: <i>${zinVan(q.tk,bw)}</i>)</small>`:'';
  if(q.k==='zin')return {q:q.q.replace(/Tik (in de tekst )?de zin aan/i,'Schrijf de eerste vier woorden op van de zin')+' Zet het nummer van de alinea erbij.',soort:'kort',ant:`Alinea ${q.z[0]+1}: <i>${zinVan(q.tk,q.z)}</i>`};
  if(q.k==='tf')return {q:q.q.replace(/^Juist of onjuist\?\s*/i,'')+' <b>Juist of onjuist?</b> Schrijf ook op in welke alinea het staat.',soort:'kort',ant:q.a+waar};
  return {q:q.q,soort:'mc',opts:shufF([q.a,...q.f]),ant:q.a+waar}}
function printKies(o){const ts=SECS.filter(s=>TXT.has(s.id)),fout=o.fout,shufF=o.shuf;
  const nF=t=>Q.filter(q=>q.o===t&&fout.has(q.id)).length;
  /* één tekst uit 1–3 en één uit 4–6; teksten met haar foute vragen gaan voor */
  const kiesUit=par=>shufF(ts.filter(s=>s.par===par)).sort((a,b)=>nF(b.id)-nF(a.id))[0];
  const gek=[kiesUit('ta'),kiesUit('tb')].filter(Boolean),uit=[];
  gek.forEach((s,i)=>Q.filter(q=>q.o===s.id).forEach((q,j)=>uit.push({q,v:leesVorm(q,shufF),par:s.par,fout:fout.has(q.id),pre:j?'':tekstPrint(s.id,i+1)})));
  /* vaardigheden: 4 vragen uit verschillende onderdelen, foute eerst */
  const vh=shufF(Q.filter(q=>!TXT.has(q.o))).sort((a,b)=>fout.has(b.id)-fout.has(a.id)),gn=[];
  for(const q of vh){if(gn.length>=4)break;if(gn.some(x=>x.q.o===q.o)&&gn.length<4&&new Set(gn.map(x=>x.q.o)).size<4)continue;const v=o.vorm(q);if(v)gn.push({q,v,par:'vh',fout:fout.has(q.id),pre:gn.length?'':'<h3>Leesvaardigheden</h3><p class="pv-ts">Signaalwoorden, verwijswoorden en woorden raden</p>'})}
  return uit.concat(gn)}
return {id:'en',naam:'Engels',afk:'EN',kop:'Toets leesvaardigheid · leesstrategieën, signaalwoorden, verwijswoorden en 6 oefenteksten',
  SECS,SNAP:{},BEG:SW.map(r=>[r[0],r[1]+' ('+r[2]+')','vh']),Q,snapHtml:()=>'',
  leer:['vh','ta','tb'],reken:false,geenTT:['vh','ta','tb'],inVolgorde:[...TXT],custom:{lees:drawLees},
  begNaam:'Kaartjes signaalwoorden',ptSub:{ta:'2 hele teksten met alle vragen,',tb:'2 hele teksten met alle vragen,'},proefSub:'3 hele teksten met alle vragen, zoals op de toets',proefTxt:'Alles is groen! Maak de proeftoets: 3 hele teksten met alle vragen, zoals op de toets.',
  /* paragraaftoets van een tekst-onderdeel: 2 hele teksten, vragen in volgorde; vh: gewoon (null) */
  ptIds(p){if(p==='vh')return null;return shuf(SECS.filter(s=>s.par===p).map(s=>s.id)).slice(0,2).sort().flatMap(vanTekst)},
  proefIds(){const ts=this.SECS.filter(s=>TXT.has(s.id)).map(s=>s.id);return ts.length?shuf(ts).slice(0,3).sort().flatMap(vanTekst):null},
  printKies,
  PN:{vh:'Leesvaardigheden: strategieën en signaalwoorden',ta:'Oefenteksten 1–3',tb:'Oefenteksten 4–6',mix:'Door elkaar'}};
})();
