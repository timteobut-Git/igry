/* Машинки: автомийка, рятувальники, ремонт, світлофор, гараж, вантажівка, доріжка */
const veh=(h,o=.22)=>`<ellipse class="k" cx="4" cy="46" rx="86" ry="9" fill="#2b1f4a" fill-opacity="${o}" stroke="none"/><g transform="translate(-80 -50)" ${stk(3.4)}>${h}</g>`;
const field=(w,h=w,x=0,y=0)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`;
const yep=()=>say(pick(['Так!','Молодець!','Правильно!','Супер!','Чудово!']));
const honk=()=>{tone(392,.16,'square',.05);tone(494,.22,'square',.05,.18)};
const siren=()=>[0,1,2,3].forEach(i=>tone(i%2?560:720,.24,'triangle',.09,i*.25));
const carOf=(t,c)=>veh(CARS[t].s(c));
/* містечко: небо, пагорби, будиночки; by — де стоять будинки */
const HC=[['#F9BFCF','#C8553D','#8D5B3A'],['#8FCBD2','#3F719A','#27476B'],['#FFE0A3','#B9583C','#3F7F6B'],['#C9B8EE','#6A4FA3','#8D5B3A'],['#BFE3A8','#C8553D','#6A4FA3']];
const town=(u,by,k=1)=>{let h=skyG(u,'#5DB9EE','#C4EAFB',by)+cloud(170,by-330,.8)+cloud(640,by-390,1)+cloud(1060,by-300,.75)+cloud(-260,by-380,.9)+cloud(1460,by-370,.9)
  +`<path d="M-3000 ${by-90} H-600 Q-380 ${by-230} -60 ${by-150} Q160 ${by-250} 440 ${by-160} Q700 ${by-270} 960 ${by-150} Q1220 ${by-250} 1500 ${by-140} L4200 ${by-120} V${by+20} H-3000Z" fill="#8FC9B4"/><path d="M-3000 ${by-50} H-500 Q-200 ${by-140} 120 ${by-70} Q460 ${by-150} 800 ${by-70} Q1140 ${by-150} 1500 ${by-60} H4200 V${by+20} H-3000Z" fill="#9AD071"/>`;
  for(let i=-3;i<8;i++){const [a,b,c]=HC[(i+10)%5],x=i*250*k+20,w=170*k,t=(i&1?150:175)*k;
    h+=crown([[x+w+38*k,by-70*k,30*k],[x+w+58*k,by-44*k,24*k],[x+w+20*k,by-42*k,23*k]],i&1?'#4CAF50':'#6BBF45').replace(/^/,trunk(`M${x+w+32*k} ${by} V${by-50*k} H${x+w+44*k} V${by}Z`,''))
      +wall(x,by-t,w,t,a)+roof(x-16*k,x+w+16*k,by-t+6,by-t-72*k,b)+pane(x+18*k,by-t+38*k,42*k,40*k)+door(x+w-68*k,by-88*k,46*k,88*k,c)}
  return h+`<rect x="-3000" y="${by}" width="7200" height="4000" fill="#8BCF52"/><rect x="-3000" y="${by}" width="7200" height="13" fill="#2b4a10" fill-opacity=".16"/>`};
const grassB=(y0,y1,n=40)=>blades([...Array(n)].map((_,i)=>[-560+i*61,y0+((i*37)%100)/100*(y1-y0)]),'#63AE33');
const asphalt=(y,h,dash=1)=>`<rect x="-3000" y="${y-16}" width="7200" height="${h+32}" fill="#D9D3C7"/><rect x="-3000" y="${y+h+8}" width="7200" height="10" fill="#2b1f4a" fill-opacity=".18"/><path d="${[...Array(46)].map((_,i)=>`M${-700+i*58} ${y-16} v14 M${-700+i*58} ${y+h+2} v14`).join(' ')}" stroke="#B0A898" stroke-width="3"/><rect x="-3000" y="${y}" width="7200" height="${h}" fill="#717A8C"/><rect x="-3000" y="${y}" width="7200" height="14" fill="#2b1f4a" fill-opacity=".16"/><g fill="#838C9E">${[...Array(60)].map((_,i)=>`<ellipse cx="${-650+i*41}" cy="${f1(y+24+((i*53)%97)/97*(h-40))}" rx="${5+i%3*2}" ry="2.5"/>`).join('')}</g>${dash?`<path d="M-700 ${y+h/2} H2000" stroke="#fff" stroke-width="9" stroke-dasharray="54 44" stroke-linecap="round" stroke-opacity=".85"/>`:''}`;
const lamp=(x,y,c='#5AA9FF')=>`<rect x="${x-9}" y="${y-8}" width="18" height="11" rx="4.5" fill="${c}"/>`;
/* спеціальні машини, та сама сітка 160×100, дивляться ліворуч */
const SPEC={
fire:{n:'Пожежна машина!',s:`<path d="M52 20 H152 M52 9 H152" stroke-width="6" fill="none"/><path d="M52 20 H152 M52 9 H152 M66 9 V20 M84 9 V20 M102 9 V20 M120 9 V20 M138 9 V20" stroke="#E9EEF4" stroke-width="3.6" fill="none"/><rect x="52" y="26" width="102" height="52" rx="5" fill="#E8394A"/><path d="M6 78 V52 Q6 47 12 45 L18 28 Q20 22 28 22 H56 V78Z" fill="#E8394A"/><path d="M19 45 L25 30 H48 V45Z" fill="${WIN}"/><rect x="62" y="34" width="26" height="24" rx="3" fill="#C9D3E0"/><path d="M62 41 H88 M62 48 H88" stroke-width="1.8"/><circle cx="106" cy="46" r="11" fill="#FFD23F"/><circle cx="106" cy="46" r="4.5" fill="#E8394A"/><rect x="124" y="34" width="24" height="24" rx="3" fill="#C9D3E0"/><path d="M124 41 H148 M124 48 H148" stroke-width="1.8"/><rect x="6" y="62" width="148" height="7" fill="#fff" stroke="none"/><circle cx="13" cy="57" r="4.5" fill="#FFF3B0"/>${lamp(36,17)}${HL('M23 42 L28 32 H34 L29 42Z',.6)}${SH('M6 69 H154 V78 H6Z',.16)}${wheel(34,81,14,'#C9D3E0')}${wheel(100,81,14,'#C9D3E0')}${wheel(132,81,14,'#C9D3E0')}`},
amb:{n:'Швидка допомога!',s:`<path d="M8 76 V54 L22 26 Q26 14 38 14 H142 Q152 14 152 25 V76 Q152 82 146 82 H14 Q8 82 8 76Z" fill="#FDFDFB"/><path d="M22 50 L32 28 Q34 23 39 23 H56 V50Z" fill="${WIN}"/><rect x="8" y="57" width="144" height="8" fill="#E8394A" stroke="none"/><rect x="88" y="22" width="44" height="32" rx="6" fill="#E9F3FA"/><path d="M105 26 h10 v7 h7 v10 h-7 v7 h-10 v-7 h-7 v-10 h7Z" fill="#E8394A"/><path d="M66 20 V80 M70 50 h8" stroke-width="2" fill="none"/><circle cx="16" cy="71" r="4" fill="#FFF3B0"/>${lamp(60,11)}${HL('M27 47 L35 27 H41 L34 47Z',.6)}${SH('M8 68 H152 V76 Q152 82 146 82 H14 Q8 82 8 76Z',.12)}${wheel(40,82,14,'#C9D3E0')}${wheel(120,82,14,'#C9D3E0')}`},
police:{n:'Поліція!',s:`<path d="M8 74 V56 Q8 46 22 44 L42 42 L56 21 Q60 15 68 15 H104 Q112 15 117 22 L132 42 Q152 44 154 58 V74 Q154 80 148 80 H14 Q8 80 8 74Z" fill="#2F6FD0"/><path d="M46 80 V46 H124 V80Z" fill="#fff"/><path d="M52 42 L63 26 Q65 23 70 23 H82 V42Z M90 23 H102 Q107 23 110 27 L121 42 H90Z" fill="${WIN}"/><g transform="translate(66 45) scale(.32)"><path d="${STAR}" fill="#FFD23F" stroke-width="5"/></g>${L('M86 44 V74 M94 52 h9')}<ellipse cx="14" cy="57" rx="5" ry="6" fill="#FFF3B0"/>${lamp(80,11,'#FF5A6A')}${lamp(95,11)}${HL('M58 40 L66 28 H72 L64 40Z',.6)}${SH('M8 67 H154 V74 Q154 80 148 80 H14 Q8 80 8 74Z',.14)}${wheel(42,80,15,'#C9D3E0')}${wheel(118,80,15,'#C9D3E0')}`},
tow:{n:'Евакуатор!',s:`<path d="M54 62 H156 V74 H54Z" fill="#8C96A8"/><path d="M60 62 L156 62 V56 H66Z" fill="#B9C3D3"/><path d="M58 60 V30 L96 60" stroke-width="8" fill="none"/><path d="M58 60 V30 L96 60" stroke="#F2A516" stroke-width="5" fill="none"/><path d="M6 78 V52 Q6 47 12 45 L18 26 Q20 20 28 20 H54 V78Z" fill="#FFB92E"/><path d="M19 45 L25 29 H46 V45Z" fill="${WIN}"/><path d="M54 74 H156 V80 H54Z" fill="#5B6472"/><path d="M58 74 h14 l-6 6 h-14Z M86 74 h14 l-6 6 h-14Z M114 74 h14 l-6 6 h-14Z M142 74 h14 v3 l-3 3 h-17Z" fill="#FFD23F" stroke="none"/><circle cx="13" cy="58" r="4.5" fill="#FFF3B0"/>${lamp(36,15,'#FF9F1C')}${HL('M23 42 L28 31 H34 L29 42Z',.6)}${SH('M6 66 H54 V78 H6Z',.12)}${wheel(34,81,14,'#C9D3E0')}${wheel(112,81,14,'#C9D3E0')}${wheel(140,81,14,'#C9D3E0')}`}
};
const puff='<g class="smoke"><circle cx="0" cy="0" r="16" fill="#D8DCE4"/><circle cx="12" cy="-8" r="13" fill="#E9ECF1"/><circle cx="-12" cy="-6" r="12" fill="#E9ECF1"/></g>';
const drop=(x,y,k=1)=>`<path d="M${x} ${y-14*k} Q${x+13*k} ${y+6*k} ${x} ${y+12*k} Q${x-13*k} ${y+6*k} ${x} ${y-14*k}Z"/>`;
const DROPS=`<g class="drops" fill="#7AD3FF" ${stk(3).replace(D,'#3A9AD0')}>${[[-40,16],[-14,34],[14,18],[40,36],[0,62]].map(a=>drop(...a)).join('')}</g>`;
const SHOWER=`${DROPS}<g ${stk(6)}><path d="M20 -34 Q60 -70 120 -66 L230 -62 V-30 L124 -34 Q80 -36 50 -8Z" fill="#AFC0D4"/><path d="M-58 0 Q-50 -52 0 -54 Q50 -52 58 0Z" fill="#D7E3EF"/><rect x="-64" y="-8" width="128" height="17" rx="8" fill="#8499B5"/></g>${lit('M-42 -10 Q-36 -42 -8 -46 Q-26 -36 -30 -10Z',.7)}`;
const go1=(n,x=-1100,ms=1700,cb)=>{G0(n);n.fly({x},ms,cb)};
const G0=n=>n.el.classList.add('go');

/* ---- Автомийка ---- */
const MUD='M-13 -3 Q-19 -8 -14 -11 Q-9 -13 -7 -8 Q-3 -9 -2 -14 Q1 -19 4 -14 Q4 -8 8 -8 Q14 -13 16 -8 Q17 -4 12 -1 Q13 4 17 7 Q18 12 13 11 Q8 7 5 9 Q5 15 1 17 Q-4 16 -3 10 Q-8 8 -12 10 Q-17 9 -14 5 Q-10 2 -13 -3Z';
const mud=`<path d="${MUD}" fill="#7A5133" stroke="#5C3B23" stroke-width=".9"/><path d="M-9 -3 Q-6 -6 -1 -5 Q4 -7 8 -4 Q3 -2 -1 -2 Q-6 0 -9 -3Z" fill="#A67B55"/><path d="M-8 5 Q0 9 9 4 Q6 8 1 8 Q-5 8 -8 5Z" fill="#5C3B23" fill-opacity=".5"/><circle cx="19" cy="-1" r="2.2" fill="#7A5133"/><circle cx="-18" cy="0" r="1.8" fill="#7A5133"/>`;
const foam=`${[[-11,-5,8],[0,-10,9],[11,-4,8],[-7,6,8.5],[6,7,9],[0,-1,9]].map(([x,y,r])=>`<g class="bb"><circle cx="${x}" cy="${y}" r="${r}" fill="#F6FCFF" stroke="#A9CFE4" stroke-width=".9"/><ellipse cx="${x-r*.35}" cy="${y-r*.4}" rx="${f1(r*.26)}" ry="${f1(r*.16)}" fill="#fff"/><path d="M${f1(x-r*.7)} ${f1(y+r*.35)} Q${x} ${f1(y+r*1.05)} ${f1(x+r*.75)} ${f1(y+r*.25)} Q${x} ${f1(y+r*.7)} ${f1(x-r*.7)} ${f1(y+r*.35)}Z" fill="#8FBEDB" fill-opacity=".45"/></g>`).join('')}`;
const SPONGE=`${cast('<rect x="-74" y="-46" width="148" height="92" rx="24"/>',6,12,.22)}<g ${stk(5)}><rect x="-74" y="-46" width="148" height="92" rx="24" fill="#FFD23F"/></g>${shd('M-70 14 Q0 30 70 14 V24 Q70 42 50 42 H-50 Q-70 42 -70 24Z',.12)}${[[-46,-18,9],[-14,6,7],[20,-20,10],[48,8,8],[-40,20,6],[6,28,6],[52,-26,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r*.75)}" fill="#D99E17"/>`).join('')}${[[-60,40,17],[-30,50,20],[4,46,18],[36,52,20],[62,40,15]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#F6FCFF" stroke="#A9CFE4" stroke-width="2.5"/>`).join('')}`;
const STK=[`<path d="${starP(0,0,46)}" fill="#FFD23F" ${stk(4)}/>${E(-9,-2,1.1)}${E(9,-2,1.1)}${L('M-7 10 Q0 16 7 10',2.5)}`,`<path d="${heartP(0,4,3.8)}" fill="#FF6B9A" ${stk(4)}/>${shine(-16,-14,9,6,-30)}`,`<g ${stk(3)}>${[0,72,144,216,288].map(a=>`<circle cx="${f1(24*Math.sin(a*Math.PI/180))}" cy="${f1(-24*Math.cos(a*Math.PI/180))}" r="17" fill="#C77DFF"/>`).join('')}<circle r="14" fill="#FFD23F"/></g>`];
const washBg=p=>{const fy=p?760:600;return full('#A6DDF0')+`<g fill="#BDE8F6">${[...Array(120)].map((_,i)=>`<rect x="${-640+(i%20)*125}" y="${-330+Math.floor(i/20)*125+(p?0:-60)}" width="113" height="113" rx="10"/>`).join('')}</g><path d="M-900 -900 H620 L120 ${fy} H-900Z" fill="#fff" fill-opacity=".13"/><rect x="-3000" y="${fy-120}" width="7200" height="46" fill="#3FA9D6"/><rect x="-3000" y="${fy-74}" width="7200" height="10" fill="#2b1f4a" fill-opacity=".12"/><path d="${[...Array(40)].map((_,i)=>`M${-640+i*64} ${fy-97} q16 -16 32 0 t32 0`).join(' ')}" fill="none" stroke="#fff" stroke-width="6" stroke-opacity=".8"/>`
  +floor(p?400:600,fy,'#8FB8C9','#6F9BAF')+[p?20:40,p?780:1160].map((x,j)=>{const t=p?-330:-60;return cast(`<rect x="${x-52}" y="${t}" width="104" height="${fy+40-t}" rx="40"/>`,j?-12:14,8,.18)+`<rect x="${x-14}" y="${t-40}" width="28" height="${fy+100-t}" fill="#8499B5"/>${[...Array(Math.round((fy-t)/46))].map((_,i)=>`<path d="M${x-52} ${t+12+i*46} q13 -14 26 0 t26 0 t26 0 t26 0 v36 q-13 14 -26 0 t-26 0 t-26 0 t-26 0Z" fill="${['#FF6B9A','#FFD23F','#4C9FE8'][i%3]}" stroke="${dk(['#FF6B9A','#FFD23F','#4C9FE8'][i%3],.25)}" stroke-width="3"/><path d="M${x-36} ${t+18+i*46} v24 M${x-12} ${t+18+i*46} v24 M${x+14} ${t+18+i*46} v24 M${x+38} ${t+18+i*46} v24" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>`).join('')}`}).join('')
  +`<ellipse cx="${p?400:600}" cy="${fy+62}" rx="${p?330:400}" ry="26" fill="#C9ECF8" fill-opacity=".6"/>`};
more('cars',{id:'wash',n:'Автомийка',c:'#9FE0F2',svg:()=>tile(tg(100,112,1.15,carOf(0,'#FFC21A'))+tg(66,96,1.5,foam)+tg(112,72,1.3,foam)+tg(150,112,1.3,foam)+tg(96,34,.62,SHOWER)),run:()=>{
  const G=mk('cars'),ty=pick([0,1,2,3]),col=pick(ROADC).v,PT=[[-58,14],[-31,20],[-5,9],[18,21],[42,10],[62,18],[7,-13]],S={step:0,m:PT.map(()=>1),f:PT.map(()=>0),st:[null,null,null]};
  const ASK=['Помий машинку губкою!','Змий піну водичкою!','Прикрась машинку!','Натисни на машинку!'];
  const next=()=>{S.step++;build(G.p);sfx.ding();G.ask(ASK[S.step])};
  const build=p=>{
    G.clear();const cx=p?400:600,cy=p?560:405,k=p?4:4.3;
    const c=G.add(carOf(ty,col)+PT.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*47}) scale(${1+i%3*.14})"><g class="m${i}">${mud}</g><g class="f${i}">${foam}</g></g>`).join('')+'<g class="stk"></g>').put(cx,cy,k);
    const upd=()=>PT.forEach((_,i)=>{c.el.querySelector('.m'+i).style.display=S.m[i]>0?'':'none';const b=c.el.querySelectorAll(`.f${i} .bb`),m=Math.ceil(S.f[i]*b.length-.01);b.forEach((e,j)=>e.style.display=j<m?'':'none')});upd();   // видно, скільки зроблено: бульки по одній, бруд — цілий, доки не домито
    const stick=()=>c.el.querySelector('.stk').innerHTML=S.st.map((q,i)=>q?`<g transform="translate(${q[0]} ${q[1]}) scale(.32)">${ink(STK[i])}</g>`:'').join('');stick();
    const W=i=>[cx+PT[i][0]*k,cy+PT[i][1]*k],R=(q,i)=>{const [x,y]=W(i);return Math.hypot(q.x-x,q.y-y)<112};
    if(S.step<2){
      const a=S.step===0,A=a?S.m:S.f,t=G.add(a?SPONGE:SHOWER).put(p?400:930,p?930:140,a?1:1.05);
      G.tool={n:t,move:(q,d)=>{let hit=0;PT.forEach((_,i)=>{if(A[i]>0&&R(q,i)){hit=1;A[i]=Math.max(0,A[i]-d/210);if(a)S.f[i]=Math.min(1,1-A[i]);if(A[i]<.3){A[i]=0;if(a)S.f[i]=1;tone(620+i*60,.16,'triangle',.14);G.star(...W(i),7)}upd()}});
        if(hit)rubS(a?3000:1100,.08);if(!A.some(Boolean)){G.tool=null;t.fly(t.home,400);say(pick(['Молодець!','Чудово!','Супер!']));c.play('yes');G.next(next,900)}}};
      G.todo=()=>PT.map((_,i)=>({x:W(i)[0],y:W(i)[1],r:66,v:A[i]})).filter(t=>t.v>0);G.help=()=>{const i=A.findIndex(v=>v>0);if(i<0)return null;const [x,y]=W(i);return{x:x-50,y,x2:x+50,y2:y,rub:1}};
    }else if(S.step===2){
      const X=i=>p?160+i*240:360+i*240,Y=p?890:665,ns=STK.map((h,i)=>{if(S.st[i])return null;const n=G.add(`<ellipse class="k" cx="5" cy="50" rx="46" ry="9" fill="#2b1f4a" fill-opacity=".2"/>${h}`).put(X(i),Y,p?1.45:1.4);
        const put=(x,y)=>{S.st[i]=[f1((x-cx)/k),f1((y-cy)/k)];n.del();stick();sfx.snap();G.star(x,y,14);c.play('wig');if(S.st.every(Boolean)){yep();G.next(next,900)}};
        G.drag(n,{drop:()=>{const lx=(n.x-cx)/k,ly=(n.y-cy)/k;if(Math.abs(lx)>82||ly<-46||ly>42)return false;G.lock(n);put(cx+Math.max(-62,Math.min(64,lx))*k,cy+Math.max(-6,Math.min(3,ly))*k);return true},tap:()=>sfx.boing()});return n});
      G.help=()=>{const i=S.st.findIndex(q=>!q);return i<0?null:{x:ns[i].x,y:ns[i].y,x2:cx+(i-1)*44*k,y2:cy+2*k}};
    }else if(!S.out){
      for(const [x,y,r] of [[-70,-30,13],[66,-34,16],[24,-52,11],[-34,-46,9]])G.add(spk(x*k,y*k,r*2.4,'#fff')).put(cx,cy);
      G.tap(c,()=>{if(S.out)return;S.out=1;G.lock(c);honk();G.help=null;say('Бі-біп! Поїхали!');G.star(cx,cy,24);c.fly({x:cx+40},250,()=>go1(c));G.win('Машинка сяє!',2000)});
      G.help=()=>({x:cx,y:cy+20});
    }};
  G.scene(washBg,build);G.later(()=>G.ask(ASK[0]),350);voPre(ASK);
}});

