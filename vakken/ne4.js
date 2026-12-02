/* Nederlands, aanvulling 2 dec 2026: Grammatica woordsoorten §6 Aanwijzend, vragend en onbepaald voornaamwoord
   (Cursus 5, blz. 216–217), van foto's van de ouder. Toetsstof van de repetitie van 9 dec (PTO: woordsoorten §6).
   Theorie en schema letterlijk volgens het boek. De opgavenummers op blz. 217 waren op de foto niet te lezen:
   de nummers 1 t/m 5 zijn in volgorde van de bladzijde. Antwoorden, foute keuzes en uitleg door Claude
   (niet de antwoorden van de docent). Opdracht 4 (tweetallen) staat niet in de app. */
(()=>{
const V=VAKDATA.ne;if(!V)return;
const S=s=>`<div class="de">${s}</div>`;
const SECS=[],Q=[];
const NAAM={'aanw.vnw':'aanwijzend voornaamwoord','vr.vnw':'vragend voornaamwoord','onbep.vnw':'onbepaald voornaamwoord'};
const WAAROM={
 'aanw.vnw':'Een aanwijzend voornaamwoord wijst een mens, dier of ding aan (die man, dat schaap), of wijst terug naar een hele zin. Rijtje: deze, die, dit, dat, zulk(e), zo’n, dergelijk(e), zelf, dezelfde, hetzelfde.',
 'vr.vnw':'Een vragend voornaamwoord staat aan het begin van een vraag, of aan het begin van een zin die gemaakt is van een vraag (Josh vroeg [wie ik gesproken heb]). Rijtje: wie, wat, welk(e), wat voor (een).',
 'onbep.vnw':'Een onbepaald voornaamwoord duidt een persoon of zaak aan, maar zegt niet precies wie of wat. Rijtje: niets, (zo)iets, alles, het, wat, iemand, niemand, iedereen, men, ene, (een) zekere, een of ander(e), ieder(e), elk(e), menig(e), menigeen.'};
const DRIE=['aanw.vnw','vr.vnw','onbep.vnw'];
/* foute keuzes: de twee andere uit §6 plus één buur (pers.vnw, bw, blw …) */
const fout=(a,buur,uit)=>[...DRIE.filter(x=>x!==a),buur].map(x=>[x,`${x}${NAAM[x]?' = '+NAAM[x]:''}. ${uit}`]);
/* onderstreep het k-de voorkomen van w in zin */
const U=(zin,w,k=1)=>{let n=0;return zin.replace(new RegExp(`(^|[^A-Za-zëéï’'])(${w.replace(/’/g,'[’\']')})(?=[^A-Za-zëéï’']|$)`,'gi'),(m,p,x)=>{n++;return p+(n===k?`<u><b>${x}</b></u>`:x)})};

SECS.push(
 {id:'t6',par:'6',nr:'T',name:'Theorie: aanwijzend, vragend, onbepaald',c:'--c6',sub:'Blz. 216 · §6 · aanw.vnw, vr.vnw en onbep.vnw herkennen',
  rules:[['Voorbeeldzin','Naar <b>welk</b> land ging <b>deze</b> zomer <b>niemand</b> op vakantie?','welk = vr.vnw · deze = aanw.vnw · niemand = onbep.vnw'],
   ['aanw.vnw','deze, die, dit, dat, zulk(e), zo’n, dergelijk(e), zelf, dezelfde, hetzelfde','Wijst een mens, dier of ding aan: die man, dat schaap. Kan vóór een zn staan of alleen (Deze leren rugtas is stoerder dan die stoffen). Kan ook terugwijzen naar een hele zin: Ik vind dat altijd leuk.'],
   ['Let op: daar, daarheen, daarlangs','geen aanw.vnw maar bijwoorden','Ze geven een plaats of richting aan.'],
   ['vr.vnw','wie, wat, welk(e), wat voor (een)','Aan het begin van een vraag (Wie heb je gesproken?) of van een zin die gemaakt is van een vraag: Josh vroeg [wie ik gesproken heb].'],
   ['Let op: waar, wanneer, hoe','geen vr.vnw maar bijwoorden',''],
   ['onbep.vnw','niets, (zo)iets, alles, het, wat, iemand, niemand, iedereen, men, ene, (een) zekere, een of ander(e), ieder(e), elk(e), menig(e), menigeen','Duidt een persoon of zaak aan, maar zegt niet precies wie of wat: Er was iemand op tv die alles wist.'],
   ['Lastig: je','onbep.vnw als je = men','In Nederland heb je (= men) pech met die natte zomers. Anders pers.vnw of bez.vnw.'],
   ['Lastig: het','onbep.vnw als het niet naar een woord verwijst, maar tijd, weer of sfeer aangeeft','Het regent. Binnen is het knus. Anders blw (het huis) of pers.vnw (het = het huis).'],
   ['Lastig: wat','onbep.vnw als wat = iets','Er is altijd wel wat op tv. Aan het begin van een (gemaakte) vraag: vr.vnw.']]},
 {id:'p1',par:'6',nr:'1',name:'Onderstreepte woorden benoemen',c:'--c1',sub:'Blz. 217 · opdracht 1 · aanw.vnw, vr.vnw of onbep.vnw',
  rules:[['Eerst het rijtje','Staat het woord in het schema? Dan weet je meestal al welke soort.',''],['je, het, wat','denk aan de lastige gevallen: men, weer/sfeer, iets','']]},
 {id:'p2',par:'6',nr:'2',name:'Zelf de voornaamwoorden vinden',c:'--c2',sub:'Blz. 217 · opdracht 2 · noteer ze en zet de woordsoort erachter',
  rules:[['Zo pak je het aan','Loop elk woord langs en kijk of het in het schema staat.',''],['welke, wat in een zin van een vraag','vertelde me welke mensen … → vr.vnw','']]},
 {id:'p3',par:'6',nr:'3',name:'Invullen met een woord uit het schema',c:'--c3',sub:'Blz. 217 · opdracht 3 · elk woord maar één keer',
  rules:[['de of het?','de-woord → deze, die, zulke · het-woord → dit, dat, zulk',''],['Elk woord één keer','gebruikte je dit al? Kies dan een ander woord uit het schema','']]},
 {id:'p5',par:'6',nr:'5',name:'Tekst 1: Vadertje Tijd',c:'--c4',sub:'Blz. 217 · opdracht 5 · alle woordsoorten, nu ook aanw.vnw, vr.vnw en onbep.vnw',
  rules:[['Alle woordsoorten','blw, olw, czn, azn, zn-e, bn, st.bn, zww, kww, hww, pers.vnw, bez.vnw, wed.vnw, wedig.vnw, aanw.vnw, vr.vnw, onbep.vnw, vz, bw',''],
   ['Die of Deze aan het begin van een zin','wijst terug naar iets uit de zin ervoor: aanw.vnw','Deze had als attribuut een zeis. Die werd gebruikt…']]});

/* ---------- opdracht 1 ---------- */
[
 ['a','Als het sneeuwt, is het gezellig in deze straat, want iedereen maakt zelf een sneeuwpop.',[
   ['het','onbep.vnw','het geeft het weer aan (het sneeuwt): het verwijst niet naar een woord.','pers.vnw',1],
   ['het','onbep.vnw','het geeft de sfeer aan (het is gezellig): het verwijst niet naar een woord.','pers.vnw',2],
   ['deze','aanw.vnw','deze wijst de straat aan.','blw'],
   ['iedereen','onbep.vnw','iedereen zegt niet precies wie.','pers.vnw'],
   ['zelf','aanw.vnw','zelf staat in het rijtje van het aanwijzend voornaamwoord.','bw']]],
 ['b','Menigeen vroeg zich af wat een dergelijke maatregel voor nut heeft.',[
   ['Menigeen','onbep.vnw','menigeen zegt niet precies wie.','pers.vnw'],
   ['wat','vr.vnw','Dit stuk is gemaakt van een vraag: Wat voor nut heeft een dergelijke maatregel? wat (voor) staat aan het begin ervan.','bw'],
   ['dergelijke','aanw.vnw','dergelijke wijst de maatregel aan (zo’n maatregel).','bn']]],
 ['c','Heeft niemand hier wat over voor zo’n goed doel als de Brandwondenstichting? Zou die iets helpen?',[
   ['niemand','onbep.vnw','niemand zegt niet precies wie.','pers.vnw'],
   ['wat','onbep.vnw','wat = iets: Heeft niemand hier iets over voor…','vr.vnw'],
   ['zo’n','aanw.vnw','zo’n wijst het doel aan.','olw'],
   ['die','aanw.vnw','die wijst terug naar de Brandwondenstichting.','pers.vnw'],
   ['iets','onbep.vnw','iets zegt niet precies wat.','pers.vnw']]],
].forEach(([l,zin,ws])=>ws.forEach(([w,a,uit,buur,k],i)=>{
  const z=U(zin,w,k||1);
  Q.push({id:`p1${l}${i+1}`,o:'p1',nr:`Opdracht 1${l} · ${w}`,q:`Welke woordsoort is het onderstreepte woord?${S(z)}`,a,f:DRIE.includes(buur)?fout(a,'pers.vnw',uit).filter(x=>x[0]!==a):fout(a,buur,uit),
   tv:`Noteer de woordsoort van het onderstreepte woord: aanw.vnw, vr.vnw of onbep.vnw.${S(z)}`,
   u:`<b>${w}</b> = <b>${a}</b> (${NAAM[a]}). ${uit}<div class="why">${WAAROM[a]}</div>`,
   v:{q:`Staat het woord in het rijtje van aanw.vnw, vr.vnw of onbep.vnw? Welke woordsoort is het onderstreepte woord?${S(z)}`}})}));

/* ---------- opdracht 2: zelf vinden ---------- */
[
 ['a','Wie van jullie kan net zulke mooie tekeningen maken als deze hier aan de muur?',[['Wie','vr.vnw','Wie staat aan het begin van een vraag.'],['zulke','aanw.vnw','zulke wijst de tekeningen aan.'],['deze','aanw.vnw','deze wijst de tekeningen aan de muur aan (deze tekeningen).']],'Wie (vr.vnw), zulke (aanw.vnw), deze (aanw.vnw)','jullie is pers.vnw, hier is een bijwoord (plaats).'],
 ['b','Nathalie wil graag iemand ontmoeten om wat leuks mee te doen.',[['iemand','onbep.vnw','iemand zegt niet precies wie.'],['wat','onbep.vnw','wat = iets: om iets leuks mee te doen.']],'iemand (onbep.vnw), wat (onbep.vnw)','Hier is wat geen vraag: je kunt er iets van maken.'],
 ['c','Ene Jansen vertelde me welke mensen dit huis kochten en wat men ervoor betaalde.',[['Ene','onbep.vnw','ene Jansen: je weet niet precies wie.'],['welke','vr.vnw','Gemaakt van een vraag: Welke mensen kochten dit huis?'],['dit','aanw.vnw','dit wijst het huis aan.'],['wat','vr.vnw','Gemaakt van een vraag: Wat betaalde men ervoor?'],['men','onbep.vnw','men staat in het rijtje van het onbepaald voornaamwoord.']],'Ene (onbep.vnw), welke (vr.vnw), dit (aanw.vnw), wat (vr.vnw), men (onbep.vnw)','me is pers.vnw (vertelde hem).'],
].forEach(([l,zin,ws,alles,extra])=>{
  ws.forEach(([w,a,uit],i)=>{const z=U(zin,w);
   Q.push({id:`p2${l}${i+1}`,o:'p2',nr:`Opdracht 2${l} · ${w}`,q:`Welke woordsoort is het onderstreepte woord?${S(z)}`,a,f:fout(a,'pers.vnw',uit),
    tv:`Noteer de woordsoort van het onderstreepte woord: aanw.vnw, vr.vnw of onbep.vnw.${S(z)}`,
    u:`<b>${w}</b> = <b>${a}</b>. ${uit}<div class="why">${WAAROM[a]}</div>`,v:{q:`Welke soort voornaamwoord is het onderstreepte woord?${S(z)}`}})});
  /* hoeveel staan er in de zin? */
  const n=ws.length,opt=[n-1,n+1,n+2].filter(x=>x>0);
  Q.push({id:`p2${l}n`,o:'p2',nr:`Opdracht 2${l}`,q:`Hoeveel aanwijzende, vragende en onbepaalde voornaamwoorden staan er in deze zin?${S(zin)}`,a:String(n),
   f:opt.map(x=>[String(x),`Loop elk woord langs het schema. Het zijn: ${alles}. ${extra}`]),
   tv:`Noteer de aanwijzende, vragende en onbepaalde voornaamwoorden en zet de woordsoort erachter.${S(zin)}`,tvVrij:true,
   u:`${n}: ${alles}. ${extra}`,v:{q:`Tel de woorden die in het schema van aanw.vnw, vr.vnw en onbep.vnw staan.${S(zin)}`},mc:1});
});

/* ---------- opdracht 3: invullen (meerkeuze: welke zin is helemaal goed?) ---------- */
[
 ['a','In … land hebben ze van … lekkere wafels met … heerlijke poedersuiker?',
  'In welk (vr.vnw) land hebben ze van die (aanw.vnw) lekkere wafels met zulke (aanw.vnw) heerlijke poedersuiker?',
  [['In welk (vr.vnw) land hebben ze van die (aanw.vnw) lekkere wafels met dat (aanw.vnw) heerlijke poedersuiker?','het is <b>de</b> poedersuiker: dan die of zulke, niet dat. En die mag je maar één keer gebruiken, dus hier zulke.'],
   ['In welk (onbep.vnw) land hebben ze van die (aanw.vnw) lekkere wafels met zulke (aanw.vnw) heerlijke poedersuiker?','Het is een vraag en welk staat aan het begin: vr.vnw.'],
   ['In welk (vr.vnw) land hebben ze van die (vr.vnw) lekkere wafels met zulke (aanw.vnw) heerlijke poedersuiker?','die wijst de wafels aan: aanw.vnw.']],
  'Ook goed: In welk land hebben ze van zulke lekkere wafels met die heerlijke poedersuiker? Let op: poedersuiker is een de-woord, dus niet dat.'],
 ['b','‘Het is … of …’, zei de coach. ‘Als … helpt in de aanval, winnen we … potje wel.’',
  '‘Het is alles (onbep.vnw) of niets (onbep.vnw)’, zei de coach. ‘Als iedereen (onbep.vnw) helpt in de aanval, winnen we dit (aanw.vnw) potje wel.’',
  [['‘Het is dit (aanw.vnw) of dat (aanw.vnw)’, zei de coach. ‘Als iedereen (onbep.vnw) helpt in de aanval, winnen we dit (aanw.vnw) potje wel.’','Elk woord maar één keer: dit staat er twee keer in.'],
   ['‘Het is alles (onbep.vnw) of niets (onbep.vnw)’, zei de coach. ‘Als iedereen (aanw.vnw) helpt in de aanval, winnen we dit (aanw.vnw) potje wel.’','iedereen zegt niet precies wie: onbep.vnw.'],
   ['‘Het is alles (onbep.vnw) of niets (onbep.vnw)’, zei de coach. ‘Als iedereen (onbep.vnw) helpt in de aanval, winnen we deze (aanw.vnw) potje wel.’','het potje is een het-woord: dit potje, niet deze.']],
  'Ook goed: ‘Het is dit of dat’ … ‘Als iedereen helpt in de aanval, winnen we zo’n potje wel.’ Zolang je elk woord maar één keer gebruikt.'],
 ['c','Waarom wil … ons vertellen … ons … kunstje geflikt heeft? ’t Is me … moois!',
  'Waarom wil niemand (onbep.vnw) ons vertellen wie (vr.vnw) ons dit (aanw.vnw) kunstje geflikt heeft? ’t Is me wat (onbep.vnw) moois!',
  [['Waarom wil niemand (onbep.vnw) ons vertellen wie (onbep.vnw) ons dit (aanw.vnw) kunstje geflikt heeft? ’t Is me wat (onbep.vnw) moois!','wie ons dit kunstje geflikt heeft is gemaakt van een vraag (Wie heeft ons dit kunstje geflikt?): vr.vnw.'],
   ['Waarom wil niemand (onbep.vnw) ons vertellen wie (vr.vnw) ons dit (aanw.vnw) kunstje geflikt heeft? ’t Is me wat (vr.vnw) moois!','wat moois = iets moois: onbep.vnw.'],
   ['Waarom wil niemand (onbep.vnw) ons vertellen wie (vr.vnw) ons deze (aanw.vnw) kunstje geflikt heeft? ’t Is me wat (onbep.vnw) moois!','het kunstje is een het-woord: dit, niet deze.']],
  'Ook goed: iemand in plaats van niemand, of zo’n kunstje.'],
].forEach(([l,gat,a,f,extra])=>Q.push({id:'p3'+l,o:'p3',nr:'Opdracht 3'+l,q:`Welke ingevulde zin is helemaal goed, met de goede woordsoorten?${S(gat)}`,a,f,
  tv:`Vul op de puntjes een aanwijzend, vragend of onbepaald voornaamwoord in en zet de woordsoort erachter. Gebruik elk woord maar één keer.${S(gat)}`,tvVrij:true,
  u:`${S(a)}${extra}`,v:{q:`Vul in met woorden uit het schema (elk woord één keer). Welke zin is helemaal goed?${S(gat)}`}}));

/* ---------- opdracht 5: tekst 1 Vadertje Tijd ---------- */
const UITL={blw:'bepaald lidwoord',olw:'onbepaald lidwoord',czn:'concreet zn',azn:'abstract zn','zn-e':'eigennaam',bn:'bijvoeglijk nw','st.bn':'stoffelijk bn',
 zww:'zelfstandig ww',kww:'koppelwerkwoord',hww:'hulpwerkwoord','pers.vnw':'persoonlijk vnw','bez.vnw':'bezittelijk vnw','wed.vnw':'wederkerend vnw',
 'aanw.vnw':'aanwijzend vnw','vr.vnw':'vragend vnw','onbep.vnw':'onbepaald vnw',vz:'voorzetsel',bw:'bijwoord'};
const BUREN={blw:['aanw.vnw','pers.vnw','olw'],olw:['blw','onbep.vnw','bn'],czn:['azn','zn-e','bn'],azn:['czn','zn-e','zww'],'zn-e':['czn','azn','blw'],
 bn:['st.bn','bw','czn'],'st.bn':['bn','czn','bw'],zww:['kww','hww','bw'],kww:['hww','zww','bw'],hww:['kww','zww','bw'],
 'pers.vnw':['onbep.vnw','aanw.vnw','bez.vnw'],'bez.vnw':['pers.vnw','aanw.vnw','blw'],'aanw.vnw':['pers.vnw','vr.vnw','onbep.vnw'],
 'vr.vnw':['aanw.vnw','onbep.vnw','bw'],'onbep.vnw':['pers.vnw','aanw.vnw','vr.vnw'],vz:['bw','blw','zww'],bw:['vz','bn','aanw.vnw']};
const T=[
 [2,'Hij is de personificatie van tijd.','Hij','pers.vnw','Hij staat in plaats van Vadertje Tijd.'],
 [2,'Hij is de personificatie van tijd.','de','blw','de personificatie: bepaald lidwoord.'],
 [3,'Iedereen heeft hem weleens gezien.','Iedereen','onbep.vnw','iedereen zegt niet precies wie.'],
 [4,'Meestal wordt hij afgebeeld met een baard en vleugels.','Meestal','bw','meestal zegt wanneer (hoe vaak).'],
 [4,'Meestal wordt hij afgebeeld met een baard en vleugels.','wordt','hww','wordt afgebeeld: er staat nog een werkwoord bij, dus hulpwerkwoord.'],
 [4,'Meestal wordt hij afgebeeld met een baard en vleugels.','afgebeeld','zww','afgebeeld (van afbeelden) zegt wat er gebeurt.'],
 [4,'… een lendendoek om het naakte lichaam …','om','vz','om het naakte lichaam: vóór een woordgroep.'],
 [4,'… een lendendoek om het naakte lichaam …','naakte','bn','naakte zegt iets over lichaam.'],
 [5,'Zijn attributen zijn een zandloper en een zeis.','zijn','kww','zijn koppelt de attributen aan een zandloper en een zeis. Er staat geen ander werkwoord bij.',2],
 [6,'Wat doet zo’n zeis bij hem?','Wat','vr.vnw','Wat staat aan het begin van een vraag.'],
 [6,'Wat doet zo’n zeis bij hem?','zo’n','aanw.vnw','zo’n wijst de zeis aan.'],
 [7,'Dat zit zo.','Dat','aanw.vnw','Dat wijst terug naar de vraag uit zin 6 (een hele zin).'],
 [8,'… met de naam van landbouwgod Kronos.','Kronos','zn-e','Kronos is een naam: eigennaam.'],
 [9,'Deze had als attribuut een zeis.','Deze','aanw.vnw','Deze wijst terug naar Kronos (deze god).'],
 [10,'Die werd gebruikt om het graan te maaien.','Die','aanw.vnw','Die wijst terug naar de zeis uit zin 9. Hij staat aan het begin van de zin.'],
 [10,'Die werd gebruikt om het graan te maaien.','graan','czn','Graan kun je zien en aanraken.'],
 [12,'Zij worden soms voorgesteld als paar.','Zij','pers.vnw','Zij = Vadertje Tijd en Moeder Natuur.'],
 [12,'Zij worden soms voorgesteld als paar.','soms','bw','soms zegt wanneer (hoe vaak).'],
 [13,'Je komt Vader Tijd tegen in de beeldhouw- en schilderkunst.','Je','onbep.vnw','Je = men: het gaat niet om jou, maar om mensen in het algemeen. Lastig geval uit de theorie!'],
 [13,'… maar ook als koperen windvaan.','koperen','st.bn','De windvaan is van koper gemaakt: stoffelijk bijvoeglijk naamwoord.'],
 [13,'… maar ook als koperen windvaan.','windvaan','czn','Een windvaan kun je zien en aanraken.'],
 [14,'… een slang die in zijn eigen staart bijt …','zijn','bez.vnw','zijn staart: van wie de staart is.'],
 [14,'… omdat de tijd eeuwig is.','eeuwig','bn','eeuwig zegt iets over de tijd.'],
 [15,'Als naast hem een baby’tje is afgebeeld, …','naast','vz','naast hem: vóór een woordgroep.'],
 [15,'… stelt hij het oude jaar voor en het kindje het nieuwe jaar.','het','blw','het kindje: er staat een zelfstandig naamwoord achter, dus bepaald lidwoord.',2]];
T.forEach(([zn,zin,w,a,uit,k],i)=>{const z=U(zin,w,k||1);
 Q.push({id:'p5-'+(i+1),o:'p5',nr:`Opdracht 5 · zin ${zn}`,q:`Welke woordsoort is <b>${w}</b>?${S(z)}`,a,
  f:BUREN[a].map(x=>[x,`${x} = ${UITL[x]}. ${uit}`]),
  tv:`Noteer de woordsoort van <b>${w}</b> (blw, olw, czn, azn, zn-e, bn, st.bn, zww, kww, hww, pers.vnw, bez.vnw, wed.vnw, wedig.vnw, aanw.vnw, vr.vnw, onbep.vnw, vz of bw).${S(z)}`,
  u:`<b>${w}</b> = <b>${a}</b>. ${uit}`,v:{q:`Tekst Vadertje Tijd, zin ${zn}. Wat is de woordsoort van het onderstreepte woord?${S(z)}`}})});

/* ---------- extra: de lastige gevallen je, het, wat (zelfgemaakt, bij de theorie) ---------- */
[
 ['je','In Nederland heb je mooi pech met die natte zomers.','onbep.vnw','je = men: mensen in het algemeen.',['pers.vnw','bez.vnw','aanw.vnw']],
 ['je','Heb jij je jas al aan?','bez.vnw','je jas = zijn jas: van wie de jas is.',['onbep.vnw','pers.vnw','wed.vnw']],
 ['Het','Het regent hier altijd.','onbep.vnw','het geeft het weer aan, het verwijst niet naar een woord.',['pers.vnw','blw','aanw.vnw']],
 ['Het','Ik heb een nieuw boek. Het ligt op tafel.','pers.vnw','Het = het boek: het verwijst naar een woord.',['onbep.vnw','blw','aanw.vnw']],
 ['wat','Er is altijd wel wat op televisie.','onbep.vnw','wat = iets.',['vr.vnw','aanw.vnw','pers.vnw']],
 ['Wat','Wat ga je vanavond doen?','vr.vnw','wat staat aan het begin van een vraag.',['onbep.vnw','aanw.vnw','bw']],
 ['daar','Ik woon daar al tien jaar.','bw','daar geeft een plaats aan: bijwoord, geen aanw.vnw.',['aanw.vnw','onbep.vnw','vz']],
 ['Hoe','Hoe laat begint de film?','bw','hoe is een vraagwoord, maar volgens het boek een bijwoord (net als waar en wanneer).',['vr.vnw','aanw.vnw','onbep.vnw']],
 ['dat','We gaan morgen naar het strand. Ik vind dat altijd leuk.','aanw.vnw','dat wijst terug naar een hele zin.',['pers.vnw','onbep.vnw','vr.vnw']],
].forEach(([w,zin,a,uit,f],i)=>{const z=U(zin,w);
 Q.push({id:'t6-'+(i+1),o:'t6',nr:'Lastige gevallen',q:`Welke woordsoort is het onderstreepte <b>${w}</b>?${S(z)}`,a,f:f.map(x=>[x,uit]),
  tv:`Noteer de woordsoort van het onderstreepte woord.${S(z)}`,u:`<b>${a}</b>. ${uit}`,v:{q:`Denk aan de lastige gevallen uit de theorie. Wat is het onderstreepte woord?${S(z)}`}})});
Q.push({id:'t6-r1',o:'t6',nr:'Schema',q:'Welk rijtje bevat alleen <b>aanwijzende</b> voornaamwoorden?',a:'deze, zo’n, dergelijke, zelf',
 f:[['deze, daar, dat, zulke','daar is een bijwoord (plaats).'],['die, wie, dit, dezelfde','wie is een vragend voornaamwoord.'],['dat, iets, hetzelfde, zo’n','iets is een onbepaald voornaamwoord.']],
 u:'Aanwijzend: deze, die, dit, dat, zulk(e), zo’n, dergelijk(e), zelf, dezelfde, hetzelfde.',v:{q:'Welke vier woorden staan allemaal in het rijtje van het aanw.vnw?'},mc:1});
Q.push({id:'t6-r2',o:'t6',nr:'Schema',q:'Welk woord is <b>geen</b> onbepaald voornaamwoord?',a:'welke',
 f:[['menigeen','menigeen staat in het rijtje van het onbep.vnw.'],['men','men staat in het rijtje van het onbep.vnw.'],['een of ander','een of ander(e) staat in het rijtje van het onbep.vnw.']],
 u:'welk(e) is een vragend voornaamwoord.',v:{q:'Welk woord hoort bij het vragend voornaamwoord en niet bij het onbepaald voornaamwoord?'},mc:1});

V.SECS.push(...SECS);V.Q.push(...Q);
V.BEG.push(
 ['aanwijzend voornaamwoord (aanw.vnw)','wijst een mens, dier of ding aan, of terug naar een hele zin: deze, die, dit, dat, zulk(e), zo’n, dergelijk(e), zelf, dezelfde, hetzelfde','6'],
 ['vragend voornaamwoord (vr.vnw)','aan het begin van een vraag of van een zin die van een vraag gemaakt is: wie, wat, welk(e), wat voor (een)','6'],
 ['onbepaald voornaamwoord (onbep.vnw)','duidt een persoon of zaak aan, maar niet precies wie of wat: niets, (zo)iets, alles, het, wat, iemand, niemand, iedereen, men, ene, (een) zekere, een of ander(e), ieder(e), elk(e), menig(e), menigeen','6'],
 ['je, het, wat als onbep.vnw','je = men · het = weer, tijd of sfeer · wat = iets','6'],
 ['daar, waar, wanneer, hoe','bijwoorden, geen voornaamwoorden','6']);
Object.assign(V.SNAP,{t6:[['Waarom is wat in “Josh vroeg wat ik deed” een vr.vnw?','Het stuk na vroeg is gemaakt van een vraag: Wat deed je? Het woord dat zo’n vraag begint, blijft een vragend voornaamwoord, ook al staat er geen vraagteken.'],
 ['Hoe weet ik of het een lidwoord is?','Staat er een zelfstandig naamwoord achter (het huis), dan is het een lidwoord. Staat het in plaats van een woord (Het ligt op tafel = het boek), dan pers.vnw. Verwijst het nergens naar (Het regent), dan onbep.vnw.']]});
V.PN['6']='Grammatica woordsoorten §6 · aanwijzend, vragend en onbepaald voornaamwoord';
if(!V.leer.includes('6'))V.leer.splice(V.leer.indexOf('4')+1,0,'6');
/* volgorde: §6 direct na §4 */
const ORDE=['4','6','z3','z5','vz','b5','s4','s11','mix'];
const pos=s=>ORDE.indexOf(s.par)*100+(s.nr==='T'?0:s.nr==='D'?1:2);
const idx=new Map(V.SECS.map((s,i)=>[s,i]));
V.SECS.sort((a,b)=>pos(a)-pos(b)||idx.get(a)-idx.get(b));
V.kop='Grammatica §3, §4, §5, §6 · vaste voorzetsels · beeldspraak · spelling §4 en §11 · lesmateriaal docent';
V.log.unshift(['wo 2 dec','Toegevoegd: woordsoorten §6 aanwijzend, vragend en onbepaald voornaamwoord (blz. 216–217). Hoort bij de repetitie van 9 december.','§6: theorie, opdracht 1, 2, 3 en 5 (Vadertje Tijd), lastige gevallen je, het en wat']);
})();
