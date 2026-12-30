/* Літери: кульки з літерами, склади слово, злови сачком, перша літера */
const yep=()=>say(pick(['Так!','Молодець!','Правильно!','Супер!','Чудово!']));
const field=(w,h=w,x=0,y=0)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`;
const rug=(x,y,rx,ry,c)=>`<ellipse cx="${x+5}" cy="${y+9}" rx="${rx}" ry="${ry}" fill="#2b1f4a" fill-opacity=".15"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${dk(c,.25)}" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="${rx*.86}" ry="${ry*.8}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-dasharray="20 16"/><ellipse cx="${x}" cy="${y}" rx="${rx*.6}" ry="${ry*.54}" fill="${lt(c,.28)}"/>`;
const mead=(u,by,[g1,g2,g3]=['#8BCF52','#7CC046','#63AE33'])=>{let h=skyG(u,'#5DB9EE','#CDEEFB',by)+cloud(150,by-210,.8)+cloud(690,by-250,1)+cloud(1090,by-190,.75)+cloud(-270,by-220,.9)+cloud(1470,by-230,.9)
  +`<path d="M-3000 ${by-60} H-600 Q-380 ${by-170} -60 ${by-90} Q160 ${by-180} 440 ${by-100} Q700 ${by-190} 960 ${by-90} Q1220 ${by-180} 1500 ${by-80} L4200 ${by-60} V${by+40} H-3000Z" fill="#8FC9B4"/><path d="M-3000 ${by-20} H-500 Q-200 ${by-90} 120 ${by-34} Q460 ${by-100} 800 ${by-34} Q1140 ${by-100} 1500 ${by-24} H4200 V${by+40} H-3000Z" fill="#A5D878"/>`;
  for(let i=-3;i<8;i++){const x=i*236+(i&1?50:0),k=i&1?.8:1;h+=trunk(`M${x-9*k} ${by+8} Q${x-5*k} ${by-30*k} ${x-7*k} ${by-60*k} H${x+7*k} Q${x+5*k} ${by-30*k} ${x+10*k} ${by+8}Z`,'')+crown([[x-24*k,by-66*k,30*k],[x+24*k,by-64*k,29*k],[x,by-96*k,34*k]],i%3?'#4CAF50':'#6BBF45')}
  return h+`<path d="M-3000 ${by} H4200 V4000 H-3000Z" fill="${g1}"/><path d="M-3000 ${by} H4200 V${by+16} H-3000Z" fill="${g2}"/>${[...Array(26)].map((_,i)=>`<ellipse cx="${-560+(i%9)*260+(Math.floor(i/9)&1)*130}" cy="${by+110+Math.floor(i/9)*210}" rx="118" ry="24" fill="${g2}" fill-opacity=".55"/>`).join('')}${blades([...Array(66)].map((_,i)=>[-560+(i*173)%2250,by+44+(i*97)%760]),g3)}`};
const posy=a=>a.map(([x,y],i)=>flower(x,y,['#FF7EA8','#FFC83D','#fff','#C48BFF'][i%4])).join('');
const room=(y,c,c2,fl='#D9A877',gr='#B98450')=>`${full(c)}<g fill="${c2}">${[...Array(16)].map((_,i)=>`<rect x="${-700+i*170}" y="-1200" width="84" height="${y+1200}"/>`).join('')}</g><g fill="#fff" fill-opacity=".45">${[...Array(56)].map((_,i)=>`<circle cx="${-658+(i%14)*170}" cy="${y-90-Math.floor(i/14)*190-(i&1)*90}" r="9"/>`).join('')}</g>${floor(600,y,fl,gr)}<rect x="-3000" y="${y-34}" width="7200" height="38" fill="#FFF7E6" stroke="#CFB68E" stroke-width="3"/>${shd(`M-3000 ${y+4} H4200 V${y+22} H-3000Z`,.14)}`;
const hearts=(G,x,y)=>[-1,0,1].forEach((k,i)=>G.later(()=>{const h=G.add(`<path d="${heartP(0,0,2.1)}" fill="#FF6F9A" ${stk(3)}/>`).put(x+k*34,y,.3);h.el.style.pointerEvents='none';h.fly({y:y-80-i*14,s:1.1},700,()=>h.del())},i*110));
const tray=(w,h)=>`${cast(`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30"/>`,5,9,.2)}<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="#E0A763" ${stk(4)}/><rect x="${-w/2+14}" y="${-h/2+14}" width="${w-28}" height="${h-28}" rx="20" fill="#F6D9A8"/>${shd(`M${-w/2+14} ${-h/2+34} Q${-w/2+14} ${-h/2+14} ${-w/2+34} ${-h/2+14} H${w/2-34} Q${w/2-14} ${-h/2+14} ${w/2-14} ${-h/2+34} Q${w/2-18} ${-h/2+26} ${w/2-34} ${-h/2+26} H${-w/2+34} Q${-w/2+18} ${-h/2+26} ${-w/2+14} ${-h/2+34}Z`,.14)}`;
const LC=['#E8475F','#2F8FDB','#3FA64B','#8E5CF7','#F0861E','#E0589B','#12A79D'];
const low=c=>LC[Math.max(0,ABC.findIndex(l=>l[0]===c))%7];
const ltr=(c,sz,col=low(c))=>`<g transform="translate(${f1(sz*.03)} ${f1(sz*.05)})" opacity=".18">${numT(c,sz,'#3a1f4a')}</g>${numT(c,sz,col,dk(col,.3))}`;
const LIKE=['ІЇ','ГҐ','ЕЄ','ИЙ','ШЩЦ','ЗЕ','ОСЄ','ВБ','НИ','ХЖ'];   // схожих поруч не ставити
const alike=(a,b)=>a===b||LIKE.some(s=>s.includes(a)&&s.includes(b));
const EASY=['Е','М','А','Т','О','К','І','Д','С','Л','Р','П','Н','В','Б','У'];
const others=(c,n)=>shuffle(EASY.filter(x=>!alike(x,c))).slice(0,n);

/* ---- Знайди літеру: повітряні кульки ---- */
const BLN=(c,col)=>`<path d="M0 62 Q-18 96 3 122 Q14 140 0 164" fill="none" stroke="#8B93A8" stroke-width="3.4"/><path d="M0 -68 Q60 -64 58 -4 Q50 50 0 64 Q-50 50 -58 -4 Q-60 -64 0 -68Z" fill="${col}" ${stk(3.6)}/><path d="M-9 72 L0 61 L9 72Z" fill="${col}" ${stk(3)}/>${shd('M34 -54 Q60 -32 57 -4 Q50 50 0 63 Q-20 58 -34 42 Q18 50 34 8 Q46 -24 34 -54Z',.13)}${lit('M-44 -12 Q-42 -46 -12 -56 Q-30 -38 -32 -8Z',.65)}<ellipse cx="0" cy="2" rx="38" ry="40" fill="#fff" fill-opacity=".92"/><g transform="translate(0 2)">${ltr(c,60)}</g>`;
more('letters',{id:'find',n:'Знайди літеру',c:'#BFE4FA',svg:()=>tile(tg(62,86,.9,BLN('А','#FF7A8A'))+tg(140,74,.9,BLN('Б','#FFD23F'))),run:()=>{
  const G=mk('letters'),L=shuffle(['Е','М','А','Т','О']).slice(0,2).concat(shuffle(['К','І','Д','С','Л','Р','Н']).slice(0,1)),S={r:0},CL=['#FF7A8A','#FFD23F','#6CC4F0','#A8DD6B','#C79BF2','#FFA95C'];
  const deal=()=>{const c=L[S.r],n=S.r?3:2,m=S.r?3:2,o=others(c,m);S.v=shuffle([...Array(n).fill(c),...o]).map((x,i)=>({c:x,col:CL[(i+S.r*2)%6],off:0}))};deal();
  const ask=()=>G.ask(`Знайди літеру! Літера ${L[S.r]}.`);
  const build=p=>{G.clear();const c=L[S.r],m=S.v.length,P=m===4?(p?[[220,330],[580,300],[220,690],[580,660]]:[[190,330],[460,270],[740,330],[1010,270]]):(p?[[140,300],[400,250],[660,300],[140,660],[400,610],[660,660]]:[[190,225],[470,200],[750,225],[190,535],[470,510],[750,535]]),s=m===4?(p?1.75:1.75):(p?1.4:1.3),K=m===4?(p?[400,900]:[600,640]):(p?[400,900]:[1010,400]);
    const card=G.add(`${cast('<rect x="-70" y="-70" width="140" height="140" rx="26"/>',4,8,.2)}<rect x="-70" y="-70" width="140" height="140" rx="26" fill="#FFFDF1" stroke="${lt(low(c),.35)}" stroke-width="7"/>${ltr(c,112)}`).put(...K,m===4&&!p?1.15:p?1.2:1.7);G.tap(card,()=>{card.play('wig');say(`Літера ${c}.`)});
    const ns=S.v.map((q,i)=>{if(q.off)return;const n=G.add(BLN(q.c,q.col)).put(...P[i],s);G.tap(n,()=>{if(q.off)return;if(q.c!==c){n.play('wig');sfx.boop();say(`Це літера ${q.c}.`);return}
        q.off=1;G.lock(n);noise(.12,2200,.1);sfx.pop();G.star(P[i][0],P[i][1],16);n.del();const f=G.add(ltr(c,70)).put(P[i][0],P[i][1],s);f.el.style.pointerEvents='none';f.fly({x:K[0],y:K[1],s:.6},520,()=>{f.del();card.play('yes')});
        if(S.v.every(z=>z.off||z.c!==c)){G.help=null;say('Знайшла!');if(S.r===2)G.win('Ти знаєш літери!',1500);else G.next(()=>{S.r++;deal();build(G.p);ask()},1700)}else say(`Літера ${c}.`)});
      const bob=k=>{if(n.gone||q.off)return;n.fly({y:P[i][1]+(k&1?-12:12)},1700);G.later(()=>bob(k+1),1750)};G.later(()=>bob(i),200+i*120);return n});
    G.help=()=>{const i=S.v.findIndex(z=>z.c===c&&!z.off);return i<0?null:{x:P[i][0],y:P[i][1]}}};
  G.scene(p=>mead('lf',p?900:640)+(p?'':cloud(330,150,.7)+cloud(900,120,.8))+cloud(620,p?480:400,.9)+cloud(120,p?520:430,.7),build);
  G.later(ask,350);
}});

/* ---- Склади слово ---- */
const kid=(b,o,s,x,y)=>tg(x,y,s,tHero(b,o));
const HOUSE=`<ellipse cx="4" cy="92" rx="104" ry="11" fill="#2b1f4a" fill-opacity=".18"/>${wall(-76,-22,152,112,'#FFE0A3')}${roof(-98,98,-14,-92,'#D5484C')}${pane(-54,6,42,38)}${door(12,8,42,82,'#3F7F6B')}`;
const WORDS=[['ЕММА','Емма!',()=>kid('girl',{outfit:'dress'},.82,0,-50)+`<path d="${heartP(-70,-54,2)} ${heartP(72,-34,1.6)}" fill="#FF6F9A" ${stk(3)}/>`],
['МАМА','Мама!',()=>kid('girl',{outfit:'overalls'},.84,-26,-51)+kid('girl',{outfit:'dress'},.52,54,4)],
['ТАТО','Тато!',()=>kid('boy',{outfit:'tee'},.84,-26,-51)+kid('girl',{outfit:'dress'},.52,54,4)],
['КІТ','Кіт!',()=>cenS('cat',2)],['ДІМ','Дім!',()=>HOUSE]];
const TL=(c,k=0)=>`${cast('<rect x="-56" y="-60" width="112" height="120" rx="20"/>',4,8,.2)}<rect x="-56" y="-60" width="112" height="120" rx="20" fill="${low(c)}" ${stk(4)}/><rect x="-48" y="-54" width="96" height="100" rx="15" fill="#FFFDF1"/>${lit('M-42 -36 Q-42 -48 -30 -48 H10 Q-26 -34 -36 4 L-42 8Z',.9)}<g transform="translate(0 ${'ЙЇ'.includes(c)?9:-3})">${ltr(c,'ЙЇ'.includes(c)?66:84)}</g>`;
const SLOT=c=>`<rect x="-58" y="-62" width="116" height="124" rx="21" fill="#fff" fill-opacity=".6" stroke="#8A7FB8" stroke-width="4.5" stroke-dasharray="13 10"/><g opacity=".2">${numT(c,84,'#5B4B8A')}</g>`;
more('letters',{id:'word',n:'Склади слово',c:'#FFD9C2',svg:()=>tile(tg(100,66,.86,cenS('cat',1.3))+['К','І','Т'].map((c,i)=>tg(42+i*58,150,.48,TL(c))).join('')),run:()=>{
  const G=mk('letters'),fam=shuffle(WORDS.slice(0,3))[0],oth=shuffle(WORDS.filter(w=>w!==fam))[0],W=shuffle([fam,oth]),S={r:0};
  const deal=()=>{const w=[...W[S.r][0]];S.w=w;S.put=w.map(()=>-1);const x=S.r?others(w[0],16).filter(c=>w.every(z=>!alike(z,c))).slice(0,1):[];do S.t=shuffle([...w,...x]);while(S.t.join('').startsWith(w.join('')))};deal();
  const ask=()=>G.ask(`Склади слово! ${W[S.r][1]}`);
  const build=p=>{G.clear();const n=S.w.length,m=S.t.length,pc=p?[400,210]:[215,330],sp=p?(n>3?180:210):180,X=i=>(p?400:790)+(i-(n-1)/2)*sp,Y=p?545:320,s=p?1.38:1.4,TX=j=>(p?400:600)+(j-(m-1)/2)*(p?(m>4?154:185):(m>4?200:225)),TY=p?800:628,ts=p&&m>4?1.2:1.35;
    const pic=G.add(`${cast('<rect x="-112" y="-112" width="224" height="224" rx="34"/>',5,9,.18)}<rect x="-112" y="-112" width="224" height="224" rx="34" fill="#EAF7FF" stroke="#fff" stroke-width="9"/>${W[S.r][2]()}`).put(...pc,p?1.4:1.55);G.tap(pic,()=>{pic.play('yes');say(W[S.r][1])});
    const done=S.put.every(z=>z>=0),ls=S.w.map((c,i)=>{if(S.put[i]>=0){const q=G.add(TL(c)).put(X(i),Y,s);q.el.style.pointerEvents='none';return q}const q=G.add(SLOT(c)).put(X(i),Y,s);q.el.style.pointerEvents='none';return q}),ns=[];
    S.t.forEach((c,j)=>{if(S.put.includes(j))return;const q=ns[j]=G.add(TL(c)).put(TX(j),TY,ts);G.drag(q,{tap:()=>{q.play('wig');say(`Літера ${c}.`)},drop:()=>{if(q.y>Y+(p?165:160))return false;let i=-1,b=1e9;S.w.forEach((_,z)=>{const d=Math.abs(X(z)-q.x);if(d<b&&S.put[z]<0){b=d;i=z}});if(i<0||b>sp)return false;
        // тягне приблизно до свого віконця: своя літера поруч — теж добре
        if(S.w[i]!==c){ls[i].play('wig');say(`Це літера ${c}.`);return false}
        S.put[i]=j;G.lock(q);q.fly({x:X(i),y:Y,s},260,()=>{sfx.snap();G.star(X(i),Y,10)});const all=S.put.every(z=>z>=0);if(!all){say(`Літера ${c}.`);return true}
        G.help=null;G.later(()=>{say(W[S.r][1]);sfx.ding();pic.play('yes');hearts(G,pc[0],pc[1]-60)},500);
        if(S.r)G.win('Ти складаєш слова!',2600);else G.next(()=>{S.r=1;deal();build(G.p);ask()},2600);return true}})});
    G.help=()=>{if(done)return null;const i=S.put.indexOf(-1);if(i<0)return null;const j=S.t.findIndex((c,z)=>c===S.w[i]&&!S.put.includes(z));return ns[j]&&{x:ns[j].x,y:ns[j].y,x2:X(i),y2:Y}}};
  G.scene(p=>room(p?660:480,'#FFE3B8','#FFD9A3')+rug(p?400:600,p?830:640,p?400:590,p?110:84,'#8FD0C0'),build);
  G.later(ask,350);
}});

/* ---- Злови літери сачком ---- */
const WINGS=(c,col)=>`<g class="wg"><path d="M-10 -8 Q-78 -78 -84 -22 Q-84 14 -14 10Z M10 -8 Q78 -78 84 -22 Q84 14 14 10Z" fill="${col}" ${stk(3)}/><path d="M-12 8 Q-66 16 -56 48 Q-36 66 -8 20Z M12 8 Q66 16 56 48 Q36 66 8 20Z" fill="${lt(col,.35)}" ${stk(3)}/><g fill="#fff" fill-opacity=".8"><circle cx="-62" cy="-26" r="8"/><circle cx="62" cy="-26" r="8"/><circle cx="-44" cy="36" r="6"/><circle cx="44" cy="36" r="6"/></g></g><path d="M-10 -38 Q-14 -58 -26 -60 M10 -38 Q14 -58 26 -60" fill="none" ${stk(3)}/><circle cx="-26" cy="-60" r="4" fill="${D}"/><circle cx="26" cy="-60" r="4" fill="${D}"/><circle cy="0" r="40" fill="#FFFDF1" ${stk(3)}/>${ltr(c,58)}`;
const NET=`<path d="M44 44 L128 150" ${stk(19)}/><path d="M44 44 L128 150" stroke="#D99A55" stroke-width="12" stroke-linecap="round"/><path d="M-58 -10 Q-64 74 4 92 Q60 82 58 -4Z" fill="#fff" fill-opacity=".42" stroke="#9DB4CC" stroke-width="2.6"/><g fill="none" stroke="#9DB4CC" stroke-width="2.2"><path d="M-44 14 Q-30 66 4 90 M-18 24 Q-12 66 4 90 M14 26 Q14 66 4 90 M42 16 Q32 66 4 90 M-60 24 Q0 50 58 24 M-46 56 Q4 74 44 54"/></g><ellipse cx="0" cy="-6" rx="60" ry="26" fill="#fff" fill-opacity=".25" stroke="#E8505B" stroke-width="10"/><path d="M-52 -14 Q-30 -30 0 -30" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.5" stroke-linecap="round"/>`;
const JAR=`<ellipse cx="5" cy="92" rx="92" ry="12" fill="#2b1f4a" fill-opacity=".2"/><path d="M-74 -62 Q-92 -46 -92 -20 V66 Q-92 90 -66 90 H66 Q92 90 92 66 V-20 Q92 -46 74 -62Z" fill="#E6F7FF" fill-opacity=".75" ${stk(4)}/>${lit('M-80 -14 Q-80 -38 -68 -48 L-58 -48 Q-66 -34 -66 -10 V62 Q-80 62 -80 48Z',.8)}<rect x="-80" y="-88" width="160" height="30" rx="11" fill="#F0719A" ${stk(4)}/>${lit('M-72 -82 H70 V-76 H-72Z',.4)}`;
more('letters',{id:'catch',n:'Злови літери',c:'#CDEFB6',svg:()=>tile(tg(64,72,.72,WINGS('А','#FF9CBB'))+tg(126,118,.8,NET)),run:()=>{
  const G=mk('letters'),L=shuffle(['А','М','Е','О','Т','К','Л']).slice(0,2),S={r:0,t:0},CL=shuffle(['#FF9CBB','#FFC95C','#7CC7F2','#A9DD78','#C6A2F5','#FFA985']);
  const deal=()=>{const c=L[S.r];S.v=shuffle([c,c,c,...others(c,2)]).map((x,i)=>({c:x,col:CL[i],got:0}))};deal();
  const ask=()=>G.ask(`Злови літеру! Літера ${L[S.r]}.`);
  const build=p=>{G.clear();const c=L[S.r],JP=p?[165,850]:[150,590],cell=p?[[170,180],[560,200],[380,370],[160,560],[610,560]]:[[180,200],[480,170],[800,210],[420,400],[960,390]],s=p?1.12:1.05;
    G.add(JAR).put(...JP,p?1.35:1.2).el.style.pointerEvents='none';const slot=k=>[JP[0]-46*1.2+k*46*1.2,JP[1]+(k&1?-6:34),.62];let got=0;
    S.v.forEach(q=>{if(q.got)G.add(ltr(c,80)).put(...slot(got++)).el.style.pointerEvents='none'});
    const card=G.add(`${cast('<rect x="-70" y="-70" width="140" height="140" rx="26"/>',4,8,.2)}<rect x="-70" y="-70" width="140" height="140" rx="26" fill="#FFFDF1" stroke="${lt(low(c),.35)}" stroke-width="7"/>${ltr(c,112)}`).put(p?400:365,p?865:625,1);card.el.style.pointerEvents='none';
    const ns=S.v.map((q,i)=>{if(q.got)return;const n=G.add(WINGS(q.c,q.col)).put(...cell[i],s);n.el.style.pointerEvents='none';const go=()=>{if(n.gone||q.got)return;n.fly({x:cell[i][0]+rnd(-70,70),y:cell[i][1]+rnd(-46,46),r:rnd(-9,9)},2300);G.later(go,2400)};G.later(go,300+i*160);return n});
    const net=G.add(NET).put(p?650:940,p?860:600,1.2);
    G.tool={n:net,move:z=>{S.v.forEach((q,i)=>{const n=ns[i];if(!n||q.got||Math.hypot(n.x-z.x,n.y-z.y)>86)return;
        if(q.c!==c){if(performance.now()-S.t>1800){S.t=performance.now();say(`Це літера ${q.c}.`);sfx.boop()}n.play('wig');return}
        q.got=1;n.tw=0;n.el.querySelector('.wg').style.display='none';sfx.pop();G.star(n.x,n.y,12);const a=slot(got++);n.fly({x:a[0],y:a[1],s:.5,r:0},620,()=>{if(n.gone)return;n.del();G.add(ltr(c,80)).put(...a).el.style.pointerEvents='none';sfx.ding()});
        if(S.v.every(w=>w.got||w.c!==c)){G.help=null;G.lock(net);net.fly(net.home,400);yep();if(S.r)G.win('Усі літери спіймано!',1900);else G.next(()=>{S.r=1;deal();build(G.p);ask()},2000)}else say(`Літера ${c}.`)})}};
    G.todo=()=>{const L2=S.v.map((q,i)=>!q.got&&q.c===c&&ns[i]).filter(Boolean),n=L2[0];return n?[{x:n.x,y:n.y,r:74,v:L2.length*.31}]:[]};G.help=()=>{const i=S.v.findIndex(q=>!q.got&&q.c===c),n=ns[i];return n?{x:n.x-150>30?n.x-150:n.x+150,y:n.y+30,x2:n.x,y2:n.y}:null}};
  G.scene(p=>mead('lc',p?640:470)+posy(p?[[330,745],[520,770],[745,740],[500,985]]:[[520,560],[700,600],[1160,560],[-220,600],[1420,580],[-330,520],[1510,540]]),build);
  G.later(ask,350);
}});