/* ---- Хто поспішає на допомогу ---- */
const JOB={
fire:{ask:'Ой, вогонь! Хто допоможе?',todo:'Погаси вогонь!'},
amb:{ask:'Ведмедик захворів! Хто допоможе?',todo:'Посади друга в машину!'},
police:{ask:'Зайчик загубився! Хто допоможе?',todo:'Посади друга в машину!'},
tow:{ask:'Машинка зламалася! Хто допоможе?',todo:'Постав машинку на евакуатор!'}};
const FP=[[-70,-120],[10,-175],[84,-110]];
const hut=`${wall(-120,-60,240,190,'#FFE0A3')}${roof(-146,146,-52,-160,'#C8553D')}${pane(-92,-20,66,62)}<g transform="translate(-60 14)">${mini('cat',0,0,.8)}</g>${door(14,8,72,122,'#3F7F6B')}`;
more('cars',{id:'rescue',n:'На допомогу',c:'#FFC2A8',svg:()=>tile(tg(56,62,.42,hut)+tg(48,34,.5,cen('x_flame'))+tg(118,132,1,veh(SPEC.fire.s))+tg(150,48,.42,`<g fill="#7AD3FF" stroke="#3A9AD0" stroke-width="3">${drop(-60,0,1.4)}${drop(-10,-20,1.4)}${drop(20,30,1.4)}</g>`)),run:()=>{
  const G=mk('cars'),Q=['fire',...shuffle(['amb','police','tow'])].slice(0,3),S={r:0,step:0,fl:[1,1,1],in:false,done:false};Q.push(...Q.splice(0,Math.floor(Math.random()*3)));
  const heroB={amb:hero('bear',{outfit:'pajama'}).svg+hotC(13),police:hero('rabbit').svg+TEARS},cc=pick(ROADC).v,opt=()=>shuffle([Q[S.r],...shuffle(Object.keys(SPEC).filter(k=>k!==Q[S.r])).slice(0,2)]);let O=opt();
  const next=()=>{S.r++;Object.assign(S,{step:0,fl:[1,1,1],in:false,done:false});O=opt();build(G.p);G.ask(JOB[Q[S.r]].ask)};
  const build=p=>{
    G.clear();const k=Q[S.r],px=p?(S.step?215:400):(S.step?330:600),py=p?430:300,ps=k==='tow'?(p?1.9:2):k==='fire'?(p?1.45:1.4):(p?1.75:1.5),VX=p?575:850,VY=p?500:400,VS=p?2.1:2.5;
    let v;const draw=()=>k==='fire'?hut:k==='tow'?veh(CARS[0].s(cc))+`<g transform="translate(-52 -30)">${puff}</g>`:`<ellipse class="k" cx="6" cy="200" rx="78" ry="14" fill="#2b1f4a" fill-opacity=".2"/>`+heroB[k];
    const seat=k==='tow'?[VX+26*VS,VY-26*VS,VS*.55]:k==='amb'?[VX+30*VS,VY-11*VS,.42]:[VX+18*VS,VY-14*VS,.36];
    if(S.step){v=G.add(veh(SPEC[k].s)).put(VX,VY,VS)}
    const n=S.in?null:G.add(draw(),{}).put(px,k==='fire'?py+20:k==='tow'?py+70:p?py-70:215,k==='tow'||k==='fire'?ps:p?1.45:1.22);
    const leave=()=>{S.done=true;G.help=null;siren();G.later(()=>{G0(v);v.fly({x:-700},1700)},500);if(S.r===2)G.win('Ти всім допомогла!',2300);else G.next(next,2100)};
    if(S.step===0){
      const X=i=>p?145+i*255:215+i*385,Y=p?800:625,s=p?1.42:1.95,ns=O.map((o,i)=>{const c=G.add(veh(SPEC[o].s)).put(X(i),Y,s);
        const ch=()=>{if(S.step)return true;if(o!==k){c.play('wig');say(SPEC[o].n);return false}
          S.step=1;siren();yep();G.help=null;ns.forEach((q,j)=>{if(j!==i)q.show(false)});G.lock(c);G0(c);
          G.later(()=>{const a=c.x,b=c.y;build(G.p);const w=G.car;w.x=a;w.y=b;w.s=s;w.draw();G0(w);w.fly({x:w.home.x,y:w.home.y,s:w.home.s},700,()=>w.el.classList.remove('go'));G.ask(JOB[k].todo)},650);return true};
        G.drag(c,{tap:ch,drop:()=>c.y<Y-120?ch():false});return c});
      const g=ns[O.indexOf(k)];G.help=()=>S.step?null:{x:g.x,y:g.y};
      if(k==='fire')FP.forEach(([x,y])=>G.add(`<g class="flick">${cen('x_flame',1.5)}</g>`).put(px+x*ps,py+20+y*ps,p?1:.95));
      if(k!=='fire')G.tap(n,()=>{n.play('wig');k==='tow'?noise(.3,500,.1):say('Допоможи мені!')});
    }else{G.car=v;
      if(S.done){G.help=null;return}
      if(k==='fire'){
        const F=FP.map(([x,y])=>[px+x*ps,py+20+y*ps]),fs=F.map(([x,y],i)=>S.fl[i]>0?G.add(`<g class="flick">${cen('x_flame',1.5)}</g>`).put(x,y,p?1:.95):null);
        const t=G.add(`${DROPS}<g transform="translate(0 -6)" ${stk(6)}><path d="M16 -10 Q70 -20 130 40 Q160 74 220 70" fill="none" stroke-width="34"/><path d="M16 -10 Q70 -20 130 40 Q160 74 220 70" fill="none" stroke="#F2A516" stroke-width="24"/><path d="M-34 -30 H34 L26 6 H-26Z" fill="#C9D3E0"/><rect x="-42" y="0" width="84" height="16" rx="8" fill="#E8394A"/></g>`).put(p?400:640,p?780:610,1.05);
        G.tool={n:t,move:(q,d)=>{let hit=0;fs.forEach((f,i)=>{if(f&&S.fl[i]>0&&Math.hypot(q.x-F[i][0],q.y+20-F[i][1])<120){hit=1;S.fl[i]=Math.max(0,S.fl[i]-d/240);f.s=(p?1:.95)*(.35+.65*S.fl[i]);f.draw();if(S.fl[i]<.3){S.fl[i]=0;f.del();sfx.snap();G.star(...F[i],10)}}});if(hit)rubS(1100,.1);
          if(!S.fl.some(Boolean)){G.tool=null;t.fly(t.home,300);n.play('yes');say('Мяу! Дякую!');leave()}}};
        G.todo=()=>F.map(([x,y],i)=>({x,y,r:78,v:S.fl[i]})).filter(t=>t.v>0);G.help=()=>{const i=S.fl.findIndex(z=>z>0);return i<0?null:{x:F[i][0]-45,y:F[i][1],x2:F[i][0]+45,y2:F[i][1],rub:1}};
      }else{
        G.drag(n,{lift:1.05,tap:()=>n.play('wig'),drop:()=>{if(Math.abs(n.x-VX)>120*VS||Math.abs(n.y-VY)>110*VS)return false;
          S.in=true;G.lock(n);v.el.after(n.el);n.fly({x:seat[0],y:seat[1],s:seat[2]},420,()=>{sfx.ding();G.star(seat[0],seat[1],16);v.play('yes');n.del()});say(pick(['Дякую!','Дякую, Еммо!','Ура!']));leave();return true}});
        G.help=()=>S.in?null:{x:n.x,y:n.y+(k==='tow'?0:40),x2:VX+20,y2:VY};
      }
      if(S.in)G.add(k==='tow'?`<g transform="scale(.55)">${veh(CARS[0].s(cc),0)}</g>`:'');
    }};
  G.scene(p=>town('re',p?330:250,p?1:.85)+grassB(p?360:280,p?560:470)+asphalt(p?690:510,p?230:215)+(p?grassB(980,1260):'')+[[60,p?640:480,'#FF6B9A'],[330,p?655:492,'#FFD23F'],[760,p?650:486,'#fff'],[1090,488,'#FF6B9A'],[-240,486,'#FFD23F'],[1400,484,'#C77DFF']].map(a=>flower(...a)).join(''),build);
  G.later(()=>G.ask(JOB[Q[0]].ask),350);
}});

