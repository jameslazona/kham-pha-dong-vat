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
.admode{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.admode button{background:#fff;border:4px solid #cfe6fb;border-radius:18px;box-shadow:0 6px 0 #cfe6fb;padding:4px 0;font-family:Fredoka;color:#1c2340}
.admode button small{display:block;font-weight:700;font-size:clamp(16px,1.6vw,24px)}
.admode button b{font-weight:700;font-size:clamp(36px,4.2vw,62px);line-height:1.05}
.admode .f small{color:#1d4ed8}.admode .a small{color:#b4470a}.admode .n small{color:#1f8a4c}
.admode .f.on{background:#e3edff;border-color:#2f74e8;box-shadow:0 6px 0 #1d4ed8}
.admode .a.on{background:#fff0e3;border-color:#f2711c;box-shadow:0 6px 0 #b4470a}
.admode .n.on{background:#ddf7e6;border-color:#1f8a4c;box-shadow:0 6px 0 #156637}
.admode button:active{transform:translateY(4px)}.admode button[disabled]{opacity:.45}.admode.done button[disabled]{opacity:1}
@media (max-width:860px){.adbody{grid-template-columns:1fr}.adcards{grid-template-columns:1fr}}
</style>`);

const A={scr:'hub',stars:[0,0,0],cheered:false,
  m1:{r:0,joined:false,ok:false,no:null},
  m2:{r:0,first:0,add:0,mode:'first',now:false,no:null,ok:false,anim:null},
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
/* plastic counters with real thickness, a moulded ridge and a soft blurred shadow */
function counterG(cls,col,x,y,i){const c=col==='r'?['#ff8a8a','#d92d2d','#8f1212','#6b0b0b']:['#fff1a6','#f3bd16','#a87b00','#7a5800'];
  return `<g class="adctr ${cls}" data-i="${i}" style="transform:translate(${x}px,${y}px)"><circle class="ring" r="41" fill="none" stroke="#2b7bbf" stroke-width="6"/>
   <ellipse cx="5" cy="31" rx="31" ry="8" fill="#0b1220" opacity=".3" filter="url(#adBlur3)"/>
   <circle cy="5" r="30" fill="${c[3]}"/><circle cy="3" r="30" fill="${c[2]}"/>
   <circle r="30" fill="url(#adC${col})"/>
   <circle r="22" fill="none" stroke="${c[3]}" stroke-opacity=".35" stroke-width="2.500"/><circle r="20.500" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.500"/>
   <circle r="18" fill="url(#adCdish)"/>
   <path d="M-25 -9 A27 27 0 0 1 -6 -26" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/>
   <ellipse cx="-11" cy="-14" rx="6" ry="3" transform="rotate(-35 -11 -14)" fill="#fff" opacity=".8"/></g>`}
const FX=`<filter id="adBlur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="adBlur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.800"/></filter>
 <filter id="adBlur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="adFur" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.400 .300" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.100 .600" result="a"/><feComposite in="a" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
 <filter id="adCrumb" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".900" numOctaves="3" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .18  0 0 0 0 .02  0 0 0 -1.300 .700" result="a"/><feComposite in="a" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
 <filter id="adGrass" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".080 .900" numOctaves="2" seed="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .05  0 0 0 0 .3  0 0 0 0 .05  0 0 0 -1.200 .650" result="a"/><feComposite in="a" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>`;
const CDEFS=`<defs>${FX}<radialGradient id="adCr" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#ff9c9c"/><stop offset=".5" stop-color="#e33434"/><stop offset="1" stop-color="#a51818"/></radialGradient>
 <radialGradient id="adCy" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff4b8"/><stop offset=".5" stop-color="#f7c51e"/><stop offset="1" stop-color="#c08c00"/></radialGradient>
 <radialGradient id="adCdish" cx="60%" cy="65%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></radialGradient>
 <linearGradient id="adTray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#d9e8f6"/></linearGradient>
 <linearGradient id="adTrayIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9dcee"/><stop offset=".15" stop-color="#eef5fc"/><stop offset="1" stop-color="#f7fbff"/></linearGradient>
 <filter id="adSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1c2340" flood-opacity=".22"/></filter></defs>`;
/* glass marbles: tinted glass, a twisted cat's-eye core, refraction shading, caustic light and reflections */
const MCOL=[['#d6ecff','#2f74e8','#173f9c','#0c2463'],['#ffe0c2','#f2711c','#b4470a','#6e2803']];
function marbleDefs(){return FX+MCOL.map((c,i)=>`<radialGradient id="adMb${i}" cx="40%" cy="36%" r="70%"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}" stop-opacity=".55"/><stop offset=".85" stop-color="${c[2]}" stop-opacity=".8"/><stop offset="1" stop-color="${c[3]}"/></radialGradient>
 <linearGradient id="adMe${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`).join('')+
 `<radialGradient id="adMsh" cx="34%" cy="30%" r="78%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
 <radialGradient id="adMglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`}
function marble(x,y,i,cls='',r=17,extra=''){const c=MCOL[i%2],q=v=>(v*r).toFixed(1);
  return `<g class="${cls.replace('addrop','')}" ${extra} transform="translate(${x} ${y})"><g class="${cls.includes('addrop')?'addrop':''}">
  <ellipse cx="${q(.3)}" cy="${q(.9)}" rx="${q(.95)}" ry="${q(.26)}" fill="#0b1220" opacity=".3" filter="url(#adBlur2)"/>
  <ellipse cx="${q(.42)}" cy="${q(.86)}" rx="${q(.45)}" ry="${q(.12)}" fill="${c[1]}" opacity=".45" filter="url(#adBlur2)"/>
  <circle r="${r}" fill="url(#adMb${i%2})"/>
  <path d="M${q(-.62)} ${q(.3)} C${q(-.25)} ${q(-.35)} ${q(.25)} ${q(-.5)} ${q(.62)} ${q(-.2)} C${q(.2)} ${q(-.08)} ${q(-.15)} ${q(.18)} ${q(-.62)} ${q(.3)}Z" fill="url(#adMe${i%2})" opacity=".95"/>
  <path d="M${q(-.4)} ${q(.62)} C${q(-.05)} ${q(.12)} ${q(.35)} ${q(.02)} ${q(.6)} ${q(.32)} C${q(.25)} ${q(.36)} ${q(0)} ${q(.5)} ${q(-.4)} ${q(.62)}Z" fill="${c[2]}" opacity=".75"/>
  <circle r="${r}" fill="url(#adMsh)"/>
  <ellipse cx="${q(.18)}" cy="${q(.38)}" rx="${q(.4)}" ry="${q(.22)}" fill="url(#adMglow)" opacity=".35"/>
  <ellipse cx="${q(-.36)}" cy="${q(-.44)}" rx="${q(.3)}" ry="${q(.16)}" transform="rotate(-35 ${q(-.36)} ${q(-.44)})" fill="#fff" opacity=".95"/>
  <ellipse cx="${q(.45)}" cy="${q(.5)}" rx="${q(.14)}" ry="${q(.06)}" transform="rotate(-35 ${q(.45)} ${q(.5)})" fill="#fff" opacity=".55"/>
  <circle r="${r-.7}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.200"/></g></g>`}
/* dogs: side view with fur texture, floppy ear, wet nose and a collar */
function dog(x,y,s,c){const b=c==='b',L=b?'#f0c88c':'#ffffff',M=b?'#c98b45':'#ece9e6',D=b?'#8a5524':'#a8a29e',E=b?'#7b4518':'#232323',P=b?'#f6dcb0':'#fafafa';
  const spots=b?'':`<ellipse cx="-20" cy="-12" rx="8" ry="6" fill="#262626"/><ellipse cx="2" cy="-2" rx="6" ry="5" fill="#262626"/><ellipse cx="-30" cy="4" rx="4" ry="3.500" fill="#262626"/><ellipse cx="16" cy="-14" rx="5" ry="4" fill="#262626"/><ellipse cx="-6" cy="-18" rx="3.500" ry="3" fill="#262626"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="4" cy="47" rx="50" ry="7" fill="#0b1220" opacity=".28" filter="url(#adBlur3)"/>
  <path d="M-26 6 L-27 42 Q-27 46 -22 46 L-16 46 L-18 8Z" fill="${D}"/><path d="M26 4 L27 42 Q27 46 32 46 L36 46 L34 6Z" fill="${D}"/>
  <path d="M-38 -4 C-54 -10 -60 -26 -52 -40" stroke="${b?M:'#cfcac4'}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-40 -6 C-54 -12 -58 -26 -52 -38" stroke="${L}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
  <g filter="url(#adFur)">
   <path d="M-42 2 C-48 -14 -36 -24 -14 -24 L22 -26 C38 -26 46 -14 44 2 C42 14 32 17 18 15 C6 13 -10 15 -24 15 C-36 15 -40 10 -42 2Z" fill="url(#adFurG${c})"/>
   ${spots}
   <path d="M-40 -2 C-44 14 -32 22 -30 30 L-30 42 Q-30 46 -26 46 L-20 46 L-20 28 C-18 16 -22 4 -26 -2Z" fill="url(#adFurG${c})"/>
   <path d="M18 4 L17 42 Q17 46 21 46 L28 46 L28 6Z" fill="url(#adFurG${c})"/>
   <path d="M24 -22 C30 -36 42 -42 50 -40 L50 -20 C46 -10 36 -6 26 -6Z" fill="url(#adFurG${c})"/>
   <ellipse cx="53" cy="-41" rx="16" ry="14" fill="url(#adFurG${c})"/>
   <path d="M58 -48 C67 -48 76 -44 77 -37 C77 -31 71 -29 63 -30 C58 -31 55 -38 58 -48Z" fill="${P}"/>
  </g>
  <ellipse cx="-2" cy="11" rx="34" ry="5" fill="${D}" opacity=".25"/>
  <ellipse cx="-24" cy="46" rx="6" ry="2.500" fill="${P}"/><ellipse cx="23" cy="46" rx="6" ry="2.500" fill="${P}"/>
  <ellipse cx="75" cy="-41" rx="4.500" ry="3.600" fill="#161616"/><ellipse cx="74" cy="-42.500" rx="1.600" ry=".9" fill="#fff" opacity=".7"/>
  <path d="M63 -31 Q68 -28 73 -32" stroke="#3a2418" stroke-width="1.600" fill="none" stroke-linecap="round"/>
  <ellipse cx="58" cy="-45" rx="3" ry="3.200" fill="#2a1a0e"/><circle cx="59" cy="-46" r="1.100" fill="#fff"/>
  <path d="M54 -50 Q58 -52 62 -49" stroke="${E}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M46 -53 C37 -53 35 -42 37 -28 C39 -21 46 -23 48 -30 C51 -39 51 -48 46 -53Z" fill="${E}" filter="url(#adFur)"/>
  <path d="M37 -22 C42 -17 51 -17 56 -24" stroke="#c81e3c" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle cx="47" cy="-15" r="3.200" fill="#f5c542" stroke="#b7791f" stroke-width="1"/></g>`}
/* jam tarts: fluted pastry case, crimped baked rim with crumbs, glossy jam */
function tart(x,y,s){let p='';for(let i=0;i<16;i++){const a=i/16*Math.PI*2,a2=(i+.5)/16*Math.PI*2,a3=a+Math.PI*2/16;p+=`${i?'':'M'+(33*Math.cos(a)).toFixed(1)+' '+(33*Math.sin(a)*.6).toFixed(1)} Q${(40*Math.cos(a2)).toFixed(1)} ${(40*Math.sin(a2)*.6).toFixed(1)} ${(33*Math.cos(a3)).toFixed(1)} ${(33*Math.sin(a3)*.6).toFixed(1)} `}
  const flutes=[-30,-22,-14,-6,2,10,18,26].map(k=>`<path d="M${k} ${4+Math.abs(k)*.05} L${k*.85} ${18+(1-Math.abs(k)/40)*4}" stroke="#8a5420" stroke-width="2" opacity=".35"/>`).join('');
  const sugar=[[-28,-6],[-20,-14],[22,-13],[30,-4],[-8,-19],[12,-18],[26,6],[-30,5]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".9" fill="#fff" opacity=".85"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="3" cy="25" rx="44" ry="9" fill="#0b1220" opacity=".3" filter="url(#adBlur3)"/>
  <path d="M-39 0 L-31 17 Q0 30 31 17 L39 0Z" fill="url(#adCase)"/>${flutes}
  <path d="${p}Z" fill="url(#adPastry)" stroke="#a5641f" stroke-width="1" filter="url(#adCrumb)"/>
  <ellipse cx="0" cy="1" rx="26" ry="14.500" fill="#8a4f16" opacity=".55"/>
  <ellipse cx="0" cy="0" rx="24" ry="13" fill="url(#adJam)"/>
  <path d="M-16 -4 Q-6 -11 8 -10" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".7"/><ellipse cx="11" cy="5" rx="5" ry="1.800" fill="#fff" opacity=".35"/>
  ${sugar}</g>`}
/* children: shaded skin, hair styles, clothes with folds; pose 'sit' bends the legs for slides and swings */
function kid(x,y,s,i,pose){const shirt=[['#ef4444','#b91c1c'],['#3b82f6','#1d4ed8'],['#22c55e','#15803d'],['#a855f7','#7e22ce'],['#f59e0b','#b45309'],['#ec4899','#be185d'],['#14b8a6','#0f766e'],['#f97316','#c2410c']][i%8],
  hair=['#3b2412','#141414','#6b3a17','#a0522d'][i%4],skin=[['#f6d2b4','#d9a27c'],['#e8b48c','#bf8559'],['#c98b5e','#9c6339'],['#f9dcc4','#dcab86']][i%4],pants=['#1e3a8a','#334155','#3f2a1e','#0f5f6e'][i%4],girl=i%2===1;
  const legs=pose==='sit'
   ?`<path d="M-9 22 L12 22 Q16 22 16 27 L16 30 L-9 30Z" fill="${pants}"/><path d="M8 24 L24 24 L24 31 L8 31Z" fill="${pants}"/>
     <rect x="18" y="29" width="6" height="18" rx="3" fill="${skin[0]}"/><rect x="10" y="29" width="6" height="18" rx="3" fill="${skin[1]}"/>
     <path d="M17 46 h11 q3 0 3 3 v1 h-14z" fill="#222"/><path d="M9 46 h10 q3 0 3 3 v1 h-13z" fill="#333"/>`
   :`<path d="M-11 22 L11 22 L12 36 L1 36 L0 30 L-1 36 L-12 36Z" fill="${pants}"/>
     <rect x="-9" y="35" width="7" height="16" rx="3" fill="${skin[1]}"/><rect x="2" y="35" width="7" height="16" rx="3" fill="${skin[0]}"/>
     <rect x="-9" y="49" width="7" height="3" fill="#fff"/><rect x="2" y="49" width="7" height="3" fill="#fff"/>
     <path d="M-11 52 h10 q2 0 2 3 v1 h-13 q-1 -4 1 -4z" fill="#222"/><path d="M1 52 h10 q3 0 3 3 v1 h-13z" fill="#2b2b2b"/>`;
  const hairBack=girl?`<path d="M-13 -20 C-15 -4 -13 4 -9 6 L9 6 C13 4 15 -4 13 -20Z" fill="${hair}"/>`:'';
  const hairTop=girl?`<path d="M-13 -18 C-14 -34 14 -34 13 -18 C10 -26 4 -28 -2 -24 C-6 -27 -11 -24 -13 -18Z" fill="${hair}"/><circle cx="12" cy="-24" r="3" fill="${shirt[0]}"/>`
   :`<path d="M-12.500 -17 C-14 -33 13 -35 12.500 -18 C9 -25 2 -25 -3 -23 C-7 -24 -10 -22 -12.500 -17Z" fill="${hair}"/><path d="M-6 -30 Q0 -33 6 -30" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="56" rx="17" ry="4" fill="#0b1220" opacity="${pose==='sit'?0:.28}" filter="url(#adBlur2)"/>
  ${legs}${hairBack}
  <path d="M-15 -1 C-15 -5 -11 -7 -6 -7 L6 -7 C11 -7 15 -5 15 -1 L14 24 L-14 24Z" fill="${shirt[0]}"/>
  <path d="M6 -7 C11 -7 15 -5 15 -1 L14 24 L6 24Z" fill="${shirt[1]}" opacity=".55"/><path d="M-8 6 Q-4 9 -8 14 M5 10 Q8 13 5 17" stroke="${shirt[1]}" stroke-width="1.200" fill="none" opacity=".6"/>
  <path d="M-15 -1 L-20 8 L-15 11 L-13 4Z" fill="${shirt[0]}"/><path d="M15 -1 L20 8 L15 11 L13 4Z" fill="${shirt[1]}"/>
  <path d="M-18 9 L-19 22" stroke="${skin[0]}" stroke-width="5.500" stroke-linecap="round"/><path d="M18 9 L19 22" stroke="${skin[1]}" stroke-width="5.500" stroke-linecap="round"/>
  <circle cx="-19" cy="23" r="3.200" fill="${skin[0]}"/><circle cx="19" cy="23" r="3.200" fill="${skin[1]}"/>
  <rect x="-3.500" y="-11" width="7" height="6" fill="${skin[1]}"/>
  <ellipse cx="-11.500" cy="-17" rx="2.500" ry="3.500" fill="${skin[1]}"/><ellipse cx="11.500" cy="-17" rx="2.500" ry="3.500" fill="${skin[1]}"/>
  <ellipse cx="0" cy="-19" rx="11.500" ry="12.500" fill="url(#adSkin${i%4})"/>
  ${hairTop}
  <ellipse cx="-4.200" cy="-18" rx="2.300" ry="2.600" fill="#fff"/><ellipse cx="4.200" cy="-18" rx="2.300" ry="2.600" fill="#fff"/>
  <circle cx="-3.900" cy="-17.600" r="1.600" fill="#3b2412"/><circle cx="4.500" cy="-17.600" r="1.600" fill="#3b2412"/><circle cx="-3.400" cy="-18.300" r=".55" fill="#fff"/><circle cx="5" cy="-18.300" r=".55" fill="#fff"/>
  <path d="M-6.500 -22 Q-4.500 -23.500 -2 -22.500 M2 -22.500 Q4.500 -23.500 6.500 -22" stroke="${hair}" stroke-width="1.100" fill="none" stroke-linecap="round"/>
  <path d="M0 -16 Q1.200 -13.500 -.6 -13" stroke="${skin[1]}" stroke-width="1" fill="none"/>
  <ellipse cx="-6.500" cy="-13.500" rx="2.400" ry="1.400" fill="#f87171" opacity=".3"/><ellipse cx="6.500" cy="-13.500" rx="2.400" ry="1.400" fill="#f87171" opacity=".3"/>
  <path d="M-3.500 -11.500 Q0 -8.500 3.500 -11.500 Q0 -10 -3.500 -11.500Z" fill="#9b2c2c" stroke="#7f1d1d" stroke-width=".8"/></g>`}
function picDefs(){return `<defs>${FX}
 <linearGradient id="adFurGb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b874"/><stop offset=".55" stop-color="#c98b45"/><stop offset="1" stop-color="#93592a"/></linearGradient>
 <linearGradient id="adFurGw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#efedea"/><stop offset="1" stop-color="#bdb8b2"/></linearGradient>
 <radialGradient id="adPastry" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#f7d59a"/><stop offset=".6" stop-color="#e0a458"/><stop offset="1" stop-color="#a8641f"/></radialGradient>
 <linearGradient id="adCase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c5c1e"/><stop offset=".3" stop-color="#d89a52"/><stop offset=".6" stop-color="#e5ad66"/><stop offset="1" stop-color="#8f521a"/></linearGradient>
 <radialGradient id="adJam" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff5a73"/><stop offset=".55" stop-color="#c50f2e"/><stop offset="1" stop-color="#6e0012"/></radialGradient>
 ${[['#f6d2b4','#d9a27c'],['#e8b48c','#bf8559'],['#c98b5e','#9c6339'],['#f9dcc4','#dcab86']].map((k,j)=>`<radialGradient id="adSkin${j}" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${k[0]}"/><stop offset=".75" stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/></radialGradient>`).join('')}
 <linearGradient id="adSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#eef8ff"/></linearGradient>
 <linearGradient id="adGrassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc96b"/><stop offset="1" stop-color="#3f9a3a"/></linearGradient>
 <linearGradient id="adSlide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b5b"/><stop offset=".5" stop-color="#e63322"/><stop offset="1" stop-color="#a81b10"/></linearGradient>
 <linearGradient id="adSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b6b7c"/><stop offset=".35" stop-color="#d9e1e8"/><stop offset=".6" stop-color="#9aa8b6"/><stop offset="1" stop-color="#4b5866"/></linearGradient>
 <linearGradient id="adSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6b7c"/><stop offset=".35" stop-color="#d9e1e8"/><stop offset=".6" stop-color="#9aa8b6"/><stop offset="1" stop-color="#4b5866"/></linearGradient>
 <linearGradient id="adTrayMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5e9ee"/><stop offset=".5" stop-color="#b9c1ca"/><stop offset="1" stop-color="#dfe4ea"/></linearGradient>
 <linearGradient id="adWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8925a"/><stop offset="1" stop-color="#7c4f26"/></linearGradient></defs>`}

/* ---------- hub ---------- */
function icon(i){if(i===0)return `<svg class="ic" viewBox="0 0 240 150">${CDEFS}<g transform="translate(6 14) scale(.68)">${[0,1,2].map(k=>counterG('','r',36+k*64,60,k)).join('')}${[0,1].map(k=>counterG('','y',236+k*64,60,k)).join('')}</g><text x="120" y="135" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#1c2340">3 + 2 = ?</text></svg>`;
  if(i===1)return `<svg class="ic" viewBox="0 0 240 150"><defs>${marbleDefs()}${JARDEFS}</defs>${jarSVG(100,6,.46,[0,1,2,3,4].map(j=>{const[x,y]=slotXY(j);return marble(x,y,0)}).join(''))}${marble(205,40,0,'',14)}<path d="M190 58 Q170 70 162 82" stroke="#2b7bbf" stroke-width="4" fill="none" marker-end="url(#adAr)"/><defs><marker id="adAr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2b7bbf"/></marker></defs></svg>`;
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
   ${[25,515].map(tx=>`<rect x="${tx}" y="40" width="330" height="200" rx="24" fill="url(#adTray)" stroke="#a9c7e2" stroke-width="2" filter="url(#adSh)"/><rect x="${tx+12}" y="52" width="306" height="176" rx="16" fill="url(#adTrayIn)" stroke="#c4d7ea" stroke-width="2"/>`).join('')}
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
const NX=n=>70+n*76,JAR={x:150,y:10,w:200,h:300};
/* a glass mason jar drawn in its own coordinates (centre 0, rim at y 0); marbles go in "inner" */
function jarSVG(cx,top,s,inner){const B='M-58 44 C-80 48 -88 60 -88 80 L-88 250 Q-88 270 -68 270 L68 270 Q88 270 88 250 L88 80 C88 60 80 48 58 44 Z';
  return `<g transform="translate(${cx} ${top}) scale(${s})">
   <ellipse cx="6" cy="276" rx="104" ry="13" fill="#0b1220" opacity=".25" filter="url(#adBlur6)"/>
   <path d="${B}" fill="#dff1f8" fill-opacity=".35"/>
   <path d="M-84 82 L-84 248 Q-84 262 -70 262 L70 262 Q84 262 84 248 L84 82" fill="none" stroke="#9cc4d4" stroke-width="2" opacity=".5"/>
   <ellipse cx="0" cy="8" rx="58" ry="7" fill="#7fa7b8" opacity=".35"/>
   ${inner}
   <rect x="-86" y="252" width="172" height="16" rx="8" fill="url(#adJarBase)" opacity=".7"/>
   <path d="${B}" fill="url(#adJarGlass)" stroke="#89afc2" stroke-width="3"/>
   <path d="M-58 8 L-58 44 M58 8 L58 44" stroke="#89afc2" stroke-width="3"/>
   <rect x="-58" y="8" width="116" height="36" fill="url(#adJarGlass)"/>
   ${[14,24,34].map(yy=>`<path d="M-58 ${yy+4} Q0 ${yy-4} 58 ${yy}" stroke="#a9c9d8" stroke-width="3" fill="none" opacity=".7"/>`).join('')}
   <ellipse cx="0" cy="8" rx="58" ry="7" fill="none" stroke="#89afc2" stroke-width="3"/><ellipse cx="0" cy="7" rx="54" ry="4.500" fill="none" stroke="#fff" stroke-width="1.500" opacity=".8"/>
   <rect x="-74" y="88" width="13" height="150" rx="6.500" fill="#fff" opacity=".55"/><rect x="-54" y="96" width="5" height="70" rx="2.500" fill="#fff" opacity=".45"/>
   <rect x="68" y="100" width="6" height="120" rx="3" fill="#fff" opacity=".35"/>
   <path d="M-66 54 Q-40 46 -20 46" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/></g>`}
const JARDEFS=`<filter id="adSh2" x="-10%" y="-20%" width="120%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#1c2340" flood-opacity=".15"/></filter><linearGradient id="adJarGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fbfd2" stop-opacity=".55"/><stop offset=".07" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".2" stop-color="#e7f6fb" stop-opacity=".06"/><stop offset=".78" stop-color="#e7f6fb" stop-opacity=".05"/><stop offset=".92" stop-color="#ffffff" stop-opacity=".3"/><stop offset="1" stop-color="#7fb0c4" stop-opacity=".55"/></linearGradient>
 <linearGradient id="adJarBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeaf2"/><stop offset="1" stop-color="#7fb0c4"/></linearGradient>
 <radialGradient id="adPlate" cx="45%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#f1f4f8"/><stop offset="1" stop-color="#c9d3de"/></radialGradient>
 <radialGradient id="adPlateWell" cx="50%" cy="65%" r="65%"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f2f5f9"/><stop offset="1" stop-color="#d8e0e9"/></radialGradient>
 <linearGradient id="adPin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a8f"/><stop offset=".5" stop-color="#e23d5b"/><stop offset="1" stop-color="#9e1730"/></linearGradient>`;
/* marbles in the jar: 4 per row from the bottom, in jar coordinates */
function slotXY(j){const row=Math.floor(j/4),col=j%4,shift=row%2?8:0;return[(col-1.5)*38+shift,246-row*35]}
/* ten places on the plate: two rows of five */
function plateXY(k){return[660+(k%5-2)*46,198+Math.floor(k/5)*36]}
function m2(){const R=A.m2,[f,n]=M2[R.r],t=f+n,inn=R.first+R.add,last=R.r===M2.length-1,done=R.ok;
  let inner='';for(let j=0;j<inn;j++){const[x,y]=slotXY(j);inner+=marble(x,y,j<R.first?0:1,(R.anim==='drop'&&j===inn-1)?'addrop':'')}
  let plate=`<ellipse cx="668" cy="242" rx="206" ry="30" fill="#0b1220" opacity=".22" filter="url(#adBlur6)"/>
   <ellipse cx="660" cy="214" rx="212" ry="64" fill="#c3ced9"/><ellipse cx="660" cy="210" rx="212" ry="62" fill="url(#adPlate)"/>
   <ellipse cx="660" cy="210" rx="200" ry="56" fill="none" stroke="#4f7fb8" stroke-width="2" opacity=".55"/>
   <ellipse cx="660" cy="214" rx="152" ry="40" fill="url(#adPlateWell)"/><ellipse cx="660" cy="212" rx="152" ry="40" fill="none" stroke="#cdd6e0" stroke-width="3"/>
   <path d="M482 196 Q500 168 580 156" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".95"/>`;
  for(let k=inn;k<10;k++){const[x,y]=plateXY(k);plate+=marble(x,y,0,done?'':'admb',17,`data-m="${k}"`)}
  const arcs=[...Array(inn)].map((_,k)=>{const x1=NX(k),x2=NX(k+1),add=k>=R.first,cls=R.anim==='drop'&&k===inn-1?'adarc':'';
    return `<path class="${cls}" d="M${x1} 386 Q${(x1+x2)/2} 334 ${x2} 386" stroke="${add?'#f2711c':'#2f74e8'}" stroke-width="5" fill="none" stroke-linecap="round"/>${add?`<text x="${(x1+x2)/2}" y="376" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#b4470a">+1</text>`:''}`}).join('');
  const msg=done?'STOP!':R.mode==='first'?'Drag the first number in.':'Drag more marbles in.';
  const scene=`<svg viewBox="0 0 900 460" id="adM2svg"><defs>${marbleDefs()}${JARDEFS}</defs>
   ${jarSVG(250,22,.92,inner)}
   <text x="660" y="${done?118:112}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${done?32:26}" fill="${done?'#1f8a4c':R.mode==='first'?'#1d4ed8':'#b4470a'}">${msg}</text>
   ${plate}
   <rect x="34" y="372" width="832" height="80" rx="14" fill="#fff" stroke="#e2e8f0" stroke-width="2" filter="url(#adSh2)"/>
   <line x1="${NX(0)-20}" y1="398" x2="${NX(10)+20}" y2="398" stroke="#1c2340" stroke-width="4" stroke-linecap="round"/>
   ${[...Array(11)].map((_,k)=>`<line x1="${NX(k)}" y1="388" x2="${NX(k)}" y2="408" stroke="#1c2340" stroke-width="3"/><text x="${NX(k)}" y="438" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="${done&&k===t?'#1f8a4c':R.add&&k===R.first?'#1d4ed8':'#1c2340'}">${k}</text>`).join('')}
   ${R.add?`<circle cx="${NX(R.first)}" cy="429" r="21" fill="none" stroke="#1d4ed8" stroke-width="3"/>`:''}
   ${arcs}
   <g transform="translate(${NX(inn)} 0)"><g class="${R.anim==='drop'&&inn>0?'adjump':''}" style="--dx:-76px">
    <ellipse cx="3" cy="392" rx="7" ry="2.500" fill="#000" opacity=".25"/><path d="M-9 336 L9 336 L1 392 L-1 392Z" fill="url(#adPin)"/>
    <circle cx="0" cy="318" r="23" fill="url(#adPin)" stroke="#8a1028" stroke-width="2"/><ellipse cx="-8" cy="309" rx="7" ry="4" fill="#fff" opacity=".5"/>
    <text x="0" y="326" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff">${inn}</text></g></g></svg>`;
  const phase=done?3:R.mode==='first'?0:R.anim==='drop'?2:1;
  const nowVal=R.now||done?inn:'?';
  let side=`<div class="adchips">${['START.','ADD.','JUMP.','STOP.'].map((x,i)=>`<span class="${i===phase||(phase===2&&i===1)?'on':''}">${x}</span>`).join('')}</div>
   <div class="adq" style="font-size:clamp(34px,4.2vw,64px)">${f} + ${n} = <em>${done?t:'?'}</em></div>
   <div class="admode${done?' done':''}">
    <button id="adModeF" class="f ${R.mode==='first'&&!done?'on':''}" ${R.add||done?'disabled':''}><small>First</small><b>${R.first}</b></button>
    <button id="adModeA" class="a ${R.mode==='add'&&!done?'on':''}" ${!R.first||done?'disabled':''}><small>Added</small><b>${R.add}</b></button>
    <button id="adModeN" class="n ${R.now||done?'on':''}" ${!inn||done?'disabled':''}><small>Now</small><b>${nowVal}</b></button></div>`;
  if(done)side+=`<div class="admsg good">${f} + ${n} = ${t}. Well done!</div><div class="adrow"><button class="adbig go" id="${last?'adFinish':'adNextR'}">${last?'Get your star ★':'Next ▶'}</button><button class="adbig soft" id="adReset">Empty the jar</button></div>`;
  else{if(R.no)side+=`<div class="admsg try">${R.no}</div>`;
    else side+=`<p class="adhint" style="font-size:clamp(15px,1.5vw,22px)">${R.mode==='first'?`Tap <b>First</b>. Put in ${f}.`:`Tap <b>Added</b>. Put in ${n} more.`} Then tap <b>Now</b>.</p>`;
    side+=`<div class="adrow"><button class="adbig blue" id="adAdd1" ${inn>=10?'disabled':''}>Add 1</button><button class="adbig soft" id="adTake1" ${inn?'':'disabled'}>Take 1 out</button><button class="adbig soft" id="adReset" ${inn?'':'disabled'}>Empty</button></div>`}
  return top(1,R.r+1,M2.length)+`<div class="adbody"><div class="adscene" id="adScene">${scene}</div><div class="adside">${side}</div></div>`}
function m2Add(){const R=A.m2;if(R.ok||R.first+R.add>=10)return;if(R.mode==='first')R.first++;else R.add++;R.now=false;R.no=null;R.anim='drop';plink(R.first+R.add);render();
  setTimeout(()=>sayNum(R.first+R.add),250)}
function m2Take(){const R=A.m2;if(R.ok)return;if(R.add)R.add--;else if(R.first)R.first--;if(!R.add&&R.mode==='add'&&!R.first)R.mode='first';R.now=false;R.no=null;soft();render()}
function m2Now(){const R=A.m2,[f,n]=M2[R.r];R.now=true;
  if(R.first===f&&R.add===n){R.ok=true;R.no=null;render();yay();tick();praise();saySumDelayed(f,n,f+n);return}
  R.no=R.first!==f?`The first number is ${f}. You have ${R.first}.`:`Add ${n} more. You added ${R.add}.`;render();soft();again()}
function m2Reset(){Object.assign(A.m2,{first:0,add:0,mode:'first',now:false,no:null,ok:false,anim:null})}
function saySumDelayed(a,b,c){setTimeout(()=>saySum(a,b,c),900)}

/* ---------- Mission 3: Problem Detective ---------- */
function groupArt(P,side,count,x0){let g='';const cols=count<=2?count:count<=4?2:3,rows=Math.ceil(count/cols),cw=380/cols,ch=290/rows,sc=Math.min(1.25,cw/120,ch/(P.thing==='kid'?95:75));
  for(let k=0;k<count;k++){const c=k%cols,r=Math.floor(k/cols),inRow=Math.min(cols,count-r*cols),off=(cols-inRow)*cw/2,bx=x0+15+off+cw*(c+.5),by=95+ch*(r+.5);
    g+=P.thing==='dog'?dog(bx-12*sc,by-10*sc,sc,side?'w':'b'):P.thing==='tart'?tart(bx,by,sc):kid(bx,by-15*sc,sc,k+side*4)}
  return g}
/* backgrounds for each problem: a lawn for dogs, a baking tray for tarts, a playground for children */
function backdrop(thing,x){if(thing==='kid')return `<rect x="${x}" y="20" width="410" height="400" fill="url(#adSky)"/><ellipse cx="${x+330}" cy="90" rx="46" ry="16" fill="#fff" opacity=".85"/><ellipse cx="${x+300}" cy="96" rx="30" ry="12" fill="#fff" opacity=".85"/>
   <rect x="${x}" y="350" width="410" height="70" fill="url(#adGrassG)" filter="url(#adGrass)"/><path d="M${x} 350 Q${x+205} 340 ${x+410} 350" stroke="#9bd88a" stroke-width="3" fill="none"/>`;
  if(thing==='dog')return `<rect x="${x}" y="20" width="410" height="400" fill="#fbfdf7"/><rect x="${x}" y="250" width="410" height="170" fill="url(#adGrassG)" opacity=".55" filter="url(#adGrass)"/>`;
  return `<rect x="${x}" y="20" width="410" height="400" fill="#fbf6ee"/><rect x="${x+22}" y="84" width="366" height="300" rx="14" fill="#7d8792"/><rect x="${x+30}" y="92" width="350" height="284" rx="10" fill="url(#adTrayMetal)"/>
   <rect x="${x+30}" y="92" width="350" height="284" rx="10" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`}
function slide(count,x0){const o=x0-20;let g=`<g transform="translate(${o} 0)">
   <rect x="64" y="134" width="8" height="228" rx="3" fill="url(#adSteel)"/><rect x="100" y="134" width="8" height="228" rx="3" fill="url(#adSteel)"/>
   ${[0,1,2,3,4,5,6].map(k=>`<rect x="70" y="${166+k*28}" width="32" height="5" rx="2" fill="url(#adSteelV)"/>`).join('')}
   <rect x="58" y="138" width="88" height="11" rx="3" fill="url(#adWood)"/><path d="M62 138 L62 110 L142 110 L142 138" stroke="url(#adSteel)" stroke-width="5" fill="none"/>
   <rect x="318" y="268" width="8" height="92" rx="3" fill="url(#adSteel)"/>
   <path d="M138 134 C236 142 306 232 396 330 L414 348 L398 360 C304 262 230 178 136 160Z" fill="url(#adSlide)"/>
   <path d="M138 134 C236 142 306 232 396 330 L414 348" stroke="#ff9c8f" stroke-width="4" fill="none"/><path d="M136 160 C230 178 304 262 398 360" stroke="#7d140b" stroke-width="3" fill="none" opacity=".6"/>`;
  const pos=[[100,112,'sit'],[248,166,'sit'],[168,312],[214,312],[292,312],[40,312]];
  for(let k=0;k<count&&k<pos.length;k++){const[x,y,p]=pos[k];g+=kid(x,y,1.1,k,p)}return g+'</g>'}
function swings(count,x0){const o=x0-470,sx=[580,675,770];let g=`<g transform="translate(${o} 0)">
   <path d="M512 100 L488 360 M512 100 L536 360 M838 100 L814 360 M838 100 L862 360" stroke="url(#adSteel)" stroke-width="10" stroke-linecap="round"/>
   <rect x="496" y="94" width="358" height="12" rx="6" fill="url(#adSteelV)"/>`;
  for(let k=0;k<3;k++){const x=sx[k];g+=`<path d="M${x-15} 106 L${x-15} 292 M${x+15} 106 L${x+15} 292" stroke="#6b7280" stroke-width="2.500" stroke-dasharray="5 2"/><rect x="${x-22}" y="290" width="44" height="8" rx="3" fill="#2b2b2b"/>`;
    if(k<count)g+=kid(x-3,261,1.1,k+4,'sit')}
  for(let k=3;k<count;k++)g+=kid(520+k*30,312,1.1,k+4);return g+'</g>'}
function m3(){const R=A.m3,P=M3[R.r],last=R.r===M3.length-1,pd=R.parts[0]===P.a&&R.parts[1]===P.b;
  const box=(i,x)=>`<rect x="${x}" y="20" width="410" height="400" rx="24" fill="none" stroke="${i?'#9cc9ef':'#f2c94c'}" stroke-width="5"/>
    <text x="${x+205}" y="62" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="32" fill="#1c2340" stroke="#fff" stroke-width="6" paint-order="stroke">${P.who[i]}</text>
    ${R.parts[i]===(i?P.b:P.a)?`<text x="${x+205}" y="408" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#12592f" stroke="#fff" stroke-width="6" paint-order="stroke">${i?P.b:P.a} ${P.name}</text>`:''}`;
  const scene=`<svg viewBox="0 0 900 440">${picDefs()}<defs><clipPath id="adCl0"><rect x="20" y="20" width="410" height="400" rx="24"/></clipPath><clipPath id="adCl1"><rect x="470" y="20" width="410" height="400" rx="24"/></clipPath></defs>
   ${[0,1].map(i=>`<g clip-path="url(#adCl${i})">${backdrop(P.thing,i?470:20)}${P.thing==='kid'?(i?swings(P.b,470):slide(P.a,20)):groupArt(P,i,i?P.b:P.a,i?470:20)}</g>`).join('')}
   ${box(0,20)}${box(1,470)}</svg>`;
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
  else if(s==='m2'){A.m2.r++;m2Reset()}
  else Object.assign(A.m3,{r:A.m3.r+1,parts:[null,null],sel:0,ok:false,no:null});render()}
function openMission(i){A.scr='m'+(i+1);
  if(i===0&&A.m1.r>=M1.length-1&&A.m1.ok)Object.assign(A.m1,{r:0,joined:false,ok:false,no:null});
  if(i===1&&A.m2.r>=M2.length-1&&A.m2.ok){A.m2.r=0;m2Reset()}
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
    case'adReset':m2Reset();soft();return render();
    case'adTake1':return m2Take();
    case'adModeF':A.m2.mode='first';A.m2.no=null;plink(1);return render();
    case'adModeA':A.m2.mode='add';A.m2.no=null;plink(3);return render();
    case'adModeN':return m2Now();
    case'adNextR':return nextRound();
    case'adFinish':return finish(A.scr==='m1'?0:A.scr==='m2'?1:2);
    case'adAgain':Object.assign(A,{stars:[0,0,0],cheered:false});Object.assign(A.m1,{r:0,joined:false,ok:false,no:null});A.m2.r=0;m2Reset();Object.assign(A.m3,{r:0,parts:[null,null],sel:0,ok:false,no:null});return render()}});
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
