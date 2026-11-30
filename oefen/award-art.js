/* Awards in mangastijl (30 nov 2026). Eigen ontwerpen, geen bestaande personages of plaatjes (de repo is openbaar).
   Elke award krijgt een ontwerp dat ze nog niet heeft (willekeurig); zijn ze allemaal geweest, dan begint het opnieuw.
   Elk ontwerp: {id, naam, jp (Japanse tekst), uitleg (betekenis), svg()} met viewBox 0 0 200 200. */
(function(){
const INK='#1b1b22',W='#fff',GOUD='#f5b91c',GOUD2='#ffd75e',ROOD='#e0352b';
const JP="font-family:'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Yu Gothic',sans-serif;font-weight:900";
const EN="font-family:'Arial Black','Impact',system-ui,sans-serif;font-weight:900";
/* vaste 'willekeur' zodat een ontwerp er elke keer hetzelfde uitziet */
function rnd(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280}}
function lijnen(cx,cy,n,r0,kleur,seed,dik){const r=rnd(seed);let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+r()*0.05,w=(dik||0.018)*(0.4+r()),R=r0+r()*25,
  p=(ang,rad)=>`${(cx+Math.cos(ang)*rad).toFixed(1)},${(cy+Math.sin(ang)*rad).toFixed(1)}`;d+=`M${p(a-w,170)}L${p(a,R)}L${p(a+w,170)}Z`}return `<path d="${d}" fill="${kleur}"/>`}
function knal(cx,cy,n,r1,r2,seed){const r=rnd(seed);const pt=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,rad=i%2?r2*(0.85+r()*0.3):r1*(0.85+r()*0.35);pt.push((cx+Math.cos(a)*rad).toFixed(1)+','+(cy+Math.sin(a)*rad).toFixed(1))}return pt.join(' ')}
const raster=(id,kleur)=>`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="${kleur||INK}"/></pattern>`;
const beker=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
  <path d="M-22 -28c-14 0-16 18-2 22M22 -28c14 0 16 18 2 22" fill="none" stroke-width="5"/>
  <path d="M-24 -32h48v16a24 24 0 0 1-48 0z" fill="${GOUD}"/><path d="M-15 -26v10a14 14 0 0 0 6 11" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>
  <path d="M-6 8h12v12h-12z" fill="${GOUD}"/><rect x="-18" y="20" width="36" height="10" rx="2" fill="${INK}"/></g>`;
const tekst=(x,y,t,size,fill,stroke,rot,font,extra)=>`<text x="${x}" y="${y}" text-anchor="middle" style="${font||JP}" font-size="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${size/7}" paint-order="stroke" stroke-linejoin="round"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}${extra||''}>${t}</text>`;
const sterretje=(x,y,s,k)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10L2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z" fill="${k||W}"/>`;
const lint=(x,y0,y1,k)=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M${x-26} ${y0}h14l${14} ${y1-y0}h-6z" fill="${k||ROOD}"/><path d="M${x+26} ${y0}h-14l${-14} ${y1-y0}h6z" fill="${k||'#c42a22'}"/></g>`;
const rand=`<rect x="3" y="3" width="194" height="194" rx="6" fill="none" stroke="${INK}" stroke-width="6"/>`;