/* ---- Ремонт ---- */
const FL=[[14,57,5,6],[16,70,5,5],[13,60,5,5]];   // де фара в машинки, маршрутки, вантажівки
const nut=(on)=>`<circle r="66" fill="#fff" fill-opacity="0"/>${cast('<path d="M-34 0 L-17 -30 H17 L34 0 L17 30 H-17Z"/>',4,6,.3)}<path d="M-34 0 L-17 -30 H17 L34 0 L17 30 H-17Z" fill="${on?'#7BD36A':'#F2A516'}" ${stk(5)}/><circle r="12" fill="${on?'#4FA23A':'#B87710'}"/>${lit('M-26 -4 L-14 -25 H2 L-10 -4Z',.5)}`;
const WRENCH=`${cast('<path d="M-22 -34 Q-46 -14 -34 14 Q-26 30 -16 34 V150 Q0 168 16 150 V34 Q26 30 34 14 Q46 -14 22 -34 V-2 L0 8 L-22 -2Z"/>',7,9,.25)}<path d="M-22 -34 Q-46 -14 -34 14 Q-26 30 -16 34 V150 Q0 168 16 150 V34 Q26 30 34 14 Q46 -14 22 -34 V-2 L0 8 L-22 -2Z" fill="#B9C6D6" ${stk(6)}/>${lit('M-8 40 H0 V148 H-8Z',.6)}${shd('M8 40 H14 V148 H8Z',.2)}`;
const shopBg=p=>{const fy=p?700:545,x0=p?20:40;return full('#F3C98B')+`<g fill="#EDBE79">${[...Array(16)].map((_,i)=>`<rect x="${-700+i*170}" y="-900" width="85" height="${900+fy}"/>`).join('')}</g><rect x="-3000" y="${fy-150}" width="7200" height="150" fill="#D98A4E"/><rect x="-3000" y="${fy-156}" width="7200" height="14" fill="#B96F38"/>`
  +cast(`<rect x="${x0}" y="70" width="330" height="210" rx="14"/>`,6,10,.2)+box(x0,70,330,210,'#9C6B3C',14)+`<g fill="#7E5229">${[...Array(60)].map((_,i)=>`<circle cx="${x0+22+(i%12)*26}" cy="${96+Math.floor(i/12)*40}" r="3"/>`).join('')}</g><g transform="translate(${x0+66} 128) rotate(18) scale(.72)">${WRENCH}</g><g transform="translate(${x0+140} 0)" ${stk(4)}><rect x="-8" y="120" width="16" height="120" rx="6" fill="#E8394A"/><path d="M-40 96 H30 Q42 104 44 122 L20 128 H-40Z" fill="#B9C6D6"/></g><g transform="translate(${x0+225} 0)" ${stk(4)}><rect x="-13" y="100" width="26" height="66" rx="10" fill="#FFD23F"/><path d="M-5 166 H5 V236 L0 246 L-5 236Z" fill="#B9C6D6"/></g><g transform="translate(${x0+288} 160)" ${stk(4)}><path d="M-20 -60 L0 0 L20 -60" fill="none" stroke-width="11"/><path d="M-20 -60 L0 0 L20 -60" fill="none" stroke="#C9D3E0" stroke-width="6"/><path d="M0 0 Q-22 40 -14 84 M0 0 Q22 40 14 84" fill="none" stroke-width="16"/><path d="M0 0 Q-22 40 -14 84 M0 0 Q22 40 14 84" fill="none" stroke="#3FA9D6" stroke-width="10"/><circle r="8" fill="#C9D3E0"/></g>`
  +(p?'':pane(860,80,240,170,'#fff')+`<path d="M980 82 V248 M862 165 H1098" stroke="#E9DCC8" stroke-width="9"/>`)
  +floor(p?400:600,fy,'#C2C8D2','#A3ABB9')+[p?730:1120,p?70:80].map((x,j)=>[0,1,2].map(i=>`<g transform="translate(${x+(i%2)*6} ${fy+36-i*42})" ${stk(4)}><path d="M-62 -18 Q-62 -34 0 -34 Q62 -34 62 -18 V8 Q62 24 0 24 Q-62 24 -62 8Z" fill="#4A4F5E"/><ellipse cy="-18" rx="62" ry="16" fill="#5D6476"/><ellipse cy="-18" rx="28" ry="7" fill="#33384A"/></g>`).join('')).slice(0,1).join('')};
