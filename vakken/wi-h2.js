/* ============================================================
   Wiskunde H2 RUIMTEMEETKUNDE (14 dec 2026), voor de toets H2 + H7 van 8 feb 2027.
   Uit het boek (foto's van de ouder, deel 1 van 3):
   - Academie: Platonische lichamen (blz. 36-39), opdracht 1-7 (8 = onderzoeksopdracht, niet in de app).
   - §2.1 Ruimtefiguren (blz. 40-41), opdracht 9-15.
   Begrippen letterlijk uit de tekst van het boek. Tekeningen zijn zelf getekend (SVG), geen kopie van het boek.
   Laadt na vakken/wi.js ... wi-ot.js. Par 'ac2' en '2.1' komen vóór H3 in V.leer.
   ============================================================ */
(()=>{
const V=window.VAKDATA&&VAKDATA.wi;if(!V)return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.random()*a.length|0];
const S=(t,s)=>{if(s===undefined&&typeof t==='string'){const i=t.lastIndexOf('<br>');if(i>=0)return {t:t.slice(0,i),s:t.slice(i+4)}}return {t,s}}; /* één argument: laatste regel na <br> = uitkomst */
const C=(t,v,mc,s)=>({t,v,mc,s});
const nf=x=>String(+(+x).toFixed(2)).replace('.',',');

/* ---------- tekeningen (schuin projecteren zoals in het boek: 4 naar achteren = 2 naar rechts en 1 omhoog) ---------- */
function fig(o){
  const u=o.u||26,kx=o.k?o.k[0]:0.5,ky=o.k?o.k[1]:0.25,P={};
  Object.entries(o.pts).forEach(([n,[x,y,z]])=>P[n]=[x+z*kx,y+z*ky]);
  const xs=Object.values(P).map(p=>p[0]),ys=Object.values(P).map(p=>p[1]);
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  if(o.grid){x0=Math.floor(x0)-1;x1=Math.ceil(x1)+1;y0=Math.floor(y0)-1;y1=Math.ceil(y1)+1}
  const pad=o.lab===false&&!o.txt?8:24,W=(x1-x0)*u+2*pad,H=(y1-y0)*u+2*pad;
  const X=x=>+(pad+(x-x0)*u).toFixed(1),Y=y=>+(pad+(y1-y)*u).toFixed(1);
  let g='';
  if(o.grid){for(let x=x0;x<=x1;x++)g+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="currentColor" stroke-opacity=".15"/>`;
    for(let y=y0;y<=y1;y++)g+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="currentColor" stroke-opacity=".15"/>`}
  (o.faces||[]).forEach(f=>{g+=`<polygon points="${f.map(n=>X(P[n][0])+','+Y(P[n][1])).join(' ')}" fill="#FFB45E" fill-opacity=".28" stroke="none"/>`});
  o.edges.forEach(([a,b,dot,kl])=>{g+=`<line x1="${X(P[a][0])}" y1="${Y(P[a][1])}" x2="${X(P[b][0])}" y2="${Y(P[b][1])}" stroke="${kl||'currentColor'}" stroke-width="${kl?2.6:1.8}"${dot?' stroke-dasharray="3 4"':''} stroke-linecap="round"/>`});
  (o.txt||[]).forEach(([x,y,z,t,dx,dy])=>{const px=x+z*kx,py=y+z*ky;g+=`<text x="${(X(px)+(dx||0)).toFixed(1)}" y="${(Y(py)+(dy||0)+5).toFixed(1)}" text-anchor="middle" font-size="13" fill="#D93A33">${t}</text>`});
  if(o.lab!==false){const cx=xs.reduce((a,b)=>a+b,0)/xs.length,cy=ys.reduce((a,b)=>a+b,0)/ys.length;
    Object.entries(P).forEach(([n,[x,y]])=>{if(n.startsWith('_'))return;const dx=x-cx,dy=y-cy,l=Math.hypot(dx,dy)||1;
      g+=`<text x="${(X(x)+dx/l*13).toFixed(1)}" y="${(Y(y)-dy/l*13+5).toFixed(1)}" text-anchor="middle" font-style="italic" font-size="14" fill="currentColor">${n}</text>`})}
  return `<span class="h2f"><svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="max-width:${Math.min(W,o.max||320).toFixed(0)}px;width:100%" role="img" aria-label="${o.aria||'ruimtefiguur'}">${g}</svg></span>`}
/* balk ABCD.EFGH: w breed, h hoog, d diep. Verborgen ribben (bij D) gestippeld */
const BALK=(w,h,d)=>({A:[0,0,0],B:[w,0,0],C:[w,0,d],D:[0,0,d],E:[0,h,0],F:[w,h,0],G:[w,h,d],H:[0,h,d]});
const BALKR=[['A','B'],['B','C'],['C','D',1],['D','A',1],['E','F'],['F','G'],['G','H'],['H','E'],['A','E'],['B','F'],['C','G'],['D','H',1]];
const balk=(w,h,d,o={})=>fig(Object.assign({pts:BALK(w,h,d),edges:o.edges||BALKR},o));
/* tekening van opdracht 10: kubus met ribbe 4 op roosterpapier */
const K10=(o={})=>{const k=o.k||[0.5,0.25],pts=BALK(4,4,4);let e=o.edges||BALKR;
  let P=pts;if(o.half){e=[['E','A'],['A','B'],['B','C']];P={A:pts.A,B:pts.B,C:pts.C,E:pts.E}}
  return fig({pts:P,edges:e,grid:1,k,u:22,max:240,aria:'kubus op roosterpapier'})};
/* veelhoek met n zijden, verdeeld in driehoeken vanuit één hoekpunt */
function veelhoek(n,diag=true){const r=60,c=75,pt=i=>{const a=-Math.PI/2+i*2*Math.PI/n;return [+(c+r*Math.cos(a)).toFixed(1),+(c+8+r*Math.sin(a)).toFixed(1)]};
  const p=[...Array(n)].map((_,i)=>pt(i));let g=`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="#FFB45E" fill-opacity=".3" stroke="currentColor" stroke-width="1.8"/>`;
  if(diag)for(let i=2;i<n-1;i++)g+=`<line x1="${p[0][0]}" y1="${p[0][1]}" x2="${p[i][0]}" y2="${p[i][1]}" stroke="#D93A33" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  return `<span class="h2f"><svg viewBox="0 0 150 160" style="max-width:150px;width:100%" role="img" aria-label="${n}-hoek">${g}</svg></span>`}
/* figuren van opdracht 12 */
const pent=[...Array(5)].map((_,i)=>{const a=Math.PI/2+i*2*Math.PI/5+0.3;return [2+2*Math.cos(a),0,2+2*Math.sin(a)]});
const F12A=fig({pts:Object.assign({T:[2,5,2]},Object.fromEntries(pent.map((p,i)=>['_'+i,p]))),lab:false,k:[0.35,0.35],u:24,max:150,aria:'figuur A',
  edges:[...pent.map((_,i)=>['_'+i,'_'+((i+1)%5),[0,1].includes(i)?1:0]),...pent.map((_,i)=>['T','_'+i,i===1?1:0])]});
const hex=[...Array(6)].map((_,i)=>{const a=i*Math.PI/3;return [2+2*Math.cos(a),0,2+2*Math.sin(a)]});
const F12B=fig({pts:Object.fromEntries([...hex.map((p,i)=>['_b'+i,p]),...hex.map((p,i)=>['_t'+i,[p[0],1.6,p[2]]])]),lab:false,k:[0.35,0.35],u:24,max:170,aria:'figuur B',
  edges:[...hex.map((_,i)=>['_b'+i,'_b'+((i+1)%6),[1,2].includes(i)?1:0]),...hex.map((_,i)=>['_t'+i,'_t'+((i+1)%6)]),...hex.map((_,i)=>['_b'+i,'_t'+i,[2].includes(i)?1:0])]});
const F12C=`<svg viewBox="0 0 130 130" style="max-width:130px;width:100%" role="img" aria-label="figuur C"><circle cx="65" cy="65" r="55" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 65 A55 16 0 0 0 120 65" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 65 A55 16 0 0 1 120 65" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4"/></svg>`;
const F12=`<div class="row" style="gap:14px;align-items:flex-end;flex-wrap:wrap"><div style="text-align:center">${F12A}<br><i>A</i></div><div style="text-align:center">${F12B}<br><i>B</i></div><div style="text-align:center">${F12C}<br><i>C</i></div></div>`;
/* opdracht 14: links ligt een prisma op zijn zijkant, rechts niet */
const F14L=fig({pts:{G:[0,0,0],H:[3,0,0],L:[3,2.4,0],K:[0,4,0],J:[0,0,3],I:[3,0,3],M:[3,2.4,3],N:[0,4,3]},k:[0.45,0.45],u:24,max:190,aria:'figuur GHIJ.KLMN',
  edges:[['G','H'],['H','L'],['L','K'],['K','G'],['H','I'],['I','M'],['M','N'],['N','K'],['L','M'],['G','J',1],['J','I',1],['J','N',1]]});
const F14R=fig({pts:{O:[0,0,0],P:[3,0,0],Q:[3,0,3],R:[0,0,3],S:[0,3.6,0],T:[3,2.6,0],U:[3,3.6,3],V:[0,4.6,3]},k:[0.45,0.45],u:24,max:190,aria:'figuur OPQR.STUV',
  edges:[['O','P'],['P','T'],['T','S'],['S','O'],['P','Q'],['Q','U'],['U','V'],['V','S'],['T','U'],['O','R',1],['R','Q',1],['R','V',1]]});
const F14=`<div class="row" style="gap:18px;flex-wrap:wrap">${F14L}${F14R}</div>`;
const F9=balk(6,3,4,{u:28,max:300,aria:'balk ABCD.EFGH'});

/* ---------- onderdelen ---------- */
const SECS=[
 {id:'pl1',par:'ac2',nr:'A1',name:'Veelvlakken en de vijf platonische lichamen',c:'--c1',sub:'Grensvlak, regelmatig veelvlak, Plato en de elementen',
  rules:[
   ['De vlakken die een ruimtefiguur begrenzen, heten grensvlakken','Een kubus heeft 6 grensvlakken.',''],
   ['Ruimtefiguren waarvan de grensvlakken veelhoeken zijn, heten veelvlakken','De kubus en de balk zijn veelvlakken.','Een bol of een cilinder is geen veelvlak: die heeft een gebogen grensvlak.'],
   ['Ribben en hoekpunten','De lijnstukken waar de grensvlakken bijeenkomen, heten ribben. De punten waarin ribben elkaar snijden, heten hoekpunten.',''],
   ['Regelmatige veelhoek: alle zijden even lang en alle hoeken even groot','Een vierkant, een gelijkzijdige driehoek.',''],
   ['Regelmatig veelvlak: alle grensvlakken zijn gelijke regelmatige veelhoeken','Er zijn er maar vijf: de platonische lichamen (naar Plato, 427–347 v.Chr.).',''],
   ['De vijf, met het aantal grensvlakken in de naam','tetraëder (4 driehoeken), hexaëder of kubus (6 vierkanten), octaëder (8 driehoeken), dodecaëder (12 vijfhoeken), icosaëder (20 driehoeken)','Grieks: téttares = 4, héx = 6, októ = 8, dódeka = 12, eíkosi = 20.'],
   ['Plato: de vier elementen en het hemelgewelf','tetraëder = vuur (scherpe punten), octaëder = lucht, icosaëder = water (stompe hoeken), kubus = aarde (de stevigste), dodecaëder = hemelgewelf (het meest bolvormig)','']]},
 {id:'pl2',par:'ac2',nr:'A2',name:'Hoeken van een regelmatige veelhoek',c:'--c2',sub:'Verdelen in driehoeken',
  rules:[
   ['Verdeel de veelhoek in driehoeken vanuit één hoekpunt',veelhoek(5),'Een vijfhoek wordt 3 driehoeken.'],
   ['Een veelhoek met n hoeken geeft n − 2 driehoeken','zevenhoek: 7 − 2 = 5 driehoeken',''],
   ['Som van de hoeken = aantal driehoeken · 180°','vijfhoek: $3 · 180 = 540$°','De hoeken van één driehoek zijn samen 180°.'],
   ['Eén hoek van een regelmatige veelhoek = som : aantal hoeken','vijfhoek: $540 : 5 = 108$°','Alle hoeken zijn even groot, dus eerlijk verdelen.'],
   ['Handig om te kennen','driehoek 60°, vierkant 90°, vijfhoek 108°, zeshoek 120°','']]},
 {id:'pl3',par:'ac2',nr:'A3',name:'Waarom zijn er maar vijf?',c:'--c3',sub:'Hoeken in een hoekpunt samen kleiner dan 360°',
  rules:[
   ['In een hoekpunt komen altijd ten minste drie grensvlakken samen','Met twee vlakken krijg je geen hoekpunt van een ruimtefiguur.',''],
   ['De hoeken die in een hoekpunt samenkomen, zijn samen kleiner dan 360°','Is het 360°, dan liggen de vlakken plat. Meer dan 360°: dan steken ze naar buiten.',''],
   ['Driehoeken (60°): 3, 4 of 5 in een hoekpunt','$3 · 60 = 180$, $4 · 60 = 240$, $5 · 60 = 300$: tetraëder, octaëder, icosaëder','6 driehoeken: $6 · 60 = 360$, plat. Kan niet.'],
   ['Vierkanten (90°): alleen 3','$3 · 90 = 270$: kubus','4 vierkanten: 360°, plat.'],
   ['Vijfhoeken (108°): alleen 3','$3 · 108 = 324$: dodecaëder','4 vijfhoeken: 432°, te veel.'],
   ['Zeshoeken (120°) of meer: geen enkele','$3 · 120 = 360$: al plat','Daarom zijn er precies 5.']]},
 {id:'pl4',par:'ac2',nr:'A4',name:'Hoekpunten en ribben berekenen',c:'--c4',sub:'Niet tellen, maar rekenen',
  rules:[
   ['Stap 1: tel alle zijden van alle grensvlakken','tetraëder: 4 grensvlakken van 3 zijden: $4 · 3 = 12$',''],
   ['Stap 2: ribben = zijden : 2','Aan iedere ribbe grenzen twee grensvlakken: $12 : 2 = 6$','Elke ribbe heb je bij stap 1 dus twee keer geteld.'],
   ['Stap 3: hoekpunten = zijden : (aantal grensvlakken in één hoekpunt)','tetraëder: in elk hoekpunt komen 3 grensvlakken samen: $12 : 3 = 4$','Elk hoekpunt van een grensvlak tel je zo vaak als er vlakken samenkomen.'],
   ['Controle (regel van Euler): grensvlakken + hoekpunten − ribben = 2','tetraëder: $4 + 4 - 6 = 2$','Geen leerstof van het boek, wel een handige check.']]},
 {id:'rf1',par:'2.1',nr:'1',name:'Kubus en balk',c:'--c5',sub:'Grensvlak, ribbe, hoekpunt en diagonalen',
  rules:[
   ['Een meetkundige figuur in de ruimte heet een ruimtefiguur of een lichaam','',''],
   ['Balk: zes rechthoekige grensvlakken die loodrecht op elkaar staan','8 hoekpunten, 12 ribben','Een kubus is een balk waarin alle grensvlakken even grote vierkanten zijn.'],
   ['Namen met letters: balk ABCD.EFGH',F9,'ABCD is het grondvlak, EFGH het bovenvlak. E ligt boven A, F boven B, enzovoort.'],
   ['Grensvlakdiagonaal: een diagonaal van een grensvlak','In het plaatje: $BG$ in grensvlak BCGF.','Beide punten liggen in hetzelfde grensvlak.'],
   ['Lichaamsdiagonaal: lijnstuk tussen twee hoekpunten die niet in hetzelfde grensvlak liggen','$AG$, $BH$, $CE$ en $DF$','Een balk heeft er 4. Hij gaat dwars door de balk heen.']]},
 {id:'rf2',par:'2.1',nr:'2',name:'Ruimtefiguren tekenen',c:'--c6',sub:'Diepte, korter tekenen en stippellijnen',
  rules:[
   ['Ribben die naar achteren lopen, teken je schuin en korter','Een ribbe van 4 naar achteren: 2 naar rechts en 1 omhoog',K10({half:1})],
   ['Ribben die evenwijdig lopen aan het vlak van de tekening, teken je op ware lengte','De voorkant van de kubus is een echt vierkant.',''],
   ['Ribben die je niet kunt zien, teken je met een stippellijn','Bij balk ABCD.EFGH zijn dat de ribben bij D: $AD$, $DC$ en $DH$.',''],
   ['Ribben die in het echt evenwijdig zijn, teken je ook evenwijdig','$AD$, $BC$, $FG$ en $EH$ gaan alle vier 2 naar rechts en 1 omhoog.','']]},
 {id:'rf3',par:'2.1',nr:'3',name:'Piramide, kegel, prisma, cilinder en bol',c:'--c2',sub:'Wat hoort bij welke ruimtefiguur?',
  rules:[
   ['Piramide: veelhoekig grondvlak en drie of meer driehoekige grensvlakken die samenkomen in de top','Regelmatige vierzijdige piramide: grondvlak vierkant, opstaande ribben even lang, top recht boven het snijpunt van de diagonalen.','Het grondvlak hoeft niet de onderkant van de figuur te zijn.'],
   ['Kegel: een top en een cirkelvormig grondvlak','Twee grensvlakken, waarvan er één gebogen is.',''],
   ['Prisma: grondvlak en bovenvlak zijn evenwijdige gelijke veelhoeken','Een balk is ook een prisma. Een prisma kan ook op zijn zijkant liggen.','Een prisma heeft altijd een even aantal hoekpunten: twee keer de hoekpunten van het grondvlak.'],
   ['Cilinder: grondvlak en bovenvlak zijn evenwijdige gelijke cirkels','Drie grensvlakken, waarvan er één gebogen is.','Een cilinder is geen prisma: een cirkel is geen veelhoek.'],
   ['Bol: een middelpunt en één gebogen grensvlak','Alle punten liggen even ver van het middelpunt: de straal r. De diameter is 2 · r.','']]}
];

/* ---------- snap het ---------- */
const SNAP={
 pl1:[
  ['Waarom heet het een "veelvlak"?','"Veel" + "vlak": de figuur heeft veel platte vlakken. Net zoals een veelhoek veel hoeken heeft. Een bol heeft geen platte vlakken, dus dat is geen veelvlak.'],
  ['Waarom is een balk geen regelmatig veelvlak, maar een kubus wel?','Bij een regelmatig veelvlak zijn alle grensvlakken <b>gelijke regelmatige veelhoeken</b>. Een balk heeft rechthoeken, en een rechthoek heeft niet vier gelijke zijden. Een kubus heeft zes gelijke vierkanten: wel regelmatig.'],
  ['Hoe onthoud je de vijf namen?','Het eerste stuk is een Grieks getal: het aantal grensvlakken. tetra = 4, hexa = 6, octa = 8 (denk aan een octopus met 8 armen), dodeca = 12, icosa = 20. "-ëder" betekent vlak.']],
 pl2:[
  ['Waarom n − 2 driehoeken?','Je begint in één hoekpunt en trekt lijnen naar alle andere hoekpunten. Naar je twee buren hoeft dat niet: daar loopt al een zijde. Bij een vijfhoek trek je 2 lijnen en krijg je 3 driehoeken. Bij een zevenhoek: 4 lijnen, 5 driehoeken.'+veelhoek(7)],
  ['Waarom keer 180°?','De drie hoeken van elke driehoek zijn samen 180°. Alle driehoeken samen vullen precies de hoeken van de veelhoek. Dus de som is het aantal driehoeken keer 180°.']],
 pl3:[
  ['Waarom moet het kleiner zijn dan 360°?','Knip een hoekpunt open en leg hem plat (zoals de drie vijfhoeken in je boek). Er blijft een gat over: $360 - 324 = 36$°. Dat gat maakt dat je de vlakken omhoog kunt vouwen tot een punt. Zonder gat (precies 360°) blijft het plat, en bij meer dan 360° passen de vlakken niet meer.'],
  ['Waarom ten minste drie vlakken in een hoekpunt?','Twee vlakken die aan elkaar vastzitten vormen alleen een rug, zoals een open boek. Pas met drie vlakken krijg je een echte punt, zoals de hoek van een doos.']],
 pl4:[
  ['Waarom delen door 2 voor de ribben?','Elke ribbe is de grens tussen precies twee grensvlakken. Als je alle zijden van alle vlakken optelt, tel je elke ribbe dus twee keer.'],
  ['Waarom delen door het aantal vlakken in een hoekpunt?','In een hoekpunt van een kubus komen 3 vierkanten samen. Elk van die 3 vierkanten telt dat hoekpunt mee. $6 · 4 = 24$ hoeken van vierkanten, en steeds 3 vormen samen één hoekpunt: $24 : 3 = 8$.']],
 rf1:[
  ['Hoe weet ik waar E, F, G en H liggen?','Eerst het grondvlak ABCD, rondom. Dan het bovenvlak EFGH in dezelfde volgorde: E recht boven A, F boven B, G boven C, H boven D. De punt in ABCD.EFGH scheidt grondvlak en bovenvlak.'],
  ['Grensvlakdiagonaal of lichaamsdiagonaal: hoe zie ik dat?','Zoek een grensvlak waarin beide punten liggen. Lukt dat (zoals A en F, allebei in ABFE)? Dan is het een grensvlakdiagonaal. Lukt het niet (A en G)? Dan gaat de lijn dwars door de balk: een lichaamsdiagonaal. Let op: twee buren, zoals A en B, vormen een ribbe.']],
 rf2:[
  ['Waarom teken je de ribbe naar achteren korter?','Dingen die verder weg zijn, zie je kleiner. Door de ribbe naar achteren schuin en korter te tekenen, lijkt de tekening diepte te hebben, terwijl het papier plat is.'],
  ['Waarom stippellijnen?','Een doos is niet doorzichtig: de ribben aan de achterkant zie je niet. Met stippellijnen laat je zien dat ze er wel zijn, maar verborgen.']],
 rf3:[
  ['Wat is het verschil tussen prisma en piramide?','Een prisma is overal even dik: het bovenvlak is een kopie van het grondvlak. Een piramide loopt naar één punt: de top.'],
  ['Waarom is een cilinder geen prisma?','Bij een prisma zijn grondvlak en bovenvlak <b>veelhoeken</b>: figuren met rechte zijden. Een cirkel heeft geen rechte zijden. De cilinder lijkt wel op een prisma, maar heet anders.']]
};

/* ---------- begrippen (letterlijk uit het boek) ---------- */
const BEG=[
 ['grensvlak','De vlakken die een ruimtefiguur begrenzen, heten grensvlakken.','ac2'],
 ['veelvlak','Ruimtefiguren waarvan de grensvlakken veelhoeken zijn, heten veelvlakken.','ac2'],
 ['ribbe','De lijnstukken waar de grensvlakken bijeenkomen, heten ribben.','ac2'],
 ['hoekpunt','De punten waarin ribben elkaar snijden, heten hoekpunten.','ac2'],
 ['regelmatige veelhoek','Een veelhoek zoals een vierkant, waarvan alle zijden even lang zijn en alle hoeken even groot.','ac2'],
 ['regelmatig veelvlak','Een veelvlak zoals een kubus, waarvan alle grensvlakken gelijke regelmatige veelhoeken zijn.','ac2'],
 ['platonisch lichaam','De vijf soorten regelmatige veelvlakken, vernoemd naar Plato: tetraëder, hexaëder (kubus), octaëder, dodecaëder en icosaëder.','ac2'],
 ['ruimtefiguur (lichaam)','Een meetkundige figuur in de ruimte heet een ruimtefiguur of een lichaam.','2.1'],
 ['balk','Een ruimtefiguur met zes rechthoekige grensvlakken die loodrecht op elkaar staan.','2.1'],
 ['kubus','Een balk waarin alle grensvlakken even grote vierkanten zijn.','2.1'],
 ['grensvlakdiagonaal','Een diagonaal van een grensvlak.','2.1'],
 ['lichaamsdiagonaal','Een lijnstuk tussen twee hoekpunten die niet in hetzelfde grensvlak liggen.','2.1'],
 ['piramide','Een ruimtefiguur die bestaat uit een veelhoekig grondvlak en drie of meer driehoekige grensvlakken die samenkomen in de top.','2.1'],
 ['regelmatige vierzijdige piramide','Een piramide waarvan het grondvlak een vierkant is en de opstaande ribben even lang zijn; de top ligt precies boven het snijpunt van de diagonalen van het grondvlak.','2.1'],
 ['kegel','Een ruimtefiguur die net als een piramide een top heeft, maar een cirkelvormig grondvlak.','2.1'],
 ['prisma','Een ruimtefiguur waarvan het grondvlak en het bovenvlak evenwijdige gelijke veelhoeken zijn.','2.1'],
 ['cilinder','Een ruimtefiguur waarvan het grondvlak en het bovenvlak evenwijdige gelijke cirkels zijn.','2.1'],
 ['bol','Een ruimtefiguur met een middelpunt en één gebogen grensvlak. De punten op dit grensvlak liggen op dezelfde afstand van het middelpunt: de straal r.','2.1']
];

/* ---------- generatoren (een foute som komt terug met nieuwe getallen) ---------- */
const NAAM={3:'driehoek',4:'vierhoek',5:'vijfhoek',6:'zeshoek',7:'zevenhoek',8:'achthoek',9:'negenhoek',10:'tienhoek',12:'twaalfhoek'};
const G={
 hoek(){const n=pick([5,6,8,9,10,12]),s=(n-2)*180,h=s/n;
  return {q:`Bereken de grootte van een hoek van een regelmatige ${NAAM[n]}.`,a:`$${nf(h)}$°`,in:[{lab:'hoek',v:h}],
   st:[S(`Verdeel de ${NAAM[n]} vanuit één hoekpunt in driehoeken.<br>$${n} - 2 = ${n-2}$`),S('Alle hoeken samen.<br>$'+(n-2)+' · 180 = '+s+'$'),S(`Eerlijk verdelen over ${n} hoeken.<br>$${s} : ${n} = ${nf(h)}$`)]}},
 som(){const n=pick([6,7,8,9,10]),s=(n-2)*180;
  return {q:`Hoeveel graden zijn alle hoeken van een ${NAAM[n]} samen?`,a:`$${s}$°`,in:[{lab:'som',v:s}],
   st:[S('Aantal driehoeken.<br>$'+n+' - 2 = '+(n-2)+'$'),S('Keer 180.<br>$'+(n-2)+' · 180 = '+s+'$')]}},
 rib(){const L=pick([['tetraëder',4,3,3],['hexaëder',6,4,3],['octaëder',8,3,4],['dodecaëder',12,5,3],['icosaëder',20,3,5]]),[nm,v,z,k]=L,t=v*z;
  return {q:`Een ${nm} heeft ${v} grensvlakken. Elk grensvlak heeft ${z} zijden en in elk hoekpunt komen ${k} grensvlakken samen. Bereken het aantal ribben en het aantal hoekpunten.`,
   a:`${t/2} ribben en ${t/k} hoekpunten`,in:[{lab:'ribben',v:t/2},{lab:'hoekpunten',v:t/k}],
   st:[S('Alle zijden van alle grensvlakken.<br>$'+v+' · '+z+' = '+t+'$'),S('Elke ribbe hoort bij twee grensvlakken.<br>$'+t+' : 2 = '+t/2+'$'),S(`In elk hoekpunt komen ${k} grensvlakken samen.<br>$${t} : ${k} = ${t/k}$`)]}}
};

/* ---------- vragen ---------- */
const N='Extra';
const Q=[
/* ===== Academie: platonische lichamen ===== */
{id:'h2_1a',o:'pl1',nr:'1a',q:'Welke vijf platonische lichamen zijn er?',
 denk:'Platonische lichamen zijn regelmatige veelvlakken. Hun naam zegt hoeveel grensvlakken ze hebben.',
 st:[S('Kijk naar het aantal grensvlakken.','4, 6, 8, 12 en 20'),S('Zet het Griekse getal ervoor.','tetra (4), hexa (6), octa (8), dodeca (12), icosa (20)')],
 a:'tetraëder, hexaëder (kubus), octaëder, dodecaëder en icosaëder',
 f:[['tetraëder, kubus, balk, piramide en bol','Een balk heeft rechthoeken, geen gelijke regelmatige veelhoeken. Een bol heeft geen platte vlakken. Een piramide met vierkant grondvlak heeft niet allemaal gelijke vlakken.'],['tetraëder, hexaëder, octaëder, dodecaëder en prisma','Een prisma is meestal niet regelmatig. De vijfde is de icosaëder: twintig gelijkzijdige driehoeken.'],['driehoek, vierkant, vijfhoek, zeshoek en achthoek','Dat zijn veelhoeken (plat). Een platonisch lichaam is een ruimtefiguur.']],
 v:{q:'Noem de vijf regelmatige veelvlakken die Plato beschreef.'}},
{id:'h2_1b',o:'pl1',nr:'1b',q:'Waarom stelde de kubus volgens Plato het element aarde voor?',
 denk:'Zoek in de tekst "De elementen" wat er over de kubus staat.',
 st:[S('Plato koppelde de vormen aan wat ze "doen".','Scherpe punten = vuur, stompe hoeken = water.'),S('De kubus.','Van de vijf is de kubus de stevigste: hij staat vast en rolt niet.')],
 a:'Omdat de kubus de stevigste van de vijf is.',
 f:[['Omdat de kubus de meeste grensvlakken heeft.','De kubus heeft er 6, de icosaëder 20. Het ging om stevigheid.'],['Omdat de kubus scherpe punten heeft.','Scherpe punten hoorden bij vuur: de tetraëder.'],['Omdat de kubus het meest bolvormig is.','Dat was de dodecaëder, en die hoorde bij het hemelgewelf.']],
 v:{q:'Plato koppelde de kubus aan het element aarde. Wat was zijn reden?'}},
{id:'h2_1c',o:'pl1',nr:'1c',q:'Uit hoeveel grensvlakken bestaat een dodecaëder?',
 denk:'"dódeka" is Grieks voor ...',
 st:[S('Het Griekse woord.','dódeka = twaalf'),S('Grensvlakken.','$12$')],
 a:'$12$',in:[{lab:'grensvlakken',v:12}]},
{id:'h2_1d',o:'pl1',nr:'1d',q:'Waarom bracht Plato de dodecaëder in verband met het hemelgewelf?',
 denk:'Het hemelgewelf is de koepel van de lucht boven je. Welke vorm heeft dat?',
 st:[S('Vier lichamen waren al vergeven aan vuur, lucht, water en aarde.','Er bleef er één over: de dodecaëder.'),S('Vorm.','Het hemelgewelf ziet eruit als een (halve) bol. Van de vijf ziet de dodecaëder er het meest bolvormig uit.')],
 a:'Omdat de dodecaëder er het meest bolvormig uitzag.',
 f:[['Omdat de dodecaëder de stevigste is.','Dat was de kubus (aarde).'],['Omdat de dodecaëder uit driehoeken bestaat.','Een dodecaëder bestaat uit twaalf vijfhoeken.'],['Omdat de dodecaëder scherpe punten heeft.','Scherpe punten: dat was de tetraëder (vuur).']],
 v:{q:'Welk platonisch lichaam koppelde Plato aan het hemelgewelf, en waarom? Kies de goede reden voor de dodecaëder.'}},
{id:'h2_p1',o:'pl1',nr:N,q:'Welke figuur is een regelmatig veelvlak?',
 denk:'Regelmatig veelvlak: alle grensvlakken zijn gelijke regelmatige veelhoeken.',
 st:[S('Controleer elke figuur.','Zijn alle vlakken gelijk, en is elk vlak een regelmatige veelhoek (alle zijden even lang)?')],
 a:'een kubus',f:[['een balk van 2 bij 3 bij 4','Een balk heeft rechthoeken: niet alle zijden even lang.'],['een cilinder','Een cilinder heeft een gebogen grensvlak: het is niet eens een veelvlak.'],['een piramide met een vierkant grondvlak en vier driehoeken','Het grondvlak (vierkant) is anders dan de andere vlakken (driehoeken). Ze moeten allemaal gelijk zijn.']],
 v:{q:'Welke ruimtefiguur heeft alleen gelijke regelmatige veelhoeken als grensvlakken?'}},
{id:'h2_p2',o:'pl1',nr:N,q:'Een octaëder bestaat uit ...',
 denk:'"októ" is Grieks voor acht.',
 st:[S('Aantal grensvlakken.','októ = 8'),S('Vorm van de grensvlakken.','gelijkzijdige driehoeken')],
 a:'acht gelijkzijdige driehoeken',f:[['acht vierkanten','Bij vierkanten komen er maar 3 in een hoekpunt: dat geeft de kubus met 6 vlakken.'],['twaalf gelijkzijdige vijfhoeken','Dat is de dodecaëder.'],['twintig gelijkzijdige driehoeken','Dat is de icosaëder.']],
 v:{q:'Welke grensvlakken heeft een octaëder, en hoeveel?'}},
{id:'h2_p3',o:'pl1',nr:N,q:'Welk element hoorde volgens Plato bij de tetraëder?',
 denk:'De tetraëder heeft scherpe punten.',
 st:[S('Kenmerk.','De tetraëder heeft scherpe punten.'),S('Element.','Scherp als vlammen: vuur.')],
 a:'vuur',f:[['water','Water hoorde bij de icosaëder, vanwege de stompe hoeken.'],['aarde','Aarde hoorde bij de kubus, de stevigste.'],['lucht','Lucht hoorde bij de octaëder, die tussen vuur en water zit.']],
 v:{q:'De tetraëder heeft scherpe punten. Welk element koppelde Plato daarom aan de tetraëder?'}},
{id:'h2_2',o:'pl1',nr:'2',t:'open',q:'Volgens Plato zat de octaëder niet tussen de hexaëder en de dodecaëder in, maar tussen de tetraëder en de icosaëder. Geef aan de hand van het aantal grensvlakken dat in een hoekpunt samenkomt een mogelijke reden hiervoor.',
 denk:'Tel bij de tetraëder, de octaëder en de icosaëder hoeveel driehoeken er in één hoekpunt samenkomen.',
 k:['Alle drie bestaan uit gelijkzijdige driehoeken.','Tetraëder: 3 in een hoekpunt, octaëder: 4, icosaëder: 5.','De octaëder (4) zit daar precies tussenin, zoals lucht tussen vuur en water zit.'],
 vb:['De tetraëder, de octaëder en de icosaëder bestaan alle drie uit gelijkzijdige driehoeken. Bij de tetraëder komen er 3 driehoeken in een hoekpunt samen, bij de octaëder 4 en bij de icosaëder 5. De octaëder zit dus met 4 precies tussen de tetraëder (3) en de icosaëder (5) in, net zoals lucht volgens Plato tussen vuur en water zit.']},

{id:'h2_3a',o:'pl2',nr:'3a',q:'Laat zien dat je een regelmatige vijfhoek in drie driehoeken kunt verdelen. Welke tekening laat dat goed zien?',
 denk:'Kies één hoekpunt en trek lijnen naar de hoekpunten die geen buren zijn.',
 st:[S('Kies één hoekpunt.','Naar de twee buren loopt al een zijde.'),S('Trek de twee andere lijnen.','Je krijgt 3 driehoeken die samen de hele vijfhoek vullen.')],
 a:veelhoek(5),f:[[veelhoek(5,false),'Hier zijn nog geen lijnen getrokken. Trek vanuit één hoekpunt twee lijnen.'],
  [`<svg viewBox="0 0 150 160" style="max-width:150px;width:100%"><polygon points="75,8 132.1,49.5 110.3,116.5 39.7,116.5 17.9,49.5" fill="#FFB45E" fill-opacity=".3" stroke="currentColor" stroke-width="1.8"/><line x1="75" y1="8" x2="75" y2="116.5" stroke="#D93A33" stroke-width="1.6" stroke-dasharray="4 3"/></svg>`,'Eén lijn naar het midden van een zijde geeft twee vierhoeken, geen driehoeken.']]},
{id:'h2_3b',o:'pl2',nr:'3b',q:'Laat met een berekening zien dat de grootte van een hoek van een regelmatige vijfhoek $108$° is. Hoeveel graden zijn de hoeken van de vijfhoek samen?',
 denk:'De hoeken van een driehoek zijn samen 180°. De vijfhoek bestaat uit 3 driehoeken.',
 st:[S('Drie driehoeken van elk 180°.<br>$3 · 180 = 540$'),S('Alle vijf hoeken zijn even groot.<br>$540 : 5 = 108$')],
 a:'$540$°',in:[{lab:'som',v:540}]},
{id:'h2_4a',o:'pl2',nr:'4a',q:'Bereken de grootte van de hoeken van een regelmatige zevenhoek. Rond af op één decimaal.',
 denk:'Verdeel in driehoeken vanuit één hoekpunt: 7 − 2 driehoeken. Dan keer 180 en delen door 7.',
 st:[S('Aantal driehoeken.<br>$7 - 2 = 5$'),S('Alle hoeken samen.<br>$5 · 180 = 900$'),S('Eén hoek.<br>$900 : 7 ≈ 128,6$')],
 a:'$128,6$°',in:[{lab:'hoek',v:900/7}],v:()=>Object.assign({gen:1,f:[]},G.hoek())},
{id:'h2_p4',o:'pl2',nr:N,q:'Bereken de grootte van een hoek van een regelmatige zeshoek.',
 denk:'Zeshoek: 6 − 2 = 4 driehoeken.',
 st:[S('Aantal driehoeken.<br>$6 - 2 = 4$'),S('Alle hoeken samen.<br>$4 · 180 = 720$'),S('Eén hoek.<br>$720 : 6 = 120$')],
 a:'$120$°',in:[{lab:'hoek',v:120}],v:()=>Object.assign({gen:1,f:[]},G.hoek())},
{id:'h2_p5',o:'pl2',nr:N,q:'Bereken de grootte van een hoek van een regelmatige achthoek.',
 denk:'Achthoek: 8 − 2 = 6 driehoeken.',
 st:[S('Aantal driehoeken.<br>$8 - 2 = 6$'),S('Alle hoeken samen.<br>$6 · 180 = 1080$'),S('Eén hoek.<br>$1080 : 8 = 135$')],
 a:'$135$°',in:[{lab:'hoek',v:135}],v:()=>Object.assign({gen:1,f:[]},G.hoek())},
{id:'h2_p6',o:'pl2',nr:N,q:'Een leerling rekent de hoek van een regelmatige zeshoek zo uit: $6 · 180 : 6 = 180$°. Wat gaat er mis?',
 denk:'Hoeveel driehoeken krijg je als je een zeshoek vanuit één hoekpunt verdeelt?',
 st:[S('Tel de driehoeken.','Vanuit één hoekpunt: $6 - 2 = 4$ driehoeken, niet 6.'),S('Goed.','$4 · 180 = 720$ en $720 : 6 = 120$°')],
 a:'Een zeshoek geeft 4 driehoeken, niet 6. De hoek is $120$°.',
 f:[['Hij moest door 4 delen in plaats van door 6.','Delen door 6 klopt: er zijn 6 hoeken. Het aantal driehoeken is fout.'],['Er is niets mis: een hoek van een zeshoek is $180$°.','Een hoek van 180° is een gestrekte hoek: dan is er geen hoek. Een zeshoek heeft hoeken van 120°.'],['Hij moest keer 360 doen in plaats van keer 180.','De hoeken van een driehoek zijn samen 180°, niet 360°.']]},
{id:'h2_p7',o:'pl2',nr:N,q:'Hoeveel graden zijn alle hoeken van een achthoek samen?',
 denk:'Aantal driehoeken keer 180.',
 st:[S('Aantal driehoeken.<br>$8 - 2 = 6$'),S('Keer 180.<br>$6 · 180 = 1080$')],
 a:'$1080$°',in:[{lab:'som',v:1080}],v:()=>Object.assign({gen:1,f:[]},G.som())},

{id:'h2_4b',o:'pl3',nr:'4b',t:'open',q:'Beredeneer waarom er geen platonisch lichaam bestaat met een regelmatige zevenhoek als grensvlak.',
 denk:'Hoeveel grensvlakken komen er ten minste samen in een hoekpunt? Hoe groot zijn die hoeken samen?',
 k:['Een hoek van een regelmatige zevenhoek is ongeveer 128,6°.','In een hoekpunt komen ten minste 3 grensvlakken samen: $3 · 128,6 ≈ 385,7$°.','Dat is meer dan 360°, en de hoeken in een hoekpunt moeten samen kleiner zijn dan 360°.'],
 vb:['Een hoek van een regelmatige zevenhoek is $900 : 7 ≈ 128,6$°. In een hoekpunt komen ten minste drie grensvlakken samen. Dat is samen $3 · 128,6 ≈ 385,7$°. Dat is meer dan 360°, dus dan steken de vlakken naar buiten. De hoeken in een hoekpunt moeten samen kleiner zijn dan 360°. Daarom kan het niet.']},
{id:'h2_4c',o:'pl3',nr:'4c',t:'open',q:'Waarom bestaat er geen regelmatig veelvlak waarbij zes gelijkzijdige driehoeken samenkomen in een hoekpunt?',
 denk:'Hoe groot is een hoek van een gelijkzijdige driehoek? Reken uit hoeveel graden 6 van die hoeken samen zijn.',
 k:['Een hoek van een gelijkzijdige driehoek is 60°.','$6 · 60 = 360$°','Bij precies 360° liggen de driehoeken plat in hetzelfde vlak: geen hoekpunt. Het moet kleiner zijn dan 360°.'],
 vb:['Een hoek van een gelijkzijdige driehoek is 60°. Zes van die hoeken zijn samen $6 · 60 = 360$°. Dan liggen de zes driehoeken plat in hetzelfde vlak, zoals tegels op de vloer. Er ontstaat geen punt. De hoeken in een hoekpunt moeten samen kleiner zijn dan 360°.']},
{id:'h2_5',o:'pl3',nr:'5',t:'open',q:'Beredeneer waarom er niet meer dan vijf platonische lichamen zijn.',
 denk:'Ga alle regelmatige veelhoeken langs: driehoek (60°), vierkant (90°), vijfhoek (108°), zeshoek (120°). Hoeveel passen er in een hoekpunt, met samen minder dan 360°?',
 k:['In een hoekpunt komen ten minste 3 grensvlakken samen, en de hoeken zijn samen kleiner dan 360°.','Driehoeken (60°): 3, 4 of 5 kan (180°, 240°, 300°): drie lichamen.','Vierkanten (90°): alleen 3 (270°). Vijfhoeken (108°): alleen 3 (324°).','Zeshoeken: $3 · 120 = 360$°, al te veel. Grotere veelhoeken nog meer. Samen dus 3 + 1 + 1 = 5.'],
 vb:['In een hoekpunt komen ten minste drie grensvlakken samen en de hoeken zijn samen kleiner dan 360°. Met driehoeken van 60° kan dat met 3, 4 of 5 driehoeken (180°, 240° en 300°): de tetraëder, de octaëder en de icosaëder. Met vierkanten van 90° kan het alleen met 3 (270°): de kubus. Met vijfhoeken van 108° kan het alleen met 3 (324°): de dodecaëder. Bij zeshoeken is $3 · 120 = 360$° al te veel, en bij grotere veelhoeken nog meer. Er zijn dus maar 3 + 1 + 1 = 5 mogelijkheden.']},
{id:'h2_p8',o:'pl3',nr:N,q:'Kunnen er vier vierkanten samenkomen in een hoekpunt van een regelmatig veelvlak?',
 denk:'Een vierkant heeft hoeken van 90°. Reken uit hoeveel graden vier hoeken samen zijn.',
 st:[S('Vier hoeken van 90°.<br>$4 · 90 = 360$'),S('Vergelijk met 360°.','Precies 360°: de vierkanten liggen plat, zoals een tegelvloer.')],
 a:'Nee, want $4 · 90 = 360$°: dan liggen ze plat.',
 f:[['Ja, want $4 · 90 = 360$° en dat mag.','Het moet kleiner zijn dan 360°. Bij precies 360° liggen de vlakken plat.'],['Ja, dat is de kubus.','Bij de kubus komen er 3 vierkanten samen in een hoekpunt, niet 4.'],['Nee, want er moeten altijd driehoeken in een hoekpunt zitten.','De kubus heeft geen driehoeken. Het gaat om de som van de hoeken.']],
 v:{q:'Is er een regelmatig veelvlak waarbij in elk hoekpunt vier vierkanten samenkomen?'}},
{id:'h2_p9',o:'pl3',nr:N,q:'Kunnen er vier regelmatige vijfhoeken samenkomen in een hoekpunt?',
 denk:'Een hoek van een regelmatige vijfhoek is 108°.',
 st:[S('Vier hoeken van 108°.<br>$4 · 108 = 432$'),S('Vergelijk met 360°.','432° is meer dan 360°: de vlakken passen niet.')],
 a:'Nee, want $4 · 108 = 432$°: meer dan 360°.',
 f:[['Ja, want $4 · 108 = 432$° en dat is meer dan 360°.','Het moet juist kleiner zijn dan 360°.'],['Nee, want $4 · 108 = 360$°.','Reken na: $4 · 100 = 400$ en $4 · 8 = 32$, samen 432.'],['Ja, dat is de dodecaëder.','Bij de dodecaëder komen er 3 vijfhoeken samen: $3 · 108 = 324$°.']],
 v:{q:'Bestaat er een regelmatig veelvlak met vier vijfhoeken in elk hoekpunt?'}},
{id:'h2_p10',o:'pl3',nr:N,q:'Hoeveel gelijkzijdige driehoeken komen er samen in een hoekpunt van een icosaëder?',
 denk:'Driehoeken: 3 = tetraëder, 4 = octaëder, ...',
 st:[S('Mogelijk met driehoeken.','3, 4 of 5 (samen 180°, 240° of 300°)'),S('De icosaëder.','$5$')],
 a:'$5$',in:[{lab:'driehoeken',v:5}]},

{id:'h2_6t',o:'pl4',nr:'6',q:'Tetraëder: vul de rij van de tabel in. Een tetraëder heeft 4 driehoeken als grensvlak en in elk hoekpunt komen 3 grensvlakken samen.',
 denk:'Zijden: grensvlakken keer 3. Ribben: zijden gedeeld door 2. Hoekpunten: zijden gedeeld door 3.',
 st:[S('Zijden van alle grensvlakken.<br>$4 · 3 = 12$'),S('Ribben.<br>$12 : 2 = 6$'),S('Hoekpunten.<br>$12 : 3 = 4$')],
 a:'4 grensvlakken, 6 ribben, 4 hoekpunten',in:[{lab:'grensvlakken',v:4},{lab:'ribben',v:6},{lab:'hoekpunten',v:4}]},
{id:'h2_6h',o:'pl4',nr:'6',q:'Hexaëder (kubus): vul de rij van de tabel in. In elk hoekpunt komen 3 vierkanten samen.',
 denk:'6 vierkanten van 4 zijden. Ribben: delen door 2. Hoekpunten: delen door 3.',
 st:[S('Zijden van alle grensvlakken.<br>$6 · 4 = 24$'),S('Ribben.<br>$24 : 2 = 12$'),S('Hoekpunten.<br>$24 : 3 = 8$')],
 a:'6 grensvlakken, 12 ribben, 8 hoekpunten',in:[{lab:'grensvlakken',v:6},{lab:'ribben',v:12},{lab:'hoekpunten',v:8}]},
{id:'h2_6o',o:'pl4',nr:'6',q:'Octaëder: vul de rij van de tabel in. In elk hoekpunt komen 4 driehoeken samen.',
 denk:'8 driehoeken van 3 zijden. Hoekpunten: delen door 4, want er komen 4 vlakken samen.',
 st:[S('Zijden van alle grensvlakken.<br>$8 · 3 = 24$'),S('Ribben.<br>$24 : 2 = 12$'),S('Hoekpunten: er komen 4 grensvlakken samen.<br>$24 : 4 = 6$')],
 a:'8 grensvlakken, 12 ribben, 6 hoekpunten',in:[{lab:'grensvlakken',v:8},{lab:'ribben',v:12},{lab:'hoekpunten',v:6}]},
{id:'h2_6d',o:'pl4',nr:'6',q:'Dodecaëder: vul de rij van de tabel in. In elk hoekpunt komen 3 vijfhoeken samen.',
 denk:'12 vijfhoeken van 5 zijden.',
 st:[S('Zijden van alle grensvlakken.<br>$12 · 5 = 60$'),S('Ribben.<br>$60 : 2 = 30$'),S('Hoekpunten.<br>$60 : 3 = 20$')],
 a:'12 grensvlakken, 30 ribben, 20 hoekpunten',in:[{lab:'grensvlakken',v:12},{lab:'ribben',v:30},{lab:'hoekpunten',v:20}]},
{id:'h2_6i',o:'pl4',nr:'6',q:'Icosaëder: vul de rij van de tabel in. In elk hoekpunt komen 5 driehoeken samen.',
 denk:'20 driehoeken van 3 zijden. Hoekpunten: delen door 5.',
 st:[S('Zijden van alle grensvlakken.<br>$20 · 3 = 60$'),S('Ribben.<br>$60 : 2 = 30$'),S('Hoekpunten: er komen 5 grensvlakken samen.<br>$60 : 5 = 12$')],
 a:'20 grensvlakken, 30 ribben, 12 hoekpunten',in:[{lab:'grensvlakken',v:20},{lab:'ribben',v:30},{lab:'hoekpunten',v:12}]},
{id:'h2_7',o:'pl4',nr:'7',q:'De figuur in de linkerkolom van bladzijde 36 bestaat uit tachtig regelmatige driehoeken en twaalf regelmatige vijfhoeken. In elk hoekpunt komen 5 grensvlakken samen (4 driehoeken en 1 vijfhoek). Bereken het aantal ribben en hoekpunten van deze figuur.',
 denk:'Tel eerst alle zijden van alle grensvlakken: de driehoeken en de vijfhoeken apart, dan optellen.',
 st:[S('Zijden van de driehoeken.<br>$80 · 3 = 240$'),S('Zijden van de vijfhoeken.<br>$12 · 5 = 60$'),S('Alle zijden samen.<br>$240 + 60 = 300$'),S('Ribben.<br>$300 : 2 = 150$'),S('Hoekpunten: in elk hoekpunt komen 5 grensvlakken samen.<br>$300 : 5 = 60$'),S('Controle met Euler: grensvlakken + hoekpunten − ribben.','$92 + 60 - 150 = 2$ ✓')],
 a:'150 ribben en 60 hoekpunten',in:[{lab:'ribben',v:150},{lab:'hoekpunten',v:60}]},
{id:'h2_p11',o:'pl4',nr:N,q:'Een leerling berekent de ribben van een kubus zo: $6 · 4 = 24$ ribben. Wat gaat er mis?',
 denk:'Aan hoeveel grensvlakken grenst elke ribbe?',
 st:[S('Elke ribbe grenst aan twee grensvlakken.','Bij $6 · 4$ tel je elke ribbe dus twee keer.'),S('Goed.','$24 : 2 = 12$ ribben')],
 a:'Hij telt elke ribbe twee keer. Het zijn er $24 : 2 = 12$.',
 f:[['Hij moest delen door 3: het zijn er 8.','Delen door 3 geeft de hoekpunten (8). Voor de ribben deel je door 2.'],['Er gaat niets mis: een kubus heeft 24 ribben.','Tel maar na: 4 boven, 4 onder en 4 staande ribben: 12.'],['Hij moest $6 · 3$ doen.','Een vierkant heeft 4 zijden, dus $6 · 4$ klopt. Daarna nog delen door 2.']]},
{id:'h2_p12',o:'pl4',nr:N,q:'Een platonisch lichaam berekenen.',denk:'Zijden: grensvlakken keer zijden per vlak. Ribben: delen door 2. Hoekpunten: delen door het aantal vlakken in een hoekpunt.',
 ...G.rib(),v:()=>Object.assign({gen:1,f:[]},G.rib())},

/* ===== §2.1 Ruimtefiguren ===== */
{id:'h2_9a',o:'rf1',nr:'9a',q:'Hieronder zie je ruimtefiguur ABCD.EFGH.'+F9+'Wat voor soort ruimtefiguur is dit?',
 denk:'Kijk naar de grensvlakken: welke vorm hebben ze, en zijn ze allemaal even groot?',
 st:[S('Grensvlakken.','Zes rechthoeken die loodrecht op elkaar staan.'),S('Zijn het allemaal even grote vierkanten?','Nee: de voorkant is langer dan hij hoog is.')],
 a:'een balk',f:[['een kubus','Bij een kubus zijn alle grensvlakken even grote vierkanten. Hier is AB langer dan AE.'],['een piramide','Een piramide heeft een top waar driehoeken samenkomen.'],['een cilinder','Een cilinder heeft cirkels als grondvlak en bovenvlak.']]},
{id:'h2_9b',fu:{voor:"Tel niet in je hoofd: zet een stip bij elk hoekpunt dat je telt.",na:"Vorige keer schreef je 1, 4, 5 en daarna 6, 8, 2. Tel in drie rondes. <b>Grensvlakken:</b> onder, boven, voor, achter, links, rechts = $6$. <b>Hoekpunten:</b> de letters A tot en met H = $8$. <b>Ribben:</b> 4 in het grondvlak, 4 in het bovenvlak, 4 staand: $4 + 4 + 4 = 12$. Bij ribben vergeet je snel de staande ribben."},o:'rf1',nr:'9b',q:'Hoeveel grensvlakken, hoekpunten en ribben heeft balk ABCD.EFGH?'+F9,
 denk:'Tel de letters voor de hoekpunten. Ribben: 4 onder, 4 boven en 4 staand.',
 st:[S('Grensvlakken: onder, boven, voor, achter, links, rechts.<br>$6$'),S('Hoekpunten: A tot en met H.<br>$8$'),S('Ribben: 4 in het grondvlak, 4 in het bovenvlak, 4 staand.<br>$4 + 4 + 4 = 12$')],
 a:'6 grensvlakken, 8 hoekpunten, 12 ribben',in:[{lab:'grensvlakken',v:6},{lab:'hoekpunten',v:8},{lab:'ribben',v:12}]},
{id:'h2_9c',o:'rf1',nr:'9c',q:'Wat voor soort lijnstuk is $AF$ in balk ABCD.EFGH?'+F9,
 denk:'Liggen A en F samen in één grensvlak?',
 st:[S('Zoek een grensvlak met A en F.','Voorvlak ABFE: daar liggen ze allebei in.'),S('Zijn het buren?','Nee: A en F liggen schuin tegenover elkaar. Het is een diagonaal van dat grensvlak.')],
 a:'een grensvlakdiagonaal',f:[['een lichaamsdiagonaal','A en F liggen samen in grensvlak ABFE. Een lichaamsdiagonaal gaat dwars door de balk.'],['een ribbe','Een ribbe zit tussen twee naastgelegen hoekpunten, zoals AB of BF.']],
 v:{q:'Is $AF$ in balk ABCD.EFGH een ribbe, een grensvlakdiagonaal of een lichaamsdiagonaal?'+F9}},
{id:'h2_9d',fu:{voor:"Zoek het grensvlak waar D én E allebei in zitten.",na:"Een grensvlakdiagonaal ligt altijd in één grensvlak. Kijk welke grensvlakken D heeft (ABCD, DCGH, ADHE) en welke E heeft (EFGH, ABFE, ADHE). Het vlak dat in allebei voorkomt: $ADHE$."},o:'rf1',nr:'9d',q:'In welk grensvlak ligt grensvlakdiagonaal $DE$?'+F9,
 denk:'Welk grensvlak heeft zowel D als E als hoekpunt?',
 st:[S('E ligt boven A.','Dus E zit in de grensvlakken ABFE, EFGH en ADHE.'),S('Welke daarvan heeft ook D?','ADHE (het linker zijvlak).')],
 a:'$ADHE$',f:[['$ABFE$','D zit niet in het voorvlak ABFE.'],['$ABCD$','E zit niet in het grondvlak: E ligt boven A.'],['$DCGH$','E zit niet in het achtervlak DCGH.']],
 v:{q:'Grensvlakdiagonaal $DE$ ligt in één grensvlak van balk ABCD.EFGH. In welk?'+F9}},
{id:'h2_9e',o:'rf1',nr:'9e',q:'Welke lichaamsdiagonalen heeft balk ABCD.EFGH?'+F9,
 denk:'Begin bij A. Welk hoekpunt ligt niet in een grensvlak samen met A? Doe hetzelfde voor B, C en D.',
 st:[S('Vanaf A.','A ligt in ABCD, ABFE en ADHE. Het enige hoekpunt dat daar niet in zit: G. Dus $AG$.'),S('Net zo voor B, C en D.','$BH$, $CE$ en $DF$'),S('Samen.','4 lichaamsdiagonalen.')],
 a:'$AG$, $BH$, $CE$ en $DF$',f:[['$AF$, $BG$, $CH$ en $DE$','Dat zijn grensvlakdiagonalen: AF ligt bijvoorbeeld in ABFE.'],['$AC$, $BD$, $EG$ en $FH$','Dat zijn de diagonalen van grondvlak en bovenvlak: grensvlakdiagonalen.'],['$AG$ en $BH$','Er zijn er vier: ook $CE$ en $DF$.']],
 v:{q:'Noem alle lijnstukken in balk ABCD.EFGH die dwars door de balk lopen van hoekpunt naar hoekpunt.'+F9}},
{id:'h2_p13',o:'rf1',nr:N,q:'Wat voor soort lijnstuk is $BH$ in balk ABCD.EFGH?'+F9,
 denk:'Zoek een grensvlak waarin B en H allebei liggen.',
 st:[S('B ligt in ABCD, ABFE en BCGF.','H zit in geen van die drie.'),S('Dus.','B en H liggen niet in hetzelfde grensvlak: lichaamsdiagonaal.')],
 a:'een lichaamsdiagonaal',f:[['een grensvlakdiagonaal','Er is geen grensvlak met zowel B als H. De lijn gaat dwars door de balk.'],['een ribbe','B en H zijn geen buren.']],
 v:{q:'Is $BH$ in balk ABCD.EFGH een ribbe, een grensvlakdiagonaal of een lichaamsdiagonaal?'+F9}},
{id:'h2_p14',o:'rf1',nr:N,q:'Wat voor soort lijnstuk is $CG$ in balk ABCD.EFGH?'+F9,
 denk:'G ligt recht boven C.',
 st:[S('G ligt recht boven C.','Het zijn buren: C en G zijn de uiteinden van een staande ribbe.')],
 a:'een ribbe',f:[['een grensvlakdiagonaal','Een diagonaal gaat schuin over een grensvlak. CG is een rand van de balk.'],['een lichaamsdiagonaal','C en G liggen samen in BCGF en DCGH.']]},
{id:'h2_p15',o:'rf1',nr:N,q:'Hoeveel grensvlakdiagonalen heeft een balk?',
 denk:'Elk grensvlak is een rechthoek. Hoeveel diagonalen heeft een rechthoek?',
 st:[S('Diagonalen per rechthoek.','$2$'),S('Zes grensvlakken.<br>$6 · 2 = 12$')],
 a:'$12$',in:[{lab:'grensvlakdiagonalen',v:12}]},
{id:'h2_p16',o:'rf1',nr:N,q:'Wat is het verschil tussen een kubus en een balk?',
 denk:'Een kubus is een bijzondere balk.',
 st:[S('Balk.','Zes rechthoekige grensvlakken.'),S('Kubus.','Een balk waarin alle grensvlakken even grote vierkanten zijn.')],
 a:'Bij een kubus zijn alle grensvlakken even grote vierkanten; bij een balk zijn het rechthoeken.',
 f:[['Een kubus heeft meer hoekpunten dan een balk.','Allebei 8 hoekpunten.'],['Een balk heeft 6 grensvlakken en een kubus 8.','Allebei 6 grensvlakken.'],['Een kubus is geen balk.','Een kubus is juist een balk: een bijzondere, met allemaal gelijke vierkanten.']],
 v:{q:'Wanneer is een balk een kubus?'}},

{id:'h2_10a',o:'rf2',nr:'10a',t:'open',q:'Hieronder is een begin gemaakt met het tekenen van kubus ABCD.EFGH. Waarom is ribbe $BC$ korter getekend dan ribbe $AB$?'+K10({half:1}),
 denk:'Welke kant op loopt BC in het echt? Wat wil je met de tekening laten zien?',
 k:['$BC$ loopt in het echt recht naar achteren.','Ribben die naar achteren lopen teken je schuin en korter.','Zo maak je de illusie van diepte op het platte papier. In het echt zijn AB en BC even lang.'],
 vb:['In het echt zijn AB en BC even lang, want het is een kubus. Maar BC loopt recht naar achteren. Om op het platte papier diepte te laten zien, teken je ribben die naar achteren lopen schuin en korter.']},
{id:'h2_10b',o:'rf2',nr:'10b',q:'Neem de figuur over en maak de kubus af. Welke tekening lijkt op die van jou?'+K10({half:1}),
 denk:'Teken eerst het voorvlak ABFE als vierkant. Elke ribbe naar achteren: 2 naar rechts en 1 omhoog. Verborgen ribben (bij D) stippel je.',
 st:[S('Voorvlak.','F recht boven B, even hoog als E.'),S('Ribben naar achteren.','D, G en H liggen 2 rechts en 1 omhoog van A, F en E.'),S('Wat zie je niet?','De ribben bij D: $AD$, $DC$ en $DH$ worden stippellijnen.')],
 a:K10(),f:[[K10({edges:BALKR.map(e=>[e[0],e[1]])}),'De ribben bij D kun je niet zien. Teken $AD$, $DC$ en $DH$ met een stippellijn.'],
  [K10({k:[1,0.5]}),'Hier zijn de ribben naar achteren 4 naar rechts en 2 omhoog. Maar BC is al begonnen met 2 naar rechts en 1 omhoog: alle ribben naar achteren even lang (en kort).'],
  [fig({pts:BALK(4,4,4),edges:[['A','B'],['B','C'],['C','D',1],['D','A',1],['E','F'],['F','G'],['G','H'],['H','E'],['A','E'],['B','F'],['C','G'],['D','H',1]],grid:1,k:[0.5,-0.25],u:22,max:240}),'Hier gaan de ribben naar achteren 1 omlaag in plaats van omhoog. In het begin van de tekening gaat BC 1 omhoog.']]},
{id:'h2_11',o:'rf2',nr:'11',q:'Teken op roosterpapier een balk van $5$ cm bij $6$ cm bij $3$ cm. Hier is $5$ de breedte, $6$ de hoogte en $3$ de diepte. Welke tekening lijkt op die van jou?',
 denk:'Voorvlak: een echte rechthoek van 5 breed en 6 hoog. De diepte (3) teken je schuin en korter. Verborgen ribben gestippeld.',
 st:[S('Voorvlak op ware grootte.','5 hokjes breed, 6 hokjes hoog.'),S('Diepte schuin en korter.','3 naar achteren: bijvoorbeeld $1[[1|2]]$ naar rechts en $[[3|4]]$ omhoog (de helft).'),S('Stippellijnen.','De drie ribben bij het verborgen hoekpunt achter-onder-links.')],
 a:balk(5,6,3,{grid:1,u:18,max:220,lab:false}),
 f:[[balk(5,6,3,{grid:1,u:18,max:220,lab:false,edges:BALKR.map(e=>[e[0],e[1]])}),'De ribben die je niet kunt zien, teken je met een stippellijn.'],
  [balk(5,6,3,{grid:1,u:18,max:220,lab:false,k:[1,1]}),'De diepte is hier niet korter getekend: 3 naar rechts én 3 omhoog is een lange schuine lijn. Teken ribben naar achteren korter.'],
  [balk(6,5,3,{grid:1,u:18,max:220,lab:false}),'Hier is het voorvlak 6 breed en 5 hoog. De breedte is 5 en de hoogte 6.']]},
{id:'h2_p17',o:'rf2',nr:N,q:'Welke ribben van balk ABCD.EFGH teken je met een stippellijn?'+F9,
 denk:'Welk hoekpunt zit achter, onder en links verstopt?',
 st:[S('Verborgen hoekpunt.','D: achter, onder, links.'),S('Ribben vanuit D.','$AD$, $DC$ en $DH$')],
 a:'$AD$, $DC$ en $DH$',f:[['$AE$, $BF$ en $CG$','Die staande ribben zie je wel. Alleen DH is verborgen.'],['$EH$, $HG$ en $DH$','EH en HG liggen in het bovenvlak: die zie je.'],['$BC$, $CD$ en $CG$','C zie je rechts achter. Het verborgen hoekpunt is D.']],
 v:{q:'Hoekpunt D van balk ABCD.EFGH kun je niet zien. Welke drie ribben worden dus stippellijnen?'+F9}},
{id:'h2_p18',o:'rf2',nr:N,q:'Een ribbe van $4$ die in het echt recht naar achteren loopt, teken je op roosterpapier als ...',
 denk:'Kijk naar het voorbeeld in je boek.',
 st:[S('Naar achteren: schuin en korter.','2 naar rechts en 1 omhoog.')],
 a:'een schuin lijnstuk dat 2 naar rechts en 1 omhoog gaat',f:[['een lijnstuk van 4 naar rechts','Dan zie je geen diepte: het lijkt een ribbe aan de voorkant.'],['een lijnstuk van 4 omhoog','Omhoog zijn de staande ribben. Naar achteren teken je schuin.'],['een schuin lijnstuk dat 4 naar rechts en 4 omhoog gaat','Dat is veel te lang. Ribben naar achteren teken je korter.']],
 v:{q:'Hoe teken je op roosterpapier een ribbe van 4 die in het echt recht naar achteren loopt?'}},

{id:'h2_12a',o:'rf3',nr:'12',q:'Hieronder staan drie ruimtefiguren.'+F12+'Wat voor soort figuur is A, en hoeveel grensvlakken, hoekpunten en ribben heeft A? Eerst de soort:',
 denk:'Figuur A heeft een top en een vijfhoek als grondvlak.',
 st:[S('Top met driehoeken die samenkomen.','Een piramide.'),S('Grondvlak.','Een vijfhoek: een vijfzijdige piramide.')],
 a:'een (vijfzijdige) piramide',f:[['een kegel','Een kegel heeft een cirkel als grondvlak. A heeft een vijfhoek.'],['een prisma','Een prisma heeft een bovenvlak dat gelijk is aan het grondvlak. A loopt naar een punt.'],['een tetraëder','Een tetraëder heeft 4 driehoeken. A heeft een vijfhoek als grondvlak en 5 driehoeken.']]},
{id:'h2_12a2',fu:{voor:"Tel eerst het grondvlak, dan de zijkant, dan de top.",na:"Vorige keer schreef je 3, 3, 3. Een piramide met een n-hoek als grondvlak: <b>grensvlakken</b> = grondvlak + n driehoeken = $n + 1$; <b>hoekpunten</b> = n hoeken van het grondvlak + de top = $n + 1$; <b>ribben</b> = n in het grondvlak + n naar de top = $2n$. Vijfhoek: $6$, $6$ en $10$."},o:'rf3',nr:'12',q:'Figuur A is een piramide met een vijfhoek als grondvlak.'+F12A+'Hoeveel grensvlakken, hoekpunten en ribben heeft A?',
 denk:'Grondvlak + een driehoek per zijde van het grondvlak. Hoekpunten: die van het grondvlak plus de top.',
 st:[S('Grensvlakken: grondvlak + 5 driehoeken.<br>$1 + 5 = 6$'),S('Hoekpunten: 5 van het grondvlak + de top.<br>$5 + 1 = 6$'),S('Ribben: 5 in het grondvlak + 5 naar de top.<br>$5 + 5 = 10$')],
 a:'6 grensvlakken, 6 hoekpunten, 10 ribben',in:[{lab:'grensvlakken',v:6},{lab:'hoekpunten',v:6},{lab:'ribben',v:10}]},
{id:'h2_12b',o:'rf3',nr:'12',q:'Figuur B (zie de tekening) is een ruimtefiguur met een zeshoek als grondvlak en als bovenvlak.'+F12B+'Wat voor soort figuur is B?',
 denk:'Grondvlak en bovenvlak zijn evenwijdige gelijke veelhoeken.',
 st:[S('Grondvlak en bovenvlak.','Twee gelijke zeshoeken, evenwijdig.'),S('Soort.','Een prisma (zeszijdig prisma).')],
 a:'een (zeszijdig) prisma',f:[['een cilinder','Een cilinder heeft cirkels. B heeft zeshoeken met rechte zijden.'],['een piramide','Een piramide heeft een top. B heeft een bovenvlak.'],['een balk','Een balk heeft rechthoeken als grondvlak. B heeft zeshoeken.']]},
{id:'h2_12b2',fu:{voor:"Een prisma heeft een grondvlak, een bovenvlak en zijvlakken. Tel ze apart.",na:"Vorige keer schreef je 2, 2, 2 en 3, 3, 3. Een prisma met een n-hoek als grondvlak: <b>grensvlakken</b> = 2 (onder en boven) + n zijvlakken = $n + 2$; <b>hoekpunten</b> = n onder + n boven = $2n$; <b>ribben</b> = n onder + n boven + n staand = $3n$. Zeshoek: $8$, $12$ en $18$."},o:'rf3',nr:'12',q:'Figuur B is een prisma met een zeshoek als grondvlak.'+F12B+'Hoeveel grensvlakken, hoekpunten en ribben heeft B?',
 denk:'Grondvlak, bovenvlak en een rechthoek per zijde. Hoekpunten: 6 onder en 6 boven.',
 st:[S('Grensvlakken: grondvlak + bovenvlak + 6 zijvlakken.<br>$2 + 6 = 8$'),S('Hoekpunten: 6 onder en 6 boven.<br>$6 + 6 = 12$'),S('Ribben: 6 onder, 6 boven, 6 staand.<br>$6 + 6 + 6 = 18$')],
 a:'8 grensvlakken, 12 hoekpunten, 18 ribben',in:[{lab:'grensvlakken',v:8},{lab:'hoekpunten',v:12},{lab:'ribben',v:18}]},
{id:'h2_12c',fu:{voor:"Een bol heeft geen hoeken en geen randen.",na:"Vorige keer schreef je 2, 0, 2 en 3, 3, 3. Een bol is één gebogen vlak. Er is nergens een rand waar twee vlakken samenkomen, dus geen ribben, en ook geen punten. Antwoord: 1 grensvlak, 0 hoekpunten, 0 ribben."},o:'rf3',nr:'12',q:'Figuur C is een bol.'+F12C+'Hoeveel grensvlakken, hoekpunten en ribben heeft een bol?',
 denk:'Een bol heeft één gebogen grensvlak. Zijn er randen of punten?',
 st:[S('Grensvlakken: één gebogen grensvlak.<br>$1$'),S('Hoekpunten: geen.<br>$0$'),S('Ribben: geen.<br>$0$')],
 a:'1 grensvlak, 0 hoekpunten, 0 ribben',in:[{lab:'grensvlakken',v:1},{lab:'hoekpunten',v:0},{lab:'ribben',v:0}]},
{id:'h2_13',o:'rf3',nr:'13',t:'open',q:'Noem twee verschillen tussen een kegel en een piramide.',
 denk:'Kijk naar het grondvlak en naar de grensvlakken.',
 k:['Een kegel heeft een cirkelvormig grondvlak, een piramide een veelhoekig grondvlak.','Een kegel heeft twee grensvlakken (één gebogen); een piramide heeft alleen platte grensvlakken: het grondvlak en drie of meer driehoeken.'],
 vb:['Een kegel heeft een cirkel als grondvlak, een piramide een veelhoek. Een kegel heeft twee grensvlakken, waarvan er één gebogen is; een piramide heeft alleen platte grensvlakken, namelijk het grondvlak en drie of meer driehoeken die samenkomen in de top.']},
{id:'h2_14a',fu:{voor:"Het grondvlak hoeft niet onderaan te liggen. Draai de figuur in gedachten.",na:"Een prisma herken je aan <b>twee gelijke, evenwijdige veelhoeken</b>. Zoek ze op drie plekken: boven/onder, voor/achter, links/rechts. Hier zijn het GHLK en JIMN (voor en achter). Schrijf dan: Ja, want GHLK en JIMN zijn evenwijdige gelijke veelhoeken."},o:'rf3',nr:'14',q:'Leg uit of figuur GHIJ.KLMN (links) een prisma is.'+F14,
 denk:'Zoek twee grensvlakken die evenwijdig en gelijk zijn. Het grondvlak hoeft niet onderaan te liggen!',
 st:[S('Boven en onder.','KLMN ligt schuin: niet evenwijdig aan GHIJ.'),S('Voor en achter.','GHLK en JIMN zijn gelijk en evenwijdig.'),S('Conclusie.','Het is een prisma dat op zijn zijkant ligt, met GHLK als grondvlak.')],
 a:'Ja: grensvlak $GHLK$ en grensvlak $JIMN$ zijn evenwijdige gelijke veelhoeken.',
 f:[['Nee: het bovenvlak KLMN is niet evenwijdig aan het grondvlak GHIJ.','Het grondvlak hoeft niet de onderkant te zijn. GHLK en JIMN zijn wel evenwijdig en gelijk.'],['Nee: niet alle staande ribben zijn even lang.','Dat hoeft niet. Het gaat om twee evenwijdige gelijke veelhoeken.']]},
{id:'h2_14b',o:'rf3',nr:'14',q:'Leg uit of figuur OPQR.STUV (rechts) een prisma is.'+F14,
 denk:'Zoek twee grensvlakken die evenwijdig en gelijk zijn. Probeer boven/onder, voor/achter en links/rechts.',
 st:[S('Boven en onder.','STUV ligt schuin: niet evenwijdig aan OPQR.'),S('Voor en achter.','OPTS is lager dan RQUV: niet gelijk.'),S('Links en rechts.','OSVR is hoger dan PTUQ: niet gelijk.'),S('Conclusie.','Er zijn geen twee evenwijdige gelijke grensvlakken: geen prisma.')],
 a:'Nee: er zijn geen twee grensvlakken die evenwijdige gelijke veelhoeken zijn.',
 f:[['Ja: OPTS en RQUV zijn gelijk en evenwijdig.','Kijk naar de hoogtes: RV is langer dan OS. Het bovenvlak loopt in twee richtingen schuin.'],['Ja: het grondvlak OPQR is een rechthoek.','Een rechthoekig grondvlak is niet genoeg. Het bovenvlak moet er gelijk en evenwijdig aan zijn.']]},
{id:'h2_15a',fu:{voor:"Hoeveel hoekpunten liggen er onder, en hoeveel boven?",na:"Een prisma heeft onder en boven <b>dezelfde</b> veelhoek. Elk hoekpunt onder heeft een partner boven. Het aantal hoekpunten is dus altijd 2 keer iets: een even getal. 9 is oneven, dus onjuist."},o:'rf3',nr:'15A',q:'Juist of onjuist? Een prisma kan negen hoekpunten hebben.',
 denk:'Een prisma heeft een grondvlak en een bovenvlak met evenveel hoekpunten.',
 st:[S('Hoekpunten van een prisma.','Twee keer het aantal van het grondvlak: altijd een even getal.'),S('Negen is oneven.','Onjuist.')],
 a:'onjuist',f:[['juist','Een prisma heeft altijd een even aantal hoekpunten: 2 keer die van het grondvlak (bijvoorbeeld 6, 8, 10). Negen kan niet.']],
 v:{q:'Kan een prisma een oneven aantal hoekpunten hebben, zoals 9?',a:'nee',f:[['ja','Een prisma heeft altijd 2 keer de hoekpunten van het grondvlak: een even getal.']]}},
{id:'h2_15b',fu:{voor:"Kijk naar het grondvlak en het bovenvlak van een balk.",na:"Een prisma = grondvlak en bovenvlak zijn evenwijdige gelijke veelhoeken. Bij een balk zijn dat twee gelijke rechthoeken. Dus een balk is een prisma (met een vierhoek als grondvlak). Een kubus ook."},o:'rf3',nr:'15B',q:'Juist of onjuist? Een balk is een prisma.',
 denk:'Zijn grondvlak en bovenvlak van een balk evenwijdige gelijke veelhoeken?',
 st:[S('Grondvlak en bovenvlak van een balk.','Twee gelijke rechthoeken, evenwijdig. Een rechthoek is een veelhoek.'),S('Dus.','Juist.')],
 a:'juist',f:[['onjuist','Grondvlak en bovenvlak van een balk zijn evenwijdige gelijke rechthoeken. Dat zijn veelhoeken, dus een balk is een prisma.']],
 v:{q:'Hoort een balk bij de prisma\'s?',a:'ja',f:[['nee','Grondvlak en bovenvlak van een balk zijn evenwijdige gelijke rechthoeken: dus een prisma.']]}},
{id:'h2_15c',fu:{voor:"Wat is het kleinste grondvlak dat een prisma kan hebben?",na:"Het kleinste grondvlak is een driehoek. Dan heb je onder + boven + 3 zijvlakken: $2 + 3 = 5$ grensvlakken. Minder kan niet. Vier grensvlakken is een driezijdige piramide."},o:'rf3',nr:'15C',q:'Juist of onjuist? Een prisma kan vier grensvlakken hebben.',
 denk:'Wat is het kleinste grondvlak dat een veelhoek is?',
 st:[S('Kleinste veelhoek.','Een driehoek.'),S('Driezijdig prisma.','2 driehoeken + 3 zijvlakken = 5 grensvlakken. Minder kan niet.')],
 a:'onjuist',f:[['juist','Het kleinste prisma heeft een driehoek als grondvlak: $2 + 3 = 5$ grensvlakken. Met vier grensvlakken heb je een tetraëder: een piramide.']],
 v:{q:'Wat is het kleinste aantal grensvlakken van een prisma: 4 of 5?',a:'5',f:[['4','Het kleinste prisma heeft een driehoek als grondvlak: 2 driehoeken + 3 rechthoeken = 5.']]}},
{id:'h2_15d',o:'rf3',nr:'15D',q:'Juist of onjuist? Een cilinder is een prisma.',
 denk:'Bij een prisma zijn grondvlak en bovenvlak veelhoeken. Is een cirkel een veelhoek?',
 st:[S('Grondvlak van een cilinder.','Een cirkel.'),S('Een cirkel is geen veelhoek.','Onjuist.')],
 a:'onjuist',f:[['juist','Bij een prisma zijn grondvlak en bovenvlak veelhoeken (rechte zijden). Een cilinder heeft cirkels: geen prisma.']],
 v:{q:'Is een cilinder een bijzonder soort prisma?',a:'nee',f:[['ja','Een cirkel is geen veelhoek. Een prisma moet veelhoeken als grondvlak en bovenvlak hebben.']]}},
{id:'h2_p19',o:'rf3',nr:N,q:'Welke ruimtefiguur heeft drie grensvlakken, waarvan er één gebogen is?',
 denk:'Tel de grensvlakken van de kegel, cilinder en bol.',
 st:[S('Kegel: grondvlak + gebogen vlak.','2'),S('Cilinder: grondvlak + bovenvlak + gebogen vlak.','3'),S('Bol.','1')],
 a:'een cilinder',f:[['een kegel','Een kegel heeft twee grensvlakken: de cirkel en het gebogen vlak.'],['een bol','Een bol heeft één gebogen grensvlak.'],['een prisma','Een prisma heeft geen gebogen grensvlakken.']],
 v:{q:'Een ruimtefiguur heeft twee cirkels en één gebogen grensvlak. Welke is het?'}},
{id:'h2_p20',o:'rf3',nr:N,q:'De straal van een bol is $7$ cm. Hoe groot is de diameter?',
 denk:'De diameter is twee keer de straal.',
 st:[S('Diameter = 2 · straal.<br>$2 · 7 = 14$')],
 a:'$14$ cm',in:[{lab:'diameter',v:14}]},
{id:'h2_p21',o:'rf3',nr:N,q:'Een regelmatige vierzijdige piramide heeft ...',
 denk:'Regelmatig vierzijdig: het grondvlak is een vierkant.',
 st:[S('Grondvlak.','Een vierkant.'),S('Opstaande ribben.','Even lang; de top ligt precies boven het snijpunt van de diagonalen van het grondvlak.')],
 a:'een vierkant grondvlak en opstaande ribben die even lang zijn',f:[['vier vierkanten als grensvlak','De zijvlakken van een piramide zijn driehoeken.'],['een grondvlak met vier gelijke driehoeken','Het grondvlak is een vierkant; de vier driehoeken komen samen in de top.'],['een rechthoekig grondvlak en een top boven een hoekpunt','De top ligt precies boven het midden (snijpunt van de diagonalen) van een vierkant.']],
 v:{q:'Wat is bijzonder aan een regelmatige vierzijdige piramide?'}},
{id:'h2_p22',o:'rf3',nr:N,q:'Een prisma heeft een achthoek als grondvlak. Hoeveel grensvlakken, hoekpunten en ribben heeft het?',
 denk:'Zelfde manier als het zeszijdig prisma (opdracht 12B).',
 st:[S('Grensvlakken: 2 achthoeken + 8 zijvlakken.<br>$2 + 8 = 10$'),S('Hoekpunten: 8 onder en 8 boven.<br>$8 + 8 = 16$'),S('Ribben: 8 onder, 8 boven, 8 staand.<br>$8 · 3 = 24$')],
 a:'10 grensvlakken, 16 hoekpunten, 24 ribben',in:[{lab:'grensvlakken',v:10},{lab:'hoekpunten',v:16},{lab:'ribben',v:24}]}
];
/* h2_p12 kreeg getallen bij het laden; nr en q gelijk houden */

/* ---------- toevoegen aan wiskunde ---------- */
const i=V.SECS.findIndex(s=>s.par!=='rr');V.SECS.splice(i<0?V.SECS.length:i,0,...SECS);
V.Q.push(...Q);
Object.assign(V.SNAP,SNAP);
V.BEG=[...(V.BEG||[]),...BEG];
V.PN.ac2='Academie: Platonische lichamen';
V.PN['2.1']='§2.1 Ruimtefiguren';
V.leer=['ac2','2.1',...(V.leer||[]).filter(p=>p!=='ac2'&&p!=='2.1')];
V.kop='H2 Ruimtemeetkunde · H3 Verbanden';
/* H2 staat nog niet helemaal in de app (en H7 nog niet): paragraaftoetsen maken de toetsvoorbereiding nog niet korter */
V.volledig=false;
V.H2={fig,BALK,BALKR,balk,veelhoek};
})();
