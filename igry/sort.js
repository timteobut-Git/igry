/* Хто з ким: мама й дитинча, хто що їсть, тіні, хто де живе, картки-пари, розміри, шкарпетки */
const yep=()=>say(pick(['Так!','Молодець!','Правильно!','Супер!','Чудово!']));
const voice=id=>ART[id].say||'Привіт!';
const field=(w,h=w,x=0,y=0)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`;
const T3=[1,1,1];
/* галявина: небо, пагорби, дерева, трава; by — лінія трави */
const mead=(u,by,[g1,g2,g3]=['#8BCF52','#7CC046','#63AE33'])=>{let h=skyG(u,'#5DB9EE','#CDEEFB',by)+cloud(150,by-210,.8)+cloud(690,by-250,1)+cloud(1090,by-190,.75)+cloud(-270,by-220,.9)+cloud(1470,by-230,.9)
  +`<path d="M-3000 ${by-60} H-600 Q-380 ${by-170} -60 ${by-90} Q160 ${by-180} 440 ${by-100} Q700 ${by-190} 960 ${by-90} Q1220 ${by-180} 1500 ${by-80} L4200 ${by-60} V${by+40} H-3000Z" fill="#8FC9B4"/><path d="M-3000 ${by-20} H-500 Q-200 ${by-90} 120 ${by-34} Q460 ${by-100} 800 ${by-34} Q1140 ${by-100} 1500 ${by-24} H4200 V${by+40} H-3000Z" fill="#A5D878"/>`;
  for(let i=-3;i<8;i++){const x=i*236+(i&1?50:0),k=i&1?.8:1;h+=trunk(`M${x-9*k} ${by+8} Q${x-5*k} ${by-30*k} ${x-7*k} ${by-60*k} H${x+7*k} Q${x+5*k} ${by-30*k} ${x+10*k} ${by+8}Z`,'')+crown([[x-24*k,by-66*k,30*k],[x+24*k,by-64*k,29*k],[x,by-96*k,34*k]],i%3?'#4CAF50':'#6BBF45')}
  return h+`<path d="M-3000 ${by} H4200 V4000 H-3000Z" fill="${g1}"/><path d="M-3000 ${by} H4200 V${by+16} H-3000Z" fill="${g2}"/>${[...Array(26)].map((_,i)=>`<ellipse cx="${-560+(i%9)*260+(Math.floor(i/9)&1)*130}" cy="${by+110+Math.floor(i/9)*210}" rx="118" ry="24" fill="${g2}" fill-opacity=".55"/>`).join('')}${blades([...Array(66)].map((_,i)=>[-560+(i*173)%2250,by+44+(i*97)%760]),g3)}`};
const posy=a=>a.map(([x,y],i)=>flower(x,y,['#FF7EA8','#FFC83D','#fff','#C48BFF'][i%4])).join('');
/* кімната: шпалери, підлога; y — плінтус */
const room=(y,c,c2,fl='#D9A877',gr='#B98450')=>`${full(c)}<g fill="${c2}">${[...Array(16)].map((_,i)=>`<rect x="${-700+i*170}" y="-1200" width="84" height="${y+1200}"/>`).join('')}</g><g fill="#fff" fill-opacity=".45">${[...Array(56)].map((_,i)=>`<circle cx="${-658+(i%14)*170}" cy="${y-90-Math.floor(i/14)*190-(i&1)*90}" r="9"/>`).join('')}</g>${floor(600,y,fl,gr)}<rect x="-3000" y="${y-34}" width="7200" height="38" fill="#FFF7E6" stroke="#CFB68E" stroke-width="3"/>${shd(`M-3000 ${y+4} H4200 V${y+22} H-3000Z`,.14)}`;
const rug=(x,y,rx,ry,c)=>`<ellipse cx="${x+5}" cy="${y+9}" rx="${rx}" ry="${ry}" fill="#2b1f4a" fill-opacity=".15"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${dk(c,.25)}" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="${rx*.86}" ry="${ry*.8}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-dasharray="20 16"/><ellipse cx="${x}" cy="${y}" rx="${rx*.6}" ry="${ry*.54}" fill="${lt(c,.28)}"/>`;
const hearts=(G,x,y)=>[-1,0,1].forEach((k,i)=>G.later(()=>{const h=G.add(`<path d="${heartP(0,0,2.1)}" fill="#FF6F9A" ${stk(3)}/>`).put(x+k*34,y,.3);h.el.style.pointerEvents='none';h.fly({y:y-80-i*14,s:1.1},700,()=>h.del())},i*110));
/* спільне: предмети P → цілі T. o.t(i) o.p(i) — малюнки, S.ord — порядок предметів, S.put — що вже на місці, o.at(i) — куди стає */
const match=(G,S,o)=>{
  const ts=o.T.map(([x,y,s],i)=>{const n=G.add(o.t(i)).put(x,y,s);G.tap(n,()=>{n.play('wig');o.hi&&o.hi(i)});return n}),ps=[];
  S.ord.forEach((i,j)=>{const at=o.T[i]&&o.at(i);if(S.put[i]){if(!o.eat)G.add(o.p(i)).put(...at).el.style.pointerEvents='none';return}
    const n=ps[i]=G.add(o.p(i)).put(...o.P[j]);
    G.drag(n,{tap:()=>{n.play('wig');(o.tap||o.hi||yep)(i)},drop:()=>{
      let t=-1,b=1e9;o.T.forEach(([x,y],k)=>{const d=Math.hypot(n.x-x,(n.y-y)*.9);if(d<b){b=d;t=k}});if(b>o.r)return false;
      if(t!==i){ts[t].play('wig');o.no(i,t);return false}
      S.put[i]=1;G.lock(n);n.fly({x:at[0],y:at[1],s:at[2]},280,()=>{sfx.ding();G.star(at[0],at[1]-20,12);ts[i].play('yes');o.ok&&o.ok(i,n,ts[i])});o.yes?o.yes(i):yep();
      if(S.put.every(Boolean)){G.help=null;G.next(o.done,o.ms||1500)}return true}})});
  G.help=()=>{const i=S.ord.find(z=>o.T[z]&&!S.put[z]);return i==null?null:{x:ps[i].x,y:ps[i].y,x2:o.T[i][0],y2:o.T[i][1]}};
  return ts};
const mix3=()=>{let o;do o=shuffle([0,1,2]);while(o.join()==='0,1,2');return o};
const row=(p,yl,yp,sl,sp)=>p?[140,400,660].map(x=>[x,yp,sp]):[215,600,985].map(x=>[x,yl,sl]);

/* ---- Мама й дитинча ---- */
const BUSH=`${cast('<ellipse cx="0" cy="44" rx="92" ry="12"/>',4,6,.2)}${crown([[-52,14,40],[52,14,40],[0,-6,50],[-24,26,34],[26,26,34]],'#4FB04A')}${[[-46,2],[34,-16],[4,28],[62,24],[-14,-30]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g fill="${i&1?'#FFD9E6':'#fff'}" stroke="#D98BA8" stroke-width="1.6">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-6" r="4.6" transform="rotate(${a})"/>`).join('')}</g><circle r="3.6" fill="#FFC83D"/></g>`).join('')}`;
const BOW=`<g ${stk(2.6)}><path d="M0 0 Q-20 -16 -22 0 Q-20 14 0 0Z M0 0 Q20 -16 22 0 Q20 14 0 0Z" fill="#FF6F9A"/><circle r="5.5" fill="#FF9CBB"/></g>`;
const BOWAT={cat:[-24,-34],dog:[0,-40],duck:[20,-36],bunny:[-15,-18],bear:[-24,-38],frog:[0,-26],turtle:[34,-22],sheep:[-26,-38],horse:[-10,-40],cow:[-22,-28],fish:[-4,-22],monkey:[0,-36],lion:[0,-38]};
more('sort',{id:'mama',n:'Мама й малюк',c:'#FFD0DC',svg:()=>tile(`<path d="M0 150 Q100 130 200 150 V200 H0Z" fill="#8BCF52"/>`+tg(76,92,1.35,cenS('sheep')+tg(...BOWAT.sheep,.8,BOW))+tg(152,130,.66,cenS('sheep'))+`<path d="${heartP(150,50,2.4)}" fill="#FF6F9A" ${stk(3)}/>`),run:()=>{
  const G=mk('sort'),all=shuffle(['cat','dog','duck','bunny','bear','frog','sheep','cow','horse','turtle']),S={r:0,step:0};
  const deal=()=>{S.v=all.splice(0,3);S.ord=mix3();S.open=[0,0,0];S.put=[0,0,0];S.step=0};deal();
  const mum=i=>cenS(S.v[i])+tg(...BOWAT[S.v[i]],.8,BOW);
  const build=p=>{G.clear();const M=row(p,320,330,2.5,2.15),B=row(p,628,800,1.36,1.36);
    if(S.step){match(G,S,{T:M,P:B,r:p?190:230,t:mum,p:i=>cenS(S.v[i]),at:i=>[M[i][0]+(p?74:104),M[i][1]+(p?86:92),1.02],hi:i=>say(voice(S.v[i])),no:()=>say('Це не моя мама.'),yes:i=>say(voice(S.v[i])),ok:(i)=>hearts(G,M[i][0]+20,M[i][1]-90),
      done:()=>{if(S.r){G.win('Усі малята з мамами!',400);return}S.r=1;deal();build(G.p);G.ask('Малята сховалися! Натисни на кущик!')}});return}
    M.forEach(([x,y,s],i)=>{const n=G.add(mum(i)).put(x,y,s);G.tap(n,()=>{n.play('wig');say(voice(S.v[i]))})});
    B.forEach(([x,y,s],j)=>{const i=S.ord[j],b=G.add(cenS(S.v[i])).put(x,S.open[j]?y:y-46,s);b.el.style.pointerEvents='none';if(S.open[j])return;
      const q=G.add(BUSH).put(x,y+18,1.35);G.tap(q,()=>{if(S.open[j])return;S.open[j]=1;G.lock(q);sfx.boing();say(voice(S.v[i]));q.fly({s:.1,y:y+80},380,()=>q.del());b.fly({y:y-120},240,()=>b.fly({y},260));
        if(S.open.every(Boolean)){G.help=null;G.next(()=>{S.step=1;build(G.p);G.ask('Відведи малят до мам!')},1100)}})});
    G.help=()=>{const j=S.open.indexOf(0);return j<0?null:{x:B[j][0],y:B[j][1]+10}}};
  G.scene(p=>mead('ma',p?250:215)+posy(p?[[60,560],[270,520],[540,560],[745,530],[90,950],[700,960],[400,-900]]:[[60,500],[410,480],[800,490],[1150,500],[-220,560],[1420,540],[-330,330],[1510,330]]),build);
  G.later(()=>G.ask('Малята сховалися! Натисни на кущик!'),350);
}});

/* ---- Хто що їсть ---- */
const FOOD={
bone:`<path d="M-26 -8 Q-44 -26 -48 -8 Q-60 0 -46 10 Q-42 28 -24 12 L24 10 Q42 28 47 10 Q60 0 48 -9 Q43 -27 25 -9Z" fill="#FFF6E2" ${stk(3)}/>${shd('M-24 4 H25 Q42 20 46 8 Q42 26 24 11 L-24 12 Q-42 26 -46 9 Q-42 18 -24 4Z',.13)}${lit('M-40 -8 Q-34 -14 -26 -6 L20 -7 V-3 L-28 -2 Q-36 -6 -40 -8Z',.8)}`,
honey:`<path d="M-34 -20 Q-42 0 -36 24 Q-32 40 0 40 Q32 40 36 24 Q42 0 34 -20Z" fill="#F6A623" ${stk(3)}/><rect x="-38" y="-32" width="76" height="15" rx="7" fill="#FFF3D0" ${stk(3)}/><path d="M-30 -32 Q-26 -46 0 -46 Q26 -46 30 -32Z" fill="#FF8FB1" ${stk(3)}/><path d="M-26 -8 H26 V22 H-26Z" fill="#FFF9E6" ${stk(2.6)}/><g transform="translate(0 7)"><ellipse rx="13" ry="9" fill="#FFD23F" ${stk(2.2)}/><path d="M-4 -8 V8 M4 -8 V8" ${stk(3.4)}/><path d="M-3 -8 Q-10 -20 -14 -10 M3 -8 Q10 -20 14 -10" fill="#DDF3FF" ${stk(1.8)}/></g>${lit('M-32 -14 Q-36 4 -32 20 L-29 20 V-14Z',.6)}`,
banana:`<path d="M-40 -14 Q-20 30 34 14 Q44 10 42 2 Q14 4 -8 -30 Q-12 -40 -22 -36 Q-20 -28 -40 -14Z" fill="#FFD93B" ${stk(3)}/><path d="M-22 -36 Q-20 -46 -10 -44 L-8 -31Z" fill="#8A6A32" ${stk(2.4)}/><path d="M36 13 Q46 10 43 2 L37 3Z" fill="#8A6A32" ${stk(2)}/>${shd('M-39 -13 Q-20 30 34 14 L38 11 Q-12 18 -34 -18Z',.16)}${lit('M-14 -26 Q4 2 34 5 Q2 8 -18 -20Z',.65)}`,
hay:`<path d="M-44 34 Q-36 -10 -4 -22 Q34 -14 44 34Z" fill="#8FD14F" ${stk(3)}/><g fill="none" stroke="#4F9A2E" stroke-width="4.4" stroke-linecap="round"><path d="M-30 32 Q-32 -6 -44 -22 M-18 32 Q-20 -12 -24 -36 M-4 32 Q-4 -10 4 -42 M10 32 Q14 -10 24 -34 M24 32 Q30 -4 44 -20"/></g><g fill="none" stroke="#C6EE8D" stroke-width="3" stroke-linecap="round"><path d="M-24 32 Q-26 4 -34 -10 M-11 32 Q-12 -6 -12 -26 M4 32 Q6 0 14 -24 M18 32 Q22 6 33 -8"/></g><g fill="#fff" stroke="#D98BA8" stroke-width="1.5"><circle cx="4" cy="-42" r="6"/><circle cx="-24" cy="-36" r="6"/></g><circle cx="4" cy="-42" r="2.6" fill="#FFC83D"/><circle cx="-24" cy="-36" r="2.6" fill="#FFC83D"/>`,
milk:`<path d="M-46 0 H46 Q42 34 22 38 H-22 Q-42 34 -46 0Z" fill="#6FB9F2" ${stk(3)}/><ellipse cx="0" cy="0" rx="46" ry="13" fill="#4E9BDA" ${stk(3)}/><ellipse cx="0" cy="2" rx="38" ry="9" fill="#fff"/>${lit('M-40 10 Q-36 28 -24 33 L-20 33 Q-32 24 -34 10Z',.5)}<path d="${heartP(4,22,1.1)}" fill="#fff" stroke="none"/>`,
nut:`<path d="M-24 -8 Q-24 32 0 40 Q24 32 24 -8Z" fill="#D99A55" ${stk(3)}/><path d="M-30 -8 Q-28 -32 0 -32 Q28 -32 30 -8 Q0 2 -30 -8Z" fill="#8A5A34" ${stk(3)}/><path d="M0 -32 Q0 -42 8 -46" fill="none" ${stk(5)}/>${lit('M-17 -2 Q-17 18 -7 30 L-4 30 Q-12 14 -11 -1Z',.55)}<g fill="none" stroke="#6B4425" stroke-width="2"><path d="M-18 -22 L-10 -8 M-4 -28 L4 -6 M10 -27 L18 -9 M16 -24 L-14 -8 M2 -30 L-26 -14"/></g>`,
carrot:cen('carrot'),apple:cen('apple')};
const EATS=[['bunny','carrot'],['dog','bone'],['bear','honey'],['monkey','banana'],['cow','hay'],['cat','milk'],['hedgehog','apple']];
const PLATE=`<ellipse cx="4" cy="10" rx="62" ry="15" fill="#2b1f4a" fill-opacity=".17"/><ellipse cx="0" cy="4" rx="60" ry="15" fill="#fff" ${stk(3)}/><ellipse cx="0" cy="2" rx="42" ry="9" fill="#DCEBF5"/>`;
const HANDP=`<g ${stk(3.4)}><path d="M-22 52 V18 Q-40 6 -34 -4 Q-26 -8 -18 4 V-34 Q-18 -44 -9 -44 Q-1 -44 -1 -34 V-42 Q0 -52 8 -52 Q16 -52 16 -42 V-32 Q18 -42 26 -40 Q33 -38 32 -28 V-18 Q38 -24 44 -18 Q47 -14 45 -4 Q42 22 28 34 V52Z" fill="#FFD9BD"/><path d="M-1 -34 V-8 M16 -32 V-8 M32 -18 V-4" fill="none" stroke-width="2.6"/><rect x="-28" y="44" width="62" height="22" rx="8" fill="#FF8FB1"/></g>`;
more('sort',{id:'food',n:'Хто що їсть',c:'#FFE3A8',svg:()=>tile(tg(74,84,1.4,cenS('bunny'))+tg(146,146,.9,cenS('carrot'))+tg(150,60,.72,`<circle r="46" fill="#fff" ${stk(4)}/>${FOOD.honey}`)),run:()=>{
  const G=mk('sort'),all=shuffle(EATS),S={r:0,step:0,rub:0};
  const deal=()=>{S.v=all.splice(0,3);S.x=S.r?all[0][1]:null;S.ord=shuffle(S.r?[0,1,2,3]:[0,1,2]);if(!S.r)S.ord=mix3();S.put=[0,0,0]};deal();
  const build=p=>{G.clear();
    if(S.step){const id=S.v[S.who][0],X=p?400:600,Y=p?430:350,s=p?4.3:4,n=G.add(cenS(id)).put(X,Y,s);n.el.style.pointerEvents='none';
      const HS=[0,1,2,3,4].map(j=>{const n=G.add(`<path d="${heartP(0,0,2.4)}" fill="#fff" fill-opacity=".75" stroke="#C9A2B4" stroke-width="3" stroke-dasharray="7 6"/><path class="hf" d="${heartP(0,0,2.4)}" fill="#FF5F8F" ${stk(3)}/>`).put(X+(j-2)*96,Y+s*50+(p?66:56),1.9);n.el.style.pointerEvents='none';return n}),
        meter=()=>HS.forEach((n,j)=>n.el.querySelector('.hf').style.display=S.rub*5>j+.99?'':'none');meter();   // п'ять сердечок: видно, скільки ще погладити
      const h=G.add(HANDP).put(p?610:960,p?830:560,1.7);
      G.tool={n:h,move:(q,d)=>{if(S.rub>=1||Math.abs(q.x-X)>s*46||Math.abs(q.y-Y)>s*50)return;const a=Math.floor(S.rub*5);S.rub+=d/1500;if(S.rub>.72)S.rub=1;if(Math.floor(S.rub*5)>a){meter();hearts(G,X+rnd(-90,90),Y-90);tone(520+S.rub*260,.12,'sine',.08);n.play('yes')}
        if(S.rub>=1){G.lock(h);h.fly(h.home,400);G.help=null;say(pick(['Ах, як приємно!','Дякую, Еммо!']));G.win('Усі наїлися!',1900)}}};
      G.todo=()=>S.rub>=1?[]:[{x:X,y:Y,r:s*42,v:1-S.rub}];G.help=()=>S.rub>=1?null:{x:X-70,y:Y+40,x2:X+70,y2:Y+40,rub:1};return}
    const A=row(p,300,330,2.35,2.1),F=S.r?(p?[110,300,500,690].map((x,i)=>[x,810+(i&1)*36,1.36]):[240,480,720,960].map(x=>[x,630,1.4])):row(p,630,820,1.45,1.45),fd=i=>`<ellipse cx="4" cy="44" rx="44" ry="8" fill="#2b1f4a" fill-opacity=".18"/>`+FOOD[i<3?S.v[i][1]:S.x];
    A.forEach(([x,y])=>G.add(PLATE).put(x,y+(p?150:158),1.5).el.style.pointerEvents='none');
    const ts=match(G,S,{T:A,P:F,r:p?200:235,eat:1,t:i=>cenS(S.v[i][0]),p:fd,at:i=>[A[i][0],A[i][1]+(p?122:130),.95],hi:i=>say(i<3?voice(S.v[i][0]):'Ням-ням!'),tap:()=>say('Ням-ням!'),no:()=>say('Я це не їм.'),yes:()=>say(pick(['Ням-ням!','Смачно!','Ммм, смакота!'])),
      ok:(i,n,t)=>{[1,2,3].forEach(k=>G.later(()=>{if(n.gone)return;tone(180+k*30,.07,'square',.05);t.play('yes');n.fly({s:.95-k*.3+.01,y:n.y-14},140,()=>{if(k===3)n.del()})},k*230))},ms:1900,
      done:()=>{if(!S.r){S.r=1;deal();build(G.p);G.ask('Погодуй звірят!');return}S.step=1;S.who=rnd3();build(G.p);G.ask('Погладь друга!')}})};
  const rnd3=()=>Math.floor(Math.random()*3);
  G.scene(p=>mead('fo',p?210:170,['#9AD65C','#8ACB4E','#6DB23C'])+`${cast(`<rect x="-3000" y="${p?690:520}" width="7200" height="90"/>`,0,-10,.12)}<path d="M-3000 ${p?700:530} H4200 V4000 H-3000Z" fill="#F7E3BE"/><g fill="#F2A7A0" fill-opacity=".55">${[...Array(18)].map((_,i)=>`<rect x="${-640+i*140}" y="${p?700:530}" width="70" height="3000"/>`).join('')}${[...Array(8)].map((_,i)=>`<rect x="-3000" y="${(p?760:590)+i*140}" width="7200" height="70"/>`).join('')}</g><path d="M-3000 ${p?700:530} ${[...Array(120)].map(()=>'q30 26 60 0').join(' ')}" fill="#fff" stroke="#E3C893" stroke-width="3"/>`+posy(p?[[46,470],[270,440],[530,450],[760,470]]:[[40,400],[405,380],[795,390],[1165,400],[-210,420],[1400,430]]),build);
  G.later(()=>G.ask('Погодуй звірят!'),350);
}});

/* ---- Знайди тінь ---- */
const sil=(h,c='#4B3F6B')=>h.replace(/fill="#[0-9a-fA-F]{3,6}"/g,`fill="${c}"`).replace(/stroke="[^"]+"/g,`stroke="${c}"`).replace(/<text.*?<\/text>/g,'').replace(/fill-opacity="[^"]+"/g,'fill-opacity="0"').replace(/opacity="[^"]+"/g,'opacity="0"');
const SHOWS=['cat','duck','fish','butterfly','giraffe','umbrella','car','key','snail','crab','bunny','horse','t_ice','mushroom','x_whale','bear','star'];
const frame=(h,c='#FFF6DC')=>`${cast('<rect x="-66" y="-66" width="132" height="132" rx="18"/>',4,7,.2)}<rect x="-66" y="-66" width="132" height="132" rx="18" fill="#C98F55" ${stk(3)}/><rect x="-55" y="-55" width="110" height="110" rx="10" fill="${c}" stroke="#8A5A34" stroke-width="2.4"/>${shd('M-54 -45 Q-54 -54 -45 -54 H45 Q54 -54 54 -45 H-44 V54 Q-54 54 -54 45Z',.1)}${lit('M-60 -60 H60 V-57 H-57 V60 H-60Z',.35)}${h}`;
more('sort',{id:'shadow',n:'Знайди тінь',c:'#D5CCF6',svg:()=>tile(tg(66,88,1.15,cenS('duck'))+tg(138,116,1.15,sil(cen('duck')))),run:()=>{
  const G=mk('sort'),all=shuffle(SHOWS),S={r:0,ok:0};
  const deal=()=>{S.v=all.splice(0,3);S.ord=mix3();S.put=[0,0,0];S.q=Math.floor(Math.random()*3)};deal();
  const name=i=>{const s=cap(ART[S.v[i]].n)+'!';say(ART[S.v[i]].say||(KNOWN.includes(S.v[i])?s:'Привіт!'))},KNOWN=['cat','bunny','fish','bear','mushroom','t_ice'];
  const build=p=>{G.clear();
    if(S.r<2){const A=row(p,265,320,2.3,1.85),B=row(p,600,790,1.6,1.6);
      match(G,S,{T:A,P:B,r:p?190:225,t:i=>frame(S.put[i]?'':sil(cen(S.v[i]))),p:i=>cenS(S.v[i]),at:i=>[A[i][0],A[i][1],A[i][2]*1],hi:i=>S.put[i]?name(i):say('Чия це тінь?'),tap:name,no:()=>say('Це інша тінь.'),
        done:()=>{S.r++;deal();build(G.p);G.ask(S.r<2?'Знайди кожному його тінь!':'Чия це тінь?')}});return}
    const id=S.v[S.q],X=p?400:350,Y=p?300:370,s=p?4:4.4,sc=G.add(`${cast('<rect x="-66" y="-62" width="132" height="124" rx="12"/>',4,7,.2)}<rect x="-66" y="-62" width="132" height="124" rx="12" fill="#FFF9E4" ${stk(1.8)}/><ellipse cx="0" cy="0" rx="58" ry="54" fill="#FFF0B8"/><rect x="-71" y="-68" width="142" height="10" rx="5" fill="#B9783F" ${stk(1.6)}/><rect x="-71" y="57" width="142" height="9" rx="4.5" fill="#B9783F" ${stk(1.6)}/>`+(S.ok?cen(id):sil(cen(id)))).put(X,Y,s);
    G.tap(sc,()=>sc.play('wig'));if(S.ok)return;
    const P=p?[[140,810],[400,810],[660,810]]:[[820,215],[1050,380],[820,560]],ns=S.ord.map((i,j)=>{const n=G.add(frame(cenS(S.v[i]),'#EAF7FF')).put(...P[j],p?1.7:1.42);
      G.tap(n,()=>{if(S.ok)return;if(i!==S.q){n.play('wig');sfx.boop();say('Це інша тінь.');return}S.ok=1;G.help=null;G.lock(n);yep();n.fly({x:X,y:Y,s},600,()=>{sfx.ding();G.star(X,Y,16);G.win('Усі тіні знайшлися!',1100)})});return n});
    G.help=()=>{if(S.ok)return null;const j=S.ord.indexOf(S.q);return{x:P[j][0],y:P[j][1]}}};
  G.scene(p=>room(p?640:470,'#B9A8EC','#AC99E4')+rug(p?400:600,p?830:640,p?390:560,p?110:86,'#7E6BD0'),build);
  G.later(()=>G.ask('Знайди кожному його тінь!'),350);
}});

/* ---- Хто де живе ---- */
const hole=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4A3527"/><path d="M${x-rx} ${y} A${rx} ${ry} 0 0 1 ${x+rx} ${y} A${rx} ${ry*.8} 0 0 0 ${x-rx} ${y}Z" fill="#2E1F16"/>`;
const HOME={
dog:`${cast('<rect x="-74" y="-20" width="148" height="120"/>',10,4,.18)}${wall(-74,-24,148,122,'#F2B567')}<path d="M-40 98 V40 A40 40 0 0 1 40 40 V98Z" fill="#5A3B26" ${stk(4)}/><path d="M-38 96 V40 A38 38 0 0 1 38 40 A44 34 0 0 0 -28 46 V96Z" fill="#3C2618"/>${roof(-98,98,-14,-96,'#D5484C')}<rect x="-32" y="-26" width="64" height="22" rx="8" fill="#FFF6E2" ${stk(3)}/><g transform="translate(0 -15) scale(.36)">${FOOD.bone}</g>`,
bird:`${trunk('M-120 100 Q-70 60 -84 -96 H-46 Q-52 10 -20 100Z','')}<path d="M-62 34 Q0 52 104 28" fill="none" stroke="#7A5130" stroke-width="20" stroke-linecap="round"/><path d="M-62 32 Q0 50 104 26" fill="none" stroke="#A9713F" stroke-width="11" stroke-linecap="round"/>${crown([[-96,-70,34],[-54,-92,38],[-20,-62,28],[96,-4,22],[116,14,18]],'#58B24C')}<path d="M-34 0 Q-30 46 26 46 Q82 46 86 0Z" fill="#C98F55" ${stk(3.4)}/><ellipse cx="26" cy="0" rx="60" ry="14" fill="#7E5229" ${stk(3.4)}/><g fill="none" stroke="#8A5A34" stroke-width="3.4" stroke-linecap="round"><path d="M-28 14 L10 24 M-20 28 L30 16 M4 38 L58 20 M30 32 L78 12 M-6 18 L40 36 M52 34 L74 22"/></g><g fill="none" stroke="#F1CB92" stroke-width="2.6" stroke-linecap="round"><path d="M-24 20 L14 14 M20 28 L62 28 M0 32 L26 40 M48 14 L82 6"/></g>`,
fish:`<ellipse cx="6" cy="98" rx="100" ry="12" fill="#2b1f4a" fill-opacity=".2"/><path d="M-60 -76 Q-112 -30 -98 40 Q-88 92 -50 98 H50 Q88 92 98 40 Q112 -30 60 -76Z" fill="#CDEFFB" ${stk(4)}/><path d="M-98 -20 Q-104 30 -84 74 Q-72 94 -50 95 H50 Q72 94 84 74 Q104 30 98 -20 Q50 -8 0 -20 Q-50 -32 -98 -20Z" fill="#53BDE8"/><path d="M-88 66 Q-40 56 0 66 Q44 76 88 64 Q78 94 50 95 H-50 Q-78 92 -88 66Z" fill="#F2D59B"/><g fill="none" stroke="#3E9B53" stroke-width="7" stroke-linecap="round"><path d="M-62 70 Q-74 40 -58 18 M-46 72 Q-40 50 -50 34 M62 70 Q72 44 58 26"/></g><circle cx="38" cy="76" r="9" fill="#F39A7E" ${stk(2.4)}/><circle cx="54" cy="80" r="6" fill="#C9B8EE" ${stk(2.4)}/><ellipse cx="0" cy="-78" rx="64" ry="12" fill="#E8FAFF" ${stk(4)}/>${lit('M-84 -14 Q-90 30 -74 62 L-66 62 Q-78 26 -72 -14Z',.6)}<g fill="#fff" fill-opacity=".75"><circle cx="30" cy="-4" r="5"/><circle cx="38" cy="12" r="3.4"/><circle cx="-24" cy="4" r="4"/></g>`,
bunny:`<ellipse cx="4" cy="98" rx="124" ry="13" fill="#2b1f4a" fill-opacity=".17"/><path d="M-122 98 Q-110 -50 0 -56 Q110 -50 122 98Z" fill="#6DBB45" ${stk(4)}/><path d="M-104 60 Q-84 -40 0 -46 Q40 -46 66 -24 Q0 -30 -44 0 Q-84 28 -104 60Z" fill="#fff" fill-opacity=".22"/><path d="M-56 98 V62 A56 58 0 0 1 56 62 V98Z" fill="#B58552" ${stk(4)}/><path d="M-42 98 V64 A42 44 0 0 1 42 64 V98Z" fill="#4A3324"/><path d="M-42 90 V64 A42 44 0 0 1 42 64 A48 34 0 0 0 -30 70Z" fill="#2E1F16"/>${blades([[-96,46],[-70,2],[62,0],[88,46],[-24,-30],[24,-34]],'#3F8F2C')}<g transform="translate(-84 88) scale(.8)">${flower(0,0,'#FF7EA8')}</g><g transform="translate(84 90) scale(.8)">${flower(0,0,'#FFC83D')}</g>`,
bear:`<ellipse cx="4" cy="98" rx="126" ry="13" fill="#2b1f4a" fill-opacity=".19"/><path d="M-122 98 L-114 30 L-84 -26 L-40 -70 L14 -84 L66 -58 L104 -6 L122 98Z" fill="#A9A6B8" ${stk(4)}/><path d="M-84 -26 L-40 -70 L14 -84 L-8 -44 L-60 -14Z M66 -58 L104 -6 L84 14 L46 -30Z" fill="#C9C6D6"/><path d="M-114 30 L-84 -26 L-60 -14 L-76 98 H-122Z M104 -6 L122 98 H88 L84 14Z" fill="#8A86A0"/><path d="M-58 98 V52 A58 62 0 0 1 58 52 V98Z" fill="#4A3F5E" ${stk(4)}/><path d="M-56 96 V52 A56 60 0 0 1 56 52 A62 46 0 0 0 -44 60 V96Z" fill="#30273F"/><path d="M-100 98 Q-90 70 -66 80 Q-50 84 -52 98Z M56 98 Q60 74 82 80 Q104 84 106 98Z" fill="#6BBF45" ${stk(3)}/><g fill="none" stroke="#77738D" stroke-width="3"><path d="M-30 -60 L-22 -44 L-30 -30 M40 -60 L34 -46"/></g>`,
horse:`${cast('<rect x="-104" y="-20" width="208" height="120"/>',10,4,.18)}${wall(-104,-24,208,122,'#D9534F',0)}<g stroke="#A83A38" stroke-width="3"><path d="M-78 -22 V96 M-52 -22 V96 M52 -22 V96 M78 -22 V96"/></g>${roof(-124,124,-14,-100,'#8D5B3A')}<rect x="-54" y="-2" width="108" height="100" fill="#4A3324" ${stk(4)}/><path d="M-52 0 H52 V14 H-40 V96 H-52Z" fill="#2E1F16"/><path d="M-50 96 Q-40 74 -18 82 Q0 68 18 82 Q40 74 50 96Z" fill="#F2CE6B" ${stk(2.6)}/><g fill="none" stroke="#FFF7E6" stroke-width="9"><path d="M-59 98 V-7 H59 V98"/></g><circle cx="0" cy="-48" r="15" fill="#FFF7E6" ${stk(3)}/><path d="M-6 -42 V-50 A6 6 0 0 1 6 -50 V-42" fill="none" stroke="#8D5B3A" stroke-width="4"/>`,
duck:`<g transform="translate(0 40)">${pond(0,14,104,44)}</g><g fill="none" stroke="#4E9A3A" stroke-width="7" stroke-linecap="round"><path d="M-92 66 Q-96 10 -84 -34 M-76 70 Q-72 24 -62 -12 M88 60 Q92 14 82 -22"/></g><g fill="#8A5A34" ${stk(2.6)}><rect x="-91" y="-60" width="13" height="34" rx="6"/><rect x="-68" y="-36" width="12" height="30" rx="6"/><rect x="76" y="-46" width="12" height="30" rx="6"/></g><g transform="translate(46 70)"><ellipse rx="26" ry="9" fill="#5DB548" ${stk(2.6)}/><circle cx="4" cy="-7" r="7" fill="#FFB3CF" ${stk(2)}/></g>`};
const HAT={dog:[0,56,.92],bird:[26,-34,.8],fish:[2,20,.95],bunny:[0,62,.84],bear:[0,58,.98],horse:[0,46,1],duck:[-8,40,.86]};   // де в хатці стає звірятко
const MOON=`<circle r="96" fill="#FFF3B0" fill-opacity=".14"/><circle r="76" fill="#FFF3B0" fill-opacity=".16"/><circle r="56" fill="#FFF0B0" stroke="#D9B85A" stroke-width="3"/><path d="M36 -42 A56 56 0 0 1 -30 47 A64 64 0 0 0 36 -42Z" fill="#E9CB74" fill-opacity=".6"/><g fill="#E5C878" fill-opacity=".7"><circle cx="-20" cy="-18" r="9"/><circle cx="14" cy="-28" r="5"/><circle cx="-6" cy="20" r="7"/></g><g transform="translate(0 4)" fill="none" ${stk(3)}><path d="M-22 0 q7 7 14 0 M8 0 q7 7 14 0 M-6 14 q6 6 12 0"/></g>`;
more('sort',{id:'home',n:'Хто де живе',c:'#BFE6F5',svg:()=>tile(`<path d="M0 158 H200 V200 H0Z" fill="#8BCF52"/>`+tg(86,100,.82,HOME.dog)+tg(156,140,.8,cenS('dog'))),run:()=>{
  const G=mk('sort'),all=shuffle(Object.keys(HOME)),S={r:0,step:0,night:0};
  const deal=()=>{S.v=all.splice(0,3);S.ord=mix3();S.put=[0,0,0]};deal();
  const build=p=>{G.clear();const A=row(p,340,350,1.5,1.12),B=row(p,628,800,1.5,1.45),at=i=>{const [dx,dy,s]=HAT[S.v[i]],[x,y,k]=A[i];return[x+dx*k,y+dy*k,s*k]},sun=p?[640,130]:[1090,128];
    if(!S.step){match(G,S,{T:A,P:B,r:p?200:230,t:i=>HOME[S.v[i]],p:i=>cenS(S.v[i]),at,hi:i=>say(S.put[i]?voice(S.v[i]):'Хто тут живе?'),tap:i=>say(voice(S.v[i])),no:()=>say('Я живу не тут.'),
      done:()=>{if(!S.r){S.r=1;deal();build(G.p);G.ask('Відведи всіх додому!');return}S.step=1;build(G.p);G.ask('Час спати! Натисни на сонечко!')}});return}
    if(S.night){const d=G.add(`<rect x="-3000" y="-3000" width="7200" height="7000" fill="#16265C" fill-opacity=".62"/>`).put(0,0,1);d.el.style.pointerEvents='none';[[120,90],[300,170],[470,80],[700,150],[880,70],[-150,130],[1320,100],[-300,60],[1480,170],[560,-60],[200,-90],[60,-190],[420,-170],[700,-220]].forEach(([x,y],i)=>G.add(spk(0,0,i%3?13:19,'#FFF3B0')).put(x,y,1).el.style.pointerEvents='none')}
    A.forEach(([x,y,s],i)=>{const h=G.add(HOME[S.v[i]]).put(x,y,s);if(S.night)h.el.style.pointerEvents='none';G.add(cenS(S.v[i])).put(...at(i)).el.style.pointerEvents='none';
      if(S.night)[0,1,2].forEach(k=>G.later(()=>{const z=G.add(`<path d="M-9 -10 H9 L-9 10 H9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).put(x+34*s,y-10,.5);z.el.style.pointerEvents='none';z.fly({x:x+80*s,y:y-120*s,s:1.7},1300,()=>z.del())},k*600+i*220));else G.tap(h,()=>{h.play('wig');say(voice(S.v[i]))})});
    const o=G.add(S.night?MOON:sunB(0,0)).put(...sun,S.night?1:1.05);if(S.night)return;
    G.tap(o,()=>{if(S.night)return;S.night=1;G.help=null;sfx.ding();tone(660,.3,'sine',.07);tone(523,.4,'sine',.07,.3);tone(392,.6,'sine',.07,.65);build(G.p);say('На добраніч!');G.win('Усі вдома!',2600)});
    G.help=()=>S.night?null:{x:sun[0],y:sun[1]}};
  G.scene(p=>mead('ho',p?250:225)+posy(p?[[60,600],[270,560],[540,590],[745,570],[70,960],[720,965]]:[[40,540],[405,520],[795,530],[1165,545],[-220,560],[1420,540],[-330,400],[1510,410]]),build);
  G.later(()=>G.ask('Відведи всіх додому!'),350);
}});

/* ---- Картки-пари ---- */
const MEMO=['cat','dog','bunny','bear','frog','turtle','ladybug','fish','apple','mushroom','t_cake','t_cup','t_ice','t_donut','t_berry','t_cookie'];
const cardF=id=>`<rect x="-56" y="-66" width="112" height="132" rx="17" fill="#FFFDF1" ${stk(3)}/><rect x="-48" y="-58" width="96" height="116" rx="12" fill="#EAF7FF"/><circle cx="0" cy="0" r="44" fill="#fff" fill-opacity=".8"/>${cenS(id,.86)}`;
const cardB=c=>`<rect x="-56" y="-66" width="112" height="132" rx="17" fill="${c}" ${stk(3)}/><rect x="-47" y="-57" width="94" height="114" rx="12" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-dasharray="9 7"/><g fill="${lt(c,.35)}">${[[-28,-36],[28,-36],[-28,36],[28,36]].map(([x,y])=>`<path d="${heartP(x,y,1.1)}"/>`).join('')}</g><path d="${starP(0,0,30)}" fill="#FFD23F" stroke="#D9981C" stroke-width="3" stroke-linejoin="round"/>${lit('M-50 -48 Q-50 -60 -38 -60 H20 Q-34 -44 -44 10 L-50 14Z',.28)}`;
more('sort',{id:'memo',n:'Картки-пари',c:'#C6EBC5',svg:()=>tile(tg(66,98,.95,cardF('cat'),-8)+tg(136,104,.95,cardB('#4AA8E0'),8)),run:()=>{
  const G=mk('sort'),all=shuffle(MEMO),S={r:0,busy:1},col=shuffle(['#4AA8E0','#F0719A','#8E6BE0','#F29A3A']);let ns=[],PP=[];
  const deal=()=>{const v=all.splice(0,S.r?3:2);S.c=shuffle([...v,...v]).map(id=>({id,up:1,ok:0}));S.first=-1;S.busy=1};deal();
  const face=i=>{const q=S.c[i],e=ns[i]?.el;if(!e)return;const on=q.up||q.ok;e.querySelector('.fa').style.display=on?'':'none';e.querySelector('.fb').style.display=on?'none':''};
  const flip=(i,up)=>{S.c[i].up=up;const f=ns[i]?.el.querySelector('.fl');if(!f)return;tone(up?620:420,.07,'sine',.07);f.style.transform='scaleX(.04)';G.later(()=>{face(i);const g=ns[i]?.el.querySelector('.fl');if(g)g.style.transform='scaleX(1)'},150)};
  const start=()=>{S.look=1;G.next(()=>{S.busy=0;S.look=0;S.c.forEach((q,i)=>G.later(()=>flip(i,0),i*70));G.ask('Знайди дві однакові!')},2800)};
  const hit=i=>{const q=S.c[i];if(S.busy||q.up||q.ok)return;flip(i,1);say(cap(ART[q.id].n)+'!');if(S.first<0){S.first=i;return}
    const a=S.first;S.first=-1;S.busy=1;
    if(S.c[a].id===q.id){q.ok=S.c[a].ok=1;G.later(()=>{S.busy=0;sfx.ding();[a,i].forEach(k=>{ns[k].play('yes');G.star(PP[k][0],PP[k][1],10)});yep();
      if(S.c.every(z=>z.ok)){S.busy=1;if(S.r)G.win('Усі пари знайшлися!',1500);else G.next(()=>{S.r=1;deal();build(G.p);G.ask('Запам’ятай картинки!');start()},1500)}},650)}
    else G.later(()=>{sfx.boop();flip(a,0);flip(i,0);S.busy=0},1300)};
  const build=p=>{G.clear();const n=S.c.length,s=n===4?(p?2.15:2):(p?1.95:1.95),cx=p?400:600,cy=p?510:392;
    PP=S.c.map((_,i)=>{const cols=p?2:n===4?4:3,rows=n/cols,a=i%cols,b=Math.floor(i/cols);return[cx+(a-(cols-1)/2)*(p?300:n===4?280:290),cy+(b-(rows-1)/2)*(p?(n===4?340:300):300)]});
    ns=S.c.map((q,i)=>{const k=G.add(`${cast('<rect x="-56" y="-66" width="112" height="132" rx="17"/>',4,6,.2)}<g class="fl" style="transition:transform .15s"><g class="fa">${cardF(q.id)}</g><g class="fb">${cardB(col[S.r])}</g></g>`).put(...PP[i],s);G.tap(k,()=>hit(i));return k});S.c.forEach((_,i)=>face(i));
    G.help=()=>{if(S.busy)return null;let i;if(S.first>=0)i=S.c.findIndex((q,k)=>k!==S.first&&q.id===S.c[S.first].id);else i=S.c.findIndex(q=>!q.ok);return i<0?null:{x:PP[i][0],y:PP[i][1]}}};
  G.scene(()=>PATT('#8ED2A0','#A3DDB2')+`<path d="M-900 -900 H760 L-200 1700 H-900Z" fill="#fff" fill-opacity=".1"/>`,build);
  G.later(()=>{G.ask('Запам’ятай картинки!');start()},350);
}});

/* ---- Великий, середній, маленький ---- */
const BOWL=c=>`<ellipse cx="4" cy="34" rx="46" ry="9" fill="#2b1f4a" fill-opacity=".18"/><path d="M-48 -4 H48 Q44 30 22 34 H-22 Q-44 30 -48 -4Z" fill="${c}" ${stk(3)}/><ellipse cx="0" cy="-4" rx="48" ry="13" fill="${dk(c,.18)}" ${stk(3)}/><path d="M-40 -4 Q-30 -22 0 -20 Q30 -22 40 -4 Q0 8 -40 -4Z" fill="#FFF0CC" stroke="#DDBF85" stroke-width="2"/><circle cx="-12" cy="-10" r="6" fill="#F0506E"/><circle cx="8" cy="-13" r="6" fill="#5B7BE0"/><circle cx="20" cy="-6" r="5" fill="#F0506E"/>${lit('M-42 4 Q-38 22 -24 29 L-19 29 Q-32 20 -35 5Z',.5)}<g fill="#fff" fill-opacity=".85"><circle cx="-10" cy="17" r="4"/><circle cx="6" cy="19" r="4"/><circle cx="22" cy="16" r="4"/></g>`;
const HATS=c=>`<ellipse cx="3" cy="25" rx="54" ry="9" fill="#2b1f4a" fill-opacity=".17"/><ellipse cx="0" cy="18" rx="54" ry="13" fill="${c}" ${stk(3)}/><path d="M-32 17 Q-34 -30 0 -32 Q34 -30 32 17 Q0 27 -32 17Z" fill="${lt(c,.14)}" ${stk(3)}/><path d="M-33 4 Q0 15 33 4 V17 Q0 27 -32 17Z" fill="#FF6F9A" ${stk(2.6)}/>${lit('M-24 -2 Q-22 -24 -4 -27 Q-14 -16 -16 2Z',.5)}<g transform="translate(20 9)"><g fill="#fff" stroke="#D98BA8" stroke-width="1.4">${[0,72,144,216,288].map(a=>`<circle cy="-7" r="5" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="#FFC83D"/></g>`;
const RING=(w,c)=>`<ellipse cx="4" cy="30" rx="${w}" ry="8" fill="#2b1f4a" fill-opacity=".16"/><rect x="${-w}" y="-26" width="${2*w}" height="52" rx="26" fill="${c}" ${stk(4)}/>${lit(`M${-w+16} -16 Q${-w+24} -20 ${-w+34} -20 H${w*.3} V-13 H${-w+30}Z`,.55)}${shd(`M${-w+3} 6 H${w-3} Q${w-6} 24 ${w-26} 24 H${-w+26} Q${-w+6} 24 ${-w+3} 6Z`,.13)}`;
more('sort',{id:'size',n:'Великий і малий',c:'#FFD9B0',svg:()=>tile(tg(62,96,1.24,cenS('bear'))+tg(126,118,.86,cenS('bear'))+tg(172,136,.56,cenS('bear'))),run:()=>{
  const G=mk('sort'),S={step:0,put:[0,0,0],ord:mix3(),pos:shuffle([0,1,2]),n:0},K=[1,.72,.5],bc=shuffle(['#4AA8E0','#8BC34A','#F29A3A']),hc=shuffle(['#F2C04B','#7CC7E8','#B89BEF']),rc=shuffle(['#F0506E','#F7A52B','#4FB85A','#3FA0E6','#9A6BE8']).slice(0,4),ro=shuffle([0,1,2,3]),W=[170,136,102,70];
  const build=p=>{G.clear();
    if(S.step<2){const X=p?[150,415,655]:[230,610,960],base=p?500:420,sb=p?2.9:3.3,wd=S.pos,xs=i=>X[wd.indexOf(i)],bear=i=>[xs(i),base-43*sb*K[i],sb*K[i]],hat=S.step===1;
      [0,1,2].forEach(i=>{const [x,y,s]=bear(i),n=G.add(cenS('bear')).put(x,y,s);G.tap(n,()=>{n.play('wig');say('Я ведмедик!')});S['b'+i]=n;if(hat)G.add(BOWL(bc[i])).put(x+4,base+30,(p?1.5:1.7)*K[i]+.1).el.style.pointerEvents='none'});
      const T=[0,1,2].map(i=>hat?[xs(i),bear(i)[1]-38*bear(i)[2],1]:[xs(i),base+20,1]),sz=i=>(p?1.5:1.7)*K[i]+.1,P=(p?[[160,820],[420,840],[655,820]]:[[250,632],[610,640],[950,632]]);
      const at=i=>hat?[T[i][0],T[i][1]-6*sb*K[i],sb*K[i]*.62]:[T[i][0]+4,base+30,sz(i)];
      const ps=[];S.ord.forEach((i,j)=>{const svg=(hat?HATS(hc[i]):BOWL(bc[i]))+field(120*Math.min(1,.62/K[i]));const s0=hat?sb*K[i]*.62:sz(i);if(S.put[i]){G.add(svg).put(...at(i)).el.style.pointerEvents='none';return}
        const n=ps[i]=G.add(svg).put(...P[j],s0);G.drag(n,{tap:()=>n.play('wig'),drop:()=>{if(n.y>base+(p?130:115))return false;const t=[0,1,2].reduce((b,z)=>Math.abs(xs(z)-n.x)<Math.abs(xs(b)-n.x)?z:b,0);
          if(t!==i){S['b'+t].play('wig');say(i<t?'Завелике!':'Замале!');return false}
          S.put[i]=1;G.lock(n);const a=at(i);n.fly({x:a[0],y:a[1],s:a[2]},260,()=>{sfx.ding();G.star(a[0],a[1],12);S['b'+i].play('yes')});say(hat?'Якраз!':pick(['Ням-ням!','Смачно!','Якраз!']));
          if(S.put.every(Boolean)){G.help=null;G.next(()=>{S.step++;S.put=[0,0,0];S.ord=mix3();build(G.p);G.ask(S.step===1?'А тепер капелюшки!':'Збери пірамідку!')},1500)}return true}})});
      G.help=()=>{const i=S.ord.find(z=>!S.put[z]);return i==null?null:{x:ps[i].x,y:ps[i].y,x2:T[i][0],y2:T[i][1]}};return}
    // пірамідка: від найбільшого кільця до найменшого
    const X=p?400:260,B=p?520:580,h=56,q=p?1.1:1.05;G.add(`<ellipse cx="6" cy="34" rx="200" ry="16" fill="#2b1f4a" fill-opacity=".2"/><rect x="-9" y="-290" width="18" height="300" rx="9" fill="#E9C28A" ${stk(4)}/><rect x="-190" y="0" width="380" height="32" rx="16" fill="#C98F55" ${stk(4)}/>${lit('M-172 6 H160 V12 H-172Z',.45)}`).put(X,B,q).el.style.pointerEvents='none';
    const yy=k=>B+(-26-k*h)*q;for(let k=0;k<S.n;k++)G.add(RING(W[k],rc[k])).put(X,yy(k),q).el.style.pointerEvents='none';
    if(S.n===4){const t=G.add(`<path d="${starP(0,0,44)}" fill="#FFD23F" stroke="#D9981C" stroke-width="4" stroke-linejoin="round"/>`).put(X,yy(4)-14,q);t.el.style.pointerEvents='none';t.play('yes');return}
    const P=p?[[190,700],[590,715],[210,850],[600,865]]:[[660,455],[1000,455],[660,610],[1000,610]],ns=[];
    ro.forEach((k,j)=>{if(k<S.n)return;const n=ns[k]=G.add(RING(W[k],rc[k])+field(140,100)).put(...P[j],q*.94);G.drag(n,{lift:1.05,tap:()=>n.play('wig'),drop:()=>{if(Math.abs(n.x-X)>200*q||n.y>B+50)return false;if(k!==S.n){say('Знайди найбільше кільце!');return false}
      S.n++;G.lock(n);n.fly({x:X,y:yy(k),s:q},260,()=>{sfx.ding();tone(330+k*90,.2,'sine',.08)});yep();if(S.n===4){G.help=null;G.later(()=>{build(G.p);sfx.ding();G.star(X,yy(4),16)},500);G.win('Усе за розміром!',1900)}return true}})});
    G.help=()=>S.n>3||!ns[S.n]?null:{x:ns[S.n].x,y:ns[S.n].y,x2:X,y2:yy(S.n)}};
  G.scene(p=>room(p?430:350,'#FFDDB8','#FBD0A3')+`<g>${pane(p?90:90,p?40:70,130,120)}${pane(p?560:980,p?40:70,130,120)}</g>`+rug(p?400:600,p?640:520,p?390:620,p?120:100,'#6FB6C9'),build);
  G.later(()=>G.ask('Дай кожному ведмедику миску!'),350);
}});

/* ---- Пари шкарпеток ---- */
const SOCKS=[['#FF7FA8','stripe','#fff'],['#4DB6E8','dot','#FFE066'],['#7CCB5A','heart','#fff'],['#FFB938','zig','#E8505B'],['#A884F0','star','#FFE066'],['#F2F4FA','stripe','#E8505B'],['#3FC0AE','dot','#fff']];
const sock=([c,k,b])=>`<path d="M-22 -46 H14 V4 Q14 13 23 18 L36 25 Q47 33 40 44 Q32 54 15 47 L-13 34 Q-22 29 -22 19Z" fill="${c}" ${stk(3)}/>${{stripe:`<path d="M-20.5 -24 H12.5 V-15 H-20.5Z M-20.5 -5 H12.5 V3 L13 6 H-20.5Z M-20.5 15 H19 L30 22 L-14 25 Q-19 23 -20.5 15Z" fill="${b}"/>`,dot:[[-12,-24],[5,-14],[-11,-3],[5,8],[-9,19],[11,26],[27,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.4" fill="${b}"/>`).join(''),heart:[[-4,-16,1.05],[-5,8,1.05],[18,33,.9]].map(a=>`<path d="${heartP(...a)}" fill="${b}"/>`).join(''),zig:`<path d="M-20 -14 L-12 -23 L-4 -14 L4 -23 L12 -14 M-20 4 L-12 -5 L-4 4 L4 -5 L12 4" fill="none" stroke="${b}" stroke-width="6" stroke-linejoin="round"/>`,star:[[-4,-15,12],[-5,10,12],[20,32,10]].map(a=>`<path d="${starP(...a)}" fill="${b}"/>`).join('')}[k]}<path d="M34 24 Q47 33 40 44 Q35 51 26 50 Q38 40 28 21Z" fill="${dk(c,.16)}"/><rect x="-25" y="-52" width="42" height="17" rx="7" fill="${dk(c,.14)}" ${stk(3)}/><path d="M-16 -49 V-38 M-8 -49 V-38 M0 -49 V-38 M8 -49 V-38" stroke="${dk(c,.32)}" stroke-width="1.8"/>${lit('M-18 -32 H-13 V18 Q-13 26 -8 30 Q-18 27 -18 18Z',.42)}`;
const PEG=`<g ${stk(2)}><path d="M-6 -16 H6 L4 16 H-4Z" fill="#F0C27A"/><path d="M-6 -3 H6" stroke-width="3"/></g>`;
const WASH=(on)=>`<ellipse cx="8" cy="166" rx="160" ry="16" fill="#2b1f4a" fill-opacity=".2"/><rect x="-150" y="-170" width="300" height="332" rx="24" fill="#F7FAFF" ${stk(5)}/><path d="M-147 -146 Q-147 -167 -126 -167 H126 Q147 -167 147 -146 V-108 H-147Z" fill="#8CC9EC"/>${shd('M112 -106 H147 V138 Q147 159 126 159 H100 Q112 120 112 60Z',.09)}<circle cx="96" cy="-137" r="17" fill="#fff" ${stk(3.4)}/><path d="M96 -150 V-138" ${stk(4)}/><rect x="-128" y="-152" width="92" height="30" rx="9" fill="#fff" ${stk(3)}/><circle cx="-8" cy="-137" r="8" fill="#FF6F9A"/><circle cx="18" cy="-137" r="8" fill="#7CCB5A"/><circle cx="44" cy="-137" r="8" fill="#FFD23F"/><circle cx="0" cy="24" r="112" fill="#C9D6E6" ${stk(5)}/><circle cx="0" cy="24" r="88" fill="#3E7FA8" ${stk(4)}/><g class="dr">${[0,1,2,3].map(i=>{const a=i*Math.PI/2;return `<g transform="translate(${f1(Math.cos(a)*46)} ${f1(24+Math.sin(a)*46)}) rotate(${i*90}) scale(.62)">${sock(on[i%on.length])}</g>`}).join('')}</g><path d="M-86 34 Q-44 14 0 34 Q44 54 86 34 A87 87 0 0 1 -86 34Z" fill="#9FE0F7" fill-opacity=".6"/><g fill="#fff" fill-opacity=".9">${[[-52,34,12],[-30,30,9],[24,42,12],[50,46,9],[-8,36,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${lit('M-66 -12 Q-44 -50 -6 -54 Q-38 -34 -50 0Z',.55)}`;
const BASK=`<ellipse cx="6" cy="80" rx="126" ry="14" fill="#2b1f4a" fill-opacity=".2"/><path d="M-120 -30 H120 L98 76 H-98Z" fill="#E0A763" ${stk(5)}/><g fill="none" stroke="#B57A3C" stroke-width="5">${[-8,16,40,62].map(y=>{const x=112-(y+30)*.21,k=f1(x*2/9);return `<path d="M${f1(-x)} ${y} ${[...Array(9)].map(()=>`q${f1(k/2)} 9 ${k} 0`).join(' ')}"/>`}).join('')}</g><rect x="-130" y="-46" width="260" height="26" rx="13" fill="#F0C27A" ${stk(5)}/>`;
more('sort',{id:'socks',n:'Шкарпетки',c:'#C7E3FF',svg:()=>tile(`<path d="M0 44 Q100 62 200 44" fill="none" ${stk(4)}/>`+tg(66,104,1.05,sock(SOCKS[0]))+tg(134,104,1.05,sock(SOCKS[0]))+tg(66,54,1,PEG)+tg(134,54,1,PEG)),run:()=>{
  const G=mk('sort'),S={step:0,tap:0,v:shuffle(SOCKS).slice(0,3),ord:mix3(),put:[0,0,0],in:[0,0,0]};
  const build=p=>{G.clear();
    if(!S.step){const X=p?400:600,Y=p?520:410,w=G.add(WASH(S.v)).put(X,Y,p?1.75:1.55),d=w.el.querySelector('.dr');d.style.transformOrigin='0 24px';d.style.transition='transform .8s ease-in-out';d.style.transform=`rotate(${S.tap*300}deg)`;
      G.tap(w,()=>{if(S.tap>2)return;S.tap++;d.style.transform=`rotate(${S.tap*300}deg)`;w.play('wig');noise(.5,900,.05);[0,1,2,3].forEach(k=>tone(150+S.tap*40+(k&1)*40,.14,'triangle',.08,k*.14));
        [0,1,2].forEach(k=>{const b=G.add(`<circle r="22" fill="#fff" fill-opacity=".75" stroke="#8CC9EC" stroke-width="3"/><ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#fff"/>`).put(X-120+k*120,Y-240,.4);b.el.style.pointerEvents='none';b.fly({y:Y-400-k*20,s:1.2},900,()=>b.del())});
        if(S.tap===3){G.help=null;say('Ура!');G.next(()=>{S.step=1;build(G.p);G.ask('Знайди пару шкарпетці!')},1300)}});
      G.help=()=>S.tap>2?null:{x:X,y:Y+30};return}
    const L=p?250:170,X=p?[140,400,660]:[230,600,970],s=p?1.75:1.8,ln=G.add(`<path d="M-1200 ${L-50} Q${p?400:600} ${L+30} ${p?2000:2400} ${L-50}" fill="none" stroke="#fff" stroke-width="8"/><path d="M-1200 ${L-47} Q${p?400:600} ${L+33} ${p?2000:2400} ${L-47}" fill="none" stroke="#7E8AA6" stroke-width="3"/>`).put(0,0,1);ln.el.style.pointerEvents='none';
    const hang=(i,dx)=>[X[i]+dx,L+52*s,s],off=p?60:78;
    const peg=(x)=>G.add(PEG).put(x-4*s,L-2,1.5).el.style.pointerEvents='none';
    if(S.step===1){const T=X.map((x,i)=>[x,L+100,1]),B=(p?[[150,760],[400,800],[650,760]]:[[260,610],[600,625],[940,610]]),ps=[];
      const hs=[0,1,2].map(i=>{const n=G.add(sock(S.v[i])).put(...hang(i,-off));G.tap(n,()=>n.play('wig'));peg(X[i]-off);if(!S.put[i])G.add(`<path d="M-22 -46 H14 V4 Q14 13 23 18 L36 25 Q47 33 40 44 Q32 54 15 47 L-13 34 Q-22 29 -22 19Z" fill="#fff" fill-opacity=".32" stroke="#6B7A99" stroke-width="2.4" stroke-dasharray="7 6"/>`).put(...hang(i,off)).el.style.pointerEvents='none';return n});
      S.ord.forEach((i,j)=>{if(S.put[i]){G.add(sock(S.v[i])).put(...hang(i,off)).el.style.pointerEvents='none';peg(X[i]+off);return}
        const n=ps[i]=G.add(`<ellipse cx="8" cy="52" rx="40" ry="8" fill="#2b1f4a" fill-opacity=".16"/>`+sock(S.v[i])).put(...B[j],s*.98);G.drag(n,{tap:()=>n.play('wig'),drop:()=>{if(n.y>L+290)return false;const t=[0,1,2].reduce((b,z)=>Math.abs(X[z]-n.x)<Math.abs(X[b]-n.x)?z:b,0);
          if(t!==i){hs[t].play('wig');say('Це не пара.');return false}S.put[i]=1;G.lock(n);const a=hang(i,off);n.fly({x:a[0],y:a[1],s:a[2]},260,()=>{sfx.ding();peg(a[0]);G.star(X[i],L+90,12)});yep();
          if(S.put.every(Boolean)){G.help=null;G.next(()=>{S.step=2;build(G.p);G.ask('Склади шкарпетки в кошик!')},1500)}return true}})});
      G.help=()=>{const i=S.ord.find(z=>!S.put[z]);return i==null?null:{x:ps[i].x,y:ps[i].y,x2:X[i],y2:L+100}};return}
    const BX=p?400:600,BY=p?800:620,ns=[],two=i=>field(130,110)+tg(-off/s*.82,0,1,sock(S.v[i]))+tg(off/s*.82,0,1,sock(S.v[i]))+[-1,1].map(k=>tg(k*off/s*.82-4,-52,.85,PEG)).join('');
    const inb=i=>[BX-86+i*86,BY-84,s*.62];[0,1,2].forEach(i=>{if(S.in[i])G.add(two(i)).put(...inb(i)).el.style.pointerEvents='none'});
    const bk=G.add(BASK).put(BX,BY,p?1.5:1.35);bk.el.style.pointerEvents='none';
    [0,1,2].forEach(i=>{if(S.in[i])return;const n=ns[i]=G.add(two(i)).put(X[i],L+52*s,s*(p?.92:1));G.drag(n,{tap:()=>n.play('wig'),drop:()=>{if(Math.abs(n.x-BX)>280||n.y<BY-250)return false;S.in[i]=1;G.lock(n);const a=inb(i);n.fly({x:a[0],y:BY-190,s:a[2]},220,()=>{if(!bk.el.parentNode||n.gone)return;bk.el.parentNode.insertBefore(n.el,bk.el);n.fly({y:a[1]},200);sfx.ding();bk.play('yes');G.star(BX,BY-80,12)});yep();
      if(S.in.every(Boolean)){G.help=null;G.win('Усі шкарпетки знайшли пару!',1500)}return true}})});
    G.help=()=>{const i=S.in.indexOf(0);return i<0?null:{x:ns[i].x,y:ns[i].y,x2:BX,y2:BY-60}}};
  G.scene(p=>room(p?640:500,'#A9DDF0','#9BD3EA','#F1E3CF','#D3BE9E')+rug(p?400:600,p?830:650,p?380:540,p?110:76,'#F59FB8'),build);
  G.later(()=>G.ask('Натисни на пралку!'),350);
}});