more('cars',{id:'repair',n:'Ремонт',c:'#FFD79A',svg:()=>tile(tg(96,120,1.1,carOf(0,'#22A7E0'))+tg(146,54,.62,WRENCH,35)+tg(56,50,2,`<g ${stk(2)}>${wheel(0,0,16,'#FFD23F')}</g>`)),run:()=>{
  const G=mk('cars'),ty=pick([0,1,2]),col=pick(ROADC).v,S={step:0,nuts:[0,0,0,0,0],lamp:false,fuel:0},src=CARS[ty].s(col),W0=src.match(/<circle cx="(\d+)" cy="(\d+)" r="(\d+)"/g).length&&src.match(/<g class="whl"><circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/).slice(1).map(Number),bare=src.replace(/<g class="whl">.*?<\/g>/,`<circle cx="${W0[0]}" cy="${W0[1]}" r="${W0[2]*.95}" fill="#3B3F4D"/><circle cx="${W0[0]}" cy="${W0[1]}" r="4" fill="#9AA5B5"/>`);
  const ASK=['Машинці потрібне колесо!','Закрути гайки ключем!','Встав нову фару!','Налий пального!','Натисни на машинку!'],ord=shuffle([.62,1,1.45]);
  const next=()=>{S.step++;build(G.p);sfx.ding();G.ask(ASK[S.step])};
  const build=p=>{
    G.clear();const cx=p?400:570,cy=p?470:300,k=p?3.9:3.7,[lx,ly,lw,lh]=FL[ty],L0=[cx+(lx-80)*k,cy+(ly-50)*k];
    if(S.step===1){
      const R=p?300:275,Cx=p?400:560,Cy=p?480:365,N=i=>{const a=i*72*Math.PI/180;return[Cx+Math.sin(a)*R*.46,Cy-Math.cos(a)*R*.46]};
      G.add(`${cast(`<circle r="${R}"/>`,10,16,.25)}<circle r="${R}" fill="#3D4150" ${stk(8)}/>${[...Array(24)].map((_,i)=>`<rect x="-9" y="${-R+5}" width="18" height="30" rx="5" fill="#575D70" transform="rotate(${i*15})"/>`).join('')}<circle r="${R*.76}" fill="${lt(col,.45)}" ${stk(7)}/><circle r="${R*.7}" fill="${lt(col,.62)}"/>${shd(`M${R*.7} 0 A${R*.7} ${R*.7} 0 0 1 ${-R*.5} ${R*.5} A${R*.85} ${R*.85} 0 0 0 ${R*.7} 0Z`,.13)}${lit(`M${-R*.6} ${-R*.12} A${R*.62} ${R*.62} 0 0 1 ${-R*.1} ${-R*.6} L${-R*.08} ${-R*.5} A${R*.52} ${R*.52} 0 0 0 ${-R*.5} ${-R*.1}Z`,.75)}<circle r="34" fill="#C9D3E0" ${stk(5)}/><circle r="15" fill="#8C96A8"/>`).put(Cx,Cy);
      const ws=G.add(WRENCH),rest=p?[640,820,1.1,25]:[1010,330,1.25,20];
      const ns=S.nuts.map((v,i)=>{const n=G.add(nut(v)).put(...N(i),p?1.05:1);if(!v)G.tap(n,()=>{if(S.nuts[i])return;S.nuts[i]=1;G.lock(n);const [x,y]=N(i);ws.fly({x,y,r:-40},180,()=>{[0,.12,.24].forEach((t,j)=>tone(300+j*70,.07,'square',.05,t));ws.fly({r:50},300,()=>{ws.fly(ws.home,350)});n.fly({r:180},300,()=>{n.in.innerHTML=ink(nut(1));G.star(x,y,8);sfx.snap()})});
        if(S.nuts.every(Boolean)){G.later(yep,650);G.next(next,1500)}});return n});
      root2(ws);ws.put(...rest);ws.el.style.pointerEvents='none';
      G.todo=()=>ns.map((n,i)=>n&&!S.nuts[i]&&{x:n.x,y:n.y,r:60,v:1}).filter(Boolean);G.help=()=>{const i=S.nuts.indexOf(0);return i<0?null:{x:ns[i].x,y:ns[i].y}};return}
    // підйомник під машинкою
    G.add(`${cast('<rect x="-330" y="0" width="660" height="30" rx="10"/>',6,14,.2)}<rect x="-330" y="0" width="660" height="30" rx="10" fill="#E8394A" ${stk(5)}/><path d="M-260 30 L-120 96 M-120 30 L-260 96 M120 30 L260 96 M260 30 L120 96" stroke="#7C8798" stroke-width="16" stroke-linecap="round"/><rect x="-290" y="92" width="580" height="20" rx="8" fill="#8C96A8" ${stk(4)}/>${lit('M-320 5 H320 V11 H-320Z',.4)}`).put(cx,cy+45*k-2,p?1.05:1);
    const c=G.add(veh(S.step?src:bare,0)+(S.lamp?`<g class="lm"><path d="M${lx-86} ${ly-50-6} L${lx-140} ${ly-78} V${ly-18} L${lx-86} ${ly-50+6}Z" fill="#FFF3B0" fill-opacity=".6"/><ellipse cx="${lx-80}" cy="${ly-50}" rx="${lw+1.5}" ry="${lh+1.5}" fill="#FFE45C" ${stk(2)}/></g>`:`<g><ellipse cx="${lx-80}" cy="${ly-50}" rx="${lw+1}" ry="${lh+1}" fill="#5B6472" ${stk(2)}/><path d="M${lx-83} ${ly-54} l3 4 l-3 2 l4 4" stroke="#fff" stroke-width="1.2" fill="none"/></g>`)).put(cx,cy,k);
    if(S.step===0){
      const wx=cx+(W0[0]-80)*k,wy=cy+(W0[1]-50)*k,Y=p?890:665,X=i=>p?160+i*240:330+i*240;
      const ns=ord.map((q,i)=>{const n=G.add(`<ellipse class="k" cx="4" cy="${f1(W0[2]*q*k+2)}" rx="${f1(W0[2]*q*k*.95)}" ry="9" fill="#2b1f4a" fill-opacity=".22"/><g transform="scale(${f1(q*k*10)/10})" ${stk(3)}>${wheel(0,0,W0[2],lt(col,.4))}</g>`).put(X(i),Y);
        G.drag(n,{tap:()=>n.play('wig'),drop:()=>{if(!near(n,wx,wy,135))return false;if(q!==1){n.play('wig');say(q>1?'Завелике!':'Замале!');return false}
          G.lock(n);G.help=null;n.fly({x:wx,y:wy},220,()=>{sfx.ding();G.star(wx,wy,18);c.play('yes')});say('Якраз!');G.next(next,1300);return true}});return n});
      const g=ns[ord.indexOf(1)];G.help=()=>g.kind?{x:g.x,y:g.y,x2:wx,y2:wy}:null;
    }else if(S.step===2){
      if(S.lamp){G.help=null;return}
      const n=G.add(`<circle r="62" fill="#FFF3B0" fill-opacity=".5"/><g ${stk(5)}><ellipse rx="36" ry="42" fill="#FFE45C"/><path d="M-22 -34 Q-50 0 -22 34" fill="none" stroke="#8C96A8" stroke-width="9"/></g>${shine(8,-16,8,13,15)}`).put(p?600:1010,p?885:640,1.35);
      G.drag(n,{drop:()=>{if(!near(n,...L0,150))return false;S.lamp=true;G.lock(n);G.help=null;n.fly({x:L0[0],y:L0[1],s:.5},240,()=>{build(G.p);sfx.ding();G.star(...L0,20)});yep();G.next(next,1500);return true}});
      G.help=()=>S.lamp?null:{x:n.x,y:n.y,x2:L0[0],y2:L0[1]};
    }else if(S.step===3){
      const T=[cx+56*k,cy+4*k],B=p?[660,860]:[1080,430],bs=p?.95:1.15;
      G.add(`<ellipse class="k" cx="6" cy="152" rx="86" ry="13" fill="#2b1f4a" fill-opacity=".25"/><g ${stk(6)}><rect x="-72" y="-150" width="144" height="300" rx="20" fill="#3FA9D6"/><rect x="-50" y="-126" width="100" height="70" rx="10" fill="#EAF6FB"/></g><g transform="translate(0 22)"><g fill="#fff"><path d="M0 -40 Q34 4 26 26 Q18 48 0 48 Q-18 48 -26 26 Q-34 4 0 -40Z"/></g><path d="M0 -20 Q20 8 15 24 Q10 36 0 36 Q-10 36 -15 24 Q-20 8 0 -20Z" fill="#F2A516"/></g>${lit('M-62 -130 H-52 V130 H-62Z',.4)}${shd('M54 -140 H68 V140 H54Z',.14)}`).put(...B,bs);
      const bar1=G.add(`<rect x="-42" y="-24" width="84" height="48" rx="8" fill="#fff" ${stk(3)}/><rect class="lv" x="-36" y="-18" width="${72*S.fuel}" height="36" rx="5" fill="#7BC950"/>`).put(B[0],B[1]-91*bs,bs);
      G.add(`<circle r="26" fill="${lt(col,.4)}" ${stk(4)}/><circle r="16" fill="#3B3F4D"/>`).put(...T);
      const n=G.add(`${field(150)}<g ${stk(5)}><path d="M-64 -8 H-10 V8 H-64Z" fill="#C9D3E0"/><path d="M-16 -26 H46 Q60 -26 60 -10 V44 H32 V20 H-16Z" fill="#E8394A"/><path d="M4 22 Q6 40 30 40" fill="none"/></g>${lit('M-8 -20 H42 V-13 H-8Z',.5)}`).put(p?430:870,p?890:640,1.25);
      const hose=G.add('');hose.el.style.pointerEvents='none';n.el.before(hose.el);
      const dr=n.draw,hd=()=>{const x=n.x+58*n.s,y=n.y+40*n.s;hose.in.innerHTML=pathS(`M${x} ${y} Q${(x+B[0])/2} ${Math.max(y,B[1])+130} ${B[0]} ${B[1]+100*bs}`,'#33384A',18,'stroke-linecap="round"')+pathS(`M${x} ${y} Q${(x+B[0])/2} ${Math.max(y,B[1])+130} ${B[0]} ${B[1]+100*bs}`,'#5D6476',8,'stroke-linecap="round"')};n.draw=()=>{dr();hd();return n};n.draw();
      const fill=()=>{if(S.fuel>=1)return;S.fuel=Math.min(1,S.fuel+.1);tone(280+S.fuel*420,.12,'sine',.14);const e=G.root.querySelector('.lv');e&&e.setAttribute('width',72*S.fuel);if(S.fuel>=1){sfx.ding();say('Чудово!');c.play('yes');G.next(next,900)}else G.later(fill,130)};
      if(S.pour){n.put(T[0]+62,T[1],1);G.help=null}else{
      G.drag(n,{drop:()=>{if(!near(n,T[0]+60,T[1],150))return false;S.pour=true;G.lock(n);n.fly({x:T[0]+62,y:T[1],s:1},220,fill);return true}});
      G.help=()=>S.pour?null:{x:n.x,y:n.y,x2:T[0]+60,y2:T[1]}}
    }else if(S.step===4&&!S.out){
      G.tap(c,()=>{if(S.out)return;S.out=1;G.lock(c);G.help=null;honk();say('Бі-біп! Поїхали!');G.star(cx,cy,24);c.fly({x:cx+40},250,()=>go1(c));G.win('Машинка як нова!',2000)});
      G.help=()=>({x:cx,y:cy+20});
    }};
  const root2=n=>G.root.appendChild(n.el);
  G.scene(shopBg,build);G.later(()=>G.ask(ASK[0]),350);voPre(ASK);
}});

