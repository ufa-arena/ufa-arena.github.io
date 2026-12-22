//CORE-START
let W=960;const GW=960,H=440,FLOOR=378,STAGE=1600;
const CH=[
{id:'kair',fin:{seq:'262',btn:'H',dist:'close',n:{fr:'Ensevelissement',en:'Buried in Sand'}},combo:'LLH',name:'Kaïr Sablenoir',nat:-1,bh:1.0,bw:1.0,acc:'#ffb347',fx:'#f3c98a',wpn:'blades',sp:'dash',spd:1.25,pow:1.024,hp:108,
 title:{fr:'Le Fantôme des Dunes',en:'The Dune Ghost'},
 bio:{fr:'Dernier gardien d’une tribu engloutie par les sables. On lui a promis qu’en gagnant, son peuple reverrait l’eau.',en:'Last guardian of a tribe swallowed by the sands. He was promised that if he wins, his people will see water again.'},
 spN:{fr:'Lame des Sables',en:'Sand Blade'},ulN:{fr:'Tempête Écarlate',en:'Scarlet Storm'}},
{id:'selene',fin:{seq:'646',btn:'H',dist:'far',n:{fr:'Jugement Stellaire',en:'Stellar Judgement'}},combo:'LHH',name:'Séléné Astrée',nat:1,bh:0.99,bw:1.0,acc:'#ffd86a',fx:'#fff3c0',wpn:'spear',sp:'reach',spd:1.0,pow:0.806,hp:90,
 title:{fr:'La Lance des Étoiles',en:'The Star Lance'},
 bio:{fr:'Chevalière chassée de son ordre céleste pour une faute qu’elle n’a pas commise. Elle se bat pour retrouver son nom.',en:'A knight cast out of her celestial order for a crime she did not commit. She fights to win back her name.'},
 spN:{fr:'Lance Polaire',en:'Polar Lance'},ulN:{fr:'Chute des Constellations',en:'Falling Constellations'}},
{id:'dario',fin:{seq:'228',btn:'H',dist:'close',n:{fr:'Dernier K.O.',en:'Last K.O.'}},combo:'LLL',name:'Dario Vance',nat:-1,bh:1.04,bw:1.08,acc:'#ff3a4a',fx:'#ff8a8a',wpn:'fists',sp:'rising',spd:1.05,pow:1.163,hp:106,
 title:{fr:'Le Poing de la Rue',en:'The Street Fist'},
 bio:{fr:'Roi des combats clandestins, criblé de dettes. Une seule victoire ici effacerait tout.',en:'King of underground fights, buried in debt. One win here would wipe it all away.'},
 spN:{fr:'Uppercut Rage',en:'Rage Uppercut'},ulN:{fr:'Dernier Round',en:'Final Round'}},
{id:'ren',fin:{seq:'442',btn:'L',dist:'mid',n:{fr:'Mille Coupures',en:'Thousand Cuts'}},combo:'LHL',name:'Ren Kageyuki',nat:-1,bh:0.96,bw:.95,acc:'#a080ff',fx:'#c8b0ff',wpn:'katana',sp:'proj',proj:'shuriken',spd:1.28,pow:0.898,hp:93,
 title:{fr:'L’Ombre Sans Clan',en:'The Clanless Shadow'},
 bio:{fr:'Ninja banni de son clan pour avoir refusé une mission. Il veut savoir qui a sonné la Grande Cloche.',en:'A ninja banished for refusing a mission. He wants to know who rang the Great Bell.'},
 spN:{fr:'Shuriken d’Ombre',en:'Shadow Shuriken'},ulN:{fr:'Mille Ombres',en:'Thousand Shadows'}},
{id:'greta',fin:{seq:'662',btn:'H',dist:'close',n:{fr:'Presse Hydraulique',en:'Hydraulic Press'}},combo:'HHH',name:'Greta Rivet',nat:-1,bh:1.05,bw:1.25,acc:'#ff8a2a',fx:'#ffc27a',wpn:'gauntlet',sp:'grab',spd:.82,pow:1.4,hp:119,
 title:{fr:'La Forge Vivante',en:'The Living Forge'},
 bio:{fr:'Forgeronne du Nord qui a fabriqué son propre bras d’acier. Elle veut prouver que sa machine vaut tous les dons.',en:'A northern smith who built her own steel arm. She wants to prove her machine beats any gift.'},
 spN:{fr:'Étau de Vapeur',en:'Steam Vice'},ulN:{fr:'Surchauffe',en:'Overheat'}},
{id:'ashar',fin:{seq:'246',btn:'S',dist:'far',n:{fr:'Bûcher Sacré',en:'Sacred Pyre'}},combo:'HLL',name:'Frère Ashar',nat:-1,bh:1.0,bw:1.0,acc:'#ffb347',fx:'#ff7a2a',wpn:'flame',sp:'proj',proj:'fire',spd:1.0,pow:1.107,hp:104,
 title:{fr:'Le Moine Braise',en:'The Ember Monk'},
 bio:{fr:'Moine qui a fait vœu de ne jamais frapper. La Cloche l’a appelé quand même. Il se bat pour comprendre pourquoi.',en:'A monk who swore never to strike. The Bell called him anyway. He fights to understand why.'},
 spN:{fr:'Paume de Braise',en:'Ember Palm'},ulN:{fr:'Cent Flammes',en:'Hundred Flames'}},
{id:'nyx',fin:{seq:'462',btn:'L',dist:'mid',n:{fr:'Baiser de Venin',en:'Venom Kiss'}},combo:'HLH',name:'Nyx Velours',nat:-1,bh:0.95,bw:.92,acc:'#4af08a',fx:'#9affc0',wpn:'whip',sp:'reach',spd:1.18,pow:0.965,hp:101,
 title:{fr:'La Chaîne Venimeuse',en:'The Venom Chain'},
 bio:{fr:'Assassin d’une cour masquée. Sa dernière cible était déjà dans l’arène. Son contrat n’est pas fini.',en:'Assassin of a masked court. Her last target was already in the arena. Her contract is not done.'},
 spN:{fr:'Morsure de Chaîne',en:'Chain Bite'},ulN:{fr:'Venin Noir',en:'Black Venom'}},
{id:'ogun',fin:{seq:'222',btn:'H',dist:'mid',n:{fr:'Foudre Ancestrale',en:'Ancestral Lightning'}},combo:'HHL',name:'Ogun',nat:-1,bh:1.2,bw:1.3,acc:'#6ab0ff',fx:'#bfe0ff',wpn:'staff',sp:'quake',spd:.76,pow:0.949,hp:112,
 title:{fr:'Le Tonnerre Ancien',en:'The Ancient Thunder'},
 bio:{fr:'Chaman géant qui parle aux orages. Les esprits lui ont dit qu’un monde mourra si le mauvais champion gagne.',en:'A giant shaman who speaks with storms. The spirits warned him a world will die if the wrong champion wins.'},
 spN:{fr:'Onde Tonnerre',en:'Thunder Wave'},ulN:{fr:'Colère des Cieux',en:'Wrath of the Skies'}}
];
const SPC=34;
function mkMoves(c){
  const p=c.pow,wr={spear:26,staff:18,whip:24,blades:4,katana:10,flame:8}[c.wpn]||0;
  const M={
    L:{lvl:'L',wh:4,st:4,ac:3,rc:9,dmg:5*p,rng:62+wr,kb:2.2,hs:14,bs:9,anim:'L'},
    H:{lvl:'H',wh:9,st:9,ac:4,rc:17,dmg:10.5*p,rng:82+wr,kb:6,hs:20,bs:13,anim:'H'}
  };
  const sp=c.sp;
  if(sp==='dash')M.S={lvl:'S',st:7,ac:16,rc:14,dmg:12*p,rng:60,kb:7,hs:22,bs:14,anim:'dash',dash:11*c.spd};
  if(sp==='reach')M.S={lvl:'S',st:11,ac:5,rc:18,dmg:13*p,rng:c.wpn==='whip'?215:190,kb:6,hs:22,bs:14,anim:'S',reach:1};
  if(sp==='proj')M.S={lvl:'S',st:10,ac:2,rc:16,anim:'S',proj:c.proj,dmg:(c.proj==='fire'?11:9)*p};
  if(sp==='rising')M.S={lvl:'S',st:3,ac:14,rc:20,dmg:13*p,rng:58,kb:2,hs:30,bs:14,anim:'rise',rise:13,launch:1,inv0:6};
  if(sp==='grab')M.S={lvl:'S',st:6,ac:4,rc:22,dmg:14.5*p,rng:64,kb:9,hs:40,anim:'S',grab:1,launch:1};
  if(sp==='quake')M.S={lvl:'S',st:14,ac:2,rc:16,anim:'S',quake:1,dmg:12*p};
  M.CL={lvl:'L',wh:4,st:4,ac:3,rc:10,dmg:4.5*p,rng:58+wr,kb:2,hs:13,bs:9,anim:'CL',low:1};
  M.CH={lvl:'H',wh:10,st:8,ac:4,rc:20,dmg:8.5*p,rng:84+wr,kb:3,hs:20,bs:13,anim:'CH',low:1,sweep:1,launch:1};
  M.JL={lvl:'L',wh:0,st:3,ac:6,rc:6,dmg:5.5*p,rng:62+wr,kb:2.5,hs:15,bs:10,anim:'JL',high:1};
  M.JH={lvl:'H',wh:0,st:6,ac:6,rc:10,dmg:9*p,rng:78+wr,kb:5,hs:20,bs:13,anim:'JH',high:1};
  M.C=Object.assign({},M.S,{lvl:'C',combo:1});
  M.SC=Object.assign({},M.S,{lvl:'S',cmd:1,dmg:(M.S.dmg||10)*.8});
  M.K={lvl:'K',st:2,ac:24,rc:16,anim:'K',wh:0};
  M.KC={lvl:'H',st:1,ac:3,rc:14,dmg:11*p,rng:95,kb:8,hs:26,bs:12,launch:1};
  for(const k of ['S','C','SC'])if(M[k].rng&&!M[k].proj)M[k].wh=10;
  M.tip=!!{spear:1,staff:1,whip:1}[c.wpn];
  M.U={lvl:'U',st:8,ac:36,rc:20,dmg:4.5*p,rng:68,kb:1.5,hs:16,bs:8,anim:'dash',dash:9,multi:1,ult:1,fin:11*p};
  return M;
}
function mkF(c,x,face,cpu,idx){return{c,M:mkMoves(c),idx,x,y:0,vx:0,vy:0,face,hp:c.hp,hpShow:c.hp,meter:0,state:'idle',t:0,clock:0,move:null,mkey:'',hitThis:0,hits:0,chain:0,combo:0,stun:0,inv:0,cpu,alpha:1,wins:0,aiT:0,aiPlan:'wait',aiHold:0,airAtk:0,seq:'',ldir:0,lastTap:0,tapT:-99,dd:0,taps:[],pdir:5,blockStart:-99,ko:0,trail:[],pers:'bal',hab:{jump:0,low:0,hiB:0,loB:0,heavy:0,proj:0,lows:0,ls:'',n:0}}}
const NOIN=()=>({l:0,r:0,u:0,d:0,b:0,buf:{}});
function take(i,k){if(i.buf[k]>0){i.buf[k]=0;return true}return false}
function peek(i,k){return i.buf[k]>0}
function newMatch(c1,c2,arena,o){o=o||{};
  const PERS=['agg','pat','ctr'];const M={training:!!o.training,dummy:o.dummy||null,p:[mkF(c1,STAGE/2-160,1,!!o.cpu1,0),mkF(c2,STAGE/2+160,-1,o.cpu2!==false,1)],projs:[],round:1,timer:60*60,phase:'intro',phaseT:0,cam:STAGE/2,stop:0,shake:0,slow:0,cine:0,cineF:null,arena,over:false,winner:null,clock:0,fast:!!o.fast,
    diff:[o.diff1||1,o.diff2||1],fx:o.fx||(()=>{}),comboShow:null,ann:'round',lastRoundWinner:null,
    st:{hits:[0,0],maxCombo:[0,0],sp:[0,0],ult:[0,0],blocked:[0,0],combos:[0,0],mixups:[0,0],lows:[0,0],cmd:[0,0],counters:[0,0],parries:[0,0],whiffs:[0,0],tips:[0,0],fatal:[0,0],dmg:[0,0],rounds:0,timeouts:0,frames:0}};
  M.p[0].pers=o.pers1||PERS[Math.random()*3|0];M.p[1].pers=o.pers2||PERS[Math.random()*3|0];return M;
}
function setS(f,s){f.state=s;f.t=0}
function startMove(M,f,key){const m=f.M[key];f.move=m;f.mkey=key;setS(f,'atk');f.hitThis=0;f.hits=0;
  if(key==='C'){M.fx('combo',{f})}
  if(key==='SC'){M.st.cmd[f.idx]++;M.fx('sp',{f})}
  if(key==='K'){M.fx('stance',{f})}
  if(key==='S'){f.meter-=SPC;M.st.sp[f.idx]++;M.fx('sp',{f})}
  if(key==='U'){f.meter=0;M.st.ult[f.idx]++;if(!M.fast){M.cine=50;M.cineF=f}M.fx('ult',{f})}
  if(m.inv0)f.inv=m.inv0;
  M.fx('swing',{f,key});
}
const NEUTRAL={idle:1,walk:1,crouch:1,block:1};
function numpad(f,inp){const fw=f.face>0?inp.r:inp.l,bk=f.face>0?inp.l:inp.r;const h=fw?6:bk?4:5;if(inp.d)return h===6?3:h===4?1:2;if(inp.u)return h===6?9:h===4?7:8;return h}
function motion(f,re,win){const tp=f.taps.filter(x=>f.clock-x.t<=(win||16)).map(x=>x.d).join('');return re.test(tp)}
function stepF(M,f,o,inp){if(f.seqT>0&&--f.seqT===0&&f.state!=='atk')f.seq='';
  f.clock++;f.t++;
  {const d=numpad(f,inp);if(d!==f.pdir){if(d!==5)f.taps.push({d,t:f.clock});if(f.taps.length>10)f.taps.shift();f.pdir=d}}
  if(f.inv>0)f.inv--;
  const ground=f.y>=0,c=f.c;
  if(ground&&NEUTRAL[f.state])f.face=o.x>f.x?1:-1;
  const fwd=f.face,away=fwd===1?inp.l:inp.r,tow=fwd===1?inp.r:inp.l;
  const oAtk=o.state==='atk'||M.projs.some(p=>p.o===o);
  switch(f.state){
    case 'idle':case 'walk':case 'crouch':case 'block':{
      if((peek(inp,'L')||peek(inp,'S'))&&motion(f,/23?6$/)){take(inp,'L');take(inp,'S');f.taps=[];startMove(M,f,'SC');break}
      if(peek(inp,'H')&&motion(f,/21?4$/)){take(inp,'H');f.taps=[];startMove(M,f,'K');break}
      if(take(inp,'S')){if(f.meter>=100){startMove(M,f,'U');break}if(f.meter>=SPC){startMove(M,f,'S');break}}
      if(inp.d&&ground&&peek(inp,'H')){take(inp,'H');f.seq='';startMove(M,f,'CH');break}
      if(inp.d&&ground&&peek(inp,'L')){take(inp,'L');f.seq='';startMove(M,f,'CL');break}
      if(!f.cpu&&f.seqT>0&&f.seq&&f.seq.length<3){let done=0;for(const k of ['L','H'])if(!done&&take(inp,k)){const sq=f.seq+k;f.seq=sq;f.seqT=0;if(sq===f.c.combo){M.st.combos[f.idx]++;startMove(M,f,'C')}else startMove(M,f,k);done=1}if(done)break}
      if(take(inp,'H')){f.seq='H';startMove(M,f,'H');break}
      if(take(inp,'L')){f.seq='L';startMove(M,f,'L');break}
      const blocking=inp.b||(away&&oAtk&&Math.abs(o.x-f.x)<280);
      if(blocking){if(f.state!=='block')f.blockStart=f.clock;f.state='block';f.blockLow=!!inp.d;f.vx*=.5;break}
      if(inp.u&&ground&&!f.noJump){setS(f,'jump');f.vy=-15.5;f.vx=(tow?1:away?-1:0)*fwd*5*c.spd;break}
      if(inp.d){f.state='crouch';f.vx*=.5;break}
      {const tw=tow?1:away?-1:0;if(tw&&tw!==f.ldir){if(f.lastTap===tw&&f.clock-f.tapT<14&&ground){setS(f,'dash');f.dd=tw;f.vx=fwd*tw*(tw>0?10.5:9)*c.spd;if(tw<0)f.inv=8;f.lastTap=0;f.ldir=tw;M.fx('dash',{f});break}f.lastTap=tw;f.tapT=f.clock}f.ldir=tw}
      if(tow){f.vx=fwd*3.9*c.spd;f.state='walk'}
      else if(away){f.vx=-fwd*3.1*c.spd;f.state='walk'}
      else{f.vx*=.6;f.state='idle'}
      break}
    case 'dash':if(f.t>=13)setS(f,'idle');break;
    case 'jump':
      if(take(inp,'H')){startMove(M,f,'JH');f.airAtk=1}else if(take(inp,'L')){startMove(M,f,'JL');f.airAtk=1}
      break;
    case 'atk':runMove(M,f,o,inp);break;
    case 'hit':case 'bstun':if(f.t>=f.stun)setS(f,'idle');break;
    case 'down':if(f.t>=44){setS(f,'getup');f.inv=18}break;
    case 'getup':if(f.t>=14)setS(f,'idle');break;
    case 'dazed':f.vx*=.8;break;
    case 'finisher':f.vx=0;break;
  }
  // physics
  if(f.y<0||f.vy<0){f.vy+=.92;f.y+=f.vy;if(f.y>=0){f.y=0;f.vy=0;land(M,f)}}
  f.x+=f.vx;
  if(f.y>=0){if(f.state==='dash'){if(f.t>8)f.vx*=.8}else if(f.state==='atk'){if(!(f.move.dash&&f.t>=f.move.st&&f.t<f.move.st+f.move.ac))f.vx*=.78}else if(f.state!=='walk')f.vx*=.82}
  const lo=Math.max(40,M.cam-GW/2+40),hi=Math.min(STAGE-40,M.cam+GW/2-40);
  if(f.x<lo)f.x=lo;if(f.x>hi)f.x=hi;
  if(f.state==='atk'&&(f.move.dash||f.move.ult)){f.trail.push({x:f.x,y:f.y});if(f.trail.length>6)f.trail.shift()}else if(f.trail.length)f.trail.shift();
}
function land(M,f){
  if(f.state==='jump')setS(f,'idle');
  else if(f.state==='atk'&&f.airAtk){f.airAtk=0;setS(f,'idle')}
  else if(f.state==='launch'){if(f.ko){setS(f,'ko')}else{setS(f,'down');f.inv=60}M.shake=Math.max(M.shake,5);M.fx('land',{f})}
}
function runMove(M,f,o,inp){
  const m=f.move,t=f.t,a0=m.st,a1=m.st+m.ac,end=a1+m.rc+(f.hits||!m.wh?0:m.wh);
  if(t===a1+m.rc&&!f.hits&&m.wh)M.st.whiffs[f.idx]++;
  if(m.dash&&t>=a0&&t<a1)f.vx=f.face*m.dash;
  if(m.rise&&t===a0){f.vy=-m.rise;f.y-=1;f.vx=f.face*2.2}
  if(m.proj&&t===a0)spawnProj(M,f,m.proj,m.dmg);
  if(m.quake&&t===a0){spawnProj(M,f,'wave',m.dmg);M.shake=Math.max(M.shake,8)}
  if(t>=a0&&t<a1&&m.rng){
    if(m.multi&&(t-a0)%7===0)f.hitThis=0;
    if(!f.hitThis&&inRange(f,o,m)){applyHit(M,f,o,m,f.face);f.hitThis=1}
  }
  if(m.ult&&t===a1&&f.hits>0&&inRange(f,o,{rng:110})&&o.state!=='ko')applyHit(M,f,o,{lvl:'U',dmg:m.fin,kb:9,hs:30,bs:14,launch:1},f.face);
  if((f.hitThis||(!f.cpu&&t>=a0&&(f.mkey==='L'||f.mkey==='H')))&&t>=a0&&!m.ult){
    if((f.mkey==='L'||f.mkey==='H'||f.mkey==='C')&&(peek(inp,'L')||peek(inp,'S'))&&motion(f,/23?6$/)){take(inp,'L');take(inp,'S');f.taps=[];startMove(M,f,'SC');return}
    if((f.mkey==='L'||f.mkey==='H')&&f.seq.length<3){for(const k of ['L','H'])if(take(inp,k)){const sq=f.seq+k;f.seq=sq;if(sq===f.c.combo){M.st.combos[f.idx]++;startMove(M,f,'C')}else startMove(M,f,k);return}}
    if(peek(inp,'S')&&(f.meter>=100||(f.meter>=SPC&&f.mkey!=='C'&&f.mkey!=='S'))){take(inp,'S');startMove(M,f,f.meter>=100?'U':'S');return}
  }
  if(t>=end){if(!f.cpu&&(f.mkey==='L'||f.mkey==='H')&&f.seq&&f.seq.length<3){f.seqT=16}else f.seq='';if(f.y<0)setS(f,'jump');else setS(f,'idle')}
}
function inRange(f,o,m){
  if(o.inv>0||o.state==='down'||o.state==='ko'||o.state==='getup')return false;
  const dx=(o.x-f.x)*f.face,ow=20*o.c.bw;
  if(dx<-14||dx-ow>m.rng)return false;
  if(Math.abs(o.y-f.y)>115)return false;
  return true;
}
function applyHit(M,f,o,m,dir){
  if(o.state==='atk'&&o.mkey==='K'&&o.t>=o.move.st&&o.t<o.move.st+o.move.ac&&!m.grab&&!m.isProj&&M.phase==='fight'){
    M.st.counters[o.idx]++;o.face=f.x>o.x?1:-1;startMove(M,o,'KC');o.inv=16;M.fx('counter',{f:o,o:f,kind:'stance'});applyHit(M,o,f,o.M.KC,o.face);o.hitThis=1;return}
  if(o.state==='block'&&!m.grab&&o.y>=0&&!(m.low&&!o.blockLow)&&!(m.high&&o.blockLow)&&o.clock-o.blockStart<=4&&!o.cpuParryBlock&&M.phase==='fight'){
    M.st.parries[o.idx]++;o.meter=Math.min(100,o.meter+12);if(!m.isProj){setS(f,'hit');f.stun=20;f.vx=-dir*3}o.blockStart=-99;M.stop=M.fast?0:8;M.fx('parry',{f:o,o:f});return}
  const blocking=(o.state==='block'||o.state==='bstun')&&!m.grab&&o.y>=0&&!(m.low&&!o.blockLow)&&!(m.high&&o.blockLow);
  if((o.state==='block'||o.state==='bstun')&&!blocking&&!m.grab)M.st.mixups[f.idx]++;
  let dmg=m.dmg;
  if(blocking){o.hp-=dmg*.12;setS(o,'bstun');o.stun=m.bs||10;o.vx=dir*((m.kb||4)*.7+1);f.meter=Math.min(100,f.meter+3);o.meter=Math.min(100,o.meter+4);M.st.blocked[o.idx]++;if(!m.isProj&&Math.abs(o.x-f.x)<110)f.vx-=dir*2.5;if(M.training&&o.hp<=0)o.hp=1;M.stop=M.fast?0:4;M.fx('block',{f,o});if(o.hp<=0){o.hp=0;KO(M,f,o)}return}
  if(m.grab&&o.y<0)return;
  let ch=false;if(o.state==='atk'&&o.move&&o.t<o.move.st&&!m.isProj){ch=true;dmg*=1.3;M.st.counters[f.idx]++}
  if(f.M.tip&&!m.isProj&&m.rng&&Math.abs(o.x-f.x)>m.rng*.7+10){dmg*=1.15;M.st.tips[f.idx]++;M.fx('tip',{f,o})}
  dmg*=Math.max(.45,1-f.combo*.08);
  if(m.low)M.st.lows[f.idx]++;
  o.hp-=dmg;f.combo++;f.hits++;M.st.hits[f.idx]++;M.st.dmg[f.idx]+=dmg;
  if(f.combo>M.st.maxCombo[f.idx])M.st.maxCombo[f.idx]=f.combo;
  M.comboShow={i:f.idx,n:f.combo,t:70};
  f.meter=Math.min(100,f.meter+6);o.meter=Math.min(100,o.meter+4);
  o.vx=dir*(m.kb||4);
  if(m.launch||o.y<0||(m.lvl==='H'&&f.airAtk)){setS(o,'launch');o.vy=m.sweep?-4:m.grab?-10:-10.5;o.y=Math.min(o.y,-1);o.vx=dir*(m.grab?6:3.2)}
  else{setS(o,'hit');o.stun=(m.hs||16)+(ch?8:0)}
  if(ch)M.fx('counter',{f,o,kind:'hit'});
  if(!m.isProj&&Math.abs(o.x-f.x)<90&&!((f.mkey==='L'||f.mkey==='H')&&f.seq.length<3))f.vx-=dir*(m.lvl==='L'?1.4:2.6);
  const big=m.lvl!=='L';
  M.stop=M.fast?0:(m.lvl==='L'?4:m.lvl==='H'?9:8);M.shake=Math.max(M.shake,m.lvl==='L'?2.5:m.lvl==='H'?9:7);
  M.fx('hit',{f,o,lvl:m.lvl});
  if(M.training&&o.hp<=0)o.hp=1;
  if(o.hp<=0){o.hp=0;KO(M,f,o)}
}
function spawnProj(M,f,k,dmg){
  M.projs.push({o:f,x:f.x+f.face*44,y:k==='wave'?0:-96*f.c.bh,vx:f.face*(k==='fire'?6.8:k==='wave'?7.6:9.5),dmg,k,col:f.c.acc,life:150,r:k==='fire'?17:k==='wave'?22:10,low:k==='wave',spin:0});
}
function updProjs(M){
  for(const p of M.projs){
    p.x+=p.vx;p.life--;p.spin+=.4;
    const t=M.p[p.o.idx^1];
    if(t.state==='ko'||t.state==='down'||t.inv>0)continue;
    const hitX=Math.abs(p.x-t.x)<20*t.c.bw+p.r;
    const hitY=p.low?t.y>-24:Math.abs((t.y-95*t.c.bh)-p.y)<80;
    if(hitX&&hitY){applyHit(M,p.o,t,{lvl:'S',isProj:1,dmg:p.dmg,kb:5,hs:20,bs:12,launch:p.k==='wave'},Math.sign(p.vx));p.life=0}
  }
  for(let i=0;i<M.projs.length;i++)for(let j=i+1;j<M.projs.length;j++){const a=M.projs[i],b=M.projs[j];if(a.o!==b.o&&a.life>0&&b.life>0&&Math.abs(a.x-b.x)<a.r+b.r&&a.low===b.low){a.life=0;b.life=0;M.fx('clash',{x:(a.x+b.x)/2,y:a.y})}}
  M.projs=M.projs.filter(p=>p.life>0&&p.x>-50&&p.x<STAGE+50);
}
function KO(M,w,l){if(M.phase!=='fight')return;w.wins++;M.lastRoundWinner=w;
  if(w.wins>=2&&!M.training){setS(l,'dazed');l.vx=w.face*4;l.hp=0;M.phase='finish';M.phaseT=0;M.ann='finish';M.slow=M.fast?0:20;M.shake=10;M.projs=[];M.fx('finishCall',{w,l});return}
  setS(l,'launch');l.vy=-9;l.vx=w.face*5;l.ko=1;M.phase='ko';M.phaseT=0;M.slow=M.fast?0:40;M.shake=12;M.fx('ko',{w,l})}
