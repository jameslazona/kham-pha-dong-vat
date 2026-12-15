/* Grade 1 Addition Adventure: Virtual Maths Lab.
   Three missions, no timers, gentle feedback, one star per mission. */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
#v-add{background:#eaf6ff;border-radius:20px}
.ad{display:flex;flex-direction:column;height:100%;gap:10px;padding:10px 12px}
.adtop{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.adtitle{font-family:Fredoka;font-weight:700;font-size:clamp(20px,2.3vw,34px);color:#1c2340}
.adtitle small{display:block;font-size:.5em;color:#2b7bbf;letter-spacing:.06em}
.adround{font-family:Fredoka;font-weight:600;font-size:clamp(15px,1.5vw,22px);background:#fff;border:3px solid #cfe6fb;border-radius:999px;padding:4px 16px}
.adstars{margin-left:auto;display:flex;gap:6px}
.adstars svg{width:clamp(30px,3vw,46px);height:clamp(30px,3vw,46px)}
.adbody{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:12px}
.adscene{background:#fff;border-radius:22px;border:3px solid #cfe6fb;position:relative;overflow:hidden;min-height:0;display:flex}
.adscene>svg:not(.adtick){width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none}
.adside{background:#fff;border-radius:22px;border:3px solid #cfe6fb;padding:14px 16px;display:flex;flex-direction:column;gap:12px;min-height:0;overflow:auto;justify-content:safe center}
.adq{font-family:Fredoka;font-weight:700;font-size:clamp(36px,4.6vw,72px);text-align:center;color:#1c2340;line-height:1.1}
.adq em{font-style:normal;color:#e23d5b}
.adhint{font-family:Fredoka;font-weight:600;font-size:clamp(18px,1.9vw,28px);text-align:center;color:#2b7bbf;margin:0}
.adopts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.adopts button{font-family:Fredoka;font-weight:700;font-size:clamp(34px,4.2vw,64px);border-radius:20px;background:#fff6c7;border:4px solid #f2c94c;box-shadow:0 6px 0 #d9ae2b;padding:4px 0;color:#1c2340}
.adopts button:active{transform:translateY(4px);box-shadow:0 2px 0 #d9ae2b}
.adopts button.ok{background:#c9f2d6;border-color:#1f8a4c;box-shadow:0 6px 0 #156637}
.adopts button.no{background:#ffece8;border-color:#f3b2a9;box-shadow:0 6px 0 #e0958b;animation:adShake .45s}
.adbig{font-family:Fredoka;font-weight:700;font-size:clamp(20px,2.2vw,33px);padding:12px 22px;border-radius:18px;background:#e23d5b;color:#fff;box-shadow:0 6px 0 #a8122f;border:0}
.adbig:active{transform:translateY(4px);box-shadow:0 2px 0 #a8122f}
.adbig.go{background:#1f8a4c;box-shadow:0 6px 0 #156637}
.adbig.blue{background:#2b7bbf;box-shadow:0 6px 0 #1b5687}
.adbig.soft{background:#fff;color:#1c2340;border:3px solid #cfe6fb;box-shadow:0 6px 0 #cfe6fb}
.adbig[disabled]{opacity:.4;pointer-events:none}
.adrow{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.admsg{font-family:Fredoka;font-weight:600;font-size:clamp(20px,2.1vw,32px);text-align:center;border-radius:16px;padding:10px}
.admsg.good{background:#d9f6e2;color:#12592f}.admsg.try{background:#fff4d6;color:#8a5a00}
.adtick{position:absolute;left:50%;top:46%;width:min(26vw,210px);height:min(26vw,210px);transform:translate(-50%,-50%) scale(0);animation:adTick 1.5s ease forwards;pointer-events:none;z-index:3}
@keyframes adTick{15%{transform:translate(-50%,-50%) scale(1.12)}28%{transform:translate(-50%,-50%) scale(1)}75%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
@keyframes adShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.adctr{transition:transform .9s cubic-bezier(.3,1.25,.5,1)}
.adctr.hl .ring{opacity:1}
.adctr .ring{opacity:0;transition:opacity .2s}
.addrop{animation:adDrop .7s cubic-bezier(.4,1.6,.6,1) both}
@keyframes adDrop{from{transform:translateY(-260px)}to{transform:none}}
.adjump{animation:adJump .55s ease-in-out both}
@keyframes adJump{0%{transform:translate(var(--dx),0)}50%{transform:translate(calc(var(--dx) / 2),-46px)}100%{transform:translate(0,0)}}
.adarc{stroke-dasharray:200;animation:adArc .55s ease-out both}
@keyframes adArc{from{stroke-dashoffset:200}to{stroke-dashoffset:0}}
.admb{cursor:grab}.admb.dragging{cursor:grabbing}
.adhub{flex:1;min-height:0;display:grid;grid-template-rows:auto 1fr auto;gap:12px}
.adhero{text-align:center}
.adhero h2{font-family:Fredoka;font-weight:700;font-size:clamp(34px,4.4vw,68px);margin:0;color:#1c2340;line-height:1}
.adhero h2 em{font-style:normal;color:#e23d5b}
.adhero p{font-family:Fredoka;font-weight:600;font-size:clamp(17px,1.8vw,26px);color:#2b7bbf;margin:4px 0 0;letter-spacing:.08em}
.adcards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;min-height:0}
.adcards button{background:#fff;border:4px solid #cfe6fb;border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:12px;box-shadow:0 8px 0 #cfe6fb;min-height:0}
.adcards button:active{transform:translateY(5px);box-shadow:0 3px 0 #cfe6fb}
.adcards button.done{border-color:#f2c94c;box-shadow:0 8px 0 #d9ae2b;background:#fffbea}
.adcards svg.ic{width:100%;flex:1;min-height:0}
.adcards b{font-family:Fredoka;font-weight:700;font-size:clamp(20px,2.2vw,34px);color:#1c2340}
.adcards small{font-family:Fredoka;font-weight:600;color:#2b7bbf;font-size:clamp(14px,1.4vw,21px)}
.adbanner{display:flex;align-items:center;justify-content:center;gap:14px;font-family:Fredoka;font-weight:700;font-size:clamp(20px,2.3vw,34px);color:#1c2340;background:#fff;border-radius:20px;padding:8px;border:3px solid #cfe6fb}
.adbanner svg{width:clamp(34px,3.6vw,54px);height:clamp(34px,3.6vw,54px)}
.adchips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.adchips span{font-family:Fredoka;font-weight:700;font-size:clamp(16px,1.7vw,25px);padding:4px 14px;border-radius:999px;background:#eef2f7;color:#9aa3c2}
.adchips span.on{background:#2b7bbf;color:#fff}
.adboxes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.adboxes div{background:#f4f9ff;border:3px solid #cfe6fb;border-radius:16px;text-align:center;padding:4px}
.adboxes small{display:block;font-family:Fredoka;font-weight:600;color:#2b7bbf;font-size:clamp(14px,1.4vw,20px)}
.adboxes b{font-family:Fredoka;font-weight:700;font-size:clamp(34px,4vw,60px);color:#1c2340;line-height:1.1}
.adpw{display:flex;justify-content:center}
.adpw svg{width:min(100%,330px);height:auto;max-height:36vh}.adside.solved .adpw svg{max-height:24vh}.adside.solved .adopts button{font-size:clamp(28px,3.2vw,50px)}.adside.solved{gap:8px}
.adpw .pc{cursor:pointer}
.adnums{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.adnums button{font-family:Fredoka;font-weight:700;font-size:clamp(24px,2.7vw,40px);border-radius:14px;background:#eef6ff;border:3px solid #cfe6fb;box-shadow:0 4px 0 #cfe6fb;color:#1c2340}
.adnums button.no{animation:adShake .45s;background:#ffece8}
.adstory{font-family:Fredoka;font-weight:600;font-size:clamp(18px,1.9vw,28px);text-align:center;margin:0;color:#1c2340;line-height:1.25}
@media (max-width:860px){.adbody{grid-template-columns:1fr}.adcards{grid-template-columns:1fr}}
</style>`);

const A={scr:'hub',stars:[0,0,0],cheered:false,
  m1:{r:0,joined:false,ok:false,no:null},
  m2:{r:0,in:0,anim:null},
  m3:{r:0,parts:[null,null],sel:0,ok:false,no:null,wrongPart:null}};
S.add=A;
const M1=[[3,4,[6,7,8]],[5,3,[7,8,9]],[2,6,[8,7,9]]];
const M2=[[5,2],[3,4],[6,3],[4,2],[7,3]];
const M3=[{who:['Dale','Liz'],a:6,b:3,thing:'dog',name:'dogs',opts:[8,7,9],story:'Dale has 6 dogs. Liz has 3 dogs.'},
  {who:['Mum','Gran'],a:4,b:3,thing:'tart',name:'jam tarts',opts:[6,7,8],story:'Mum makes 4 jam tarts. Gran makes 3 jam tarts.'},
  {who:['Slide','Swings'],a:5,b:3,thing:'kid',name:'children',opts:[9,8,7],story:'5 children are on the slide. 3 children are on the swings.'}];
const MIS=[{key:'m1',name:'Counter Collector',focus:'Add together'},{key:'m2',name:'Magic Marble Jar',focus:'Add more and count on'},{key:'m3',name:'Problem Detective',focus:'Part-whole problems'}];

/* ---------- sounds: bright for right, soft for wrong ---------- */
let ac=null;
function tone(seq){if(!S.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  seq.forEach(([f,t,d,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;const t0=ac.currentTime+t;
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.14,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+d+.05)})}catch(e){}}
const yay=()=>tone([[523,0,.2],[659,.12,.2],[784,.24,.45]]);
const soft=()=>tone([[440,0,.25,.09],[370,.16,.35,.09]]);
const plink=n=>tone([[520+n*45,0,.14,.12]]);
const sayNum=n=>{try{vo('n'+n)}catch(e){}};
const saySum=(a,b,c)=>{try{voSeq(['n'+a,'plus','n'+b,'equal','n'+c])}catch(e){}};
const praise=()=>{try{setTimeout(()=>vo(pick(['great','well','super'])),420)}catch(e){}};
const again=()=>{try{setTimeout(()=>vo('again'),250)}catch(e){}};

/* ---------- small pictures ---------- */
const STAR=(on)=>`<svg viewBox="0 0 50 50"><polygon points="25,3 31.500,17.500 47,19 35,30 38.500,46 25,38 11.500,46 15,30 3,19 18.500,17.500" fill="${on?'url(#adGold)':'#dde6f0'}" stroke="${on?'#b7791f':'#c3cfdc'}" stroke-width="2.500" stroke-linejoin="round"/>${on?'<path d="M17 18 L23 13" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>':''}<defs><radialGradient id="adGold" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#ffcc33"/><stop offset="1" stop-color="#e09b0b"/></radialGradient></defs></svg>`;
const TICK=`<svg class="adtick" viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="#1f8a4c"/><circle cx="100" cy="100" r="88" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/><path d="M58 104 L88 134 L146 72" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polygon points="160,8 167,24 184,25 171,36 175,53 160,44 145,53 149,36 136,25 153,24" fill="#ffcc33" stroke="#b7791f" stroke-width="2"/></svg>`;
function counterG(cls,col,x,y,i){const c=col==='r'?['#ff9a9a','#e23d3d','#9e1717']:['#fff0a3','#f6c21c','#b88a00'];
  return `<g class="adctr ${cls}" data-i="${i}" style="transform:translate(${x}px,${y}px)"><circle class="ring" r="40" fill="none" stroke="#2b7bbf" stroke-width="6"/>
   <ellipse cx="3" cy="26" rx="26" ry="7" fill="#000" opacity=".16"/><circle r="30" fill="url(#adC${col})"/><circle r="30" fill="none" stroke="${c[2]}" stroke-width="2"/>
   <circle r="21" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="3"/><ellipse cx="-10" cy="-12" rx="10" ry="6" fill="#fff" opacity=".6"/></g>`}
const CDEFS=`<defs><radialGradient id="adCr" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".55" stop-color="#e23d3d"/><stop offset="1" stop-color="#9e1717"/></radialGradient>
 <radialGradient id="adCy" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff0a3"/><stop offset=".55" stop-color="#f6c21c"/><stop offset="1" stop-color="#b88a00"/></radialGradient>
 <linearGradient id="adTray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff"/><stop offset="1" stop-color="#dcecfb"/></linearGradient>
 <filter id="adSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#1c2340" flood-opacity=".18"/></filter></defs>`;
const MCOL=[['#bfe3ff','#3b82f6','#1e3a8a'],['#ffc2d1','#ec4899','#831843'],['#c8f7c5','#22c55e','#14532d'],['#ffe1a8','#f59e0b','#7c2d12'],['#e2d4ff','#8b5cf6','#3b0764']];
function marbleDefs(){return MCOL.map((c,i)=>`<radialGradient id="adM${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}
function marble(x,y,i,cls='',r=17,extra=''){return `<g class="${cls.replace('addrop','')}" ${extra} transform="translate(${x} ${y})"><g class="${cls.includes('addrop')?'addrop':''}"><ellipse cx="2" cy="${r-2}" rx="${r*.8}" ry="${r*.25}" fill="#000" opacity=".15"/><circle r="${r}" fill="url(#adM${i%5})"/>
  <path d="M${-r*.6} ${r*.2} Q0 ${-r*.5} ${r*.6} ${r*.1}" stroke="#fff" stroke-opacity=".45" stroke-width="${r*.18}" fill="none" stroke-linecap="round"/><circle cx="${-r*.35}" cy="${-r*.4}" r="${r*.22}" fill="#fff" opacity=".85"/></g></g>`}
function dog(x,y,s,c){const id='adDog'+c;return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="47" rx="36" ry="6" fill="#000" opacity=".14"/>
  <path d="M-30 4 q-18 -8 -14 -28" stroke="${c==='b'?'#7a4b22':'#3f3f46'}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${[-22,-9,11,23].map(lx=>`<rect x="${lx-4}" y="12" width="9" height="34" rx="4" fill="${c==='b'?'#8b5a2b':'#52525b'}"/>`).join('')}
  <ellipse cx="0" cy="8" rx="33" ry="19" fill="url(#${id})"/>${c==='w'?'<ellipse cx="-6" cy="2" rx="12" ry="9" fill="#27272a" opacity=".85"/>':''}
  <circle cx="30" cy="-12" r="17" fill="url(#${id})"/><ellipse cx="45" cy="-5" rx="11" ry="8" fill="${c==='b'?'#e7c49a':'#f4f4f5'}"/>
  <ellipse cx="54" cy="-8" rx="4.500" ry="3.500" fill="#111"/><circle cx="35" cy="-16" r="3.200" fill="#111"/><circle cx="36" cy="-17" r="1.100" fill="#fff"/>
  <path d="M22 -25 q-12 4 -9 24 q9 -4 13 -15z" fill="${c==='b'?'#6b3f17':'#27272a'}"/>
  <path d="M17 -1 q11 9 24 2" stroke="#e11d48" stroke-width="4.500" fill="none"/><circle cx="29" cy="5" r="3" fill="#facc15"/></g>`}
function tart(x,y,s){let p='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,a2=(i+.5)/14*Math.PI*2;p+=`${i?'':'M'+(34*Math.cos(a)).toFixed(1)+' '+(34*Math.sin(a)*.62).toFixed(1)} Q${(41*Math.cos(a2)).toFixed(1)} ${(41*Math.sin(a2)*.62).toFixed(1)} ${(34*Math.cos(a+Math.PI*2/14)).toFixed(1)} ${(34*Math.sin(a+Math.PI*2/14)*.62).toFixed(1)} `}
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="22" rx="40" ry="10" fill="#000" opacity=".15"/><path d="M-38 0 L-34 14 Q0 30 34 14 L38 0Z" fill="#c98a3d"/>
  <path d="${p}Z" fill="url(#adPastry)" stroke="#b9772f" stroke-width="1.500"/><ellipse cx="0" cy="0" rx="24" ry="14" fill="url(#adJam)"/><ellipse cx="-8" cy="-5" rx="8" ry="3.500" fill="#fff" opacity=".55"/></g>`}
function kid(x,y,s,i){const shirt=['#ef4444','#3b82f6','#22c55e','#a855f7','#f59e0b','#ec4899','#14b8a6','#f97316'][i%8],hair=['#3b2412','#111','#7a4b22','#d97706'][i%4],skin=['#f3c9a3','#e0a87a','#c98b5e','#f6d3b3'][i%4];
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="58" rx="18" ry="5" fill="#000" opacity=".15"/>
  <rect x="-9" y="26" width="7" height="30" rx="3" fill="#1e3a8a"/><rect x="2" y="26" width="7" height="30" rx="3" fill="#1e3a8a"/>
  <path d="M-15 4 Q0 -2 15 4 L13 30 L-13 30Z" fill="${shirt}"/><path d="M-15 6 L-22 24 M15 6 L22 24" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="0" cy="-10" r="13" fill="${skin}"/><path d="M-13 -12 Q-12 -27 0 -26 Q13 -27 13 -12 Q8 -19 0 -19 Q-8 -19 -13 -12Z" fill="${hair}"/>
  <circle cx="-4.500" cy="-9" r="1.800" fill="#111"/><circle cx="4.500" cy="-9" r="1.800" fill="#111"/><path d="M-4 -3 Q0 1 4 -3" stroke="#7f1d1d" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`}
function picDefs(){return `<defs><radialGradient id="adDogb" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#e1a865"/><stop offset=".6" stop-color="#b5793f"/><stop offset="1" stop-color="#7a4b22"/></radialGradient>
 <radialGradient id="adDogw" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e4e4e7"/><stop offset="1" stop-color="#a1a1aa"/></radialGradient>
 <radialGradient id="adPastry" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#ffe2a8"/><stop offset=".6" stop-color="#e9b064"/><stop offset="1" stop-color="#b9772f"/></radialGradient>
 <radialGradient id="adJam" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff6b81"/><stop offset=".6" stop-color="#c8102e"/><stop offset="1" stop-color="#7a0016"/></radialGradient></defs>`}

/* ---------- hub ---------- */
function icon(i){if(i===0)return `<svg class="ic" viewBox="0 0 240 150">${CDEFS}<g transform="translate(0 10) scale(.75)">${[0,1,2].map(k=>counterG('','r',36+k*64,60,k)).join('')}${[0,1].map(k=>counterG('','y',236+k*64,60,k)).join('')}</g><text x="120" y="135" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#1c2340">3 + 2 = ?</text></svg>`;
  if(i===1)return `<svg class="ic" viewBox="0 0 240 150"><defs>${marbleDefs()}</defs>${jarSVG(120,10,.42,[0,1,2,3,4].map((k,j)=>marble(0,0,k)).join(''),true)}${marble(205,40,1,'',14)}<path d="M190 58 Q170 70 162 82" stroke="#2b7bbf" stroke-width="4" fill="none" marker-end="url(#adAr)"/><defs><marker id="adAr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2b7bbf"/></marker></defs></svg>`;
  return `<svg class="ic" viewBox="0 0 240 150">${picDefs()}${dog(70,70,.85,'b')}<g transform="translate(150 22)"><circle cx="30" cy="30" r="26" fill="#bae6fd" fill-opacity=".35" stroke="#b7791f" stroke-width="7"/><rect x="48" y="50" width="12" height="42" rx="5" fill="#7a4b22" transform="rotate(-40 54 71)"/><text x="30" y="40" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#1c2340">?</text></g></svg>`}
function hub(){const all=A.stars.every(Boolean);
  return `<div class="adhub"><div class="adhero"><h2>ADDITION <em>ADVENTURE!</em></h2><p>VIRTUAL MATHS LAB</p></div>
   <div class="adcards">${MIS.map((m,i)=>`<button data-mis="${i}" class="${A.stars[i]?'done':''}">${icon(i)}<small>Mission ${i+1}</small><b>${m.name}</b><span style="width:44px;height:44px;display:block">${STAR(A.stars[i])}</span></button>`).join('')}</div>
   <div class="adbanner">${all?'ALL 3 MISSIONS COMPLETE! WELL DONE!':'COMPLETE ALL 3 MISSIONS!'} ${A.stars.map(STAR).join('')}${all?'<button class="adbig soft" id="adAgain" style="font-size:clamp(15px,1.4vw,20px);padding:8px 14px">Play again</button>':''}</div></div>`}
function top(i,round,total){return `<div class="adtop"><button class="adbig soft" id="adHub" style="font-size:clamp(15px,1.5vw,22px);padding:8px 16px">◀ Missions</button>
  <div class="adtitle"><small>MISSION ${i+1}</small>${MIS[i].name}</div><span class="adround">${round}/${total}</span><div class="adstars">${A.stars.map(STAR).join('')}</div></div>`}
function doneBox(i,last){return last?`<div class="admsg good">Mission complete!</div><div class="adrow"><button class="adbig go" id="adFinish">Get your star ★</button></div>`:`<div class="adrow"><button class="adbig go" id="adNextR">Next ▶</button></div>`}

/* ---------- Mission 1: Counter Collector ---------- */
function m1(){const R=A.m1,[a,b,opts]=M1[R.r],last=R.r===M1.length-1;
  const posA=k=>[70+(k%3)*80,95+Math.floor(k/3)*80],posB=k=>[560+(k%3)*80,95+Math.floor(k/3)*80],posT=k=>[230+(k%5)*110,340+Math.floor(k/5)*80];
  let ctrs='';for(let k=0;k<a;k++){const p=R.joined?posT(k):posA(k);ctrs+=counterG('','r',p[0],p[1],k)}for(let k=0;k<b;k++){const p=R.joined?posT(a+k):posB(k);ctrs+=counterG('','y',p[0],p[1],a+k)}
  const scene=`<svg viewBox="0 0 900 460">${CDEFS}
   <rect x="25" y="40" width="330" height="200" rx="24" fill="url(#adTray)" stroke="#9cc9ef" stroke-width="4" filter="url(#adSh)"/>
   <rect x="515" y="40" width="330" height="200" rx="24" fill="url(#adTray)" stroke="#9cc9ef" stroke-width="4" filter="url(#adSh)"/>
   <text x="190" y="30" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#c81e1e">${a}</text><text x="680" y="30" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#a16207">${b}</text>
   <text x="450" y="150" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#1c2340">+</text>
   <rect x="165" y="290" width="570" height="${a+b>5?170:100}" rx="24" fill="${R.joined?'#fff8e1':'#f8fbff'}" stroke="${R.joined?'#f2c94c':'#cfe6fb'}" stroke-width="4" stroke-dasharray="${R.joined?'0':'12 10'}"/>
   ${[0,1].map(r=>[0,1,2,3,4].map(c=>`<rect x="${178+c*110}" y="${302+r*80}" width="104" height="72" rx="12" fill="none" stroke="#e6dcc0" stroke-width="2" ${r===1&&a+b<=5?'display="none"':''}/>`).join('')).join('')}
   
   ${ctrs}</svg>`;
  let side=`<p class="adhint">${R.joined?'How many altogether?':'Make one group.'}</p><div class="adq">${a} + ${b} = <em>${R.ok?a+b:'?'}</em></div>`;
  if(!R.joined)side+=`<div class="adrow"><button class="adbig blue" id="adJoin">Put together!</button></div>`;
  else{side+=`<div class="adopts">${opts.map(o=>`<button data-o1="${o}" class="${R.ok&&o===a+b?'ok':R.no===o?'no':''}">${o}</button>`).join('')}</div>`;
    if(R.no!=null&&!R.ok)side+=`<div class="admsg try">Let’s count again!</div>`;
    side+=`<div class="adrow"><button class="adbig soft" id="adCount">Count them</button></div>`;
    if(R.ok)side+=`<div class="admsg good">${a} + ${b} = ${a+b}. Great!</div>`+doneBox(0,last)}
  return top(0,R.r+1,M1.length)+`<div class="adbody"><div class="adscene" id="adScene">${scene}</div><div class="adside">${side}</div></div>`}
function m1Join(){const R=A.m1;if(R.joined)return;const[a,b]=M1[R.r];R.joined=true;
  const posT=k=>[230+(k%5)*110,340+Math.floor(k/5)*80];
  document.querySelectorAll('#adScene .adctr').forEach((g,n)=>{const k=+g.dataset.i,p=posT(k);g.style.transitionDelay=(k*.12)+'s';g.style.transform=`translate(${p[0]}px,${p[1]}px)`});
  const tray=document.querySelector('#adScene rect[stroke-dasharray]');if(tray){tray.setAttribute('stroke-dasharray','0');tray.setAttribute('stroke','#f2c94c');tray.setAttribute('fill','#fff8e1')}
  for(let k=0;k<a+b;k++)setTimeout(()=>plink(k),k*120+500);
  setTimeout(()=>{if(A.scr==='m1')render()},(a+b)*120+1000)}
function countThem(){const[a,b]=M1[A.m1.r],tok=++A.tokC;const gs=[...document.querySelectorAll('#adScene .adctr')].sort((x,y)=>x.dataset.i-y.dataset.i);
  gs.forEach(g=>g.classList.remove('hl'));let i=0;(function nx(){if(tok!==A.tokC||A.scr!=='m1'||i>=gs.length)return;gs[i].classList.add('hl');sayNum(i+1);i++;setTimeout(nx,750)})()}
A.tokC=0;

/* ---------- Mission 2: Magic Marble Jar ---------- */
const NX=n=>70+n*76,JAR={x:160,y:30,w:180,h:260};
function jarSVG(cx,y0,s,inner,icon){const w=200*s,h=290*s,x=cx-w/2;
  return `<g><defs><linearGradient id="adGl${icon?'i':''}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".18" stop-color="#e6f4ff" stop-opacity=".25"/><stop offset=".8" stop-color="#e6f4ff" stop-opacity=".2"/><stop offset="1" stop-color="#ffffff" stop-opacity=".7"/></linearGradient></defs>
   <ellipse cx="${cx}" cy="${y0+h+30*s}" rx="${w*.55}" ry="${14*s}" fill="#000" opacity=".12"/>
   <path d="M${x} ${y0+50*s} Q${x} ${y0+30*s} ${x+20*s} ${y0+30*s} L${x+w-20*s} ${y0+30*s} Q${x+w} ${y0+30*s} ${x+w} ${y0+50*s} L${x+w} ${y0+h} Q${x+w} ${y0+h+26*s} ${x+w-26*s} ${y0+h+26*s} L${x+26*s} ${y0+h+26*s} Q${x} ${y0+h+26*s} ${x} ${y0+h}Z" fill="#e8f5ff" fill-opacity=".55" stroke="#8fbcd9" stroke-width="${4*s}"/>
   ${icon?`<g transform="translate(${cx} ${y0+h-6*s}) scale(${s})">${[0,1,2,3,4].map(k=>marble(((k%3)-1)*40,-Math.floor(k/3)*38,k)).join('')}</g>`:inner}
   <path d="M${x} ${y0+50*s} Q${x} ${y0+30*s} ${x+20*s} ${y0+30*s} L${x+w-20*s} ${y0+30*s} Q${x+w} ${y0+30*s} ${x+w} ${y0+50*s} L${x+w} ${y0+h} Q${x+w} ${y0+h+26*s} ${x+w-26*s} ${y0+h+26*s} L${x+26*s} ${y0+h+26*s} Q${x} ${y0+h+26*s} ${x} ${y0+h}Z" fill="url(#adGl${icon?'i':''})" stroke="#8fbcd9" stroke-width="${4*s}"/>
   <rect x="${x+14*s}" y="${y0+8*s}" width="${w-28*s}" height="${26*s}" rx="${9*s}" fill="#d7ecfb" stroke="#8fbcd9" stroke-width="${3*s}"/>
   <path d="M${x+20*s} ${y0+70*s} L${x+20*s} ${y0+h-20*s}" stroke="#fff" stroke-width="${10*s}" stroke-linecap="round" opacity=".65"/><path d="M${x+40*s} ${y0+80*s} L${x+40*s} ${y0+150*s}" stroke="#fff" stroke-width="${5*s}" stroke-linecap="round" opacity=".5"/></g>`}
function slotXY(j){const row=Math.floor(j/4),col=j%4;return[250+(col-1.5)*38,260-row*36]}
function plateXY(k,f,n){const bc=Math.ceil(f/2),pc=Math.ceil(n/2),w=(bc+pc)*42+34,x0=660-w/2+21;
  return k<f?[x0+Math.floor(k/2)*42,186+(k%2)*36]:[x0+bc*42+34+Math.floor((k-f)/2)*42,186+((k-f)%2)*36]}
function m2(){const R=A.m2,[f,n]=M2[R.r],t=f+n,inn=R.in,done=inn>=t,last=R.r===M2.length-1,firstDone=inn>=f;
  let inner='';for(let j=0;j<inn;j++){const[x,y]=slotXY(j);inner+=marble(x,y,j<f?0:1,(R.anim==='drop'&&j===inn-1)?'addrop':'')}
  let plate=`<ellipse cx="664" cy="236" rx="196" ry="30" fill="#000" opacity=".12"/>
   <ellipse cx="660" cy="206" rx="200" ry="58" fill="url(#adPlate)" stroke="#c7d2de" stroke-width="3"/>
   <ellipse cx="660" cy="203" rx="150" ry="38" fill="#f8fafc" stroke="#dde5ee" stroke-width="2"/>
   <path d="M500 190 Q520 160 600 154" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`;
  for(let k=inn;k<t;k++){const[x,y]=plateXY(k,f,n),can=k<f||firstDone;plate+=marble(x,y,k<f?0:1,can?'admb':'',17,`data-m="${k}"${can?'':' opacity=".4"'}`)}
  const arcs=[...Array(inn)].map((_,k)=>{const x1=NX(k),x2=NX(k+1),add=k>=f,cls=R.anim==='drop'&&k===inn-1?'adarc':'';
    return `<path class="${cls}" d="M${x1} 388 Q${(x1+x2)/2} 336 ${x2} 388" stroke="${add?'#f97316':'#3b82f6'}" stroke-width="5" fill="none" stroke-linecap="round"/>${add?`<text x="${(x1+x2)/2}" y="378" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#c2410c">+1</text>`:''}`}).join('');
  const msg=!firstDone?`Put in ${f} marbles. Count!`:!done?`Now add ${n} more!`:'STOP!';
  const scene=`<svg viewBox="0 0 900 460" id="adM2svg"><defs>${marbleDefs()}<radialGradient id="adPlate" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef3f8"/><stop offset="1" stop-color="#cfd9e3"/></radialGradient></defs>
   ${jarSVG(250,28,.8,inner)}
   <text x="660" y="${done?120:110}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${done?30:26}" fill="${done?'#1f8a4c':firstDone?'#c2410c':'#2b7bbf'}">${msg}</text>
   ${plate}
   <line x1="${NX(0)-20}" y1="400" x2="${NX(10)+20}" y2="400" stroke="#1c2340" stroke-width="4"/>
   ${[...Array(11)].map((_,k)=>`<line x1="${NX(k)}" y1="390" x2="${NX(k)}" y2="410" stroke="#1c2340" stroke-width="3"/><text x="${NX(k)}" y="438" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="${firstDone&&k===f?'#2b7bbf':done&&k===t?'#1f8a4c':'#1c2340'}">${k}</text>`).join('')}
   ${firstDone?`<circle cx="${NX(f)}" cy="429" r="21" fill="none" stroke="#2b7bbf" stroke-width="3"/>`:''}
   ${arcs}
   <g transform="translate(${NX(inn)} 0)"><g class="${R.anim==='drop'&&inn>0?'adjump':''}" style="--dx:-76px"><path d="M-9 340 L9 340 L0 392Z" fill="#e23d5b"/><circle cx="0" cy="322" r="22" fill="#e23d5b" stroke="#9e1730" stroke-width="3"/><text x="0" y="330" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff">${inn}</text></g></g></svg>`;
  const phase=done?3:!firstDone?0:inn===f?1:2;
  let side=`<div class="adchips">${['START.','ADD.','JUMP.','STOP.'].map((x,i)=>`<span class="${i===phase||(phase===2&&i===1)?'on':''}">${x}</span>`).join('')}</div>
   <div class="adq" style="font-size:clamp(34px,4.2vw,64px)">${f} + ${n} = <em>${done?t:'?'}</em></div>
   <div class="adboxes"><div><small>First</small><b>${Math.min(inn,f)}</b></div><div><small>Added</small><b>${Math.max(0,inn-f)}</b></div><div><small>Now</small><b>${inn}</b></div></div>`;
  if(!done)side+=`<div class="adrow"><button class="adbig blue" id="adAdd1">Add 1 marble</button><button class="adbig soft" id="adReset">Empty the jar</button></div>`;
  else side+=`<div class="admsg good">${f} + ${n} = ${t}. Well done!</div><div class="adrow"><button class="adbig go" id="${last?'adFinish':'adNextR'}">${last?'Get your star ★':'Next ▶'}</button><button class="adbig soft" id="adReset">Empty the jar</button></div>`;
  return top(1,R.r+1,M2.length)+`<div class="adbody"><div class="adscene" id="adScene">${scene}</div><div class="adside">${side}</div></div>`}
function m2Add(){const R=A.m2,[f,n]=M2[R.r];if(R.in>=f+n)return;R.in++;R.anim='drop';plink(R.in);render();
  setTimeout(()=>sayNum(R.in),250);
  if(R.in>=f+n){setTimeout(()=>{if(A.scr!=='m2')return;yay();tick();saySumDelayed(f,n,f+n)},900)}}
function saySumDelayed(a,b,c){setTimeout(()=>saySum(a,b,c),900)}

/* ---------- Mission 3: Problem Detective ---------- */
function groupArt(P,side,count,x0){let g='';const cols=count<=2?count:count<=4?2:3,rows=Math.ceil(count/cols),cw=380/cols,ch=290/rows,sc=Math.min(1.25,cw/120,ch/(P.thing==='kid'?95:75));
  for(let k=0;k<count;k++){const c=k%cols,r=Math.floor(k/cols),inRow=Math.min(cols,count-r*cols),off=(cols-inRow)*cw/2,bx=x0+15+off+cw*(c+.5),by=95+ch*(r+.5);
    g+=P.thing==='dog'?dog(bx-12*sc,by-10*sc,sc,side?'w':'b'):P.thing==='tart'?tart(bx,by,sc):kid(bx,by-15*sc,sc,k+side*4)}
  return g}
function m3(){const R=A.m3,P=M3[R.r],last=R.r===M3.length-1,pd=R.parts[0]===P.a&&R.parts[1]===P.b;
  const box=(i,x)=>`<rect x="${x}" y="20" width="410" height="400" rx="24" fill="${i?'#f3f9ff':'#fffaf0'}" stroke="${i?'#9cc9ef':'#f2c94c'}" stroke-width="4"/>
    <text x="${x+205}" y="62" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="32" fill="#1c2340">${P.who[i]}</text>
    ${R.parts[i]===(i?P.b:P.a)?`<text x="${x+205}" y="405" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#1f8a4c">${i?P.b:P.a} ${P.name}</text>`:''}`;
  const bg=P.thing==='kid'?`<g opacity=".35"><rect x="20" y="360" width="410" height="60" fill="#86efac"/><rect x="470" y="360" width="410" height="60" fill="#86efac"/>
     <path d="M60 360 L60 120 M100 360 L100 120" stroke="#64748b" stroke-width="8"/>${[0,1,2,3,4,5].map(k=>`<path d="M60 ${150+k*36} L100 ${150+k*36}" stroke="#64748b" stroke-width="6"/>`).join('')}
     <path d="M100 120 L130 120 Q330 140 400 350 L360 360 Q300 170 100 150Z" fill="#ef4444"/>
     <path d="M520 90 L500 360 M520 90 L540 360 M840 90 L820 360 M840 90 L860 360 M510 90 L850 90" stroke="#64748b" stroke-width="9" stroke-linecap="round"/></g>`:'';
  const scene=`<svg viewBox="0 0 900 440">${picDefs()}${box(0,20)}${box(1,470)}${bg}${groupArt(P,0,P.a,20)}${groupArt(P,1,P.b,470)}</svg>`;
  const circ=(cx,cy,v,i,whole)=>{const sel=!whole&&R.sel===i&&!pd,ok=whole?R.ok:v===(i?P.b:P.a),no=!whole&&R.wrongPart===i;
    return `<g class="${whole?'':'pc'}" data-pc="${i}"><circle cx="${cx}" cy="${cy}" r="${whole?54:46}" fill="${ok&&v!=null?'#d9f6e2':sel?'#fff6c7':'#fff'}" stroke="${ok&&v!=null?'#1f8a4c':sel?'#e0a800':no?'#f3b2a9':'#1c2340'}" stroke-width="${sel?7:5}"/>
     <text x="${cx}" y="${cy+3}" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka" font-weight="700" font-size="${whole?50:44}" fill="#1c2340">${v??(sel?'?':'')}</text>${whole?`<text x="${cx}" y="${cy-70}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="20" fill="#2b7bbf">whole</text>`:`<text x="${cx}" y="${cy+68}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="20" fill="#2b7bbf">part</text>`}</g>`};
  const pw=`<svg viewBox="0 0 360 290"><path d="M180 92 L92 190 M180 92 L268 190" stroke="#1c2340" stroke-width="7" stroke-linecap="round"/>${circ(180,88,R.ok?P.a+P.b:null,2,true)}${circ(92,196,R.parts[0],0)}${circ(268,196,R.parts[1],1)}</svg>`;
  let side=`<p class="adstory">${P.story}</p><div class="adpw">${pw}</div>`;
  if(!pd){side+=`<p class="adhint">Tap a part. Count. Choose the number.</p><div class="adnums">${[1,2,3,4,5,6,7,8,9,10].map(k=>`<button data-n3="${k}" class="${R.no===k?'no':''}">${k}</button>`).join('')}</div>`;
    if(R.no!=null)side+=`<div class="admsg try">Count again!</div>`}
  else{side+=`<p class="adhint">How many altogether?</p><div class="adq" style="font-size:clamp(32px,3.8vw,58px)">${P.a} + ${P.b} = <em>${R.ok?P.a+P.b:'?'}</em></div>
    <div class="adopts">${P.opts.map(o=>`<button data-o3="${o}" class="${R.ok&&o===P.a+P.b?'ok':R.no===o?'no':''}">${o}</button>`).join('')}</div>`;
    if(R.no!=null&&!R.ok)side+=`<div class="admsg try">Let’s count again!</div>`;
    if(R.ok)side+=`<div class="admsg good">${P.a} + ${P.b} = ${P.a+P.b} ${P.name}!</div><div class="adrow"><button class="adbig go" id="${last?'adFinish':'adNextR'}">${last?'Get your star ★':'Next ▶'}</button></div>`}
  return top(2,R.r+1,M3.length)+`<div class="adbody"><div class="adscene" id="adScene">${scene}</div><div class="adside${R.ok?' solved':''}">${side}</div></div>`}

/* ---------- render and actions ---------- */
function tick(){const sc=document.querySelector('#v-add .adscene');if(!sc)return;sc.insertAdjacentHTML('beforeend',TICK);setTimeout(()=>{const t=sc.querySelector('.adtick');if(t)t.remove()},1600);try{party(sc)}catch(e){}}
function render(){const el=document.getElementById('adv');if(!el)return;
  el.innerHTML=A.scr==='hub'?hub():A.scr==='m1'?m1():A.scr==='m2'?m2():m3();A.m2.anim=null;A.m3.wrongPart=null;
  if(A.scr==='hub'&&A.stars.every(Boolean)&&!A.cheered){A.cheered=true;setTimeout(()=>{yay();try{party(el)}catch(e){}},200)}}
window.advRender=render;
function finish(i){A.stars[i]=1;yay();A.scr='hub';render();try{party(document.getElementById('adv'))}catch(e){}}
function nextRound(){const s=A.scr;if(s==='m1'){Object.assign(A.m1,{r:A.m1.r+1,joined:false,ok:false,no:null})}
  else if(s==='m2'){Object.assign(A.m2,{r:A.m2.r+1,in:0,anim:null})}
  else Object.assign(A.m3,{r:A.m3.r+1,parts:[null,null],sel:0,ok:false,no:null});render()}
function openMission(i){A.scr='m'+(i+1);
  if(i===0&&A.m1.r>=M1.length-1&&A.m1.ok)Object.assign(A.m1,{r:0,joined:false,ok:false,no:null});
  if(i===1&&A.m2.r>=M2.length-1&&A.m2.in>=M2[A.m2.r][0]+M2[A.m2.r][1])Object.assign(A.m2,{r:0,in:0});
  if(i===2&&A.m3.r>=M3.length-1&&A.m3.ok)Object.assign(A.m3,{r:0,parts:[null,null],sel:0,ok:false,no:null});
  render()}
const root=document.getElementById('v-add');
root.addEventListener('click',e=>{const b=e.target.closest('button,.pc');if(!b)return;
  if(b.dataset.mis!=null)return openMission(+b.dataset.mis);
  if(b.classList.contains('pc')){const i=+b.dataset.pc;if(i<2&&!(A.m3.parts[0]===M3[A.m3.r].a&&A.m3.parts[1]===M3[A.m3.r].b)){A.m3.sel=i;A.m3.no=null;plink(i);render()}return}
  if(b.dataset.o1){const R=A.m1,[a,bb]=M1[R.r];if(R.ok)return;const o=+b.dataset.o1;if(o===a+bb){R.ok=true;R.no=null;render();yay();tick();praise();setTimeout(()=>saySum(a,bb,a+bb),1500)}else{R.no=o;render();soft();again()}return}
  if(b.dataset.o3){const R=A.m3,P=M3[R.r];if(R.ok)return;const o=+b.dataset.o3;if(o===P.a+P.b){R.ok=true;R.no=null;render();yay();tick();praise();setTimeout(()=>saySum(P.a,P.b,P.a+P.b),1500)}else{R.no=o;render();soft();again()}return}
  if(b.dataset.n3){const R=A.m3,P=M3[R.r],v=+b.dataset.n3,want=R.sel?P.b:P.a;
    if(v===want){R.parts[R.sel]=v;R.no=null;plink(v);sayNum(v);if(R.parts[0]!==P.a)R.sel=0;else if(R.parts[1]!==P.b)R.sel=1;render();if(R.parts[0]===P.a&&R.parts[1]===P.b)yay()}
    else{R.no=v;R.wrongPart=R.sel;render();soft();again()}return}
  switch(b.id){
    case'adHub':A.scr='hub';A.tokC++;return render();
    case'adJoin':return m1Join();
    case'adCount':return countThem();
    case'adAdd1':return m2Add();
    case'adReset':A.m2.in=0;A.m2.anim=null;soft();return render();
    case'adNextR':return nextRound();
    case'adFinish':return finish(A.scr==='m1'?0:A.scr==='m2'?1:2);
    case'adAgain':Object.assign(A,{stars:[0,0,0],cheered:false});Object.assign(A.m1,{r:0,joined:false,ok:false,no:null});Object.assign(A.m2,{r:0,in:0,anim:null});Object.assign(A.m3,{r:0,parts:[null,null],sel:0,ok:false,no:null});return render()}});
/* drag a marble from the bowl into the jar */
let DR=null;
root.addEventListener('pointerdown',e=>{const g=e.target.closest('.admb');if(!g||A.scr!=='m2')return;const svg=document.getElementById('adM2svg');e.preventDefault();
  const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());
  const t=g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);DR={g,svg,ox:+t[1],oy:+t[2],sx:p.x,sy:p.y,x:+t[1],y:+t[2]};g.classList.add('dragging');svg.appendChild(g);try{svg.setPointerCapture(e.pointerId)}catch(_){}});
root.addEventListener('pointermove',e=>{if(!DR)return;const pt=DR.svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(DR.svg.getScreenCTM().inverse());
  DR.x=DR.ox+p.x-DR.sx;DR.y=DR.oy+p.y-DR.sy;DR.g.setAttribute('transform',`translate(${DR.x} ${DR.y})`)});
function drop(){if(!DR)return;const{ x,y}=DR,inJar=x>JAR.x&&x<JAR.x+JAR.w&&y>JAR.y-20&&y<JAR.y+JAR.h+20;DR=null;if(inJar)m2Add();else render()}
root.addEventListener('pointerup',drop);root.addEventListener('pointercancel',drop);
/* teacher bar: Next/Back move between the hub and the missions */
const ORDER=['hub','m1','m2','m3'];
window.advNext=()=>{const i=ORDER.indexOf(A.scr);if(i>=ORDER.length-1)return false;A.scr=ORDER[i+1];render();return true};
window.advPrev=()=>{const i=ORDER.indexOf(A.scr);if(i<=0)return false;A.scr=ORDER[i-1];render();return true};
if(S.sec==='aa')render();
})();