/* ---- Світлофор ---- */
const LC=[['#F0384B','#6E2A34'],['#FFC92E','#6F5A24'],['#46C45A','#24562F']];
const TL=(h=240)=>`${cast('<rect x="-84" y="-212" width="168" height="424" rx="44"/>',9,12,.25)}<rect x="-13" y="200" width="26" height="${h-200}" fill="#5D6476" ${stk(4)}/><rect x="-84" y="-212" width="168" height="424" rx="44" fill="#3F4658" ${stk(6)}/>${lit('M-70 -160 Q-70 -198 -34 -198 H0 Q-54 -190 -56 -130 V60 Q-70 60 -70 40Z',.16)}`;
const bulb=(i,on)=>`${field(150,132)}${on?`<circle r="84" fill="${LC[i][0]}" fill-opacity=".28"/>`:''}<circle r="57" fill="#2B3040"/><circle r="51" fill="${on?LC[i][0]:LC[i][1]}" stroke="${on?dk(LC[i][0],.3):'#20242f'}" stroke-width="4"/><path d="M-57 -14 A59 59 0 0 1 57 -14 Q46 -44 0 -44 Q-46 -44 -57 -14Z" fill="#2B3040"/>${on?shine(-16,-8,12,7,-25)+`<g transform="translate(0 8)">${E(-14,0,2)}${E(14,0,2)}${L('M-10 14 Q0 24 10 14',4)}</g>`:''}`;
more('cars',{id:'light',n:'Світлофор',c:'#BFE8A6',svg:()=>tile(`<rect x="0" y="128" width="200" height="72" fill="#717A8C"/><path d="M8 164 H200" stroke="#fff" stroke-width="6" stroke-dasharray="24 18"/>`+tg(54,78,.36,TL()+[0,1,2].map(i=>tg(0,-136+i*136,1,bulb(i,i===2))).join(''))+tg(134,142,.78,carOf(0,'#F0384B'))),run:()=>{
  const G=mk('cars'),P=shuffle(['duck','cat','bunny','dog','turtle','frog']).slice(0,2),C=shuffle(ROADC).map(c=>({c:c.v,t:pick([0,1,2,3])})),S={ph:0,r:0,on:0,ci:0,over:false};
  const NEED={0:2,1:0,3:1,4:2},ASK={0:'Увімкни зелене світло!',1:'Друзі хочуть перейти! Увімкни червоне!',2:'Переведи друзів через дорогу!',3:'Увімкни жовте світло!',4:'Увімкни зелене світло!'};
  const nx=()=>{if(S.ph===4){S.r++;S.ph=1;S.over=false}else S.ph++;build(G.p);G.ask(ASK[S.ph])};
  let CAR=null;
  const build=p=>{
    G.clear();const ry=p?600:535,zx=p?250:470,wx=p?590:850,cs=p?1.7:1.75,lp=p?[640,215,.95]:[1050,218,.86],a=[zx,p?435:345],b=[zx,p?800:668],id=P[S.r];
    G.add(TL(p?296:248)).put(...lp);
    const bs=[0,1,2].map(i=>{const n=G.add(bulb(i,S.on===i)).put(lp[0],lp[1]+(i-1)*136*lp[2],lp[2]);G.tap(n,()=>{
      if(G.pend||S.busy)return;if(NEED[S.ph]!==i){n.play('wig');sfx.boop();say(ASK[S.ph]);return}
      S.on=i;S.busy=1;tone([330,440,587][i],.25,'triangle',.2);bs.forEach((q,j)=>q.in.innerHTML=ink(bulb(j,j===i)));G.star(n.x,n.y,12);say(['Червоне — стоїмо!','Жовте — готуємось!','Зелене — їдемо!'][i]);
      if(i===2){honk();const c=CAR;S.ci++;S.gone=1;G.later(()=>go1(c,-900,1500,()=>{S.gone=0}),250)}
      if(S.ph===4&&S.r===1)G.win('Ти знаєш світлофор!',2200);else G.next(()=>{S.busy=0;S.gone=0;nx()},i===2?2000:1100)});return n});
    // машинка чекає перед переходом
    const car=q=>G.add(veh(CARS[q.t].s(q.c))).put(wx,ry-24,cs);
    CAR=null;if(!S.gone){CAR=car(C[S.ci]);if(S.ph===1&&!S.busy){CAR.x=wx+700;CAR.draw();G0(CAR);const c=CAR;c.fly({x:wx},900,()=>c.el.classList.remove('go'))}}
    if(S.ph>=1||S.r){
      const fam=[[0,0,p?1.5:1.45]];if(id==='duck')fam.push([74,20,.72],[128,26,.72]);else fam.push([88,18,.85]);
      const at=S.over?b:a,m=fam.map(([x,y,s])=>G.add(cenS(id,1,.2)).put(at[0]+x,at[1]+y,s)),n=m[0];
      if(S.ph===2&&!S.over){
        G.drag(n,{tap:()=>say(ART[id].say||'Допоможи мені!'),drop:()=>{if(Math.abs(n.x-b[0])>210||n.y<b[1]-170)return false;S.over=true;G.lock(n);n.fly({x:b[0],y:b[1]},200);
          m.slice(1).forEach((q,i)=>G.later(()=>{q.fly({x:b[0]+fam[i+1][0],y:b[1]+fam[i+1][1]},900);[0,.2,.4].forEach(t=>tone(330+i*60,.07,'triangle',.12,t,420))},250+i*260));
          G.later(()=>{m.forEach(q=>q.play('yes'));G.star(b[0]+40,b[1]-30,16)},1300);say('Дякую!');G.next(nx,1900);return true}});
        G.help=()=>S.over?null:{x:n.x,y:n.y,x2:b[0],y2:b[1]};return}
      G.tap(n,()=>{n.play('wig');say(ART[id].say||'Привіт!')});
    }
    G.help=()=>S.busy||NEED[S.ph]==null?null:{x:bs[NEED[S.ph]].x,y:bs[NEED[S.ph]].y};
  };
  G.scene(p=>{const y=p?500:430,h=p?200:195,zx=p?250:470;return town('li',p?300:215,p?1:.78)+grassB(p?330:240,y-30)+asphalt(y,h)+`<g fill="#fff" fill-opacity=".95">${[...Array(6)].map((_,i)=>`<rect x="${zx-84}" y="${y+8+i*(h-6)/6}" width="${p?190:236}" height="${(h-6)/6-13}" rx="4"/>`).join('')}</g>`+`<rect x="-3000" y="${y+h+18}" width="7200" height="3000" fill="#8BCF52"/>`+grassB(y+h+50,p?1240:770)+[[60,y+h+110,'#FF6B9A'],[p?700:800,y+h+100,'#FFD23F'],[p?560:1120,y+h+(p?260:90),'#C77DFF'],[p?120:-200,y+h+(p?330:90),'#fff'],[1420,y+h+90,'#FF6B9A']].map(a=>flower(...a)).join('')},build);
  G.later(()=>G.ask(ASK[0]),350);voPre(Object.values(ASK));
}});

