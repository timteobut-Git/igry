/* ================= МІСТЕЧКО ЕММИ (вигляд затверджено 30.12.2026) =================
   Меню — жива картина міста: будиночок = гра. Кімната очікування = вибір сценарію. Сцена — на весь екран. */
const zT=window.__teeth,zD=window.__doctor;
const sk=(c,w=3)=>`fill="${c}" stroke="${inkC(c)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const pa=(d,c,w)=>`<path d="${d}" ${sk(c,w)}/>`,rc=(x,y,w,h,r,c,k)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" ${sk(c,k)}/>`,ec=(x,y,a,b,c,k)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" ${sk(c,k)}/>`;
const at=(x,y,s,h,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})">${h}</g>`;
const sd=(d,o=.12)=>`<path d="${d}" fill="#2b1f4a" fill-opacity="${o}"/>`,li2=(d,o=.4)=>`<path d="${d}" fill="#fff" fill-opacity="${o}"/>`,ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
let zi=0;
/* коробка будинку: фасад, бік у тіні, дах-площина */
const box=(x,w,h,c,o={})=>{const d=o.d??40,e=d*.5,b=o.b||0;return pa(`M${x+w} ${-b} l${d} ${-e} V${-h-e} L${x+w} ${-h}Z`,dk(c,.2))+(o.top===0?'':pa(`M${x} ${-h} l${d} ${-e} h${w} l${-d} ${e}Z`,o.tc||lt(c,.4)))+`<rect x="${x}" y="${-h}" width="${w}" height="${h-b}" ${sk(c)}/>`+sd(`M${x+w-16} ${-h} h16 V${-b} h-16Z`,.06)+sd(`M${x} ${-b-14} h${w} v14 h${-w}Z`,.08)};
/* вікно; гість визирає */
const win=(x,y,w,h,g='',o={})=>{const id='mw'+(++zi),r=o.r??10;return `<rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" rx="${r+5}" ${sk(o.f||'#FFFFFF')}/><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${o.g||'#8FDCF7'}"/><g clip-path="url(#${id})"><path d="M${x} ${y} H${x+w} V${y+h*.32} L${x} ${y+h*.62}Z" fill="#fff" fill-opacity=".28"/>${g?`<g class="pk" style="animation-delay:${-(zi*1.7%7).toFixed(1)}s">${g}</g>`:''}<path d="M${x} ${y} H${x+w} V${y+7} H${x}Z" fill="#2b1f4a" fill-opacity=".16"/></g>${g||o.nc?'':ln(`M${x+w/2} ${y} v${h} M${x} ${y+h/2} h${w}`,'#fff',5)}<rect x="${x-11}" y="${y+h+3}" width="${w+22}" height="9" rx="4" ${sk(o.f||'#FFFFFF',2.5)}/>`};
const gst=(b,x,y,s,ex='')=>at(x,y,s,tHero(b,{outfit:'tee',big:1.2})+ex);   // голова в 0,0
const door=(x,w,h,c,o={})=>`<path d="M${x-7} 0 V${-h+w*.3} Q${x-7} ${-h-7} ${x+w/2} ${-h-7} Q${x+w+7} ${-h-7} ${x+w+7} ${-h+w*.3} V0Z" ${sk(o.f||'#FFFFFF')}/><path d="M${x} 0 V${-h+w*.32} Q${x} ${-h} ${x+w/2} ${-h} Q${x+w} ${-h} ${x+w} ${-h+w*.32} V0Z" ${sk(c)}/>${o.glass===0?'':`<path d="M${x+w*.2} ${-h*.42} V${-h*.7} Q${x+w*.2} ${-h*.86} ${x+w/2} ${-h*.86} Q${x+w*.8} ${-h*.86} ${x+w*.8} ${-h*.7} V${-h*.42}Z" ${sk('#BFEFFF',2.5)}/>`}<circle cx="${x+w*.84}" cy="${-h*.32}" r="5" ${sk('#FFD23F',2)}/>${li2(`M${x+w*.08} -8 V${-h*.6} h6 V-8Z`,.35)}<path d="M${x-22} 0 h${w+44} l8 12 h${-w-60}Z" ${sk('#E4DCEB',2.5)}/>`;
const bushT=(x,y,s=1,c='#5DB548')=>at(x,y,s,`<ellipse cx="4" cy="2" rx="58" ry="9" fill="#1b3a10" fill-opacity=".18"/>${pa('M-54 0 Q-66 -28 -36 -36 Q-26 -62 2 -56 Q30 -62 38 -36 Q66 -28 54 0Z',c)}${sd('M20 -50 Q36 -48 38 -36 Q66 -28 54 0 H10 Q40 -16 20 -50Z',.1)}${li2('M-44 -14 Q-44 -30 -28 -30 Q-20 -50 -4 -48 Q-18 -38 -20 -24 Q-36 -24 -44 -14Z',.28)}`);
const treeT=(x,y,s=1,c='#4FA845',k=0)=>at(x,y,s,`<ellipse cx="5" cy="2" rx="40" ry="8" fill="#1b3a10" fill-opacity=".2"/>${pa('M-9 0 V-60 H9 V0Z','#A8703F')}${k?pa('M0 -190 Q46 -120 44 -72 Q42 -42 0 -42 Q-42 -42 -44 -72 Q-46 -120 0 -190Z',c)+sd('M6 -182 Q46 -120 44 -72 Q42 -42 4 -42 Q40 -90 6 -182Z',.12)+li2('M-32 -84 Q-30 -120 -12 -148 Q-20 -110 -20 -72Z',.25):pa('M-44 -50 Q-74 -60 -60 -92 Q-70 -126 -34 -132 Q-18 -164 12 -152 Q48 -154 52 -118 Q76 -98 54 -70 Q46 -42 12 -48 Q-20 -36 -44 -50Z',c)+sd('M30 -150 Q48 -148 52 -118 Q76 -98 54 -70 Q46 -42 8 -48 Q56 -76 30 -150Z',.12)+li2('M-50 -84 Q-54 -112 -28 -118 Q-16 -140 4 -140 Q-14 -126 -18 -106 Q-38 -104 -50 -84Z',.25)}`);
const flw=(x,y,c)=>at(x,y,.8,`${ln('M0 0 V-22','#3E8E37',4)}${[0,72,144,216,288].map(a=>`<circle r="7" cy="-9" transform="translate(0 -28) rotate(${a})" fill="${c}"/>`).join('')}<circle cy="-28" r="5.5" fill="#FFE07A"/>`);
const base0=(w=170)=>`<ellipse cx="16" cy="4" rx="${w}" ry="15" fill="#1b2f3a" fill-opacity=".16"/>`;
const balS=(x,y,c,s=1)=>at(x,y,s,`${ln('M0 34 Q-6 60 0 92','#9A8FB0',2.5)}${pa('M0 34 Q-30 12 -28 -10 Q-26 -36 0 -36 Q26 -36 28 -10 Q30 12 0 34Z',c)}${pa('M-6 40 L0 33 L6 40Z',c,2)}<ellipse cx="-11" cy="-16" rx="6" ry="10" transform="rotate(20 -11 -16)" fill="#fff" fill-opacity=".55"/>`);

