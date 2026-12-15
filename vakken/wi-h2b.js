/* ============================================================
   Wiskunde H2 RUIMTEMEETKUNDE, deel 2 (14 dec 2026): §2.1 opdracht 16-19 en R1, §2.2 Inhoud ruimtefiguren (blz. 44-47),
   §2.3 Punten, lijnen en vlakken in de ruimte (blz. 48-51). Tekenopdrachten (34a, 41, 43) en zoekopdrachten (44b, 45) niet in de app.
   Begrippen letterlijk uit de tekst van het boek. Laadt na vakken/wi-h2.js (gebruikt V.H2).
   ============================================================ */
(()=>{
const V=window.VAKDATA&&VAKDATA.wi;if(!V||!V.H2)return;
const {fig,BALK,BALKR,balk}=V.H2;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.random()*a.length|0];
const S=(t,s)=>{if(s===undefined&&typeof t==='string'){const i=t.lastIndexOf('<br>');if(i>=0)return {t:t.slice(0,i),s:t.slice(i+4)}}return {t,s}}; /* één argument: laatste regel na <br> = uitkomst */
const nf=(x,d=2)=>String(+(+x).toFixed(d)).replace('.',',');
const PI=Math.PI;
const N='Extra';

/* ---------- tekeningen ---------- */
const RD='#D93A33';
const lab=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="13" fill="${RD}">${t}</text>`;
const wrap=(w,h,g,max)=>`<span class="h2f"><svg viewBox="0 0 ${w} ${h}" style="max-width:${max||w}px;width:100%" role="img">${g}</svg></span>`;
const SL='stroke="currentColor" stroke-width="1.8" fill="none"',DS='stroke="currentColor" stroke-width="1.4" fill="none" stroke-dasharray="3 4"';
/* cilinder (ook scheef: dx = verschuiving van het bovenvlak) */
function cil(o){const rx=o.rx||45,ry=o.ry||12,h=o.h||110,dx=o.dx||0,cx=60,top=25,bot=top+h,W=cx+rx+Math.max(dx,0)+50;
  let g=`<ellipse cx="${cx+dx}" cy="${top}" rx="${rx}" ry="${ry}" ${SL}/>`+
   `<path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 0 ${cx+rx} ${bot}" ${SL}/><path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 1 ${cx+rx} ${bot}" ${DS}/>`+
   `<line x1="${cx-rx}" y1="${bot}" x2="${cx-rx+dx}" y2="${top}" ${SL}/><line x1="${cx+rx}" y1="${bot}" x2="${cx+rx+dx}" y2="${top}" ${SL}/>`;
  if(o.r)g+=`<line x1="${cx}" y1="${bot}" x2="${cx+rx}" y2="${bot}" stroke="${RD}" stroke-width="1.6"/>`+lab(cx+rx/2,bot-5,o.r);
  if(o.d)g+=`<line x1="${cx-rx}" y1="${bot}" x2="${cx+rx}" y2="${bot}" stroke="${RD}" stroke-width="1.6"/>`+lab(cx,bot-5,o.d);
  if(o.hl){const x=cx+rx+Math.max(dx,0)+16;g+=`<line x1="${x}" y1="${top}" x2="${x}" y2="${bot}" stroke="${RD}" stroke-width="1.4" stroke-dasharray="4 3"/>`+lab(x+16,(top+bot)/2+4,o.hl)}
  if(o.sl)g+=lab(cx+rx+dx/2+16,(top+bot)/2-14,o.sl);
  return wrap(W,bot+ry+8,g,o.max||170)}
/* kegel */
function kegel(o){const rx=o.rx||45,ry=12,h=o.h||120,cx=60,top=15,bot=top+h;
  let g=`<line x1="${cx-rx}" y1="${bot}" x2="${cx}" y2="${top}" ${SL}/><line x1="${cx+rx}" y1="${bot}" x2="${cx}" y2="${top}" ${SL}/>`+
   `<path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 0 ${cx+rx} ${bot}" ${SL}/><path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 1 ${cx+rx} ${bot}" ${DS}/>`+
   `<line x1="${cx}" y1="${top}" x2="${cx}" y2="${bot}" stroke="${RD}" stroke-width="1.4" stroke-dasharray="4 3"/>`+lab(cx-12,(top+bot)/2,o.hl||'')+
   `<line x1="${cx}" y1="${bot}" x2="${cx+rx}" y2="${bot}" stroke="${RD}" stroke-width="1.6"/>`+lab(cx+rx/2,bot-5,o.r||'');
  return wrap(cx+rx+20,bot+ry+8,g,o.max||140)}
/* bol */
function bol(o){const r=o.R||55,c=r+8;let g=`<circle cx="${c}" cy="${c}" r="${r}" ${SL}/><path d="M${c-r} ${c} A${r} ${r/3.5} 0 0 0 ${c+r} ${c}" ${SL}/><path d="M${c-r} ${c} A${r} ${r/3.5} 0 0 1 ${c+r} ${c}" ${DS}/>`+
  `<line x1="${c}" y1="${c}" x2="${c+r*0.7}" y2="${c-r*0.7}" stroke="${RD}" stroke-width="1.6" stroke-dasharray="3 3"/>`+lab(c+r*0.42,c-r*0.25,o.r||'r');
  return wrap(2*c,2*c,g,o.max||130)}
/* afgeknotte kegel van opdracht 26 */
const F26=wrap(200,150,`<ellipse cx="95" cy="30" rx="34" ry="9" ${SL}/><line x1="61" y1="30" x2="35" y2="120" ${SL}/><line x1="129" y1="30" x2="155" y2="120" ${SL}/>`+
 `<path d="M35 120 A60 15 0 0 0 155 120" ${SL}/><path d="M35 120 A60 15 0 0 1 155 120" ${DS}/>`+lab(95,15,'12 cm')+lab(95,148,'18 cm')+
 `<line x1="175" y1="30" x2="175" y2="120" stroke="${RD}" stroke-width="1.4" stroke-dasharray="4 3"/>`+lab(188,80,'9'),200);
/* opdracht 16: prisma als een huisje */
const F16=fig({pts:{A:[0,0,0],B:[2.4,0,0],F:[2.4,3,0],I:[1.2,4,0],E:[0,3,0],D:[0,0,3],C:[2.4,0,3],G:[2.4,3,3],J:[1.2,4,3],H:[0,3,3]},k:[0.6,0.3],u:30,max:220,aria:'prisma ABCD.EFGHIJ',
 edges:[['A','B'],['B','F'],['F','I'],['I','E'],['E','A'],['B','C'],['C','G'],['G','J'],['J','H'],['F','G'],['I','J'],['E','H'],['A','D',1],['D','C',1],['D','H',1]]});
/* opdracht 18: La Grande Arche als kubus met een gat */
const F18=(()=>{const p={},e=[],o=[[0,0],[6,0],[6,6],[0,6]],i=[[1.4,1.4],[4.6,1.4],[4.6,4.6],[1.4,4.6]];
 [0,6].forEach(z=>{o.forEach((q,k)=>p[`_o${k}${z}`]=[q[0],q[1],z]);i.forEach((q,k)=>p[`_i${k}${z}`]=[q[0],q[1],z])});
 for(let k=0;k<4;k++){const n=(k+1)%4;
  e.push([`_o${k}0`,`_o${n}0`],[`_i${k}0`,`_i${n}0`],[`_o${k}0`,`_i${k}0`],[`_o${k}6`,`_o${n}6`,k===0||k===3?1:0],[`_i${k}6`,`_i${n}6`,1],[`_o${k}6`,`_i${k}6`,1],[`_o${k}0`,`_o${k}6`,k===0?1:0],[`_i${k}0`,`_i${k}6`,1])}
 return fig({pts:p,edges:e,lab:false,k:[0.45,0.3],u:22,max:220,aria:'La Grande Arche'})})();
/* opdracht 21c en 22 */
const F21P=fig({pts:{_a:[0,0,0],_c:[4,0,0],_b:[0,0,5],_d:[0,7,0],_f:[4,7,0],_e:[0,7,5]},lab:false,k:[0.5,0.4],u:18,max:170,
 edges:[['_a','_c'],['_c','_b'],['_a','_b',1],['_d','_f'],['_f','_e'],['_e','_d'],['_a','_d'],['_c','_f'],['_b','_e']],
 txt:[[2,0,0,'4',0,14],[0,0,2.5,'5',-12,4],[4,3.5,0,'10',16,0]]});
const F22=fig({pts:{_a:[0,0,0],_b:[5,0,0],_c:[5,0,3],_d:[0,0,3],_e:[0,6,0],_f:[3,7.5,0],_g:[5,7.5,0],_h:[0,6,3],_i:[3,7.5,3],_j:[5,7.5,3]},lab:false,k:[0.55,0.35],u:17,max:200,
 edges:[['_a','_b'],['_b','_c'],['_c','_d',1],['_d','_a',1],['_a','_e'],['_e','_f'],['_f','_g'],['_g','_b'],['_c','_j'],['_g','_j'],['_f','_i'],['_e','_h'],['_h','_i'],['_i','_j'],['_d','_h',1]],
 txt:[[2.5,0,0,'5',0,14],[5,0,1.5,'3',14,6],[0,3,0,'6',-12,0],[5,3.7,3,'7,5',14,0],[4,7.5,3,'2',0,-10]]});
/* opdracht 24: regelmatige vierzijdige piramide */
const F24=fig({pts:{_a:[0,0,0],_b:[7,0,0],_c:[7,0,7],_d:[0,0,7],_t:[3.5,6,3.5],_m:[3.5,0,3.5]},lab:false,k:[0.45,0.3],u:15,max:190,
 edges:[['_a','_b'],['_b','_c'],['_c','_d',1],['_d','_a',1],['_a','_t'],['_b','_t'],['_c','_t'],['_d','_t',1],['_t','_m',1,RD]],
 txt:[[3.5,0,0,'7',0,14],[3.5,3,3.5,'6',10,0],[5.4,3,1.8,'7,8',16,-4]]});
/* 3D-assenstelsel met balk (opdracht 33). Boek: x schuin naar voren, y naar rechts, z omhoog. fig wil [rechts, omhoog, diepte] */
const AX=(x,y,z)=>[y,z,x];
const F33=fig({pts:{A:AX(8,0,0),B:AX(8,3,0),C:AX(0,3,0),D:AX(0,0,0),E:AX(8,0,3),F:AX(8,3,3),G:AX(0,3,3),H:AX(0,0,3),_x:AX(10,0,0),_y:AX(0,4.2,0),_z:AX(0,0,4)},k:[-0.48,-0.28],u:26,max:280,grid:1,aria:'balk in een 3D-assenstelsel',
 faces:[['A','B','F','E'],['E','F','G','H'],['B','C','G','F']],
 edges:[['D','_x',0,RD],['D','_y',0,RD],['D','_z',0,RD],['A','B'],['B','C'],['E','F'],['F','G'],['G','H'],['H','E'],['A','E'],['B','F'],['C','G']],
 txt:[[0,0,10.6,'x',0,0],[4.5,0,0,'y',0,0],[0,4.3,0,'z',0,0]]});
/* kubus met doorsnede */
const KUB=BALK(4,4,4);
const kubD=(extra,faces,ed)=>fig({pts:Object.assign({},KUB,extra),faces:[faces],edges:[...BALKR,...(ed||[])],u:26,max:230,aria:'kubus met doorsnede'});

/* ---------- onderdelen ---------- */
const SECS=[
 {id:'rf4',par:'2.1',nr:'4',name:'Ingewikkelde ruimtefiguren tellen',c:'--c3',sub:'Opdracht 16-19: honderdhoek, La Grande Arche, Euler',
  rules:[
   ['Piramide met een n-hoek als grondvlak','grensvlakken: $n + 1$, hoekpunten: $n + 1$, ribben: $2 · n$','Grondvlak + n driehoeken. Hoekpunten: n + de top.'],
   ['Prisma met een n-hoek als grondvlak','grensvlakken: $n + 2$, hoekpunten: $2 · n$, ribben: $3 · n$','n onder, n boven en n staande ribben.'],
   ['Afgeknotte piramide: een piramide waarvan de top is afgesneden door een vlak evenwijdig aan het grondvlak','Met een vierkant grondvlak: 6 grensvlakken, 8 hoekpunten, 12 ribben','Hij telt net als een balk.'],
   ['Formule van Euler voor veelvlakken: $H - R + V = 2$','H = hoekpunten, R = ribben, V = grensvlakken. Kubus: $8 - 12 + 6 = 2$','Geldt niet voor een figuur met een gat erin, zoals La Grande Arche.']]},
 {id:'in1',par:'2.2',nr:'1',name:'Inhoud kubus en balk',c:'--c1',sub:'Grondvlak keer hoogte',
  rules:[
   ['De inhoud is een maat voor de hoeveelheid ruimte die de figuur inneemt','Je telt hoe vaak een kubusje van 1 cm³ erin past.',''],
   ['inhoud balk = $G · h$ = lengte · breedte · hoogte','$5 · 4 · 3 = 60$ cm³',''],
   ['inhoud kubus = $G · h$ = zijde³','zijde 9: $9 · 9 · 9 = 729$','Niet $9 · 3 = 27$: zijde³ is zijde keer zijde keer zijde.'],
   ['Eerst alle maten in dezelfde eenheid','3 dm bij 5 dm bij 1,2 m: maak van 1,2 m eerst 12 dm',''],
   ['Omrekenen bij inhoud: elke stap keer 1000','1 m³ = 1000 dm³ = 1 000 000 cm³. 1 dm³ = 1 liter, 1 cm³ = 1 mL','Bij lengte is het keer 10, bij oppervlakte keer 100, bij inhoud keer 1000.']]},
 {id:'in2',par:'2.2',nr:'2',name:'Inhoud prisma en cilinder',c:'--c2',sub:'Ook scheve prisma’s en cilinders',
  rules:[
   ['inhoud prisma = $G · h$','Eerst de oppervlakte van het grondvlak, dan keer de hoogte.','Driehoek als grondvlak: $[[1|2]] · $ basis $ · $ hoogte.'],
   ['inhoud cilinder = $G · h = πr^2h$','$r = 6$, $h = 11$: $π · 36 · 11 ≈ 1244,07$','Gebruik de straal, niet de diameter. Diameter 17 geeft $r = 8,5$.'],
   ['De hoogte is de afstand tussen het grondvlak en het bovenvlak','Altijd loodrecht gemeten.','Bij een scheve cilinder is de schuine zijkant NIET de hoogte.'],
   ['Scheef prisma en scheve cilinder: zelfde formule','Grondvlak en bovenvlak liggen niet recht boven elkaar, maar zijn wel evenwijdig, even groot en hebben dezelfde vorm.','']]},
 {id:'in3',par:'2.2',nr:'3',name:'Inhoud piramide en kegel',c:'--c4',sub:'Een derde deel',
  rules:[
   ['inhoud piramide = $[[1|3]] · G · h$','Drie gelijke piramides vormen samen een kubus.','Vergeet de $[[1|3]]$ niet: dan krijg je de inhoud van een prisma.'],
   ['inhoud kegel = $[[1|3]] · G · h = [[1|3]]πr^2h$','$r = 5$, $h = 13$: $[[1|3]] · π · 25 · 13 ≈ 340,34$',''],
   ['De hoogte meet je vanuit de top loodrecht op het grondvlak','Een schuine ribbe (zoals 7,8) is niet de hoogte.','In opdracht 24 is de hoogte 6.'],
   ['Afgeknotte kegel of piramide: grote min kleine','Inhoud van de hele kegel min de inhoud van het afgesneden topje.','']]},
 {id:'in4',par:'2.2',nr:'4',name:'Inhoud bol',c:'--c5',sub:'Vier derde pi r tot de derde',
  rules:[
   ['inhoud bol = $[[4|3]]πr^3$','$r = 3$: $[[4|3]] · π · 27 = 36π ≈ 113,10$','$r^3 = r · r · r$, niet $3 · r$.'],
   ['Diameter gegeven? Eerst delen door 2','diameter 10 cm: $r = 5$',''],
   ['Halve bol: deel door 2','koepel = $[[1|2]] · [[4|3]]πr^3$',''],
   ['Samengestelde figuur: reken de delen apart uit en tel op','cilinder + halve bol','Rond pas aan het eind af.']]},
 {id:'in5',par:'2.2',nr:'5',name:'Onderdompelmethode en rekenen',c:'--c6',sub:'Inhoud van een steen, eenheden en gewicht',
  rules:[
   ['Onderdompelmethode: inhoud = eindstand − beginstand','Begin 55 mL, eind 72 mL: de steen is 17 mL = 17 cm³.',''],
   ['1 mL = 1 cm³ en 1 L = 1 dm³','0,18 dm³ = 180 cm³ = 180 mL',''],
   ['Gewicht = inhoud · gewicht per cm³','1040 cm³ · 0,40 g = 416 g','Andersom: inhoud = gewicht : gewicht per cm³.']]},
 {id:'ru1',par:'2.3',nr:'1',name:'Het 3D-assenstelsel',c:'--c1',sub:'Punten (x, y, z) aflezen',
  rules:[
   ['Drie assen die loodrecht op elkaar staan','x-as: schuin naar voren (diepte), y-as: horizontaal, z-as: verticaal',''],
   ['Een punt heeft drie coördinaten $(x, y, z)$','$A(4, 5, 3)$: 4 stappen naar voren langs de x-as, 5 naar rechts, 3 omhoog','Altijd in de volgorde x, y, z.'],
   ['De oorsprong is $O(0, 0, 0)$','Een punt op de y-as heeft $x = 0$ en $z = 0$, bijvoorbeeld $(0, 3, 0)$.',''],
   ['Roosterpunt: alle drie de coördinaten zijn gehele getallen','Direct naast $(8, 4, 3)$ liggen 6 roosterpunten: één coördinaat 1 erbij of eraf.','']]},
 {id:'ru2',par:'2.3',nr:'2',name:'Lijnen: snijden, evenwijdig of kruisen',c:'--c3',sub:'Hoe lopen twee lijnen ten opzichte van elkaar?',
  rules:[
   ['Lijnen zijn onbegrensd','Lijnstuk AB loopt van A naar B, lijn AB loopt oneindig ver door.',''],
   ['Twee lijnen in hetzelfde vlak: ze snijden elkaar of ze zijn evenwijdig','Evenwijdig: zelfde richting, ze komen elkaar nooit tegen.','Snijden kan ook buiten de figuur: verleng de lijnen.'],
   ['Twee lijnen niet in hetzelfde vlak: ze kruisen elkaar','Ze snijden elkaar niet en zijn ook niet evenwijdig.','Dit kan alleen in de ruimte, niet op een plat vlak.'],
   ['Stappenplan','1. Zelfde richting? Evenwijdig. 2. Hebben ze een punt samen (eventueel na verlengen)? Snijden. 3. Anders: kruisen.','Twee lichaamsdiagonalen snijden elkaar in het midden van de balk.']]},
 {id:'ru3',par:'2.3',nr:'3',name:'Vlakken en doorsneden',c:'--c4',sub:'Een vlak door een kubus',
  rules:[
   ['Vlakken zijn onbegrensd, grensvlakken niet','Grensvlak ABCD stopt bij de ribben, vlak ABCD loopt oneindig ver door.',''],
   ['Doorsnede: het deel van een vlak binnen de ruimtefiguur','De randen van een doorsnede liggen altijd in grensvlakken van de ruimtefiguur.',''],
   ['Twee evenwijdige vlakken die door een derde vlak gesneden worden: de snijlijnen zijn evenwijdig','Voor- en achtervlak van een kubus zijn evenwijdig: de snijlijnen daarin ook.',''],
   ['Doorsnede tekenen','Verbind punten die in hetzelfde grensvlak liggen. In het evenwijdige grensvlak teken je een evenwijdige lijn.','']]},
 {id:'ru4',par:'2.3',nr:'4',name:'Onmogelijke figuren',c:'--c6',sub:'Gezichtsbedrog',
  rules:[
   ['Een onmogelijke figuur kun je wel tekenen, maar hij kan in drie dimensies niet bestaan','Voorbeeld: de onmogelijke kubus (zoals op de eerste bladzijde van H2).',''],
   ['Je hersenen gebruiken aanwijzingen voor diepte','De tekenaar maakt daar handig gebruik van.','Je kunt nergens één detail aanwijzen dat fout is.']]}
];

/* ---------- snap het ---------- */
const SNAP={
 rf4:[['Waarom geldt Euler niet voor La Grande Arche?','Door het gat loopt er een "tunnel" door de figuur, net als bij een donut. Tel maar: 16 hoekpunten, 32 ribben en 16 grensvlakken: $16 - 32 + 16 = 0$. Bij figuren zonder gat komt er altijd 2 uit.']],
 in1:[['Waarom is de inhoud van een balk lengte keer breedte keer hoogte?','Op de bodem passen lengte · breedte kubusjes van 1 cm³. Zo’n laag leg je zo vaak op elkaar als de hoogte is. Bij 5 bij 4 bij 3: 20 kubusjes per laag, 3 lagen: 60.'],
  ['Waarom is 1 m³ = 1000 dm³?','1 m = 10 dm. Een kubus van 1 m bij 1 m bij 1 m is dus 10 bij 10 bij 10 dm: $10 · 10 · 10 = 1000$ kubusjes van 1 dm³.']],
 in2:[['Waarom geldt G · h ook voor een scheve cilinder?','Denk aan een stapel munten. Duw je de stapel scheef, dan blijven het dezelfde munten: de inhoud verandert niet. Elke laag is nog steeds even groot als het grondvlak, en er zijn nog steeds evenveel lagen als de hoogte.']],
 in3:[['Waarom staat er 1/3 in de formule?','Drie gelijke piramides passen precies in een kubus (zie het plaatje in je boek). Eén piramide is dus een derde van de kubus: $[[1|3]] · G · h$.']],
 in4:[['Hoe onthoud ik de bolformule?','$[[4|3]]πr^3$: vier derde, pi, r tot de derde. De derde macht hoort bij inhoud (cm³). Bij oppervlakte is het $4πr^2$ (cm²).']],
 in5:[['Waarom is de stijging van het water de inhoud van de steen?','De steen duwt water opzij. Het water moet ergens heen en gaat omhoog. Precies zoveel als de steen inneemt.']],
 ru1:[['Waarom loopt de x-as schuin?','Op papier kun je geen diepte tekenen. De x-as wijst naar je toe, en dat teken je schuin naar voren, net als de ribben naar achteren bij een balk.']],
 ru2:[['Hoe zie ik of twee lijnen kruisen?','Probeer een plat vlak (zoals een stuk karton) te vinden waar beide lijnen in liggen. Lukt dat niet? Dan kruisen ze. Voorbeeld: een ribbe van het plafond en een ribbe van de vloer die dwars staan.']],
 ru3:[['Waarom zijn de snijlijnen in evenwijdige vlakken evenwijdig?','Snij je een brood met één rechte snee, dan maakt het mes op de bovenkant en de onderkant van het brood twee lijnen. Boven en onder zijn evenwijdig, dus die lijnen lopen in dezelfde richting.']],
 ru4:[['Waarom is de onmogelijke kubus onmogelijk?','Een balk die achteraan hoort te liggen, loopt in de tekening vóór een balk langs die vooraan ligt. Elk stukje apart klopt, maar het geheel kan niet.']]
};

/* ---------- begrippen ---------- */
const BEG=[
 ['afgeknotte piramide','Een piramide waarvan de top is afgesneden door een vlak evenwijdig aan het grondvlak.','2.1'],
 ['inhoud','De inhoud van een ruimtefiguur is een maat voor de hoeveelheid ruimte die de figuur inneemt.','2.2'],
 ['scheef prisma, scheve cilinder','Het grondvlak en het bovenvlak liggen niet recht boven elkaar. Ze zijn wel evenwijdig aan elkaar, even groot en hebben dezelfde vorm.','2.2'],
 ['recht prisma, rechte cilinder','Het grondvlak en het bovenvlak liggen recht boven elkaar.','2.2'],
 ['onderdompelmethode','Je doet water in een maatcilinder (beginstand) en dompelt het voorwerp onder (eindstand). De stijging van het water komt overeen met de inhoud van het voorwerp.','2.2'],
 ['driedimensionaal assenstelsel (3D-assenstelsel)','Drie assen die loodrecht op elkaar staan. De x-as geeft diepte weer en loopt schuin naar voren, de y-as loopt horizontaal en de z-as loopt verticaal.','2.3'],
 ['lijn','In tegenstelling tot lijnstukken zijn lijnen onbegrensd.','2.3'],
 ['snijden, evenwijdig','Als twee lijnen in eenzelfde vlak liggen, snijden ze elkaar of zijn ze evenwijdig.','2.3'],
 ['kruisen','Als twee lijnen niet in eenzelfde vlak liggen, dan kruisen ze elkaar. Ze snijden elkaar dan niet en zijn ook niet evenwijdig.','2.3'],
 ['vlak','In tegenstelling tot grensvlakken zijn vlakken onbegrensd.','2.3'],
 ['doorsnede','De uitbreiding van een vlak binnen een ruimtefiguur heet de doorsnede van het vlak en de ruimtefiguur.','2.3'],
 ['onmogelijke figuur','Een ruimtefiguur die je wel kunt tekenen, maar die in drie dimensies niet kan bestaan.','2.3']
];

/* ---------- generatoren: foute som komt terug met nieuwe getallen ---------- */
const G={
 balk(){const l=R(2,9),b=R(2,8),h=R(2,9);return {q:`Bereken de inhoud van een balk van ${l} bij ${b} bij ${h} cm.`,a:`$${l*b*h}$ cm³`,in:[{lab:'inhoud',v:l*b*h}],
  st:[S('Grondvlak.<br>$'+l+' · '+b+' = '+l*b+'$'),S('Keer de hoogte.<br>$'+l*b+' · '+h+' = '+l*b*h+'$')]}},
 cil(){const r=R(2,9),h=R(3,15),v=PI*r*r*h;return {q:`Bereken de inhoud van een cilinder met straal ${r} cm en hoogte ${h} cm. Rond af op twee decimalen.`,a:`$${nf(v)}$ cm³`,in:[{lab:'inhoud',v}],
  st:[S('Grondvlak: $πr^2$.<br>$π · '+r+'^2 = '+r*r+'π$'),S('Keer de hoogte.<br>$'+r*r+'π · '+h+' = '+r*r*h+'π$'),S('Uitrekenen.<br>$'+r*r*h+'π ≈ '+nf(v)+'$')]}},
 kegel(){const r=R(2,8),h=3*R(1,5),v=PI*r*r*h/3;return {q:`Bereken de inhoud van een kegel met straal ${r} cm en hoogte ${h} cm. Rond af op twee decimalen.`,a:`$${nf(v)}$ cm³`,in:[{lab:'inhoud',v}],
  st:[S('Grondvlak.<br>$π · '+r+'^2 = '+r*r+'π$'),S('Keer de hoogte, en dan een derde.<br>$[[1|3]] · '+r*r+'π · '+h+' = '+r*r*h/3+'π$'),S('Uitrekenen.<br>$'+r*r*h/3+'π ≈ '+nf(v)+'$')]}},
 bol(){const d=pick([4,6,8,10,12,14]),r=d/2,v=4/3*PI*r**3;return {q:`Bereken de inhoud van een bol met een diameter van ${d} cm. Rond af op twee decimalen.`,a:`$${nf(v)}$ cm³`,in:[{lab:'inhoud',v}],
  st:[S('Straal = diameter : 2.<br>$'+d+' : 2 = '+r+'$'),S('$r^3$.<br>$'+r+' · '+r+' · '+r+' = '+r**3+'$'),S('Keer $[[4|3]]π$.<br>$[[4|3]] · π · '+r**3+' ≈ '+nf(v)+'$')]}},
 pir(){const a=R(3,9),b=R(3,9),h=3*R(1,4),v=a*b*h/3;return {q:`Een piramide heeft een rechthoekig grondvlak van ${a} bij ${b} cm en een hoogte van ${h} cm. Bereken de inhoud.`,a:`$${v}$ cm³`,in:[{lab:'inhoud',v}],
  st:[S('Grondvlak.<br>$'+a+' · '+b+' = '+a*b+'$'),S('Keer de hoogte.<br>$'+a*b+' · '+h+' = '+a*b*h+'$'),S('Een derde deel.<br>$'+a*b*h+' : 3 = '+v+'$')]}}
};
const GV=k=>()=>Object.assign({gen:1,f:[]},G[k]());

/* ---------- vragen ---------- */
const Q=[
/* ===== §2.1 Ontdekken en onderzoeken ===== */
{id:'h2_16a',o:'rf4',nr:'16a',q:'Wat is het grondvlak van het prisma hieronder?'+F16,
 denk:'Zoek twee grensvlakken die evenwijdig en gelijk zijn. Het grondvlak hoeft niet onderaan te liggen.',
 st:[S('Welke twee vlakken zijn gelijk en evenwijdig?','De voorkant ABFIE en de achterkant DCGJH: twee vijfhoeken in de vorm van een huisje.'),S('Grondvlak.','Een van die twee, bijvoorbeeld de vijfhoek $ABFIE$.')],
 a:'de vijfhoek $ABFIE$ (of de vijfhoek $DCGJH$)',f:[['de rechthoek $ABCD$','ABCD ligt wel onderaan, maar het bovenvlak (het dak) is er niet gelijk aan. Het grondvlak hoeft niet onderaan te liggen.'],['de rechthoek $BCGF$','BCGF is een zijvlak. Het tegenoverliggende vlak AEHD is gelijk, maar dan is IJ geen staande ribbe. Zoek de huisjes-vorm.']]},
{id:'h2_16b',fu:{voor:"Tel per soort grensvlak: hoeveel diagonalen heeft één vijfhoek, en één rechthoek?",na:"Vorige keer schreef je 6. Een diagonaal verbindt twee hoekpunten die <b>niet</b> naast elkaar liggen. Een vijfhoek heeft er 5 (teken ze maar: vanuit elk hoekpunt 2, en elke diagonaal tel je dan dubbel: $5 · 2 : 2 = 5$). Een rechthoek heeft er 2. Het huisje heeft 2 vijfhoeken en 5 rechthoeken: $2 · 5 + 5 · 2 = 20$."},o:'rf4',nr:'16b',q:'Hoeveel grensvlakdiagonalen heeft het prisma ABCD.EFGHIJ (het huisje)?'+F16,
 denk:'Tel per grensvlak de diagonalen: een vijfhoek heeft er 5, een rechthoek 2.',
 st:[S('Twee vijfhoeken met elk 5 diagonalen.<br>$2 · 5 = 10$'),S('Vijf rechthoekige zijvlakken met elk 2 diagonalen.<br>$5 · 2 = 10$'),S('Samen.<br>$10 + 10 = 20$')],
 a:'$20$',in:[{lab:'grensvlakdiagonalen',v:20}]},
{id:'h2_16c',fu:{voor:"Lichaamsdiagonalen gaan dwars door de figuur, niet over een grensvlak.",na:"Vorige keer schreef je 20: dat waren de grensvlakdiagonalen van de vorige vraag. Een lichaamsdiagonaal gaat van een hoekpunt voor naar een hoekpunt achter dat <b>niet</b> in hetzelfde grensvlak ligt. Vanuit A zijn dat er 2. Elk van de 5 hoekpunten voor heeft er 2: $5 · 2 = 10$. De hoekpunten achter tel je niet nog een keer, die heb je al."},o:'rf4',nr:'16c',q:'Hoeveel lichaamsdiagonalen heeft het prisma ABCD.EFGHIJ?'+F16,
 denk:'Kies een hoekpunt van de voorkant. Naar welke hoekpunten van de achterkant loopt geen ribbe en geen grensvlakdiagonaal?',
 st:[S('Vanuit A.','Naar D: ribbe. Naar C en H: grensvlakdiagonaal (in ABCD en AEHD). Over: G en J. Dat zijn 2 lichaamsdiagonalen.'),S('Elk van de 5 hoekpunten van de voorkant heeft er 2.<br>$5 · 2 = 10$'),S('Vanaf de achterkant tel je dezelfde lijnen nog een keer, dus niet erbij optellen.','$10$')],
 a:'$10$',in:[{lab:'lichaamsdiagonalen',v:10}]},
{id:'h2_17a',fu:{voor:"Maak eerst de piramide met een vierkant (vierhoek) en kijk wat er gebeurt.",na:"Vorige keer schreef je 101, 100, 100. Grensvlakken en hoekpunten waren al goed. Bij de ribben: er zijn er 100 in het grondvlak <b>en</b> 100 die naar de top lopen. Dus $100 + 100 = 200$."},o:'rf4',nr:'17a',q:'Hoeveel grensvlakken, hoekpunten en ribben heeft een piramide waarvan het grondvlak een honderdhoek is?',
 denk:'Begin klein: een vierzijdige piramide heeft 5 grensvlakken, 5 hoekpunten en 8 ribben. Wat verandert er bij 100 hoeken?',
 st:[S('Grensvlakken: grondvlak + 100 driehoeken.<br>$1 + 100 = 101$'),S('Hoekpunten: 100 van het grondvlak + de top.<br>$100 + 1 = 101$'),S('Ribben: 100 in het grondvlak + 100 naar de top.<br>$100 + 100 = 200$')],
 a:'101 grensvlakken, 101 hoekpunten, 200 ribben',in:[{lab:'grensvlakken',v:101},{lab:'hoekpunten',v:101},{lab:'ribben',v:200}]},
{id:'h2_17b',fu:{voor:"Een prisma is geen piramide: geen top, maar een bovenvlak.",na:"Vorige keer gaf je het antwoord van de piramide (101, 101, 200). Een prisma heeft een grondvlak <b>en</b> een bovenvlak. Grensvlakken: $2 + 100 = 102$. Hoekpunten: 100 onder + 100 boven = $200$. Ribben: 100 onder, 100 boven, 100 staand: $3 · 100 = 300$."},o:'rf4',nr:'17b',q:'Hoeveel grensvlakken, hoekpunten en ribben heeft een prisma waarvan het grondvlak een honderdhoek is?',
 denk:'Grondvlak, bovenvlak en een zijvlak per zijde. Ribben: onder, boven en staand.',
 st:[S('Grensvlakken: 2 honderdhoeken + 100 zijvlakken.<br>$2 + 100 = 102$'),S('Hoekpunten: 100 onder en 100 boven.<br>$100 + 100 = 200$'),S('Ribben: 100 onder, 100 boven, 100 staand.<br>$3 · 100 = 300$')],
 a:'102 grensvlakken, 200 hoekpunten, 300 ribben',in:[{lab:'grensvlakken',v:102},{lab:'hoekpunten',v:200},{lab:'ribben',v:300}]},
{id:'h2_p23',o:'rf4',nr:N,q:'Een piramide heeft een achthoek als grondvlak. Hoeveel grensvlakken, hoekpunten en ribben heeft hij?',
 denk:'Zelfde manier als de honderdhoek, nu met 8.',
 st:[S('Grensvlakken.<br>$1 + 8 = 9$'),S('Hoekpunten.<br>$8 + 1 = 9$'),S('Ribben.<br>$8 + 8 = 16$')],
 a:'9 grensvlakken, 9 hoekpunten, 16 ribben',in:[{lab:'grensvlakken',v:9},{lab:'hoekpunten',v:9},{lab:'ribben',v:16}]},
{id:'h2_18a',o:'rf4',nr:'18a',q:'La Grande Arche in Parijs heeft bij benadering de vorm van een kubus met zijden van 110 m, met in het midden een groot gat. Uit hoeveel afgeknotte piramides bestaat La Grande Arche?'+F18,
 denk:'Een afgeknotte piramide is een piramide waarvan de top is afgesneden door een vlak evenwijdig aan het grondvlak. Kijk naar de schuine lijnen van de buitenhoeken naar de binnenhoeken.',
 st:[S('Kijk naar de rand om het gat.','Er is een bovenstuk, een onderstuk, een linkerstuk en een rechterstuk.'),S('Elk stuk.','Elk stuk loopt van een groot vierkant aan de buitenkant naar een kleiner vlak aan de binnenkant: een afgeknotte piramide.<br>$4$')],
 a:'$4$',in:[{lab:'afgeknotte piramides',v:4}]},
{id:'h2_18b',o:'rf4',nr:'18b',q:'Hoeveel grensvlakken, grensvlakdiagonalen en lichaamsdiagonalen heeft een afgeknotte piramide met een vierkant grondvlak?',
 denk:'Een afgeknotte piramide met een vierkant grondvlak lijkt op een balk: 8 hoekpunten, 4 onder en 4 boven.',
 st:[S('Grensvlakken: grondvlak, bovenvlak en 4 zijvlakken.<br>$6$'),S('Elk grensvlak is een vierhoek met 2 diagonalen.<br>$6 · 2 = 12$'),S('Lichaamsdiagonalen: net als bij een balk, van elk hoekpunt onder naar het schuin tegenoverliggende hoekpunt boven.<br>$4$')],
 a:'6 grensvlakken, 12 grensvlakdiagonalen, 4 lichaamsdiagonalen',in:[{lab:'grensvlakken',v:6},{lab:'grensvlakdiagonalen',v:12},{lab:'lichaamsdiagonalen',v:4}]},
{id:'h2_19a',o:'rf4',nr:'19a',q:'De formule van Euler voor veelvlakken is $H - R + V = 2$ (H = hoekpunten, R = ribben, V = grensvlakken). Geldt de formule voor de dodecaëder (20 hoekpunten, 30 ribben, 12 grensvlakken)?',
 denk:'Vul de getallen in en reken uit.',
 st:[S('Invullen.<br>$20 - 30 + 12 = 2$'),S('Klopt het?','Ja. Bij de andere platonische lichamen ook: tetraëder $4 - 6 + 4 = 2$, kubus $8 - 12 + 6 = 2$, octaëder $6 - 12 + 8 = 2$, icosaëder $12 - 30 + 20 = 2$.')],
 a:'Ja: $20 - 30 + 12 = 2$',f:[['Nee: $20 - 30 + 12 = -22$','Reken van links naar rechts: $20 - 30 = -10$ en $-10 + 12 = 2$.'],['Nee: $20 + 30 + 12 = 62$','In de formule staat min R: $20 - 30$.']]},
{id:'h2_19b',o:'rf4',nr:'19b',q:'Geldt de formule van Euler ($H - R + V = 2$) voor een afgeknotte piramide met een vierkant grondvlak?',
 denk:'Tel eerst H, R en V (zie opdracht 18b).',
 st:[S('Tel.','8 hoekpunten, 12 ribben, 6 grensvlakken'),S('Invullen.<br>$8 - 12 + 6 = 2$')],
 a:'Ja: $8 - 12 + 6 = 2$',f:[['Nee: $8 - 12 + 6 = 0$','Reken na: $8 - 12 = -4$ en $-4 + 6 = 2$.'],['Nee: er komt 4 uit','Een afgeknotte piramide met vierkant grondvlak heeft 12 ribben, niet 10.']]},
{id:'h2_19c',o:'rf4',nr:'19c',q:'Geldt de formule van Euler ook voor La Grande Arche (een kubus met een vierkant gat erdoor, verdeeld in 4 afgeknotte piramides)? Er zijn 16 hoekpunten, 32 ribben en 16 grensvlakken.'+F18,
 denk:'Vul de getallen in.',
 st:[S('Invullen.<br>$16 - 32 + 16 = 0$'),S('Conclusie.','Er komt 0 uit, geen 2. Voor een veelvlak met een gat erin geldt de formule niet.')],
 a:'Nee: $16 - 32 + 16 = 0$, niet 2',f:[['Ja: $16 - 32 + 16 = 2$','Reken na: $16 - 32 = -16$ en $-16 + 16 = 0$.'],['Ja, de formule geldt voor alle ruimtefiguren','Alleen voor veelvlakken zonder gat. La Grande Arche heeft een gat.']]},
{id:'h2_r1a',o:'rf4',nr:'R1',q:'Vul in: $12$ cm $= …$ m',denk:'Van cm naar m: twee stappen (cm → dm → m), elke stap delen door 10.',
 st:[S('Delen door 100.<br>$12 : 100 = 0,12$')],a:'$0,12$ m',in:[{lab:'m',v:0.12}]},
{id:'h2_r1b',o:'rf4',nr:'R1',q:'Vul in: $25$ km $= …$ hm',denk:'km → hm is één stap naar rechts op de trap: keer 10.',
 st:[S('Keer 10.<br>$25 · 10 = 250$')],a:'$250$ hm',in:[{lab:'hm',v:250}]},
{id:'h2_r1c',o:'rf4',nr:'R1',q:'Vul in: $400$ m² $= …$ dam²',denk:'Bij oppervlakte is elke stap keer of gedeeld door 100. m² → dam² is één stap omhoog.',
 st:[S('Delen door 100.<br>$400 : 100 = 4$')],a:'$4$ dam²',in:[{lab:'dam²',v:4}]},
{id:'h2_r1d',o:'rf4',nr:'R1',q:'Vul in: $0,47$ m³ $= …$ km³',denk:'Bij inhoud is elke stap keer of gedeeld door 1000. Van m³ naar km³ zijn het drie stappen (m → dam → hm → km).',
 st:[S('Drie keer delen door 1000.','$0,47 : 1 000 000 000$'),S('Uitkomst.','$0,000 000 000 47$ km³')],
 a:'$0,00000000047$ km³',f:[['$0,00047$ km³','Dat is maar één keer delen door 1000. Van m³ naar km³ zijn het drie stappen.'],['$0,047$ km³','Bij inhoud is een stap 1000, niet 10.'],['$470 000 000$ km³','km³ is veel groter dan m³, dus het getal moet kleiner worden: delen.']]},
{id:'h2_r1e',o:'rf4',nr:'R1',q:'Vul in: $2,5$ cm³ $= …$ liter',denk:'1 liter = 1 dm³ = 1000 cm³.',
 st:[S('cm³ naar dm³: delen door 1000.<br>$2,5 : 1000 = 0,0025$')],
 a:'$0,0025$ liter',f:[['$2500$ liter','Een liter is groter dan een cm³: delen, niet keer.'],['$0,025$ liter','Delen door 1000, niet door 100.'],['$0,25$ liter','Delen door 1000, niet door 10.']]},

/* ===== §2.2 Inhoud ===== */
{id:'h2_20a',fu:{voor:"Inhoud is in 3 richtingen: lengte, breedte én hoogte.",na:"Vorige keer schreef je 81. Dat is $9 · 9$: de oppervlakte van één vierkant (cm²). Inhoud = $9 · 9 · 9 = 729$ cm³. Het hoogje ³ zegt: 3 keer vermenigvuldigen."},o:'in1',nr:'20a',q:'Bereken de inhoud van een kubus met zijden van 9 cm.',
 denk:'Inhoud kubus = zijde³ = zijde · zijde · zijde.',
 st:[S('Grondvlak.<br>$9 · 9 = 81$'),S('Keer de hoogte.<br>$81 · 9 = 729$')],
 a:'$729$ cm³',in:[{lab:'inhoud',v:729}],v:GV('balk')},
{id:'h2_20b',fu:{voor:"Maak eerst alle maten in meter, dan pas vermenigvuldigen.",na:"Vorige keer schreef je 18: je rekende $3 · 5 · 1,2$ met dm en m door elkaar. Eerst omrekenen: 3 dm = $0,3$ m en 5 dm = $0,5$ m. Dan $0,3 · 0,5 · 1,2 = 0,18$ m³."},o:'in1',nr:'20b',q:'Een balk heeft een grondvlak van 3 bij 5 dm en een hoogte van 1,2 m. Bereken de inhoud van de balk in m³.',
 denk:'Maak eerst alle maten even groot: alles in dm (of alles in m). Reken daarna om naar m³.',
 st:[S('Hoogte in dm.<br>$1,2 · 10 = 12$'),S('Inhoud in dm³.<br>$3 · 5 · 12 = 180$'),S('Naar m³: delen door 1000.<br>$180 : 1000 = 0,18$')],
 a:'$0,18$ m³',in:[{lab:'m³',v:0.18}]},
{id:'h2_p24',o:'in1',nr:N,q:'Een balk heeft een lengte van 8 cm, een breedte van 5 cm en een hoogte van 4 cm. Bereken de inhoud.',
 denk:'lengte · breedte · hoogte',
 st:[S('Grondvlak.<br>$8 · 5 = 40$'),S('Keer de hoogte.<br>$40 · 4 = 160$')],
 a:'$160$ cm³',in:[{lab:'inhoud',v:160}],v:GV('balk')},
{id:'h2_p25',o:'in1',nr:N,q:'Hoeveel dm³ is 3,5 m³?',denk:'Bij inhoud: één stap op de trap is keer 1000. m³ → dm³ is één stap omlaag.',
 st:[S('Keer 1000.<br>$3,5 · 1000 = 3500$')],a:'$3500$ dm³',in:[{lab:'dm³',v:3500}]},
{id:'h2_27',o:'in1',nr:'27',t:'open',q:'De inhoud van een balk is gelijk aan $G · h$. Leg uit dat het niet uitmaakt welk grensvlak van de balk je als grondvlak kiest.',
 denk:'Schrijf $G · h$ uit met lengte, breedte en hoogte. Wat gebeurt er als je een ander vlak als grondvlak neemt?',
 k:['$G · h$ is altijd de drie maten keer elkaar: lengte · breedte · hoogte.','Kies je een ander grondvlak, dan wordt een andere maat de hoogte, maar je vermenigvuldigt nog steeds dezelfde drie getallen.','Bij keer maakt de volgorde niet uit, dus de inhoud blijft gelijk.'],
 vb:['Bij een balk is $G · h$ altijd lengte · breedte · hoogte. Kies je een ander grensvlak als grondvlak, dan wordt bijvoorbeeld de breedte de hoogte. Je vermenigvuldigt dan nog steeds dezelfde drie getallen, alleen in een andere volgorde. Bij keer maakt de volgorde niet uit: $3 · 4 · 5 = 5 · 3 · 4 = 60$.']},

{id:'h2_21a',o:'in2',nr:'21a',q:'Wat is de formule voor de inhoud van een prisma?',
 denk:'Net als bij een balk.',st:[S('Net als bij een balk.','inhoud prisma = oppervlakte grondvlak · hoogte = $G · h$')],
 a:'inhoud prisma = $G · h$',f:[['inhoud prisma = $[[1|3]] · G · h$','Dat is de piramide. Een prisma is overal even dik: $G · h$.'],['inhoud prisma = lengte · breedte','Dat is een oppervlakte (cm²). Voor inhoud heb je ook de hoogte nodig.'],['inhoud prisma = $πr^2h$','Dat is de cilinder: daar is het grondvlak een cirkel.']],
 v:{q:'Hoe bereken je de inhoud van een prisma?'}},
{id:'h2_21b',o:'in2',nr:'21b',q:'Wat is de formule voor de inhoud van een cilinder?',
 denk:'Het grondvlak is een cirkel: oppervlakte $πr^2$.',st:[S('Grondvlak = cirkel.','$G = πr^2$'),S('Keer de hoogte.','inhoud cilinder = $G · h = πr^2h$')],
 a:'inhoud cilinder = $πr^2h$',f:[['inhoud cilinder = $2πrh$','$2πr$ is de omtrek van een cirkel. Voor het grondvlak heb je de oppervlakte $πr^2$ nodig.'],['inhoud cilinder = $[[1|3]]πr^2h$','Dat is de kegel.'],['inhoud cilinder = $[[4|3]]πr^3$','Dat is de bol.']],
 v:{q:'Hoe bereken je de inhoud van een cilinder?'}},
{id:'h2_21c1',fu:{voor:"Het grondvlak is een driehoek: vergeet de ½ niet.",na:"Vorige keer schreef je 200. Dat is $5 · 4 · 10$: alsof het grondvlak een rechthoek is. Een driehoek is de helft van die rechthoek: $[[1|2]] · 5 · 4 = 10$. Inhoud = grondvlak · hoogte = $10 · 10 = 100$."},o:'in2',nr:'21c',q:'Bereken de inhoud van dit prisma. Het grondvlak is een rechthoekige driehoek met rechthoekszijden 5 en 4; de hoogte van het prisma is 10.'+F21P,
 denk:'Eerst de oppervlakte van de driehoek: $[[1|2]] · $ basis $ · $ hoogte. Dan keer de hoogte van het prisma.',
 st:[S('Grondvlak (driehoek).<br>$[[1|2]] · 5 · 4 = 10$'),S('Keer de hoogte.<br>$10 · 10 = 100$')],
 a:'$100$',in:[{lab:'inhoud',v:100}],f:[]},
{id:'h2_21c2',o:'in2',nr:'21c',q:'Bereken de inhoud van een cilinder met straal 6 en hoogte 11. Rond af op twee decimalen.'+cil({r:'6',hl:'11'}),
 denk:'$πr^2h$: eerst $r^2$, dan keer π, dan keer de hoogte.',
 st:[S('Grondvlak.<br>$π · 6^2 = 36π$'),S('Keer de hoogte.<br>$36π · 11 = 396π$'),S('Uitrekenen.<br>$396π ≈ 1244,07$')],
 a:'$1244,07$',in:[{lab:'inhoud',v:396*PI}],v:GV('cil')},
{id:'h2_22',o:'in2',nr:'22',q:'Bereken de inhoud van deze figuur. Hij is 3 diep. De voorkant is 5 breed; links is hij 6 hoog en rechts 7,5. Het platte stuk bovenop is 2 breed.'+F22,
 denk:'Draai de figuur in gedachten: het is een prisma dat op zijn zijkant ligt. Het grondvlak is de vijfhoek aan de voorkant. Verdeel die in stukken die je kunt uitrekenen.',
 st:[S('Rechthoek onder (5 breed, 6 hoog).<br>$5 · 6 = 30$'),S('Strook rechtsboven (2 breed, $7,5 - 6 = 1,5$ hoog).<br>$2 · 1,5 = 3$'),S('Driehoek linksboven (3 breed, 1,5 hoog).<br>$[[1|2]] · 3 · 1,5 = 2,25$'),S('Grondvlak samen.<br>$30 + 3 + 2,25 = 35,25$'),S('Keer de diepte 3.<br>$35,25 · 3 = 105,75$')],
 a:'$105,75$',in:[{lab:'inhoud',v:105.75}]},
{id:'h2_23',o:'in2',nr:'23',q:'Bereken de inhoud van deze scheve cilinder. De diameter van het grondvlak is 17, de schuine zijkant is 20 en de hoogte is 19. Rond je antwoord af op één decimaal.'+cil({dx:22,d:'17',hl:'19',sl:'20'}),
 denk:'Voor een scheve cilinder geldt dezelfde formule. Gebruik de hoogte (loodrecht), niet de schuine zijkant. En eerst de straal.',
 st:[S('Straal.<br>$17 : 2 = 8,5$'),S('Grondvlak.<br>$π · 8,5^2 = 72,25π$'),S('Keer de hoogte 19 (niet 20!).<br>$72,25π · 19 = 1372,75π$'),S('Uitrekenen.<br>$1372,75π ≈ 4312,6$')],
 a:'$4312,6$',in:[{lab:'inhoud',v:1372.75*PI}]},
{id:'h2_p26',o:'in2',nr:N,q:'Bij een scheve cilinder is de schuine zijkant 20 cm en de hoogte 19 cm. Welke maat gebruik je voor $h$ in de formule?',
 denk:'De hoogte is de afstand tussen grondvlak en bovenvlak.',
 st:[S('Hoogte.','De afstand tussen het grondvlak en het bovenvlak, loodrecht gemeten: 19 cm.')],
 a:'19 cm, want de hoogte meet je loodrecht',f:[['20 cm, want dat is de lengte van de cilinder','De schuine zijkant is langer dan de hoogte. In de formule gebruik je de loodrechte afstand.'],['het gemiddelde van 19 en 20','De hoogte is één bepaalde afstand: loodrecht tussen grondvlak en bovenvlak.']]},
{id:'h2_p27',o:'in2',nr:N,q:'Een prisma heeft als grondvlak een driehoek met basis 6 cm en hoogte 4 cm. Het prisma is 10 cm hoog. Bereken de inhoud.',
 denk:'Eerst de driehoek, dan keer de hoogte van het prisma.',
 st:[S('Grondvlak.<br>$[[1|2]] · 6 · 4 = 12$'),S('Keer de hoogte.<br>$12 · 10 = 120$')],
 a:'$120$ cm³',in:[{lab:'inhoud',v:120}],f:[]},

{id:'h2_24a',o:'in3',nr:'24',q:'Bereken de inhoud van deze regelmatige vierzijdige piramide. Het grondvlak is een vierkant met zijde 7, de hoogte is 6 en een opstaande ribbe is 7,8.'+F24,
 denk:'$[[1|3]] · G · h$. Welke maat is de hoogte? De schuine ribbe 7,8 heb je niet nodig.',
 st:[S('Grondvlak.<br>$7 · 7 = 49$'),S('Keer de hoogte (6, loodrecht).<br>$49 · 6 = 294$'),S('Een derde deel.<br>$294 : 3 = 98$')],
 a:'$98$',in:[{lab:'inhoud',v:98}],v:GV('pir')},
{id:'h2_24b',o:'in3',nr:'24',q:'Bereken de inhoud van een kegel met hoogte 13 en straal 5. Rond af op twee decimalen.'+kegel({hl:'13',r:'5'}),
 denk:'$[[1|3]]πr^2h$',
 st:[S('Grondvlak.<br>$π · 5^2 = 25π$'),S('Keer de hoogte.<br>$25π · 13 = 325π$'),S('Een derde deel.<br>$325π : 3 ≈ 340,34$')],
 a:'$340,34$',in:[{lab:'inhoud',v:325*PI/3}],v:GV('kegel')},
{id:'h2_p28',o:'in3',nr:N,q:'Een leerling berekent de inhoud van een piramide met grondvlak 49 en hoogte 6 als $49 · 6 = 294$. Wat gaat er mis?',
 denk:'Vergelijk met de formule van een prisma.',
 st:[S('Formule piramide.','$[[1|3]] · G · h$'),S('Goed.','$294 : 3 = 98$')],
 a:'Hij vergeet $[[1|3]]$: het is $294 : 3 = 98$.',f:[['Hij moest $49 + 6$ doen.','Inhoud is keer, niet plus.'],['Er gaat niets mis.','$G · h$ is de inhoud van een prisma. Een piramide is een derde daarvan.'],['Hij moest de schuine ribbe gebruiken in plaats van 6.','De hoogte meet je loodrecht vanuit de top: 6 klopt.']]},
{id:'h2_26',o:'in3',nr:'26',q:'Hieronder zie je een afgeknotte kegel: een kegel waarvan de bovenkant is afgesneden door een vlak evenwijdig aan het grondvlak. Het grondvlak heeft een diameter van 18 cm, de bovenkant 12 cm, en hij is 9 cm hoog. De oorspronkelijke kegel was 27 cm hoog. Bereken de inhoud van de afgeknotte kegel. Rond af op twee decimalen.'+F26,
 denk:'Inhoud van de hele kegel min de inhoud van het afgesneden topje. Hoe hoog was het topje?',
 st:[S('Hele kegel: $r = 9$, $h = 27$.<br>$[[1|3]] · π · 81 · 27 = 729π$'),S('Topje: hoogte.<br>$27 - 9 = 18$'),S('Topje: $r = 6$, $h = 18$.<br>$[[1|3]] · π · 36 · 18 = 216π$'),S('Verschil.<br>$729π - 216π = 513π$'),S('Uitrekenen.<br>$513π ≈ 1611,64$')],
 a:'$1611,64$ cm³',in:[{lab:'inhoud',v:513*PI}]},
{id:'h2_28',o:'in3',nr:'28',q:'In een bol zit een kegel. Het middelpunt van het grondvlak van de kegel valt samen met het middelpunt van de bol. De hoogte van de kegel is gelijk aan de straal van de bol (en de straal van het grondvlak ook). Hoeveel keer zo groot is de inhoud van de bol in vergelijking met de inhoud van de kegel?',
 denk:'Schrijf beide formules met r: kegel $[[1|3]]πr^2 · r$, bol $[[4|3]]πr^3$.',
 st:[S('Kegel: straal r, hoogte r.<br>$[[1|3]]πr^2 · r = [[1|3]]πr^3$'),S('Bol.','$[[4|3]]πr^3$'),S('Delen.','$[[4|3]] : [[1|3]] = 4$')],
 a:'$4$ keer',in:[{lab:'keer',v:4}]},
{id:'h2_p29',o:'in3',nr:N,q:'Een piramide heeft een rechthoekig grondvlak van 7 bij 8 en een hoogte van 6. Bereken de inhoud.',
 denk:'$[[1|3]] · G · h$',
 st:[S('Grondvlak.<br>$7 · 8 = 56$'),S('Keer de hoogte.<br>$56 · 6 = 336$'),S('Een derde.<br>$336 : 3 = 112$')],
 a:'$112$',in:[{lab:'inhoud',v:112}],v:GV('pir')},

{id:'h2_25a',o:'in4',nr:'25a',q:'Wat is de formule voor de inhoud van een bol?',
 denk:'Vier derde ...',st:[S('Formule.','inhoud bol = $[[4|3]]π · $ straal$^3 = [[4|3]]πr^3$')],
 a:'inhoud bol = $[[4|3]]πr^3$',f:[['inhoud bol = $4πr^2$','Dat is de oppervlakte van een bol (§2.5).'],['inhoud bol = $[[1|3]]πr^2h$','Dat is de kegel.'],['inhoud bol = $[[4|3]]πr^2$','Bij inhoud hoort tot de derde: $r^3$.']],
 v:{q:'Met welke formule bereken je de inhoud van een bol?'}},
{id:'h2_25b',o:'in4',nr:'25b',q:'Bereken de inhoud van een bol met een diameter van 10 cm. Rond je antwoord af op twee decimalen.',
 denk:'Eerst de straal. Dan $[[4|3]]πr^3$.',
 st:[S('Straal.<br>$10 : 2 = 5$'),S('$r^3$.<br>$5 · 5 · 5 = 125$'),S('Keer $[[4|3]]π$.<br>$[[4|3]] · π · 125 ≈ 523,60$')],
 a:'$523,60$ cm³',in:[{lab:'inhoud',v:500*PI/3}],v:GV('bol')},
{id:'h2_25c',o:'in4',nr:'25c',q:'Bereken de inhoud van een bol met straal 3. Rond af op twee decimalen.'+bol({r:'3'}),
 denk:'$[[4|3]]πr^3$ met $r = 3$.',
 st:[S('$r^3$.<br>$3 · 3 · 3 = 27$'),S('Keer $[[4|3]]π$.<br>$[[4|3]] · 27 = 36$, dus $36π ≈ 113,10$')],
 a:'$113,10$',in:[{lab:'inhoud',v:36*PI}],v:GV('bol')},
{id:'h2_29',o:'in4',nr:'29',q:'Het observatorium van de Palomar-sterrenwacht heeft bij benadering de vorm van een cilinder met daarbovenop een halve bol. De cilinder heeft een diameter van 42 m en een hoogte van 20 m. Bereken de inhoud van het observatorium in m³. Rond je antwoord af op helen.',
 denk:'Twee delen: cilinder + halve bol. De halve bol heeft dezelfde straal als de cilinder.',
 st:[S('Straal.<br>$42 : 2 = 21$'),S('Cilinder.<br>$π · 21^2 · 20 = 8820π$'),S('Halve bol.<br>$[[1|2]] · [[4|3]] · π · 21^3 = 6174π$'),S('Samen.<br>$8820π + 6174π = 14994π ≈ 47105$')],
 a:'$47105$ m³',in:[{lab:'inhoud',v:14994*PI}]},
{id:'h2_p30',o:'in4',nr:N,q:'Een leerling berekent de inhoud van een bol met straal 3 als $[[4|3]] · π · 9 ≈ 37,7$. Wat gaat er mis?',
 denk:'Kijk naar de macht in de formule.',
 st:[S('Formule.','$[[4|3]]πr^3$: tot de derde.'),S('Goed.','$3^3 = 27$, dus $[[4|3]] · π · 27 ≈ 113,10$')],
 a:'Hij doet $r^2$ in plaats van $r^3$.',f:[['Hij moest de diameter gebruiken.','In de formule staat de straal r.'],['Hij vergeet de $[[1|3]]$.','Bij een bol is het $[[4|3]]$, en die staat erin. De macht klopt niet.'],['Er gaat niets mis.','$3^2 = 9$, maar de formule vraagt $3^3 = 27$.']]},

{id:'h2_30',o:'in5',nr:'30',t:'open',q:'Leg uit hoe je de inhoud van een voorwerp kunt bepalen met behulp van de onderdompelmethode.',
 denk:'Denk aan de maatcilinder: wat lees je af vóór en na het onderdompelen?',
 k:['Doe water in een maatcilinder en lees de beginstand af.','Dompel het voorwerp helemaal onder en lees de eindstand af.','Inhoud = eindstand − beginstand: de stijging van het water is de inhoud van het voorwerp.'],
 vb:['Je doet water in een maatcilinder en leest af hoeveel het is: de beginstand. Dan dompel je het voorwerp helemaal onder water. Het water stijgt, en je leest de eindstand af. De stijging van het water, dus eindstand min beginstand, is de inhoud van het voorwerp.']},
{id:'h2_31',o:'in5',nr:'31',q:'Een voorwerp wordt in een maatcilinder ondergedompeld. Vóór het onderdompelen staat het water op 55 mL, daarna op 72 mL. Wat is de inhoud van het voorwerp in mL? (Lees in je boek zelf de standen af; deze getallen zijn van de app.)',
 denk:'Inhoud = eindstand − beginstand.',st:[S('Stijging.<br>$72 - 55 = 17$')],
 a:'$17$ mL',in:[{lab:'mL',v:17}]},
{id:'h2_32',o:'in5',nr:'32',q:'Een steen met een inhoud van 0,18 dm³ wordt in een maatbeker gedaan. Daarna geeft het water in de maatbeker 523 mL aan. Wat was de beginstand van de maatbeker?',
 denk:'Reken eerst 0,18 dm³ om naar mL. De beginstand is de eindstand min de steen.',
 st:[S('Omrekenen: 1 dm³ = 1000 mL.<br>$0,18 · 1000 = 180$'),S('Beginstand.<br>$523 - 180 = 343$')],
 a:'$343$ mL',in:[{lab:'mL',v:343}]},
{id:'h2_r2a',o:'in5',nr:'R2',q:'De afmetingen van een pak hagelslag zijn 13 cm bij 4 cm bij 20 cm. Het gewicht van hagelslag is 0,40 gram per cm³. Hoeveel gram hagelslag zit er in een pak dat helemaal gevuld is?',
 denk:'Eerst de inhoud van het pak, dan keer 0,40.',
 st:[S('Inhoud.<br>$13 · 4 · 20 = 1040$'),S('Gewicht.<br>$1040 · 0,4 = 416$')],
 a:'$416$ gram',in:[{lab:'gram',v:416}]},
{id:'h2_r2b',o:'in5',nr:'R2',q:'Hagelslag weegt 0,40 gram per cm³. Welke inhoud heeft een pak waar maximaal 600 gram hagelslag in past?',
 denk:'Elke cm³ is 0,40 gram. Hoeveel keer 0,40 past er in 600?',
 st:[S('Delen.<br>$600 : 0,4 = 1500$')],a:'$1500$ cm³',in:[{lab:'cm³',v:1500}]},

/* ===== §2.3 Punten, lijnen en vlakken ===== */
{id:'h2_33a',o:'ru1',nr:'33',q:'Geef de coördinaten van hoekpunt A van balk ABCD.EFGH. (D ligt in de oorsprong; A ligt op de x-as bij 8, C op de y-as bij 3, H op de z-as bij 3.)'+F33,
 denk:'A ligt op de x-as: y en z zijn 0.',st:[S('x: 8 naar voren, y: 0, z: 0.','$(8, 0, 0)$')],
 a:'$A(8, 0, 0)$',in:[{lab:'x',v:8},{lab:'y',v:0},{lab:'z',v:0}]},
{id:'h2_33b',o:'ru1',nr:'33',q:'Geef de coördinaten van hoekpunt F van balk ABCD.EFGH.'+F33,
 denk:'F ligt recht boven B. B is 8 naar voren en 3 naar rechts.',
 st:[S('B.','$(8, 3, 0)$'),S('F ligt 3 hoger.','$(8, 3, 3)$')],
 a:'$F(8, 3, 3)$',in:[{lab:'x',v:8},{lab:'y',v:3},{lab:'z',v:3}]},
{id:'h2_33c',o:'ru1',nr:'33',q:'Geef de coördinaten van hoekpunt G van balk ABCD.EFGH.'+F33,
 denk:'G ligt recht boven C.',st:[S('C.','$(0, 3, 0)$'),S('G ligt 3 hoger.','$(0, 3, 3)$')],
 a:'$G(0, 3, 3)$',in:[{lab:'x',v:0},{lab:'y',v:3},{lab:'z',v:3}]},
{id:'h2_33d',o:'ru1',nr:'33',mc:1,q:'Welke rij geeft de coördinaten van alle hoekpunten van balk ABCD.EFGH goed?'+F33,
 denk:'Grondvlak: z = 0. Bovenvlak: z = 3.',
 st:[S('Grondvlak.','$A(8, 0, 0)$, $B(8, 3, 0)$, $C(0, 3, 0)$, $D(0, 0, 0)$'),S('Bovenvlak: zelfde x en y, z = 3.','$E(8, 0, 3)$, $F(8, 3, 3)$, $G(0, 3, 3)$, $H(0, 0, 3)$')],
 a:'$A(8,0,0)$, $B(8,3,0)$, $C(0,3,0)$, $D(0,0,0)$, $E(8,0,3)$, $F(8,3,3)$, $G(0,3,3)$, $H(0,0,3)$',
 f:[['$A(0,8,0)$, $B(3,8,0)$, $C(3,0,0)$, $D(0,0,0)$, $E(0,8,3)$, $F(3,8,3)$, $G(3,0,3)$, $H(0,0,3)$','x en y zijn omgedraaid. De x-as gaat schuin naar voren: A ligt op de x-as.'],
  ['$A(8,0,0)$, $B(8,3,0)$, $C(0,3,0)$, $D(0,0,0)$, $E(8,3,0)$, $F(8,3,3)$, $G(0,3,3)$, $H(0,0,3)$','E ligt boven A: $(8, 0, 3)$.']]},
{id:'h2_34',o:'ru1',nr:'34b',q:'Je tekent de punten $A(7, 8, 8)$, $B(0, 3, 0)$ en $C(0, 0, 4)$. Waar ligt punt C?',
 denk:'Twee coördinaten zijn 0. Welke niet?',st:[S('x = 0 en y = 0.','Je gaat alleen omhoog: C ligt op de z-as, 4 hoog.')],
 a:'op de z-as',f:[['op de x-as','Op de x-as zijn y en z 0. Bij C is alleen z niet 0.'],['op de y-as','B ligt op de y-as. C heeft $y = 0$.'],['in de oorsprong','De oorsprong is $(0, 0, 0)$. C heeft $z = 4$.']],
 v:{q:'Op welke as ligt het punt $(0, 0, 4)$?'}},
{id:'h2_35a',o:'ru1',nr:'35a',q:'Welke coördinaten heeft de oorsprong in een 3D-assenstelsel?',
 denk:'Daar beginnen alle drie de assen.',st:[S('Nergens heen gelopen.','$(0, 0, 0)$')],
 a:'$(0, 0, 0)$',in:[{lab:'x',v:0},{lab:'y',v:0},{lab:'z',v:0}]},
{id:'h2_35b',o:'ru1',nr:'35b',q:'Een punt waarvan alle drie de coördinaten gehele getallen zijn, heet een roosterpunt. Welke roosterpunten liggen direct naast punt $(8, 4, 3)$?',
 denk:'Direct naast: je verandert één coördinaat met 1 (erbij of eraf).',
 st:[S('x verandert.','$(7, 4, 3)$ en $(9, 4, 3)$'),S('y verandert.','$(8, 3, 3)$ en $(8, 5, 3)$'),S('z verandert.','$(8, 4, 2)$ en $(8, 4, 4)$')],
 a:'$(7,4,3)$, $(9,4,3)$, $(8,3,3)$, $(8,5,3)$, $(8,4,2)$ en $(8,4,4)$',
 f:[['$(7,4,3)$ en $(9,4,3)$','Dat zijn er twee, alleen langs de x-as. Ook langs de y-as en de z-as liggen buren: samen 6.'],['$(9,5,4)$ en $(7,3,2)$','Dan verander je alle drie de coördinaten tegelijk: die liggen schuin, niet direct naast.']]},
{id:'h2_40',o:'ru1',nr:'40',q:'Gegeven is een piramide met hoekpunten $O(0, 0, 0)$, $A(3, 0, 0)$, $B(0, 4, 0)$ en $T(2, 1, 5)$. Bereken de inhoud van deze piramide.',
 denk:'Teken de punten. Het grondvlak OAB ligt plat (z = 0) en is een rechthoekige driehoek. De hoogte is de z van T.',
 st:[S('Grondvlak: rechthoekige driehoek met zijden 3 (x-as) en 4 (y-as).<br>$[[1|2]] · 3 · 4 = 6$'),S('Hoogte: T ligt 5 boven het grondvlak.<br>$5$'),S('Inhoud.<br>$[[1|3]] · 6 · 5 = 10$')],
 a:'$10$',in:[{lab:'inhoud',v:10}]},

{id:'h2_36a',o:'ru2',nr:'36a',q:'Gegeven is balk ABCD.EFGH. Snijden, kruisen of evenwijdig: $AB$ en $HG$?'+balk(6,3,4,{u:24,max:260}),
 denk:'Lopen ze dezelfde kant op?',st:[S('Richting.','AB loopt van links naar rechts aan de voorkant onder, HG van links naar rechts aan de achterkant boven: dezelfde richting.'),S('Dus.','Evenwijdig (ze liggen samen in vlak ABGH).')],
 a:'evenwijdig',f:[['snijden','Ze lopen dezelfde kant op en komen elkaar nooit tegen.'],['kruisen','Ze liggen samen in vlak ABGH en hebben dezelfde richting.']]},
{id:'h2_36b',o:'ru2',nr:'36b',q:'Gegeven is balk ABCD.EFGH. Snijden, kruisen of evenwijdig: $CE$ en $DF$?'+balk(6,3,4,{u:24,max:260}),
 denk:'CE en DF zijn allebei lichaamsdiagonalen.',
 st:[S('Lichaamsdiagonalen.','Alle lichaamsdiagonalen gaan door het midden van de balk.'),S('Dus.','Ze snijden elkaar in het midden.')],
 a:'snijden',f:[['kruisen','C, E, D en F liggen samen in één vlak (CDEF), en de diagonalen gaan allebei door het midden.'],['evenwijdig','Ze lopen niet dezelfde kant op.']]},
{id:'h2_36c',o:'ru2',nr:'36c',q:'Gegeven is balk ABCD.EFGH. Snijden, kruisen of evenwijdig: $BH$ en $EF$?'+balk(6,3,4,{u:24,max:260}),
 denk:'Zoek een vlak met B, H, E en F. Lukt dat niet?',
 st:[S('Gemeenschappelijk punt?','EF ligt helemaal bovenaan voor. BH begint onder (B) en eindigt boven achter (H). Ze raken elkaar nergens.'),S('Evenwijdig?','Nee, andere richting.'),S('Dus.','Kruisen.')],
 a:'kruisen',f:[['snijden','Er is geen punt dat op beide lijnen ligt, ook niet als je ze verlengt.'],['evenwijdig','BH loopt schuin door de balk, EF van links naar rechts.']]},
{id:'h2_36d',o:'ru2',nr:'36d',q:'Gegeven is balk ABCD.EFGH. Snijden, kruisen of evenwijdig: $CF$ en $AH$?'+balk(6,3,4,{u:24,max:260}),
 denk:'CF ligt in het rechter zijvlak BCGF, AH in het linker zijvlak ADHE. Die vlakken zijn evenwijdig.',
 st:[S('Rechter en linker zijvlak zijn evenwijdig.','Lijnen daarin kunnen elkaar dus nooit snijden.'),S('Zelfde richting?','CF loopt van achter-onder naar voor-boven, AH van voor-onder naar achter-boven: verschillende richting.'),S('Dus.','Kruisen.')],
 a:'kruisen',f:[['evenwijdig','Kijk goed: CF gaat naar voren omhoog, AH naar achteren omhoog. Evenwijdig zou CF met DE zijn.'],['snijden','Ze liggen in twee evenwijdige vlakken: ze kunnen elkaar niet raken.']]},
{id:'h2_42a',o:'ru2',nr:'42a',q:'Gegeven is piramide ABCD.T. Punt E ligt op ribbe CT en punt F ligt op ribbe BC. Snijden de lijnen $AE$ en $TF$ elkaar, of kruisen ze?',
 denk:'AE ligt in vlak ACT, TF ligt in vlak BCT. Die twee vlakken hebben alleen de lijn CT gemeen.',
 st:[S('Waar zou een snijpunt moeten liggen?','In beide vlakken, dus op lijn CT.'),S('Waar raken ze CT?','AE raakt CT in E, TF raakt CT in T. Dat zijn verschillende punten.'),S('Dus.','Geen snijpunt en niet evenwijdig: ze kruisen.')],
 a:'kruisen',f:[['snijden','Een snijpunt zou op CT moeten liggen, maar AE raakt CT in E en TF in T.'],['evenwijdig','AE en TF lopen niet in dezelfde richting.']]},
{id:'h2_42b',o:'ru2',nr:'42b',q:'Gegeven is piramide ABCD.T met F op ribbe BC. Snijden de lijnen $AF$ en $DC$ elkaar, of kruisen ze?',
 denk:'Liggen AF en DC in hetzelfde vlak?',
 st:[S('Hetzelfde vlak?','A, F, D en C liggen allemaal in het grondvlak ABCD.'),S('Evenwijdig?','Nee: AF loopt schuin naar F.'),S('Dus.','Ze snijden elkaar (buiten de piramide, als je ze verlengt).')],
 a:'snijden',f:[['kruisen','Ze liggen allebei in het grondvlak. Lijnen in hetzelfde vlak kruisen nooit.'],['evenwijdig','Evenwijdig aan DC is AB. AF loopt schuin.']]},
{id:'h2_p31',o:'ru2',nr:N,q:'Twee lijnen liggen niet in hetzelfde vlak. Wat weet je dan zeker?',
 denk:'Kijk naar de drie mogelijkheden.',st:[S('Niet in één vlak.','Dan snijden ze niet en zijn ze niet evenwijdig: ze kruisen.')],
 a:'Ze kruisen elkaar.',f:[['Ze snijden elkaar.','Snijden kan alleen als ze in hetzelfde vlak liggen.'],['Ze zijn evenwijdig.','Evenwijdige lijnen liggen altijd in één vlak.']],
 v:{q:'Wat betekent het dat twee lijnen elkaar kruisen?',a:'Ze liggen niet in hetzelfde vlak: ze snijden niet en zijn niet evenwijdig.',f:[['Ze snijden elkaar loodrecht.','Kruisen is niet hetzelfde als snijden. Kruisende lijnen raken elkaar nooit.'],['Ze lopen dezelfde kant op.','Dat is evenwijdig.']]}},

{id:'h2_37a',o:'ru3',nr:'37a',q:'Wat is het verschil tussen een grensvlak en een vlak?',
 denk:'Begrensd of onbegrensd?',st:[S('Grensvlak.','Begrensd door de ribben.'),S('Vlak.','Onbegrensd: loopt oneindig ver door.')],
 a:'Een grensvlak is begrensd (door ribben), een vlak is onbegrensd.',f:[['Een vlak is begrensd, een grensvlak loopt oneindig door.','Andersom: het woord grens zit in grensvlak.'],['Er is geen verschil.','Grensvlak ABCD stopt bij de ribben, vlak ABCD loopt oneindig door.']],
 v:{q:'Grensvlak ABCD en vlak ABCD: welke loopt oneindig ver door?',a:'vlak ABCD',f:[['grensvlak ABCD','Een grensvlak stopt bij de ribben AB, BC, CD en AD.'],['allebei','Alleen het vlak is onbegrensd.']]}},
{id:'h2_37b',o:'ru3',nr:'37b',t:'open',q:'In kubus ABCD.EFGH is $BCHE$ de doorsnede van vlak $BHE$ met de kubus. Leg uit waarom de vlakken $BHE$ en $BCHE$ hetzelfde vlak aangeven.'+kubD({},['B','C','H','E']),
 denk:'Ligt C in vlak BHE? Kijk naar BC en EH.',
 k:['Door drie punten (B, H, E) gaat precies één vlak.','BC is evenwijdig aan EH, dus B, C, H en E liggen in één vlak: C ligt ook in vlak BHE.','Het vlak BHE uitgebreid binnen de kubus is de doorsnede BCHE: het is hetzelfde vlak.'],
 vb:['Door de punten B, H en E gaat één vlak. Ribbe BC is evenwijdig aan ribbe EH, dus B, C, H en E liggen samen in één plat vlak. Punt C ligt dus ook in vlak BHE. Als je vlak BHE binnen de kubus zo ver mogelijk uitbreidt, krijg je de rechthoek BCHE. Het is dus hetzelfde vlak.']},
{id:'h2_38',o:'ru3',nr:'38',q:'Teken de doorsnede van vlak $GHK$ met kubus ABCD.EFGH. Punt K ligt op ribbe BC. Hoe ziet de doorsnede eruit?'+kubD({K:[4,0,3]},['G','H','K'],[['H','K',1,'#D93A33'],['G','K',0,'#D93A33']]),
 denk:'GH ligt in het bovenvlak. Het grondvlak is daaraan evenwijdig: de snijlijn daarin is evenwijdig aan GH en gaat door K.',
 st:[S('Snijlijn in het bovenvlak.','$GH$'),S('Grondvlak is evenwijdig aan het bovenvlak.','Teken door K een lijn evenwijdig aan GH (dus evenwijdig aan AB). Die komt uit op ribbe AD: punt L, met $AL = BK$.'),S('Verbinden.','GK ligt in vlak BCGF, HL in vlak ADHE.'),S('Doorsnede.','De rechthoek $GHLK$')],
 a:'een rechthoek $GHLK$, met L op ribbe AD zodat $KL$ evenwijdig is aan $AB$',
 f:[['de driehoek $GHK$','De randen van een doorsnede liggen in grensvlakken. HK gaat dwars door de kubus. In het grondvlak hoort nog een lijn door K, evenwijdig aan GH.'],['een rechthoek $GHCK$','C ligt niet in vlak GHK. De lijn door K in het grondvlak loopt evenwijdig aan GH, naar ribbe AD.']]},
{id:'h2_39',o:'ru3',nr:'39',q:'Je ziet twee snijlijnen van de doorsnede van vlak KLG met balk ABCD.EFGH: KL in het voorvlak (K op AE, L op BF) en LG in het rechter zijvlak. Hoe teken je de doorsnede af?'+kubD({K:[0,1.2,0],L:[4,2.7,0]},['K','L','G'],[['K','L',0,'#D93A33'],['L','G',0,'#D93A33']]),
 denk:'Het achtervlak DCGH is evenwijdig aan het voorvlak ABFE. Gebruik dat.',
 st:[S('Evenwijdige vlakken.','Voorvlak ABFE en achtervlak DCGH zijn evenwijdig.'),S('Snijlijn in het achtervlak.','Door G, evenwijdig aan KL. Hij komt uit op ribbe DH: punt M.'),S('Afmaken.','Verbind M met K: MK ligt in het linker zijvlak.'),S('Doorsnede.','Vierhoek $KLGM$ (een parallellogram).')],
 a:'Door G een lijn evenwijdig aan KL tekenen tot op ribbe DH (punt M), dan M met K verbinden: doorsnede KLGM',
 f:[['K met G verbinden: de doorsnede is driehoek KLG','KG gaat dwars door de balk, niet over een grensvlak. De randen van een doorsnede liggen altijd in grensvlakken.'],['Door G een lijn evenwijdig aan LG tekenen','Dat is dezelfde lijn. Gebruik het evenwijdige vlak: in het achtervlak loopt de snijlijn evenwijdig aan KL.']]},
{id:'h2_43',o:'ru3',nr:'43',q:'Je kunt een kubus zo doorsnijden dat de doorsnede een regelmatige zeshoek is. Door welke punten gaat zo’n doorsnede?',
 denk:'Een zeshoek heeft 6 hoekpunten, dus de doorsnede raakt 6 ribben. Alle zijden moeten even lang zijn.',
 st:[S('Zes ribben.','Het vlak moet 6 van de 12 ribben snijden.'),S('Even lange zijden.','Neem steeds het midden van de ribbe: dan zijn alle zes zijden even lang. Het vlak staat loodrecht op een lichaamsdiagonaal, precies in het midden.')],
 a:'door de middens van zes ribben (het vlak staat loodrecht op een lichaamsdiagonaal, door het midden van de kubus)',
 f:[['door vier hoekpunten van de kubus','Door hoekpunten krijg je een rechthoek of driehoek, geen zeshoek.'],['door de middens van de vier staande ribben','Dan is de doorsnede een vierkant, evenwijdig aan het grondvlak.']]},
{id:'h2_p32',o:'ru3',nr:N,q:'Waar liggen de randen van een doorsnede altijd?',
 denk:'Zie de uitleg over vlakken.',st:[S('Uitleg in het boek.','De randen van een doorsnede liggen altijd in grensvlakken van de ruimtefiguur.')],
 a:'in grensvlakken van de ruimtefiguur',f:[['dwars door de ruimtefiguur','Een doorsnede gaat wel dwars door de figuur, maar de randen liggen op de buitenkant: in de grensvlakken.'],['altijd op de ribben','De hoekpunten van de doorsnede liggen op ribben, maar de randen lopen over de grensvlakken.']]},

{id:'h2_44a',o:'ru4',nr:'44a',t:'open',q:'Bekijk de onmogelijke kubus (op de eerste bladzijde van H2 en bij de tekst Onmogelijke figuren). Leg uit wat er onmogelijk is aan deze kubus.',
 denk:'Volg één balk van de kubus. Ligt hij voor of achter de andere balken?',
 k:['Een balk van de achterkant loopt in de tekening vóór een balk van de voorkant langs (of andersom).','Elk stukje apart klopt, maar samen kan het in drie dimensies niet bestaan.'],
 vb:['Bij de onmogelijke kubus loopt een staande balk die aan de achterkant hoort, in de tekening vóór de liggende balk aan de voorkant langs. In het echt kan een balk niet tegelijk achter en voor liggen. Elk detail apart lijkt goed, maar het geheel kan in drie dimensies niet bestaan.']},
{id:'h2_r3a',o:'ru4',nr:'R3',q:'Hoeveel byte is een kilobyte?',denk:'kilo = 1000.',st:[S('kilo betekent 1000.','$1000$ byte')],
 a:'$1000$ byte',f:[['$100$ byte','kilo betekent 1000, zoals kilometer = 1000 meter.'],['$10$ byte','kilo betekent 1000.']]},
{id:'h2_r3b',o:'ru4',nr:'R3',q:'Hoeveel gigabyte is een megabyte?',denk:'mega = 1 000 000, giga = 1 000 000 000. Een megabyte is dus kleiner dan een gigabyte.',
 st:[S('1 gigabyte = 1000 megabyte.','Dus 1 megabyte = $1 : 1000 = 0,001$ gigabyte.')],
 a:'$0,001$ gigabyte',f:[['$1000$ gigabyte','Andersom: 1 gigabyte is 1000 megabyte. Een megabyte is kleiner, dus minder dan 1 gigabyte.'],['$0,01$ gigabyte','Delen door 1000, niet door 100.']]}
];

/* ---------- toevoegen aan wiskunde ---------- */
const i=V.SECS.findIndex(s=>s.id==='rf3');V.SECS.splice(i+1,0,...SECS);
V.Q.push(...Q);
Object.assign(V.SNAP,SNAP);
V.BEG.push(...BEG);
V.PN['2.2']='§2.2 Inhoud ruimtefiguren';
V.PN['2.3']='§2.3 Punten, lijnen en vlakken in de ruimte';
V.leer=['ac2','2.1','2.2','2.3',...V.leer.filter(p=>!['ac2','2.1','2.2','2.3'].includes(p))];
Object.assign(V.H2,{cil,kegel,bol,wrap,lab,G2:G});
})();
