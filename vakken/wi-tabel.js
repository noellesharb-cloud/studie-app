/* ============================================================
   Wiskunde: OEFENBLOK TABELLEN EN SNIJPUNTEN (24 nov 2026)
   Aanleiding: bij de oefentoets maakt ze eerst een fout in de tabel en ziet dat pas aan de grafiek.
   Op de oefenopdracht H3.5 (y = −√(−x + 1) − 1) kwam het startpunt op x = −1 in plaats van x = 1:
   bij −x met x = −1 verdween één minteken. Bij snijpunten gaf de app vaak al hoe vaak de grafiek snijdt.
   Hier:
   - T1 Min x invullen: −x met een negatief getal, startpunt, (−3)² en −3².
   - T2 Slimme x-waarden: waar begint de tabel, wat zet je in het midden, welke x mag niet.
   - T3 Tabel invullen: elk vakje apart nagekeken. Een typische minfout krijgt een eigen uitleg (fx in de vakjes).
   - T4 Tabel controleren: vind de fout vóór je tekent (gelijke stappen, symmetrie, mintekens).
   - T5 Snijpunten: eerst ZELF kiezen hoe vaak (0, 1 of 2), pas daarna de coördinaten (eigen vraagsoort 'snij').
   Alles typen, geen keuzes (behalve 0/1/2 bij snijpunten, dat is juist de vraag). Elke som die fout gaat, komt terug met nieuwe getallen.
   Laadt na vakken/wi.js. Par 'tg' staat vooraan in V.leer: het dagplan kiest dit blok tot de paragraaftoets een 7 is.
   ============================================================ */
