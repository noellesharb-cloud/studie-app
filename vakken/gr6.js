/* Grieks, aanvulling (1 dec 2026): verbuigingsgroep en genitivus enkelvoud van alle zelfstandige naamwoorden uit les 2 t/m 11.
   Aanleiding: aangepaste leerstofchecklist TW2 (meneer Rooijers, 2D/2E), onderdeel 2 Woorden:
   'Ik weet van alle zelfstandige naamwoorden uit les 2 t/m 11 volgens welke verbuigingsgroep ze worden verbogen' en
   'Ik ken de genitivus enkelvoud van alle zelfstandige naamwoorden uit les 2 t/m 11 die volgens verbuigingsgroep 3 worden verbogen'.
   Woorden uit de woordenlijsten in gr.js, gr2.js en gr4.js (les 1, 5, 7 en 10 hebben geen lijst). Staat onder par 'th2'
   (grammatica herhalen), dus open zonder huiswerk. Distractors bij de genitivus zijn echte andere vormen van hetzelfde woord. */
(()=>{
const V=VAKDATA.gr;if(!V)return;
const G=s=>`<span class="gr">${s}</span>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* [woord met lidwoord, betekenis, les, groep] */
const N=[
 ['ἡ γῆ','land, aarde',2,1],['ὁ ποταμός','rivier',2,2],['ἡ πέτρα','rots',2,1],['τὸ δένδρον','boom',2,2],['τὸ ζῷον','levend wezen',2,2],
 ['ὁ ἄνθρωπος','mens',2,2],['ὁ θεός','god',2,2],['ἡ μάχη','strijd',2,1],['ὁ πόλεμος','oorlog',2,2],['ἡ εἰρήνη','vrede',2,1],
 ['τὸ ἀργύριον','geld',2,2],['τὸ ἔργον','werk, daad',2,2],['ἡ σχολή','vrije tijd',2,1],['ἡ θεά','godin',2,1],['ὁ κόσμος','wereld(orde)',2,2],
 ['ἡ ψυχή','schim',3,1],['ὁ βίος','leven',3,2],['ὁ ἥλιος','zon',3,2],['ὁ ἄνεμος','wind',3,2],['τὸ πεδίον','vlakte',3,2],['τὸ θηρίον','(wild) dier',3,2],
 ['ἡ ἔχιδνα','adder',3,1],['ἡ μέλιττα','bij',3,1],['τὸ ὄρνεον','vogel',3,2],['ἡ μηλέα','appelboom',3,1],['τὸ μῆλον','appel',3,2],['ὁ ἵππος','paard',3,2],
 ['ὁ ἐπίτροπος','opzichter',3,2],['ὁ κέραμος','klei',3,2],['ὁ τύπος','beeld',3,2],
 ['τὸ τέκνον','kind',4,2],['ἡ κόρη','meisje',4,1],['ὁ νεανίσκος','jongen',4,2],['ὁ θρόνος','troon',4,2],['ὁ στόμαχος','maag',4,2],['ἡ λύπη','verdriet',4,1],
 ['ὁ δόλος','list',4,2],['ὁ υἱός','zoon',4,2],['ἡ Νύμφη','Nimf',4,1],['ὁ λίθος','steen',4,2],['ὁ ἀδελφός','broer',4,2],['ἡ ἀδελφή','zus',4,1],
 ['ὁ ἡγεμών, ἡγεμόνος','leider',6,3],['ἡ γυνή, γυναικός','vrouw',6,3],['τὸ ὄνομα, ὀνόματος','naam',6,3],['ἡ τρίαινα','drietand',6,1],['τὸ πῦρ, πυρός','vuur',6,3],
 ['ἡ ἀξίνη','bijl',6,1],['τὸ ὄργανον','muziekinstrument',6,2],['τὸ φῶς, φωτός','licht',6,3],['ἡ τέχνη','kunst, vaardigheid',6,1],['τὸ δόρυ, δόρατος','lans',6,3],
 ['ἡ ἀσπίς, ἀσπίδος','schild',6,3],['ὁ Ἕλλην, Ἕλληνος','Griek',6,3],['τὸ πρᾶγμα, πράγματος','zaak',6,3],['ἡ μήτηρ, μητρός','moeder',6,3],['ὁ πατήρ, πατρός','vader',6,3],
 ['ἡ κεφαλή','hoofd',6,1],['ἡ ἐσθής, ἐσθῆτος','kleding',6,3],['ἡ θυγάτηρ, θυγατρός','dochter',6,3],
 ['ἡ Ἑλλάς, Ἑλλάδος','Griekenland',8,3],['ὁ στόλος','expeditie',8,2],['ὁ ναυπηγός','scheepsbouwer',8,2],['ὁ λιμήν, λιμένος','haven',8,3],['τὸ πλοῖον','schip',8,2],
 ['ὁ φίλος','vriend',8,2],['ὁ κίνδυνος','gevaar',8,2],['ἡ ᾠδή','lied',8,1],['τὸ τόξον','boog',8,2],['ἡ σοφία','wijsheid',8,1],['ἡ θάλαττα','zee',8,1],
 ['ἡ Κολχίς, Κολχίδος','Kolchis',8,3],['τὸ κῴδιον','vlies',8,2],['ἡ τιμή','eer',8,1],
 ['ὁ γέρων, γέροντος','oude man',9,3],['ἡ δίκη','straf',9,1],['τὸ δεῖπνον','maaltijd',9,2],['ἡ πέλεια','duif',9,1],['ὁ λόγος','woord, verhaal',9,2],
 ['τὸ ὀρροπυγίον','staart',9,2],['ἡ πρύμνη','achtersteven',9,1],['ἡ ὁδός','weg',9,2],
 ['ὁ οἶκος','huis',11,2],['ἡ Βρισηΐς, Βρισηΐδος','Briseïs',11,3],['ὁ ἔλαφος','hert',11,2],['ἡ καρδία','hart',11,1],['ὁ οἶνος','wijn',11,2]];
/* groep 3: nominativus → [genitivus, dativus ev, accusativus ev, nom mv (onzijdig: nom/acc mv en gen mv)] */
const G3={'ἡγεμών':['ἡγεμόνος','ἡγεμόνι','ἡγεμόνα','ἡγεμόνες'],'γυνή':['γυναικός','γυναικί','γυναῖκα','γυναῖκες'],'ὄνομα':['ὀνόματος','ὀνόματι','ὀνόματα','ὀνομάτων'],
 'πῦρ':['πυρός','πυρί','πυρά','πυρῶν'],'φῶς':['φωτός','φωτί','φῶτα','φώτων'],'δόρυ':['δόρατος','δόρατι','δόρατα','δοράτων'],'ἀσπίς':['ἀσπίδος','ἀσπίδι','ἀσπίδα','ἀσπίδες'],
 'Ἕλλην':['Ἕλληνος','Ἕλληνι','Ἕλληνα','Ἕλληνες'],'πρᾶγμα':['πράγματος','πράγματι','πράγματα','πραγμάτων'],'μήτηρ':['μητρός','μητρί','μητέρα','μητέρες'],
 'πατήρ':['πατρός','πατρί','πατέρα','πατέρες'],'ἐσθής':['ἐσθῆτος','ἐσθῆτι','ἐσθῆτα','ἐσθῆτες'],'θυγάτηρ':['θυγατρός','θυγατρί','θυγατέρα','θυγατέρες'],
 'Ἑλλάς':['Ἑλλάδος','Ἑλλάδι','Ἑλλάδα','Ἑλλάδες'],'λιμήν':['λιμένος','λιμένι','λιμένα','λιμένες'],'Κολχίς':['Κολχίδος','Κολχίδι','Κολχίδα','Κολχίδες'],
 'γέρων':['γέροντος','γέροντι','γέροντα','γέροντες'],'Βρισηΐς':['Βρισηΐδος','Βρισηΐδι','Βρισηΐδα','Βρισηΐδες']};
const ONZ=w=>w.startsWith('τὸ');
const kaal=w=>w.split(',')[0];                 /* zonder genitivus: zo vraagt de toets naar de groep */
const nom=w=>kaal(w).replace(/^(ὁ|ἡ|τὸ) /,'');
/* uitgang genitivus ev: groep 1 -ης of -ας (-ας na ε, ι, ρ), groep 2 -ου, groep 3 -ος */
const gen1=w=>/[εέιίρ][αάᾶ]$/.test(nom(w))?'-ας':'-ης';
const WAAROM={1:'vrouwelijk op -η of -α: verbogen zoals μάχη of θεά',2:'op -ος (meestal mannelijk) of -ον (onzijdig): verbogen zoals θεός of τέκνον',
 3:'genitivus op -ος met een andere stam: de stam haal je uit de genitivus'};
const SECS=[{id:'vg',par:'th2',nr:'W',name:'Verbuigingsgroep en genitivus · woorden les 2 t/m 11',c:'--c3',
 sub:'Checklist TW2: groep van elk zelfstandig naamwoord, genitivus ev van groep 3',
 rules:[[G('groep 1'),'vrouwelijk op -η / -α','gen ev -ης / -ας (-ας na ε, ι, ρ): ἡ δίκη, τῆς δίκης · ἡ καρδία, τῆς καρδίας'],
  [G('groep 2'),'-ος (mnl, soms vrl: ἡ ὁδός) en -ον (onz)','gen ev -ου: ὁ λόγος, τοῦ λόγου · τὸ δεῖπνον, τοῦ δείπνου'],
  [G('groep 3'),'staat in de woordenlijst mét genitivus','gen ev -ος, stam uit de genitivus: ὁ γέρων, γέροντος → γεροντ-'],
  ['Let op','ἡ ὁδός is vrouwelijk, maar groep 2','ἡ γυνή eindigt op -η, maar is groep 3 (γυναικός)'],
  ...Object.keys(G3).map(w=>[G(w),G(G3[w][0]),'stam '+G(G3[w][0].replace(/ος$|ός$/,'')+'-')])]}];
const Q=[];
N.forEach(([w,nl,les,gr],i)=>{
 const opts=[1,2,3].filter(x=>x!==gr);
 const uitg=gr===1?gen1(w):gr===2?'-ου':'-ος';
 Q.push({id:'vg'+i,o:'vg',nr:'Les '+les,mc:1,
  q:`Volgens welke verbuigingsgroep wordt ${G(kaal(w))} (${nl}) verbogen?`,a:'groep '+gr,
  f:opts.map(x=>['groep '+x,`Groep ${x}: ${WAAROM[x]}.`]),
  u:`${G(w)}: <b>groep ${gr}</b>, ${WAAROM[gr]}. Genitivus enkelvoud op <b>${uitg}</b>.`,
  v:{q:`Hoe eindigt de genitivus enkelvoud van ${G(kaal(w))} (${nl})?`,a:uitg,
   f:(gr===1?['-ου','-ος']:gr===2?['-ος','-ης']:['-ου','-ης']).map(x=>[x,x==='-ου'?'-ου is groep 2.':x==='-ος'?'-ος is groep 3.':'-ης is groep 1.'])}});
 if(gr===3){const n=nom(w),F=G3[n],lw=w.split(',')[0];
  const nm=ONZ(w)?['dativus ev','nom/acc mv','genitivus mv']:['dativus ev','accusativus ev','nominativus mv'];
  const andere=shuf(Object.keys(G3).filter(x=>x!==n)).slice(0,3);
  Q.push({id:'vgg'+i,o:'vg',nr:'Les '+les,q:`Wat is de genitivus enkelvoud van ${G(lw)} (${nl})?`,
   tv:`Schrijf de genitivus enkelvoud op van ${G(lw)} (${nl}).`,a:G(F[0]),
   f:F.slice(1).map((x,j)=>[G(x),`${G(x)} is de ${nm[j]}.`]),
   u:`${G(lw)}, ${G(F[0])}: stam ${G(F[0].replace(/ος$|ός$/,'')+'-')}. Die stam zie je niet aan de nominativus, daarom moet je de genitivus uit je hoofd kennen.`,
   v:{q:`${G(F[0])} is een genitivus enkelvoud. Van welk woord?`,a:G(lw),f:andere.map(x=>[G(x),`Daarvan is de genitivus ${G(G3[x][0])}.`])}})}});
/* D-toets 24 nov: bij ἡ ὁδός geen groep ingevuld, bij λιμήν 'λιμηνος' geschreven */
{const fu=(w,id,x)=>{const i=N.findIndex(n=>kaal(n[0])===w);const q=Q.find(q=>q.id===id+i);if(q)q.fu=x};
 fu('ἡ ὁδός','vg',{voor:'Kijk naar de uitgang, niet naar het lidwoord.',na:'Op de D-toets liet je de groep bij ἡ ὁδός open. ἡ ὁδός is vrouwelijk, maar eindigt op -ος: <b>groep 2</b>, net als ὁ λόγος (τῆς ὁδοῦ).'});
 fu('ὁ λιμήν','vgg',{voor:'Let op de klinker in de stam.',na:'Op de D-toets schreef je λιμηνος. De η van λιμήν wordt in de andere naamvallen een ε: <b>λιμένος</b> (stam λιμεν-).'});}
V.SECS.push(...SECS);V.Q.push(...Q);
/* direct na het onderdeel 6.1 Verbuigen en verbuigingsgroepen */
{const k=V.SECS.findIndex(s=>s.id==='g61'),me=V.SECS.findIndex(s=>s.id==='vg');
 if(k>=0&&me>k+1){const [s]=V.SECS.splice(me,1);V.SECS.splice(k+1,0,s)}}
})();