/* ---------- будиночки: 0,0 — низ по центру, ≈ 340 × 380 ---------- */
const HOUSE={
doctor:{n:'Лікарня',go:['doctor'],s:()=>base0(190)
  +box(-60,210,250,'#F3F8FC',{d:44,tc:'#A8D98E'})+box(-168,130,176,'#D9F0F6',{d:26,tc:'#A8D98E'})
  +`<path d="M-60 -84 H150 V-70 H-60Z M-60 -168 H150 V-154 H-60Z" fill="#57C2D6"/>`
  +[-30,20,70,120].map((x,i)=>at(x,-250,.62,`<g>${pa('M-54 0 Q-66 -28 -36 -36 Q-26 -62 2 -56 Q30 -62 38 -36 Q66 -28 54 0Z',i%2?'#6CC052':'#58AE47')}</g>`)).join('')+flw(0,-266,'#FF8FB3')+flw(96,-264,'#fff')
  +win(-150,-150,62,56,gst('fox',-118,-104,.44))+win(84,-146,50,48,'')+win(84,-232,50,50,gst('girl',109,-190,.38))
  +`<path d="M-154 0 V-66 H-86 V0Z" ${sk('#FFFFFF')}/><path d="M-147 0 V-58 H-93 V0Z" ${sk('#9BE0F2',2.5)}/>${ln('M-120 -56 V-2','#fff',5)}`
  // великий хрест-вхід
  +`<g transform="translate(14 -118)">${pa('M-32 -92 H32 V-40 H84 V24 H32 V118 H-32 V24 H-84 V-40 H-32Z','#F0485A',3.5)}${sd('M20 -92 H32 V-40 H84 V24 H32 V118 H20 V12 H72 V-28 H20Z',.14)}${li2('M-24 -84 H8 V-76 H-16 V-32 H-76 V-6 H-84 V-40 H-24Z',.4)}</g>`
  +door(-14,56,78,'#FFFFFF',{f:'#FFD9DE'})
  +`<g transform="translate(-98 -196)">${pa('M-3 0 V-34 H3 V0Z','#B8C6D6',2)}<circle cy="-52" r="25" ${sk('#fff')}/><path d="${heartP(0,-50,1.9)}" fill="#F0485A"/></g>`
  +bushT(172,2,.62)+bushT(-182,4,.5,'#6CC052')},
teeth:{n:'Зубний кабінет',go:['teeth'],s:()=>base0(160)
  +pa('M96 0 Q122 -10 146 -22 Q138 -150 158 -232 Q176 -312 116 -330 L70 -318Z','#CFE3EA')
  +pa('M-140 -226 Q-172 -340 -80 -338 Q-36 -336 0 -312 Q36 -336 80 -338 Q172 -340 140 -226 Q116 -130 126 0 H-126 Q-116 -130 -140 -226Z','#FFFFFF',3.5)
  +sd('M104 -334 Q166 -326 140 -226 Q116 -130 126 0 H98 Q92 -130 116 -230 Q134 -300 104 -334Z',.08)+li2('M-134 -262 Q-134 -320 -84 -322 Q-110 -300 -116 -250Z',.9)
  +`<path d="M-124 -14 H124 V0 H-126Z" fill="#7FD6CC"/>`
  // очка-вікна, щічки
  +win(-92,-240,58,62,gst('bear',-63,-196,.42),{r:26,f:'#7FD6CC'})+win(34,-240,58,62,gst('cat',63,-196,.42),{r:26,f:'#7FD6CC'})
  +`<circle cx="-104" cy="-146" r="17" fill="#FF9FB6" fill-opacity=".6"/><circle cx="104" cy="-146" r="17" fill="#FF9FB6" fill-opacity=".6"/>`
  // двері-усмішка
  +`<path d="M-66 -138 Q0 -112 66 -138 Q70 -60 54 0 H-54 Q-70 -60 -66 -138Z" ${sk('#D9566B',3.5)}/><path d="M-58 -128 Q0 -104 58 -128 L56 -108 Q0 -84 -56 -108Z" fill="#fff"/><path d="M-30 -112 V-94 M0 -106 V-88 M30 -112 V-94" stroke="#D8DDE8" stroke-width="3"/><path d="M-44 0 Q-46 -66 0 -68 Q46 -66 44 0Z" ${sk('#FF9FB0')}/><path d="M0 -66 V0" stroke="#D9667C" stroke-width="3"/><circle cx="-9" cy="-28" r="4.5" fill="#FFE07A"/><circle cx="9" cy="-28" r="4.5" fill="#FFE07A"/>`
  // щітка на даху
  +at(-8,-332,.52,`<g transform="rotate(-9)">${zT.brushT(1,'#8FE3FF')}</g>`)
  
  +bushT(-150,4,.55)+flw(150,2,'#FFFFFF')+flw(170,6,'#FF8FB3')},
party:{n:'Будиночок зі святом',go:['party'],s:()=>base0(170)
  +pa('M110 -190 L150 -210 V-22 L110 0Z','#B59BE8')+pa('M-124 0 V-190 H110 V0Z','#CDB6F6')+pa('M-7 -330 L36 -350 L182 -206 L134 -180Z','#E0578C')
  +pa('M-160 -176 L-7 -334 L146 -176 Q128 -156 108 -176 Q90 -156 70 -176 Q50 -156 31 -176 Q12 -156 -7 -176 Q-26 -156 -45 -176 Q-64 -156 -84 -176 Q-104 -156 -122 -176 Q-142 -156 -160 -176Z','#FF7FAB',3.5)
  +li2('M-136 -184 L-10 -314 L-2 -306 L-118 -184Z',.35)+[[-50,-216,'#FFE07A'],[30,-226,'#8FD8FF'],[-8,-268,'#fff'],[70,-196,'#B8F0D0']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')
  +win(-100,-132,64,66,gst('cat',-68,-86,.46,partyHat('#4CC9F0','#FFD23F')),{f:'#FFF3C4'})+win(30,-132,60,66,gst('rabbit',60,-82,.42,partyHat('#FF8FB3','#fff')),{f:'#FFF3C4'})
  +door(-32,54,96,'#FFB648')+`<path d="M-32 -46 H22" stroke="#F0485A" stroke-width="9"/><path d="M-5 -46 Q-28 -66 -24 -40 Q-20 -28 -5 -46 Q18 -66 14 -40 Q10 -28 -5 -46Z" fill="#F0485A" stroke="#B22C40" stroke-width="2.5"/>`
  +ln('M-124 -158 Q-66 -126 -7 -152 Q52 -126 110 -158','#8A6BB5',3)+[[-102,-147,'#FFD23F'],[-72,-139,'#4CC9F0'],[-40,-142,'#7BC950'],[22,-141,'#FF6B6B'],[54,-139,'#FFD23F'],[86,-148,'#4CC9F0']].map(([x,y,c])=>pa(`M${x-9} ${y} h18 l-9 20Z`,c,2)).join('')
  +at(-7,-352,.62,cen('t_cup'))
  +`<g class="sw1">${balS(-138,-268,'#FF6B6B',.95)}${balS(-168,-226,'#FFD23F',.85)}${balS(-112,-300,'#4CC9F0',.8)}</g>`+bushT(156,2,.5)+at(-150,-16,.42,cen('cube'))},
aqua:{n:'Акваріум',go:['aqua'],s:()=>base0(180)
  +`<path d="M-150 -70 Q-150 -300 0 -300 Q150 -300 150 -70Z" ${sk('#7FDDF5',3.5)}/>`+`<path d="M-140 -110 Q-110 -126 -80 -112 T-20 -112 T40 -112 T100 -112 T140 -112 L142 -70 H-142Z" fill="#F6DFA0"/>`
  +ln('M-104 -96 Q-118 -130 -100 -156 Q-88 -184 -100 -204','#3FAE7C',10)+ln('M104 -96 Q120 -126 104 -150 Q94 -172 106 -192','#58C48F',10)
  +pa('M58 -92 q-16 -30 -4 -50 q12 8 12 24 q8 -26 22 -30 q8 26 -10 56Z','#FF8F7A')
  +`<g class="sm1">${at(-34,-196,.92,cen('fish'))}</g><g class="sm2">${at(46,-160,.6,`<g transform="scale(-1 1)">${cen('fish')}</g>`)}</g><g class="fl1">${at(30,-236,.56,cen('jelly'))}</g>`
  +[[-70,-146,6],[-62,-168,4],[88,-214,6],[96,-236,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".7"/>`).join('')
  +`<path d="M-128 -140 Q-116 -250 -40 -278 Q-88 -236 -100 -140Z" fill="#fff" fill-opacity=".4"/><path d="M104 -230 Q124 -196 128 -150" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-opacity=".5" fill="none"/>`
  +rc(-166,-78,332,78,12,'#2F9BC9')+li2('M-158 -70 H158 V-62 H-158Z',.35)+sd('M-166 -16 H166 V-4 Q166 0 154 0 H-154 Q-166 0 -166 -4Z',.14)
  +[-122,-82,84,124].map((x,i)=>at(x,-36,.36,cen(i%2?'star':'shell'))).join('')
  +`<path d="M-44 0 V-62 Q-44 -104 0 -106 Q44 -104 44 -62 V0Z" ${sk('#FFD98A',3.5)}/><path d="M-32 0 V-58 Q-32 -92 0 -94 Q32 -92 32 -58 V0Z" ${sk('#17688F')}/>${li2('M-24 -6 V-54 Q-24 -74 -10 -80 Q-16 -50 -14 -6Z',.25)}`
  +`<g class="fl2">${at(0,-322,.86,cen('octopus'))}</g>`+bushT(-176,4,.46)+flw(172,3,'#FFD23F')},
school:{n:'Школа',go:['school'],s:()=>base0(190)
  +box(-168,336,170,'#FFD36B',{d:30,top:0})+pa('M-184 -168 L-150 -232 H168 L212 -184 L170 -168Z','#D9604F',3.5)+ln('M-166 -186 H186 M-158 -204 H176','#B9483A',3)
  +box(-56,112,262,'#FFE08C',{d:26,top:0})+pa('M-74 -258 L0 -346 L100 -270 L60 -256Z','#C9503F')+pa('M-74 -258 L0 -346 L74 -258Z','#EC7461',3.5)+li2('M-52 -266 L0 -330 L8 -322 L-36 -266Z',.3)
  +`<circle cy="-214" r="29" ${sk('#fff')}/>${ln('M0 -214 V-232 M0 -214 L13 -207','#4A3A5A',5)}<circle cy="-214" r="4" fill="#F0485A"/>`
  +win(-148,-128,66,62,gst('fox',-114,-84,.44))+win(82,-128,66,62,gst('unicorn',116,-84,.44))
  +door(-32,64,108,'#4F9BE0')+`<rect x="-52" y="-172" width="104" height="34" rx="9" ${sk('#fff')}/>${[['А','#F0485A',-30],['Б','#2F8FE0',0],['В','#2D9E4A',30]].map(([l,c,x])=>at(x,-155,1,numT(l,29,c,dk(c)))).join('')}`
  +ln('M0 -346 V-386','#9A8FB0',5)+`<g class="fg">${pa('M2 -386 Q22 -396 40 -384 Q54 -376 66 -384 V-358 Q50 -350 38 -358 Q20 -368 2 -358Z','#4CC9F0',2.5)}</g>`
  +at(-140,-18,.38,cen('book'))+at(146,-20,.42,cen('cube'))+bushT(192,2,.44)},
cars:{n:'Гараж',go:['cars'],s:()=>base0(180)
  +box(-160,300,206,'#FF9F5A',{d:42})+`<rect x="-172" y="-238" width="324" height="44" rx="12" ${sk('#3F7FC9',3.5)}/>`+[...Array(8)].map((_,i)=>`<path d="M${-152+i*40} -236 h16 l-12 40 h-16Z" fill="#fff" fill-opacity=".5"/>`).join('')
  +`<path d="M-142 0 V-146 Q-142 -156 -132 -156 H28 Q38 -156 38 -146 V0Z" ${sk('#FFF6E6')}/><path d="M-130 0 V-144 H26 V0Z" fill="#4A4560"/><path d="M-130 0 V-20 H26 V0Z" fill="#6A6582"/>`
  +`<g class="gc">${at(-52,-46,.9,`<g transform="translate(-80 -50)" stroke="${D}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${CARS[0].s('#F0485A')}</g>`)}</g>`
  +`<g class="gd">${[0,1,2].map(i=>`<rect x="-134" y="${-148+i*20}" width="164" height="19" rx="3" ${sk(i%2?'#D3DEEA':'#E6EEF5',2)}/>`).join('')}</g>`
  +win(66,-146,56,52,gst('boy',94,-108,.4))
  +`<g transform="translate(94 -38)"><circle r="31" ${sk('#4A4560',3.5)}/><circle r="15" ${sk('#D9E2EC')}/><circle r="5" fill="#4A4560"/></g>`
  +rc(-20,-262,12,28,3,'#9FB0C6',2.5)+rc(22,-262,12,28,3,'#9FB0C6',2.5)+`<g transform="translate(4 -276) rotate(-10)">${pa('M-66 -12 H40 Q46 -34 72 -30 L58 -10 L70 8 L62 28 Q44 26 40 12 H-66 Q-80 0 -66 -12Z','#C9D6E4',3.5)}${li2('M-62 -7 H40 V-1 H-64Z',.6)}<circle cx="-60" r="6" fill="#7F93AB"/></g>`
  +`<g transform="translate(182 0)">${rc(-24,-104,46,104,9,'#F0485A')}${rc(-15,-92,28,26,5,'#BFEFFF',2.5)}${ln('M22 -80 Q42 -78 38 -40 Q36 -20 26 -30','#4A4560',6)}</g>`},
find:{n:'Знайди',go:['scenes'],s:()=>base0(180)
  +pa('M-180 0 Q-186 -96 -96 -124 Q-40 -196 40 -150 Q140 -160 164 -76 Q186 -50 180 0Z','#B4E582',3.5)+sd('M60 -148 Q144 -152 164 -76 Q186 -50 180 0 H60 Q150 -60 60 -148Z',.08)
  +treeT(-120,-86,1.02)+treeT(118,-70,.86,'#3F9D55',1)
  +`<g class="pk2">${at(-24,-128,1.05,cen('bunny'))}</g>`+pa('M-92 -40 Q-104 -78 -66 -86 Q-52 -120 -18 -112 Q18 -122 30 -86 Q64 -80 54 -40Z','#5DB548')+li2('M-78 -58 Q-78 -76 -58 -76 Q-46 -102 -24 -102 Q-42 -90 -44 -66 Q-64 -70 -78 -58Z',.25)
  +pa('M20 0 Q14 -34 46 -40 Q62 -64 88 -54 Q120 -56 124 -26 Q140 -18 136 0Z','#69BF50')
  // велика лупа
  +`<g transform="translate(38 -196) rotate(-8)">${pa('M34 44 L54 28 L118 124 Q124 140 110 146 Q98 148 90 136Z','#C9804A',3.5)}<circle r="66" fill="none" stroke="#B87716" stroke-width="20"/><circle r="66" fill="none" stroke="#FFC94D" stroke-width="14"/><circle r="58" fill="#CFF3FF" fill-opacity=".62"/><path d="M-42 -8 Q-38 -40 -8 -46" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><g class="fl1">${at(4,8,.72,cen('butterfly'))}</g></g>`
  +flw(-150,2,'#FF8FB3')+flw(-128,6,'#FFD23F')+flw(6,4,'#fff')+at(-78,-14,.4,cen('mushroom'))},
pages:{n:'Розмальовки',go:['pages'],s:()=>base0(165)
  // крейди-дах
  +[['#F0485A',-116,-292],['#FF9F1C',-70,-330],['#FFD23F',-24,-304],['#5DB548',22,-342],['#3A9BE8',68,-310],['#A77BE8',114,-288]].map(([c,x,y])=>`<g>${pa(`M${x-20} -150 V${y+44} L${x-9} ${y+8} Q${x} ${y-4} ${x+9} ${y+8} L${x+20} ${y+44} V-150Z`,c)}${sd(`M${x+8} ${y+6} L${x+20} ${y+44} V-150 h-10 V${y+44}Z`,.14)}<path d="M${x-20} ${y+58} h40 v8 h-40Z" fill="#fff" fill-opacity=".45"/>${li2(`M${x-14} ${y+48} V-150 h6 V${y+48}Z`,.35)}</g>`).join('')
  +pa('M144 -200 L176 -216 V-18 L144 0Z','#D9A52A')+pa('M-146 -196 Q0 -160 146 -196 V-8 Q146 0 138 0 H-138 Q-146 0 -146 -8Z','#FFD552',3.5)+li2('M-138 -184 Q0 -150 138 -184 V-172 Q0 -138 -138 -172Z',.45)
  +`<rect x="-124" y="-138" width="102" height="96" rx="12" ${sk('#fff')}/><g transform="translate(-73 -90)">${`<g transform="scale(.86) translate(-50 -50)" fill="#fff" stroke="#6A5A80" stroke-width="3" stroke-linejoin="round"><path d="M70 50 L94 32 Q90 50 94 68Z" fill="#FF8FB3"/><ellipse cx="44" cy="50" rx="30" ry="21"/><path d="M50 30 Q60 50 50 70 Q58 70 62 66 Q68 50 62 33 Q57 30 50 30Z" fill="#8FD8FF"/><circle cx="28" cy="46" r="4" fill="#4A3A5A" stroke="none"/></g>`}</g>`
  +door(8,58,104,'#3A9BE8')+win(88,-124,42,50,gst('rabbit',109,-84,.32))
  +at(-172,-20,.5,`<g transform="rotate(70)">${pa('M-14 -60 H14 V34 L0 62 L-14 34Z','#F0485A')}</g>`)+bushT(170,2,.44)},
draw:{n:'Малювання',go:['draw'],s:()=>base0(165)
  +ln('M-96 0 L-20 -330 M96 0 L20 -330','#8A5A34',20)+ln('M-96 0 L-20 -330 M96 0 L20 -330','#D9964F',14)+ln('M0 -40 V-340','#C9843F',14)
  +`<rect x="-142" y="-300" width="284" height="204" rx="12" ${sk('#FFFFFF',4)}/>`+sd('M128 -300 h2 q12 0 12 12 V-108 q0 12 -12 12 h-258 q-8 0 -11 -6 H128Z',.1)
  +`<g fill="none" stroke-linecap="round" stroke-width="17"><path d="M-104 -124 A104 108 0 0 1 104 -124" stroke="#F0585A"/><path d="M-87 -124 A87 91 0 0 1 87 -124" stroke="#FFB02E"/><path d="M-70 -124 A70 74 0 0 1 70 -124" stroke="#FFE04D"/><path d="M-53 -124 A53 57 0 0 1 53 -124" stroke="#6CC552"/><path d="M-36 -124 A36 40 0 0 1 36 -124" stroke="#48A9F0"/></g><circle cx="-104" cy="-262" r="19" fill="#FFD23F"/>`
  +rc(-154,-100,308,20,8,'#D9964F',3.5)
  +[['#F0585A',-88],['#48A9F0',-30],['#6CC552',28]].map(([c,x])=>`<g transform="translate(${x} -100)">${pa('M-21 -34 L-17 0 H17 L21 -34Z','#EAF1F7')}<ellipse cy="-34" rx="21" ry="7" ${sk(c,2.5)}/><path d="M-14 -31 Q-14 -10 -8 -10 Q-4 -10 -4 -30Z" fill="${c}"/></g>`).join('')
  +`<g class="br">${at(92,-168,1,`<g transform="rotate(32)">${pa('M-7 -86 Q0 -96 7 -86 L9 18 H-9Z','#8E6BD9')}${rc(-11,14,22,20,3,'#D3DEEA')}${pa('M-11 34 H11 Q16 58 0 78 Q-16 58 -11 34Z','#F0585A')}</g>`)}</g>`
  +`<g transform="translate(-128 -4)"><path d="M-46 -6 Q-52 -40 -6 -44 Q48 -44 46 -14 Q44 6 16 0 Q0 -6 -10 2 Q-38 12 -46 -6Z" ${sk('#F0C98F')}/>${[['#F0585A',-26,-14],['#FFD23F',-10,-30],['#6CC552',14,-32],['#48A9F0',31,-16]].map(([c,x,y])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/>`).join('')}</g>`+bushT(144,2,.5)},
dress:{n:'Одягни',go:['dress'],s:()=>base0(170)
  +box(-146,272,232,'#FFA9C9',{d:42})+`<path d="M-146 -232 H126 V-222 H-146Z" fill="#fff" fill-opacity=".5"/>`
  +`<rect x="-128" y="-140" width="140" height="124" rx="12" ${sk('#fff',3.5)}/><rect x="-120" y="-132" width="124" height="108" rx="7" fill="#D9C6FF"/><path d="M-120 -40 H4 V-31 Q4 -24 -3 -24 H-113 Q-120 -24 -120 -31Z" fill="#B79BEA"/><path d="M-120 -132 Q-96 -120 -108 -40 H-120Z M4 -132 Q-20 -120 -8 -40 H4Z" fill="#FF7FB0"/>`
  +at(-58,-82,.44,`<g transform="translate(-100 -132)">${avatar2(AVDEF2)}</g>`)+li2('M-112 -126 H-84 L-104 -44 H-114Z',.3)
  +door(42,58,112,'#A77BE8')
  +[...Array(8)].map((_,i)=>pa(`M${-160+i*38} -178 h38 v30 q0 16 -19 16 q-19 0 -19 -16Z`,i%2?'#fff':'#F0587F',2.5)).join('')+pa('M-160 -178 L-140 -206 H124 L144 -178Z','#FFD3E2')
  +`<g transform="translate(-10 -262)">${pa('M-52 26 L-62 -28 L-30 -4 L0 -42 L30 -4 L62 -28 L52 26Z','#FFD23F',3.5)}${sd('M36 -8 L62 -28 L52 26 H30Z',.12)}<circle cy="6" r="9" fill="#F0587F"/><circle cx="-30" cy="10" r="6" fill="#48A9F0"/><circle cx="30" cy="10" r="6" fill="#48A9F0"/><circle cx="-62" cy="-30" r="6" ${sk('#FFF3B0',2)}/><circle cx="62" cy="-30" r="6" ${sk('#FFF3B0',2)}/><circle cy="-44" r="7" ${sk('#FFF3B0',2)}/></g>`
  +at(142,-8,.8,`${pa('M-16 0 L-20 -34 H20 L16 0Z','#fff')}`)+at(142,-34,.9,bushT(0,0,.5,'#6CC052'))+flw(134,-46,'#FF6B9A')+flw(152,-42,'#FFD23F')+bushT(-158,3,.44)},
puzzles:{n:'Пазли',go:['puzzles'],s:()=>{const c=['#FFD23F','#4CB8F0','#6CC552','#FF8A5C'],q=108;
  return base0(155)+pa('M116 -216 L152 -234 V-18 L116 0Z','#3E93C9')+pa('M116 -108 L152 -126 V-18 L116 0Z','#D9693F')
  +pa(`M-${q} -${q*2} H0 V-${q} H-${q}Z`,c[0],3.5)+pa(`M0 -${q*2} H${q+8} V-${q} H0Z`,c[1],3.5)+pa(`M-${q} -${q} H0 V0 H-${q}Z`,c[2],3.5)+pa(`M0 -${q} H${q+8} V0 H0Z`,c[3],3.5)
  +pa(`M-2 -${q+68} Q22 -${q+84} 32 -${q+56} Q22 -${q+26} -2 -${q+42}Z`,c[0],3.5)+pa(`M2 -72 Q-22 -88 -32 -58 Q-22 -28 2 -44Z`,c[3],3.5)+pa(`M-74 -${q+2} Q-90 -${q-24} -60 -${q-34} Q-30 -${q-24} -46 -${q+2}Z`,c[0],3.5)+pa(`M40 -${q-2} Q24 -${q+24} 56 -${q+34} Q88 -${q+24} 72 -${q-2}Z`,c[3],3.5)
  +[[-q+3,-q*2+3,q-8],[4,-q*2+3,q]].map(([x,y,w])=>li2(`M${x} ${y} h${w} v8 h${-w}Z`,.4)).join('')
  +win(-88,-192,46,44,gst('fox',-65,-160,.32))+door(-86,48,80,'#8E6BD9')+at(72,-56,.62,cen('star'))
  +pa('M0 -338 L36 -354 L164 -232 L128 -212Z','#C23E57')+pa('M-128 -212 L0 -338 L128 -212Z','#F0657F',3.5)+pa('M-18 -214 Q-34 -238 0 -250 Q34 -238 18 -214Z','#FFD23F',3.5)+li2('M-104 -220 L0 -322 L8 -314 L-88 -220Z',.32)
  +`<g class="fl2">${ln('M150 -262 V-226','#9A8FB0',5)}${at(150,-292,.62,pa('M-34 -34 H-12 Q-18 -56 0 -58 Q18 -56 12 -34 H34 V-12 Q56 -18 58 0 Q56 18 34 12 V34 H-34 V12 Q-14 18 -12 0 Q-14 -18 -34 -12Z','#A77BE8',4))}</g>`+bushT(-136,3,.46)+flw(140,3,'#FF8FB3')}}
};
/* ---------- розкладки: ряд = низ будиночків; дорога — під кожним рядом ---------- */
const TOWN=[
 {r:1.75,W:2160,H:1000,sky:250,rows:[
  {y:455,road:[482,96],h:[['puzzles',210,.8],['school',620,.92],['aqua',1060,.88],['party',1480,.92],['dress',1910,.86]]},
  {y:905,road:[930,110],h:[['find',200,.88],['doctor',590,1.06],['teeth',985,1.06],['cars',1360,.94],['draw',1700,.82],['pages',2000,.84]]}]},
 {r:1.02,W:1440,H:1000,sky:170,rows:[
  {y:336,road:[354,70],h:[['puzzles',180,.62],['school',530,.68],['aqua',905,.66],['party',1262,.68]]},
  {y:654,road:[674,78],h:[['doctor',285,.92],['teeth',720,.92],['cars',1150,.84]]},
  {y:968,road:[985,90],h:[['find',190,.74],['draw',545,.7],['pages',890,.74],['dress',1245,.76]]}]},
 {r:.57,W:1000,H:1440,sky:215,rows:[
  {y:400,road:[418,72],h:[['school',180,.74],['aqua',510,.72],['party',830,.74]]},
  {y:770,road:[790,84],h:[['doctor',270,1.02],['teeth',735,1.02]]},
  {y:1088,road:[1106,76],h:[['puzzles',170,.72],['cars',490,.78],['dress',825,.76]]},
  {y:1404,road:[1424,90],h:[['find',175,.78],['draw',500,.74],['pages',820,.78]]}]},
 {r:0,W:1000,H:2160,sky:330,rows:[
  {y:600,road:[626,96],h:[['school',185,.86],['aqua',520,.8],['party',838,.82]]},
  {y:1110,road:[1138,108],h:[['doctor',262,1.22],['teeth',742,1.2]]},
  {y:1588,road:[1614,96],h:[['puzzles',172,.82],['cars',498,.86],['dress',835,.84]]},
  {y:2060,road:[2086,108],h:[['find',178,.88],['draw',502,.8],['pages',825,.86]]}]}];
const townBG=L=>{const W=L.W,x0=-900,x1=W+900,w=x1-x0,sk0=L.sky;let h=`<defs><linearGradient id="mzs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FC3F2"/><stop offset="1" stop-color="#D6F5FF"/></linearGradient></defs><rect x="${x0}" y="-1200" width="${w}" height="1200" fill="#5FC3F2"/><rect x="${x0}" y="-1" width="${w}" height="${sk0+80}" fill="url(#mzs)"/>`;
  h+=`<circle cx="${W*.9}" cy="${sk0*.3}" r="62" fill="#FFF3B0" fill-opacity=".5"/><circle cx="${W*.9}" cy="${sk0*.3}" r="42" fill="#FFE26B"/>`;
  // далеке місто й пагорби
  const n=Math.ceil(w/64);h+=`<g fill="#A9DCF2">${[...Array(n)].map((_,i)=>{const a=[60,96,44,120,76,104,52][i%7]*(sk0/240+.25);return `<rect x="${x0+i*64}" y="${f1(sk0-a+10)}" width="${[50,58,64,46][i%4]}" height="${f1(a+60)}" rx="5"/>`}).join('')}</g><g fill="#C9ECFA">${[...Array(n)].map((_,i)=>i%2?`<path d="M${x0+i*64+12} ${sk0-20} h8 v12 h-8Z M${x0+i*64+28} ${sk0-20} h8 v12 h-8Z"/>`:'').join('')}</g>`;
  h+=`<path d="M${x0} ${sk0+30} ${[...Array(Math.ceil(w/420))].map((_,i)=>`q210 ${i%2?-70:-104} 420 0`).join(' ')} V${sk0+200} H${x0}Z" fill="#A4D98A"/><path d="M${x0-200} ${sk0+54} ${[...Array(Math.ceil(w/520)+1)].map((_,i)=>`q260 ${i%2?-84:-50} 520 0`).join(' ')} V${sk0+300} H${x0}Z" fill="#8FCF70"/>`;
  h+=[...Array(Math.ceil(w/150))].map((_,i)=>treeT(x0+i*150+(i%3)*22,sk0+44+(i%2)*10,.42+(i%3)*.07,i%2?'#6DBB63':'#5CAE5E',i%3===1)).join('');
  let py=sk0+40;
  L.rows.forEach((R,i)=>{const [ry,rh]=R.road,g=i%2?'#94D45F':'#86CB58';
    h+=`<rect x="${x0}" y="${py}" width="${w}" height="${ry-py+4}" fill="${g}"/>`;
    h+=`<g fill="${dk(g,.1)}">${[...Array(Math.ceil(w/96))].map((_,k)=>`<path d="M${x0+k*96+(k%2)*30} ${f1(py+30+(k*37)%Math.max(20,ry-py-60))} q4 -14 8 0 q5 -18 9 0Z"/>`).join('')}</g>`;
    // бічні вулички між будиночками
    const xs=R.h.map(q=>q[1]),mid=xs.slice(1).map((x,j)=>(x+xs[j])/2+(R.dx||0));
    const st=i?mid.filter((_,j)=>j===(i%2?0:mid.length-1)):[];
    st.forEach(x=>{const a=x+46,b=x-34,y0=py-10,y1=ry-20,W2=66;h+=`<path d="M${a-W2/2-9} ${y0} h${W2+18} L${b+W2/2+13} ${y1} h${-W2-26}Z" fill="#E9E2F0"/><path d="M${a-W2/2} ${y0} h${W2} L${b+W2/2+4} ${y1+26} h${-W2-8}Z" fill="#6F7690"/><path d="M${a} ${y0+14} L${b} ${y1}" stroke="#F7F3E4" stroke-width="5" stroke-dasharray="24 20"/>`});
    // тротуар і дорога
    h+=`<rect x="${x0}" y="${ry-24}" width="${w}" height="26" fill="#E9E2F0"/><path d="M${x0} ${ry-24} H${x1}" stroke="#BDB2CC" stroke-width="3"/><path d="${[...Array(Math.ceil(w/54))].map((_,k)=>`M${x0+k*54} ${ry-22} l-8 22`).join('')}" stroke="#CFC5DB" stroke-width="2.5"/><rect x="${x0}" y="${ry}" width="${w}" height="${rh}" fill="#6F7690"/><rect x="${x0}" y="${ry}" width="${w}" height="9" fill="#2b1f4a" fill-opacity=".18"/><path d="M${x0} ${ry+rh/2} H${x1}" stroke="#F7F3E4" stroke-width="5" stroke-dasharray="34 26"/><path d="M${x0} ${ry+rh} H${x1}" stroke="#F3EEF8" stroke-width="8"/><path d="M${x0} ${ry+rh+5} H${x1}" stroke="#B7ABC9" stroke-width="3"/>`;
    // зебри напроти дверей
    R.h.forEach(([k,x,s],j)=>{if((j+i)%2===0)h+=`<g fill="#F7F3E4">${[0,1,2,3,4].map(q=>`<rect x="${x-46+q*20}" y="${ry+10}" width="12" height="${rh-18}" rx="2"/>`).join('')}</g>`});
    // доріжки до дверей, ліхтарі, дерева
    [...mid.filter(x=>!st.includes(x)),-120,W+120,-330,W+330,-560,W+560].forEach((x,j)=>{h+=j%2?treeT(x,ry-34,.72,'#4FA845',j%4===1):`${ln(`M${x} ${ry-26} v-104 q0 -16 18 -16`,'#6A7390',7)}<path d="M${x+8} ${ry-146} h26 l6 12 h-38Z" fill="#6A7390"/><ellipse cx="${x+21}" cy="${ry-132}" rx="14" ry="6" fill="#FFF0A8"/>`;h+=bushT(x+(j%2?-54:52),ry-30,.44,j%2?'#5DB548':'#6CC052')+flw(x+(j%2?46:-34),ry-30,['#FF8FB3','#FFD23F','#fff'][j%3])});
    py=ry+rh+6});
  h+=`<rect x="${x0}" y="${py}" width="${w}" height="1200" fill="#94D45F"/>`+[...Array(Math.ceil(w/210))].map((_,i)=>bushT(x0+i*210,py+58,.9,i%2?'#5DB548':'#4FA845')).join('');
  return h};
const zCar=(i,c)=>`<svg viewBox="-6 -4 172 108"><ellipse cx="84" cy="94" rx="78" ry="9" fill="#1b1f3a" fill-opacity=".22"/>${ink(`<g stroke="${D}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${i===9?CARS[1].s('#FFFFFF').replace(/#fff"/g,'#F0485A"')+`<path d="M104 60 h10 v-10 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10Z" fill="#F0485A" stroke="none"/><rect x="70" y="3" width="18" height="9" rx="4" fill="#4CB8F0" stroke-width="2.5"/>`:CARS[i].s(c)}</g>`)}</svg>`;
const once=(k=>f=>k??=f())();const HS={};
VIEWS.home=()=>{
  const w=app.clientWidth||innerWidth,h=app.clientHeight||innerHeight,L=TOWN.find(l=>w/h>=l.r),S=Math.min(w/L.W,h/L.H),ox=(w-L.W*S)/2,oy=(h-L.H*S)/2,X=x=>f1(ox+x*S),Y=y=>f1(oy+y*S);
  const cs=[[0,'#F0485A'],[1,'#FFC02E'],[2,'#4CB8F0'],[9,''],[3,'#A77BE8'],[0,'#5DB548'],[2,'#FF8FB3'],[1,'#57C2D6']];let q=0;
  const cars=L.rows.map(({road:[ry,rh]},i)=>[0,1].map(d=>{const [k,c]=cs[q%8],s=rh*1.02*S,W1=s*1.6,t=w/(46+q%3*14)/ (w<900?1:1.5)+9;q++;const y=oy+(ry+(d?rh*.98:rh*.46))*S-s;
    return `<div class="mcar ${d?'rt':''}" style="top:${f1(y)}px;width:${f1(W1)}px;height:${f1(s)}px;z-index:${Math.round(ry+(d?rh:rh*.4))};--w:${f1(w+W1)}px;animation-duration:${t.toFixed(1)}s;animation-delay:${-(t*((q*.37)%1)).toFixed(1)}s;--p:${f1(((q*.37)%1)*w*.8)}px"><i>${zCar(k,c)}</i></div>`}).join('')).join('');
  const hs=L.rows.flatMap(R=>R.h.map(([k,x,s])=>{const H=HOUSE[k];HS[k]??=ink(H.s());return `<button class="hs" data-a="hs" data-v="${k}" aria-label="${H.n}" style="left:${X(x-220*s)}px;top:${Y(R.y-430*s)}px;width:${f1(440*s*S)}px;height:${f1(460*s*S)}px;z-index:${R.y}"><svg viewBox="-220 -430 440 460">${HS[k]}<path class="hit" d="M-172 14 V-250 L-90 -340 H100 L176 -250 V14Z" fill="transparent"/></svg></button>`})).join('');
  const cl=[[.12,.1,.9,70],[.46,.05,1.15,95],[.76,.14,.8,80]].map(([x,y,s,t],i)=>`<div class="mcl" style="top:${f1(oy+Math.max(-oy*.5,0)+L.sky*S*(y+.16))}px;width:${f1(230*s*S*1.1)}px;--w:${w+260}px;animation-duration:${t}s;animation-delay:${-t*x}s;--p:${f1(x*w)}px"><svg viewBox="-90 -56 180 100">${ink(cloud(0,0,1))}</svg></div>`).join('');
  const pw=Math.max(210,Math.min(w*.42,470*S*1.15)),ty=oy>20?oy*.5:0,plane=`<div class="mpl" style="top:${f1(Math.max(4,oy+L.sky*S*.1))}px;width:${f1(pw)}px;--w:${f1(w+pw)}px;--p:${f1((w-pw)/2)}px"><svg viewBox="0 0 470 110">${ink(`<path d="M150 58 L186 40 M150 58 L186 84" stroke="#8C7BA8" stroke-width="3" fill="none"/>${pa('M186 32 Q250 14 316 30 T452 26 L436 58 L452 92 Q388 104 318 92 T186 92Z','#FFF6D6')}${pa('M20 60 Q22 34 62 32 L112 34 L140 10 L152 14 L142 50 Q148 66 120 74 L52 78 Q24 78 20 60Z','#F0585A')}${pa('M54 36 Q62 14 84 16 Q100 18 104 34Z','#BFEFFF')}${at(79,26,.3,tHero('bear',{outfit:'tee',big:1.2}))}${pa('M70 58 L118 60 L96 86 Q84 90 76 82Z','#FFD23F')}${li2('M30 48 Q38 40 58 40 L112 42 V46 L56 46 Q42 46 30 48Z',.5)}`)}<g class="prop"><ellipse cx="14" cy="58" rx="5" ry="34" fill="#8C7BA8" fill-opacity=".55"/></g><circle cx="16" cy="58" r="7" fill="#FFD23F" stroke="#A8740F" stroke-width="2.5"/><text x="316" y="74" text-anchor="middle" font-size="38" font-weight="900" fill="#7A3FA8">Привіт, Еммо!</text></svg></div>`;
  app.innerHTML=`<div class="town" data-l="${L.W}x${L.H}"><svg class="tbg" viewBox="0 0 ${L.W} ${L.H}" aria-hidden="true">${ink(townBG(L))}</svg>${cl}${plane}${cars}${hs}</div>`;
  voPre(Object.values(HOUSE).map(q=>q.n+'!').concat('Кого полікуємо?'));
  let busy=false;
  act.hs=b=>{if(busy)return;busy=true;const H=HOUSE[b.dataset.v];sfx.boing();b.classList.add('hop');const r=b.getBoundingClientRect();iris(r.left+r.width/2,r.top+r.height*.8,()=>{go(...H.go);say(H.n+'!'+(WAIT[H.go[0]]?' Кого полікуємо?':''))},260,$('.town'))};
  const re=()=>{if(state.v==='home'&&!busy)go('home')};let tm=0;const on=()=>{clearTimeout(tm);tm=setTimeout(re,120)};addEventListener('resize',on);cleanup=()=>removeEventListener('resize',on);
};
/* перехід: наближаємось до дверей, коло закривається й відкривається вже всередині */
function iris(x,y,f,wait=0,zoom){
  if(reduced){f();return}
  const s0=state;   // за час переходу відкрили інший екран — не перебиваємо
  setTimeout(()=>{const R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    if(zoom){zoom.style.transformOrigin=`${x}px ${y}px`;zoom.animate([{transform:'none'},{transform:'scale(2.6)'}],{duration:620,easing:'ease-in',fill:'forwards'})}
    app.animate([{clipPath:`circle(${R}px at ${x}px ${y}px)`},{clipPath:`circle(0px at ${x}px ${y}px)`}],{duration:620,easing:'ease-in',fill:'forwards'}).onfinish=a=>{if(state!==s0){a.target.cancel();inW=false;return}f();a.target.cancel();const cx=innerWidth/2,cy=innerHeight/2;app.animate([{clipPath:`circle(0px at ${cx}px ${cy}px)`},{clipPath:`circle(${Math.hypot(cx,cy)}px at ${cx}px ${cy}px)`}],{duration:520,easing:'ease-out'})}},wait)}

/* ================= КІМНАТА ОЧІКУВАННЯ: пацієнт = сценарій ================= */
const I=zD.I,HD=zT.HD;
const leg=(c,sh,a=1)=>[-19,19].map(x=>`${rc(x-10,112,20,66,9,c,2.6)}${ec(x+(x>0?3:-3),181,15,9,sh,2.6)}`).join('')+sd('M-29 112 H29 V122 H-29Z',.12);
const HIP='mzhip';   // сидячий: тіло до пояса, ніжки спереду
const sitA=(b,m,he='',o={},ex='',c='#5C7FD6',sh='#F0587F')=>`<g clip-path="url(#${HIP})">${zD.tP(b,m,0,0,1,he,o,ex)}</g>${leg(c,sh)}`;
const HK={};const kidH=(b,sk,hc)=>zT.kidHd(b,sk,hc);
const sitT=(H,o={},shirt='#7FC8F0',ex='',c='#5C7FD6')=>`${pa('M-44 134 Q-52 84 -24 72 H24 Q52 84 44 134Z',shirt,2.8)}${ec(-50,104,9,25,shirt,2.8)}${ec(50,104,9,25,shirt,2.8)}${ec(-52,130,9,8,H.f,2.4)}${ec(52,130,9,8,H.f,2.4)}${sd('M-24 72 H24 L30 80 Q0 96 -30 80Z',.14)}${leg(c,'#F2A33C')}${at(0,-4,.25*(H.sc||1),zT.icoHead(H,o)+ex)}`;
const bub=(ic,c='#fff')=>`<g class="bb"><path d="M-14 40 L4 74 L20 38Z" ${sk(c,3)}/><circle r="47" ${sk(c,3)}/><path d="M-10 38 L4 66 L16 37Z" fill="${c}"/><g>${ic}</g></g>`;
const germ=c=>`${[...Array(9)].map((_,i)=>`<path d="M0 0 L${f1(Math.cos(i*.698)*30)} ${f1(Math.sin(i*.698)*30)}" stroke="${dk(c,.15)}" stroke-width="6" stroke-linecap="round"/>`).join('')}<circle r="22" ${sk(c,2.5)}/><circle cx="-7" cy="-4" r="6.5" fill="#fff"/><circle cx="8" cy="-4" r="6" fill="#fff"/><circle cx="-6" cy="-3" r="3.6" fill="#4A1C3A"/><circle cx="8" cy="-3" r="3.4" fill="#4A1C3A"/><path d="M-7 8 Q1 15 9 8" stroke="#4A1030" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const plstr=`<g transform="rotate(-28)">${rc(-34,-13,68,26,13,'#F7B98A',2.6)}${rc(-13,-13,26,26,3,'#FBD6B4',2)}${[[-5,-5],[5,-5],[-5,5],[5,5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#C97F4E"/>`).join('')}</g>`;
const termo=`<g transform="rotate(38)">${rc(-7,-36,14,54,7,'#fff',2.6)}<circle cy="22" r="12" ${sk('#F0485A',2.6)}/><path d="M0 22 V-14" stroke="#F0485A" stroke-width="6" stroke-linecap="round"/></g>`;
const kerch=c=>`<path d="M0 -302 C-190 -306 -280 -200 -344 -40 C-396 120 -350 290 -190 326 Q0 352 190 326 C350 290 396 120 344 -40 C280 -200 190 -306 0 -302Z" fill="none" stroke="${dk(c,.3)}" stroke-width="58"/><path d="M0 -302 C-190 -306 -280 -200 -344 -40 C-396 120 -350 290 -190 326 Q0 352 190 326 C350 290 396 120 344 -40 C280 -200 190 -306 0 -302Z" fill="none" stroke="${c}" stroke-width="46"/><path d="M0 -302 C-190 -306 -280 -200 -344 -40 C-396 120 -350 290 -190 326 Q0 352 190 326 C350 290 396 120 344 -40 C280 -200 190 -306 0 -302Z" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="2 54" stroke-linecap="round"/>${pa('M0 -310 Q-120 -440 -150 -340 Q-140 -270 0 -300 Q140 -270 150 -340 Q120 -440 0 -310Z',c,10)}<circle cy="-306" r="30" ${sk(c,9)}/>`;
const WAIT={
doctor:{wall:'#A9DDEE',low:'#7CC6DD',fl:'#F1D3A0',fg:'#E0B97C',sofa:['#F7879F','#FFC24D','#6FC27A','#8E9BEA'],seq:[
  ['door'],
  ['sofa',['base',()=>sitA('girl','sad',zD.smPl(zD.PLC[1],-24,24,-20,.15)),plstr],['cold',()=>sitA('bear','sad',hotC(15)+zD.sharf(...zD.SHF[1])),termo],['ear',()=>sitA('rabbit','sad',zD.zap(38,-48,1.3),{},'','#F2A33C'),at(-2,-4,.42,I.otos)]],
  ['prop','ambulance',330],
  ['sofa',['bone',()=>sitA('cat','sad','',{},zD.gips(50,92,-30)),'<circle r="41" fill="#8EC6E8"/>'+at(0,0,.19,zD.kistky(1),45)],['tummy',()=>sitA('bear','sad','',{outfit:'pajama'},zD.zap(0,104,1.5),'#7FC8F0'),at(0,0,.36,I.hrilka)],['bump',()=>sitA('boy','sad',zD.swell(18,-26,1)),at(0,4,.36,I.led)]],
  ['prop','pharmacy',290],
  ['sofa',['splinter',()=>sitA('fox','sad','',{},zD.zap(-50,108,1.2)),at(-4,-4,.36,I.lupa)],['spots',()=>sitA('girl','sad',zD.KR.slice(0,5).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#F0565A"/>`).join(''),{outfit:'pajama'},'','#C79BF2'),at(0,2,.34,I.maz('#8FC8F7'))],['cough',()=>sitA('cat','sad',zD.sharf(...zD.SHF[0]),{},'','#7BC46A'),at(0,2,.36,I.syrop)]],
  ['prop','toy',230],
  ['sofa',['bee',()=>sitA('rabbit','sad',`<circle cx="0" cy="14" r="9" fill="#F0565A" fill-opacity=".55"/>`,{},'','#F7879F'),at(0,2,.62,I.bdzh)],['eyes',()=>sitA('unicorn','ok','',{},'','#57C2D6'),at(0,0,.92,zD.okul('round','#F0607F'))],['vaccine',()=>sitA('boy','ok','',{},zD.smPl(zD.PLC[0],-46,84,-70,.13)),at(0,0,.72,zD.nal('star','#FFD23F'))]],
  ['prop','baby',250],['prop','checkup',250]]},
teeth:{wall:'#BDE9DF',low:'#8AD2C6',fl:'#EFD9B4',fg:'#DDBE8B',sofa:['#5FB9D9','#FF9FB6','#FFC861','#B79BEA'],seq:[
  ['door'],
  ['sofa',['base',()=>sitT(HD.cat,{mood:'s',tooth:i=>({c:i%2?'#E9C878':'#FFFAEE',face:i%2?'sad':'happy'})},'#6CC552'),germ('#FF6FB0')],['hole',()=>sitT(HD.bear,{open:0,cl:'sad',mood:'s'},'#FF8A5C',kerch('#FF8FB3')),at(0,2,.52,zT.icoT({k:'round',face:'sad',ex:'<circle cx="14" cy="16" r="17" fill="#5A3B2A"/>'}))],['braces',()=>sitT(HD.beaver,{mood:'h',tooth:i=>i<4?{ex:`<rect x="-22" y="-20" width="44" height="40" rx="10" fill="none" stroke="${['#F0607F','#FFC02E','#45B86A','#3F9BE8'][i]}" stroke-width="13"/>`}:{}},'#A77BE8'),`${ln('M-34 0 H34','#9FB0C6',5)}${rc(-31,-13,26,26,7,'#F0607F',2.5)}${rc(5,-13,26,26,7,'#FFC02E',2.5)}`]],
  ['prop','tank',240],
  ['sofa',['patients',()=>sitT(HD.croc,{mood:'n'},'#FFD23F'),at(-22,-10,.15,zT.brushT(0))],['food',()=>sitT(HD.monkey,{mood:'s'},'#F0607F',at(60,120,1.9,cen('carrot'),30)),at(0,0,.66,cen('t_berry'))],['fairy',()=>sitT(kidH(0,'#FFE0C7','#C46A2E'),{mood:'n'},'#C79BF2'),at(0,2,.76,cen('fairy'))]],
  ['prop','plant',150],
  ['sofa',['scared',()=>sitT(HD.dragon,{open:0,cl:'sad',mood:'s'},'#57C2D6'),at(0,3,.34,I.teddy)],['paste',()=>sitT(HD.dog,{mood:'n'},'#3F9BE8'),`<g transform="rotate(28)">${pa('M-15 -30 H15 L12 20 H-12Z','#7FE0C0',2.6)}${rc(-17,-37,34,9,3,'#fff',2.4)}${rc(-7,20,14,12,3,'#fff',2.4)}<circle cy="-6" r="8" fill="#fff"/></g>`],['xray',()=>sitT(HD.lion,{open:0,cl:'sad',mood:'s'},'#F0585A'),`${rc(-30,-30,60,60,9,'#2B3F78',3)}${at(0,2,.42,zT.icoT({k:'round',c:'#BFE8FF'}))}`]],
  ['prop','shelf',250],
  ['sofa',['count',()=>sitT(HD.hippo,{mood:'h'},'#FF9FB6'),[['1','#F0586A',-20],['2','#19B9A3',2],['3','#F2A516',23]].map(([n,c,x],i)=>at(x,i%2?8:-4,1,numT(n,34,c,dk(c)))).join('')],['tongue',()=>sitT(HD.cow,{mood:'n'},'#6CC552'),`${pa('M-18 -24 H18 V6 Q18 30 0 30 Q-18 30 -18 6Z','#F58A95',2.8)}${ln('M0 -22 V12','#C75B6B',3.5)}${at(26,-22,.4,zT.spark())}`],['king',()=>sitT(HD.unicorn,{mood:'h'},'#FFD23F'),pa('M-30 20 L-34 -18 L-14 -2 L0 -28 L14 -2 L34 -18 L30 20Z','#FFD23F',3)+'<circle cy="9" r="5" fill="#F0587F"/><circle cx="-16" cy="10" r="4" fill="#48A9F0"/><circle cx="16" cy="10" r="4" fill="#48A9F0"/>']],
  ['shark']]}
};
const RU=600,FY=470;   // висота ряду кімнати й лінія підлоги
const sofaS=(x,n,c)=>{const w=n*200+70,d=dk(c,.12);return at(x,0,1,`<ellipse cx="${w/2+8}" cy="566" rx="${w/2+10}" ry="15" fill="#2b1f4a" fill-opacity=".16"/>${rc(34,520,26,46,8,'#A8703F')}${rc(w-60,520,26,46,8,'#A8703F')}${`<rect x="14" y="286" width="${w-28}" height="230" rx="52" ${sk(d,3.5)}/>`}${[...Array(n)].map((_,i)=>`<rect x="${38+i*200}" y="304" width="194" height="150" rx="36" ${sk(c,3)}/>${li2(`M${62+i*200} 318 h140 q-90 6 -148 26 q0 -20 8 -26Z`,.28)}`).join('')}${[...Array(n)].map((_,i)=>`<rect x="${34+i*200}" y="436" width="202" height="56" rx="24" ${sk(lt(c,.18),3)}/>${li2(`M${56+i*200} 444 h156 v8 h-156Z`,.35)}`).join('')}<rect x="20" y="484" width="${w-40}" height="48" rx="16" ${sk(d,3.5)}/>${sd(`M24 516 h${w-48} v6 q0 10 -10 10 h${-w+68} q-10 0 -10 -10Z`,.12)}<rect x="-10" y="366" width="56" height="166" rx="27" ${sk(c,3.5)}/><rect x="${w-46}" y="366" width="56" height="166" rx="27" ${sk(c,3.5)}/>${li2('M0 386 q4 -12 16 -12 V500 h-14Z',.25)}${sd(`M${w-4} 376 q10 6 10 18 V514 q0 14 -14 16Z`,.14)}`)};
const PROP={
ambulance:()=>({bg:`<g transform="translate(20 60)">${rc(-12,-10,304,236,16,'#FFFFFF',3.5)}<rect width="280" height="212" rx="8" fill="#8FDCF7"/><path d="M0 120 Q70 84 140 112 T280 100 V212 H0Z" fill="#94D45F"/><rect y="158" width="280" height="54" fill="#6F7690"/><path d="M0 186 H280" stroke="#F7F3E4" stroke-width="5" stroke-dasharray="26 18"/></g>`,x:160,y:176,s:`<g class="fl0">${at(0,18,.84,zD.shvyd(1))}</g>`,fg:`<g transform="translate(20 60)"><path d="M140 0 V60" stroke="#fff" stroke-width="0"/>${rc(-26,214,332,18,8,'#FFFFFF',3)}</g>`,h:[-140,-110,280,220]}),
pharmacy:()=>({bg:`<g transform="translate(20 0)">${rc(8,44,234,50,14,'#5FC08F',3.5)}${zD.crs(125,69,1.35,'#fff')}${rc(-10,360,270,206,16,'#FFF6E6',3.5)}${rc(-20,340,290,30,12,'#D9A46B',3.5)}${rc(12,392,226,150,12,'#BFE9D6',3)}${zD.crs(125,466,2.2,'#5FC08F')}</g>`,x:145,y:262,s:`${at(-82,20,.7,zD.LIK.syrop)}${at(0,24,.7,zD.LIK.maz)}${at(78,20,.7,zD.LIK.vit)}`,h:[-130,-70,260,280]}),
toy:()=>({bg:`<ellipse cx="116" cy="560" rx="96" ry="13" fill="#2b1f4a" fill-opacity=".15"/>${[44,170].map(x=>rc(x,440,20,122,8,'#C98A50',3)).join('')}${`<ellipse cx="117" cy="434" rx="108" ry="28" ${sk('#F0B878',3.5)}/>`}`,x:116,y:330,s:at(0,20,.44,zD.igr(['bear','#D9A066'],{c:3,l:0,e:null,b:1})),b:at(0,0,.36,I.shpr),h:[-100,-170,200,290]}),
baby:()=>({bg:`<ellipse cx="130" cy="566" rx="116" ry="14" fill="#2b1f4a" fill-opacity=".16"/>`,x:128,y:360,s:`${rc(-96,96,14,106,6,'#D9A46B',3)}${rc(82,96,14,106,6,'#D9A46B',3)}${at(-4,-4,1.02,`<path d="M-84 30 Q-90 -70 0 -76 Q90 -70 84 30Z" ${sk('#FFFDF6',3)}/>`)}${at(0,6,.74,zD.tP('bear','sad',0,0,1))}${at(0,2,.62,zD.pov(zD.PEL[1]))}${pa('M-112 84 H112 L96 158 Q0 178 -96 158Z','#FFB3C6',3.5)}${li2('M-104 90 H104 V98 H-102Z',.5)}<path d="${heartP(0,128,2.2)}" fill="#fff"/>${ln('M-94 206 Q0 230 94 206','#D9A46B',14)}`,b:at(0,0,.38,I.plyash),h:[-112,-90,224,310]}),
checkup:()=>({bg:`${at(52,250,.86,zD.zhyr)}`,x:150,y:316,s:`${zD.tP('fox','joy',0,0,1.12)}`,b:at(0,0,.4,I.steto),h:[-90,-90,180,330]}),
tank:()=>({bg:`<ellipse cx="124" cy="562" rx="108" ry="13" fill="#2b1f4a" fill-opacity=".15"/>${rc(18,412,212,150,14,'#D9A46B',3.5)}${rc(34,430,84,114,8,'#E9BE8C',3)}${rc(130,430,84,114,8,'#E9BE8C',3)}<rect x="22" y="236" width="204" height="176" rx="18" ${sk('#8FE0F7',3.5)}/><path d="M26 384 Q70 366 118 380 T222 376 V396 Q222 408 210 408 H38 Q26 408 26 396Z" fill="#F6DFA0"/>${ln('M60 376 Q48 340 62 312','#3FAE7C',9)}<g class="sm1">${at(110,308,.7,cen('fish'))}</g><g class="sm2">${at(164,346,.46,cen('fish'))}</g>${li2('M34 250 h22 L42 392 h-8Z',.4)}`}),
plant:()=>({bg:at(76,566,1.5,zD.vazon('#5FB9D9'))}),
shelf:()=>({bg:at(-4,150,.92,zD.polyt(['duck','cube','bear']))+at(124,566,1.5,zD.vazon('#FF9FB6'))}),
};
const doorS=(id)=>{const t=id==='teeth',c=t?'#FF9FB6':'#5FC0D8';return `${rc(34,70,212,FY-66,18,'#FFFFFF',3.5)}<rect x="52" y="90" width="176" height="${FY-90}" rx="8" fill="${t?'#FFE9C9':'#D3F2F8'}"/><path d="M52 ${FY-60} H228 V${FY} H52Z" fill="${t?'#F3C98E':'#8CCFDD'}"/><path d="M150 100 l46 0 v60 h-46Z" fill="#fff" fill-opacity=".7"/>${pa(`M228 90 L282 116 V${FY+42} L228 ${FY}Z`,c,3.5)}${pa(`M240 126 L270 140 V${FY-150} L240 ${FY-164}Z`,'#BFEFFF',3)}<circle cx="272" cy="${FY-110}" r="7" ${sk('#FFD23F',2.5)}/><g transform="translate(140 38)"><rect x="-64" y="-27" width="128" height="54" rx="27" ${sk('#fff',3.5)}/>${t?at(0,2,.36,zT.icoT({k:'round',face:'happy'})):`<g transform="scale(.72)">${tCross}</g>`}</g>`};
const room=(id,cfg,items,W,rows)=>{   // стіна, панель, підлога
  const w=W+1600;let h='';for(let r=0;r<rows;r++){const y=r*RU,c=cfg;
    h+=`<g transform="translate(0 ${y})"><rect x="-800" y="0" width="${w}" height="${FY}" fill="${c.wall}"/><g fill="${lt(c.wall,.3)}">${[...Array(Math.ceil(w/130)*3)].map((_,i)=>`<circle cx="${-800+Math.floor(i/3)*130+(i%3%2)*65}" cy="${50+i%3*96}" r="8"/>`).join('')}</g><rect x="-800" y="${FY-150}" width="${w}" height="150" fill="${c.low}"/><path d="${[...Array(Math.ceil(w/64))].map((_,i)=>`M${-800+i*64} ${FY-140} V${FY-14}`).join('')}" stroke="${dk(c.low,.1)}" stroke-width="4"/><rect x="-800" y="${FY-162}" width="${w}" height="16" fill="${lt(c.wall,.65)}"/><rect x="-800" y="${FY-18}" width="${w}" height="18" fill="${lt(c.wall,.65)}"/><rect x="-800" y="${FY}" width="${w}" height="${RU-FY}" fill="${c.fl}"/><path d="M-800 ${FY+44} H${w} M-800 ${FY+92} H${w} ${[...Array(Math.ceil(w/170))].map((_,i)=>`M${-800+i*170} ${FY} v44 M${-720+i*170} ${FY+44} v48 M${-780+i*170} ${FY+92} v50`).join('')}" stroke="${c.fg}" stroke-width="3.5" fill="none"/><rect x="-800" y="${FY}" width="${w}" height="12" fill="#2b1f4a" fill-opacity=".1"/><path d="M-800 26 ${[...Array(Math.ceil(w/300))].map(()=>'q150 46 300 0').join(' ')}" fill="none" stroke="${dk(c.wall,.3)}" stroke-width="3"/>${[...Array(Math.ceil(w/50))].map((_,i)=>{const u=(i%6+.5)/6,x=-800+i*50+25,y=26+92*u*(1-u);return `<path d="M${x-13} ${f1(y)} h26 l-13 28Z" fill="${['#FF8FB3','#FFD23F','#6CC5F0','#8FD67A','#C79BF2'][i%5]}"/>`}).join('')}${r?`<rect x="-800" y="0" width="${w}" height="14" fill="${dk(c.fg,.25)}"/><rect x="-800" y="14" width="${w}" height="8" fill="#2b1f4a" fill-opacity=".12"/>`:''}</g>`}
  return h};
const btnA=(a,v,x,y,s,html,box,n,cls='')=>({a,v,x,y,s,html,box,n,cls});
const strip=(id,cfg,build,opt)=>{   // довга кімната: гортається пальцем і стрілками
  const w=app.clientWidth||innerWidth,h=app.clientHeight||innerHeight,rows=opt?.few&&w/h>=1?1:w/h<1?3:h>=600?2:1,S=h/(rows*RU),V=w/S;
  const R=[...Array(rows)].map(()=>({x:opt?.mid?50:96,bg:'',fg:'',b:[]}));build(R,rows,V);
  let W=Math.max(...R.map(r=>r.x))+30;if(W<V){const d=(V-W)/2;R.forEach(r=>r.dx=d);W=V}
  R.forEach(r=>{const own=r.x+30+(r.dx||0);if(own<W-60&&rows>1)r.dx=(r.dx||0)+(W-own)/2*(opt?.mid?1:0)});
  app.innerHTML=`<div class="wait" data-id="${id}" data-r="${rows}"><div class="str" style="width:${f1(W*S)}px"><svg class="wbg" viewBox="0 0 ${f1(W)} ${rows*RU}" style="width:${f1(W*S)}px;height:${h}px" aria-hidden="true"><defs><clipPath id="${HIP}"><rect x="-200" y="-260" width="400" height="391"/></clipPath></defs>${ink(room(id,cfg,0,W,rows)+R.map((r,i)=>at(r.dx||0,i*RU,1,r.bg)).join(''))}</svg>${R.map((r,i)=>r.b.map(b=>{const [bx,by,bw,bh]=b.box,X=(b.x+(r.dx||0)+bx*b.s)*S,Y=(b.y+i*RU+by*b.s)*S;return `<button class="wp ${b.cls}" data-a="${b.a}" data-v="${b.v}" aria-label="${b.n}" style="left:${f1(X)}px;top:${f1(Y)}px;width:${f1(bw*b.s*S)}px;height:${f1(bh*b.s*S)}px"><svg viewBox="${bx} ${by} ${bw} ${bh}">${ink(b.html)}</svg></button>`}).join('')).join('')}</div></div>${cor('home',IC.home,'Додому','l')}<button class="crn ar rr" data-a="fw" aria-label="Далі">${AR(1)}</button><button class="crn ar ll" data-a="bw" aria-label="Назад">${AR(-1)}</button>`;
  const sc=$('.wait'),upd=()=>{if(!sc.isConnected)return;const m=sc.scrollWidth-sc.clientWidth;$('.rr').classList.toggle('off',sc.scrollLeft>m-12);$('.ll').classList.toggle('off',sc.scrollLeft<12)};
  sc.scrollLeft=SCR[id]||0;sc.addEventListener('scroll',()=>{SCR[id]=sc.scrollLeft;upd()},{passive:true});upd();
  const mv=d=>{sfx.pop();sc.scrollBy({left:d*sc.clientWidth*.72,behavior:reduced?'auto':'smooth'})};act.fw=()=>mv(1);act.bw=()=>mv(-1);
  let tm=0;const on=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(app.querySelector('.wait')){const k=sc.scrollLeft/Math.max(1,sc.scrollWidth-sc.clientWidth);go(state.v,state.arg);const z=$('.wait');if(z)z.scrollLeft=k*(z.scrollWidth-z.clientWidth)}},120)};addEventListener('resize',on);cleanup=()=>{clearTimeout(tm);removeEventListener('resize',on)}};
const SCR={};
const AR=d=>`<svg viewBox="0 0 48 48"><path d="${d>0?'M18 11 L32 24 L18 37':'M30 11 L16 24 L30 37'}" fill="none" stroke="#6A4FB8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cor=(a,ic,n,s)=>`<button class="crn ${s}" data-a="${a}" aria-label="${n}">${ic}</button>`;
let inW=false;
const enter=(b,f)=>{if(inW)return;inW=true;sfx.boing();b.classList.add('hop');G0(b);const r=b.getBoundingClientRect();iris(r.left+r.width/2,r.top+r.height/2,()=>{inW=false;f()},420)};
const G0=b=>{const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.3,12)};
const waiting=id=>{const C=WAIT[id],nm=k=>SCEN[id].find(q=>q.id===k)?.n||k;
  strip(id,C,(R,rows)=>{let si=0;C.seq.forEach((q,qi)=>{const r=R.reduce((a,b)=>b.x<a.x-(qi?0:1)?b:a,R[0]);
    if(q[0]==='door'){r.bg+=at(r.x-20,0,1,doorS(id));r.b.push(btnA('any','',r.x+118,268,1.02,zD.DOC().replace(/$/,'')+(id==='teeth'?at(62,112,.26,zT.brushT(1),-60):''),[-86,-140,190,340],'Лікар-зайчик','doc'));r.x+=300}
    else if(q[0]==='sofa'){r.bg+=sofaS(r.x,3,C.sofa[si++%4]);q.slice(1).forEach(([k,f,ic],i)=>{r.b.push(btnA('sc',k,r.x+135+i*200,332,1.04,f()+at(66,-148,1,bub(ic)),[-96,-200,214,396],nm(k)))});r.x+=q.length*200+70-200+70}
    else if(q[0]==='shark'){r.bg+=`<ellipse cx="${r.x+150}" cy="566" rx="150" ry="16" fill="#2b1f4a" fill-opacity=".16"/>`+at(r.x+150,0,1,`${rc(-140,404,280,158,40,'#BFEFFF',3.5)}<path d="M-134 440 Q-90 424 -46 440 T42 440 T134 440 V520 Q134 556 98 556 H-98 Q-134 556 -134 520Z" fill="#6CC9EE"/>`);r.b.push(btnA('sc','shapes',r.x+150,330,1,at(0,0,.36,zT.icoHead(HD.shark,{mood:'n'}))+`<path d="M-138 92 Q-100 78 -60 94 T20 94 T100 92 T138 92 V150 H-138Z" fill="#6CC9EE"/>${[-96,-30,44,104].map((x,i)=>`<circle cx="${x}" cy="${88+i%2*10}" r="${12-i%3*2}" fill="#E6FAFF" stroke="#8FD3EE" stroke-width="3"/>`).join('')}`+at(98,-150,1,bub(at(-12,-6,.56,cen('star'))+`<path d="${heartP(16,14,2)}" fill="#FF7FB0" stroke="#B5405C" stroke-width="2.5"/>`)),[-146,-206,300,360],nm('shapes')));r.x+=330}
    else{const P=PROP[q[1]](),w=q[2];r.bg+=at(r.x-10,0,1,P.bg);if(P.s)r.b.push(btnA('sc',q[1],r.x-10+P.x,P.y,1,P.s+(P.b?at(P.h[0]+P.h[2]-40,P.h[1]-22,.92,bub(P.b)):''),[P.h[0],P.h[1]-(P.b?70:0),P.h[2]+(P.b?16:0),P.h[3]+(P.b?70:0)],nm(q[1])));if(P.fg)r.bg+='';r.x+=w}})});
  act.sc=b=>enter(b,()=>go(id,b.dataset.v));act.any=b=>{const k=pick(SCEN[id]).id;enter(b,()=>go(id,k))};
};
/* інші ігри: та сама довга кімната, сценарії — картини на стіні */
const HALL={party:{wall:'#F3C9E6',low:'#D9A2D6',fl:'#F1D3A0',fg:'#E0B97C',fr:'#FFB648',host:()=>`${zD.tP('bear','joy',0,0,1.12,partyHat('#4CC9F0','#FFD23F'))}`},
 aqua:{wall:'#8FDCF2',low:'#4FB3DB',fl:'#F6DFA0',fg:'#E3C274',fr:'#2F9BC9',host:()=>at(0,90,2.4,cen('octopus'))},
 cars:{wall:'#FFD6A8',low:'#F0A45E',fl:'#C9CEDD',fg:'#AEB6CB',fr:'#3F7FC9',host:()=>at(0,90,2.6,cen('police'))},
 school:{wall:'#D5E9A8',low:'#A5CF72',fl:'#E9BE8C',fg:'#CF9F68',fr:'#B9814A',host:()=>at(0,90,2.6,cen('teacher'))}};
['letters','numbers','sort'].forEach(k=>HALL[k]=HALL.school);
const hall=(id,L,f,back)=>{const C=HALL[id];strip(id,C,(R,rows,V)=>{L.forEach((z,i)=>{
    if(!i){const r=R[0];r.bg+=`<ellipse cx="${r.x+96}" cy="556" rx="90" ry="14" fill="#2b1f4a" fill-opacity=".16"/>`;r.b.push(btnA('any','',r.x+96,340,1.08,C.host(),[-92,-140,184,345],'Обери за мене','doc'));r.x+=210}
    const r=R.reduce((a,b)=>b.x<a.x?b:a,R[0]),big=L.length<4?(rows>1?1.2:Math.max(.66,Math.min(1.2,(V-300)/750))):1,w=250*big,cx=r.x+w/2,cy=250;
    r.bg+=ln(`M${cx-60} ${cy-112*big} L${cx} ${cy-150*big} L${cx+60} ${cy-112*big}`,'#9A7B5A',4)+`<circle cx="${cx}" cy="${cy-152*big}" r="6" fill="#7A5B3A"/>`+(at(cx,i%2?540:556,i%2?.72:.62,`<ellipse cx="4" cy="44" rx="46" ry="8" fill="#2b1f4a" fill-opacity=".16"/>`+cen(['cube','ball','pyramid','car','duck','bear'][i%6])));
    r.b.push(btnA('sc',z.id,cx,cy,big,`${cast('<rect x="-112" y="-112" width="224" height="224" rx="30"/>',6,12,.18)}<rect x="-112" y="-112" width="224" height="224" rx="30" ${sk(C.fr,4)}/><rect x="-96" y="-96" width="192" height="192" rx="18" fill="${z.c}"/>${li2('M-96 -78 Q-96 -96 -78 -96 H40 L-96 40Z',.16)}<svg x="-92" y="-92" width="184" height="184" viewBox="0 0 200 200">${(typeof z.svg==='function'?z.svg():z.svg).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`,[-120,-120,240,250],z.n));r.x+=w})},{mid:1,few:L.length<4});
  act.sc=b=>enter(b,()=>f(b.dataset.v));act.any=b=>{const z=pick(L);enter(b,()=>f(z.id))};if(back)act.home=()=>{sfx.pop();go(back)}};
Object.keys(SCEN).forEach(id=>{const run=VIEWS[id];VIEWS[id]=a=>{if(a!=null&&SCEN[id].some(z=>z.id===a))return run(a);state.arg=undefined;app.dataset.v='wait';if(WAIT[id])return waiting(id);hall(id,SCEN[id],k=>go(id,k),['letters','numbers','sort'].includes(id)?'school':null)}});
VIEWS.school=()=>{app.dataset.v='wait';hall('school',['letters','numbers','sort'].map(id=>({id,...GAMES[id]})),k=>go(k))};
VIEWS.cat=()=>go('home');

/* ================= «ЗУБКИ»: великий пацієнт, велика щітка-каченя, слоник-душ ================= */
const duckB=()=>`<g transform="rotate(24)">${cast('<path d="M-92 -66 H-20 V66 H-92Z M-80 60 H-34 V140 H-80Z M-120 130 H6 V360 H-120Z"/>',12,20,.18)}
  ${rc(-76,54,36,96,12,'#8E6BD9',4)}${li2('M-68 62 h8 v80 h-8Z',.4)}
  ${[-52,-30,-8,14,36].map((y,i)=>`<rect x="-34" y="${y-2}" width="46" height="21" rx="7" ${sk(i%2?'#FFFFFF':'#8FE3C8',3)}/>`).join('')}
  <path d="M-96 -44 Q-96 -72 -66 -72 Q-32 -72 -32 -44 V46 Q-32 72 -64 72 Q-96 72 -96 46Z" ${sk('#FFC93D',4)}/>${li2('M-86 -40 Q-86 -60 -68 -61 Q-76 -40 -74 40 h-12Z',.5)}
  <path d="M8 -54 Q34 -66 36 -42 Q54 -34 40 -16 Q56 -4 40 12 Q52 30 34 38 Q26 60 6 50Z" ${sk('#FF7FB0',4)}/><path d="M18 -44 Q28 -44 28 -32 M22 -10 Q32 -6 28 6" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" stroke-opacity=".8"/>
  ${pa('M-118 236 Q-160 250 -150 300 Q-128 300 -112 284Z','#FFB52E',4)}${pa('M2 236 Q44 250 34 300 Q12 300 -4 284Z','#FFB52E',4)}
  <path d="M-116 190 Q-116 134 -58 134 Q0 134 0 190 V318 Q0 372 -58 372 Q-116 372 -116 318Z" ${sk('#FFC93D',4)}/><path d="M-94 270 Q-94 236 -58 236 Q-22 236 -22 270 V320 Q-22 356 -58 356 Q-94 356 -94 320Z" fill="#FFF0B8"/>${li2('M-104 196 Q-104 152 -74 148 Q-88 180 -90 250 h-14Z',.55)}${sd('M-14 150 Q0 164 0 190 V318 Q0 372 -58 372 Q-24 350 -18 300Z',.12)}
  <path d="M-70 136 Q-76 108 -54 114 Q-46 96 -38 118 Q-24 116 -34 138Z" ${sk('#FFB52E',3.5)}/>${E(-80,190,3)}${E(-36,190,3)}<path d="M-78 212 Q-58 200 -38 212 Q-40 234 -58 234 Q-76 234 -78 212Z" ${sk('#FF8A2B',3.5)}/><path d="M-76 216 Q-58 224 -40 216" stroke="#B85A10" stroke-width="3" fill="none"/>${C(-98,212,8)}${C(-18,212,8)}
  <circle cx="-58" cy="292" r="15" ${sk('#8E6BD9',3.5)}/>${li2('M-66 286 q4 -7 12 -6 q-6 4 -7 10Z',.6)}</g>`;
const eleph=()=>`<g class="drops" fill="#7AD3FF" stroke="#3A9AD0" stroke-width="2.5">${[[-34,-8],[-8,10],[20,-4],[-20,34],[10,42],[40,28]].map(([x,y])=>`<path d="M${x} ${y-15} Q${x+14} ${y+6} ${x} ${y+13} Q${x-14} ${y+6} ${x} ${y-15}Z"/>`).join('')}</g>
  ${cast('<circle cx="196" cy="40" r="104"/>',10,20,.16)}
  ${pa('M112 156 Q100 236 196 238 Q292 236 280 156Z','#7FB2E8',4)}${li2('M130 176 Q132 214 168 224 Q148 196 150 172Z',.4)}
  <path d="M138 40 Q70 60 52 -10 Q44 -50 4 -44" fill="none" stroke="#4C7DB8" stroke-width="54" stroke-linecap="round"/><path d="M138 40 Q70 60 52 -10 Q44 -50 4 -44" fill="none" stroke="#8FC0F2" stroke-width="46" stroke-linecap="round"/><path d="M78 4 l22 -12 M68 -22 l22 -8 M94 24 l14 -18" stroke="#6A9DD6" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-40" rx="15" ry="26" transform="rotate(20 0 -40)" ${sk('#FFB9CC',4)}/>
  ${pa('M270 -30 Q350 -80 366 0 Q372 90 290 96Z','#8FC0F2',4)}${pa('M284 -10 Q332 -40 340 10 Q340 66 290 72Z','#FFB9CC',2.5)}
  <circle cx="196" cy="34" r="104" ${sk('#8FC0F2',4)}/>${li2('M110 6 Q124 -50 186 -58 Q142 -26 134 30 Q112 40 110 6Z',.4)}${sd('M286 -18 Q314 60 252 122 Q214 146 160 132 Q250 110 286 -18Z',.1)}
  ${E(166,14,3.6)}${E(232,14,3.6)}${C(140,54,11)}${C(260,54,11)}<path d="M176 72 Q200 92 226 72" stroke="#3E5F8C" stroke-width="6" stroke-linecap="round" fill="none"/>`;
const sink=()=>`<ellipse cx="8" cy="66" rx="300" ry="34" fill="#2b1f4a" fill-opacity=".13"/><path d="M-268 -10 Q-250 92 -110 96 H110 Q250 92 268 -10Z" ${sk('#F2F7FB',4)}/>${sd('M200 -6 H268 Q250 92 110 96 H20 Q180 80 200 -6Z',.08)}<ellipse cy="-12" rx="272" ry="54" ${sk('#FFFFFF',4)}/><ellipse cy="-6" rx="230" ry="38" fill="#CFE6F2"/><path d="M-230 -8 Q-200 -44 0 -44 Q200 -44 230 -8 Q190 -30 0 -30 Q-190 -30 -230 -8Z" fill="#2b1f4a" fill-opacity=".12"/><ellipse cy="10" rx="34" ry="8" fill="#7E9CB5"/>
  <path d="M176 -28 V-60 Q176 -102 122 -102 Q80 -102 80 -66" fill="none" stroke="#7B92AC" stroke-width="40" stroke-linecap="round"/><path d="M176 -28 V-60 Q176 -102 122 -102 Q80 -102 80 -66" fill="none" stroke="#C9D8E6" stroke-width="32" stroke-linecap="round"/><path d="M168 -30 V-60 Q168 -94 122 -94" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-opacity=".8"/>${rc(140,-34,72,20,9,'#A9BDD1',3.5)}<circle cx="212" cy="-40" r="17" ${sk('#F0585A',3.5)}/>`;
const stil=p=>{const y=p?730:560;return `<rect x="-3000" y="${y+70}" width="7200" height="60" fill="#FFE3A3"/><rect x="-3000" y="${y+70}" width="7200" height="10" fill="#FFF3CF"/><rect x="-3000" y="${y+124}" width="7200" height="900" fill="#F1C878"/><rect x="-3000" y="${y+124}" width="7200" height="14" fill="#2b1f4a" fill-opacity=".1"/>${p?[-3,-2,-1,0,1,2,3].map(i=>`${rc(262+i*290,y+170,274,560,18,'#F7DDA0',4)}${li2(`M${276+i*290} ${y+184} h240 v10 h-240Z`,.5)}<circle cx="${i%2?500+i*290:298+i*290}" cy="${y+330}" r="13" ${sk('#8E6BD9',3.5)}/>`).join(''):''}`};
const bathBG=p=>{const y=p?730:560;return full('#A6DEF5')+`<g fill="#BDE8FA">${[...Array(80)].map((_,i)=>`<path transform="translate(${-900+(i%20)*150+(Math.floor(i/20)%2)*75} ${-120+Math.floor(i/20)*190})" d="M0 -22 Q22 8 0 20 Q-22 8 0 -22Z"/>`).join('')}</g><rect x="-3000" y="${y-60}" width="7200" height="16" fill="#E9F8FE"/><rect x="-3000" y="${y-44}" width="7200" height="400" fill="#7FD6CC"/><path d="${[...Array(50)].map((_,i)=>`M${-1500+i*90} ${y-44} v400`).join('')}" stroke="#69C4B9" stroke-width="4"/>`
  +at(p?400:-200,p?-190:120,1,`${rc(-90,-70,190,150,16,'#FFFFFF',4)}<rect x="-80" y="-60" width="170" height="130" rx="10" fill="#DDF5FD"/>${at(5,4,.86,zT.icoT({k:'round',face:'happy'}))}`)
  +(p?'':at(1130,130,1,`${rc(-80,40,330,18,6,'#D9A46B',4)}${pa('M-60 40 V-20 Q-60 -40 -44 -40 V-58 H-20 V-40 Q-4 -40 -4 -20 V40Z','#C79BF2',4)}${rc(-52,-10,40,28,6,'#fff',3)}${pa('M20 40 L14 -36 H72 L66 40Z','#FFC861',4)}${pa('M30 -36 L24 -92 M48 -36 L52 -100 M60 -36 L70 -88','#FF7FB0',9)}${pa('M100 40 Q86 -34 130 -36 Q174 -34 160 40Z','#8FD67A',4)}${E(118,0,1.8)}${E(142,0,1.8)}`))
  +(p?'':at(-420,330,1,`${rc(-90,-40,220,20,6,'#D9A46B',4)}${at(20,-84,.8,cen('duck'))}`))
  +(p?'':at(1420,330,1,zD.vazon('#FF9FB6')))
  +stil(p)};
const BATH=[['bear','#FF9FB6','#5B7FD9'],['cat','#FFE07A','#F0585A'],['dog','#BDEBE4','#F0585A'],['monkey','#FFD0DD','#5B7FD9']];let bathN=0;
const bigTeeth=()=>{const [hk,sh,tie]=BATH[bathN++%BATH.length],H=HD[hk],G=mk('teeth'),S={st:0,d:null,f:null};
  const gc=['#FF6FB0','#8FCB3E','#FF9F2E','#8E6BD9','#F0585A'],GP=[0,2,5,7,3];
  const build=p=>{G.clear();const hx=p?400:600,hy=p?345:300,s=p?.93:.84,cy=p?800:676,done=S.st===2;
    const n=zT.patient(G,H,hx,hy,{s,bib:false,mood:S.st?'h':'s'}),N=n.t.length;S.d??=Array(N).fill(1);S.f??=Array(N).fill(1);
    G.lock(G.add(`${pa('M-520 700 Q-420 330 -224 296 Q-120 350 0 350 Q120 350 224 296 Q420 330 520 700 V2400 H-520Z',sh,4)}${pa('M-150 326 L0 372 L-72 452 L-214 306Z M150 326 L0 372 L72 452 L214 306Z',lt(sh,.5),4)}${pa('M-30 376 H30 L20 412 H-20Z M-20 412 H20 L46 700 H-46Z',tie,4)}`).put(hx,hy,s)).el.style.pointerEvents='none';
    G.lock(G.add(stil(p)).put(0,0)).el.style.pointerEvents='none';
    G.lock(G.add(sink()).put(hx,cy+20,p?1.05:.95)).el.style.pointerEvents='none';
    const up=i=>S.st===0?zT.brushed(n.t[i],S.d[i]):S.st===1?zT.rinsed(n.t[i],S.f[i]):zT.rinsed(n.t[i],0);n.t.forEach((_,i)=>up(i));
    const A=n.t.map((_,i)=>n.at(i));
    if(S.st===0){
      const gs=GP.map((t,j)=>{if(!(S.d[t]>0))return null;const a=A[t],g=G.add(`<g class="grm">${germ(gc[j])}</g>`).put(a.x+(j%2?34:-30)*s,a.y+(t<4?-44:44)*s,1.45*s);zT.deco(g);return[t,g]}).filter(Boolean);
      const smell=[[0,0,1],[74,-34,.7],[100,34,.55],[44,56,.6]].map(([x,y,k],i)=>zT.deco(G.add(`<g class="fl${i%2+1}">${pa('M-52 10 Q-70 -26 -34 -34 Q-24 -62 8 -52 Q44 -58 48 -24 Q76 -6 52 20 Q36 48 0 38 Q-38 46 -52 10Z','#A9CF6A',3)}${li2('M-38 -4 Q-36 -24 -18 -24 Q-10 -40 4 -40 Q-6 -24 -14 -10Z',.35)}</g>`).put(hx+(p?210:372*s/.9)+x*(p?.8:1),hy+(p?395:120*s)+y,k*(p?.72:1))));
      const br=G.add(duckB()).put(...(p?[205,700]:[232,200]),p?.74:.9);
      zT.rub(G,br,A,S.d,{need:190,upd:up,t:n.t,each:i=>{sfx.snap();G.star(A[i].x,A[i].y,8);gs.filter(q=>q[0]===i&&!q[2]).forEach(q=>{q[2]=1;sfx.boing();const g=q[1];g.fly({x:g.x+(g.x<hx?-760:760),y:g.y-280,r:620,s:.5},850,()=>g.del())});const m=smell[Math.floor(S.d.filter(v=>v<=0).length/2)-1];m&&!m.gone&&m.fly({s:.02,y:m.y-80},400,()=>m.del())},fin:()=>{n.mood('h');n.play('yes');G.next(nx,900)}});
    }else if(S.st===1){
      const e=G.add(eleph()).put(...(p?[520,760]:[930,470]),p?.62:.78);
      zT.rub(G,e,A,S.f,{need:150,f:1100,upd:up,t:n.t,each:i=>{tone(700+i*55,.18,'triangle',.13);G.star(A[i].x,A[i].y,6)},fin:()=>{n.mood('h');n.play('yes');G.next(nx,900)}});
    }else{n.mood('h');A.forEach((a,i)=>G.later(()=>{n.t[i].play('yes');tone(523+i*70,.16,'triangle',.12);G.star(a.x,a.y,8)},250+i*120));zT.puff(G,hx,hy-60,'heart',9,{d:300});G.win('Зубки чистенькі та здорові!',1300)}};
  const Q=['Почисти зубки щіточкою!','Змий піну водичкою!',''],nx=()=>{S.st++;build(G.p);sfx.ding();Q[S.st]&&G.ask(Q[S.st])};
  G.scene(bathBG,build);G.later(()=>G.ask(Q[0]),350)};
SCEN.teeth.find(z=>z.id==='base').run=bigTeeth;