/* ---- Гараж ---- */
const sil=h=>h.replace(/fill="#[0-9a-fA-F]{3,6}"/g,'fill="#4B3F6B"').replace(/stroke="[^"]+"/g,'stroke="#4B3F6B"').replace(/<text.*?<\/text>/g,'').replace(/fill-opacity="[^"]+"/g,'fill-opacity="0"').replace(/opacity="[^"]+"/g,'opacity="0"');
const FIG=[['#F0384B','<circle r="40"/>'],['#3A86FF','<rect x="-37" y="-37" width="74" height="74" rx="6"/>'],['#46B04A','<path d="M0 -42 L44 34 H-44Z"/>'],['#F2A516',`<path d="${starP(0,2,48)}"/>`],['#FF5C97',`<path d="${heartP(0,4,3.6)}"/>`]];
const fig=(i,s=1)=>`<g transform="scale(${s})" fill="${FIG[i][0]}" stroke="${dk(FIG[i][0],.3)}" stroke-width="5" stroke-linejoin="round">${FIG[i][1]}</g>`;
more('cars',{id:'garage',n:'Гараж',c:'#C9C4F4',svg:()=>tile(`${wall(20,58,160,120,'#FFE0A3')}${roof(4,196,62,8,'#6A4FA3')}<rect x="38" y="82" width="124" height="96" rx="8" fill="#5B5478"/>`+tg(100,140,.72,carOf(2,'#4FB33A'))),run:()=>{
  const G=mk('cars'),S={r:0,put:[0,0,0],shut:[0,0,0]};let V,ord;
  const deal=()=>{const t=shuffle([0,1,2,3]).slice(0,3),c=shuffle(ROADC),f=shuffle([0,1,2,3,4]);V=t.map((k,i)=>({t:S.r?pick([0,1,2]):k,c:c[i].v,f:f[i]}));ord=shuffle([0,1,2]);if(ord.join()==='0,1,2')ord=[1,2,0];S.put=[0,0,0];S.shut=[0,0,0]};deal();
  const body=q=>veh(CARS[q.t].s(q.c))+(S.r?`<circle cx="6" cy="10" r="21" fill="#fff" ${stk(3)}/><g transform="translate(6 10)">${fig(q.f,.34)}</g>`:'');
  const next=()=>{S.r++;deal();build(G.p);G.ask('Знайди таку саму фігуру!')};
  const build=p=>{
    G.clear();const gw=p?242:330,gh=p?300:330,X=i=>p?140+i*260:215+i*385,gy=p?540:425,vs=p?1.32:1.72,Y=p?850:628,wc=['#FFE0A3','#BFE3E8','#F9C6D2'],rc=['#C8553D','#3F719A','#6A4FA3'];
    const gs=V.map((q,i)=>{const n=G.add(`${cast(`<rect x="${-gw/2}" y="${-gh}" width="${gw}" height="${gh}"/>`,12,4,.18)}${wall(-gw/2,-gh,gw,gh,wc[i],0)}${roof(-gw/2-16,gw/2+16,-gh+8,-gh-84,rc[i])}<rect x="${-gw/2+16}" y="${-gh+110}" width="${gw-32}" height="${gh-110}" rx="8" fill="#5B5478" ${stk(5)}/><path d="M${-gw/2+19} ${-gh+113} H${gw/2-19} V${-gh+134} H${-gw/2+36} V-3 H${-gw/2+19}Z" fill="#2b1f4a" fill-opacity=".3"/><path d="M${-gw/2+19} -26 H${gw/2-19} V-3 H${-gw/2+19}Z" fill="#8983A6"/><rect x="${-gw*.33}" y="${-gh+14}" width="${gw*.66}" height="88" rx="12" fill="#FFFDF3" ${stk(4)}/><g transform="translate(0 ${-gh+58}) scale(${S.r?.82:.78})">${S.r?fig(q.f):`<g transform="translate(-80 -52)">${sil(CARS[q.t].s('#888888'))}</g>`}</g>`).put(X(i),gy);
      if(S.put[i])G.add(body(q)).put(X(i),gy-50*vs*.92,vs*(p?.84:.95)).el.style.pointerEvents='none';
      const sh=G.add([...Array(6)].map((_,j)=>{const h=(gh-114)/6;return `<g class="sl" style="display:${S.shut[i]?'':'none'}"><rect x="${-gw/2+18}" y="${-gh+112+j*h}" width="${gw-36}" height="${h}" fill="${j%2?'#A9B7CC':'#B9C6D8'}" ${stk(3)}/><rect x="${-gw/2+22}" y="${-gh+116+j*h}" width="${gw-44}" height="6" fill="#fff" fill-opacity=".45"/></g>`}).join('')+`<g class="sl" style="display:${S.shut[i]?'':'none'}" transform="translate(0 ${-gh/2+40})"><path d="M14 -40 Q-34 -34 -34 6 Q-30 44 14 44 Q34 42 42 26 Q2 26 0 -6 Q0 -26 14 -40Z" fill="#FFD23F" ${stk(4)}/><path d="${starP(40,-18,13)}" fill="#FFF3B0" stroke="#D9A21C" stroke-width="2"/></g>`).put(X(i),gy);sh.el.style.pointerEvents='none';
      if(S.put.every(Boolean)&&!S.shut[i])G.tap(n,()=>{if(S.shut[i])return;S.shut[i]=1;G.lock(n);[...sh.el.querySelectorAll('.sl')].forEach((e,j)=>G.later(()=>{e.style.display='';tone(240-j*14,.06,'square',.04)},j*80));
        if(S.shut.every(Boolean)){yep();if(S.r)G.win('Усі машинки вдома!',1500);else G.next(next,1500)}});
      return n});
    if(S.put.every(Boolean)){G.todo=()=>S.shut.map((z,i)=>({x:X(i),y:gy-90,r:100,v:z?0:1})).filter(t=>t.v);G.help=()=>{const i=S.shut.indexOf(0);return i<0?null:{x:X(i),y:gy-90}};return}
    const ns=[];ord.forEach((i,j)=>{if(S.put[i])return;const n=ns[i]=G.add(body(V[i])).put(X(j),Y,vs);
      G.drag(n,{lift:1.05,tap:()=>honk(),drop:()=>{if(n.y>gy+30)return false;const t=[0,1,2].reduce((b,z)=>Math.abs(X(z)-n.x)<Math.abs(X(b)-n.x)?z:b,0);
        if(t!==i){gs[t].play('wig');say('Шукай далі!');return false}
        S.put[i]=1;G.lock(n);n.fly({x:X(i),y:gy-50*vs*.92,s:vs*(p?.84:.95)},300,()=>{sfx.ding();G.star(X(i),gy-90,14)});yep();
        if(S.put.every(Boolean)){G.help=null;G.next(()=>{build(G.p);G.ask('Машинки сплять. Зачини ворота!')},1200)}return true}})});
    G.help=()=>{const i=ord.find(z=>!S.put[z]);return i==null?null:{x:ns[i].x,y:ns[i].y,x2:X(i),y2:gy-90}};
  };
  G.scene(p=>{const y=p?540:425;return town('ga',p?230:120,p?.9:.7)+`<rect x="-3000" y="${y-60}" width="7200" height="3000" fill="#8BCF52"/>`+asphalt(y+6,p?460:340,0)+`<path d="M${p?-300:-500} ${y+(p?190:120)} H${p?1100:1700}" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-dasharray="40 34"/>`+(p?grassB(1050,1260):'')},build);
  G.later(()=>G.ask('Знайди гараж для кожної машинки!'),350);
}});