function distClass(d){return d<120?'close':d<270?'mid':'far'}
function tryFinisher(M,w,l,inp){const k=['L','H','S'].find(b=>peek(inp,b));if(!k||M.phaseT<20)return;take(inp,k);
  {w.taps=[];M.st.fatal[w.idx]++;M.fatal={i:w.idx,t:0};setS(w,'finisher');M.phase='fatal';M.phaseT=0;M.ann=null;M.fx('fatal',{f:w,o:l})}}
function aiFinish(M,f,o){const I=NOIN();if(f.aiFinT===undefined)f.aiFinT=0;f.aiFinT++;if(f.aiFinDone)return I;if(f.aiFinT>30&&Math.random()<.04){f.aiFinDone=1;if(Math.random()<.75)I.buf.H=1}return I}
function aiScript(f,o,I){if(!f.aiS||!f.aiS.length)return false;const st=f.aiS[0];const fw=o.x>f.x?'r':'l',bk=fw==='r'?'l':'r';
  const d=st.d;if(d===2||d===1||d===3)I.d=1;if(d===6||d===3||d===9)I[fw]=1;if(d===4||d===1||d===7)I[bk]=1;if(d===8||d===7||d===9)I.u=1;if(st.b)I.buf[st.b]=1;
  if(--st.n<=0)f.aiS.shift();return true}
