/* ============================================================
   Oefentoets op papier (afspraak met de ouder, 28 nov 2026).
   De ouder print de dag voor de toets een oefentoets uit de app, die ze zonder boek en zonder app op papier maakt.
   Ook bruikbaar om haar te overhoren: de vragen staan bovenaan, de antwoorden op een aparte bladzijde.
   - Vragen uit de toetsstof (vinkjes in Cijfers), eerst haar foute vragen (hooguit 6), dan uit elk onderdeel minstens één.
   - Zoals op de toets: zelf opschrijven. Open versies (q.open) en open vragen met kernpunten; meerkeuze alleen waar de keuzes bij de
     vraag horen (mc:1, plaatjes, ja/nee). Sommen (wi, na) met de uitwerking bij de antwoorden.
   - Eigen vraagsoorten (kaart, rijtjes bouwen, zinnen bouwen, tekenen) en vakjes (tvIn) blijven in de app: niet op papier.
   - Wiskunde en natuurkunde 12 vragen (uitwerken kost tijd), andere vakken 20.
   ============================================================ */
window.PrintToets=(()=>{
  const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  const F=s=>typeof fmt==='function'?fmt(s):esc(s);
  const svg=x=>/<svg/i.test(String(x??''));
  const fTxt=f=>Array.isArray(f)?f[0]:f;
  const REKEN={wi:1,na:1};
  const lijst=k=>Array.isArray(k)&&k.length?`<ul class="pv-k">${k.map(x=>`<li>${F(x)}</li>`).join('')}</ul>`:'';
  /* hoe een vraag op papier komt; null = alleen in de app */
  /* bronnen (3 dec 2026): een getekende bron staat vóór de vraag in q.q. De toetsvorm-tekst (q.tv) en de open versie (q.open.q)
     hebben hem niet, dus zonder dit viel de kaart weg op papier. Verwijst een vraag naar een bron uit het boek of de atlas die niet
     in de app staat, dan kan hij niet op papier (zonder boek): die vragen laat de print weg. */
  const BRON_RE=/^\s*(?:<figure class="bron[\s\S]*?<\/figure>|<svg[\s\S]*?<\/svg>)\s*/i;
  const eigenBron=h=>{let b='',m;h=String(h||'');while((m=h.match(BRON_RE))){b+=m[0];h=h.slice(m[0].length)}return b};
  const heeftBron=h=>/<(svg|img|figure|table)|bronbox/i.test(String(h||''));
  const boekBron=h=>{const t=String(h||'').replace(/<[^>]+>/g,' ');return /\b(bron|kaart|figuur|afbeelding)\s+W?\d/i.test(t)||/\batlas/i.test(t)};
  function vorm(q){const v=vorm0(q);if(!v)return v;
    const b=eigenBron(q.q);if(b&&!heeftBron(v.q))v.q=b+v.q;
    if(!heeftBron(v.q)&&boekBron(v.q))return null;
    return v}
  function vorm0(q){
    if(q.type||q.tvIn)return null;
    if(/\(plaatje\)/.test(q.q||''))return null;
    if(q.open&&q.open.k)return {q:q.open.q||q.q,soort:'open',ant:lijst(q.open.k)};
    if(q.t==='open')return {q:q.q,soort:'open',ant:lijst(q.k)+(q.vb&&q.vb[0]?`<p class="pv-vb"><i>Voorbeeld:</i> ${F(q.vb[0])}</p>`:'')};
    const st=q.st&&q.st.length?`<ol class="pv-st">${q.st.map(x=>x.s?`<li>${F(x.s)}</li>`:'').join('')}</ol>`:'';
    const f=Array.isArray(q.f)?q.f.map(fTxt):[];
    const keuze=q.mc||svg(q.a)||f.some(svg)||f.length===1||/^(kies|welk antwoord|welke uitspraak|welke van)/i.test(q.tv?'':(q.q||''));
    if(keuze&&f.length)return {q:q.q,soort:'mc',opts:shuf([q.a,...f]),ant:F(q.a)+st};
    const tekst=q.tv||q.q;
    return {q:tekst,soort:st?'reken':String(q.a||'').replace(/<[^>]+>/g,'').length>45?'open':'kort',ant:F(q.a)+st};
  }
  function kies(vid,t,st){const V=VAKDATA[vid];if(!V)return [];if(typeof V.vers==='function')V.vers();
    /* V.printKies (Engels, 2 dec 2026): het vak kiest zelf, bijv. hele leesteksten met hun vragen (x.pre = tekst boven de vraag) */
    if(typeof V.printKies==='function'){const L=V.printKies({fout:new Set(st&&st.wrong||[]),vorm,shuf});if(L&&L.length)return L}
    const al=Oefen.allePars(vid),ps=t&&t.stof&&t.stof.some(p=>al.includes(p))?al.filter(p=>t.stof.includes(p)):al;
    let S=V.SECS.filter(s=>s.par!=='mix'&&ps.includes(s.par)&&!(V.basis&&s.par===V.basis.par)&&!(V.nietInToets||[]).includes(s.id));
    /* V.printPar (wiskunde: 'ot', de oefentoets zoals bij de docent): heeft een vak een onderdeel dat precies de vorm van de toets heeft, dan alleen dat */
    if(V.printPar&&S.some(s=>s.par===V.printPar))S=S.filter(s=>s.par===V.printPar);
    const si=new Map(S.map((s,i)=>[s.id,i]));
    const pool=V.Q.filter(q=>si.has(q.o)).map(q=>({q,v:vorm(q)})).filter(x=>x.v);
    const N=V.printN||(REKEN[vid]?12:20),uit=[],soort=x=>x.q.id.replace(/\d+$/,''),neem=x=>{if(x&&!uit.includes(x)&&uit.length<N)uit.push(x)};
    const fout=new Set(st&&st.wrong||[]);
    /* V.printMoet (natuurkunde, 9 dec 2026): onderdelen met echte rekensommen komen er altijd in, met een som met getallen.
       Fout: 12 vragen voor 17 onderdelen, op volgorde van het boek, dus de warmtesommen van §5.1 (kelvin/Fahrenheit, Q = m × c × ΔT,
       smeltwarmte) vielen bijna altijd weg. */
    const som=x=>x.v.soort==='reken'&&/\d/.test(String(x.q.q||'').replace(/<[^>]+>/g,''));
    (V.printMoet||[]).forEach(id=>{const l=shuf(pool.filter(x=>x.q.o===id&&!uit.includes(x)));neem(l.find(som)||l[0])});
    shuf(pool.filter(x=>fout.has(x.q.id))).slice(0,REKEN[vid]?4:6).forEach(neem);
    /* elke paragraaf van de toetsstof minstens één vraag */
    [...new Set(S.map(s=>s.par))].forEach(pr=>{if(uit.some(x=>(secOf(V,x.q.o)||{}).par===pr))return;const l=shuf(pool.filter(x=>(secOf(V,x.q.o)||{}).par===pr&&!uit.includes(x)));neem(l.find(x=>x.v.soort==='open')||l[0])});
    /* uit elk onderdeel minstens één, met voorkeur voor een open vraag (op de toets de meeste punten) */
    S.forEach(s=>{if(uit.some(x=>x.q.o===s.id))return;const l=shuf(pool.filter(x=>x.q.o===s.id&&!uit.includes(x)));neem(l.find(x=>x.v.soort==='open')||l[0])});
    /* daarna eerst soorten die er nog niet in zitten (gegenereerde sommen: ot2top1, ot2top2 … zijn dezelfde soort) */
    shuf(pool.filter(x=>!uit.includes(x))).sort((a,b)=>uit.some(y=>soort(y)===soort(a))-uit.some(y=>soort(y)===soort(b))).forEach(x=>{if(!uit.some(y=>soort(y)===soort(x)))neem(x)});
    shuf(pool.filter(x=>!uit.includes(x))).forEach(neem);
    return uit.sort((a,b)=>si.get(a.q.o)-si.get(b.q.o)).map(x=>Object.assign({},x,{fout:fout.has(x.q.id),par:(secOf(V,x.q.o)||{}).par}))}
  const secOf=(V,id)=>V.SECS.find(s=>s.id===id);
  const regels=n=>`<div class="pv-l">${'<span></span>'.repeat(n)}</div>`;
  const LET='abcdef';
  function html(vid,t,lijstQ,o){lijstQ=lijstQ.concat(o.extra||[]);const V=VAKDATA[vid],PN=V.PN||{},min=Math.max(30,Math.min(60,Math.round(lijstQ.reduce((a,x)=>a+({open:3,reken:5,kort:1.5,mc:1,teken:6}[x.v.soort]||2),0)/5)*5));
    const vr=lijstQ.map((x,i)=>`${x.pre?`<li class="pv-tk">${x.pre}</li>`:''}<li class="pv-v" value="${i+1}"><div class="pv-q">${F(x.v.q)}</div>${x.v.soort==='mc'?`<ol class="pv-o">${x.v.opts.map((op,j)=>`<li><b>${LET[j]}</b> ${F(op)}</li>`).join('')}</ol>`:''}${x.v.soort==='teken'?'<div class="pv-g"></div>':regels({open:4,reken:6,kort:1,mc:0}[x.v.soort]??2)}</li>`).join('');
    const an=lijstQ.map((x,i)=>`<li><div class="pv-a">${x.v.ant}</div><small class="pv-p">${esc(PN[x.par]||x.par||'')}${x.fout?' · stond bij je foute vragen':''}</small></li>`).join('');
    return `<div class="pv-bar"><b>Oefentoets ${esc(V.naam)}</b><span class="pv-knop"><button class="btn" id="pv-print">Printen</button><button class="btn ghost" id="pv-nieuw">Andere vragen</button><button class="btn ghost" id="pv-dicht">Sluiten</button></span>
      <small>Print hem, of gebruik hem om haar te overhoren: vragen bovenaan, antwoorden op de laatste bladzijde. Elke keer andere vragen; haar foute vragen komen eerst.</small></div>
    <div class="pv-blad">
      <h1>Oefentoets ${esc(V.naam)}</h1>
      <p class="pv-sub">${esc(o.toets||'')}${o.datum?' · toets op '+esc(o.datum):''} · ${lijstQ.length} vragen · ongeveer ${min} minuten</p>
      <p class="pv-naam">Naam: ______________________ &nbsp; Datum: ____________</p>
      <p class="pv-uitleg">Zonder boek en zonder app, net als op de echte toets. Schrijf alles op${REKEN[vid]?', ook je tussenstappen en de eenheid':', in hele zinnen als het om uitleg gaat'}. Weet je iets niet? Sla het over en ga door; aan het eind kijk je het na.</p>
      <ol class="pv-lijst">${vr}</ol>
      <div class="pv-ant"><h2>Antwoorden</h2>
        <p class="pv-uitleg">Kijk na met een pen in een andere kleur. Bij een uitlegvraag: de kernpunten moeten erin staan, in je eigen woorden. Onder elk antwoord staat het onderdeel: wat fout ging, leer je daarna opnieuw in de app.</p>
        <ol class="pv-lijst">${an}</ol>
        <p class="pv-score">Goed: ______ van ${lijstQ.length}</p></div>
    </div>`}
  function toon(vid,t,st,o){const L=kies(vid,t,st),V=VAKDATA[vid];o=Object.assign({},o,{extra:typeof V.printExtra==='function'?V.printExtra().map(e=>({q:{id:'x',o:''},v:Object.assign({},e,{ant:F(e.ant)}),par:e.par})):[]});if(!L.length){alert('Voor dit vak zijn er (nog) geen vragen die op papier kunnen.');return}
    let el=document.getElementById('pv');if(!el){el=document.createElement('div');el.id='pv';document.body.appendChild(el)}
    el.innerHTML=html(vid,t,L,o||{});document.body.classList.add('pv-aan');el.scrollTop=0;scrollTo(0,0);
    el.querySelector('#pv-print').onclick=()=>window.print();
    el.querySelector('#pv-nieuw').onclick=()=>toon(vid,t,st,o);
    el.querySelector('#pv-dicht').onclick=()=>{document.body.classList.remove('pv-aan');el.remove()}}
  return {toon,kies,vorm};
})();