(()=>{
const V=window.VAKDATA&&VAKDATA.wi;if(!V)return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.random()*a.length|0];
const S=(t,s)=>({t,s});
const P=x=>x<0?`(${nf(x)})`:nf(x);                       /* negatief getal tussen haakjes */
const nf=x=>String(+(+x).toFixed(4)).replace('.',',');
const co=(a,v)=>a===1?v:a===-1?'-'+v:a+v;
const pl=b=>b===0?'':b<0?` - ${nf(-b)}`:` + ${nf(b)}`;
const xl=x=>'x = '+(x<0?'−'+(-x):x);
const MIN=x=>x<0?'−'+nf(-x):nf(x);
const tbl=(xs,ys)=>`<div class="tw"><table class="tb"><tr><th><i>x</i></th>${xs.map(v=>`<td>${MIN(v)}</td>`).join('')}</tr><tr><th><i>y</i></th>${ys.map(v=>`<td>${typeof v==='number'?MIN(v):v}</td>`).join('')}</tr></table></div>`;
const sq=n=>Number.isInteger(Math.sqrt(n));
const gen=f=>()=>Object.assign({gen:1,f:[]},f());
/* doosje (10 dec 2026): elke x wordt een leeg doosje, het getal gaat er mét teken in */
const MD=(t='')=>`<span style="white-space:nowrap">−${DZ(t)}</span>`;
const DZ=(t='')=>`<span style="display:inline-block;min-width:1.5em;height:1.25em;line-height:1.25em;padding:0 3px;border:2px solid currentColor;border-radius:5px;text-align:center;vertical-align:-4px;font-weight:700">${t||'&nbsp;'}</span>`;

/* ---------- onderdelen ---------- */
const SECS=[
 {id:'tg1',par:'tg',nr:'T1',name:'Min x invullen',c:'--c3',sub:'Waar het bij jou misging: −x met een negatief getal',
  rules:[
   [`Het doosje: maak van elke x een leeg doosje`,`$y = -x + 3$ wordt y = ${MD()} + 3`,'Zet het getal er mét zijn teken in: bij $x = -2$ staat er '+MD('−2')+' + 3. Een min vóór het doosje betekent: het tegenovergestelde van wat erin zit. Dus $2 + 3 = 5$.'],
   ['$-x$ betekent: het tegenovergestelde van x','$x = -1$: $-x = -(-1) = 1$','Er staan dan twee mintekens. Min keer min is plus.'],
   ['Vul altijd in mét haakjes','$-x + 1$ met $x = -3$: $-(-3) + 1 = 3 + 1 = 4$','Zonder haakjes schrijf je $-3 + 1$ en dan verdwijnt een minteken.'],
   ['Startpunt van een wortelgrafiek: wat onder de wortel staat is 0',`$y = -√{-x + 1} - 1$: onder de wortel staat ${MD()} + 1. Welk getal moet in het doosje om 0 te krijgen?`,'Je zoekt iets wat samen met $+ 1$ nul is: dat is $-1$. Dus $-x$ moet $-1$ zijn. Het tegenovergestelde van x is $-1$, dus $x = 1$. Startpunt $(1, -1)$.'],
   ['Controleer je startpunt: zet x in het doosje, niet $-x$',`$x = 1$: ${MD('1')} + 1 = $-1 + 1 = 0$ ✓`,'In het doosje komt x, en dat is $1$, een positief getal. Dan staat er maar één minteken: $-(1) = -1$. Min min is plus geldt alleen als het getal in het doosje zelf negatief is. Zet je er $-1$ in, dan reken je met $x = -1$: '+MD('−1')+' + 1 $= 1 + 1 = 2$. Dat is fout.'],
   ['$(-3)^2 = 9$ maar $-3^2 = -9$','$-x^2$ met $x = -3$: $-(-3)^2 = -9$','Eerst het kwadraat, dan het minteken ervoor.']]},
 {id:'tg2',par:'tg',nr:'T2',name:'Slimme x-waarden kiezen',c:'--c4',sub:'Zoals bij Teken de grafiek: met welke x begin je je tabel?',
  rules:[
   [`Terugrekenen: welk getal moet in het doosje?`,`$(x + 8) = 0$: ${DZ('?')} + 8 = 0, dus in het doosje $-8$`,'Bij $-x = -7$: het tegenovergestelde van x is $-7$, dus $x = 7$. Delen door $-1$ is niet nodig. Controleer altijd door je antwoord terug in te vullen.'],
   ['Lijn: kies een paar x-waarden rond 0','$y = -2x + 3$: $x = -2, -1, 0, 1, 2$',''],
   ['Parabool: zet de top in het midden','$y = (x - 3)^2 - 4$: top bij $x = 3$, dus $x = 1, 2, 3, 4, 5$','Bij $y = a(x - m)(x - n)$ ligt de top midden tussen m en n. Let op het teken: $(x + 8)$ hoort bij $x = -8$.'],
   ['Wortel: begin bij het startpunt en kies x zo dat onder de wortel 0, 1, 4 of 9 staat','$y = -√{-x + 1} - 1$: $x = 1, 0, -3, -8$','Dan krijg je hele getallen, geen kommagetallen. Dat werkt bij elke wortelsom: 0, 1, 4, 9, 16, 25 zijn kwadraten ($√{9} = 3$). Het moet niet, het is handig: elke andere x mag ook, als er maar 0 of meer onder de wortel staat. Dan krijg je kommagetallen, zoals $√{2} ≈ 1,4$. Geeft de toets zelf de x-waarden in de tabel? Dan gebruik je die, ook als er kommagetallen uitkomen.'],
   ['Wortel met $-x$: de grafiek gaat naar links','$-x + 1$ is alleen 0 of meer bij $x ≤ 1$','$x = 3$ kan niet: $-3 + 1 = -2$ en $√{-2}$ bestaat niet.'],
   ['Hyperbool: de x die de noemer 0 maakt, mag niet','$y = [[6|x - 2]]$: $x = 2$ mag niet','Kies x-waarden aan beide kanten van die x.']]},
 {id:'tg3',par:'tg',nr:'T3',name:'Tabel invullen',c:'--c2',sub:'Elk vakje apart nagekeken',
  rules:[
   ['Eerst: welke grafiek wordt het? Kijk waar de x staat','Gewoon → lijn. Kwadraat of $(x - m)(x - n)$ → parabool. Onder de wortel → wortelgrafiek. Onder de breukstreep → hyperbool.','Dan weet je welk patroon je tabel moet hebben. Een hyperbool springt bij de asymptoot: dat is goed.'],
   [`Meer x'en in één formule? Ze zijn allemaal hetzelfde getal`,`$y = x^2 - 2x - 3$ wordt y = ${DZ()}² − 2 · ${DZ()} − 3`,'Bij $x = -1$ komt in elk doosje $(-1)$: $(-1)^2 - 2 · (-1) - 3 = 1 + 2 - 3 = 0$. Het getal staat boven in de kolom van je tabel: er is niets onbekend.'],
   ['Schrijf bij elke x de invulling op, met haakjes','$y = x^2 - 2x$, $x = -2$: $(-2)^2 - 2 · (-2) = 4 + 4 = 8$',''],
   ['Reken in de goede volgorde','Haakjes, machten en wortels, keer en delen, plus en min',''],
   ['Bij een negatieve x: tel de mintekens','$-2 · (-3) = 6$ en $6 : (-2) = -3$','']]},
 {id:'tg4',par:'tg',nr:'T4',name:'Tabel controleren vóór je tekent',c:'--c5',sub:'Dan hoef je niet te twijfelen bij de grafiek',
  rules:[
   ['Lijn: y verandert steeds met hetzelfde getal','y: 7, 5, 3, 1 is steeds $-2$ ✓','Wijkt één stap af? Dan zit daar de fout.'],
   ['Parabool: de tabel is symmetrisch rond de top','x: 1, 2, 3, 4, 5 met top bij 3: y van 2 en 4 is gelijk, y van 1 en 5 ook',''],
   ['Hyperbool $y = [[k|x]]$: bij $-x$ hoort precies de tegengestelde y','$[[6|2]] = 3$ en $[[6|-2]] = -3$',''],
   ['Wortel: de stappen worden steeds kleiner','',''],
   ['Klopt iets niet? Reken dat ene vakje opnieuw uit, met haakjes','','Kijk eerst naar de vakjes met een negatieve x.']]},
 {id:'tg5',par:'tg',nr:'T5',name:'Snijpunten: zelf bepalen hoe vaak',c:'--c1',sub:'Eerst hoe vaak, dan waar',
  rules:[
   [`Het afdektrucje: welk getal moet in het doosje?`,`$[[6|x]] + 2 = 0$: ${DZ()} + 2 = 0, dus $[[6|x]] = -2$, dus $6 : $${DZ()}$ = -2$ en $x = -3$`,'Dek steeds het stuk met de x af. Kan het getal in het doosje niet (wortel negatief, kwadraat negatief, breuk 0)? Dan 0 keer. Een kwadraat dat 9 moet zijn: 3 én −3, dus 2 keer.'],
   ['Snijpunt met de x-as: daar is $y = 0$','Los op: formule $= 0$',''],
   ['Snijpunt met de y-as: daar is $x = 0$','Vul $x = 0$ in','Mag je $x = 0$ niet invullen (wortel, hyperbool)? Dan geen snijpunt met de y-as.'],
   ['Lijn: snijdt de x-as 1 keer. Een horizontale lijn $y = 3$: 0 keer','',''],
   ['Parabool: bereken de top. Dal met top onder de x-as: 2 keer. Top op de x-as: 1 keer. Top erboven: 0 keer','Bij een berg andersom',''],
   ['Snijpuntvorm $a(x - m)(x - n)$: snijpunten bij $x = m$ en $x = n$','$y = 2(x - 7)(x + 8)$: $x = 7$ en $x = -8$','$(x + 8) = 0$ bij $x = -8$. Het teken draait om.'],
   ['Wortel $y = √{…} + q$: een wortel is nooit negatief','$q > 0$: nooit 0, dus 0 keer. $q < 0$: 1 keer',''],
   ['Hyperbool $y = [[k|x]] + c$: $c = 0$ geeft 0 keer, anders 1 keer','','']]},
 {id:'tg6',par:'tg',nr:'T6',name:'Afdektrucje: snijpunten met de x-as',c:'--c4',sub:'Hoe vaak en waar? Vinger op het stuk met de x',
  rules:[
   ['1. Op de x-as is $y = 0$','Schrijf de formule op met $= 0$ erachter: $[[6|x]] + 2 = 0$','De x-as is de liggende lijn op hoogte 0. Elk punt daarop heeft $y = 0$.'],
   [`2. Leg je vinger op het stuk met de x`,`Er staat nog: ${DZ()} + 2 = 0`,'Welk getal plus 2 is 0? Probeer: $2 + 2 = 4$ ✗, $0 + 2 = 2$ ✗, $-2 + 2 = 0$ ✓. Dus $[[6|x]] = -2$.'],
   [`3. Doe het nog een keer, tot x alleen staat`,`$6 : $${DZ()}$ = -2$`,'Eerst zonder minteken: $6 : 3 = 2$. Je wilt $-2$, dus $x = -3$.'],
   ['4. Controleer door in te vullen','$6 : (-3) + 2 = -2 + 2 = 0$ ✓',''],
   ['5. Tel hoeveel getallen je vond','Eén getal: 1 keer, het punt $(-3, 0)$','Op de x-as is y altijd 0, dus het punt is (x, 0).'],
   ['Stap 3 is per soort anders: maak de laatste bewerking ongedaan',`<b>Breuk</b> $6 : $${DZ()}$ = -2$: deel 6 door de uitkomst, $6 : (-2) = -3$.<br><b>Wortel</b> √${DZ()} $= 3$: uitkomst keer zichzelf, $3 · 3 = 9$.<br><b>Kwadraat</b> ${DZ()}$^2 = 9$: $3$ én $-3$. Bij ${DZ()}$^2 = 0$ alleen $0$.`,'0 keer: een breuk die 0 moet zijn, een wortel die negatief moet zijn, een kwadraat dat negatief moet zijn.'],
   ['Snijpunt met de y-as? Dan juist het doosje vooruit','Vul $x = 0$ in, zoals bij een tabel: $y = -√{-0 + 1} - 1 = -1 - 1 = -2$','Het minteken vóór de wortel blijft staan.'],
   ['Geen getal te vinden: 0 keer','$[[6|x]] = 0$ kan niet: 6 koekjes verdelen, iedereen krijgt iets, nooit 0','Ook nooit: een wortel die negatief moet zijn, of een kwadraat dat negatief moet zijn.'],
   ['Twee getallen bij een kwadraat: 2 keer','$(x - 1)^2 = 9$: $3 · 3 = 9$ én $(-3) · (-3) = 9$','Dus $x - 1 = 3$ of $x - 1 = -3$: $x = 4$ of $x = -2$. Is het kwadraat 0? Dan alleen $0 · 0$: 1 keer.']]}
];

const SNAP={
 tg1:[
  ['Wat is het doosje?',`Teken voor elke x een leeg doosje: $y = -x + 3$ wordt y = ${MD()} + 3. Daarna zet je het getal erin, mét zijn minteken: ${MD('−2')} + 3. Nu zie je de twee mintekens staan. Het tegenovergestelde van $-2$ is $2$, dus $2 + 3 = 5$.<br>Bij een tabel doe je dat voor elk vakje. Begin met de negatieve x. Gaat één vakje fout? Reken alleen dat vakje opnieuw uit.`],
  ['Bij $x = 1$ krijg ik toch $1 + 1 = 2$?',`Dan heb je $-1$ in het doosje gezet. Maar in het doosje komt <b>x</b>, en x is $1$.<br>${MD('1')} + 1 = $-1 + 1 = 0$ ✓<br>Er staat maar één minteken, dus het blijft min. Twee mintekens (min min is plus) krijg je alleen als x zelf negatief is, zoals bij $x = -1$: ${MD('−1')} + 1 = $1 + 1 = 2$.<br>Let op: $-x = -1$ en $x = 1$ zeggen hetzelfde. In het doosje zet je altijd het getal van x.`],
  ['Moet x niet $-1$ zijn? Dan staat er toch $-1 + 1 = 0$?',`Hier vervang je het hele stukje $-x$ door $-1$. Maar het getal komt alleen op de plek van <b>x</b>. Het minteken ervoor blijft staan: dat is een opdracht, "neem het tegenovergestelde van x".<br>$x = -1$: ${MD('−1')} + 1 $= 1 + 1 = 2$, geen 0.<br>$x = 1$: ${MD('1')} + 1 $= -1 + 1 = 0$ ✓<br><b>Check het met je rekenmachine.</b> Typ het doosje als haakjes:<br>$x = 1$: <b>−(1) + 1</b> geeft 0.<br>$x = -1$: <b>−(−1) + 1</b> geeft 2.<br><i>Misschien zie je ergens $-x = -1 × x$. Dat komt doordat tussen een getal en een letter een onzichtbaar keer staat: $3x = 3 × x$, en $-x$ is eigenlijk $-1x$. Het betekent hetzelfde als het tegenovergestelde van x. Je hebt het hier niet nodig.</i><br>Je denkbeeldige haakjes om alles onder de wortel kloppen: dat reken je eerst uit. Het minteken vóór de wortel doet daarom nog niet mee. Dat komt pas als de wortel uitgerekend is.`],
  ['Waarom is $-(-1) = 1$?','$-x$ is "het tegenovergestelde van x". Het tegenovergestelde van $-1$ is $1$. Op de getallenlijn spiegel je om 0.'],
  ['Waarom ging mijn startpunt mis?','Bij $y = -√{-x + 1} - 1$ moet onder de wortel 0 staan. Vul je $x = -1$ in, dan staat er $-(-1) + 1 = 1 + 1 = 2$, geen 0.<br>Met $x = 1$: $-(1) + 1 = -1 + 1 = 0$ ✓. In het doosje staat 1, een positief getal, dus er is maar één minteken. Daarom is het startpunt $(1, -1)$.<br>De grafiek liet je dat ook zien. Nu zie je het al in de tabel.']],
 tg4:[
  ['Waarom kan ik de tabel controleren zonder te tekenen?','Elke soort grafiek heeft een patroon in de tabel. Een lijn: steeds even grote stappen. Een parabool: links en rechts van de top hetzelfde. Een fout vakje valt dan op, nog vóór je tekent.']],
 tg5:[
  ['Waarom kan een parabool 0, 1 of 2 keer de x-as snijden?','Een dalparabool heeft een laagste punt. Ligt dat onder de x-as, dan gaan beide armen erdoorheen: 2 keer. Ligt het precies op de x-as: 1 keer. Ligt het erboven, dan komt hij nooit bij de x-as: 0 keer.']]
};

/* ---------- soorten formules voor tabellen ----------
   Elke soort geeft: tex, f(x), xs, fx(x) = [[fout antwoord, uitleg], …] (de typische minfouten), st(x) = uitwerking. */
const K={
 lin:(a,b)=>{a=a??pick([-3,-2,2,3,-1]);b=b??R(-5,5);const f=x=>a*x+b;
  return {tex:`y = ${co(a,'x')}${pl(b)}`,f,xs:[-2,-1,0,1,2],
   fx:x=>x<0?[[-a*x+b,a===-1?`$-x$ met $x = ${x}$ is $-(${x}) = ${-x}$: min keer min is plus.`:`$${a} · ${P(x)} = ${a*x}$: tel de mintekens.`]]:[],
   st:x=>`$y = ${a===1?'':a===-1?'-':a+' · '}${P(x)}${pl(b)} = ${f(x)}$`,
   ctl:`Lijn: y verandert steeds met ${MIN(a)}.`}},
 minx:(c)=>{c=c??R(1,6);const f=x=>c-x;
  return {tex:`y = ${c} - x`,f,xs:[-3,-2,-1,0,1,2],
   fx:x=>x<0?[[c+x,`$${c} - (${x}) = ${c} + ${-x} = ${c-x}$. Min een negatief getal is plus.`]]:[],
   st:x=>`$y = ${c} - ${P(x)} = ${f(x)}$`,ctl:'Lijn: y gaat steeds 1 omlaag.'}},
 kw:(b,c)=>{b=b??pick([-4,-2,0,2,4]);c=c??R(-4,3);const t=-b/2,f=x=>x*x+b*x+c;
  return {tex:`y = x^2${b?pl(b)+'x':''}${pl(c)}`,f,xs:[t-2,t-1,t,t+1,t+2],
   fx:x=>{const r=[];if(x<0)r.push([-x*x+b*x+c,`$(${x})^2 = ${x*x}$, niet $${-x*x}$: min keer min is plus.`]);if(x<0&&b)r.push([x*x-b*x+c,`$${b} · ${P(x)} = ${b*x}$: tel de mintekens.`]);return r},
   st:x=>`$y = ${P(x)}^2${b?` ${b<0?'-':'+'} ${Math.abs(b)} · ${P(x)}`:''}${pl(c)} = ${x*x}${b?pl(b*x):''}${pl(c)} = ${f(x)}$`,
   ctl:`Parabool: symmetrisch rond de top bij $x = ${nf(t)}$.`}},
 negkw:(c)=>{c=c??R(1,9);const f=x=>-x*x+c;
  return {tex:`y = -x^2${pl(c)}`,f,xs:[-2,-1,0,1,2],
   fx:x=>x?[[x*x+c,`$-x^2$ met $x = ${x}$: eerst het kwadraat, $${P(x)}^2 = ${x*x}$. Dan het minteken ervoor: $${-x*x}$.`]]:[],
   st:x=>`$y = -${P(x)}^2${pl(c)} = ${-x*x}${pl(c)} = ${f(x)}$`,ctl:'Parabool: symmetrisch rond $x = 0$.'}},
 wort:(s,p,q)=>{s=s??pick([1,-1]);p=p??R(-2,3);q=q??R(-3,3);const f=x=>s*Math.sqrt(-x+p)+q;
  return {tex:`y = ${s<0?'-':''}√{-x${pl(p)}}${pl(q)}`,f,xs:[p-9,p-4,p-1,p],
   fx:x=>{const r=[];const u=x+p;if(x<0&&u>=0&&sq(u)&&s*Math.sqrt(u)+q!==f(x))r.push([s*Math.sqrt(u)+q,`$-x$ met $x = ${x}$ is $-(${x}) = ${-x}$. Onder de wortel staat dus $${-x}${pl(p)} = ${p-x}$.`]);
     if(s<0&&p-x>0)r.push([Math.sqrt(p-x)+q,'Er staat een minteken vóór de wortel. Eerst de wortel, dan dat minteken.']);return r},
   st:x=>`$${x?'-'+P(x):'0'}${pl(p)} = ${p-x}$, $√{${p-x}} = ${Math.sqrt(p-x)}$, $y = ${s<0?'-':''}${Math.sqrt(p-x)}${pl(q)} = ${f(x)}$`,
   ctl:`Wortel: startpunt $(${p}, ${q})$, en de stappen worden steeds kleiner.`}},
 hyp:(k,c)=>{k=k??pick([6,12,-6]);c=c??R(-2,2);const xs=Math.abs(k)===12?[-4,-3,-2,2,3,4]:[-3,-2,-1,1,2,3],f=x=>k/x+c;
  return {tex:`y = ${k<0?'-':''}[[${Math.abs(k)}|x]]${pl(c)}`,f,xs,
   fx:x=>x<0?[[-k/x+c,`$${k} : ${P(x)} = ${k/x}$: bij delen ook de mintekens tellen.`]]:[],
   st:x=>`$y = ${k} : ${P(x)}${pl(c)} = ${k/x}${pl(c)} = ${f(x)}$`,ctl:`Hyperbool: bij $-x$ hoort de tegengestelde ${c?'(y − '+nf(c)+')':'y'}.`}}
};
const KS=Object.keys(K);
/* 10 dec 2026: ze twijfelde bij een hyperbool aan de sprong van 7 naar −5 en vulde toen maar wat in. Vooraf zeggen welke grafiek het wordt en welk patroon klopt. */
const SOORTG={lin:'een <b>lijn</b>: y verandert bij elke stap met hetzelfde getal.',minx:'een <b>lijn</b>: y verandert bij elke stap met hetzelfde getal.',
 kw:'een <b>parabool</b> (dal): y gaat omlaag tot de top en daarna weer omhoog, links en rechts van de top dezelfde getallen.',
 negkw:'een <b>parabool</b> (berg): y gaat omhoog tot de top en daarna weer omlaag, links en rechts van de top dezelfde getallen.',
 wort:'een <b>wortelgrafiek</b>: hij begint bij het startpunt en de stappen worden steeds kleiner.',
 hyp:'een <b>hyperbool</b>: twee losse stukken. Bij $x = 0$ zit de verticale asymptoot, dus tussen $x = -1$ en $x = 1$ (of de x-waarden om 0 heen) <b>springt</b> y van heel groot naar heel klein of andersom. Dat hoort zo!'};
const HERKEN='<b>Kijk waar de x staat:</b><br>gewoon (zoals $2x + 1$) → <b>lijn</b><br>met een kwadraat of twee haakjes met x keer elkaar → <b>parabool</b> (plus ervoor: dal, min ervoor: berg)<br>onder de wortel → <b>wortelgrafiek</b><br>onder de breukstreep → <b>hyperbool</b>';
const soortTxt=(kind,fe)=>SOORTG[kind]?`<details class="card" style="margin-top:8px;padding:8px 10px"><summary><b>Welke grafiek wordt het?</b> Bedenk het eerst zelf, klik dan.</summary><div style="margin-top:6px">${HERKEN}</div><div style="margin-top:6px"><b>Hier wordt het</b> ${SOORTG[kind]}${fe?' Welk vakje past niet in dat patroon?':' Klopt je som, maar ziet het er raar uit? Vertrouw je som en kijk of het patroon past.'}</div></details>`:'';

/* T3: de hele tabel invullen. 10 dec: 'meerdere x'en' verwarde haar; elke x is hetzelfde getal (doosje) */
const MEER='<b>Staan er meer x\'en in de formule?</b> Die zijn allemaal hetzelfde getal: het getal boven in de kolom. Zet dat getal in <b>elk</b> doosje, met haakjes.';
function TB(kind,...a){const k=K[kind](...a),n=(k.tex.match(/x/g)||[]).length;
 return {q:`Vul de tabel in bij $${k.tex}$.${tbl(k.xs,k.xs.map(()=>'…'))}${soortTxt(kind)}<small>Reken elk vakje uit in je schrift, met haakjes om een negatieve x.${n>1?' Alle x\'en in de formule zijn hetzelfde getal: het getal boven in de kolom.':''}</small>`,
  denk:(n>1?MEER+' ':'')+'Schrijf bij elke x de invulling op met haakjes. Begin met de negatieve x: daar zitten de mintekens.',
  st:[...k.xs.map((x,i)=>S(i===0&&n>1?`$x = ${x}$: zet ${MIN(x)} op elke plek waar x staat. Typ je antwoord als y = …`:i===0?`$x = ${x}$. Typ je antwoord als y = …`:`$x = ${x}$`,k.st(x))),S('Controle',k.ctl)],
  a:tbl(k.xs,k.xs.map(k.f)),in:k.xs.map(x=>({lab:xl(x)+':  y =',v:k.f(x),fx:k.fx(x).filter(e=>e[0]!==k.f(x))}))}}

/* T4: vind de fout (één vakje heeft de typische minfout) */
function FE(kind,...a){
 for(let i=0;i<30;i++){const k=K[kind](...a),cand=k.xs.filter(x=>k.fx(x).some(e=>e[0]!==k.f(x)&&Number.isFinite(e[0])));if(!cand.length)continue;
  const x=pick(cand),e=k.fx(x).find(e=>e[0]!==k.f(x)),ys=k.xs.map(z=>z===x?e[0]:k.f(z));
  return {q:`Iemand maakte deze tabel bij $${k.tex}$. Eén vakje is fout.${tbl(k.xs,ys)}${soortTxt(kind,1)}Bij welke x staat de fout, en wat moet daar staan?`,
   denk:k.ctl+' Controleer daarna de vakjes met een negatieve x.',
   st:[S('Kijk naar het patroon.',k.ctl),S(`Reken $x = ${x}$ opnieuw uit.`,k.st(x)),S('Wat ging er mis?',e[1])],
   a:`Bij $x = ${x}$ hoort $y = ${nf(k.f(x))}$. ${e[1]}`,in:[{lab:'fout bij x =',v:x},{lab:'goede y =',v:k.f(x),fx:[[e[0],'Dat is het getal dat er al stond. Reken het opnieuw uit, met haakjes.']]}]}}
 return TB(kind,...a)}

/* ---------- T1 en T2: losse sommen ---------- */
const G={
 /* T1 */
 mx:(c,x)=>{c=c??R(1,7);x=x??-R(1,6);const v=pick([0,1]);
  return v?{q:`Reken uit: $-x${pl(c)}$ bij $x = ${x}$.`,denk:'Vul in mét haakjes: $-('+x+')$.',st:[S('Invullen met haakjes.',`$-(${x})${pl(c)}$`),S('Min min is plus.',`$${-x}${pl(c)} = ${c-x}$`)],
     a:`$${c-x}$`,in:[{lab:'=',v:c-x,fx:[[x+c,`$-(${x}) = ${-x}$, niet $${x}$. Twee mintekens: plus.`]]}]}
   :{q:`Reken uit: $${c} - x$ bij $x = ${x}$.`,denk:'Vul in mét haakjes.',st:[S('Invullen met haakjes.',`$${c} - (${x})$`),S('Min min is plus.',`$${c} + ${-x} = ${c-x}$`)],
     a:`$${c-x}$`,in:[{lab:'=',v:c-x,fx:[[c+x,`$${c} - (${x}) = ${c} + ${-x}$. Min een negatief getal is plus.`]]}]}},
 mkw:(x)=>{x=x??-R(2,6);const h=pick([0,1]);
  return {q:`Reken uit: $${h?'':'-'}x^2$ bij $x = ${x}$.`,denk:'Vul in mét haakjes. Eerst het kwadraat.',st:[S('Invullen.',`$${h?'':'-'}(${x})^2$`),S('Kwadraat van een negatief getal is positief.',`$(${x})^2 = ${x*x}$`),S(h?'Klaar.':'Dan het minteken ervoor.',`$${h?x*x:-x*x}$`)],
   a:`$${h?x*x:-x*x}$`,in:[{lab:'=',v:h?x*x:-x*x,fx:[[h?-x*x:x*x,h?`$(${x})^2 = ${x} · ${x} = ${x*x}$: min keer min is plus.`:`Eerst het kwadraat ($${x*x}$), dan het minteken vóór de x²: $${-x*x}$.`]]}]}},
 mw:(p,r)=>{p=p??R(-3,2);r=r??R(1,3);const x=p-r*r;
  return {q:`Reken uit: $√{-x${pl(p)}}$ bij $x = ${x}$.`,denk:'Eerst wat onder de wortel staat, met haakjes om x.',st:[S('Onder de wortel.',`$-(${x})${pl(p)} = ${-x}${pl(p)} = ${r*r}$`),S('Wortel.',`$√{${r*r}} = ${r}$`)],
   a:`$${r}$`,in:[{lab:'=',v:r,fx:sq(x+p)&&x+p>=0&&Math.sqrt(x+p)!==r?[[Math.sqrt(x+p),`Onder de wortel: $-(${x}) = ${-x}$. Dus $${-x}${pl(p)} = ${r*r}$.`]]:[]}]}},
 nul:(a,p)=>{a=a??pick([-1,-1,-2,-3]);const x=p??(R(-4,5)||2),b=-a*x;
  return {q:`Voor welke x is $${co(a,'x')}${pl(b)} = 0$?`,denk:'Haal eerst het losse getal naar de andere kant. Deel dan door het getal vóór x, mét het minteken.',
   st:[S('Losse getal weg.',`$${co(a,'x')} = ${-b}$`),S(`Delen door $${a}$.`,`$x = ${-b} : ${P(a)} = ${x}$`),S('Controle.',`$${a===-1?'-':a+' · '}${P(x)}${pl(b)} = 0$ ✓`)],
   a:`$x = ${x}$`,in:[{lab:'x =',v:x,fx:x?[[-x,`Je bent het laatste minteken vergeten: $${co(a,'x')} = ${-b}$, dus $x = ${-b} : ${P(a)} = ${x}$. Controleer door in te vullen.`]]:[]}]}},
 rp:(s,m,p,q)=>{s=s??pick([1,-1]);m=m??pick([1,-1,-1]);p=p??(R(-4,4)||1);q=q??R(-4,4);const x=m<0?p:-p;
  return {q:`Wat is het startpunt van de grafiek van $y = ${s<0?'-':''}√{${m<0?'-x':'x'}${pl(p)}}${pl(q)}$?`,denk:'Onder de wortel moet 0 staan. Los dat op en controleer door in te vullen.',
   st:[S('Onder de wortel is 0.',`$${m<0?'-x':'x'}${pl(p)} = 0$`),S('Oplossen.',m<0?`$-x = ${-p}$, dus $x = ${p}$`:`$x = ${-p}$`),S('Controle.',`$${m<0?(x<0?`-(${x})`:`-${x}`):P(x)}${pl(p)} = 0$ ✓`),S('Dan y.',`$y = ${s<0?'-':''}√{0}${pl(q)} = ${q}$`)],
   a:`$(${x}, ${q})$`,in:[{lab:'x',v:x,fx:x?[[-x,`Vul $x = ${-x}$ in: ${m<0?`$-(${-x})${pl(p)} = ${x+p}$`:`$${P(-x)}${pl(p)} = ${-x+p}$`}, geen 0. Het startpunt ligt bij $x = ${x}$.`]]:[]},{lab:'y',v:q}]}},
 /* T2 */
 kies:(m,p,s,q)=>{m=m??pick([-1,-1,1]);p=p??R(-3,3);s=s??pick([1,-1]);q=q??R(-3,3);const xs=[0,1,4,9].map(k=>m<0?p-k:k-p);
  const kf=`${s<0?'-':''}√{${m<0?'-x':'x'}${pl(p)}}${pl(q)}`;
  return {q:`Op je toets staat: <b>Teken de grafiek van $y = ${kf}$.</b> Je begint met een tabel. Welke x-waarden zet je erin? Kies ze zo dat onder de wortel 0, 1, 4 en 9 staat: dan krijg je hele getallen.`,
   denk:m<0?'Los op: $-x'+pl(p)+' = 0$, $= 1$, $= 4$ en $= 9$. Let op het minteken bij $-x$.':'Los op: $x'+pl(p)+' = 0$, $= 1$, $= 4$ en $= 9$.',
   st:[...[0,1,4,9].map((k,i)=>S(`Onder de wortel ${k}.`,m<0?`$-x${pl(p)} = ${k}$ → $-x = ${k-p}$ → $x = ${xs[i]}$`:`$x${pl(p)} = ${k}$ → $x = ${xs[i]}$`)),S('Zo ziet je tabel eruit. Daarna teken je de punten.',tbl(xs,[0,1,2,3].map(r=>s*r+q)))],
   a:`$x = ${xs.join('$; $')}$`,in:[0,1,4,9].map((k,i)=>({lab:`onder de wortel ${k}:  x =`,v:xs[i],fx:xs[i]?[[-xs[i],m<0?`$-x = ${-xs[i]}$, dus $x = ${xs[i]}$. Het laatste minteken draait het om.`:`$x = ${k} - ${P(p)} = ${xs[i]}$.`]]:[]}))}},
 midden:(a,m,n)=>{a=a??pick([1,2,-1,0.5]);m=m??R(1,8);n=n??-R(1,8);if(m===-n)n--;const t=(m+n)/2;
  const mx=Number.isInteger(t)?[-2,-1,0,1,2].map(d=>t+d):[-2,-1,0,1,2,3].map(d=>Math.floor(t)+d);
  return {q:`Op je toets staat: <b>Teken de grafiek van $y = ${a===1?'':a===-1?'-':nf(a)}(x${pl(-m)})(x${pl(-n)})$.</b> Je begint met een tabel. Bij een parabool zet je de top in het midden, dan wordt de tabel mooi symmetrisch. Welke x komt in het midden?`,
   denk:'In het midden komt de top. Die ligt precies tussen de twee snijpunten met de x-as. Let op het teken: $(x + 8)$ is 0 bij $x = -8$.',
   st:[S('Snijpunten met de x-as.',`$x${pl(-m)} = 0$ → $x = ${m}$ en $x${pl(-n)} = 0$ → $x = ${n}$`),S('Midden ertussen.',`$[[${m} + ${P(n)}|2]] = ${nf(t)}$`),S(Number.isInteger(t)?'Zo ziet je tabel eruit: links en rechts van de top dezelfde y. Daarna teken je de punten.':`De top ligt tussen twee hele getallen. Neem hele x-waarden aan beide kanten van $x = ${nf(t)}$, dan krijg je makkelijke getallen. Links en rechts van de top weer dezelfde y. Zet het punt van de top er ook bij.`,tbl(mx,mx.map(x=>+(a*(x-m)*(x-n)).toFixed(3))))],
   a:`$x = ${nf(t)}$`,in:[{lab:'x =',v:t,fx:[[(m-n)/2,`Bij $(x${pl(-n)})$ hoort $x = ${n}$, niet $${-n}$: $${n}${pl(-n)} = 0$.`],[(-m+n)/2,`Bij $(x${pl(-m)})$ hoort $x = ${m}$, niet $${-m}$.`],[-t,'De tekens zijn omgedraaid. $(x - 7) = 0$ bij $x = 7$ en $(x + 8) = 0$ bij $x = -8$.']].filter(e=>e[0]!==t)}]}},
 top:(a,p,q)=>{a=a??pick([1,2,-1,3]);p=p??(R(1,6)*pick([1,-1]));q=q??R(-6,6);
  const tx=[-2,-1,0,1,2].map(d=>p+d);
  return {q:`Op je toets staat: <b>Teken de grafiek van $y = ${a===1?'':a===-1?'-':a}(x${pl(-p)})^2${pl(q)}$.</b> Je begint met een tabel. Bij een parabool zet je de top in het midden. Welke x komt in het midden?`,
   denk:'In het midden komt de top. Wanneer is wat tussen de haakjes staat 0?',
   st:[S('Tussen de haakjes 0.',`$x${pl(-p)} = 0$ → $x = ${p}$`),S('Top.',`$(${p}, ${q})$`),S('Zo ziet je tabel eruit: links en rechts van de top dezelfde y. Daarna teken je de punten.',tbl(tx,tx.map(x=>a*(x-p)*(x-p)+q)))],
   a:`$x = ${p}$`,in:[{lab:'x =',v:p,fx:[[-p,`$x${pl(-p)} = 0$ bij $x = ${p}$. Het teken in de formule is omgekeerd.`]]}]}},
 nmag:(k,p,c)=>{k=k??pick([6,8,12]);p=p??(R(1,5)*pick([1,-1]));c=c??R(-3,3);
  const nx=[-3,-2,-1,0,1,2,3].map(d=>p+d);
  return {q:`Op je toets staat: <b>Teken de grafiek van $y = [[${k}|x${pl(-p)}]]${pl(c)}$.</b> Je begint met een tabel. Eén x kun je niet in je tabel zetten, want dan deel je door 0. Welke x is dat? <i>(Op die x teken je ook de verticale asymptoot.)</i>`,denk:`Delen door 0 kan niet. Gebruik het doosje: de noemer is ${DZ()} $${pl(-p).trim()}$. Welk getal in het doosje maakt dat 0?`,
   st:[S('Noemer 0: welk getal moet in het doosje?',`${DZ(MIN(p))} $${pl(-p).trim()} = 0$ → $x = ${p}$`),S('Waarom mag dat niet? Delen door 0 kan niet.',`$${k} : 0$ = ? Dan moet ? × 0 = ${k}. Maar alles keer 0 is 0. Zo'n getal bestaat niet.`),S('Daar zit de verticale asymptoot.',`VA: $x = ${p}$`),S('Zo ziet je tabel eruit: x-waarden aan beide kanten, maar niet die ene. Daarna teken je de asymptoten en de punten.',tbl(nx,nx.map(x=>x===p?'—':+(k/(x-p)+c).toFixed(2))))],
   a:`$x = ${p}$`,in:[{lab:'x =',v:p,fx:[[-p,`Je zag $${pl(-p).trim()}$ staan en koos ${MIN(-p)}. Maar bij $x${pl(-p)}$ hoort het tegengestelde getal. Gebruik het doosje: ${DZ(MIN(-p))} $${pl(-p).trim()} = ${-2*p}$, geen 0. Met ${DZ(MIN(p))} $${pl(-p).trim()} = 0$. Dus $x = ${p}$ mag niet. Bij $x = ${-p}$ staat er gewoon $${k} : ${-2*p}$, dat mag.`]]}]}}
};

/* ---------- T5: snijpunten, eigen vraagsoort 'snij' ----------
   q.sn = {as:'x'|'y', sol:[…], tex, why}. Eerst kiest ze zelf hoe vaak; daarna pas komen er vakjes. */
const SN={
 lijn:(a,r)=>{a=a??pick([2,-2,3,-3,-1,1]);r=r??(R(1,6)*pick([1,-1]));const b=-a*r,tex=`y = ${co(a,'x')}${pl(b)}`;
  return {tex,as:'x',sol:[r],why:`<b>1.</b> Op de x-as is $y = 0$: $${co(a,'x')}${pl(b)} = 0$.<br><b>2.</b> Vinger op $${co(a,'x')}$: ${DZ()} $${pl(b).trim()} = 0$. Welk getal ${b>0?'plus '+b:'min '+(-b)} is 0? Dat is $${-b}$. Dus $${co(a,'x')} = ${-b}$.<br><b>3.</b> ${a===1?'':a===-1?'Het tegenovergestelde van x':a+' keer welk getal'} is $${-b}$? $x = ${r}$.<br><b>4.</b> Controle: $${co(a,'')+(a===1||a===-1?'':' · ')}${P(r)}${pl(b)} = ${a*r}${pl(b)} = 0$ ✓<br><b>5.</b> Een schuine lijn: altijd 1 keer, bij $(${r}, 0)$.`}},
 hor:(c)=>{c=c??(R(1,6)*pick([1,-1]));return {tex:`y = ${c}`,as:'x',sol:[],why:`y is altijd ${nf(c)}, nooit 0. Een horizontale lijn die niet óp de x-as ligt, snijdt de x-as nooit.`}},
 svorm:(a,m,n)=>{a=a??pick([1,2,-1,0.5,3]);m=m??R(-8,8);n=n??R(-8,8);const sol=m===n?[m]:[m,n].sort((u,v)=>u-v);
  const tex=m===n?`y = ${a===1?'':a===-1?'-':nf(a)}(x${pl(-m)})^2`:`y = ${a===1?'':a===-1?'-':nf(a)}(x${pl(-m)})(x${pl(-n)})`;
  return {tex,as:'x',sol,why:m===n?`$(x${pl(-m)})^2 = 0$ alleen bij $x = ${m}$. De top ligt óp de x-as: 1 keer.`:`$y = 0$ als één van de haakjes 0 is: $x${pl(-m)} = 0$ → $x = ${m}$, en $x${pl(-n)} = 0$ → $x = ${n}$. Het teken draait om.`}},
 tvorm:(a,p,n)=>{a=a??pick([1,-1,2,-2]);p=p??R(-4,4);n=n??pick([0,1,2,2]);const d=R(1,3);
  const q=n===2?-a*d*d:n===1?0:a*R(1,5),sol=n===2?[p-d,p+d]:n===1?[p]:[];
  const A=a===1?'':a===-1?'-':a,tex=`y = ${A}(x${pl(-p)})^2${pl(q)}`,v=-q/a;
  const s1=`<b>1.</b> Op de x-as is $y = 0$: $${A}(x${pl(-p)})^2${pl(q)} = 0$.<br>`;
  const s2=q?`<b>2.</b> Vinger op $${A}(x${pl(-p)})^2$: ${DZ()} $${pl(q).trim()} = 0$. Welk getal ${q>0?'plus '+q:'min '+(-q)} is 0? Dat is $${-q}$. Dus $${A}(x${pl(-p)})^2 = ${-q}$.<br>`:'';
  const s3=a!==1?`<b>${q?3:2}.</b> ${a===-1?'Min het kwadraat':'$'+a+'$ keer het kwadraat'} is $${-q}$. Het kwadraat zelf is dus $${-q} : ${P(a)} = ${nf(v)}$ (keer wordt gedeeld door als je terugrekent): $(x${pl(-p)})^2 = ${nf(v)}$.<br>`:'';
  const k0=(q?3:2)+(a!==1?1:0);
  const s4=n===2?`<b>${k0}.</b> Welk getal keer zichzelf is $${d*d}$? $${d} · ${d} = ${d*d}$ én $(${-d}) · (${-d}) = ${d*d}$. Dus $x${pl(-p)} = ${d}$ of $x${pl(-p)} = ${-d}$: $x = ${p+d}$ of $x = ${p-d}$.<br><b>${k0+1}.</b> Twee getallen: 2 keer.`
   :n===1?`<b>${k0}.</b> Welk getal keer zichzelf is 0? Alleen $0 · 0$. Dus $x${pl(-p)} = 0$: $x = ${p}$.<br><b>${k0+1}.</b> Eén getal: 1 keer. Hier raakt de top de x-as.`
   :`<b>${k0}.</b> Een kwadraat moet hier $${nf(v)}$ zijn, maar een getal keer zichzelf is nooit negatief ($2 · 2 = 4$, $(-2) · (-2) = 4$).<br><b>${k0+1}.</b> Geen getal te vinden: 0 keer.`;
  return {tex,as:'x',sol,why:s1+s2+s3+s4}},
 wortx:(s,p,q)=>{s=s??pick([1,-1]);p=p??R(-4,4);q=q??(R(1,4)*pick([1,-1]));const een=s*q<0,x=q*q-p,V=-q*s;
  const W=`√{x${pl(p)}}`;
  return {tex:`y = ${s<0?'-':''}${W}${pl(q)}`,as:'x',sol:een?[x]:[],
   why:`<b>1.</b> Op de x-as is $y = 0$: $${s<0?'-':''}${W}${pl(q)} = 0$.<br><b>2.</b> Vinger op ${s<0?'de min-wortel':'de wortel'}: ${s<0?'−':''}${DZ()} $${pl(q).trim()} = 0$. ${s<0?`Dan moet de wortel zelf $${V}$ zijn: $-${V} ${pl(q).trim()} = 0$.`:`Welk getal ${q>0?'plus '+q:'min '+(-q)} is 0? Dat is $${V}$.`} Dus $${W} = ${V}$.<br>`+(een?`<b>3.</b> Van welk getal is de wortel $${V}$? $√{${V*V}} = ${V}$. Dus $x${pl(p)} = ${V*V}$, en dan $x = ${x}$.<br><b>4.</b> Controle: $${s<0?'-':''}√{${V*V}}${pl(q)} = ${s*V}${pl(q)} = 0$ ✓<br><b>5.</b> Eén getal: 1 keer, bij $(${x}, 0)$.`:`<b>3.</b> Een wortel is nooit negatief ($√{4} = 2$, nooit $-2$). Hij kan dus nooit $${V}$ zijn.<br><b>4.</b> Geen getal te vinden: 0 keer.`)}},
 hypx:(c,m)=>{c=c??pick([0,1,-1,2,-2,3]);m=m??(R(1,4)*pick([1,-1]));const k=c?-c*m:pick([6,-4,8]);
  return {tex:`y = ${k<0?'-':''}[[${Math.abs(k)}|x]]${pl(c)}`,as:'x',sol:c?[m]:[],
   why:c?`<b>1.</b> Op de x-as is $y = 0$: $${k<0?'-':''}[[${Math.abs(k)}|x]]${pl(c)} = 0$.<br><b>2.</b> Vinger op de breuk: ${DZ()} $${pl(c).trim()} = 0$. Welk getal ${c>0?'plus '+c:'min '+(-c)} is 0? Dat is $${-c}$. Dus $${k<0?'-':''}[[${Math.abs(k)}|x]] = ${-c}$.<br><b>3.</b> $${k} : $${DZ()}$ = ${-c}$. Zonder mintekens: $${Math.abs(k)} : ${Math.abs(m)} = ${Math.abs(c)}$. ${m<0?'Je wilt een minteken in de uitkomst, dus':'Dus'} $x = ${m}$.<br><b>4.</b> Controle: $${k} : ${P(m)}${pl(c)} = ${-c}${pl(c)} = 0$ ✓<br><b>5.</b> Eén getal gevonden: 1 keer, bij $(${m}, 0)$.`:`Op de x-as is $y = 0$: $${k<0?'-':''}[[${Math.abs(k)}|x]] = 0$. Dus ${Math.abs(k)} gedeeld door een getal moet 0 zijn. Dat kan nooit: ${Math.abs(k)} koekjes verdelen, iedereen krijgt altijd iets, nooit 0. Geen getal te vinden: 0 keer. (De x-as is hier de horizontale asymptoot.)`}},
 worty:(s,p,q,m)=>{s=s??pick([1,-1]);m=m??pick([1,-1]);q=q??R(-4,4);const mag=Math.random()<.65;p=p??(mag?pick([0,1,4,9]):-R(1,5));
  const ok=p>=0;
  return {tex:`y = ${s<0?'-':''}√{${m<0?'-x':'x'}${pl(p)}}${pl(q)}`,as:'y',sol:ok?[s*Math.sqrt(p)+q]:[],
   why:`Op de y-as is $x = 0$. Onder de wortel staat dan $${p}$. `+(ok?`Dat mag: $y = ${s<0?'-':''}√{${p}}${pl(q)} = ${s*Math.sqrt(p)+q}$. 1 keer.`:`$√{${p}}$ bestaat niet. De grafiek komt niet bij $x = 0$: 0 keer.`)}},
 hypy:(k,p,c)=>{p=p??pick([0,1,-1,2,-2,3]);k=k??(p?p*pick([2,3,-2,4]):pick([6,4]));c=c??R(-3,3);
  return {tex:`y = [[${k}|x${pl(-p)}]]${pl(c)}`.replace('[[-','-[['),as:'y',sol:p?[k/(-p)+c]:[],
   why:p?`Vul $x = 0$ in: $[[${k}|${-p}]]${pl(c)} = ${k/(-p)}${pl(c)} = ${k/(-p)+c}$. 1 keer.`:`Bij $x = 0$ is de noemer 0. De y-as is de verticale asymptoot: 0 keer.`}},
 kwy:(a,b,c)=>{a=a??pick([1,-1,2,0.5]);b=b??R(-6,6);c=c??R(-9,9);
  return {tex:`y = ${a===1?'':a===-1?'-':nf(a)}x^2${b?pl(b)+'x':''}${pl(c)}`,as:'y',sol:[c],why:`Elke parabool snijdt de y-as 1 keer. Vul $x = 0$ in: alleen het losse getal blijft over, $y = ${c}$.`}}
};
/* 10 dec 2026: afdektrucje = het doosje achterstevoren */
const AFDEK=`<b>Het afdektrucje, stap voor stap</b> (voorbeeld $[[6|x]] + 2$):<br>
<b>1.</b> De x-as is de liggende lijn op hoogte 0. Daar is $y = 0$. Schrijf: $[[6|x]] + 2 = 0$.<br>
<b>2.</b> Leg je vinger op het stuk met de x. Er staat nog: ${DZ()} + 2 = 0. Welk getal plus 2 is 0? Probeer: $2 + 2 = 4$ ✗, $0 + 2 = 2$ ✗, $-2 + 2 = 0$ ✓. Dus $[[6|x]] = -2$.<br>
<b>3.</b> $[[6|x]]$ is 6 gedeeld door x: $6 : $${DZ()}$ = -2$. Eerst zonder minteken: $6 : 3 = 2$. Je wilt $-2$, dus $x = -3$.<br>
<b>4.</b> Controleer: $6 : (-3) = -2$ en $-2 + 2 = 0$ ✓<br>
<b>5.</b> Je vond één getal: 1 keer. Het punt is $(-3, 0)$: op de x-as is y altijd 0.<br>
<b>Geen getal te vinden?</b> Dan 0 keer. Bijvoorbeeld $[[6|x]] = 0$: 6 koekjes verdelen, iedereen krijgt altijd iets, nooit 0. Een wortel kan nooit negatief zijn. Een kwadraat ook niet.<br>
<b>Twee getallen?</b> Bij een kwadraat: $(x + 2)^2 = 9$ kan met $3 · 3 = 9$ én $(-3) · (-3) = 9$. Dus 2 keer.`;
/* T6 opwarmers: alleen het afdekken */
const AF={
 plus:(c)=>{c=c??(R(1,9)*pick([1,-1]));return {q:`Welk getal moet in het doosje? ${DZ()} $${pl(c).trim()} = 0$`,denk:`Welk getal ${c>0?'plus '+c:'min '+(-c)} is 0? Probeer een paar getallen.`,
  st:[S('Proberen.',`$${-c}${pl(c)} = 0$ ✓, dus $${-c}$`)],a:`$${-c}$`,in:[{lab:'In het doosje:',v:-c,fx:[[c,`Probeer het: $${c}${pl(c)} = ${2*c}$, geen 0. Je hebt het tegengestelde getal nodig: $${-c}$.`]]}]}},
 deel:(k,x)=>{k=k??pick([6,8,12,-6,-12]);x=x??pick([1,2,3,4,6].filter(d=>k%d===0))*pick([1,-1]);const u=k/x;
  return {q:`Welk getal moet in het doosje? $${k} : $${DZ()}$ = ${u}$`,denk:`Eerst zonder mintekens: $${Math.abs(k)} : ? = ${Math.abs(u)}$. Zet daarna het minteken goed.`,
  st:[S('Zonder mintekens.',`$${Math.abs(k)} : ${Math.abs(x)} = ${Math.abs(u)}$`),S('Mintekens goed zetten.',`$${k} : ${P(x)} = ${u}$ ✓, dus $${x}$`)],a:`$${x}$`,
  in:[{lab:'In het doosje:',v:x,fx:[[-x,`Bijna! $${k} : ${P(-x)} = ${-u}$, niet $${u}$. Het minteken moet andersom.`],[u?k*u:NaN,'Je hebt keer gerekend in plaats van gedeeld.']].filter(e=>Number.isFinite(e[0])&&e[0]!==x)}]}},
 kw:(d)=>{d=d??R(1,5);return {q:`Welke twee getallen kunnen in het doosje? ${DZ()}$^2 = ${d*d}$`,denk:`Welk getal keer zichzelf is $${d*d}$? Denk ook aan een negatief getal: min keer min is plus.`,
  st:[S('Positief.',`$${d} · ${d} = ${d*d}$`),S('Negatief.',`$(${-d}) · (${-d}) = ${d*d}$`)],a:`$${d}$ en $${-d}$`,
  in:[{lab:'positief:',v:d},{lab:'negatief:',v:-d}]}}
};
function SQ(kind,...a){const z=SN[kind](...a),as=z.as;
 const q={type:'snij',sn:z,q:`Hoe vaak snijdt de grafiek van $${z.tex}$ de <b>${as}-as</b>? En waar?`,
  denk:as==='x'?AFDEK:'Op de y-as is $x = 0$. Mag je $x = 0$ invullen?',
  a:z.sol.length?`${z.sol.length} keer: ${z.sol.map(v=>as==='x'?`$(${nf(v)}, 0)$`:`$(0, ${nf(v)})$`).join(' en ')}`:`0 keer`,
  u:z.why,st:[S('Zo zit het.',z.why)]};
 return q}

function drawSnij(q,it,box,api){
 const z=q.sn,as=z.as,k=it.sn=it.sn||{n:null,done:false},max=as==='x'?2:1;
 const knop=n=>`<button class="opt" data-n="${n}" style="font-size:1.2rem;min-width:70px" ${k.n!=null?'disabled':''}>${n} keer</button>`;
 let h=`<div class="card stack"><span class="tag">Eerst: hoe vaak?</span><div class="opts row" style="gap:8px">${[...Array(max+1).keys()].map(knop).join('')}</div>`;
 if(k.n>0&&!k.done)h+=`<form id="snf" class="stack" style="margin-top:8px"><span class="sub">Typ ${as==='x'?'de x van elk snijpunt (y is 0 op de x-as)':'de y van het snijpunt (x is 0 op de y-as)'}</span>
  <div class="row" style="flex-wrap:wrap;gap:12px">${[...Array(k.n).keys()].map(i=>as==='x'?`<label class="row" style="gap:4px">(<input class="cell" style="width:80px;font-size:1.1rem" data-i="${i}" inputmode="text" autocomplete="off" aria-label="x van snijpunt ${i+1}">, 0)</label>`:`<label class="row" style="gap:4px">(0, <input class="cell" style="width:80px;font-size:1.1rem" data-i="${i}" inputmode="text" autocomplete="off" aria-label="y van het snijpunt">)</label>`).join('')}</div>
  <span class="sub" style="font-size:.85rem">Een komma, een minteken of een breuk als 3/4 mag.</span><button class="btn">Controleer</button></form>`;
 h+='</div>';box.innerHTML=h;
 const lees=v=>{v=String(v).trim().replace(/\s/g,'').replace(/[−–‐]/g,'-');const b=v.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+)$/);if(b)return parseFloat(b[1].replace(',','.'))/+b[2];return v===''?NaN:Number(v.replace(',','.'))};
 const zelfde=(x,a)=>isFinite(x)&&Math.abs(x-a)<=Math.max(0.006,Math.abs(a)*0.002);
 const klaar=(vals)=>{k.done=true;const sol=z.sol,nOk=k.n===sol.length;let ok=nOk,mis=[];
  if(nOk&&vals){const left=sol.slice();vals.forEach(v=>{const j=left.findIndex(a=>zelfde(v,a));if(j<0){ok=false;if(sol.some(a=>zelfde(-v,a)&&a!==0))mis.push(`Bij ${as==='x'?'x':'y'} = ${nf(v)} is het teken omgedraaid. Controleer door in te vullen.`)}else left.splice(j,1)})}
  if(!nOk)mis.push(`Je koos ${k.n} keer. Het is ${sol.length} keer.`);
  const jij=`${k.n} keer`+(vals&&vals.length?': '+vals.map(v=>as==='x'?`(${nf(v)}, 0)`:`(0, ${nf(v)})`).join(' en '):'');
  api.redraw();
  api.finish(ok,`<div class="fb ${ok?'ok':'bad'}"><div class="head">${ok?'Goed!':'Niet goed'}</div>${ok?'':`<div><b>Het goede antwoord is:</b></div><div class="res">${fmt(q.a)}</div>`}${mis.length?`<div><b>Dit ging er mis:</b></div><div class="mistake">${fmt(mis.join('<br>'))}</div>`:''}<div><b>Zo zit het:</b></div><div>${fmt(z.why)}</div></div>`,jij)};
 box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{k.n=+b.dataset.n;if(k.n===0){api.redraw();klaar(null)}else{api.redraw();const f=box.querySelector('#snf input');if(f)f.focus()}});
 const fm=box.querySelector('#snf');
 if(fm)fm.onsubmit=e=>{e.preventDefault();const ins=[...fm.querySelectorAll('input')],vals=ins.map(i=>lees(i.value));
  if(vals.some(v=>!isFinite(v))){fm.querySelector('.sub').textContent='Vul elk vakje in met een getal';return}
  k.vals=vals;klaar(vals)};
 if(k.done){box.querySelectorAll('[data-n]').forEach(b=>{b.disabled=true;if(+b.dataset.n===k.n)b.classList.add(k.n===z.sol.length?'ok':'bad');else if(+b.dataset.n===z.sol.length)b.classList.add('ok')})}
}