function scriptFor(seq,btn){const out=[];[...seq].forEach((ch,i)=>{if(i&&seq[i-1]===ch)out.push({d:5,n:2});out.push({d:+ch,n:3})});out.push({d:+seq[seq.length-1],n:1,b:btn});return out}
function reach(f,o,k){const m=f.M[k];if(!m||!m.rng)return 0;const back=(o.state==='walk'&&Math.sign(o.vx||0)===Math.sign(o.x-f.x))?(m.st||4)*2.2:0;return m.rng+20*o.c.bw-6-(m.st||4)*.8-back-(f.c.id==='nyx'||f.c.id==='selene'?12:0)}
function ai(M,f,o){
  const I=NOIN();const h=f.hab;if(o.state!==h.ls){if(o.state==='jump')h.jump++;if(o.state==='crouch')h.low++;if(o.state==='bstun'){if(o.blockLow)h.loB++;else h.hiB++}if(o.state==='atk'&&o.move){if(o.move.lvl==='H')h.heavy++;if(o.move.proj)h.proj++;if(o.move.low)h.lows++}h.ls=o.state;if(++h.n%60===0)for(const k of ['jump','low','hiB','loB','heavy','proj','lows'])h[k]*=.85}
  if(aiScript(f,o,I))return I;const d=Math.abs(o.x-f.x),dir=o.x>f.x?1:-1,tow=dir>0?'r':'l',away=dir>0?'l':'r';const D=M.diff[f.idx],P=f.pers;
  if(NEUTRAL[f.state]&&f.y===0){
    if(o.state==='jump'&&o.vy>-3&&d<reach(f,o,'H')+25&&Math.random()<(.03+Math.min(.22,h.jump*.035))*D){I.buf.H=1;return I}
    if(o.state==='atk'&&o.move&&!o.hitThis&&o.t>o.move.st+o.move.ac&&d<reach(f,o,'H')&&Math.random()<(P==='pat'?.28:P==='ctr'?.2:.1)*D){I.buf[d<reach(f,o,'L')?'L':'H']=1;return I}
    if(P==='ctr'&&o.state==='atk'&&o.move&&o.move.lvl==='H'&&d<120&&o.t<o.move.st-2&&Math.random()<(.05+Math.min(.12,h.heavy*.02))*D){f.aiS=scriptFor('214','H');aiScript(f,o,I);return I}}
  const threat=(o.state==='atk'&&d<200&&o.t<o.move.st+o.move.ac)||M.projs.some(p=>p.o===o&&Math.abs(p.x-f.x)<200&&!p.low);
  const lowThreat=M.projs.some(p=>p.o===o&&p.low&&Math.abs(p.x-f.x)<150);
  if(lowThreat&&Math.random()<.5*D){I.u=1;I[tow]=1;return I}
  if(f.aiHold>0){f.aiHold--;I.b=1;if(f.aiLow)I.d=1;if(!f.aiHold)f.cpuParryBlock=0;return I}
  if(f.aiQ&&f.aiQ.length){if(f.state==='atk'&&f.hitThis&&f.t>=f.move.st){I.buf[f.aiQ.shift()]=1;return I}if(NEUTRAL[f.state]&&f.aiQ.length===3){if(d<reach(f,o,f.aiQ[0])-4){I.buf[f.aiQ.shift()]=1}else I[tow]=1;return I}if(f.state!=='atk')f.aiQ=null;else return I}
  if(threat&&NEUTRAL[f.state]&&o.state==='atk'&&Math.abs(o.x-f.x)<120&&o.t<o.move.st-2&&Math.random()<.05*D){f.aiS=scriptFor('214','H');aiScript(f,o,I);return I}
  if(threat&&NEUTRAL[f.state]&&Math.random()<.42*D*(P==='agg'?.8:P==='pat'?1.2:1)){I.b=1;f.aiLow=o.state==='atk'&&o.move&&o.move.low?Math.random()<.7*D:Math.random()<.15+Math.min(.4,h.lows*.06);f.aiHold=8;f.cpuParryBlock=Math.random()>(P==='ctr'?.35:.15)*D;return I}
  f.aiT--;
  if(f.aiT<=0){f.aiT=(8+Math.random()*18)/D*(P==='agg'?.75:P==='pat'?1.25:1);const r=Math.random(),sp=f.c.sp,ranged=sp==='proj'||sp==='reach'||sp==='quake';
    if(f.meter>=100&&d<170&&r<.6)f.aiPlan='S';
    else if(d>230)f.aiPlan=(ranged&&r<.4)?'S':(r<.82?'in':'jump');
    else if(d>95)f.aiPlan=r<.42?'in':r<.55?'jump':(r<.72&&f.meter>=SPC&&sp!=='grab')?'S':r<.9?'H':'out';
    else{f.aiPlan=r<.08?'CL':r<.16?'CH':r<.3?'L':r<.5?'H':(r<.6&&f.meter>=SPC)?'S':r<.68?'out':r<.72?'wait':'CMB';if(f.aiPlan==='CMB'){f.aiQ=f.c.combo.split('');f.aiPlan='wait'}}
    if(d<=230){const lowB=Math.max(0,Math.min(.22,(h.hiB-h.loB)*.045)),jmpB=Math.max(0,Math.min(.2,(h.loB-h.hiB)*.045+(h.low>3?.04:0))),q=Math.random();if(q<lowB&&!f.aiQ)f.aiPlan=d<95?(Math.random()<.5?'CL':'CH'):'CH';else if(q<lowB+jmpB&&!f.aiQ)f.aiPlan='jump'}
    if((f.c.sp==='grab'||f.c.sp==='rising')&&d<160&&Math.random()<.16&&!f.aiQ)f.aiPlan='SCq';
    if(P==='agg'&&(f.aiPlan==='out'||f.aiPlan==='wait')&&Math.random()<.6)f.aiPlan='in';
    if(P==='pat'&&f.aiPlan==='in'&&d<260&&Math.random()<.3)f.aiPlan='wait';
    if(h.proj>3&&d>230&&Math.random()<.3)f.aiPlan='jump';
  }
  const p=f.aiPlan;const untouch=o.inv>0||o.state==='down'||o.state==='getup'||o.state==='ko'||(o.state==='launch'&&o.y<-40);
  if(untouch&&p!=='in'&&p!=='out'&&p!=='jump'&&p!=='jatk'){if(d>140)I[tow]=1;else if(d<70)I[away]=1;return I}
  if(p==='in'){I[tow]=1;if(d>260&&Math.random()<.02*D&&f.state==='walk'){f.ldir=0;f.lastTap=dir>0?1:-1;f.tapT=f.clock}}
  if(p==='out')I[away]=1;
  if(p==='jump'){I.u=1;I[tow]=1;f.aiPlan='jatk'}
  if(p==='jatk'){if(f.state==='jump'&&f.vy>0&&d<120){I.buf[Math.random()<.5?'L':'H']=1;f.aiPlan='in'}else if(f.state!=='jump'&&f.t>4)f.aiPlan='in'}
  if(p==='S'&&f.meter<SPC&&Math.random()<.7*D){f.aiS=scriptFor('236','L');f.aiPlan='wait';aiScript(f,o,I);return I}
  if(p==='SCq'){if(d<reach(f,o,'S')&&NEUTRAL[f.state]){f.aiS=scriptFor('236','L');f.aiPlan='wait';aiScript(f,o,I);return I}I[tow]=1;return I}
  if(p==='CL'||p==='CH'){if(d<reach(f,o,p)){I.d=1;I.buf[p==='CL'?'L':'H']=1;f.aiPlan='wait'}else I[tow]=1;return I}
  if(p==='L'||p==='H'||p==='S'){
    const need=p==='S'?(f.c.sp==='dash'?80:f.c.sp==='grab'||f.c.sp==='rising'?reach(f,o,'S'):330):reach(f,o,p);
    if(d<need){I.buf[p]=1;f.aiPlan=p==='L'&&Math.random()<.65*D?'L2':'wait'}else I[tow]=1;
  }
  else if(p==='L2'){if(f.state==='atk'&&f.t<f.move.st+f.move.ac){return I}if(!(f.hitThis||o.state==='bstun'||o.state==='hit')){f.aiPlan='wait';return I}I.buf.L=1;f.aiPlan=Math.random()<.25*D?'QC':Math.random()<.5?'H2':'wait'}
  else if(p==='QC'){if(f.state==='atk'&&f.hitThis){f.aiS=scriptFor('236','L');f.aiPlan='wait';aiScript(f,o,I)}else if(f.state!=='atk')f.aiPlan='wait'}
  else if(p==='H2'){if(!(f.hitThis||o.state==='bstun'||o.state==='hit')&&f.state!=='atk'){f.aiPlan='wait';return I}I.buf.H=1;f.aiPlan=f.meter>=SPC&&Math.random()<.5?'S2':'wait'}
  else if(p==='S2'){I.buf.S=1;f.aiPlan='wait'}
  return I;
}
function dummyIn(M,f,o){const I=NOIN(),d=Math.abs(o.x-f.x),tow=o.x>f.x?'r':'l';
  if(d>150){if(M.clock%3)I[tow]=1;return I}
  if(NEUTRAL[f.state]&&M.clock%75===0){if(M.dummy==='low'){I.d=1;I.buf.H=1}else if(M.dummy==='jump'){I.u=1}else I.buf.H=1}
  if(f.state==='jump'&&f.vy>0&&M.dummy==='jump')I.buf.H=1;
  return I}
