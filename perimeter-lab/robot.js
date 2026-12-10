/* Realistic robot parts for the 3G1 Perimeter Mystery Challenge.
   Every part is drawn in one shared 400 x 520 space so the parts snap together. */
const RB_THEMES=[
  {name:'Silver',l:'#f7f9fc',m:'#b9c2ce',d:'#5a6472',x:'#262c35',glow:'#38bdf8'},
  {name:'Ice white',l:'#ffffff',m:'#e4eaf1',d:'#9fadbd',x:'#334155',glow:'#22d3ee'},
  {name:'Sunset orange',l:'#ffd9b0',m:'#f28a28',d:'#9d4405',x:'#3f1d04',glow:'#facc15'},
  {name:'Royal gold',l:'#fff4c6',m:'#e1ae38',d:'#855806',x:'#3a2803',glow:'#f43f5e'}];
let RB_N=0;
function rbDefs(u,t){return `<defs>
 <linearGradient id="${u}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.d}"/><stop offset=".2" stop-color="${t.m}"/><stop offset=".42" stop-color="${t.l}"/><stop offset=".64" stop-color="${t.m}"/><stop offset="1" stop-color="${t.d}"/></linearGradient>
 <linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.l}"/><stop offset=".45" stop-color="${t.m}"/><stop offset="1" stop-color="${t.d}"/></linearGradient>
 <radialGradient id="${u}r" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${t.l}"/><stop offset=".55" stop-color="${t.m}"/><stop offset="1" stop-color="${t.d}"/></radialGradient>
 <radialGradient id="${u}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${t.glow}"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
 <linearGradient id="${u}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${t.glow}"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></linearGradient>
 <linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5563"/><stop offset=".45" stop-color="#111827"/><stop offset="1" stop-color="#020617"/></linearGradient>
 <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b6370"/><stop offset=".45" stop-color="#f8fafc"/><stop offset="1" stop-color="#5b6370"/></linearGradient>
 <radialGradient id="${u}w" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e5e9ef"/><stop offset="1" stop-color="#aeb6c2"/></radialGradient>
 <filter id="${u}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".35"/></filter>
 <filter id="${u}b" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5"/></filter></defs>`}