/* ---------- de sommen ----------
   Vaste beginsommen (stabiele id's voor foute vragen en het herhaalschema); bij fout komt dezelfde soort terug met nieuwe getallen (v). */
const N='Oefenblok';
const mk=(id,o,f,args,extra)=>Object.assign({id,o,nr:N},f(...args),{v:gen(()=>f())},extra||{});
const Q=[
 /* T1 Min x invullen */
 mk('tg1a','tg1',G.rp,[-1,-1,1,-1],{nr:'Zoals je oefenopdracht H3.5',fu:{voor:'je x was goed, maar de y niet. Vul je x in de hele formule in, ook het laatste stukje.',na:'Je x was goed: onder de wortel moet 0 staan, $-1 + 1 = 0$, dus $x = 1$.<br>Daarna de y: vul $x = 1$ in de <b>hele</b> formule in:<br>$y = -√{0} - 1 = -0 - 1 = -1$<br>Jij had $y = 1$: het minteken van de $- 1$ achteraan viel weg. Startpunt: $(1, -1)$.'}}),
 mk('tg1b','tg1',G.nul,[-1,1]),
 mk('tg1c','tg1',G.mx,[1,-1],{fu:{voor:'het ging mis bij min een negatief getal. Zet haakjes om de x en tel de mintekens.',na:'Vul in mét haakjes:<br>$1 - (-1) = 1 + 1 = 2$, of $-(-1) + 1 = 1 + 1 = 2$<br>Twee mintekens naast elkaar worden plus. Jij had 0: dan heb je $1 - 1$ gerekend, en het minteken van de $-1$ vergeten.'}}),
 mk('tg1d','tg1',G.mx,[5,-3]),
 mk('tg1e','tg1',G.mkw,[-3]),
 mk('tg1f','tg1',G.mw,[1,3]),
 mk('tg1g','tg1',G.rp,[1,-1,4,2]),
 mk('tg1h','tg1',G.nul,[-2,3]),
 /* T2 Slimme x-waarden */
 mk('tg2a','tg2',G.kies,[-1,1,-1,-1],{nr:'Zoals je oefenopdracht H3.5',fu:{voor:'de vraag is welke x je invult, niet wat er onder de wortel staat.',na:'Jij schreef 0, 1, 4, 9: dat is wat ónder de wortel moet komen. De vraag is welke <b>x</b> daarbij hoort. Reken terug:<br>$-x + 1 = 0$ → $x = 1$<br>$-x + 1 = 1$ → $x = 0$<br>$-x + 1 = 4$ → $-x = 3$ → $x = -3$<br>$-x + 1 = 9$ → $-x = 8$ → $x = -8$<br>Controle: $-(-8) + 1 = 8 + 1 = 9$ ✓'}}),
 mk('tg2b','tg2',G.midden,[0.5,7,-8]),
 mk('tg2c','tg2',G.top,[2,-3,1]),
 mk('tg2d','tg2',G.nmag,[6,-2,1]),
 mk('tg2e','tg2',G.kies,[1,3,1,-2]),
 mk('tg2f','tg2',G.midden,[-1,2,-6]),
 /* T3 Tabel invullen */
 mk('tg3a','tg3',k=>TB('wort',-1,1,-1),[],{v:gen(()=>TB('wort')),nr:'Zoals je oefenopdracht H3.5'}),
 mk('tg3b','tg3',k=>TB('lin',-2,3),[],{v:gen(()=>TB('lin'))}),
 mk('tg3c','tg3',k=>TB('minx',4),[],{v:gen(()=>TB('minx'))}),
 mk('tg3d','tg3',k=>TB('kw',-2,-3),[],{v:gen(()=>TB('kw'))}),
 mk('tg3e','tg3',k=>TB('negkw',4),[],{v:gen(()=>TB('negkw'))}),
 mk('tg3f','tg3',k=>TB('hyp',6,1),[],{v:gen(()=>TB('hyp')),fu:{voor:'kijk goed: staat er keer of gedeeld door?',na:'Je hebt keer gerekend in plaats van gedeeld: $6 · (-3) + 1 = -17$.<br>Maar $[[6|x]]$ betekent 6 <b>gedeeld door</b> x:<br>$6 : (-3) + 1 = -2 + 1 = -1$<br>Een breukstreep is delen. Check: bij een hyperbool worden de getallen kleiner als x groter wordt, niet steeds groter.'}}),
 mk('tg3g','tg3',k=>TB('wort',1,2,-3),[],{v:gen(()=>TB('wort'))}),
 /* T4 Tabel controleren */
 mk('tg4a','tg4',k=>FE('wort',-1,1,-1),[],{v:gen(()=>FE(pick(['wort','minx']))),nr:'Zoals je oefenopdracht H3.5'}),
 mk('tg4b','tg4',k=>FE('lin',3,-1),[],{v:gen(()=>FE('lin'))}),
 mk('tg4c','tg4',k=>FE('kw',2,-1),[],{v:gen(()=>FE('kw'))}),
 mk('tg4d','tg4',k=>FE('negkw',5),[],{v:gen(()=>FE('negkw'))}),
 mk('tg4e','tg4',k=>FE('hyp',12,0),[],{v:gen(()=>FE('hyp'))}),
 /* T5 Snijpunten */
 mk('tg5a','tg5',k=>SQ('svorm',0.5,7,-8),[],{v:gen(()=>SQ('svorm'))}),
 mk('tg5b','tg5',k=>SQ('tvorm',1,2,0),[],{v:gen(()=>SQ('tvorm'))}),
 mk('tg5c','tg5',k=>SQ('tvorm',-1,-1,2),[],{v:gen(()=>SQ('tvorm'))}),
 mk('tg5d','tg5',k=>SQ('tvorm',2,3,1),[],{v:gen(()=>SQ('tvorm'))}),
 mk('tg5e','tg5',k=>SQ('lijn',-2,3),[],{v:gen(()=>SQ(pick(['lijn','lijn','hor'])))}),
 mk('tg5f','tg5',k=>SQ('wortx',1,2,3),[],{v:gen(()=>SQ('wortx'))}),
 mk('tg5g','tg5',k=>SQ('wortx',-1,1,2),[],{v:gen(()=>SQ('wortx'))}),
 mk('tg5h','tg5',k=>SQ('hypx',0),[],{v:gen(()=>SQ('hypx'))}),
 mk('tg5i','tg5',k=>SQ('hypx',2,-3),[],{v:gen(()=>SQ('hypx')),fu:{voor:'controleer je x door hem in te vullen: komt er 0 uit?',na:'Op de x-as is $y = 0$:<br>$[[6|x]] + 2 = 0$ → $[[6|x]] = -2$<br>6 gedeeld door welk getal is $-2$? $x = 6 : -2 = -3$<br>Jij deed $-2 : 6 = -0,33$: andersom gedeeld.<br>Controle: $[[6|-3]] + 2 = -2 + 2 = 0$ ✓'}}),
 mk('tg5j','tg5',k=>SQ('worty',-1,1,-1,-1),[],{v:gen(()=>SQ('worty'))}),
 mk('tg5k','tg5',k=>SQ('worty',1,-4,2,1),[],{v:gen(()=>SQ('worty'))}),
 mk('tg5l','tg5',k=>SQ('hypy',6,0,1),[],{v:gen(()=>SQ('hypy')),fu:{voor:'op de y-as is x = 0. Mag je dat hier invullen?',na:'Op de y-as is $x = 0$. Maar bij $[[6|x]]$ mag x geen 0 zijn: delen door nul kan niet.<br>Daarom raakt de grafiek de y-as nooit: <b>0 keer</b>. De y-as is hier juist de verticale asymptoot (VA: $x = 0$).<br>Jij vulde toch $x = 0$ in en kreeg $(0, 1)$. Dat punt bestaat niet.'}}),
 mk('tg5m','tg5',k=>SQ('hypy',6,2,-1),[],{v:gen(()=>SQ('hypy'))}),
 mk('tg5n','tg5',k=>SQ('kwy',-1,4,-5),[],{v:gen(()=>SQ('kwy'))}),
 /* T6 Afdektrucje (10 dec 2026) */
 mk('tg6a','tg6',AF.plus,[2],{v:gen(()=>AF.plus())}),
 mk('tg6b','tg6',AF.plus,[-5],{v:gen(()=>AF.plus())}),
 mk('tg6c','tg6',AF.deel,[6,-3],{v:gen(()=>AF.deel())}),
 mk('tg6d','tg6',AF.deel,[-12,4],{v:gen(()=>AF.deel())}),
 mk('tg6e','tg6',AF.kw,[3],{v:gen(()=>AF.kw())}),
 mk('tg6f','tg6',k=>SQ('hypx',2,-3),[],{v:gen(()=>SQ('hypx',pick([1,-1,2,-2,3])))}),
 mk('tg6g','tg6',k=>SQ('hypx',-1,4),[],{v:gen(()=>SQ('hypx',pick([1,-1,2,-2,3])))}),
 mk('tg6h','tg6',k=>SQ('hypx',0),[],{v:gen(()=>SQ('hypx'))}),
 mk('tg6i','tg6',k=>SQ('lijn',2,-3),[],{v:gen(()=>SQ('lijn'))}),
 mk('tg6j','tg6',k=>SQ('tvorm',1,1,2),[],{v:gen(()=>SQ('tvorm',null,null,2))}),
 mk('tg6k','tg6',k=>SQ('tvorm',-2,-1,0),[],{v:gen(()=>SQ('tvorm'))}),
 mk('tg6l','tg6',k=>SQ('tvorm',2,3,1),[],{v:gen(()=>SQ('tvorm'))}),
 mk('tg6m','tg6',k=>SQ('wortx',1,-2,-3),[],{v:gen(()=>SQ('wortx'))}),
 mk('tg6n','tg6',k=>SQ('wortx',1,2,1),[],{v:gen(()=>SQ('wortx'))})
];