const ART=[
{id:'goukaku',naam:'Doorbraak',jp:'合格',uitleg:'合格 (gōkaku) betekent "geslaagd". Dat staat in Japan op de uitslag als je voor een toelatingsexamen bent geslaagd.',
 svg:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="${W}"/>${lijnen(100,108,70,48,INK,7)}
  <circle cx="100" cy="108" r="52" fill="${W}"/>${beker(100,112,1.55)}
  ${tekst(150,48,'合格!',34,INK,W,-8)}${tekst(100,184,'AWARD!',28,ROOD,W,-5,EN)}${sterretje(40,60,1.2,INK)}${sterretje(160,150,0.9,INK)}${rand}</svg>`},
{id:'daruma',naam:'Daruma',jp:'必勝',uitleg:'Een daruma krijgt eerst geen ogen. Kies je een doel, dan kleur je één oog in. Heb je het doel gehaald, dan kleur je het tweede oog in. Deze heeft er dus twee!',
 svg:()=>`<svg viewBox="0 0 200 200"><defs>${raster('dr','#f3c9c4')}</defs><rect width="200" height="200" fill="#fff6e8"/><rect width="200" height="200" fill="url(#dr)" opacity=".7"/>
  ${lijnen(100,110,40,70,'#f0b4ad',3,0.03)}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
   <path d="M100 30c40 0 62 32 62 72 0 42-26 66-62 66s-62-24-62-66c0-40 22-72 62-72z" fill="${ROOD}"/>
   <path d="M100 52c24 0 38 14 38 32 0 16-14 28-38 28s-38-12-38-28c0-18 14-32 38-32z" fill="#fff3e3"/>
   <circle cx="84" cy="82" r="10" fill="${W}"/><circle cx="116" cy="82" r="10" fill="${W}"/>
   <circle cx="84" cy="82" r="6" fill="${INK}"/><circle cx="116" cy="82" r="6" fill="${INK}"/>
   <path d="M72 66q12-8 22 0M106 66q12-8 22 0" fill="none" stroke-width="5" stroke-linecap="round"/>
   <path d="M90 100q10 6 20 0" fill="none" stroke-linecap="round"/>
   <path d="M64 120q36 20 72 0" fill="none" stroke="${GOUD}" stroke-width="5"/></g>
  ${tekst(100,152,'必勝',26,GOUD2,INK)}<circle cx="86" cy="80" r="2" fill="${W}"/><circle cx="118" cy="80" r="2" fill="${W}"/>
  ${tekst(160,40,'目標達成',16,INK,W,10)}${rand}</svg>`},
{id:'koi',naam:'Koi bij de waterval',jp:'登竜門',uitleg:'Een Japanse legende: een koi die tegen de waterval op blijft zwemmen tot hij bovenaan komt, verandert in een draak. 登竜門 (tōryūmon) betekent "de poort naar succes". Gaat over doorzetten.',
 svg:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#dff1fb"/>
  <path d="M120 0h80v200h-80z" fill="#a9daf2"/>${[128,140,152,166,180,192].map((x,i)=>`<path d="M${x} 0v200" stroke="${W}" stroke-width="${2+i%3}" opacity=".9"/>`).join('')}
  <path d="M0 170q30-14 60 0t60 0 80 0v30H0z" fill="#7cc4e8" stroke="${INK}" stroke-width="3"/>
  ${[[40,150],[70,140],[100,152],[24,132]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${W}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
  <g transform="rotate(-40 100 100) translate(200 0) scale(-1 1)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
   <path d="M40 100c20-26 70-30 100-6-30 26-80 26-100 6z" fill="#ff8a3d"/>
   <path d="M136 94l26-20-6 22 6 22z" fill="#ff8a3d"/>
   <path d="M70 84c10 6 10 26 0 32M96 80c8 8 8 30 0 38" fill="${W}" stroke-width="3"/>
   <path d="M86 112l10 16 8-14" fill="#ff8a3d"/><circle cx="54" cy="96" r="4" fill="${INK}"/>
   <path d="M42 104q-10 8-14 4M44 106q-6 12-12 12" fill="none" stroke-width="3" stroke-linecap="round"/></g>
  ${sterretje(160,40,1.4,GOUD)}${sterretje(176,70,0.9,GOUD)}${sterretje(146,22,0.8,GOUD)}
  ${tekst(52,44,'登竜門',30,INK,W,-4)}${rand}</svg>`},
{id:'don',naam:'DON!',jp:'ドン!',uitleg:'ドン (don) is in manga het geluid van een grote klap, zoals wanneer iemand indrukwekkend binnenkomt. Net als jij bij deze toets.',
 svg:()=>`<svg viewBox="0 0 200 200"><defs>${raster('dd')}</defs><rect width="200" height="200" fill="${W}"/><rect width="200" height="200" fill="url(#dd)" opacity=".35"/>
  <polygon points="${knal(100,104,13,84,56,5)}" fill="${GOUD2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="${knal(100,104,11,62,40,9)}" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  ${lint(100,46,84)}<g stroke="${INK}" stroke-width="4"><circle cx="100" cy="104" r="28" fill="${GOUD}"/><circle cx="100" cy="104" r="19" fill="none" stroke-width="3"/></g>
  <path d="M100 90l4.5 9 10 1.5-7.2 7 1.7 10-9-4.7-9 4.7 1.7-10-7.2-7 10-1.5z" fill="${W}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  ${tekst(64,42,'ドン!',38,INK,W,-12)}${tekst(158,186,'ドン!',20,INK,W,8)}${rand}</svg>`},
{id:'onigiri',naam:'Onigiri-kampioen',jp:'完璧',uitleg:'完璧 (kanpeki) betekent "perfect". Deze onigiri (rijstbal) heeft net zo hard gewerkt als jij.',
 svg:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#ffeef3"/>${lijnen(100,110,36,60,'#ffd2df',11,0.04)}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
   <path d="M100 36c16 0 62 80 62 98 0 22-26 30-62 30s-62-8-62-30c0-18 46-98 62-98z" fill="${W}"/>
   <path d="M66 124h68v40c-10 3-26 4-34 4s-24-1-34-4z" fill="#26323a"/>
   <path d="M80 98q6-8 12 0M108 98q6-8 12 0" fill="none" stroke-width="4" stroke-linecap="round"/>
   <path d="M92 108q8 8 16 0" fill="#ff7a8a" stroke-width="3"/></g>
  <ellipse cx="76" cy="110" rx="8" ry="4" fill="#ffadc0"/><ellipse cx="124" cy="110" rx="8" ry="4" fill="#ffadc0"/>
  <g stroke="${INK}" stroke-width="3"><path d="M90 124l10 12 10-12" fill="${ROOD}"/><circle cx="100" cy="146" r="12" fill="${GOUD}"/></g>
  ${tekst(100,151,'1',14,INK,GOUD,0,EN)}
  ${sterretje(42,54,1.2,GOUD)}${sterretje(160,62,1,GOUD)}${sterretje(150,30,0.7,GOUD)}
  ${tekst(48,182,'完璧!',28,INK,W,-6)}${rand}</svg>`},
{id:'neko',naam:'Ninja-kat',jp:'忍',uitleg:'忍 (nin) is het teken van ninja. Het betekent ook "volhouden": stil en geduldig doorwerken, net zo lang tot het lukt.',
 svg:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#2a2440"/>
  <circle cx="150" cy="54" r="30" fill="#ffe9a8"/><circle cx="140" cy="46" r="5" fill="#f3d88a"/><circle cx="160" cy="64" r="4" fill="#f3d88a"/>
  ${[[30,30],[60,60],[20,90],[176,120],[110,24]].map(([x,y])=>sterretje(x,y,0.5,'#ffe9a8')).join('')}
  <path d="M0 176h200v24H0z" fill="#14111f"/>
  <g stroke="${W}" stroke-width="3" stroke-linejoin="round">
   <path d="M60 176c0-40 14-60 40-60s40 20 40 60z" fill="${INK}"/>
   <path d="M66 104l-4-32 22 18zM134 104l4-32-22 18z" fill="${INK}"/>
   <path d="M64 120c0-24 16-36 36-36s36 12 36 36-16 30-36 30-36-6-36-30z" fill="${INK}"/>
   <path d="M64 108h72v10H64z" fill="${ROOD}" stroke="${INK}"/><path d="M136 112l18-6-6 14z" fill="${ROOD}" stroke="${INK}"/>
   <path d="M140 164q30 0 24-30" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g>
    <ellipse cx="86" cy="130" rx="7" ry="8" fill="${GOUD2}"/><ellipse cx="114" cy="130" rx="7" ry="8" fill="${GOUD2}"/>
  <rect x="84" y="125" width="3.5" height="11" rx="1.5" fill="${INK}"/><rect x="112" y="125" width="3.5" height="11" rx="1.5" fill="${INK}"/>
  <path d="M96 142l4 3 4-3" fill="none" stroke="#ff9db5" stroke-width="2.5" stroke-linecap="round"/>
  <g transform="translate(46 150) rotate(20)" stroke="${INK}" stroke-width="2"><path d="M0-14L4-4 14 0 4 4 0 14-4 4-14 0-4-4z" fill="#c9d3dc"/><circle r="3" fill="${INK}"/></g>
  ${tekst(48,70,'忍',44,W,ROOD,-6)}${rand.replace(INK,'#14111f')}</svg>`},
{id:'sakura',naam:'Sakura saku',jp:'桜咲く',uitleg:'桜咲く (sakura saku): "de kersenbloesem bloeit". Vroeger stuurden Japanse leerlingen dit als telegram naar huis als ze geslaagd waren.',
 svg:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#1f2b4d"/>
  ${lijnen(100,96,48,40,'#2c3c66',21,0.025)}
  <path d="M0 150q40-30 70-20t60-30 70-20" fill="none" stroke="#5b3b2e" stroke-width="7" stroke-linecap="round"/>
  ${[[30,138],[70,128],[118,104],[168,84],[150,96],[52,132]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*23}) scale(${0.55+0.1*(i%3)})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-12" rx="8" ry="12" transform="rotate(${a})" fill="#ffc6d9" stroke="${INK}" stroke-width="2.5"/>`).join('')}<circle r="4" fill="${GOUD}"/></g>`).join('')}
  ${[[24,40],[176,160],[90,178],[140,30],[40,96]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" transform="rotate(${i*40} ${x} ${y})" fill="#ffc6d9"/>`).join('')}
  ${lint(100,6,66,"#e0457b")}<g stroke="${INK}" stroke-width="4"><circle cx="100" cy="82" r="26" fill="${GOUD}"/></g>
  ${[0,72,144,216,288].map(a=>`<ellipse cx="100" cy="72" rx="6" ry="9" transform="rotate(${a} 100 82)" fill="#ffc6d9" stroke="${INK}" stroke-width="2"/>`).join('')}<circle cx="100" cy="82" r="4" fill="${GOUD2}"/>
  ${tekst(100,184,'桜咲く',30,W,'#e0457b')}${rand.replace(INK,'#111a33')}</svg>`},
{id:'saikyou',naam:'Sterkst',jp:'最強',uitleg:'最強 (saikyō) betekent "de sterkste". In manga zegt de held dit als hij een groot gevecht heeft gewonnen. Jouw gevecht was een hele toetsstof.',
 svg:()=>`<svg viewBox="0 0 200 200"><defs>${raster('sk','#9a7cff')}<linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c4dff"/><stop offset="1" stop-color="#2b1a66"/></linearGradient></defs>
  <rect width="200" height="200" fill="url(#skg)"/><rect width="200" height="200" fill="url(#sk)" opacity=".25"/>
  ${lijnen(100,100,60,30,'#b9a4ff',17,0.02)}
  <path d="M100 18l14 44 46-4-36 28 22 42-46-22-46 22 22-42-36-28 46 4z" fill="${GOUD2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M100 44l8 26 26-2-20 16 12 24-26-12-26 12 12-24-20-16 26 2z" fill="${GOUD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  ${tekst(100,182,'最強',40,W,INK)}${sterretje(30,40,1.3)}${sterretje(172,36,1)}${sterretje(176,150,1.2)}${sterretje(24,150,0.8)}${rand}</svg>`}
];
/* dichte award: een rol perkament met een zegel */
const DICHT=()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff6e8"/>${lijnen(100,100,50,50,'#f1dcc0',31)}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="40" y="70" width="120" height="60" rx="8" fill="#f4e2c0"/>
  <rect x="28" y="62" width="18" height="76" rx="9" fill="#b3402f"/><rect x="154" y="62" width="18" height="76" rx="9" fill="#b3402f"/>
  <path d="M86 130v28l14-8 14 8v-28" fill="${ROOD}"/><circle cx="100" cy="122" r="18" fill="${ROOD}"/></g>
  <text x="100" y="129" text-anchor="middle" style="${JP}" font-size="18" fill="${W}">賞</text>
  ${tekst(100,52,'?',34,INK,W,0,EN)}${rand}</svg>`;
window.AW_ART=ART;window.AW_DICHT=DICHT;
window.awArt=id=>ART.find(a=>a.id===id)||ART[0];
window.awKies=(gebruikt)=>{const n=ART.filter(a=>!gebruikt.includes(a.id));const ronde=n.length?n:ART.filter(a=>a.id!==gebruikt[gebruikt.length-1]);return ronde[Math.floor(Math.random()*ronde.length)].id};
})();
