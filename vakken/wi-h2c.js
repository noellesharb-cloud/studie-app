/* ============================================================
   Wiskunde H2 RUIMTEMEETKUNDE, deel 3 (14 dec 2026): §2.4 Aanzichten en projecties (blz. 52-55),
   §2.5 Uitslagen en oppervlakte (blz. 56-59) en de Toetsvoorbereiding (blz. 60-61) als eigen onderdeel.
   Tekenopdrachten (48, 52, 53b, 55, 60, 64a, 65, 66, 78, 82d, 83a/c) niet in de app: die maakt ze op papier.
   Laadt na vakken/wi-h2b.js (gebruikt V.H2).
   ============================================================ */
(()=>{
const V=window.VAKDATA&&VAKDATA.wi;if(!V||!V.H2||!V.H2.cil)return;
const {fig,BALK,BALKR,balk,cil,wrap,lab,G2}=V.H2;
const S=(t,s)=>{if(s===undefined&&typeof t==='string'){const i=t.lastIndexOf('<br>');if(i>=0)return {t:t.slice(0,i),s:t.slice(i+4)}}return {t,s}}; /* één argument: laatste regel na <br> = uitkomst */
const nf=(x,d=2)=>String(+(+x).toFixed(d)).replace('.',',');
const PI=Math.PI,N='Extra',RD='#D93A33';
const GV=k=>()=>Object.assign({gen:1,f:[]},G2[k]());

/* ---------- tekeningen ---------- */
const SQ='fill="none" stroke="currentColor" stroke-width="1.8"';
/* uitslag van vierkantjes: cellen [rij, kolom] */
function net(cells,u=24){const R=Math.max(...cells.map(c=>c[0]))+1,K=Math.max(...cells.map(c=>c[1]))+1;
  return wrap(K*u+4,R*u+4,cells.map(([r,c])=>`<rect x="${2+c*u}" y="${2+r*u}" width="${u}" height="${u}" fill="#FFB45E" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/>`).join(''),K*u+4)}
const N59A=net([[0,0],[0,1],[1,0],[2,0],[2,1],[3,0]]),N59B=net([[0,1],[0,2],[1,1],[2,1],[3,0],[3,1]]),N59C=net([[0,2],[0,3],[1,1],[1,2],[2,0],[2,1]]);
const N59=`<div class="row" style="gap:22px;align-items:flex-end;flex-wrap:wrap"><div style="text-align:center">${N59A}<br><i>A</i></div><div style="text-align:center">${N59B}<br><i>B</i></div><div style="text-align:center">${N59C}<br><i>C</i></div></div>`;
/* stapel kubussen: bovenaanzicht met getallen (opdracht 50) */
const ST50=[[2,1,0],[1,3,1],[2,2,1]];
const F50=wrap(3*34+4,3*34+4,ST50.map((r,i)=>r.map((n,j)=>n?`<rect x="${2+j*34}" y="${2+i*34}" width="34" height="34" ${SQ}/><text x="${19+j*34}" y="${25+i*34}" text-anchor="middle" font-size="15" fill="currentColor">${n}</text>`:'').join('')).join(''),110);
/* kolommen van kubussen (voor- en zijaanzicht) */
const kol=(h,u=18)=>{const H=Math.max(...h);return wrap(h.length*u+4,H*u+4,h.map((n,j)=>[...Array(n)].map((_,k)=>`<rect x="${2+j*u}" y="${2+(H-1-k)*u}" width="${u}" height="${u}" ${SQ}/>`).join('')).join(''),h.length*u+4)};
const F54=`<div class="row" style="gap:26px;align-items:flex-end"><div style="text-align:center">${kol([4,2,3])}<br><small>voor</small></div><div style="text-align:center">${kol([2,3,4])}<br><small>zij</small></div></div>`;
/* bovenaanzichten van opdracht 49 */
const F49={A:wrap(70,70,`<rect x="5" y="5" width="60" height="60" ${SQ}/>`,70),B:wrap(70,70,`<circle cx="35" cy="35" r="30" ${SQ}/>`,70),C:wrap(76,68,`<polygon points="38,5 72,63 4,63" ${SQ}/>`,76)};
/* uitslag van opdracht 68: cirkelsector van 100° met straal 5 en een cirkel */
const F68=(()=>{const r=90,a=100*PI/180,cx=12,cy=12,x2=cx+r*Math.sin(a),y2=cy+r*Math.cos(a)*-1;
  const g=`<path d="M${cx} ${cy} L${cx} ${cy+r} A${r} ${r} 0 0 0 ${(cx+r*Math.sin(a)).toFixed(1)} ${(cy+r*Math.cos(a)).toFixed(1)} Z" ${SQ}/>`+
  `<circle cx="${(cx+r*Math.sin(a)+26).toFixed(1)}" cy="${(cy+r*Math.cos(a)+30).toFixed(1)}" r="25" ${SQ}/>`+lab(cx+22,cy+34,'100°')+lab(cx-7,cy+r/2,'5');
  return wrap(170,150,g,170)})();
/* kubus met P, Q, R (opdracht 82) */
const F82=fig({pts:Object.assign({},BALK(4,4,4),{P:[2,4,0],Q:[4,2,0],R:[4,2,4]}),edges:BALKR,u:28,max:230,aria:'kubus met punten P, Q en R'});

/* ---------- onderdelen ---------- */
const SECS=[
 {id:'an1',par:'2.4',nr:'1',name:'Aanzichten',c:'--c2',sub:'Vooraanzicht, zijaanzicht en bovenaanzicht',
  rules:[
   ['Een aanzicht is wat je ziet als je vanaf een bepaalde kant kijkt, zonder diepte te zien','In een 3D-tekening zijn lijnen in de diepterichting niet op ware grootte getekend. In een aanzicht wel.',''],
   ['Drie aanzichten: vooraanzicht, zijaanzicht en bovenaanzicht','Bovenaanzicht: van boven. Vooraanzicht: recht van voren. Rechter zijaanzicht: van rechts.',''],
   ['Eén of twee aanzichten zijn vaak niet genoeg','Een piramide en een kegel hebben allebei een driehoek als vooraanzicht. Pas het bovenaanzicht (vierkant of cirkel) laat het verschil zien.',''],
   ['Stapel kubussen: in het vooraanzicht zie je per kolom de hoogste stapel','Bovenaanzicht met getallen: kijk per kolom (voor) of per rij (zij) welk getal het grootst is.','']]},
 {id:'an2',par:'2.4',nr:'2',name:'Projecties',c:'--c5',sub:'x-, y- en z-projectie',
  rules:[
   ['Je projecteert de figuur loodrecht op de drie vlakken van het 3D-assenstelsel','Oyz-vlak = achterwand, Oxz-vlak = linker zijwand, Oxy-vlak = grondvlak (zoals de hoek van een kamer).',''],
   ['vooraanzicht = x-projectie (op het Oyz-vlak)','De projectielijnen lopen evenwijdig aan de x-as: de x wordt 0.','$A(1, 1, 2)$ → $A_x(0, 1, 2)$'],
   ['zijaanzicht = y-projectie (op het Oxz-vlak)','De y wordt 0.','$A(1, 1, 2)$ → $A_y(1, 0, 2)$'],
   ['bovenaanzicht = z-projectie (op het Oxy-vlak)','De z wordt 0.','$A(1, 1, 2)$ → $A_z(1, 1, 0)$'],
   ['Ezelsbruggetje','Bij de x-projectie wordt de x nul, bij de y-projectie de y, bij de z-projectie de z.','']]},
 {id:'ui1',par:'2.5',nr:'1',name:'Uitslagen',c:'--c3',sub:'Bouwplaat zonder plakrandjes',
  rules:[
   ['Een bouwplaat zonder plakrandjes heet een uitslag','Een kubus heeft 6 vierkanten in zijn uitslag. Er zijn 11 verschillende uitslagen van een kubus.',''],
   ['Van een bol kun je geen uitslag tekenen','Een bol bestaat uit één gebogen grensvlak.',''],
   ['Cilinder: twee cirkels en een rechthoek','De lengte van de rechthoek is de omtrek van de cirkel: $2πr$. De breedte is de hoogte van de cilinder.',''],
   ['Kegel: een cirkel en een stuk van een grotere cirkel (een sector)','',''],
   ['Kan het een kubus worden?','Twee vierkanten mogen bij het vouwen niet op dezelfde plek uitkomen. Bij een rij van 4: één vierkant links en één rechts, niet allebei aan dezelfde kant.','']]},
 {id:'op1',par:'2.5',nr:'2',name:'Oppervlakte',c:'--c1',sub:'Alle grensvlakken bij elkaar opgeteld',
  rules:[
   ['De oppervlakte van een ruimtefiguur is gelijk aan de som van de oppervlaktes van de grensvlakken','Kubus met zijde 5: $6 · 25 = 150$','Oppervlakte in cm², inhoud in cm³.'],
   ['Balk: drie paar gelijke rechthoeken','$2 · (l · b + l · h + b · h)$',''],
   ['Cilinder: 2 cirkels + rechthoek','$2 · πr^2 + 2πr · h$','Voorbeeld $r = 5$, $h = 8$: $50π + 80π = 130π ≈ 408,4$. Rond pas aan het eind af.'],
   ['oppervlakte bol = $4π · $straal$^2 = 4πr^2$','Diameter 12: $r = 6$, $4π · 36 = 144π ≈ 452,39$','Niet verwarren met de inhoud $[[4|3]]πr^3$.'],
   ['Piramide: grondvlak + alle driehoeken','Driehoek: $[[1|2]] · $ basis $ · $ hoogte. Meet in een uitslag, niet in een 3D-tekening.','In een 3D-tekening zijn lengtes niet op ware grootte.']]},
 {id:'h2tv',par:'h2t',nr:'T',name:'Toetsvoorbereiding H2 (blz. 60-61)',c:'--c6',sub:'Opdracht 71-83 uit je boek, door elkaar',
  rules:[
   ['Kijk eerst of je de begrippen kent en het leerdoel van elke paragraaf hebt bereikt','Gebruik de kaartjes met begrippen in de app.',''],
   ['Inhoud','prisma en cilinder: $G · h$, piramide en kegel: $[[1|3]] · G · h$, bol: $[[4|3]]πr^3$','Hoogte altijd loodrecht.'],
   ['Oppervlakte','som van de grensvlakken, bol: $4πr^2$',''],
   ['Lijnen','snijden, evenwijdig of kruisen',''],
   ['Projecties','x-projectie = vooraanzicht (x wordt 0), y-projectie = zijaanzicht, z-projectie = bovenaanzicht','']]}
];

const SNAP={
 an1:[['Waarom zijn twee aanzichten niet altijd genoeg?','Een piramide met een vierkant grondvlak en een kegel zien er van voren en van opzij allebei uit als een driehoek. Pas van boven zie je een vierkant of een cirkel. Daarom tekent men vaak alle drie.']],
 an2:[['Waarom wordt bij de x-projectie de x nul?','Je kijkt langs de x-as (van voren naar achteren). Alles wordt platgedrukt tegen de achterwand, het Oyz-vlak. Daar is x = 0. De y en z (links-rechts en hoogte) blijven gewoon staan.']],
 ui1:[['Waarom kan uitslag A van opdracht 59 geen kubus worden?','Bij een rij van 4 vierkanten worden die 4 de voorkant, bovenkant, achterkant en onderkant. De twee losse vierkanten moeten de linker- en rechterkant worden. Zitten ze allebei rechts, dan komen ze op dezelfde plek uit en blijft links open.']],
 op1:[['Waarom is de rechthoek van een cilinder 2πr lang?','Rol de rechthoek om de cirkel heen: hij moet precies één keer rond passen. De afstand rond een cirkel is de omtrek: $2πr$.'],
  ['Wat ontdekte Archimedes over de bol?','De oppervlakte van een bol is gelijk aan de oppervlakte van het gebogen grensvlak van een cilinder waar de bol precies in past. Dat gebogen vlak is $2πr · 2r = 4πr^2$. En de inhoud van de bol is $[[2|3]]$ van de inhoud van die cilinder: $[[2|3]] · πr^2 · 2r = [[4|3]]πr^3$.']]
};

const BEG=[
 ['aanzicht','Wat je ziet als je vanaf een bepaalde kant kijkt zonder diepte te zien.','2.4'],
 ['vooraanzicht, zijaanzicht, bovenaanzicht','Het aanzicht van voren, van opzij en van boven.','2.4'],
 ['x-projectie','Het vooraanzicht: de projectie op het Oyz-vlak. Zo genoemd omdat de projectielijnen evenwijdig aan de x-as lopen.','2.4'],
 ['y-projectie','Het zijaanzicht: de projectie op het Oxz-vlak.','2.4'],
 ['z-projectie','Het bovenaanzicht: de projectie op het Oxy-vlak.','2.4'],
 ['uitslag','Een bouwplaat zonder plakrandjes.','2.5'],
 ['oppervlakte','De oppervlakte van een ruimtefiguur is gelijk aan de som van de oppervlaktes van de grensvlakken waaruit de figuur bestaat.','2.5']
];

const Q=[
/* ===== §2.4 Aanzichten ===== */
{id:'h2_46a',o:'an1',nr:'46A',q:'Juist of onjuist? In een 3D-tekening zijn alle lijnen in de juiste verhouding getekend.',
 denk:'Hoe teken je ribben die naar achteren lopen?',st:[S('Diepterichting.','Ribben naar achteren teken je schuin en korter: niet op ware grootte.'),S('Dus.','Onjuist.')],
 a:'onjuist',f:[['juist','Ribben in de diepterichting teken je korter. Daarom kun je in een 3D-tekening niet goed meten; daarvoor gebruik je aanzichten.']],
 v:{q:'Kun je in een 3D-tekening alle lengtes goed opmeten?',a:'nee',f:[['ja','In de diepterichting zijn de lijnen korter getekend.']]}},
{id:'h2_46b',o:'an1',nr:'46B',q:'Juist of onjuist? Met twee aanzichten weet je precies hoe een ruimtefiguur eruitziet.',
 denk:'Bedenk twee figuren met hetzelfde voor- en zijaanzicht.',st:[S('Voorbeeld.','Een vierzijdige piramide en een kegel: voor en opzij allebei een driehoek.'),S('Dus.','Onjuist: je hebt soms ook het derde aanzicht nodig.')],
 a:'onjuist',f:[['juist','Een piramide en een kegel hebben hetzelfde vooraanzicht en zijaanzicht (een driehoek). Pas het bovenaanzicht laat het verschil zien.']]},
{id:'h2_47a',o:'an1',nr:'47a',q:'Je ziet vier aanzichten van een vliegtuig. Figuur A laat het vliegtuig zien met de neus naar boven en de vleugels links en rechts. Wat voor soort aanzicht is figuur A?',
 denk:'Van welke kant zie je allebei de vleugels helemaal, en de neus en de staart?',
 st:[S('Je ziet de vleugels plat, en de romp van neus tot staart.','Je kijkt van boven op het vliegtuig.')],
 a:'een bovenaanzicht',f:[['een vooraanzicht','Van voren zie je de neus recht op je af, niet de hele romp.'],['een zijaanzicht','Van opzij zie je maar één vleugel, van de zijkant.']]},
{id:'h2_47b',o:'an1',nr:'47b',q:'Twee aanzichten van het vliegtuig laten het van opzij zien: in B wijst de neus naar rechts, in D naar links. Welke figuur is het rechter zijaanzicht?',
 denk:'Ga in gedachten rechts van het vliegtuig staan (aan de kant van de rechtervleugel) en kijk ernaar. Waar wijst de neus dan?',
 st:[S('Je staat rechts van het vliegtuig en kijkt naar links.','De neus (vooruit) wijst dan naar jouw rechterhand.'),S('Dus.','Figuur B: neus naar rechts.')],
 a:'figuur B (neus naar rechts)',f:[['figuur D (neus naar links)','Zo zie je het vliegtuig van de linkerkant. Sta je rechts en kijk je naar het vliegtuig, dan wijst de neus naar rechts.']]},
{id:'h2_47c',o:'an1',nr:'47c',q:'De spanwijdte is de afstand tussen de uiteinden van beide vleugels. In welke aanzichten kun je de spanwijdte van het vliegtuig bepalen?',
 denk:'In welke aanzichten zie je beide vleugels op ware lengte?',
 st:[S('Beide vleugels zichtbaar.','Van boven (A) en van voren (C).'),S('Van opzij?','Dan zie je de vleugels van de zijkant: geen spanwijdte.')],
 a:'in het bovenaanzicht (A) en het vooraanzicht (C)',f:[['alleen in het bovenaanzicht (A)','Van voren (C) zie je ook beide vleugels helemaal.'],['in de zijaanzichten (B en D)','Van opzij zie je de vleugels niet in de breedte.']]},
{id:'h2_49a',o:'an1',nr:'49',q:'Welke ruimtefiguren kunnen bij dit bovenaanzicht horen? (kubus, balk, prisma, cilinder, piramide, kegel, bol)'+F49.A,
 denk:'Bij welke figuren zie je van boven een vierkant?',st:[S('Van boven een vierkant.','kubus, balk (met vierkant grondvlak), prisma (vierkant grondvlak), piramide (vierkant grondvlak)')],
 a:'kubus, balk, prisma en piramide',f:[['alleen de kubus','Ook een balk, een prisma of een piramide met een vierkant grondvlak ziet er van boven uit als een vierkant.'],['kubus, cilinder en kegel','Een cilinder en een kegel zie je van boven als een cirkel.']]},
{id:'h2_49b',o:'an1',nr:'49',q:'Welke ruimtefiguren kunnen bij dit bovenaanzicht horen? (kubus, balk, prisma, cilinder, piramide, kegel, bol)'+F49.B,
 denk:'Bij welke figuren zie je van boven een cirkel?',st:[S('Van boven een cirkel.','cilinder, kegel en bol')],
 a:'cilinder, kegel en bol',f:[['alleen de bol','Een rechtopstaande cilinder en kegel zie je van boven ook als een cirkel.'],['cilinder en kegel','Een bol is van alle kanten een cirkel, ook van boven.']]},
{id:'h2_49c',o:'an1',nr:'49',q:'Welke ruimtefiguren kunnen bij dit bovenaanzicht horen? (kubus, balk, prisma, cilinder, piramide, kegel, bol)'+F49.C,
 denk:'Bij welke figuren kan het grondvlak een driehoek zijn? En kan een liggende figuur van boven een driehoek geven?',
 st:[S('Driehoek als grondvlak.','prisma met een driehoekig grondvlak, piramide met een driehoekig grondvlak'),S('Liggend.','Een liggende kegel of piramide kan van boven ook een driehoek geven.')],
 a:'prisma en piramide (en ook een liggende kegel)',f:[['alleen de piramide','Een prisma met een driehoek als grondvlak is van boven ook een driehoek.'],['kubus en balk','Die zijn van boven een vierkant of rechthoek.']]},
{id:'h2_50',o:'an1',nr:'50',q:'Je ziet het bovenaanzicht van een stapel kubussen. De getallen geven aan hoeveel kubussen er op elkaar liggen. De onderste rij is de voorkant. Hoe hoog zijn de drie kolommen in het vooraanzicht (van links naar rechts)?'+F50,
 denk:'Van voren zie je per kolom (van voor naar achter) alleen de hoogste stapel.',
 st:[S('Linker kolom: 2, 1, 2.<br>$2$'),S('Middelste kolom: 1, 3, 2.<br>$3$'),S('Rechter kolom: leeg, 1, 1.<br>$1$')],
 a:'2, 3 en 1',in:[{lab:'links',v:2},{lab:'midden',v:3},{lab:'rechts',v:1}]},
{id:'h2_54',o:'an1',nr:'54',q:'Je ziet het vooraanzicht en een zijaanzicht van een stapel kubussen. Uit hoeveel kubussen bestaat deze stapel minimaal? En maximaal?'+F54,
 denk:'Het bovenaanzicht is 3 bij 3 vakjes. Een vakje kan nooit hoger zijn dan zijn kolom in het vooraanzicht en zijn rij in het zijaanzicht. Minimaal: zo weinig mogelijk torens die alle hoogtes laten zien.',
 st:[S('Voor: 4, 2, 3. Zij: 2, 3, 4.','Elk vakje is hooguit het kleinste van die twee.'),S('Maximaal: in elk vakje het kleinste getal van kolom en rij.','kolom 4: $2 + 3 + 4 = 9$, kolom 2: $2 + 2 + 2 = 6$, kolom 3: $2 + 3 + 3 = 8$<br>$9 + 6 + 8 = 23$'),S('Minimaal: drie torens, die elk tegelijk een kolom en een rij laten zien (4 bij 4, 3 bij 3, 2 bij 2).<br>$4 + 3 + 2 = 9$')],
 a:'minimaal 9, maximaal 23',in:[{lab:'minimaal',v:9},{lab:'maximaal',v:23}]},
{id:'h2_56',o:'an1',nr:'56',t:'open',q:'Een Tiny House is een volwaardige vrijstaande woning met een vloeroppervlakte van maximaal 50 m². Leg uit waarom het wonen in een Tiny House bijdraagt aan een kleine ecologische voetafdruk.',
 denk:'Wat heb je minder nodig als je huis klein is?',
 k:['Een klein huis heeft minder materiaal nodig om te bouwen.','Er is minder energie nodig om het te verwarmen.','Je hebt minder ruimte voor spullen, dus je koopt minder.'],
 vb:['Een Tiny House is klein, dus er is minder bouwmateriaal nodig en je hoeft minder ruimte te verwarmen. Dat kost minder energie. Ook heb je weinig plek voor spullen, dus je koopt minder. Daardoor is je ecologische voetafdruk kleiner.']},
{id:'h2_57a',o:'an1',nr:'57a',q:'Het Tiny House op blz. 55 is (zonder het uitstekende dak) 9,8 m lang en 3,0 m breed. Laat met een berekening zien dat dit inderdaad een Tiny House genoemd mag worden. Hoe groot is de vloeroppervlakte?',
 denk:'Een Tiny House heeft een vloeroppervlakte van maximaal 50 m².',
 st:[S('Vloeroppervlakte.<br>$9,8 · 3 = 29,4$'),S('Vergelijk.','29,4 m² is minder dan 50 m²: het mag een Tiny House heten.')],
 a:'$29,4$ m² (minder dan 50 m²)',in:[{lab:'m²',v:29.4}]},
{id:'h2_57c',o:'an1',nr:'57c',q:'Bereken de inhoud van het Tiny House (zonder het uitstekende deel van het dak). De voorgevel is 3,0 m breed, de muren zijn 2,0 m hoog en de nok is 3,5 m hoog. Het huis is 9,8 m lang. Rond af op een geheel aantal m³. (Controleer de maten in je boek.)',
 denk:'Het huis is een prisma dat op zijn zijkant ligt. Het grondvlak is de voorgevel: een rechthoek met een driehoek erop.',
 st:[S('Rechthoek van de voorgevel.<br>$3 · 2 = 6$'),S('Driehoek erop: 3 breed, $3,5 - 2 = 1,5$ hoog.<br>$[[1|2]] · 3 · 1,5 = 2,25$'),S('Voorgevel samen.<br>$6 + 2,25 = 8,25$'),S('Keer de lengte.<br>$8,25 · 9,8 = 80,85$'),S('Afronden.','$81$ m³')],
 a:'$81$ m³',in:[{lab:'m³',v:81}]},
{id:'h2_79a',o:'an1',nr:'79a',q:'Vul in: het … wordt ook wel de x-projectie genoemd.',
 denk:'Bij de x-projectie lopen de projectielijnen evenwijdig aan de x-as: je kijkt van voren.',st:[S('Van voren kijken.','vooraanzicht')],
 a:'vooraanzicht',f:[['zijaanzicht','Het zijaanzicht is de y-projectie.'],['bovenaanzicht','Het bovenaanzicht is de z-projectie.']],
 v:{q:'Welk aanzicht hoort bij de x-projectie?'}},
{id:'h2_79b',o:'an1',nr:'79b',q:'Vul in: het Oxy-vlak stelt het grondvlak voor, hierop wordt het … geprojecteerd.',
 denk:'Op de vloer zie je wat je van boven ziet.',st:[S('Op het grondvlak.','bovenaanzicht (z-projectie)')],
 a:'bovenaanzicht',f:[['vooraanzicht','Het vooraanzicht komt op het Oyz-vlak (de achterwand).'],['zijaanzicht','Het zijaanzicht komt op het Oxz-vlak (de linker zijwand).']],
 v:{q:'Welk aanzicht wordt geprojecteerd op het Oxy-vlak?'}},

{id:'h2_51a',o:'an2',nr:'51a',mc:1,q:'Bepaal de x-, y- en z-projectie van de top van de piramide, punt $T(2, 2, 5)$. Welke rij is goed?',
 denk:'Bij de x-projectie wordt x nul, bij de y-projectie y, bij de z-projectie z.',
 st:[S('x-projectie: x wordt 0.','$T_x(0, 2, 5)$'),S('y-projectie: y wordt 0.','$T_y(2, 0, 5)$'),S('z-projectie: z wordt 0.','$T_z(2, 2, 0)$')],
 a:'$T_x(0, 2, 5)$, $T_y(2, 0, 5)$, $T_z(2, 2, 0)$',f:[['$T_x(2, 0, 0)$, $T_y(0, 2, 0)$, $T_z(0, 0, 5)$','Je hebt juist alles nul gemaakt behalve die ene coördinaat. Het is andersom: alleen de x (of y of z) wordt 0.'],['$T_x(0, 2, 5)$, $T_y(2, 0, 5)$, $T_z(2, 2, 5)$','Bij de z-projectie wordt de z 0: $(2, 2, 0)$.']]},
{id:'h2_51b',o:'an2',nr:'51b',q:'Voor een punt Q geldt: $Q_x(0, 2, 6)$, $Q_y(3, 0, 6)$ en $Q_z(3, 2, 0)$. Geef de coördinaten van punt Q.',
 denk:'Elke projectie maakt één coördinaat 0. De andere twee zijn de echte. Zoek x, y en z elk in een projectie waar ze niet 0 zijn.',
 st:[S('x: uit $Q_y$ of $Q_z$.<br>$3$'),S('y: uit $Q_x$ of $Q_z$.<br>$2$'),S('z: uit $Q_x$ of $Q_y$.<br>$6$'),S('Punt.','$Q(3, 2, 6)$')],
 a:'$Q(3, 2, 6)$',in:[{lab:'x',v:3},{lab:'y',v:2},{lab:'z',v:6}]},
{id:'h2_52',o:'an2',nr:'52',q:'Gegeven is een balk met hoekpunten $A(4, 1, 1)$, $B(4, 4, 1)$, $C(1, 4, 1)$, $D(1, 1, 1)$, $E(4, 1, 6)$, $F(4, 4, 6)$, $G(1, 4, 6)$ en $H(1, 1, 6)$. Wat is de z-projectie (het bovenaanzicht) van deze balk?',
 denk:'Bij de z-projectie wordt z 0. Welke x- en y-waarden komen voor?',
 st:[S('z wordt 0.','Boven en onder vallen samen: A en E geven allebei $(4, 1, 0)$.'),S('Welke x en y.','x van 1 tot 4, y van 1 tot 4.'),S('Projectie.','een vierkant van 3 bij 3 met hoekpunten $(1, 1)$, $(4, 1)$, $(4, 4)$ en $(1, 4)$ in het Oxy-vlak')],
 a:'een vierkant van 3 bij 3 (x en y van 1 tot 4)',f:[['een rechthoek van 3 bij 5 (y van 1 tot 4, z van 1 tot 6)','Dat is de x-projectie (vooraanzicht) op het Oyz-vlak.'],['een punt','Alleen als de balk heel smal is. Hier zijn x en y van 1 tot 4.']]},
{id:'h2_53a',o:'an2',nr:'53a',q:'Een bol heeft een straal van 1,5. De coördinaten van het middelpunt zijn $M(4, 4, 3)$. Hoe ziet de x-projectie van de bol eruit?',
 denk:'Een bol is van elke kant een cirkel. Waar komt het middelpunt in de x-projectie?',
 st:[S('Middelpunt projecteren: x wordt 0.','$M_x(0, 4, 3)$'),S('Vorm.','een cirkel met straal 1,5')],
 a:'een cirkel met straal 1,5 en middelpunt $(0, 4, 3)$',f:[['een cirkel met straal 1,5 en middelpunt $(4, 4, 0)$','Dat is de z-projectie (bovenaanzicht): daar wordt z 0.'],['een vierkant van 3 bij 3','Een bol is van alle kanten rond: een cirkel.']]},
{id:'h2_p33',o:'an2',nr:N,q:'Wat is de y-projectie van punt $A(1, 1, 2)$?',
 denk:'Bij de y-projectie wordt y nul.',st:[S('y wordt 0.','$A_y(1, 0, 2)$')],
 a:'$A_y(1, 0, 2)$',f:[['$A_y(0, 1, 2)$','Dat is de x-projectie.'],['$A_y(1, 1, 0)$','Dat is de z-projectie.'],['$A_y(0, 1, 0)$','Alleen de y wordt 0, de rest blijft.']],
 v:{q:'Punt $A(1, 1, 2)$ wordt geprojecteerd op het Oxz-vlak. Welk punt krijg je?'}},

/* ===== §2.5 Uitslagen ===== */
{id:'h2_58a',o:'ui1',nr:'58A',q:'Een uitslag bestaat uit een grote gelijkzijdige driehoek die met lijnen in vier kleine gelijkzijdige driehoeken is verdeeld. Welke ruimtefiguur hoort erbij?',
 denk:'Vier gelijkzijdige driehoeken.',st:[S('Vier gelijkzijdige driehoeken.','De drie hoeken vouw je omhoog, ze komen samen in de top: een tetraëder.')],
 a:'een tetraëder (driezijdige piramide)',f:[['een octaëder','Een octaëder heeft 8 driehoeken.'],['een prisma','Een prisma heeft twee gelijke grondvlakken en rechthoekige zijvlakken.']]},
{id:'h2_58b',o:'ui1',nr:'58B',q:'Een uitslag bestaat uit een lange rechthoek met aan beide kanten een cirkel. Welke ruimtefiguur hoort erbij?',
 denk:'Twee cirkels en een rechthoek.',st:[S('Twee cirkels (grondvlak en bovenvlak) en een rechthoek (de opgerolde zijkant).','een cilinder')],
 a:'een cilinder',f:[['een kegel','Een kegel heeft één cirkel en een sector (taartpunt).'],['een bol','Van een bol kun je geen uitslag maken.']]},
{id:'h2_58c',o:'ui1',nr:'58C',q:'Een uitslag bestaat uit zes rechthoeken in een kruisvorm, niet allemaal even groot. Welke ruimtefiguur hoort erbij?',
 denk:'Zes rechthoeken: denk aan een doos.',st:[S('Zes rechthoeken.','een balk')],
 a:'een balk',f:[['een kubus','Bij een kubus zijn alle zes vlakken gelijke vierkanten.'],['een piramide','Een piramide heeft driehoeken.']]},
{id:'h2_59',o:'ui1',nr:'59',q:'Van welke van de volgende uitslagen kun je een kubus maken?'+N59,
 denk:'Vouw in gedachten. Komen twee vierkanten op dezelfde plek uit?',
 st:[S('A.','De rij van 4 links wordt een ring. De twee losse vierkanten zitten allebei rechts: die komen op dezelfde plek. Geen kubus.'),S('B.','Rij van 4 in het midden, één vierkant rechtsboven en één linksonder: ze worden de twee zijkanten. Wel een kubus.'),S('C.','De trap van 2-2-2 is een van de 11 kubusuitslagen. Wel een kubus.')],
 a:'B en C',f:[['A, B en C','Bij A zitten de twee losse vierkanten aan dezelfde kant van de rij: ze vallen op elkaar.'],['alleen B','C is de trap 2-2-2: vouw maar, dat wordt ook een kubus.'],['A en C','Bij A vallen twee vierkanten op elkaar.']]},
{id:'h2_67',o:'ui1',nr:'67',q:'Hoeveel verschillende uitslagen kun je in totaal van een kubus maken?',denk:'Dat staat in de opdracht in je boek.',
 st:[S('Aantal.','$11$')],a:'$11$',in:[{lab:'uitslagen',v:11}]},
{id:'h2_68a',o:'ui1',nr:'68a',q:'Van welke ruimtefiguur zie je hieronder de uitslag? (een cirkel en een stuk van een cirkel met straal 5 en een hoek van 100°)'+F68,
 denk:'Een stuk van een cirkel (sector) rolt op tot een puntmuts.',st:[S('Sector.','De zijkant van een kegel.'),S('Cirkel.','Het grondvlak.')],
 a:'een kegel',f:[['een cilinder','Bij een cilinder is de zijkant een rechthoek.'],['een bol','Van een bol kun je geen uitslag maken.']]},
{id:'h2_81a',o:'ui1',nr:'81a',q:'Je ziet de uitslag van een ruimtefiguur met als grondvlak een regelmatige zeshoek, met zes driehoeken eraan die in één punt samenkomen. Van welk soort ruimtefiguur is dit een uitslag?',
 denk:'Zeshoek + zes driehoeken.',st:[S('Driehoeken die in één punt samenkomen.','een piramide'),S('Grondvlak zeshoek.','een zeszijdige piramide')],
 a:'een (zeszijdige) piramide',f:[['een zeszijdig prisma','Bij een prisma zijn de zijvlakken rechthoeken en is er een bovenvlak.'],['een kegel','Een kegel heeft een cirkel als grondvlak.']]},

/* ===== §2.5 Oppervlakte ===== */
{id:'h2_61a',o:'op1',nr:'61a',q:'Bereken de oppervlakte van een kubus met zijden van 5.',
 denk:'Zes gelijke vierkanten.',st:[S('Eén vierkant.<br>$5 · 5 = 25$'),S('Zes vierkanten.<br>$6 · 25 = 150$')],
 a:'$150$',in:[{lab:'oppervlakte',v:150}],f:[['$125$','Dat is de inhoud ($5^3$). Oppervlakte: 6 vierkanten van 25.']]},
{id:'h2_61b',o:'op1',nr:'61b',q:'Een balk heeft een lengte van 4, een breedte van 3 en een hoogte van 10. Bereken de oppervlakte van de balk.',
 denk:'Drie paar gelijke rechthoeken: onder en boven, voor en achter, links en rechts.',
 st:[S('Onder en boven.<br>$2 · 4 · 3 = 24$'),S('Voor en achter.<br>$2 · 4 · 10 = 80$'),S('Links en rechts.<br>$2 · 3 · 10 = 60$'),S('Samen.<br>$24 + 80 + 60 = 164$')],
 a:'$164$',in:[{lab:'oppervlakte',v:164}]},
{id:'h2_62',o:'op1',nr:'62',q:'Bereken de oppervlakte van een cilinder met straal 4 dm en hoogte 7 dm. Geef je antwoord in cm², rond af op helen.'+cil({r:'4 dm',hl:'7 dm'}),
 denk:'Reken eerst om naar cm: 1 dm = 10 cm. Dan: 2 cirkels + rechthoek ($2πr · h$).',
 st:[S('Omrekenen.','$r = 40$ cm, $h = 70$ cm'),S('Twee cirkels.<br>$2 · π · 40^2 = 3200π$'),S('Rechthoek: omtrek keer hoogte.<br>$2π · 40 · 70 = 5600π$'),S('Samen.<br>$3200π + 5600π = 8800π ≈ 27646$')],
 a:'$27646$ cm²',in:[{lab:'cm²',v:8800*PI}]},
{id:'h2_63a',o:'op1',nr:'63a',q:'Wat is de formule voor de oppervlakte van een bol?',
 denk:'Vier pi r kwadraat.',st:[S('Formule.','oppervlakte bol $= 4π · $straal$^2 = 4πr^2$')],
 a:'oppervlakte bol = $4πr^2$',f:[['oppervlakte bol = $[[4|3]]πr^3$','Dat is de inhoud.'],['oppervlakte bol = $πr^2$','Dat is de oppervlakte van één cirkel. Een bol is 4 keer zo groot.'],['oppervlakte bol = $2πr$','Dat is de omtrek van een cirkel.']],
 v:{q:'Met welke formule bereken je de oppervlakte van een bol?'}},
{id:'h2_63b',o:'op1',nr:'63b',q:'Bereken de oppervlakte van een bol met een diameter van 12. Rond af op twee decimalen.',
 denk:'Eerst de straal, dan $4πr^2$.',st:[S('Straal.<br>$12 : 2 = 6$'),S('Kwadraat.<br>$6^2 = 36$'),S('Keer $4π$.<br>$4 · 36 = 144$, dus $144π ≈ 452,39$')],
 a:'$452,39$',in:[{lab:'oppervlakte',v:144*PI}]},
{id:'h2_64b',o:'op1',nr:'64b',q:'In piramide ABC.T is het grondvlak een rechthoekige driehoek ($AB = AC = 4$ cm), evenals de twee achterste grensvlakken ($AT = 3$ cm). In de uitslag meet je bij grensvlak BCT een basis van ongeveer 5,7 cm en een hoogte van ongeveer 4,1 cm. Hoe groot is de oppervlakte van de piramide ongeveer?',
 denk:'Vier driehoeken: ABC, ABT, ACT en BCT. Telkens $[[1|2]] · $ basis $ · $ hoogte.',
 st:[S('Grondvlak ABC.<br>$[[1|2]] · 4 · 4 = 8$'),S('ABT en ACT.<br>$2 · [[1|2]] · 4 · 3 = 12$'),S('BCT (gemeten).<br>$[[1|2]] · 5,7 · 4,1 ≈ 11,7$'),S('Samen.<br>$8 + 12 + 11,7 ≈ 31,7$')],
 a:'ongeveer $31,7$ cm²',f:[['ongeveer $20$ cm²','Je bent grensvlak BCT vergeten.'],['ongeveer $63$ cm²','Je bent bij de driehoeken de $[[1|2]]$ vergeten.']]},
{id:'h2_64c',o:'op1',nr:'64c',t:'open',q:'Waarom mag je de basis en de hoogte van grensvlak BCT wel in een uitslag meten, maar niet in een 3D-figuur?',
 denk:'Hoe teken je lijnen die naar achteren lopen?',
 k:['In een 3D-figuur zijn lijnen in de diepterichting korter getekend: niet op ware grootte.','In een uitslag ligt elk grensvlak plat en is alles op ware grootte getekend.'],
 vb:['In een 3D-figuur zijn de lijnen die naar achteren lopen korter en schuin getekend, dus de lengtes kloppen niet. In een uitslag ligt elk grensvlak plat op het papier, op ware grootte. Daarom kun je daar wel goed meten.']},
{id:'h2_68b',o:'op1',nr:'68b',q:'Bereken de oppervlakte van de kegel uit de uitslag (een sector van 100° met straal 5, en een cirkel). Rond af op twee decimalen. Tip: bereken eerst de omtrek van de cirkel.'+F68,
 denk:'De boog van de sector past precies om de cirkel. Boog = $[[100|360]]$ van de omtrek van een cirkel met straal 5.',
 st:[S('Sector: $[[100|360]]$ van een cirkel met straal 5.<br>$[[100|360]] · π · 25 ≈ 21,82$'),S('Boog van de sector = omtrek van de kleine cirkel.<br>$[[100|360]] · 2π · 5 ≈ 8,73$'),S('Straal van de kleine cirkel: omtrek $: 2π$.<br>$8,73 : 2π ≈ 1,39$'),S('Kleine cirkel.<br>$π · 1,39^2 ≈ 6,06$'),S('Samen.<br>$21,82 + 6,06 ≈ 27,88$')],
 a:'$27,88$',in:[{lab:'oppervlakte',v:100/360*PI*25+PI*(5*100/360)**2}]},
{id:'h2_69a',o:'op1',nr:'69a',q:'Wat is volgens Archimedes het verband tussen de oppervlakte van een bol en de oppervlakte van het gebogen grensvlak van een cilinder waar de bol precies in past?',
 denk:'Lees de tekst Oppervlakte en inhoud van een bol (blz. 59).',st:[S('Archimedes.','Ze zijn even groot.')],
 a:'Ze zijn even groot.',f:[['De bol is twee derde van het gebogen vlak.','Twee derde geldt voor de inhoud. De oppervlaktes zijn gelijk.'],['Het gebogen vlak is twee keer zo groot.','Archimedes ontdekte dat ze precies gelijk zijn.']]},
{id:'h2_69b',o:'op1',nr:'69b',q:'Een cilinder heeft straal r en hoogte $2r$ (de bol past er precies in). Wat is de formule voor de oppervlakte van het gebogen grensvlak?',
 denk:'Het gebogen grensvlak is in de uitslag een rechthoek: omtrek keer hoogte.',
 st:[S('Rechthoek: lengte = omtrek.','$2πr$'),S('Breedte = hoogte.','$2r$'),S('Oppervlakte.','$2πr · 2r = 4πr^2$')],
 a:'$4πr^2$',f:[['$2πr^2$','De hoogte is $2r$, niet r: $2πr · 2r = 4πr^2$.'],['$πr^2 · 2r$','Dat is de inhoud van de cilinder.']]},
{id:'h2_70',o:'op1',nr:'70',q:'Archimedes ontdekte dat de inhoud van een bol $[[2|3]]$ is van de inhoud van de cilinder waar de bol precies in past (straal r, hoogte $2r$). Welke formule voor de inhoud van de bol volgt daaruit?',
 denk:'Inhoud cilinder = $πr^2 · h$ met $h = 2r$. Daarna keer $[[2|3]]$.',
 st:[S('Cilinder.','$πr^2 · 2r = 2πr^3$'),S('Twee derde.','$[[2|3]] · 2πr^3 = [[4|3]]πr^3$')],
 a:'$[[4|3]]πr^3$',f:[['$[[2|3]]πr^3$','Je bent vergeten dat de cilinder $2r$ hoog is: $πr^2 · 2r = 2πr^3$.'],['$4πr^2$','Dat is de oppervlakte.']]},
{id:'h2_r5',o:'op1',nr:'R5',q:'De aarde is bij benadering een bol met een straal van 6371 km. 30% van het aardoppervlak is land. Bereken uit hoeveel km² land het aardoppervlak bestaat. Rond je antwoord af op miljoenen.',
 denk:'Eerst de oppervlakte van de bol ($4πr^2$), dan 30% daarvan.',
 st:[S('Oppervlakte aarde.<br>$4 · π · 6371^2 ≈ 510 064 472$'),S('30%.<br>$0,3 · 510 064 472 ≈ 153 019 342$'),S('Afronden op miljoenen.','153 miljoen km²')],
 a:'153 miljoen km²',f:[['510 miljoen km²','Dat is het hele aardoppervlak. Land is 30% daarvan.'],['1 083 miljoen km²','Je rekende met de inhoudsformule of zonder kwadraat. Oppervlakte: $4πr^2$.'],['357 miljoen km²','Dat is 70%: het water. Land is 30%.']]},
{id:'h2_p34',o:'op1',nr:N,q:'Bereken de oppervlakte van een cilinder met straal 5 en hoogte 8. Rond af op één decimaal. (Voorbeeld uit het boek.)',
 denk:'Twee cirkels + rechthoek (omtrek keer hoogte).',
 st:[S('Twee cirkels.<br>$2 · π · 25 = 50π$'),S('Rechthoek.<br>$2π · 5 · 8 = 80π$'),S('Samen.<br>$130π ≈ 408,4$')],
 a:'$408,4$',in:[{lab:'oppervlakte',v:130*PI}]},

/* ===== Toetsvoorbereiding (blz. 60-61) ===== */
{id:'h2_71',o:'h2tv',nr:'71',t:'open',q:'Leg in eigen woorden uit en maak steeds een schets van een voorbeeld: a) Wat is een veelhoek? b) Wat is een regelmatige veelhoek? c) Wat is een veelvlak? d) Wat is een regelmatig veelvlak?',
 denk:'Gebruik de begrippen-kaartjes van de Academie.',
 k:['Veelhoek: een platte figuur met rechte zijden (driehoek, vierhoek, vijfhoek ...).','Regelmatige veelhoek: alle zijden even lang en alle hoeken even groot (vierkant).','Veelvlak: een ruimtefiguur waarvan de grensvlakken veelhoeken zijn (balk).','Regelmatig veelvlak: alle grensvlakken zijn gelijke regelmatige veelhoeken (kubus).'],
 vb:['a) Een veelhoek is een platte figuur met rechte zijden, zoals een vijfhoek. b) Bij een regelmatige veelhoek zijn alle zijden even lang en alle hoeken even groot, zoals een vierkant. c) Een veelvlak is een ruimtefiguur met alleen platte grensvlakken die veelhoeken zijn, zoals een balk. d) Bij een regelmatig veelvlak zijn alle grensvlakken gelijke regelmatige veelhoeken, zoals een kubus.']},
{id:'h2_72',o:'h2tv',nr:'72',t:'open',q:'Beredeneer waarom er geen platonisch lichaam bestaat met regelmatige achthoeken als grensvlakken.',
 denk:'Hoe groot is een hoek van een regelmatige achthoek? Hoeveel vlakken komen ten minste samen in een hoekpunt?',
 k:['Een hoek van een regelmatige achthoek is $6 · 180 : 8 = 135$°.','In een hoekpunt komen ten minste 3 grensvlakken samen: $3 · 135 = 405$°.','Dat is meer dan 360°: kan niet.'],
 vb:['Een achthoek kun je in 6 driehoeken verdelen, dus de hoeken zijn samen $6 · 180 = 1080$°. Eén hoek is $1080 : 8 = 135$°. In een hoekpunt komen ten minste drie grensvlakken samen: $3 · 135 = 405$°. Dat is meer dan 360°, terwijl het kleiner moet zijn dan 360°. Daarom kan het niet.']},
{id:'h2_74a',o:'h2tv',nr:'74a',q:'Wat is de formule voor de inhoud van een kegel?',denk:'Een derde ...',st:[S('Formule.','inhoud kegel $= [[1|3]] · G · h = [[1|3]]πr^2h$')],
 a:'inhoud kegel = $[[1|3]]πr^2h$',f:[['inhoud kegel = $πr^2h$','Dat is de cilinder. Een kegel is een derde daarvan.'],['inhoud kegel = $[[4|3]]πr^3$','Dat is de bol.']],v:{q:'Met welke formule bereken je de inhoud van een kegel?'}},
{id:'h2_74b',o:'h2tv',nr:'74b',q:'Gegeven is een kegel met een hoogte van 25 cm. Het grondvlak heeft een diameter van 10 cm. Bereken de inhoud van de kegel in cm³. Rond af op één decimaal.',
 denk:'Eerst de straal.',st:[S('Straal.<br>$10 : 2 = 5$'),S('Grondvlak.<br>$π · 5^2 = 25π$'),S('Keer de hoogte, gedeeld door 3.<br>$25π · 25 : 3 ≈ 654,5$')],
 a:'$654,5$ cm³',in:[{lab:'inhoud',v:625*PI/3}],v:GV('kegel')},
{id:'h2_75a',o:'h2tv',nr:'75',q:'Een scheef prisma heeft een vierkant grondvlak van 5 bij 5. De hoogte is 7 (het bovenvlak is 2,5 verschoven). Bereken de inhoud.',
 denk:'Scheef maakt niet uit: $G · h$ met de loodrechte hoogte.',st:[S('Grondvlak.<br>$5 · 5 = 25$'),S('Keer de hoogte.<br>$25 · 7 = 175$')],
 a:'$175$',in:[{lab:'inhoud',v:175}]},
{id:'h2_75b',o:'h2tv',nr:'75',q:'Een piramide heeft een rechthoekig grondvlak van 7 bij 8. De hoogte is 6 (een opstaande ribbe is 8). Bereken de inhoud.',
 denk:'$[[1|3]] · G · h$ met de loodrechte hoogte.',st:[S('Grondvlak.<br>$7 · 8 = 56$'),S('Keer de hoogte.<br>$56 · 6 = 336$'),S('Een derde.<br>$336 : 3 = 112$')],
 a:'$112$',in:[{lab:'inhoud',v:112}],v:GV('pir')},
{id:'h2_76',o:'h2tv',nr:'76',q:'In een cilindervormige trommel passen precies zeven even grote ballen met een straal van 4 cm: één in het midden en zes eromheen. De trommel is even hoog als de ballen. Hoeveel procent van de ruimte in de trommel wordt door de ballen gevuld? Rond af op één decimaal.',
 denk:'Hoe groot is de straal van de trommel? Van het midden van de trommel naar de rand: door de middelste bal (4) en een hele bal (8).',
 st:[S('Straal trommel.<br>$4 + 8 = 12$'),S('Hoogte trommel = diameter bal.<br>$8$'),S('Inhoud trommel.<br>$π · 144 · 8 = 1152π$'),S('Zeven ballen.<br>$7 · [[4|3]] · π · 64 ≈ 597,33π$'),S('Procent.<br>$597,33 : 1152 · 100 ≈ 51,9$')],
 a:'$51,9$%',in:[{lab:'%',v:7*4/3*64/1152*100}]},
{id:'h2_77',o:'h2tv',nr:'77',q:'Piramide ABCD.T staat in een 3D-assenstelsel. D ligt in de oorsprong, A op de x-as bij 4 en C op de y-as bij 4. Geef de coördinaten van B.',
 denk:'B ligt tegenover D in het vierkant ABCD.',st:[S('B ligt 4 naar voren (zoals A) en 4 naar rechts (zoals C), op de grond.','$(4, 4, 0)$')],
 a:'$B(4, 4, 0)$',in:[{lab:'x',v:4},{lab:'y',v:4},{lab:'z',v:0}]},
{id:'h2_80',o:'h2tv',nr:'80',q:'Bereken de oppervlakte van een cilinder met een diameter van 8 cm en een hoogte van 20 cm. Rond af op twee decimalen.',
 denk:'Straal = 4. Twee cirkels + rechthoek.',
 st:[S('Straal.<br>$8 : 2 = 4$'),S('Twee cirkels.<br>$2 · π · 16 = 32π$'),S('Rechthoek.<br>$2π · 4 · 20 = 160π$'),S('Samen.<br>$192π ≈ 603,19$')],
 a:'$603,19$ cm²',in:[{lab:'cm²',v:192*PI}]},
{id:'h2_81b',o:'h2tv',nr:'81b',q:'Een zeszijdige piramide heeft als grondvlak een regelmatige zeshoek met zijde 3. De zeshoek bestaat uit 6 driehoeken met basis 3 en hoogte 2,6. De zes zijvlakken zijn driehoeken met basis 3 en hoogte 10. Bereken de oppervlakte.',
 denk:'Grondvlak + 6 zijvlakken.',
 st:[S('Grondvlak: 6 driehoekjes.<br>$6 · [[1|2]] · 3 · 2,6 = 23,4$'),S('Zijvlakken.<br>$6 · [[1|2]] · 3 · 10 = 90$'),S('Samen.<br>$23,4 + 90 = 113,4$')],
 a:'$113,4$',in:[{lab:'oppervlakte',v:113.4}]},
{id:'h2_82a',o:'h2tv',nr:'82a',q:'Gegeven is kubus ABCD.EFGH. In welk vlak liggen de grensvlakdiagonalen $BG$ en $CF$?'+F82,
 denk:'Welk grensvlak heeft B, C, F en G?',st:[S('Grensvlak met B, C, G en F.','het rechter zijvlak $BCGF$')],
 a:'in vlak $BCGF$',f:[['in vlak $ABFE$','C en G liggen niet in het voorvlak.'],['in vlak $EFGH$','B en C liggen niet in het bovenvlak.']]},
{id:'h2_82b',o:'h2tv',nr:'82b',q:'Gegeven is kubus ABCD.EFGH. Snijden, kruisen of evenwijdig: de lijnen $AD$ en $FG$?'+F82,
 denk:'Vergelijk allebei met BC.',st:[S('AD is evenwijdig aan BC, FG ook.','Dus AD en FG zijn evenwijdig (ze liggen samen in vlak ADGF).')],
 a:'evenwijdig',f:[['kruisen','AD en FG hebben dezelfde richting (zoals BC). Ze liggen samen in vlak ADGF.'],['snijden','Ze lopen dezelfde kant op en raken elkaar nooit.']]},
{id:'h2_82c',o:'h2tv',nr:'82c',q:'Punt R ligt halverwege ribbe CG. Snijden, kruisen of evenwijdig: de lijnen $CR$ en $GH$?'+F82,
 denk:'Lijn CR is dezelfde lijn als CG (verlengd).',st:[S('Lijn CR = lijn CG.','CG en GH komen samen in G.'),S('Dus.','Ze snijden elkaar in G.')],
 a:'snijden (in G)',f:[['kruisen','Verleng CR: die gaat door G, en daar begint GH.'],['evenwijdig','CR loopt omhoog, GH loopt naar links.']]},
{id:'h2_82e',o:'h2tv',nr:'82e',q:'Halverwege ribbe BF ligt punt Q, halverwege ribbe EF punt P en halverwege ribbe CG punt R. Welke vorm heeft de doorsnede door P, Q en R?'+F82,
 denk:'QR ligt in het rechter zijvlak, evenwijdig aan BC. In het bovenvlak teken je door P een lijn evenwijdig aan QR.',
 st:[S('QR.','In vlak BCGF, evenwijdig aan BC.'),S('Bovenvlak.','Door P evenwijdig aan QR: komt uit halverwege GH (punt S).'),S('Doorsnede.','Rechthoek PQRS')],
 a:'een rechthoek PQRS, met S halverwege ribbe GH',f:[['de driehoek PQR','De randen moeten in grensvlakken liggen. PR gaat dwars door de kubus.'],['een vierkant PQRS met S in punt H','In het bovenvlak loopt de lijn door P evenwijdig aan QR (en aan BC): die komt uit halverwege GH.']]},
{id:'h2_83b',o:'h2tv',nr:'83b',q:'Gegeven is een prisma met 12 hoekpunten: $A(4,1,2)$, $B(5,3,2)$, $C(4,5,2)$, $D(2,5,2)$, $E(1,3,2)$, $F(2,1,2)$ en $G$ tot en met $L$ recht daarboven op hoogte 4. Hoeveel lichaamsdiagonalen heeft het prisma?',
 denk:'Het grondvlak is een zeshoek. Vanuit elk hoekpunt onder: naar welke hoekpunten boven gaat geen ribbe en geen grensvlakdiagonaal?',
 st:[S('Vanuit A.','Boven A: ribbe. Boven de twee buren: grensvlakdiagonaal in een zijvlak. Over: 3 hoekpunten.'),S('Zes hoekpunten onder.<br>$6 · 3 = 18$')],
 a:'$18$',in:[{lab:'lichaamsdiagonalen',v:18}]},
{id:'h2_r4a',o:'h2tv',nr:'R4',q:'In een tuin ligt een vijver met een inhoud van 18 m³. Met hoeveel liter komt dit overeen?',
 denk:'1 m³ = 1000 dm³ = 1000 liter.',st:[S('Keer 1000.<br>$18 · 1000 = 18000$')],a:'$18000$ liter',in:[{lab:'liter',v:18000}]},
{id:'h2_r4b',o:'h2tv',nr:'R4',q:'De vijver van 18 m³ wordt leeggepompt met een pomp die 5000 liter per uur kan verwerken. Na hoeveel uren en minuten is de vijver leeg?',
 denk:'18 000 : 5000 geeft uren met een komma. Het stuk na de komma reken je om naar minuten (keer 60).',
 st:[S('Uren.<br>$18000 : 5000 = 3,6$'),S('0,6 uur in minuten.<br>$0,6 · 60 = 36$')],
 a:'3 uur en 36 minuten',in:[{lab:'uren',v:3},{lab:'minuten',v:36}]}
];

/* ---------- toevoegen aan wiskunde ---------- */
const i=V.SECS.findIndex(s=>s.id==='ru4');V.SECS.splice(i+1,0,...SECS);
V.Q.push(...Q);
Object.assign(V.SNAP,SNAP);
V.BEG.push(...BEG);
V.PN['2.4']='§2.4 Aanzichten en projecties';
V.PN['2.5']='§2.5 Uitslagen en oppervlakte';
V.PN.h2t='Toetsvoorbereiding H2';
V.leer=['ac2','2.1','2.2','2.3','2.4','2.5','h2t',...V.leer.filter(p=>!['ac2','2.1','2.2','2.3','2.4','2.5','h2t'].includes(p))];
})();