function resetRound(M){
  const [a,b]=M.p;
  for(const f of [a,b]){f.hp=f.c.hp;f.hpShow=f.hp;f.y=0;f.vx=0;f.vy=0;f.state='idle';f.t=0;f.ko=0;f.combo=0;f.chain=0;f.taps=[];f.aiFinT=0;f.aiFinDone=0;f.aiS=null;f.noJump=0;f.inv=0;f.alpha=1;f.trail=[]}
  a.x=STAGE/2-160;b.x=STAGE/2+160;a.face=1;b.face=-1;M.cam=STAGE/2;M.projs=[];M.fatal=null;M.timer=60*60;M.phase='intro';M.phaseT=0;M.ann='round';
}
function stepMatch(M,in1,in2){
  M.st.frames++;
  if(M.cine>0){M.cine--;return}
  if(M.stop>0){M.stop--;return}
  if(M.slow>0){M.slow--;if(M.slow%3!==0)return}
  M.clock++;M.phaseT++;
  const [a,b]=M.p,act=M.phase==='fight';
  if(M.phase==='finish'){const w=M.lastRoundWinner,l=M.p[w.idx^1];const wi=w.cpu?aiFinish(M,w,l):(w.idx===0?in1:in2);
    w.noJump=1;if(wi)tryFinisher(M,w,l,wi);if(M.phase!=='finish')return;w.lastTap=0;stepF(M,w,l,wi?{...wi,buf:{}}:NOIN());if(w.state==='atk')setS(w,'idle');stepF(M,l,w,NOIN());
    if(M.phase==='finish'&&M.phaseT>=240){setS(l,'launch');l.vy=-8;l.vx=w.face*5;l.ko=1;M.phase='ko';M.phaseT=70;M.ann='ko'}
    const mid0=(a.x+b.x)/2;M.cam+=(Math.max(GW/2,Math.min(STAGE-GW/2,mid0))-M.cam)*.12;return}
  if(M.phase==='fatal'){const w=M.p[M.fatal.i],l=M.p[M.fatal.i^1];M.fatal.t++;stepF(M,w,l,NOIN());if(M.fatal.t===50){setS(l,'launch');l.vy=-12;l.vx=w.face*7;l.ko=1}stepF(M,l,w,NOIN());if(M.fatal.t===50)M.shake=16;if(M.fatal.t>=200){setS(w,'win');M.phase='ko';M.phaseT=150;M.ann='victory'}return}
  const i1=act?(a.cpu?ai(M,a,b):in1):NOIN(),i2=act?(M.training?(M.dummy?dummyIn(M,b,a):NOIN()):b.cpu?ai(M,b,a):in2):NOIN();
  stepF(M,a,b,i1);stepF(M,b,a,i2);
  // push apart
  if(Math.abs(a.y-b.y)<100&&a.state!=='ko'&&b.state!=='ko'){const minD=20*(a.c.bw+b.c.bw),dx=b.x-a.x;if(Math.abs(dx)<minD){const s=(minD-Math.abs(dx))/2*(dx>=0?1:-1);a.x-=s;b.x+=s}}
  updProjs(M);
  if(!NEUTRAL[b.state]&&b.state!=='atk'){}else if(b.state!=='hit')a.combo=0;
  if(!NEUTRAL[a.state]&&a.state!=='atk'){}else if(a.state!=='hit')b.combo=0;
  if(NEUTRAL[b.state])a.combo=0;if(NEUTRAL[a.state])b.combo=0;
  for(const f of M.p)f.hpShow+=(f.hp-f.hpShow)*(f.hpShow>f.hp?.06:1);
  const mid=(a.x+b.x)/2;M.cam+=(Math.max(GW/2,Math.min(STAGE-GW/2,mid))-M.cam)*.12;
  if(M.comboShow&&--M.comboShow.t<=0)M.comboShow=null;
  if(M.phase==='intro'){if(M.phaseT===62)M.ann='fight';if(M.phaseT>=100){M.phase='fight';M.ann=null}}
  else if(M.phase==='fight'){if(M.training){M.timer=99*60;for(const f of M.p)if(NEUTRAL[f.state]&&M.p[f.idx^1].combo===0&&f.t>40&&f.hp<f.c.hp)f.hp=Math.min(f.c.hp,f.hp+1.5)}M.timer--;if(M.timer<=0){M.timer=0;M.st.timeouts++;const w=a.hp/a.c.hp>=b.hp/b.c.hp?a:b,l=w===a?b:a;M.phase='ko';M.phaseT=0;M.ann='time';w.wins++;M.lastRoundWinner=w;M.fx('timeup',{})}}
  else if(M.phase==='ko'){
    if(M.phaseT===2&&M.ann!=='time')M.ann='ko';
    if(M.phaseT===70){const w=M.lastRoundWinner;if(w.state!=='ko'){setS(w,'win')}M.ann=w.wins>=2?'victory':'roundwin'}
    if(M.phaseT>=170){M.st.rounds++;if(a.wins>=2||b.wins>=2){M.over=true;M.winner=a.wins>=2?a:b;M.phase='over'}else{M.round++;resetRound(M)}}
  }
}
//CORE-END
if(typeof module!=='undefined')module.exports={CH,newMatch,stepMatch,NOIN,W,H,STAGE};