function rbKit(u,t){const H=`url(#${u}h)`,V=`url(#${u}v)`,R=`url(#${u}r)`,G=`url(#${u}g)`,K=`url(#${u}k)`,C=`url(#${u}c)`,J=`url(#${u}j)`,W=`url(#${u}w)`,B=`url(#${u}b)`;
  return {H,V,R,G,K,C,J,W,B,t,
    rv:(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${R}" stroke="${t.d}" stroke-width=".8"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#fff" opacity=".7"/>`,
    eye:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*2}" fill="${t.glow}" opacity=".45" filter="${B}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${t.glow}"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="${G}"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff"/>`,
    halo:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${t.glow}" opacity=".5" filter="${B}"/>`,
    sheen:(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" fill="#fff" opacity=".22"/>`};}
const mirror=s=>`<g transform="translate(400 0) scale(-1 1)">${s}</g>`;

/* ---------- heads ---------- */
const RB_HEAD=[
 {name:'Box Head',draw:k=>{const{H,K,C,t}=k;return `
  <rect x="182" y="146" width="36" height="20" fill="${C}"/>
  <rect x="124" y="84" width="14" height="36" rx="5" fill="${C}" stroke="${t.d}"/><rect x="262" y="84" width="14" height="36" rx="5" fill="${C}" stroke="${t.d}"/>
  <rect x="196" y="32" width="8" height="26" fill="${C}"/>${k.halo(200,28,14)}<circle cx="200" cy="28" r="8" fill="${t.glow}"/><circle cx="197" cy="25" r="3" fill="#fff"/>
  <rect x="136" y="56" width="128" height="98" rx="18" fill="${H}" stroke="${t.d}" stroke-width="2"/>${k.sheen(146,60,108,10)}
  <rect x="150" y="74" width="100" height="62" rx="12" fill="${K}" stroke="${t.x}" stroke-width="2"/>
  <path d="M156 80 Q200 72 244 80" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>
  ${k.eye(178,100,11)}${k.eye(222,100,11)}
  <rect x="180" y="118" width="40" height="10" rx="3" fill="#050a10"/>${[0,1,2,3].map(i=>`<rect x="${184+i*9}" y="120" width="6" height="6" rx="1" fill="${t.glow}" opacity="${.5+i*.15}"/>`).join('')}
  ${k.rv(146,65)}${k.rv(254,65)}${k.rv(146,145)}${k.rv(254,145)}`}},
 {name:'Dome Visor',draw:k=>{const{R,K,C,t}=k;return `
  <rect x="182" y="144" width="36" height="22" fill="${C}"/><rect x="178" y="150" width="44" height="5" rx="2" fill="${t.d}" opacity=".5"/>
  <circle cx="134" cy="118" r="13" fill="${C}" stroke="${t.d}"/>${k.halo(134,118,8)}<circle cx="134" cy="118" r="5" fill="${t.glow}"/>
  <circle cx="266" cy="118" r="13" fill="${C}" stroke="${t.d}"/>${k.halo(266,118,8)}<circle cx="266" cy="118" r="5" fill="${t.glow}"/>
  <path d="M138 150 V104 A62 62 0 0 1 262 104 V150 Q200 162 138 150Z" fill="${R}" stroke="${t.d}" stroke-width="2"/>
  <ellipse cx="172" cy="72" rx="24" ry="9" fill="#fff" opacity=".5" transform="rotate(-22 172 72)"/>
  <rect x="150" y="90" width="100" height="44" rx="22" fill="${K}" stroke="${t.x}" stroke-width="2"/>
  <ellipse cx="190" cy="104" rx="14" ry="6" fill="${t.glow}" opacity=".5" filter="${k.B}"/><ellipse cx="216" cy="104" rx="14" ry="6" fill="${t.glow}" opacity=".5" filter="${k.B}"/>
  <rect x="166" y="104" width="26" height="12" rx="6" fill="${t.glow}"/><rect x="208" y="104" width="26" height="12" rx="6" fill="${t.glow}"/>
  <rect x="170" y="106" width="10" height="4" rx="2" fill="#fff" opacity=".8"/><rect x="212" y="106" width="10" height="4" rx="2" fill="#fff" opacity=".8"/>
  <path d="M160 96 Q200 86 240 96" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>`}},
 {name:'Bulb Eyes',draw:k=>{const{H,R,C,W,t}=k;const spring=(x0,x1)=>{let p=`M${x0} 62`;for(let i=1;i<=7;i++){const y=62-i*5.5,x=x0+(x1-x0)*i/7+(i%2?6:-6);p+=` L${x} ${y}`}return p};return `
  <rect x="184" y="150" width="32" height="16" fill="${C}"/>
  <path d="${spring(172,158)}" stroke="${C}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="${spring(228,242)}" stroke="${C}" stroke-width="4" fill="none" stroke-linejoin="round"/>
  ${k.halo(158,20,12)}<circle cx="158" cy="20" r="7" fill="${t.glow}"/>${k.halo(242,20,12)}<circle cx="242" cy="20" r="7" fill="${t.glow}"/>
  <path d="M148 100 L118 84 L118 120Z" fill="${H}" stroke="${t.d}"/><path d="M252 100 L282 84 L282 120Z" fill="${H}" stroke="${t.d}"/>
  <circle cx="200" cy="102" r="57" fill="${R}" stroke="${t.d}" stroke-width="2"/>
  <circle cx="178" cy="92" r="18" fill="${W}" stroke="${t.x}" stroke-width="2.5"/><circle cx="222" cy="92" r="18" fill="${W}" stroke="${t.x}" stroke-width="2.5"/>
  <circle cx="181" cy="95" r="8" fill="#0f172a"/><circle cx="225" cy="95" r="8" fill="#0f172a"/><circle cx="183" cy="93" r="3.5" fill="${t.glow}"/><circle cx="227" cy="93" r="3.5" fill="${t.glow}"/>
  <circle cx="172" cy="85" r="4" fill="#fff"/><circle cx="216" cy="85" r="4" fill="#fff"/>
  <rect x="172" y="120" width="56" height="22" rx="9" fill="#1f2937" stroke="${t.x}" stroke-width="2"/>
  ${[0,1,2,3,4].map(i=>[0,1].map(j=>`<circle cx="${180+i*10}" cy="${127+j*8}" r="2.4" fill="#64748b"/>`).join('')).join('')}
  ${k.rv(152,114)}${k.rv(248,114)}<ellipse cx="174" cy="62" rx="20" ry="8" fill="#fff" opacity=".4" transform="rotate(-25 174 62)"/>`}},
 {name:'Knight Helmet',draw:k=>{const{H,C,t}=k;return `
  <rect x="182" y="148" width="36" height="18" fill="${C}"/>
  <path d="M192 40 Q200 10 208 40 L206 66 L194 66Z" fill="${t.glow}" stroke="${t.x}" stroke-width="1.500"/><path d="M196 40 Q200 22 203 40" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>
  <path d="M142 66 Q200 34 258 66 L262 128 Q200 170 138 128 Z" fill="${H}" stroke="${t.d}" stroke-width="2"/>
  <path d="M200 50 L200 150" stroke="${t.d}" stroke-opacity=".45" stroke-width="3"/>
  <rect x="154" y="90" width="92" height="16" rx="8" fill="#050505"/><rect x="160" y="95" width="80" height="6" rx="3" fill="${t.glow}"/><rect x="160" y="92" width="80" height="12" rx="6" fill="${t.glow}" opacity=".45" filter="${k.B}"/>
  ${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${172+c*7}" cy="${120+r*7}" r="2" fill="${t.x}"/><circle cx="${214+c*7}" cy="${120+r*7}" r="2" fill="${t.x}"/>`).join('')).join('')}
  ${k.rv(150,78)}${k.rv(250,78)}${k.rv(146,118)}${k.rv(254,118)}${k.sheen(160,58,40,8)}`}}];

/* ---------- bodies ---------- */
const RB_BODY=[
 {name:'Heart Core',draw:k=>{const{H,R,K,C,t}=k;return `
  <rect x="150" y="322" width="100" height="18" rx="6" fill="${C}"/>
  <circle cx="130" cy="180" r="21" fill="${R}" stroke="${t.d}" stroke-width="2"/><circle cx="270" cy="180" r="21" fill="${R}" stroke="${t.d}" stroke-width="2"/>
  <rect x="132" y="156" width="136" height="174" rx="24" fill="${H}" stroke="${t.d}" stroke-width="2"/>${k.sheen(150,164,16,156)}
  <rect x="160" y="184" width="80" height="70" rx="12" fill="${K}" stroke="${t.x}" stroke-width="2"/>
  <path d="M200 236 C178 222 174 206 186 200 C193 196 199 200 200 206 C201 200 207 196 214 200 C226 206 222 222 200 236Z" fill="${t.glow}"/>
  <path d="M200 236 C178 222 174 206 186 200 C193 196 199 200 200 206 C201 200 207 196 214 200 C226 206 222 222 200 236Z" fill="${t.glow}" opacity=".6" filter="${k.B}"/>
  <circle cx="190" cy="206" r="3" fill="#fff" opacity=".8"/>
  <circle cx="182" cy="246" r="3.5" fill="#22c55e"/><circle cx="200" cy="246" r="3.5" fill="#facc15"/><circle cx="218" cy="246" r="3.5" fill="#ef4444"/>
  ${[0,1,2,3].map(i=>`<rect x="166" y="${272+i*10}" width="68" height="5" rx="2.5" fill="${t.d}" opacity=".7"/>`).join('')}
  ${k.rv(144,168)}${k.rv(256,168)}${k.rv(144,318)}${k.rv(256,318)}`}},
 {name:'Power Core',draw:k=>{const{H,V,K,C,t}=k;return `
  <rect x="160" y="316" width="80" height="22" rx="6" fill="${C}"/>
  <path d="M138 162 Q200 148 262 162 L248 318 Q200 334 152 318Z" fill="${H}" stroke="${t.d}" stroke-width="2"/>
  <ellipse cx="200" cy="160" rx="54" ry="10" fill="${C}" stroke="${t.d}"/>
  <path d="M162 186 Q156 250 170 304 M238 186 Q244 250 230 304" stroke="${t.d}" stroke-opacity=".5" stroke-width="2" fill="none"/>
  <circle cx="200" cy="222" r="32" fill="${K}" stroke="${t.x}" stroke-width="2"/>${k.halo(200,222,30)}
  <circle cx="200" cy="222" r="22" fill="none" stroke="${t.glow}" stroke-width="5"/><circle cx="200" cy="222" r="12" fill="${k.G}"/><circle cx="200" cy="222" r="6" fill="#fff"/>
  <rect x="178" y="264" width="44" height="16" rx="5" fill="${V}" stroke="${t.d}"/><rect x="180" y="284" width="40" height="16" rx="5" fill="${V}" stroke="${t.d}"/>${k.sheen(152,170,14,120)}`}},
 {name:'Gauge Barrel',draw:k=>{const{H,C,W,t}=k;return `
  <rect x="152" y="320" width="96" height="18" rx="6" fill="${C}"/>
  <rect x="134" y="158" width="132" height="170" rx="42" fill="${H}" stroke="${t.d}" stroke-width="2"/>
  ${[178,240,298].map(y=>`<rect x="134" y="${y}" width="132" height="11" fill="${t.d}" opacity=".55"/><rect x="134" y="${y}" width="132" height="2" fill="#fff" opacity=".35"/>`).join('')}
  <circle cx="200" cy="214" r="25" fill="${W}" stroke="${t.x}" stroke-width="3"/>
  ${[-60,-30,0,30,60].map(a=>`<line x1="${200+18*Math.sin(a*Math.PI/180)}" y1="${214-18*Math.cos(a*Math.PI/180)}" x2="${200+22*Math.sin(a*Math.PI/180)}" y2="${214-22*Math.cos(a*Math.PI/180)}" stroke="#334155" stroke-width="2"/>`).join('')}
  <line x1="200" y1="214" x2="212" y2="198" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="214" r="4" fill="#1f2937"/>
  <circle cx="176" cy="272" r="7" fill="#ef4444" stroke="#7f1d1d"/><circle cx="200" cy="272" r="7" fill="#22c55e" stroke="#14532d"/><circle cx="224" cy="272" r="7" fill="#3b82f6" stroke="#1e3a8a"/>
  <circle cx="174" cy="270" r="2.2" fill="#fff" opacity=".8"/><circle cx="198" cy="270" r="2.2" fill="#fff" opacity=".8"/><circle cx="222" cy="270" r="2.2" fill="#fff" opacity=".8"/>
  <path d="M262 200 Q286 230 262 262" stroke="${C}" stroke-width="7" fill="none"/>${k.sheen(150,166,14,150)}`}},
 {name:'Diamond Armour',draw:k=>{const{H,V,C,t}=k;return `
  <rect x="146" y="170" width="108" height="164" rx="20" fill="${t.d}"/>
  <rect x="154" y="322" width="92" height="16" rx="6" fill="${C}"/>
  ${[[156,262,88],[164,284,72],[172,306,56]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="18" rx="6" fill="${V}" stroke="${t.d}"/>`).join('')}
  <path d="M136 162 L264 162 L256 248 L200 296 L144 248Z" fill="${H}" stroke="${t.d}" stroke-width="2"/>
  <path d="M120 176 Q130 152 160 160 L150 196 Q128 196 120 176Z" fill="${V}" stroke="${t.d}"/><path d="M280 176 Q270 152 240 160 L250 196 Q272 196 280 176Z" fill="${V}" stroke="${t.d}"/>
  ${k.halo(200,214,26)}<path d="M200 190 L220 214 L200 240 L180 214Z" fill="${t.glow}" stroke="${t.x}" stroke-width="1.500"/>
  <path d="M200 190 L206 214 L200 240 M180 214 L220 214" stroke="#fff" stroke-opacity=".5" stroke-width="1.500" fill="none"/>
  ${k.rv(150,174)}${k.rv(250,174)}${k.sheen(156,170,12,70)}`}}];

/* ---------- arms (left arm drawn, right is mirrored) ---------- */
const RB_ARMS=[
 {name:'Claw Arms',draw:k=>{const{H,R,C,t}=k;const one=`
  <rect x="98" y="180" width="26" height="70" rx="12" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <circle cx="111" cy="254" r="13" fill="${R}" stroke="${t.d}"/>
  <rect x="99" y="258" width="24" height="58" rx="11" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <path d="M101 314 q-16 18 -4 36 q3 -14 11 -21Z" fill="${C}" stroke="${t.d}"/><path d="M121 314 q16 18 4 36 q-3 -14 -11 -21Z" fill="${C}" stroke="${t.d}"/>
  <circle cx="122" cy="182" r="15" fill="${R}" stroke="${t.d}"/>`;return one+mirror(one)}},
 {name:'Smooth Arms',draw:k=>{const{R,t}=k;const one=`
  <path d="M124 178 C98 198 92 252 100 300" stroke="${t.d}" stroke-width="27" stroke-linecap="round" fill="none"/>
  <path d="M124 178 C98 198 92 252 100 300" stroke="${t.m}" stroke-width="22" stroke-linecap="round" fill="none"/>
  <path d="M118 184 C98 202 94 250 100 296" stroke="${t.l}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>
  <circle cx="101" cy="314" r="19" fill="${R}" stroke="${t.d}" stroke-width="1.500"/>
  <path d="M92 326 q-2 8 4 12 M101 330 v10 M110 326 q2 8 -4 12" stroke="${t.d}" stroke-width="3" fill="none" stroke-linecap="round"/>`;return one+mirror(one)}},
 {name:'Spring Arms',draw:k=>{const{R,C,t}=k;let p='M120 186';for(let i=1;i<=11;i++)p+=` L${i%2?98:124} ${186+i*10}`;const one=`
  <path d="${p}" stroke="${t.d}" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="${p}" stroke="${t.m}" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="${p}" stroke="${t.l}" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <rect x="98" y="294" width="26" height="14" rx="5" fill="${C}" stroke="${t.d}"/>
  <path d="M100 306 q-16 16 -6 34 q4 -12 12 -19Z" fill="${R}" stroke="${t.d}"/><path d="M122 306 q16 16 6 34 q-4 -12 -12 -19Z" fill="${R}" stroke="${t.d}"/>
  <circle cx="95" cy="338" r="3" fill="${t.glow}"/><circle cx="127" cy="338" r="3" fill="${t.glow}"/>
  <circle cx="122" cy="182" r="15" fill="${R}" stroke="${t.d}"/>`;return one+mirror(one)}},
 {name:'Power Fists',draw:k=>{const{H,V,R,C,t}=k;const one=`
  <rect x="94" y="174" width="34" height="62" rx="10" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <rect x="106" y="232" width="10" height="32" fill="${C}"/>
  <rect x="96" y="258" width="30" height="42" rx="8" fill="${V}" stroke="${t.d}" stroke-width="1.500"/>
  <rect x="90" y="296" width="42" height="38" rx="12" fill="${R}" stroke="${t.d}" stroke-width="2"/>
  <path d="M101 298 v16 M111 298 v16 M121 298 v16" stroke="${t.d}" stroke-width="2"/>${k.sheen(98,180,8,48)}`;return one+mirror(one)}}];

/* ---------- legs ---------- */
const RB_LEGS=[
 {name:'Steel Boots',draw:k=>{const{H,R,V,C,t}=k;const leg=x=>`
  <rect x="${x-15}" y="342" width="30" height="58" rx="12" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <circle cx="${x}" cy="404" r="14" fill="${R}" stroke="${t.d}"/>
  <rect x="${x-14}" y="408" width="28" height="46" rx="10" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <path d="M${x-27} 492 L${x-27} 470 Q${x-27} 452 ${x-10} 452 L${x+14} 452 Q${x+24} 452 ${x+24} 470 L${x+24} 492Z" fill="${V}" stroke="${t.d}" stroke-width="2"/>
  <rect x="${x-29}" y="488" width="55" height="8" rx="3" fill="#1f2937"/>${k.sheen(x-10,346,6,50)}`;
  return `<rect x="160" y="326" width="80" height="20" rx="8" fill="${C}"/>${leg(170)}${leg(230)}`}},
 {name:'Hover Jets',draw:k=>{const{H,R,J,C,t}=k;const leg=x=>`
  <path d="M${x-17} 344 L${x+17} 344 L${x+10} 440 L${x-10} 440Z" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>
  <path d="M${x-14} 462 L${x+14} 462 L${x} 514Z" fill="${J}"/><ellipse cx="${x}" cy="470" rx="16" ry="12" fill="${t.glow}" opacity=".55" filter="${k.B}"/>
  <ellipse cx="${x}" cy="452" rx="29" ry="15" fill="${R}" stroke="${t.d}" stroke-width="2"/><ellipse cx="${x}" cy="460" rx="14" ry="5" fill="${t.glow}"/>`;
  return `<rect x="160" y="326" width="80" height="20" rx="8" fill="${C}"/>${leg(172)}${leg(228)}`}},
 {name:'Tank Tracks',draw:k=>{const{H,V,R,C,t}=k;let teeth='';for(let x=130;x<=270;x+=12)teeth+=`<rect x="${x}" y="418" width="7" height="6" fill="#111"/><rect x="${x}" y="490" width="7" height="6" fill="#111"/>`;
  return `<rect x="172" y="340" width="14" height="84" fill="${C}"/><rect x="214" y="340" width="14" height="84" fill="${C}"/>
  <rect x="156" y="328" width="88" height="30" rx="10" fill="${V}" stroke="${t.d}" stroke-width="1.500"/>
  <rect x="122" y="420" width="156" height="74" rx="37" fill="#1f2328" stroke="#000" stroke-width="2"/>${teeth}
  ${[160,200,240].map(x=>`<circle cx="${x}" cy="457" r="22" fill="${R}" stroke="${t.d}" stroke-width="2"/><circle cx="${x}" cy="457" r="8" fill="${C}" stroke="${t.d}"/>`).join('')}
  <path d="M126 440 Q130 418 160 416 L240 416 Q270 418 274 440Z" fill="${H}" stroke="${t.d}" stroke-width="1.500"/>`}},
 {name:'Raptor Legs',draw:k=>{const{R,V,C,t}=k;const leg=s=>{const x=200+s*30,kx=x+s*20,ax=x+s*2;return `
  <path d="M${x} 344 L${kx} 404" stroke="${t.d}" stroke-width="28" stroke-linecap="round"/><path d="M${x} 344 L${kx} 404" stroke="${t.m}" stroke-width="22" stroke-linecap="round"/><path d="M${x-s*4} 346 L${kx-s*6} 400" stroke="${t.l}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <path d="M${kx} 404 L${ax} 466" stroke="${t.d}" stroke-width="20" stroke-linecap="round"/><path d="M${kx} 404 L${ax} 466" stroke="${t.m}" stroke-width="15" stroke-linecap="round"/>
  <circle cx="${kx}" cy="404" r="15" fill="${R}" stroke="${t.d}" stroke-width="1.500"/><circle cx="${ax}" cy="466" r="11" fill="${C}" stroke="${t.d}"/>
  <path d="M${ax-26} 494 L${ax-6} 470 L${ax+6} 470 L${ax+28} 494 L${ax+12} 494 L${ax} 482 L${ax-10} 494Z" fill="${V}" stroke="${t.d}" stroke-width="1.500" stroke-linejoin="round"/>`};
  return `<rect x="158" y="326" width="84" height="22" rx="8" fill="${C}"/>${leg(-1)}${leg(1)}`}}];

/* ---------- extras (bonus) ---------- */
const RB_EXTRA=[
 {name:'Jetpack',back:true,draw:k=>{const{H,J,C,t}=k;const tank=x=>`
  <rect x="${x}" y="128" width="36" height="134" rx="18" fill="${H}" stroke="${t.d}" stroke-width="2"/>
  <rect x="${x}" y="150" width="36" height="8" fill="${t.d}" opacity=".5"/><rect x="${x}" y="230" width="36" height="8" fill="${t.d}" opacity=".5"/>
  <rect x="${x+6}" y="260" width="24" height="14" rx="3" fill="${C}" stroke="${t.d}"/>
  <path class="rbflame" d="M${x+4} 274 Q${x+18} 346 ${x+32} 274Z" fill="${J}"/><path class="rbflame" d="M${x+11} 274 Q${x+18} 310 ${x+25} 274Z" fill="#fff" opacity=".85"/>
  <ellipse cx="${x+18}" cy="282" rx="18" ry="10" fill="${t.glow}" opacity=".6" filter="${k.B}"/>`;
  return `<path d="M100 170 L300 170" stroke="${C}" stroke-width="10"/>`+tank(62)+tank(302)}},
 {name:'Antenna Crown',back:true,draw:k=>{const{C,t}=k;return [[160,26,-12],[200,6,0],[240,26,12]].map(([x,y,dx])=>`
  <path d="M${x-dx} 70 L${x} ${y+8}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>${k.halo(x,y,16)}<circle cx="${x}" cy="${y}" r="9" fill="${t.glow}"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#fff"/>`).join('')}},
 {name:'Shield',draw:k=>{const{R,t}=k;let rv='';for(let i=0;i<10;i++){const a=i*Math.PI/5;rv+=k.rv(84+43*Math.cos(a),262+43*Math.sin(a),3)}return `
  <circle cx="84" cy="266" r="52" fill="#000" opacity=".25" filter="${k.B}"/>
  <circle cx="84" cy="262" r="52" fill="${R}" stroke="${t.d}" stroke-width="4"/><circle cx="84" cy="262" r="36" fill="none" stroke="${t.d}" stroke-width="3" opacity=".6"/>
  ${k.halo(84,262,22)}<polygon points="84,236 91,254 110,254 95,266 100,285 84,274 68,285 73,266 58,254 77,254" fill="${t.glow}" stroke="${t.x}" stroke-width="1.500"/>${rv}
  <ellipse cx="66" cy="236" rx="16" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 66 236)"/>`}},
 {name:'Pet Drone',draw:k=>{const{R,K,C,t}=k;return `<g class="rbdrone">
  <ellipse cx="336" cy="140" rx="22" ry="5" fill="#000" opacity=".18" filter="${k.B}"/>
  <path d="M306 78 L336 92 L366 78" stroke="${C}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="306" cy="74" rx="22" ry="4" fill="#94a3b8" opacity=".55"/><ellipse cx="366" cy="74" rx="22" ry="4" fill="#94a3b8" opacity=".55"/>
  <circle cx="306" cy="76" r="4" fill="${t.d}"/><circle cx="366" cy="76" r="4" fill="${t.d}"/>
  <ellipse cx="336" cy="98" rx="30" ry="18" fill="${R}" stroke="${t.d}" stroke-width="2"/>
  <circle cx="336" cy="100" r="11" fill="${K}" stroke="${t.x}"/>${k.eye(336,100,5)}</g>`}}];

const RB_TYPES=[
  {key:'head',label:'Head',list:RB_HEAD,view:'112 4 176 172'},
  {key:'body',label:'Body',list:RB_BODY,view:'106 140 188 208'},
  {key:'arms',label:'Arms',list:RB_ARMS,view:'62 160 276 196'},
  {key:'legs',label:'Legs',list:RB_LEGS,view:'104 316 192 204'},
  {key:'extra',label:'Extra',list:RB_EXTRA,view:'30 0 340 520'}];

function rbPart(type,i){const u='rb'+(++RB_N)+'_',t=RB_THEMES[i],k=rbKit(u,t),p=RB_TYPES.find(x=>x.key===type).list[i];
  return {defs:rbDefs(u,t),svg:p.draw(k),back:!!p.back,name:p.name,theme:t.name}}
/* faint outline used where a part has not been collected yet */
function rbGhost(type){const s='fill="#ffffff" fill-opacity=".07" stroke="#ffffff" stroke-opacity=".45" stroke-width="2.500" stroke-dasharray="8 7"';
  return {head:`<rect x="138" y="56" width="124" height="104" rx="22" ${s}/><text x="200" y="114" text-anchor="middle" font-family="Fredoka" font-size="34" fill="#fff" fill-opacity=".55">?</text>`,
    body:`<rect x="134" y="160" width="132" height="170" rx="24" ${s}/><text x="200" y="254" text-anchor="middle" font-family="Fredoka" font-size="34" fill="#fff" fill-opacity=".55">?</text>`,
    arms:`<rect x="94" y="176" width="30" height="150" rx="14" ${s}/><rect x="276" y="176" width="30" height="150" rx="14" ${s}/>`,
    legs:`<rect x="156" y="342" width="32" height="148" rx="14" ${s}/><rect x="212" y="342" width="32" height="148" rx="14" ${s}/>`,extra:''}[type]}
/* the whole robot; picks = {head:i,...}; anim adds the fly-in classes */
function rbRobot(picks,opt={}){const L=[],D=[];const add=(type,cls)=>{const i=picks[type];if(i==null){if(!opt.noGhost)L.push(rbGhost(type));return null}const p=rbPart(type,i);D.push(p.defs);return p};
  const ex=picks.extra!=null?rbPart('extra',picks.extra):null;if(ex)D.push(ex.defs);
  const g=(type,p)=>p?`<g class="rbp rb-${type}">${p.svg}</g>`:'';
  let out='';if(ex&&ex.back)out+=g('extra',ex);
  const legs=add('legs'),arms=add('arms'),body=add('body'),head=add('head');
  out+=L.join('')+g('legs',legs)+g('arms',arms)+g('body',body)+g('head',head);
  if(ex&&!ex.back)out+=g('extra',ex);
  return {defs:D.join(''),svg:out}}
