(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Lf={escapeSec:30},Uf={dashFactor:1.8,dashSec:.45,dashCooldownSec:5},Df={wide:{minWidthM:7.72,widthPerRadius:8.25,heightM:9.68,heightPerRadius:2.45},ready:{pitchDeg:36,minWidthM:9.02,heightM:9.56},escape:{pitchDeg:38,minWidthM:18.5,heightM:22}},If={damagePct:10},La={clock:Lf,move:Uf,camera:Df,contact:If,escape:{startU:1e3,countdownSec:3,rewards:{metersPerCoin:10,perBonus:3,finish:10,clean:5},lengthM:100,halfWidthM:7,speedMps:4,sideSpeedMps:5,tractorStartM:-8,tractorSpeedMps:3.95,slowSpeedMps:1,slowSec:1.5,maxHits:3,postHalfWidthM:1.5,gateBonusU:50,bonusRadiusM:.25,gates:[{s:14,blockX:0,bonusX:3.6},{s:32,blockX:3.6,bonusX:-3.6},{s:50,blockX:-3.6,bonusX:0},{s:68,blockX:0,bonusX:-3.6},{s:86,blockX:-3.6,bonusX:3.6}]}},kf=1228,Nf=10,zf={hz:60,maxSteps:6,bossSecond:240,endSecond:300},Ff={hurtLockSec:.8,startU:50,minU:10,impactBaseU:200,radiusM:.42,maxRadiusM:1.32,deadZone:.12,lightMps:2.8,heavyMps:2.3,lightDpsTurn:540,heavyDpsTurn:250,heavyAtU:1e3,accelerateSec:.1,brakeSec:.16,dashSec:.35,dashSpeedFactor:2,dashCdSec:4,dashIFrameSec:.2,chargeM:10,rollMinMps:.6,rollHitCdSec:.55,rollHit:12,kgPerBonus:10,dashHitFactor:2,pickupPadM:.12,weaponSlots:4,passiveSlots:4,xpByLevel:[0,10,32,58,93,134,182,238,304,382,474,580,700,836,990],duplicateXp:8,bulkU:150,counterU:20,raidRewardU:50,eventRewardU:60,firstProtectSec:8},Of={halfX:12,halfZ:16,home:[0,10],gridM:2,starter:[["pellet",0,9],["clod",0,8],["carrot",0,7],["clod",0,6],["pat",0,5]],fixedHen:[0,3.7],forcedHive:[3,2],pods:[[-3.5,2],[-8,7],[8,8],[-8,-3],[8,-5],[0,-11]],podOrder:["cactus","wheel","barrel","mushroom","mill","rod"],layouts:[[0,1,2,3,4,5],[4,5,3,0,1,2],[2,4,1,5,3,0]],blockers:[["cottage",-8.8,-12.4,1.4,.85],["shed",-6,-11.8,.8,.65],["cart",8.7,12.3,.6,.4],["rocks",-9,12,.6,.55],["pine",9.6,-12.2,.35,.35]],food:[{id:"pellet",name:"羊粪粒",gainU:10,n:32,respawn:14,r:.1},{id:"clod",name:"草粪团",gainU:30,n:16,respawn:20,r:.16},{id:"carrot",name:"胡萝卜",gainU:30,n:10,respawn:23,r:.14},{id:"pat",name:"大牛粪",gainU:50,n:8,respawn:28,r:.21}],livestock:[["sheep",6,500,100,.22],["cow",1,1e3,200,.42]],henBonusU:80,sourceR:.25,resupplyAt:[48,144],bonusPatchAt:[60,156],patchCenters:[[-5,0],[5,-1],[0,-6]],patchSec:20,patchFood:5},Bf={pitch:56,minWidth:6.6,diameterRatio:.265,zoomSec:.35,target:[.52,.57],bossWidth:11.6},Hf=[{id:"hen",name:"母鸡",needU:200,cd:1.2,range:4.5,hit:[16,24,32],count:[1,1,1],effect:"鸡蛋直射，命中首个目标"},{id:"hive",name:"蜂窝",needU:250,cd:1.5,range:5,hit:[8,9,10],count:[2,3,4],effect:"按精英优先派蜂，每蜂命中一次"},{id:"barrel",name:"油桶",needU:350,cd:2.4,range:3.8,hit:[26,38,52],count:[1,1,1],effect:"投掷油罐，落点半径 1.15 m 爆炸"},{id:"mushroom",name:"蘑菇",needU:400,cd:2,range:3.6,hit:[6,9,12],count:[3,3,3],effect:"半径 1.1 m 孢子区，0、0.5、1 秒各一跳"},{id:"cactus",name:"仙人掌",needU:250,cd:1,range:1.6,hit:[11,17,24],count:[1,1,1],effect:"球缘向外发刺，范围内每敌一次"},{id:"wheel",name:"车轮",needU:300,cd:1.6,range:4.2,hit:[16,24,32],count:[1,1,1],effect:"穿透直线上的前三个敌人"},{id:"mill",name:"风车",needU:450,cd:2.1,range:3.8,hit:[18,27,36],count:[1,1,1],effect:"半径 1.4 m 阵风，将小怪向落点拉 0.65 m"},{id:"rod",name:"避雷针",needU:500,cd:1.4,range:4.5,hit:[14,21,28],count:[1,1,1],effect:"首击后向 1.8 m 内不同单位跳跃两次"}],Vf=[{id:"bombEgg",name:"爆炸鸡蛋",pair:["hen","barrel"],cd:1.2,range:4.6,hit:[46,56,66],count:[1,1,1],effect:"每枚鸡蛋落点半径 1.35 m 爆炸一次"},{id:"venom",name:"毒蜂群",pair:["hive","mushroom"],cd:1.5,range:5,hit:[13,16,18],count:[4,4,4],effect:"四蜂追击，每蜂命中附加半径 0.8 m 的半伤毒雾"},{id:"spike",name:"滚刺轮",pair:["cactus","wheel"],cd:1.2,range:4.2,hit:[40,49,58],count:[1,1,1],effect:"直线穿透 5 敌，同时对 1 m 内未中者造成一半伤害"},{id:"storm",name:"雷暴风眼",pair:["mill","rod"],cd:1.4,range:4.5,hit:[40,49,58],count:[1,1,1],effect:"半径 1.6 m 拉拢后击中至多 5 个敌人"}],Gf=[{id:"reach",name:"黏性",rankValues:[.25,.5],unit:"普通拾取额外距离 m"},{id:"speed",name:"健足",rankValues:[8,16],unit:"移动速度增加 %"},{id:"shell",name:"甲壳",rankValues:[12,24],unit:"受击掉重减少 %"},{id:"breath",name:"蓄力",rankValues:[9,8],unit:"齐射充能距离 m"},{id:"drift",name:"转向",rankValues:[20,40],unit:"转速增加 %"},{id:"cool",name:"急行",rankValues:[3.5,3],unit:"冲刺冷却秒数"},{id:"aim",name:"瞄准",rankValues:[10,20],unit:"武器索敌距离增加 %"},{id:"bite",name:"重击",rankValues:[10,20],unit:"碾压伤害增加 %"}],Wf=[{id:"ant",name:"工蚁",hp:12,r:.14,speed:1.1,damage:9,xp:1,cd:1.2,tell:.25},{id:"guard",name:"兵蚁",hp:36,r:.21,speed:.9,damage:15,xp:2,cd:2,tell:.45},{id:"spit",name:"酸蚁",hp:24,r:.16,speed:.85,damage:12,xp:2,cd:3,tell:.7},{id:"horn",name:"独角仙",hp:480,r:.66,speed:1.35,damage:28,xp:18,cd:5,tell:1.1},{id:"ram",name:"公羊",hp:100,r:.44,speed:1.64,damage:15,xp:4,cd:5,tell:.85},{id:"boar",name:"野猪",hp:145,r:.53,speed:2.15,damage:21,xp:6,cd:3.8,tell:.87},{id:"scorpion",name:"赤岩蝎",hp:96,r:.46,speed:1.55,damage:16,xp:5,cd:4.2,tell:1.16},{id:"croc",name:"沼鳄",hp:155,r:.56,speed:1.85,damage:23,xp:7,cd:5.2,tell:1.32},{id:"king",name:"铁角王",hp:3900,r:.92,speed:1.4,damage:34,xp:0,cd:4.5,tell:1.25}],Xf=[{start:0,end:24,every:3,batches:[[2,0,0]]},{start:24,end:72,every:3,batches:[[3,0,0],[3,1,0]]},{start:72,end:120,every:3,batches:[[3,1,0],[3,1,1]]},{start:120,end:168,every:2.5,batches:[[3,2,1]]},{start:168,end:216,every:2,batches:[[3,2,1]]},{start:216,end:240,every:2,batches:[[4,2,2]]},{start:240,end:300,every:4,batches:[[3,1,0]]}],Yf=[[84,480],[196,780]],qf=60,Zf=2,jf={clearCoins:60,perLevel:5,perMinute:5,skins:[["charcoal","炭黑",0],["umber","赤褐",200],["silver","岩灰",420],["amber","古铜",720]]},Ft={seed:kf,kgUnits:Nf,clock:zf,player:Ff,map:Of,camera:Bf,weapons:Hf,fusions:Vf,passives:Gf,enemies:Wf,waves:Xf,eliteSpawns:Yf,maxMob:qf,maxElite:Zf,meta:jf},{player:gt,map:Nt,clock:uo,camera:Fn}=Ft,{escape:oe,move:Ua,contact:$f,camera:Tn}=La,Mo=Ft.meta.skins.map(([i,t,e])=>({id:String(i),name:String(t),coins:+e})),ii=uo.hz,Qt=1/ii,J=i=>Math.round(i*ii),re=i=>String(i/Ft.kgUnits),Xt=(i,t,e)=>Math.max(t,Math.min(e,i)),Kf=i=>Math.min(gt.maxRadiusM,gt.radiusM*Math.cbrt(i/gt.startU)),Ae=i=>Jf[i],Jf=Object.fromEntries([...Ft.weapons,...Ft.fusions].map(i=>[i.id,i])),sr=i=>Ft.fusions.find(t=>t.pair.includes(i)),Co=i=>Ft.passives.find(t=>t.id===i),He=(i,t)=>{const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n);return s?{x:e/s,z:n/s}:{x:0,z:-1}},ru={x:0,z:0},bt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function bl(i,t){const e=Math.hypot(i,t);if(e<=gt.deadZone)return{...ru};const n=(Math.min(1,e)-gt.deadZone)/(1-gt.deadZone)/e;return{x:Math.round(i*n*1e3)/1e3,z:Math.round(t*n*1e3)/1e3}}function an(i){return function(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}}const _r=Nt.blockers.map(([i,t,e,n,s])=>({kind:String(i),x:+t,z:+e,w:+n,d:+s}));function Qs(i,t,e=_r){return(e.open||Math.abs(i.x)+t<=Nt.halfX&&Math.abs(i.z)+t<=Nt.halfZ)&&e.every(n=>Math.hypot(Math.max(0,Math.abs(n.x-i.x)-n.w),Math.max(0,Math.abs(n.z-i.z)-n.d))>t)}function Re(i,t,e=_r){e.open||(i.x=Xt(i.x,t-Nt.halfX,Nt.halfX-t),i.z=Xt(i.z,t-Nt.halfZ,Nt.halfZ-t));for(const n of e){const s=i.x-n.x,r=i.z-n.z,o=s-Xt(s,-n.w,n.w),a=r-Xt(r,-n.d,n.d),c=o*o+a*a;if(!(c>=t*t))if(!c)n.w-Math.abs(s)<n.d-Math.abs(r)?i.x=n.x+(n.w+t)*Math.sign(s||1):i.z=n.z+(n.d+t)*Math.sign(r||1);else{const l=t/Math.sqrt(c)-1;i.x+=o*l,i.z+=a*l}}}function oi(i,t,e,n){const s=i.x-e.x,r=i.z-e.z,o=t.x-i.x,a=t.z-i.z,c=s*s+r*r-n*n;if(c<=0)return 0;const l=o*o+a*a,h=o*s+a*r,u=h*h-l*c;return!l||h>=0||u<0?1/0:(-h-Math.sqrt(u))/l}function Qf(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-8)return;const r=s/(2*n),o=Math.sin(r)/s,a=e*o,c=-t*o,l=Math.cos(r),[h,u,f,d]=i;i[0]=l*h+a*d-c*u,i[1]=l*u+c*h-a*f,i[2]=l*f+c*d+a*u,i[3]=l*d-a*h-c*f;const g=Math.hypot(...i);for(let x=0;x<4;x++)i[x]/=g}class td{left=0;dropped=0;clear(){this.left=0}advance(t,e){for(this.left+=Math.max(0,t)*ii,this.left>uo.maxSteps&&(this.dropped+=this.left-uo.maxSteps,this.left=uo.maxSteps);this.left>=1-1e-9;)if(this.left-=1,!e()){this.clear();break}}}const Ii=[50,120,250,500],zi={blast:{name:"爆裂球",icon:"bombEgg",text:["碾中敌人引爆周围，造成 28 伤害","爆炸扩大，伤害升到 48"]},spark:{name:"雷鸣球",icon:"rod",text:["每滚 5 米，电击 3 个目标","每滚 4 米，电击 5 个目标"]},thorns:{name:"荆棘球",icon:"spike",text:["每秒刺伤贴身敌人，静止也生效","刺伤范围扩大，伤害翻倍"]},magnet:{name:"贪吃球",icon:"reach",text:["吸入附近食物，多获得 25% 重量","吸力加倍，多获得 50% 重量"]},flock:{name:"鸡群球",icon:"hen",text:["两只小鸡护卫，轮流投蛋","四只小鸡护卫，投蛋加快"]},gas:{name:"沼气球",icon:"mushroom",text:["滚动留下 3 秒毒雾，持续伤敌","毒雾扩大，伤害翻倍"]},iron:{name:"重岩球",icon:"shell",text:["碾伤 +60%，掉重减少 15%，减速 6%","碾伤 +120%，掉重减少 30%，减速 12%"]}},ou=Object.keys(zi),au=(i,t)=>zi[i].text[t-1],ed=()=>({blast:0,spark:0,thorns:0,magnet:0,flock:0,gas:0,iron:0}),nd=gt.maxRadiusM+.91;class id{constructor(t=!1){this.racing=t,t&&(this.x=this.z=0,this.immune=0,this.save())}racing;x=Nt.home[0];z=Nt.home[1];u=gt.startU;before={x:this.x,z:this.z};speed=0;angle=0;turn=1;dist=0;hit=0;immune=J(gt.firstProtectSec);cooldown=0;boost=0;charge=0;rot=[0,0,0,1];passives={};attached=[];mud=0;blocks=_r.slice();forms=ed();wind=0;flight;rainy=!1;recoil;get frenzy(){return this.u>=1e4&&!this.racing}get broken(){return!this.racing&&this.u<gt.minU}get r(){if(this.racing)return Math.min(1.2,.34*Math.cbrt(this.u/50));const t=Math.max(0,Math.cbrt(this.u/1550)-1);return Kf(this.u)+(t<=.5?t:.91-.41/(1+(t-.5)/.41))}get fx(){return Math.sin(this.angle)}get fz(){return-Math.cos(this.angle)}value(t,e=0){return this.passives[t]?Co(t).rankValues[this.passives[t]-1]:e}mult(t){return 1+this.value(t)/100}get dashTicks(){return J(this.racing?Ua.dashCooldownSec:this.value("cool",gt.dashCdSec))}save(){this.before.x=this.x,this.before.z=this.z}advance(){const t=this.x-this.before.x,e=this.z-this.before.z;this.dist+=Math.hypot(t,e),Qf(this.rot,t,e,this.r)}socket(t){const e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n),r=s?e/s:this.fx,o=s?n/s:this.fz,a=.62,[c,l,h,u]=this.rot,f=Math.hypot(1,a),d=2*(h*a-l*o),g=2*(c*o-h*r),x=2*(l*r-c*a);return[(r+u*d+h*g-l*x)/f,(a+u*g+c*x-h*d)/f,(o+u*x+l*d-c*g)/f]}move(t){this.save();const e=Xt((this.u-gt.startU)/(gt.heavyAtU-gt.startU),0,1),n=Math.min(1,Math.hypot(t.x,t.z));if(n&&!this.boost){const x=(gt.lightDpsTurn+(gt.heavyDpsTurn-gt.lightDpsTurn)*e)*this.mult("drift")*Math.PI/180*Qt,m=Math.atan2(t.x,-t.z)-this.angle;let p=Math.atan2(Math.sin(m),Math.cos(m));Math.abs(Math.abs(p)-Math.PI)<1e-6&&(p=this.turn*Math.PI),Math.abs(p)>1e-5&&(this.turn=Math.sign(p)),this.angle+=Xt(p,-x,x)}const s=!!t.dash&&!this.cooldown&&!this.boost&&(!!n||this.speed>.02);s&&(this.boost=J(gt.dashSec),this.cooldown=this.dashTicks,this.immune=Math.max(this.immune,J(gt.dashIFrameSec)));const r=this.boost>0,o=(gt.lightMps+(gt.heavyMps-gt.lightMps)*e)*this.mult("speed")*(this.mud>0?.67:1)*(1-.06*this.forms.iron)*(this.frenzy?1.27:1);r?this.speed=o*gt.dashSpeedFactor:this.speed+=(o*n-this.speed)*(1-Math.exp(-Qt/(n?gt.accelerateSec:gt.brakeSec*(this.rainy?3.8:1)))),this.speed<.02&&(this.speed=0);const a=this.fx*this.speed*Qt,c=this.fz*this.speed*Qt;if(this.x+=a,this.z+=c,this.recoil){const x=this.recoil;this.x+=x.x*.18,this.z+=x.z*.18,x.x*=.82,x.z*=.82,Math.hypot(x.x,x.z)<.02&&(this.recoil=void 0)}const l=this.x,h=this.z;Re(this,this.r,this.blocks),r&&(this.boost--,Math.hypot(this.x-l,this.z-h)>1e-6&&(this.boost=0,this.speed=0));const u=this.x-this.before.x,f=this.z-this.before.z,d=Math.abs(u)<=Math.abs(a)+1e-6&&Math.abs(f)<=Math.abs(c)+1e-6||Math.hypot(u,f)<=this.speed*Qt+1e-6,g=d?Math.hypot(u,f):0;return(d||this.recoil)&&this.advance(),r||(this.charge=Math.min(1,this.charge+g/this.value("breath",gt.chargeM))),this.charge>1-1e-8&&(this.charge=1),{dash:s,boosted:r,rolling:g/Qt>=gt.rollMinMps}}}const sd=["bulk","power","coins"],rd=i=>gt.xpByLevel.filter(t=>i>=t).length;class od{constructor(t=Ft.seed,e=!1){this.seed=t,this.player=new id(e),this.genes=an(t+773),this.draw=an(t+537)}seed;player;farmTick=0;roadTick=0;slots=Array(gt.weaponSlots).fill(null);xp=0;kills=0;spent=0;power=0;extra=0;prompt="";cards=[];events=[];choices=[];fusion="";tracked="";prompted=new Set;henBonus=!1;seq=0;evolutions=[];unlocked=0;genes;draw;queue=[];requested="";declined=!1;get tick(){return this.farmTick+this.roadTick}get level(){return rd(this.xp)}get held(){return this.queue[0]}get incoming(){return this.requested||this.held?.kind||""}emit(t,e=0,n=this.player,s=0,r=""){this.events.push({kind:t,delta:e,x:n.x,z:n.z,tick:this.tick,seq:++this.seq,id:s,source:r})}owned(t){return this.slots.find(e=>e&&(e.kind===t||e.kind===sr(t)?.id))}pair(t){const e=Ft.fusions.find(s=>s.id===t);if(!e)return[];const n=e.pair.map(s=>this.slots.findIndex(r=>r?.kind===s&&r.rank>=2)).sort((s,r)=>s-r);return n[0]<0?[]:n}get available(){return Ft.fusions.filter(t=>this.pair(t.id).length)}mate(t){return sr(t)?.pair.find(e=>e!==t)}missing(){const t=[];for(const e of this.slots){const n=e&&this.mate(e.kind);n&&!this.owned(n)&&t.push(n)}return t}addXp(t){this.xp+=t}convert(){this.level>=gt.xpByLevel.length?this.extra+=5:this.addXp(gt.duplicateXp)}star(t){if(t.rank===3){this.convert(),this.emit("converted");return}t.rank++,this.emit("star",t.rank,this.player,0,t.kind)}mount(t,e,n){const s=this.player;let r=s.socket(e);for(let o=1;o<=10&&this.slots.some((a,c)=>a&&n!==c&&a.local.reduce((l,h,u)=>l+h*r[u],0)>.61);o++){const a=o*2.4,c=.93-.18*o,l=Math.sqrt(1-c*c);r=[Math.cos(a)*l,c,Math.sin(a)*l]}this.slots[n]={kind:t,rank:1,cd:0,local:r,since:this.tick},t==="hen"&&!this.henBonus&&(s.u+=Nt.henBonusU,this.henBonus=!0,this.emit("hen",Nt.henBonusU)),this.emit("attach",0,s,n,t),this.tracked===t&&(this.tracked="")}complete(t=!0){const e=this.queue.shift();e&&(e.taken=t,e.ignore=!t),this.declined=!1,this.requested=""}reserve(t){!t.taken&&!t.ignore&&!this.queue.includes(t)&&this.queue.push(t)}boxes(){const t=[...this.missing(),...this.slots.filter(e=>e&&e.rank<3).map(e=>e.kind)];return[...new Set(t)].slice(0,2).concat(this.player.u<Ii[0]*Ft.kgUnits?"bulk":"xp")}draft(){const t=this.player,e=this.slots.filter(r=>r&&r.rank<3).map(r=>r.kind),n=Ft.passives.map(r=>r.id).filter(r=>(t.passives[r]||0)<2&&(t.passives[r]||Object.keys(t.passives).length<gt.passiveSlots)),s=r=>{const o=[];for(const a of r){if(this.cards.includes(a))continue;o.push(a);const c=this.mate(a);c&&this.owned(a)?.rank===1&&(this.owned(c)?.rank||0)>=2&&o.push(a)}o.length&&this.cards.push(o[Math.floor(this.draw()*o.length)])};for(s(e),s(n);this.cards.length<Math.min(3,e.length+n.length);)s([...e,...n]);for(const r of sd)this.cards.length<3&&this.cards.push(r)}upgrade(t){const e=this.player,n=this.owned(t);if(n)this.star(n);else if(t==="bulk")e.u+=gt.bulkU,this.emit("pickup",gt.bulkU),this.unlocked=Ii.filter(s=>e.u>=s*Ft.kgUnits).length;else if(t==="power")this.power+=3;else if(t==="coins")this.extra+=5;else if(t==="xp")this.convert();else{const s=e.dashTicks;e.passives[t]=(e.passives[t]||0)+1,t==="cool"&&(e.cooldown=Math.ceil(e.cooldown*e.dashTicks/s))}}offer(t){this.prompted.add(t),this.prompt="fusion",this.fusion=t}reopen(t){!this.prompt&&this.pair(t).length&&this.offer(t)}decisions(t=!1){if(this.prompt)return;for(;this.held;){const n=this.held;if(n.type==="box"&&!this.requested){if(t)return;this.cards=this.boxes(),this.prompt="box";return}const s=this.incoming,r=this.owned(s),o=this.slots.indexOf(null);if(r)this.star(r);else if(o>=0)this.mount(s,n,o);else{const a=this.queue.findIndex((l,h)=>h>0&&l.type==="weapon"&&this.owned(l.kind));if(a>0){const[l]=this.queue.splice(a,1);this.star(this.owned(l.kind)),l.taken=!0;continue}if(t)return;const c=this.available[0];c&&!this.declined?this.offer(c.id):this.prompt="swap";return}this.complete()}if(t)return;const e=this.available.find(n=>!this.prompted.has(n.id));if(e){this.offer(e.id);return}if(this.evolutions.length<Math.min(Ii.length,this.unlocked)){const n=ou.filter(r=>this.player.forms[r]<2),s=n.find(r=>this.player.forms[r]===1);for(s&&this.cards.push(n.splice(n.indexOf(s),1)[0]);this.cards.length<3;)this.cards.push(n.splice(Math.floor(this.genes()*n.length),1)[0]);this.prompt="evolve",this.emit("mutation");return}this.spent<this.level-1&&(this.prompt="level",this.draft(),this.emit("level"))}choose(t){const e=this.prompt;if(!e)return!1;if(e==="evolve"){if(!this.cards.includes(t))return!1;const n=t;this.evolutions.push(n),this.emit("evolved",++this.player.forms[n],this.player,0,t)}else if(e==="level"){if(!this.cards.includes(t))return!1;this.upgrade(t),this.spent++}else if(e==="fusion")if(t==="fuse"){const[n,s]=this.pair(this.fusion);if(n===void 0)return!1;const r=this.slots[n],o=this.slots[s];this.slots[n]={kind:this.fusion,rank:r.rank+o.rank-3,local:r.local,since:this.tick,cd:Math.min(r.cd,o.cd,J(Ae(this.fusion).cd))},this.slots[s]=null,this.tracked="",this.emit("fuse",0,this.player,n,this.fusion)}else if(t==="later")this.declined=!!this.held;else return!1;else if(t==="leave")this.complete(!1);else if(e==="box"){if(!this.cards.includes(t))return!1;const n=Ft.weapons.find(s=>s.id===t);if(n){if(!this.owned(t)&&n.needU>this.player.u)return!1;this.requested=t}else this.upgrade(t),this.complete()}else{if(t==="xp")this.convert();else if(/^swap[0-3]$/.test(t))this.mount(this.incoming,this.held,Number(t.slice(-1)));else return!1;this.complete()}return this.choices.push({tick:this.tick,action:t}),this.prompt="",this.cards=[],this.fusion="",this.decisions(),!0}}class ad extends od{constructor(t=Ft.seed,e=!1,n=0){if(super(t,e),this.layout=n,this.drops=an(t+73),!e){this.source("hen",...Oo(Nt.fixedHen)),this.source("hive",...Oo(Nt.forcedHive)),Nt.layouts[n].forEach((s,r)=>this.source(Nt.podOrder[s],...Oo(Nt.pods[r])));for(const[s,r,o]of Nt.starter)this.food(String(s),+r,+o);for(const s of Nt.food)for(let r=this.items.filter(o=>o.kind===s.id).length;r<s.n;r++){const o=this.spot(null,300);if(!o)throw Error("田野布点失败");this.food(s.id,o.x,o.z)}for(const[s,r,o,a,c]of Nt.livestock)for(let l=0;l<+r;l++)this.drop("animal",String(s),s==="sheep"?-9+l%3*1.15:6,s==="sheep"?-9.3+Math.floor(l/3)*1.16+.26*Math.sin(l*8):-8,+c,+o,+a)}}layout;items=[];drops;next=0;prevPatch=-1;peck=0;warned=!1;peckNext=0;fled=-1;henState="idle";drop(t,e,n,s,r,o=0,a=0){const c={id:++this.next,type:t,kind:e,x:n,z:s,r,need:o,gain:a,base:{x:n,z:s},taken:!1,ignore:!1,locked:!1,until:0,angle:2.25,respawn:0};return this.items.push(c),c}source(t,e,n){const s=Ft.weapons.find(r=>r.id===t);return this.drop("weapon",t,e,n,Nt.sourceR,s.needU)}food(t,e,n){const s=Nt.food.find(r=>r.id===t);return this.drop("food",t,e,n,s.r,0,s.gainU)}spot(t,e=20){let n;for(let s=0;s<e;s++){const r=t?{x:t.x+this.drops()*8-4,z:t.z+this.drops()*8-4}:{x:(this.drops()*2-1)*(Nt.halfX-.65),z:(this.drops()*2-1)*(Nt.halfZ-.65)};if(!(!Qs(r,.36,this.player.blocks)||!t&&Math.abs(r.x)<.9&&r.z>1.5&&r.z<11.5)&&!(t&&bt(this.player,r)<=this.player.r+1.5)&&!this.items.some(o=>!o.taken&&bt(r,o)<.75)){if(!t||bt(r,this.player)>6)return r;n=r}}return n}patch(t){for(let e=0;e<Nt.patchFood;e++){const n=e*2*Math.PI/Nt.patchFood,s={x:t.x+Math.cos(n),z:t.z+Math.sin(n)};Re(s,.23,this.player.blocks),this.food("clod",s.x,s.z).until=this.tick+J(Nt.patchSec)}this.emit("patch",0,t)}resupply(){const t=this.player,e=this.tick;if(Nt.bonusPatchAt.some(n=>e===J(n))){const n=Nt.patchCenters.map((o,a)=>a).filter(o=>o!==this.prevPatch);this.prevPatch=n[Math.floor(this.drops()*n.length)];const[s,r]=Nt.patchCenters[this.prevPatch];this.patch({x:s+Math.round(t.x/(Nt.halfX*2))*Nt.halfX*2,z:r+Math.round(t.z/(Nt.halfZ*2))*Nt.halfZ*2})}if(e===J(Nt.resupplyAt[0])&&this.slots.filter(Boolean).length<2){const n=this.items.filter(s=>!s.taken&&s.type==="weapon"&&!this.owned(s.kind)&&t.u>=s.need).sort((s,r)=>+(r.kind==="hive"||r.kind==="hen")-+(s.kind==="hive"||s.kind==="hen")||bt(s,t)-bt(r,t))[0];if(n)for(let s=0;s<12;s++){const r=t.angle+(s%2?1:-1)*s*.27,o={x:t.x+Math.sin(r)*(t.r+1.5),z:t.z-Math.cos(r)*(t.r+1.5)};if(Qs(o,.35,t.blocks)&&!this.items.some(a=>!a.taken&&a!==n&&bt(a,o)<.55)){Object.assign(n,o,{base:o,ignore:!1}),this.tracked=n.kind,this.emit("support",0,n,n.id,n.kind);return}}this.patch({x:t.x+t.fx*2.6,z:t.z+t.fz*2.6})}if(e===J(Nt.resupplyAt[1])&&!this.slots.some(n=>n&&Ft.fusions.some(s=>n.kind===s.id))){const n=this.missing()[0];n&&(this.items.filter(r=>!r.taken&&r.kind===n).sort((r,o)=>bt(r,t)-bt(o,t))[0]?this.tracked=n:(this.drop("box","box",t.x,t.z,.29),this.tracked="box"),this.emit("support",0,t,0,n))}}animateDrops(t){const e=this.player,n=this.tick;for(const s of this.items){if(s.taken){if(s.respawn&&s.respawn<=n){const c=this.spot(s.base);c?Object.assign(s,c,{id:++this.next,taken:!1,respawn:0}):s.respawn=n+J(1)}continue}if(s.until&&n>=s.until){s.taken=!0;continue}if(s.type==="food"&&e.forms.magnet){const c=bt(e,s);if(c>e.r&&c<e.r+1.65*e.forms.magnet){const l=He(s,e);s.x+=l.x*Qt*5.5,s.z+=l.z*Qt*5.5}}if(s.type==="animal"){const c=n*.007+s.id*2.4;s.x=s.base.x+.29*Math.sin(c),s.z=s.base.z+.19*Math.cos(c),s.angle=Math.atan2(Math.cos(c),-Math.sin(c))}if(s.kind!=="hen")continue;const r=bt(e,s)-e.r,o=He(s,e);let a=0;if(e.u>=s.need?(this.peck=0,this.fled<0&&(this.fled=n),this.henState="flee",r<4.2&&(n-this.fled)%J(1.5)<J(.9)&&(a=-1.15)):this.peck?--this.peck===0&&(this.warned&&r<=.46&&t(4,-1),this.warned=!0,this.henState="idle"):r<=.52&&n>=this.peckNext?(this.peck=J(.45),this.peckNext=n+J(2),this.henState="warn",this.emit("warn-hen")):r<4.2&&r>.41?(this.henState="chase",a=.69):this.henState="idle",s.angle=Math.atan2(o.x,o.z)+(this.henState==="flee"?Math.PI:0),s.x+=o.x*a*Qt,s.z+=o.z*a*Qt,e.u<s.need&&bt(s,s.base)>2){const c=He(s.base,s);s.x=s.base.x+2*c.x,s.z=s.base.z+2*c.z}Re(s,s.r,e.blocks)}}collect(){const t=this.player,e=[];for(const s of this.items){if(s.taken)continue;const r=t.r+s.r+(s.type==="food"?gt.pickupPadM+t.value("reach")+(t.rainy?.8:0):0);if(Math.abs(s.x-t.x)>r+.35||Math.abs(s.z-t.z)>r+.35){s.ignore=s.locked=!1;continue}const o=oi(t.before,t,s,r);o<=1?e.push({d:s,time:o}):bt(t,s)>r+.08&&(s.ignore=!1)}const n={food:0,animal:1,weapon:2,box:3};e.sort((s,r)=>n[s.d.type]-n[r.d.type]||s.time-r.time||s.d.id-r.d.id);for(const{d:s}of e){if(t.u<s.need){!s.locked&&s.kind!=="hen"&&this.emit("need",s.need-t.u,s,s.id,s.kind),s.locked=!0;continue}if(s.type==="weapon"||s.type==="box"){this.reserve(s);continue}s.taken=!0,s.type==="food"&&!s.until&&(s.respawn=this.tick+J(Nt.food.find(o=>o.id===s.kind).respawn));const r=Math.round(s.gain*(s.type==="food"?1+t.forms.magnet*.25:1));t.u+=r,t.attached.push({kind:s.kind,local:t.socket(s),tick:this.tick,animal:s.type==="animal"}),t.attached.length>8&&t.attached.shift(),this.emit("pickup",r,s,s.id,s.kind)}this.decisions(!0)}}function Oo(i){return[i[0],i[1]]}const cd=["ant","guard","spit","horn","king"],cu=Object.fromEntries(Ft.enemies.map(i=>[i.id,i]));class lu{constructor(t,e,n,s){this.id=t,this.kind=e,this.x=n.x,this.z=n.z,this.cfg=cu[e],this.r=this.cfg.r,this.hp=this.max=s??this.cfg.hp}id;kind;x;z;cfg;r;hp;max;mode="walk";attack="bite";until=0;ready=0;nextRoll=0;step=0;hurt=0;phase=1;breaks=0;double=!1;struck=!1;aim={x:0,z:1};start={x:0,z:0};end={x:0,z:0};reach=0;angle=0;guardian=!1;get wildlife(){return!1}power=0;get elite(){return this.kind==="king"||this.kind==="horn"}get active(){return this.hp>0&&this.mode!=="burrow"}}function ld(i,t,e){const n=bt(i,t);if(n>i.reach+e)return!1;if(n<=e||!i.angle)return!0;const s=He(i,t),r=Math.acos(Xt(s.x*i.aim.x+s.z*i.aim.z,-1,1))-i.angle/2;if(r<=0)return!0;const o=Xt(n*Math.cos(r),0,i.reach);return n*n+o*o-2*n*o*Math.cos(r)<=e*e}class hd{list=[];king;id=0;rng;totals={requested:0,spawned:0,skipped:0,elites:0,boss:0};last=-1;constructor(t){this.rng=an(t+173)}spawn(t,e,n){const s=new lu(++this.id,t,e,n);return this.list.push(s),t==="king"&&(this.king=s,this.totals.boss++),t==="horn"&&this.totals.elites++,s}spot(t,e,n,s=!1){const r=t.player,o=this.king?Ft.camera.bossWidth:Math.max(Ft.camera.minWidth,2*r.r/Ft.camera.diameterRatio);for(let a=0;a<30;a++){const c=a<6&&this.rng()<.19&&!s,l=a<8?n:a<16?-n:this.rng()>.5?1:-1,h=r.x+(c?this.rng()-.5:l*(.5+.065*this.rng()))*o+l*.32,u=r.z+(c?-o*1.4:(this.rng()-.59)*o*.92),f={x:h,z:u};if(!(bt(r,f)<(s?4:r.r+2+e)||!Qs(f,e,r.blocks))&&!(a<15&&this.list.some(d=>bt(d,f)<d.r+e+.05)))return f}}waves(t){const e=t.tick,n=t.player;if(e!==this.last){if(this.last=e,e%60===0){this.list=this.list.filter(s=>s.elite||bt(s,n)<28);for(const s of this.list){if(!s.elite||bt(s,n)<18)continue;const r=this.spot(t,s.r,1,!0);r&&Object.assign(s,r,{mode:"emerge",until:e+J(1),ready:e+J(1),double:!1})}}for(const[s,r]of Ft.eliteSpawns)if(e===J(s)&&this.list.filter(o=>o.kind==="horn").length<Ft.maxElite){const o=this.spawn("horn",this.spot(t,.66,1,!0)??{x:n.x+5,z:n.z},r);o.ready=e+J(1),t.emit("elite",0,o,o.id),t.tracked="horn"}if(e===J(Ft.clock.bossSecond)&&!this.king){this.list=this.list.filter(o=>!o.elite).sort((o,a)=>bt(o,n)-bt(a,n)).slice(0,15);const s={x:n.x,z:n.z+(n.z>-9?-4.28:4.28)},r=this.spawn("king",Qs(s,.92,n.blocks)?s:this.spot(t,.92,1,!0)??{x:n.x+5,z:n.z});r.mode="emerge",r.until=e+J(1),r.ready=r.until,t.emit("king",0,r,r.id),t.tracked="king"}for(const s of Ft.waves){const r=e-J(s.start),o=J(s.every);if(r<0||e>=J(s.end)||r%o)continue;const a=s.batches[r/o%s.batches.length];let c=this.list.filter(l=>!l.elite).length;for(let l=0;l<3;l++)for(let h=0;h<a[l];h++){const u=++this.totals.requested,f=cd[l],d=c<Ft.maxMob&&this.spot(t,cu[f].r,u%2?1:-1);if(!d){this.totals.skipped++;continue}const g=this.spawn(f,d);c++,this.totals.spawned++,g.mode="burrow",g.until=e+J(.8)}}}}tell(t,e,n,s=!1){const r=t.tick,o=t.player,a=e.kind==="king";e.mode="tell",e.attack=n,e.start={x:e.x,z:e.z},e.aim=He(e,o),e.reach=e.r+.08,e.angle=0,e.power=e.cfg.damage,e.struck=!1;let c=e.cfg.tell;if(s||(e.ready=r+J(e.cfg.cd)),n==="rush"){const l=s?4:a?5.5:4.5;s&&(c=.8),e.reach=0;for(let h=1;h<=Math.ceil(l*40);h++){const u=Math.min(l,h/40);if(!Qs({x:e.x+e.aim.x*u,z:e.z+e.aim.z*u},e.r,o.blocks))break;e.reach=u}e.end={x:e.x+e.aim.x*e.reach,z:e.z+e.aim.z*e.reach}}else if(n==="acid"){const l=o.speed>.6?o.r*.62:0;e.end={x:o.x-o.fx*l,z:o.z-o.fz*l},e.reach=.65}else n==="slash"?(e.angle=70*Math.PI/180,e.reach=e.r+.6):n==="slam"?(c=1,e.reach=2.3,e.power=27):n==="fan"&&(c=.9,e.angle=110*Math.PI/180,e.reach=2.8,e.power=30);e.until=r+J(c),e.elite&&t.emit("tell",0,e,e.id,n)}action(t,e,n){const s=t.tick,r=t.player;if(e.hurt&&e.hurt--,e.mode==="burrow"||e.mode==="emerge"||e.mode==="recover"||e.mode==="break"){if(s<e.until)return;e.mode="walk"}if(e.mode==="pause"){s>=e.until&&this.tell(t,e,"rush",!0);return}if(e.mode==="tell"){if(s<e.until)return;if(e.attack==="rush")e.mode="charge";else{(e.attack==="acid"?bt(e.end,r)<=e.reach+r.r:ld(e,r,r.r))&&n(e.power,e.id);const c=e.attack==="acid"?e.end:e;t.emit("strike",0,c,e.id,e.attack),e.mode="recover",e.until=s+J(e.elite?.8:.22);return}}if(e.mode==="charge"){const c={x:e.x,z:e.z},l=Math.min(bt(e.end,e),Qt*(e.kind==="king"?7:6));e.x+=l*e.aim.x,e.z+=l*e.aim.z,!e.struck&&oi(c,e,r,e.r+r.r)<=1&&(n(e.power,e.id),e.struck=!0),bt(e,e.end)<1e-5&&(e.double?(e.mode="pause",e.double=!1,e.until=s+J(.35)):(e.mode="recover",e.until=s+J(e.kind==="king"?1.1:1)));return}const o=bt(r,e)-r.r-e.r;if(e.aim=He(e,r),s>=e.ready){if(e.elite&&(e.kind==="king"||o<4.4)){const c=e.phase===1?["rush","rush","slam"]:["rush","slam","fan"],l=e.kind==="horn"?"rush":c[e.step++%3];e.double=e.phase===2&&l==="rush",this.tell(t,e,l);return}if(e.kind==="spit"&&o<=3.5){this.tell(t,e,"acid");return}if(e.kind==="guard"&&o<=.55){this.tell(t,e,"slash");return}if(e.kind==="ant"&&o<=.08){this.tell(t,e,"bite");return}}const a=e.kind==="spit"?o<2.6?-1:o>3.5?1:0:o>(e.elite?.57:.014)?1:0;e.x+=Qt*e.cfg.speed*e.aim.x*a,e.z+=Qt*e.cfg.speed*e.aim.z*a,Re(e,e.r,t.player.blocks)}step(t,e){const n=new Map;for(const s of this.list){if(this.action(t,s,e),s.mode!=="walk"||s.elite)continue;const r=Math.floor(s.x/2)+Math.floor(s.z/2)*32;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=n.get(r+o+a*32);if(c)for(const l of c){const h=s.x-l.x,u=s.z-l.z,f=s.r+l.r+.023,d=h*h+u*u;if(d<f*f){const g=Math.sqrt(d)||.001,x=.52*(f-g)/g;s.x+=h*x,s.z+=u*x,l.x-=h*x,l.z-=u*x,Re(l,l.r,t.player.blocks)}}}Re(s,s.r,t.player.blocks),n.has(r)||n.set(r,[]),n.get(r).push(s)}}cleanup(t){for(const n of this.list)n.hp<=0&&(t.kills++,t.addXp(n.cfg.xp),t.emit("kill",n.cfg.xp,n,n.id,n.kind),n.kind==="horn"&&t.drop("box","box",n.x,n.z,.3));this.list=this.list.filter(n=>n.hp>0);const e=this.king;e&&e.hp>0&&e.phase===1&&e.hp<=e.max/2&&(e.phase=2,e.breaks++,e.step=0,e.mode="break",e.double=!1,e.until=t.tick+J(.8),e.ready=Math.max(e.ready,e.until),t.emit("break",0,e,e.id))}}const Zi=Math.PI,Bo=[-1,1];function Da(i){const t=[],e=an(895);function n(s,r,o,a=1,c=0){t.push({kind:s,x:r,z:o,size:a,yaw:c})}if(i){for(let s=-109;s<16;s+=2.3)for(const r of Bo)n("fence",7.25*r,s,2.31,Zi/2),e()<.58&&n("tree",r*(8.33+e()*1.43),s,1.2+e()*1.12,e()*Zi),n("rock",r*(7.86+e()*2),s+.633,1+e()*1.55);for(const s of Bo)for(let r=-115;r<20;r+=17){const o=r+(s>0?8:0)+e()*2,a=(r+115)/17+(s>0?1:0);if(a%3===0)n("barn",s*13.6,o,3.06+.55*e(),-(.35+.35*e())*s),n("hay",s*12.7,o+4,1.96,s*.25),n("barn",s*17.58,o-1.1,1.9,-.83*s);else if(a%3===1){n("crate",s*13.1,o+2,1.73,-.94*s),n("fence",s*14.1,o-1,6.6,.27*s);for(let c=0;c<5;c++)n("sheep",s*(11.7+e()*4.5),o+5+c*1.22,1.21,-s*(1.91+e()*.86))}else{for(let c=0;c<2;c++)n("hay",s*13.61,o+c*3.5,2.39,-.17*s);n("crate",s*12.85,o+7,1.94,-s*.42)}for(let c=0;c<4;c++)n("tree",s*(16.9+e()*3.8),o+4+e()*9,1.2+e()*1.8,e()*Zi)}}else{for(const{kind:s,x:r,z:o,w:a}of _r)(s==="cottage"||s==="shed")&&n("barn",r,o,a*1.38,.49),s==="pine"&&n("tree",r,o,1.43),s==="cart"&&n("crate",r,o,1.33,-.96),s==="rocks"&&n("rock",r,o,3.39);for(const s of Bo){for(let r=-12;r<Nt.halfX;r+=.88)n("tree",r,s*(Nt.halfZ+1.24+e()*2),.64+e()*1.28,e()*Zi);for(let r=-16;r<Nt.halfZ;r+=.95)n("tree",s*(Nt.halfX+1.26+e()*2),r,.61+e()*1.24,e()*Zi);for(let r=-12;r<=12;r+=2)n("post",r,s*16);for(let r=-14;r<=14;r+=2)n("post",s*12,r)}for(const[s,r,o]of[[-9.2,13.5,5],[8,-13,5],[13,4,6],[-14,-8,6],[5,17,5],[-6,-17,5],[14,-5,6]])for(let a=0;a<o;a++)n("tree",s+(e()-.5)*2,r+(e()-.5)*2,.66+e()*.77,e()*Zi);for(const[s,r,o]of[[-8.4,-10.44,1.1],[4.92,-7.29,.92],[-4.89,6,.79],[6.19,11,.92],[3.3,-12,.95]])n("hay",s,r,o,-.57);for(const[s,r,o]of[[-10.41,-10.82,-.47],[-6,-13.23,.26],[9.1,11.55,.31],[6.93,12.29,.56],[-5.3,6.7,.3],[5.7,-8.5,.37],[-2.86,11.91,-.33],[2.78,8.61,.42],[-3.13,3.7,-.28]])n("fence",s,r,1.58,o);for(const[s,r]of[[0,-.5],[1.19,-1.6],[-3,-4.2],[4,5.6],[-6.6,8.5],[7.8,-10],[.5,-8.2],[-5.4,-6.5],[8,.2]])n("bale",s,r,.57,.31);for(const[s,r]of[[-1.4,-1.7],[.35,-2.8],[6.1,3.3],[-5.6,-3],[2.4,-9.7],[-7,9.4],[9,-2.2],[-9,2.7]])n("keg",s,r,1,0);for(const[s,r]of[[3.8,-3.1],[5.1,-3.3],[-5.5,.3],[8.9,6.4],[-2.7,-10.8],[-7.7,12.6],[-9.9,-4.4],[7.2,-13.4]])n("tree",s,r,.98+e()*.38,e());n("tractor",-6.8,12.6,.46,.92),n("barn",9.4,2.9,1.34,-.48),n("crate",-3.6,-7.6,1.1,.85),n("windmill",4.2,-11.1,1.32,.35);for(let s=0;s<89;s++){const r=e()*24-12,o=e()*32-16;Math.abs(r)<1.3&&o>1||(n("rock",r,o,e()*.51+.25,s),s%3===0&&n("sprig",r+.18,o-.074,.71+s%5*.075,s*1.2))}}return t}const ai={sprig:{name:"嫩草",need:5,gain:1,color:10064180},rock:{name:"石块",need:12,gain:2,color:11640454},bale:{name:"草垛",need:25,gain:9,color:14922826},keg:{name:"火药桶",need:30,gain:10,color:13391650},hay:{name:"麦田",need:40,gain:23,color:15384417},crate:{name:"木车",need:100,gain:44,color:9393205},fence:{name:"栅栏",need:200,gain:24,color:9459251},tree:{name:"松树",need:200,gain:38,color:6578989},windmill:{name:"风车",need:200,gain:56,color:11756342},barn:{name:"农舍",need:500,gain:135,color:12082487},tractor:{name:"拖拉机",need:500,gain:150,color:12207916}};function Li(i){return(i.kind==="rock"&&i.size>2?100:ai[i.kind].need)*10}const hu=i=>!!ai[i.kind]&&Math.abs(i.x)<Nt.halfX&&Math.abs(i.z)<Nt.halfZ;function El(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.cos(i.yaw),r=Math.sin(i.yaw);if(i.kind==="fence"||i.kind==="hay"||i.kind==="barn"){const o=i.kind==="fence"?.07:i.size*.49;return Math.hypot(Math.max(0,Math.abs(e*s-n*r)-i.size*(i.kind==="fence"?.5:.76)),Math.max(0,Math.abs(n*s+e*r)-o))}return Math.hypot(e,n)-i.size*({rock:.19,sprig:.08,tree:.25,crate:.52,bale:.74,keg:.25,tractor:1.65,windmill:.4}[i.kind]??0)}const ud=Da(!1).filter(hu);class fd{pieces=ud.map(t=>({...t}));cargo=[];debris=[];scars=[];blocks=Object.assign(_r.slice(),{open:!0});constructor(){for(const t of this.pieces){if(!["windmill","tractor","barn"].includes(t.kind)||this.blocks.some(n=>n.x===t.x&&n.z===t.z))continue;const e=t.kind==="windmill"?.4:t.kind==="tractor"?.72:.92;this.blocks.push({x:t.x,z:t.z,w:e,d:e*.84,kind:t.kind})}}nearby(t,e){return this.pieces.filter(n=>!n.gone&&Math.abs(n.x-t.x)<e+2&&Math.abs(n.z-t.z)<e+2&&El(n,t)<=e)}crush(t,e){e.gone||(e.gone=!0,this.debris.push({o:e,tick:t.tick,intact:!1}),this.scars.push(e))}take(t,e,n){if(e.gone)return;const s=t.player,r=ai[e.kind];e.gone=!0;const o=this.blocks.findIndex(h=>h.x===e.x&&h.z===e.z);o>=0&&this.blocks.splice(o,1);const a=Li(e)>=1e3,c=10*Math.round((e.kind==="rock"&&a?30:r.gain)*(n?1:.5));s.u+=c;const l=e.kind==="sprig"||e.kind==="rock"&&!a;if(!l){if(this.debris.push({o:e,tick:t.tick,intact:n}),this.scars.push(e),n&&e.kind!=="keg"){const h=s.socket(e);this.cargo=this.cargo.filter(u=>u.local.reduce((f,d,g)=>f+d*h[g],0)<.55),this.cargo.length>=3&&this.cargo.shift(),this.cargo.push({o:e,local:h})}if(e.kind==="keg"){t.fire.burst(e,2.24,84,"barrel");for(const h of this.nearby(e,2.24))Li(h)<=2e3&&this.take(t,h,!1)}else a&&t.fire.burst(e,1.9,45,"charge")}if(n?t.stats.eaten++:t.stats.smashed++,s.flight&&!l){const h=++s.flight.combo;h>1&&t.emit("combo",h,e)}t.emit(l?"pickup":n?"eat":"smash",c,e,0,e.kind)}step(t,e){const n=t.player;this.debris=this.debris.filter(s=>t.tick-s.tick<40);for(const s of this.pieces){if(s.gone)continue;if(Math.abs(n.x-s.x)>n.r+2.4||Math.abs(n.z-s.z)>n.r+2.4){s.blocked=!1;continue}const r=this.blocks.find(l=>l.x===s.x&&l.z===s.z),o=r?Math.hypot(Math.max(0,Math.abs(n.x-s.x)-r.w),Math.max(0,Math.abs(n.z-s.z)-r.d)):El(s,n);if(o>n.r+.015){o>n.r+.3&&(s.blocked=!1);continue}const a=Li(s),c=e&&(a<=2e3||n.u>=a*.5);n.u>=a||c||s.kind==="keg"?this.take(t,s,n.u>=a&&s.kind!=="keg"):!s.blocked&&a>=250&&(s.blocked=!0,t.emit("locked",a,s,0,s.kind))}n.flight||Re(n,n.r,this.blocks),n.frenzy&&!t.stats.frenzy&&(t.stats.frenzy=!0,t.emit("frenzy"),t.fire.burst(n,6,180,"barrel"))}}const dd={hawk:"猎隼俯冲",mole:"巨鼹连掘",quake:"铁角震波"},fs=5.6,wl=J(.86),pd=Math.PI*2/3,ys=J(1.08),yo=7.6,Ho=J(Ft.clock.bossSecond);function uu(i,t){return Xt((t-i.at)/ys,0,1)*yo}class md{current;next=1/0;remaining=0;first="hawk";nextKind="hawk";quakeAt=Ho;window(t){t.tick<J(60)||t.tick>=Ho||(this.next=t.tick+J(.55),this.remaining=t.player.u>=2500?3:t.player.u>=1e3||t.tick>=J(150)?2:1,this.nextKind=this.first,this.first=this.first==="hawk"?"mole":"hawk")}launch(t,e,n=1){const s=t.player,r=t.horde.king,o=e==="quake"&&r?r:s,a=e==="hawk"?1.85:e==="mole"?n===1?1.5:1.32:r?.phase===2?1.06:1.31,c={kind:e,round:n,x:o.x,z:o.z,began:t.tick,lock:t.tick+(e==="hawk"?J(.8):0),at:t.tick+J(a),yaw:Math.atan2(s.fx,s.fz),radius:e==="hawk"?1.18+s.r*.69:e==="mole"?.84+s.r*.56:yo};this.current=c,t.emit("hunt",n,o,0,e)}strike(t,e,n,s,r){const o=t.player,a=n&&!o.immune&&!o.flight&&!o.boost&&!o.broken;return e.resolved=t.tick,e.dodged=!a,a?t.loseMass(o.u*s/100+r*Ft.kgUnits,-130,e.kind):t.emit("evade",0,o,0,e.kind),a}hawk(t,e){const n=t.player,s=t.tick;if(e.held){const r=e.held,o=Math.acos(Xt(Math.cos(n.angle-r.angle),-1,1));if(n.boost||n.flight||o>=pd){e.held=void 0,e.dodged=!0,e.resolved=s,t.emit("throwoff",0,n,0,e.kind);return}s>=r.next&&(t.loseMass(n.u*.18+25,-131,"talons"),r.next+=wl,--r.remaining===0&&(e.held=void 0,e.resolved=s))}else if(s<=e.lock){const r=Math.min(n.speed,3.3)*.84;e.x=n.x+n.fx*r,e.z=n.z+n.fz*r,s===e.lock&&t.emit("huntLock",0,e,0,e.kind)}else s===e.at&&this.strike(t,e,bt(e,n)<=e.radius,34,5)&&!n.broken&&(e.resolved=void 0,e.held={angle:n.angle,next:s+wl,remaining:3},t.emit("snared",0,n,0,e.kind))}step(t){const e=t.tick,n=t.player,s=t.horde.king;if(n.broken)return;(t.encounters.traffic.charge||t.encounters.active==="storm"||s||e>=Ho)&&(this.remaining=0,this.current?.kind!=="quake"&&(this.current=void 0));const o=this.current;if(!o){s&&e>=this.quakeAt&&s.hp>0&&s.mode==="recover"?(this.launch(t,"quake"),this.quakeAt=e+J(s.phase===2?3.55:6.2)):this.remaining&&e>=this.next&&(this.launch(t,this.nextKind),this.nextKind=this.nextKind==="hawk"?"mole":"hawk",this.next=e+J(5.28),this.remaining--,n.u<300&&(this.remaining=0));return}if(o.resolved!==void 0){if(e-o.resolved<J(.42)||o.kind==="quake"&&e<o.at+ys)return;o.kind==="mole"&&o.round===1?this.launch(t,"mole",2):this.current=void 0;return}if(o.kind==="hawk"&&this.hawk(t,o),o.kind==="mole"&&e===o.at){const a=n.x-o.x,c=n.z-o.z,l=a*Math.cos(o.yaw)-c*Math.sin(o.yaw),h=a*Math.sin(o.yaw)+c*Math.cos(o.yaw);this.strike(t,o,Math.abs(l)<=o.radius&&Math.abs(h)<=fs,38,7)}o.kind==="quake"&&e>=o.at&&(bt(o,n)<=uu(o,e)?this.strike(t,o,!0,s?.phase===2?51:42,9):e-o.at>=ys&&this.strike(t,o,!1,0,0))}}const Rr={hawk:"猎隼",talons:"鹰爪撕扯",mole:"巨鼹",quake:"铁角震波",hen:"母鸡",swarm:"蜂群",hail:"冰雹",wash:"冲刷",briar:"荆棘",bog:"酸沼",vent:"地火",ram:"公羊",boar:"野猪",scorpion:"赤岩蝎",croc:"沼鳄",venom:"毒液",ant:"工蚁",guard:"兵蚁",spit:"酸蚁",horn:"独角仙",king:"铁角王"},Ia=J(1.16);class Tl{ice=[];soak=0;damaged=!1;step(t,e,n){const s=t.player,r=t.tick;if(e%J(3)===24&&r+Ia<t.encounters.until){const a=Math.floor(e/J(3)),c=a>0&&s.speed>.4&&!s.flight?Math.min(s.speed,3)*.82:0,l=s.angle+a*1.37;for(let h=0;h<(a===0?3:5);h++){const u=l+(h-1)*Math.PI/2,f=h?3.7+s.r*.54:0;this.ice.push({x:s.x+s.fx*c+Math.sin(u)*f,z:s.z+s.fz*c+Math.cos(u)*f,r:h?.88:1.15,at:r+Ia})}t.emit("thunder")}let o=!1;this.ice=this.ice.filter(a=>{const c=r-a.at;if(c<0)return!0;if(c>=J(2.8))return!1;const l=bt(s,a);if(!c){t.fire.flash("hit",a,a.r);for(const h of t.harvest.nearby(a,a.r))["bale","fence","sprig"].includes(h.kind)&&t.harvest.crush(t,h);l<=a.r+s.r*.48&&!s.immune&&n(r<J(80)?13:18,-101,"hail")}return l<a.r+.14&&!s.flight&&(o=!0),!0}),o?++this.soak>=J(.65)&&(this.soak=0,t.hurt(5,-102,"wash")):this.soak=0}}const gd=(i,t)=>i.x*t.x+i.z*t.z,xd={x:0,z:0};class Al{constructor(t,e,n,s,r){this.kind=e,this.pass=n,this.total=s;const o=e==="tractor",a=t.player;this.lockAt=t.tick+J(n===1?.86:.68),this.speed=(o?11.7:10.4)+(t.tick>=J(100)?1.5:0),this.radius=o?.98:.43,this.offsets=o?[0]:[0,-.83,.83],this.width=o?this.radius:this.radius+.83;const c=a.angle+r*(n===1?1.24:n===2?1.94:1.52);this.start={x:a.x+Math.sin(c)*6.2,z:a.z-Math.cos(c)*6.2},this.track(t)}kind;pass;total;start={x:0,z:0};dir={x:0,z:1};phase="tracking";outcome;lockAt;launchAt=0;travel=0;speed;radius;offsets;width;length=18;track(t){const e=t.player,n=Math.min(3.1,Math.hypot(e.x-e.before.x,e.z-e.before.z)/Qt),s=He(e.before,e),r=.38+(this.width+e.r)/2.55,o={x:e.x+s.x*n*r,z:e.z+s.z*n*r};this.dir=He(this.start,o),this.launchAt=this.lockAt+J(Math.max(.44,r-bt(this.start,o)/this.speed))}at(t,e=this.travel){const n=e-(t?.96:0);return{x:this.start.x+this.dir.x*n+this.dir.z*t,z:this.start.z+this.dir.z*n-this.dir.x*t}}step(t,e){const n=t.player;if(this.phase==="tracking"){if(this.track(t),t.tick<this.lockAt)return;this.phase="locked",t.emit("raidLock",this.pass,this.start,0,this.kind)}const s=t.tick>=this.launchAt;if(!s&&!n.flight)return;const r=this.travel;if(s&&(this.phase="running",this.travel+=this.speed*Qt),s&&this.kind==="tractor")for(const o of t.harvest.nearby(this.at(0),this.radius))(o.kind==="fence"||o.kind==="bale")&&t.harvest.crush(t,o);for(const o of this.offsets){if(this.outcome)break;const a=this.at(o,r),c=this.at(o);if(oi({x:a.x-n.before.x,z:a.z-n.before.z},{x:c.x-n.x,z:c.z-n.z},xd,this.radius+n.r)>1)continue;const l=n.flight;if(l&&!l.returning&&l.power===1&&gd(l.dir,this.dir)<-.5){this.outcome="counter",this.phase="clear",t.stats.counters++,n.u+=gt.counterU,n.cooldown=0,l.combo++,l.returning=!0,t.fire.burst(c,3.4,90,"kick"),t.emit("repel",gt.counterU,c,0,this.kind);return}if(s){if(n.boost>=J(gt.dashSec-gt.dashIFrameSec)&&Math.abs(n.fx*this.dir.x+n.fz*this.dir.z)<.76){this.outcome="evaded",t.emit("sidestep");break}this.outcome="hit",e.crash(t,this)}}this.travel>=this.length&&(this.phase="clear",this.outcome??="evaded")}}class _d{charge;pieces=[];hits=0;next=0;side=1;begin(t,e,n){this.hits=0,this.side=n;const s=t.tick<J(80)?2:3;this.charge=new Al(t,e,1,s,n),this.next=t.tick+J(3.9)}step(t){let e=this.charge;if(e.phase==="clear"){if(e.pass===e.total)return!0;if(t.tick<this.next)return!1;this.next=t.tick+J(3.9),this.side*=-1,this.charge=e=new Al(t,e.kind,e.pass+1,e.total,this.side),t.emit("approach",e.pass,e.start,0,e.kind)}return e.step(t,this),!1}crash(t,e){const n=t.player,s=e.kind==="tractor";this.hits++,t.stats.crashes++;const r=t.hurt(s?30:21,s?-61:-60,e.kind);if(n.hit=J(.32),n.boost=0,n.wind=0,n.flight)n.flight.returning=!0;else{n.speed=0;const a=s?1.55:1.04;n.recoil={x:e.dir.x*a,z:e.dir.z*a}}t.emit("spill",-r,n,0,e.kind),t.fire.flash("hit",n,n.r+.52);const o={x:n.x,z:n.z};for(let a=0;a<3;a++){const c=Math.floor(r*(a+1)/6)-Math.floor(r*a/6);if(!c)continue;const l=Math.atan2(-e.dir.x,-e.dir.z)+(a-1)*1.25,h={x:n.x+Math.sin(l)*(n.r+1.15),z:n.z+Math.cos(l)*(n.r+1.15),born:t.tick,from:o,u:c};Re(h,.2,n.blocks),this.pieces.push(h)}}recover(t){if(!this.pieces.length)return;const e=t.player;this.pieces=this.pieces.filter(n=>{const s=t.tick-n.born;return s>J(5)?!1:s<J(.46)||bt(n,e)>e.r+.21?!0:(e.u+=n.u,t.emit("pickup",n.u,n,0,"salvage"),!1)})}}const Ys={gold:["黄金母鸡","抓住它拿补给箱"],herd:["牛群暴走","变红后转向 · 蓄满迎击"],swarm:["蜂群来袭","踹球撞散蜂群"],storm:["冰雹暴雨","躲开红圈 · 积水冲掉重量"],shower:["天降大粪","抢收金色粪团"],tractor:["拖拉机突袭","变红后转向 · 蓄满迎击"],thief:["抢球大盗","追上对手，夺回粮袋"]},vd=Object.keys(Ys);class Md{active;until=0;next=J(12);began=0;points=[];deck=[];rng;stolen=0;traffic=new _d;weather=new Tl;index=0;constructor(t){this.rng=an(t+407)}choose(){const t=this.index++;if(t%2===0)return t%4===0?"herd":"tractor";if(t%6===1)return"storm";if(!this.deck.length){this.deck=vd.filter(e=>e!=="herd"&&e!=="tractor"&&e!=="storm");for(let e=this.deck.length-1;e>0;e--){const n=Math.floor(this.rng()*(e+1));[this.deck[e],this.deck[n]]=[this.deck[n],this.deck[e]]}}return this.deck.pop()}start(t,e){const n=t.player;this.stolen=0,this.active=e,this.traffic.charge=void 0,this.points=[],this.began=t.tick,this.until=t.tick+J(13),this.next=t.tick+J(16+Math.floor(4*this.rng())),n.rainy=e==="storm",n.rainy&&(this.weather=new Tl);const s=(r,o,a=0,c=0,l=0)=>{this.points.push({x:r,z:o,a:l,speed:c,delay:a,hit:!1,gone:!1})};if(e==="herd"||e==="tractor")this.traffic.begin(t,e,this.rng()<.5?-1:1);else if(e!=="storm"){t.hunts.window(t);const r=e==="swarm"?9:e==="shower"?12:1;for(let o=0;o<r;o++){const a=n.angle+Math.PI*2*o/r+(r===1?.37:this.rng()*.4),c=n.r+1.8+this.rng()*1.7,l={x:n.x+Math.sin(a)*c,z:n.z-Math.cos(a)*c};Re(l,.38,n.blocks),bt(l,n)<n.r+.9&&(l.x=n.x+(n.x>0?-c:c),Re(l,.38,n.blocks)),s(l.x,l.z,e==="shower"?o*20+46:e==="swarm"?45+o*9:0,0,a)}}t.emit("encounter",0,n,0,e)}get target(){if(!(this.active!=="gold"&&this.active!=="thief"))return this.points.find(t=>!t.gone)}stop(t,e){const n=e?this.traffic.charge?gt.raidRewardU:gt.eventRewardU:0;this.traffic.charge=void 0,e&&(t.stats.events++,t.player.u+=n),t.emit(e?"reward":"missed",n,t.player,0,this.active),this.active=void 0,t.player.rainy=!1,this.weather.ice=[],this.points=[]}step(t,e){const n=t.player,s=t.tick;this.traffic.recover(t),!this.active&&s>=this.next&&s<J(Ft.clock.bossSecond-14)&&this.start(t,this.choose());const r=this.active;if(!r)return;const o=s-this.began;if(s>=this.until){this.stop(t,r==="storm"&&!this.weather.damaged||r==="shower"&&this.points.filter(a=>a.gone).length>=5);return}if(r==="storm")return this.weather.step(t,o,e);if(r==="herd"||r==="tractor"){this.traffic.step(t)&&this.stop(t,!this.traffic.hits);return}for(const[a,c]of this.points.entries()){if(c.gone||c.delay>o)continue;const l=He(c,n);if(r!=="shower"){const f=r==="gold"||r==="thief"&&c.hit;c.a=Math.atan2(l.x,l.z)+(f?Math.PI:0)+Math.sin(o*.052+a)*.57;const d=r==="swarm"?1.7:r==="gold"?1.63:2.05;c.x+=Math.sin(c.a)*Qt*d,c.z+=Math.cos(c.a)*Qt*d,Re(c,.2,n.blocks)}if(bt(c,n)>n.r+.23)continue;const h=n.flight||n.boost||n.frenzy;if(r==="thief"&&!c.hit&&!h){if(n.immune)continue;c.hit=!0,this.stolen=t.loseMass(5*Ft.kgUnits,-50,"thief"),this.stolen&&t.emit("stolen",-this.stolen),c.x+=n.x>0?-3.35:3.35,Re(c,.25,n.blocks),t.emit("robbed");continue}if(r==="swarm"&&!h){e(7,-80-a),c.hit=!0,c.gone=!0;continue}c.gone=!0;const u=r==="gold"?300:r==="shower"?120:r==="swarm"?40:400+this.stolen;n.u+=u,t.emit("pickup",u,c),t.fire.flash("charge",c,.6),(r==="gold"||r==="thief")&&t.drop("box","box",n.x,n.z,.3)}if(this.points.every(a=>a.gone)){const a=this.points.filter(c=>!c.hit).length;r==="swarm"&&a>=4&&t.drop("box","box",n.x,n.z,.3),this.stop(t,r==="swarm"?a>=4:!0)}}}const Ss=J(.2),ka=J(.95),Fc=i=>Xt((i.wind-Ss)/(ka-Ss),0,1),Na=i=>3.6+i*3.4,Rl=i=>({x:i.x,z:i.z}),yd={dash:!1,boosted:!1,rolling:!1};function Sd(i,t){const e=i.player;if(e.flight)return n(i,e.flight);if(t.cancel&&(e.wind=0),t.hold&&!e.cooldown&&!e.boost&&!t.cancel){if(e.wind===ka-1&&i.emit("primed"),e.wind=Math.min(ka,e.wind+1),e.wind>=Ss)return e.save(),e.speed=0,(t.x||t.z)&&(e.angle=Math.atan2(t.x,-t.z)),yd}else if(e.wind>=Ss&&!t.cancel){const s=Fc(e);return e.wind=0,e.cooldown=e.dashTicks,e.flight={home:Rl(e),dir:{x:e.fx,z:e.fz},power:s,travel:0,age:0,returning:!1,turns:[],hits:new Set,combo:0,chase:0},i.stats.kicks++,i.emit("kick",Math.round(100*s)),i.fire.flash("charge",e,e.r+.35),n(i,e.flight)}else t.hold||(e.wind=0);if(t.dash&&!t.hold&&!e.cooldown&&!t.x&&!t.z)return e.move({...t,x:e.fx,z:e.fz});return e.move(t);function n(s,r){e.save(),r.age++;const o=Math.max(0,t.x*e.fx+t.z*e.fz);if(!r.turns.length&&r.chase<2.4&&bt(e,r.home)>1){const l=o*Qt*3.4;r.home.x+=e.fx*l,r.home.z+=e.fz*l,r.chase+=l,Re(r.home,e.r,e.blocks)}let a=!1;if(r.returning){const l=r.turns.at(-1)??r.home,h=Qt*12.5;bt(e,l)<=h?(e.x=l.x,e.z=l.z,r.turns.length?r.turns.pop():a=!0):(r.dir=He(e,l),e.x+=r.dir.x*h,e.z+=r.dir.z*h)}else{const l=Math.min((8+4*r.power)*Qt,Na(r.power)-r.travel),h=e.x+r.dir.x*l,u=e.z+r.dir.z*l;e.x=h,e.z=u,r.travel+=l,Re(e,e.r,e.blocks);const f=e.x-h,d=e.z-u,g=Math.hypot(f,d);if(g>1e-6){const x=(r.dir.x*f+r.dir.z*d)/(g*g);x<0&&(r.dir.x-=2*x*f,r.dir.z-=2*x*d,r.turns.push(Rl(e)),s.fire.flash("charge",e,e.r+.3),s.emit("bank"))}(r.travel>=Na(r.power)-1e-6||r.turns.length>=2)&&(r.returning=!0,s.fire.burst(e,e.r+1.15+r.power,Math.round(16+28*r.power),"kick"))}e.speed=bt(e,e.before)/Qt,e.advance(),e.immune=Math.max(e.immune,2);const c=r.age===1;return a&&(Re(e,e.r,e.blocks),e.speed=0,e.flight=void 0,e.immune=Math.max(e.immune,10),r.combo>=3&&(e.cooldown=r.combo>=5?0:Math.floor(e.cooldown/2)),s.emit("catch",r.combo)),{rolling:!a,dash:c,boosted:!0}}}const za=["ram","boar","scorpion","croc"],Ei={ram:"金角羊王",boar:"裂林獠王",scorpion:"熔背蝎后",croc:"深潭鳄王"},bd={ram:"侧闪后远离震地圈",boar:"换向连冲 · 满力踹断",scorpion:"穿过毒圈间隙",croc:"离开水纹 · 提防扫尾"},Ed={x:0,z:0};class Cr extends lu{constructor(t,e,n,s){super(t,e,n,s),this.home=n,s&&(this.guardian=!0,this.r*=1.64,this.mode="emerge")}home;marks=[];windup=0;chain=0;respawn=0;sweepAt=-1/0;get jawOffset(){return this.guardian?1.95:1.08}get wildlife(){return!0}get elite(){return this.guardian}get submerged(){return this.kind==="croc"&&this.mode==="tell"&&this.attack==="bite"}get active(){return super.active&&!this.submerged&&this.mode!=="emerge"}get name(){return this.guardian?Ei[this.kind]:this.cfg.name}get label(){return this.mode==="recover"?"破绽 · 反击":this.mode!=="tell"&&this.mode!=="charge"?this.phase===2?"狂暴":"出没":this.attack==="slam"?this.kind==="croc"?"扫尾 · 远离":"震地 · 远离":this.kind==="croc"?"伏击 · 离开水纹":this.kind==="scorpion"?"毒雨 · 躲开落点":this.kind==="boar"?this.chain?"回身冲撞":"獠牙冲锋":"低头冲撞"}recover(t){this.mode="recover",this.until=t+J(this.guardian?1.22:1.04),this.ready=t+J(this.guardian?this.phase===2?1.75:2.3:this.cfg.cd),this.chain=0}telegraph(t,e=!1){const n=t.player,s=t.tick;this.mode="tell",this.start={x:this.x,z:this.z},this.windup=J(e?1.06:this.chain?.94:this.cfg.tell),this.until=s+this.windup;const r=this.phase===2;this.power=this.cfg.damage+(this.guardian?r?14:11:0);const o=this.kind==="ram"?.46:this.kind==="boar"?.88:this.kind==="scorpion"?.73:.92,a=n.flight?0:Math.min(3,n.speed)*o,c={x:n.x+n.fx*a,z:n.z+n.fz*a};if(this.aim=He(this,c),this.marks=[],e)this.attack="slam",this.reach=this.kind==="croc"?2.35:2,this.marks=[this.start];else if(this.kind==="croc")this.attack="bite",this.reach=this.guardian?1.78:1.24,this.end=c,this.marks=[c];else if(this.kind==="scorpion"){if(this.attack="acid",this.reach=this.guardian?1.19:.98,this.end=c,this.marks=[c],this.guardian)for(const l of[-1,1])this.marks.push({x:this.end.x+3.05*l*this.aim.z,z:this.end.z-3.05*l*this.aim.x}),r&&this.marks.push({x:this.end.x+3.72*l*this.aim.x,z:this.end.z+3.72*l*this.aim.z})}else this.attack="rush",this.reach=this.kind==="ram"?8:10,this.end={x:this.x+this.aim.x*this.reach,z:this.z+this.aim.z*this.reach};t.emit("beastTell",this.power,this,this.id,this.kind)}afterRush(t){this.guardian&&this.kind==="ram"&&bt(this,t.player)<4.2?this.telegraph(t,!0):this.guardian&&this.kind==="boar"&&this.chain<(this.phase===2?2:1)?(this.chain++,this.telegraph(t)):this.recover(t.tick)}act(t,e){const n=t.tick,s=t.player;if(this.hurt&&this.hurt--,this.guardian&&this.hp<=this.max/2&&this.phase===1&&(this.phase=2,t.emit("enrage",0,this,this.id,this.kind)),this.mode==="recover"||this.mode==="emerge"){if(n<this.until)return;this.mode="walk",this.chain=0}const r=bt(this,s);if(this.mode==="walk"){const o=!this.guardian&&(bt(s,this.home)>10||n<J(10)),a=o?this.home:s;this.aim=He(this,a);const c=this.kind==="ram"?4.2:this.kind==="boar"?5.4:6.1;if(!o&&n>=this.ready&&r<c+s.r){this.telegraph(t);return}if(o?bt(this,a)>.13:r>s.r+(this.kind==="scorpion"?3.6:1.07)){const l=this.cfg.speed*(this.guardian?1.55:1);this.x+=this.aim.x*l*Qt,this.z+=this.aim.z*l*Qt,Re(this,this.r,s.blocks)}return}if(!this.guardian&&this.attack==="rush"&&(s.boost||s.flight)&&r<=s.r+this.r+.16){this.recover(n),t.fire.flash("charge",this,1),t.emit("repulsed",0,this,this.id,this.kind);return}if(this.mode==="tell"){if(n<this.until)return;if(this.attack!=="rush"){this.submerged?(this.x=this.end.x-this.aim.x*this.jawOffset,this.z=this.end.z-this.aim.z*this.jawOffset,Re(this,this.r,s.blocks)):this.attack==="slam"&&(this.sweepAt=n);for(const o of this.marks)t.fire.flash("hit",o,this.reach),this.attack==="acid"&&t.world.pools.push({...o,r:this.reach,ready:n+J(.9),until:n+J(3.3)}),bt(o,s)<=this.reach+s.r*.46&&e(this.power,this.id,this.kind);this.guardian&&this.attack==="bite"?this.telegraph(t,!0):this.recover(n);return}this.mode="charge"}if(this.mode==="charge"){const o={x:this.x-s.before.x,z:this.z-s.before.z},a=Math.min(bt(this,this.end),Qt*(this.kind==="ram"?9.5:12.8));this.x+=this.aim.x*a,this.z+=this.aim.z*a;const c=oi(o,{x:this.x-s.x,z:this.z-s.z},Ed,this.r+s.r)<=1;c&&e(this.power,this.id,this.kind),(c||bt(this,this.end)<1e-5)&&this.afterRush(t)}}}const Cl=[["牧场","留神公羊顶撞"],["荆棘松林","野猪刨地后侧闪"],["赤岩坡","赤岩蝎喷毒 · 离开红圈"],["酸水湿地","沼鳄伏击 · 离开水纹"]],Fa=Nt.halfX*2,Oa=Nt.halfZ*2;function Pl(i,t){return((i+3*t+2*Math.floor(i*t/3))%4+4)%4}const fu=(i,t)=>(t+i.offset)%J(3.6),wd=(i,t)=>i+","+t;class Td{cache=new Map;active=new Set;col=1/0;row=1/0;land=0;traps=[];animals=[];pools=[];engaged=[];chief;serial=-1e3;get visited(){return this.cache.size}create(t,e,n){const s={drops:[],props:[],traps:[],animals:[]};if(!e&&!n)return s.animals.push(new Cr(this.serial--,"ram",{x:10.6,z:-3.6}),new Cr(this.serial--,"ram",{x:-11.1,z:4.5})),s;const r=an(t.seed^Math.imul(e,73856093)^Math.imul(n,19349663)),o=g=>g[Math.floor(r()*g.length)],a=Pl(e,n),c=e*Fa,l=n*Oa,h=(g,x)=>({x:c+g,z:l+x}),u=(g,x,m)=>s.props.push({...x,kind:g,size:m,yaw:r()*Math.PI*2}),f=t.items.length,d=["hive",...Nt.podOrder];for(let g=0;g<2;g++){const x=h((g?1:-1)*(4+4*r()),(g?1:-1)*(4+7*r()));t.source(d[(Math.abs(e*3+n*5)+g*3)%d.length],x.x,x.z)}for(let g=0;g<6;g++){const x=r()*6.28,m=(r()-.5)*17,p=(r()-.5)*25;for(let M=0;M<5;M++)t.food(o(["pellet","carrot","clod","pat"]),c+m+(M-2)*Math.sin(x),l+p+(M-2)*Math.cos(x))}for(let g=0;g<10;g++){const x=h((r()-.5)*21,(r()-.5)*29);if(a===0){const m=o(["fence","bale","hay","keg","crate"]);u(m,x,m==="bale"?.63:m==="fence"?1.86:1)}else if(a===1)for(let m=0;m<3;m++)u("tree",{x:x.x+r()*1.58,z:x.z+r()*1.41},.7+r()*.72);else a===2?u(g%4?"rock":"keg",x,g%4?1.3+1.95*r():1):(u("sprig",x,1.32),u("rock",{x:x.x+.46,z:x.z-.3},1.5))}if(a)for(let g=0;g<6;g++)s.traps.push({...h((g%2?1:-1)*(2+r()*6),(Math.floor(g/2)-1)*10+r()*4-2),kind:a===1?"briar":a===2?"vent":"bog",r:a===3?2.48:1.57,offset:Math.floor(r()*216),ready:0});for(let g=0;g<(a?2:4);g++){const x=h((r()-.5)*18,(r()-.5)*28);g<2?s.animals.push(new Cr(this.serial--,za[a],x)):t.drop("animal","cow",x.x,x.z,.42,1e3,200)}return s.drops=t.items.splice(f),s}stream(t){const e=t.player.flight?.home??t.player,n=Math.floor(e.x/Fa+.5),s=Math.floor(e.z/Oa+.5);if(n===this.col&&s===this.row)return;const r=new Set,o=Pl(n,s);o!==this.land&&(this.survey=0,t.emit("region",o,e)),this.col=n,this.row=s,this.land=o;for(let a=n-1;a<=n+1;a++)for(let c=s-1;c<=s+1;c++){const l=wd(a,c);if(r.add(l),this.active.has(l))continue;const h=this.cache.get(l)??this.create(t,a,c);this.cache.set(l,h),t.harvest.pieces.push(...h.props),t.items.push(...h.drops),this.traps.push(...h.traps),this.animals.push(...h.animals)}for(const a of this.active){if(r.has(a))continue;const c=this.cache.get(a),l=new Set(c.drops),h=new Set(c.props);t.items=t.items.filter(u=>!l.has(u)),t.harvest.pieces=t.harvest.pieces.filter(u=>!h.has(u)),this.traps=this.traps.filter(u=>!c.traps.includes(u)),this.animals=this.animals.filter(u=>!c.animals.includes(u))}this.active=r}conquered(t){return this.defeated.has(t)}survey=0;next=J(20);defeated=new Set;decide(t){const e=t.tick,n=t.player,s=J(Ft.clock.bossSecond),r=za[this.land];if(this.survey++,this.chief){(e>=s-1||bt(this.chief,n)>16)&&(t.emit("retreat",0,this.chief,this.chief.id,this.chief.kind),this.chief=void 0,this.next=e+J(12));return}if(!this.animals.length||this.defeated.has(r)||e<this.next||this.survey<J(7)||e>=s-J(20)||t.hunts.current||t.encounters.traffic.charge||t.encounters.active==="storm"||t.horde.list.some(u=>u.kind==="horn"))return;const o=n.r+4.1,a=n.angle+.45,c={x:n.x+o*Math.sin(a),z:n.z-o*Math.cos(a)};Re(c,1,n.blocks);const l=400+Math.floor(e/60)*4+Math.min(490,Math.floor(n.u*.055)),h=this.chief=new Cr(this.serial--,r,c,l);h.aim=He(h,n),h.until=e+J(.92),t.emit("guardian",l,h,h.id,r)}cleanup(t){for(const e of this.engaged){if(e.hp>0||e.respawn)continue;t.kills++,e.respawn=t.tick+J(32);const n=e.guardian?20:e.cfg.xp;t.addXp(n),t.emit("kill",n,e,e.id,e.kind),e.guardian&&(this.defeated.add(e.kind),this.next=t.tick+J(26),this.chief=void 0,t.stats.guardians++,t.drop("box","box",e.x,e.z,.35),t.emit("trophy",0,e,e.id,e.kind),t.tracked="box")}}step(t,e){const n=t.player,s=t.tick;n.mud&&n.mud--,this.decide(t),this.engaged.length=0;for(const r of this.animals){if(r.hp<=0){if(s<r.respawn||bt(n,r.home)<6)continue;Object.assign(r,r.home,{hp:r.max,mode:"walk",respawn:0,chain:0})}r.act(t,e),bt(r,n)<11&&this.engaged.push(r)}this.chief&&(this.chief.act(t,e),this.engaged.push(this.chief)),this.pools=this.pools.filter(r=>r.until<=s?!1:(!n.flight&&!n.boost&&s>=r.ready&&bt(r,n)<r.r+n.r*.2&&(e(9,-171,"venom"),r.ready=s+J(1)),!0));for(const r of this.traps)n.flight||n.boost||bt(n,r)>r.r+n.r*.26||(r.kind==="bog"&&(n.mud=12),!(n.immune||s<r.ready)&&(r.kind==="vent"&&fu(r,s)<J(2.98)||(e(r.kind==="vent"?22:r.kind==="bog"?8:12,-104,r.kind),r.ready=s+J(1.28))))}}const Ad=(i,t,e)=>bt(t,i)-t.r-(bt(e,i)-e.r)||t.id-e.id;class Rd{constructor(t,e){this.g=t,this.enemies=e}g;enemies;shots=[];flashes=[];serial=0;lastArc=0;blastAt=0;lastCloud=-10;clouds=[];eggs=[];bird(t){const e=this.g.player,n=this.g.tick*.039+t*Math.PI/Math.max(1,e.forms.flock);return{x:e.x+(e.r+.54)*Math.sin(n),z:e.z+(e.r+.54)*Math.cos(n)}}fired={};volleys=0;damage={};pending=new Map;flash(t,e,n,s=e,r=12){this.flashes.push({x:e.x,z:e.z,kind:t,r:n,to:{x:s.x,z:s.z},life:r,total:r})}hit(t,e,n){t.kind==="king"&&n!=="kick"&&n!=="roll"&&t.mode!=="break"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*(t.phase===1?.26:.48)))),t.guardian&&n!=="kick"&&n!=="roll"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*.42))),this.pending.set(t,(this.pending.get(t)||0)+e),this.damage[n]=(this.damage[n]||0)+e}area(t,e){return this.enemies().filter(n=>n.active&&bt(n,t)<=e+n.r).sort((n,s)=>Ad(t,n,s))}target(t,e){const n=this.g.player,s=this.area(n,e+n.r);if(t==="hive"||t==="venom")return s.find(r=>r.kind==="king")||s.find(r=>r.elite)||s[0];if(t==="mill"||t==="mushroom"||t==="storm"){let r=0,o=s[0];for(const a of s.slice(0,8)){const c=this.area(a,t==="mill"?1.4:t==="storm"?1.6:1.1).length;c>r&&(o=a,r=c)}return o}return s[0]}arc(t,e,n,s){this.flash(t,n,.036,e),this.hit(e,s,t)}launch(t,e=!1){const n=this.g,s=n.player,r=t.kind,o=Ae(r),a=o.range*s.mult("aim"),c=t.rank-1,l=this.target(r,a);if(!l)return!1;const h=He(s,l),u={x:s.x+s.r*h.x,z:s.z+s.r*h.z},f={x:l.x,z:l.z},d=Math.floor(o.hit[c]*(100+n.power)/100),g=++this.serial;if(this.fired[r]=(this.fired[r]||0)+1,n.emit(e?"salvo":"fire",0,u,g,r),r==="cactus"){for(const x of this.area(s,a+s.r))this.hit(x,d,r);this.flash(r,s,a+s.r)}else if(r==="rod"){const x=new Set;let m=l,p=u;for(;m&&x.size<3;)this.arc(r,m,p,d),x.add(m.id),p=m,m=this.area(p,1.8).find(M=>!x.has(M.id))}else if(r==="mill"||r==="storm"){const x=r==="mill"?1.4:1.6,m=this.area(f,x);for(const p of m)if(!p.elite&&!p.wildlife){const M=He(p,f),E=Math.min(.65,bt(p,f));p.x+=M.x*E,p.z+=M.z*E,Re(p,p.r,s.blocks)}for(const p of m.slice(0,r==="mill"?m.length:5))r==="mill"?this.hit(p,d,r):this.arc(r,p,u,d);this.flash("wind",f,x)}else{const x=r==="hive"||r==="venom",p=x?6.5:r==="wheel"||r==="spike"?7:r==="hen"?8:0;for(let M=0;M<(x?o.count[c]:1);M++){const E=x?(M-(o.count[c]-1)/2)*.14:0,_={id:g,kind:r,x:u.x-h.z*E,z:u.z+h.x*E,from:u,to:f,d:h,target:l.id,age:0,life:x?J(2):p?J(a/p)+1:J(.35),speed:p,power:d,range:a,hit:new Set,again:!1,index:M,near:r==="spike"?this.area(s,s.r+1).map(A=>A.id):[]};this.shots.push(_)}}return e||(t.cd=J(o.cd)),!0}burst(t,e,n,s){this.splash(s,t,e,n)}mutate(){const t=this.g,e=t.player,n=e.forms;if(n.spark&&e.dist-this.lastArc>=6-n.spark){const s=this.area(e,e.r+4.1).slice(0,1+2*n.spark);let r=e;for(const o of s)this.arc("rod",o,r,19+7*n.spark),r=o;s.length&&(this.lastArc=e.dist)}if(n.thorns&&t.tick%60===0){const s=e.r+.67+.34*n.thorns;this.area(e,s).length&&this.splash("cactus",e,s,22*n.thorns)}if(n.gas&&(e.dist-this.lastCloud>.94&&(this.clouds.push({x:e.x,z:e.z,until:t.tick+180}),this.lastCloud=e.dist),this.clouds=this.clouds.filter(s=>s.until>t.tick),t.tick%24===0))for(const s of this.enemies())s.active&&this.clouds.some(r=>bt(r,s)<s.r+.62+.22*n.gas)&&this.hit(s,8*n.gas,"gas");if(n.flock){const s=n.flock===1?33:19;if(t.tick%s===0){const r=this.bird(t.tick/s%(2*n.flock)),o=this.area(r,4.7)[0];o&&this.eggs.push({...r,from:r,age:0,target:o,damage:15})}this.eggs=this.eggs.filter(r=>{const o=r.target;return o.active?(r.age++,r.x=r.from.x+(o.x-r.from.x)*r.age/16,r.z=r.from.z+(o.z-r.from.z)*r.age/16,r.age<16?!0:(this.hit(o,r.damage,"flock"),!1)):!1})}}splash(t,e,n,s){for(const r of this.area(e,n))this.hit(r,s,t);this.flash(t,e,n,e,15)}advance(t){const e=t.kind,n=e==="hive"||e==="venom";if(t.age++,!t.speed){const c=Math.min(1,t.age/t.life);if(t.x=t.from.x+(t.to.x-t.from.x)*c,t.z=t.from.z+(t.to.z-t.from.z)*c,c<1)return!0;if(e==="mushroom"){const l=t.age-t.life;return l%J(.5)===0&&this.splash(e,t,1.1,t.power),l<J(1)}return this.splash(e,t,e==="barrel"?1.15:1.35,t.power),!1}const s={x:t.x,z:t.z};if(n){let c=this.enemies().find(l=>l.id===t.target&&l.active);if(!c&&!t.again&&(t.again=!0,c=this.area(t,t.range)[0],c&&(t.target=c.id)),!c)return!1;if(t.d=He(t,c),t.x+=t.d.x*t.speed*Qt,t.z+=t.d.z*t.speed*Qt,oi(s,t,c,c.r+.07)<=1){if(this.hit(c,t.power,e),e==="venom"){this.flash("venom",c,.8);for(const l of this.area(c,.8).filter(h=>h!==c).slice(0,3))this.hit(l,Math.floor(t.power/2),e)}return!1}return t.age<t.life}const r=Math.min(t.speed*Qt,t.range);t.x+=t.d.x*r,t.z+=t.d.z*r,t.range-=r;const o=[];for(const c of this.enemies()){if(!c.active||t.hit.has(c.id))continue;const l=oi(s,t,c,c.r+(e==="hen"?.07:.19));l<=1&&o.push({m:c,t:l})}const a=e==="hen"?1:e==="wheel"?3:5;for(const{m:c}of o.sort((l,h)=>l.t-h.t||l.m.id-h.m.id))if(t.hit.add(c.id),this.hit(c,t.power,e),t.hit.size>=a)break;if(t.hit.size<a&&t.range>1e-6)return!0;if(e==="spike")for(const c of this.enemies())c.active&&t.near.includes(c.id)&&!t.hit.has(c.id)&&this.hit(c,Math.floor(t.power/2),e);return!1}step(t,e,n){const s=this.g,r=s.player;if(this.flashes=this.flashes.filter(a=>--a.life>0),this.mutate(),t){const a=Math.floor((gt.rollHit+Math.floor(Math.min(6e3,r.u)/(10*gt.kgPerBonus)))*r.mult("bite")*(n?gt.dashHitFactor:1)*(1+r.forms.iron*.6)*(r.frenzy?1.5:1));for(const c of this.enemies()){const l=r.flight,h=l?.returning?-c.id:c.id;c.active&&(l?!l.hits.has(h):c.nextRoll<=s.tick)&&oi(r.before,r,c,r.r+c.r)<=1&&(l?(l.hits.add(h),this.hit(c,a+Math.round(26+54*l.power),"kick"),++l.combo>1&&s.emit("combo",l.combo,c),(c.elite||c.wildlife)&&l.power>=.95&&c.attack==="rush"&&(c.mode==="charge"||c.mode==="tell")&&(c.mode="recover",c.until=s.tick+84,c.double=!1,c.ready=c.until+40,this.flash("charge",c,1.5),c.kind==="king"&&(r.cooldown=0),s.emit("counter",0,c,c.id,c.kind))):this.hit(c,a,"roll"),r.forms.blast&&s.tick>=this.blastAt&&(this.blastAt=s.tick+24,this.splash("barrel",c,1.1+.5*r.forms.blast,8+20*r.forms.blast)),c.nextRoll=s.tick+J(gt.rollHitCdSec))}}let o=!1;for(const a of s.slots)a&&(a.cd>0&&a.cd--,a.cd||this.launch(a),e&&r.charge>=1&&this.launch(a,!0)&&(o=!0));o&&(r.charge=0,this.volleys++,this.flash("charge",r,r.r+.4),s.emit("volley")),this.shots=this.shots.filter(a=>this.advance(a));for(const[a,c]of this.pending)a.hp-=c,a.hurt=7,this.flash("hit",a,.22),s.emit("hit",c,a,a.id,a.kind);this.pending.clear()}}function Cd(i,t,e,n=0){return Ft.meta.perMinute*Math.floor(i/60)+Ft.meta.perLevel*t+(e?Ft.meta.clearCoins:0)+n}function Pd(i,t){const e=Math.floor(i.farmTick*Qt);return Object.freeze({mode:"farm",end:t,sec:e,u:i.player.u,level:i.level,cause:t==="fallen"?i.lastHit:"",stats:{...i.stats},forms:i.evolutions.slice(),kills:i.kills,loadout:i.slots.map(n=>n&&{kind:n.kind,rank:n.rank}),coins:Cd(e,i.level,t==="won",i.extra)})}function Ld(i,t,e,n,s,r){const o=i==="home"?oe.lengthM:Math.floor(t+1e-8),a=oe.rewards,c=Math.floor(o/a.metersPerCoin)+s*a.perBonus+(i==="home"?a.finish+(n?0:a.clean):0);return Object.freeze({mode:"downhill",end:i,meters:o,elapsed:e,hits:n,bonus:s,u:r,coins:c})}class Oc extends ad{constructor(t=Ft.seed,e="farm",n=0){super(t,e==="downhill",n),this.mode=e,this.encounters=new Md(t),e==="farm"&&(this.player.blocks=this.harvest.blocks),this.horde=new hd(t),this.fire=new Rd(this,()=>this.world.engaged.length?this.horde.list.concat(this.world.engaged):this.horde.list),e==="downhill"&&(this.player.u=oe.startU)}mode;phase="ready";result;horde;fire;world=new Td;harvest=new fd;encounters;hunts=new md;stats={eaten:0,smashed:0,kicks:0,best:0,events:0,crashes:0,counters:0,guardians:0,lostU:0,frenzy:!1};countdown=0;s=0;tractor=oe.tractorStartM;hits=0;slow=0;gate=0;bonus=new Set;danger=!1;lastHit="";wound=0;culprit=0;hazard;threaten=(t,e,n)=>{(t>this.wound||t===this.wound&&e<this.culprit)&&(this.wound=t,this.culprit=e,this.hazard=n)};get remaining(){const t=this.mode==="farm"?Ft.clock.endSecond:La.clock.escapeSec;return Math.max(0,Math.ceil((J(t)-this.tick)*Qt))}get playing(){return(this.phase==="farm"||this.phase==="escape")&&!this.prompt}start(){this.phase==="ready"&&(this.mode==="downhill"?(this.phase="escape",this.countdown=J(oe.countdownSec)):(this.phase="farm",this.world.stream(this),this.horde.waves(this)))}race(t){const e=this.player;this.roadTick++,e.save();const n=oe.halfWidthM-e.r;e.x=Xt(e.x+Xt(t.x,-1,1)*oe.sideSpeedMps*Qt,-n,n);const s=this.s;e.speed=this.slow?oe.slowSpeedMps:oe.speedMps*(e.boost?Ua.dashFactor:1),this.slow&&this.slow--,e.boost&&e.boost--,this.s+=e.speed*Qt,this.tractor+=oe.tractorSpeedMps*Qt,e.z=-this.s,e.angle=Math.atan2((e.x-e.before.x)*.42,e.speed*Qt),e.advance();const r=oe.gates[this.gate];if(r&&s<r.s&&this.s+1e-8>=r.s){const c=e.before.x+(e.x-e.before.x)*(r.s-s)/(this.s-s);if(Math.abs(c-r.blockX)<=oe.postHalfWidthM+e.r){const l=Math.min(e.u-gt.startU,Math.floor(e.u*$f.damagePct/100));e.u-=l,e.hit=J(.24),this.emit("ouch",-l),this.hits++,this.slow=J(oe.slowSec),e.boost=0}else!this.bonus.has(this.gate)&&Math.abs(c-r.bonusX)<=oe.bonusRadiusM+e.r&&(this.bonus.add(this.gate),e.u+=oe.gateBonusU,this.emit("bonus",oe.gateBonusU));this.gate++}const o=this.s-this.tractor<3;o&&!this.danger&&this.emit("warning"),this.danger=o;const a=this.s+1e-8>=oe.lengthM?"home":this.hits>=oe.maxHits?"broken":this.tractor>=this.s-1e-8?"caught":this.roadTick>=J(La.clock.escapeSec)?"timeout":null;a&&(this.result=Ld(a,this.s,this.roadTick,this.hits,this.bonus.size,e.u),this.phase="result",this.emit(a))}hurt(t,e,n){const s=Math.max(gt.impactBaseU,this.player.u);return this.loseMass(s*t/100,e,n)}loseMass(t,e,n){const s=this.player;if(t<=0||s.broken||s.racing)return 0;const r=n==="wash",o=r?0:s.value("shell")+15*s.forms.iron,a=Math.min(s.u,Math.max(1,Math.round(t*(100-o)/100)));return s.u-=a,this.stats.lostU+=a,s.hit=J(.18),r||(s.immune=J(gt.hurtLockSec)),this.lastHit=this.world.chief?.id===e?this.world.chief.name:n,this.emit(r?"erode":"ouch",-a,s,e,n),a}finishField(t){this.result=Pd(this,t),this.phase="result",this.emit(t)}step(t=ru){if(!this.playing)return;if(this.countdown){this.countdown--,this.countdown||this.emit("horn");return}const e=this.player;if(e.hit&&e.hit--,e.cooldown&&e.cooldown--,this.phase==="escape"&&t.dash&&!e.cooldown&&!this.slow&&(e.boost=J(Ua.dashSec),e.cooldown=e.dashTicks,this.emit("dash")),this.phase==="escape"){this.race(t);return}if(e.broken)return this.finishField("fallen");this.wound=0,this.world.stream(this),this.resupply(),this.animateDrops(this.threaten);const{rolling:n,dash:s,boosted:r}=Sd(this,t);if(s&&!e.flight&&this.emit("dash"),this.harvest.step(this,r),this.world.step(this,this.threaten),this.encounters.step(this,this.threaten),this.horde.step(this,this.threaten),this.hunts.step(this),this.wound&&!e.immune&&!e.broken){const o=this.hazard??this.horde.list.find(a=>a.id===this.culprit)?.kind??(this.culprit===-1?"hen":"swarm");this.hurt(this.wound,this.culprit,o),o==="hail"&&(this.encounters.weather.damaged=!0)}if(e.broken)return this.farmTick++,this.finishField("fallen");if(this.collect(),this.fire.step(n,s,r),e.flight&&(this.stats.best=Math.max(this.stats.best,e.flight.combo)),e.immune&&e.immune--,this.world.cleanup(this),this.horde.cleanup(this),this.farmTick++,this.horde.king&&this.horde.king.hp<=0)return this.finishField("won");if(this.farmTick>=J(Ft.clock.endSecond))return this.finishField("timeout");this.horde.waves(this),!e.flight&&e.wind===0&&(this.unlocked=Ii.filter(o=>e.u>=o*10).length,this.decisions())}}const Bc="180",Ud=0,Ll=1,Dd=2,Hc=1,Id=2,Wn=3,ui=0,je=1,dn=2,ci=0,xs=1,Ul=2,Dl=3,Il=4,kd=5,Ci=100,Nd=101,zd=102,Fd=103,Od=104,Bd=200,Hd=201,Vd=202,Gd=203,Ba=204,Ha=205,Wd=206,Xd=207,Yd=208,qd=209,Zd=210,jd=211,$d=212,Kd=213,Jd=214,Va=0,Ga=1,Wa=2,bs=3,Xa=4,Ya=5,qa=6,Za=7,Vc=0,Qd=1,t0=2,li=0,e0=1,n0=2,i0=3,s0=4,r0=5,o0=6,a0=7,du=300,Es=301,ws=302,ja=303,$a=304,Po=306,rr=1e3,Ui=1001,Ka=1002,on=1003,c0=1004,Pr=1005,Cn=1006,Vo=1007,Di=1008,In=1009,pu=1010,mu=1011,or=1012,Gc=1013,Fi=1014,Pn=1015,vr=1016,Wc=1017,Xc=1018,ar=1020,gu=35902,xu=35899,_u=1021,vu=1022,yn=1023,cr=1026,lr=1027,Yc=1028,qc=1029,Mu=1030,Zc=1031,jc=1033,fo=33776,po=33777,mo=33778,go=33779,Ja=35840,Qa=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,cc=37811,lc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,Mc=36494,yc=36495,Sc=36283,bc=36284,Ec=36285,wc=36286,l0=3200,h0=3201,yu=0,u0=1,ni="",sn="srgb",Ts="srgb-linear",So="linear",ce="srgb",ji=7680,kl=519,f0=512,d0=513,p0=514,Su=515,m0=516,g0=517,x0=518,_0=519,Nl=35044,zl="300 es",Ln=2e3,bo=2001;class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Go=Math.PI/180,Tc=180/Math.PI;function Us(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function v0(i,t){return(i%t+t)%t}function Wo(i,t,e){return(1-e)*i+e*t}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const A=Math.sqrt(E),R=Math.atan2(A,p*M);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new L,Fl=new Ke;class Vt{constructor(t,e,n,s,r,o,a,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],E=s[4],_=s[7],A=s[2],R=s[5],C=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*E+c*R,r[6]=o*p+a*_+c*C,r[1]=l*x+h*M+u*A,r[4]=l*m+h*E+u*R,r[7]=l*p+h*_+u*C,r[2]=f*x+d*M+g*A,r[5]=f*m+d*E+g*R,r[8]=f*p+d*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Vt;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function M0(){const i=Eo("canvas");return i.style.display="block",i}const Ol={};function hr(i){i in Ol||(Ol[i]=!0,console.warn(i))}function y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Bl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){const i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:So,toXYZ:Bl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Bl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const ee=S0();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class b0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=Eo("canvas")),$i.width=t.width,$i.height=t.height;const s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let E0=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qo(s[o].image)):r.push(qo(s[o]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?b0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let w0=0;const Zo=new L;class Ve extends Ls{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ui,s=Ui,r=Cn,o=Di,a=yn,c=In,l=Ve.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Us(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=du;Ve.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,_=(d+1)/2,A=(p+1)/2,R=(h+f)/4,C=(u+x)/4,U=(g+m)/4;return E>_&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=C/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T0 extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $c(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends T0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eu extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class A0 extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Ur.subVectors(this.max,Ns),Ki.subVectors(t.a,Ns),Ji.subVectors(t.b,Ns),Qi.subVectors(t.c,Ns),$n.subVectors(Ji,Ki),Kn.subVectors(Qi,Ji),mi.subVectors(Ki,Qi);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!jo(e,Ki,Ji,Qi,Ur)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Ki,Ji,Qi,Ur))?!1:(Dr.crossVectors($n,Kn),e=[Dr.x,Dr.y,Dr.z],jo(e,Ki,Ji,Qi,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,Lr=new Wi,Ki=new L,Ji=new L,Qi=new L,$n=new L,Kn=new L,mi=new L,Ns=new L,Ur=new L,Dr=new L,gi=new L;function jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);const a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const R0=new Wi,zs=new L,$o=new L;class Mr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):R0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add($o)),this.expandByPoint(zs.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bn=new L,Ko=new L,Ir=new L,Jn=new L,Jo=new L,kr=new L,Qo=new L;class wu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ko.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Ko);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=Jn.dot(this.direction),c=-Jn.dot(Ir),l=Jn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ko).addScaledVector(Ir,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Jo.subVectors(e,t),kr.subVectors(n,t),Qo.crossVectors(Jo,kr);let o=this.direction.dot(Qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);const c=a*this.direction.dot(kr.crossVectors(Jn,kr));if(c<0)return null;const l=a*this.direction.dot(Jo.cross(Jn));if(l<0||c+l>o)return null;const h=-a*Jn.dot(Qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(n,tn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(n,tn)),Qn.normalize(),Nr.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=Nr.x,s[8]=tn.x,s[1]=Qn.y,s[5]=Nr.y,s[9]=tn.y,s[2]=Qn.z,s[6]=Nr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],E=n[7],_=n[11],A=n[15],R=s[0],C=s[4],U=s[8],S=s[12],b=s[1],w=s[5],I=s[9],H=s[13],Y=s[2],W=s[6],z=s[10],j=s[14],B=s[3],O=s[7],q=s[11],rt=s[15];return r[0]=o*R+a*b+c*Y+l*B,r[4]=o*C+a*w+c*W+l*O,r[8]=o*U+a*I+c*z+l*q,r[12]=o*S+a*H+c*j+l*rt,r[1]=h*R+u*b+f*Y+d*B,r[5]=h*C+u*w+f*W+d*O,r[9]=h*U+u*I+f*z+d*q,r[13]=h*S+u*H+f*j+d*rt,r[2]=g*R+x*b+m*Y+p*B,r[6]=g*C+x*w+m*W+p*O,r[10]=g*U+x*I+m*z+p*q,r[14]=g*S+x*H+m*j+p*rt,r[3]=M*R+E*b+_*Y+A*B,r[7]=M*C+E*w+_*W+A*O,r[11]=M*U+E*I+_*z+A*q,r[15]=M*S+E*H+_*j+A*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,E=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,R=e*M+n*E+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=M*C,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*C,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*C,t[4]=E*C,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=_*C,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*C,t[12]=A*C,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,E=c*h,_=c*u,A=n.x,R=n.y,C=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(f+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+E)*C,s[9]=(m-M)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ts=new L,xn=new le,C0=new L(0,0,0),P0=new L(1,1,1),Qn=new L,Nr=new L,tn=new L,Vl=new le,Gl=new Ke;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let L0=0;const Wl=new L,es=new Ke,Hn=new le,zr=new L,Fs=new L,U0=new L,D0=new Ke,Xl=new L(1,0,0),Yl=new L(0,1,0),ql=new L(0,0,1),Zl={type:"added"},I0={type:"removed"},ns={type:"childadded",child:null},ta={type:"childremoved",child:null};class Ne extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new L,e=new bn,n=new Ke,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Vt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Fs,zr,this.up):Hn.lookAt(zr,Fs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Hn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,U0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,Vn=new L,ea=new L,Gn=new L,is=new L,ss=new L,jl=new L,na=new L,ia=new L,sa=new L,ra=new ye,oa=new ye,aa=new ye;class Mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Vn.subVectors(n,e),ea.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(Vn),c=_n.dot(ea),l=Vn.dot(Vn),h=Vn.dot(ea),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Vn.subVectors(t,e),_n.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),_n.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;is.subVectors(s,n),ss.subVectors(r,n),na.subVectors(t,n);const c=is.dot(na),l=ss.dot(na);if(c<=0&&l<=0)return e.copy(n);ia.subVectors(t,s);const h=is.dot(ia),u=ss.dot(ia);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(is,o);sa.subVectors(t,r);const d=is.dot(sa),g=ss.dot(sa);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ss,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return jl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(jl,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=v0(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ee.workingToColorSpace(Oe.copy(this),t),Math.round(qt(Oe.r*255,0,255))*65536+Math.round(qt(Oe.g*255,0,255))*256+Math.round(qt(Oe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=sn){ee.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Fr);const n=Wo(ti.h,Fr.h,e),s=Wo(ti.s,Fr.s,e),r=Wo(ti.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Jt;Jt.NAMES=Au;let k0=0;class yr extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=xs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Ha,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xi extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new L,Or=new pt;let N0=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}}class Ru extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cu extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let z0=0;const hn=new le,la=new Ne,rs=new L,en=new Wi,Os=new Wi,Ue=new L;class ke extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Cu:Ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(en.min,Os.min),en.expandByPoint(Ue),Ue.addVectors(en.max,Os.max),en.expandByPoint(Ue)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(rs.fromBufferAttribute(t,l),Ue.add(rs)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new L,c[U]=new L;const l=new L,h=new L,u=new L,f=new pt,d=new pt,g=new pt,x=new L,m=new L;function p(U,S,b){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[U].add(x),a[S].add(x),a[b].add(x),c[U].add(m),c[S].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,S=M.length;U<S;++U){const b=M[U],w=b.start,I=b.count;for(let H=w,Y=w+I;H<Y;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const E=new L,_=new L,A=new L,R=new L;function C(U){A.fromBufferAttribute(s,U),R.copy(A);const S=a[U];E.copy(S),E.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(R,S);const w=_.dot(c[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,w)}for(let U=0,S=M.length;U<S;++U){const b=M[U],w=b.start,I=b.count;for(let H=w,Y=w+I;H<Y;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $l=new le,xi=new wu,Br=new Mr,Kl=new L,Hr=new L,Vr=new L,Gr=new L,ha=new L,Wr=new L,Jl=new L,Xr=new L;class Ze extends Ne{constructor(t=new ke,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ha.fromBufferAttribute(u,t),o?Wr.addScaledVector(ha,h):Wr.addScaledVector(ha.sub(e),h))}e.add(Wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Br.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Br,Kl)===null||xi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&($l.copy(r).invert(),xi.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=E;_<A;_+=3){const R=a.getX(_),C=a.getX(_+1),U=a.getX(_+2);s=Yr(this,p,t,n,l,h,u,R,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),E=a.getX(m+1),_=a.getX(m+2);s=Yr(this,o,t,n,l,h,u,M,E,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=E;_<A;_+=3){const R=_,C=_+1,U=_+2;s=Yr(this,p,t,n,l,h,u,R,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,E=m+1,_=m+2;s=Yr(this,o,t,n,l,h,u,M,E,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function F0(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ui,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xr);return l<e.near||l>e.far?null:{distance:l,point:Xr.clone(),object:i}}function Yr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Hr),i.getVertexPosition(c,Vr),i.getVertexPosition(l,Gr);const h=F0(i,t,e,n,Hr,Vr,Gr,Jl);if(h){const u=new L;Mn.getBarycoord(Jl,Hr,Vr,Gr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Mn.getNormal(Hr,Vr,Gr,f.normal),h.face=f,h.barycoord=u}return h}class Yi extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(x,m,p,M,E,_,A,R,C,U,S){const b=_/C,w=A/U,I=_/2,H=A/2,Y=R/2,W=C+1,z=U+1;let j=0,B=0;const O=new L;for(let q=0;q<z;q++){const rt=q*w-H;for(let Ct=0;Ct<W;Ct++){const $t=Ct*b-I;O[x]=$t*M,O[m]=rt*E,O[p]=Y,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=R>0?1:-1,h.push(O.x,O.y,O.z),u.push(Ct/C),u.push(1-q/U),j+=1}}for(let q=0;q<U;q++)for(let rt=0;rt<C;rt++){const Ct=f+rt+W*q,$t=f+rt+W*(q+1),he=f+(rt+1)+W*(q+1),ie=f+(rt+1)+W*q;c.push(Ct,$t,ie),c.push($t,he,ie),B+=6}a.addGroup(d,B,S),d+=B,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=As(i[e]);for(const s in n)t[s]=n[s]}return t}function O0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const B0={clone:As,merge:We};var H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lu extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new L,Ql=new pt,th=new pt;class vn extends Lu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,th),e.subVectors(th,Ql)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,as=1;class G0 extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(os,as,t,e);s.layers=this.layers,this.add(s);const r=new vn(os,as,t,e);r.layers=this.layers,this.add(r);const o=new vn(os,as,t,e);o.layers=this.layers,this.add(o);const a=new vn(os,as,t,e);a.layers=this.layers,this.add(a);const c=new vn(os,as,t,e);c.layers=this.layers,this.add(c);const l=new vn(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uu extends Ve{constructor(t=[],e=Es,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class W0 extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ci});r.uniforms.tEquirect.value=e;const o=new Ze(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Cn),new G0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class qs extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X0={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Y0 extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class q0 extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eh extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cs=new le,nh=new le,qr=[],ih=new Wi,Z0=new le,Bs=new Ze,Hs=new Mr;class j0 extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Z0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),ih.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Hs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),nh.multiplyMatrices(n,cs),Bs.matrixWorld=nh,Bs.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){const c=qr[o];c.instanceId=r,c.object=this,e.push(c)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new q0(new Float32Array(s*this.count),s,this.count,Yc,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fa=new L,$0=new L,K0=new Vt;class wi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fa.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||K0.getNormalMatrix(t),s=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Mr,J0=new pt(.5,.5),Zr=new L;class Kc{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],E=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-M).normalize(),s[1].setComponents(l+o,d+h,p+g,A+M).normalize(),s[2].setComponents(l+a,d+u,p+x,A+E).normalize(),s[3].setComponents(l-a,d-u,p-x,A-E).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,A-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-_).normalize(),e===Ln)s[5].setComponents(l+c,d+f,p+m,A+_).normalize();else if(e===bo)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);const e=J0.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jc extends Ve{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Du extends Ve{constructor(t,e,n=Fi,s,r,o,a=on,c=on,l,h=cr,u=1){if(h!==cr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Iu extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tr extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vs extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function M(){const _=new L,A=new L;let R=0;const C=(e-t)/n;for(let U=0;U<=r;U++){const S=[],b=U/r,w=b*(e-t)+t;for(let I=0;I<=s;I++){const H=I/s,Y=H*c+a,W=Math.sin(Y),z=Math.cos(Y);A.x=w*W,A.y=-b*n+m,A.z=w*z,u.push(A.x,A.y,A.z),_.set(W,C,z).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-b),S.push(g++)}x.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){const b=x[S][U],w=x[S+1][U],I=x[S+1][U+1],H=x[S][U+1];(t>0||S!==0)&&(h.push(b,w,H),R+=3),(e>0||S!==r-1)&&(h.push(w,I,H),R+=3)}l.addGroup(p,R,0),p+=R}function E(_){const A=g,R=new pt,C=new L;let U=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const w=g;for(let I=0;I<=s;I++){const Y=I/s*c+a,W=Math.cos(Y),z=Math.sin(Y);C.x=S*z,C.y=m*b,C.z=S*W,u.push(C.x,C.y,C.z),f.push(0,b,0),R.x=W*.5+.5,R.y=z*.5*b+.5,d.push(R.x,R.y),g++}for(let I=0;I<s;I++){const H=A+I,Y=w+I;_===!0?h.push(Y,Y+1,H):h.push(Y+1,Y,H),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const E=new L,_=new L,A=new L;for(let R=0;R<e.length;R+=3)d(e[R+0],E),d(e[R+1],_),d(e[R+2],A),c(E,_,A,M)}function c(M,E,_,A){const R=A+1,C=[];for(let U=0;U<=R;U++){C[U]=[];const S=M.clone().lerp(_,U/R),b=E.clone().lerp(_,U/R),w=R-U;for(let I=0;I<=w;I++)I===0&&U===R?C[U][I]=S:C[U][I]=S.clone().lerp(b,I/w)}for(let U=0;U<R;U++)for(let S=0;S<2*(R-U)-1;S++){const b=Math.floor(S/2);S%2===0?(f(C[U][b+1]),f(C[U+1][b]),f(C[U][b])):(f(C[U][b+1]),f(C[U+1][b+1]),f(C[U+1][b]))}}function l(M){const E=new L;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(M),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){const M=new L;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const _=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const E=o[M+0],_=o[M+2],A=o[M+4],R=Math.max(E,_,A),C=Math.min(E,_,A);R>.9&&C<.1&&(E<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,E){const _=M*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function g(){const M=new L,E=new L,_=new L,A=new L,R=new pt,C=new pt,U=new pt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),R.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),A.copy(M).add(E).add(_).divideScalar(3);const w=m(A);x(R,b+0,M,w),x(C,b+2,E,w),x(U,b+4,_,w)}}function x(M,E,_,A){A<0&&M.x===1&&(o[E]=M.x-1),_.x===0&&_.z===0&&(o[E]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.details)}}class Qc extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qc(t.radius,t.detail)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new le;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tl extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Q0 extends tl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const jr=new L,da=new el,pa=new el,ma=new el;class tp extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),l=jr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),da.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),pa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ma.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(da.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ep(i,t){const e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function er(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){const e=1-i;return e*e*e*t}function rp(i,t){const e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function nr(i,t,e,n,s){return sp(i,t)+rp(i,e)+op(i,n)+ap(i,s)}class ku extends Nn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cp extends Nn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Nn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lp extends Nn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends Nn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hp extends Nn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sh(a,c.x,l.x,h.x,u.x),sh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var rh=Object.freeze({__proto__:null,ArcCurve:Q0,CatmullRomCurve3:tp,CubicBezierCurve:ku,CubicBezierCurve3:cp,EllipseCurve:tl,LineCurve:Nu,LineCurve3:lp,QuadraticBezierCurve:zu,QuadraticBezierCurve3:hp,SplineCurve:Fu});class up extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new rh[s.type]().fromJSON(s))}return this}}class oh extends up{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new zu(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ku(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Fu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new tl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ou extends oh{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new oh().fromJSON(s))}return this}}function fp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Bu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=xp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ur(r,o,e,a,c,l,0),o}function Bu(i,t,e,n,s){let r;if(s===Rp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ah(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ah(o/n|0,i[o],i[o+1],r);return r&&Rs(r,r.next)&&(dr(r),r=r.next),r}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||_e(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ur(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?pp(i,n,s,r):dp(i)){t.push(c.i,i.i,l.i),dr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=mp(Bi(i),t),ur(i,t,e,n,s,r,2)):o===2&&gp(i,t,e,n,s,r):ur(Bi(i),t,e,n,s,r,1);break}}}function dp(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zs(s,a,r,c,o,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Ac(d,g,t,e,n),M=Ac(x,m,t,e,n);let E=i.prevZ,_=i.nextZ;for(;E&&E.z>=p&&_&&_.z<=M;){if(E.x>=d&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Zs(a,h,c,u,l,f,E.x,E.y)&&_e(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Zs(a,h,c,u,l,f,E.x,E.y)&&_e(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function mp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Rs(n,s)&&Vu(n,e,e.next,s)&&fr(n,s)&&fr(s,n)&&(t.push(n.i,e.i,s.i),dr(e),dr(e.next),e=i=s),e=e.next}while(e!==i);return Bi(e)}function gp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wp(o,a)){let c=Gu(o,a);o=Bi(o,o.next),c=Bi(c,c.next),ur(o,t,e,n,s,r,0),ur(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function xp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Bu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ep(l))}s.sort(_p);for(let r=0;r<s.length;r++)e=vp(s[r],e);return e}function _p(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vp(i,t){const e=Mp(i,t);if(!e)return t;const n=Gu(e,i);return Bi(n,n.next),Bi(e,e.next)}function Mp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Hu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);fr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function yp(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Sp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bp(s)}function bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ep(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Hu(i,t,e,n,s,r,o,a)}function wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tp(i,t)&&(fr(i,t)&&fr(t,i)&&Ap(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Rs(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function Vu(i,t,e,n){const s=Kr(_e(i,t,e)),r=Kr(_e(i,t,n)),o=Kr(_e(e,n,i)),a=Kr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||o===0&&$r(e,i,n)||a===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Kr(i){return i>0?1:i<0?-1:0}function Tp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Ap(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gu(i,t){const e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ah(i,t,e,n){const s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Cp{static triangulate(t,e,n=2){return fp(t,e,n)}}class ir{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ir.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ch(t),lh(n,t);let o=t.length;e.forEach(ch);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,lh(n,e[c]);const a=Cp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ch(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Lo extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class nl extends Sr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nl(t.radius,t.detail)}}class Hi extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let E=0;E<l;E++){const _=E*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const E=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),R=M+1+l*p;d.push(E,_,R),d.push(_,A,R)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class il extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new pt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const M=p+m,E=M,_=M+n+1,A=M+n+2,R=M+1;a.push(E,_,R),a.push(_,A,R)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sl extends ke{constructor(t=new Ou([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;ir.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ir.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=ir.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){const M=x[m],E=M[0]+u,_=M[1]+u,A=M[2]+u;n.push(E,_,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Pp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new sl(n,t.curveSegments)}}function Pp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class rl extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],E=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const R=A/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+_,1-E),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const E=h[p][M+1],_=h[p][M],A=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&d.push(E,_,R),(p!==n-1||c<Math.PI)&&d.push(_,A,R)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ol extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wu extends yr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lp extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Up extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xu extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dp extends Xu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new le,hh=new L,uh=new L;class Ip{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class al extends Lu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class kp extends Ip{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends Xu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zp extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function fh(i,t,e,n){const s=Fp(n);switch(e){case _u:return i*t;case Yc:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case vu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case jc:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case tc:return Math.max(i,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ec:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(i){switch(i){case In:case pu:return{byteLength:1,components:1};case or:case mu:case vr:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Fi:case Gc:case Pn:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);function Yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Op(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,um=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,s1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,o1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,a1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,h1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,x1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:Bp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:Yp,aomap_pars_fragment:qp,batching_pars_vertex:Zp,batching_vertex:jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:cm,common:lm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:_m,envmap_common_pars_fragment:vm,envmap_pars_fragment:Mm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Um,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:Em,fog_fragment:wm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Im,lights_phong_fragment:km,lights_phong_pars_fragment:Nm,lights_physical_fragment:zm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:Ym,map_pars_fragment:qm,map_particle_fragment:Zm,map_particle_pars_fragment:jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:Jm,morphcolor_vertex:Qm,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:Eg,skinbase_vertex:wg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ug,transmission_fragment:Dg,transmission_pars_fragment:Ig,uv_pars_fragment:kg,uv_pars_vertex:Ng,uv_vertex:zg,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Gg,cube_frag:Wg,depth_vert:Xg,depth_frag:Yg,distanceRGBA_vert:qg,distanceRGBA_frag:Zg,equirect_vert:jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Jg,meshbasic_vert:Qg,meshbasic_frag:t1,meshlambert_vert:e1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:o1,meshphong_vert:a1,meshphong_frag:c1,meshphysical_vert:l1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},lt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Rn={basic:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:We([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:We([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:We([lt.points,lt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:We([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:We([lt.common,lt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:We([lt.sprite,lt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:We([lt.common,lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:We([lt.lights,lt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Rn.physical={uniforms:We([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Jr={r:0,b:0,g:0},vi=new bn,v1=new le;function M1(i,t,e,n,s,r,o){const a=new Jt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?e:t).get(_)),_}function x(E){let _=!1;const A=g(E);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Po)?(h===void 0&&(h=new Ze(new Yi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:As(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(_.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(vi)),h.material.toneMapped=ee.getTransfer(A.colorSpace)!==ce,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ze(new Hi(2,2),new fi({name:"BackgroundMaterial",uniforms:As(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ee.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,_){E.getRGB(Jr,Pu(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m,dispose:M}}function y1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,w,I,H,Y){let W=!1;const z=u(H,I,w);r!==z&&(r=z,l(r.object)),W=d(b,H,I,Y),W&&g(b,H,I,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(b,w,I,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,w,I){const H=I.wireframe===!0;let Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let W=Y[w.id];W===void 0&&(W={},Y[w.id]=W);let z=W[H];return z===void 0&&(z=f(c()),W[H]=z),z}function f(b){const w=[],I=[],H=[];for(let Y=0;Y<e;Y++)w[Y]=0,I[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:H,object:b,attributes:{},index:null}}function d(b,w,I,H){const Y=r.attributes,W=w.attributes;let z=0;const j=I.getAttributes();for(const B in j)if(j[B].location>=0){const q=Y[B];let rt=W[B];if(rt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),q===void 0||q.attribute!==rt||rt&&q.data!==rt.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function g(b,w,I,H){const Y={},W=w.attributes;let z=0;const j=I.getAttributes();for(const B in j)if(j[B].location>=0){let q=W[B];q===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(q=b.instanceColor));const rt={};rt.attribute=q,q&&q.data&&(rt.data=q.data),Y[B]=rt,z++}r.attributes=Y,r.attributesNum=z,r.index=H}function x(){const b=r.newAttributes;for(let w=0,I=b.length;w<I;w++)b[w]=0}function m(b){p(b,0)}function p(b,w){const I=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;I[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),Y[b]!==w&&(i.vertexAttribDivisor(b,w),Y[b]=w)}function M(){const b=r.newAttributes,w=r.enabledAttributes;for(let I=0,H=w.length;I<H;I++)w[I]!==b[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function E(b,w,I,H,Y,W,z){z===!0?i.vertexAttribIPointer(b,w,I,Y,W):i.vertexAttribPointer(b,w,I,H,Y,W)}function _(b,w,I,H){x();const Y=H.attributes,W=I.getAttributes(),z=w.defaultAttributeValues;for(const j in W){const B=W[j];if(B.location>=0){let O=Y[j];if(O===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){const q=O.normalized,rt=O.itemSize,Ct=t.get(O);if(Ct===void 0)continue;const $t=Ct.buffer,he=Ct.type,ie=Ct.bytesPerElement,$=he===i.INT||he===i.UNSIGNED_INT||O.gpuType===Gc;if(O.isInterleavedBufferAttribute){const tt=O.data,_t=tt.stride,zt=O.offset;if(tt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<B.locationSize;Rt++)p(B.location+Rt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Rt=0;Rt<B.locationSize;Rt++)m(B.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Rt=0;Rt<B.locationSize;Rt++)E(B.location+Rt,rt/B.locationSize,he,q,_t*ie,(zt+rt/B.locationSize*Rt)*ie,$)}else{if(O.isInstancedBufferAttribute){for(let tt=0;tt<B.locationSize;tt++)p(B.location+tt,O.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let tt=0;tt<B.locationSize;tt++)m(B.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let tt=0;tt<B.locationSize;tt++)E(B.location+tt,rt/B.locationSize,he,q,rt*ie,rt/B.locationSize*tt*ie,$)}}else if(z!==void 0){const q=z[j];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}M()}function A(){U();for(const b in n){const w=n[b];for(const I in w){const H=w[I];for(const Y in H)h(H[Y].object),delete H[Y];delete w[I]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const w=n[b.id];for(const I in w){const H=w[I];for(const Y in H)h(H[Y].object),delete H[Y];delete w[I]}delete n[b.id]}function C(b){for(const w in n){const I=n[w];if(I[b.id]===void 0)continue;const H=I[b.id];for(const Y in H)h(H[Y].object),delete H[Y];delete I[b.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function S1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const U=C===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function E1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new wi,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,E=M*4;let _=p.clippingState||null;c.value=_,_=h(g,f,E,d);for(let A=0;A!==E;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,_=d;E!==x;++E,_+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function w1(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=Es:a===$a&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ja||a===$a)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new W0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ds=4,dh=[.125,.215,.35,.446,.526,.582],Pi=20,xa=new al,ph=new Jt;let _a=null,va=0,Ma=0,ya=!1;const Ti=(1+Math.sqrt(5))/2,ls=1/Ti,mh=[new L(-Ti,ls,0),new L(Ti,ls,0),new L(-ls,0,Ti),new L(ls,0,Ti),new L(0,Ti,-ls),new L(0,Ti,ls),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],T1=new L;class gh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=T1}=r;_a=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_a,va,Ma),this._renderer.xr.enabled=ya,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_a=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:vr,format:yn,colorSpace:Ts,depthBuffer:!1},s=xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A1(r)),this._blurMaterial=R1(r,t,e)}return s}_compileMaterial(t){const e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,s,r){const c=new vn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ph),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Xi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Ze(new Yi,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(ph),p=!0);for(let E=0;E<6;E++){const _=E%3;_===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):_===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const A=this._cubeSize;Qr(s,_*A,E>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Es||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mh[(s-r-1)%mh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ze(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const p=[];let M=0;for(let C=0;C<Pi;++C){const U=C/x,S=Math.exp(-U*U/2);p.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const _=this._sizeLods[s],A=3*_*(s>E-ds?s-E+ds:0),R=4*(this._cubeSize-_);Qr(e,A,R,3*_,2*_),c.setRenderTarget(e),c.render(u,xa)}}function A1(i){const t=[],e=[],n=[];let s=i;const r=i-ds+1+dh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ds?c=dh[o-i+ds-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),E=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let R=0;R<d;R++){const C=R%3*2/3-1,U=R>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(S,x*g*R),E.set(f,m*g*R);const b=[R,R,R,R,R,R];_.set(b,p*g*R)}const A=new ke;A.setAttribute("position",new $e(M,x)),A.setAttribute("uv",new $e(E,m)),A.setAttribute("faceIndex",new $e(_,p)),t.push(A),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xh(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function R1(i,t,e){const n=new Float32Array(Pi),s=new L(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function _h(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function vh(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function C1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ja||c===$a,h=c===Es||c===ws;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new gh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new gh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let E=0,_=M.length;E<_;E+=3){const A=M[E+0],R=M[E+1],C=M[E+2];f.push(A,R,R,C,C,A)}}else if(g!==void 0){const M=g.array;x=g.version;for(let E=0,_=M.length/3-1;E<_;E+=3){const A=E+0,R=E+1,C=E+2;f.push(A,R,R,C,C,A)}}else return;const m=new(bu(f)?Cu:Ru)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function U1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*R*4*u),U=new Eu(C,A,R,u);U.type=Pn,U.needsUpdate=!0;const S=_*4;for(let w=0;w<u;w++){const I=p[w],H=M[w],Y=E[w],W=A*R*4*w;for(let z=0;z<I.count;z++){const j=z*S;g===!0&&(s.fromBufferAttribute(I,z),C[W+j+0]=s.x,C[W+j+1]=s.y,C[W+j+2]=s.z,C[W+j+3]=0),x===!0&&(s.fromBufferAttribute(H,z),C[W+j+4]=s.x,C[W+j+5]=s.y,C[W+j+6]=s.z,C[W+j+7]=0),m===!0&&(s.fromBufferAttribute(Y,z),C[W+j+8]=s.x,C[W+j+9]=s.y,C[W+j+10]=s.z,C[W+j+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new pt(A,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k1(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const qu=new Ve,Mh=new Du(1,1),Zu=new Eu,ju=new A0,$u=new Uu,yh=[],Sh=[],bh=new Float32Array(16),Eh=new Float32Array(9),wh=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yh[s];if(r===void 0&&(r=new Float32Array(s),yh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uo(i,t){let e=Sh[t];e===void 0&&(e=new Int32Array(t),Sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function F1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function O1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function B1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),Pe(e,n)}}function H1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),Pe(e,n)}}function V1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Pe(e,n)}}function G1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function q1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function j1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function K1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=Su,r=Mh):r=qu,e.setTexture2D(t||r,s)}function J1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function Q1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function ex(i){switch(i){case 5126:return N1;case 35664:return z1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return q1;case 36294:return Z1;case 36295:return j1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function dx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qu,r[o])}function _x(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ju,r[o])}function vx(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function Mx(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zu,r[o])}function yx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}class Sx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}}class Ex{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const r=Sa.exec(n),o=Sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Th(e,l===void 0?new Sx(a,i,t):new bx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ex(a),Th(e,u)),e=u}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ah(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tx=37297;let Ax=0;function Rx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rh=new Vt;function Cx(i){ee._getMatrix(Rh,ee.workingColorSpace,i);const t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ch(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(t),a)}else return r}function Px(i,t){const e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lx(i,t){let e;switch(t){case e0:e="Linear";break;case n0:e="Reinhard";break;case i0:e="Cineon";break;case s0:e="ACESFilmic";break;case o0:e="AgX";break;case a0:e="Neutral";break;case r0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const to=new L;function Ux(){ee.getLuminanceCoefficients(to);const i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Ix(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Ph(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(Nx,Fx)}const zx=new Map;function Fx(i,t){let e=Wt[t];if(e===void 0){const n=zx.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}const Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case ws:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case t0:t="ENVMAP_BLENDING_ADD";break}return t}function Xx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Hx(e),l=Vx(e),h=Gx(e),u=Wx(e),f=Xx(e),d=Dx(e),g=Ix(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Wt.tonemapping_pars_fragment:"",e.toneMapping!==li?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Cc(o),o=Ph(o,e),o=Lh(o,e),a=Cc(a),a=Ph(a,e),a=Lh(a,e),o=Uh(o),a=Uh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+m+o,_=M+p+a,A=Ah(s,s.VERTEX_SHADER,E),R=Ah(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(w){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(A)||"",Y=s.getShaderInfoLog(R)||"",W=I.trim(),z=H.trim(),j=Y.trim();let B=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,R);else{const q=Ch(s,A,"vertex"),rt=Ch(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+W+`
`+q+`
`+rt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||j==="")&&(O=!1);O&&(w.diagnostics={runnable:B,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(R),U=new xo(s,x),S=kx(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Tx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}let qx=0;class Zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jx(t),e.set(t,n)),n}}class jx{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}}function $x(i,t,e,n,s,r,o){const a=new Tu,c=new Zx,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,w,I,H){const Y=I.fog,W=H.geometry,z=S.isMeshStandardMaterial?I.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),B=j&&j.mapping===Po?j.image.height:null,O=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rt=q!==void 0?q.length:0;let Ct=0;W.morphAttributes.position!==void 0&&(Ct=1),W.morphAttributes.normal!==void 0&&(Ct=2),W.morphAttributes.color!==void 0&&(Ct=3);let $t,he,ie,$;if(O){const se=Rn[O];$t=se.vertexShader,he=se.fragmentShader}else $t=S.vertexShader,he=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const tt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),zt=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,Kt=!!S.map,ze=!!S.matcap,P=!!j,pe=!!S.aoMap,Bt=!!S.lightMap,It=!!S.bumpMap,yt=!!S.normalMap,me=!!S.displacementMap,St=!!S.emissiveMap,Gt=!!S.metalnessMap,Le=!!S.roughnessMap,Se=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,F=S.iridescence>0,Z=S.sheen>0,Q=S.transmission>0,X=Se&&!!S.anisotropyMap,At=T&&!!S.clearcoatMap,ot=T&&!!S.clearcoatNormalMap,Et=T&&!!S.clearcoatRoughnessMap,wt=F&&!!S.iridescenceMap,it=F&&!!S.iridescenceThicknessMap,ft=Z&&!!S.sheenColorMap,Dt=Z&&!!S.sheenRoughnessMap,Tt=!!S.specularMap,ht=!!S.specularColorMap,Ht=!!S.specularIntensityMap,D=Q&&!!S.transmissionMap,st=Q&&!!S.thicknessMap,at=!!S.gradientMap,mt=!!S.alphaMap,et=S.alphaTest>0,K=!!S.alphaHash,Mt=!!S.extensions;let Ot=li;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const fe={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:he,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&H._colorsTexture!==null,instancing:zt,instancingColor:zt&&H.instanceColor!==null,instancingMorph:zt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ze,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:B,aoMap:pe,lightMap:Bt,bumpMap:It,normalMap:yt,displacementMap:f&&me,emissiveMap:St,normalMapObjectSpace:yt&&S.normalMapType===u0,normalMapTangentSpace:yt&&S.normalMapType===yu,metalnessMap:Gt,roughnessMap:Le,anisotropy:Se,anisotropyMap:X,clearcoat:T,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:v,iridescence:F,iridescenceMap:wt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:Tt,specularColorMap:ht,specularIntensityMap:Ht,transmission:Q,transmissionMap:D,thicknessMap:st,gradientMap:at,opaque:S.transparent===!1&&S.blending===xs&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:K,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:pe&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:It&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:me&&x(S.displacementMap.channel),emissiveMapUv:St&&x(S.emissiveMap.channel),metalnessMapUv:Gt&&x(S.metalnessMap.channel),roughnessMapUv:Le&&x(S.roughnessMap.channel),anisotropyMapUv:X&&x(S.anisotropyMap.channel),clearcoatMapUv:At&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(S.sheenRoughnessMap.channel),specularMapUv:Tt&&x(S.specularMap.channel),specularColorMapUv:ht&&x(S.specularColorMap.channel),specularIntensityMapUv:Ht&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:st&&x(S.thicknessMap.channel),alphaMapUv:mt&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||Se),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(Kt||mt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ce,decodeVideoTextureEmissive:St&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Mt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&S.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)b.push(w),b.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(b,S),E(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function E(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let w;if(b){const I=Rn[b];w=B0.clone(I.uniforms)}else w=S.uniforms;return w}function A(S,b){let w;for(let I=0,H=h.length;I<H;I++){const Y=h[I];if(Y.cacheKey===b){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new Yx(i,b,S,r),h.push(w)),w}function R(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:U}}function Kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(f||Ih),s.length>1&&s.sort(f||Ih)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kh,i.set(n,[o])):s>=r.length?(o=new kh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Jt};break;case"SpotLight":e={position:new L,direction:new L,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function e_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){const t=new t_,e=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new le,o=new le;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,E=0,_=0,A=0,R=0,C=0;l.sort(i_);for(let S=0,b=l.length;S<b;S++){const w=l[S],I=w.color,H=w.intensity,Y=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*H,u+=I.g*H,f+=I.b*H;else if(w.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(w.sh.coefficients[z],H);C++}else if(w.isDirectionalLight){const z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const j=w.shadow,B=e.get(w);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=w.shadow.matrix,M++}n.directional[d]=z,d++}else if(w.isSpotLight){const z=t.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(I).multiplyScalar(H),z.distance=Y,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,n.spot[x]=z;const j=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,j.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[x]=j.matrix,w.castShadow){const B=e.get(w);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=W,_++}x++}else if(w.isRectAreaLight){const z=t.get(w);z.color.copy(I).multiplyScalar(H),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=z,m++}else if(w.isPointLight){const z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const j=w.shadow,B=e.get(w);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=z,g++}else if(w.isHemisphereLight){const z=t.get(w);z.skyColor.copy(w.color).multiplyScalar(H),z.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==A||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=A,U.numLightProbes=C,n.version=n_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const E=l[p];if(E.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(E.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Nh(i){const t=new s_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Nh(i),t.set(s,[a])):r>=o.length?(a=new Nh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c_(i,t,e){let n=new Kc;const s=new pt,r=new pt,o=new ye,a=new Lp({depthPacking:h0}),c=new Up,l={},h=e.maxTextureSize,u={[ui]:je,[je]:ui,[dn]:dn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ci),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=p!==Wn&&this.type===Wn,Y=p===Wn&&this.type!==Wn;for(let W=0,z=R.length;W<z;W++){const j=R[W],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const O=B.getFrameExtents();if(s.multiply(O),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,B.mapSize.y=r.y)),B.map===null||H===!0||Y===!0){const rt=this.type!==Wn?{minFilter:on,magFilter:on}:{};B.map!==null&&B.map.dispose(),B.map=new Oi(s.x,s.y,rt),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const q=B.getViewportCount();for(let rt=0;rt<q;rt++){const Ct=B.getViewport(rt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),I.viewport(o),B.updateMatrices(j,rt),n=B.getFrustum(),_(C,U,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===Wn&&M(B,U),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,w)};function M(R,C){const U=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Oi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,U,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,U,d,x,null)}function E(R,C,U,S){let b=null;const w=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)b=w;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=b.uuid,H=C.uuid;let Y=l[I];Y===void 0&&(Y={},l[I]=Y);let W=Y[H];W===void 0&&(W=b.clone(),Y[H]=W,C.addEventListener("dispose",A)),b=W}if(b.visible=C.visible,b.wireframe=C.wireframe,S===Wn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=U}return b}function _(R,C,U,S,b){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const H=t.update(R),Y=R.material;if(Array.isArray(Y)){const W=H.groups;for(let z=0,j=W.length;z<j;z++){const B=W[z],O=Y[B.materialIndex];if(O&&O.visible){const q=E(R,O,S,b);R.onBeforeShadow(i,R,C,U,H,q,B),i.renderBufferDirect(U,null,H,q,R,B),R.onAfterShadow(i,R,C,U,H,q,B)}}}else if(Y.visible){const W=E(R,Y,S,b);R.onBeforeShadow(i,R,C,U,H,W,null),i.renderBufferDirect(U,null,H,W,R,null),R.onAfterShadow(i,R,C,U,H,W,null)}}const I=R.children;for(let H=0,Y=I.length;H<Y;H++)_(I[H],C,U,S,b)}function A(R){R.target.removeEventListener("dispose",A);for(const U in l){const S=l[U],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const l_={[Va]:Ga,[Wa]:qa,[Xa]:Za,[bs]:Ya,[Ga]:Va,[qa]:Wa,[Za]:Xa,[Ya]:bs};function h_(i,t){function e(){let D=!1;const st=new ye;let at=null;const mt=new ye(0,0,0,0);return{setMask:function(et){at!==et&&!D&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){D=et},setClear:function(et,K,Mt,Ot,fe){fe===!0&&(et*=Ot,K*=Ot,Mt*=Ot),st.set(et,K,Mt,Ot),mt.equals(st)===!1&&(i.clearColor(et,K,Mt,Ot),mt.copy(st))},reset:function(){D=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,at=null,mt=null,et=null;return{setReversed:function(K){if(st!==K){const Mt=t.get("EXT_clip_control");K?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),st=K;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(K){K?tt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(K){at!==K&&!D&&(i.depthMask(K),at=K)},setFunc:function(K){if(st&&(K=l_[K]),mt!==K){switch(K){case Va:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=K}},setLocked:function(K){D=K},setClear:function(K){et!==K&&(st&&(K=1-K),i.clearDepth(K),et=K)},reset:function(){D=!1,at=null,mt=null,et=null,st=!1}}}function s(){let D=!1,st=null,at=null,mt=null,et=null,K=null,Mt=null,Ot=null,fe=null;return{setTest:function(se){D||(se?tt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(se){st!==se&&!D&&(i.stencilMask(se),st=se)},setFunc:function(se,zn,wn){(at!==se||mt!==zn||et!==wn)&&(i.stencilFunc(se,zn,wn),at=se,mt=zn,et=wn)},setOp:function(se,zn,wn){(K!==se||Mt!==zn||Ot!==wn)&&(i.stencilOp(se,zn,wn),K=se,Mt=zn,Ot=wn)},setLocked:function(se){D=se},setClear:function(se){fe!==se&&(i.clearStencil(se),fe=se)},reset:function(){D=!1,st=null,at=null,mt=null,et=null,K=null,Mt=null,Ot=null,fe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,E=null,_=null,A=null,R=null,C=new Jt(0,0,0),U=0,S=!1,b=null,w=null,I=null,H=null,Y=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=j>=2);let O=null,q={};const rt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),$t=new ye().fromArray(rt),he=new ye().fromArray(Ct);function ie(D,st,at,mt){const et=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<at;Mt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return K}const $={};$[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(bs),It(!1),yt(Ll),tt(i.CULL_FACE),pe(ci);function tt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function zt(D,st){return u[D]!==st?(i.bindFramebuffer(D,st),u[D]=st,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Rt(D,st){let at=d,mt=!1;if(D){at=f.get(st),at===void 0&&(at=[],f.set(st,at));const et=D.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Mt=et.length;K<Mt;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=et.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Kt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const ze={[Ci]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};ze[Fd]=i.MIN,ze[Od]=i.MAX;const P={[Bd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(D,st,at,mt,et,K,Mt,Ot,fe,se){if(D===ci){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),D!==kd){if(D!==m||se!==S){if((p!==Ci||_!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,_=Ci),se)switch(D){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,E=null,A=null,R=null,C.set(0,0,0),U=0,m=D,S=se}return}et=et||st,K=K||at,Mt=Mt||mt,(st!==p||et!==_)&&(i.blendEquationSeparate(ze[st],ze[et]),p=st,_=et),(at!==M||mt!==E||K!==A||Mt!==R)&&(i.blendFuncSeparate(P[at],P[mt],P[K],P[Mt]),M=at,E=mt,A=K,R=Mt),(Ot.equals(C)===!1||fe!==U)&&(i.blendColor(Ot.r,Ot.g,Ot.b,fe),C.copy(Ot),U=fe),m=D,S=!1}function Bt(D,st){D.side===dn?_t(i.CULL_FACE):tt(i.CULL_FACE);let at=D.side===je;st&&(at=!at),It(at),D.blending===xs&&D.transparent===!1?pe(ci):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const mt=D.stencilWrite;a.setTest(mt),mt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function yt(D){D!==Ud?(tt(i.CULL_FACE),D!==w&&(D===Ll?i.cullFace(i.BACK):D===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),w=D}function me(D){D!==I&&(z&&i.lineWidth(D),I=D)}function St(D,st,at){D?(tt(i.POLYGON_OFFSET_FILL),(H!==st||Y!==at)&&(i.polygonOffset(st,at),H=st,Y=at)):_t(i.POLYGON_OFFSET_FILL)}function Gt(D){D?tt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Le(D){D===void 0&&(D=i.TEXTURE0+W-1),O!==D&&(i.activeTexture(D),O=D)}function Se(D,st,at){at===void 0&&(O===null?at=i.TEXTURE0+W-1:at=O);let mt=q[at];mt===void 0&&(mt={type:void 0,texture:void 0},q[at]=mt),(mt.type!==D||mt.texture!==st)&&(O!==at&&(i.activeTexture(at),O=at),i.bindTexture(D,st||$[D]),mt.type=D,mt.texture=st)}function T(){const D=q[O];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(D){$t.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$t.copy(D))}function Dt(D){he.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function Tt(D,st){let at=l.get(st);at===void 0&&(at=new WeakMap,l.set(st,at));let mt=at.get(D);mt===void 0&&(mt=i.getUniformBlockIndex(st,D.name),at.set(D,mt))}function ht(D,st){const mt=l.get(st).get(D);c.get(st)!==mt&&(i.uniformBlockBinding(st,mt,D.__bindingPointIndex),c.set(st,mt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,E=null,_=null,A=null,R=null,C=new Jt(0,0,0),U=0,S=!1,b=null,w=null,I=null,H=null,Y=null,$t.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:_t,bindFramebuffer:zt,drawBuffers:Rt,useProgram:Kt,setBlending:pe,setMaterial:Bt,setFlipSided:It,setCullFace:yt,setLineWidth:me,setPolygonOffset:St,setScissorTest:Gt,activeTexture:Le,bindTexture:Se,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:wt,texImage3D:it,updateUBOMapping:Tt,uniformBlockBinding:ht,texStorage2D:ot,texStorage3D:Et,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:ft,viewport:Dt,reset:Ht}}function u_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):Eo("canvas")}function x(T,v,F){let Z=1;const Q=Se(T);if((Q.width>F||Q.height>F)&&(Z=F/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(Z*Q.width),At=Math.floor(Z*Q.height);u===void 0&&(u=g(X,At));const ot=v?g(X,At):u;return ot.width=X,ot.height=At,ot.getContext("2d").drawImage(T,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+At+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,F,Z,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=v;if(v===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),v===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){const At=Q?So:ee.getTransfer(Z);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=At===ce?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(T,v){let F;return T?v===null||v===Fi||v===ar?F=i.DEPTH24_STENCIL8:v===Pn?F=i.DEPTH32F_STENCIL8:v===or&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fi||v===ar?F=i.DEPTH_COMPONENT24:v===Pn?F=i.DEPTH_COMPONENT32F:v===or&&(F=i.DEPTH_COMPONENT16),F}function A(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Cn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){const v=T.target;v.removeEventListener("dispose",R),U(v),v.isVideoTexture&&h.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),b(v)}function U(T){const v=n.get(T);if(v.__webglInit===void 0)return;const F=T.source,Z=f.get(F);if(Z){const Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(Z).length===0&&f.delete(F)}n.remove(T)}function S(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const F=T.source,Z=f.get(F);delete Z[v.__cacheKey],o.memory.textures--}function b(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=T.textures;for(let Z=0,Q=F.length;Z<Q;Z++){const X=n.get(F[Z]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(F[Z])}n.remove(T)}let w=0;function I(){w=0}function H(){const T=w;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),w+=1,T}function Y(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function W(T,v){const F=n.get(T);if(T.isVideoTexture&&Gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,T,v);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function z(T,v){const F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){$(F,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function j(T,v){const F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){$(F,T,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function B(T,v){const F=n.get(T);if(T.version>0&&F.__version!==T.version){tt(F,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const O={[rr]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},q={[on]:i.NEAREST,[c0]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},rt={[f0]:i.NEVER,[_0]:i.ALWAYS,[d0]:i.LESS,[Su]:i.LEQUAL,[p0]:i.EQUAL,[x0]:i.GEQUAL,[m0]:i.GREATER,[g0]:i.NOTEQUAL};function Ct(T,v){if(v.type===Pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Cn||v.magFilter===Vo||v.magFilter===Pr||v.magFilter===Di||v.minFilter===Cn||v.minFilter===Vo||v.minFilter===Pr||v.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,O[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,O[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,O[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,q[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,q[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===on||v.minFilter!==Pr&&v.minFilter!==Di||v.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $t(T,v){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));const Z=v.source;let Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));const X=Y(v);if(X!==T.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[X].usedTimes++;const At=Q[T.__cacheKey];At!==void 0&&(Q[T.__cacheKey].usedTimes--,At.usedTimes===0&&S(v)),T.__cacheKey=X,T.__webglTexture=Q[X].texture}return F}function he(T,v,F){return Math.floor(Math.floor(T/F)/v)}function ie(T,v,F,Z){const X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,Z,v.data);else{X.sort((it,ft)=>it.start-ft.start);let At=0;for(let it=1;it<X.length;it++){const ft=X[At],Dt=X[it],Tt=ft.start+ft.count,ht=he(Dt.start,v.width,4),Ht=he(ft.start,v.width,4);Dt.start<=Tt+1&&ht===Ht&&he(Dt.start+Dt.count-1,v.width,4)===ht?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++At,X[At]=Dt)}X.length=At+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let it=0,ft=X.length;it<ft;it++){const Dt=X[it],Tt=Math.floor(Dt.start/4),ht=Math.ceil(Dt.count/4),Ht=Tt%v.width,D=Math.floor(Tt/v.width),st=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Ht,D,st,at,F,Z,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function $(T,v,F){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=$t(T,v),X=v.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+F);const At=n.get(X);if(X.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);const ot=ee.getPrimaries(ee.workingColorSpace),Et=v.colorSpace===ni?null:ee.getPrimaries(v.colorSpace),wt=v.colorSpace===ni||ot===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let it=x(v.image,!1,s.maxTextureSize);it=Le(v,it);const ft=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type);let Tt=E(v.internalFormat,ft,Dt,v.colorSpace,v.isVideoTexture);Ct(Z,v);let ht;const Ht=v.mipmaps,D=v.isVideoTexture!==!0,st=At.__version===void 0||Q===!0,at=X.dataReady,mt=A(v,it);if(v.isDepthTexture)Tt=_(v.format===lr,v.type),st&&(D?e.texStorage2D(i.TEXTURE_2D,1,Tt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Tt,it.width,it.height,0,ft,Dt,null));else if(v.isDataTexture)if(Ht.length>0){D&&st&&e.texStorage2D(i.TEXTURE_2D,mt,Tt,Ht[0].width,Ht[0].height);for(let et=0,K=Ht.length;et<K;et++)ht=Ht[et],D?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,et,Tt,ht.width,ht.height,0,ft,Dt,ht.data);v.generateMipmaps=!1}else D?(st&&e.texStorage2D(i.TEXTURE_2D,mt,Tt,it.width,it.height),at&&ie(v,it,ft,Dt)):e.texImage2D(i.TEXTURE_2D,0,Tt,it.width,it.height,0,ft,Dt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Tt,Ht[0].width,Ht[0].height,it.depth);for(let et=0,K=Ht.length;et<K;et++)if(ht=Ht[et],v.format!==yn)if(ft!==null)if(D){if(at)if(v.layerUpdates.size>0){const Mt=fh(ht.width,ht.height,v.format,v.type);for(const Ot of v.layerUpdates){const fe=ht.data.subarray(Ot*Mt/ht.data.BYTES_PER_ELEMENT,(Ot+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ot,ht.width,ht.height,1,ft,fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Tt,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,Dt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Tt,ht.width,ht.height,it.depth,0,ft,Dt,ht.data)}else{D&&st&&e.texStorage2D(i.TEXTURE_2D,mt,Tt,Ht[0].width,Ht[0].height);for(let et=0,K=Ht.length;et<K;et++)ht=Ht[et],v.format!==yn?ft!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Tt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,et,Tt,ht.width,ht.height,0,ft,Dt,ht.data)}else if(v.isDataArrayTexture)if(D){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Tt,it.width,it.height,it.depth),at)if(v.layerUpdates.size>0){const et=fh(it.width,it.height,v.format,v.type);for(const K of v.layerUpdates){const Mt=it.data.subarray(K*et/it.data.BYTES_PER_ELEMENT,(K+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ft,Dt,Mt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(v.isData3DTexture)D?(st&&e.texStorage3D(i.TEXTURE_3D,mt,Tt,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(v.isFramebufferTexture){if(st)if(D)e.texStorage2D(i.TEXTURE_2D,mt,Tt,it.width,it.height);else{let et=it.width,K=it.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Tt,et,K,0,ft,Dt,null),et>>=1,K>>=1}}else if(Ht.length>0){if(D&&st){const et=Se(Ht[0]);e.texStorage2D(i.TEXTURE_2D,mt,Tt,et.width,et.height)}for(let et=0,K=Ht.length;et<K;et++)ht=Ht[et],D?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft,Dt,ht):e.texImage2D(i.TEXTURE_2D,et,Tt,ft,Dt,ht);v.generateMipmaps=!1}else if(D){if(st){const et=Se(it);e.texStorage2D(i.TEXTURE_2D,mt,Tt,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Dt,it)}else e.texImage2D(i.TEXTURE_2D,0,Tt,ft,Dt,it);m(v)&&p(Z),At.__version=X.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,F){if(v.image.length!==6)return;const Z=$t(T,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const X=n.get(Q);if(Q.version!==X.__version||Z===!0){e.activeTexture(i.TEXTURE0+F);const At=ee.getPrimaries(ee.workingColorSpace),ot=v.colorSpace===ni?null:ee.getPrimaries(v.colorSpace),Et=v.colorSpace===ni||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const wt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!wt&&!it?ft[K]=x(v.image[K],!0,s.maxCubemapSize):ft[K]=it?v.image[K].image:v.image[K],ft[K]=Le(v,ft[K]);const Dt=ft[0],Tt=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),Ht=E(v.internalFormat,Tt,ht,v.colorSpace),D=v.isVideoTexture!==!0,st=X.__version===void 0||Z===!0,at=Q.dataReady;let mt=A(v,Dt);Ct(i.TEXTURE_CUBE_MAP,v);let et;if(wt){D&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,Dt.width,Dt.height);for(let K=0;K<6;K++){et=ft[K].mipmaps;for(let Mt=0;Mt<et.length;Mt++){const Ot=et[Mt];v.format!==yn?Tt!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ot.width,Ot.height,Tt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ot.width,Ot.height,Tt,ht,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Ht,Ot.width,Ot.height,0,Tt,ht,Ot.data)}}}else{if(et=v.mipmaps,D&&st){et.length>0&&mt++;const K=Se(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(it){D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Tt,ht,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,ft[K].width,ft[K].height,0,Tt,ht,ft[K].data);for(let Mt=0;Mt<et.length;Mt++){const fe=et[Mt].image[K].image;D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,fe.width,fe.height,Tt,ht,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Ht,fe.width,fe.height,0,Tt,ht,fe.data)}}else{D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt,ht,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,Tt,ht,ft[K]);for(let Mt=0;Mt<et.length;Mt++){const Ot=et[Mt];D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,Tt,ht,Ot.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Ht,Tt,ht,Ot.image[K])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function _t(T,v,F,Z,Q,X){const At=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),Et=E(F.internalFormat,At,ot,F.colorSpace),wt=n.get(v),it=n.get(F);if(it.__renderTarget=v,!wt.__hasExternalTextures){const ft=Math.max(1,v.width>>X),Dt=Math.max(1,v.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,Et,ft,Dt,v.depth,0,At,ot,null):e.texImage2D(Q,X,Et,ft,Dt,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,it.__webglTexture,0,me(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,it.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(T,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,X=_(v.stencilBuffer,Q),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=me(v);St(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{const Z=v.textures;for(let Q=0;Q<Z.length;Q++){const X=Z[Q],At=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),Et=E(X.internalFormat,At,ot,X.colorSpace),wt=me(v);F&&St(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Et,v.width,v.height):St(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Et,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const Q=Z.__webglTexture,X=me(v);if(v.depthTexture.format===cr)St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(v.depthTexture.format===lr)St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Kt(T){const v=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const Z=T.texture.mipmaps;Z&&Z.length>0?Rt(v.__webglFramebuffer[0],T):Rt(v.__webglFramebuffer,T)}else if(F){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),zt(v.__webglDepthbuffer[Z],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{const Z=T.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),zt(v.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(T,v,F){const Z=n.get(T);v!==void 0&&_t(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Kt(T)}function P(T){const v=T.texture,F=n.get(T),Z=n.get(v);T.addEventListener("dispose",C);const Q=T.textures,X=T.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let Et=0;Et<v.mipmaps.length;Et++)F.__webglFramebuffer[ot][Et]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,Et=Q.length;ot<Et;ot++){const wt=n.get(Q[ot]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&St(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const Et=Q[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);const wt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),ft=E(Et.internalFormat,wt,it,Et.colorSpace,T.isXRRenderTarget===!0),Dt=me(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,v);for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)_t(F.__webglFramebuffer[ot][Et],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else _t(F.__webglFramebuffer[ot],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,Et=Q.length;ot<Et;ot++){const wt=Q[ot],it=n.get(wt);let ft=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ft=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),Ct(ft,wt),_t(F.__webglFramebuffer,T,wt,i.COLOR_ATTACHMENT0+ot,ft,0),m(wt)&&p(ft)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Ct(ot,v),v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)_t(F.__webglFramebuffer[Et],T,v,i.COLOR_ATTACHMENT0,ot,Et);else _t(F.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ot,0);m(v)&&p(ot),e.unbindTexture()}T.depthBuffer&&Kt(T)}function pe(T){const v=T.textures;for(let F=0,Z=v.length;F<Z;F++){const Q=v[F];if(m(Q)){const X=M(T),At=n.get(Q).__webglTexture;e.bindTexture(X,At),p(X),e.unbindTexture()}}}const Bt=[],It=[];function yt(T){if(T.samples>0){if(St(T)===!1){const v=T.textures,F=T.width,Z=T.height;let Q=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),ot=v.length>1;if(ot)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Et=T.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);const it=n.get(v[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,Q,i.NEAREST),c===!0&&(Bt.length=0,It.length=0,Bt.push(i.COLOR_ATTACHMENT0+wt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Bt.push(X),It.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);const it=n.get(v[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function me(T){return Math.min(s.maxSamples,T.samples)}function St(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Gt(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Le(T,v){const F=T.colorSpace,Z=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Ts&&F!==ni&&(ee.getTransfer(F)===ce?(Z!==yn||Q!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function Se(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=ze,this.setupRenderTarget=P,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St}function f_(i,t){function e(n,s=ni){let r;const o=ee.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===vu)return i.RGB;if(n===yn)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Qa||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===bc||n===Ec||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class m_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fi({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g_ extends Ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new m_,p={},M=e.getContextAttributes();let E=null,_=null;const A=[],R=[],C=new pt;let U=null;const S=new vn;S.viewport=new ye;const b=new vn;b.viewport=new ye;const w=[S,b],I=new zp;let H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=A[$];return tt===void 0&&(tt=new ua,A[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=A[$];return tt===void 0&&(tt=new ua,A[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=A[$];return tt===void 0&&(tt=new ua,A[$]=tt),tt.getHandSpace()};function W($){const tt=R.indexOf($.inputSource);if(tt===-1)return;const _t=A[tt];_t!==void 0&&(_t.update($.inputSource,$.frame,l||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){const tt=R[$];tt!==null&&(R[$]=null,A[$].disconnect(tt))}H=null,Y=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(E),d=null,f=null,u=null,s=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,zt=null,Rt=null;M.depth&&(Rt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?lr:cr,zt=M.stencil?ar:Fi);const Kt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Oi(f.textureWidth,f.textureHeight,{format:yn,type:In,depthTexture:new Du(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Oi(d.framebufferWidth,d.framebufferHeight,{format:yn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let tt=0;tt<$.removed.length;tt++){const _t=$.removed[tt],zt=R.indexOf(_t);zt>=0&&(R[zt]=null,A[zt].disconnect(_t))}for(let tt=0;tt<$.added.length;tt++){const _t=$.added[tt];let zt=R.indexOf(_t);if(zt===-1){for(let Kt=0;Kt<A.length;Kt++)if(Kt>=R.length){R.push(_t),zt=Kt;break}else if(R[Kt]===null){R[Kt]=_t,zt=Kt;break}if(zt===-1)break}const Rt=A[zt];Rt&&Rt.connect(_t)}}const B=new L,O=new L;function q($,tt,_t){B.setFromMatrixPosition(tt.matrixWorld),O.setFromMatrixPosition(_t.matrixWorld);const zt=B.distanceTo(O),Rt=tt.projectionMatrix.elements,Kt=_t.projectionMatrix.elements,ze=Rt[14]/(Rt[10]-1),P=Rt[14]/(Rt[10]+1),pe=(Rt[9]+1)/Rt[5],Bt=(Rt[9]-1)/Rt[5],It=(Rt[8]-1)/Rt[0],yt=(Kt[8]+1)/Kt[0],me=ze*It,St=ze*yt,Gt=zt/(-It+yt),Le=Gt*-It;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Le),$.translateZ(Gt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Se=ze+Gt,T=P+Gt,v=me-Le,F=St+(zt-Le),Z=pe*P/T*Se,Q=Bt*P/T*Se;$.projectionMatrix.makePerspective(v,F,Z,Q,Se,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function rt($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,_t=$.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),I.near=b.near=S.near=tt,I.far=b.far=S.far=_t,(H!==I.near||Y!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,Y=I.far),I.layers.mask=$.layers.mask|6,S.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const zt=$.parent,Rt=I.cameras;rt(I,zt);for(let Kt=0;Kt<Rt.length;Kt++)rt(Rt[Kt],zt);Rt.length===2?q(I,S,b):I.projectionMatrix.copy(S.projectionMatrix),Ct($,I,zt)};function Ct($,tt,_t){_t===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let $t=null;function he($,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let zt=!1;_t.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let P=0;P<_t.length;P++){const pe=_t[P];let Bt=null;if(d!==null)Bt=d.getViewport(pe);else{const yt=u.getViewSubImage(f,pe);Bt=yt.viewport,P===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let It=w[P];It===void 0&&(It=new vn,It.layers.enable(P),It.viewport=new ye,w[P]=It),It.matrix.fromArray(pe.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(pe.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),P===0&&(I.matrix.copy(It.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(It)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const P=u.getDepthInformation(_t[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<_t.length;P++){const pe=_t[P].camera;if(pe){let Bt=p[pe];Bt||(Bt=new Iu,p[pe]=Bt);const It=u.getCameraImage(pe);Bt.sourceTexture=It}}}}for(let _t=0;_t<A.length;_t++){const zt=R[_t],Rt=A[_t];zt!==null&&Rt!==void 0&&Rt.update(zt,tt,l||o)}$t&&$t($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const ie=new Yu;ie.setAnimationLoop(he),this.setAnimationLoop=function($){$t=$},this.dispose=function(){}}}const Mi=new bn,x_=new le;function __(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),E=M.envMap,_=M.envMapRotation;E&&(m.envMap.value=E,Mi.copy(_),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Mi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){const _=E.program;n.uniformBlockBinding(M,_)}function l(M,E){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(M,A);const R=t.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function h(M){const E=u();M.__bindingPointIndex=E;const _=i.createBuffer(),A=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const E=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,C=_.length;R<C;R++){const U=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,b=U.length;S<b;S++){const w=U[S];if(d(w,R,S,A)===!0){const I=w.__offset,H=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let W=0;W<H.length;W++){const z=H[W],j=x(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+Y,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,Y),Y+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,_,A){const R=M.value,C=E+"_"+_;if(A[C]===void 0)return typeof R=="number"||typeof R=="boolean"?A[C]=R:A[C]=R.clone(),!0;{const U=A[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return A[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(M){const E=M.uniforms;let _=0;const A=16;for(let C=0,U=E.length;C<U;C++){const S=Array.isArray(E[C])?E[C]:[E[C]];for(let b=0,w=S.length;b<w;b++){const I=S[b],H=Array.isArray(I.value)?I.value:[I.value];for(let Y=0,W=H.length;Y<W;Y++){const z=H[Y],j=x(z),B=_%A,O=B%j.boundary,q=B+O;_+=O,q!==0&&A-q<j.storage&&(_+=A-q),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=j.storage}}}const R=_%A;return R>0&&(_+=A-R),M.__size=_,M.__cache={},this}function x(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const _=o.indexOf(E.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class M_{constructor(t={}){const{canvas:e=M0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=sn;let R=0,C=0,U=null,S=-1,b=null;const w=new ye,I=new ye;let H=null;const Y=new Jt(0);let W=0,z=e.width,j=e.height,B=1,O=null,q=null;const rt=new ye(0,0,z,j),Ct=new ye(0,0,z,j);let $t=!1;const he=new Kc;let ie=!1,$=!1;const tt=new le,_t=new L,zt=new ye,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ze(){return U===null?B:1}let P=n;function pe(y,k){return e.getContext(y,k)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){const k="webgl2";if(P=pe(k,y),P===null)throw pe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Bt,It,yt,me,St,Gt,Le,Se,T,v,F,Z,Q,X,At,ot,Et,wt,it,ft,Dt,Tt,ht,Ht;function D(){Bt=new P1(P),Bt.init(),Tt=new f_(P,Bt),It=new b1(P,Bt,t,Tt),yt=new h_(P,Bt),It.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),me=new D1(P),St=new Kx,Gt=new u_(P,Bt,yt,St,It,Tt,me),Le=new w1(_),Se=new C1(_),T=new Op(P),ht=new y1(P,T),v=new L1(P,T,me,ht),F=new k1(P,v,T,me),it=new I1(P,It,Gt),ot=new E1(St),Z=new $x(_,Le,Se,Bt,It,ht,ot),Q=new __(_,St),X=new Qx,At=new r_(Bt),wt=new M1(_,Le,Se,yt,F,d,c),Et=new c_(_,F,It),Ht=new v_(P,me,It,yt),ft=new S1(P,Bt,me),Dt=new U1(P,Bt,me),me.programs=Z.programs,_.capabilities=It,_.extensions=Bt,_.properties=St,_.renderLists=X,_.shadowMap=Et,_.state=yt,_.info=me}D();const st=new g_(_,P);this.xr=st,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Bt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Bt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y!==void 0&&(B=y,this.setSize(z,j,!1))},this.getSize=function(y){return y.set(z,j)},this.setSize=function(y,k,V=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=y,j=k,e.width=Math.floor(y*B),e.height=Math.floor(k*B),V===!0&&(e.style.width=y+"px",e.style.height=k+"px"),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(z*B,j*B).floor()},this.setDrawingBufferSize=function(y,k,V){z=y,j=k,B=V,e.width=Math.floor(y*V),e.height=Math.floor(k*V),this.setViewport(0,0,y,k)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(rt)},this.setViewport=function(y,k,V,G){y.isVector4?rt.set(y.x,y.y,y.z,y.w):rt.set(y,k,V,G),yt.viewport(w.copy(rt).multiplyScalar(B).round())},this.getScissor=function(y){return y.copy(Ct)},this.setScissor=function(y,k,V,G){y.isVector4?Ct.set(y.x,y.y,y.z,y.w):Ct.set(y,k,V,G),yt.scissor(I.copy(Ct).multiplyScalar(B).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(y){yt.setScissorTest($t=y)},this.setOpaqueSort=function(y){O=y},this.setTransparentSort=function(y){q=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,V=!0){let G=0;if(y){let N=!1;if(U!==null){const nt=U.texture.format;N=nt===jc||nt===Zc||nt===qc}if(N){const nt=U.texture.type,ut=nt===In||nt===Fi||nt===or||nt===ar||nt===Wc||nt===Xc,vt=wt.getClearColor(),dt=wt.getClearAlpha(),Ut=vt.r,kt=vt.g,Pt=vt.b;ut?(g[0]=Ut,g[1]=kt,g[2]=Pt,g[3]=dt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ut,x[1]=kt,x[2]=Pt,x[3]=dt,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}k&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),wt.dispose(),X.dispose(),At.dispose(),St.dispose(),Le.dispose(),Se.dispose(),F.dispose(),ht.dispose(),Ht.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",wn),st.removeEventListener("sessionend",xl),di.stop()};function at(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const y=me.autoReset,k=Et.enabled,V=Et.autoUpdate,G=Et.needsUpdate,N=Et.type;D(),me.autoReset=y,Et.enabled=k,Et.autoUpdate=V,Et.needsUpdate=G,Et.type=N}function et(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function K(y){const k=y.target;k.removeEventListener("dispose",K),Mt(k)}function Mt(y){Ot(y),St.remove(y)}function Ot(y){const k=St.get(y).programs;k!==void 0&&(k.forEach(function(V){Z.releaseProgram(V)}),y.isShaderMaterial&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,V,G,N,nt){k===null&&(k=Rt);const ut=N.isMesh&&N.matrixWorld.determinant()<0,vt=wf(y,k,V,G,N);yt.setMaterial(G,ut);let dt=V.index,Ut=1;if(G.wireframe===!0){if(dt=v.getWireframeAttribute(V),dt===void 0)return;Ut=2}const kt=V.drawRange,Pt=V.attributes.position;let Zt=kt.start*Ut,ae=(kt.start+kt.count)*Ut;nt!==null&&(Zt=Math.max(Zt,nt.start*Ut),ae=Math.min(ae,(nt.start+nt.count)*Ut)),dt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,dt.count)):Pt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,Pt.count));const ve=ae-Zt;if(ve<0||ve===1/0)return;ht.setup(N,G,vt,V,dt);let de,ue=ft;if(dt!==null&&(de=T.get(dt),ue=Dt,ue.setIndex(de)),N.isMesh)G.wireframe===!0?(yt.setLineWidth(G.wireframeLinewidth*ze()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if(N.isLine){let Lt=G.linewidth;Lt===void 0&&(Lt=1),yt.setLineWidth(Lt*ze()),N.isLineSegments?ue.setMode(P.LINES):N.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else N.isPoints?ue.setMode(P.POINTS):N.isSprite&&ue.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ue.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Lt=N._multiDrawStarts,ge=N._multiDrawCounts,te=N._multiDrawCount,Je=dt?T.get(dt).bytesPerElement:1,qi=St.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<te;Qe++)qi.setValue(P,"_gl_DrawID",Qe),ue.render(Lt[Qe]/Je,ge[Qe])}else if(N.isInstancedMesh)ue.renderInstances(Zt,ve,N.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ge=Math.min(V.instanceCount,Lt);ue.renderInstances(Zt,ve,ge)}else ue.render(Zt,ve)};function fe(y,k,V){y.transparent===!0&&y.side===dn&&y.forceSinglePass===!1?(y.side=je,y.needsUpdate=!0,Ar(y,k,V),y.side=ui,y.needsUpdate=!0,Ar(y,k,V),y.side=dn):Ar(y,k,V)}this.compile=function(y,k,V=null){V===null&&(V=y),p=At.get(V),p.init(k),E.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==V&&y.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const vt=nt[ut];fe(vt,V,N),G.add(vt)}else fe(nt,V,N),G.add(nt)}),p=E.pop(),G},this.compileAsync=function(y,k,V=null){const G=this.compile(y,k,V);return new Promise(N=>{function nt(){if(G.forEach(function(ut){St.get(ut).currentProgram.isReady()&&G.delete(ut)}),G.size===0){N(y);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let se=null;function zn(y){se&&se(y)}function wn(){di.stop()}function xl(){di.start()}const di=new Yu;di.setAnimationLoop(zn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(y){se=y,st.setAnimationLoop(y),y===null?di.stop():di.start()},st.addEventListener("sessionstart",wn),st.addEventListener("sessionend",xl),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,k,U),p=At.get(y,E.length),p.init(k),E.push(p),tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),he.setFromProjectionMatrix(tt,Ln,k.reversedDepth),$=this.localClippingEnabled,ie=ot.init(this.clippingPlanes,$),m=X.get(y,M.length),m.init(),M.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&zo(nt,k,-1/0,_.sortObjects)}zo(y,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,q),Kt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Kt&&wt.addToRenderList(m,y),this.info.render.frame++,ie===!0&&ot.beginShadows();const V=p.state.shadowsArray;Et.render(V,y,k),ie===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(p.setupLights(),k.isArrayCamera){const nt=k.cameras;if(N.length>0)for(let ut=0,vt=nt.length;ut<vt;ut++){const dt=nt[ut];vl(G,N,y,dt)}Kt&&wt.render(y);for(let ut=0,vt=nt.length;ut<vt;ut++){const dt=nt[ut];_l(m,y,dt,dt.viewport)}}else N.length>0&&vl(G,N,y,k),Kt&&wt.render(y),_l(m,y,k);U!==null&&C===0&&(Gt.updateMultisampleRenderTarget(U),Gt.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(_,y,k),ht.resetDefaultState(),S=-1,b=null,E.pop(),E.length>0?(p=E[E.length-1],ie===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function zo(y,k,V,G){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||he.intersectsSprite(y)){G&&zt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(tt);const ut=F.update(y),vt=y.material;vt.visible&&m.push(y,ut,vt,V,zt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||he.intersectsObject(y))){const ut=F.update(y),vt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),zt.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),zt.copy(ut.boundingSphere.center)),zt.applyMatrix4(y.matrixWorld).applyMatrix4(tt)),Array.isArray(vt)){const dt=ut.groups;for(let Ut=0,kt=dt.length;Ut<kt;Ut++){const Pt=dt[Ut],Zt=vt[Pt.materialIndex];Zt&&Zt.visible&&m.push(y,ut,Zt,V,zt.z,Pt)}}else vt.visible&&m.push(y,ut,vt,V,zt.z,null)}}const nt=y.children;for(let ut=0,vt=nt.length;ut<vt;ut++)zo(nt[ut],k,V,G)}function _l(y,k,V,G){const N=y.opaque,nt=y.transmissive,ut=y.transparent;p.setupLightsView(V),ie===!0&&ot.setGlobalState(_.clippingPlanes,V),G&&yt.viewport(w.copy(G)),N.length>0&&Tr(N,k,V),nt.length>0&&Tr(nt,k,V),ut.length>0&&Tr(ut,k,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function vl(y,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Oi(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?vr:In,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const nt=p.state.transmissionRenderTarget[G.id],ut=G.viewport||w;nt.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);const vt=_.getRenderTarget(),dt=_.getActiveCubeFace(),Ut=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(Y),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&wt.render(V);const kt=_.toneMapping;_.toneMapping=li;const Pt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ie===!0&&ot.setGlobalState(_.clippingPlanes,G),Tr(y,V,G),Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ae=0,ve=k.length;ae<ve;ae++){const de=k[ae],ue=de.object,Lt=de.geometry,ge=de.material,te=de.group;if(ge.side===dn&&ue.layers.test(G.layers)){const Je=ge.side;ge.side=je,ge.needsUpdate=!0,Ml(ue,V,G,Lt,ge,te),ge.side=Je,ge.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt))}_.setRenderTarget(vt,dt,Ut),_.setClearColor(Y,W),Pt!==void 0&&(G.viewport=Pt),_.toneMapping=kt}function Tr(y,k,V){const G=k.isScene===!0?k.overrideMaterial:null;for(let N=0,nt=y.length;N<nt;N++){const ut=y[N],vt=ut.object,dt=ut.geometry,Ut=ut.group;let kt=ut.material;kt.allowOverride===!0&&G!==null&&(kt=G),vt.layers.test(V.layers)&&Ml(vt,k,V,dt,kt,Ut)}}function Ml(y,k,V,G,N,nt){y.onBeforeRender(_,k,V,G,N,nt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(_,k,V,G,y,nt),N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=je,N.needsUpdate=!0,_.renderBufferDirect(V,k,G,N,y,nt),N.side=ui,N.needsUpdate=!0,_.renderBufferDirect(V,k,G,N,y,nt),N.side=dn):_.renderBufferDirect(V,k,G,N,y,nt),y.onAfterRender(_,k,V,G,N,nt)}function Ar(y,k,V){k.isScene!==!0&&(k=Rt);const G=St.get(y),N=p.state.lights,nt=p.state.shadowsArray,ut=N.state.version,vt=Z.getParameters(y,N.state,nt,k,V),dt=Z.getProgramCacheKey(vt);let Ut=G.programs;G.environment=y.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(y.isMeshStandardMaterial?Se:Le).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",K),Ut=new Map,G.programs=Ut);let kt=Ut.get(dt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===ut)return Sl(y,vt),kt}else vt.uniforms=Z.getUniforms(y),y.onBeforeCompile(vt,_),kt=Z.acquireProgram(vt,dt),Ut.set(dt,kt),G.uniforms=vt.uniforms;const Pt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),Sl(y,vt),G.needsLights=Af(y),G.lightsStateVersion=ut,G.needsLights&&(Pt.ambientLightColor.value=N.state.ambient,Pt.lightProbe.value=N.state.probe,Pt.directionalLights.value=N.state.directional,Pt.directionalLightShadows.value=N.state.directionalShadow,Pt.spotLights.value=N.state.spot,Pt.spotLightShadows.value=N.state.spotShadow,Pt.rectAreaLights.value=N.state.rectArea,Pt.ltc_1.value=N.state.rectAreaLTC1,Pt.ltc_2.value=N.state.rectAreaLTC2,Pt.pointLights.value=N.state.point,Pt.pointLightShadows.value=N.state.pointShadow,Pt.hemisphereLights.value=N.state.hemi,Pt.directionalShadowMap.value=N.state.directionalShadowMap,Pt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pt.spotShadowMap.value=N.state.spotShadowMap,Pt.spotLightMatrix.value=N.state.spotLightMatrix,Pt.spotLightMap.value=N.state.spotLightMap,Pt.pointShadowMap.value=N.state.pointShadowMap,Pt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function yl(y){if(y.uniformsList===null){const k=y.currentProgram.getUniforms();y.uniformsList=xo.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Sl(y,k){const V=St.get(y);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function wf(y,k,V,G,N){k.isScene!==!0&&(k=Rt),Gt.resetTextureUnits();const nt=k.fog,ut=G.isMeshStandardMaterial?k.environment:null,vt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ts,dt=(G.isMeshStandardMaterial?Se:Le).get(G.envMap||ut),Ut=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!V.morphAttributes.position,Zt=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let ve=li;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ve=_.toneMapping);const de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ue=de!==void 0?de.length:0,Lt=St.get(G),ge=p.state.lights;if(ie===!0&&($===!0||y!==b)){const Ge=y===b&&G.id===S;ot.setState(G,y,Ge)}let te=!1;G.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ge.state.version||Lt.outputColorSpace!==vt||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==dt||G.fog===!0&&Lt.fog!==nt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==kt||Lt.morphTargets!==Pt||Lt.morphNormals!==Zt||Lt.morphColors!==ae||Lt.toneMapping!==ve||Lt.morphTargetsCount!==ue)&&(te=!0):(te=!0,Lt.__version=G.version);let Je=Lt.currentProgram;te===!0&&(Je=Ar(G,k,N));let qi=!1,Qe=!1,Is=!1;const xe=Je.getUniforms(),cn=Lt.uniforms;if(yt.useProgram(Je.program)&&(qi=!0,Qe=!0,Is=!0),G.id!==S&&(S=G.id,Qe=!0),qi||b!==y){yt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),xe.setValue(P,"projectionMatrix",y.projectionMatrix),xe.setValue(P,"viewMatrix",y.matrixWorldInverse);const Ye=xe.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,_t.setFromMatrixPosition(y.matrixWorld)),It.logarithmicDepthBuffer&&xe.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),b!==y&&(b=y,Qe=!0,Is=!0)}if(N.isSkinnedMesh){xe.setOptional(P,N,"bindMatrix"),xe.setOptional(P,N,"bindMatrixInverse");const Ge=N.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),xe.setValue(P,"boneTexture",Ge.boneTexture,Gt))}N.isBatchedMesh&&(xe.setOptional(P,N,"batchingTexture"),xe.setValue(P,"batchingTexture",N._matricesTexture,Gt),xe.setOptional(P,N,"batchingIdTexture"),xe.setValue(P,"batchingIdTexture",N._indirectTexture,Gt),xe.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&xe.setValue(P,"batchingColorTexture",N._colorsTexture,Gt));const ln=V.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&it.update(N,V,Je),(Qe||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,xe.setValue(P,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=dt,cn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),Qe&&(xe.setValue(P,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Tf(cn,Is),nt&&G.fog===!0&&Q.refreshFogUniforms(cn,nt),Q.refreshMaterialUniforms(cn,G,B,j,p.state.transmissionRenderTarget[y.id]),xo.upload(P,yl(Lt),cn,Gt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xo.upload(P,yl(Lt),cn,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(P,"center",N.center),xe.setValue(P,"modelViewMatrix",N.modelViewMatrix),xe.setValue(P,"normalMatrix",N.normalMatrix),xe.setValue(P,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ge=G.uniformsGroups;for(let Ye=0,Fo=Ge.length;Ye<Fo;Ye++){const pi=Ge[Ye];Ht.update(pi,Je),Ht.bind(pi,Je)}}return Je}function Tf(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function Af(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,k,V){const G=St.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),St.get(y.texture).__webglTexture=k,St.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){const V=St.get(y);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const Rf=P.createFramebuffer();this.setRenderTarget=function(y,k=0,V=0){U=y,R=k,C=V;let G=!0,N=null,nt=!1,ut=!1;if(y){const dt=St.get(y);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(y);else if(dt.__hasExternalTextures)Gt.rebindTextures(y,St.get(y.texture).__webglTexture,St.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Pt=y.depthTexture;if(dt.__boundDepthTexture!==Pt){if(Pt!==null&&St.has(Pt)&&(y.width!==Pt.image.width||y.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(y)}}const Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ut=!0);const kt=St.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?N=kt[k][V]:N=kt[k],nt=!0):y.samples>0&&Gt.useMultisampledRTT(y)===!1?N=St.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[V]:N=kt,w.copy(y.viewport),I.copy(y.scissor),H=y.scissorTest}else w.copy(rt).multiplyScalar(B).floor(),I.copy(Ct).multiplyScalar(B).floor(),H=$t;if(V!==0&&(N=Rf),yt.bindFramebuffer(P.FRAMEBUFFER,N)&&G&&yt.drawBuffers(y,N),yt.viewport(w),yt.scissor(I),yt.setScissorTest(H),nt){const dt=St.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,dt.__webglTexture,V)}else if(ut){const dt=k;for(let Ut=0;Ut<y.textures.length;Ut++){const kt=St.get(y.textures[Ut]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ut,kt.__webglTexture,V,dt)}}else if(y!==null&&V!==0){const dt=St.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(y,k,V,G,N,nt,ut,vt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){yt.bindFramebuffer(P.FRAMEBUFFER,dt);try{const Ut=y.textures[vt],kt=Ut.format,Pt=Ut.type;if(!It.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-G&&V>=0&&V<=y.height-N&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(k,V,G,N,Tt.convert(kt),Tt.convert(Pt),nt))}finally{const Ut=U!==null?St.get(U).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(y,k,V,G,N,nt,ut,vt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(k>=0&&k<=y.width-G&&V>=0&&V<=y.height-N){yt.bindFramebuffer(P.FRAMEBUFFER,dt);const Ut=y.textures[vt],kt=Ut.format,Pt=Ut.type;if(!It.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,nt.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(k,V,G,N,Tt.convert(kt),Tt.convert(Pt),0);const ae=U!==null?St.get(U).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,ae);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await y0(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,nt),P.deleteBuffer(Zt),P.deleteSync(ve),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,V=0){const G=Math.pow(2,-V),N=Math.floor(y.image.width*G),nt=Math.floor(y.image.height*G),ut=k!==null?k.x:0,vt=k!==null?k.y:0;Gt.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,ut,vt,N,nt),yt.unbindTexture()};const Cf=P.createFramebuffer(),Pf=P.createFramebuffer();this.copyTextureToTexture=function(y,k,V=null,G=null,N=0,nt=null){nt===null&&(N!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let ut,vt,dt,Ut,kt,Pt,Zt,ae,ve;const de=y.isCompressedTexture?y.mipmaps[nt]:y.image;if(V!==null)ut=V.max.x-V.min.x,vt=V.max.y-V.min.y,dt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,kt=V.min.y,Pt=V.isBox3?V.min.z:0;else{const ln=Math.pow(2,-N);ut=Math.floor(de.width*ln),vt=Math.floor(de.height*ln),y.isDataArrayTexture?dt=de.depth:y.isData3DTexture?dt=Math.floor(de.depth*ln):dt=1,Ut=0,kt=0,Pt=0}G!==null?(Zt=G.x,ae=G.y,ve=G.z):(Zt=0,ae=0,ve=0);const ue=Tt.convert(k.format),Lt=Tt.convert(k.type);let ge;k.isData3DTexture?(Gt.setTexture3D(k,0),ge=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Gt.setTexture2DArray(k,0),ge=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(k,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const te=P.getParameter(P.UNPACK_ROW_LENGTH),Je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),qi=P.getParameter(P.UNPACK_SKIP_PIXELS),Qe=P.getParameter(P.UNPACK_SKIP_ROWS),Is=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,de.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pt);const xe=y.isDataArrayTexture||y.isData3DTexture,cn=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){const ln=St.get(y),Ge=St.get(k),Ye=St.get(ln.__renderTarget),Fo=St.get(Ge.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let pi=0;pi<dt;pi++)xe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(y).__webglTexture,N,Pt+pi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(k).__webglTexture,nt,ve+pi)),P.blitFramebuffer(Ut,kt,ut,vt,Zt,ae,ut,vt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||St.has(y)){const ln=St.get(y),Ge=St.get(k);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Cf),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Pf);for(let Ye=0;Ye<dt;Ye++)xe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,N,Pt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,N),cn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,nt,ve+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,nt),N!==0?P.blitFramebuffer(Ut,kt,ut,vt,Zt,ae,ut,vt,P.COLOR_BUFFER_BIT,P.NEAREST):cn?P.copyTexSubImage3D(ge,nt,Zt,ae,ve+Ye,Ut,kt,ut,vt):P.copyTexSubImage2D(ge,nt,Zt,ae,Ut,kt,ut,vt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else cn?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(ge,nt,Zt,ae,ve,ut,vt,dt,ue,Lt,de.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,nt,Zt,ae,ve,ut,vt,dt,ue,de.data):P.texSubImage3D(ge,nt,Zt,ae,ve,ut,vt,dt,ue,Lt,de):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,nt,Zt,ae,ut,vt,ue,Lt,de.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,nt,Zt,ae,de.width,de.height,ue,de.data):P.texSubImage2D(P.TEXTURE_2D,nt,Zt,ae,ut,vt,ue,Lt,de);P.pixelStorei(P.UNPACK_ROW_LENGTH,te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Is),nt===0&&k.generateMipmaps&&P.generateMipmap(ge),yt.unbindTexture()},this.initRenderTarget=function(y){St.get(y).__webglFramebuffer===void 0&&Gt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Gt.setTextureCube(y,0):y.isData3DTexture?Gt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Gt.setTexture2DArray(y,0):Gt.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){R=0,C=0,U=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Vs=new L;function un(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Vs.copy(t),Vs[n]=0,Vs.normalize();const l=.5*o/(o+a),h=1-Vs.angleTo(i)/c;return Math.sign(Vs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ll extends Yi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=un(x,l,"z","y",r,n),d[M+1]=1-un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[M+0]=1-un(x,l,"z","y",r,n),d[M+1]=1-un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[M+0]=1-un(x,l,"x","z",r,t),d[M+1]=un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-un(x,l,"x","z",r,t),d[M+1]=1-un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-un(x,l,"x","y",r,t),d[M+1]=1-un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[M+0]=un(x,l,"x","y",r,t),d[M+1]=1-un(x,l,"y","x",r,e);break}}static fromJSON(t){return new ll(t.width,t.height,t.depth,t.segments,t.radius)}}function Ku(i=!1){const t=document.createElement("canvas");t.width=t.height=i?768:384;const e=t.getContext("2d"),n=an(i?2478:1823),s=t.width;e.fillStyle="#808080",e.fillRect(0,0,s,s);function r(a,c,l,h,u,f,d){const g=[[-.5,.22],[-.47,-.14],[-.48,-.33],[-.34,-.29],[-.3,-.48],[.14,-.41],[.48,-.19],[.36,-.04],[.54,.09],[.29,.31],[.07,.27],[-.19,.5],[-.44,.43],[-.38,.27]];e.fillStyle=f?"#fafafa":"#080808",e.globalAlpha=d;for(let x=a<l?-1:0;x<=(a+l>s?1:0);x++)for(let m=c<l?-1:0;m<=(c+l>s?1:0);m++){e.save(),e.translate(a-x*s,c-m*s),e.rotate(u),e.scale(l,h),e.beginPath();for(const[p,M]of g)e.lineTo(p,M);e.closePath(),e.fill(),e.globalAlpha=d*.47,e.fillRect(-.29,-.51,.62,.047),e.fillRect(-.48,.39,.65,.057),e.restore()}}for(let a=0;a<(i?920:460);a++){const c=s*(a<80?.13+.31*n():.022+.15*n()),l=n()*s,h=n()*s,u=i?-.26+.27*Math.sin(9*h/s)+n()*.15:-.12+.47*Math.sin(8*h/s)+.21*n();r(l,h,c,c*(.064+n()*(a<80?.6:.217)),u,n()>.47,.065+n()*.255)}for(let a=0;a<(i?4900:730);a++){const c=1+s*(i?.008:.029)*n();r(s*n(),s*n(),c,.7+n()*.8,i?-.36:-.05,n()>.45,.09+n()*.28)}const o=new Jc(t);return o.wrapS=o.wrapT=rr,o.anisotropy=2,o}const y_=Ku();function hl(i,t=!1){const e=new Wu({flatShading:!0,vertexColors:t,map:y_});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      float pigment=texture2D(map,vMapUv).r-.502;
      diffuseColor.rgb*=1.0+vec3(1.0,.94,.79)*pigment*${i.toFixed(3)};
    `)},e.customProgramCacheKey=()=>"gouache-"+i,e}function zh(i,t=!1){const e=[],n=[],s=[],r=[],o=[[-1,0,.5],[-.89,.56,.85],[-.62,.868,1.02],[-.3,.985,1.17],[-.047,1,1.09],[0,t?.929:1,t?.3:1.09],[.047,1,1.03],[.3,.988,1.05],[.62,.855,1.24],[.89,.56,1.04],[1,0,.61],[.73,-.44,.49],[0,-.59,.46],[-.73,-.44,.46]],a=o.length;for(let h=0;h<i.length;h++){const[u,f,d,g,x]=i[h];for(let m=0;m<a;m++){const[p,M,E]=o[m],_=e.length/3;e.push(p*f,g+M*d,u),n.push(.5+u*.48,M<0?.96:.5+.486*p);const A=E*x;if(s.push(A*1.023,A,A*.978),h){const R=(m+1)%a+h*a;r.push(_-a,_,R,R,R-a,_-a)}}}const c=(i.length-1)*a;for(let h=1;h<a-1;h++)r.push(0,h,h+1,c,c+h+1,c+h);const l=new ke;return l.setAttribute("position",new Yt(e,3)),l.setAttribute("color",new Yt(s,3)),l.setAttribute("uv",new Yt(n,2)),l.setIndex(r),l}function S_(){const i=[[0,.236,.013,.57],[.114,.26,.004,.7],[.174,.307,-.016,.75],[.199,.361,-.009,.84],[.21,.399,.005,1.02],[.172,.42,.004,.8],[.18,.46,.025,1.28],[.132,.452,.012,.83],[.121,.499,.044,1.34],[.077,.48,.02,.79],[.055,.557,.093,1.66],[0,.497,.022,.72]],t=[...i,...i.slice(1,-1).reverse().map(([h,...u])=>[-h,...u])],e=t.length,n=[],s=[],r=[],o=[];function a(h,u,f,d){n.push(h,u,f),s.push(.5+h*2.1,(f-.2)*2.5),r.push(d*.98,d,d*1.047)}a(0,.107,.344,1.12);for(const[h,u,f,d]of[[.48,.087,0,1.32],[.74,.048,.06,1.04],[.92,.019,.54,1.15],[1,0,1,1.44],[.94,-.026,.86,.45]]){const g=n.length/3;for(const[x,[m,p,M,E]]of t.entries()){const _=x*Math.PI*2/e,A=h<.75?0:h<.93?.64:1,R=.214*Math.sin(_),C=.373-.139*Math.cos(_);a((R+(m-R)*A)*h,u+M*f+Math.cos(_)*.023*(1-A),.344+(C+(p-C)*A-.344)*h,d*(1+(E-1)*A));const U=g+x,S=g+(x+1)%e;g===1?o.push(0,S,U):o.push(U-e,S-e,S,U-e,S,U)}}const c=n.length/3;a(0,-.055,.33,.38);for(let h=0;h<e;h++)o.push(c,c-e+h,c-e+(h+1)%e);const l=new ke;return l.setAttribute("position",new Yt(n,3)),l.setAttribute("color",new Yt(r,3)),l.setAttribute("uv",new Yt(s,2)),l.setIndex(o),l}function Fh(i,t){const e=new vs(i,t,1,6),n=[],s=e.attributes.position;for(let r=0;r<s.count;r++){const o=.78+.38*(s.getY(r)+.5)+.18*s.getX(r);n.push(o,o*.986,o*.946)}return e.setAttribute("color",new Yt(n,3)),e}const xt=Math.PI;function Oh(i,t,e){const n=new Lo(1,e),s=n.attributes.position,r=[],o=an(i);for(let a=0;a<s.count;a+=3){const c=(e?.81:.84)+(e?.3:.25)*o(),l=(o()-.5)*.135;for(let h=a;h<a+3;h++){const u=new L().fromBufferAttribute(s,h),f=1+t*Math.cos(u.z*11-u.y*7)*Math.sin(u.x*9+u.z*7);s.setXYZ(h,u.x*f,u.y*f,u.z*f);const d=c*(1+.053*u.y+.093*u.x-.018*u.z);r.push(d*(1+l*.59),d,d*(1-l))}}return n.setAttribute("color",new Yt(r,3)),n.computeVertexNormals(),n}function Gs(i,t=8){const e=[],n=[];for(const[c,l,h,u]of i){const f=e.length/3;for(let d=0;d<t;d++){const g=(d+.5)*xt*2/t;if(e.push(l*Math.cos(g),u+h*Math.sin(g),c),f){const x=f+d,m=f+(d+1)%t;n.push(x-t,m-t,m,x-t,m,x)}}}const s=e.length/3-t;for(let c=1;c<t-1;c++)n.push(0,c+1,c,s,s+c,s+c+1);const r=new ke;r.setAttribute("position",new Yt(e,3));const o=[];for(let c=0;c<e.length/3;c++)o.push(.5+e[c*3+2]*.48,c%t/t);r.setAttribute("uv",new Yt(o,2)),r.setIndex(n);const a=r.toNonIndexed();return a.computeVertexNormals(),a}function b_(){const i=new Ou;for(let t=0;t<16;t++){const e=xt*t/8,n=t%2?.294:[1,.71,.9,.76,1,.72,.97,.64][t/2];t===0?i.moveTo(n,0):i.lineTo(n*Math.cos(e),n*Math.sin(e))}return i.closePath(),new sl(i)}const Ju={glint:b_(),tegmen:zh([[-1,.35,.37,-.14,.56],[-.89,.53,.7,-.044,.81],[-.58,.832,.933,.03,.95],[-.13,.979,1,.02,1.07],[.52,1,.972,0,1],[.89,.894,.856,-.01,.92],[1,.83,.78,-.031,.56]],!0),mantle:zh([[-1,.842,.853,0,.74],[-.632,1,.998,.023,1.13],[.087,.984,.971,0,1],[.779,.77,.85,-.086,.83],[1,.63,.61,-.143,.65]]),shovel:S_(),femur:Fh(.684,1),shin:Fh(1,.512),ball:Oh(731,.047,2),rock:Oh(989,.212,0),gem:new Qc(1),shell:Gs([[-1,.74,.75,.03],[-.67,.98,.97,.043],[.31,1,1,0],[.78,.86,.82,-.036],[1,.55,.52,-.086]],10),neck:Gs([[-1,.69,.56,-.1],[-.58,.9,.84,-.01],[.34,1,1,.01],[1,.94,.85,0]],9),horn:Gs([[-1,.024,.024,1.41],[-.95,.134,.11,.92],[-.87,.214,.206,.48],[-.7,.267,.266,.06],[-.46,.344,.286,-.216],[0,.44,.36,-.32],[.52,.51,.46,-.16],[1,.56,.57,.03]],7),pine:Gs([[-1,.006,.006,0],[-.65,.34,.34,0],[.54,1,1,0],[1,.746,.746,0]],6),leaf:new nl(1),round:new rl(1,8,5),bead:new Lo(1),block:new Yi,soft:new ll(1,1,1,1,.121),rod:new vs(1,1,1,7),cone:new vs(.012,1,1,6),hoop:new ol(.913,.087,5,12),hive:new vs(.896,1,1,13),straw:Gs([[-1,.5,.77,0],[-.53,1,1,.32],[.78,.85,.87,.09],[1,.75,.73,-.18]],5),danger:new tr(1,32).rotateX(-xt/2),path:new Hi(2,1).rotateX(-xt/2),fan:new tr(1,32,-xt/2-55*xt/180,110*xt/180).rotateX(-xt/2),slash:new tr(1,18,-xt/2-35*xt/180,70*xt/180).rotateX(-xt/2),gleam:new il(.956,1,36).rotateX(-xt/2),shade:new Hi(2,2).rotateX(-xt/2)},E_=hl(.59),Bh=hl(.82,!0),Ws=hl(.91,!0),wo=document.createElement("canvas");wo.width=wo.height=64;const ul=wo.getContext("2d"),Do=ul.createRadialGradient(32,32,0,32,32,32);Do.addColorStop(0,"rgba(53,30,18,.58)");Do.addColorStop(.6,"rgba(53,35,18,.22)");Do.addColorStop(1,"rgba(40,39,21,0)");ul.fillStyle=Do;ul.fillRect(0,0,64,64);const w_=new Xi({map:new Jc(wo),transparent:!0,depthWrite:!1}),eo=new Xi({transparent:!0,opacity:.46,depthWrite:!1,side:dn}),T_=new Xi({transparent:!0,opacity:.79,depthWrite:!1}),A_={shade:w_,glint:new Xi({side:dn}),tegmen:Ws,mantle:Ws,shovel:Ws,femur:Ws,shin:Ws,ball:Bh,rock:Bh,danger:eo,path:eo,fan:eo,slash:eo,gleam:T_},Hh=new bn,no=new L,io=new L,so=new Ke,Vh=new Jt,Gh=new L(0,1,0),hs=new L,ro=new le;class R_{group=new qs;batches=new Map;stack=[new le];level=0;reset(){this.level=0;for(const t of this.batches.values())t.count=0}flush(){for(const t of this.batches.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}push(t=0,e=0,n=0,s=0,r=1,o=0,a=0,c){const l=this.stack[this.level++];(this.stack[this.level]??=new le).compose(no.set(t,e,n),c??so.setFromEuler(Hh.set(o,s,a,"YXZ")),io.setScalar(r)).premultiply(l)}pop(){this.level--}draw(t,e){let n=this.batches.get(t);if(!n||n.count===n.instanceMatrix.count){const s=n?n.count*2:128,r=new j0(Ju[t],A_[t]??E_,s);r.count=n?.count??0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=t!=="glint"&&!r.material.transparent,n&&(r.instanceMatrix.array.set(n.instanceMatrix.array),r.setColorAt(0,Vh),r.instanceColor.array.set(n.instanceColor.array),this.group.remove(n),n.dispose()),this.batches.set(t,r),this.group.add(r),n=r}n.setMatrixAt(n.count,ro.premultiply(this.stack[this.level])),n.setColorAt(n.count++,Vh.setHex(e))}part(t,e,n,s,r,o,a=o,c=o,l=0,h=0,u=0){ro.compose(no.set(n,s,r),so.setFromEuler(Hh.set(l,h,u,"YXZ")),io.set(o,a,c)),this.draw(t,e)}orb(t,e,n,s,r,o=r,a=r,c=0,l=0,h=0){this.part("round",t,e,n,s,r,o,a,c,l,h)}board(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}line(t,e,n,s,r,o,a,c,l=!1){hs.set(r-e,o-n,a-s);const h=hs.length();ro.compose(no.set((r+e)*.5,(o+n)*.5,(a+s)*.5),so.setFromUnitVectors(Gh,hs.normalize()),io.set(c,h||.001,c)),this.draw(l?"cone":"rod",t)}bone(t,e,n,s,r,o=1){hs.subVectors(s,n);const a=hs.length();ro.compose(no.lerpVectors(n,s,.5),so.setFromUnitVectors(Gh,hs.normalize()),io.set(r,a+.015,r*o)),this.draw(t,e)}shadow(t,e,n,s=n){this.part("shade",16777215,t,.009,e,n,1,s)}}const Wh=Ju.ball.getAttribute("position"),oo=Array.from({length:Wh.count},(i,t)=>new L().fromBufferAttribute(Wh,t)),Xh=new wu,Yh=new L;function Io(i){Xh.direction.copy(i);for(let t=0;t<oo.length;t+=3)if(Xh.intersectTriangle(oo[t],oo[t+1],oo[t+2],!1,Yh))return Yh.length();return 1}const Xe=.78,pr=.61,C_=2*Math.PI,Qu=.735;function ko(i){const t=Math.max(0,i-Qu*Xe);return Math.sqrt(i*i-t*t)+Xe*.572}function P_(i,t,e,n,s=i){const r=i/Xe,o=(t/(Xe*pr)+(e===1?.5:0)+.082)%1,a=.57,c=Math.max(0,(o-a)/(1-a)),l=o<a?o/a:1-c*c*(3-2*c)+(1-a)/a*c*(1-c)*(1-2*c),h=Math.sin(c*Math.PI)**2*n,u=Math.min(.28,.51*r),d=Math.asin((Math.min(Qu,r*.955)-r)/Math.sqrt(r*r-u*u))+(l-.5)*pr*a/r*n+e*(1-n)*.095,g=Math.sqrt(r*r-u*u);return{x:e*(u+.115*h),y:s/Xe+g*Math.sin(d),z:-ko(i)/Xe+g*Math.cos(d)+.145*h,planted:c===0||n===0}}function L_(i,t,e,n){const s=(i/(Xe*pr)+(t===1?.5:0)+(e?.5:0)+.08)%1,r=.62,o=Math.max(0,(s-r)/(1-r)),a=Math.sin(Math.PI*o)**2*n,c=(s-r/2-o*o*(3-2*o))*pr;return{x:t*((e?.358:.435)+a*.038),y:.019+a*(e?.109:.078),z:(e?.445:.035)+c*n+t*.039*(1-n),planted:o===0||n===0}}const tf=i=>C_*i/(Xe*pr),To=[-1,1],Me=new L,be=new L,De=new L,Cs=new L,Yn=new L,us=new L,ao=new L,An=new L,U_=new L,D_=new L(0,1,0),ef=new Ke,ki=3155236,ba=8021075,I_=12204325;function nf(i,t,e,n,s){us.subVectors(be,Cs);const r=Math.max(.001,us.length());us.multiplyScalar(1/r);const o=(r*r+i*i-t*t)/(2*r);ao.set(e,n,s),ao.addScaledVector(us,-ao.dot(us)).normalize(),Me.copy(Cs).addScaledVector(us,o).addScaledVector(ao,Math.sqrt(Math.max(1e-4,i*i-o*o)))}function k_(i,t,e,n,s,r,o,a,c){const l=n/Xe,h=P_(n,e.dist,t,o,s),u=s/Xe,f=-ko(n)/Xe;An.set(h.x,h.y-u,h.z-f);const d=An.length();An.normalize();const g=Io(U_.copy(An).applyAxisAngle(D_,-r).applyQuaternion(ef));if(be.copy(An).multiplyScalar(d+(g-1)*l+.014),be.y+=u,be.z+=f,e.flight){const m=e.flight,p=Math.max(0,1-m.age/13),M=tf(m.chase)*t;be.set(t*(.32-.053*p),.026+p*.58+Math.max(0,Math.sin(M))*.098,-.481-.274*p+.123*Math.cos(M)),An.set(0,1-p,p).normalize()}Cs.set(.157*t,.337+a,-.173),nf(.344,.451,t,.53,-.46),i.bone("femur",c,Cs,Me,.054,.91),i.part("gem",ki,Me.x,Me.y,Me.z,.039,.042,.04),Yn.lerpVectors(Me,be,.79),i.bone("shin",c,Me,Yn,.039,.9),i.bone("femur",ki,Yn,be,.026),De.lerpVectors(Me,Yn,.42),i.line(ba,Me.x+t*.019,Me.y+.012,Me.z,De.x+.025*t,De.y+.017,De.z,.01,!0),De.lerpVectors(Me,Yn,.84),i.line(c,De.x,De.y,De.z,De.x+t*.053,De.y+.061,De.z-.057,.022,!0),i.part("leaf",ba,Me.x+.018*t,Me.y+.018,Me.z,.022,.017,.027);const x=-Math.atan2(An.y,An.z);i.push(be.x,be.y,be.z,Math.atan2(An.x,An.z),1,x),i.part("gem",ki,0,0,.005,.042,.073,.027),i.line(c,0,.033,.023,.021*t,.098,-.017,.021,!0),i.line(ba,-.01*t,.031,.018,-.02*t,.079,-.014,.012,!0),i.pop()}function qh(i,t,e,n,s,r,o){const a=L_(n.flight?.chase??n.dist,t,e,s);if(Cs.set(.156*t,(e?.19:.246)+r,e?.207:-.016),be.set(a.x,a.y,a.z),nf(e?.224:.221,e?.29:.307,t,.81,e?-.14:-1),i.bone("femur",o,Cs,Me,e?.05:.041),i.part("gem",o,Me.x,Me.y,Me.z,.035,.038,.037),Yn.lerpVectors(Me,be,e?.86:.76),i.bone("shin",e?o:ki,Me,Yn,e?.058:.041,.66),i.bone("femur",ki,Yn,be,e?.039:.026),e)for(let c=0;c<3;c++)De.lerpVectors(Me,Yn,.53+c*.19),i.line(o,De.x,De.y,De.z,De.x+.094*t,De.y-.029,De.z+.037,.026,!0);i.line(ki,be.x,be.y,be.z,be.x+t*.048,be.y-.007,be.z+(e?.103:.071),e?.023:.018,!0),a.planted||i.shadow(be.x,be.z,.064,.079)}function N_(i,t,e,n){i.push(0,.035,.098,0,1,-.073),i.part("neck",8463384,0,0,0,.284,.218,.056),i.part("neck",I_,0,.012,.011,.291,.24,.055),i.part("neck",15296316,0,.029,.05,.286,.229,.013,-.042),i.part("rock",14042151,-.202,.151,-.026,.084,.081,.082,.32,-.41);for(const s of To){const r=s===1?.895:.736,o=c=>{const l=t*(5+e*3)-c*5+s*.9,h=(n?.068:.124)*c;return[-.204-(n?.29:.49)*c+s*h+.083*Math.sin(l+.6)*c-.087*Math.sin(c*5),.16+Math.sin(l+.46)*c*.127+(n?.239:.195)*c+.025*Math.sin(c*5),-.016+c*(r+(n?.158:0))+.041*c*Math.cos(l)+s*.059*c]};let a=o(0);for(let c=1;c<=7;c++){const l=c/7,h=o(l),u=h[0]-a[0],f=h[1]-a[1],d=h[2]-a[2],g=Math.hypot(u,f,d);i.box(c===1?9511960:s===1?13056547:14897197,(a[0]+h[0])*.5,(a[1]+h[1])*.5,(a[2]+h[2])*.5,.103-.044*l,.015,g+.024,-Math.asin(f/g),Math.atan2(u,d),s*.38+Math.sin(2*t-4*l)*.38),a=h}}i.pop()}function z_(i,t,e,n){i.part("shovel",e,0,0,0,1);for(const s of To){i.part("gem",1251098,s*.165,.048,.345,.031,.021,.054,.37,.42*s,-s*.71),i.part("leaf",11639671,s*.18,.062,.345,.008,.005,.024,.37,.42*s,-s*.71);const o=.235+Math.sin(t*4+s)*.022,a=.168+Math.cos(t*3.5+s)*.014;i.line(ki,s*.169,0,.384,s*.224,.059,.497,.015),i.line(e,s*.224,.059,.497,s*o,a,.664,.012),i.push(s*o,a,.664,s*.33,1,-.59);for(let c=-1;c<=1;c++)i.part("leaf",c===0?n:e,c*.014,0,.023,.015,.016,.053-Math.abs(c)*.009,0,c*.39);i.pop()}}function Zh(i,t,e,n,s,r,o){const a=r?.837:t.angle,c=t.flight?Math.min(1,t.flight.chase*2):Xt(Math.min(t.speed,60*Math.hypot(t.x-t.before.x,t.z-t.before.z))/.47,0,1),l=tf(t.flight?.chase??t.dist),h=t.boost>0,[u,f]=o,d=.008*Math.sin(3.7*e)+.018*Math.cos(l*2)*c-(h?.037:0)-Math.min(1,t.wind/57)*.035;ef.fromArray(t.rot).invert(),i.push(t.flight?t.flight.home.x-t.x:0,0,t.flight?t.flight.home.z-t.z:0,-a),i.push(0,0,ko(n),0,Xe),i.shadow(0,.078,.43,.57);for(const g of To)k_(i,g,t,n,s,a,c,d,u),qh(i,g,!1,t,c,d,u),qh(i,g,!0,t,c,d,u);i.push(0,.259+d,.006,0,1,.307+.029*Math.sin(l*2)*c,.043*Math.sin(l)*c),i.part("shell",2169111,0,-.06,-.002,.255,.139,.352),i.part("tegmen",f,0,.025,-.158,.288,.215,.253);for(const g of To){for(const[x,m,p]of[[.082,.224,-.177],[.166,.194,-.15],[.23,.152,-.146]])i.part("leaf",u,x*g,m,p,.006,.005,.124,-.011,0,-g*.34);i.part("leaf",7957339,.159*g,.202,-.08,.012,.008,.07,-.026,0,-g*.45)}i.part("mantle",f,0,.016,.19,.277,.201,.135),z_(i,e,u,f),N_(i,e,c,h),i.pop(),i.pop(),i.pop()}const Xn=3221023,si=16773840,co=16775391,Ao=11418924,ps=15582584,Be=[-1,1],$s={charcoal:[3353642,5326916],umber:[5777440,9914418],silver:[3948868,8883335],amber:[7227426,13273921]};function No(i,t){if(t==="apple")i.part("gem",11154978,0,.123,0,.137,.145,.125,.27,.4),i.line(Xn,0,.196,0,.035,.298,0,.012),i.part("leaf",5791786,-.049,.237,0,.093,.028,.053,0,.3,-.54);else if(t==="carrot"){i.line(14120488,.135,.077,0,-.21,.015,0,.082,!0);for(let e=-1;e<=1;e++)i.part("leaf",e?5465127:7897653,.205,.123,.049*e,.12,.035,.034,0,-e*.52,.39)}else if(t==="pellet"){for(const e of Be)i.part("rock",7620396,.077*e,.064,.048,.09,.082,.088,.6,e);i.part("rock",8606262,0,.093,-.062,.104,.102,.096,-.1,.49)}else{const e=t==="pat";i.part("gem",6371103,0,.073,0,e?.309:.195,.113,e?.264:.185,.18,.438),i.part("rock",8999987,0,.143,0,e?.237:.179,.145,e?.217:.172,-.3,.184);for(let n=0;n<3;n++)i.box(ps,.081*Math.sin(n*2),.255,.058*Math.cos(n*2),.019,.018,.115,n*.36,n*1.45)}}function kn(i,t,e,n=0,s=!1,r=!1){const o=Math.sin(e*13)*n;if(t==="hen"||t==="gold"){const c=t==="gold"?16165148:si;for(const l of Be){const h=l*o*.093,u=Math.max(0,l*o)*.085;i.line(12879424,l*.078,.034+u,h,l*.071,.199,0,.019),i.line(15316062,l*.078,.024+u,h-.027,l*.08,.022+u,h+.091,.016)}i.push(0,.264+Math.abs(o)*.043,0,0,1,.025*Math.sin(4*e)),i.part("gem",c,0,0,0,.199,.19,.282,-.21);for(const l of Be){const h=r?.97+Math.sin(e*22)*.59:0;i.part("rock",t==="gold"?16764484:16115654,l*(.151+h*.084),.023+h*.108,-.049,.085,.131,.197,.28+h*.32,0,-l*h);for(let u=0;u<3;u++)i.part("leaf",u%2?co:c,l*(.03+u*.024),.16-u*.049,-.289,.054,.077,.237,.71-.17*u,-l*.18)}i.push(0,.103,.207,0,1,s?.7:Math.sin(e*3)*.047),i.part("cone",co,0,.042,.014,.148,.396,.145,.32),i.part("gem",c,0,.201,.069,.099,.121,.111),i.line(15312450,0,.192,.147,0,.183,.266,.045,!0);for(const l of Be)i.part("bead",Xn,.073*l,.219,.123,.018);for(let l=0;l<3;l++)i.part("rock",Ao,0,.293,.117-l*.06,.042,.064+l*.009,.044);i.part("rock",Ao,0,.129,.137,.032,.054,.04),i.pop(),i.pop();return}const a=t==="cow";i.push(0,0,0,0,a?1.12:.79);for(const c of Be)for(const l of Be){const h=l*.308+o*c*l*.087;i.box(a?si:Xn,c*.173,.19,h,.081,.341,.091,o*c*l*.34),i.box(Xn,c*.173,.05,h,.087,.095,.096)}if(i.push(0,.464+Math.abs(o)*.036,0),a)i.part("soft",si,0,0,-.037,.657,.528,1.048);else{i.part("shell",16049867,0,0,-.041,.382,.306,.56,-.04),i.part("neck",16773071,0,-.013,.349,.329,.291,.184);for(const c of Be)i.part("leaf",3680544,c*.177,.136,.522,.154,.061,.079,0,-c*.11,c*.21)}if(a){for(const c of Be)i.part("gem",4010795,.229*c,.138,-.179,.14,.158,.227,0,0,c*.57),i.part("gem",3484966,.306*c,-.026,.151,.058,.152,.149);i.line(Xn,0,.13,-.534,-.099,-.225,-.718,.014),i.part("rock",Xn,-.112,-.243,-.72,.048,.084,.042),i.part("soft",7881512,0,.013,.433,.503,.46,.117),i.part("cone",ps,0,-.231,.51,.097,.166,.085)}else i.part("rock",co,0,.045,-.567,.076,.103,.077);i.push(0,.071,.506,Math.sin(e*2)*.12,1,s?.64:.11),i.part("soft",a?4798508:3024931,0,.015,0,.366,.369,.346);for(const c of Be)i.part("leaf",Xn,c*.222,.131,-.048,.136,.062,.067,0,.22,-c*.26),a&&i.line(si,.113*c,.153,0,.244*c,.303,-.055,.061,!0),i.part("bead",a?co:13085568,.142*c,.052,.172,.023);if(a){i.part("soft",14391161,0,-.084,.159,.423,.196,.221);for(const c of Be)i.part("rock",8930867,.102*c,-.059,.266,.028)}i.pop(),i.pop(),i.pop()}function F_(i){const t=[.337,.343,.325,.286,.233,.157];for(let e=0;e<t.length;e++){const n=t[e],s=.018+e*.095;i.part("hive",11104565,0,s-.014,0,n*.99,.092,n*.99),i.part("hive",[14195010,14919250,15182934,15578721,15842662,16764794][e],0,s+.003,0,n,.082,n),i.part("hive",e<3?15711083:16767111,0,s+.039,0,n*.937,.016,n*.937)}i.part("gem",16107637,0,.535,0,.148,.044,.148),i.push(0,0,0,.2),i.box(7619358,0,.056,.331,.139,.131,.04),i.part("rod",7619358,0,.118,.331,.069,.041,.07,xt/2),i.box(3350806,0,.053,.35,.104,.125,.027),i.part("rod",3350806,0,.112,.351,.053,.027,.054,xt/2),i.box(16237671,0,-.001,.352,.159,.026,.083),i.pop()}const jh=an(292),lo=Array.from({length:24},(i,t)=>{const e=new L().setFromSphericalCoords(1,Math.acos(1-2*(t+.5)/24),2.39996*t+.27);return{n:e,q:new Ke().setFromUnitVectors(new L(0,1,0),e),d:Io(e),roll:jh()*xt,h:.09+.109*jh()}});function O_(i,t,e){const n=e.forms;if(i.part("ball",e.frenzy?12747312:n.iron?6707280:n.blast?10043938:n.gas?7431727:n.spark?5653581:8673336,0,0,0,t),n.thorns||n.spark||n.magnet||n.iron||n.blast)for(let s=0;s<lo.length;s++){const{n:r,q:o,d:a}=lo[s];i.push(r.x*t*a,r.y*t*a,r.z*t*a,0,1,0,0,o),n.thorns&&i.part("cone",s%2?5781283:13876869,0,.081,0,.074,.285+.089*n.thorns,.074),n.spark&&s%3===0&&i.part("leaf",16767857,0,.063,0,.084,.194,.071,.13),n.iron&&s%2===1&&i.part("rock",10064251,0,0,0,.17,.13,.19),n.blast&&s%2===0&&i.part("gem",16747825,0,.021,0,.113,.064,.083),n.magnet&&s%4===1&&i.part("hoop",10561569,0,.046,0,.132,.14,.14),i.pop()}for(let s=0;s<Math.min(lo.length,4+Math.floor(20*t*t));s++){const{n:r,d:o,q:a,roll:c,h:l}=lo[s];i.push(r.x*o*t,r.y*o*t,r.z*o*t,0,.97,0,0,a),i.push(0,0,0,c),s%6===0?(i.part("rock",6175014,0,-.025,.012,.142,.079,.162,.36),i.part("rock",s%12===0?10061685:11508359,0,.022,0,.121,.103,.135,.37,0,.29)):s%5===2?i.part("rock",7488811,0,-.038,0,.157,.083,.088,.36):(i.part("straw",5847846,.007,.006,-.005,.027,.014,l),i.part("straw",s%2?15909497:14131286,0,.019,0,.023,.013,l),s%4===1&&i.part("straw",13208903,.037,.009,.067,.009,.011,.066,0,.148)),i.pop(),i.pop()}}function sf(i,t,e,n,s){const r=e[0],o=e[1],a=B_(r,o),l=.219+(.012*Math.sin(t*4)+.018*s*Math.cos(2*n));i.shadow(0,.03,.341,.54);for(const h of Be)for(let u=-1;u<=1;u++){const f=(u?1:-1)*h,d=Math.sin(n)*f*s,g=Math.max(0,Math.cos(n)*f)*s,x=u*.236+.02,m=x+.123*d+.14*u,p=x+.068*d+.063*u;i.line(r,.135*h,l-.023,x,.284*h,.162+g*.047,p,.027),i.line(2497559,.284*h,.162+g*.047,p,.347*h,.037+g*.109,m,.021),i.line(r,.347*h,.037+g*.109,m,.397*h,.01+g*.1,m+u*.041,.017,!0)}i.push(0,l,.029,0,1,-.056,.022*Math.sin(n)*s),i.part("shell",o,0,.031,.133,.232,.186,.317),i.part("shell",r,0,-.04,.103,.226,.149,.305),i.box(2169111,0,.214,.079,.012,.01,.281),i.box(2169111,0,.195,.298,.012,.009,.174,.223),i.box(2169111,0,.15,.406,.012,.01,.117,.7),i.part("neck",a,0,.018,-.175,.233,.195,.119),i.part("neck",r,0,-.024,-.318,.184,.144,.098),i.part("horn",r,0,-.055,-.571,.193,.258,.263),i.part("horn",o,0,.109,-.419,.151,.114,.189,0,0,xt),i.part("cone",r,0,.016,-.559,.043,.146,.041,-.312),i.pop()}function B_(i,t){return(i&16711422)+(t&16711422)>>1}function Pc(i,t,e,n=!1){if(t==="box"){i.box(10049844,0,.225,0,.74,.45,.57);for(const o of Be)i.box(15184736,.239*o,.25,0,.066,.52,.596);i.box(5324852,0,.216,.305,.15,.171,.044),i.part("gem",ps,0,.225,.34,.047);return}if(t==="hen"){i.push(0,0,0,1.3),kn(i,"hen",e,0,!1,n),i.pop();return}if(t==="barrel"||t==="bombEgg"){i.part("rod",10831145,0,.277,0,.282,.545,.28);for(let o=0;o<7;o++)i.push(0,0,0,o*2*xt/7),i.box(8533022,.004,.276,.255,.021,.461,.022),i.box(13920057,.021,.211,.255,.009,.18,.019),i.pop();for(const o of[.046,.286,.528])i.part("rod",5324852,0,o,0,.304,.055,.304);i.part("rod",13593410,0,.565,0,.234,.018,.231),i.part("rod",5324852,.103,.579,-.079,.058,.024,.058),t==="bombEgg"&&(i.push(0,.395,0,.75,.87),kn(i,"hen",e,.2,!1,n),i.pop())}if((t==="hive"||t==="venom")&&(i.push(0,.043,0,0,1,.025*Math.sin(e*5)),F_(i),i.pop()),t==="mushroom"||t==="venom"){t==="mushroom"&&i.part("rod",si,0,.205,0,.133,.412,.13);const o=t==="mushroom"?.366:.527;i.part("hive",15715986,0,o-.069,0,.317,.093,.325),i.part("gem",10959143,0,o,0,.388,.234,.37);for(let a=0;a<5;a++)i.part("bead",si,.199*Math.cos(a*1.257),o+.179,.187*Math.sin(a*1.257),.047,.03,.046)}if(t==="cactus"){i.part("soft",6385732,0,.385,0,.24,.79,.25);for(const a of Be){i.part("soft",6385732,a*.178,.295+.082*a,0,.292,.171,.171),i.part("soft",6385732,a*.291,.397+.082*a,0,.155,.339,.157);for(let c=0;c<3;c++)i.line(ps,a*.105,.23+c*.198,.075,a*.186,.29+c*.198,.149,.027,!0)}i.part("gem",Ao,0,.799,0,.109,.085,.096)}if(t==="wheel"||t==="spike"){i.push(0,.343,0,0,1,0,e*1.81),i.part("hoop",9589556,0,0,0,.371,.371,.7),i.part("hoop",5324852,0,0,0,.405,.405,.46);for(let o=0;o<4;o++)i.box(9589556,0,0,0,.036,.65,.052,0,0,o*xt/4);if(i.part("rod",ps,0,0,0,.081,.169,.081,xt/2),i.part("rod",5324852,0,0,.086,.047,.043,.047,xt/2),t==="spike")for(let o=0;o<10;o++){const a=Math.sin(o*.628),c=Math.cos(o*.628);i.line(4538933,.382*a,.382*c,0,.574*a,.574*c,0,.066,!0)}i.pop()}if(t==="rod"||t==="storm"){i.part("rod",5324852,0,.39,0,.056,.78,.056);for(const o of[.28,.37,.46])i.part("rod",ps,0,o,0,.127,.043,.127);i.part("cone",Xn,0,.876,0,.098,.394,.103);for(const o of Be)i.line(5394248,0,.589,0,.186*o,.857,0,.024);i.part("gem",si,0,1.048,0,.051)}if(t==="mill"||t==="storm"){i.box(9589556,0,.289,.077,.097,.571,.091),i.push(0,.551,.166,0,1,0,e*2.67);for(let o=0;o<4;o++)i.push(0,0,0,0,1,0,o*xt/2),i.box(5324852,0,.22,0,.026,.46,.031),i.box(t==="mill"?si:8688024,.074,.307,0,.129,.273,.021,.19),i.box(t==="mill"?12275761:15450990,.075,.404,.044,.135,.049,.026,.19),i.pop();i.part("gem",Ao,0,0,.04,.083),i.pop()}}const Xs=new Ke,yi=new L,Lc=new L(0,1,0),ms=new Ke,Ea=new L,H_=new Ke,Ks=new L,Uc=new Ke;function fl(i){return i==="sheep"?.52:i==="cow"?.75:i==="hen"?.901:i==="hive"?.848:.815}function rf(i){const t=Xt((.06-i)/.83,0,1);return t*t*(3-2*t)}function wa(i,t,e,n,s,r,o){const a=n.y;if(a<-.91)return;const c=Xt(1-o/10,0,1),l=s*Io(Ks.copy(n).applyQuaternion(Uc))-.032+c*.116,h=fl(t),u=rf(a),d=Xt((t==="hen"||t==="bombEgg"?.12:t==="hive"||t==="venom"?.29:.55)+Math.max(0,-a)*1.53,0,1);ms.setFromUnitVectors(Lc,n),i.push(n.x*l,r+n.y*l,n.z*l,0,h,0,0,ms),a>0&&i.shadow(0,0,.39,.35),i.pop(),ms.slerp(H_,1-d);const g=Math.max(.01,l-u*.55);i.push(n.x*g,r+n.y*l-u*.82,n.z*g,0,h,0,0,ms);const x=t==="hive"||t==="venom"?-.53:t==="hen"?-.313:t==="bombEgg"?-.21:0;i.push(0,0,0,0,1,x*Xt(.8+a,0,1)),Pc(i,t,e,o<39),i.pop(),i.pop()}const V_=new L(-.62,.77,.1).normalize(),G_=new L(.64,.32,.69).normalize();function W_(i,t,e,n,s,r=0,o=[]){const a=r>0,c=a?r:t.r;if(i.push(t.x,0,t.z),!a&&t.broken){Zh(i,t,e,.35,.12,!1,$s[s]??$s.charcoal),i.pop();return}i.shadow(0,0,c*1.25,c*1.19),Xs.fromArray(t.rot),Uc.copy(Xs).invert();const l=c*(1-.046*Math.sin(t.hit*.22));i.push(0,l,0,0,1,0,0,Xs),O_(i,c,t);for(const h of t.attached){yi.fromArray(h.local);const u=Ea.copy(yi).applyQuaternion(Xs).y;if(u<-.91)continue;const f=h.animal?.37:.19,d=n-h.tick,g=c*Io(yi)-f*.37+.108*Xt(1-d/10,0,1),x=rf(u)*(h.animal?.78:.41),m=Math.max(.01,g-x);Ks.copy(Lc).applyQuaternion(Uc).multiplyScalar(-x*1.75).addScaledVector(yi,m),ms.setFromUnitVectors(Lc,yi),i.push(Ks.x,Ks.y,Ks.z,0,h.animal?fl(h.kind):.67,0,0,ms),h.animal?kn(i,h.kind,e,1,!1,d<J(.65)):No(i,h.kind),i.pop()}if(i.pop(),a)wa(i,"hen",e,V_,c,l,50),wa(i,"hive",e,G_,c,l,50);else for(const h of o){if(!h)continue;yi.fromArray(h.local).normalize(),Ea.copy(yi).applyQuaternion(Xs);const u=n-h.since;wa(i,h.kind,e,Ea,c,l,u)}Zh(i,t,e,c,l,a,$s[s]??$s.charcoal),i.pop()}function of(i,t){for(let e=-1;e<=1;e++){i.part("rock",e===1?6304801:4269593,0,.079,e*.106,e===1?.057:.047,.047,e===1?.085:.058);for(const n of Be){const s=e*.041;i.line(2628627,0,.067,s,.088*n,.09,s+e*.029,.009),i.line(2628627,.088*n,.09,s+e*.029,.122*n,.006,s+e*.071+.022*Math.sin(t*17+e*3)*n,.008),e<0&&i.line(2628627,.026*n,.104,-.133,.062*n,.17,-.205,.006)}}}function dl(i,t){i.part("shell",Xn,0,0,0,.056,.056,.104);for(const e of Be)i.part("rod",15316029,0,0,e*.035,.058,.026,.058,xt/2),i.part("leaf",16773827,e*.082,.104+.036*Math.cos(t*38),.084,.168,.027,.071,-.31,-.53*e,e*(.662+.41*Math.cos(t*38)));i.part("gem",2826265,0,0,-.085,.053)}const pl=15386484,mn=7360823,Ie=4731428,af=10253902,Js=16180931,Ps=11030844,Zn=[-1,1],X_=Ku(!0);function $h(i){const t=i?180:144,e=an(566),n=new Hi(t,i?t:192,i?18:36,i?18:48),s=n.attributes.position;for(let l=0;l<s.count;l++){const h=l%37%6+Math.floor(l/37)%8*6;s.setX(l,s.getX(l)+(i?(e()-.5)*3:Math.sin(41*h)*1.28)),s.setY(l,s.getY(l)+(i?(e()-.5)*3:Math.cos(17*h)*1.28))}const r=n.toNonIndexed(),o=[];for(let l=0;l<r.attributes.position.count;l+=3){const h=.966+(i?e():.5+.5*Math.sin(l%36*31+Math.floor(l/216)%8*13))*.074;for(let u=0;u<3;u++)o.push(h,h,h)}r.setAttribute("color",new Yt(o,3));const a=new Wu({color:11184494,vertexColors:!0,map:X_});a.onBeforeCompile=l=>{l.vertexShader=`varying vec2 field;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
field=position.xy;`+(i?"":"field+=vec2(modelMatrix[3].x,-modelMatrix[3].z);")),l.fragmentShader=`varying vec2 field;
      vec3 landTint(vec2 tile){
        float v=mod(tile.x+3.*tile.y+2.*floor(tile.x*tile.y/3.),4.);
        if(v<.5) return vec3(1.);
        if(v<1.5)return vec3(.62,.86,.64);
        if(v<2.5)return vec3(1.28,.7,.63);
        return vec3(.55,.88,1.2);
      }
`+l.fragmentShader.replace("#include <map_fragment>",`
          float glaze=texture2D(map,(field*vec2(1.0,1.3)+vec2(.17,.7))/14.0).r-.50;
          float pooled=texture2D(map,(field.yx+vec2(3.1,1.6))/4.7).r-.50;
          diffuseColor.rgb*=1.0+vec3(.18,.172,.154)*glaze+vec3(.046,.044,.037)*pooled;
        `).replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb *= 1.0 + .012*sin(field.x*1.3+field.y*.77)+.015*sin(field.y*1.82);
      diffuseColor.rgb *= mix(vec3(.988,1.,1.028),vec3(1.017,.999,.969),smoothstep(-1.,1.,sin(field.y*.45+field.x*.22)));
      ${i?`float lane=abs(field.x);
        float along=field.y+50.;
        float verge=7.+.065*sin(along*2.7)+.047*cos(along*5.1);
        if(lane<verge) diffuseColor.rgb*=vec3(1.27,.89,.71);
        if(abs(lane-6.66)<.066 || (abs(lane-1.8)<.046 && mod(along,2.4) < 1.36))diffuseColor.rgb*=vec3(1.33,1.23,1.39);
        if(abs(lane-4.73+.042*sin(along))<.17)diffuseColor.rgb*=.91;
        if(lane<6.7 && abs(along+1.45)<.44) {
          float square = mod(floor(field.x/.445)+floor((along+1.45)/.44),2.);
          diffuseColor.rgb *= mix(vec3(.32,.27,.24),vec3(1.48,1.63,1.83),square);
        }`:`
          vec2 where=vec2(field.x,-field.y);
          vec2 grid=(where+0.5*vec2(sin(where.y*.74),sin(where.x*.85)))/vec2(${Fa}.0,${Oa}.0);
          vec2 tile=floor(grid);
          vec2 f=smoothstep(vec2(.39),vec2(.61),fract(grid));
          diffuseColor.rgb*=mix(mix(landTint(tile),landTint(tile+vec2(1.,0.)),f.x),
            mix(landTint(tile+vec2(0.,1.)),landTint(tile+vec2(1.)),f.x),f.y);
          `}
    `)},a.customProgramCacheKey=()=>i?"lane":"meadow";const c=new Ze(r,a);return c.rotation.x=-xt/2,c.position.z=i?-50:0,c.receiveShadow=!0,c}function Ai(i,t,e=.59){const n=Math.max(1,Math.round(t/e));for(let s=0;s<=n;s++){const r=-t/2+t*s/n;i.box(mn,r,.164,0,.052,.349,.056,0,0,Math.sin(s*3.43)*.044)}for(const s of[.119,.242])i.box(s>.2?mn:Ie,0,s,-.026,t+.092,.047,.036)}function Dc(i){i.box(15587509,0,.293,0,1.24,.586,.883);for(const e of Zn){i.push(e*.363,.808,0,0,1,0,-.566*e);for(let n=0;n<7;n++){const s=(n-3)*.157;i.box([10767416,11754306,10767928,11293244,10899768,10570809,11359808][n],0,0,s,.895,.05,.158),i.box(9519407,.052*e,.026,s-.077,.777,.004,.007),i.part("leaf",12940369,e*(n%3-.9)*.18,.025,s+.046,.172,.003,.004,0,.019)}i.box(7550497,e*.449,-.01,0,.027,.077,1.133),i.pop(),i.box(7682342,e*.37,.767,0,.89,.038,1.105,0,0,-.566*e);for(let n=0;n<8;n++)i.box(15587509,0,.585+n*.051,e*.416,1.244-n*.154,.055,.062);i.box(Ie,e*.601,.303,.441,.048,.606,.051),i.box(Ie,e*.302,.771,.465,.786,.056,.049,0,0,-e*.565),i.box(Ie,0,.578,.463,1.31,.043,.054),i.box(Ie,0,.756,.465,.048,.36,.042),i.box(Ie,e*.618,.573,0,.048,.055,.931),i.box(Ie,e*.618,.29,-.426,.046,.58,.042);for(const n of[-.216,.198])i.box(Ie,e*.625,.346,n,.024,.158,.126)}i.box(12428150,0,.036,0,1.306,.071,.936),i.box(11819580,0,1.057,0,.064,.044,1.13),i.box(Ie,-.172,.214,.452,.257,.447,.037),i.box(mn,-.172,.207,.473,.205,.406,.035),i.box(13152393,-.172,.019,.538,.29,.04,.113),i.box(5913385,.23,1.168,-.228,.183,.038,.184),i.box(Ie,.325,.343,.454,.137,.162,.034),i.box(16771778,.239,.981,-.228,.159,.393,.15),i.box(5389867,.239,1.18,-.228,.119,.012,.116)}function cf(i){i.box(9531462,0,.037,0,1.689,.079,1.114);for(let t=0;t<11;t++){const e=(t-5)*.151,n=.187+.045*Math.sin(6.87*t);i.box(t%2?13210956:13804891,e,n*.5,0,.116,n,1.105);for(let s=0;s<5;s++){const r=(s-2)*.213,o=[15186264,15911541,16636037,15252586][(3*t+s)%4],a=Math.cos(3.41*t+s)*.021;i.box(o,e,n+a,r,.133,.066,.221,.027,0,.073),i.part("straw",16768906,e-.034,n+.034+a,r-.014,.018,.012,.114,.069,.098),i.part("leaf",16768140,e+.035,n+.049+a,r+.013,.023,.017,.121,.14,-.08)}for(const s of[-1,1])for(let r=0;r<3;r++){const o=n+.045+.036*Math.sin(t+r*4);i.box(r%2?14396768:15780216,e+.036*(r-1),o*.55,s*.544,.021,o,.034,s*.084)}}}function lf(i){i.part("rod",Ie,0,.23,0,.067,.476,.07),i.part("pine",5526574,0,1.052,0,.324,.32,.864,xt/2,.274,.025),i.shadow(0,0,.31)}function hf(i){for(let t=-1;t<=1;t++)i.box(t===0?6505516:mn,t*.164,.201,0,.159,.068,.774);for(const t of Zn){for(let e=0;e<3;e++)i.box([7489838,9396801,10055238][e],t*(.246+.016*e),.246+e*.091,0,.044,.083,.793,0,0,-.144*t);i.box(12488802,t*.284,.464,0,.051,.014,.817),i.box(af,0,.329,t*.367,.545,.26,.052),i.box(Ie,t*.163,.139,.714,.038,.054,.85,.193),i.part("hoop",Ie,.327*t,.228,0,.225,.225,.29,0,xt/2);for(let e=0;e<4;e++)i.box(mn,.327*t,.228,0,.041,.394,.026,e*xt/4)}i.part("rod",Ie,0,.228,0,.048,.786,.048,0,0,xt/2)}function uf(i){for(let t=0;t<3;t++){i.push(t===2?0:t?.486:-.486,t===2?.64:0,0,t*.021),i.part("soft",pl,0,.335,0,.95,.677,.814);for(const e of Zn)i.box(9920307,e*.257,.337,0,.054,.692,.829);i.pop()}}function Ic(i,t,e,n,s){const{kind:r,x:o,z:a,size:c,yaw:l}=t;if(s?.mode==="farm"&&(r==="hay"||r==="fence")&&s.horde.list.some(f=>f.elite&&(bt(f,t)<f.r+c*.91||f.mode==="tell"&&(f.attack==="rush"?oi(f.start,f.end,t,f.r+c*.85)<=1:bt(f,t)<=f.reach+c*.9)))){i.box(r==="hay"?pl:mn,o,.006,a,c*(r==="hay"?1.65:1),.009,r==="hay"?c:.075,0,l);return}if(r==="fence"){i.push(o,0,a,l),Ai(i,c,.79),i.pop();return}const u=a>=n&&["barn","tree"].includes(r)?Xt(Math.max(Math.abs(e-o)/(c*(r==="tree"?.55:1.07)),(a-n)/(c*2.12)),.36,1):1;if(i.push(o,0,a,l,c*u),r==="sprig"){for(let f=-1;f<=1;f++)i.part("leaf",f?9932878:12692313,f*.053,.063,.015*f,.026,.116,.02,0,f,-f*.78);i.shadow(0,0,.134,.092)}r==="tractor"&&df(i,0),r==="windmill"&&j_(i,s?s.tick/60:0),r==="bale"&&uf(i),r==="keg"&&Z_(i),r==="barn"&&Dc(i),r==="sheep"&&kn(i,"sheep",o+a),r==="tree"&&lf(i),r==="crate"&&hf(i),r==="hay"&&cf(i),r==="post"&&i.box(mn,0,.127,0,.076,.267,.075),r==="rock"&&i.part("rock",11048573,0,.025,0,.208,.174,.177,.55),i.pop()}function Y_(i,t,e,n,s,r,o,a=!1){const c=Math.min(e/9,n/9.5),l=Xt((e/n-.49)/.62,0,1),h=(f,d)=>f+(d-f)*l;function u(f,d,g=0,x=1){i.push((f-.5)*e,0,r+(d-.5)*n/Math.sin(s)-o/Math.tan(s),g,c*x)}u(h(.162,.162),h(.184,.294),-1.045,h(.925,1.05)),Dc(i),i.push(.897,0,-.76,.036,.534),Dc(i),i.pop(),i.push(1.567,0,-1.483,1.24),Ai(i,1.64),i.pop(),i.push(-.41,0,1.257,-1.25),Ai(i,.876),i.pop(),i.push(.12,0,1.593,.33),Ai(i,1.124),i.pop(),i.push(.378,0,-1.662),i.box(mn,0,.433,0,.046,.94,.041),i.box(mn,0,.784,0,.471,.049,.044);for(const f of Zn)i.box(Ie,f*.157,.823,0,.026,.081,.034);i.pop(),i.pop(),u(.197,h(.235,.362),.59,.706),cf(i),i.pop();for(const[f,d,g]of[[.092,.267,.81],[.14,.308,.81],[.215,.317,1.05],[.3,.301,.87],[.366,.27,1.02],[.277,.284,1.04],[.307,.253,.96]])u(f+.012*Math.sin(t*.31+g*17),h(d,d*1.18+.038),2.04+.18*Math.sin(f*34+t*.43),g*.405),kn(i,"sheep",t+f*6,.18),i.pop();for(const[f,d,g]of[[.79,.192,.54],[.835,.174,.865],[.909,.159,1.12],[.962,.152,.702],[.063,.867,.91],[.123,.849,1.11],[.196,.825,.79],[.166,.886,.602],[.019,.827,.743]])u(f,d+(d<.5?h(.011,.099):0),f*19,g),lf(i),i.pop();for(const[f,d,g]of[[.044,.245,.67],[.935,.203,1.33],[.882,.196,.65],[.263,.841,1.17],[.211,.852,.48],[.856,.709,.739],[.797,.76,.38],[.124,.724,.44],[.679,.841,.39]])u(f,d+(d<.5?h(.005,.082):0),f*13,g),i.part("rock",10654076,0,.032,0,.321,.264,.231,.36,.19),i.pop();if(u(.867,.832,-1.03,1.032),hf(i),i.pop(),u(.754,.78,.732),Ai(i,1.78),i.pop(),u(.914,.749,.249),Ai(i,1.69),i.pop(),u(h(.676,.666),.808,.629),Ai(i,1.06),i.pop(),!a){u(.724+.009*Math.sin(t*.36),h(.358,.377),2.114,1.494),sf(i,t,[5780258,9260082],t*4,.207),i.pop();for(let f=0;f<5;f++){const d=f*2.399+t*.83;u(.902+.043*Math.sin(d),h(.318,.393)+.038*Math.cos(d),1.03+.54*Math.cos(d),1.32),i.push(0,.224+.054*Math.cos(5*t+f),0),dl(i,t+f),i.pop(),i.pop()}for(const[f,d,g,x]of[[.194,.439,-1.02,6],[.117,.511,-1.32,4],[.844,.47,1.19,7]])for(let m=0;m<x;m++){const p=m*2.4+f*8;u(f+.052*(m%3-1)+.009*Math.sin(t*.6+p)+(m>=3?.025:0),d+h(0,.058)+.038*(Math.floor(m/3)-.5)+.009*Math.cos(t*.6+p),g+.247*Math.sin(p+t*.42),1.05),of(i,t+m),i.pop()}for(const[f,d]of[[.288,.454],[.311,.401],[.347,.427],[.258,.395],[.339,.762],[.413,.722],[.448,.695],[.375,.74],[.405,.397],[.631,.465]])u(f,d+(d<.46?h(0,.044):0),d*13),i.part("rock",8607284,0,.057,0,.094,.091,.079),i.pop()}}function q_(i,t,e){for(let n=0;n<=oe.lengthM;n+=10)if(!(Math.abs(t.s-n)>36))for(const s of Zn){const r=s*(oe.halfWidthM+.08),o=n%50===0?2.7:1.65;i.part("rod",mn,r,o/2,-n,.055,o,.055),i.part("gem",Js,r,o,-n,.105);for(let a=0;a<4;a++){const c=.075*Math.sin(e*5+a-n);i.box(n%20===0?Ps:Js,r+s*(.148+a*.275),o-.43+c,-n+.058*a,.32,.64-.134*a,.069,0,-.15*s)}}for(const[n,s]of oe.gates.entries())if(!(Math.abs(t.s-s.s)>39)){i.push(s.blockX,0,-s.s,0,1.49),i.shadow(0,0,1.7,.95),uf(i),i.box(Ps,0,.57,.47,1.75,.23,.071);for(let r=-3;r<=3;r++)i.box(Js,r*.24,.57,.516,.09,.265,.07,0,0,-.44);if(i.pop(),n>=t.gate&&!t.bonus.has(n)){i.push(s.bonusX,0,-s.s),i.shadow(0,0,.85);for(const r of Zn)i.box(16770722,r*.384,.019,1.376,.93,.022,.154,0,-r*.556);for(let r=0;r<6;r++)i.part("leaf",14061095,0,.606+.063*Math.sin(e*6),0,.69,.472,.48,0,e+r,r);for(let r=0;r<6;r++)i.part("gem",16773498,.59*Math.cos(r+e),.58+Math.sin(4*e+r)*.6,.6*Math.sin(r+e),.098);i.pop()}}if(i.push(t.player.x*.83,.04*Math.sin(18*e),-t.tractor),ff(i,-t.tractor),i.pop(),oe.lengthM-t.s<39){i.push(0,0,-100);for(let n=-14;n<=14;n++)for(let s=0;s<2;s++)i.box((n+s)%2?3482417:Js,n*.48,.015,s*.48,.48,.03,.48);for(let n=0;n<=10;n++){const s=n*xt/10;i.part("gem",n%2?8999990:10643520,6*Math.cos(s),4*Math.sin(s),-4,2.2,2,2,0,n)}i.orb(3613492,0,.12,-4.29,6,4,.98),i.part("soft",6585478,0,.11,-.75,6.8,t.phase==="result"?.14:.32,2.19),i.pop()}}function ff(i,t){i.shadow(0,1.8,2.5,3.31),i.part("soft",Ps,0,1.1,1.66,2.12,1.56,3.07),i.box(3024675,0,.99,.096,1.49,.837,.146);for(let e=-3;e<=3;e++)i.box(11184029,e*.181,1.04,0,.08,.72,.09);for(const e of Zn){i.orb(16772979,.816*e,1.55,.166,.219);for(const n of Zn){const s=n===1?.96:.68;i.push(e*1.23,s,1.93+n*.978,0,s,t/s),i.part("rod",3353378,0,0,0,1,.599,1,0,0,xt/2),i.part("rod",pl,e*.315,0,0,.57,.117,.57,0,0,xt/2);for(let r=0;r<10;r++)i.box(3156773,0,0,0,.701,2.07,.166,r*xt/10);i.pop()}}i.box(6644043,0,2.36,2.62,1.988,1.34,1.47),i.part("soft",Ps,0,3.1,2.61,2.34,.248,1.9);for(const e of Zn)i.box(Ie,e*.937,2.52,1.915,.089,1.24,.114),i.box(15521154,e*.811,2.94,1.651,.316,.138,.196);i.box(6894890,0,3.239,2.54,1.57,.04,.805),i.part("rod",16756036,.77,3.29,2.852,.144,.27,.144),i.part("rod",3158325,.68,2.24,1,.128,1.443,.128)}function df(i,t){i.push(0,0,-1.72),ff(i,t),i.pop()}function Z_(i){i.part("hive",10565663,0,.31,0,.29,.59,.29);for(const t of[.065,.485,.574])i.part("rod",Ie,0,t,0,.286,.046,.286);i.part("rod",15783828,0,.279,0,.285,.089,.285),i.part("rod",4732715,0,.615,0,.242,.028,.242),i.line(mn,0,.613,0,.115,.787,.03,.024),i.part("glint",16771484,.11,.794,.03,.112,.112,1,-1)}function j_(i,t){i.part("hive",14204298,0,.616,0,.38,1.23,.38),i.part("cone",Ps,0,1.446,0,.474,.43,.474),i.box(Ie,0,.17,.355,.175,.34,.06),i.push(0,1.12,.437,0,1,0,t*.7);for(let e=0;e<4;e++){i.push(0,0,0,0,1,0,xt*e/2),i.box(mn,0,.46,0,.049,.92,.052),i.box(Js,.096,.58,0,.132,.61,.03);for(let n=0;n<3;n++)i.box(af,.094,.346+n*.224,.016,.18,.021,.022);i.pop()}i.part("gem",Ps,0,0,.038,.103),i.pop()}const jn=16770986,mr=16759616,ml=14628889,$_=8727319,hi=i=>Xt(i,0,1);function K_(i,t,e){for(let n=-2;n<=2;n++)i.part("leaf",n%2?5057569:7159845,n*.116,.04,-.83,.17,.09,.58,.04,-n*.18),i.part("leaf",jn,n*.153,.045,-1.12,.136,.071,.21,.04,-n*.18);i.orb(6501667,0,0,0,.39,.37,.89,-.1),i.orb(13933141,0,-.13,.36,.33,.28,.56,-.15);for(const n of[-1,1]){i.push(n*.25,.14,.17,0,1,0,n*t),i.part("leaf",8472101,n*.7,0,.08,1.02,.18,.63,0,n*.07);for(let r=0;r<7;r++){const o=r/6,a=.36+o*1.12;i.part("leaf",r%2?3746082:4796970,n*a,0,-.31+o*.45,.196,.09,.77+.22*o,.05,-n*(.19+.91*o)),i.part("leaf",r%2?11099693:9589549,n*a,.073,o*.53,.18,.094,.57,.05,-n*(.21+.87*o)),i.part("leaf",r%2?16766338:15183952,n*(a-.035),.136,.11+o*.53,.1,.05,.25,.05,-n*(.21+.87*o))}i.pop();const s=e?.52:.29;i.line(14716966,n*.17,-.15,.12,n*.32,-.45,s,.074);for(let r=-1;r<=1;r++)i.line(3744801,n*.32,-.44,s,n*.32+r*.14,-.66,s+.17,.051,!0)}i.orb(16047254,0,.15,.66,.34,.32,.39),i.orb(10311981,0,.26,.58,.316,.252,.32),i.part("gem",mr,0,.06,1,.131,.14,.236,.24),i.line(4401178,0,.05,1.15,0,-.096,1.19,.075,!0);for(const n of[-1,1])i.orb(3153949,n*.224,.18,.893,.08,.07,.095),i.part("leaf",16237163,n*.2,.25,.89,.073,.049,.188,0,-n*.78)}function J_(i,t,e){const n=t.tick,s=t.player,r=n<e.lock,o=!!e.held,a=hi((n-e.lock)/(e.at-e.lock)),c=e.resolved===void 0?0:hi((n-e.resolved)/25),l=r?.4+.5*hi((n-e.began)/(e.lock-e.began)):1,h=o||e.resolved!==void 0&&e.resolved>e.at,u=h?s.x:e.x,f=h?s.z:e.z;if(!o&&e.resolved===void 0){i.push(u,0,f);const x=r?mr:ml,m=e.radius;i.part("danger",x,0,.065,0,m,1,m),i.part("gleam",jn,0,.07,0,m,1,m),i.part("gleam",x,0,.08,0,m*(1.5-.49*a),1,m*(1.5-.49*a));for(let p=0;p<4;p++){i.push(0,0,0,p*xt/2+xt/4);const M=m+.25+.13*Math.cos(n*.25);for(const E of[-1,1])i.box(jn,.13*E,.083,M,.082,.045,.41,0,E*.78);i.pop()}i.pop()}const d=o?0:(1-a)*3.9-c*4.6,g=o?s.r*2+.35:(e.dodged&&!h?.78:s.r*2+.35)+(1-a*a)*3.25+c*3.3;i.push(u+d*.75,0,f-d*.66,-.85),i.shadow(0,0,l*2.8,l*.93),i.push(0,g,0,0,1,o?.05:.27*(1-c)-c*.55),K_(i,o?.43+Math.sin(n*.37)*.51:Math.sin(n*.17)*.21+.12,o),i.pop(),i.pop()}function Q_(i,t){i.push(0,t,0),i.orb(4796714,0,0,0,.87,.99,.72),i.orb(6636859,0,.42,.15,.76,.64,.73),i.orb(12745554,0,.32,.64,.49,.34,.52,-.1),i.part("gem",13662826,0,.5,1.07,.23,.16,.17);for(const e of[-1,1]){i.orb(2366233,e*.385,.61,.74,.081,.085,.089),i.orb(jn,e*.376,.644,.796,.026),i.orb(7881266,e*.82,.34,.12,.33,.46,.36,0,0,-e*.55),i.orb(12745816,e*1.02,.62,.29,.38,.31,.31);for(let n=-1;n<=1;n++)i.line(jn,e*(1.02+n*.17),.68,.36,e*(1.1+n*.26),1.04-Math.abs(n)*.11,.65,.115,!0);for(let n=-1;n<=1;n++)i.line(3548447,e*.25,.39,.97,e*.81,.46+n*.093,.99,.017,!0)}i.pop()}function tv(i,t,e){const n=hi((t.tick-e.began)/(e.at-e.began)),s=hi((t.tick-e.at)/25),r=Math.sin(xt*hi((n-.75)*1.75+.59*s)),o=e.radius;if(i.push(e.x,0,e.z,e.yaw),n<1){i.part("path",ml,0,.06,0,o,1,fs*2);for(const a of[-1,1]){i.box(mr,o*a,.075,0,.067,.034,fs*2),i.box(16773037,o*a,.098,0,.085,.038,n*fs*2);for(const c of[-3.4,0,3.4]){const l=a*(o+.31+.22*Math.sin(t.tick*.19));for(const h of[-1,1])i.box(jn,l,.08,c+h*.22,.65,.04,.115,0,a*h*.71)}}}for(let a=0;a<24;a++){const c=a*1.84,l=(a/24-.5)*fs*2,h=Math.cos(c)*.29,u=Math.max(0,Math.sin(xt*s))*(.45+.76*(a%3));i.box(5647388,h,.067,l,.22+.21*n,.04,.83,0,-Math.sin(c)*.68);for(const f of[-1,1]){const d=(.09+.24*n)*(1-s);i.part("rock",a%2?10051643:7950386,h+f*(.42+s*(.8+a%3)),.04+u,l,d,d*.91,d*1.2,c+s*6,a),n===1&&i.part("cone",a%3?12087356:15044940,f*(o*.55+h),u*.33,l,.41,(1-s)*1.7,.38,f*.25,0,-f*.42)}}i.push(0,0,fs*(n-1)*.82+1.65,e.yaw>0?.38:-.38),i.shadow(0,0,1.73,1.33),n>.75&&Q_(i,-1.25+r*1.97),i.pop(),i.pop()}function ev(i,t,e){const n=t.tick,s=hi((n-e.began)/(e.at-e.began)),r=uu(e,n),o=hi((n-e.at)/ys);if(i.push(e.x,0,e.z),i.part("gleam",mr,0,.08,0,e.radius,1,e.radius),s<1){const a=1.25+(1-s)*2.15;i.part("danger",$_,0,.055,0,a,1,a),i.part("gleam",jn,0,.08,0,a,1,a);for(let c=0;c<12;c++)i.push(0,0,0,c*xt/6),i.box(16496965,0,.09,2.6+s,.063,.038,1.8+s*2),i.pop()}else if(r>0&&n<=e.at+ys){i.part("gleam",ml,0,.072,0,r+.22,1,r+.22),i.part("gleam",jn,0,.103,0,r,1,r);for(let a=0;a<36;a++)i.push(0,0,0,a*xt/18),i.part("rock",a%2?9391148:11821623,0,.08,r-.16,.19+.51*o,.28+.1*Math.sin(a*1.63),.27,0,a*.21),i.part("leaf",a%3?mr:jn,0,.23,r+.06,.12,.61,.14,.76),i.pop()}i.pop()}function nv(i,t){const e=t.hunts.current;e&&(e.kind==="hawk"?J_(i,t,e):e.kind==="mole"?tv(i,t,e):ev(i,t,e))}const _o=16770735,pf=16774094,ri=2825496,Vi=15380551,Ro=12664352,pn=[-1,1];function iv(i,t,e,n){i.push(0,0,0,0,1.38),kn(i,"sheep",t,Math.abs(e)),i.box(Ro,0,.405,.265,.473,.35,.12);for(const s of pn){i.push(.21*s,.54,.43,xt/2,n?1.35:1);for(let r=0;r<7;r++){const o=-.68+r*.81,a=.184-r*.011;i.part("gem",n?r%2?16767605:Vi:r%2?12423260:10317886,Math.sin(o)*a,Math.cos(o)*a,s*r*.017,.102-r*.008)}i.pop()}i.pop()}function sv(i,t,e,n,s){const r=n?5649195:7685175,o=3482666;for(const a of pn)for(const c of pn)i.push(.229*a,.355,.34*c,0,1,e*c*a*.56),i.part("gem",r,0,-.111,0,.118,.188,.127),i.part("soft",ri,0,-.31,.021,.125,.119,.174),i.pop();i.push(0,.48+Math.abs(e)*.048,0,0,1,s?.19:0),i.part("gem",r,0,0,-.09,.408,.398,.651),i.part("gem",n?8143919:9917242,0,.028,.29,.41,.437,.428);for(let a=0;a<6;a++)i.part("leaf",a%2?o:4663338,0,.297+a*.028,-.415+a*.161,.128,.12+a*.011,.221,-.61);i.line(ri,0,.118,-.61,.07,.26,-.886,.037),i.part("leaf",o,.07,.26,-.89,.06,.099,.079),i.push(0,0,.551,Math.sin(4*t)*.05),i.part("gem",r,0,0,.072,.341,.306,.342),i.part("soft",6501934,0,-.058,.302,.381,.247,.339,.21),i.part("soft",11427912,0,-.09,.471,.322,.198,.088);for(const a of pn)i.part("bead",ri,a*.075,-.088,.516,.029,.048,.014),i.part("leaf",o,a*.239,.239,.006,.131,.226,.109,-.34,0,-a*.54),i.part("gem",ri,a*.234,.075,.257,.084,.064,.071),i.part("bead",s?16731937:Vi,a*.249,.078,.306,.044),i.line(_o,a*.142,-.126,.307,a*.31,-.016,.398,.096,!0),i.part("cone",pf,a*.329,.093,.398,.077,n?.42:.265,.087,-.18,0,-a*.19);i.pop(),i.pop()}function rv(i,t,e,n,s){const r=n?2643787:4679479,o=n?7115891:8886086;for(let a=1;a<=6;a++){const c=.365-.049*a;i.part("gem",a%2?r:o,Math.sin(t*4-a*.62)*a*.045,.11+c*.31,-.35-a*.178,c,c*.61,.271)}i.part("gem",r,0,.235,0,.439,.251,.831);for(const a of pn){for(const c of pn){const l=.42*c+e*a*c*.114;i.line(r,.281*a,.21,l,.52*a,.112,l-.114,.157,!0),i.part("gem",r,.543*a,.065,l,.106,.079,.169)}for(let c=0;c<6;c++)i.part("leaf",c%2?o:6521161,.153*a,.445-Math.abs(c-3)*.026,-.59+c*.193,.111,.134,.198,-.61)}i.push(0,.17,.57,Math.sin(t*3)*.069),i.part("soft",13741927,0,-.062,.321,.499,.13,.876),i.box(7812662,0,.008,.326,.441,.034,.8),i.push(0,0,0,0,1,s?-.53:-.112),i.part("soft",r,0,.123,.288,.546,.192,.958);for(const a of pn){i.part("gem",o,.223*a,.221,.01,.118),i.part("bead",Vi,a*.23,.26,.085,.074),i.part("bead",ri,a*.23,.28,.131,.021,.063,.031),i.part("bead",ri,a*.131,.213,.669,.037);for(let c=0;c<5;c++)i.part("cone",pf,.241*a,.005,.22+c*.113,.046,c%2?.109:.162,.046,xt)}i.pop(),i.pop()}function ov(i,t,e,n,s){const r=n?6562617:9910564,o=n?11876648:12671530;for(const a of pn){for(let c=0;c<4;c++){const l=(c-1.5)*.183,h=Math.sin(t*12+c)*e*.1;i.line(r,a*.183,.173,l,a*.464,.27,l+h,.065,!0),i.line(ri,a*.46,.27,l+h,a*.65,.011,l*1.55+h,.046,!0)}i.push(a*.318,.185,.246,a*(.3+Math.sin(t*4)*.171)),i.line(r,0,0,0,0,.045,.324,.117,!0),i.part("gem",o,0,.058,.417,.192,.165,.242);for(const c of pn)i.part("leaf",r,.098*c,.063,.657,.072,.077,.237,0,-c*.22);i.pop()}for(let a=0;a<5;a++)i.part("gem",a%2?r:o,0,.237,-.37+a*.183,.324,.192,.253);for(const a of pn)i.part("bead",Vi,a*.123,.352,.492,.047);i.push(0,0,-.47,Math.sin(t*3)*.18);for(let a=0;a<7;a++){const c=a*.523;i.part("gem",a%2?r:o,0,.682-.416*Math.cos(c),-.417*Math.sin(c)+c*.133,.147-a*.007)}i.part("gem",s?15071353:7902771,0,1.08,.439,.171),i.part("cone",ri,0,.946,.577,.087,.391,.087,2.44),i.pop()}function av(i,t,e,n){const s=Xt(1-(t.until-n)/t.windup,0,1),r=s>.75?15805450:Ro;if(t.attack==="rush"){i.push(t.x,0,t.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;i.part("path",r,0,.062,o/2,t.r,1,o);for(const a of pn){i.box(_o,a*t.r,.076,o/2,.033,.021,o);for(let c=1;c<o;c++)i.box(_o,.129*a,.079,c+s*.84,.35,.013,.069,0,a*.65)}i.pop()}else for(const o of t.marks){const a=t.reach;if(i.part("danger",r,o.x,.081,o.z,a,1,a),i.part("gleam",_o,o.x,.089,o.z,a,1,a),i.part("gleam",16762986,o.x,.09,o.z,a*s,1,a*s),t.submerged){for(let c=0;c<2;c++){const l=a*((e*1.7+c*.5)%1);i.part("gleam",12642778,o.x,.095,o.z,l,1,l)}for(const c of pn)i.part("gem",3360044,o.x+c*.215,.15,o.z,.144),i.part("gem",Vi,o.x+c*.215,.238,o.z+.055,.062)}else if(t.attack==="acid"&&s>.36){const c=(s-.36)/.64;i.orb(11850820,t.x+(o.x-t.x)*c,.18+Math.sin(c*xt)*2.63+.86*(1-c),t.z+(o.z-t.z)*c,.196)}}}function Kh(i,t,e,n){const s=t.mode==="tell",r=t.mode==="charge";s&&av(i,t,e,n);let o=t.x,a=t.z,c=0;if(t.submerged){const d=Xt(1-(t.until-n)/t.windup,0,1),g=Xt(d*1.38,0,1);o+=(t.end.x-t.aim.x*t.jawOffset-t.x)*g,a+=(t.end.z-t.aim.z*t.jawOffset-t.z)*g,c=Math.min(1,Math.sin(Math.PI*d)*1.7)*t.r*.84,i.part("danger",3237724,o,.04,a,1.67*t.r,1,1.27*t.r);for(let x=0;x<8;x++){const m=(.92+.44*Math.sin(e*10+x))*t.r;i.part("gem",13298907,o+Math.sin(x*2.4)*m,.07+.07*Math.cos(x+e*15),a+Math.cos(x*2.4)*m,.062)}}const l=t.guardian,h=Math.sin(e*(r?27:12)+t.id)*(r?1:s?.21:.55),u=(l?1.75:1)*(t.kind==="croc"?.91:1),f=t.kind==="croc"?Xt((n-t.sweepAt+11)/17,0,1)*xt*2:0;if(i.push(o,0,a,Math.atan2(t.aim.x,t.aim.z)+f,u),i.shadow(0,0,.54,t.kind==="croc"?1.24:.81),l&&!t.submerged&&i.part("gleam",t.phase===2?Ro:Vi,0,.056,0,.85,1,.85),i.push(0,-c+(t.mode==="emerge"?-Math.max(0,(t.until-n)/55):0)+Math.abs(h)*.056,0,0,1,t.hurt>3?-.16:s&&t.attack==="rush"?.15:0),t.kind==="ram"?iv(i,e,h,l):t.kind==="boar"?sv(i,e,h,l,s):t.kind==="croc"?rv(i,e,h,l,s||t.mode==="recover"):ov(i,e,h,l,s),l){const d=t.kind==="croc"?.47:t.kind==="boar"?.976:t.kind==="ram"?1.04:.49;i.push(0,d,t.kind==="croc"?.55:t.kind==="scorpion"?.29:.42);const g=t.phase===2?16740892:Vi;i.part("hive",g,0,0,0,.218,.097,.218);for(let x=0;x<5;x++){const m=x*2*xt/5;i.part("cone",g,Math.sin(m)*.185,.124,Math.cos(m)*.185,.102,.229,.102,.17,m)}i.part("gem",Ro,0,.067,.199,.061),i.pop()}if(i.pop(),r||s&&t.attack==="rush")for(let d=0;d<6;d++){const g=(e*3+d*.234)%1;i.part("rock",d%2?13610089:14993801,(d%2?1:-1)*(.35+g*.17),g*.31,-.6-g*(r?1.13:.34),.125*(1-g))}i.pop()}function cv(i,t,e,n){for(const s of t.world.pools){const r=s.r*Xt((s.until-t.tick)/24,0,1);i.part("danger",7439135,s.x,.047,s.z,r,1,r),i.part("gleam",14017100,s.x,.049,s.z,r,1,r);for(let o=0;o<5;o++){const a=(e*1.7+o*.621)%1;i.orb(12836691,s.x+Math.sin(o*3.6)*r*.65,.07+a*.3,s.z+Math.cos(o*3.6)*r*.65,.109*(1-a))}}for(const s of t.world.animals)s.hp>0&&n(s.x,s.z,s.mode==="tell"?10:2)&&Kh(i,s,e,t.tick);t.world.chief&&Kh(i,t.world.chief,e,t.tick)}const kc=16768648,Jh=12707827;function lv(i,t,e){for(const n of t.encounters.weather.ice){const s=n.at-t.tick,r=n.r;if(i.push(n.x,0,n.z),s>0){const o=1-s/Ia;i.part("danger",12989213,0,.052,0,r,1,r),i.part("gleam",kc,0,.055,0,r,1,r),i.part("gleam",16774083,0,.058,0,o*r,1,o*r);for(let a=0;a<4;a++){const c=a*xt/2;i.box(kc,Math.sin(c)*r,.066,Math.cos(c)*r,.095,.027,.31,0,c)}if(s<41){const a=.17+7.8*(1-(1-s/41)**2);i.part("gem",Jh,0,a,0,r*.53,r*.71,r*.53,e*6,n.x,e*3),i.part("glint",16777215,.21,a+.24,.26,.28,.26,1,-1,0,e),i.line(15399679,0,a+.38,0,.1,a+1.95,0,.06,!0)}}else{const o=(r+.14)*Xt((168+s)/18,0,1);i.part("danger",3758429,0,.034,0,o,1,o),i.part("gleam",11589578,0,.043,0,o,1,o);for(let a=0;a<5;a++){const c=Xt(-s/30,0,1),l=a*2.4+n.z,h=c*o*(.52+a%3*.23),u=.14*(1-.56*c);i.part("rock",Jh,h*Math.sin(l),u+Math.sin(xt*c)*(.71+a*.16),h*Math.cos(l),u,u,u,c*5,l)}}i.pop()}}function hv(i,t,e,n){for(const s of t.world.traps){if(!n(s.x,s.z,3))continue;i.push(s.x,0,s.z,s.offset);const r=s.r,o=s.kind==="bog",a=s.kind==="vent",c=fu(s,t.tick),l=c>=179,h=o?4808485:a?c>115?12859156:6170907:9122848;i.part("danger",h,0,.021,0,r,1,r),i.part("gleam",o?12372572:a&&c>115?16751160:7616288,0,.035,0,r,1,r);for(let u=0;u<13;u++){const f=u*2.4,d=r*(.22+u%5*.176),g=Math.sin(f)*d,x=Math.cos(f)*d;if(o)if(u%3){const m=(e*.5+u/7)%1,p=Math.sin(xt*m)*.119;i.part("gem",u%2?12508755:13757085,g,.028+m*.113,x,p,p*.7,p)}else{i.push(Math.cos(f)*r,0,Math.sin(f)*r,f);for(let m=-1;m<2;m++)i.part("leaf",m?6843942:11707202,.11*m,.21,0,.091,.077,.59,1.05,f,m*.5);i.pop()}else if(a){if(i.part("rock",u%2?6765612:8802617,Math.sin(f)*r*.85,.049,Math.cos(f)*r*.85,.26,.16,.2,0,f),c>115){const m=(e*2+u*.24)%1;i.part("cone",u%2?15290648:16759347,g,l?m*.86:.07,x,l?.24:.08,l?1+m:.12,l?.24:.08,.08,f)}}else i.part("leaf",u%2?4671777:7365153,g,.12,x,.36,.16,.63,.18,f),i.part("cone",12138528,g,.26,x,.123,.55,.123,.39,f),i.part("cone",kc,g+Math.sin(f)*.09,.47,x+Math.cos(f)*.09,.061,.23,.061,.39,f)}i.pop()}cv(i,t,e,n),lv(i,t,e),nv(i,t)}const uv=new L(0,1,0),Si=new L,Qh=new Ke,tu=new Ke,gr=16764245,Un=16773313,fv=7954741;function dv(i,t){const e=t.player;Qh.fromArray(e.rot);for(const{o:n,local:s}of t.harvest.cargo){if(Si.fromArray(s).applyQuaternion(Qh),Si.y<-.42)continue;const r=Xt((.17-Si.y)/.59,0,1),o=e.r*.916-r*r*n.size*1.5;tu.setFromUnitVectors(uv,Si),i.push(e.x+o*Si.x,e.r+o*Si.y,e.z+o*Si.z,0,1,0,0,tu),Ic(i,{...n,x:0,z:0},100,100),i.pop()}}function pv(i,t,e){for(const n of t.harvest.scars)if(e(n.x,n.z,2)){i.push(n.x,0,n.z,n.yaw),i.shadow(0,0,n.size*.83,n.kind==="fence"?.2:n.size*.56);for(let s=0;s<5;s++)i.part("leaf",s%2?fv:ai[n.kind].color,Math.sin(s*2.21)*n.size*.47,.014,.2*Math.cos(s*3),.041,.016,.128,0,s*4.5);i.pop()}for(const{o:n,tick:s}of t.harvest.debris){const r=Xt((t.tick-s)/40,0,1),o=ai[n.kind].color,a=n.kind==="keg";for(let c=0;c<16;c++){const l=c*2.4+n.x,h=(.21+c%5*.34+Number(a))*(.23+r*1.6),u=.086+Math.max(0,Math.sin(xt*r))*(.44+c%6*.244),f=1-r*r;i.part(c%2?"block":"rock",c%4===0?Un:o,n.x+h*Math.sin(l),u,n.z+h*Math.cos(l),.075*f,.053*f,(c%2?.36:.081)*f,r*9+c,l,r*5)}r<.6&&i.part("gleam",a?16745263:Un,n.x,.033,n.z,.37+r*2.9,1,.37+r*2.9)}}function mv(i,t,e){const n=t.player,s=n.flight;if(!s&&n.wind<Ss)return;const r=s?s.power:Fc(n),o=r===1?gr:Un,a=.047*Math.cos(e*12),c=n.r+.1+a;if(i.part("gleam",o,n.x,.048,n.z,c,1,c),s){for(let h=0;h<11;h++){const u=.41+h%3*.197+(e*6+h*.113)%1,f=(h%2?1:-1)*(.53+h%5*.12)*n.r,d=n.x-s.dir.z*f-s.dir.x*n.r*.71,g=n.z+s.dir.x*f-s.dir.z*n.r*.71,x=n.r*(.21+h%4*.29);i.line(h%2?gr:Un,d,x,g,d-u*s.dir.x,x,g-u*s.dir.z,.023,!0)}return}i.push(n.x,0,n.z,Math.atan2(n.fx,n.fz));const l=Na(r);i.part("path",15119449,0,.03,l/2,n.r*.85,1,l);for(const h of[-1,1]){i.box(o,h*n.r*.85,.042,l/2,.022,.015,l);for(let u=n.r+e*1.3%.7;u<l-.44;u+=.7)i.box(o,h*.119,.056,u,.303,.013,.063,0,h*.64);i.box(o,h*.214,.056,l-.152,.571,.023,.115,0,h*.67)}i.pop();for(let h=0;h<14;h++){const u=h*2.4+e,f=(h/14+e*1.64)%1,d=n.r+.92*(1-f);i.part("leaf",o,n.x+Math.sin(u)*d,f*n.r,n.z+Math.cos(u)*d,.034,.044,.19,-.32,u)}}function gv(i,t,e){const{charge:n,pieces:s}=t.encounters.traffic;for(const f of s){const d=t.tick-f.born,g=Xt(d/27,0,1),x=f.from.x+(f.x-f.from.x)*g,m=f.from.z+(f.z-f.from.z)*g;i.push(x,0,m,d*.057);const p=.25+.04*Math.sin(e*(d>235?24:8));i.part("gleam",gr,0,.046,0,p,1,p),i.push(0,(1-g)*.41+.94*Math.sin(g*xt),0,0,1.44),No(i,"pat"),i.part("glint",Un,0,.37,0,.107,.107,1,-1,0,e),i.pop(),i.pop()}if(!n||n.phase==="clear")return;const r=Math.atan2(n.dir.x,n.dir.z),o=n.phase==="tracking",a=n.phase==="running",c=n.kind==="tractor",l=o?16756264:14034190,h=n.length-n.travel,u=n.at(0);if(h>0&&!n.outcome){i.push(u.x,0,u.z,r),i.part("path",l,0,.037,h/2,n.width,1,h);for(const f of[-1,1]){i.box(l,f*n.width,.049,h/2,.062,.012,h);for(let d=.82+e*(o?1.4:3.7)%1.62;d<h;d+=1.62)i.box(o?16768901:Un,f*.225,.062,d,.59,.014,.115,0,f*.66)}i.pop()}for(const f of n.offsets){const d=n.at(f);i.push(d.x,0,d.z,r);const g=Math.sin(e*32+f);c?(i.push(0,o?g*.018:0,0,xt,.55),df(i,n.travel*1.8),i.pop()):(i.shadow(0,0,.41,.68),i.push(0,a?Math.abs(g)*.096:0,0,0,.87,a?g*.098:0),kn(i,"cow",e*(a?1.9:1)+f,1),i.pop());for(let x=0;x<(a?8:3);x++){const m=(e*(a?3.3:1.7)+x*.38)%1,p=(x%2?1:-1)*(c?.63:.27),M=(1-m)*(a?.21:.097);i.part("rock",x%3?15454876:11901545,p*(.96+m*.71),.135+m*.46,-n.radius-m*(a?1.72:.58),M)}i.pop()}}function xv(i,t,e){const n=t.encounters,s=n.active,r=t.player,o=t.tick-n.began;if(s){if(s==="storm"){for(let a=0;a<125;a++){const c=(a*.381+e*1.74)%1,l=r.x+Math.sin(a*75)*11+c,h=r.z+Math.sin(a*43)*11;i.line(15723213,l,4-c*4,h,l-.126,4.46-c*4,h,.014,!0),c>.93&&i.part("gleam",Un,l,.036,h,.111,1,.081)}return}for(const[a,c]of n.points.entries()){if(c.gone)continue;const{x:l,z:h}=c,u=Math.max(0,c.delay-o);if(u>45)continue;const f=(s==="swarm"?.22:.49)+.052*Math.cos(e*6+a);if(i.part("gleam",s==="swarm"?11748644:gr,l,.027,h,f,1,f),s==="swarm"){if(u)continue;i.push(l,.31+Math.sin(e*9+a)*.093,h,c.a+xt,1.88),dl(i,e+a),i.pop()}else if(s==="shower")i.push(l,3*(u/45)**2,h,0,1.45),No(i,"pat"),i.part("glint",gr,0,.39,0,.123,.123,1,-1,0,e),i.pop();else{if(i.push(l,0,h,c.a),i.shadow(0,0,.49,.48),s==="gold"){kn(i,"gold",e,1,!1,!0);for(let d=0;d<4;d++)i.part("glint",Un,.39*Math.sin(e*4+d*1.57),.52+.16*Math.sin(e*6+d),.41*Math.cos(e*4+d*1.57),.065,.065,1,-.89,-c.a)}else{i.part("gem",10248757,0,.29,-.11,.295,.298,.291),i.part("tegmen",4668225,0,.211,.21,.197,.144,.272),i.part("mantle",6767157,0,.163,.43,.181,.118,.111);for(const d of[-1,1]){for(let g=0;g<3;g++)i.line(3220001,d*.1,.19,.15+g*.097,d*.316,.017,.12+g*.176+.052*Math.sin(e*22+d*g),.027);i.part("gem",Un,d*.11,.22,.5,.026)}}i.pop()}}}}function _v(i,t,e,n){const s=t.player;pv(i,t,n),hv(i,t,e,n),xv(i,t,e),gv(i,t,e),mv(i,t,e);for(let r=0;r<s.forms.flock*2;r++){const o=t.fire.bird(r);i.push(o.x,0,o.z,t.tick*.039+r*xt/s.forms.flock+xt*.5,.61),kn(i,"hen",e+r,1),i.pop()}for(const r of t.fire.eggs)i.orb(Un,r.x,.34+.61*Math.sin(r.age/16*xt),r.z,.077);for(const r of t.fire.clouds){const o=(.62+s.forms.gas*.22)*Math.min(1,(r.until-t.tick)/38);i.part("danger",6978612,r.x,.031,r.z,o,1,o);for(let a=0;a<3;a++){const c=(e+a*.31+r.z+50)%1;i.part("gem",11648076,r.x+.4*Math.sin(a*2),c*.48,r.z+.42*Math.cos(a*2),.082*o*(1-c))}}dv(i,t)}const Ri=16773053,Ta=11743512,vv=4007450;function Mv(i,t,e){const n=t.until-e<18,s=n?14235667:12011556;if(t.attack==="rush"){const{x:r,z:o}=t.start,a=Math.atan2(t.aim.x,t.aim.z);i.push(r,0,o,a),i.part("path",s,0,.023,t.reach/2,t.r,1,t.reach||.001);for(const c of[0,t.reach])i.part("danger",s,0,.022,c,t.r,1,t.r);for(const c of[-1,1])i.box(Ta,c*t.r,.033,t.reach/2,n?.049:.024,.009,t.reach||.001),t.reach>1&&i.box(15245402,c*.19,.034,t.reach-.41,.47,.009,.056,0,c*.64);i.pop()}else{const r=t.attack==="acid"?t.end:t;i.push(r.x,0,r.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;if(t.attack==="fan"||t.attack==="slash"){i.part(t.attack,s,0,.021,0,o,1,o);for(const a of[-1,1])i.push(0,0,0,a*t.angle/2),i.box(Ta,0,.032,o/2,.038,.01,o),i.pop()}else i.part("danger",s,0,.022,0,o,1,o),i.part("gleam",n?Ri:Ta,0,.023,0,o,1,o);i.pop()}}function yv(i,t,e,n){const s=Math.atan2(-t.aim.x,-t.aim.z),r=t.kind==="king";if(t.mode==="burrow"||t.mode==="emerge"||t.mode==="break"){const a=t.r*(1+.16*Math.sin(12*e));i.part("gleam",7488561,t.x,.021,t.z,a,1,a);for(let c=0;c<7;c++)i.part("rock",7885619,t.x+a*Math.cos(4*c),.06+.13*Math.sin(8*e+c),t.z+a*Math.sin(4*c),a*.22);if(t.mode==="burrow")return}t.mode==="tell"&&Mv(i,t,n);const o=t.mode==="tell"?-.18:t.mode==="recover"?.11:0;if(i.push(t.x,t.mode==="emerge"?-Math.max(0,(t.until-n)/60):0,t.z,s,t.elite?r?2.23:1.55:t.r*6.79,o),t.elite){if(sf(i,e,t.hurt>3?[11300940,16768412]:r?[3220257,t.phase===1?5522237:8862760]:[5713953,9324848],e*11,t.mode==="charge"?1:.42),r){for(const a of[-1,1])t.phase===1?(i.box(12949606,a*.119,.405,.13,.027,.026,.241,.04,-a*.27,-a*.37),i.box(13412725,a*.073,.397,-.192,.024,.026,.147,-.29,a*.21)):i.box(15899477,a*.107,.404,.124,.026,.027,.124,0,a*.33,-a*.43),i.part("cone",10779472,.184*a,.391,-.11,.062,.229,.061,-.34,0,-a*.54),i.part("gem",16028994,.132*a,.267,-.341,.035,.02,.036);i.part("horn",3418151,0,.147,-.558,.182,.394,.333),i.box(11440741,0,.461,-.863,.071,.048,.073,.37)}}else{if(of(i,e+t.id),t.kind==="guard"){i.part("neck",9519145,0,.112,-.07,.081,.068,.092);for(const a of[-1,1])i.line(12683345,.04*a,.087,-.136,.024*a,.163,-.218,.023,!0)}t.kind==="spit"&&(i.part("gem",7636789,0,.133,.112,.086,.087,.096),i.part("rock",14143621,0,.203,.113,.042)),i.shadow(0,0,.13,.2)}i.pop()}function Sv(i,t,e,n){for(const r of t.items){if(r.taken||!n(r.x,r.z))continue;const o=r.kind==="hen"||r.type==="animal",a=!o&&r.type!=="food",c=a?.066+.045*Math.sin(4*e+r.id):0;a&&(i.part("gleam",t.player.u>=r.need?Ri:9664072,r.x,.022,r.z,.449,1,.449),i.shadow(r.x,r.z,.48,.48)),i.push(r.x,c,r.z,o?r.angle:a?.37+.32*Math.sin(e+r.id):r.id*1.71,o||a?fl(r.kind):1),a||i.shadow(0,0,r.r*1.3,r.r*1.61),o?kn(i,r.kind,e+r.id,r.kind==="hen"&&t.henState!=="idle"?1:.13,!!t.peck,t.henState==="flee"&&r.kind==="hen"):a?Pc(i,r.kind,e):No(i,r.kind),i.pop()}for(const r of t.horde.list)n(r.x,r.z,r.elite?8:1)&&yv(i,r,e,t.tick);let s=0;for(const r of t.fire.shots){const o=r.kind,a=Math.atan2(-r.d.x,-r.d.z),c=r.age/r.life;if(!(r.age>r.life))if(o==="venom"||o==="hive"){if(++s>5)continue;i.push(r.x,.49+.196*Math.sin(e*12+r.index),r.z,a,1.37),dl(i,e+.31*r.index),o==="venom"&&i.part("gem",10004794,0,0,.095,.059),i.pop()}else if(o==="hen"||o==="bombEgg"){i.push(r.x,.364+(o==="hen"?.22*Math.max(0,1-c):1.42*Math.sin(xt*c)),r.z,a,o==="hen"?1:1.54),i.orb(Ri,0,0,0,.063,.068,.095);for(const l of[-1,1])i.line(Ri,.027*l,0,.11,.03*l,0,.57,.013,!0);o==="bombEgg"&&i.line(vv,0,.04,0,.074,.166,0,.014),i.pop()}else{const l=!!r.speed;i.push(r.x,l?0:.27+1.4*Math.sin(c*xt),r.z,a+xt/2,l?.68:.54),Pc(i,o,e*4),i.pop()}}for(const r of t.fire.flashes){const o=r.life/r.total,a=r.r*(1-.48*o);if(r.kind==="hit"){const c=r.r*(.85+.58*o)*Math.min(1,3*o);i.part("glint",12934194,r.x,.334,r.z,c,c,1,-.88,0,.29),i.part("glint",16773045,r.x,.357,r.z,c*.75,c*.75,1,-.88,0,.27);for(let l=0;l<4;l++){const h=l*1.64+r.x,u=r.r*(1.12+(1-o)*1.61);i.part("rock",l%2?16768138:9851953,r.x+Math.cos(h)*u,.23+.23*(1-o),r.z+Math.sin(h)*u,.052*o)}}else if(r.kind==="rod"||r.kind==="storm"){const c=r.to;let l=r.x,h=r.z;for(let u=1;u<=5;u++){const f=r.x+(c.x-r.x)*u/5+(u<5?.096*Math.sin(u*4):0),d=r.z+(c.z-r.z)*u/5;i.line(16772516,l,.39,h,f,.39,d,.024*o+.006),l=f,h=d}}else{const c=r.kind==="mushroom"||r.kind==="venom",l=c?9146439:r.kind==="barrel"||r.kind==="bombEgg"?13723437:Ri;i.part("gleam",l,r.x,.04,r.z,a,1,a),(c||l!==Ri)&&i.part("danger",l,r.x,.028,r.z,a,1,a);for(let h=0;h<12;h++){const u=h*xt/6+o;i.part("leaf",l,r.x+a*Math.sin(u),.099+.39*o,r.z+a*Math.cos(u),.033,.052,.26*o,0,u+(r.kind==="wind"?xt/2:0))}}}if(t.player.immune&&t.player.immune<60&&t.tick%12<7){const r=t.player;i.part("gleam",Ri,r.x,.033,r.z,r.r*1.04,1,r.r*1.04)}}const bi=74;function bv(){const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d"),e=an(47);t.fillStyle="#74502c",t.fillRect(24,0,80,512);for(let s=0;s<520;s++){t.globalAlpha=.24+e()*.54;const r=e()>.5?12+e()*14:99+e()*14;t.fillRect(r,e()*546-32,1+e()*6,2+e()**3*62)}t.globalCompositeOperation="destination-out";for(let s=0;s<380;s++)t.globalAlpha=.06+e()*.23,t.fillRect(e()*128,e()*572-60,.6+e()*6,2+e()*59);const n=new Jc(i);return n.colorSpace=sn,n.wrapT=rr,n}class Ev{points=[];geo=new ke;pos=new $e(new Float32Array(bi*6),3);uv=new $e(new Float32Array(bi*4),2);color=new $e(new Float32Array(bi*8),4);mesh=new Ze(this.geo,new Xi({map:bv(),vertexColors:!0,transparent:!0,opacity:.58,side:dn,depthWrite:!1}));constructor(){this.geo.setAttribute("position",this.pos),this.geo.setAttribute("uv",this.uv),this.geo.setAttribute("color",this.color);const t=[];for(let e=2;e<bi*2;e+=2)t.push(e-2,e-1,e,e,e-1,e+1);this.geo.setIndex(t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2}update(t,e,n,s,r){if(r&&(this.points=[]),s&&this.points.length===0)for(let o=bi-1;o>=0;o--){const a=o/(bi-1);this.points.push({x:t-6.29*a+1.58*Math.sin(a*3.82)*a,z:e+4*a+6*a*a,r:.56,d:(1-a)*12})}if(!s){const o=this.points.at(-1),a=o?Math.hypot(t-o.x,e-o.z):0;(!o||a>.096)&&(this.points.push({x:t,z:e,r:n*.84,d:(o?.d??0)+a}),this.points.length>bi&&this.points.shift())}for(let o=0;o<this.points.length;o++){const a=this.points[o],c=this.points[o-1]??a,l=this.points[o+1]??a,h=l.x-c.x,u=l.z-c.z,f=o/(this.points.length-1||1),d=a.r*(.31+.53*f)/(Math.hypot(h,u)||1);for(let g=0;g<2;g++){const x=2*o+g,m=(g*2-1)*d;this.pos.setXYZ(x,a.x+u*m,.006,a.z-h*m),this.uv.setXY(x,g,a.d*.47),this.color.setXYZW(x,1,1,1,Math.sqrt(f))}}this.geo.setDrawRange(0,Math.max(0,this.points.length-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=this.color.needsUpdate=!0}}const wv=new L(7.25,8.9,-2.84);class Tv{scene=new Y0;cam=new al(-4,4,4,-4,.1,120);renderer;sun=new Np(16774633,3.06);grass=$h(!1);road=$h(!0);farmSet=Da(!1).filter(t=>!hu(t)&&Math.abs(t.x)<12&&Math.abs(t.z)<16);trackSet=Da(!0);p=new R_;trail=new Ev;staged=!1;w=0;h=0;span=0;time=0;fixture=!1;low=!1;race=!1;dust=[];rnd=an(1022);lastDust=0;constructor(t){this.renderer=new M_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hc,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=.36,Object.assign(this.sun.shadow.camera,{near:.2,far:85}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.015,this.scene.background=new Jt(11642472),this.scene.add(this.p.group,this.trail.mesh,this.grass,this.road,new Dp(16774887,16768188,1.16),this.sun,this.sun.target),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.low?1:1.5)),this.renderer.setSize(this.w,this.h,!1),this.span=0}quality(t){this.low=t,t&&(this.dust.length=0),this.sun.castShadow=!t,this.renderer.shadowMap.enabled=!t,this.scene.traverse(e=>{e instanceof Ze&&(e.material.needsUpdate=!0)}),this.resize()}effect(t,e=.42){if(t.kind==="ouch"||t.kind==="fallen"||t.kind==="erode"){const s=this.low?6:t.kind==="fallen"?25:Math.min(18,5+Math.ceil(-t.delta/40));for(let r=0;r<s;r++){const o=this.rnd()*2*xt,a=1.4+this.rnd()*2.7;this.dust.push({x:t.x+Math.cos(o)*e*.9,z:t.z+Math.sin(o)*e*.9,vx:Math.cos(o)*a,vz:Math.sin(o)*a,y:Math.max(.22,e*(.65+this.rnd()*.6)),t:0,color:r%3===0?11631431:6897959})}return}if(this.low||!["kill","pickup","bonus","hen","break","won","fuse","repel","spill"].includes(t.kind))return;const n=t.kind==="hen";for(let s=0;s<(["won","break","fuse","spill","repel"].includes(t.kind)?25:n?7:5);s++)this.dust.push({x:t.x,z:t.z,vx:this.rnd()*3-1.5,vz:this.rnd()*3-1.5,y:.5+this.rnd()*.6,t:0,color:n?16777215:t.kind==="kill"||t.kind==="break"||t.kind==="spill"?7815975:15189123})}project(t,e,n){const s=new L(t,e,n).project(this.cam);return{x:(s.x+1)*.5*this.w,y:(1-s.y)*.5*this.h}}render(t,e,n){const s=this.p,r=t.player,o=t.phase==="ready",a=this.w/this.h,c=t.mode==="downhill"&&!o,l=this.race!==c||!this.span||o;this.race=c,this.time+=e;const h=this.time;(o||l)&&(this.dust.length=0);const u=!!(t.horde.king||t.world.chief),f=r.r+Math.max(0,nd-r.r)*.22,d=c?Math.max(Tn.escape.minWidthM,a*Tn.escape.heightM):o?Math.max(Tn.ready.minWidthM,a*Tn.ready.heightM):this.fixture?Math.max(Fn.minWidth,r.r*2/Fn.diameterRatio,a*9.8):u?Math.max(Fn.bossWidth,a*14.8,f*7.6):Math.max(a>1?a*14.7:0,Fn.minWidth,Tn.wide.minWidthM,r.r*2/Fn.diameterRatio,f*Tn.wide.widthPerRadius,a*(Tn.wide.heightM+r.r*Tn.wide.heightPerRadius)),g=t.encounters.traffic.charge||t.hunts.current,x=g?Math.max(d,16,a*15.4):r.flight||r.wind>=12?Math.max(d,13.5,a*13):d;this.span=l||this.staged?x:this.span+(x-this.span)*(1-Math.exp(-e/(g?.2:r.wind||r.flight?.age?.14:u?.2:Fn.zoomSec)));const m=this.span,p=m/a,M=(c?Tn.escape.pitchDeg:o?Tn.ready.pitchDeg:Fn.pitch)*xt/180,E=o?a>1?.49:.556:c?t.result?.end==="home"?.54:.622:Fn.target[1],_=!c&&r.speed>.03?Math.min(m*.041,.34)*Xt(r.speed/2,0,1):0,A=r.flight?.home??r,R=c?0:(r.x+A.x)*.5+(r.flight?0:_)*r.fx-(o?0:(Fn.target[0]-.5)*m),C=(r.z+A.z)*.5-(E-.5)*p/Math.sin(M)+(r.flight?0:_)*r.fz,U=o?1:r.r;this.trail.update(r.x,r.z,r.r,o||this.fixture,o!==this.staged||l&&!o),this.staged=o,Object.assign(this.cam,{left:-m/2,right:m/2,top:p/2,bottom:-p/2}),this.cam.position.set(R,U+40*Math.sin(M),C+40*Math.cos(M)),this.cam.lookAt(R,U,C),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.sun.target.position.set(R,0,C),this.sun.position.copy(wv).multiplyScalar(2.36).add(this.sun.target.position);const S=Math.max(m*.68,p*.94,5);Object.assign(this.sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S}),this.sun.shadow.camera.updateProjectionMatrix(),this.road.visible=c,this.grass.visible=!c,this.grass.position.set(Math.round(R/24)*24,0,Math.round(C/32)*32),s.reset();const b=(w,I,H=1)=>Math.abs(w-R)<m*.5+H&&Math.abs(I-C)<p*.5/Math.sin(M)+H;if(o||this.fixture)Y_(s,h,m,p,M,C,U,this.fixture);else for(const w of c?this.trackSet:this.farmSet)b(w.x,w.z,w.kind==="rock"?.9:w.size*2.6)&&Ic(s,w,r.x,r.z,t);if(!c&&!o){if(!this.fixture)for(const w of t.harvest.pieces)!w.gone&&b(w.x,w.z,w.size*2.65)&&Ic(s,w,r.x,r.z,t);this.fixture||_v(s,t,h,b),Sv(s,t,h,b)}if(c&&q_(s,t,h),W_(s,r,h,t.tick,n,o?1:0,t.slots),!this.low){if(this.lastDust>h&&(this.lastDust=h),o)for(let w=0;w<9;w++){const I=(h*.59+w*.11)%1;s.part("rock",15718820,r.x-1.56-I*1.32,.076+I*.249,r.z+1.41+I*1.21+.137*Math.sin(32*I+w),.15*(1-I),.128*(1-I),.134*(1-I),w,h)}if(!r.flight&&r.speed>1&&h-this.lastDust>(r.boost?.024:.098)&&!t.result){this.lastDust=h;const w=ko(r.r)+Xe*.46;for(const I of[-1,1])this.dust.push({x:r.x-r.fx*w-r.fz*I*(.34*Xe),z:r.z-r.fz*w+r.fx*I*(.34*Xe),vx:I*.51,vz:-r.fz*.46,y:.035,t:0,color:15587240})}}if(this.dust.length){this.dust=this.dust.filter(w=>w.t<.54);for(const w of this.dust){w.t+=e,w.x+=w.vx*e,w.z+=w.vz*e;const I=w.color===6897959||w.color===11631431,H=Xt(1-w.t/.54,0,1),Y=I?Math.max(.04,w.y+w.t*(1.6-12*w.t)):w.y+w.t*(w.y>.1?3.6-w.t*5:.46);w.color===16777215?s.orb(w.color,w.x,Y,w.z,.05*H,.158*H,.034*H,h,w.t,h*6):I?s.part("rock",w.color,w.x,Y,w.z,.14*H,.1*H,.11*H,w.vx+w.t*5,w.vz):s.part("gem",w.color,w.x,Y,w.z,.092*H)}}s.flush(),this.renderer.render(this.scene,this.cam)}}const En={hen:'<path d="M6 20l8 5-4-9 10 6 8 1 7-13 4 1 2-5 3 5 4 2-4 4-3 18-6 5-1 5 5 2h-9v-6h-5l-2 4 3 2h-8l3-8-6-4-9-3 5-1-9-7 8 3Z"/><circle cx="40" cy="14" r="1.4" fill="#453021"/>',hive:'<path d="M15 11q11-15 22 0zm-5 9 4-7h24l4 7zM7 29l2-7h34l2 7zM6 38l1-7h38l1 7H35q-3-10-8 0zm0 2h21v6H6zm29 0h11v6H35z"/>',barrel:'<path d="M10 9q16-8 32 0v5H10zm0 8h32v16H10zm0 19h32v7q-15 6-32 0z"/>',mushroom:'<path d="M5 27C0 7 47-9 48 27q-6 5-14 2l-3-4H20l-2 4q-10 3-13-2ZM21 28h10l3 17-17 1Z"/><circle cx="18" cy="16" r="4" fill="#79543a"/><circle cx="34" cy="21" r="3" fill="#79543a"/>',cactus:'<path d="M20 46V35H8V17h7v10h5V8q5-10 11 0v12h6V11h7v17H31v18Z"/>',wheel:'<circle cx="26" cy="26" r="18" stroke="currentColor" stroke-width="6" fill="none"/><path stroke="currentColor" stroke-width="4" d="M26 9v34M9 26h34M14 14l24 24M38 14 14 38"/>',mill:'<path d="M23 26 8 17 17 4l10 18 10-15 11 10-18 9 15 10-10 11-9-17-9 15-12-10zm1 4h4v19h-4Z"/>',rod:'<path d="M28 3 10 28h12l-4 21 25-31H30l8-15Z"/>',reach:'<path fill="none" stroke="currentColor" stroke-width="9" d="M12 8v20a14 14 0 0 0 28 0V8"/>',speed:'<path d="M17 8h15l-3 18q16-1 17 14H11Zm-11 9h11v4H6zm-3 8h13v4H3z"/>',shell:'<path d="M26 4 45 12q1 25-19 36Q6 38 7 12Z"/>',breath:'<path d="M6 11h29v6H6zm0 12h40v6H6zm0 12h23v6H6Z"/>',drift:'<path d="M7 26A19 19 0 1 1 31 45l-1-8a11 11 0 1 0-15-11h8L11 40 1 26Z"/>',aim:'<circle cx="26" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 2h4v15h-4zm0 33h4v15h-4zM2 24h15v4H2zm33 0h15v4H35z"/>',plus:'<path d="M21 7h10v14h14v10H31v14H21V31H7V21h14Z"/>',bite:'<path d="M25 2l7 15 16-4-10 14 10 13-17-3-5 13-6-13-16 5 9-15L5 11l15 6z"/>'};En.cool=En.rod;En.bombEgg='<path d="M18 13 Q27 3 34 14 C52 46 5 51 14 21Z"/><path stroke="currentColor" stroke-width="4" fill="none" d="M25 15Q25 1 38 6"/>';En.venom=En.hive+'<path d="M5 18Q20-13 47 17Z"/>';En.storm=En.mill+'<path d="M20 2h12l-3 19H18L7 37l22-12Z"/>';En.spike=En.wheel+'<path stroke="currentColor" stroke-width="4" d="M26 0v8m0 36v8M0 26h9m34 0h9M7 7l6 6m26 26 6 6M7 45l6-6m26-26 6-6"/>';const Gi=i=>'<svg aria-hidden="true" viewBox="0 0 52 52" fill="currentColor">'+(En[i]||En.plus)+"</svg>",Ni=i=>"★".repeat(i),gs=(i,t,e,n=i,s=!1)=>'<button class="card" data-action="pick-'+i+'" '+(s?"disabled":"")+">"+Gi(n)+"<span>"+t+"<small>"+e+"</small></span><b>›</b></button>",ho=(i,t)=>'<button class="link" data-action="'+i+'">'+t+"</button>",Aa={xp:"转为 8 经验",bulk:"加固粪球　+"+re(gt.bulkU)+" kg",power:"全武器直伤 +3%",coins:"本局额外 5 金币"},Ra=(i,t)=>{const e=Ae(i);return(e.count[t-1]>1?e.count[t-1]+" × ":"")+e.hit[t-1]+" 伤害 · "+e.cd+" 秒"};function mf(i,t){const e=Co(i),n=e.rankValues[t-1];return i==="reach"?"拾取距离 +"+n+" 米":i==="breath"?"滚动 "+n+" 米蓄满":i==="cool"?"冲刺冷却 "+n+" 秒":e.unit.replace(" %","")+n+"%"}function Av(i,t){if(Aa[t])return gs(t,t==="xp"&&i.level===gt.xpByLevel.length?Aa.coins:Aa[t],t==="xp"?"不占武器槽":"立即生效");const e=i.player,n=i.owned(t),s=Ft.weapons.find(l=>l.id===t);if(!n&&!s){const l=e.passives[t]||0;return gs(t,Co(t).name+"　"+(l?"Ⅰ → Ⅱ":"Ⅰ"),mf(t,l+1))}const r=i.mate(t);if(!n&&s)return gs(t,s.name+"　"+re(s.needU)+" kg",s.effect,t,s.needU>e.u);if(!n)throw Error("Missing weapon "+t);const o=Ae(n.kind),a=n.rank,c=r&&n.kind===t?" · 配 "+Ae(r).name:"";return gs(t,o.name+"　"+a+" → "+(a+1)+" 星",o.hit[a-1]+" → "+o.hit[a]+" 伤害"+(o.count[a]>1?" × "+o.count[a]:"")+c,n.kind)}function Rv(i){if(i.prompt==="evolve")return'<div class="mutate"><small>'+Ii[i.evolutions.length]+" kg　·　第 "+(i.evolutions.length+1)+" 次</small><h2>粪球进化</h2><p>任选一项，本局生效，不占武器槽</p></div>"+i.cards.map(s=>{const r=s,o=zi[r],a=i.player.forms[r]+1;return gs(s,o.name+(a===2?" · 强化":""),au(r,a),o.icon)}).join("");const t=i.incoming;if(i.prompt==="fusion"){const n=Ft.fusions.find(o=>o.id===i.fusion),s=i.pair(n.id).map(o=>i.slots[o]),r=s[0].rank+s[1].rank-3;return'<h2>武器融合</h2><div class="parts">'+s.map(o=>"<span>"+Gi(o.kind)+Ae(o.kind).name+" "+Ni(o.rank)+"</span>").join("<b>+</b>")+'</div><div class="upgrade">'+Gi(n.id)+"<h3>"+n.name+" "+Ni(r)+"</h3><p>"+Ra(n.id,r)+"</p><small>"+n.effect+'</small></div><button class="cta" data-action="pick-fuse">融合并腾出一格</button>'+ho("pick-later","稍后融合")}if(i.prompt==="swap"){const n=Ae(t);return"<h2>武器槽已满</h2><p>"+n.name+" · "+Ra(t,1)+"</p><small>"+n.effect+"</small>"+i.slots.map((s,r)=>s?gs("swap"+r,"替换 "+Ae(s.kind).name+" "+Ni(s.rank),Ra(s.kind,s.rank)+(sr(s.kind)?"":" · 将失去融合效果"),s.kind):"").join("")+ho("pick-xp",i.level===gt.xpByLevel.length?"换取 5 金币":"转为 8 经验")+ho("pick-leave","留在原地")}const e=i.prompt==="box";return"<h2>"+(e?"补给箱":"升级 · Lv."+(i.spent+2))+"</h2><p>"+(e?"任选一项，重量不足可稍后再来":"选择一项强化")+"</p>"+i.cards.map(n=>Av(i,n)).join("")+(e?ho("pick-leave","稍后再来"):"")}function Cv(i){const t=Ft.fusions.map(n=>{const s=i.slots.find(l=>l?.kind===n.id),r=i.pair(n.id).length>0,o=n.pair.map(l=>{const h=i.owned(l);return Ae(l).name+(h?" "+Ni(h.rank):" "+re(Ft.weapons.find(u=>u.id===l).needU)+" kg")}).join(" + "),a=n.pair.find(l=>!i.owned(l)&&i.items.some(h=>h.kind===l&&!h.taken)),c=r?"fuse-"+n.id:a?"track-"+a:"";return'<button class="card" '+(!c||i.phase!=="farm"?"disabled":'data-action="'+c+'"')+">"+Gi(n.id)+"<span>"+n.name+(s?" "+Ni(s.rank):"")+"<small>"+o+"</small><small>"+n.effect+"</small></span><b>"+(r?"融合":s?"已装":a&&i.phase==="farm"?"寻路":"")+"</b></button>"}).join(""),e=Object.entries(i.player.passives).map(([n,s])=>"<small>"+Co(n).name+" "+Ni(s)+"　"+mf(n,s)+"</small>").join("");return"<h2>融合配方</h2><p>两件都升到二星即可融合</p>"+t+"<h3>被动能力</h3>"+(e||"<small>升级时可选择，最多四种</small>")+'<button class="cta" data-action="back">'+(i.phase==="farm"?"继续战斗":"返回首页")+"</button>"}function Pv(i){const t=Ii[i.evolutions.length],e=ou.filter(n=>i.player.forms[n]).map(n=>{const s=i.player.forms[n];return'<div class="gene">'+Gi(zi[n].icon)+"<span>"+zi[n].name+" "+Ni(s)+"<small>"+au(n,s)+"</small></span></div>"}).join("");return"<h2>吞噬与进化</h2><p>"+re(i.player.u)+" kg　·　"+(t?"下次进化 "+t+" kg":i.player.frenzy?"暴走中":"1000 kg 暴走")+"</p><h3>守住粪球</h3><small>开局 "+re(gt.startU)+" kg，粪球受击会掉重、缩小。低于 "+re(gt.minU)+" kg 就会散掉，刚好 "+re(gt.minU)+" kg 仍能继续。吞食、撞碎物体或捡回粪块都能让球重新变大。</small>"+e+"<h3>后脚踹球</h3><small>轻点冲刺。按住右下按钮或空格，用摇杆或方向键瞄准，松开踹球。蓄满可打断冲锋，向前追能更快接回球。</small><h3>牛群与拖拉机</h3><small>黄线会预判去向，红线锁定后立刻转向，冲刺起步可侧闪。也可以在黄线出现时按住蓄力，对准来袭方向蓄满松开。迎击能震伤周围敌人，立即重置冷却并增加 "+re(gt.counterU)+" kg。整场避开或击退来袭目标，额外增加 "+re(gt.raidRewardU)+' kg。</small><small>暴走也挡不住冲撞。撞散后，5 秒内滚过金光粪块最多能捡回一半损失。</small><h3>领地首领</h3><small>开局满 20 秒且已在同一地形活动 7 秒后，首领会在突袭间隙出现。击败后需等 26 秒才能遇到下一位。击败可拿补给箱，每种首领每局仅可击败一次。离开过远会脱战。</small><small>牧场 · 金角羊王冲撞后震地。<br>松林 · 裂林獠王连续转向，狂暴后连冲三次。<br>赤岩坡 · 熔背蝎后喷洒毒液，穿过落点间隙。<br>湿地 · 深潭鳄王潜入水中，扑咬后会扫尾。</small><small>首领蓄势时能抵挡部分自动火力，满力球能打断冲锋。抓住破绽反击。粪球缩小时保留已有进化和武器。</small><h3>无界田野</h3><small>向任意方向滚动，穿过松林、赤岩坡和湿地。避开荆棘、冒火的裂口和减速的酸沼。红围巾公羊低头时，冲刺或踹球可以把它击退。剩余 1 分钟时铁角王在附近出现。</small><h3>冰雹暴雨</h3><small>红圈收满前离开落点。冰雹会砸伤球体，蓝色积水会冲掉重量。雨中更容易打滑，拾取范围也会变大。</small><h3>田野食谱</h3><small>25 kg 草垛　·　40 kg 麦田　·　50 kg 羊<br>100 kg 散养牛和木车　·　200 kg 栅栏、树和风车<br>500 kg 农舍和停放的拖拉机　·　1000 kg 暴走</small><small>冲刺或踹球可提前撞碎物体，获得一半重量。大建筑至少需 250 kg。火药桶会连爆。三连撞剩余冷却减半，五连撞立即重置。</small><h3>中后期伏击</h3><small>一分钟后，球越大越容易遭到追击。猎隼黄圈变红时立刻变向，被抓住就掉头、冲刺或踹球。巨鼹会沿前进方向连续破土两次，每次都要横移躲开。</small><h3>铁角震波</h3><small>铁角王收招时会震地。退到金圈外，或在波纹接近时冲刺、踹球穿过。满力踹球打断铁角王冲锋，可以重置冲刺冷却。破甲后震波更快更重。</small><h3>进化机会</h3><small>50、120、250、500 kg 各选一次，可叠加两级。暴走后移动加速，碾压伤害提高一半。</small><button class="cta" data-action="back">'+(i.phase==="ready"?"返回首页":"继续战斗")+"</button>"}const ct=i=>document.getElementById(i),Lv='<svg viewBox="0 0 40 40" fill="currentColor"><rect x="9" y="8" rx="3" width="8" height="24"/><rect x="23" y="8" rx="3" width="8" height="24"/></svg>',eu=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),nu=i=>(i/ii).toFixed(2)+" 秒",nn=(i,t)=>'<div class="row">'+i+"<b>"+t+"</b></div>",Uv={home:"冲线成功！",broken:"球撞碎了",caught:"被拖拉机追上了",timeout:"时间到了"};function fn(i,t,e="cta"){return'<button data-action="'+i+'" class="'+e+'">'+t+"</button>"}const Ca='<i class="coin"></i>';class Dv{constructor(t){this.profile=t}profile;menu="";preview="";toast=0;duration=0;signals=[];state="";gain;comboUntil=0;hinted=!1;cash=-1;beltKey="";damage=[];bindBelt(t,e){Array.from(ct("belt").children).forEach((n,s)=>{let r=0;n.addEventListener("pointerdown",()=>r=performance.now()),n.addEventListener("click",()=>{const o=t(),a=o.slots[s];if(this.menu||o.mode==="downhill"||o.result)return;if(!a){e("recipes");return}const c=sr(a.kind),l=o.mate(a.kind);if(c&&o.pair(c.id).length){o.reopen(c.id),e("cards");return}l&&!o.owned(l)&&performance.now()-r>=380?(o.tracked=l,this.alert("寻找"+Ae(l).name+" · "+Ae(a.kind).name+"可合成"+c.name)):e("recipes")})})}reset(){this.gain=void 0,this.comboUntil=0,this.hinted=!1,this.state="",this.beltKey="",this.duration=0,this.damage=[],document.querySelectorAll(".pop,.spark").forEach(t=>t.remove());for(const t of this.signals)t.hidden=!0}message(t,e=2.35){ct("tip").textContent=t,this.duration=e}alert(t){clearTimeout(this.toast),ct("alert").textContent=t,this.toast=window.setTimeout(()=>ct("alert").textContent="",2400)}menuFor(t,e){const n=this.profile.data;if(this.menu=t,ct("shade").hidden=!t,ct("panel").className=t,!t){ct("alert").textContent="";return}const s=(o,a=!1)=>"<h2>"+o+"</h2>"+(a?'<button aria-label="关闭" class="circle close" data-action="back">×</button>':"");let r="";if(t==="settings"){r=s(e.phase==="ready"?"游戏设置":"已暂停",!0);for(const[o,a]of[["sound","游戏音效"],["vibrate","震动反馈"],["gesture","单手双推冲刺"],["low","省电画质"]])r+=fn(o,a+'<i class="toggle '+(n[o]?"on":"")+'"></i>',"setting");e.mode==="farm"&&(r+=fn("growth","吞噬与进化指南","link")+fn("recipes","融合配方与被动能力","link")),n.gesture&&(r+="<small>快速回中再向同一方向推满即可冲刺</small>"),r+=fn("back",e.phase==="ready"?"返回首页":"继续游戏"),e.phase!=="ready"&&(r+=fn("quit","退出本局","link"))}if(t==="quit"&&(r=s("退出本局？")+"<p>本局不会获得金币</p>"+fn("back","继续游戏")+fn("reset","确认退出","link")),t==="cards"&&(r=Rv(e)),t==="growth"&&(r=Pv(e)),t==="recipes"&&(r=Cv(e)),t==="skins"){const o=Mo.find(a=>a.id===this.preview);r=s("甲壳衣橱",!0)+'<div class="funds">'+Ca+n.coins+'</div><div class="samples">';for(const a of Mo){const c=$s[a.id];r+=fn("preview-"+a.id,'<i style="--c:'+("#"+c[0].toString(16).padStart(6,"0"))+";--d:#"+c[1].toString(16).padStart(6,"0")+'"></i>'+a.name,"shell "+(this.preview===a.id?"selected":""))}r+="</div>"+fn("wear",this.preview===n.skin?"已装备":n.unlocked.includes(this.preview)?"装备":Ca+o.coins+" 解锁并装备")}if(t==="result"&&e.result){const o=e.result;if(o.mode==="farm"){const a=Rr[o.cause]??Ys[o.cause]?.[0]??o.cause,c=o.loadout.map(l=>l?"<span>"+Gi(l.kind)+Ae(l.kind).name+" "+l.rank+" 星</span>":"").join("");r=s(o.end==="won"?"击败铁角王！":o.end==="fallen"?"粪球散了！":"时间到了")+"<p>生存 "+eu(o.sec)+"　·　Lv."+o.level+(a?"　·　败于"+a:"")+'</p><div class="finalSet">'+c+"</div>"+nn("击杀",String(o.kills))+nn("吞噬 / 撞碎",o.stats.eaten+" / "+o.stats.smashed)+nn("踹球 / 最高连撞",o.stats.kicks+" / "+o.stats.best)+nn("迎击成功 / 被撞",o.stats.counters+" / "+o.stats.crashes)+nn("完成事件 / 区域首领",o.stats.events+" / "+o.stats.guardians)+nn("累计掉重",re(o.stats.lostU)+" kg")+(o.forms.length?nn("进化",Array.from(new Set(o.forms)).map(l=>zi[l].name).join(" · ")):"")+nn("最终重量",re(o.u)+" kg"+(o.end==="fallen"?"，低于 "+re(gt.minU)+" kg":""))+nn("田野最佳",re(n.farmBest)+" kg")}else{const a=o.end==="home",c=a?o.hits?"完赛用时":"零碰撞完赛":"已跑路程",l=a?(o.elapsed/ii).toFixed(2)+" <small>秒</small>":o.meters+" <small>m</small>";r=s(Uv[o.end])+"<p>"+c+"</p><strong>"+l+"</strong>"+nn("最快完赛",n.downhillBestTicks?nu(n.downhillBestTicks):"暂未完赛")+nn("金草团",o.bonus+" / "+oe.gates.length)+nn("碰撞",o.hits+" / "+oe.maxHits)}r+=nn("获得金币",Ca+" +"+o.coins)+fn("replay",o.mode==="farm"?"再来一局":"再跑一次")+fn("reset","返回首页","link")}this.profile.failed&&(r+=fn("save","存档写入失败，点击重试","link")),ct("panel").innerHTML=r,ct("panel").scrollTop=0,ct("panel").dataset.choice=e.prompt}event(t,e,n){const s=t.kind;s==="region"&&this.message(Cl[t.delta].join(" · "),2.4);const r=t.source;if(s==="guardian"&&this.message(Ei[r]+"出没 · "+bd[r],2.4),s==="repulsed"&&this.message("击退"+Rr[r]+"！",.85),s==="enrage"&&this.message(Ei[r]+"狂暴！",1.4),s==="trophy"&&this.message("击败"+Ei[r]+" · 拾取补给箱",2.5),s==="retreat"&&this.message(Ei[r]+"离开了",1.2),s==="erode"&&t.source==="wash"&&this.message("雨水冲刷  "+re(t.delta)+" kg · 离开积水",1.12),s==="ouch"&&t.source in Rr&&(this.comboUntil=e.tick+65,ct("combo").textContent=(e.world.chief?.id===t.id?e.world.chief.name:Rr[t.source])+"  "+re(t.delta)+" kg",ct("combo").classList.add("impact")),(s==="eat"||s==="smash")&&this.message((s==="smash"?"撞碎":"吞下")+ai[t.source].name+"　+"+re(t.delta)+" kg",.95),s==="locked"&&this.message(ai[t.source].name+"需 "+re(t.delta)+" kg"+(t.delta<=2e3?" · 可以踹碎":""),1.18),s==="evolved"&&this.message(zi[t.source].name+"进化成功",1.4),s==="frenzy"&&this.message("1000 kg 暴走！移速和碾压伤害提升"),s==="counter"&&this.message(t.source==="king"?"完美反击！冲刺已就绪":"完美反击！冲锋已打断",1.28),s==="throwoff"&&this.message("甩掉猎隼！",1.2),s==="evade"&&this.message(t.source==="quake"?"躲过震波！":t.source==="hawk"?"猎隼扑空！":"避开破土！",.78),s==="catch"&&t.delta>=3&&this.message(t.delta>=5?"五连撞 · 踹球已就绪":"三连撞 · 剩余冷却减半",1.35),s==="bank"&&this.message("反弹！",.55),s==="reward"&&this.message("事件完成 · "+Ys[t.source][0]+(t.delta?"　+"+re(t.delta)+" kg":""),1.33),s==="stolen"&&this.message("丢失 "+re(-t.delta)+" kg · 追上夺回",1.4),s==="robbed"&&!e.events.some(o=>o.kind==="stolen")&&this.message("粮袋被抢！追上拿补给",1.35),(s==="spill"||s==="sidestep"||s==="repel")&&(this.comboUntil=e.tick+(s==="spill"?84:61),ct("combo").textContent=s==="spill"?(t.source==="tractor"?"拖拉机":"牛群")+"  "+re(t.delta)+" kg":s==="sidestep"?"极限侧闪！":"迎击成功  +"+re(t.delta)+" kg",ct("combo").classList.toggle("impact",s==="spill")),s==="combo"&&!e.events.some(o=>o.kind==="repel"||o.kind==="spill")&&(ct("combo").classList.remove("impact"),this.comboUntil=e.tick+61,ct("combo").textContent=t.delta+" 连撞！"),s==="hit"){const o=this.damage.find(a=>a.id===t.id&&a.until-e.tick>22);o?o.n+=t.delta:this.damage.push({x:t.x,z:t.z,id:t.id,n:t.delta,until:e.tick+30,priority:t.source==="king"||t.source==="horn"});return}if(s==="kill"&&t.delta&&!n.low&&document.querySelectorAll(".spark").length<8){const o=n.project(t.x,.23,t.z),a=document.createElement("i");a.className="spark",a.style.left=o.x+"px",a.style.top=o.y+"px",ct("hud").append(a),a.onanimationend=()=>a.remove()}if(!(s==="ouch"&&t.source)){if(["pickup","hen","bonus","ouch"].includes(s)){if(t.delta>0&&this.gain&&e.tick-this.gain.tick<13&&this.gain.el.isConnected){this.gain.total+=t.delta,this.gain.el.textContent="+"+re(this.gain.total)+" kg";return}const o=document.createElement("div");t.delta>0&&(this.gain={tick:e.tick,total:t.delta,el:o}),o.className="pop"+(t.delta<0?" hurt":""),o.textContent=(t.delta>0?"+":"")+re(t.delta)+" kg",ct("hud").append(o),o.onanimationend=()=>o.remove()}if(s==="attach"){const o=Ae(t.source);this.message(o.name+" · "+(t.source==="hen"?"自动投蛋，右前方找蜂窝":t.source==="hive"?"自动派蜂，点武器槽查看融合":o.effect),t.source==="hive"?2.4:1.85),t.source==="hen"&&e.items.some(a=>!a.taken&&a.kind==="hive")&&(e.tracked="hive")}s==="need"&&this.message("还差 "+re(t.delta)+" kg",.85),s==="fuse"&&this.message("融合成功 · "+Ae(t.source).name),s==="star"&&this.message(Ae(t.source).name+" · "+t.delta+" 星",1.1),s==="king"&&this.message("铁角王出战 · 满力踹球打断冲锋",2.5),s==="break"&&this.message("铁角王破甲 · 小心连续冲锋"),s==="warning"&&this.message("拖拉机快追上了！"),s==="elite"&&this.message("独角仙出现 · 击败后掉落补给箱"),s==="patch"&&this.message("草粪团出现 · "+(t.x<-1?"西侧":t.x>1?"东侧":"北侧")+"田野",1.5),s==="support"&&this.message("补给指引 · "+Ae(t.source).name),s==="kill"&&t.source==="horn"&&(this.message("独角仙倒下 · 滚向补给箱"),e.tracked="box"),s==="volley"&&this.message("冲刺齐射",.64)}}update(t,e,n){const s=t.player,r=t.phase==="ready",o=t.phase==="escape",a=t.phase==="farm";this.state!==t.phase&&(this.state=t.phase,document.body.dataset.state=t.phase,ct("pause").innerHTML=Lv,ct("pause").setAttribute("aria-label",r?"设置":"暂停"),r&&(ct("farmNote").textContent="无限地图 · "+Ft.clock.endSecond/60+" 分钟",ct("raceNote").textContent=this.profile.data.downhillBestTicks?"最佳 "+nu(this.profile.data.downhillBestTicks):oe.lengthM+" 米 · 30 秒")),this.cash!==this.profile.data.coins&&(this.cash=this.profile.data.coins,ct("cash").textContent=String(this.cash));const c=(z,j)=>{z.textContent!==j&&(z.textContent=j)},l=ct("timer").lastElementChild,h=eu(t.remaining);l.textContent!==h&&(l.innerHTML=h.slice(0,3)+"<span>"+h.slice(3)+"</span>"),ct("timer").classList.toggle("late",a&&t.remaining<=10);const u=gt.xpByLevel,f=u[t.level-1],d=u[t.level],g=!d,x=o?Math.ceil(Math.max(0,oe.lengthM-t.s-1e-8))+" m":g?"MAX":"Lv."+t.level;c(ct("level"),x),c(ct("mass"),re(s.u)+" kg");const m=a&&s.u<=gt.startU&&(t.stats.lostU>0||t.tick>=gt.firstProtectSec*ii);ct("mass").classList.toggle("fragile",m),ct("mass").classList.toggle("losing",a&&s.hit>0);const p=o?t.s/oe.lengthM:g?1:(t.xp-f)/(d-f);ct("weight").firstElementChild.style.width=Xt(p*100,0,100)+"%";const M=o?"剩余 "+x:g?"MAX":t.xp-f+" / "+(d-f)+" XP";c(ct("weight").lastElementChild,M),ct("weight").title=M;const E=t.world.chief,_=t.horde.king??E;ct("king").hidden=!a||!_,a&&_&&(c(ct("king").firstElementChild,(E?E.name+" · "+E.label:"铁角王 · "+(_.phase===1?"重甲":"破甲"))+"　"+Math.max(0,_.hp)+" / "+_.max),ct("king").lastElementChild.firstElementChild.style.width=Math.max(0,_.hp/_.max*100)+"%"),ct("king").classList.toggle("fury",E?.phase===2);const A=t.hunts.current;if(ct("region").hidden=!a||e.fixture||!!_||!!t.encounters.active||!!A,!ct("region").hidden){const z=za[t.world.land];c(ct("region"),Cl[t.world.land][0]+" · "+(t.world.conquered(z)?"已击败"+Ei[z]:Ei[z]+"领地"))}ct("lights").hidden=!o||!t.countdown,t.countdown&&c(ct("lights").firstElementChild,String(Math.ceil(t.countdown/ii)));const R=t.phase+t.slots.map(z=>z?z.kind+z.rank:"_").join();R!==this.beltKey&&(this.beltKey=R,Array.from(ct("belt").children).forEach((z,j)=>{const B=t.slots[j],O=B?.kind||(r?["hen","hive"][j]:""),q=sr(O),rt=!!q&&t.pair(q.id).length>0,Ct=O?Ae(O).name+(B?" "+B.rank+" 星":"")+(rt?" · 点击融合":" · 查看配方"):"查看融合配方";z.setAttribute("title",Ct),z.setAttribute("aria-label",Ct),z.className=O?rt?"paired":q?"":"fused":"empty",z.innerHTML=O?Gi(O)+'<span class="dots">'+"<i></i>".repeat(B?.rank||2)+"</span>":""}));const C=a&&s.wind>=Ss,U=Fc(s),S=t.encounters.active;ct("growth").hidden=!a||e.fixture;const b=Ii[t.evolutions.length];c(ct("growth").lastElementChild,b?s.u>=b*10?"准备进化":"进化 "+b+" kg":s.frenzy?"暴走中":"暴走 1000 kg"),ct("combo").hidden=!a||t.tick>=this.comboUntil,ct("encounter").hidden=!a||!S&&!A;const w=t.encounters.traffic.charge,I=w?.phase==="tracking";if(ct("encounter").classList.toggle("alarm",A?t.tick>=A.lock&&!A.dodged:!!w&&!I&&!w.outcome),A){const z=A,j=z.held,B=z.kind==="quake",O=bt(z,s),q=z.at-t.tick+(B?Math.ceil(ys*Math.min(1,O/yo)):0),rt=z.resolved!==void 0?z.kind==="mole"&&z.round===1?"还有一击 · 准备横移":z.dodged?"成功避开":"粪球受损":j?"急转掉头或冲刺甩开！":B?O>yo?"已在波圈外":q<=12&&!s.cooldown?"现在冲刺！":"退到圈外或冲刺穿波":z.kind==="hawk"?t.tick<z.lock?"黄圈跟踪 · 等变红":"立刻变向躲开红圈！":"横移离开裂缝！";c(ct("encounter").firstElementChild,j?"鹰爪撕扯":dd[z.kind]),c(ct("encounter").children[1],rt),c(ct("encounter").lastElementChild,j?"剩"+j.remaining+"次":z.kind==="mole"?z.round+" / 2":z.resolved!==void 0?"":(Math.max(1,Math.ceil(q*10/ii))/10).toFixed(1)+"s")}else if(S){const z=Ys[S];c(ct("encounter").firstElementChild,z[0]);const j=w?w.outcome==="hit"?"快捡回金光粪块":w.outcome==="counter"?"迎击成功 · 冷却重置":w.outcome==="evaded"?"成功闪避":I?s.cooldown?"黄线预判 · 等变红":"瞄准来向 · 长按蓄力":C?U===1?"松开迎击！":"蓄满后松开":s.flight?"小心回球":"路线锁定 · 立即变向！":z[1];c(ct("encounter").children[1],j),c(ct("encounter").lastElementChild,w?w.pass+" / "+w.total:Math.ceil((t.encounters.until-t.tick)/60)+"s")}ct("bootLabel").hidden=!a||e.fixture,c(ct("bootLabel"),C?U>=1?"满力 · 松开踹球":"松开踹球 "+Math.round(U*100)+"%":s.flight?s.flight.returning?"接球":"追球":s.cooldown?"冷却中":"长按踹球"),ct("boost").title=a?"轻点冲刺，长按空格或按钮蓄力，松开踹球":"冲刺 · 空格",ct("boost").setAttribute("aria-label",ct("boost").title),ct("boost").classList.toggle("charging",C);const H=ct("boost").lastElementChild;H.style.display=s.cooldown||t.slow?"grid":"none",(s.cooldown||t.slow)&&c(H,(Math.ceil(Math.max(s.cooldown,t.slow)/6)/10).toFixed(1)),ct("boost").classList.toggle("lit",a&&!C&&s.charge>=1),ct("boost").style.setProperty("--fill",(C?U*360:a?s.charge*360:0)+"deg"),ct("edges").classList.toggle("storm",a&&s.rainy),ct("edges").classList.toggle("danger",o&&t.danger||a&&s.hit>0),c(ct("route"),o?"金草团 "+t.bonus.size+" / "+oe.gates.length+`
碰撞 `+t.hits+" / "+oe.maxHits:""),a&&!this.menu&&(t.tick||this.message("滑动推球 · 低于 "+re(gt.minU)+" kg 就会散掉",1.3),m&&(s.hit||this.duration<=0)&&this.message("快吞食！低于 "+re(gt.minU)+" kg 就会散掉",1.2),t.tick>0&&t.tick<=6&&!this.profile.data.taught&&this.message("向前滚到 20 kg，再追母鸡",1.8),s.charge>=1&&!t.fire.volleys&&this.duration<=0&&!this.hinted&&t.slots.some(Boolean)&&(this.hinted=!0,this.message("蓄力已满 · 靠近敌人冲刺齐射",2.15))),this.duration-=n,a&&t.tick>=218&&t.tick<=222&&!t.stats.kicks&&this.message("长按冲刺或空格，瞄准后松开踹球",2.9),ct("tip").hidden=this.duration<=0||r||C;let Y=0;const W=(z,j,B,O,q=1,rt=0)=>{if(B<0||B>e.w||O<0||O>e.h)return;if(!this.signals[Y]){const $t=document.createElement("span");ct("signals").append($t),this.signals.push($t)}const Ct=this.signals[Y++];Ct.hidden=!1,Ct.className=z,c(Ct,j),Ct.style.left=B+"px",Ct.style.top=O+"px",Ct.style.rotate=rt+"rad",Ct.style.setProperty("--hp",Math.max(0,q)*100+"%")};if(a){const z=e.project(s.x,s.r,s.z);if(!e.fixture&&w&&!w.outcome){const O=w.at(0),q=e.project(O.x,w.kind==="tractor"?2.2:1.32,O.z);W("incoming"+(I?" tracking":""),"!",Xt(q.x,19,e.w-19),Xt(q.y,e.h*.23,e.h*.84))}for(const O of t.world.engaged){if(O.hp<=0||O.guardian||O.mode==="emerge")continue;const q=O.submerged?O.end:O,rt=e.project(q.x,O.submerged?.5:1.34,q.z);rt.y<e.h*.17||rt.y>e.h*.83||(O.mode==="tell"?W("beastAlert",O.name+" · "+(O.submerged?"扑咬":O.kind==="scorpion"?"喷毒":"冲撞"),Xt(rt.x,45,e.w-45),rt.y):O.hp<O.max&&W("hp foe","",rt.x,rt.y,O.hp/O.max))}for(const O of t.horde.list)if(O.kind==="horn"){const q=e.project(O.x,.91,O.z);W("hp foe","",q.x,q.y,O.hp/O.max)}for(const O of t.items){if(O.taken||O.type==="food"||O.type==="animal"&&bt(s,O)>s.r+2.1)continue;const q=e.project(O.x,O.kind==="rod"?1.21:.98,O.z);q.x<28||q.x>e.w-28||q.y<.135*e.h||q.y>.85*e.h||O.type==="animal"&&s.u>=O.need||(s.u<O.need?W("need",re(O.need)+" kg",q.x,q.y):(O.type==="box"||O.kind===t.tracked||bt(O,s)<3.15)&&W("need good",O.type==="box"?"补给箱":Ae(O.kind).name,q.x,q.y))}if(!e.fixture&&!w&&!s.rainy&&!E){const O=t.harvest.nearby(s,s.r+2.45).filter(q=>Li(q)>=250&&q.kind!=="keg").sort((q,rt)=>bt(q,s)-bt(rt,s));for(const q of O.slice(0,2)){const rt=e.project(q.x,Math.min(q.size*1.5,1.42),q.z);rt.y<e.h*.18||rt.y>e.h*.78||rt.x<42||rt.x>e.w-42||W("need "+(s.u>=Li(q)?"good":""),ai[q.kind].name+(s.u>=Li(q)?" · 可吞":" "+re(Li(q))+" kg"),rt.x,rt.y)}}const j=t.encounters.target,B=(E?.submerged?{...E.end,kind:E.kind}:E)??(j?{...j,kind:"visitor"}:null)??t.items.filter(O=>O.kind===t.tracked&&!O.taken).sort((O,q)=>bt(O,s)-bt(q,s))[0]??t.horde.list.find(O=>O.kind===t.tracked)??_;if(B){const O=e.project(B.x,.21,B.z);if(O.x<25||O.x>e.w-25||O.y<.16*e.h||O.y>.83*e.h){const q=Math.atan2(O.y-z.y,O.x-z.x),rt=Math.cos(q),Ct=Math.sin(q),$t=Math.min((rt<0?z.x-24:e.w-z.x-24)/Math.abs(rt),(Ct<0?z.y-e.h*.17:e.h*.8-z.y)/Math.abs(Ct));W("guide","➤",z.x+rt*$t,z.y+Ct*$t,1,q);const he=(B.kind==="visitor"&&S?Ys[S][0]:void 0)??(E?.kind===B.kind?E.name:void 0)??Ae(B.kind)?.name??{king:"铁角王",horn:"独角仙",box:"补给箱"}[B.kind];he&&W("need",he,Xt(z.x+rt*$t,31,e.w-31),z.y+Ct*$t+(Ct>.3?-20:24))}}this.damage=this.damage.filter(O=>t.tick<O.until);for(const O of this.damage.sort((q,rt)=>Number(rt.priority)-Number(q.priority)||rt.n-q.n).slice(0,6)){const q=e.project(O.x,O.priority?1.28:.55,O.z);q.y>.15*e.h&&W("number",String(O.n),q.x,q.y-(30-O.until+t.tick)*.87)}}for(;Y<this.signals.length;Y++)this.signals[Y].hidden=!0}}const iu="beetleRoll.v2.save",Nc=Mo.map(i=>i.id),su=()=>({version:2,coins:0,unlocked:[Nc[0]],skin:Nc[0],runs:0,fieldStarts:0,layout:-1,downhillRuns:0,downhillBestTicks:0,wins:0,farmBest:0,bestTime:0,trial:"",credited:[],sound:!0,vibrate:!1,low:!1,gesture:!0,taught:!1});class Iv{constructor(t){this.disk=t;try{const e=t.getItem(iu);if(!e){const s=JSON.parse(t.getItem("beetleRoll.save.v1")||"null");if(s)for(const r of["sound","vibrate"])typeof s[r]=="boolean"&&(this.data[r]=s[r]);return}const n={...su(),...JSON.parse(e)};if(n.version!==2||!Array.isArray(n.credited)||!Array.isArray(n.unlocked)||!Nc.includes(n.skin)||!n.unlocked.includes(n.skin)||![n.coins,n.runs,n.farmBest,n.wins,n.bestTime,n.downhillBestTicks,n.downhillRuns,n.fieldStarts].every(s=>Number.isSafeInteger(s)&&s>=0)||!Number.isInteger(n.layout)||n.layout<-1||n.layout>=Nt.layouts.length)throw Error("invalid save");this.data=n}catch{this.failed=!0}}disk;data=su();failed=!1;get next(){return(this.data.layout+1)%Nt.layouts.length}begin(t){this.data.layout=t,this.data.fieldStarts++,this.commit()}commit(){try{this.disk.setItem(iu,JSON.stringify(this.data)),this.failed=!1}catch{this.failed=!0}return!this.failed}reward(t,e){const n=this.data;return!t||n.credited.includes(t)?!1:(n.credited=[t,...n.credited.slice(0,63)],n.runs++,n.coins+=e.coins,e.mode==="farm"?(n.farmBest=Math.max(n.farmBest,e.u),n.bestTime=Math.max(n.bestTime,e.sec),e.end==="won"&&n.wins++):(n.downhillRuns++,e.end==="home"&&(!n.downhillBestTicks||e.elapsed<n.downhillBestTicks)&&(n.downhillBestTicks=e.elapsed)),this.commit(),!0)}wear(t){const e=this.data;if(!e.unlocked.includes(t)){const n=Mo.find(s=>s.id===t);if(!n||n.coins>e.coins)return!1;e.coins-=n.coins,e.unlocked.push(t)}return e.skin=t,this.commit(),!0}}const kv=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];class Nv{constructor(t,e,n,s,r,o){this.pad=t,this.race=o;const a=c=>{if(c.pointerId!==this.left)return;const l=t.clientWidth*.38,h=(c.clientX-this.origin.x)/l,u=(c.clientY-this.origin.y)/l,f=Math.hypot(h,u);this.stick=bl(h,u),this.knob(h/Math.max(1,f),u/Math.max(1,f)),f<=.12&&this.last&&this.back===-1/0&&(this.back=c.timeStamp),f>=.9&&(this.gesture&&this.last&&c.timeStamp-this.back<280&&(this.last.x*h+this.last.z*u)/f>Math.cos(Math.PI/6)&&(this.dash=!0),this.last={x:h/f,z:u/f},this.back=-1/0)};window.addEventListener("pointerdown",c=>{if(r(),!n()||c.button!==0)return;const l=c.target;if(l.closest("button")){if(l.closest("#boost")){if(this.right!==-1)return;this.right=c.pointerId,this.race()&&(this.dash=!0),e.setPointerCapture(c.pointerId)}return}if(this.left!==-1)return;this.left=c.pointerId,l.setPointerCapture(this.left);const h=t.getBoundingClientRect();this.origin=t.contains(l)?{x:h.left+h.width/2,y:h.top+h.height/2}:{x:c.clientX,y:c.clientY},a(c)}),window.addEventListener("pointermove",a),window.addEventListener("pointerup",c=>{this.right===c.pointerId&&(this.right=-1,!this.race()&&!this.keys.has("Space")&&(this.dash=!0)),c.pointerId===this.left&&(this.last&&(this.back=c.timeStamp),this.left=-1,this.stick={x:0,z:0},this.knob(0,0))}),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("keydown",c=>{if(!(c.ctrlKey||c.metaKey||c.altKey)){if(r(),c.code==="Escape"&&!c.repeat){s();return}!n()||!kv.includes(c.code)||(c.preventDefault(),!c.repeat&&(this.keys.add(c.code),c.code==="Space"&&this.race()&&(this.dash=!0)))}}),window.addEventListener("keyup",c=>{this.keys.delete(c.code)&&c.code==="Space"&&this.right===-1&&!this.race()&&(this.dash=!0)})}pad;race;keys=new Set;left=-1;origin={x:0,y:0};stick={x:0,z:0};dash=!1;right=-1;canceled=!1;last;back=-1/0;gesture=!0;knob(t,e){const n=this.pad.firstElementChild;n.style.transform="translate("+t*64+"%,"+e*64+"%)"}read(){const t=(c,l)=>+(this.keys.has(c)||this.keys.has(l)),e=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=e||n?bl(e,n):this.stick;this.left===-1&&this.knob(s.x,s.z);const r=this.dash;this.dash=!1;const o=!this.race()&&(this.right!==-1||this.keys.has("Space")),a=this.canceled;return this.canceled=!1,{...s,dash:r&&!o,hold:o,cancel:a}}clear(){this.canceled=!0,this.right=-1,this.left=-1,this.last=void 0,this.back=-1/0,this.keys.clear(),this.stick={x:0,z:0},this.knob(0,0),this.dash=!1}}class zv{ctx;volume;sound=!0;vibrate=!1;last=-1;chicken=new Map;enable(){!this.sound||!window.AudioContext||(this.ctx||(this.ctx=new AudioContext,this.volume=this.ctx.createGain(),this.volume.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}mute(t){this.volume&&(this.volume.gain.value=t?0:1)}chirp(t,e,n,s="sine",r=0,o=.12){const a=this.ctx;if(!a||!this.volume||!this.sound)return;const c=a.createOscillator(),l=a.createGain(),h=a.currentTime+r;c.type=s,c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+n),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(o,h+.008),l.gain.exponentialRampToValueAtTime(1e-4,h+n),c.connect(l),l.connect(this.volume),c.start(h),c.stop(h+n+.02)}play({kind:t,delta:e,id:n,source:s}){if(this.vibrate&&(e<0||t==="warning"||t==="raidLock"||t==="dash"||t==="kick")&&navigator.vibrate?.(e<0?45:18),!this.ctx||!this.sound)return;const r=this.ctx.currentTime;if(t==="thunder")this.chirp(167,40,.68,"sawtooth",0,.078),this.chirp(104,29,.66,"triangle",.17,.22);else if(t==="guardian"||t==="enrage")this.chirp(154,43,.62,"sawtooth",0,.085),this.chirp(94,46,.5,"triangle",.24,.21);else if(t==="hunt"||t==="huntLock")if(s==="hawk")this.chirp(1640,450,t==="hunt"?.48:.21,"triangle",0,.14);else for(let o=0;o<3;o++)this.chirp(s==="mole"?186:104,40,.22,"triangle",.15*o,.24);else if(t==="throwoff"||t==="evade")this.chirp(320,1060,.16,"sine",0,.09);else if(t==="beastTell")if(s==="scorpion")for(let o=0;o<4;o++)this.chirp(1300,340,.08,"sawtooth",o*.057,.034);else if(s==="croc")for(let o=0;o<4;o++)this.chirp(91+o*42,406,.15,"sine",o*.1,.132);else s==="boar"?this.chirp(135,55,.41,"sawtooth",0,.075):this.chirp(390,250,.28,"square",0,.039);else if(t==="raidLock")for(const o of s==="tractor"?[164,208]:[234,291])this.chirp(o,o*.89,.38,"sawtooth",0,.051);else if(t==="approach"||t==="encounter"&&["herd","tractor"].includes(s))this.chirp(158,280,.24,"triangle",0,.22),this.chirp(158,280,.24,"triangle",.19,.22);else if(t==="fallen")this.chirp(179,36,.36,"triangle",0,.23),this.chirp(97,40,.28,"sawtooth",.08,.06);else if(t==="ouch"&&s!=="herd"&&s!=="tractor")this.chirp(105,43,.12,"triangle",0,.22);else if(t==="repel"||t==="spill")this.chirp(162,33,.49,"triangle",0,.32),this.chirp(t==="repel"?830:98,54,.27,"sawtooth",.01,.088);else if(t==="kick"||t==="smash"||t==="eat"||t==="bank")this.chirp(t==="kick"?275:144,31,.24,"triangle",0,.23),this.chirp(164,51,.11,"sawtooth",.026,.04);else if(t==="encounter"||t==="mutation"||t==="evolved"||t==="primed")this.chirp(413,1030,.18,"triangle"),this.chirp(850,1430,.16,"sine",.11,.072);else if(t==="horn"||t==="warning")for(const o of[221,279])this.chirp(o,o*.94,.6,"sawtooth",0,.059);else if(t==="hen"||t==="warn-hen"){if(r-(this.chicken.get(n)??-2)<1.5)return;this.chicken.set(n,r);for(let o=0;o<3;o++)this.chirp(510+o*60,282,.13,"triangle",o*.099)}else if(t==="dash")this.chirp(114,726,.349,"triangle");else if(t==="home"||t==="won")this.chirp(183,41,.49,"triangle"),this.chirp(1490,1380,.55,"sine",.11);else if(t==="fuse"||t==="star"||t==="attach")this.chirp(312,1060,.13,"triangle",0,.08),this.chirp(960,510,.22,"sine",.08,.05);else if(t==="tell"||t==="king")this.chirp(81,179,.49,"sawtooth",0,.038);else if(t==="volley"||t==="break")this.chirp(201,31,.29,"triangle",0,.21);else if(t==="fire"||t==="salvo"||t==="hit"){if(r-this.last<.08)return;this.last=r,s==="hive"||s==="venom"?this.chirp(206,157,.23,"sawtooth",0,.018):this.chirp(t==="hit"?195:514,89,.078,"triangle",0,.055)}else t==="cow"?this.chirp(1342,1210,.36):t.startsWith("warn-")?this.chirp(203,129,.35,"triangle"):e<0||["broken","timeout","caught","bump"].includes(t)?this.chirp(242,51,.36,"sawtooth",0,.06):e>0&&r-this.last>.08&&(this.chirp(378,968,.158),this.last=r)}}const Fv=new URLSearchParams(location.search),Te=new Iv({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),ne=new Dv(Te),Dn=new zv,gf=new td,xf=()=>Ft.seed+Math.floor(Math.random()*1e8);let jt=new Oc(Te.data.fieldStarts?xf():Ft.seed,"farm",Te.next),_f="",vo=0,rn=0,Pa=!1,Ms=!1,vf=0,xr=!1,zc=!0,Sn;try{Sn=new Tv(ct("game"))}catch(i){throw ct("shade").hidden=!1,ct("panel").textContent="无法启动 3D 画面。请在支持 WebGL 2 的浏览器中开启硬件加速并刷新。",i}const gl=new Nv(ct("stick"),ct("boost"),()=>!ne.menu&&!Ms&&!rn&&!xr,yf,()=>Dn.enable(),()=>jt.mode==="downhill");function Mf(){const i=Te.data;gl.gesture=i.gesture,Dn.sound=i.sound,Dn.vibrate=i.vibrate,Dn.mute(!i.sound||Ms),Sn.low!==i.low&&Sn.quality(i.low)}function br(){gl.clear(),jt.player.wind=0,vo=0,gf.clear()}function we(i){br(),zc=!0,i==="cards"&&(vf=performance.now()+440),ne.menuFor(i,jt)}function yf(){rn||xr||jt.phase==="result"||ne.menu==="cards"||we(ne.menu?"":"settings")}function Er(i="farm"){jt.phase!=="ready"||ne.menu||(jt.mode!==i&&(jt=new Oc(jt.seed,i),ne.reset(),Sn.span=0,br()),ne.alert(""),_f=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),jt.start(),i==="farm"&&ne.message(Te.data.taught?"滚到 20 kg，再追母鸡":"滑动推球",2.2))}function Ov(i=!1){const t=i?jt.mode:"farm";jt=new Oc(xf(),t,Te.next),ne.reset(),we(""),Dn.chicken.clear(),rn=0,Sn.span=0,i&&Er(t)}function Sf(){for(const i of jt.events)Sn.effect(i,jt.player.r),Dn.play(i),ne.event(i,jt,Sn),i.kind==="hen"&&!Te.data.taught&&(Te.data.taught=!0,Te.commit());jt.events.length=0,jt.prompt&&!ne.menu&&we("cards"),jt.result&&!rn&&!ne.menu&&(Te.reward(_f,jt.result),rn=jt.result.end==="home"||jt.result.end==="won"?1.3:.48,br())}ct("pause").onclick=yf;ct("start").onclick=()=>Er("farm");ct("downhill").onclick=()=>Er("downhill");ct("boost").onclick=()=>{jt.phase==="ready"&&ne.alert("轻点冲刺，长按瞄准，松开踹球")};ct("growth").onclick=()=>{jt.phase==="farm"&&!ne.menu&&we("growth")};ct("skins").onclick=()=>{ne.preview=Te.data.skin,we("skins")};ct("panel").onclick=i=>{const t=i.target.closest("button")?.dataset.action;if(!(!t||Pa)){if(Pa=!0,queueMicrotask(()=>Pa=!1),t==="back")we("");else if(t==="recipes")we("recipes");else if(t==="growth")we("growth");else if(t.startsWith("track-"))jt.tracked=t.slice(6),we(""),ne.message("跟随箭头寻找配件",1.65);else if(t.startsWith("fuse-"))jt.reopen(t.slice(5)),we(jt.prompt?"cards":"");else if(t==="quit")we("quit");else if(t==="reset"||t==="replay")Ov(t==="replay");else if(t==="save")Te.commit()?(we(ne.menu),ne.alert("已保存")):ne.alert("无法保存，请检查浏览器存储权限");else if(t==="sound"||t==="vibrate"||t==="gesture"||t==="low")Te.data[t]=!Te.data[t],Te.commit(),Mf(),we("settings"),t==="sound"&&Dn.sound&&Dn.enable();else if(t.startsWith("preview-"))ne.preview=t.slice(8),we("skins");else if(t==="wear")Te.wear(ne.preview)?(we(""),Te.failed&&ne.alert("存档写入失败，可在设置中重试")):ne.alert("金币不足，完成田野或下坡挑战可赚金币");else if(t.startsWith("pick-")&&performance.now()>=vf&&!wr.size){if(!jt.choose(t.slice(5)))return;we(""),Sf()}}};const wr=new Set;window.addEventListener("pointerdown",i=>wr.add(i.pointerId));window.addEventListener("pointerup",i=>wr.delete(i.pointerId));window.addEventListener("pointercancel",i=>wr.delete(i.pointerId));function bf(){wr.clear(),br(),jt.playing&&!ne.menu&&!xr&&we("settings")}window.addEventListener("blur",bf);document.addEventListener("visibilitychange",()=>{Ms=document.hidden,Dn.mute(Ms||!Dn.sound),Ms?bf():br()});window.addEventListener("resize",()=>Sn.resize());window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("pointerup",()=>{rn>0&&rn<1.16&&(rn=0,we("result"))});function Ef(i){const t=vo?Math.max(0,(i-vo)/1e3):0;if(vo=i,!Ms){const e=Math.min(t,.1);!ne.menu&&!xr&&(rn>0?(rn=Math.max(0,rn-e),rn||we("result")):gf.advance(t,()=>{const s=gl.read();if(jt.phase==="ready"&&(s.x||s.z)&&Er(),jt.phase==="farm"&&!jt.farmTick){if(!s.x&&!s.z&&!s.hold&&!s.dash)return!0;Te.begin(jt.layout)}return jt.step(s),Sf(),!ne.menu&&!rn}));const n=!!ne.menu||xr;(!n||!Sn.span||zc)&&(zc=!1,Sn.render(jt,n?0:e,ne.menu==="skins"?ne.preview:Te.data.skin)),ne.update(jt,Sn,n?0:e)}requestAnimationFrame(Ef)}Mf();ne.bindBelt(()=>jt,we);Fv.get("mode")==="downhill"&&Er("downhill");Te.failed&&ne.alert("存档读取失败，可在设置中重试");requestAnimationFrame(Ef);