/* ---- Перша літера ---- */
const PCARD=(id,c='#EAF7FF')=>`${cast('<rect x="-62" y="-62" width="124" height="124" rx="22"/>',4,7,.2)}<rect x="-62" y="-62" width="124" height="124" rx="22" fill="#FFFDF1" ${stk(3)}/><rect x="-53" y="-53" width="106" height="106" rx="15" fill="${c}"/>${cenS(id,.92,.13)}`;
more('letters',{id:'first',n:'Перша літера',c:'#E2D4FA',svg:()=>tile(tg(62,68,.86,TL('К'))+tg(136,128,.92,PCARD('cat'))),run:()=>{
  const G=mk('letters'),P0=ABC.filter(l=>!'ИЬҐЩ'.includes(l[0])),Q=shuffle(P0).slice(0,5),S={r:0,ok:0,drag:0};
  const deal=()=>{const q=Q[S.r],bad=(a,b)=>alike(a[0],b[0])||('ІП'.includes(a[0])&&'ІП'.includes(b[0]));const o=[];shuffle(P0).forEach(l=>{if(o.length<2&&!bad(l,q)&&o.every(z=>!bad(z,l)))o.push(l)});S.o=shuffle([q,...o]);S.ok=0};deal();
  const ask=()=>{const q=Q[S.r];G.ask(S.r&1?`${cap(q[2])}! Яка перша літера?`:`Знайди малюнок! Літера ${q[0]}.`)};
  const win=()=>{const q=Q[S.r];S.ok=1;G.help=null;sfx.ding();say(`${q[0]} — ${q[2]}!`);if(S.r===4)G.win('Ти знаєш перші літери!',2300);else G.next(()=>{S.r++;deal();build(G.p);ask()},2300)};
  const build=p=>{G.clear();const q=Q[S.r],pic=S.r&1,T=p?[400,300]:[330,350],s=p?2.7:3,C=p?[[145,780],[400,780],[655,780]]:[[790,195],[1040,365],[790,545]],cs=p?1.72:1.5;
    if(S.ok){G.add(TL(q[0])).put(T[0]-(p?165:130),T[1],p?2.1:1.9).el.style.pointerEvents='none';G.add(PCARD(q[1])).put(T[0]+(p?170:135),T[1]+20,p?2.2:1.9).el.style.pointerEvents='none';return}
    const big=G.add(pic?PCARD(q[1]):TL(q[0])).put(...T,s);G.tap(big,()=>{big.play('yes');say(pic?`${cap(q[2])}!`:`Літера ${q[0]}.`)});
    const ns=S.o.map((l,j)=>{const n=G.add(pic?TL(l[0]):PCARD(l[1])).put(...C[j],cs);
      if(pic)G.tap(n,()=>{if(S.ok)return;if(l!==q){n.play('wig');sfx.boop();say(`Це літера ${l[0]}.`);return}G.star(C[j][0],C[j][1],14);n.fly({x:T[0]-(p?165:130),y:T[1]},450);big.fly({x:T[0]+(p?170:135),s:p?2.2:1.9},450);win()});
      else G.drag(n,{tap:()=>{n.play('wig');say(`${cap(l[2])}!`)},drop:()=>{if(S.ok||Math.hypot(n.x-T[0],n.y-T[1])>260)return false;if(l!==q){big.play('wig');say(`${l[0]} — ${l[2]}!`);return false}
        G.lock(n);G.star(T[0],T[1],14);big.fly({x:T[0]-(p?165:130),s:p?2.1:1.9},450);n.fly({x:T[0]+(p?170:135),y:T[1]+20,s:p?2.2:1.9},450);win();return true}});return n});
    G.help=()=>{if(S.ok)return null;const j=S.o.indexOf(q);return pic?{x:C[j][0],y:C[j][1]}:{x:ns[j].x,y:ns[j].y,x2:T[0],y2:T[1]}}};
  G.scene(()=>PATT('#9BB6F0','#ADC4F5')+`<path d="M-900 -900 H760 L-200 1700 H-900Z" fill="#fff" fill-opacity=".1"/>`,build);
  G.later(ask,350);
}});