/* ---------- toevoegen aan wiskunde: vóór de toetsvoorbereiding, en vooraan in de leervolgorde (voorrang in het dagplan) ---------- */
const i=V.SECS.findIndex(s=>s.par==='tv');V.SECS.splice(i<0?V.SECS.length:i,0,...SECS);
V.Q.push(...Q);
Object.assign(V.SNAP,SNAP);
V.PN.tg='Oefenblok: tabellen en snijpunten';
/* app rekende 'VA: X=8' en 'x=3en y=4' fout in de paragraaftoets §3.4 van 2 dec (zie herstelGoed in engine.js) */
V.herstel=(V.herstel||[]).concat([{k:'2dec-va',goed:['h52d','h57b'],rid:'mx6eak4v'}]);
V.leer=['tg',...(V.leer||[]).filter(p=>p!=='tg')];
V.custom=Object.assign(V.custom||{},{snij:drawSnij});
V.GENT={K,G,SN,TB,FE,SQ};
/* uitleg vooraf, de eerste keer (afspraak 24 nov 2026): de minregel lezen en twee controlesommetjes */
V.intro=(V.intro||[]).concat([{id:'tg-afdek',o:['tg6'],titel:'Het afdektrucje: snijpunten met de x-as',
 html:`<p>Bij "Hoe vaak snijdt de grafiek de x-as?" gebruik je het doosje <b>achterstevoren</b>. Bij een tabel weet je x en zoek je y. Hier weet je y (dat is 0) en zoek je x.</p>
  <p><b>1. Op de x-as is $y = 0$.</b> De x-as is de liggende lijn op hoogte 0. Schrijf: $[[6|x]] + 2 = 0$.</p>
  <p><b>2. Leg je vinger op het stuk met de x.</b> Er staat nog: ${DZ()} + 2 = 0.<br>Welk getal plus 2 is 0? Probeer: $2 + 2 = 4$ ✗, $0 + 2 = 2$ ✗, $-2 + 2 = 0$ ✓.<br>Dus $[[6|x]] = -2$.</p>
  <p><b>3. Nog een keer, tot x alleen staat.</b> $6 : $${DZ()}$ = -2$. Eerst zonder minteken: $6 : 3 = 2$. Je wilt $-2$, dus $x = -3$.</p>
  <p><b>4. Controleer.</b> $6 : (-3) + 2 = -2 + 2 = 0$ ✓</p>
  <p><b>5. Tel.</b> Eén getal gevonden: 1 keer, het punt $(-3, 0)$.</p>
  <p><b>Geen getal te vinden?</b> 0 keer. Een breuk met een getal boven is nooit 0 (6 koekjes verdelen: iedereen krijgt iets). Een wortel en een kwadraat zijn nooit negatief.<br><b>Een kwadraat dat 9 moet zijn?</b> $3 · 3$ én $(-3) · (-3)$: twee getallen, 2 keer.</p>`,
 check:[{q:'Welk getal plus 3 is 0?',v:-3,u:'$-3 + 3 = 0$ ✓',fout:[[3,'Probeer het: $3 + 3 = 6$, geen 0. Je hebt $-3$ nodig: $-3 + 3 = 0$.']]},
  {q:'12 gedeeld door welk getal is $-4$?',v:-3,u:'Zonder mintekens: $12 : 3 = 4$. Je wilt $-4$, dus $-3$: $12 : (-3) = -4$ ✓',fout:[[3,'Bijna: $12 : 3 = 4$, niet $-4$. Het minteken moet erbij: $-3$.'],[-48,'Je rekende keer. Gedeeld door: $12 : (-3) = -4$.']]}],
 nog:`<p>Nog één keer kort: <b>vinger op het stuk met de x</b>, en vraag: <b>welk getal moet hier staan?</b> Probeer gewoon een paar getallen.</p><p>${DZ()} + 3 = 0 → $-3$, want $-3 + 3 = 0$.</p><p>$12 : $${DZ()}$ = -4$ → eerst $12 : 3 = 4$, dan het minteken erbij: $-3$.</p>`},
 {id:'tg-doosje',o:[...SECS.map(s=>s.id),'ot1','ot2','ot3','ot4','ot5'],titel:'Het trucje: het doosje',
 html:`<p>Bijna al je foutjes bij tabellen komen door één ding: <b>een minteken dat wegvalt of omdraait.</b> Daarom voelt een tabel eng: het zijn zes sommetjes achter elkaar, en als er één misgaat, ziet je grafiek er raar uit. Met het doosje gebeurt dat niet meer.</p>
  <p><b>1. Maak van elke x een leeg doosje.</b><br>$y = -x + 3$ wordt y = ${MD()} + 3</p>
  <p><b>2. Zet het getal erin, mét zijn teken.</b><br>$x = -2$: ${MD('−2')} + 3</p>
  <p><b>3. Een min vóór het doosje = het tegenovergestelde van wat erin zit.</b><br>Het tegenovergestelde van $-2$ is $2$, dus $2 + 3 = 5$.</p>
  <p><b>4. Terugrekenen? Vraag: welk getal moet in het doosje?</b><br>$(x + 8) = 0$: ${DZ('?')} + 8 = 0, dus $x = -8$.<br>$-x = -7$: het tegenovergestelde van x is $-7$, dus $x = 7$. Delen door $-1$ hoeft niet.</p>
  <p><b>5. Controleer.</b> Vul je antwoord terug in. En kijk of je tabel een patroon heeft: een lijn maakt even grote stappen, een parabool is links en rechts van de top hetzelfde, bij een hyperbool hoort bij $-x$ de tegengestelde y.</p>
  <p>Teken het doosje ook echt op je toetsblad, vooral bij een negatieve x.</p>`,
 check:[{q:'Reken uit met het doosje: $-x + 3$ bij $x = -2$.',v:5,u:'−(−2) + 3 = 2 + 3 = 5.',fout:[[1,'Je rekende $-2 + 3$: het minteken vóór het doosje viel weg. In het doosje staat $-2$, het tegenovergestelde is $2$. Dus $2 + 3 = 5$.']]},
  {q:'Welk getal moet in het doosje zodat $(x + 8) = 0$?',v:-8,u:'$-8 + 8 = 0$ ✓, dus $x = -8$.',fout:[[8,'Vul 8 in: $8 + 8 = 16$, geen 0. Je hebt $-8$ nodig: $-8 + 8 = 0$.']]}],
 nog:`<p>Nog één keer kort:</p><p>y = ${MD()} + 3 &nbsp;→&nbsp; zet het getal erin mét teken &nbsp;→&nbsp; ${MD('−2')} + 3 = 2 + 3 = 5.</p><p>Bij $(x + 8) = 0$: welk getal plus 8 is 0? Dat is $-8$.</p>`},
 {id:'tg-min',o:SECS.map(s=>s.id),titel:'De minregel: −x met een negatief getal',
 html:`<p><b>$-x$ betekent: het tegenovergestelde van x.</b> Is x positief, dan wordt $-x$ negatief. Is x negatief, dan wordt $-x$ positief.</p>
  <p>$x = 3$ → $-x = -3$<br>$x = -3$ → $-x = -(-3) = 3$ &nbsp;(twee mintekens: plus)</p>
  <p><b>Vul daarom altijd in mét haakjes.</b> $-x + 1$ met $x = -3$ wordt $-(-3) + 1 = 3 + 1 = 4$.<br>Zonder haakjes schrijf je snel $-3 + 1$, en dan verdwijnt er een minteken. Dat gebeurde bij je oefenopdracht.</p>
  <p><b>Een vergelijking met $-x$:</b> $-x + 1 = 0$ → $-x = -1$ → $x = 1$. Het laatste minteken draait het om. Controleer door in te vullen: $x = 1$ geeft $-(1) + 1 = -1 + 1 = 0$ ✓. Er staat maar één minteken, want x is positief.</p>
  <p><b>Kwadraat:</b> $(-3)^2 = 9$, maar $-3^2 = -9$. En $-x^2$ met $x = -3$ is $-(-3)^2 = -9$: eerst het kwadraat, dan het minteken.</p>`,
 check:[{q:'Reken uit: $-x$ bij $x = -4$.',v:4,u:'$-x = -(-4) = 4$. Twee mintekens: plus.',fout:[[-4,'Je schreef de $-4$ gewoon over. Maar $-x$ is het tegenovergestelde: $-(-4) = 4$.']]},
  {q:'Voor welke x is $-x + 1 = 0$?',v:1,u:'$-x = -1$, dus $x = 1$. Controle: $-1 + 1 = 0$ ✓.',fout:[[-1,'Vul $x = -1$ in: $-(-1) + 1 = 1 + 1 = 2$. Geen 0. Bij $-x = -1$ hoort $x = 1$.']]}],
 nog:`<p>Zie $-x$ als: <b>draai het teken van x om</b>.</p><p>$x = -4$: draai om → $4$.<br>$x = 5$: draai om → $-5$.</p><p>Schrijf bij het invullen altijd haakjes: $-(-4)$. Dan zie je de twee mintekens staan, en twee mintekens worden plus.</p><p>Bij $-x = -1$: draai beide kanten om → $x = 1$.</p>`}]);
})();