/* ---- Завантаж вантажівку ---- */
const TRUCK=c=>`<path d="M52 60 H156 V74 H52Z" fill="#5B6472"/><path d="M6 78 V50 Q6 45 12 43 L20 20 Q22 14 30 14 H54 V78Z" fill="${c}"/><path d="M21 43 L28 23 H47 V43Z" fill="${WIN}"/>${mini('bear',37,34,.3)}<path d="M54 70 H158 V78 H54Z" fill="${dk(c,.3)}"/><circle cx="13" cy="57" r="4.5" fill="#FFF3B0"/>${HL('M25 40 L31 25 H35 L30 40Z',.6)}${SH('M6 64 H54 V78 H6Z',.12)}${wheel(32,82,14,lt(c,.4))}${wheel(106,82,14,lt(c,.4))}${wheel(136,82,14,lt(c,.4))}`;
const SIDE=c=>`<g transform="translate(-80 -50)" ${stk(3.4)}><rect x="56" y="48" width="100" height="22" rx="3" fill="${lt(c,.25)}"/><path d="M80 48 V70 M106 48 V70 M132 48 V70" stroke-width="2.4" fill="none"/></g><path class="k" d="M-22 0 H74 V4 H-22Z" fill="#fff" fill-opacity=".4"/>`;
const BACK=c=>`<g transform="translate(-80 -50)" ${stk(3.4)}><rect x="58" y="34" width="96" height="30" rx="3" fill="${dk(c,.2)}"/></g>`;
const store1=`${cast('<rect x="-190" y="-230" width="380" height="380"/>',12,8,.18)}${wall(-190,-230,380,380,'#FFE0A3')}${box(-210,-260,420,40,'#C8553D',8)}<rect x="-160" y="-120" width="320" height="250" rx="10" fill="#8A5A34" ${stk(5)}/>${[-20,130].map(y=>`<rect x="-160" y="${y-14}" width="320" height="16" fill="#C98F55" stroke="#7E5229" stroke-width="3"/>`).join('')}${cast('<path d="M-200 -200 H200 V-150 H-200Z"/>',3,10,.2)}<g ${stk(4)}>${[...Array(8)].map((_,i)=>`<path d="M${-200+i*50} -210 h50 v52 q-25 30 -50 0Z" fill="${i%2?'#fff':'#3FA9D6'}"/>`).join('')}</g><g transform="translate(0 -240)">${mini('pig',0,-26,1.3)}</g>`;
const RACK=`${cast('<rect x="780" y="70" width="410" height="540" rx="12"/>',9,12,.2)}<rect x="780" y="70" width="410" height="540" rx="12" fill="#A9713F" ${stk(6)}/><rect x="798" y="88" width="374" height="504" rx="6" fill="#F1D3A6"/>${[88,268,448].map(y=>shd(`M798 ${y} H1172 V${y+20} H814 V${y+144} H798Z`,.13)).join('')}${[232,412,592].map(y=>`<rect x="790" y="${y}" width="390" height="18" rx="5" fill="#C98F55" ${stk(4)}/>${lit(`M796 ${y+3} H1174 V${y+7} H796Z`,.4)}`).join('')}<path d="M812 610 V640 H846 V610Z M1124 610 V640 H1158 V610Z" fill="#7E5229"/>`;
more('cars',{id:'load',n:'Вантажівка',c:'#FFE394',svg:()=>tile(tg(98,122,1.12,BACK('#46B04A')+veh(TRUCK('#46B04A'))+tg(4,-14,.36,cen('ball'))+tg(38,-14,.36,cen('t_cake'))+SIDE('#46B04A'))+tg(150,40,.52,cen('apple'))+tg(100,36,.5,cen('cube'))),run:()=>{
  const G=mk('cars'),col=pick(ROADC).v,all=shuffle(['ball','cube','pyramid','apple','book','t_cake','carrot','umbrella','t_donut','mushroom']).slice(0,5),want=shuffle(all).slice(0,3),S={step:0,in:[],out:[]};
  const LX=[-6,25,56],build=p=>{
    G.clear();const sh=S.step===2,T=sh?(p?[470,690,3.1]:[790,470,3.4]):(p?[400,560,4]:[400,430,3.9]),[tx,ty,k]=T;
    const spot=j=>[tx+LX[j]*k,ty-17*k];
    if(sh)G.add(store1).put(p?400:270,p?305:345,1);
    const parts=[G.add(BACK(col)).put(tx,ty,k),G.add(veh(TRUCK(col))).put(tx,ty,k)],its=[];
    const load=S.in.map((id,j)=>S.out.includes(id)?null:G.add(cen(id)).put(...spot(j),k*.32)).filter(Boolean);
    const side=G.add(SIDE(col)).put(tx,ty,k),all1=()=>[...parts,...load,side];
    if(S.step===0){
      const ox=p?400:400,oy=p?150:118,O=G.add(`${cast('<rect x="-230" y="-74" width="460" height="148" rx="26"/>',5,9,.18)}<rect x="-230" y="-74" width="460" height="148" rx="26" fill="#FFFDF3" ${stk(5)}/><rect x="-60" y="-92" width="120" height="30" rx="12" fill="#C9D3E0" ${stk(4)}/>${want.map((id,j)=>`<g transform="translate(${(j-1)*145} 4)"><rect x="-60" y="-56" width="120" height="112" rx="18" fill="${S.in.includes(id)?'#CDEFC0':'#EFE9FB'}"/>${cen(id,.92)}${S.in.includes(id)?`<g transform="translate(40 34)"><circle r="19" fill="#4FB33A"/><path d="M-9 0 L-2 8 L10 -7" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}</g>`).join('')}`).put(ox,oy,1);
      if(!p)G.add(RACK);
      const PL=p?all.map((_,j)=>[96+j*152,j%2?920:850]):[[888,166],[1082,166],[888,346],[1082,346],[985,526]];
      all.forEach((id,j)=>{if(S.in.includes(id))return;const n=its[j]=G.add(cenS(id,1,.22)).put(...PL[j],p?1.35:1.5);
        G.drag(n,{tap:()=>{n.play('wig');say(cap(ART[id].n)+'!')},drop:()=>{if(Math.abs(n.x-(tx+24*k))>95*k*.8||Math.abs(n.y-ty)>75*k)return false;
          if(!want.includes(id)){say('Цього не треба.');return false}
          const q=S.in.length;S.in.push(id);G.lock(n);side.el.before(n.el);n.fly({x:spot(q)[0],y:spot(q)[1],s:k*.32},300,()=>{tone(180,.14,'triangle',.25,0,110);side.play('wig');if(S.in.length<3)build(G.p)});
          say(cap(ART[id].n)+'!');if(S.in.length===3){G.help=null;G.next(()=>{S.step=1;build(G.p);G.ask('Натисни на вантажівку!')},1300)}return true}})});
      G.help=()=>{const id=want.find(z=>!S.in.includes(z)),n=its[all.indexOf(id)];return n&&{x:n.x,y:n.y,x2:tx+24*k,y2:ty-20*k}};
    }else if(S.step===1&&!S.go){
      const f=()=>{if(S.go)return;S.go=1;G.help=null;honk();say('Поїхали!');all1().forEach(n=>{G.lock(n);G0(n);n.fly({x:n.x-1300},1800)});G.next(()=>{S.step=2;build(G.p);sfx.ding();G.ask('Розвантаж вантажівку!')},1800)};
      all1().forEach(n=>G.tap(n,f));G.help=()=>({x:tx-10*k,y:ty});
    }else if(sh){
      const bx=p?400:270,by=p?305:345,bs=1,P=j=>[bx+(j-1)*105*bs,by+(j===1?66:-82)*bs,1.02];
      S.out.forEach((id,j)=>G.add(cen(id)).put(...P(j)));
      load.forEach((n,j)=>{const id=S.in.filter(z=>!S.out.includes(z))[j];n.id=id;const f=()=>{if(S.out.includes(id))return true;const q=S.out.length;S.out.push(id);G.lock(n);G.root.appendChild(n.el);n.home={x:P(q)[0],y:P(q)[1],s:P(q)[2],r:0};n.fly(n.home,450,()=>{sfx.snap();G.star(n.x,n.y,10)});say(['Один!','Два!','Три!'][q]);if(S.out.length===3){G.help=null;G.win('Усе привезли! Дякую!',2000)}return true};
        side.el.after(n.el);G.drag(n,{tap:f,drop:()=>(p?n.y<ty-60*k:n.x<tx-70*k)?f():false})});
      G.help=()=>{const n=load.find(z=>!S.out.includes(z.id));return n&&{x:n.x,y:n.y,x2:bx,y2:by}};
    }};
  G.scene(p=>town('lo',p?420:330,p?1:.95)+grassB(p?450:360,p?600:480)+asphalt(p?650:510,p?170:150)+grassB(p?870:700,p?1240:770)+[[60,p?1010:735,'#FF6B9A'],[p?720:1160,p?1040:740,'#FFD23F'],[-260,735,'#fff'],[1440,735,'#C77DFF']].map(a=>flower(...a)).join(''),build);
  G.later(()=>G.ask('Завантаж вантажівку!'),350);
}});

/* ---- Довези друга доріжкою ---- */
const WAYS=[[['M1040 610 C860 700 760 600 780 470 S960 240 800 190 S520 200 500 340 S560 620 380 610 S200 470 200 390'],['M660 850 C420 930 200 860 190 740 S420 620 590 590 S690 400 520 370 S210 440 170 300']],
[['M1040 230 C960 90 760 120 760 260 S960 500 780 610 S500 620 500 470 S560 220 400 190 S210 260 200 390'],['M650 860 C720 700 600 640 420 660 S130 640 170 500 S420 460 560 480 S700 330 520 280 S250 330 180 300']]];
const HOME2=`${gsh(0,120,150,20)}${wall(-105,-50,210,170,'#F9BFCF')}${roof(-130,130,-42,-140,'#C8553D')}${pane(-82,-14,58,54)}${door(14,14,62,106,'#3F7F6B')}<path d="M-18 -92 q18 -22 36 0 v22 h-36Z" fill="#FFF3D1" stroke="#A8412E" stroke-width="3"/>`;
more('cars',{id:'road',n:'Доріжка',c:'#B9E6A2',svg:()=>tile(`${pathS('M176 168 C100 190 60 150 100 118 S150 60 60 56','#D9D3C7',46,'stroke-linecap="round"')}${pathS('M176 168 C100 190 60 150 100 118 S150 60 60 56','#717A8C',36,'stroke-linecap="round"')}${pathS('M176 168 C100 190 60 150 100 118 S150 60 60 56','#fff',4,'stroke-dasharray="12 10"')}`+tg(54,54,.4,HOME2)+tg(142,152,.62,carOf(0,'#F0384B'))),run:()=>{
  const G=mk('cars'),way=pick([0,1]),who=pick(['bunny','cat','bear','dog']),blk=pick(['sheep','cow','duck','turtle']),col=pick(ROADC).v,ty=pick([0,1]),ST=[.2,.36,.62,.8],S={step:0,t:0,got:[0,0,0,0],clear:false},GOB=.5;
  const paths={},path=p=>paths[p?1:0]??=(()=>{const q=document.createElementNS(NS,'path');q.setAttribute('d',WAYS[way][p?1:0][0]);return q})();
  const free=(p,c,r0)=>{const q=path(p),L1=q.getTotalLength(),pts=[];for(let t=0;t<=L1;t+=18){const a=q.getPointAtLength(t);pts.push([a.x,a.y])}let b=null,bs=-1e9;for(let r=r0;r<=r0+90;r+=15)for(let a=0;a<24;a++){const x=c[0]+Math.cos(a*Math.PI/12)*r,y=c[1]+Math.sin(a*Math.PI/12)*r;if(x<75||y<75||x>(p?725:1125)||y>(p?915:665))continue;const d=Math.min(...pts.map(z=>Math.hypot(z[0]-x,z[1]-y-30)));const v=Math.min(d,125)*2-r*.4;if(v>bs){bs=v;b=[x,y]}}return b},spots=p=>{const q=path(p),at=t=>{const a=q.getPointAtLength(q.getTotalLength()*t);return[a.x,a.y]};return[free(p,at(0),140),free(p,at(GOB),110)]};
  const ASK=['Посади друга в машину!','Веди машинку доріжкою!','Ой, хто це на дорозі? Натисни!','Поїхали!','Приїхали!'];
  const to=(s,ms)=>G.next(()=>{S.step=s;build(G.p);G.ask(ASK[s])},ms);
  const build=p=>{
    G.clear();const q=path(p),len=q.getTotalLength(),P=t=>{const a=q.getPointAtLength(t*len);return[a.x,a.y]},cs=p?1.02:1.02,E1=P(1),SP=spots(p);
    G.add(HOME2).put(E1[0]-(p?10:20),E1[1]-(p?135:125),p?.95:.95);
    const st=ST.map((t,i)=>S.got[i]?null:G.add(`<path d="${starP(0,0,30)}" fill="#FFD23F" ${stk(4)}/>${shine(-8,-9,5,3,-30)}`).put(...P(t)));
    let b=null;if(S.step<4){const [x,y]=S.clear?SP[1]:P(GOB);b=G.add(field(118)+cenS(blk,1,.2)).put(x,y-14,1.25)}
    const car=G.add(veh(CARS[ty].s(col))+(S.step&&S.step<4?`<g transform="translate(${ty?-42:12} ${ty?-10:-18})"><g transform="scale(.4) translate(-50 -40)">${itemG(who)}</g></g>`:''));
    const pos=()=>{const [x,y]=P(S.t);car.x=x;car.y=y-22;car.draw();return[x,y-22]};car.s=cs;pos();car.home={x:car.x,y:car.y,s:cs,r:0};
    if(S.step===0){const n=G.add(cenS(who,1,.2)).put(...SP[0],1.45);
      if(S.in){n.show(false);return}
      G.drag(n,{tap:()=>say(ART[who].say||'Привіт!'),drop:()=>{if(!near(n,car.x,car.y,140))return false;S.in=1;G.lock(n);n.fly({x:car.x,y:car.y-20,s:.4},300,()=>{n.del();car.play('yes');sfx.ding();G.star(car.x,car.y,12)});say('Дякую!');to(1,1100);return true}});
      G.help=()=>S.in?null:{x:n.x,y:n.y,x2:car.x,y2:car.y};
    }else if(S.step===1||S.step===3){
      const end=S.step===1?GOB-110/len:1;let hold=false;
      const mv=z=>{if(S.t>=end)return;if(!hold&&Math.hypot(car.x-z.x,car.y-z.y)<130)hold=true;if(!hold)return;
        let bt=S.t,bd=1e9;for(let t=S.t;t<=Math.min(end,S.t+80/len);t+=3/len){const a=P(t),d=Math.hypot(a[0]-z.x,a[1]-22-z.y);if(d<bd){bd=d;bt=t}}
        if(bd<150&&bt>S.t){S.t=bt;rubS(420,.05);pos();G0(car);G.later(()=>0,1);ST.forEach((t,i)=>{if(!S.got[i]&&S.t>=t-.02){S.got[i]=1;tone(784+i*90,.2,'triangle',.18);G.star(...P(t),10);st[i]&&st[i].fly({s:.05},250,()=>st[i].del())}});
          if(S.t>=end-6/len){S.t=end;G.tool=null;car.el.classList.remove('go');if(S.step===1){honk();b.play('wig');to(2,500)}else{honk();S.end=1;to(4,500)}}}};
      const w=G.add('').put(-2000,-2000);G.tool={n:w,move:mv};w.fly=()=>{hold=false;car.el.classList.remove('go');return w};
      const s0=S.step===1?0:GOB-110/len,auto=()=>{if(S.t>=end||car.gone)return;const a=P(Math.min(end,S.t+9/len));hold=true;mv({x:a[0],y:a[1]-22});G.later(auto,30)};
      G.todo=()=>S.t>=end?[]:[{x:car.x,y:car.y,r:92,v:.32+.6*(end-S.t)/(end-s0),fin:auto}];G.help=()=>{if(S.t>=end)return null;const z=[...Array(26)].map((_,j)=>{const a=P(S.t+(end-S.t)*j/25);return[a[0],a[1]-22]});return{x:z[0][0],y:z[0][1],path:z}};
    }else if(S.step===2){
      if(!S.clear)G.tap(b,()=>{if(S.clear)return;S.clear=true;G.lock(b);say(ART[blk].say||'Привіт!');sfx.boing();b.fly({x:SP[1][0],y:SP[1][1]-14},600);to(3,1100)});
      G.help=()=>S.clear?null:{x:b.x,y:b.y};
    }else if(!G.done){G.help=null;const n=G.add(cenS(who,1,.2)).put(car.x,car.y-10,.4);G.later(()=>n.fly({x:E1[0]+(p?170:150),y:E1[1]-(p?80:70),s:1.35},600,()=>{n.play('yes');sfx.boing();G.star(n.x,n.y,18)}),400);G.win('Дякую, що підвезла!',2000)}
  };
  G.scene(p=>{const d=WAYS[way][p?1:0][0],trees=(p?[[330,770],[720,720],[60,600],[380,560],[700,500],[60,130],[400,190],[730,180],[80,980],[420,1010],[740,1010],[300,40],[620,20]]:[[640,500],[930,420],[640,90],[320,480],[90,640],[1130,430],[340,60],[960,90],[-140,300],[-260,600],[1330,240],[1420,600],[620,690]]).filter(([x,y])=>{if(spots(p).some(z=>Math.hypot(z[0]-x,z[1]-y)<125))return false;const q=path(p),L1=q.getTotalLength();for(let t=0;t<=L1;t+=20){const a=q.getPointAtLength(t);if(Math.hypot(a.x-x,a.y-(y-20))<118)return false}return true});
    return full('#8FD257')+`<g fill="#83C64B">${[...Array(48)].map((_,i)=>`<ellipse cx="${-560+(i%8)*310+(Math.floor(i/8)%2)*150}" cy="${-260+Math.floor(i/8)*290}" rx="130" ry="70"/>`).join('')}</g>`+blades([...Array(70)].map((_,i)=>[-560+(i*137)%2300,-260+(i*211)%1500]),'#63AE33')
      +pathS(d,'#2b1f4a',134,'stroke-linecap="round" stroke-opacity=".13" transform="translate(6 12)"')+pathS(d,'#D9D3C7',130,'stroke-linecap="round"')+pathS(d,'#717A8C',106,'stroke-linecap="round"')+pathS(d,'#7E879A',84,'stroke-linecap="round"')+pathS(d,'#fff',7,'stroke-linecap="round" stroke-dasharray="26 30"')
      +trees.map(([x,y],i)=>i%3===2?flower(x-20,y,'#FF6B9A')+flower(x+22,y+14,'#FFD23F')+flower(x+4,y+34,'#C77DFF'):gsh(x+8,y+34,52,12)+trunk(`M${x-9} ${y+34} V${y-10} H${x+9} V${y+34}Z`,'')+crown([[x,y-44,38],[x-28,y-18,28],[x+28,y-18,28]],i%2?'#4CAF50':'#6BBF45')).join('')},build);
  G.later(()=>G.ask(ASK[0]),350);
}});
