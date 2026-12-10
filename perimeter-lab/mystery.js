/* 3G1 Perimeter Mystery Challenge: four mysteries plus a bonus.
   Each solved mystery earns a robot part; the robot is assembled at the end. */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
.my{display:grid;grid-template-columns:minmax(0,1fr) 210px;grid-template-rows:auto minmax(0,1fr);gap:10px;height:100%}
.mytrack{grid-column:1/3;display:flex;gap:6px;flex-wrap:wrap;align-items:stretch}
.mytrack button{padding:5px 12px;border-radius:12px;background:#fff;border:2px solid var(--line);font-weight:800;font-size:clamp(12px,1.1vw,16px);line-height:1.1;text-align:left}
.mytrack button small{display:block;font-weight:700;color:#5b6485;font-size:.78em}
.mytrack button.on{border-color:var(--ink);background:#ffd166}
.mytrack button.done{background:#c9f2d6;border-color:var(--green)}
.mytrack button.done.on{background:#ffd166}
.mytrack .build{background:var(--purple);color:#fff;border-color:var(--purple)}.mytrack .build small{color:#e5dcff}.mytrack .build.on{background:#ffd166;color:var(--ink);border-color:var(--ink)}.mytrack .build.on small{color:#5b6485}
.mymain{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(320px,1fr);gap:12px;min-height:0}
.mystage{background:#fff;border:2px solid var(--line);border-radius:20px;padding:6px;display:flex;min-height:0;overflow:hidden;position:relative}
.mystage>svg{width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none}
.mypanel{background:#fff;border:2px solid var(--line);border-radius:20px;padding:12px 16px;display:flex;flex-direction:column;gap:9px;min-height:0;overflow:auto}
.mykick{margin:0;font-weight:800;color:var(--teal);font-size:clamp(12px,1.1vw,16px);text-transform:uppercase;letter-spacing:.04em}
.myban{margin:0;font-family:Fredoka;font-weight:600;font-size:clamp(15px,1.45vw,22px);line-height:1.25}
.myban em{font-style:normal;color:var(--pink)}
.mysent{font-family:Fredoka;font-weight:600;font-size:clamp(19px,2vw,31px);display:flex;align-items:center;gap:8px;flex-wrap:wrap;line-height:1.25}
.mysentbox{background:var(--yellow);border:3px solid var(--ink);border-radius:12px;padding:6px 12px;min-height:1.9em;word-spacing:.05em}
.myph{color:#9aa3c2;font-size:clamp(13px,1.25vw,19px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
.mysentbox{overflow:hidden}
.mycaret{display:inline-block;width:3px;height:1.1em;background:var(--ink);margin-left:3px;animation:myBl 1s steps(1) infinite}
@keyframes myBl{50%{opacity:0}}
.mypad .myop{background:#e7e3fb;border-color:#c9bff2;font-size:clamp(22px,2.2vw,34px)}
.mybox{min-width:2.6em;height:1.6em;padding:0 .3em;display:inline-flex;align-items:center;justify-content:center;background:var(--yellow);border:3px solid var(--ink);border-radius:10px}
.mydone{font-family:Fredoka;font-weight:600;font-size:clamp(16px,1.6vw,25px);color:#12592f;background:#e9f9ee;border-radius:12px;padding:4px 12px}
.mymsg{font-weight:800;border-radius:12px;padding:8px 12px;font-size:clamp(14px,1.35vw,20px)}
.mymsg.bad{background:#ffe1de;color:#8f231c}.mymsg.good{background:#d9f6e2;color:#12592f}
.mypad{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.mypad button{font-family:Fredoka;font-size:clamp(17px,1.7vw,27px);padding:5px 0;border-radius:12px;background:var(--soft);border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}
.mypair{display:flex;flex-direction:column;gap:6px}
.mypair b{font-size:clamp(13px,1.2vw,18px)}
.mychips{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
.mychips button{font-family:Fredoka;font-weight:600;font-size:clamp(14px,1.35vw,21px);padding:4px 0;border-radius:10px;background:var(--yellow);border:3px solid var(--yellow-d)}
.mychips button.on{border-color:var(--ink);background:#fff3b0}
.mytable{border-collapse:collapse;font-family:Fredoka;font-size:clamp(15px,1.4vw,21px)}
.mytable td,.mytable th{border:2px solid var(--line);padding:3px 14px;text-align:center}
.mytable th{background:var(--soft);font-size:.8em}
.mybot{background:radial-gradient(circle at 50% 35%,#3b4a7a,#141a33);border-radius:20px;padding:8px;display:flex;flex-direction:column;align-items:center;color:#fff;min-height:0;grid-row:2;grid-column:2}
.mymain,.myreward{grid-row:2;grid-column:1}.myasm{grid-row:2}
.mybot>svg{flex:1;min-height:0;width:100%}
.mybot .lab{font-family:Fredoka;font-weight:600;font-size:clamp(15px,1.4vw,21px)}
.mybot .cnt{font-weight:800;font-size:13px;color:#ffd166}
.myreward{grid-column:1/2;background:#fff;border:2px solid var(--line);border-radius:20px;padding:12px 16px;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:auto}
.mycards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;flex:1;min-height:0}
.mycards button{display:flex;flex-direction:column;align-items:center;justify-content:space-between;border-radius:16px;border:3px solid var(--line);background:radial-gradient(circle at 50% 40%,#ffffff,#e4e9f2);padding:8px;min-height:0;box-shadow:0 4px 0 var(--line)}
.mycards button svg{width:100%;flex:1;min-height:0}
.mycards button b{font-family:Fredoka;font-weight:600;font-size:clamp(14px,1.35vw,20px)}
.mycards button small{font-weight:700;color:#5b6485;font-size:clamp(11px,1vw,14px)}
.mycards button.on{border-color:var(--green);background:radial-gradient(circle at 50% 40%,#f2fff6,#c9f2d6);box-shadow:0 4px 0 #156637;transform:translateY(-3px)}
.myasm{grid-column:1/3;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(300px,1fr);gap:12px;min-height:0}
.rbp{transform-box:view-box}
.assemble .rbp{animation:rbIn .8s cubic-bezier(.2,1.35,.4,1) both}
.assemble .rb-legs{animation-delay:.3s}.assemble .rb-body{animation-delay:.75s}.assemble .rb-arms{animation-delay:1.15s}.assemble .rb-head{animation-delay:1.55s}.assemble .rb-extra{animation-delay:1.95s}
@keyframes rbIn{from{opacity:0;transform:translateY(-300px)}to{opacity:1;transform:none}}
.rbidle{animation:rbBob 2.6s ease-in-out 2.8s infinite}
@keyframes rbBob{50%{transform:translateY(-7px)}}
.rbflame{animation:rbFl .16s infinite alternate;transform-box:fill-box;transform-origin:50% 0}
@keyframes rbFl{to{transform:scaleY(.8)}}
.rbdrone{animation:rbBob 1.8s ease-in-out infinite}
.rbnew{animation:rbIn .7s cubic-bezier(.2,1.35,.4,1) both}
.mycell{cursor:pointer}
@media (max-width:860px){.my{grid-template-columns:1fr}.mybot{display:none}.mymain,.myasm{grid-template-columns:1fr}.mycards{grid-template-columns:repeat(2,1fr)}}
</style>`);

const M={sent:{},cur:-1,step:0,val:'',solved:[0,0,0,0,0],picks:{},mode:'q',pick:null,pair:[null,null],cells:new Set(),showAll:false,msg:null,tok:0,lastNew:null,ran:false};
S.my=M;
const PARTL={head:'Head',body:'Body',arms:'Arms',legs:'Legs',extra:'Extra'};
const CH=[
 {title:'The Adventure Play Area',part:'head',art:()=>playArea(),
  steps:[{q:'Look at the shape. Write the number sentence for its perimeter.',terms:[2,2,2,2],ans:8,unit:'m',what:'This shape has 4 sides'}],explain:'Each side is 2 m. 2 + 2 + 2 + 2 = 8 m.'},
 {title:'The School Playing Field',part:'body',art:()=>field(),banner:'THE CHILDREN RUN AROUND THE FIELD <em>THREE TIMES</em>. HOW FAR DO THEY RUN?',
  steps:[{q:'Find the perimeter first! Look at every side and write the number sentence.',terms:[30,5,10,5,10,5,30,15],ans:110,unit:'m',what:'The field has 8 sides'},{q:'They run around the field three times. Write the number sentence.',terms:[110,110,110],ans:330,unit:'m',run:true,what:'They run around 3 times'}],
  explain:'Perimeter: 110 m. Total running distance: 110 + 110 + 110 = 330 m.'},
 {title:'Reena’s Stick Shape',part:'arms',art:()=>sticks(),
  steps:[{q:'Look at the sticks. Write the number sentence for the perimeter.',terms:[30,20,15],ans:65,unit:'cm',what:'This shape has 3 sides'}],explain:'Add the three sticks: 30 + 20 + 15 = 65 cm.'},
 {title:'The Missing Sides Mystery',part:'legs',art:()=>nature(),banner:'A school’s nature area has <em>four sides</em>. Perimeter = 18 m. One side is 6 m. Another side is 4 m.',
  steps:[{q:'How much is left for the two missing sides? Start with 18 and take away the sides you know.',sub:{from:18,take:10},model:'18−6−4=8',ans:8,unit:'m'},{q:'What could the other two sides be?',pair:8}],
  explain:'The two missing sides must add up to 8 m. There can be more than one correct answer!'},
 {title:'Bonus: Leo’s 14 cm String',part:'extra',bonus:true,art:()=>grid(),banner:'Leo makes a shape with a perimeter of <em>14 cm</em>. Can you make a possible shape?',
  steps:[{q:'Tap the squares to make a shape. Each square is 1 cm.',grid:14}],explain:'Any shape with a perimeter of 14 cm is correct, like a 5 cm by 2 cm rectangle or a 4 cm by 3 cm rectangle.'}];

/* ---------- shared drawing bits ---------- */
const FNT='font-family="Fredoka" font-weight="600"';
function badge(x,y,t,o={}){const w=o.w||(t.length*11+26),h=o.h||30;return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${o.fill||'#fff'}" stroke="#1c2340" stroke-width="2.200"/><text y="1" text-anchor="middle" dominant-baseline="middle" ${FNT} font-size="${o.fs||19}" fill="${o.col||'#1c2340'}">${t}</text></g>`}
function fx(id){return `<filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#1b1208" flood-opacity=".38"/></filter>
 <filter id="${id}-gr"><feTurbulence type="fractalNoise" baseFrequency=".6 .9" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .05  0 0 0 0 .26  0 0 0 0 .03  0 0 0 .5 0"/></filter>
 <filter id="${id}-wd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".005 .25" numOctaves="3" seed="12"/><feColorMatrix values="0 0 0 0 .33  0 0 0 0 .19  0 0 0 0 .07  2.4 0 0 0 -1"/></filter>
 <filter id="${id}-bl"><feGaussianBlur stdDeviation="6"/></filter>`}

/* Challenge 1: adventure play area, 2 m by 2 m */
function playArea(){const id='mpa',x=150,y=58,s=262;
  return `<svg viewBox="0 0 560 380"><defs>${fx(id)}
   <filter id="${id}-mu"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .18  0 0 0 0 .1  0 0 0 .75 0"/></filter>
   <linearGradient id="${id}-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b77d"/><stop offset=".5" stop-color="#c58e52"/><stop offset="1" stop-color="#9a6531"/></linearGradient>
   <radialGradient id="${id}-ty" cx="50%" cy="50%" r="50%"><stop offset=".45" stop-color="#111"/><stop offset=".55" stop-color="#3a3a3a"/><stop offset=".8" stop-color="#1b1b1b"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="${id}-st" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#f0cf9a"/><stop offset=".6" stop-color="#c8935a"/><stop offset="1" stop-color="#8a5a2b"/></radialGradient></defs>
   <rect width="560" height="380" fill="#5aa83e"/><rect width="560" height="380" filter="url(#${id}-gr)"/>
   <g filter="url(#${id}-sh)"><rect x="${x-14}" y="${y-14}" width="${s+28}" height="${s+28}" rx="6" fill="url(#${id}-w)"/></g>
   <rect x="${x-14}" y="${y-14}" width="${s+28}" height="${s+28}" rx="6" filter="url(#${id}-wd)"/>
   <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#9c3d22"/><rect x="${x}" y="${y}" width="${s}" height="${s}" filter="url(#${id}-mu)"/>
   <rect x="${x}" y="${y}" width="${s}" height="10" fill="#000" opacity=".18"/>
   <g filter="url(#${id}-sh)"><circle cx="${x+78}" cy="${y+80}" r="44" fill="url(#${id}-ty)"/></g><circle cx="${x+78}" cy="${y+80}" r="20" fill="#9c3d22"/><circle cx="${x+78}" cy="${y+80}" r="20" filter="url(#${id}-mu)"/>
   <path d="M${x+52} ${y+52} A40 40 0 0 1 ${x+104} ${y+52}" stroke="#666" stroke-width="3" fill="none" opacity=".5"/>
   ${[[180,170],[208,206],[170,222]].map(([dx,dy],i)=>`<g filter="url(#${id}-sh)"><circle cx="${x+dx}" cy="${y+dy}" r="${22-i*2}" fill="url(#${id}-st)"/></g>${[.7,.45,.2].map(f=>`<circle cx="${x+dx}" cy="${y+dy}" r="${(22-i*2)*f}" fill="none" stroke="#7a4b22" stroke-opacity=".45" stroke-width="1.500"/>`).join('')}`).join('')}
   <g filter="url(#${id}-sh)"><rect x="${x+150}" y="${y+26}" width="88" height="88" rx="4" fill="#c0392b"/></g>
   <path d="M${x+150} ${y+26} L${x+194} ${y+70} L${x+238} ${y+26} M${x+150} ${y+114} L${x+194} ${y+70} L${x+238} ${y+114}" stroke="#7b1d14" stroke-width="2" fill="none"/>
   <path d="M${x+150} ${y+26} L${x+194} ${y+70} L${x+150} ${y+114}Z" fill="#fff" opacity=".12"/>
   ${badge(x+s/2,y-36,'2 m')}${badge(x+s/2,y+s+36,'2 m')}${badge(x-52,y+s/2,'2 m')}${badge(x+s+52,y+s/2,'2 m')}</svg>`}

/* Challenge 2: school playing field with a run animation */
const FS=12,FO=[60,60],fpt=(x,y)=>[FO[0]+x*FS,FO[1]+y*FS];
const FIELD=[[0,0],[30,0],[30,5],[40,5],[40,10],[30,10],[30,15],[0,15]];
function field(){const id='mfd',poly=FIELD.map(p=>fpt(...p).join(',')).join(' '),run=[[.9,.9],[29.1,.9],[29.1,5.9],[39.1,5.9],[39.1,9.1],[29.1,9.1],[29.1,14.1],[.9,14.1]].map(p=>fpt(...p).join(' '));
  const inset=[[.5,.5],[29.5,.5],[29.5,5.5],[39.5,5.5],[39.5,9.5],[29.5,9.5],[29.5,14.5],[.5,14.5]].map(p=>fpt(...p).join(',')).join(' ');
  const[cx,cy]=fpt(15,7.5);
  return `<svg viewBox="0 0 600 300"><defs>${fx(id)}
   <filter id="${id}-tt"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .14  0 0 0 0 .08  0 0 0 .5 0"/></filter>
   <pattern id="${id}-st" width="48" height="300" patternUnits="userSpaceOnUse" x="${FO[0]}"><rect width="24" height="300" fill="#fff" opacity=".08"/></pattern>
   <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6cbf45"/><stop offset="1" stop-color="#3e8f2a"/></linearGradient>
   <clipPath id="${id}-cp"><polygon points="${poly}"/></clipPath></defs>
   <rect width="600" height="300" fill="#b8553b"/><rect width="600" height="300" filter="url(#${id}-tt)"/>
   <polygon points="${poly}" fill="url(#${id}-g)" filter="url(#${id}-sh)"/>
   <g clip-path="url(#${id}-cp)"><rect width="600" height="300" fill="url(#${id}-st)"/><rect width="600" height="300" filter="url(#${id}-gr)"/></g>
   <g stroke="#fff" stroke-width="2.500" fill="none" opacity=".9"><polygon points="${inset}"/><line x1="${cx}" y1="${fpt(0,.5)[1]}" x2="${cx}" y2="${fpt(0,14.5)[1]}"/><circle cx="${cx}" cy="${cy}" r="${3*FS}"/>
    <rect x="${fpt(.5,5)[0]}" y="${fpt(0,5)[1]}" width="${4*FS}" height="${5*FS}"/></g>
   <rect x="${fpt(0,6)[0]-6}" y="${fpt(0,6)[1]}" width="8" height="${3*FS}" fill="#fff" stroke="#555" stroke-width="1"/>
   <path id="myRunP" d="M${run.join(' L')} Z" fill="none" stroke="none"/>
   ${[1,2,3].map(i=>`<path id="myT${i}" d="M${run.join(' L')} Z" fill="none" stroke="${['#ff5a8a','#ffd166','#7dd3fc'][i-1]}" stroke-width="5" stroke-linejoin="round" opacity=".95" style="stroke-dasharray:2000;stroke-dashoffset:2000"/>`).join('')}
   <g id="myRunner" transform="translate(${fpt(.9,.9).join(' ')})"><ellipse cx="2" cy="9" rx="9" ry="4" fill="#000" opacity=".3"/><circle r="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.500"/><circle cy="-3" r="5" fill="#f1c7a1"/><path d="M-5 -6 q5 -6 10 0" fill="#3b2412"/></g>
   ${badge(fpt(15,0)[0],fpt(0,-1.6)[1],'30 m')}${badge(fpt(15,0)[0],fpt(0,16.6)[1],'30 m')}${badge(fpt(-2.7,0)[0],fpt(0,7.5)[1],'15 m')}
   ${badge(fpt(32.6,0)[0],fpt(0,1.5)[1],'5 m',{fs:16,h:26})}${badge(fpt(37,0)[0],fpt(0,3.6)[1],'10 m',{fs:16,h:26})}${badge(fpt(42.7,0)[0],fpt(0,7.5)[1],'5 m',{fs:16,h:26})}
   ${badge(fpt(37,0)[0],fpt(0,11.4)[1],'10 m',{fs:16,h:26})}${badge(fpt(32.6,0)[0],fpt(0,13.5)[1],'5 m',{fs:16,h:26})}</svg>`}

/* Challenge 3: Reena's triangle of craft sticks */
function sticks(){const id='msk',A=[85,262],B=[475,262],C=[318,147];
  const stick=(P,Q,i)=>{const mx=(P[0]+Q[0])/2,my=(P[1]+Q[1])/2,L=Math.hypot(Q[0]-P[0],Q[1]-P[1])+16,a=Math.atan2(Q[1]-P[1],Q[0]-P[0])*180/Math.PI;
    return `<g transform="translate(${mx} ${my}) rotate(${a})" filter="url(#${id}-sh)"><rect x="${-L/2}" y="-10" width="${L}" height="20" rx="10" fill="url(#${id}-st)"/>
     <rect x="${-L/2}" y="-10" width="${L}" height="20" rx="10" filter="url(#${id}-wd)"/><rect x="${-L/2+10}" y="-7" width="${L-20}" height="4" rx="2" fill="#fff" opacity=".35"/></g>`};
  return `<svg viewBox="0 0 560 380"><defs>${fx(id)}
   <linearGradient id="${id}-st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcae"/><stop offset=".5" stop-color="#e3bb80"/><stop offset="1" stop-color="#b98650"/></linearGradient>
   <linearGradient id="${id}-tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#5e3a1f"/></linearGradient></defs>
   <rect width="560" height="380" fill="url(#${id}-tb)"/><rect width="560" height="380" filter="url(#${id}-wd)" opacity=".7"/>
   <rect x="40" y="70" width="480" height="270" rx="4" fill="#f7f1e3" filter="url(#${id}-sh)"/>
   ${stick(A,B,0)}${stick(A,C,1)}${stick(B,C,2)}
   ${badge(280,300,'30 cm')}${badge(170,180,'20 cm')}${badge(430,180,'15 cm')}
   ${badge(468,96,'Reena’s shape',{fill:'#ffe98a',fs:16,h:28})}</svg>`}

/* Challenge 4: four-sided nature area, not drawn to scale */
function nature(){const id='mna',P=[[118,74],[462,92],[444,298],[96,282]],poly=P.map(p=>p.join(',')).join(' ');let fl='';
  const col=['#f43f5e','#facc15','#a855f7','#fb923c','#f8fafc','#38bdf8'];let sd=7;const r=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<46;i++){const x=150+r()*270,y=110+r()*160,c=col[i%col.length];fl+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${[0,72,144,216,288].map(a=>`<circle cx="${(4*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(4*Math.sin(a*Math.PI/180)).toFixed(1)}" r="3.200" fill="${c}"/>`).join('')}<circle r="2.200" fill="#fbbf24"/></g>`}
  const a=M.pair[0],b=M.pair[1];
  return `<svg viewBox="0 0 560 380"><defs>${fx(id)}
   <radialGradient id="${id}-pd" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#bfe8ff"/><stop offset=".6" stop-color="#4aa3d8"/><stop offset="1" stop-color="#2a6f9e"/></radialGradient>
   <clipPath id="${id}-cp"><polygon points="${poly}"/></clipPath></defs>
   <rect width="560" height="380" fill="#c9b89a"/><rect width="560" height="380" filter="url(#${id}-gr)" opacity=".5"/>
   <polygon points="${poly}" fill="#5aa83e" filter="url(#${id}-sh)"/><g clip-path="url(#${id}-cp)"><rect width="560" height="380" filter="url(#${id}-gr)"/></g>
   <ellipse cx="350" cy="230" rx="52" ry="34" fill="url(#${id}-pd)" stroke="#6b5b3e" stroke-width="4"/><ellipse cx="336" cy="220" rx="18" ry="6" fill="#fff" opacity=".5"/>
   ${fl}
   <polygon points="${poly}" fill="none" stroke="#2f6b1f" stroke-width="16" stroke-linejoin="round"/><polygon points="${poly}" fill="none" stroke="#4f9a32" stroke-width="9" stroke-dasharray="2 9" stroke-linecap="round" stroke-linejoin="round"/>
   ${badge(290,58,'6 m')}${badge(500,196,'4 m')}${badge(270,322,a?a+' m':'? m',{fill:a?'#c9f2d6':'#ffe98a'})}${badge(62,180,b?b+' m':'? m',{fill:b?'#c9f2d6':'#ffe98a'})}
   ${badge(452,352,'Not drawn to scale',{fs:14,h:26,w:176,fill:'#f1f5f9',col:'#475569'})}</svg>`}

/* Bonus: 1 cm grid where students build a shape */
const GC=9,GR=6,GS=50,GO=[55,40];
function perim(set){let p=0;set.forEach(k=>{const[c,r]=k.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dc,dr])=>{if(!set.has((c+dc)+','+(r+dr)))p++})});return p}
function joined(set){if(!set.size)return false;const s=[...set][0],seen=new Set([s]),q=[s];while(q.length){const[c,r]=q.pop().split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dc,dr])=>{const k=(c+dc)+','+(r+dr);if(set.has(k)&&!seen.has(k)){seen.add(k);q.push(k)}})}return seen.size===set.size}
function outline(set,ox,oy,gs){let d='';set.forEach(k=>{const[c,r]=k.split(',').map(Number),x=ox+c*gs,y=oy+r*gs;
  if(!set.has(c+','+(r-1)))d+=`M${x} ${y}H${x+gs}`;if(!set.has(c+','+(r+1)))d+=`M${x} ${y+gs}H${x+gs}`;if(!set.has((c-1)+','+r))d+=`M${x} ${y}V${y+gs}`;if(!set.has((c+1)+','+r))d+=`M${x+gs} ${y}V${y+gs}`});return d}
function stringPath(d){return d?`<path d="${d}" stroke="#7f1d1d" stroke-width="8" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#dc2626" stroke-width="6" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#fca5a5" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" fill="none"/>`:''}
function gridPaper(ox,oy,c,r,gs){let g=`<rect x="${ox}" y="${oy}" width="${c*gs}" height="${r*gs}" fill="#fbfdff"/>`;for(let i=0;i<=c;i++)g+=`<line x1="${ox+i*gs}" y1="${oy}" x2="${ox+i*gs}" y2="${oy+r*gs}" stroke="#93c5fd" stroke-width="1.500"/>`;for(let j=0;j<=r;j++)g+=`<line x1="${ox}" y1="${oy+j*gs}" x2="${ox+c*gs}" y2="${oy+j*gs}" stroke="#93c5fd" stroke-width="1.500"/>`;return g}
function grid(){const id='mgd';
  if(M.showAll){const ex=[['5 cm by 2 cm',[5,2],[]],['4 cm by 3 cm',[4,3],[]],['6 cm by 1 cm',[6,1],[]],['L-shape',[4,3],['3,0']]];let g='';
    ex.forEach(([t,[w,h],miss],i)=>{const ox=30+(i%2)*270,oy=30+Math.floor(i/2)*170,gs=30,set=new Set();for(let c=0;c<w;c++)for(let r=0;r<h;r++)if(!miss.includes(c+','+r))set.add(c+','+r);
      g+=gridPaper(ox,oy,7,4,gs)+[...set].map(k=>{const[c,r]=k.split(',').map(Number);return `<rect x="${ox+c*gs}" y="${oy+r*gs}" width="${gs}" height="${gs}" fill="#bfdbfe"/>`}).join('')+stringPath(outline(set,ox,oy,gs))+`<text x="${ox+105}" y="${oy+142}" text-anchor="middle" ${FNT} font-size="17" fill="#1c2340">${t} = ${perim(set)} cm</text>`});
    return `<svg viewBox="0 0 560 380"><rect width="560" height="380" fill="#eef2f7"/>${g}</svg>`}
  let cells='';for(let c=0;c<GC;c++)for(let r=0;r<GR;r++){const k=c+','+r,on=M.cells.has(k);cells+=`<rect class="mycell" data-k="${k}" x="${GO[0]+c*GS+2}" y="${GO[1]+r*GS+2}" width="${GS-4}" height="${GS-4}" rx="4" fill="${on?'#93c5fd':'#fff'}" fill-opacity="${on?.85:.01}"/>`}
  return `<svg viewBox="0 0 560 380"><defs>${fx(id)}</defs><rect width="560" height="380" fill="#e8dcc8"/>
   <g filter="url(#${id}-sh)">${gridPaper(GO[0],GO[1],GC,GR,GS)}</g>${gridPaper(GO[0],GO[1],GC,GR,GS)}${cells}${stringPath(outline(M.cells,GO[0],GO[1],GS))}
   <text x="280" y="360" text-anchor="middle" ${FNT} font-size="17" fill="#5b4a2e">Each square is 1 cm long</text></svg>`}

/* intro picture: magnifying glass and a mystery robot */
function introArt(){const g=rbRobot({});return `<svg viewBox="0 0 560 380"><defs>
   <radialGradient id="mi-bg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#3b4a7a"/><stop offset="1" stop-color="#0f1430"/></radialGradient>
   <linearGradient id="mi-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3416"/><stop offset=".5" stop-color="#b9783c"/><stop offset="1" stop-color="#5a3416"/></linearGradient>
   <linearGradient id="mi-r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7c2"/><stop offset=".5" stop-color="#d4a017"/><stop offset="1" stop-color="#7a5a05"/></linearGradient>
   <radialGradient id="mi-l" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".6" stop-color="#bae6fd" stop-opacity=".25"/><stop offset="1" stop-color="#7dd3fc" stop-opacity=".35"/></radialGradient>
   <filter id="mi-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="4" dy="8" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter>${g.defs}</defs>
   <rect width="560" height="380" fill="url(#mi-bg)"/>
   <g transform="translate(40 20) scale(.66)">${g.svg}</g>
   <text x="380" y="70" text-anchor="middle" ${FNT} font-size="30" fill="#fff">CAN YOU SOLVE</text>
   <text x="380" y="108" text-anchor="middle" ${FNT} font-size="30" fill="#ffd166">THE PERIMETER</text>
   <text x="380" y="146" text-anchor="middle" ${FNT} font-size="30" fill="#ffd166">MYSTERIES?</text>
   <g filter="url(#mi-sh)" transform="rotate(-28 380 250)"><rect x="370" y="290" width="22" height="86" rx="10" fill="url(#mi-h)"/><circle cx="380" cy="245" r="56" fill="none" stroke="url(#mi-r)" stroke-width="13"/></g>
   <circle cx="380" cy="245" r="50" fill="url(#mi-l)"/><path d="M352 220 Q368 204 392 206" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>
   <text x="380" y="262" text-anchor="middle" ${FNT} font-size="46" fill="#fff" opacity=".9">?</text></svg>`}

/* ---------- the robot sidebar and the part chooser ---------- */
function botSVG(cls=''){const r=rbRobot(M.picks);let svg=r.svg;if(M.lastNew)svg=svg.replace(`class="rbp rb-${M.lastNew}"`,`class="rbp rb-${M.lastNew} rbnew"`);return `<svg viewBox="20 -14 360 534" class="${cls}"><defs>${r.defs}</defs>${svg}</svg>`}
function cardSVG(type,i){const T=RB_TYPES.find(x=>x.key===type);
  if(type!=='extra'){const p=rbPart(type,i);return `<svg viewBox="${T.view}"><defs>${p.defs}</defs>${p.svg}</svg>`}
  const p=rbPart('extra',i),gh=rbRobot({head:0,body:0,arms:0,legs:0});
  const ghost=`<g opacity=".35" style="filter:grayscale(1)">${gh.svg}</g>`;
  return `<svg viewBox="20 -14 360 534"><defs>${p.defs}${gh.defs}</defs>${p.back?p.svg+ghost:ghost+p.svg}</svg>`}

/* ---------- panel content for the current challenge ---------- */
const isSent=st=>!!(st.terms||st.sub);
const model=st=>st.model||st.terms.join('+')+'='+st.ans;
const pretty=v=>v.replace(/([+−=])/g,' $1 ').replace(/\s+/g,' ').trim();
function sentHTML(st){const v=M.val;return `<div class="mysent mysentbox">${v?pretty(v):'<span class="myph">Type the number sentence here</span>'}${/=\d+$/.test(v)?' '+st.unit:''}<span class="mycaret"></span></div>`}
function stepDone(i){const st=CH[M.cur].steps[i],v=(M.sent[M.cur]||{})[i]||model(st);return `<div class="mydone">${pretty(v)} ${st.unit} ✓</div>`}
function keyIn(k){const st=CH[M.cur].steps[M.step];if(k==='back')M.val=M.val.slice(0,-1);else if(k==='clear')M.val='';
  else if(M.val.length<44){const op=/[+−=]/.test(k),last=M.val.slice(-1);if(op&&(!M.val||/[+−=]/.test(last)))return;if(k==='='&&M.val.includes('='))return;M.val+=k}
  M.msg=null;sfx('pop');const box=$('#v-myst .mysentbox');if(box)box.outerHTML=sentHTML(st);const m=$('#v-myst .mymsg');if(m)m.remove()}
function panel(){const c=CH[M.cur];let h=`<p class="mykick">${c.bonus?'Bonus challenge':'Challenge '+(M.cur+1)} · wins the robot ${PARTL[c.part].toLowerCase()}</p><p class="fch">${c.title}</p>`;
  if(c.banner)h+=`<p class="myban">${c.banner}</p>`;
  c.steps.forEach((st,i)=>{if(i<M.step&&isSent(st))h+=stepDone(i)});
  const solved=M.solved[M.cur],st=c.steps[Math.min(M.step,c.steps.length-1)];
  if(!solved){
    h+=`<p class="fcp">${st.q}</p>`;
    if(isSent(st))h+=sentHTML(st);
    if(st.pair){h+=`<div class="mypair"><b>First missing side</b><div class="mychips">${[1,2,3,4,5,6,7].map(n=>`<button data-p0="${n}" class="${M.pair[0]===n?'on':''}">${n} m</button>`).join('')}</div>
      <b>Second missing side</b><div class="mychips">${[1,2,3,4,5,6,7].map(n=>`<button data-p1="${n}" class="${M.pair[1]===n?'on':''}">${n} m</button>`).join('')}</div></div>`;
      if(M.pair[0]&&M.pair[1])h+=`<div class="mysent">6 + 4 + ${M.pair[0]} + ${M.pair[1]} = ${10+M.pair[0]+M.pair[1]} m</div>`}
    if(st.grid){const p=perim(M.cells);h+=`<div class="flen">Perimeter <b>${p} cm</b></div>`}
    if(M.msg)h+=`<div class="mymsg ${M.msg[0]}">${M.msg[1]}</div>`;
    if(isSent(st))h+=`<div class="mypad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="back" aria-label="Delete">⌫</button><button data-k="clear" style="font-size:clamp(13px,1.1vw,17px);font-family:Nunito;font-weight:800">Clear</button>
      <button data-k="+" class="myop" style="grid-column:span 2">+</button><button data-k="−" class="myop" style="grid-column:span 2">−</button><button data-k="=" class="myop" style="grid-column:span 2">=</button></div>`;
    h+=`<div class="frow">${st.pair?'':`<button class="btn pri" id="myCheck">${st.grid?'Check my shape':'Check'}</button>`}<button class="btn" id="myReveal">${st.pair?'Show all answers':st.grid?'Show possible shapes':'Reveal answer'}</button>${st.grid?'<button class="btn" id="myClear">Clear</button>':''}</div>`;
    if(M.cur===1&&M.step===1)h+=`<div class="frow"><button class="btn go" id="myRun">Watch them run 3 laps</button><span class="fcp" id="myLap"></span></div>`;
  }else{
    if(isSent(c.steps[c.steps.length-1]))h+=stepDone(c.steps.length-1);
    if(c.steps.some(s=>s.pair)){if(M.pair[0]&&M.pair[1]&&M.pair[0]+M.pair[1]===8)h+=`<div class="mydone">6 + 4 + ${M.pair[0]} + ${M.pair[1]} = 18 m ✓</div>`;
      h+=`<table class="mytable"><tr><th>Missing side 1</th><th>Missing side 2</th></tr>${[[1,7],[2,6],[3,5],[4,4]].map(([a,b])=>`<tr><td>${a} m</td><td>${b} m</td></tr>`).join('')}</table>`}
    if(M.cur===1)h+=`<div class="frow"><button class="btn go" id="myRun">Watch them run 3 laps</button><span class="fcp" id="myLap"></span></div>`;
    h+=`<div class="fdone">${c.explain}</div>`;
    const got=M.picks[c.part]!=null;
    h+=`<div class="frow">${got?`<button class="btn dark" id="myNext">${M.cur<4?'Next challenge ▶':'Build my robot ▶'}</button>`:`<button class="btn go" id="myChoose" style="font-size:clamp(16px,1.6vw,24px)">Choose your robot ${PARTL[c.part].toLowerCase()}! ▶</button>`}</div>`}
  return h}

/* ---------- main render ---------- */
window.mysRender=function(){const el=$('#my');if(!el)return;M.tok++;
  let h=`<div class="mytrack"><button data-go="-1" class="${M.cur===-1?'on':''}">Start<small>The mystery</small></button>`+
    CH.map((c,i)=>`<button data-go="${i}" class="${M.cur===i?'on':''} ${M.solved[i]?'done':''}">${c.bonus?'★ Bonus':'Challenge '+(i+1)}<small>${M.picks[c.part]!=null?'✓ ':''}${PARTL[c.part]}</small></button>`).join('')+
    `<button data-go="5" class="build ${M.cur===5?'on':''}">Build my robot<small>${['head','body','arms','legs','extra'].filter(p=>M.picks[p]!=null).length} of 5 parts</small></button></div>`;
  if(M.cur===5)h+=assemble();
  else if(M.mode==='reward'){const c=CH[M.cur];h+=`<div class="myreward"><p class="fch">Well done! Choose a <em style="font-style:normal;color:var(--pink)">${PARTL[c.part].toUpperCase()}</em> for your robot</p>
    <div class="mycards">${[0,1,2,3].map(i=>{const p=RB_TYPES.find(x=>x.key===c.part).list[i];return `<button data-pk="${i}" class="${M.pick===i?'on':''}">${cardSVG(c.part,i)}<b>${p.name}</b><small>${RB_THEMES[i].name}</small></button>`}).join('')}</div>
    <div class="frow"><button class="btn go" id="myAdd" ${M.pick==null?'disabled':''} style="font-size:clamp(16px,1.6vw,24px)">Add to my robot ▶</button><button class="btn" id="myBack">Back to the challenge</button></div></div>`+side()}
  else if(M.cur===-1)h+=`<div class="mymain"><div class="mystage">${introArt()}</div><div class="mypanel"><p class="fch">CAN YOU SOLVE THE <em style="font-style:normal;color:var(--pink)">PERIMETER MYSTERIES?</em></p>
    <p class="myban">Solve the mysteries one at a time. Each mystery you solve wins a part for your robot!</p>
    <table class="mytable"><tr><th>Mystery</th><th>Robot part</th></tr>${CH.map((c,i)=>`<tr><td>${c.bonus?'Bonus':'Challenge '+(i+1)}</td><td>${PARTL[c.part]}</td></tr>`).join('')}</table>
    <p class="fcp">At the end, put all the parts together to see your robot.</p>
    <div class="frow"><button class="btn pri" id="myStart" style="font-size:clamp(16px,1.6vw,24px)">Start the mystery ▶</button>${Object.keys(M.picks).length?'<button class="btn" id="myRestart">Start a new robot</button>':''}</div></div></div>`+side();
  else h+=`<div class="mymain"><div class="mystage">${CH[M.cur].art()}</div><div class="mypanel">${panel()}</div></div>`+side();
  el.innerHTML=h;M.lastNew=null;
  if(M.cur===5)setTimeout(()=>{const s=$('#myAsm');if(s)s.classList.add('rbidle')},0)};
function side(){return `<div class="mybot"><div class="lab">My robot</div>${botSVG()}<div class="cnt">${['head','body','arms','legs','extra'].filter(p=>M.picks[p]!=null).length} of 5 parts</div></div>`}
function assemble(){const need=['head','body','arms','legs'].filter(p=>M.picks[p]==null);
  if(need.length)return `<div class="myasm"><div class="mystage" style="background:radial-gradient(circle at 50% 40%,#3b4a7a,#141a33)">${botSVG()}</div><div class="mypanel"><p class="fch">Almost there!</p>
    <p class="myban">Solve these challenges to win the missing parts:</p>${need.map(p=>{const i=CH.findIndex(c=>c.part===p);return `<button class="btn" data-go="${i}">Challenge ${i+1}: ${PARTL[p]}</button>`}).join('')}</div></div>`;
  const r=rbRobot(M.picks),names=['head','body','arms','legs','extra'].filter(p=>M.picks[p]!=null).map(p=>{const i=M.picks[p];return `<tr><td>${PARTL[p]}</td><td>${RB_TYPES.find(x=>x.key===p).list[i].name}</td></tr>`}).join('');
  return `<div class="myasm"><div class="mystage" style="padding:0;background:#0b0f24"><svg viewBox="0 -14 400 640" class="assemble"><defs>${r.defs}
     <radialGradient id="ma-bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#46598f"/><stop offset=".6" stop-color="#1d2648"/><stop offset="1" stop-color="#0b0f24"/></radialGradient>
     <linearGradient id="ma-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3560"/><stop offset="1" stop-color="#0b0f24"/></linearGradient>
     <radialGradient id="ma-sp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
     <linearGradient id="ma-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
     <linearGradient id="ma-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
     <mask id="ma-mask"><rect x="0" y="500" width="400" height="140" fill="url(#ma-fade)"/></mask></defs>
     <rect x="-700" y="-14" width="1800" height="530" fill="url(#ma-bg)"/>${[60,140,220,300,380].map(x=>`<line x1="${x}" y1="-14" x2="${x}" y2="500" stroke="#fff" stroke-opacity=".04" stroke-width="2"/>`).join('')}
     <rect x="-700" y="500" width="1800" height="140" fill="url(#ma-fl)"/><path d="M150 -14 L60 500 L340 500 L250 -14Z" fill="url(#ma-cone)"/>
     <ellipse cx="200" cy="500" rx="150" ry="22" fill="url(#ma-sp)"/>
     <g mask="url(#ma-mask)"><g transform="translate(0 1000) scale(1 -1)" opacity=".5">${r.svg}</g></g>
     <g id="myAsm">${r.svg}</g></svg></div>
   <div class="mypanel"><p class="fch">Meet your <em style="font-style:normal;color:var(--pink)">PERIMETER ROBOT!</em></p>
    <p class="myban">You solved the perimeter mysteries and built a robot.</p>
    <table class="mytable"><tr><th>Part</th><th>You chose</th></tr>${names}</table>
    <div class="frow"><button class="btn go" id="myReplay">Assemble again</button><button class="btn" id="myRestart">Start a new robot</button></div></div></div>`}

/* ---------- actions ---------- */
function say(kind,t){M.msg=[kind,t]}
function solveStep(byReveal){const c=CH[M.cur];M.msg=null;M.val='';if(M.step<c.steps.length-1){M.step++;if(!byReveal)sfx('ding');return mysRender()}
  M.solved[M.cur]=1;mysRender();sfx('ding');if(!byReveal){S.stars++;const st=$('#stars');if(st)st.textContent='★ '+S.stars}const stg=$('#v-myst .mystage');if(stg)party(stg)}
function check(){const c=CH[M.cur],st=c.steps[M.step];
  if(st.grid){const p=perim(M.cells);if(!M.cells.size)say('bad','Tap some squares first.');else if(!joined(M.cells))say('bad','Keep all the squares joined together.');
    else if(p===14){say('good','Yes! The perimeter is 14 cm.');return solveStep()}else say('bad',p<14?`The perimeter is ${p} cm. Add more squares to make it longer.`:`The perimeter is ${p} cm. That is too long. Take some squares away.`);sfx('buzz');return mysRender()}
  const v=M.val,bad=t=>{say('bad',t);sfx('buzz');mysRender()};
  if(!v)return bad('Write your number sentence first.');
  if(!v.includes('=')||/=$/.test(v))return bad('Finish your number sentence with = and the answer.');
  const[L,R]=v.split('='),res=+R;
  if(st.sub){const parts=L.split('−');if(/\+/.test(L)||parts.length<2)return bad('Start with 18, then take away the sides you know, like 18 − … − … = …');
    const nums=parts.map(Number),val=nums.slice(1).reduce((a,b)=>a-b,nums[0]);
    if(nums[0]!==st.sub.from)return bad(`Start your number sentence with the whole perimeter, ${st.sub.from}.`);
    if(nums.slice(1).reduce((a,b)=>a+b,0)!==st.sub.take)return bad('Take away the two sides you know: 6 m and 4 m.');
    if(val!==res)return bad(`Check your taking away. ${pretty(L)} is not ${res}.`);
    (M.sent[M.cur]=M.sent[M.cur]||{})[M.step]=v;return solveStep()}
  if(/−/.test(L))return bad('For the perimeter, add the sides together with +.');
  const terms=L.split('+').map(Number),sum=terms.reduce((a,b)=>a+b,0),want=[...st.terms].sort((a,b)=>a-b).join(),got=[...terms].sort((a,b)=>a-b).join();
  if(terms.length!==st.terms.length)return bad(`${st.what}. You added ${terms.length} number${terms.length===1?'':'s'}. Look again!`);
  if(got!==want)return bad('Some numbers do not match the shape. Look at the length of each side again.');
  if(sum!==res)return bad(`Your numbers are right! Now check your adding: ${pretty(L)} is not ${res}.`);
  (M.sent[M.cur]=M.sent[M.cur]||{})[M.step]=v;solveStep()}
function reveal(){const c=CH[M.cur],st=c.steps[M.step];
  if(st.grid){M.showAll=true;return solveStep(true)}
  if(st.pair){if(!(M.pair[0]&&M.pair[1]&&M.pair[0]+M.pair[1]===8))M.pair=[3,5];return solveStep(true)}
  M.val=model(st);(M.sent[M.cur]=M.sent[M.cur]||{})[M.step]=M.val;mysRender();setTimeout(()=>solveStep(true),900)}
function goTo(i){M.cur=i;M.mode='q';M.pick=null;M.msg=null;M.val='';M.tok++;
  if(i>=0&&i<5){const c=CH[i];M.step=M.solved[i]?c.steps.length-1:0}mysRender()}
function runLaps(){const P=$('#myRunP');if(!P)return;const L=P.getTotalLength(),tok=++M.tok,t0=performance.now(),D=3600;sfx('pop');
  (function st(now){if(tok!==M.tok||S.sec!=='mc')return;const t=Math.min(3,(now-t0)/D),pt=P.getPointAtLength((t>=3?0:t%1)*L);
    const r=$('#myRunner');if(r)r.setAttribute('transform',`translate(${pt.x} ${pt.y})`);
    [1,2,3].forEach(i=>{const e=$('#myT'+i);if(e){e.style.strokeDasharray=L;e.style.strokeDashoffset=L*(1-Math.max(0,Math.min(1,t-(i-1))))}});
    const lp=$('#myLap');if(lp)lp.textContent=t>=3?'3 laps: 110 + 110 + 110 = 330 m':`Lap ${Math.floor(t)+1}: ${Math.round(t*110)} m`;
    if(t<3)requestAnimationFrame(st);else sfx('ding')})(t0)}
$('#v-myst').addEventListener('click',e=>{const b=e.target.closest('button,.mycell');if(!b)return;const c=CH[M.cur];
  if(b.classList.contains('mycell')){if(M.solved[M.cur])return;const k=b.dataset.k;M.cells.has(k)?M.cells.delete(k):M.cells.add(k);M.msg=null;sfx('pop');return mysRender()}
  if(b.dataset.go!=null)return goTo(+b.dataset.go);
  if(b.dataset.k)return keyIn(b.dataset.k);
  if(b.dataset.p0||b.dataset.p1){if(b.dataset.p0)M.pair[0]=+b.dataset.p0;else M.pair[1]=+b.dataset.p1;M.msg=null;sfx('pop');
    if(M.pair[0]&&M.pair[1]){if(M.pair[0]+M.pair[1]===8){say('good','Yes! The perimeter is 18 m.');return solveStep()}say('bad',`That makes ${10+M.pair[0]+M.pair[1]} m. We need 18 m. Try again!`);sfx('buzz')}return mysRender()}
  if(b.dataset.pk){M.pick=+b.dataset.pk;sfx('pop');return mysRender()}
  switch(b.id){
    case'myStart':return goTo(M.solved.findIndex(x=>!x)<0?5:M.solved.findIndex(x=>!x));
    case'myCheck':return check();
    case'myReveal':return reveal();
    case'myClear':M.cells.clear();M.msg=null;return mysRender();
    case'myRun':return runLaps();
    case'myChoose':M.mode='reward';M.pick=M.picks[c.part]??null;return mysRender();
    case'myBack':M.mode='q';return mysRender();
    case'myAdd':if(M.pick==null)return;M.picks[c.part]=M.pick;M.lastNew=c.part;M.mode='q';sfx('ding');mysRender();{const sd=$('#v-myst .mybot');if(sd)party(sd)}
      setTimeout(()=>{if(S.sec==='mc'&&M.mode==='q')goTo(M.cur<4?M.cur+1:5)},1300);return;
    case'myNext':return goTo(M.cur<4?M.cur+1:5);
    case'myReplay':return mysRender();
    case'myRestart':Object.assign(M,{sent:{},solved:[0,0,0,0,0],picks:{},pair:[null,null],cells:new Set(),showAll:false});return goTo(-1)}});
document.addEventListener('keydown',e=>{if(S.sec!=='mc'||M.cur<0||M.cur>4||M.mode!=='q'||e.target.isContentEditable)return;const st=CH[M.cur].steps[M.step];if(!st||!isSent(st)||M.solved[M.cur])return;
  const k=/^\d$/.test(e.key)?e.key:e.key==='+'?'+':e.key==='-'?'−':e.key==='='?'=':e.key==='Backspace'?'back':null;
  if(e.key==='Enter'){e.preventDefault();return check()}if(!k)return;e.preventDefault();keyIn(k)});
/* the teacher bar's Next and Back move between challenges */
window.mysNext=()=>{if(M.cur>=5)return false;goTo(M.cur+1);return true};
window.mysPrev=()=>{if(M.cur<=-1)return false;goTo(M.cur-1);return true};
if(S.sec==='mc')mysRender();
})();
