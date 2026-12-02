/* Nederlands, aanvulling 30 nov 2026: lesmateriaal van de docent (mevr. Van der Steen), van de ouder gekregen.
   - Hand-out beeldspraak en Oefenopdracht beeldspraak (14 zinnen, met de antwoorden uit de les).
   - Uit de PowerPoints: mv of vv?, het vaste voorzetsel herkennen, ons/je/haar op drie manieren,
     de 8 gevallen van het koppelteken, rijtjes Engelse werkwoorden.
   - Proeftoets Nederlands volgt nu de verdeling van de repetitie (V.proefIds), met vragen van de docent erin.
   De zinnen en antwoorden komen van de docent; de foute keuzes en uitleg zijn door Claude gemaakt. */
(()=>{
const V=VAKDATA.ne;if(!V)return;
const S=s=>`<div class="de">${s}</div>`;
const U=(zin,deel)=>S(zin.replace(deel,`<u><b>${deel}</b></u>`));
const SECS=[],Q=[];
const SOORT=['vergelijking','metafoor','personificatie'];
const WAT={
 vergelijking:'Bij een vergelijking staan object én beeld in de zin, verbonden door een vergelijkingswoord (als, lijkt wel, net, zo … als, een … van een), of met het beeld tussen komma’s achter het object.',
 metafoor:'Bij een metafoor vervangt het beeld het object: je moet het object er zelf bij denken. Staan ze er allebei, dan zit er een vorm van zijn tussen, geen vergelijkingswoord.',
 personificatie:'Bij een personificatie doet iets levenloos (of een dier) iets wat alleen mensen doen.'};

/* =====================================================================
   Taal §5 beeldspraak: hand-out van de docent
   ===================================================================== */
SECS.push(
 {id:'bh',par:'b5',nr:'D',name:'Hand-out van je docent: drie vormen',c:'--c5',sub:'Hand-out beeldspraak · vergelijking, metafoor, personificatie',
  rules:[['Object','iets uit de werkelijkheid',''],
   ['Beeld','iets (figuurlijks) waarmee het object wordt vergeleken of aangeduid',''],
   ['Vergelijking','beeld en object staan allebei in de zin, verbonden door een vergelijkingswoord: als een…, lijkt wel een…, net een…, zo … als een…, een … van een…','Mick en Wouter (o) lijken op elkaar als twee druppels water (b). · Hij is een boom (b) van een kerel (o).'],
   ['Vergelijking zonder vergelijkingswoord','het beeld staat direct achter het object, tussen komma’s (bijstelling): asyndetische vergelijking','De vuurtoren (o), een trouwe wachter (b), stond op het hoge duin.'],
   ['Metafoor','alleen het beeld staat in de zin; het object is vervangen door het beeld. Het object denk je er zelf bij','Die zwijnenstal (b) moet je eens opruimen. (o = je kamer)'],
   ['Metafoor met zijn','beeld en object staan er allebei, maar verbonden door een vorm van zijn, niet door een vergelijkingswoord','Sanne (o) is de prinses (b) van de klas.'],
   ['Werkwoord als metafoor','ook een werkwoord kan een metafoor zijn','De overheid gaat snoeien (b) in de uitgaven. (o = verminderen)'],
   ['Spreekwoorden','spreekwoorden (en veel uitdrukkingen) zijn altijd metaforen','Als twee honden vechten om een been, loopt de derde ermee heen.'],
   ['Personificatie','iets levenloos wordt voorgesteld als een levend persoon','Het huis kreunde (b) onder de windvlagen. · Het gevaar loerde (b) op elke straathoek.']]},
 {id:'bo',par:'b5',nr:'D',name:'Oefenopdracht van je docent',c:'--c2',sub:'Oefenblad beeldspraak · 14 zinnen · V, M of P en de letterlijke betekenis',
  rules:[['Zo pak je het aan','1 Welke woorden zijn de beeldspraak? 2 Vergelijking, metafoor of personificatie? 3 Wat staat er letterlijk?',''],
   ['Vergelijking?','zoek een vergelijkingswoord: als, lijkt wel, net, zo … als, een … van een',''],
   ['Personificatie?','doet iets levenloos iets menselijks (hoesten, lachen, bulderen)?',''],
   ['Metafoor?','vervangt het beeld het object (die ezel = die domme leerling)? Spreekwoord? Altijd metafoor','']]},
 {id:'bz',par:'b5',nr:'D',name:'Zelf een metafoor maken',c:'--c4',sub:'Startopdracht van je docent · ezel, oceaan, goud(en)',rules:[['Metafoor maken','gebruik het woord voor iets anders dat erop lijkt, zonder als','Die ezel heeft zijn schrift weer vergeten.']]}
);

/* soort-vraag + betekenis-vraag per zin. w = woorden van de beeldspraak, b = betekenis (docent), fb = foute betekenissen */
const BS=(id,o,nr,zin,soort,w,b,fb,extra='')=>{
 Q.push({id:id+'s',o,nr,q:`Welke vorm van beeldspraak staat in deze zin?${S(zin)}`,a:soort,
  f:SOORT.filter(x=>x!==soort).map(x=>[x,WAT[soort]]),
  tv:`Benoem de beeldspraak: vergelijking, metafoor of personificatie. Noteer ook welke woorden de beeldspraak zijn.${S(zin)}`,
  u:`<b>${soort[0].toUpperCase()+soort.slice(1)}: ${w}</b>. ${extra||WAT[soort]}`,
  v:{q:`Is dit een vergelijking (V), een metafoor (M) of een personificatie (P)?${S(zin)}`}});
 Q.push({id:id+'b',o,nr,q:`Wat betekent deze zin letterlijk?${S(zin)}`,a:b,
  f:fb.map(x=>[x,`Kijk naar de beeldspraak (${w}): waar lijkt het beeld op?`]),
  tv:`Schrijf de letterlijke betekenis van de zin op.${S(zin)}`,
  u:`Letterlijk: <b>${b}</b>`,v:{q:`De beeldspraak in deze zin is: ${w}. Wat wordt er eigenlijk bedoeld?${S(zin)}`}});
};

/* Oefenopdracht beeldspraak, zin 1 t/m 14 (antwoorden zoals in de les) */
[
 [1,'Ze praat als een kip zonder kop.','vergelijking','als een kip zonder kop','Ze praat zonder na te denken.',['Ze praat heel zacht.','Ze praat heel langzaam.','Ze praat over eten.'],'Vergelijkingswoord als: object (ze) en beeld (een kip zonder kop) staan er allebei.'],
 [2,'Onze oude auto hoest en kucht bij het starten.','personificatie','(Onze oude auto) hoest en kucht','Onze oude auto start heel moeilijk.',['Onze oude auto start heel snel.','Er zit iemand ziek in de auto.','Onze oude auto maakt geen geluid.'],'Een auto kan niet hoesten of kuchen: dat doet een mens.'],
 [3,'Het nieuws sloeg in als een bom.','vergelijking','als een bom','Het nieuws kwam zeer onverwacht en zorgde voor veel opschudding.',['Het nieuws ging over een bom.','Het nieuws was saai.','Het nieuws kwam pas heel laat.'],'Vergelijkingswoord als: het nieuws (object) wordt vergeleken met een bom (beeld).'],
 [4,'Die ezel is weer zijn schrift vergeten.','metafoor','Die ezel','Die domme leerling is weer zijn schrift vergeten.',['Het dier is zijn schrift vergeten.','Die koppige leraar is zijn schrift vergeten.','Die leerling is weer te laat.'],'Alleen het beeld (ezel) staat er; het object (de domme leerling) denk je erbij.'],
 [5,'‘Jullie leveren mij bergen werk,’ zuchtte de leraar.','metafoor','bergen','‘Jullie leveren mij heel veel werk,’ zuchtte de leraar.',['‘Jullie leveren mij werk over bergen,’ zuchtte de leraar.','‘Jullie leveren mij heel weinig werk,’ zuchtte de leraar.','‘Jullie leveren mij moeilijk werk,’ zuchtte de leraar.'],'bergen vervangt heel veel: alleen het beeld staat er. (Zuchten doet de leraar echt, dat is geen beeldspraak.)'],
 [6,'Het leek wel oorlog toen ze in de wijk vuurwerk afstaken.','vergelijking','leek (wel) oorlog','Er waren veel knallen te horen toen ze in de wijk vuurwerk afstaken.',['Er was echt oorlog in de wijk.','Het was heel stil in de wijk.','Er was ruzie in de wijk.'],'Vergelijkingswoord: leek wel.'],
 [7,'Na een spannend begin ging de film uit als een nachtkaars.','vergelijking','als een nachtkaars','Na een spannend begin verloor de film aan het eind veel van de spanning.',['Na een spannend begin viel de stroom uit.','Na een spannend begin werd de film steeds spannender.','De film duurde tot diep in de nacht.'],'Vergelijkingswoord als: een nachtkaars dooft langzaam uit, zo werd de film steeds saaier.'],
 [8,'‘Dit slootwater drink ik niet,’ zei Matthijs tegen de koffiejuffrouw.','metafoor','Dit slootwater','‘Deze slechte koffie drink ik niet,’ zei Matthijs tegen de koffiejuffrouw.',['‘Dit water uit de sloot drink ik niet,’ zei Matthijs.','‘Deze koude thee drink ik niet,’ zei Matthijs.','‘Deze lekkere koffie drink ik niet,’ zei Matthijs.'],'slootwater vervangt de slechte koffie: alleen het beeld staat er.'],
 [9,'Aan de kust buldert een zware storm.','personificatie','buldert (een zware storm)','Aan de kust waait met veel geraas een zware storm.',['Aan de kust is het windstil.','Aan de kust schreeuwt iemand.','Aan de kust regent het zacht.'],'Bulderen (hard en boos roepen) doet een mens; een storm is levenloos.'],
 [10,'De buitenlandse inval veroorzaakte een golf van terreur.','metafoor','een golf','De buitenlandse inval veroorzaakte een grote toename van terreur.',['De buitenlandse inval veroorzaakte een overstroming.','De buitenlandse inval zorgde voor minder terreur.','De buitenlandse inval kwam vanaf zee.'],'golf vervangt een grote toename: alleen het beeld staat er.'],
 [11,'Als twee honden vechten om een been, loopt de derde ermee heen.','metafoor','de hele zin (spreekwoord)','Als twee partijen ruzie maken, kan een derde partij daar voordeel van hebben.',['Honden vechten graag om botten.','Als twee mensen ruzie maken, gaat een derde weg.','Wie vecht, verliest altijd.'],'Spreekwoorden zijn altijd metaforen! Er staat alleen het beeld; het object denk je erbij.'],
 [12,'De hooligan was tegenover de ME zo mak als een lammetje.','vergelijking','(zo mak als) een lammetje','De hooligan was tegenover de ME heel erg gehoorzaam.',['De hooligan was tegenover de ME heel agressief.','De hooligan had een lammetje bij zich.','De hooligan was bang voor dieren.'],'Vergelijkingswoorden zo … als.'],
 [13,'De lekkerste patat koop je bij die tent op de hoek.','metafoor','die tent','De lekkerste patat koop je bij die snackbar op de hoek.',['De lekkerste patat koop je bij een kraam op de camping.','De lekkerste patat koop je op een festival.','De lekkerste patat maak je zelf.'],'tent vervangt snackbar: alleen het beeld staat er.'],
 [14,'Na de proefwerkweek lachte de toekomst Tess weer tegemoet.','personificatie','lachte (de toekomst)','Na de proefwerkweek zag de toekomst er weer rooskleurig uit voor Tess.',['Na de proefwerkweek moest Tess hard lachen.','Na de proefwerkweek zag de toekomst er somber uit voor Tess.','Na de proefwerkweek dacht Tess niet aan later.'],'Lachen doet een mens; de toekomst is levenloos.']
].forEach(([n,zin,soort,w,b,fb,uit])=>BS('bo'+n,'bo','Oefenopdracht zin '+n,zin,soort,w,b,fb,uit));

/* hand-out: de lastige gevallen */
[
 ['bh1','Mick en Wouter lijken op elkaar als twee druppels water.','vergelijking','als twee druppels water','object: Mick en Wouter; beeld: twee druppels water; vergelijkingswoord als.'],
 ['bh2','Hij is een boom van een kerel.','vergelijking','een boom van (een kerel)','Ook een … van een is een vergelijkingswoord. Object: kerel; beeld: boom.'],
 ['bh3','De vuurtoren, een trouwe wachter, stond op het hoge duin.','vergelijking','(De vuurtoren,) een trouwe wachter','Geen vergelijkingswoord, maar het beeld staat tussen komma’s direct achter het object: een asyndetische vergelijking.'],
 ['bh4','Sanne is de prinses van de klas.','metafoor','(is) de prinses','Object (Sanne) en beeld (prinses) staan er allebei, maar verbonden door is (een vorm van zijn), niet door een vergelijkingswoord. Dan is het een metafoor!'],
 ['bh5','De overheid gaat snoeien in de uitgaven.','metafoor','snoeien','Ook een werkwoord kan een metafoor zijn: snoeien = verminderen. Er doet niets levenloos iets menselijks (de overheid bestaat uit mensen).'],
 ['bh6','Die zwijnenstal moet je eens opruimen.','metafoor','Die zwijnenstal','Alleen het beeld staat er; het object (je kamer) denk je erbij.'],
 ['bh7','Het huis kreunde onder de windvlagen.','personificatie','(Het huis) kreunde','Kreunen doet een mens; een huis is levenloos.'],
 ['bh8','Het gevaar loerde op elke straathoek.','personificatie','(Het gevaar) loerde','Loeren doet een mens (of dier); gevaar is niet levend.']
].forEach(([id,zin,soort,w,uit])=>Q.push({id,o:'bh',nr:'Hand-out',q:`Welke vorm van beeldspraak staat in deze zin?${S(zin)}`,a:soort,
  f:SOORT.filter(x=>x!==soort).map(x=>[x,uit]),tv:`Benoem de beeldspraak (vergelijking, metafoor of personificatie) en noteer welke woorden de beeldspraak zijn.${S(zin)}`,
  u:`<b>${soort[0].toUpperCase()+soort.slice(1)}: ${w}</b>. ${uit}`,v:{q:`Vergelijking, metafoor of personificatie?${S(zin)}`}}));
Q.push({id:'bh9',o:'bh',nr:'Hand-out',q:'Wat is het verschil tussen <b>Rein is zo sluw als een vos</b> en <b>Sanne is de prinses van de klas</b>?',
  a:'De eerste is een vergelijking (vergelijkingswoorden zo … als), de tweede een metafoor (alleen een vorm van zijn tussen object en beeld)',
  f:[['Het zijn allebei vergelijkingen, want object en beeld staan er allebei','Kijk naar het woord tussen object en beeld: is dat een vergelijkingswoord of een vorm van zijn?'],['Het zijn allebei metaforen, want er staat een vorm van zijn in','Bij zo sluw als staat er een vergelijkingswoord (zo … als): dan is het een vergelijking.'],['De eerste is een personificatie, de tweede een metafoor','Een vos is een dier, maar hij doet hier niets menselijks: het is een vergelijking.']],
  u:'Staan object en beeld er allebei? Kijk dan wat ertussen staat: een vergelijkingswoord → vergelijking; een vorm van zijn → metafoor.',
  v:{q:'Object en beeld staan er allebei. Wanneer is het dan een vergelijking en wanneer een metafoor?'},mc:1});
Q.push({id:'bh10',o:'bh',nr:'Hand-out',q:'Welke uitspraak over spreekwoorden klopt volgens je docent?',a:'Spreekwoorden zijn altijd metaforen.',
  f:[['Spreekwoorden zijn altijd vergelijkingen.','Er staat in een spreekwoord geen object, alleen het beeld: metafoor.'],['Spreekwoorden zijn geen beeldspraak.','Een spreekwoord is figuurlijk bedoeld: het is wel beeldspraak.'],['Spreekwoorden zijn personificaties.','In een spreekwoord doet niet per se iets levenloos iets menselijks.']],
  u:'Spreekwoorden (en veel uitdrukkingen) zijn altijd metaforen: alleen het beeld staat er, de betekenis denk je erbij.',v:{q:'Wat voor beeldspraak is een spreekwoord altijd?'},mc:1});

/* startopdracht: zelf een metafoor */
[['ezel','Die ezel heeft zijn schrift weer vergeten. (ezel = domme leerling)'],['oceaan','Na de vakantie lag er een oceaan aan huiswerk op me te wachten. (oceaan = heel veel)'],['goud','Onze keeper is goud waard. / Ze heeft een gouden stem. (goud = heel waardevol, heel mooi)']].forEach(([w,vb],i)=>
 Q.push({id:'bz'+(i+1),o:'bz',nr:'Startopdracht',t:'open',q:`Schrijf een zin waarin je <b>${w}</b> als metafoor gebruikt.`,
  k:[`${w} betekent in jouw zin niet letterlijk ${w}, maar iets wat erop lijkt`,'er staat geen vergelijkingswoord (als, lijkt wel) in je zin'],vb:[vb]}));

/* =====================================================================
   Zinsdelen §5: uitleg van de docent (vv herkennen, mv of vv?)
   ===================================================================== */
SECS.push({id:'vm',par:'z5',nr:'D',name:'Uitleg docent: vv, bwb of mv?',c:'--c2',sub:'PowerPoint zinsdelen §5 · vast voorzetsel herkennen en mv of vv',
 rules:[['vv herkennen','het vaste voorzetsel kun je niet (of bijna niet) vervangen door een ander voorzetsel','Wij verlangen naar de vakantie. (vv) · Wij fietsen naar onze vakantiebestemming. (bwb: ook langs, door, op)'],
  ['Eén ander voorzetsel, zelfde betekenis','dan is het nog steeds een vv','Ik ben tevreden met (over) mijn cijfers. vv = met mijn cijfers'],
  ['er + voorzetsel','bij een wg kun je een vv vaak vervangen door eraan, erop, ervoor … + een zin','Ik twijfel aan zijn oprechtheid → Ik twijfel eraan dat hij oprecht is.'],
  ['mv of vv?','bij een mv kun je het voorzetsel (aan of voor) vaak weglaten; bij een vv niet','Liesbeth schonk voor Rik een glas in → Liesbeth schonk Rik een glas in (mv). · Ik twijfel aan zijn oprechtheid (vv).'],
  ['mv','vraag bij wg: aan (soms voor) wie + pv + ow + lv + overige ww? Bij ng: voor (soms aan) wie + pv + ow + nw.deel? Bijna altijd een persoon, dier, bedrijf of instelling','']]});
const ZD=(id,nr,zin,deel,a,f,u,vq)=>Q.push({id,o:'vm',nr,q:`Welk zinsdeel is het onderstreepte deel?${U(zin,deel)}`,a,f:f.map(([x,y])=>[x,y]),
 tv:`Benoem het onderstreepte zinsdeel (vv, bwb of mv).${U(zin,deel)}`,u,v:{q:vq+U(zin,deel)}});
ZD('vm1','Uitleg docent','Wij verlangen naar de vakantie.','naar de vakantie','vv',[['bwb','Kun je naar vervangen? *Wij verlangen langs de vakantie: nee. Het voorzetsel hoort vast bij verlangen.'],['mv','Het is geen persoon aan wie of voor wie iets gebeurt.']],'verlangen naar: vast voorzetsel, niet te vervangen → vv.','Hoort naar vast bij het werkwoord?');
ZD('vm2','Uitleg docent','Wij fietsen naar onze vakantiebestemming.','naar onze vakantiebestemming','bwb',[['vv','Je kunt naar vervangen door langs, door of op: dan is het geen vast voorzetsel.'],['mv','Het is geen persoon aan wie of voor wie iets gebeurt.']],'fietsen naar / langs / door: het voorzetsel is te vervangen → bwb (zegt waarheen).','Kun je naar hier vervangen door een ander voorzetsel?');
ZD('vm3','Uitleg docent','Ik ben tevreden met mijn cijfers.','met mijn cijfers','vv',[['bwb','met kun je alleen vervangen door over, en dan blijft de betekenis gelijk: dan is het toch een vast voorzetsel.'],['mv','Het is geen persoon.']],'tevreden zijn met (of over): vast voorzetsel bij een ng → vv.','Hoort met hier vast bij tevreden?');
ZD('vm4','Uitleg docent','Liesbeth schonk voor Rik een glas kruidenbitter in.','voor Rik','mv',[['vv','Je kunt voor weglaten: Liesbeth schonk Rik een glas in. Bij een vv kan dat niet.'],['bwb','Voor wie schonk ze in? Voor Rik: een persoon die iets krijgt.']],'Voor wie schonk Liesbeth een glas in? Voor Rik. En je kunt voor weglaten → mv.','Kun je het voorzetsel hier weglaten?');
ZD('vm5','Uitleg docent','Ik twijfel aan zijn oprechtheid.','aan zijn oprechtheid','vv',[['mv','Je kunt aan niet weglaten: *Ik twijfel zijn oprechtheid. Dan is het een vv.'],['bwb','aan hoort vast bij twijfelen.']],'twijfelen aan: vast voorzetsel. Test: Ik twijfel eraan dat hij oprecht is.','Kun je dit vervangen door eraan + een zin?');
ZD('vm6','Voorbeeldzin docent','Voor jongeren in de puberteit is verlegenheid een buitengewoon vervelende kwaal.','Voor jongeren in de puberteit','mv',[['vv','Bij een ng vraag je: voor wie + pv + ow + nw.deel? Voor wie is verlegenheid een kwaal? Voor jongeren: mv.'],['bwb','Het gaat om personen voor wie iets zo is: mv.']],'Voor wie is verlegenheid een vervelende kwaal? Voor jongeren in de puberteit → mv (bij een ng).','Voor wie is het zo?');
ZD('vm7','Opdracht 6b','Met de stijgende bezoekersaantallen was de museumdirecteur uiteraard erg blij.','Met de stijgende bezoekersaantallen','vv',[['bwb','blij zijn met: met hoort vast bij blij. Het staat vooraan, maar het blijft een vv.'],['mv','Het is geen persoon.']],'blij zijn met: vast voorzetsel bij het ng → vv. Een vv kan ook vooraan in de zin staan.','Hoort met vast bij blij zijn?');
Q.push({id:'vm8',o:'vm',nr:'Startopdracht',q:'Welk vast voorzetsel hoort bij <b>ingaan</b> als het betekent: <i>reageren</i>? (Ik ga graag … je voorstel in.)',a:'op',
 f:[['tegen','ingaan tegen = het ergens niet mee eens zijn.'],['aan','Probeer: ik ga in op je voorstel.'],['over','Probeer: ik ga in op je voorstel.']],tvIn:['voorzetsel'],tvA:['op'],
 u:'ingaan <b>op</b> = reageren. ingaan <b>tegen</b> = het er niet mee eens zijn.',v:{q:'Ik ga graag … je voorstel in (= ik reageer erop). Welk voorzetsel?'}});
Q.push({id:'vm9',o:'vm',nr:'Startopdracht',q:'Welk vast voorzetsel hoort bij <b>ingaan</b> als het betekent: <i>het ergens niet mee eens zijn</i>? (Hij ging … de regels in.)',a:'tegen',
 f:[['op','ingaan op = reageren.'],['naar','Probeer: hij ging in tegen de regels.'],['met','Probeer: hij ging in tegen de regels.']],tvIn:['voorzetsel'],tvA:['tegen'],
 u:'ingaan <b>tegen</b> = het er niet mee eens zijn.',v:{q:'Hij ging … de regels in (= hij was het er niet mee eens). Welk voorzetsel?'}});
Q.push({id:'vm10',o:'vm',nr:'Startopdracht',q:'Welk vast voorzetsel hoort bij <b>grenzen</b>? (Nederland grenst … Duitsland.)',a:'aan',
 f:[['op','Probeer: Nederland grenst aan Duitsland.'],['met','Probeer: Nederland grenst aan Duitsland.'],['tegen','Probeer: Nederland grenst aan Duitsland.']],tvIn:['voorzetsel'],tvA:['aan'],
 u:'grenzen <b>aan</b>.',v:{q:'Nederland grenst … Duitsland. Welk voorzetsel?'}});

/* =====================================================================
   Woordsoorten §4: uitleg van de docent
   ===================================================================== */
SECS.push({id:'od',par:'4',nr:'D',name:'Uitleg docent: één woord, drie woordsoorten',c:'--c3',sub:'PowerPoint woordsoorten §4 · me, je, haar, ons, jullie, hun',
 rules:[['Vervang door','hij/hem → pers.vnw · zijn → bez.vnw · zich → wed.vnw',''],
  ['Kan alle drie','je, ons','Je (pers) ergert je (wed) zeker omdat je (bez) zusje je (pers) heeft gepest.'],
  ['pers of wed','me',''],['pers of bez','haar, jullie, hun',''],
  ['wed.vnw','me/mij, je, zich, ons; mezelf, jezelf, zichzelf, onszelf alleen bij toevallig wederkerende ww',''],
  ['wedig.vnw','elkaar, elkander, mekaar: altijd wedig.vnw','']]});
const JE='Je ergert je zeker omdat je zusje je heeft gepest.';
[['pers.vnw','Hij ergert zich…'],['wed.vnw','Hij ergert zich…'],['bez.vnw','omdat zijn zusje…'],['pers.vnw','…hem heeft gepest']].forEach(([a,t],i)=>{
 let n=0;const z=JE.replace(/(^|[^A-Za-z])([Jj]e)(?=[^A-Za-z])/g,(m,p,w)=>{n++;return p+(n===i+1?`<u><b>${w}</b></u>`:w)});
 Q.push({id:'od'+(i+1),o:'od',nr:'Uitleg docent · je '+(i+1),q:`Welke woordsoort is het onderstreepte <b>je</b>?${S(z)}`,a,
  f:['pers.vnw','bez.vnw','wed.vnw','wedig.vnw'].filter(x=>x!==a).map(x=>[x,'Vervang: Hij ergert zich zeker omdat zijn zusje hem heeft gepest.']),
  tv:`Noteer de woordsoort van het onderstreepte je (pers.vnw, bez.vnw, wed.vnw of wedig.vnw).${S(z)}`,
  u:`<b>${a}</b>. Vervangtruc: ${t} (Hij ergert zich zeker omdat zijn zusje hem heeft gepest.)`,v:{q:`Vervang door hij/hem, zijn of zich. Wat is het onderstreepte je?${S(z)}`}})});
const ONS='Wij schamen ons, want onze buren hebben ons gezien terwijl we ons huis niet hadden opgeruimd.';
[['ons','wed.vnw','Hij schaamt zich',1],['ons','pers.vnw','de buren hebben hem gezien',2],['ons','bez.vnw','zijn huis',3]].forEach(([w,a,t,k],i)=>{
 let n=0;const z=ONS.replace(/(^|[^A-Za-z])(ons)(?=[^A-Za-z])/g,(m,p,x)=>{n++;return p+(n===k?`<u><b>${x}</b></u>`:x)});
 Q.push({id:'os'+(i+1),o:'od',nr:'Startopdracht · ons',q:`Welke woordsoort is het onderstreepte <b>ons</b>?${S(z)}`,a,
  f:['pers.vnw','bez.vnw','wed.vnw','wedig.vnw'].filter(x=>x!==a).map(x=>[x,'Gebruik de vervangtruc: hij/hem, zijn of zich.']),
  tv:`Noteer de woordsoort van het onderstreepte ons.${S(z)}`,u:`<b>${a}</b>. Vervangtruc: ${t}.`,v:{q:`ons kan pers.vnw, bez.vnw of wed.vnw zijn. Wat is het hier?${S(z)}`}})});
Q.push({id:'od5',o:'od',nr:'Check docent',q:'Welke zin bevat <b>geen</b> wederkerig voornaamwoord?',a:'Wij schamen ons erg voor die actie.',
 f:[['Wij vinden mekaar erg aardig.','mekaar is altijd een wederkerig voornaamwoord.'],['Zij beschuldigen elkaar van verraad.','elkaar is altijd een wederkerig voornaamwoord.'],['Zij geven elkander een hand.','elkander is altijd een wederkerig voornaamwoord.']],
 u:'ons in <i>wij schamen ons</i> is een wederkerend voornaamwoord (wed.vnw), geen wederkerig (wedig.vnw). Wederkerig zijn alleen elkaar, elkander en mekaar.',
 v:{q:'In welke zin staat geen elkaar, elkander of mekaar?'},mc:1});
Q.push({id:'od6',o:'od',nr:'Uitleg docent',q:'Welk woord kan <b>geen</b> wederkerend voornaamwoord zijn?',a:'haar',
 f:[['me','Ik schaam me: me kan wed.vnw zijn.'],['je','Jij schaamt je: je kan wed.vnw zijn.'],['ons','Wij schamen ons: ons kan wed.vnw zijn.']],
 u:'haar kan pers.vnw (ik zie haar) of bez.vnw (haar fiets) zijn, maar nooit wed.vnw: zij schaamt <b>zich</b>, niet *zij schaamt haar.',v:{q:'Welk woord kan pers.vnw of bez.vnw zijn, maar nooit wed.vnw?'},mc:1});

/* =====================================================================
   Spelling §4: de 8 gevallen van het koppelteken (docent)
   ===================================================================== */
SECS.push({id:'sk',par:'s4',nr:'D',name:'Uitleg docent: 8 gevallen koppelteken',c:'--c5',sub:'PowerPoint spelling §4 · startopdracht en voorbeelden',
 rules:[['1 Klinkerbotsing','aa, ae, ai, au, ee, ei, eu, ie, ij, oe, oi, oo, ou, ui, uu','na-apen, re-integratie, auto-ongeluk · maar: confectieafdeling, giroafschrift'],
  ['2 Letters, cijfers, tekens, afkortingen, Sint','','A-klasse, 40+-kaas, €-teken, CDA-lid, Sint-Janskerk'],
  ['3 Aardrijkskundige namen','','Noord-Italië, Zeeuw-Vlaanderen, Nieuw-Zeelandse'],
  ['4 Voorvoegsels','adjunct-, aspirant-, assistent-, bijna-, chef-, co-, collega-, ex-, interim-, kandidaat-, leerling-, meester-, niet-, non-, oud-, vice-','ex-kandidaat, oud-burgemeester'],
  ['5 Hoofdletter in tweede deel','','anti-Frans, oer-Hollands, pro-Russisch'],
  ['6 Gelijkwaardige woorden','','singer-songwriter, whisky-soda, maag-darmkanaal'],
  ['7 Engelse leenwoorden met voorzetsel','','burn-out, play-off'],
  ['8 Samenkoppelingen','het laatste deel vast aan het vorige','woon-werkverkeer, doe-het-zelfzaak, kant-en-klaarmaaltijd'],
  ['Weglatingsstreepje','alleen als je een deel van een woord weglaat, niet een heel woord','zomer- en winterseizoen · hoge en lage cijfers · geldbuidels en -koffers · aan- en afvoer']]});
[
 ['sk1','Startopdracht','mee eter','mee-eter',['meeëter','meeeter'],'Klinkerbotsing ee + e: koppelteken (geval 1).'],
 ['sk2','Startopdracht','vwo diploma','vwo-diploma',['VWO’diploma','vwodiploma'],'Afkorting: koppelteken (geval 2). vwo schrijf je met kleine letters.'],
 ['sk3','Startopdracht','koffie automaat','koffieautomaat',['koffie-automaat','koffie automaat'],'ie + a botst niet (staat niet in het rijtje): aan elkaar.'],
 ['sk4','Startopdracht','ex voorzitter','ex-voorzitter',['exvoorzitter','ex voorzitter'],'Na het voorvoegsel ex-: koppelteken (geval 4).'],
 ['sk5','Uitleg docent','Noord Italië','Noord-Italië',['Noorditalië','Noord Italië'],'Aardrijkskundige naam: koppelteken (geval 3).'],
 ['sk6','Uitleg docent','anti Frans','anti-Frans',['antiFrans','anti-frans'],'Tweede deel met hoofdletter: koppelteken (geval 5).'],
 ['sk7','Uitleg docent','burn out','burn-out',['burnout','burn out'],'Engels leenwoord met een voorzetsel (out): koppelteken (geval 7).'],
 ['sk8','Uitleg docent','woon werk verkeer','woon-werkverkeer',['woon-werk-verkeer','woonwerkverkeer'],'Samenkoppeling: koppelteken, en het laatste deel vast aan het vorige (geval 8).'],
 ['sk9','Uitleg docent','maag darm kanaal','maag-darmkanaal',['maag-darm-kanaal','maagdarmkanaal'],'Gelijkwaardige woorden (maag en darm): koppelteken, kanaal vast erachter (geval 6).'],
 ['sk10','Uitleg docent','geldbuidels en geldkoffers','geldbuidels en -koffers',['geld- en buidelkoffers','geldbuidels en koffers'],'Het gelijke deel (geld) staat vooraan: weglaten in het tweede woord.'],
 ['sk11','Uitleg docent','hoge cijfers en lage cijfers','hoge en lage cijfers',['hoge- en lage cijfers','hoge cijfers en -lage'],'Je laat een heel woord weg (cijfers): geen streepje.'],
 ['sk12','Uitleg docent','zomerseizoen en winterseizoen','zomer- en winterseizoen',['zomer en winterseizoen','zomerseizoen en -winter'],'Het gelijke deel (seizoen) staat achteraan: weglaten in het eerste woord, met streepje.']
].forEach(([id,nr,w,a,f,u])=>Q.push({id,o:'sk',nr,q:`Hoe schrijf je het goed?${S(w)}`,a,f:f.map(x=>[x,u]),
 tv:`Schrijf het goed: aan elkaar, los, met koppelteken of weglatingsstreepje.${S(w)}`,u:`<b>${a}</b>. ${u}`,v:{q:`Welke spelling is goed?${S(w)}`}}));

/* =====================================================================
   Spelling §11: rijtjes van de docent
   ===================================================================== */
SECS.push({id:'er',par:'s11',nr:'D',name:'Rijtjes van je docent',c:'--c3',sub:'PowerPoint spelling §11 · bloggen, timen, racen, leasen, deleten, paintballen, hockeyen, barbecueën',
 rules:[['Stam','meestal het hele ww min -en. Verandert de uitspraak? Dan stam + e (timen → time) of een extra medeklinker (appen → app)',''],
  ['Verleden tijd','altijd zwak: stam + de(n) of te(n), ’t kofschip op de klank','timede, appte'],
  ['Voltooid deelwoord','ge- + stam + d of t','getimed, geappt']]});
[
 ['bloggen','blog','blogde','geblogd','g zit niet in ’t kofschip: -de, -d.'],
 ['timen','time','timede','getimed','time spreek je uit als taim: laatste klank m, niet in ’t kofschip.'],
 ['racen','race','racete','geracet','race spreek je uit als rees: laatste klank s, in ’t kofschip.'],
 ['leasen','lease','leasete','geleaset','lease spreek je uit als lies: laatste klank s, in ’t kofschip.'],
 ['deleten','delete','deletete','gedeletet','delete spreek je uit als dielied: laatste klank t, in ’t kofschip.'],
 ['paintballen','paintball','paintballde','gepaintballd','l zit niet in ’t kofschip.'],
 ['hockeyen','hockey','hockeyde','gehockeyd','laatste klank i (ie), niet in ’t kofschip.'],
 ['barbecueën','barbecue','barbecuede','gebarbecued','laatste klank oe, niet in ’t kofschip.']
].forEach(([inf,st,vt,vd,u],i)=>{
 const fvt=[vt.endsWith('de')?vt.slice(0,-2)+'te':vt.slice(0,-2)+'de',st+'ed',vt+'n'];
 const fvd=[vd.endsWith('d')?vd.slice(0,-1)+'t':vd.slice(0,-1)+'d',vd.replace(/^ge/,''),vd+'ed'];
 Q.push({id:'er'+(i+1)+'v',o:'er',nr:'Rijtje · '+inf,q:`Wat is de verleden tijd van <b>${inf}</b> bij <b>ik</b>?`,a:vt,f:fvt.filter(x=>x!==vt).map(x=>[x,u]),
  tvIn:['ik'],tvA:[vt],tv:`Vul in: verleden tijd van <b>${inf}</b>. Ik …`,u:`ik <b>${vt}</b> (stam ${st}). ${u}`,v:{q:`Gisteren … ik (${inf}). Welke vorm?`}});
 Q.push({id:'er'+(i+1)+'d',o:'er',nr:'Rijtje · '+inf,q:`Wat is het voltooid deelwoord van <b>${inf}</b>?`,a:vd,f:fvd.filter(x=>x!==vd).map(x=>[x,u]),
  tvIn:['vd'],tvA:[vd],tv:`Vul in: voltooid deelwoord van <b>${inf}</b>. Ik heb …`,u:`ik heb <b>${vd}</b>. ${u}`,v:{q:`Ik heb … (${inf}). Welke vorm?`}});
});

/* =================== samenvoegen =================== */
/* repetitie periode 2 (9 dec): vaste voorzetsels 1 t/m 80 (PTO). 81–120 pas voor de repetitie in periode 3.
   Niet in paragraaftoets, tussentoets en proeftoets; oefenen kan wel. Na de toets van 9 dec deze regel weghalen. */
V.nietInToets=['vz5','vz6'];
V.SECS.push(...SECS);V.Q.push(...Q);
/* beeldspraak-begrippen zoals de docent ze geeft */
const bt=V.SECS.find(s=>s.id==='bt');
if(bt)bt.rules=bt.rules.map(r=>r[0]==='Vergelijking (geen metafoor)'?['Vergelijking','object en beeld staan allebei in de zin, verbonden door een vergelijkingswoord (als, lijkt wel, net, zo … als, een … van een), of het beeld tussen komma’s achter het object. Met alleen een vorm van zijn ertussen is het een metafoor!','Rein is zo sluw als een vos. · Hij is een boom van een kerel. · Sanne is de prinses van de klas (metafoor).']:r);
V.BEG.push(
 ['vergelijking','beeldspraak waarbij beeld en object allebei in de zin staan, verbonden door een vergelijkingswoord (als een, lijkt wel, net, zo … als, een … van een)','b5'],
 ['asyndetische vergelijking','vergelijking zonder vergelijkingswoord: het beeld staat tussen komma’s direct achter het object (De vuurtoren, een trouwe wachter, …)','b5']);
Object.assign(V.SNAP,{
 bh:[['Sanne is de prinses van de klas: waarom geen vergelijking?','Object en beeld staan er allebei, maar er staat geen vergelijkingswoord tussen, alleen is (een vorm van zijn). Volgens je docent is dat een metafoor. Een vergelijking heeft als, lijkt wel, net, zo … als of een … van een.']],
 vm:[['Hoe weet je of het mv of vv is?','Laat het voorzetsel weg. Liesbeth schonk Rik een glas in: dat kan, dus mv. *Ik twijfel zijn oprechtheid: dat kan niet, dus vv.']]});
/* volgorde: docentonderdelen direct na de theorie van hun paragraaf */
const ORDE=['4','z3','z5','vz','b5','s4','s11','mix'];
const pos=s=>ORDE.indexOf(s.par)*100+(s.nr==='T'?0:s.nr==='D'?1:2);
const idx=new Map(V.SECS.map((s,i)=>[s,i]));
V.SECS.sort((a,b)=>pos(a)-pos(b)||idx.get(a)-idx.get(b));
V.SECS.filter(s=>V.nietInToets.includes(s.id)).forEach(s=>s.sub+=' · pas voor de repetitie in periode 3');

/* Proeftoets zoals de repetitie: vaste verdeling over de onderdelen (20 vragen).
   Per paragraaf eerst een vraag uit de docentonderdelen (D), daarna uit het boek. Open vragen niet (zelf opschrijven kan wel). */
const VERD=[['4',3],['6',2],['z3',2],['z5',3],['vz',2],['b5',4],['s4',2],['s11',2]];
const DOC={b5:3,z5:1,'4':1,s4:1,s11:1};
V.proefIds=function(shuf){
 const W=this&&this.SECS?this:V,uit=[];   /* this = vak zoals de engine hem geeft (bij een toets alleen de aangevinkte toetsstof) */
 VERD.forEach(([par,n])=>{
  const secs=W.SECS.filter(s=>s.par===par&&!(W.nietInToets||[]).includes(s.id));if(!secs.length)return;
  const doel=uit.length+n;
  const pool=o=>shuf(W.Q.filter(q=>q.t!=='open'&&o.includes(q.o)&&!uit.includes(q.id)));
  uit.push(...pool(secs.filter(s=>s.nr==='D').map(s=>s.id)).slice(0,DOC[par]||0).map(q=>q.id));
  /* boekvragen: om de beurt uit de verschillende opdrachten */
  const boek=secs.filter(s=>s.nr!=='D').map(s=>pool([s.id])).filter(l=>l.length);
  let k=0;while(uit.length<doel&&boek.some(l=>l.length)){const l=boek[k%boek.length];if(l.length)uit.push(l.shift().id);k++}
 });
 return shuf(uit);
};
V.kop='Grammatica §3, §4, §5 · vaste voorzetsels · beeldspraak · spelling §4 en §11 · lesmateriaal docent';
V.log.unshift(['ma 30 nov','Toegevoegd: lesmateriaal van je docent (hand-out en oefenopdracht beeldspraak, uitleg vv/mv, ons en je, 8 gevallen koppelteken, rijtjes Engelse werkwoorden). De proeftoets volgt nu de verdeling van de repetitie. Antwoorden aangepast aan de docent: bovenaan (vz), door en vast (bw), bureau-agent, doorgaand en stadsverkeer, gemeente- en provinciale politiek, gepasst.','beeldspraak: oefenopdracht zin 1 t/m 14 en hand-out']);
})();
