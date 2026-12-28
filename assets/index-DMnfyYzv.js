(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Xf={escapeSec:30},Yf={dashFactor:1.8,dashSec:.45,dashCooldownSec:5},qf={wide:{minWidthM:7.72,widthPerRadius:8.25,heightM:9.68,heightPerRadius:2.45},ready:{pitchDeg:36,minWidthM:9.02,heightM:9.56},escape:{pitchDeg:38,minWidthM:18.5,heightM:22}},Zf={damagePct:10},Fa={clock:Xf,move:Yf,camera:qf,contact:Zf,escape:{startU:1e3,countdownSec:3,rewards:{metersPerCoin:10,perBonus:3,finish:10,clean:5},lengthM:100,halfWidthM:7,speedMps:4,sideSpeedMps:5,tractorStartM:-8,tractorSpeedMps:3.95,slowSpeedMps:1,slowSec:1.5,maxHits:3,postHalfWidthM:1.5,gateBonusU:50,bonusRadiusM:.25,gates:[{s:14,blockX:0,bonusX:3.6},{s:32,blockX:3.6,bonusX:-3.6},{s:50,blockX:-3.6,bonusX:0},{s:68,blockX:0,bonusX:-3.6},{s:86,blockX:-3.6,bonusX:3.6}]}},jf=1228,$f=10,Kf={hz:60,maxSteps:6,bossSecond:240,endSecond:300},Jf={hurtLockSec:.8,startU:50,minU:10,impactBaseU:200,radiusM:.42,maxRadiusM:1.32,deadZone:.12,lightMps:2.8,heavyMps:2.3,lightDpsTurn:540,heavyDpsTurn:250,heavyAtU:1e3,accelerateSec:.1,brakeSec:.16,dashSec:.35,dashSpeedFactor:2,dashCdSec:4,dashIFrameSec:.2,chargeM:10,rollMinMps:.6,rollHitCdSec:.55,rollHit:12,kgPerBonus:10,dashHitFactor:2,pickupPadM:.12,weaponSlots:4,passiveSlots:4,xpByLevel:[0,10,32,58,93,134,182,238,304,382,474,580,700,836,990],duplicateXp:8,bulkU:150,counterU:20,raidRewardU:50,eventRewardU:60,firstProtectSec:8},Qf={halfX:12,halfZ:16,home:[0,10],gridM:2,starter:[["pellet",0,9],["clod",0,8],["carrot",0,7],["clod",0,6],["pat",0,5]],fixedHen:[0,3.7],forcedHive:[3,2],pods:[[-3.5,2],[-8,7],[8,8],[-8,-3],[8,-5],[0,-11]],podOrder:["cactus","wheel","barrel","mushroom","mill","rod"],layouts:[[0,1,2,3,4,5],[4,5,3,0,1,2],[2,4,1,5,3,0]],blockers:[["cottage",-8.8,-12.4,1.4,.85],["shed",-6,-11.8,.8,.65],["cart",8.7,12.3,.6,.4],["rocks",-9,12,.6,.55],["pine",9.6,-12.2,.35,.35]],food:[{id:"pellet",name:"羊粪粒",gainU:10,n:32,respawn:14,r:.1},{id:"clod",name:"草粪团",gainU:30,n:16,respawn:20,r:.16},{id:"carrot",name:"胡萝卜",gainU:30,n:10,respawn:23,r:.14},{id:"pat",name:"大牛粪",gainU:50,n:8,respawn:28,r:.21}],livestock:[["sheep",6,500,100,.22],["cow",1,1e3,200,.42]],henBonusU:80,sourceR:.25,resupplyAt:[48,144],bonusPatchAt:[60,156],patchCenters:[[-5,0],[5,-1],[0,-6]],patchSec:20,patchFood:5},td={pitch:56,minWidth:6.6,diameterRatio:.265,zoomSec:.35,target:[.52,.57],bossWidth:11.6},ed=[{id:"hen",name:"母鸡",needU:200,cd:1.2,range:4.5,hit:[16,24,32],count:[1,1,1],effect:"鸡蛋直射，命中首个目标"},{id:"hive",name:"蜂窝",needU:250,cd:1.5,range:5,hit:[8,9,10],count:[2,3,4],effect:"按精英优先派蜂，每蜂命中一次"},{id:"barrel",name:"油桶",needU:350,cd:2.4,range:3.8,hit:[26,38,52],count:[1,1,1],effect:"投掷油罐，落点半径 1.15 m 爆炸"},{id:"mushroom",name:"蘑菇",needU:400,cd:2,range:3.6,hit:[6,9,12],count:[3,3,3],effect:"半径 1.1 m 孢子区，0、0.5、1 秒各一跳"},{id:"cactus",name:"仙人掌",needU:250,cd:1,range:1.6,hit:[11,17,24],count:[1,1,1],effect:"球缘向外发刺，范围内每敌一次"},{id:"wheel",name:"车轮",needU:300,cd:1.6,range:4.2,hit:[16,24,32],count:[1,1,1],effect:"穿透直线上的前三个敌人"},{id:"mill",name:"风车",needU:450,cd:2.1,range:3.8,hit:[18,27,36],count:[1,1,1],effect:"半径 1.4 m 阵风，将小怪向落点拉 0.65 m"},{id:"rod",name:"避雷针",needU:500,cd:1.4,range:4.5,hit:[14,21,28],count:[1,1,1],effect:"首击后向 1.8 m 内不同单位跳跃两次"}],nd=[{id:"bombEgg",name:"爆炸鸡蛋",pair:["hen","barrel"],cd:1.2,range:4.6,hit:[46,56,66],count:[1,1,1],effect:"每枚鸡蛋落点半径 1.35 m 爆炸一次"},{id:"venom",name:"毒蜂群",pair:["hive","mushroom"],cd:1.5,range:5,hit:[13,16,18],count:[4,4,4],effect:"四蜂追击，每蜂命中附加半径 0.8 m 的半伤毒雾"},{id:"spike",name:"滚刺轮",pair:["cactus","wheel"],cd:1.2,range:4.2,hit:[40,49,58],count:[1,1,1],effect:"直线穿透 5 敌，同时对 1 m 内未中者造成一半伤害"},{id:"storm",name:"雷暴风眼",pair:["mill","rod"],cd:1.4,range:4.5,hit:[40,49,58],count:[1,1,1],effect:"半径 1.6 m 拉拢后击中至多 5 个敌人"}],id=[{id:"reach",name:"黏性",rankValues:[.25,.5],unit:"普通拾取额外距离 m"},{id:"speed",name:"健足",rankValues:[8,16],unit:"移动速度增加 %"},{id:"shell",name:"甲壳",rankValues:[12,24],unit:"受击掉重减少 %"},{id:"breath",name:"蓄力",rankValues:[9,8],unit:"齐射充能距离 m"},{id:"drift",name:"转向",rankValues:[20,40],unit:"转速增加 %"},{id:"cool",name:"急行",rankValues:[3.5,3],unit:"冲刺冷却秒数"},{id:"aim",name:"瞄准",rankValues:[10,20],unit:"武器索敌距离增加 %"},{id:"bite",name:"重击",rankValues:[10,20],unit:"碾压伤害增加 %"}],sd=[{id:"ant",name:"工蚁",hp:12,r:.14,speed:1.1,damage:9,xp:1,cd:1.2,tell:.25},{id:"guard",name:"兵蚁",hp:36,r:.21,speed:.9,damage:15,xp:2,cd:2,tell:.45},{id:"spit",name:"酸蚁",hp:24,r:.16,speed:.85,damage:12,xp:2,cd:3,tell:.7},{id:"horn",name:"独角仙",hp:480,r:.66,speed:1.35,damage:28,xp:18,cd:5,tell:1.1},{id:"ram",name:"公羊",hp:100,r:.44,speed:1.64,damage:15,xp:4,cd:5,tell:.85},{id:"boar",name:"野猪",hp:145,r:.53,speed:2.15,damage:21,xp:6,cd:3.8,tell:.87},{id:"scorpion",name:"赤岩蝎",hp:96,r:.46,speed:1.55,damage:16,xp:5,cd:4.2,tell:1.16},{id:"croc",name:"沼鳄",hp:155,r:.56,speed:1.85,damage:23,xp:7,cd:5.2,tell:1.32},{id:"king",name:"铁角王",hp:3900,r:.92,speed:1.4,damage:34,xp:0,cd:4.5,tell:1.25}],rd=[{start:0,end:24,every:3,batches:[[2,0,0]]},{start:24,end:72,every:3,batches:[[3,0,0],[3,1,0]]},{start:72,end:120,every:3,batches:[[3,1,0],[3,1,1]]},{start:120,end:168,every:2.5,batches:[[3,2,1]]},{start:168,end:216,every:2,batches:[[3,2,1]]},{start:216,end:240,every:2,batches:[[4,2,2]]},{start:240,end:300,every:4,batches:[[3,1,0]]}],od=[[84,480],[196,780]],ad=60,cd=2,ld={clearCoins:60,perLevel:5,perMinute:5,skins:[["charcoal","炭黑",0],["umber","赤褐",200],["silver","岩灰",420],["amber","古铜",720]]},Ht={seed:jf,kgUnits:$f,clock:Kf,player:Jf,map:Qf,camera:td,weapons:ed,fusions:nd,passives:id,enemies:sd,waves:rd,eliteSpawns:od,maxMob:ad,maxElite:cd,meta:ld},{player:_t,map:zt,clock:po,camera:zn}=Ht,{escape:ae,move:Oa,contact:hd,camera:An}=Fa,wo=Ht.meta.skins.map(([i,t,e])=>({id:String(i),name:String(t),coins:+e})),Yn=po.hz,Qt=1/Yn,K=i=>Math.round(i*Yn),oe=i=>String(i/Ht.kgUnits),Bt=(i,t,e)=>Math.max(t,Math.min(e,i)),ud=i=>Math.min(_t.maxRadiusM,_t.radiusM*Math.cbrt(i/_t.startU)),Ae=i=>fd[i],fd=Object.fromEntries([...Ht.weapons,...Ht.fusions].map(i=>[i.id,i])),cr=i=>Ht.fusions.find(t=>t.pair.includes(i)),No=i=>Ht.passives.find(t=>t.id===i),Ne=(i,t)=>{const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n);return s?{x:e/s,z:n/s}:{x:0,z:-1}},xu={x:0,z:0},wt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Ll(i,t){const e=Math.hypot(i,t);if(e<=_t.deadZone)return{...xu};const n=(Math.min(1,e)-_t.deadZone)/(1-_t.deadZone)/e;return{x:Math.round(i*n*1e3)/1e3,z:Math.round(t*n*1e3)/1e3}}function cn(i){return function(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}}const yr=zt.blockers.map(([i,t,e,n,s])=>({kind:String(i),x:+t,z:+e,w:+n,d:+s}));function Ni(i,t,e=yr){return(e.open||Math.abs(i.x)+t<=zt.halfX&&Math.abs(i.z)+t<=zt.halfZ)&&e.every(n=>Math.hypot(Math.max(0,Math.abs(n.x-i.x)-n.w),Math.max(0,Math.abs(n.z-i.z)-n.d))>t)}function Re(i,t,e=yr){e.open||(i.x=Bt(i.x,t-zt.halfX,zt.halfX-t),i.z=Bt(i.z,t-zt.halfZ,zt.halfZ-t));for(const n of e){const s=i.x-n.x,r=i.z-n.z,o=s-Bt(s,-n.w,n.w),a=r-Bt(r,-n.d,n.d),c=o*o+a*a;if(!(c>=t*t))if(!c)n.w-Math.abs(s)<n.d-Math.abs(r)?i.x=n.x+(n.w+t)*Math.sign(s||1):i.z=n.z+(n.d+t)*Math.sign(r||1);else{const l=t/Math.sqrt(c)-1;i.x+=o*l,i.z+=a*l}}}function Zn(i,t,e,n){const s=i.x-e.x,r=i.z-e.z,o=t.x-i.x,a=t.z-i.z,c=s*s+r*r-n*n;if(c<=0)return 0;const l=o*o+a*a,h=o*s+a*r,u=h*h-l*c;return!l||h>=0||u<0?1/0:(-h-Math.sqrt(u))/l}function _u(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-8)return;const r=s/(2*n),o=Math.sin(r)/s,a=e*o,c=-t*o,l=Math.cos(r),[h,u,f,d]=i;i[0]=l*h+a*d-c*u,i[1]=l*u+c*h-a*f,i[2]=l*f+c*d+a*u,i[3]=l*d-a*h-c*f;const g=Math.hypot(...i);for(let x=0;x<4;x++)i[x]/=g}class dd{left=0;dropped=0;clear(){this.left=0}advance(t,e){for(this.left+=Math.max(0,t)*Yn,this.left>po.maxSteps&&(this.dropped+=this.left-po.maxSteps,this.left=po.maxSteps);this.left>=1-1e-9;)if(this.left-=1,!e()){this.clear();break}}}const Ms=[50,120,250,500],Bi={blast:{name:"爆裂球",icon:"bombEgg",text:["碾中敌人引爆周围，造成 28 伤害","爆炸扩大，伤害升到 48"]},spark:{name:"雷鸣球",icon:"rod",text:["每滚 5 米，电击 3 个目标","每滚 4 米，电击 5 个目标"]},thorns:{name:"荆棘球",icon:"spike",text:["每秒刺伤贴身敌人，静止也生效","刺伤范围扩大，伤害翻倍"]},magnet:{name:"贪吃球",icon:"reach",text:["吸入附近食物，多获得 25% 重量","吸力加倍，多获得 50% 重量"]},flock:{name:"鸡群球",icon:"hen",text:["两只小鸡护卫，轮流投蛋","四只小鸡护卫，投蛋加快"]},gas:{name:"沼气球",icon:"mushroom",text:["滚动留下 3 秒毒雾，持续伤敌","毒雾扩大，伤害翻倍"]},iron:{name:"重岩球",icon:"shell",text:["碾伤 +60%，掉重减少 15%，减速 6%","碾伤 +120%，掉重减少 30%，减速 12%"]}},vu=Object.keys(Bi),Mu=(i,t)=>Bi[i].text[t-1],pd=()=>({blast:0,spark:0,thorns:0,magnet:0,flock:0,gas:0,iron:0}),md=_t.maxRadiusM+.91;class gd{constructor(t=!1){this.racing=t,t&&(this.x=this.z=0,this.immune=0,this.save())}racing;x=zt.home[0];z=zt.home[1];u=_t.startU;before={x:this.x,z:this.z};speed=0;angle=0;turn=1;dist=0;hit=0;immune=K(_t.firstProtectSec);cooldown=0;boost=0;charge=0;rot=[0,0,0,1];passives={};attached=[];mud=0;blocks=yr.slice();forms=pd();wind=0;rush;rainy=!1;recoil;get frenzy(){return this.u>=1e4&&!this.racing}get broken(){return!this.racing&&this.u<_t.minU}get r(){if(this.racing)return Math.min(1.2,.34*Math.cbrt(this.u/50));const t=Math.max(0,Math.cbrt(this.u/1550)-1);return ud(this.u)+(t<=.5?t:.91-.41/(1+(t-.5)/.41))}get fx(){return Math.sin(this.angle)}get fz(){return-Math.cos(this.angle)}value(t,e=0){return this.passives[t]?No(t).rankValues[this.passives[t]-1]:e}mult(t){return 1+this.value(t)/100}get dashTicks(){return K(this.racing?Oa.dashCooldownSec:this.value("cool",_t.dashCdSec))}save(){this.before.x=this.x,this.before.z=this.z}advance(){const t=this.x-this.before.x,e=this.z-this.before.z;this.dist+=Math.hypot(t,e),_u(this.rot,t,e,this.r)}socket(t){const e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n),r=s?e/s:this.fx,o=s?n/s:this.fz,a=.62,[c,l,h,u]=this.rot,f=Math.hypot(1,a),d=2*(h*a-l*o),g=2*(c*o-h*r),x=2*(l*r-c*a);return[(r+u*d+h*g-l*x)/f,(a+u*g+c*x-h*d)/f,(o+u*x+l*d-c*g)/f]}move(t){this.save();const e=Bt((this.u-_t.startU)/(_t.heavyAtU-_t.startU),0,1),n=Math.min(1,Math.hypot(t.x,t.z));if(n&&!this.boost){const x=(_t.lightDpsTurn+(_t.heavyDpsTurn-_t.lightDpsTurn)*e)*this.mult("drift")*Math.PI/180*Qt,m=Math.atan2(t.x,-t.z)-this.angle;let p=Math.atan2(Math.sin(m),Math.cos(m));Math.abs(Math.abs(p)-Math.PI)<1e-6&&(p=this.turn*Math.PI),Math.abs(p)>1e-5&&(this.turn=Math.sign(p)),this.angle+=Bt(p,-x,x)}const s=!!t.dash&&!this.cooldown&&!this.boost&&(!!n||this.speed>.02);s&&(this.boost=K(_t.dashSec),this.cooldown=this.dashTicks,this.immune=Math.max(this.immune,K(_t.dashIFrameSec)));const r=this.boost>0,o=(_t.lightMps+(_t.heavyMps-_t.lightMps)*e)*this.mult("speed")*(this.mud>0?.67:1)*(1-.06*this.forms.iron)*(this.frenzy?1.27:1);r?this.speed=o*_t.dashSpeedFactor:this.speed+=(o*n-this.speed)*(1-Math.exp(-Qt/(n?_t.accelerateSec:_t.brakeSec*(this.rainy?3.8:1)))),this.speed<.02&&(this.speed=0);const a=this.fx*this.speed*Qt,c=this.fz*this.speed*Qt;if(this.x+=a,this.z+=c,this.recoil){const x=this.recoil;this.x+=x.x*.18,this.z+=x.z*.18,x.x*=.82,x.z*=.82,Math.hypot(x.x,x.z)<.02&&(this.recoil=void 0)}const l=this.x,h=this.z;Re(this,this.r,this.blocks),r&&(this.boost--,Math.hypot(this.x-l,this.z-h)>1e-6&&(this.boost=0,this.speed=0));const u=this.x-this.before.x,f=this.z-this.before.z,d=Math.abs(u)<=Math.abs(a)+1e-6&&Math.abs(f)<=Math.abs(c)+1e-6||Math.hypot(u,f)<=this.speed*Qt+1e-6,g=d?Math.hypot(u,f):0;return(d||this.recoil)&&this.advance(),r||(this.charge=Math.min(1,this.charge+g/this.value("breath",_t.chargeM))),this.charge>1-1e-8&&(this.charge=1),{dash:s,boosted:r,rolling:g/Qt>=_t.rollMinMps}}}const xd=["bulk","power","coins"],_d=i=>_t.xpByLevel.filter(t=>i>=t).length;class vd{constructor(t=Ht.seed,e=!1){this.seed=t,this.player=new gd(e),this.genes=cn(t+773),this.draw=cn(t+537)}seed;player;farmTick=0;roadTick=0;slots=Array(_t.weaponSlots).fill(null);xp=0;kills=0;spent=0;power=0;extra=0;prompt="";cards=[];events=[];choices=[];fusion="";tracked="";prompted=new Set;drafts={};henBonus=!1;seq=0;evolutions=[];unlocked=0;genes;draw;queue=[];requested="";declined=!1;get tick(){return this.farmTick+this.roadTick}get level(){return _d(this.xp)}get held(){return this.queue[0]}get growthCount(){return Math.max(0,this.level-1-this.spent)+Math.max(0,this.unlocked-this.evolutions.length)}get pendingCount(){return this.growthCount+this.queue.length+this.available.filter(t=>!this.prompted.has(t.id)).length}recordGrowth(){this.unlocked=Math.max(this.unlocked,Ms.filter(t=>this.player.u>=t*Ht.kgUnits).length)}get incoming(){return this.requested||this.held?.kind||""}emit(t,e=0,n=this.player,s=0,r=""){this.events.push({kind:t,delta:e,x:n.x,z:n.z,tick:this.tick,seq:++this.seq,id:s,source:r})}owned(t){return this.slots.find(e=>e&&(e.kind===t||e.kind===cr(t)?.id))}pair(t){const e=Ht.fusions.find(s=>s.id===t);if(!e)return[];const n=e.pair.map(s=>this.slots.findIndex(r=>r?.kind===s&&r.rank>=2)).sort((s,r)=>s-r);return n[0]<0?[]:n}get available(){return Ht.fusions.filter(t=>this.pair(t.id).length)}mate(t){return cr(t)?.pair.find(e=>e!==t)}missing(){const t=[];for(const e of this.slots){const n=e&&this.mate(e.kind);n&&!this.owned(n)&&t.push(n)}return t}addXp(t){this.xp+=t}convert(){this.level>=_t.xpByLevel.length?this.extra+=5:this.addXp(_t.duplicateXp)}star(t){if(t.rank===3){this.convert(),this.emit("converted");return}t.rank++,this.emit("star",t.rank,this.player,0,t.kind)}mount(t,e,n){const s=this.player;let r=s.socket(e);for(let o=1;o<=10&&this.slots.some((a,c)=>a&&n!==c&&a.local.reduce((l,h,u)=>l+h*r[u],0)>.61);o++){const a=o*2.4,c=.93-.18*o,l=Math.sqrt(1-c*c);r=[Math.cos(a)*l,c,Math.sin(a)*l]}this.slots[n]={kind:t,rank:1,cd:0,local:r,since:this.tick},t==="hen"&&!this.henBonus&&(s.u+=zt.henBonusU,this.henBonus=!0,this.emit("hen",zt.henBonusU)),this.emit("attach",0,s,n,t),this.tracked===t&&(this.tracked="")}complete(t=!0){const e=this.queue.shift();e&&(e.reserved=!1,e.taken=t,e.ignore=!t),this.declined=!1,this.requested=""}reserve(t){t.taken||t.ignore||t.reserved||(t.reserved=!0,this.queue.push(t))}boxes(){const t=[...this.missing(),...this.slots.filter(e=>e&&e.rank<3).map(e=>e.kind)];return[...new Set(t)].slice(0,2).concat(this.player.u<Ms[0]*Ht.kgUnits?"bulk":"xp")}draft(){const t=this.player,e=this.slots.filter(r=>r&&r.rank<3).map(r=>r.kind),n=Ht.passives.map(r=>r.id).filter(r=>(t.passives[r]||0)<2&&(t.passives[r]||Object.keys(t.passives).length<_t.passiveSlots)),s=r=>{const o=[];for(const a of r){if(this.cards.includes(a))continue;o.push(a);const c=this.mate(a);c&&this.owned(a)?.rank===1&&(this.owned(c)?.rank||0)>=2&&o.push(a)}o.length&&this.cards.push(o[Math.floor(this.draw()*o.length)])};for(s(e),s(n);this.cards.length<Math.min(3,e.length+n.length);)s([...e,...n]);for(const r of xd)this.cards.length<3&&this.cards.push(r)}upgrade(t){const e=this.player,n=this.owned(t);if(n)this.star(n);else if(t==="bulk")e.u+=_t.bulkU,this.emit("pickup",_t.bulkU),this.recordGrowth();else if(t==="power")this.power+=3;else if(t==="coins")this.extra+=5;else if(t==="xp")this.convert();else{const s=e.dashTicks;e.passives[t]=(e.passives[t]||0)+1,t==="cool"&&(e.cooldown=Math.ceil(e.cooldown*e.dashTicks/s))}}offer(t){this.prompt="fusion",this.fusion=t}reopen(t){!this.prompt&&this.pair(t).length&&this.offer(t)}decisions(t=!1){if(this.prompt)return;if(t){for(let n=0;n<this.queue.length;){const s=this.queue[n],r=this.owned(s.kind),o=this.slots.indexOf(null);if(s.type!=="weapon"||!r&&o<0){n++;continue}r?this.star(r):this.mount(s.kind,s,o),s.reserved=!1,s.taken=!0,this.queue.splice(n,1)}return}for(;this.held;){const n=this.held;if(n.type==="box"&&!this.requested){this.cards=this.boxes(),this.prompt="box";return}const s=this.incoming,r=this.owned(s),o=this.slots.indexOf(null);if(r)this.star(r);else if(o>=0)this.mount(s,n,o);else{const a=this.queue.findIndex((l,h)=>h>0&&l.type==="weapon"&&this.owned(l.kind));if(a>0){const[l]=this.queue.splice(a,1);this.star(this.owned(l.kind)),l.reserved=!1,l.taken=!0;continue}const c=this.available[0];c&&!this.declined?this.offer(c.id):this.prompt="swap";return}this.complete()}const e=this.available.find(n=>!this.prompted.has(n.id));if(e){this.offer(e.id);return}this.offerGrowth()}offerGrowth(){if(this.evolutions.length<Math.min(Ms.length,this.unlocked)){if(this.prompt="evolve",this.drafts.evolve){this.cards=this.drafts.evolve;return}const t=vu.filter(n=>this.player.forms[n]<2),e=t.find(n=>this.player.forms[n]===1);for(e&&this.cards.push(t.splice(t.indexOf(e),1)[0]);this.cards.length<3;)this.cards.push(t.splice(Math.floor(this.genes()*t.length),1)[0]);this.emit("mutation");return}if(this.spent<this.level-1){this.prompt="level";const t=this.drafts.level;t&&t.every(e=>!Ae(e)||this.slots.some(n=>n?.kind===e&&n.rank<3))?this.cards=t:this.draft(),this.emit("level")}}defer(){(this.prompt==="level"||this.prompt==="evolve")&&(this.drafts[this.prompt]=this.cards),this.prompt="",this.cards=[],this.fusion=""}quickUpgrade(){if(!this.growthCount)return 0;this.defer();let t=0;for(;this.growthCount;){this.offerGrowth();const e=this.prompt==="level"?this.cards.find(n=>this.owned(n))??this.cards[0]:this.cards[0];if(!e||!this.choose(e,!1))break;t++}return t}choose(t,e=!0){const n=this.prompt;if(!n)return!1;if(n==="evolve"){if(!this.cards.includes(t))return!1;const s=t;this.evolutions.push(s),this.emit("evolved",++this.player.forms[s],this.player,0,t)}else if(n==="level"){if(!this.cards.includes(t))return!1;this.upgrade(t),this.spent++}else if(n==="fusion")if(t==="fuse"){const[s,r]=this.pair(this.fusion);if(s===void 0)return!1;const o=this.slots[s],a=this.slots[r];this.slots[s]={kind:this.fusion,rank:o.rank+a.rank-3,local:o.local,since:this.tick,cd:Math.min(o.cd,a.cd,K(Ae(this.fusion).cd))},this.slots[r]=null,this.tracked="",this.emit("fuse",0,this.player,s,this.fusion)}else if(t==="later")this.prompted.add(this.fusion),this.declined=!!this.held;else return!1;else if(t==="leave")this.complete(!1);else if(n==="box"){if(!this.cards.includes(t))return!1;const s=Ht.weapons.find(r=>r.id===t);if(s){if(!this.owned(t)&&s.needU>this.player.u)return!1;this.requested=t}else this.upgrade(t),this.complete()}else{if(t==="xp")this.convert();else if(/^swap[0-3]$/.test(t))this.mount(this.incoming,this.held,Number(t.slice(-1)));else return!1;this.complete()}return this.choices.push({tick:this.tick,action:t}),(n==="level"||n==="evolve")&&delete this.drafts[n],this.prompt="",this.cards=[],this.fusion="",e&&this.decisions(),!0}}class Md extends vd{constructor(t=Ht.seed,e=!1,n=0){if(super(t,e),this.layout=n,this.drops=cn(t+73),!e){this.source("hen",...Yo(zt.fixedHen)),this.source("hive",...Yo(zt.forcedHive)),zt.layouts[n].forEach((s,r)=>this.source(zt.podOrder[s],...Yo(zt.pods[r])));for(const[s,r,o]of zt.starter)this.food(String(s),+r,+o);for(const s of zt.food)for(let r=this.items.filter(o=>o.kind===s.id).length;r<s.n;r++){const o=this.spot(null,300);if(!o)throw Error("田野布点失败");this.food(s.id,o.x,o.z)}for(const[s,r,o,a,c]of zt.livestock)for(let l=0;l<+r;l++)this.drop("animal",String(s),s==="sheep"?-9+l%3*1.15:6,s==="sheep"?-9.3+Math.floor(l/3)*1.16+.26*Math.sin(l*8):-8,+c,+o,+a)}}layout;items=[];drops;next=0;prevPatch=-1;peck=0;warned=!1;peckNext=0;fled=-1;henState="idle";drop(t,e,n,s,r,o=0,a=0){const c={id:++this.next,type:t,kind:e,x:n,z:s,r,need:o,gain:a,base:{x:n,z:s},taken:!1,ignore:!1,locked:!1,until:0,angle:2.25,respawn:0};return this.items.push(c),c}source(t,e,n){const s=Ht.weapons.find(r=>r.id===t);return this.drop("weapon",t,e,n,zt.sourceR,s.needU)}food(t,e,n){const s=zt.food.find(r=>r.id===t);return this.drop("food",t,e,n,s.r,0,s.gainU)}spot(t,e=20){let n;for(let s=0;s<e;s++){const r=t?{x:t.x+this.drops()*8-4,z:t.z+this.drops()*8-4}:{x:(this.drops()*2-1)*(zt.halfX-.65),z:(this.drops()*2-1)*(zt.halfZ-.65)};if(!(!Ni(r,.36,this.player.blocks)||!t&&Math.abs(r.x)<.9&&r.z>1.5&&r.z<11.5)&&!(t&&wt(this.player,r)<=this.player.r+1.5)&&!this.items.some(o=>!o.taken&&wt(r,o)<.75)){if(!t||wt(r,this.player)>6)return r;n=r}}return n}patch(t){for(let e=0;e<zt.patchFood;e++){const n=e*2*Math.PI/zt.patchFood,s={x:t.x+Math.cos(n),z:t.z+Math.sin(n)};Re(s,.23,this.player.blocks),this.food("clod",s.x,s.z).until=this.tick+K(zt.patchSec)}this.emit("patch",0,t)}resupply(){const t=this.player,e=this.tick;if(zt.bonusPatchAt.some(n=>e===K(n))){const n=zt.patchCenters.map((o,a)=>a).filter(o=>o!==this.prevPatch);this.prevPatch=n[Math.floor(this.drops()*n.length)];const[s,r]=zt.patchCenters[this.prevPatch];this.patch({x:s+Math.round(t.x/(zt.halfX*2))*zt.halfX*2,z:r+Math.round(t.z/(zt.halfZ*2))*zt.halfZ*2})}if(e===K(zt.resupplyAt[0])&&this.slots.filter(Boolean).length<2){const n=this.items.filter(s=>!s.taken&&s.type==="weapon"&&!this.owned(s.kind)&&t.u>=s.need).sort((s,r)=>+(r.kind==="hive"||r.kind==="hen")-+(s.kind==="hive"||s.kind==="hen")||wt(s,t)-wt(r,t))[0];if(n)for(let s=0;s<12;s++){const r=t.angle+(s%2?1:-1)*s*.27,o={x:t.x+Math.sin(r)*(t.r+1.5),z:t.z-Math.cos(r)*(t.r+1.5)};if(Ni(o,.35,t.blocks)&&!this.items.some(a=>!a.taken&&a!==n&&wt(a,o)<.55)){Object.assign(n,o,{base:o,ignore:!1}),this.tracked=n.kind,this.emit("support",0,n,n.id,n.kind);return}}this.patch({x:t.x+t.fx*2.6,z:t.z+t.fz*2.6})}if(e===K(zt.resupplyAt[1])&&!this.slots.some(n=>n&&Ht.fusions.some(s=>n.kind===s.id))){const n=this.missing()[0];n&&(this.items.filter(r=>!r.taken&&r.kind===n).sort((r,o)=>wt(r,t)-wt(o,t))[0]?this.tracked=n:(this.drop("box","box",t.x,t.z,.29),this.tracked="box"),this.emit("support",0,t,0,n))}}animateDrops(t){const e=this.player,n=this.tick;for(const s of this.items){if(s.reserved)continue;if(s.taken){if(s.respawn&&s.respawn<=n){const c=this.spot(s.base);c?Object.assign(s,c,{id:++this.next,taken:!1,respawn:0}):s.respawn=n+K(1)}continue}if(s.until&&n>=s.until){s.taken=!0;continue}if(s.type==="food"&&e.forms.magnet){const c=wt(e,s);if(c>e.r&&c<e.r+1.65*e.forms.magnet){const l=Ne(s,e);s.x+=l.x*Qt*5.5,s.z+=l.z*Qt*5.5}}if(s.type==="animal"){const c=n*.007+s.id*2.4;s.x=s.base.x+.29*Math.sin(c),s.z=s.base.z+.19*Math.cos(c),s.angle=Math.atan2(Math.cos(c),-Math.sin(c))}if(s.kind!=="hen")continue;const r=wt(e,s)-e.r,o=Ne(s,e);let a=0;if(e.u>=s.need?(this.peck=0,this.fled<0&&(this.fled=n),this.henState="flee",r<4.2&&(n-this.fled)%K(1.5)<K(.9)&&(a=-1.15)):this.peck?--this.peck===0&&(this.warned&&r<=.46&&t(4,-1),this.warned=!0,this.henState="idle"):r<=.52&&n>=this.peckNext?(this.peck=K(.45),this.peckNext=n+K(2),this.henState="warn",this.emit("warn-hen")):r<4.2&&r>.41?(this.henState="chase",a=.69):this.henState="idle",s.angle=Math.atan2(o.x,o.z)+(this.henState==="flee"?Math.PI:0),s.x+=o.x*a*Qt,s.z+=o.z*a*Qt,e.u<s.need&&wt(s,s.base)>2){const c=Ne(s.base,s);s.x=s.base.x+2*c.x,s.z=s.base.z+2*c.z}Re(s,s.r,e.blocks)}}collect(){const t=this.player,e=[];for(const s of this.items){if(s.taken||s.reserved)continue;const r=t.r+s.r+(s.type==="food"?_t.pickupPadM+t.value("reach")+(t.rainy?.8:0):0);if(Math.abs(s.x-t.x)>r+.35||Math.abs(s.z-t.z)>r+.35){s.ignore=s.locked=!1;continue}const o=Zn(t.before,t,s,r);o<=1?e.push({d:s,time:o}):wt(t,s)>r+.08&&(s.ignore=!1)}const n={food:0,animal:1,weapon:2,box:3};e.sort((s,r)=>n[s.d.type]-n[r.d.type]||s.time-r.time||s.d.id-r.d.id);for(const{d:s}of e){if(t.u<s.need){!s.locked&&s.kind!=="hen"&&this.emit("need",s.need-t.u,s,s.id,s.kind),s.locked=!0;continue}if(s.type==="weapon"||s.type==="box"){this.reserve(s);continue}s.taken=!0,s.type==="food"&&!s.until&&(s.respawn=this.tick+K(zt.food.find(o=>o.id===s.kind).respawn));const r=Math.round(s.gain*(s.type==="food"?1+t.forms.magnet*.25:1));t.u+=r,t.attached.push({kind:s.kind,local:t.socket(s),tick:this.tick,animal:s.type==="animal"}),t.attached.length>8&&t.attached.shift(),this.emit("pickup",r,s,s.id,s.kind)}this.decisions(!0)}}function Yo(i){return[i[0],i[1]]}const yd=["ant","guard","spit","horn","king"],yu=Object.fromEntries(Ht.enemies.map(i=>[i.id,i]));class Su{constructor(t,e,n,s){this.id=t,this.kind=e,this.x=n.x,this.z=n.z,this.cfg=yu[e],this.r=this.cfg.r,this.hp=this.max=s??this.cfg.hp}id;kind;x;z;cfg;r;hp;max;mode="walk";attack="bite";until=0;ready=0;nextRoll=0;step=0;hurt=0;phase=1;breaks=0;double=!1;struck=!1;aim={x:0,z:1};start={x:0,z:0};end={x:0,z:0};reach=0;angle=0;guardian=!1;get wildlife(){return!1}power=0;get elite(){return this.kind==="king"||this.kind==="horn"}get active(){return this.hp>0&&this.mode!=="burrow"}interrupt(t){this.mode="recover",this.until=t+84,this.double=!1,this.ready=this.until+40}}function Sd(i,t,e){const n=wt(i,t);if(n>i.reach+e)return!1;if(n<=e||!i.angle)return!0;const s=Ne(i,t),r=Math.acos(Bt(s.x*i.aim.x+s.z*i.aim.z,-1,1))-i.angle/2;if(r<=0)return!0;const o=Bt(n*Math.cos(r),0,i.reach);return n*n+o*o-2*n*o*Math.cos(r)<=e*e}class bd{list=[];king;id=0;rng;totals={requested:0,spawned:0,skipped:0,elites:0,boss:0};last=-1;constructor(t){this.rng=cn(t+173)}spawn(t,e,n){const s=new Su(++this.id,t,e,n);return this.list.push(s),t==="king"&&(this.king=s,this.totals.boss++),t==="horn"&&this.totals.elites++,s}spot(t,e,n,s=!1){const r=t.player,o=this.king?Ht.camera.bossWidth:Math.max(Ht.camera.minWidth,2*r.r/Ht.camera.diameterRatio);for(let a=0;a<30;a++){const c=a<6&&this.rng()<.19&&!s,l=a<8?n:a<16?-n:this.rng()>.5?1:-1,h=r.x+(c?this.rng()-.5:l*(.5+.065*this.rng()))*o+l*.32,u=r.z+(c?-o*1.4:(this.rng()-.59)*o*.92),f={x:h,z:u};if(!(wt(r,f)<(s?4:r.r+2+e)||!Ni(f,e,r.blocks))&&!(a<15&&this.list.some(d=>wt(d,f)<d.r+e+.05)))return f}}waves(t){const e=t.tick,n=t.player;if(e!==this.last){if(this.last=e,e%60===0){this.list=this.list.filter(s=>s.elite||wt(s,n)<28);for(const s of this.list){if(!s.elite||wt(s,n)<18)continue;const r=this.spot(t,s.r,1,!0);r&&Object.assign(s,r,{mode:"emerge",until:e+K(1),ready:e+K(1),double:!1})}}for(const[s,r]of Ht.eliteSpawns)if(e===K(s)&&this.list.filter(o=>o.kind==="horn").length<Ht.maxElite){const o=this.spawn("horn",this.spot(t,.66,1,!0)??{x:n.x+5,z:n.z},r);o.ready=e+K(1),t.emit("elite",0,o,o.id),t.tracked="horn"}if(e===K(Ht.clock.bossSecond)&&!this.king){this.list=this.list.filter(o=>!o.elite).sort((o,a)=>wt(o,n)-wt(a,n)).slice(0,15);const s={x:n.x,z:n.z+(n.z>-9?-4.28:4.28)},r=this.spawn("king",Ni(s,.92,n.blocks)?s:this.spot(t,.92,1,!0)??{x:n.x+5,z:n.z});r.mode="emerge",r.until=e+K(1),r.ready=r.until,t.emit("king",0,r,r.id),t.tracked="king"}for(const s of Ht.waves){const r=e-K(s.start),o=K(s.every);if(r<0||e>=K(s.end)||r%o)continue;const a=s.batches[r/o%s.batches.length];let c=this.list.filter(l=>!l.elite).length;for(let l=0;l<3;l++)for(let h=0;h<a[l];h++){const u=++this.totals.requested,f=yd[l],d=c<Ht.maxMob&&this.spot(t,yu[f].r,u%2?1:-1);if(!d){this.totals.skipped++;continue}const g=this.spawn(f,d);c++,this.totals.spawned++,g.mode="burrow",g.until=e+K(.8)}}}}tell(t,e,n,s=!1){const r=t.tick,o=t.player,a=e.kind==="king";e.mode="tell",e.attack=n,e.start={x:e.x,z:e.z},e.aim=Ne(e,o),e.reach=e.r+.08,e.angle=0,e.power=e.cfg.damage,e.struck=!1;let c=e.cfg.tell;if(s||(e.ready=r+K(e.cfg.cd)),n==="rush"){const l=s?4:a?5.5:4.5;s&&(c=.8),e.reach=0;for(let h=1;h<=Math.ceil(l*40);h++){const u=Math.min(l,h/40);if(!Ni({x:e.x+e.aim.x*u,z:e.z+e.aim.z*u},e.r,o.blocks))break;e.reach=u}e.end={x:e.x+e.aim.x*e.reach,z:e.z+e.aim.z*e.reach}}else if(n==="acid"){const l=o.speed>.6?o.r*.62:0;e.end={x:o.x-o.fx*l,z:o.z-o.fz*l},e.reach=.65}else n==="slash"?(e.angle=70*Math.PI/180,e.reach=e.r+.6):n==="slam"?(c=1,e.reach=2.3,e.power=27):n==="fan"&&(c=.9,e.angle=110*Math.PI/180,e.reach=2.8,e.power=30);e.until=r+K(c),e.elite&&t.emit("tell",0,e,e.id,n)}action(t,e,n){const s=t.tick,r=t.player;if(e.hurt&&e.hurt--,e.mode==="burrow"||e.mode==="emerge"||e.mode==="recover"||e.mode==="break"){if(s<e.until)return;e.mode="walk"}if(e.mode==="pause"){s>=e.until&&this.tell(t,e,"rush",!0);return}if(e.mode==="tell"){if(s<e.until)return;if(e.attack==="rush")e.mode="charge";else{(e.attack==="acid"?wt(e.end,r)<=e.reach+r.r:Sd(e,r,r.r))&&n(e.power,e.id);const c=e.attack==="acid"?e.end:e;t.emit("strike",0,c,e.id,e.attack),e.mode="recover",e.until=s+K(e.elite?.8:.22);return}}if(e.mode==="charge"){const c={x:e.x,z:e.z},l=Math.min(wt(e.end,e),Qt*(e.kind==="king"?7:6));e.x+=l*e.aim.x,e.z+=l*e.aim.z,!e.struck&&Zn(c,e,r,e.r+r.r)<=1&&(n(e.power,e.id),e.struck=!0),wt(e,e.end)<1e-5&&(e.double?(e.mode="pause",e.double=!1,e.until=s+K(.35)):(e.mode="recover",e.until=s+K(e.kind==="king"?1.1:1)));return}const o=wt(r,e)-r.r-e.r;if(e.aim=Ne(e,r),s>=e.ready){if(e.elite&&(e.kind==="king"||o<4.4)){const c=e.phase===1?["rush","rush","slam"]:["rush","slam","fan"],l=e.kind==="horn"?"rush":c[e.step++%3];e.double=e.phase===2&&l==="rush",this.tell(t,e,l);return}if(e.kind==="spit"&&o<=3.5){this.tell(t,e,"acid");return}if(e.kind==="guard"&&o<=.55){this.tell(t,e,"slash");return}if(e.kind==="ant"&&o<=.08){this.tell(t,e,"bite");return}}const a=e.kind==="spit"?o<2.6?-1:o>3.5?1:0:o>(e.elite?.57:.014)?1:0;e.x+=Qt*e.cfg.speed*e.aim.x*a,e.z+=Qt*e.cfg.speed*e.aim.z*a,Re(e,e.r,t.player.blocks)}step(t,e){const n=new Map;for(const s of this.list){if(this.action(t,s,e),s.mode!=="walk"||s.elite)continue;const r=Math.floor(s.x/2)+Math.floor(s.z/2)*32;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=n.get(r+o+a*32);if(c)for(const l of c){const h=s.x-l.x,u=s.z-l.z,f=s.r+l.r+.023,d=h*h+u*u;if(d<f*f){const g=Math.sqrt(d)||.001,x=.52*(f-g)/g;s.x+=h*x,s.z+=u*x,l.x-=h*x,l.z-=u*x,Re(l,l.r,t.player.blocks)}}}Re(s,s.r,t.player.blocks),n.has(r)||n.set(r,[]),n.get(r).push(s)}}cleanup(t){for(const n of this.list)n.hp<=0&&(t.kills++,t.addXp(n.cfg.xp),t.emit("kill",n.cfg.xp,n,n.id,n.kind),n.kind==="horn"&&t.drop("box","box",n.x,n.z,.3));this.list=this.list.filter(n=>n.hp>0);const e=this.king;e&&e.hp>0&&e.phase===1&&e.hp<=e.max/2&&(e.phase=2,e.breaks++,e.step=0,e.mode="break",e.double=!1,e.until=t.tick+K(.8),e.ready=Math.max(e.ready,e.until),t.emit("break",0,e,e.id))}}const Ki=Math.PI,qo=[-1,1];function Ba(i){const t=[],e=cn(895);function n(s,r,o,a=1,c=0){t.push({kind:s,x:r,z:o,size:a,yaw:c})}if(i){for(let s=-109;s<16;s+=2.3)for(const r of qo)n("fence",7.25*r,s,2.31,Ki/2),e()<.58&&n("tree",r*(8.33+e()*1.43),s,1.2+e()*1.12,e()*Ki),n("rock",r*(7.86+e()*2),s+.633,1+e()*1.55);for(const s of qo)for(let r=-115;r<20;r+=17){const o=r+(s>0?8:0)+e()*2,a=(r+115)/17+(s>0?1:0);if(a%3===0)n("barn",s*13.6,o,3.06+.55*e(),-(.35+.35*e())*s),n("hay",s*12.7,o+4,1.96,s*.25),n("barn",s*17.58,o-1.1,1.9,-.83*s);else if(a%3===1){n("crate",s*13.1,o+2,1.73,-.94*s),n("fence",s*14.1,o-1,6.6,.27*s);for(let c=0;c<5;c++)n("sheep",s*(11.7+e()*4.5),o+5+c*1.22,1.21,-s*(1.91+e()*.86))}else{for(let c=0;c<2;c++)n("hay",s*13.61,o+c*3.5,2.39,-.17*s);n("crate",s*12.85,o+7,1.94,-s*.42)}for(let c=0;c<4;c++)n("tree",s*(16.9+e()*3.8),o+4+e()*9,1.2+e()*1.8,e()*Ki)}}else{for(const{kind:s,x:r,z:o,w:a}of yr)(s==="cottage"||s==="shed")&&n("barn",r,o,a*1.38,.49),s==="pine"&&n("tree",r,o,1.43),s==="cart"&&n("crate",r,o,1.33,-.96),s==="rocks"&&n("rock",r,o,3.39);for(const s of qo){for(let r=-12;r<zt.halfX;r+=.88)n("tree",r,s*(zt.halfZ+1.24+e()*2),.64+e()*1.28,e()*Ki);for(let r=-16;r<zt.halfZ;r+=.95)n("tree",s*(zt.halfX+1.26+e()*2),r,.61+e()*1.24,e()*Ki);for(let r=-12;r<=12;r+=2)n("post",r,s*16);for(let r=-14;r<=14;r+=2)n("post",s*12,r)}for(const[s,r,o]of[[-9.2,13.5,5],[8,-13,5],[13,4,6],[-14,-8,6],[5,17,5],[-6,-17,5],[14,-5,6]])for(let a=0;a<o;a++)n("tree",s+(e()-.5)*2,r+(e()-.5)*2,.66+e()*.77,e()*Ki);for(const[s,r,o]of[[-8.4,-10.44,1.1],[4.92,-7.29,.92],[-4.89,6,.79],[6.19,11,.92],[3.3,-12,.95]])n("hay",s,r,o,-.57);for(const[s,r,o]of[[-10.41,-10.82,-.47],[-6,-13.23,.26],[9.1,11.55,.31],[6.93,12.29,.56],[-5.3,6.7,.3],[5.7,-8.5,.37],[-2.86,11.91,-.33],[2.78,8.61,.42],[-3.13,3.7,-.28]])n("fence",s,r,1.58,o);for(const[s,r]of[[0,-.5],[1.19,-1.6],[-3,-4.2],[4,5.6],[-6.6,8.5],[7.8,-10],[.5,-8.2],[-5.4,-6.5],[8,.2]])n("bale",s,r,.57,.31);for(const[s,r]of[[-1.4,-1.7],[.35,-2.8],[6.1,3.3],[-5.6,-3],[2.4,-9.7],[-7,9.4],[9,-2.2],[-9,2.7]])n("keg",s,r,1,0);for(const[s,r]of[[3.8,-3.1],[5.1,-3.3],[-5.5,.3],[8.9,6.4],[-2.7,-10.8],[-7.7,12.6],[-9.9,-4.4],[7.2,-13.4]])n("tree",s,r,.98+e()*.38,e());n("tractor",-6.8,12.6,.46,.92),n("barn",9.4,2.9,1.34,-.48),n("crate",-3.6,-7.6,1.1,.85),n("windmill",4.2,-11.1,1.32,.35);for(let s=0;s<89;s++){const r=e()*24-12,o=e()*32-16;Math.abs(r)<1.3&&o>1||(n("rock",r,o,e()*.51+.25,s),s%3===0&&n("sprig",r+.18,o-.074,.71+s%5*.075,s*1.2))}}return t}const ai={sprig:{name:"嫩草",need:5,gain:1,color:10064180},rock:{name:"石块",need:12,gain:2,color:11640454},bale:{name:"草垛",need:25,gain:9,color:14922826},keg:{name:"火药桶",need:30,gain:10,color:13391650},hay:{name:"麦田",need:40,gain:23,color:15384417},crate:{name:"木车",need:100,gain:44,color:9393205},fence:{name:"栅栏",need:200,gain:24,color:9459251},tree:{name:"松树",need:200,gain:38,color:6578989},windmill:{name:"风车",need:200,gain:56,color:11756342},barn:{name:"农舍",need:500,gain:135,color:12082487},tractor:{name:"拖拉机",need:500,gain:150,color:12207916}};function Ui(i){return(i.kind==="rock"&&i.size>2?100:ai[i.kind].need)*10}const bu=i=>!!ai[i.kind]&&Math.abs(i.x)<zt.halfX&&Math.abs(i.z)<zt.halfZ;function Ul(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.cos(i.yaw),r=Math.sin(i.yaw);if(i.kind==="fence"||i.kind==="hay"||i.kind==="barn"){const o=i.kind==="fence"?.07:i.size*.49;return Math.hypot(Math.max(0,Math.abs(e*s-n*r)-i.size*(i.kind==="fence"?.5:.76)),Math.max(0,Math.abs(n*s+e*r)-o))}return Math.hypot(e,n)-i.size*({rock:.19,sprig:.08,tree:.25,crate:.52,bale:.74,keg:.25,tractor:1.65,windmill:.4}[i.kind]??0)}const wd=Ba(!1).filter(bu);class Ed{pieces=wd.map(t=>({...t}));cargo=[];debris=[];scars=[];blocks=Object.assign(yr.slice(),{open:!0});constructor(){for(const t of this.pieces){if(!["windmill","tractor","barn"].includes(t.kind)||this.blocks.some(n=>n.x===t.x&&n.z===t.z))continue;const e=t.kind==="windmill"?.4:t.kind==="tractor"?.72:.92;this.blocks.push({x:t.x,z:t.z,w:e,d:e*.84,kind:t.kind})}}nearby(t,e){return this.pieces.filter(n=>!n.gone&&Math.abs(n.x-t.x)<e+2&&Math.abs(n.z-t.z)<e+2&&Ul(n,t)<=e)}crush(t,e){e.gone||(e.gone=!0,this.debris.push({o:e,tick:t.tick,intact:!1}),this.scars.push(e))}take(t,e,n){if(e.gone)return;const s=t.player,r=ai[e.kind];e.gone=!0;const o=this.blocks.findIndex(h=>h.x===e.x&&h.z===e.z);o>=0&&this.blocks.splice(o,1);const a=Ui(e)>=1e3,c=10*Math.round((e.kind==="rock"&&a?30:r.gain)*(n?1:.5));s.u+=c;const l=e.kind==="sprig"||e.kind==="rock"&&!a;if(!l){if(this.debris.push({o:e,tick:t.tick,intact:n}),this.scars.push(e),n&&e.kind!=="keg"){const h=s.socket(e);this.cargo=this.cargo.filter(u=>u.local.reduce((f,d,g)=>f+d*h[g],0)<.55),this.cargo.length>=3&&this.cargo.shift(),this.cargo.push({o:e,local:h})}if(e.kind==="keg"){t.fire.burst(e,2.24,84,"barrel");for(const h of this.nearby(e,2.24))Ui(h)<=2e3&&this.take(t,h,!1)}else a&&t.fire.burst(e,1.9,45,"charge")}if(n?t.stats.eaten++:t.stats.smashed++,s.rush&&!l){const h=++s.rush.combo;h>1&&t.emit("combo",h,e)}t.emit(l?"pickup":n?"eat":"smash",c,e,0,e.kind)}step(t,e){const n=t.player;this.debris=this.debris.filter(s=>t.tick-s.tick<40);for(const s of this.pieces){if(s.gone)continue;if(Math.abs(n.x-s.x)>n.r+2.4||Math.abs(n.z-s.z)>n.r+2.4){s.blocked=!1;continue}const r=this.blocks.find(l=>l.x===s.x&&l.z===s.z),o=r?Math.hypot(Math.max(0,Math.abs(n.x-s.x)-r.w),Math.max(0,Math.abs(n.z-s.z)-r.d)):Ul(s,n);if(o>n.r+.015){o>n.r+.3&&(s.blocked=!1);continue}const a=Ui(s),c=e&&(a<=2e3||n.u>=a*.5);n.u>=a||c||s.kind==="keg"?this.take(t,s,n.u>=a&&s.kind!=="keg"):!s.blocked&&a>=250&&(s.blocked=!0,t.emit("locked",a,s,0,s.kind))}Re(n,n.r,this.blocks),n.frenzy&&!t.stats.frenzy&&(t.stats.frenzy=!0,t.emit("frenzy"),t.fire.burst(n,6,180,"barrel"))}}const Td={hawk:"猎隼俯冲",mole:"巨鼹连掘",quake:"铁角震波"},ms=5.6,Dl=K(.86),Ad=Math.PI*2/3,ws=K(1.08),Eo=7.6,Zo=K(Ht.clock.bossSecond);function wu(i,t){return Bt((t-i.at)/ws,0,1)*Eo}class Rd{current;next=1/0;remaining=0;first="hawk";nextKind="hawk";quakeAt=Zo;window(t){t.tick<K(60)||t.tick>=Zo||(this.next=t.tick+K(.55),this.remaining=t.player.u>=2500?3:t.player.u>=1e3||t.tick>=K(150)?2:1,this.nextKind=this.first,this.first=this.first==="hawk"?"mole":"hawk")}launch(t,e,n=1){const s=t.player,r=t.horde.king,o=e==="quake"&&r?r:s,a=e==="hawk"?1.85:e==="mole"?n===1?1.5:1.32:r?.phase===2?1.06:1.31,c={kind:e,round:n,x:o.x,z:o.z,began:t.tick,lock:t.tick+(e==="hawk"?K(.8):0),at:t.tick+K(a),yaw:Math.atan2(s.fx,s.fz),radius:e==="hawk"?1.18+s.r*.69:e==="mole"?.84+s.r*.56:Eo};this.current=c,t.emit("hunt",n,o,0,e)}strike(t,e,n,s,r){const o=t.player,a=n&&!o.immune&&!o.rush&&!o.boost&&!o.broken;return e.resolved=t.tick,e.dodged=!a,a?t.loseMass(o.u*s/100+r*Ht.kgUnits,-130,e.kind):t.emit("evade",0,o,0,e.kind),a}hawk(t,e){const n=t.player,s=t.tick;if(e.held){const r=e.held,o=Math.acos(Bt(Math.cos(n.angle-r.angle),-1,1));if(n.boost||n.rush||o>=Ad){e.held=void 0,e.dodged=!0,e.resolved=s,t.emit("throwoff",0,n,0,e.kind);return}s>=r.next&&(t.loseMass(n.u*.18+25,-131,"talons"),r.next+=Dl,--r.remaining===0&&(e.held=void 0,e.resolved=s))}else if(s<=e.lock){const r=Math.min(n.speed,3.3)*.84;e.x=n.x+n.fx*r,e.z=n.z+n.fz*r,s===e.lock&&t.emit("huntLock",0,e,0,e.kind)}else s===e.at&&this.strike(t,e,wt(e,n)<=e.radius,34,5)&&!n.broken&&(e.resolved=void 0,e.held={angle:n.angle,next:s+Dl,remaining:3},t.emit("snared",0,n,0,e.kind))}step(t){const e=t.tick,n=t.player,s=t.horde.king;if(n.broken)return;(t.encounters.traffic.charge||t.encounters.active==="storm"||s||e>=Zo)&&(this.remaining=0,this.current?.kind!=="quake"&&(this.current=void 0));const o=this.current;if(!o){s&&e>=this.quakeAt&&s.hp>0&&s.mode==="recover"?(this.launch(t,"quake"),this.quakeAt=e+K(s.phase===2?3.55:6.2)):this.remaining&&e>=this.next&&(this.launch(t,this.nextKind),this.nextKind=this.nextKind==="hawk"?"mole":"hawk",this.next=e+K(5.28),this.remaining--,n.u<300&&(this.remaining=0));return}if(o.resolved!==void 0){if(e-o.resolved<K(.42)||o.kind==="quake"&&e<o.at+ws)return;o.kind==="mole"&&o.round===1?this.launch(t,"mole",2):this.current=void 0;return}if(o.kind==="hawk"&&this.hawk(t,o),o.kind==="mole"&&e===o.at){const a=n.x-o.x,c=n.z-o.z,l=a*Math.cos(o.yaw)-c*Math.sin(o.yaw),h=a*Math.sin(o.yaw)+c*Math.cos(o.yaw);this.strike(t,o,Math.abs(l)<=o.radius&&Math.abs(h)<=ms,38,7)}o.kind==="quake"&&e>=o.at&&(wt(o,n)<=wu(o,e)?this.strike(t,o,!0,s?.phase===2?51:42,9):e-o.at>=ws&&this.strike(t,o,!1,0,0))}}const Pr={hawk:"猎隼",talons:"鹰爪撕扯",mole:"巨鼹",quake:"铁角震波",hen:"母鸡",swarm:"蜂群",hail:"冰雹",wash:"冲刷",briar:"荆棘",bog:"酸沼",vent:"地火",ram:"公羊",boar:"野猪",scorpion:"赤岩蝎",croc:"沼鳄",venom:"毒液",ant:"工蚁",guard:"兵蚁",spit:"酸蚁",horn:"独角仙",king:"铁角王"},Ha=K(1.16);class Il{ice=[];soak=0;damaged=!1;step(t,e,n){const s=t.player,r=t.tick;if(e%K(3)===24&&r+Ha<t.encounters.until){const a=Math.floor(e/K(3)),c=a>0&&s.speed>.4&&!s.rush?Math.min(s.speed,3)*.82:0,l=s.angle+a*1.37;for(let h=0;h<(a===0?3:5);h++){const u=l+(h-1)*Math.PI/2,f=h?3.7+s.r*.54:0;this.ice.push({x:s.x+s.fx*c+Math.sin(u)*f,z:s.z+s.fz*c+Math.cos(u)*f,r:h?.88:1.15,at:r+Ha})}t.emit("thunder")}let o=!1;this.ice=this.ice.filter(a=>{const c=r-a.at;if(c<0)return!0;if(c>=K(2.8))return!1;const l=wt(s,a);if(!c){t.fire.flash("hit",a,a.r);for(const h of t.harvest.nearby(a,a.r))["bale","fence","sprig"].includes(h.kind)&&t.harvest.crush(t,h);l<=a.r+s.r*.48&&!s.immune&&n(r<K(80)?13:18,-101,"hail")}return l<a.r+.14&&!s.rush&&(o=!0),!0}),o?++this.soak>=K(.65)&&(this.soak=0,t.hurt(5,-102,"wash")):this.soak=0}}const Cd=(i,t)=>i.x*t.x+i.z*t.z,Pd={x:0,z:0};class kl{constructor(t,e,n,s,r){this.kind=e,this.pass=n,this.total=s;const o=e==="tractor",a=t.player;this.lockAt=t.tick+K(n===1?.86:.68),this.speed=(o?11.7:10.4)+(t.tick>=K(100)?1.5:0),this.radius=o?.98:.43,this.offsets=o?[0]:[0,-.83,.83],this.width=o?this.radius:this.radius+.83;const c=a.angle+r*(n===1?1.24:n===2?1.94:1.52);this.start={x:a.x+Math.sin(c)*6.2,z:a.z-Math.cos(c)*6.2},this.track(t)}kind;pass;total;start={x:0,z:0};dir={x:0,z:1};phase="tracking";outcome;lockAt;launchAt=0;travel=0;speed;radius;offsets;width;length=18;track(t){const e=t.player,n=Math.min(3.1,Math.hypot(e.x-e.before.x,e.z-e.before.z)/Qt),s=Ne(e.before,e),r=.38+(this.width+e.r)/2.55,o={x:e.x+s.x*n*r,z:e.z+s.z*n*r};this.dir=Ne(this.start,o),this.launchAt=this.lockAt+K(Math.max(.44,r-wt(this.start,o)/this.speed))}at(t,e=this.travel){const n=e-(t?.96:0);return{x:this.start.x+this.dir.x*n+this.dir.z*t,z:this.start.z+this.dir.z*n-this.dir.x*t}}step(t,e){const n=t.player;if(this.phase==="tracking"){if(this.track(t),t.tick<this.lockAt)return;this.phase="locked",t.emit("raidLock",this.pass,this.start,0,this.kind)}const s=t.tick>=this.launchAt;if(!s&&!n.rush)return;const r=this.travel;if(s&&(this.phase="running",this.travel+=this.speed*Qt),s&&this.kind==="tractor")for(const o of t.harvest.nearby(this.at(0),this.radius))(o.kind==="fence"||o.kind==="bale")&&t.harvest.crush(t,o);for(const o of this.offsets){if(this.outcome)break;const a=this.at(o,r),c=this.at(o);if(Zn({x:a.x-n.before.x,z:a.z-n.before.z},{x:c.x-n.x,z:c.z-n.z},Pd,this.radius+n.r)>1)continue;const l=n.rush;if(l&&l.power===1&&Cd(l.dir,this.dir)<-.5){this.outcome="counter",this.phase="clear",t.stats.counters++,n.u+=_t.counterU,n.cooldown=0,l.combo++,t.fire.burst(c,3.4,90,"rush"),t.emit("repel",_t.counterU,c,0,this.kind);return}if(s){if(n.boost>=K(_t.dashSec-_t.dashIFrameSec)&&Math.abs(n.fx*this.dir.x+n.fz*this.dir.z)<.76){this.outcome="evaded",t.emit("sidestep");break}this.outcome="hit",e.crash(t,this)}}this.travel>=this.length&&(this.phase="clear",this.outcome??="evaded")}}class Ld{charge;pieces=[];hits=0;next=0;side=1;begin(t,e,n){this.hits=0,this.side=n;const s=t.tick<K(80)?2:3;this.charge=new kl(t,e,1,s,n),this.next=t.tick+K(3.9)}step(t){let e=this.charge;if(e.phase==="clear"){if(e.pass===e.total)return!0;if(t.tick<this.next)return!1;this.next=t.tick+K(3.9),this.side*=-1,this.charge=e=new kl(t,e.kind,e.pass+1,e.total,this.side),t.emit("approach",e.pass,e.start,0,e.kind)}return e.step(t,this),!1}crash(t,e){const n=t.player,s=e.kind==="tractor";this.hits++,t.stats.crashes++;const r=t.hurt(s?30:21,s?-61:-60,e.kind);n.hit=K(.32),n.boost=0,n.wind=0,n.rush&&(n.rush.interrupted=!0),n.speed=0;const o=s?1.55:1.04;n.recoil={x:e.dir.x*o,z:e.dir.z*o},t.emit("spill",-r,n,0,e.kind),t.fire.flash("hit",n,n.r+.52);const a={x:n.x,z:n.z};for(let c=0;c<3;c++){const l=Math.floor(r*(c+1)/6)-Math.floor(r*c/6);if(!l)continue;const h=Math.atan2(-e.dir.x,-e.dir.z)+(c-1)*1.25,u={x:n.x+Math.sin(h)*(n.r+1.15),z:n.z+Math.cos(h)*(n.r+1.15),born:t.tick,from:a,u:l};Re(u,.2,n.blocks),this.pieces.push(u)}}recover(t){if(!this.pieces.length)return;const e=t.player;this.pieces=this.pieces.filter(n=>{const s=t.tick-n.born;return s>K(5)?!1:s<K(.46)||wt(n,e)>e.r+.21?!0:(e.u+=n.u,t.emit("pickup",n.u,n,0,"salvage"),!1)})}}const Ks={gold:["黄金母鸡","抓住它拿补给箱"],herd:["牛群暴走","变红后转向 · 蓄满迎击"],swarm:["蜂群来袭","蓄力撞散蜂群"],storm:["冰雹暴雨","躲开红圈 · 积水冲掉重量"],shower:["天降大粪","抢收金色粪团"],tractor:["拖拉机突袭","变红后转向 · 蓄满迎击"],thief:["抢球大盗","追上对手，夺回粮袋"]},Ud=Object.keys(Ks);class Dd{active;until=0;next=K(12);began=0;points=[];deck=[];rng;stolen=0;traffic=new Ld;weather=new Il;index=0;constructor(t){this.rng=cn(t+407)}choose(){const t=this.index++;if(t%2===0)return t%4===0?"herd":"tractor";if(t%6===1)return"storm";if(!this.deck.length){this.deck=Ud.filter(e=>e!=="herd"&&e!=="tractor"&&e!=="storm");for(let e=this.deck.length-1;e>0;e--){const n=Math.floor(this.rng()*(e+1));[this.deck[e],this.deck[n]]=[this.deck[n],this.deck[e]]}}return this.deck.pop()}start(t,e){const n=t.player;this.stolen=0,this.active=e,this.traffic.charge=void 0,this.points=[],this.began=t.tick,this.until=t.tick+K(13),this.next=t.tick+K(16+Math.floor(4*this.rng())),n.rainy=e==="storm",n.rainy&&(this.weather=new Il);const s=(r,o,a=0,c=0,l=0)=>{this.points.push({x:r,z:o,a:l,speed:c,delay:a,hit:!1,gone:!1})};if(e==="herd"||e==="tractor")this.traffic.begin(t,e,this.rng()<.5?-1:1);else if(e!=="storm"){t.hunts.window(t);const r=e==="swarm"?9:e==="shower"?12:1;for(let o=0;o<r;o++){const a=n.angle+Math.PI*2*o/r+(r===1?.37:this.rng()*.4),c=n.r+1.8+this.rng()*1.7,l={x:n.x+Math.sin(a)*c,z:n.z-Math.cos(a)*c};Re(l,.38,n.blocks),wt(l,n)<n.r+.9&&(l.x=n.x+(n.x>0?-c:c),Re(l,.38,n.blocks)),s(l.x,l.z,e==="shower"?o*20+46:e==="swarm"?45+o*9:0,0,a)}}t.emit("encounter",0,n,0,e)}get target(){if(!(this.active!=="gold"&&this.active!=="thief"))return this.points.find(t=>!t.gone)}stop(t,e){const n=e?this.traffic.charge?_t.raidRewardU:_t.eventRewardU:0;this.traffic.charge=void 0,e&&(t.stats.events++,t.player.u+=n),t.emit(e?"reward":"missed",n,t.player,0,this.active),this.active=void 0,t.player.rainy=!1,this.weather.ice=[],this.points=[]}step(t,e){const n=t.player,s=t.tick;this.traffic.recover(t),!this.active&&s>=this.next&&s<K(Ht.clock.bossSecond-14)&&this.start(t,this.choose());const r=this.active;if(!r)return;const o=s-this.began;if(s>=this.until){this.stop(t,r==="storm"&&!this.weather.damaged||r==="shower"&&this.points.filter(a=>a.gone).length>=5);return}if(r==="storm")return this.weather.step(t,o,e);if(r==="herd"||r==="tractor"){this.traffic.step(t)&&this.stop(t,!this.traffic.hits);return}for(const[a,c]of this.points.entries()){if(c.gone||c.delay>o)continue;const l=Ne(c,n);if(r!=="shower"){const f=r==="gold"||r==="thief"&&c.hit;c.a=Math.atan2(l.x,l.z)+(f?Math.PI:0)+Math.sin(o*.052+a)*.57;const d=r==="swarm"?1.7:r==="gold"?1.63:2.05;c.x+=Math.sin(c.a)*Qt*d,c.z+=Math.cos(c.a)*Qt*d,Re(c,.2,n.blocks)}if(wt(c,n)>n.r+.23)continue;const h=n.rush||n.boost||n.frenzy;if(r==="thief"&&!c.hit&&!h){if(n.immune)continue;c.hit=!0,this.stolen=t.loseMass(5*Ht.kgUnits,-50,"thief"),this.stolen&&t.emit("stolen",-this.stolen),c.x+=n.x>0?-3.35:3.35,Re(c,.25,n.blocks),t.emit("robbed");continue}if(r==="swarm"&&!h){e(7,-80-a),c.hit=!0,c.gone=!0;continue}c.gone=!0;const u=r==="gold"?300:r==="shower"?120:r==="swarm"?40:400+this.stolen;n.u+=u,t.emit("pickup",u,c),t.fire.flash("charge",c,.6),(r==="gold"||r==="thief")&&t.drop("box","box",n.x,n.z,.3)}if(this.points.every(a=>a.gone)){const a=this.points.filter(c=>!c.hit).length;r==="swarm"&&a>=4&&t.drop("box","box",n.x,n.z,.3),this.stop(t,r==="swarm"?a>=4:!0)}}}const Es=K(.2),Va=K(.95),Yc=i=>Bt((i.wind-Es)/(Va-Es),0,1),Eu=i=>3.6+i*3.4;function Id(i,t){const e=i.player;if(e.rush)return Nl(e,e.rush);if(t.cancel&&(e.wind=0),t.hold&&!e.cooldown&&!e.boost&&!t.cancel){if(e.wind===Va-1&&i.emit("primed"),e.wind=Math.min(Va,e.wind+1),e.wind>=Es)return e.save(),e.speed=0,(t.x||t.z)&&(e.angle=Math.atan2(t.x,-t.z)),{dash:!1,boosted:!1,rolling:!1}}else if(e.wind>=Es&&!t.cancel){const n=Yc(e);return e.wind=0,e.cooldown=e.dashTicks,e.rush={dir:{x:e.fx,z:e.fz},power:n,remaining:Eu(n),age:0,hits:new Set,combo:0},i.stats.rushes++,i.emit("rush",Math.round(100*n)),i.fire.flash("charge",e,e.r+.35),Nl(e,e.rush)}else t.hold||(e.wind=0);return t.dash&&!t.hold&&!e.cooldown&&!t.x&&!t.z?e.move({...t,x:e.fx,z:e.fz}):e.move(t)}function Nl(i,t){i.save();const e=Math.min((8+4*t.power)*Qt,t.remaining);i.x+=t.dir.x*e,i.z+=t.dir.z*e,t.obstacle=Ni(i,i.r,i.blocks)?void 0:{x:i.x,z:i.z},t.obstacle&&Re(i,i.r,i.blocks);const n=wt(i.before,i);return t.remaining-=Math.min(n,e),i.speed=n/Qt,i.advance(),i.immune=Math.max(i.immune,2),{dash:++t.age===1,boosted:!0,rolling:!0}}function kd(i){const t=i.player,e=t.rush;!e||e.interrupted||(e.obstacle&&!Ni(e.obstacle,t.r,t.blocks)&&(e.remaining=0,i.emit("blocked")),e.remaining<=1e-6&&i.fire.burst(t,t.r+1.15+e.power,Math.round(16+28*e.power),"rush"))}function Nd(i){const t=i.player,e=t.rush;e&&(i.stats.best=Math.max(i.stats.best,e.combo),!(!e.interrupted&&e.remaining>1e-6)&&(t.rush=void 0,t.speed=0,t.immune=Math.max(t.immune,10),e.combo>=3&&(t.cooldown=e.combo>=5?0:Math.floor(t.cooldown/2)),i.emit("rushEnd",e.combo)))}const zd={ram:"羊群夹击",boar:"十字荆棘",scorpion:"毒针齐射",croc:"死亡漩涡"},zl={ram:"穿过绿色缺口",boar:"斜向躲开十字",scorpion:"冲过毒针",croc:"冲出漩涡"},mo=i=>i>=1e4?4:i>=5e3?3:i>=2500?2:i>=1e3?1:0,Fl=1.88,Di=8,Tu=5.8,go=10.5,Ol=K(.91),Fd={ram:1.35,boar:1.76,scorpion:1.32,croc:2.22};class Od{constructor(t,e,n){this.tier=n,this.kind=t.kind,this.origin={x:t.x,z:t.z},this.target={x:e.player.x,z:e.player.z},this.axis=Ne(this.origin,this.target);const s=t.phase===2;if(t.windup=K(Fd[t.kind]-.052*n-(s?.08:0)),this.at=e.tick+t.windup,this.gap=(t.step%4<2?1:-1)*Fl,this.speed=0,this.kind==="ram"){const r=2+Math.ceil(n/2);for(let o=-r;o<=r;o++){const a=o*Fl;a!==this.gap&&this.lanes.push(a)}this.radius=.79+n*.063,this.speed=8.5+n*1.2,this.duration=K(2*Di/this.speed)}else if(this.kind==="boar")this.radius=.83+n*.17,this.duration=K(.45+.1*n);else if(this.kind==="scorpion"){this.radius=.48+.052*n,this.speed=6.3+.74*n;const r=2+Math.ceil(n/2),o=1+ +(n>=2)+ +(n>=4),a=Math.atan2(this.axis.x,this.axis.z);for(let c=0;c<o;c++)for(let l=-r;l<=r;l++){const h=a+(l+c%2*.5)*.34;this.rays.push({x:Math.sin(h),z:Math.cos(h),delay:c*Ol})}this.duration=Math.ceil(go/this.speed/Qt)+(o-1)*Ol}else this.radius=2.18+n*.27,this.speed=.92+n*.245,this.duration=K(.46)}tier;kind;origin;target;axis;at;duration;radius;speed;gap;lanes=[];rays=[];hit=new Set;point(t,e){const{x:n,z:s}=this.axis;return{x:this.target.x+e*n+t*s,z:this.target.z+e*s-t*n}}herdAt(t){return Bt((t-this.at)*Qt*this.speed-Di,-Di,Di)}dart(t,e){const n=Bt((e-this.at-t.delay)*Qt*this.speed,0,go);return{x:this.origin.x+n*t.x,z:this.origin.z+n*t.z}}live(t,e){const n=e-this.at-t.delay;return n>=0&&n<=Math.ceil(go/this.speed/Qt)}step(t,e,n){const s=e.tick,r=e.player,o=s-this.at;if(o<0){if(this.kind==="croc"&&!r.rush&&!r.boost){const l=wt(this.target,r);if(l>0&&l<this.radius+2.1){const h=Ne(r,this.target),u=Math.min(l,this.speed*Qt*(1+.32*o/t.windup)),{x:f,z:d}=r;r.x+=h.x*u,r.z+=h.z*u,Re(r,r.r,r.blocks),_u(r.rot,r.x-f,r.z-d,r.r)}}return!1}o||(t.mode="charge",e.emit("guardianStrike",this.tier,this.target,t.id,t.kind),this.kind==="croc"&&(Object.assign(t,this.point(0,-t.jawOffset)),Re(t,t.r,r.blocks),e.fire.flash("hit",this.target,this.radius)));const a=(l=0)=>{this.hit.has(l)||(this.hit.add(l),!r.rush&&!r.boost&&n(t.power,t.id,t.kind))},c=(l,h)=>Zn({x:l.x-r.before.x,z:l.z-r.before.z},{x:h.x-r.x,z:h.z-r.z},{x:0,z:0},this.radius)<=1;switch(this.kind){case"ram":for(const l of this.lanes)c(this.point(l,this.herdAt(s-1)),this.point(l,this.herdAt(s)))&&a();break;case"boar":{const l=Math.abs(r.x-this.target.x),h=Math.abs(r.z-this.target.z);Math.min(l,h)<=this.radius&&Math.max(l,h)<=Tu&&a();break}case"scorpion":for(const l of this.rays)this.live(l,s)&&c(this.dart(l,s-1),this.dart(l,s))&&a(l.delay);break;case"croc":!o&&wt(r,this.target)<=this.radius&&a();break}return o>=this.duration}}const Ga=["ram","boar","scorpion","croc"],Ei={ram:"金角羊王",boar:"裂林獠王",scorpion:"熔背蝎后",croc:"深潭鳄王"},Bl={ram:"侧闪后远离震地圈",boar:"换向连冲 · 蓄满迎击",scorpion:"穿过毒圈间隙",croc:"离开水纹 · 提防扫尾"},Bd={x:0,z:0};class Lr extends Su{constructor(t,e,n,s){super(t,e,n,s),this.home=n,s&&(this.guardian=!0,this.r*=1.64,this.mode="emerge")}home;skill;tier=0;specialNext;marks=[];windup=0;chain=0;respawn=0;sweepAt=-1/0;get jawOffset(){return this.guardian?1.95:1.08}get wildlife(){return!0}get elite(){return this.guardian}get submerged(){return this.kind==="croc"&&this.mode==="tell"&&this.attack==="bite"}get active(){return super.active&&!this.submerged&&this.mode!=="emerge"}get name(){return this.guardian?Ei[this.kind]:this.cfg.name}get label(){return this.skill?zd[this.kind]:this.mode==="recover"?"破绽 · 反击":this.mode!=="tell"&&this.mode!=="charge"?this.phase===2?"狂暴":"出没":this.attack==="slam"?this.kind==="croc"?"扫尾 · 远离":"震地 · 远离":this.kind==="croc"?"伏击 · 离开水纹":this.kind==="scorpion"?"毒雨 · 躲开落点":this.kind==="boar"?this.chain?"回身冲撞":"獠牙冲锋":"低头冲撞"}interrupt(t){super.interrupt(t),this.skill=void 0,this.chain=0}recover(t){this.skill=void 0,this.mode="recover",this.until=t+K(this.guardian?1.22-this.tier*.07:1.04),this.ready=t+K(this.guardian?(this.phase===2?1.75:2.3)-this.tier*.17:this.cfg.cd),this.chain=0}telegraph(t,e=!1){const n=t.player,s=t.tick;this.mode="tell",this.start={x:this.x,z:this.z},this.tier=this.guardian?mo(n.u):0,this.windup=K((e?1.06:this.chain?.94:this.cfg.tell)-this.tier*.036),this.until=s+this.windup;const r=this.phase===2;if(this.power=this.cfg.damage+(this.guardian?(r?14:11)+this.tier*3:0),this.guardian&&!e&&!this.chain){const l=this.specialNext??this.tier>0;if(this.specialNext=!l,this.step++,l){this.attack="special";const h=this.skill=new Od(this,t,this.tier);this.power+=6,this.until=h.at,this.aim=h.axis,this.reach=h.radius,this.marks=[],t.emit("guardianTell",this.tier,this,this.id,this.kind);return}}const o=this.kind==="ram"?.46:this.kind==="boar"?.88:this.kind==="scorpion"?.73:.92,a=n.rush?0:Math.min(3,n.speed)*o,c={x:n.x+n.fx*a,z:n.z+n.fz*a};if(this.aim=Ne(this,c),this.marks=[],e)this.attack="slam",this.reach=this.kind==="croc"?2.35:2,this.marks=[this.start];else if(this.kind==="croc")this.attack="bite",this.reach=this.guardian?1.78:1.24,this.end=c,this.marks=[c];else if(this.kind==="scorpion"){if(this.attack="acid",this.reach=this.guardian?1.19:.98,this.end=c,this.marks=[c],this.guardian)for(const l of[-1,1])this.marks.push({x:this.end.x+3.05*l*this.aim.z,z:this.end.z-3.05*l*this.aim.x}),r&&this.marks.push({x:this.end.x+3.72*l*this.aim.x,z:this.end.z+3.72*l*this.aim.z})}else this.attack="rush",this.reach=this.kind==="ram"?8:10,this.end={x:this.x+this.aim.x*this.reach,z:this.z+this.aim.z*this.reach};t.emit("beastTell",this.power,this,this.id,this.kind)}afterRush(t){this.guardian&&this.kind==="ram"&&wt(this,t.player)<4.2?this.telegraph(t,!0):this.guardian&&this.kind==="boar"&&this.chain<(this.phase===2?2:1)?(this.chain++,this.telegraph(t)):this.recover(t.tick)}act(t,e){const n=t.tick,s=t.player;if(this.hurt&&this.hurt--,this.guardian&&this.hp<=this.max/2&&this.phase===1&&(this.phase=2,t.emit("enrage",0,this,this.id,this.kind)),this.mode==="recover"||this.mode==="emerge"){if(n<this.until)return;this.mode="walk",this.chain=0}const r=wt(this,s);if(this.mode==="walk"){const o=!this.guardian&&(wt(s,this.home)>10||n<K(10)),a=o?this.home:s;this.aim=Ne(this,a);const c=this.kind==="ram"?4.2:this.kind==="boar"?5.4:6.1,l=this.guardian&&(this.specialNext??mo(s.u)>0);if(!o&&n>=this.ready&&r<(l?8.6:c)+s.r){this.telegraph(t);return}if(o?wt(this,a)>.13:r>s.r+(this.kind==="scorpion"?3.6:1.07)){const h=this.cfg.speed*(this.guardian?1.55+mo(s.u)*.12:1);this.x+=this.aim.x*h*Qt,this.z+=this.aim.z*h*Qt,Re(this,this.r,s.blocks)}return}if(this.skill){this.skill.step(this,t,e)&&this.recover(n);return}if(!this.guardian&&this.attack==="rush"&&(s.boost||s.rush)&&r<=s.r+this.r+.16){this.recover(n),t.fire.flash("charge",this,1),t.emit("repulsed",0,this,this.id,this.kind);return}if(this.mode==="tell"){if(n<this.until)return;if(this.attack!=="rush"){this.submerged?(this.x=this.end.x-this.aim.x*this.jawOffset,this.z=this.end.z-this.aim.z*this.jawOffset,Re(this,this.r,s.blocks)):this.attack==="slam"&&(this.sweepAt=n);for(const o of this.marks)t.fire.flash("hit",o,this.reach),this.attack==="acid"&&t.world.pools.push({...o,r:this.reach,ready:n+K(.9),until:n+K(3.3)}),wt(o,s)<=this.reach+s.r*.46&&e(this.power,this.id,this.kind);this.guardian&&this.attack==="bite"?this.telegraph(t,!0):this.recover(n);return}this.mode="charge"}if(this.mode==="charge"){const o={x:this.x-s.before.x,z:this.z-s.before.z},a=Math.min(wt(this,this.end),Qt*((this.kind==="ram"?9.5:12.8)+this.tier*.72));this.x+=this.aim.x*a,this.z+=this.aim.z*a;const c=Zn(o,{x:this.x-s.x,z:this.z-s.z},Bd,this.r+s.r)<=1;if(c&&s.rush?.power===1&&this.guardian){this.interrupt(n),t.fire.flash("charge",this,1.5),t.emit("counter",0,this,this.id,this.kind);return}c&&e(this.power,this.id,this.kind),(c||wt(this,this.end)<1e-5)&&this.afterRush(t)}}}const Hl=[["牧场","留神公羊顶撞"],["荆棘松林","野猪刨地后侧闪"],["赤岩坡","赤岩蝎喷毒 · 离开红圈"],["酸水湿地","沼鳄伏击 · 离开水纹"]],Wa=zt.halfX*2,Xa=zt.halfZ*2;function Vl(i,t){return((i+3*t+2*Math.floor(i*t/3))%4+4)%4}const Au=(i,t)=>(t+i.offset)%K(3.6),Hd=(i,t)=>i+","+t;class Vd{cache=new Map;active=new Set;col=1/0;row=1/0;land=0;traps=[];animals=[];pools=[];engaged=[];chief;serial=-1e3;get visited(){return this.cache.size}create(t,e,n){const s={drops:[],props:[],traps:[],animals:[]};if(!e&&!n)return s.animals.push(new Lr(this.serial--,"ram",{x:10.6,z:-3.6}),new Lr(this.serial--,"ram",{x:-11.1,z:4.5})),s;const r=cn(t.seed^Math.imul(e,73856093)^Math.imul(n,19349663)),o=g=>g[Math.floor(r()*g.length)],a=Vl(e,n),c=e*Wa,l=n*Xa,h=(g,x)=>({x:c+g,z:l+x}),u=(g,x,m)=>s.props.push({...x,kind:g,size:m,yaw:r()*Math.PI*2}),f=t.items.length,d=["hive",...zt.podOrder];for(let g=0;g<2;g++){const x=h((g?1:-1)*(4+4*r()),(g?1:-1)*(4+7*r()));t.source(d[(Math.abs(e*3+n*5)+g*3)%d.length],x.x,x.z)}for(let g=0;g<6;g++){const x=r()*6.28,m=(r()-.5)*17,p=(r()-.5)*25;for(let S=0;S<5;S++)t.food(o(["pellet","carrot","clod","pat"]),c+m+(S-2)*Math.sin(x),l+p+(S-2)*Math.cos(x))}for(let g=0;g<10;g++){const x=h((r()-.5)*21,(r()-.5)*29);if(a===0){const m=o(["fence","bale","hay","keg","crate"]);u(m,x,m==="bale"?.63:m==="fence"?1.86:1)}else if(a===1)for(let m=0;m<3;m++)u("tree",{x:x.x+r()*1.58,z:x.z+r()*1.41},.7+r()*.72);else a===2?u(g%4?"rock":"keg",x,g%4?1.3+1.95*r():1):(u("sprig",x,1.32),u("rock",{x:x.x+.46,z:x.z-.3},1.5))}if(a)for(let g=0;g<6;g++)s.traps.push({...h((g%2?1:-1)*(2+r()*6),(Math.floor(g/2)-1)*10+r()*4-2),kind:a===1?"briar":a===2?"vent":"bog",r:a===3?2.48:1.57,offset:Math.floor(r()*216),ready:0});for(let g=0;g<(a?2:4);g++){const x=h((r()-.5)*18,(r()-.5)*28);g<2?s.animals.push(new Lr(this.serial--,Ga[a],x)):t.drop("animal","cow",x.x,x.z,.42,1e3,200)}return s.drops=t.items.splice(f),s}stream(t){const e=t.player,n=Math.floor(e.x/Wa+.5),s=Math.floor(e.z/Xa+.5);if(n===this.col&&s===this.row)return;const r=new Set,o=Vl(n,s);o!==this.land&&(this.survey=0,t.emit("region",o,e)),this.col=n,this.row=s,this.land=o;for(let a=n-1;a<=n+1;a++)for(let c=s-1;c<=s+1;c++){const l=Hd(a,c);if(r.add(l),this.active.has(l))continue;const h=this.cache.get(l)??this.create(t,a,c);this.cache.set(l,h),t.harvest.pieces.push(...h.props),t.items.push(...h.drops),this.traps.push(...h.traps),this.animals.push(...h.animals)}for(const a of this.active){if(r.has(a))continue;const c=this.cache.get(a),l=new Set(c.drops),h=new Set(c.props);t.items=t.items.filter(u=>!l.has(u)),t.harvest.pieces=t.harvest.pieces.filter(u=>!h.has(u)),this.traps=this.traps.filter(u=>!c.traps.includes(u)),this.animals=this.animals.filter(u=>!c.animals.includes(u))}this.active=r}conquered(t){return this.defeated.has(t)}survey=0;next=K(20);defeated=new Set;decide(t){const e=t.tick,n=t.player,s=K(Ht.clock.bossSecond),r=Ga[this.land];if(this.survey++,this.chief){(e>=s-1||wt(this.chief,n)>16)&&(t.emit("retreat",0,this.chief,this.chief.id,this.chief.kind),this.chief=void 0,this.next=e+K(12));return}if(!this.animals.length||this.defeated.has(r)||e<this.next||this.survey<K(7)||e>=s-K(20)||t.hunts.current||t.encounters.traffic.charge||t.encounters.active==="storm"||t.horde.list.some(u=>u.kind==="horn"))return;const o=n.r+4.1,a=n.angle+.45,c={x:n.x+o*Math.sin(a),z:n.z-o*Math.cos(a)};Re(c,1,n.blocks);const l=400+Math.floor(e/60)*4+Math.min(490,Math.floor(n.u*.055)),h=this.chief=new Lr(this.serial--,r,c,l);h.aim=Ne(h,n),h.until=e+K(.92),t.emit("guardian",l,h,h.id,r)}cleanup(t){for(const e of this.engaged){if(e.hp>0||e.respawn)continue;t.kills++,e.respawn=t.tick+K(32);const n=e.guardian?20:e.cfg.xp;t.addXp(n),t.emit("kill",n,e,e.id,e.kind),e.guardian&&(this.defeated.add(e.kind),this.next=t.tick+K(26),this.chief=void 0,t.stats.guardians++,t.drop("box","box",e.x,e.z,.35),t.emit("trophy",0,e,e.id,e.kind),t.tracked="box")}}step(t,e){const n=t.player,s=t.tick;n.mud&&n.mud--,this.decide(t),this.engaged.length=0;for(const r of this.animals){if(r.hp<=0){if(s<r.respawn||wt(n,r.home)<6)continue;Object.assign(r,r.home,{hp:r.max,mode:"walk",respawn:0,chain:0})}r.act(t,e),wt(r,n)<11&&this.engaged.push(r)}this.chief&&(this.chief.act(t,e),this.engaged.push(this.chief)),this.pools=this.pools.filter(r=>r.until<=s?!1:(!n.rush&&!n.boost&&s>=r.ready&&wt(r,n)<r.r+n.r*.2&&(e(9,-171,"venom"),r.ready=s+K(1)),!0));for(const r of this.traps)n.rush||n.boost||wt(n,r)>r.r+n.r*.26||(r.kind==="bog"&&(n.mud=12),!(n.immune||s<r.ready)&&(r.kind==="vent"&&Au(r,s)<K(2.98)||(e(r.kind==="vent"?22:r.kind==="bog"?8:12,-104,r.kind),r.ready=s+K(1.28))))}}const Gd=(i,t,e)=>wt(t,i)-t.r-(wt(e,i)-e.r)||t.id-e.id;class Wd{constructor(t,e){this.g=t,this.enemies=e}g;enemies;shots=[];flashes=[];serial=0;lastArc=0;blastAt=0;lastCloud=-10;clouds=[];eggs=[];bird(t){const e=this.g.player,n=this.g.tick*.039+t*Math.PI/Math.max(1,e.forms.flock);return{x:e.x+(e.r+.54)*Math.sin(n),z:e.z+(e.r+.54)*Math.cos(n)}}fired={};volleys=0;damage={};pending=new Map;flash(t,e,n,s=e,r=12){this.flashes.push({x:e.x,z:e.z,kind:t,r:n,to:{x:s.x,z:s.z},life:r,total:r})}hit(t,e,n){t.kind==="king"&&n!=="rush"&&n!=="roll"&&t.mode!=="break"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*(t.phase===1?.26:.48)))),t.guardian&&n!=="rush"&&n!=="roll"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*.42))),this.pending.set(t,(this.pending.get(t)||0)+e),this.damage[n]=(this.damage[n]||0)+e}area(t,e){return this.enemies().filter(n=>n.active&&wt(n,t)<=e+n.r).sort((n,s)=>Gd(t,n,s))}target(t,e){const n=this.g.player,s=this.area(n,e+n.r);if(t==="hive"||t==="venom")return s.find(r=>r.kind==="king")||s.find(r=>r.elite)||s[0];if(t==="mill"||t==="mushroom"||t==="storm"){let r=0,o=s[0];for(const a of s.slice(0,8)){const c=this.area(a,t==="mill"?1.4:t==="storm"?1.6:1.1).length;c>r&&(o=a,r=c)}return o}return s[0]}arc(t,e,n,s){this.flash(t,n,.036,e),this.hit(e,s,t)}launch(t,e=!1){const n=this.g,s=n.player,r=t.kind,o=Ae(r),a=o.range*s.mult("aim"),c=t.rank-1,l=this.target(r,a);if(!l)return!1;const h=Ne(s,l),u={x:s.x+s.r*h.x,z:s.z+s.r*h.z},f={x:l.x,z:l.z},d=Math.floor(o.hit[c]*(100+n.power)/100),g=++this.serial;if(this.fired[r]=(this.fired[r]||0)+1,n.emit(e?"salvo":"fire",0,u,g,r),r==="cactus"){for(const x of this.area(s,a+s.r))this.hit(x,d,r);this.flash(r,s,a+s.r)}else if(r==="rod"){const x=new Set;let m=l,p=u;for(;m&&x.size<3;)this.arc(r,m,p,d),x.add(m.id),p=m,m=this.area(p,1.8).find(S=>!x.has(S.id))}else if(r==="mill"||r==="storm"){const x=r==="mill"?1.4:1.6,m=this.area(f,x);for(const p of m)if(!p.elite&&!p.wildlife){const S=Ne(p,f),y=Math.min(.65,wt(p,f));p.x+=S.x*y,p.z+=S.z*y,Re(p,p.r,s.blocks)}for(const p of m.slice(0,r==="mill"?m.length:5))r==="mill"?this.hit(p,d,r):this.arc(r,p,u,d);this.flash("wind",f,x)}else{const x=r==="hive"||r==="venom",p=x?6.5:r==="wheel"||r==="spike"?7:r==="hen"?8:0;for(let S=0;S<(x?o.count[c]:1);S++){const y=x?(S-(o.count[c]-1)/2)*.14:0,v={id:g,kind:r,x:u.x-h.z*y,z:u.z+h.x*y,from:u,to:f,d:h,target:l.id,age:0,life:x?K(2):p?K(a/p)+1:K(.35),speed:p,power:d,range:a,hit:new Set,again:!1,index:S,near:r==="spike"?this.area(s,s.r+1).map(T=>T.id):[]};this.shots.push(v)}}return e||(t.cd=K(o.cd)),!0}burst(t,e,n,s){this.splash(s,t,e,n)}mutate(){const t=this.g,e=t.player,n=e.forms;if(n.spark&&e.dist-this.lastArc>=6-n.spark){const s=this.area(e,e.r+4.1).slice(0,1+2*n.spark);let r=e;for(const o of s)this.arc("rod",o,r,19+7*n.spark),r=o;s.length&&(this.lastArc=e.dist)}if(n.thorns&&t.tick%60===0){const s=e.r+.67+.34*n.thorns;this.area(e,s).length&&this.splash("cactus",e,s,22*n.thorns)}if(n.gas&&(e.dist-this.lastCloud>.94&&(this.clouds.push({x:e.x,z:e.z,until:t.tick+180}),this.lastCloud=e.dist),this.clouds=this.clouds.filter(s=>s.until>t.tick),t.tick%24===0))for(const s of this.enemies())s.active&&this.clouds.some(r=>wt(r,s)<s.r+.62+.22*n.gas)&&this.hit(s,8*n.gas,"gas");if(n.flock){const s=n.flock===1?33:19;if(t.tick%s===0){const r=this.bird(t.tick/s%(2*n.flock)),o=this.area(r,4.7)[0];o&&this.eggs.push({...r,from:r,age:0,target:o,damage:15})}this.eggs=this.eggs.filter(r=>{const o=r.target;return o.active?(r.age++,r.x=r.from.x+(o.x-r.from.x)*r.age/16,r.z=r.from.z+(o.z-r.from.z)*r.age/16,r.age<16?!0:(this.hit(o,r.damage,"flock"),!1)):!1})}}splash(t,e,n,s){for(const r of this.area(e,n))this.hit(r,s,t);this.flash(t,e,n,e,15)}advance(t){const e=t.kind,n=e==="hive"||e==="venom";if(t.age++,!t.speed){const c=Math.min(1,t.age/t.life);if(t.x=t.from.x+(t.to.x-t.from.x)*c,t.z=t.from.z+(t.to.z-t.from.z)*c,c<1)return!0;if(e==="mushroom"){const l=t.age-t.life;return l%K(.5)===0&&this.splash(e,t,1.1,t.power),l<K(1)}return this.splash(e,t,e==="barrel"?1.15:1.35,t.power),!1}const s={x:t.x,z:t.z};if(n){let c=this.enemies().find(l=>l.id===t.target&&l.active);if(!c&&!t.again&&(t.again=!0,c=this.area(t,t.range)[0],c&&(t.target=c.id)),!c)return!1;if(t.d=Ne(t,c),t.x+=t.d.x*t.speed*Qt,t.z+=t.d.z*t.speed*Qt,Zn(s,t,c,c.r+.07)<=1){if(this.hit(c,t.power,e),e==="venom"){this.flash("venom",c,.8);for(const l of this.area(c,.8).filter(h=>h!==c).slice(0,3))this.hit(l,Math.floor(t.power/2),e)}return!1}return t.age<t.life}const r=Math.min(t.speed*Qt,t.range);t.x+=t.d.x*r,t.z+=t.d.z*r,t.range-=r;const o=[];for(const c of this.enemies()){if(!c.active||t.hit.has(c.id))continue;const l=Zn(s,t,c,c.r+(e==="hen"?.07:.19));l<=1&&o.push({m:c,t:l})}const a=e==="hen"?1:e==="wheel"?3:5;for(const{m:c}of o.sort((l,h)=>l.t-h.t||l.m.id-h.m.id))if(t.hit.add(c.id),this.hit(c,t.power,e),t.hit.size>=a)break;if(t.hit.size<a&&t.range>1e-6)return!0;if(e==="spike")for(const c of this.enemies())c.active&&t.near.includes(c.id)&&!t.hit.has(c.id)&&this.hit(c,Math.floor(t.power/2),e);return!1}step(t,e,n){const s=this.g,r=s.player;if(this.flashes=this.flashes.filter(a=>--a.life>0),this.mutate(),t){const a=Math.floor((_t.rollHit+Math.floor(Math.min(6e3,r.u)/(10*_t.kgPerBonus)))*r.mult("bite")*(n?_t.dashHitFactor:1)*(1+r.forms.iron*.6)*(r.frenzy?1.5:1));for(const c of this.enemies()){const l=r.rush,h=c.id;c.active&&(l?!l.hits.has(h):c.nextRoll<=s.tick)&&Zn(r.before,r,c,r.r+c.r)<=1&&(l?(l.hits.add(h),this.hit(c,a+Math.round(26+54*l.power),"rush"),++l.combo>1&&s.emit("combo",l.combo,c),(c.elite||c.wildlife)&&l.power>=.95&&(c.attack==="rush"||c.attack==="special"&&c.mode==="tell")&&(c.mode==="charge"||c.mode==="tell")&&(c.interrupt(s.tick),this.flash("charge",c,1.5),c.kind==="king"&&(r.cooldown=0),s.emit("counter",0,c,c.id,c.kind))):this.hit(c,a,"roll"),r.forms.blast&&s.tick>=this.blastAt&&(this.blastAt=s.tick+24,this.splash("barrel",c,1.1+.5*r.forms.blast,8+20*r.forms.blast)),c.nextRoll=s.tick+K(_t.rollHitCdSec))}}let o=!1;for(const a of s.slots)a&&(a.cd>0&&a.cd--,a.cd||this.launch(a),e&&r.charge>=1&&this.launch(a,!0)&&(o=!0));o&&(r.charge=0,this.volleys++,this.flash("charge",r,r.r+.4),s.emit("volley")),this.shots=this.shots.filter(a=>this.advance(a));for(const[a,c]of this.pending)a.hp-=c,a.hurt=7,this.flash("hit",a,.22),s.emit("hit",c,a,a.id,a.kind);this.pending.clear()}}function Xd(i,t,e,n=0){return Ht.meta.perMinute*Math.floor(i/60)+Ht.meta.perLevel*t+(e?Ht.meta.clearCoins:0)+n}function Yd(i,t){const e=Math.floor(i.farmTick*Qt);return Object.freeze({mode:"farm",end:t,sec:e,u:i.player.u,level:i.level,cause:t==="fallen"?i.lastHit:"",stats:{...i.stats},forms:i.evolutions.slice(),kills:i.kills,loadout:i.slots.map(n=>n&&{kind:n.kind,rank:n.rank}),coins:Xd(e,i.level,t==="won",i.extra)})}function qd(i,t,e,n,s,r){const o=i==="home"?ae.lengthM:Math.floor(t+1e-8),a=ae.rewards,c=Math.floor(o/a.metersPerCoin)+s*a.perBonus+(i==="home"?a.finish+(n?0:a.clean):0);return Object.freeze({mode:"downhill",end:i,meters:o,elapsed:e,hits:n,bonus:s,u:r,coins:c})}class qc extends Md{constructor(t=Ht.seed,e="farm",n=0){super(t,e==="downhill",n),this.mode=e,this.encounters=new Dd(t),e==="farm"&&(this.player.blocks=this.harvest.blocks),this.horde=new bd(t),this.fire=new Wd(this,()=>this.world.engaged.length?this.horde.list.concat(this.world.engaged):this.horde.list),e==="downhill"&&(this.player.u=ae.startU)}mode;phase="ready";result;horde;fire;world=new Vd;harvest=new Ed;encounters;hunts=new Rd;stats={eaten:0,smashed:0,rushes:0,best:0,events:0,crashes:0,counters:0,guardians:0,lostU:0,frenzy:!1};countdown=0;s=0;tractor=ae.tractorStartM;hits=0;slow=0;gate=0;bonus=new Set;danger=!1;lastHit="";wound=0;culprit=0;hazard;threaten=(t,e,n)=>{(t>this.wound||t===this.wound&&e<this.culprit)&&(this.wound=t,this.culprit=e,this.hazard=n)};get remaining(){const t=this.mode==="farm"?Ht.clock.endSecond:Fa.clock.escapeSec;return Math.max(0,Math.ceil((K(t)-this.tick)*Qt))}get playing(){return(this.phase==="farm"||this.phase==="escape")&&!this.prompt}openUpgrades(){return this.phase!=="farm"||this.prompt||this.player.rush||this.player.wind||!this.pendingCount?!1:(this.decisions(),!!this.prompt)}start(){this.phase==="ready"&&(this.mode==="downhill"?(this.phase="escape",this.countdown=K(ae.countdownSec)):(this.phase="farm",this.world.stream(this),this.horde.waves(this)))}race(t){const e=this.player;this.roadTick++,e.save();const n=ae.halfWidthM-e.r;e.x=Bt(e.x+Bt(t.x,-1,1)*ae.sideSpeedMps*Qt,-n,n);const s=this.s;e.speed=this.slow?ae.slowSpeedMps:ae.speedMps*(e.boost?Oa.dashFactor:1),this.slow&&this.slow--,e.boost&&e.boost--,this.s+=e.speed*Qt,this.tractor+=ae.tractorSpeedMps*Qt,e.z=-this.s,e.angle=Math.atan2((e.x-e.before.x)*.42,e.speed*Qt),e.advance();const r=ae.gates[this.gate];if(r&&s<r.s&&this.s+1e-8>=r.s){const c=e.before.x+(e.x-e.before.x)*(r.s-s)/(this.s-s);if(Math.abs(c-r.blockX)<=ae.postHalfWidthM+e.r){const l=Math.min(e.u-_t.startU,Math.floor(e.u*hd.damagePct/100));e.u-=l,e.hit=K(.24),this.emit("ouch",-l),this.hits++,this.slow=K(ae.slowSec),e.boost=0}else!this.bonus.has(this.gate)&&Math.abs(c-r.bonusX)<=ae.bonusRadiusM+e.r&&(this.bonus.add(this.gate),e.u+=ae.gateBonusU,this.emit("bonus",ae.gateBonusU));this.gate++}const o=this.s-this.tractor<3;o&&!this.danger&&this.emit("warning"),this.danger=o;const a=this.s+1e-8>=ae.lengthM?"home":this.hits>=ae.maxHits?"broken":this.tractor>=this.s-1e-8?"caught":this.roadTick>=K(Fa.clock.escapeSec)?"timeout":null;a&&(this.result=qd(a,this.s,this.roadTick,this.hits,this.bonus.size,e.u),this.phase="result",this.emit(a))}hurt(t,e,n){const s=Math.max(_t.impactBaseU,this.player.u);return this.loseMass(s*t/100,e,n)}loseMass(t,e,n){const s=this.player;if(t<=0||s.broken||s.racing)return 0;const r=n==="wash",o=r?0:s.value("shell")+15*s.forms.iron,a=Math.min(s.u,Math.max(1,Math.round(t*(100-o)/100)));return s.u-=a,this.stats.lostU+=a,s.hit=K(.18),r||(s.immune=K(_t.hurtLockSec)),this.lastHit=this.world.chief?.id===e?this.world.chief.name:n,this.emit(r?"erode":"ouch",-a,s,e,n),a}finishField(t){this.result=Yd(this,t),this.phase="result",this.emit(t)}step(t=xu){if(!this.playing)return;if(this.countdown){this.countdown--,this.countdown||this.emit("horn");return}const e=this.player;if(e.hit&&e.hit--,e.cooldown&&e.cooldown--,this.phase==="escape"&&t.dash&&!e.cooldown&&!this.slow&&(e.boost=K(Oa.dashSec),e.cooldown=e.dashTicks,this.emit("dash")),this.phase==="escape"){this.race(t);return}if(e.broken)return this.finishField("fallen");this.wound=0,this.world.stream(this),this.resupply(),this.animateDrops(this.threaten);const{rolling:n,dash:s,boosted:r}=Id(this,t);if(s&&!e.rush&&this.emit("dash"),this.harvest.step(this,r),this.world.step(this,this.threaten),this.encounters.step(this,this.threaten),this.horde.step(this,this.threaten),this.hunts.step(this),this.wound&&!e.immune&&!e.broken){const o=this.hazard??this.horde.list.find(a=>a.id===this.culprit)?.kind??(this.culprit===-1?"hen":"swarm");this.hurt(this.wound,this.culprit,o),o==="hail"&&(this.encounters.weather.damaged=!0)}if(e.broken)return this.farmTick++,this.finishField("fallen");if(this.collect(),kd(this),this.fire.step(n,s,r),Nd(this),e.immune&&e.immune--,this.world.cleanup(this),this.horde.cleanup(this),this.farmTick++,this.horde.king&&this.horde.king.hp<=0)return this.finishField("won");if(this.farmTick>=K(Ht.clock.endSecond))return this.finishField("timeout");this.horde.waves(this),this.recordGrowth()}}const Zc="180",Zd=0,Gl=1,jd=2,jc=1,$d=2,Wn=3,fi=0,Ke=1,dn=2,ci=0,ys=1,Wl=2,Xl=3,Yl=4,Kd=5,Pi=100,Jd=101,Qd=102,t0=103,e0=104,n0=200,i0=201,s0=202,r0=203,Ya=204,qa=205,o0=206,a0=207,c0=208,l0=209,h0=210,u0=211,f0=212,d0=213,p0=214,Za=0,ja=1,$a=2,Ts=3,Ka=4,Ja=5,Qa=6,tc=7,$c=0,m0=1,g0=2,li=0,x0=1,_0=2,v0=3,M0=4,y0=5,S0=6,b0=7,Ru=300,As=301,Rs=302,ec=303,nc=304,zo=306,lr=1e3,Ii=1001,ic=1002,an=1003,w0=1004,Ur=1005,Cn=1006,jo=1007,ki=1008,In=1009,Cu=1010,Pu=1011,hr=1012,Kc=1013,Hi=1014,Pn=1015,Sr=1016,Jc=1017,Qc=1018,ur=1020,Lu=35902,Uu=35899,Du=1021,Iu=1022,yn=1023,fr=1026,dr=1027,tl=1028,el=1029,ku=1030,nl=1031,il=1033,xo=33776,_o=33777,vo=33778,Mo=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,_c=37815,vc=37816,Mc=37817,yc=37818,Sc=37819,bc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,Pc=36285,Lc=36286,E0=3200,T0=3201,Nu=0,A0=1,si="",on="srgb",Cs="srgb-linear",To="linear",le="srgb",Ji=7680,ql=519,R0=512,C0=513,P0=514,zu=515,L0=516,U0=517,D0=518,I0=519,Zl=35044,jl="300 es",Ln=2e3,Ao=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$o=Math.PI/180,Uc=180/Math.PI;function zs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function k0(i,t){return(i%t+t)%t}function Ko(i,t,e){return(1-e)*i+e*t}function Bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}const v=a*S;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new L,$l=new Qe;class Yt{constructor(t,e,n,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],y=s[4],v=s[7],T=s[2],A=s[5],R=s[8];return r[0]=o*x+a*S+c*T,r[3]=o*m+a*y+c*A,r[6]=o*p+a*v+c*R,r[1]=l*x+h*S+u*T,r[4]=l*m+h*y+u*A,r[7]=l*p+h*v+u*R,r[2]=f*x+d*S+g*T,r[5]=f*m+d*y+g*A,r[8]=f*p+d*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qo=new Yt;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function N0(){const i=Ro("canvas");return i.style.display="block",i}const Kl={};function pr(i){i in Kl||(Kl[i]=!0,console.warn(i))}function z0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Jl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:To,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const se=F0();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class O0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=Ro("canvas")),Qi.width=t.width,Qi.height=t.height;const s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let H0=0;const ea=new L;class Ve extends Ns{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ii,s=Ii,r=Cn,o=ki,a=yn,c=In,l=Ve.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=zs(),this.name="",this.source=new sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Ru;Ve.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,T=(p+1)/2,A=(h+f)/4,R=(u+x)/4,U=(g+m)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=U/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=U/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class V0 extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends V0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ou extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class G0 extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Ir.subVectors(this.max,Hs),ts.subVectors(t.a,Hs),es.subVectors(t.b,Hs),ns.subVectors(t.c,Hs),Jn.subVectors(es,ts),Qn.subVectors(ns,es),gi.subVectors(ts,ns);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-gi.y,gi.x,0];return!na(e,ts,es,ns,Ir)||(e=[1,0,0,0,1,0,0,0,1],!na(e,ts,es,ns,Ir))?!1:(kr.crossVectors(Jn,Qn),e=[kr.x,kr.y,kr.z],na(e,ts,es,ns,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fn=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,Dr=new qi,ts=new L,es=new L,ns=new L,Jn=new L,Qn=new L,gi=new L,Hs=new L,Ir=new L,kr=new L,xi=new L;function na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);const a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const W0=new qi,Vs=new L,ia=new L;class br{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ia)),this.expandByPoint(Vs.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const On=new L,sa=new L,Nr=new L,ti=new L,ra=new L,zr=new L,oa=new L;class Bu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sa.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(sa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=ti.dot(this.direction),c=-ti.dot(Nr),l=ti.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sa).addScaledVector(Nr,f),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){ra.subVectors(e,t),zr.subVectors(n,t),oa.crossVectors(ra,zr);let o=this.direction.dot(oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const c=a*this.direction.dot(zr.crossVectors(ti,zr));if(c<0)return null;const l=a*this.direction.dot(ra.cross(ti));if(l<0||c+l>o)return null;const h=-a*ti.dot(oa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,Y0)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),Fr.crossVectors(nn,ei),s[0]=ei.x,s[4]=Fr.x,s[8]=nn.x,s[1]=ei.y,s[5]=Fr.y,s[9]=nn.y,s[2]=ei.z,s[6]=Fr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],v=n[11],T=n[15],A=s[0],R=s[4],U=s[8],w=s[12],_=s[1],C=s[5],k=s[9],O=s[13],q=s[2],W=s[6],X=s[10],j=s[14],I=s[3],tt=s[7],ot=s[11],V=s[15];return r[0]=o*A+a*_+c*q+l*I,r[4]=o*R+a*C+c*W+l*tt,r[8]=o*U+a*k+c*X+l*ot,r[12]=o*w+a*O+c*j+l*V,r[1]=h*A+u*_+f*q+d*I,r[5]=h*R+u*C+f*W+d*tt,r[9]=h*U+u*k+f*X+d*ot,r[13]=h*w+u*O+f*j+d*V,r[2]=g*A+x*_+m*q+p*I,r[6]=g*R+x*C+m*W+p*tt,r[10]=g*U+x*k+m*X+p*ot,r[14]=g*w+x*O+m*j+p*V,r[3]=S*A+y*_+v*q+T*I,r[7]=S*R+y*C+v*W+T*tt,r[11]=S*U+y*k+v*X+T*ot,r[15]=S*w+y*O+v*j+T*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*S+n*y+s*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=S*R,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*R,t[4]=y*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=T*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=c*l,y=c*h,v=c*u,T=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-S)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ao)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ao)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new L,xn=new he,X0=new L(0,0,0),Y0=new L(1,1,1),ei=new L,Fr=new L,nn=new L,th=new he,eh=new Qe;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let q0=0;const nh=new L,ss=new Qe,Bn=new he,Or=new L,Gs=new L,Z0=new L,j0=new Qe,ih=new L(1,0,0),sh=new L(0,1,0),rh=new L(0,0,1),oh={type:"added"},$0={type:"removed"},rs={type:"childadded",child:null},aa={type:"childremoved",child:null};class ze extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new L,e=new bn,n=new Qe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Gs,Or,this.up):Bn.lookAt(Or,Gs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Bn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new L(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,Hn=new L,ca=new L,Vn=new L,os=new L,as=new L,ah=new L,la=new L,ha=new L,ua=new L,fa=new Se,da=new Se,pa=new Se;class Mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Hn.subVectors(n,e),ca.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(Hn),c=_n.dot(ca),l=Hn.dot(Hn),h=Hn.dot(ca),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return fa.setScalar(0),da.setScalar(0),pa.setScalar(0),fa.fromBufferAttribute(t,e),da.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fa,r.x),o.addScaledVector(da,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;os.subVectors(s,n),as.subVectors(r,n),la.subVectors(t,n);const c=os.dot(la),l=as.dot(la);if(c<=0&&l<=0)return e.copy(n);ha.subVectors(t,s);const h=os.dot(ha),u=as.dot(ha);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(os,o);ua.subVectors(t,r);const d=os.dot(ua),g=as.dot(ua);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(as,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ah.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ah,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Br={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=k0(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return se.workingToColorSpace(Be.copy(this),t),Math.round(Kt(Be.r*255,0,255))*65536+Math.round(Kt(Be.g*255,0,255))*256+Math.round(Kt(Be.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=on){se.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Br);const n=Ko(ni.h,Br.h,e),s=Ko(ni.s,Br.s,e),r=Ko(ni.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new ne;ne.NAMES=Vu;let K0=0;class wr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=ys,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=qa,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Zi extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new L,Hr=new gt;let J0=0;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}}class Gu extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Q0=0;const un=new he,ga=new ze,cs=new L,sn=new qi,Ws=new qi,Ue=new L;class ke extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(sn.min,Ws.min),sn.expandByPoint(Ue),Ue.addVectors(sn.max,Ws.max),sn.expandByPoint(Ue)):(sn.expandByPoint(Ws.min),sn.expandByPoint(Ws.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(t,l),Ue.add(cs)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new L,c[U]=new L;const l=new L,h=new L,u=new L,f=new gt,d=new gt,g=new gt,x=new L,m=new L;function p(U,w,_){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[U].add(x),a[w].add(x),a[_].add(x),c[U].add(m),c[w].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,w=S.length;U<w;++U){const _=S[U],C=_.start,k=_.count;for(let O=C,q=C+k;O<q;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new L,v=new L,T=new L,A=new L;function R(U){T.fromBufferAttribute(s,U),A.copy(T);const w=a[U];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(A,w);const C=v.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,C)}for(let U=0,w=S.length;U<w;++U){const _=S[U],C=_.start,k=_.count;for(let O=C,q=C+k;O<q;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ch=new he,_i=new Bu,Vr=new br,lh=new L,Gr=new L,Wr=new L,Xr=new L,xa=new L,Yr=new L,hh=new L,qr=new L;class $e extends ze{constructor(t=new ke,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(xa.fromBufferAttribute(u,t),o?Yr.addScaledVector(xa,h):Yr.addScaledVector(xa.sub(e),h))}e.add(Yr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Vr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Vr,lh)===null||_i.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),_i.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,T=y;v<T;v+=3){const A=a.getX(v),R=a.getX(v+1),U=a.getX(v+2);s=Zr(this,p,t,n,l,h,u,A,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const S=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Zr(this,o,t,n,l,h,u,S,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,T=y;v<T;v+=3){const A=v,R=v+1,U=v+2;s=Zr(this,p,t,n,l,h,u,A,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const S=m,y=m+1,v=m+2;s=Zr(this,o,t,n,l,h,u,S,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function tp(i,t,e,n,s,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===fi,a),c===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qr);return l<e.near||l>e.far?null:{distance:l,point:qr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Gr),i.getVertexPosition(c,Wr),i.getVertexPosition(l,Xr);const h=tp(i,t,e,n,Gr,Wr,Xr,hh);if(h){const u=new L;Mn.getBarycoord(hh,Gr,Wr,Xr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Mn.getNormal(Gr,Wr,Xr,f.normal),h.face=f,h.barycoord=u}return h}class ji extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,S,y,v,T,A,R,U,w){const _=v/R,C=T/U,k=v/2,O=T/2,q=A/2,W=R+1,X=U+1;let j=0,I=0;const tt=new L;for(let ot=0;ot<X;ot++){const V=ot*C-O;for(let nt=0;nt<W;nt++){const Tt=nt*_-k;tt[x]=Tt*S,tt[m]=V*y,tt[p]=q,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(nt/R),u.push(1-ot/U),j+=1}}for(let ot=0;ot<U;ot++)for(let V=0;V<R;V++){const nt=f+V+W*ot,Tt=f+V+W*(ot+1),Wt=f+(V+1)+W*(ot+1),$t=f+(V+1)+W*ot;c.push(nt,Tt,$t),c.push(Tt,Wt,$t),I+=6}a.addGroup(d,I,w),d+=I,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const np={clone:Ps,merge:We};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new L,uh=new gt,fh=new gt;class vn extends Yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,uh,fh),e.subVectors(fh,uh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,hs=1;class rp extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ls,hs,t,e);s.layers=this.layers,this.add(s);const r=new vn(ls,hs,t,e);r.layers=this.layers,this.add(r);const o=new vn(ls,hs,t,e);o.layers=this.layers,this.add(o);const a=new vn(ls,hs,t,e);a.layers=this.layers,this.add(a);const c=new vn(ls,hs,t,e);c.layers=this.layers,this.add(c);const l=new vn(ls,hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class qu extends Ve{constructor(t=[],e=As,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class op extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ci});r.uniforms.tEquirect.value=e;const o=new $e(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Cn),new rp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Js extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ap={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Js;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cp extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lp extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dh extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new he,ph=new he,jr=[],mh=new qi,hp=new he,Xs=new $e,Ys=new br;class up extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),mh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ys.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),ph.multiplyMatrices(n,us),Xs.matrixWorld=ph,Xs.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){const c=jr[o];c.instanceId=r,c.object=this,e.push(c)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lp(new Float32Array(s*this.count),s,this.count,tl,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const va=new L,fp=new L,dp=new Yt;class Ti{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=va.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new br,pp=new gt(.5,.5),$r=new L;class rl{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-g,T-S).normalize(),s[1].setComponents(l+o,d+h,p+g,T+S).normalize(),s[2].setComponents(l+a,d+u,p+x,T+y).normalize(),s[3].setComponents(l-a,d-u,p-x,T-y).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-v).normalize(),e===Ln)s[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(e===Ao)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=pp.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ol extends Ve{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zu extends Ve{constructor(t,e,n=Hi,s,r,o,a=an,c=an,l,h=fr,u=1){if(h!==fr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ju extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sr extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class bs extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function S(){const v=new L,T=new L;let A=0;const R=(e-t)/n;for(let U=0;U<=r;U++){const w=[],_=U/r,C=_*(e-t)+t;for(let k=0;k<=s;k++){const O=k/s,q=O*c+a,W=Math.sin(q),X=Math.cos(q);T.x=C*W,T.y=-_*n+m,T.z=C*X,u.push(T.x,T.y,T.z),v.set(W,R,X).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-_),w.push(g++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const _=x[w][U],C=x[w+1][U],k=x[w+1][U+1],O=x[w][U+1];(t>0||w!==0)&&(h.push(_,C,O),A+=3),(e>0||w!==r-1)&&(h.push(C,k,O),A+=3)}l.addGroup(p,A,0),p+=A}function y(v){const T=g,A=new gt,R=new L;let U=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;const C=g;for(let k=0;k<=s;k++){const q=k/s*c+a,W=Math.cos(q),X=Math.sin(q);R.x=w*X,R.y=m*_,R.z=w*W,u.push(R.x,R.y,R.z),f.push(0,_,0),A.x=W*.5+.5,A.y=X*.5*_+.5,d.push(A.x,A.y),g++}for(let k=0;k<s;k++){const O=T+k,q=C+k;v===!0?h.push(q,q+1,O):h.push(q+1,q,O),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new L,v=new L,T=new L;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],v),d(e[A+2],T),c(y,v,T,S)}function c(S,y,v,T){const A=T+1,R=[];for(let U=0;U<=A;U++){R[U]=[];const w=S.clone().lerp(v,U/A),_=y.clone().lerp(v,U/A),C=A-U;for(let k=0;k<=C;k++)k===0&&U===A?R[U][k]=w:R[U][k]=w.clone().lerp(_,k/C)}for(let U=0;U<A;U++)for(let w=0;w<2*(A-U)-1;w++){const _=Math.floor(w/2);w%2===0?(f(R[U][_+1]),f(R[U+1][_]),f(R[U][_])):(f(R[U][_+1]),f(R[U+1][_+1]),f(R[U+1][_]))}}function l(S){const y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(S),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const S=new L;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const v=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const y=o[S+0],v=o[S+2],T=o[S+4],A=Math.max(y,v,T),R=Math.min(y,v,T);A>.9&&R<.1&&(y<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const S=new L,y=new L,v=new L,T=new L,A=new gt,R=new gt,U=new gt;for(let w=0,_=0;w<r.length;w+=9,_+=6){S.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),U.set(o[_+4],o[_+5]),T.copy(S).add(y).add(v).divideScalar(3);const C=m(T);x(A,_+0,S,C),x(R,_+2,y,C),x(U,_+4,v,C)}}function x(S,y,v,T){T<0&&S.x===1&&(o[y]=S.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.vertices,t.indices,t.radius,t.details)}}class al extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new al(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new he;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cl extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mp extends cl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Kr=new L,Ma=new ll,ya=new ll,Sa=new ll;class gp extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),l=Kr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ma.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Sa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Sa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ma.calc(c),ya.calc(c),Sa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xp(i,t){const e=1-i;return e*e*t}function _p(i,t){return 2*(1-i)*i*t}function vp(i,t){return i*i*t}function rr(i,t,e,n){return xp(i,t)+_p(i,e)+vp(i,n)}function Mp(i,t){const e=1-i;return e*e*e*t}function yp(i,t){const e=1-i;return 3*e*e*i*t}function Sp(i,t){return 3*(1-i)*i*i*t}function bp(i,t){return i*i*i*t}function or(i,t,e,n,s){return Mp(i,t)+yp(i,e)+Sp(i,n)+bp(i,s)}class $u extends kn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wp extends kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ku extends kn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends kn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gh(a,c.x,l.x,h.x,u.x),gh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var xh=Object.freeze({__proto__:null,ArcCurve:mp,CatmullRomCurve3:gp,CubicBezierCurve:$u,CubicBezierCurve3:wp,EllipseCurve:cl,LineCurve:Ku,LineCurve3:Ep,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:Tp,SplineCurve:Qu});class Ap extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xh[s.type]().fromJSON(s))}return this}}class _h extends Ap{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ku(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ju(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new $u(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new cl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tf extends _h{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new _h().fromJSON(s))}return this}}function Rp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ef(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Dp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return mr(r,o,e,a,c,l,0),o}function ef(i,t,e,n,s){let r;if(s===Wp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vh(o/n|0,i[o],i[o+1],r);return r&&Ls(r,r.next)&&(xr(r),r=r.next),r}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||_e(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Pp(i,n,s,r):Cp(i)){t.push(c.i,i.i,l.i),xr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Lp(Gi(i),t),mr(i,t,e,n,s,r,2)):o===2&&Up(i,t,e,n,s,r):mr(Gi(i),t,e,n,s,r,1);break}}}function Cp(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qs(s,a,r,c,o,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Dc(d,g,t,e,n),S=Dc(x,m,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Qs(a,h,c,u,l,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qs(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Qs(a,h,c,u,l,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qs(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ls(n,s)&&sf(n,e,e.next,s)&&gr(n,s)&&gr(s,n)&&(t.push(n.i,e.i,s.i),xr(e),xr(e.next),e=i=s),e=e.next}while(e!==i);return Gi(e)}function Up(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let c=rf(o,a);o=Gi(o,o.next),c=Gi(c,c.next),mr(o,t,e,n,s,r,0),mr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bp(l))}s.sort(Ip);for(let r=0;r<s.length;r++)e=kp(s[r],e);return e}function Ip(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kp(i,t){const e=Np(i,t);if(!e)return t;const n=rf(e,i);return Gi(n,n.next),Gi(e,e.next)}function Np(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&nf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);gr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&zp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function zp(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nf(i,t,e,n,s,r,o,a)}function Hp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vp(i,t)&&(gr(i,t)&&gr(t,i)&&Gp(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Ls(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){const s=Qr(_e(i,t,e)),r=Qr(_e(i,t,n)),o=Qr(_e(e,n,i)),a=Qr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&Jr(i,e,t)||r===0&&Jr(i,n,t)||o===0&&Jr(e,i,n)||a===0&&Jr(e,t,n))}function Jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function Vp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Gp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){const e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vh(i,t,e,n){const s=Ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xp{static triangulate(t,e,n=2){return Rp(t,e,n)}}class ar{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mh(t),yh(n,t);let o=t.length;e.forEach(Mh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yh(n,e[c]);const a=Xp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Mh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Fo extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class hl extends Er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hl(t.radius,t.detail)}}class Wi extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const S=p*f-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,v=S+l*(p+1),T=S+1+l*(p+1),A=S+1+l*p;d.push(y,v,A),d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ul extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new gt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const S=p+m,y=S,v=S+n+1,T=S+n+2,A=S+1;a.push(y,v,A),a.push(v,T,A)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fl extends ke{constructor(t=new tf([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;ar.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];ar.isClockWise(S)===!0&&(g[m]=S.reverse())}const x=ar.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];d=d.concat(S)}for(let m=0,p=d.length;m<p;m++){const S=d[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){const S=x[m],y=S[0]+u,v=S[1]+u,T=S[2]+u;n.push(y,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Yp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new fl(n,t.curveSegments)}}function Yp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class dl extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-y),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=h[p][S+1],v=h[p][S],T=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&d.push(y,v,A),(p!==n-1||c<Math.PI)&&d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pl extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class of extends wr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zp extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class af extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jp extends af{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new he,Sh=new L,bh=new L;class $p{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ml extends Yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends $p{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jp extends af{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qp extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function wh(i,t,e,n){const s=tm(n);switch(e){case Du:return i*t;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case ku:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(i){switch(i){case In:case Cu:return{byteLength:1,components:1};case hr:case Pu:case Sr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case Hi:case Kc:case Pn:return{byteLength:4,components:1};case Lu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function cf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,t1=`struct PhysicalMaterial {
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
}`,e1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:cm,aomap_pars_fragment:lm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:vm,clipping_planes_vertex:Mm,color_fragment:ym,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:wm,common:Em,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Um,colorspace_pars_fragment:Dm,envmap_fragment:Im,envmap_common_pars_fragment:km,envmap_pars_fragment:Nm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Zm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:qm,lights_toon_fragment:jm,lights_toon_pars_fragment:$m,lights_phong_fragment:Km,lights_phong_pars_fragment:Jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:t1,lights_fragment_begin:e1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:c1,map_pars_fragment:l1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:d1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:x1,morphtarget_vertex:_1,normal_fragment_begin:v1,normal_fragment_maps:M1,normal_pars_fragment:y1,normal_pars_vertex:S1,normal_vertex:b1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:R1,opaque_fragment:C1,packing:P1,premultiplied_alpha_fragment:L1,project_vertex:U1,dithering_fragment:D1,dithering_pars_fragment:I1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:z1,shadowmap_pars_vertex:F1,shadowmap_vertex:O1,shadowmask_pars_fragment:B1,skinbase_vertex:H1,skinning_pars_vertex:V1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:X1,specularmap_pars_fragment:Y1,tonemapping_fragment:q1,tonemapping_pars_fragment:Z1,transmission_fragment:j1,transmission_pars_fragment:$1,uv_pars_fragment:K1,uv_pars_vertex:J1,uv_vertex:Q1,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:ag,depth_frag:cg,distanceRGBA_vert:lg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:_g,meshmatcap_vert:vg,meshmatcap_frag:Mg,meshnormal_vert:yg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:wg,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Lg,shadow_frag:Ug,sprite_vert:Dg,sprite_frag:Ig},ht={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rn={basic:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:We([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:We([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:We([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:We([ht.points,ht.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:We([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:We([ht.common,ht.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:We([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:We([ht.sprite,ht.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:We([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:We([ht.lights,ht.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Rn.physical={uniforms:We([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const to={r:0,b:0,g:0},Mi=new bn,kg=new he;function Ng(i,t,e,n,s,r,o){const a=new ne(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const T=g(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===zo)?(h===void 0&&(h=new $e(new ji(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ps(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(v.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Mi)),h.material.toneMapped=se.getTransfer(T.colorSpace)!==le,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new $e(new Wi(2,2),new di({name:"BackgroundMaterial",uniforms:Ps(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(to,Xu(i)),n.buffers.color.setClear(to.r,to.g,to.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:S}}function zg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(_,C,k,O,q){let W=!1;const X=u(O,k,C);r!==X&&(r=X,l(r.object)),W=d(_,O,k,q),W&&g(_,O,k,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(_,C,k,O),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,k){const O=k.wireframe===!0;let q=n[_.id];q===void 0&&(q={},n[_.id]=q);let W=q[C.id];W===void 0&&(W={},q[C.id]=W);let X=W[O];return X===void 0&&(X=f(c()),W[O]=X),X}function f(_){const C=[],k=[],O=[];for(let q=0;q<e;q++)C[q]=0,k[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,C,k,O){const q=r.attributes,W=C.attributes;let X=0;const j=k.getAttributes();for(const I in j)if(j[I].location>=0){const ot=q[I];let V=W[I];if(V===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),ot===void 0||ot.attribute!==V||V&&ot.data!==V.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function g(_,C,k,O){const q={},W=C.attributes;let X=0;const j=k.getAttributes();for(const I in j)if(j[I].location>=0){let ot=W[I];ot===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));const V={};V.attribute=ot,ot&&ot.data&&(V.data=ot.data),q[I]=V,X++}r.attributes=q,r.attributesNum=X,r.index=O}function x(){const _=r.newAttributes;for(let C=0,k=_.length;C<k;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){const k=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;k[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),q[_]!==C&&(i.vertexAttribDivisor(_,C),q[_]=C)}function S(){const _=r.newAttributes,C=r.enabledAttributes;for(let k=0,O=C.length;k<O;k++)C[k]!==_[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function y(_,C,k,O,q,W,X){X===!0?i.vertexAttribIPointer(_,C,k,q,W):i.vertexAttribPointer(_,C,k,O,q,W)}function v(_,C,k,O){x();const q=O.attributes,W=k.getAttributes(),X=C.defaultAttributeValues;for(const j in W){const I=W[j];if(I.location>=0){let tt=q[j];if(tt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor)),tt!==void 0){const ot=tt.normalized,V=tt.itemSize,nt=t.get(tt);if(nt===void 0)continue;const Tt=nt.buffer,Wt=nt.type,$t=nt.bytesPerElement,Z=Wt===i.INT||Wt===i.UNSIGNED_INT||tt.gpuType===Kc;if(tt.isInterleavedBufferAttribute){const Q=tt.data,vt=Q.stride,Ft=tt.offset;if(Q.isInstancedInterleavedBuffer){for(let Pt=0;Pt<I.locationSize;Pt++)p(I.location+Pt,Q.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pt=0;Pt<I.locationSize;Pt++)m(I.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let Pt=0;Pt<I.locationSize;Pt++)y(I.location+Pt,V/I.locationSize,Wt,ot,vt*$t,(Ft+V/I.locationSize*Pt)*$t,Z)}else{if(tt.isInstancedBufferAttribute){for(let Q=0;Q<I.locationSize;Q++)p(I.location+Q,tt.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Q=0;Q<I.locationSize;Q++)m(I.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let Q=0;Q<I.locationSize;Q++)y(I.location+Q,V/I.locationSize,Wt,ot,V*$t,V/I.locationSize*Q*$t,Z)}}else if(X!==void 0){const ot=X[j];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(I.location,ot);break;case 3:i.vertexAttrib3fv(I.location,ot);break;case 4:i.vertexAttrib4fv(I.location,ot);break;default:i.vertexAttrib1fv(I.location,ot)}}}}S()}function T(){U();for(const _ in n){const C=n[_];for(const k in C){const O=C[k];for(const q in O)h(O[q].object),delete O[q];delete C[k]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const k in C){const O=C[k];for(const q in O)h(O[q].object),delete O[q];delete C[k]}delete n[_.id]}function R(_){for(const C in n){const k=n[C];if(k[_.id]===void 0)continue;const O=k[_.id];for(const q in O)h(O[q].object),delete O[q];delete k[_.id]}}function U(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Fg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const U=R===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!U)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Bg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ti,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,y=S*4;let v=p.clippingState||null;c.value=v,v=h(g,f,y,d);for(let T=0;T!==y;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Hg(i){let t=new WeakMap;function e(o,a){return a===ec?o.mapping=As:a===nc&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===nc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new op(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const gs=4,Eh=[.125,.215,.35,.446,.526,.582],Li=20,wa=new ml,Th=new ne;let Ea=null,Ta=0,Aa=0,Ra=!1;const Ai=(1+Math.sqrt(5))/2,fs=1/Ai,Ah=[new L(-Ai,fs,0),new L(Ai,fs,0),new L(-fs,0,Ai),new L(fs,0,Ai),new L(0,Ai,-fs),new L(0,Ai,fs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Vg=new L;class Rh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Vg}=r;Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Sr,format:yn,colorSpace:Cs,depthBuffer:!1},s=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return s}_compileMaterial(t){const e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s,r){const c=new vn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Th),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Zi({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new $e(new ji,x);let p=!1;const S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Th),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;eo(s,v*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(s-r-1)%Ah.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const p=[];let S=0;for(let R=0;R<Li;++R){const U=R/x,w=Math.exp(-U*U/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const v=this._sizeLods[s],T=3*v*(s>y-gs?s-y+gs:0),A=4*(this._cubeSize-v);eo(e,T,A,3*v,2*v),c.setRenderTarget(e),c.render(u,wa)}}function Gg(i){const t=[],e=[],n=[];let s=i;const r=i-gs+1+Eh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gs?c=Eh[o-i+gs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,U=A>2?0:-1,w=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];S.set(w,x*g*A),y.set(f,m*g*A);const _=[A,A,A,A,A,A];v.set(_,p*g*A)}const T=new ke;T.setAttribute("position",new Je(S,x)),T.setAttribute("uv",new Je(y,m)),T.setAttribute("faceIndex",new Je(v,p)),t.push(T),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(i,t,e){const n=new Vi(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wg(i,t,e){const n=new Float32Array(Li),s=new L(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ph(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Lh(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Xg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ec||c===nc,h=c===As||c===Rs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Rh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const S=d.array;x=d.version;for(let y=0,v=S.length;y<v;y+=3){const T=S[y+0],A=S[y+1],R=S[y+2];f.push(T,A,A,R,R,T)}}else if(g!==void 0){const S=g.array;x=g.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const T=y+0,A=y+1,R=y+2;f.push(T,A,A,R,R,T)}}else return;const m=new(Fu(f)?Wu:Gu)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t,e){const n=new WeakMap,s=new Se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*A*4*u),U=new Ou(R,T,A,u);U.type=Pn,U.needsUpdate=!0;const w=v*4;for(let C=0;C<u;C++){const k=p[C],O=S[C],q=y[C],W=T*A*4*C;for(let X=0;X<k.count;X++){const j=X*w;g===!0&&(s.fromBufferAttribute(k,X),R[W+j+0]=s.x,R[W+j+1]=s.y,R[W+j+2]=s.z,R[W+j+3]=0),x===!0&&(s.fromBufferAttribute(O,X),R[W+j+4]=s.x,R[W+j+5]=s.y,R[W+j+6]=s.z,R[W+j+7]=0),m===!0&&(s.fromBufferAttribute(q,X),R[W+j+8]=s.x,R[W+j+9]=s.y,R[W+j+10]=s.z,R[W+j+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new gt(T,A)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Kg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const lf=new Ve,Uh=new Zu(1,1),hf=new Ou,uf=new G0,ff=new qu,Dh=[],Ih=[],kh=new Float32Array(16),Nh=new Float32Array(9),zh=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function nx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Pe(e,n)}}function ix(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Pe(e,n)}}function sx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Pe(e,n)}}function rx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function lx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function dx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=zu,r=Uh):r=lf,e.setTexture2D(t||r,s)}function px(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function mx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function gx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function xx(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function _x(i,t){i.uniform1fv(this.addr,t)}function vx(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Mx(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function yx(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Sx(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bx(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wx(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ex(i,t){i.uniform1iv(this.addr,t)}function Tx(i,t){i.uniform2iv(this.addr,t)}function Ax(i,t){i.uniform3iv(this.addr,t)}function Rx(i,t){i.uniform4iv(this.addr,t)}function Cx(i,t){i.uniform1uiv(this.addr,t)}function Px(i,t){i.uniform2uiv(this.addr,t)}function Lx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Dx(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lf,r[o])}function Ix(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uf,r[o])}function kx(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ff,r[o])}function Nx(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hf,r[o])}function zx(i){switch(i){case 5126:return _x;case 35664:return vx;case 35665:return Mx;case 35666:return yx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Lx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Nx}}class Fx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}}class Ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}}class Bx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function Hx(i,t,e){const n=i.name,s=n.length;for(Ca.lastIndex=0;;){const r=Ca.exec(n),o=Ca.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fh(e,l===void 0?new Fx(a,i,t):new Ox(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Bx(a),Fh(e,u)),e=u}}}class yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Oh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vx=37297;let Gx=0;function Wx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Bh=new Yt;function Xx(i){se._getMatrix(Bh,se.workingColorSpace,i);const t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),a)}else return r}function Yx(i,t){const e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(i,t){let e;switch(t){case x0:e="Linear";break;case _0:e="Reinhard";break;case v0:e="Cineon";break;case M0:e="ACESFilmic";break;case S0:e="AgX";break;case b0:e="Neutral";break;case y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new L;function Zx(){se.getLuminanceCoefficients(no);const i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function $x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function tr(i){return i!==""}function Vh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(Jx,t_)}const Qx=new Map;function t_(i,t){let e=Zt[t];if(e===void 0){const n=Qx.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(e_,n_)}function n_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$d?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function s_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function o_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function a_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=i_(e),l=s_(e),h=r_(e),u=o_(e),f=a_(e),d=jx(e),g=$x(r),x=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(m=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Zt.tonemapping_pars_fragment:"",e.toneMapping!==li?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=kc(o),o=Vh(o,e),o=Gh(o,e),a=kc(a),a=Vh(a,e),a=Gh(a,e),o=Wh(o),a=Wh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+o,v=S+p+a,T=Oh(s,s.VERTEX_SHADER,y),A=Oh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",q=s.getShaderInfoLog(A)||"",W=k.trim(),X=O.trim(),j=q.trim();let I=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{const ot=Hh(s,T,"vertex"),V=Hh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ot+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||j==="")&&(tt=!1);tt&&(C.diagnostics={runnable:I,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(A),U=new yo(s,x),w=Kx(s,x)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Vx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let l_=0;class h_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u_(t),e.set(t,n)),n}}class u_{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}}function f_(i,t,e,n,s,r,o){const a=new Hu,c=new h_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,C,k,O){const q=k.fog,W=O.geometry,X=w.isMeshStandardMaterial?k.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),I=j&&j.mapping===zo?j.image.height:null,tt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,V=ot!==void 0?ot.length:0;let nt=0;W.morphAttributes.position!==void 0&&(nt=1),W.morphAttributes.normal!==void 0&&(nt=2),W.morphAttributes.color!==void 0&&(nt=3);let Tt,Wt,$t,Z;if(tt){const re=Rn[tt];Tt=re.vertexShader,Wt=re.fragmentShader}else Tt=w.vertexShader,Wt=w.fragmentShader,c.update(w),$t=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);const Q=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,te=!!w.map,Fe=!!w.matcap,P=!!j,pe=!!w.aoMap,Gt=!!w.lightMap,kt=!!w.bumpMap,St=!!w.normalMap,me=!!w.displacementMap,bt=!!w.emissiveMap,qt=!!w.metalnessMap,Le=!!w.roughnessMap,be=w.anisotropy>0,E=w.clearcoat>0,M=w.dispersion>0,F=w.iridescence>0,Y=w.sheen>0,J=w.transmission>0,G=be&&!!w.anisotropyMap,Ct=E&&!!w.clearcoatMap,ct=E&&!!w.clearcoatNormalMap,Et=E&&!!w.clearcoatRoughnessMap,At=F&&!!w.iridescenceMap,st=F&&!!w.iridescenceThicknessMap,dt=Y&&!!w.sheenColorMap,It=Y&&!!w.sheenRoughnessMap,Rt=!!w.specularMap,ut=!!w.specularColorMap,Xt=!!w.specularIntensityMap,D=J&&!!w.transmissionMap,rt=J&&!!w.thicknessMap,lt=!!w.gradientMap,xt=!!w.alphaMap,et=w.alphaTest>0,$=!!w.alphaHash,yt=!!w.extensions;let Vt=li;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const fe={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:Wt,defines:w.defines,customVertexShaderID:$t,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Cs,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:Fe,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:I,aoMap:pe,lightMap:Gt,bumpMap:kt,normalMap:St,displacementMap:f&&me,emissiveMap:bt,normalMapObjectSpace:St&&w.normalMapType===A0,normalMapTangentSpace:St&&w.normalMapType===Nu,metalnessMap:qt,roughnessMap:Le,anisotropy:be,anisotropyMap:G,clearcoat:E,clearcoatMap:Ct,clearcoatNormalMap:ct,clearcoatRoughnessMap:Et,dispersion:M,iridescence:F,iridescenceMap:At,iridescenceThicknessMap:st,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:It,specularMap:Rt,specularColorMap:ut,specularIntensityMap:Xt,transmission:J,transmissionMap:D,thicknessMap:rt,gradientMap:lt,opaque:w.transparent===!1&&w.blending===ys&&w.alphaToCoverage===!1,alphaMap:xt,alphaTest:et,alphaHash:$,combine:w.combine,mapUv:te&&x(w.map.channel),aoMapUv:pe&&x(w.aoMap.channel),lightMapUv:Gt&&x(w.lightMap.channel),bumpMapUv:kt&&x(w.bumpMap.channel),normalMapUv:St&&x(w.normalMap.channel),displacementMapUv:me&&x(w.displacementMap.channel),emissiveMapUv:bt&&x(w.emissiveMap.channel),metalnessMapUv:qt&&x(w.metalnessMap.channel),roughnessMapUv:Le&&x(w.roughnessMap.channel),anisotropyMapUv:G&&x(w.anisotropyMap.channel),clearcoatMapUv:Ct&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(w.sheenRoughnessMap.channel),specularMapUv:Rt&&x(w.specularMap.channel),specularColorMapUv:ut&&x(w.specularColorMap.channel),specularIntensityMapUv:Xt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:rt&&x(w.thicknessMap.channel),alphaMapUv:xt&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(St||be),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(te||xt),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===le,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dn,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:yt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&w.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(S(_,w),y(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const _=g[w.type];let C;if(_){const k=Rn[_];C=np.clone(k.uniforms)}else C=w.uniforms;return C}function T(w,_){let C;for(let k=0,O=h.length;k<O;k++){const q=h[k];if(q.cacheKey===_){C=q,++C.usedTimes;break}}return C===void 0&&(C=new c_(i,_,w,r),h.push(C)),C}function A(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:U}}function d_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||p_),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new qh,i.set(n,[o])):s>=r.length?(o=new qh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ne};break;case"SpotLight":e={position:new L,direction:new L,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function x_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let __=0;function v_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M_(i){const t=new g_,e=x_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new he,o=new he;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,y=0,v=0,T=0,A=0,R=0;l.sort(v_);for(let w=0,_=l.length;w<_;w++){const C=l[w],k=C.color,O=C.intensity,q=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*O,u+=k.g*O,f+=k.b*O;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],O);R++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,I=e.get(C);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=C.shadow.matrix,S++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(k).multiplyScalar(O),X.distance=q,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[x]=X;const j=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,j.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=j.matrix,C.castShadow){const I=e.get(C);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.spotShadow[x]=I,n.spotShadowMap[x]=W,v++}x++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(k).multiplyScalar(O),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const j=C.shadow,I=e.get(C);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,I.shadowCameraNear=j.camera.near,I.shadowCameraFar=j.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(O),X.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==y||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=y,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=R,n.version=__++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Zh(i){const t=new M_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function y_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Zh(i),t.set(s,[a])):r>=o.length?(a=new Zh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function w_(i,t,e){let n=new rl;const s=new gt,r=new gt,o=new Se,a=new qp({depthPacking:T0}),c=new Zp,l={},h=e.maxTextureSize,u={[fi]:Ke,[Ke]:fi,[dn]:dn},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let p=this.type;this.render=function(A,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ci),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=p!==Wn&&this.type===Wn,q=p===Wn&&this.type!==Wn;for(let W=0,X=A.length;W<X;W++){const j=A[W],I=j.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const tt=I.getFrameExtents();if(s.multiply(tt),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,I.mapSize.y=r.y)),I.map===null||O===!0||q===!0){const V=this.type!==Wn?{minFilter:an,magFilter:an}:{};I.map!==null&&I.map.dispose(),I.map=new Vi(s.x,s.y,V),I.map.texture.name=j.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const ot=I.getViewportCount();for(let V=0;V<ot;V++){const nt=I.getViewport(V);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),k.viewport(o),I.updateMatrices(j,V),n=I.getFrustum(),v(R,U,I.camera,j,this.type)}I.isPointLightShadow!==!0&&this.type===Wn&&S(I,U),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,C)};function S(A,R){const U=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,U,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,U,d,x,null)}function y(A,R,U,w){let _=null;const C=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=U.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=_.uuid,O=R.uuid;let q=l[k];q===void 0&&(q={},l[k]=q);let W=q[O];W===void 0&&(W=_.clone(),q[O]=W,R.addEventListener("dispose",T)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,w===Wn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const k=i.properties.get(_);k.light=U}return _}function v(A,R,U,w,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const O=t.update(A),q=A.material;if(Array.isArray(q)){const W=O.groups;for(let X=0,j=W.length;X<j;X++){const I=W[X],tt=q[I.materialIndex];if(tt&&tt.visible){const ot=y(A,tt,w,_);A.onBeforeShadow(i,A,R,U,O,ot,I),i.renderBufferDirect(U,null,O,ot,A,I),A.onAfterShadow(i,A,R,U,O,ot,I)}}}else if(q.visible){const W=y(A,q,w,_);A.onBeforeShadow(i,A,R,U,O,W,null),i.renderBufferDirect(U,null,O,W,A,null),A.onAfterShadow(i,A,R,U,O,W,null)}}const k=A.children;for(let O=0,q=k.length;O<q;O++)v(k[O],R,U,w,_)}function T(A){A.target.removeEventListener("dispose",T);for(const U in l){const w=l[U],_=A.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const E_={[Za]:ja,[$a]:Qa,[Ka]:tc,[Ts]:Ja,[ja]:Za,[Qa]:$a,[tc]:Ka,[Ja]:Ts};function T_(i,t){function e(){let D=!1;const rt=new Se;let lt=null;const xt=new Se(0,0,0,0);return{setMask:function(et){lt!==et&&!D&&(i.colorMask(et,et,et,et),lt=et)},setLocked:function(et){D=et},setClear:function(et,$,yt,Vt,fe){fe===!0&&(et*=Vt,$*=Vt,yt*=Vt),rt.set(et,$,yt,Vt),xt.equals(rt)===!1&&(i.clearColor(et,$,yt,Vt),xt.copy(rt))},reset:function(){D=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,rt=!1,lt=null,xt=null,et=null;return{setReversed:function($){if(rt!==$){const yt=t.get("EXT_clip_control");$?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=$;const Vt=et;et=null,this.setClear(Vt)}},getReversed:function(){return rt},setTest:function($){$?Q(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function($){lt!==$&&!D&&(i.depthMask($),lt=$)},setFunc:function($){if(rt&&($=E_[$]),xt!==$){switch($){case Za:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=$}},setLocked:function($){D=$},setClear:function($){et!==$&&(rt&&($=1-$),i.clearDepth($),et=$)},reset:function(){D=!1,lt=null,xt=null,et=null,rt=!1}}}function s(){let D=!1,rt=null,lt=null,xt=null,et=null,$=null,yt=null,Vt=null,fe=null;return{setTest:function(re){D||(re?Q(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(re){rt!==re&&!D&&(i.stencilMask(re),rt=re)},setFunc:function(re,Nn,Tn){(lt!==re||xt!==Nn||et!==Tn)&&(i.stencilFunc(re,Nn,Tn),lt=re,xt=Nn,et=Tn)},setOp:function(re,Nn,Tn){($!==re||yt!==Nn||Vt!==Tn)&&(i.stencilOp(re,Nn,Tn),$=re,yt=Nn,Vt=Tn)},setLocked:function(re){D=re},setClear:function(re){fe!==re&&(i.clearStencil(re),fe=re)},reset:function(){D=!1,rt=null,lt=null,xt=null,et=null,$=null,yt=null,Vt=null,fe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,v=null,T=null,A=null,R=new ne(0,0,0),U=0,w=!1,_=null,C=null,k=null,O=null,q=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(I)[1]),X=j>=1):I.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),X=j>=2);let tt=null,ot={};const V=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),Tt=new Se().fromArray(V),Wt=new Se().fromArray(nt);function $t(D,rt,lt,xt){const et=new Uint8Array(4),$=i.createTexture();i.bindTexture(D,$),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<lt;yt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return $}const Z={};Z[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ts),kt(!1),St(Gl),Q(i.CULL_FACE),pe(ci);function Q(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function vt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,rt){return u[D]!==rt?(i.bindFramebuffer(D,rt),u[D]=rt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Pt(D,rt){let lt=d,xt=!1;if(D){lt=f.get(rt),lt===void 0&&(lt=[],f.set(rt,lt));const et=D.textures;if(lt.length!==et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let $=0,yt=et.length;$<yt;$++)lt[$]=i.COLOR_ATTACHMENT0+$;lt.length=et.length,xt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(lt)}function te(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Fe={[Pi]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};Fe[t0]=i.MIN,Fe[e0]=i.MAX;const P={[n0]:i.ZERO,[i0]:i.ONE,[s0]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[a0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[p0]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(D,rt,lt,xt,et,$,yt,Vt,fe,re){if(D===ci){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),D!==Kd){if(D!==m||re!==w){if((p!==Pi||v!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,v=Pi),re)switch(D){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,y=null,T=null,A=null,R.set(0,0,0),U=0,m=D,w=re}return}et=et||rt,$=$||lt,yt=yt||xt,(rt!==p||et!==v)&&(i.blendEquationSeparate(Fe[rt],Fe[et]),p=rt,v=et),(lt!==S||xt!==y||$!==T||yt!==A)&&(i.blendFuncSeparate(P[lt],P[xt],P[$],P[yt]),S=lt,y=xt,T=$,A=yt),(Vt.equals(R)===!1||fe!==U)&&(i.blendColor(Vt.r,Vt.g,Vt.b,fe),R.copy(Vt),U=fe),m=D,w=!1}function Gt(D,rt){D.side===dn?vt(i.CULL_FACE):Q(i.CULL_FACE);let lt=D.side===Ke;rt&&(lt=!lt),kt(lt),D.blending===ys&&D.transparent===!1?pe(ci):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const xt=D.stencilWrite;a.setTest(xt),xt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function St(D){D!==Zd?(Q(i.CULL_FACE),D!==C&&(D===Gl?i.cullFace(i.BACK):D===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),C=D}function me(D){D!==k&&(X&&i.lineWidth(D),k=D)}function bt(D,rt,lt){D?(Q(i.POLYGON_OFFSET_FILL),(O!==rt||q!==lt)&&(i.polygonOffset(rt,lt),O=rt,q=lt)):vt(i.POLYGON_OFFSET_FILL)}function qt(D){D?Q(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Le(D){D===void 0&&(D=i.TEXTURE0+W-1),tt!==D&&(i.activeTexture(D),tt=D)}function be(D,rt,lt){lt===void 0&&(tt===null?lt=i.TEXTURE0+W-1:lt=tt);let xt=ot[lt];xt===void 0&&(xt={type:void 0,texture:void 0},ot[lt]=xt),(xt.type!==D||xt.texture!==rt)&&(tt!==lt&&(i.activeTexture(lt),tt=lt),i.bindTexture(D,rt||Z[D]),xt.type=D,xt.texture=rt)}function E(){const D=ot[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(D){Tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Tt.copy(D))}function It(D){Wt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Wt.copy(D))}function Rt(D,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let xt=lt.get(D);xt===void 0&&(xt=i.getUniformBlockIndex(rt,D.name),lt.set(D,xt))}function ut(D,rt){const xt=l.get(rt).get(D);c.get(rt)!==xt&&(i.uniformBlockBinding(rt,xt,D.__bindingPointIndex),c.set(rt,xt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ot={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,v=null,T=null,A=null,R=new ne(0,0,0),U=0,w=!1,_=null,C=null,k=null,O=null,q=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:vt,bindFramebuffer:Ft,drawBuffers:Pt,useProgram:te,setBlending:pe,setMaterial:Gt,setFlipSided:kt,setCullFace:St,setLineWidth:me,setPolygonOffset:bt,setScissorTest:qt,activeTexture:Le,bindTexture:be,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:F,texImage2D:At,texImage3D:st,updateUBOMapping:Rt,uniformBlockBinding:ut,texStorage2D:ct,texStorage3D:Et,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:G,compressedTexSubImage3D:Ct,scissor:dt,viewport:It,reset:Xt}}function A_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return d?new OffscreenCanvas(E,M):Ro("canvas")}function x(E,M,F){let Y=1;const J=be(E);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const G=Math.floor(Y*J.width),Ct=Math.floor(Y*J.height);u===void 0&&(u=g(G,Ct));const ct=M?g(G,Ct):u;return ct.width=G,ct.height=Ct,ct.getContext("2d").drawImage(E,0,0,G,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+G+"x"+Ct+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,F,Y,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let G=M;if(M===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),M===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),M===i.RGBA){const Ct=J?To:se.getTransfer(Y);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=Ct===le?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function v(E,M){let F;return E?M===null||M===Hi||M===ur?F=i.DEPTH24_STENCIL8:M===Pn?F=i.DEPTH32F_STENCIL8:M===hr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===ur?F=i.DEPTH_COMPONENT24:M===Pn?F=i.DEPTH_COMPONENT32F:M===hr&&(F=i.DEPTH_COMPONENT16),F}function T(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==Cn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),U(M),M.isVideoTexture&&h.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),_(M)}function U(E){const M=n.get(E);if(M.__webglInit===void 0)return;const F=E.source,Y=f.get(F);if(Y){const J=Y[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(Y).length===0&&f.delete(F)}n.remove(E)}function w(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const F=E.source,Y=f.get(F);delete Y[M.__cacheKey],o.memory.textures--}function _(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let J=0;J<M.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(M.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=E.textures;for(let Y=0,J=F.length;Y<J;Y++){const G=n.get(F[Y]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(E)}let C=0;function k(){C=0}function O(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function q(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function W(E,M){const F=n.get(E);if(E.isVideoTexture&&qt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,E,M);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function X(E,M){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Z(F,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function j(E,M){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Z(F,E,M);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function I(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Q(F,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}const tt={[lr]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},ot={[an]:i.NEAREST,[w0]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},V={[R0]:i.NEVER,[I0]:i.ALWAYS,[C0]:i.LESS,[zu]:i.LEQUAL,[P0]:i.EQUAL,[D0]:i.GEQUAL,[L0]:i.GREATER,[U0]:i.NOTEQUAL};function nt(E,M){if(M.type===Pn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Cn||M.magFilter===jo||M.magFilter===Ur||M.magFilter===ki||M.minFilter===Cn||M.minFilter===jo||M.minFilter===Ur||M.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,tt[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,tt[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,tt[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,V[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==Ur&&M.minFilter!==ki||M.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Tt(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const Y=M.source;let J=f.get(Y);J===void 0&&(J={},f.set(Y,J));const G=q(M);if(G!==E.__cacheKey){J[G]===void 0&&(J[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[G].usedTimes++;const Ct=J[E.__cacheKey];Ct!==void 0&&(J[E.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(M)),E.__cacheKey=G,E.__webglTexture=J[G].texture}return F}function Wt(E,M,F){return Math.floor(Math.floor(E/F)/M)}function $t(E,M,F,Y){const G=E.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,Y,M.data);else{G.sort((st,dt)=>st.start-dt.start);let Ct=0;for(let st=1;st<G.length;st++){const dt=G[Ct],It=G[st],Rt=dt.start+dt.count,ut=Wt(It.start,M.width,4),Xt=Wt(dt.start,M.width,4);It.start<=Rt+1&&ut===Xt&&Wt(It.start+It.count-1,M.width,4)===ut?dt.count=Math.max(dt.count,It.start+It.count-dt.start):(++Ct,G[Ct]=It)}G.length=Ct+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let st=0,dt=G.length;st<dt;st++){const It=G[st],Rt=Math.floor(It.start/4),ut=Math.ceil(It.count/4),Xt=Rt%M.width,D=Math.floor(Rt/M.width),rt=ut,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Xt,D,rt,lt,F,Y,M.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Z(E,M,F){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const J=Tt(E,M),G=M.source;e.bindTexture(Y,E.__webglTexture,i.TEXTURE0+F);const Ct=n.get(G);if(G.version!==Ct.__version||J===!0){e.activeTexture(i.TEXTURE0+F);const ct=se.getPrimaries(se.workingColorSpace),Et=M.colorSpace===si?null:se.getPrimaries(M.colorSpace),At=M.colorSpace===si||ct===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let st=x(M.image,!1,s.maxTextureSize);st=Le(M,st);const dt=r.convert(M.format,M.colorSpace),It=r.convert(M.type);let Rt=y(M.internalFormat,dt,It,M.colorSpace,M.isVideoTexture);nt(Y,M);let ut;const Xt=M.mipmaps,D=M.isVideoTexture!==!0,rt=Ct.__version===void 0||J===!0,lt=G.dataReady,xt=T(M,st);if(M.isDepthTexture)Rt=v(M.format===dr,M.type),rt&&(D?e.texStorage2D(i.TEXTURE_2D,1,Rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Rt,st.width,st.height,0,dt,It,null));else if(M.isDataTexture)if(Xt.length>0){D&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Rt,Xt[0].width,Xt[0].height);for(let et=0,$=Xt.length;et<$;et++)ut=Xt[et],D?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,It,ut.data):e.texImage2D(i.TEXTURE_2D,et,Rt,ut.width,ut.height,0,dt,It,ut.data);M.generateMipmaps=!1}else D?(rt&&e.texStorage2D(i.TEXTURE_2D,xt,Rt,st.width,st.height),lt&&$t(M,st,dt,It)):e.texImage2D(i.TEXTURE_2D,0,Rt,st.width,st.height,0,dt,It,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Rt,Xt[0].width,Xt[0].height,st.depth);for(let et=0,$=Xt.length;et<$;et++)if(ut=Xt[et],M.format!==yn)if(dt!==null)if(D){if(lt)if(M.layerUpdates.size>0){const yt=wh(ut.width,ut.height,M.format,M.type);for(const Vt of M.layerUpdates){const fe=ut.data.subarray(Vt*yt/ut.data.BYTES_PER_ELEMENT,(Vt+1)*yt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Vt,ut.width,ut.height,1,dt,fe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,st.depth,dt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Rt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,st.depth,dt,It,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Rt,ut.width,ut.height,st.depth,0,dt,It,ut.data)}else{D&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Rt,Xt[0].width,Xt[0].height);for(let et=0,$=Xt.length;et<$;et++)ut=Xt[et],M.format!==yn?dt!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Rt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,It,ut.data):e.texImage2D(i.TEXTURE_2D,et,Rt,ut.width,ut.height,0,dt,It,ut.data)}else if(M.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Rt,st.width,st.height,st.depth),lt)if(M.layerUpdates.size>0){const et=wh(st.width,st.height,M.format,M.type);for(const $ of M.layerUpdates){const yt=st.data.subarray($*et/st.data.BYTES_PER_ELEMENT,($+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,dt,It,yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,It,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,st.width,st.height,st.depth,0,dt,It,st.data);else if(M.isData3DTexture)D?(rt&&e.texStorage3D(i.TEXTURE_3D,xt,Rt,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,It,st.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,st.width,st.height,st.depth,0,dt,It,st.data);else if(M.isFramebufferTexture){if(rt)if(D)e.texStorage2D(i.TEXTURE_2D,xt,Rt,st.width,st.height);else{let et=st.width,$=st.height;for(let yt=0;yt<xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Rt,et,$,0,dt,It,null),et>>=1,$>>=1}}else if(Xt.length>0){if(D&&rt){const et=be(Xt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Rt,et.width,et.height)}for(let et=0,$=Xt.length;et<$;et++)ut=Xt[et],D?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt,It,ut):e.texImage2D(i.TEXTURE_2D,et,Rt,dt,It,ut);M.generateMipmaps=!1}else if(D){if(rt){const et=be(st);e.texStorage2D(i.TEXTURE_2D,xt,Rt,et.width,et.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,It,st)}else e.texImage2D(i.TEXTURE_2D,0,Rt,dt,It,st);m(M)&&p(Y),Ct.__version=G.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Q(E,M,F){if(M.image.length!==6)return;const Y=Tt(E,M),J=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const G=n.get(J);if(J.version!==G.__version||Y===!0){e.activeTexture(i.TEXTURE0+F);const Ct=se.getPrimaries(se.workingColorSpace),ct=M.colorSpace===si?null:se.getPrimaries(M.colorSpace),Et=M.colorSpace===si||Ct===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const At=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!At&&!st?dt[$]=x(M.image[$],!0,s.maxCubemapSize):dt[$]=st?M.image[$].image:M.image[$],dt[$]=Le(M,dt[$]);const It=dt[0],Rt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),Xt=y(M.internalFormat,Rt,ut,M.colorSpace),D=M.isVideoTexture!==!0,rt=G.__version===void 0||Y===!0,lt=J.dataReady;let xt=T(M,It);nt(i.TEXTURE_CUBE_MAP,M);let et;if(At){D&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Xt,It.width,It.height);for(let $=0;$<6;$++){et=dt[$].mipmaps;for(let yt=0;yt<et.length;yt++){const Vt=et[yt];M.format!==yn?Rt!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Vt.width,Vt.height,Rt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Xt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Vt.width,Vt.height,Rt,ut,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Xt,Vt.width,Vt.height,0,Rt,ut,Vt.data)}}}else{if(et=M.mipmaps,D&&rt){et.length>0&&xt++;const $=be(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Xt,$.width,$.height)}for(let $=0;$<6;$++)if(st){D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,Rt,ut,dt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,dt[$].width,dt[$].height,0,Rt,ut,dt[$].data);for(let yt=0;yt<et.length;yt++){const fe=et[yt].image[$].image;D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,fe.width,fe.height,Rt,ut,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Xt,fe.width,fe.height,0,Rt,ut,fe.data)}}else{D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Rt,ut,dt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,Rt,ut,dt[$]);for(let yt=0;yt<et.length;yt++){const Vt=et[yt];D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,Rt,ut,Vt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Xt,Rt,ut,Vt.image[$])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),G.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function vt(E,M,F,Y,J,G){const Ct=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),Et=y(F.internalFormat,Ct,ct,F.colorSpace),At=n.get(M),st=n.get(F);if(st.__renderTarget=M,!At.__hasExternalTextures){const dt=Math.max(1,M.width>>G),It=Math.max(1,M.height>>G);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,G,Et,dt,It,M.depth,0,Ct,ct,null):e.texImage2D(J,G,Et,dt,It,0,Ct,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,st.__webglTexture,0,me(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,st.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const Y=M.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,G=v(M.stencilBuffer,J),Ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=me(M);bt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,G,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,G,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,G,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,E)}else{const Y=M.textures;for(let J=0;J<Y.length;J++){const G=Y[J],Ct=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),Et=y(G.internalFormat,Ct,ct,G.colorSpace),At=me(M);F&&bt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Et,M.width,M.height):bt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const J=Y.__webglTexture,G=me(M);if(M.depthTexture.format===fr)bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===dr)bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function te(E){const M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=Y}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const Y=E.texture.mipmaps;Y&&Y.length>0?Pt(M.__webglFramebuffer[0],E):Pt(M.__webglFramebuffer,E)}else if(F){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ft(M.__webglDepthbuffer[Y],E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,G)}}else{const Y=E.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ft(M.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(E,M,F){const Y=n.get(E);M!==void 0&&vt(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&te(E)}function P(E){const M=E.texture,F=n.get(E),Y=n.get(M);E.addEventListener("dispose",R);const J=E.textures,G=E.isWebGLCubeRenderTarget===!0,Ct=J.length>1;if(Ct||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),G){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let Et=0;Et<M.mipmaps.length;Et++)F.__webglFramebuffer[ct][Et]=i.createFramebuffer()}else F.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)F.__webglFramebuffer[ct]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ct=0,Et=J.length;ct<Et;ct++){const At=n.get(J[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&bt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){const Et=J[ct];F.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);const At=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),dt=y(Et.internalFormat,At,st,Et.colorSpace,E.isXRRenderTarget===!0),It=me(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),nt(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)vt(F.__webglFramebuffer[ct][Et],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Et);else vt(F.__webglFramebuffer[ct],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ct=0,Et=J.length;ct<Et;ct++){const At=J[ct],st=n.get(At);let dt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),nt(dt,At),vt(F.__webglFramebuffer,E,At,i.COLOR_ATTACHMENT0+ct,dt,0),m(At)&&p(dt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Y.__webglTexture),nt(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)vt(F.__webglFramebuffer[Et],E,M,i.COLOR_ATTACHMENT0,ct,Et);else vt(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ct,0);m(M)&&p(ct),e.unbindTexture()}E.depthBuffer&&te(E)}function pe(E){const M=E.textures;for(let F=0,Y=M.length;F<Y;F++){const J=M[F];if(m(J)){const G=S(E),Ct=n.get(J).__webglTexture;e.bindTexture(G,Ct),p(G),e.unbindTexture()}}}const Gt=[],kt=[];function St(E){if(E.samples>0){if(bt(E)===!1){const M=E.textures,F=E.width,Y=E.height;let J=i.COLOR_BUFFER_BIT;const G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(E),ct=M.length>1;if(ct)for(let At=0;At<M.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Et=E.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<M.length;At++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);const st=n.get(M[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,i.NEAREST),c===!0&&(Gt.length=0,kt.length=0,Gt.push(i.COLOR_ATTACHMENT0+At),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Gt.push(G),kt.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<M.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);const st=n.get(M[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function me(E){return Math.min(s.maxSamples,E.samples)}function bt(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qt(E){const M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Le(E,M){const F=E.colorSpace,Y=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Cs&&F!==si&&(se.getTransfer(F)===le?(Y!==yn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=I,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=bt}function R_(i,t){function e(n,s=si){let r;const o=se.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Iu)return i.RGB;if(n===yn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===xo||n===_o||n===vo||n===Mo)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===lc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===Mc||n===yc||n===Sc||n===bc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U_ extends Ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new L_,p={},S=e.getContextAttributes();let y=null,v=null;const T=[],A=[],R=new gt;let U=null;const w=new vn;w.viewport=new Se;const _=new vn;_.viewport=new Se;const C=[w,_],k=new Qp;let O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=T[Z];return Q===void 0&&(Q=new _a,T[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=T[Z];return Q===void 0&&(Q=new _a,T[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=T[Z];return Q===void 0&&(Q=new _a,T[Z]=Q),Q.getHandSpace()};function W(Z){const Q=A.indexOf(Z.inputSource);if(Q===-1)return;const vt=T[Q];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,l||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){const Q=A[Z];Q!==null&&(A[Z]=null,T[Z].disconnect(Q))}O=null,q=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ft=null,Pt=null;S.depth&&(Pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?dr:fr,Ft=S.stencil?ur:Hi);const te={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:yn,type:In,depthTexture:new Zu(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vi(d.framebufferWidth,d.framebufferHeight,{format:yn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let Q=0;Q<Z.removed.length;Q++){const vt=Z.removed[Q],Ft=A.indexOf(vt);Ft>=0&&(A[Ft]=null,T[Ft].disconnect(vt))}for(let Q=0;Q<Z.added.length;Q++){const vt=Z.added[Q];let Ft=A.indexOf(vt);if(Ft===-1){for(let te=0;te<T.length;te++)if(te>=A.length){A.push(vt),Ft=te;break}else if(A[te]===null){A[te]=vt,Ft=te;break}if(Ft===-1)break}const Pt=T[Ft];Pt&&Pt.connect(vt)}}const I=new L,tt=new L;function ot(Z,Q,vt){I.setFromMatrixPosition(Q.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);const Ft=I.distanceTo(tt),Pt=Q.projectionMatrix.elements,te=vt.projectionMatrix.elements,Fe=Pt[14]/(Pt[10]-1),P=Pt[14]/(Pt[10]+1),pe=(Pt[9]+1)/Pt[5],Gt=(Pt[9]-1)/Pt[5],kt=(Pt[8]-1)/Pt[0],St=(te[8]+1)/te[0],me=Fe*kt,bt=Fe*St,qt=Ft/(-kt+St),Le=qt*-kt;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Le),Z.translateZ(qt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const be=Fe+qt,E=P+qt,M=me-Le,F=bt+(Ft-Le),Y=pe*P/E*be,J=Gt*P/E*be;Z.projectionMatrix.makePerspective(M,F,Y,J,be,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function V(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=_.near=w.near=Q,k.far=_.far=w.far=vt,(O!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,q=k.far),k.layers.mask=Z.layers.mask|6,w.layers.mask=k.layers.mask&3,_.layers.mask=k.layers.mask&5;const Ft=Z.parent,Pt=k.cameras;V(k,Ft);for(let te=0;te<Pt.length;te++)V(Pt[te],Ft);Pt.length===2?ot(k,w,_):k.projectionMatrix.copy(w.projectionMatrix),nt(Z,k,Ft)};function nt(Z,Q,vt){vt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Uc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let Tt=null;function Wt(Z,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ft=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Ft=!0);for(let P=0;P<vt.length;P++){const pe=vt[P];let Gt=null;if(d!==null)Gt=d.getViewport(pe);else{const St=u.getViewSubImage(f,pe);Gt=St.viewport,P===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let kt=C[P];kt===void 0&&(kt=new vn,kt.layers.enable(P),kt.viewport=new Se,C[P]=kt),kt.matrix.fromArray(pe.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(pe.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),P===0&&(k.matrix.copy(kt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ft===!0&&k.cameras.push(kt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const P=u.getDepthInformation(vt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<vt.length;P++){const pe=vt[P].camera;if(pe){let Gt=p[pe];Gt||(Gt=new ju,p[pe]=Gt);const kt=u.getCameraImage(pe);Gt.sourceTexture=kt}}}}for(let vt=0;vt<T.length;vt++){const Ft=A[vt],Pt=T[vt];Ft!==null&&Pt!==void 0&&Pt.update(Ft,Q,l||o)}Tt&&Tt(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const $t=new cf;$t.setAnimationLoop(Wt),this.setAnimationLoop=function(Z){Tt=Z},this.dispose=function(){}}}const yi=new bn,D_=new he;function I_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,v=S.envMapRotation;y&&(m.envMap.value=y,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(yi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function l(S,y){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(S,T);const A=t.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){const y=u();S.__bindingPointIndex=y;const v=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],v=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=v.length;A<R;A++){const U=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,_=U.length;w<_;w++){const C=U[w];if(d(C,A,w,T)===!0){const k=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let W=0;W<O.length;W++){const X=O[W],j=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,k+q,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,v,T){const A=S.value,R=y+"_"+v;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const U=T[R];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return T[R]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(S){const y=S.uniforms;let v=0;const T=16;for(let R=0,U=y.length;R<U;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,C=w.length;_<C;_++){const k=w[_],O=Array.isArray(k.value)?k.value:[k.value];for(let q=0,W=O.length;q<W;q++){const X=O[q],j=x(X),I=v%T,tt=I%j.boundary,ot=I+tt;v+=tt,ot!==0&&T-ot<j.storage&&(v+=T-ot),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=j.storage}}}const A=v%T;return A>0&&(v+=T-A),S.__size=v,S.__cache={},this}function x(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class N_{constructor(t={}){const{canvas:e=N0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=on;let A=0,R=0,U=null,w=-1,_=null;const C=new Se,k=new Se;let O=null;const q=new ne(0);let W=0,X=e.width,j=e.height,I=1,tt=null,ot=null;const V=new Se(0,0,X,j),nt=new Se(0,0,X,j);let Tt=!1;const Wt=new rl;let $t=!1,Z=!1;const Q=new he,vt=new L,Ft=new Se,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Fe(){return U===null?I:1}let P=n;function pe(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){const N="webgl2";if(P=pe(N,b),P===null)throw pe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Gt,kt,St,me,bt,qt,Le,be,E,M,F,Y,J,G,Ct,ct,Et,At,st,dt,It,Rt,ut,Xt;function D(){Gt=new Yg(P),Gt.init(),Rt=new R_(P,Gt),kt=new Og(P,Gt,t,Rt),St=new T_(P,Gt),kt.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),me=new jg(P),bt=new d_,qt=new A_(P,Gt,St,bt,kt,Rt,me),Le=new Hg(v),be=new Xg(v),E=new em(P),ut=new zg(P,E),M=new qg(P,E,me,ut),F=new Kg(P,M,E,me),st=new $g(P,kt,qt),ct=new Bg(bt),Y=new f_(v,Le,be,Gt,kt,ut,ct),J=new I_(v,bt),G=new m_,Ct=new y_(Gt),At=new Ng(v,Le,be,St,F,d,c),Et=new w_(v,F,kt),Xt=new k_(P,me,kt,St),dt=new Fg(P,Gt,me),It=new Zg(P,Gt,me),me.programs=Y.programs,v.capabilities=kt,v.extensions=Gt,v.properties=bt,v.renderLists=G,v.shadowMap=Et,v.state=St,v.info=me}D();const rt=new U_(v,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=Gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(b){b!==void 0&&(I=b,this.setSize(X,j,!1))},this.getSize=function(b){return b.set(X,j)},this.setSize=function(b,N,B=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,j=N,e.width=Math.floor(b*I),e.height=Math.floor(N*I),B===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(X*I,j*I).floor()},this.setDrawingBufferSize=function(b,N,B){X=b,j=N,I=B,e.width=Math.floor(b*B),e.height=Math.floor(N*B),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(V)},this.setViewport=function(b,N,B,H){b.isVector4?V.set(b.x,b.y,b.z,b.w):V.set(b,N,B,H),St.viewport(C.copy(V).multiplyScalar(I).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,N,B,H){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,N,B,H),St.scissor(k.copy(nt).multiplyScalar(I).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){St.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){tt=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,B=!0){let H=0;if(b){let z=!1;if(U!==null){const it=U.texture.format;z=it===il||it===nl||it===el}if(z){const it=U.texture.type,ft=it===In||it===Hi||it===hr||it===ur||it===Jc||it===Qc,Mt=At.getClearColor(),mt=At.getClearAlpha(),Dt=Mt.r,Nt=Mt.g,Lt=Mt.b;ft?(g[0]=Dt,g[1]=Nt,g[2]=Lt,g[3]=mt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Dt,x[1]=Nt,x[2]=Lt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),B&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),At.dispose(),G.dispose(),Ct.dispose(),bt.dispose(),Le.dispose(),be.dispose(),F.dispose(),ut.dispose(),Xt.dispose(),Y.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Tn),rt.removeEventListener("sessionend",El),pi.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=me.autoReset,N=Et.enabled,B=Et.autoUpdate,H=Et.needsUpdate,z=Et.type;D(),me.autoReset=b,Et.enabled=N,Et.autoUpdate=B,Et.needsUpdate=H,Et.type=z}function et(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){const N=b.target;N.removeEventListener("dispose",$),yt(N)}function yt(b){Vt(b),bt.remove(b)}function Vt(b){const N=bt.get(b).programs;N!==void 0&&(N.forEach(function(B){Y.releaseProgram(B)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,B,H,z,it){N===null&&(N=Pt);const ft=z.isMesh&&z.matrixWorld.determinant()<0,Mt=Of(b,N,B,H,z);St.setMaterial(H,ft);let mt=B.index,Dt=1;if(H.wireframe===!0){if(mt=M.getWireframeAttribute(B),mt===void 0)return;Dt=2}const Nt=B.drawRange,Lt=B.attributes.position;let Jt=Nt.start*Dt,ce=(Nt.start+Nt.count)*Dt;it!==null&&(Jt=Math.max(Jt,it.start*Dt),ce=Math.min(ce,(it.start+it.count)*Dt)),mt!==null?(Jt=Math.max(Jt,0),ce=Math.min(ce,mt.count)):Lt!=null&&(Jt=Math.max(Jt,0),ce=Math.min(ce,Lt.count));const ve=ce-Jt;if(ve<0||ve===1/0)return;ut.setup(z,H,Mt,B,mt);let de,ue=dt;if(mt!==null&&(de=E.get(mt),ue=It,ue.setIndex(de)),z.isMesh)H.wireframe===!0?(St.setLineWidth(H.wireframeLinewidth*Fe()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if(z.isLine){let Ut=H.linewidth;Ut===void 0&&(Ut=1),St.setLineWidth(Ut*Fe()),z.isLineSegments?ue.setMode(P.LINES):z.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else z.isPoints?ue.setMode(P.POINTS):z.isSprite&&ue.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,ge=z._multiDrawCounts,ie=z._multiDrawCount,tn=mt?E.get(mt).bytesPerElement:1,$i=bt.get(H).currentProgram.getUniforms();for(let en=0;en<ie;en++)$i.setValue(P,"_gl_DrawID",en),ue.render(Ut[en]/tn,ge[en])}else if(z.isInstancedMesh)ue.renderInstances(Jt,ve,z.count);else if(B.isInstancedBufferGeometry){const Ut=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ge=Math.min(B.instanceCount,Ut);ue.renderInstances(Jt,ve,ge)}else ue.render(Jt,ve)};function fe(b,N,B){b.transparent===!0&&b.side===dn&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,Cr(b,N,B),b.side=fi,b.needsUpdate=!0,Cr(b,N,B),b.side=dn):Cr(b,N,B)}this.compile=function(b,N,B=null){B===null&&(B=b),p=Ct.get(B),p.init(N),y.push(p),B.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==B&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const H=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const Mt=it[ft];fe(Mt,B,z),H.add(Mt)}else fe(it,B,z),H.add(it)}),p=y.pop(),H},this.compileAsync=function(b,N,B=null){const H=this.compile(b,N,B);return new Promise(z=>{function it(){if(H.forEach(function(ft){bt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){z(b);return}setTimeout(it,10)}Gt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let re=null;function Nn(b){re&&re(b)}function Tn(){pi.stop()}function El(){pi.start()}const pi=new cf;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){re=b,rt.setAnimationLoop(b),b===null?pi.stop():pi.start()},rt.addEventListener("sessionstart",Tn),rt.addEventListener("sessionend",El),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,U),p=Ct.get(b,y.length),p.init(N),y.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Wt.setFromProjectionMatrix(Q,Ln,N.reversedDepth),Z=this.localClippingEnabled,$t=ct.init(this.clippingPlanes,Z),m=G.get(b,S.length),m.init(),S.push(m),rt.enabled===!0&&rt.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&Wo(it,N,-1/0,v.sortObjects)}Wo(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,ot),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&At.addToRenderList(m,b),this.info.render.frame++,$t===!0&&ct.beginShadows();const B=p.state.shadowsArray;Et.render(B,b,N),$t===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const it=N.cameras;if(z.length>0)for(let ft=0,Mt=it.length;ft<Mt;ft++){const mt=it[ft];Al(H,z,b,mt)}te&&At.render(b);for(let ft=0,Mt=it.length;ft<Mt;ft++){const mt=it[ft];Tl(m,b,mt,mt.viewport)}}else z.length>0&&Al(H,z,b,N),te&&At.render(b),Tl(m,b,N);U!==null&&R===0&&(qt.updateMultisampleRenderTarget(U),qt.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(v,b,N),ut.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],$t===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Wo(b,N,B,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Wt.intersectsSprite(b)){H&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);const ft=F.update(b),Mt=b.material;Mt.visible&&m.push(b,ft,Mt,B,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Wt.intersectsObject(b))){const ft=F.update(b),Mt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(Mt)){const mt=ft.groups;for(let Dt=0,Nt=mt.length;Dt<Nt;Dt++){const Lt=mt[Dt],Jt=Mt[Lt.materialIndex];Jt&&Jt.visible&&m.push(b,ft,Jt,B,Ft.z,Lt)}}else Mt.visible&&m.push(b,ft,Mt,B,Ft.z,null)}}const it=b.children;for(let ft=0,Mt=it.length;ft<Mt;ft++)Wo(it[ft],N,B,H)}function Tl(b,N,B,H){const z=b.opaque,it=b.transmissive,ft=b.transparent;p.setupLightsView(B),$t===!0&&ct.setGlobalState(v.clippingPlanes,B),H&&St.viewport(C.copy(H)),z.length>0&&Rr(z,N,B),it.length>0&&Rr(it,N,B),ft.length>0&&Rr(ft,N,B),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Al(b,N,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Vi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Sr:In,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=p.state.transmissionRenderTarget[H.id],ft=H.viewport||C;it.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);const Mt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Dt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(q),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),te&&At.render(B);const Nt=v.toneMapping;v.toneMapping=li;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),$t===!0&&ct.setGlobalState(v.clippingPlanes,H),Rr(b,B,H),qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ce=0,ve=N.length;ce<ve;ce++){const de=N[ce],ue=de.object,Ut=de.geometry,ge=de.material,ie=de.group;if(ge.side===dn&&ue.layers.test(H.layers)){const tn=ge.side;ge.side=Ke,ge.needsUpdate=!0,Rl(ue,B,H,Ut,ge,ie),ge.side=tn,ge.needsUpdate=!0,Jt=!0}}Jt===!0&&(qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it))}v.setRenderTarget(Mt,mt,Dt),v.setClearColor(q,W),Lt!==void 0&&(H.viewport=Lt),v.toneMapping=Nt}function Rr(b,N,B){const H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,it=b.length;z<it;z++){const ft=b[z],Mt=ft.object,mt=ft.geometry,Dt=ft.group;let Nt=ft.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),Mt.layers.test(B.layers)&&Rl(Mt,N,B,mt,Nt,Dt)}}function Rl(b,N,B,H,z,it){b.onBeforeRender(v,N,B,H,z,it),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(v,N,B,H,b,it),z.transparent===!0&&z.side===dn&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,v.renderBufferDirect(B,N,H,z,b,it),z.side=fi,z.needsUpdate=!0,v.renderBufferDirect(B,N,H,z,b,it),z.side=dn):v.renderBufferDirect(B,N,H,z,b,it),b.onAfterRender(v,N,B,H,z,it)}function Cr(b,N,B){N.isScene!==!0&&(N=Pt);const H=bt.get(b),z=p.state.lights,it=p.state.shadowsArray,ft=z.state.version,Mt=Y.getParameters(b,z.state,it,N,B),mt=Y.getProgramCacheKey(Mt);let Dt=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?be:Le).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Dt===void 0&&(b.addEventListener("dispose",$),Dt=new Map,H.programs=Dt);let Nt=Dt.get(mt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ft)return Pl(b,Mt),Nt}else Mt.uniforms=Y.getUniforms(b),b.onBeforeCompile(Mt,v),Nt=Y.acquireProgram(Mt,mt),Dt.set(mt,Nt),H.uniforms=Mt.uniforms;const Lt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),Pl(b,Mt),H.needsLights=Hf(b),H.lightsStateVersion=ft,H.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function Cl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=yo.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Pl(b,N){const B=bt.get(b);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Of(b,N,B,H,z){N.isScene!==!0&&(N=Pt),qt.resetTextureUnits();const it=N.fog,ft=H.isMeshStandardMaterial?N.environment:null,Mt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Cs,mt=(H.isMeshStandardMaterial?be:Le).get(H.envMap||ft),Dt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Nt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!B.morphAttributes.position,Jt=!!B.morphAttributes.normal,ce=!!B.morphAttributes.color;let ve=li;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ve=v.toneMapping);const de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ue=de!==void 0?de.length:0,Ut=bt.get(H),ge=p.state.lights;if($t===!0&&(Z===!0||b!==_)){const Ge=b===_&&H.id===w;ct.setState(H,b,Ge)}let ie=!1;H.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ge.state.version||Ut.outputColorSpace!==Mt||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==mt||H.fog===!0&&Ut.fog!==it||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Dt||Ut.vertexTangents!==Nt||Ut.morphTargets!==Lt||Ut.morphNormals!==Jt||Ut.morphColors!==ce||Ut.toneMapping!==ve||Ut.morphTargetsCount!==ue)&&(ie=!0):(ie=!0,Ut.__version=H.version);let tn=Ut.currentProgram;ie===!0&&(tn=Cr(H,N,z));let $i=!1,en=!1,Os=!1;const xe=tn.getUniforms(),ln=Ut.uniforms;if(St.useProgram(tn.program)&&($i=!0,en=!0,Os=!0),H.id!==w&&(w=H.id,en=!0),$i||_!==b){St.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xe.setValue(P,"projectionMatrix",b.projectionMatrix),xe.setValue(P,"viewMatrix",b.matrixWorldInverse);const Ye=xe.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,vt.setFromMatrixPosition(b.matrixWorld)),kt.logarithmicDepthBuffer&&xe.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,en=!0,Os=!0)}if(z.isSkinnedMesh){xe.setOptional(P,z,"bindMatrix"),xe.setOptional(P,z,"bindMatrixInverse");const Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),xe.setValue(P,"boneTexture",Ge.boneTexture,qt))}z.isBatchedMesh&&(xe.setOptional(P,z,"batchingTexture"),xe.setValue(P,"batchingTexture",z._matricesTexture,qt),xe.setOptional(P,z,"batchingIdTexture"),xe.setValue(P,"batchingIdTexture",z._indirectTexture,qt),xe.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&xe.setValue(P,"batchingColorTexture",z._colorsTexture,qt));const hn=B.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&st.update(z,B,tn),(en||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,xe.setValue(P,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=mt,ln.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(ln.envMapIntensity.value=N.environmentIntensity),en&&(xe.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Bf(ln,Os),it&&H.fog===!0&&J.refreshFogUniforms(ln,it),J.refreshMaterialUniforms(ln,H,I,j,p.state.transmissionRenderTarget[b.id]),yo.upload(P,Cl(Ut),ln,qt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yo.upload(P,Cl(Ut),ln,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(P,"center",z.center),xe.setValue(P,"modelViewMatrix",z.modelViewMatrix),xe.setValue(P,"normalMatrix",z.normalMatrix),xe.setValue(P,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ge=H.uniformsGroups;for(let Ye=0,Xo=Ge.length;Ye<Xo;Ye++){const mi=Ge[Ye];Xt.update(mi,tn),Xt.bind(mi,tn)}}return tn}function Bf(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Hf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,N,B){const H=bt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),bt.get(b.texture).__webglTexture=N,bt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const B=bt.get(b);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0};const Vf=P.createFramebuffer();this.setRenderTarget=function(b,N=0,B=0){U=b,A=N,R=B;let H=!0,z=null,it=!1,ft=!1;if(b){const mt=bt.get(b);if(mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(b);else if(mt.__hasExternalTextures)qt.rebindTextures(b,bt.get(b.texture).__webglTexture,bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Lt=b.depthTexture;if(mt.__boundDepthTexture!==Lt){if(Lt!==null&&bt.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(b)}}const Dt=b.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);const Nt=bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?z=Nt[N][B]:z=Nt[N],it=!0):b.samples>0&&qt.useMultisampledRTT(b)===!1?z=bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[B]:z=Nt,C.copy(b.viewport),k.copy(b.scissor),O=b.scissorTest}else C.copy(V).multiplyScalar(I).floor(),k.copy(nt).multiplyScalar(I).floor(),O=Tt;if(B!==0&&(z=Vf),St.bindFramebuffer(P.FRAMEBUFFER,z)&&H&&St.drawBuffers(b,z),St.viewport(C),St.scissor(k),St.setScissorTest(O),it){const mt=bt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,B)}else if(ft){const mt=N;for(let Dt=0;Dt<b.textures.length;Dt++){const Nt=bt.get(b.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Nt.__webglTexture,B,mt)}}else if(b!==null&&B!==0){const mt=bt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(b,N,B,H,z,it,ft,Mt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){St.bindFramebuffer(P.FRAMEBUFFER,mt);try{const Dt=b.textures[Mt],Nt=Dt.format,Lt=Dt.type;if(!kt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&B>=0&&B<=b.height-z&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(N,B,H,z,Rt.convert(Nt),Rt.convert(Lt),it))}finally{const Dt=U!==null?bt.get(U).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,N,B,H,z,it,ft,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(N>=0&&N<=b.width-H&&B>=0&&B<=b.height-z){St.bindFramebuffer(P.FRAMEBUFFER,mt);const Dt=b.textures[Mt],Nt=Dt.format,Lt=Dt.type;if(!kt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(N,B,H,z,Rt.convert(Nt),Rt.convert(Lt),0);const ce=U!==null?bt.get(U).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,ce);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await z0(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Jt),P.deleteSync(ve),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,B=0){const H=Math.pow(2,-B),z=Math.floor(b.image.width*H),it=Math.floor(b.image.height*H),ft=N!==null?N.x:0,Mt=N!==null?N.y:0;qt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,ft,Mt,z,it),St.unbindTexture()};const Gf=P.createFramebuffer(),Wf=P.createFramebuffer();this.copyTextureToTexture=function(b,N,B=null,H=null,z=0,it=null){it===null&&(z!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let ft,Mt,mt,Dt,Nt,Lt,Jt,ce,ve;const de=b.isCompressedTexture?b.mipmaps[it]:b.image;if(B!==null)ft=B.max.x-B.min.x,Mt=B.max.y-B.min.y,mt=B.isBox3?B.max.z-B.min.z:1,Dt=B.min.x,Nt=B.min.y,Lt=B.isBox3?B.min.z:0;else{const hn=Math.pow(2,-z);ft=Math.floor(de.width*hn),Mt=Math.floor(de.height*hn),b.isDataArrayTexture?mt=de.depth:b.isData3DTexture?mt=Math.floor(de.depth*hn):mt=1,Dt=0,Nt=0,Lt=0}H!==null?(Jt=H.x,ce=H.y,ve=H.z):(Jt=0,ce=0,ve=0);const ue=Rt.convert(N.format),Ut=Rt.convert(N.type);let ge;N.isData3DTexture?(qt.setTexture3D(N,0),ge=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),ge=P.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const ie=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$i=P.getParameter(P.UNPACK_SKIP_PIXELS),en=P.getParameter(P.UNPACK_SKIP_ROWS),Os=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,de.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Lt);const xe=b.isDataArrayTexture||b.isData3DTexture,ln=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const hn=bt.get(b),Ge=bt.get(N),Ye=bt.get(hn.__renderTarget),Xo=bt.get(Ge.__renderTarget);St.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,Xo.__webglFramebuffer);for(let mi=0;mi<mt;mi++)xe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(b).__webglTexture,z,Lt+mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,it,ve+mi)),P.blitFramebuffer(Dt,Nt,ft,Mt,Jt,ce,ft,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);St.bindFramebuffer(P.READ_FRAMEBUFFER,null),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||bt.has(b)){const hn=bt.get(b),Ge=bt.get(N);St.bindFramebuffer(P.READ_FRAMEBUFFER,Gf),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wf);for(let Ye=0;Ye<mt;Ye++)xe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,z,Lt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,z),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,it,ve+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,it),z!==0?P.blitFramebuffer(Dt,Nt,ft,Mt,Jt,ce,ft,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(ge,it,Jt,ce,ve+Ye,Dt,Nt,ft,Mt):P.copyTexSubImage2D(ge,it,Jt,ce,Dt,Nt,ft,Mt);St.bindFramebuffer(P.READ_FRAMEBUFFER,null),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(ge,it,Jt,ce,ve,ft,Mt,mt,ue,Ut,de.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,it,Jt,ce,ve,ft,Mt,mt,ue,de.data):P.texSubImage3D(ge,it,Jt,ce,ve,ft,Mt,mt,ue,Ut,de):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Jt,ce,ft,Mt,ue,Ut,de.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Jt,ce,de.width,de.height,ue,de.data):P.texSubImage2D(P.TEXTURE_2D,it,Jt,ce,ft,Mt,ue,Ut,de);P.pixelStorei(P.UNPACK_ROW_LENGTH,ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$i),P.pixelStorei(P.UNPACK_SKIP_ROWS,en),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Os),it===0&&N.generateMipmaps&&P.generateMipmap(ge),St.unbindTexture()},this.initRenderTarget=function(b){bt.get(b).__webglFramebuffer===void 0&&qt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qt.setTextureCube(b,0):b.isData3DTexture?qt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qt.setTexture2DArray(b,0):qt.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const qs=new L;function fn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qs.copy(t),qs[n]=0,qs.normalize();const l=.5*o/(o+a),h=1-qs.angleTo(i)/c;return Math.sign(qs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class xl extends ji{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[S+0]=fn(x,l,"z","y",r,n),d[S+1]=1-fn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[S+0]=1-fn(x,l,"z","y",r,n),d[S+1]=1-fn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[S+0]=1-fn(x,l,"x","z",r,t),d[S+1]=fn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-fn(x,l,"x","z",r,t),d[S+1]=1-fn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-fn(x,l,"x","y",r,t),d[S+1]=1-fn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[S+0]=fn(x,l,"x","y",r,t),d[S+1]=1-fn(x,l,"y","x",r,e);break}}static fromJSON(t){return new xl(t.width,t.height,t.depth,t.segments,t.radius)}}function df(i=!1){const t=document.createElement("canvas");t.width=t.height=i?768:384;const e=t.getContext("2d"),n=cn(i?2478:1823),s=t.width;e.fillStyle="#808080",e.fillRect(0,0,s,s);function r(a,c,l,h,u,f,d){const g=[[-.5,.22],[-.47,-.14],[-.48,-.33],[-.34,-.29],[-.3,-.48],[.14,-.41],[.48,-.19],[.36,-.04],[.54,.09],[.29,.31],[.07,.27],[-.19,.5],[-.44,.43],[-.38,.27]];e.fillStyle=f?"#fafafa":"#080808",e.globalAlpha=d;for(let x=a<l?-1:0;x<=(a+l>s?1:0);x++)for(let m=c<l?-1:0;m<=(c+l>s?1:0);m++){e.save(),e.translate(a-x*s,c-m*s),e.rotate(u),e.scale(l,h),e.beginPath();for(const[p,S]of g)e.lineTo(p,S);e.closePath(),e.fill(),e.globalAlpha=d*.47,e.fillRect(-.29,-.51,.62,.047),e.fillRect(-.48,.39,.65,.057),e.restore()}}for(let a=0;a<(i?920:460);a++){const c=s*(a<80?.13+.31*n():.022+.15*n()),l=n()*s,h=n()*s,u=i?-.26+.27*Math.sin(9*h/s)+n()*.15:-.12+.47*Math.sin(8*h/s)+.21*n();r(l,h,c,c*(.064+n()*(a<80?.6:.217)),u,n()>.47,.065+n()*.255)}for(let a=0;a<(i?4900:730);a++){const c=1+s*(i?.008:.029)*n();r(s*n(),s*n(),c,.7+n()*.8,i?-.36:-.05,n()>.45,.09+n()*.28)}const o=new ol(t);return o.wrapS=o.wrapT=lr,o.anisotropy=2,o}const z_=df();function _l(i,t=!1){const e=new of({flatShading:!0,vertexColors:t,map:z_});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      float pigment=texture2D(map,vMapUv).r-.502;
      diffuseColor.rgb*=1.0+vec3(1.0,.94,.79)*pigment*${i.toFixed(3)};
    `)},e.customProgramCacheKey=()=>"gouache-"+i,e}function jh(i,t=!1){const e=[],n=[],s=[],r=[],o=[[-1,0,.5],[-.89,.56,.85],[-.62,.868,1.02],[-.3,.985,1.17],[-.047,1,1.09],[0,t?.929:1,t?.3:1.09],[.047,1,1.03],[.3,.988,1.05],[.62,.855,1.24],[.89,.56,1.04],[1,0,.61],[.73,-.44,.49],[0,-.59,.46],[-.73,-.44,.46]],a=o.length;for(let h=0;h<i.length;h++){const[u,f,d,g,x]=i[h];for(let m=0;m<a;m++){const[p,S,y]=o[m],v=e.length/3;e.push(p*f,g+S*d,u),n.push(.5+u*.48,S<0?.96:.5+.486*p);const T=y*x;if(s.push(T*1.023,T,T*.978),h){const A=(m+1)%a+h*a;r.push(v-a,v,A,A,A-a,v-a)}}}const c=(i.length-1)*a;for(let h=1;h<a-1;h++)r.push(0,h,h+1,c,c+h+1,c+h);const l=new ke;return l.setAttribute("position",new jt(e,3)),l.setAttribute("color",new jt(s,3)),l.setAttribute("uv",new jt(n,2)),l.setIndex(r),l}function F_(){const i=[[0,.236,.013,.57],[.114,.26,.004,.7],[.174,.307,-.016,.75],[.199,.361,-.009,.84],[.21,.399,.005,1.02],[.172,.42,.004,.8],[.18,.46,.025,1.28],[.132,.452,.012,.83],[.121,.499,.044,1.34],[.077,.48,.02,.79],[.055,.557,.093,1.66],[0,.497,.022,.72]],t=[...i,...i.slice(1,-1).reverse().map(([h,...u])=>[-h,...u])],e=t.length,n=[],s=[],r=[],o=[];function a(h,u,f,d){n.push(h,u,f),s.push(.5+h*2.1,(f-.2)*2.5),r.push(d*.98,d,d*1.047)}a(0,.107,.344,1.12);for(const[h,u,f,d]of[[.48,.087,0,1.32],[.74,.048,.06,1.04],[.92,.019,.54,1.15],[1,0,1,1.44],[.94,-.026,.86,.45]]){const g=n.length/3;for(const[x,[m,p,S,y]]of t.entries()){const v=x*Math.PI*2/e,T=h<.75?0:h<.93?.64:1,A=.214*Math.sin(v),R=.373-.139*Math.cos(v);a((A+(m-A)*T)*h,u+S*f+Math.cos(v)*.023*(1-T),.344+(R+(p-R)*T-.344)*h,d*(1+(y-1)*T));const U=g+x,w=g+(x+1)%e;g===1?o.push(0,w,U):o.push(U-e,w-e,w,U-e,w,U)}}const c=n.length/3;a(0,-.055,.33,.38);for(let h=0;h<e;h++)o.push(c,c-e+h,c-e+(h+1)%e);const l=new ke;return l.setAttribute("position",new jt(n,3)),l.setAttribute("color",new jt(r,3)),l.setAttribute("uv",new jt(s,2)),l.setIndex(o),l}function $h(i,t){const e=new bs(i,t,1,6),n=[],s=e.attributes.position;for(let r=0;r<s.count;r++){const o=.78+.38*(s.getY(r)+.5)+.18*s.getX(r);n.push(o,o*.986,o*.946)}return e.setAttribute("color",new jt(n,3)),e}const pt=Math.PI;function Kh(i,t,e){const n=new Fo(1,e),s=n.attributes.position,r=[],o=cn(i);for(let a=0;a<s.count;a+=3){const c=(e?.81:.84)+(e?.3:.25)*o(),l=(o()-.5)*.135;for(let h=a;h<a+3;h++){const u=new L().fromBufferAttribute(s,h),f=1+t*Math.cos(u.z*11-u.y*7)*Math.sin(u.x*9+u.z*7);s.setXYZ(h,u.x*f,u.y*f,u.z*f);const d=c*(1+.053*u.y+.093*u.x-.018*u.z);r.push(d*(1+l*.59),d,d*(1-l))}}return n.setAttribute("color",new jt(r,3)),n.computeVertexNormals(),n}function Zs(i,t=8){const e=[],n=[];for(const[c,l,h,u]of i){const f=e.length/3;for(let d=0;d<t;d++){const g=(d+.5)*pt*2/t;if(e.push(l*Math.cos(g),u+h*Math.sin(g),c),f){const x=f+d,m=f+(d+1)%t;n.push(x-t,m-t,m,x-t,m,x)}}}const s=e.length/3-t;for(let c=1;c<t-1;c++)n.push(0,c+1,c,s,s+c,s+c+1);const r=new ke;r.setAttribute("position",new jt(e,3));const o=[];for(let c=0;c<e.length/3;c++)o.push(.5+e[c*3+2]*.48,c%t/t);r.setAttribute("uv",new jt(o,2)),r.setIndex(n);const a=r.toNonIndexed();return a.computeVertexNormals(),a}function O_(){const i=new tf;for(let t=0;t<16;t++){const e=pt*t/8,n=t%2?.294:[1,.71,.9,.76,1,.72,.97,.64][t/2];t===0?i.moveTo(n,0):i.lineTo(n*Math.cos(e),n*Math.sin(e))}return i.closePath(),new fl(i)}const pf={glint:O_(),tegmen:jh([[-1,.35,.37,-.14,.56],[-.89,.53,.7,-.044,.81],[-.58,.832,.933,.03,.95],[-.13,.979,1,.02,1.07],[.52,1,.972,0,1],[.89,.894,.856,-.01,.92],[1,.83,.78,-.031,.56]],!0),mantle:jh([[-1,.842,.853,0,.74],[-.632,1,.998,.023,1.13],[.087,.984,.971,0,1],[.779,.77,.85,-.086,.83],[1,.63,.61,-.143,.65]]),shovel:F_(),femur:$h(.684,1),shin:$h(1,.512),ball:Kh(731,.047,2),rock:Kh(989,.212,0),gem:new al(1),shell:Zs([[-1,.74,.75,.03],[-.67,.98,.97,.043],[.31,1,1,0],[.78,.86,.82,-.036],[1,.55,.52,-.086]],10),neck:Zs([[-1,.69,.56,-.1],[-.58,.9,.84,-.01],[.34,1,1,.01],[1,.94,.85,0]],9),horn:Zs([[-1,.024,.024,1.41],[-.95,.134,.11,.92],[-.87,.214,.206,.48],[-.7,.267,.266,.06],[-.46,.344,.286,-.216],[0,.44,.36,-.32],[.52,.51,.46,-.16],[1,.56,.57,.03]],7),pine:Zs([[-1,.006,.006,0],[-.65,.34,.34,0],[.54,1,1,0],[1,.746,.746,0]],6),leaf:new hl(1),round:new dl(1,8,5),bead:new Fo(1),block:new ji,soft:new xl(1,1,1,1,.121),rod:new bs(1,1,1,7),cone:new bs(.012,1,1,6),hoop:new pl(.913,.087,5,12),hive:new bs(.896,1,1,13),straw:Zs([[-1,.5,.77,0],[-.53,1,1,.32],[.78,.85,.87,.09],[1,.75,.73,-.18]],5),danger:new sr(1,32).rotateX(-pt/2),path:new Wi(2,1).rotateX(-pt/2),fan:new sr(1,32,-pt/2-55*pt/180,110*pt/180).rotateX(-pt/2),slash:new sr(1,18,-pt/2-35*pt/180,70*pt/180).rotateX(-pt/2),gleam:new ul(.956,1,36).rotateX(-pt/2),shade:new Wi(2,2).rotateX(-pt/2)},B_=_l(.59),Jh=_l(.82,!0),js=_l(.91,!0),Co=document.createElement("canvas");Co.width=Co.height=64;const vl=Co.getContext("2d"),Bo=vl.createRadialGradient(32,32,0,32,32,32);Bo.addColorStop(0,"rgba(53,30,18,.58)");Bo.addColorStop(.6,"rgba(53,35,18,.22)");Bo.addColorStop(1,"rgba(40,39,21,0)");vl.fillStyle=Bo;vl.fillRect(0,0,64,64);const H_=new Zi({map:new ol(Co),transparent:!0,depthWrite:!1}),io=new Zi({transparent:!0,opacity:.46,depthWrite:!1,side:dn}),V_=new Zi({transparent:!0,opacity:.79,depthWrite:!1}),G_={shade:H_,glint:new Zi({side:dn}),tegmen:js,mantle:js,shovel:js,femur:js,shin:js,ball:Jh,rock:Jh,danger:io,path:io,fan:io,slash:io,gleam:V_},Qh=new bn,so=new L,ro=new L,oo=new Qe,tu=new ne,eu=new L(0,1,0),ds=new L,ao=new he;class W_{group=new Js;batches=new Map;stack=[new he];level=0;reset(){this.level=0;for(const t of this.batches.values())t.count=0}flush(){for(const t of this.batches.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}push(t=0,e=0,n=0,s=0,r=1,o=0,a=0,c){const l=this.stack[this.level++];(this.stack[this.level]??=new he).compose(so.set(t,e,n),c??oo.setFromEuler(Qh.set(o,s,a,"YXZ")),ro.setScalar(r)).premultiply(l)}pop(){this.level--}draw(t,e){let n=this.batches.get(t);if(!n||n.count===n.instanceMatrix.count){const s=n?n.count*2:128,r=new up(pf[t],G_[t]??B_,s);r.count=n?.count??0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=t!=="glint"&&!r.material.transparent,n&&(r.instanceMatrix.array.set(n.instanceMatrix.array),r.setColorAt(0,tu),r.instanceColor.array.set(n.instanceColor.array),this.group.remove(n),n.dispose()),this.batches.set(t,r),this.group.add(r),n=r}n.setMatrixAt(n.count,ao.premultiply(this.stack[this.level])),n.setColorAt(n.count++,tu.setHex(e))}part(t,e,n,s,r,o,a=o,c=o,l=0,h=0,u=0){ao.compose(so.set(n,s,r),oo.setFromEuler(Qh.set(l,h,u,"YXZ")),ro.set(o,a,c)),this.draw(t,e)}orb(t,e,n,s,r,o=r,a=r,c=0,l=0,h=0){this.part("round",t,e,n,s,r,o,a,c,l,h)}board(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}line(t,e,n,s,r,o,a,c,l=!1){ds.set(r-e,o-n,a-s);const h=ds.length();ao.compose(so.set((r+e)*.5,(o+n)*.5,(a+s)*.5),oo.setFromUnitVectors(eu,ds.normalize()),ro.set(c,h||.001,c)),this.draw(l?"cone":"rod",t)}bone(t,e,n,s,r,o=1){ds.subVectors(s,n);const a=ds.length();ao.compose(so.lerpVectors(n,s,.5),oo.setFromUnitVectors(eu,ds.normalize()),ro.set(r,a+.015,r*o)),this.draw(t,e)}shadow(t,e,n,s=n){this.part("shade",16777215,t,.009,e,n,1,s)}}const nu=pf.ball.getAttribute("position"),co=Array.from({length:nu.count},(i,t)=>new L().fromBufferAttribute(nu,t)),iu=new Bu,su=new L;function Ho(i){iu.direction.copy(i);for(let t=0;t<co.length;t+=3)if(iu.intersectTriangle(co[t],co[t+1],co[t+2],!1,su))return su.length();return 1}const Xe=.78,_r=.61,X_=2*Math.PI,mf=.735;function Vo(i){const t=Math.max(0,i-mf*Xe);return Math.sqrt(i*i-t*t)+Xe*.572}function Y_(i,t,e,n,s=i){const r=i/Xe,o=(t/(Xe*_r)+(e===1?.5:0)+.082)%1,a=.57,c=Math.max(0,(o-a)/(1-a)),l=o<a?o/a:1-c*c*(3-2*c)+(1-a)/a*c*(1-c)*(1-2*c),h=Math.sin(c*Math.PI)**2*n,u=Math.min(.28,.51*r),d=Math.asin((Math.min(mf,r*.955)-r)/Math.sqrt(r*r-u*u))+(l-.5)*_r*a/r*n+e*(1-n)*.095,g=Math.sqrt(r*r-u*u);return{x:e*(u+.115*h),y:s/Xe+g*Math.sin(d),z:-Vo(i)/Xe+g*Math.cos(d)+.145*h,planted:c===0||n===0}}function q_(i,t,e,n){const s=(i/(Xe*_r)+(t===1?.5:0)+(e?.5:0)+.08)%1,r=.62,o=Math.max(0,(s-r)/(1-r)),a=Math.sin(Math.PI*o)**2*n,c=(s-r/2-o*o*(3-2*o))*_r;return{x:t*((e?.358:.435)+a*.038),y:.019+a*(e?.109:.078),z:(e?.445:.035)+c*n+t*.039*(1-n),planted:o===0||n===0}}const Z_=i=>X_*i/(Xe*_r),Po=[-1,1],Me=new L,Te=new L,De=new L,Us=new L,qn=new L,ps=new L,lo=new L,Gn=new L,j_=new L,$_=new L(0,1,0),gf=new Qe,zi=3155236,Pa=8021075,K_=12204325;function xf(i,t,e,n,s){ps.subVectors(Te,Us);const r=Math.max(.001,ps.length());ps.multiplyScalar(1/r);const o=(r*r+i*i-t*t)/(2*r);lo.set(e,n,s),lo.addScaledVector(ps,-lo.dot(ps)).normalize(),Me.copy(Us).addScaledVector(ps,o).addScaledVector(lo,Math.sqrt(Math.max(1e-4,i*i-o*o)))}function J_(i,t,e,n,s,r,o,a,c){const l=n/Xe,h=Y_(n,e.dist,t,o,s),u=s/Xe,f=-Vo(n)/Xe;Gn.set(h.x,h.y-u,h.z-f);const d=Gn.length();Gn.normalize();const g=Ho(j_.copy(Gn).applyAxisAngle($_,-r).applyQuaternion(gf));Te.copy(Gn).multiplyScalar(d+(g-1)*l+.014),Te.y+=u,Te.z+=f,Us.set(.157*t,.337+a,-.173),xf(.344,.451,t,.53,-.46),i.bone("femur",c,Us,Me,.054,.91),i.part("gem",zi,Me.x,Me.y,Me.z,.039,.042,.04),qn.lerpVectors(Me,Te,.79),i.bone("shin",c,Me,qn,.039,.9),i.bone("femur",zi,qn,Te,.026),De.lerpVectors(Me,qn,.42),i.line(Pa,Me.x+t*.019,Me.y+.012,Me.z,De.x+.025*t,De.y+.017,De.z,.01,!0),De.lerpVectors(Me,qn,.84),i.line(c,De.x,De.y,De.z,De.x+t*.053,De.y+.061,De.z-.057,.022,!0),i.part("leaf",Pa,Me.x+.018*t,Me.y+.018,Me.z,.022,.017,.027);const x=-Math.atan2(Gn.y,Gn.z);i.push(Te.x,Te.y,Te.z,Math.atan2(Gn.x,Gn.z),1,x),i.part("gem",zi,0,0,.005,.042,.073,.027),i.line(c,0,.033,.023,.021*t,.098,-.017,.021,!0),i.line(Pa,-.01*t,.031,.018,-.02*t,.079,-.014,.012,!0),i.pop()}function ru(i,t,e,n,s,r,o){const a=q_(n.dist,t,e,s);if(Us.set(.156*t,(e?.19:.246)+r,e?.207:-.016),Te.set(a.x,a.y,a.z),xf(e?.224:.221,e?.29:.307,t,.81,e?-.14:-1),i.bone("femur",o,Us,Me,e?.05:.041),i.part("gem",o,Me.x,Me.y,Me.z,.035,.038,.037),qn.lerpVectors(Me,Te,e?.86:.76),i.bone("shin",e?o:zi,Me,qn,e?.058:.041,.66),i.bone("femur",zi,qn,Te,e?.039:.026),e)for(let c=0;c<3;c++)De.lerpVectors(Me,qn,.53+c*.19),i.line(o,De.x,De.y,De.z,De.x+.094*t,De.y-.029,De.z+.037,.026,!0);i.line(zi,Te.x,Te.y,Te.z,Te.x+t*.048,Te.y-.007,Te.z+(e?.103:.071),e?.023:.018,!0),a.planted||i.shadow(Te.x,Te.z,.064,.079)}function Q_(i,t,e,n){i.push(0,.035,.098,0,1,-.073),i.part("neck",8463384,0,0,0,.284,.218,.056),i.part("neck",K_,0,.012,.011,.291,.24,.055),i.part("neck",15296316,0,.029,.05,.286,.229,.013,-.042),i.part("rock",14042151,-.202,.151,-.026,.084,.081,.082,.32,-.41);for(const s of Po){const r=s===1?.895:.736,o=c=>{const l=t*(5+e*3)-c*5+s*.9,h=(n?.068:.124)*c;return[-.204-(n?.29:.49)*c+s*h+.083*Math.sin(l+.6)*c-.087*Math.sin(c*5),.16+Math.sin(l+.46)*c*.127+(n?.239:.195)*c+.025*Math.sin(c*5),-.016+c*(r+(n?.158:0))+.041*c*Math.cos(l)+s*.059*c]};let a=o(0);for(let c=1;c<=7;c++){const l=c/7,h=o(l),u=h[0]-a[0],f=h[1]-a[1],d=h[2]-a[2],g=Math.hypot(u,f,d);i.box(c===1?9511960:s===1?13056547:14897197,(a[0]+h[0])*.5,(a[1]+h[1])*.5,(a[2]+h[2])*.5,.103-.044*l,.015,g+.024,-Math.asin(f/g),Math.atan2(u,d),s*.38+Math.sin(2*t-4*l)*.38),a=h}}i.pop()}function tv(i,t,e,n){i.part("shovel",e,0,0,0,1);for(const s of Po){i.part("gem",1251098,s*.165,.048,.345,.031,.021,.054,.37,.42*s,-s*.71),i.part("leaf",11639671,s*.18,.062,.345,.008,.005,.024,.37,.42*s,-s*.71);const o=.235+Math.sin(t*4+s)*.022,a=.168+Math.cos(t*3.5+s)*.014;i.line(zi,s*.169,0,.384,s*.224,.059,.497,.015),i.line(e,s*.224,.059,.497,s*o,a,.664,.012),i.push(s*o,a,.664,s*.33,1,-.59);for(let c=-1;c<=1;c++)i.part("leaf",c===0?n:e,c*.014,0,.023,.015,.016,.053-Math.abs(c)*.009,0,c*.39);i.pop()}}function ou(i,t,e,n,s,r,o){const a=r?.837:t.angle,c=Bt(Math.min(t.speed,60*Math.hypot(t.x-t.before.x,t.z-t.before.z))/.47,0,1),l=Z_(t.dist),h=t.boost>0||!!t.rush,[u,f]=o,d=.008*Math.sin(3.7*e)+.018*Math.cos(l*2)*c-(h?.037:0)-Math.min(1,t.wind/57)*.035;gf.fromArray(t.rot).invert(),i.push(0,0,0,-a),i.push(0,0,Vo(n),0,Xe),i.shadow(0,.078,.43,.57);for(const g of Po)J_(i,g,t,n,s,a,c,d,u),ru(i,g,!1,t,c,d,u),ru(i,g,!0,t,c,d,u);i.push(0,.259+d,.006,0,1,.307+.029*Math.sin(l*2)*c,.043*Math.sin(l)*c),i.part("shell",2169111,0,-.06,-.002,.255,.139,.352),i.part("tegmen",f,0,.025,-.158,.288,.215,.253);for(const g of Po){for(const[x,m,p]of[[.082,.224,-.177],[.166,.194,-.15],[.23,.152,-.146]])i.part("leaf",u,x*g,m,p,.006,.005,.124,-.011,0,-g*.34);i.part("leaf",7957339,.159*g,.202,-.08,.012,.008,.07,-.026,0,-g*.45)}i.part("mantle",f,0,.016,.19,.277,.201,.135),tv(i,e,u,f),Q_(i,e,c,h),i.pop(),i.pop(),i.pop()}const Xn=3221023,ri=16773840,ho=16775391,Lo=11418924,xs=15582584,He=[-1,1],er={charcoal:[3353642,5326916],umber:[5777440,9914418],silver:[3948868,8883335],amber:[7227426,13273921]};function Go(i,t){if(t==="apple")i.part("gem",11154978,0,.123,0,.137,.145,.125,.27,.4),i.line(Xn,0,.196,0,.035,.298,0,.012),i.part("leaf",5791786,-.049,.237,0,.093,.028,.053,0,.3,-.54);else if(t==="carrot"){i.line(14120488,.135,.077,0,-.21,.015,0,.082,!0);for(let e=-1;e<=1;e++)i.part("leaf",e?5465127:7897653,.205,.123,.049*e,.12,.035,.034,0,-e*.52,.39)}else if(t==="pellet"){for(const e of He)i.part("rock",7620396,.077*e,.064,.048,.09,.082,.088,.6,e);i.part("rock",8606262,0,.093,-.062,.104,.102,.096,-.1,.49)}else{const e=t==="pat";i.part("gem",6371103,0,.073,0,e?.309:.195,.113,e?.264:.185,.18,.438),i.part("rock",8999987,0,.143,0,e?.237:.179,.145,e?.217:.172,-.3,.184);for(let n=0;n<3;n++)i.box(xs,.081*Math.sin(n*2),.255,.058*Math.cos(n*2),.019,.018,.115,n*.36,n*1.45)}}function wn(i,t,e,n=0,s=!1,r=!1){const o=Math.sin(e*13)*n;if(t==="hen"||t==="gold"){const c=t==="gold"?16165148:ri;for(const l of He){const h=l*o*.093,u=Math.max(0,l*o)*.085;i.line(12879424,l*.078,.034+u,h,l*.071,.199,0,.019),i.line(15316062,l*.078,.024+u,h-.027,l*.08,.022+u,h+.091,.016)}i.push(0,.264+Math.abs(o)*.043,0,0,1,.025*Math.sin(4*e)),i.part("gem",c,0,0,0,.199,.19,.282,-.21);for(const l of He){const h=r?.97+Math.sin(e*22)*.59:0;i.part("rock",t==="gold"?16764484:16115654,l*(.151+h*.084),.023+h*.108,-.049,.085,.131,.197,.28+h*.32,0,-l*h);for(let u=0;u<3;u++)i.part("leaf",u%2?ho:c,l*(.03+u*.024),.16-u*.049,-.289,.054,.077,.237,.71-.17*u,-l*.18)}i.push(0,.103,.207,0,1,s?.7:Math.sin(e*3)*.047),i.part("cone",ho,0,.042,.014,.148,.396,.145,.32),i.part("gem",c,0,.201,.069,.099,.121,.111),i.line(15312450,0,.192,.147,0,.183,.266,.045,!0);for(const l of He)i.part("bead",Xn,.073*l,.219,.123,.018);for(let l=0;l<3;l++)i.part("rock",Lo,0,.293,.117-l*.06,.042,.064+l*.009,.044);i.part("rock",Lo,0,.129,.137,.032,.054,.04),i.pop(),i.pop();return}const a=t==="cow";i.push(0,0,0,0,a?1.12:.79);for(const c of He)for(const l of He){const h=l*.308+o*c*l*.087;i.box(a?ri:Xn,c*.173,.19,h,.081,.341,.091,o*c*l*.34),i.box(Xn,c*.173,.05,h,.087,.095,.096)}if(i.push(0,.464+Math.abs(o)*.036,0),a)i.part("soft",ri,0,0,-.037,.657,.528,1.048);else{i.part("shell",16049867,0,0,-.041,.382,.306,.56,-.04),i.part("neck",16773071,0,-.013,.349,.329,.291,.184);for(const c of He)i.part("leaf",3680544,c*.177,.136,.522,.154,.061,.079,0,-c*.11,c*.21)}if(a){for(const c of He)i.part("gem",4010795,.229*c,.138,-.179,.14,.158,.227,0,0,c*.57),i.part("gem",3484966,.306*c,-.026,.151,.058,.152,.149);i.line(Xn,0,.13,-.534,-.099,-.225,-.718,.014),i.part("rock",Xn,-.112,-.243,-.72,.048,.084,.042),i.part("soft",7881512,0,.013,.433,.503,.46,.117),i.part("cone",xs,0,-.231,.51,.097,.166,.085)}else i.part("rock",ho,0,.045,-.567,.076,.103,.077);i.push(0,.071,.506,Math.sin(e*2)*.12,1,s?.64:.11),i.part("soft",a?4798508:3024931,0,.015,0,.366,.369,.346);for(const c of He)i.part("leaf",Xn,c*.222,.131,-.048,.136,.062,.067,0,.22,-c*.26),a&&i.line(ri,.113*c,.153,0,.244*c,.303,-.055,.061,!0),i.part("bead",a?ho:13085568,.142*c,.052,.172,.023);if(a){i.part("soft",14391161,0,-.084,.159,.423,.196,.221);for(const c of He)i.part("rock",8930867,.102*c,-.059,.266,.028)}i.pop(),i.pop(),i.pop()}function ev(i){const t=[.337,.343,.325,.286,.233,.157];for(let e=0;e<t.length;e++){const n=t[e],s=.018+e*.095;i.part("hive",11104565,0,s-.014,0,n*.99,.092,n*.99),i.part("hive",[14195010,14919250,15182934,15578721,15842662,16764794][e],0,s+.003,0,n,.082,n),i.part("hive",e<3?15711083:16767111,0,s+.039,0,n*.937,.016,n*.937)}i.part("gem",16107637,0,.535,0,.148,.044,.148),i.push(0,0,0,.2),i.box(7619358,0,.056,.331,.139,.131,.04),i.part("rod",7619358,0,.118,.331,.069,.041,.07,pt/2),i.box(3350806,0,.053,.35,.104,.125,.027),i.part("rod",3350806,0,.112,.351,.053,.027,.054,pt/2),i.box(16237671,0,-.001,.352,.159,.026,.083),i.pop()}const au=cn(292),uo=Array.from({length:24},(i,t)=>{const e=new L().setFromSphericalCoords(1,Math.acos(1-2*(t+.5)/24),2.39996*t+.27);return{n:e,q:new Qe().setFromUnitVectors(new L(0,1,0),e),d:Ho(e),roll:au()*pt,h:.09+.109*au()}});function nv(i,t,e){const n=e.forms;if(i.part("ball",e.frenzy?12747312:n.iron?6707280:n.blast?10043938:n.gas?7431727:n.spark?5653581:8673336,0,0,0,t),n.thorns||n.spark||n.magnet||n.iron||n.blast)for(let s=0;s<uo.length;s++){const{n:r,q:o,d:a}=uo[s];i.push(r.x*t*a,r.y*t*a,r.z*t*a,0,1,0,0,o),n.thorns&&i.part("cone",s%2?5781283:13876869,0,.081,0,.074,.285+.089*n.thorns,.074),n.spark&&s%3===0&&i.part("leaf",16767857,0,.063,0,.084,.194,.071,.13),n.iron&&s%2===1&&i.part("rock",10064251,0,0,0,.17,.13,.19),n.blast&&s%2===0&&i.part("gem",16747825,0,.021,0,.113,.064,.083),n.magnet&&s%4===1&&i.part("hoop",10561569,0,.046,0,.132,.14,.14),i.pop()}for(let s=0;s<Math.min(uo.length,4+Math.floor(20*t*t));s++){const{n:r,d:o,q:a,roll:c,h:l}=uo[s];i.push(r.x*o*t,r.y*o*t,r.z*o*t,0,.97,0,0,a),i.push(0,0,0,c),s%6===0?(i.part("rock",6175014,0,-.025,.012,.142,.079,.162,.36),i.part("rock",s%12===0?10061685:11508359,0,.022,0,.121,.103,.135,.37,0,.29)):s%5===2?i.part("rock",7488811,0,-.038,0,.157,.083,.088,.36):(i.part("straw",5847846,.007,.006,-.005,.027,.014,l),i.part("straw",s%2?15909497:14131286,0,.019,0,.023,.013,l),s%4===1&&i.part("straw",13208903,.037,.009,.067,.009,.011,.066,0,.148)),i.pop(),i.pop()}}function _f(i,t,e,n,s){const r=e[0],o=e[1],a=iv(r,o),l=.219+(.012*Math.sin(t*4)+.018*s*Math.cos(2*n));i.shadow(0,.03,.341,.54);for(const h of He)for(let u=-1;u<=1;u++){const f=(u?1:-1)*h,d=Math.sin(n)*f*s,g=Math.max(0,Math.cos(n)*f)*s,x=u*.236+.02,m=x+.123*d+.14*u,p=x+.068*d+.063*u;i.line(r,.135*h,l-.023,x,.284*h,.162+g*.047,p,.027),i.line(2497559,.284*h,.162+g*.047,p,.347*h,.037+g*.109,m,.021),i.line(r,.347*h,.037+g*.109,m,.397*h,.01+g*.1,m+u*.041,.017,!0)}i.push(0,l,.029,0,1,-.056,.022*Math.sin(n)*s),i.part("shell",o,0,.031,.133,.232,.186,.317),i.part("shell",r,0,-.04,.103,.226,.149,.305),i.box(2169111,0,.214,.079,.012,.01,.281),i.box(2169111,0,.195,.298,.012,.009,.174,.223),i.box(2169111,0,.15,.406,.012,.01,.117,.7),i.part("neck",a,0,.018,-.175,.233,.195,.119),i.part("neck",r,0,-.024,-.318,.184,.144,.098),i.part("horn",r,0,-.055,-.571,.193,.258,.263),i.part("horn",o,0,.109,-.419,.151,.114,.189,0,0,pt),i.part("cone",r,0,.016,-.559,.043,.146,.041,-.312),i.pop()}function iv(i,t){return(i&16711422)+(t&16711422)>>1}function Nc(i,t,e,n=!1){if(t==="box"){i.box(10049844,0,.225,0,.74,.45,.57);for(const o of He)i.box(15184736,.239*o,.25,0,.066,.52,.596);i.box(5324852,0,.216,.305,.15,.171,.044),i.part("gem",xs,0,.225,.34,.047);return}if(t==="hen"){i.push(0,0,0,1.3),wn(i,"hen",e,0,!1,n),i.pop();return}if(t==="barrel"||t==="bombEgg"){i.part("rod",10831145,0,.277,0,.282,.545,.28);for(let o=0;o<7;o++)i.push(0,0,0,o*2*pt/7),i.box(8533022,.004,.276,.255,.021,.461,.022),i.box(13920057,.021,.211,.255,.009,.18,.019),i.pop();for(const o of[.046,.286,.528])i.part("rod",5324852,0,o,0,.304,.055,.304);i.part("rod",13593410,0,.565,0,.234,.018,.231),i.part("rod",5324852,.103,.579,-.079,.058,.024,.058),t==="bombEgg"&&(i.push(0,.395,0,.75,.87),wn(i,"hen",e,.2,!1,n),i.pop())}if((t==="hive"||t==="venom")&&(i.push(0,.043,0,0,1,.025*Math.sin(e*5)),ev(i),i.pop()),t==="mushroom"||t==="venom"){t==="mushroom"&&i.part("rod",ri,0,.205,0,.133,.412,.13);const o=t==="mushroom"?.366:.527;i.part("hive",15715986,0,o-.069,0,.317,.093,.325),i.part("gem",10959143,0,o,0,.388,.234,.37);for(let a=0;a<5;a++)i.part("bead",ri,.199*Math.cos(a*1.257),o+.179,.187*Math.sin(a*1.257),.047,.03,.046)}if(t==="cactus"){i.part("soft",6385732,0,.385,0,.24,.79,.25);for(const a of He){i.part("soft",6385732,a*.178,.295+.082*a,0,.292,.171,.171),i.part("soft",6385732,a*.291,.397+.082*a,0,.155,.339,.157);for(let c=0;c<3;c++)i.line(xs,a*.105,.23+c*.198,.075,a*.186,.29+c*.198,.149,.027,!0)}i.part("gem",Lo,0,.799,0,.109,.085,.096)}if(t==="wheel"||t==="spike"){i.push(0,.343,0,0,1,0,e*1.81),i.part("hoop",9589556,0,0,0,.371,.371,.7),i.part("hoop",5324852,0,0,0,.405,.405,.46);for(let o=0;o<4;o++)i.box(9589556,0,0,0,.036,.65,.052,0,0,o*pt/4);if(i.part("rod",xs,0,0,0,.081,.169,.081,pt/2),i.part("rod",5324852,0,0,.086,.047,.043,.047,pt/2),t==="spike")for(let o=0;o<10;o++){const a=Math.sin(o*.628),c=Math.cos(o*.628);i.line(4538933,.382*a,.382*c,0,.574*a,.574*c,0,.066,!0)}i.pop()}if(t==="rod"||t==="storm"){i.part("rod",5324852,0,.39,0,.056,.78,.056);for(const o of[.28,.37,.46])i.part("rod",xs,0,o,0,.127,.043,.127);i.part("cone",Xn,0,.876,0,.098,.394,.103);for(const o of He)i.line(5394248,0,.589,0,.186*o,.857,0,.024);i.part("gem",ri,0,1.048,0,.051)}if(t==="mill"||t==="storm"){i.box(9589556,0,.289,.077,.097,.571,.091),i.push(0,.551,.166,0,1,0,e*2.67);for(let o=0;o<4;o++)i.push(0,0,0,0,1,0,o*pt/2),i.box(5324852,0,.22,0,.026,.46,.031),i.box(t==="mill"?ri:8688024,.074,.307,0,.129,.273,.021,.19),i.box(t==="mill"?12275761:15450990,.075,.404,.044,.135,.049,.026,.19),i.pop();i.part("gem",Lo,0,0,.04,.083),i.pop()}}const $s=new Qe,Si=new L,zc=new L(0,1,0),_s=new Qe,La=new L,sv=new Qe,nr=new L,Fc=new Qe;function Ml(i){return i==="sheep"?.52:i==="cow"?.75:i==="hen"?.901:i==="hive"?.848:.815}function vf(i){const t=Bt((.06-i)/.83,0,1);return t*t*(3-2*t)}function Ua(i,t,e,n,s,r,o){const a=n.y;if(a<-.91)return;const c=Bt(1-o/10,0,1),l=s*Ho(nr.copy(n).applyQuaternion(Fc))-.032+c*.116,h=Ml(t),u=vf(a),d=Bt((t==="hen"||t==="bombEgg"?.12:t==="hive"||t==="venom"?.29:.55)+Math.max(0,-a)*1.53,0,1);_s.setFromUnitVectors(zc,n),i.push(n.x*l,r+n.y*l,n.z*l,0,h,0,0,_s),a>0&&i.shadow(0,0,.39,.35),i.pop(),_s.slerp(sv,1-d);const g=Math.max(.01,l-u*.55);i.push(n.x*g,r+n.y*l-u*.82,n.z*g,0,h,0,0,_s);const x=t==="hive"||t==="venom"?-.53:t==="hen"?-.313:t==="bombEgg"?-.21:0;i.push(0,0,0,0,1,x*Bt(.8+a,0,1)),Nc(i,t,e,o<39),i.pop(),i.pop()}const rv=new L(-.62,.77,.1).normalize(),ov=new L(.64,.32,.69).normalize();function av(i,t,e,n,s,r=0,o=[]){const a=r>0,c=a?r:t.r;if(i.push(t.x,0,t.z),!a&&t.broken){ou(i,t,e,.35,.12,!1,er[s]??er.charcoal),i.pop();return}i.shadow(0,0,c*1.25,c*1.19),$s.fromArray(t.rot),Fc.copy($s).invert();const l=c*(1-.046*Math.sin(t.hit*.22));i.push(0,l,0,0,1,0,0,$s),nv(i,c,t);for(const h of t.attached){Si.fromArray(h.local);const u=La.copy(Si).applyQuaternion($s).y;if(u<-.91)continue;const f=h.animal?.37:.19,d=n-h.tick,g=c*Ho(Si)-f*.37+.108*Bt(1-d/10,0,1),x=vf(u)*(h.animal?.78:.41),m=Math.max(.01,g-x);nr.copy(zc).applyQuaternion(Fc).multiplyScalar(-x*1.75).addScaledVector(Si,m),_s.setFromUnitVectors(zc,Si),i.push(nr.x,nr.y,nr.z,0,h.animal?Ml(h.kind):.67,0,0,_s),h.animal?wn(i,h.kind,e,1,!1,d<K(.65)):Go(i,h.kind),i.pop()}if(i.pop(),a)Ua(i,"hen",e,rv,c,l,50),Ua(i,"hive",e,ov,c,l,50);else for(const h of o){if(!h)continue;Si.fromArray(h.local).normalize(),La.copy(Si).applyQuaternion($s);const u=n-h.since;Ua(i,h.kind,e,La,c,l,u)}ou(i,t,e,c,l,a,er[s]??er.charcoal),i.pop()}function Mf(i,t){for(let e=-1;e<=1;e++){i.part("rock",e===1?6304801:4269593,0,.079,e*.106,e===1?.057:.047,.047,e===1?.085:.058);for(const n of He){const s=e*.041;i.line(2628627,0,.067,s,.088*n,.09,s+e*.029,.009),i.line(2628627,.088*n,.09,s+e*.029,.122*n,.006,s+e*.071+.022*Math.sin(t*17+e*3)*n,.008),e<0&&i.line(2628627,.026*n,.104,-.133,.062*n,.17,-.205,.006)}}}function yl(i,t){i.part("shell",Xn,0,0,0,.056,.056,.104);for(const e of He)i.part("rod",15316029,0,0,e*.035,.058,.026,.058,pt/2),i.part("leaf",16773827,e*.082,.104+.036*Math.cos(t*38),.084,.168,.027,.071,-.31,-.53*e,e*(.662+.41*Math.cos(t*38)));i.part("gem",2826265,0,0,-.085,.053)}const Sl=15386484,mn=7360823,Ie=4731428,yf=10253902,ir=16180931,Ds=11030844,$n=[-1,1],cv=df(!0);function cu(i){const t=i?180:144,e=cn(566),n=new Wi(t,i?t:192,i?18:36,i?18:48),s=n.attributes.position;for(let l=0;l<s.count;l++){const h=l%37%6+Math.floor(l/37)%8*6;s.setX(l,s.getX(l)+(i?(e()-.5)*3:Math.sin(41*h)*1.28)),s.setY(l,s.getY(l)+(i?(e()-.5)*3:Math.cos(17*h)*1.28))}const r=n.toNonIndexed(),o=[];for(let l=0;l<r.attributes.position.count;l+=3){const h=.966+(i?e():.5+.5*Math.sin(l%36*31+Math.floor(l/216)%8*13))*.074;for(let u=0;u<3;u++)o.push(h,h,h)}r.setAttribute("color",new jt(o,3));const a=new of({color:11184494,vertexColors:!0,map:cv});a.onBeforeCompile=l=>{l.vertexShader=`varying vec2 field;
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
          vec2 grid=(where+0.5*vec2(sin(where.y*.74),sin(where.x*.85)))/vec2(${Wa}.0,${Xa}.0);
          vec2 tile=floor(grid);
          vec2 f=smoothstep(vec2(.39),vec2(.61),fract(grid));
          diffuseColor.rgb*=mix(mix(landTint(tile),landTint(tile+vec2(1.,0.)),f.x),
            mix(landTint(tile+vec2(0.,1.)),landTint(tile+vec2(1.)),f.x),f.y);
          `}
    `)},a.customProgramCacheKey=()=>i?"lane":"meadow";const c=new $e(r,a);return c.rotation.x=-pt/2,c.position.z=i?-50:0,c.receiveShadow=!0,c}function Ri(i,t,e=.59){const n=Math.max(1,Math.round(t/e));for(let s=0;s<=n;s++){const r=-t/2+t*s/n;i.box(mn,r,.164,0,.052,.349,.056,0,0,Math.sin(s*3.43)*.044)}for(const s of[.119,.242])i.box(s>.2?mn:Ie,0,s,-.026,t+.092,.047,.036)}function Oc(i){i.box(15587509,0,.293,0,1.24,.586,.883);for(const e of $n){i.push(e*.363,.808,0,0,1,0,-.566*e);for(let n=0;n<7;n++){const s=(n-3)*.157;i.box([10767416,11754306,10767928,11293244,10899768,10570809,11359808][n],0,0,s,.895,.05,.158),i.box(9519407,.052*e,.026,s-.077,.777,.004,.007),i.part("leaf",12940369,e*(n%3-.9)*.18,.025,s+.046,.172,.003,.004,0,.019)}i.box(7550497,e*.449,-.01,0,.027,.077,1.133),i.pop(),i.box(7682342,e*.37,.767,0,.89,.038,1.105,0,0,-.566*e);for(let n=0;n<8;n++)i.box(15587509,0,.585+n*.051,e*.416,1.244-n*.154,.055,.062);i.box(Ie,e*.601,.303,.441,.048,.606,.051),i.box(Ie,e*.302,.771,.465,.786,.056,.049,0,0,-e*.565),i.box(Ie,0,.578,.463,1.31,.043,.054),i.box(Ie,0,.756,.465,.048,.36,.042),i.box(Ie,e*.618,.573,0,.048,.055,.931),i.box(Ie,e*.618,.29,-.426,.046,.58,.042);for(const n of[-.216,.198])i.box(Ie,e*.625,.346,n,.024,.158,.126)}i.box(12428150,0,.036,0,1.306,.071,.936),i.box(11819580,0,1.057,0,.064,.044,1.13),i.box(Ie,-.172,.214,.452,.257,.447,.037),i.box(mn,-.172,.207,.473,.205,.406,.035),i.box(13152393,-.172,.019,.538,.29,.04,.113),i.box(5913385,.23,1.168,-.228,.183,.038,.184),i.box(Ie,.325,.343,.454,.137,.162,.034),i.box(16771778,.239,.981,-.228,.159,.393,.15),i.box(5389867,.239,1.18,-.228,.119,.012,.116)}function Sf(i){i.box(9531462,0,.037,0,1.689,.079,1.114);for(let t=0;t<11;t++){const e=(t-5)*.151,n=.187+.045*Math.sin(6.87*t);i.box(t%2?13210956:13804891,e,n*.5,0,.116,n,1.105);for(let s=0;s<5;s++){const r=(s-2)*.213,o=[15186264,15911541,16636037,15252586][(3*t+s)%4],a=Math.cos(3.41*t+s)*.021;i.box(o,e,n+a,r,.133,.066,.221,.027,0,.073),i.part("straw",16768906,e-.034,n+.034+a,r-.014,.018,.012,.114,.069,.098),i.part("leaf",16768140,e+.035,n+.049+a,r+.013,.023,.017,.121,.14,-.08)}for(const s of[-1,1])for(let r=0;r<3;r++){const o=n+.045+.036*Math.sin(t+r*4);i.box(r%2?14396768:15780216,e+.036*(r-1),o*.55,s*.544,.021,o,.034,s*.084)}}}function bf(i){i.part("rod",Ie,0,.23,0,.067,.476,.07),i.part("pine",5526574,0,1.052,0,.324,.32,.864,pt/2,.274,.025),i.shadow(0,0,.31)}function wf(i){for(let t=-1;t<=1;t++)i.box(t===0?6505516:mn,t*.164,.201,0,.159,.068,.774);for(const t of $n){for(let e=0;e<3;e++)i.box([7489838,9396801,10055238][e],t*(.246+.016*e),.246+e*.091,0,.044,.083,.793,0,0,-.144*t);i.box(12488802,t*.284,.464,0,.051,.014,.817),i.box(yf,0,.329,t*.367,.545,.26,.052),i.box(Ie,t*.163,.139,.714,.038,.054,.85,.193),i.part("hoop",Ie,.327*t,.228,0,.225,.225,.29,0,pt/2);for(let e=0;e<4;e++)i.box(mn,.327*t,.228,0,.041,.394,.026,e*pt/4)}i.part("rod",Ie,0,.228,0,.048,.786,.048,0,0,pt/2)}function Ef(i){for(let t=0;t<3;t++){i.push(t===2?0:t?.486:-.486,t===2?.64:0,0,t*.021),i.part("soft",Sl,0,.335,0,.95,.677,.814);for(const e of $n)i.box(9920307,e*.257,.337,0,.054,.692,.829);i.pop()}}function Bc(i,t,e,n,s){const{kind:r,x:o,z:a,size:c,yaw:l}=t;if(s?.mode==="farm"&&(r==="hay"||r==="fence")&&s.horde.list.some(f=>f.elite&&(wt(f,t)<f.r+c*.91||f.mode==="tell"&&(f.attack==="rush"?Zn(f.start,f.end,t,f.r+c*.85)<=1:wt(f,t)<=f.reach+c*.9)))){i.box(r==="hay"?Sl:mn,o,.006,a,c*(r==="hay"?1.65:1),.009,r==="hay"?c:.075,0,l);return}if(r==="fence"){i.push(o,0,a,l),Ri(i,c,.79),i.pop();return}const u=a>=n&&["barn","tree"].includes(r)?Bt(Math.max(Math.abs(e-o)/(c*(r==="tree"?.55:1.07)),(a-n)/(c*2.12)),.36,1):1;if(i.push(o,0,a,l,c*u),r==="sprig"){for(let f=-1;f<=1;f++)i.part("leaf",f?9932878:12692313,f*.053,.063,.015*f,.026,.116,.02,0,f,-f*.78);i.shadow(0,0,.134,.092)}r==="tractor"&&Af(i,0),r==="windmill"&&fv(i,s?s.tick/60:0),r==="bale"&&Ef(i),r==="keg"&&uv(i),r==="barn"&&Oc(i),r==="sheep"&&wn(i,"sheep",o+a),r==="tree"&&bf(i),r==="crate"&&wf(i),r==="hay"&&Sf(i),r==="post"&&i.box(mn,0,.127,0,.076,.267,.075),r==="rock"&&i.part("rock",11048573,0,.025,0,.208,.174,.177,.55),i.pop()}function lv(i,t,e,n,s,r,o,a=!1){const c=Math.min(e/9,n/9.5),l=Bt((e/n-.49)/.62,0,1),h=(f,d)=>f+(d-f)*l;function u(f,d,g=0,x=1){i.push((f-.5)*e,0,r+(d-.5)*n/Math.sin(s)-o/Math.tan(s),g,c*x)}u(h(.162,.162),h(.184,.294),-1.045,h(.925,1.05)),Oc(i),i.push(.897,0,-.76,.036,.534),Oc(i),i.pop(),i.push(1.567,0,-1.483,1.24),Ri(i,1.64),i.pop(),i.push(-.41,0,1.257,-1.25),Ri(i,.876),i.pop(),i.push(.12,0,1.593,.33),Ri(i,1.124),i.pop(),i.push(.378,0,-1.662),i.box(mn,0,.433,0,.046,.94,.041),i.box(mn,0,.784,0,.471,.049,.044);for(const f of $n)i.box(Ie,f*.157,.823,0,.026,.081,.034);i.pop(),i.pop(),u(.197,h(.235,.362),.59,.706),Sf(i),i.pop();for(const[f,d,g]of[[.092,.267,.81],[.14,.308,.81],[.215,.317,1.05],[.3,.301,.87],[.366,.27,1.02],[.277,.284,1.04],[.307,.253,.96]])u(f+.012*Math.sin(t*.31+g*17),h(d,d*1.18+.038),2.04+.18*Math.sin(f*34+t*.43),g*.405),wn(i,"sheep",t+f*6,.18),i.pop();for(const[f,d,g]of[[.79,.192,.54],[.835,.174,.865],[.909,.159,1.12],[.962,.152,.702],[.063,.867,.91],[.123,.849,1.11],[.196,.825,.79],[.166,.886,.602],[.019,.827,.743]])u(f,d+(d<.5?h(.011,.099):0),f*19,g),bf(i),i.pop();for(const[f,d,g]of[[.044,.245,.67],[.935,.203,1.33],[.882,.196,.65],[.263,.841,1.17],[.211,.852,.48],[.856,.709,.739],[.797,.76,.38],[.124,.724,.44],[.679,.841,.39]])u(f,d+(d<.5?h(.005,.082):0),f*13,g),i.part("rock",10654076,0,.032,0,.321,.264,.231,.36,.19),i.pop();if(u(.867,.832,-1.03,1.032),wf(i),i.pop(),u(.754,.78,.732),Ri(i,1.78),i.pop(),u(.914,.749,.249),Ri(i,1.69),i.pop(),u(h(.676,.666),.808,.629),Ri(i,1.06),i.pop(),!a){u(.724+.009*Math.sin(t*.36),h(.358,.377),2.114,1.494),_f(i,t,[5780258,9260082],t*4,.207),i.pop();for(let f=0;f<5;f++){const d=f*2.399+t*.83;u(.902+.043*Math.sin(d),h(.318,.393)+.038*Math.cos(d),1.03+.54*Math.cos(d),1.32),i.push(0,.224+.054*Math.cos(5*t+f),0),yl(i,t+f),i.pop(),i.pop()}for(const[f,d,g,x]of[[.194,.439,-1.02,6],[.117,.511,-1.32,4],[.844,.47,1.19,7]])for(let m=0;m<x;m++){const p=m*2.4+f*8;u(f+.052*(m%3-1)+.009*Math.sin(t*.6+p)+(m>=3?.025:0),d+h(0,.058)+.038*(Math.floor(m/3)-.5)+.009*Math.cos(t*.6+p),g+.247*Math.sin(p+t*.42),1.05),Mf(i,t+m),i.pop()}for(const[f,d]of[[.288,.454],[.311,.401],[.347,.427],[.258,.395],[.339,.762],[.413,.722],[.448,.695],[.375,.74],[.405,.397],[.631,.465]])u(f,d+(d<.46?h(0,.044):0),d*13),i.part("rock",8607284,0,.057,0,.094,.091,.079),i.pop()}}function hv(i,t,e){for(let n=0;n<=ae.lengthM;n+=10)if(!(Math.abs(t.s-n)>36))for(const s of $n){const r=s*(ae.halfWidthM+.08),o=n%50===0?2.7:1.65;i.part("rod",mn,r,o/2,-n,.055,o,.055),i.part("gem",ir,r,o,-n,.105);for(let a=0;a<4;a++){const c=.075*Math.sin(e*5+a-n);i.box(n%20===0?Ds:ir,r+s*(.148+a*.275),o-.43+c,-n+.058*a,.32,.64-.134*a,.069,0,-.15*s)}}for(const[n,s]of ae.gates.entries())if(!(Math.abs(t.s-s.s)>39)){i.push(s.blockX,0,-s.s,0,1.49),i.shadow(0,0,1.7,.95),Ef(i),i.box(Ds,0,.57,.47,1.75,.23,.071);for(let r=-3;r<=3;r++)i.box(ir,r*.24,.57,.516,.09,.265,.07,0,0,-.44);if(i.pop(),n>=t.gate&&!t.bonus.has(n)){i.push(s.bonusX,0,-s.s),i.shadow(0,0,.85);for(const r of $n)i.box(16770722,r*.384,.019,1.376,.93,.022,.154,0,-r*.556);for(let r=0;r<6;r++)i.part("leaf",14061095,0,.606+.063*Math.sin(e*6),0,.69,.472,.48,0,e+r,r);for(let r=0;r<6;r++)i.part("gem",16773498,.59*Math.cos(r+e),.58+Math.sin(4*e+r)*.6,.6*Math.sin(r+e),.098);i.pop()}}if(i.push(t.player.x*.83,.04*Math.sin(18*e),-t.tractor),Tf(i,-t.tractor),i.pop(),ae.lengthM-t.s<39){i.push(0,0,-100);for(let n=-14;n<=14;n++)for(let s=0;s<2;s++)i.box((n+s)%2?3482417:ir,n*.48,.015,s*.48,.48,.03,.48);for(let n=0;n<=10;n++){const s=n*pt/10;i.part("gem",n%2?8999990:10643520,6*Math.cos(s),4*Math.sin(s),-4,2.2,2,2,0,n)}i.orb(3613492,0,.12,-4.29,6,4,.98),i.part("soft",6585478,0,.11,-.75,6.8,t.phase==="result"?.14:.32,2.19),i.pop()}}function Tf(i,t){i.shadow(0,1.8,2.5,3.31),i.part("soft",Ds,0,1.1,1.66,2.12,1.56,3.07),i.box(3024675,0,.99,.096,1.49,.837,.146);for(let e=-3;e<=3;e++)i.box(11184029,e*.181,1.04,0,.08,.72,.09);for(const e of $n){i.orb(16772979,.816*e,1.55,.166,.219);for(const n of $n){const s=n===1?.96:.68;i.push(e*1.23,s,1.93+n*.978,0,s,t/s),i.part("rod",3353378,0,0,0,1,.599,1,0,0,pt/2),i.part("rod",Sl,e*.315,0,0,.57,.117,.57,0,0,pt/2);for(let r=0;r<10;r++)i.box(3156773,0,0,0,.701,2.07,.166,r*pt/10);i.pop()}}i.box(6644043,0,2.36,2.62,1.988,1.34,1.47),i.part("soft",Ds,0,3.1,2.61,2.34,.248,1.9);for(const e of $n)i.box(Ie,e*.937,2.52,1.915,.089,1.24,.114),i.box(15521154,e*.811,2.94,1.651,.316,.138,.196);i.box(6894890,0,3.239,2.54,1.57,.04,.805),i.part("rod",16756036,.77,3.29,2.852,.144,.27,.144),i.part("rod",3158325,.68,2.24,1,.128,1.443,.128)}function Af(i,t){i.push(0,0,-1.72),Tf(i,t),i.pop()}function uv(i){i.part("hive",10565663,0,.31,0,.29,.59,.29);for(const t of[.065,.485,.574])i.part("rod",Ie,0,t,0,.286,.046,.286);i.part("rod",15783828,0,.279,0,.285,.089,.285),i.part("rod",4732715,0,.615,0,.242,.028,.242),i.line(mn,0,.613,0,.115,.787,.03,.024),i.part("glint",16771484,.11,.794,.03,.112,.112,1,-1)}function fv(i,t){i.part("hive",14204298,0,.616,0,.38,1.23,.38),i.part("cone",Ds,0,1.446,0,.474,.43,.474),i.box(Ie,0,.17,.355,.175,.34,.06),i.push(0,1.12,.437,0,1,0,t*.7);for(let e=0;e<4;e++){i.push(0,0,0,0,1,0,pt*e/2),i.box(mn,0,.46,0,.049,.92,.052),i.box(ir,.096,.58,0,.132,.61,.03);for(let n=0;n<3;n++)i.box(yf,.094,.346+n*.224,.016,.18,.021,.022);i.pop()}i.part("gem",Ds,0,0,.038,.103),i.pop()}const Kn=16770986,vr=16759616,bl=14628889,dv=8727319,hi=i=>Bt(i,0,1);function pv(i,t,e){for(let n=-2;n<=2;n++)i.part("leaf",n%2?5057569:7159845,n*.116,.04,-.83,.17,.09,.58,.04,-n*.18),i.part("leaf",Kn,n*.153,.045,-1.12,.136,.071,.21,.04,-n*.18);i.orb(6501667,0,0,0,.39,.37,.89,-.1),i.orb(13933141,0,-.13,.36,.33,.28,.56,-.15);for(const n of[-1,1]){i.push(n*.25,.14,.17,0,1,0,n*t),i.part("leaf",8472101,n*.7,0,.08,1.02,.18,.63,0,n*.07);for(let r=0;r<7;r++){const o=r/6,a=.36+o*1.12;i.part("leaf",r%2?3746082:4796970,n*a,0,-.31+o*.45,.196,.09,.77+.22*o,.05,-n*(.19+.91*o)),i.part("leaf",r%2?11099693:9589549,n*a,.073,o*.53,.18,.094,.57,.05,-n*(.21+.87*o)),i.part("leaf",r%2?16766338:15183952,n*(a-.035),.136,.11+o*.53,.1,.05,.25,.05,-n*(.21+.87*o))}i.pop();const s=e?.52:.29;i.line(14716966,n*.17,-.15,.12,n*.32,-.45,s,.074);for(let r=-1;r<=1;r++)i.line(3744801,n*.32,-.44,s,n*.32+r*.14,-.66,s+.17,.051,!0)}i.orb(16047254,0,.15,.66,.34,.32,.39),i.orb(10311981,0,.26,.58,.316,.252,.32),i.part("gem",vr,0,.06,1,.131,.14,.236,.24),i.line(4401178,0,.05,1.15,0,-.096,1.19,.075,!0);for(const n of[-1,1])i.orb(3153949,n*.224,.18,.893,.08,.07,.095),i.part("leaf",16237163,n*.2,.25,.89,.073,.049,.188,0,-n*.78)}function mv(i,t,e){const n=t.tick,s=t.player,r=n<e.lock,o=!!e.held,a=hi((n-e.lock)/(e.at-e.lock)),c=e.resolved===void 0?0:hi((n-e.resolved)/25),l=r?.4+.5*hi((n-e.began)/(e.lock-e.began)):1,h=o||e.resolved!==void 0&&e.resolved>e.at,u=h?s.x:e.x,f=h?s.z:e.z;if(!o&&e.resolved===void 0){i.push(u,0,f);const x=r?vr:bl,m=e.radius;i.part("danger",x,0,.065,0,m,1,m),i.part("gleam",Kn,0,.07,0,m,1,m),i.part("gleam",x,0,.08,0,m*(1.5-.49*a),1,m*(1.5-.49*a));for(let p=0;p<4;p++){i.push(0,0,0,p*pt/2+pt/4);const S=m+.25+.13*Math.cos(n*.25);for(const y of[-1,1])i.box(Kn,.13*y,.083,S,.082,.045,.41,0,y*.78);i.pop()}i.pop()}const d=o?0:(1-a)*3.9-c*4.6,g=o?s.r*2+.35:(e.dodged&&!h?.78:s.r*2+.35)+(1-a*a)*3.25+c*3.3;i.push(u+d*.75,0,f-d*.66,-.85),i.shadow(0,0,l*2.8,l*.93),i.push(0,g,0,0,1,o?.05:.27*(1-c)-c*.55),pv(i,o?.43+Math.sin(n*.37)*.51:Math.sin(n*.17)*.21+.12,o),i.pop(),i.pop()}function gv(i,t){i.push(0,t,0),i.orb(4796714,0,0,0,.87,.99,.72),i.orb(6636859,0,.42,.15,.76,.64,.73),i.orb(12745554,0,.32,.64,.49,.34,.52,-.1),i.part("gem",13662826,0,.5,1.07,.23,.16,.17);for(const e of[-1,1]){i.orb(2366233,e*.385,.61,.74,.081,.085,.089),i.orb(Kn,e*.376,.644,.796,.026),i.orb(7881266,e*.82,.34,.12,.33,.46,.36,0,0,-e*.55),i.orb(12745816,e*1.02,.62,.29,.38,.31,.31);for(let n=-1;n<=1;n++)i.line(Kn,e*(1.02+n*.17),.68,.36,e*(1.1+n*.26),1.04-Math.abs(n)*.11,.65,.115,!0);for(let n=-1;n<=1;n++)i.line(3548447,e*.25,.39,.97,e*.81,.46+n*.093,.99,.017,!0)}i.pop()}function xv(i,t,e){const n=hi((t.tick-e.began)/(e.at-e.began)),s=hi((t.tick-e.at)/25),r=Math.sin(pt*hi((n-.75)*1.75+.59*s)),o=e.radius;if(i.push(e.x,0,e.z,e.yaw),n<1){i.part("path",bl,0,.06,0,o,1,ms*2);for(const a of[-1,1]){i.box(vr,o*a,.075,0,.067,.034,ms*2),i.box(16773037,o*a,.098,0,.085,.038,n*ms*2);for(const c of[-3.4,0,3.4]){const l=a*(o+.31+.22*Math.sin(t.tick*.19));for(const h of[-1,1])i.box(Kn,l,.08,c+h*.22,.65,.04,.115,0,a*h*.71)}}}for(let a=0;a<24;a++){const c=a*1.84,l=(a/24-.5)*ms*2,h=Math.cos(c)*.29,u=Math.max(0,Math.sin(pt*s))*(.45+.76*(a%3));i.box(5647388,h,.067,l,.22+.21*n,.04,.83,0,-Math.sin(c)*.68);for(const f of[-1,1]){const d=(.09+.24*n)*(1-s);i.part("rock",a%2?10051643:7950386,h+f*(.42+s*(.8+a%3)),.04+u,l,d,d*.91,d*1.2,c+s*6,a),n===1&&i.part("cone",a%3?12087356:15044940,f*(o*.55+h),u*.33,l,.41,(1-s)*1.7,.38,f*.25,0,-f*.42)}}i.push(0,0,ms*(n-1)*.82+1.65,e.yaw>0?.38:-.38),i.shadow(0,0,1.73,1.33),n>.75&&gv(i,-1.25+r*1.97),i.pop(),i.pop()}function _v(i,t,e){const n=t.tick,s=hi((n-e.began)/(e.at-e.began)),r=wu(e,n),o=hi((n-e.at)/ws);if(i.push(e.x,0,e.z),i.part("gleam",vr,0,.08,0,e.radius,1,e.radius),s<1){const a=1.25+(1-s)*2.15;i.part("danger",dv,0,.055,0,a,1,a),i.part("gleam",Kn,0,.08,0,a,1,a);for(let c=0;c<12;c++)i.push(0,0,0,c*pt/6),i.box(16496965,0,.09,2.6+s,.063,.038,1.8+s*2),i.pop()}else if(r>0&&n<=e.at+ws){i.part("gleam",bl,0,.072,0,r+.22,1,r+.22),i.part("gleam",Kn,0,.103,0,r,1,r);for(let a=0;a<36;a++)i.push(0,0,0,a*pt/18),i.part("rock",a%2?9391148:11821623,0,.08,r-.16,.19+.51*o,.28+.1*Math.sin(a*1.63),.27,0,a*.21),i.part("leaf",a%3?vr:Kn,0,.23,r+.06,.12,.61,.14,.76),i.pop()}i.pop()}function vv(i,t){const e=t.hunts.current;e&&(e.kind==="hawk"?mv(i,t,e):e.kind==="mole"?xv(i,t,e):_v(i,t,e))}const Uo=16763494,Do=16773315,Rf=13714211,ui=[-1,1],Hc=i=>Math.atan2(i.x,i.z);function Mv(i,t,e,n,s){const r=t.herdAt(e),o=Di-r,a=e>=t.at;i.push(t.target.x,0,t.target.z,Hc(t.axis)),i.part("path",6803067,t.gap,.063,0,.89,1,Di*2);for(const c of ui){i.box(13238169,t.gap+c*.83,.077,0,.081,.028,Di*2);for(let l=-3;l<=3;l++)i.box(15138749,t.gap+c*.22,.08,l*1.84+n*1.48%1.84,.61,.041,.115,0,c*.7)}for(const c of t.lanes){if(o>0&&(i.part("path",a?12269084:12404262,c,.055,r+o*.5,t.radius*.92,1,o),!a)){i.box(Uo,c,.078,r+s*o*.5,.053,.023,o*s);for(let h=0;h<4;h++)for(const u of ui)i.box(Do,c+u*.14,.087,r+1.2+3.8*h+s*1.28,.38,.025,.085,0,u*.72)}const l=Math.abs(Math.sin(n*16+c*1.7));i.push(c,0,r,0,1.72,0,0),i.shadow(0,0,.53,.72),i.push(0,a?.11*l:0,0,0,1,a?-.12:.08),wn(i,"sheep",n+c,a?1:.12),i.box(Rf,0,.4,.24,.415,.27,.112);for(const h of ui)i.part("gem",Uo,h*.17,.51,.4,.081,.096,.132);if(i.pop(),a)for(let h=0;h<3;h++){const u=(n*3+h*.337)%1;i.part("rock",14858865,Math.cos(h*4)*.26,.06+.24*u,-.34-.77*u,.125*(1-u))}i.pop()}i.pop()}function yv(i,t,e,n){const s=Tu,r=e>=t.at,o=Bt((e-t.at)/t.duration,0,1),a=r?Bt(Math.min(o*6+.19,(1-o)*5),0,1):n*.16;i.push(t.target.x,0,t.target.z);for(let c=0;c<2;c++){i.push(0,0,0,c*pt/2),i.part("path",r?7877396:Rf,0,.061,0,t.radius,1,2*s);for(const l of ui)i.box(Uo,t.radius*l,.072,0,.065,.024,2*s),i.box(Do,t.radius*l,.085,0,.083,.031,2*s*n);for(let l=-10;l<=10;l++){const h=.31*Math.sin(l*2.62),u=l*s/10;if(i.box(5384219,h,.064,u,.184,.058,.95,0,Math.sin(l*1.92)*.64),!(!r&&Math.abs(l)%2))for(const f of ui){const d=(.47+f*h*.5)*t.radius,g=a*(1.51+.44*Math.sin(l*3.74+f));i.part("rock",l%2?6370591:8606001,d*f,.06,u,.35,.12+.19*a,.42,0,l),i.part("cone",l%2?10826268:7680025,d*f,g*.47,u,.245,g,.254,.09*Math.sin(l),0,-f*.34),i.part("cone",16764019,f*(d+g*.26),g*.76,u,.107,g*.44,.11,.09*Math.sin(l),0,-f*.34)}}i.pop()}for(let c=0;c<4;c++){i.push(0,0,0,pt*.25+c*pt*.5);for(const l of ui)i.box(Do,.23*l,.094,t.radius*1.45+.68+n*.35,.62,.047,.115,0,l*.67);i.pop()}i.pop()}function Sv(i,t,e,n){for(const s of t.rays){const r=t.at+s.delay-e;if(r>0){if(s.delay&&r>43)continue;i.push(t.origin.x,0,t.origin.z,Hc(s));const o=go;i.part("path",10046498,0,.064,o*.5,t.radius*.63,1,o),i.box(15071863,0,.078,o*.5*n,.058,.033,o*n);for(const a of ui)i.box(Do,.126*a,.084,o*n-.055,.33,.027,.085,0,a*.77);i.pop()}else if(t.live(s,e)){const o=t.dart(s,e);i.push(o.x,0,o.z,Hc(s)),i.shadow(0,0,.28,.71),i.part("gleam",15400837,0,.098,0,t.radius,1,t.radius),i.part("leaf",6366521,0,.65,0,.195,.23,.81),i.part("cone",15007607,0,.65,.43,.14,.81,.14,pt/2);for(let a=0;a<4;a++)i.part("gem",a%2?9817880:14483326,Math.sin(a*4)*.11,.63,-.26-a*.27,.169-a*.031);i.pop()}}}function bv(i,t,e,n,s){const r=e>=t.at,o=t.radius,a=Bt((e-t.at)/t.duration,0,1);i.push(t.target.x,0,t.target.z),i.part("danger",937812,0,.059,0,o,1,o),i.part("gleam",r?16748874:Uo,0,.076,0,o,1,o),i.part("gleam",12843237,0,.082,0,o*s,1,o*s);for(let c=0;c<4;c++){const l=c*pt/2+n*2.85;for(let u=0;u<14;u++){const f=l-u*.124,d=o*(.12+u*.0605);i.push(Math.sin(f)*d,0,Math.cos(f)*d,f),i.part("leaf",u%4===0?14942199:6669232,0,.106+.03*Math.cos(n*5+u),0,.31,.03,.088,0,.32),i.pop()}i.push(0,0,0,c*pt/2+pt*.25);const h=o+1.7-n*1.63%1.36;for(const u of ui)i.box(12386285,.19*u,.087,h,.53,.028,.086,0,-u*.72);i.pop()}if(r)for(let c=0;c<18;c++){const l=2*pt*c/18,h=o*(.93-a*.66),u=Math.sin(a*pt)*1.52+.06;i.push(Math.sin(l)*h,0,Math.cos(l)*h,l),i.part("cone",c%2?12514790:8506062,0,u*.5,0,.29,u,.32,-.47),i.part("gem",14811121,0,u*1.32,-u*.42,.109),i.pop()}i.pop()}function wv(i,t,e,n,s){const r=Bt(1-(t.at-e)/s,0,1);switch(t.kind){case"ram":return Mv(i,t,e,n,r);case"boar":return yv(i,t,e,r);case"scorpion":return Sv(i,t,e,r);case"croc":return bv(i,t,e,n,r)}}const So=16770735,Cf=16774094,oi=2825496,Xi=15380551,Io=12664352,pn=[-1,1];function Ev(i,t,e,n){i.push(0,0,0,0,1.38),wn(i,"sheep",t,Math.abs(e)),i.box(Io,0,.405,.265,.473,.35,.12);for(const s of pn){i.push(.21*s,.54,.43,pt/2,n?1.35:1);for(let r=0;r<7;r++){const o=-.68+r*.81,a=.184-r*.011;i.part("gem",n?r%2?16767605:Xi:r%2?12423260:10317886,Math.sin(o)*a,Math.cos(o)*a,s*r*.017,.102-r*.008)}i.pop()}i.pop()}function Tv(i,t,e,n,s){const r=n?5649195:7685175,o=3482666;for(const a of pn)for(const c of pn)i.push(.229*a,.355,.34*c,0,1,e*c*a*.56),i.part("gem",r,0,-.111,0,.118,.188,.127),i.part("soft",oi,0,-.31,.021,.125,.119,.174),i.pop();i.push(0,.48+Math.abs(e)*.048,0,0,1,s?.19:0),i.part("gem",r,0,0,-.09,.408,.398,.651),i.part("gem",n?8143919:9917242,0,.028,.29,.41,.437,.428);for(let a=0;a<6;a++)i.part("leaf",a%2?o:4663338,0,.297+a*.028,-.415+a*.161,.128,.12+a*.011,.221,-.61);i.line(oi,0,.118,-.61,.07,.26,-.886,.037),i.part("leaf",o,.07,.26,-.89,.06,.099,.079),i.push(0,0,.551,Math.sin(4*t)*.05),i.part("gem",r,0,0,.072,.341,.306,.342),i.part("soft",6501934,0,-.058,.302,.381,.247,.339,.21),i.part("soft",11427912,0,-.09,.471,.322,.198,.088);for(const a of pn)i.part("bead",oi,a*.075,-.088,.516,.029,.048,.014),i.part("leaf",o,a*.239,.239,.006,.131,.226,.109,-.34,0,-a*.54),i.part("gem",oi,a*.234,.075,.257,.084,.064,.071),i.part("bead",s?16731937:Xi,a*.249,.078,.306,.044),i.line(So,a*.142,-.126,.307,a*.31,-.016,.398,.096,!0),i.part("cone",Cf,a*.329,.093,.398,.077,n?.42:.265,.087,-.18,0,-a*.19);i.pop(),i.pop()}function Av(i,t,e,n,s){const r=n?2643787:4679479,o=n?7115891:8886086;for(let a=1;a<=6;a++){const c=.365-.049*a;i.part("gem",a%2?r:o,Math.sin(t*4-a*.62)*a*.045,.11+c*.31,-.35-a*.178,c,c*.61,.271)}i.part("gem",r,0,.235,0,.439,.251,.831);for(const a of pn){for(const c of pn){const l=.42*c+e*a*c*.114;i.line(r,.281*a,.21,l,.52*a,.112,l-.114,.157,!0),i.part("gem",r,.543*a,.065,l,.106,.079,.169)}for(let c=0;c<6;c++)i.part("leaf",c%2?o:6521161,.153*a,.445-Math.abs(c-3)*.026,-.59+c*.193,.111,.134,.198,-.61)}i.push(0,.17,.57,Math.sin(t*3)*.069),i.part("soft",13741927,0,-.062,.321,.499,.13,.876),i.box(7812662,0,.008,.326,.441,.034,.8),i.push(0,0,0,0,1,s?-.53:-.112),i.part("soft",r,0,.123,.288,.546,.192,.958);for(const a of pn){i.part("gem",o,.223*a,.221,.01,.118),i.part("bead",Xi,a*.23,.26,.085,.074),i.part("bead",oi,a*.23,.28,.131,.021,.063,.031),i.part("bead",oi,a*.131,.213,.669,.037);for(let c=0;c<5;c++)i.part("cone",Cf,.241*a,.005,.22+c*.113,.046,c%2?.109:.162,.046,pt)}i.pop(),i.pop()}function Rv(i,t,e,n,s){const r=n?6562617:9910564,o=n?11876648:12671530;for(const a of pn){for(let c=0;c<4;c++){const l=(c-1.5)*.183,h=Math.sin(t*12+c)*e*.1;i.line(r,a*.183,.173,l,a*.464,.27,l+h,.065,!0),i.line(oi,a*.46,.27,l+h,a*.65,.011,l*1.55+h,.046,!0)}i.push(a*.318,.185,.246,a*(.3+Math.sin(t*4)*.171)),i.line(r,0,0,0,0,.045,.324,.117,!0),i.part("gem",o,0,.058,.417,.192,.165,.242);for(const c of pn)i.part("leaf",r,.098*c,.063,.657,.072,.077,.237,0,-c*.22);i.pop()}for(let a=0;a<5;a++)i.part("gem",a%2?r:o,0,.237,-.37+a*.183,.324,.192,.253);for(const a of pn)i.part("bead",Xi,a*.123,.352,.492,.047);i.push(0,0,-.47,Math.sin(t*3)*.18);for(let a=0;a<7;a++){const c=a*.523;i.part("gem",a%2?r:o,0,.682-.416*Math.cos(c),-.417*Math.sin(c)+c*.133,.147-a*.007)}i.part("gem",s?15071353:7902771,0,1.08,.439,.171),i.part("cone",oi,0,.946,.577,.087,.391,.087,2.44),i.pop()}function Cv(i,t,e,n){const s=Bt(1-(t.until-n)/t.windup,0,1),r=s>.75?15805450:Io;if(t.attack==="rush"){i.push(t.x,0,t.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;i.part("path",r,0,.062,o/2,t.r,1,o);for(const a of pn){i.box(So,a*t.r,.076,o/2,.033,.021,o);for(let c=1;c<o;c++)i.box(So,.129*a,.079,c+s*.84,.35,.013,.069,0,a*.65)}i.pop()}else for(const o of t.marks){const a=t.reach;if(i.part("danger",r,o.x,.081,o.z,a,1,a),i.part("gleam",So,o.x,.089,o.z,a,1,a),i.part("gleam",16762986,o.x,.09,o.z,a*s,1,a*s),t.submerged){for(let c=0;c<2;c++){const l=a*((e*1.7+c*.5)%1);i.part("gleam",12642778,o.x,.095,o.z,l,1,l)}for(const c of pn)i.part("gem",3360044,o.x+c*.215,.15,o.z,.144),i.part("gem",Xi,o.x+c*.215,.238,o.z+.055,.062)}else if(t.attack==="acid"&&s>.36){const c=(s-.36)/.64;i.orb(11850820,t.x+(o.x-t.x)*c,.18+Math.sin(c*pt)*2.63+.86*(1-c),t.z+(o.z-t.z)*c,.196)}}}function lu(i,t,e,n){const s=t.mode==="tell",r=t.mode==="charge"&&!t.skill;t.skill?wv(i,t.skill,n,e,t.windup):s&&Cv(i,t,e,n);let o=t.x,a=t.z,c=0;if(t.submerged){const d=Bt(1-(t.until-n)/t.windup,0,1),g=Bt(d*1.38,0,1);o+=(t.end.x-t.aim.x*t.jawOffset-t.x)*g,a+=(t.end.z-t.aim.z*t.jawOffset-t.z)*g,c=Math.min(1,Math.sin(Math.PI*d)*1.7)*t.r*.84,i.part("danger",3237724,o,.04,a,1.67*t.r,1,1.27*t.r);for(let x=0;x<8;x++){const m=(.92+.44*Math.sin(e*10+x))*t.r;i.part("gem",13298907,o+Math.sin(x*2.4)*m,.07+.07*Math.cos(x+e*15),a+Math.cos(x*2.4)*m,.062)}}const l=t.guardian,h=Math.sin(e*(r?27:12)+t.id)*(r?1:s?.21:.55),u=(l?1.75:1)*(t.kind==="croc"?.91:1),f=t.kind==="croc"?Bt((n-t.sweepAt+11)/17,0,1)*pt*2:0;if(i.push(o,0,a,Math.atan2(t.aim.x,t.aim.z)+f,u),i.shadow(0,0,.54,t.kind==="croc"?1.24:.81),l&&!t.submerged&&i.part("gleam",t.phase===2?Io:Xi,0,.056,0,.85,1,.85),i.push(0,-c+(t.mode==="emerge"?-Math.max(0,(t.until-n)/55):0)+Math.abs(h)*.056,0,0,1,t.hurt>3?-.16:s&&t.attack==="rush"?.15:0),t.kind==="ram"?Ev(i,e,h,l):t.kind==="boar"?Tv(i,e,h,l,s):t.kind==="croc"?Av(i,e,h,l,s||t.mode==="recover"):Rv(i,e,h,l,s),l){const d=t.kind==="croc"?.47:t.kind==="boar"?.976:t.kind==="ram"?1.04:.49;i.push(0,d,t.kind==="croc"?.55:t.kind==="scorpion"?.29:.42);const g=t.phase===2?16740892:Xi;i.part("hive",g,0,0,0,.218,.097,.218);for(let x=0;x<5;x++){const m=x*2*pt/5;i.part("cone",g,Math.sin(m)*.185,.124,Math.cos(m)*.185,.102,.229,.102,.17,m)}i.part("gem",Io,0,.067,.199,.061),i.pop()}if(i.pop(),r||s&&t.attack==="rush")for(let d=0;d<6;d++){const g=(e*3+d*.234)%1;i.part("rock",d%2?13610089:14993801,(d%2?1:-1)*(.35+g*.17),g*.31,-.6-g*(r?1.13:.34),.125*(1-g))}i.pop()}function Pv(i,t,e,n){for(const s of t.world.pools){const r=s.r*Bt((s.until-t.tick)/24,0,1);i.part("danger",7439135,s.x,.047,s.z,r,1,r),i.part("gleam",14017100,s.x,.049,s.z,r,1,r);for(let o=0;o<5;o++){const a=(e*1.7+o*.621)%1;i.orb(12836691,s.x+Math.sin(o*3.6)*r*.65,.07+a*.3,s.z+Math.cos(o*3.6)*r*.65,.109*(1-a))}}for(const s of t.world.animals)s.hp>0&&n(s.x,s.z,s.mode==="tell"?10:2)&&lu(i,s,e,t.tick);t.world.chief&&lu(i,t.world.chief,e,t.tick)}const Vc=16768648,hu=12707827;function Lv(i,t,e){for(const n of t.encounters.weather.ice){const s=n.at-t.tick,r=n.r;if(i.push(n.x,0,n.z),s>0){const o=1-s/Ha;i.part("danger",12989213,0,.052,0,r,1,r),i.part("gleam",Vc,0,.055,0,r,1,r),i.part("gleam",16774083,0,.058,0,o*r,1,o*r);for(let a=0;a<4;a++){const c=a*pt/2;i.box(Vc,Math.sin(c)*r,.066,Math.cos(c)*r,.095,.027,.31,0,c)}if(s<41){const a=.17+7.8*(1-(1-s/41)**2);i.part("gem",hu,0,a,0,r*.53,r*.71,r*.53,e*6,n.x,e*3),i.part("glint",16777215,.21,a+.24,.26,.28,.26,1,-1,0,e),i.line(15399679,0,a+.38,0,.1,a+1.95,0,.06,!0)}}else{const o=(r+.14)*Bt((168+s)/18,0,1);i.part("danger",3758429,0,.034,0,o,1,o),i.part("gleam",11589578,0,.043,0,o,1,o);for(let a=0;a<5;a++){const c=Bt(-s/30,0,1),l=a*2.4+n.z,h=c*o*(.52+a%3*.23),u=.14*(1-.56*c);i.part("rock",hu,h*Math.sin(l),u+Math.sin(pt*c)*(.71+a*.16),h*Math.cos(l),u,u,u,c*5,l)}}i.pop()}}function Uv(i,t,e,n){for(const s of t.world.traps){if(!n(s.x,s.z,3))continue;i.push(s.x,0,s.z,s.offset);const r=s.r,o=s.kind==="bog",a=s.kind==="vent",c=Au(s,t.tick),l=c>=179,h=o?4808485:a?c>115?12859156:6170907:9122848;i.part("danger",h,0,.021,0,r,1,r),i.part("gleam",o?12372572:a&&c>115?16751160:7616288,0,.035,0,r,1,r);for(let u=0;u<13;u++){const f=u*2.4,d=r*(.22+u%5*.176),g=Math.sin(f)*d,x=Math.cos(f)*d;if(o)if(u%3){const m=(e*.5+u/7)%1,p=Math.sin(pt*m)*.119;i.part("gem",u%2?12508755:13757085,g,.028+m*.113,x,p,p*.7,p)}else{i.push(Math.cos(f)*r,0,Math.sin(f)*r,f);for(let m=-1;m<2;m++)i.part("leaf",m?6843942:11707202,.11*m,.21,0,.091,.077,.59,1.05,f,m*.5);i.pop()}else if(a){if(i.part("rock",u%2?6765612:8802617,Math.sin(f)*r*.85,.049,Math.cos(f)*r*.85,.26,.16,.2,0,f),c>115){const m=(e*2+u*.24)%1;i.part("cone",u%2?15290648:16759347,g,l?m*.86:.07,x,l?.24:.08,l?1+m:.12,l?.24:.08,.08,f)}}else i.part("leaf",u%2?4671777:7365153,g,.12,x,.36,.16,.63,.18,f),i.part("cone",12138528,g,.26,x,.123,.55,.123,.39,f),i.part("cone",Vc,g+Math.sin(f)*.09,.47,x+Math.cos(f)*.09,.061,.23,.061,.39,f)}i.pop()}Pv(i,t,e,n),Lv(i,t,e),vv(i,t)}const Dv=new L(0,1,0),bi=new L,uu=new Qe,fu=new Qe,Mr=16764245,Un=16773313,Iv=7954741;function kv(i,t){const e=t.player;uu.fromArray(e.rot);for(const{o:n,local:s}of t.harvest.cargo){if(bi.fromArray(s).applyQuaternion(uu),bi.y<-.42)continue;const r=Bt((.17-bi.y)/.59,0,1),o=e.r*.916-r*r*n.size*1.5;fu.setFromUnitVectors(Dv,bi),i.push(e.x+o*bi.x,e.r+o*bi.y,e.z+o*bi.z,0,1,0,0,fu),Bc(i,{...n,x:0,z:0},100,100),i.pop()}}function Nv(i,t,e){for(const n of t.harvest.scars)if(e(n.x,n.z,2)){i.push(n.x,0,n.z,n.yaw),i.shadow(0,0,n.size*.83,n.kind==="fence"?.2:n.size*.56);for(let s=0;s<5;s++)i.part("leaf",s%2?Iv:ai[n.kind].color,Math.sin(s*2.21)*n.size*.47,.014,.2*Math.cos(s*3),.041,.016,.128,0,s*4.5);i.pop()}for(const{o:n,tick:s}of t.harvest.debris){const r=Bt((t.tick-s)/40,0,1),o=ai[n.kind].color,a=n.kind==="keg";for(let c=0;c<16;c++){const l=c*2.4+n.x,h=(.21+c%5*.34+Number(a))*(.23+r*1.6),u=.086+Math.max(0,Math.sin(pt*r))*(.44+c%6*.244),f=1-r*r;i.part(c%2?"block":"rock",c%4===0?Un:o,n.x+h*Math.sin(l),u,n.z+h*Math.cos(l),.075*f,.053*f,(c%2?.36:.081)*f,r*9+c,l,r*5)}r<.6&&i.part("gleam",a?16745263:Un,n.x,.033,n.z,.37+r*2.9,1,.37+r*2.9)}}function zv(i,t,e){const n=t.player,s=n.rush;if(!s&&n.wind<Es)return;const r=s?s.power:Yc(n),o=r===1?Mr:Un,a=.047*Math.cos(e*12),c=n.r+.1+a;if(i.part("gleam",o,n.x,.048,n.z,c,1,c),s){for(let h=0;h<11;h++){const u=.41+h%3*.197+(e*6+h*.113)%1,f=(h%2?1:-1)*(.53+h%5*.12)*n.r,d=n.x-s.dir.z*f-s.dir.x*n.r*.71,g=n.z+s.dir.x*f-s.dir.z*n.r*.71,x=n.r*(.21+h%4*.29);i.line(h%2?Mr:Un,d,x,g,d-u*s.dir.x,x,g-u*s.dir.z,.023,!0)}return}i.push(n.x,0,n.z,Math.atan2(n.fx,n.fz));const l=Eu(r);i.part("path",15119449,0,.03,l/2,n.r*.85,1,l);for(const h of[-1,1]){i.box(o,h*n.r*.85,.042,l/2,.022,.015,l);for(let u=n.r+e*1.3%.7;u<l-.44;u+=.7)i.box(o,h*.119,.056,u,.303,.013,.063,0,h*.64);i.box(o,h*.214,.056,l-.152,.571,.023,.115,0,h*.67)}i.pop();for(let h=0;h<14;h++){const u=h*2.4+e,f=(h/14+e*1.64)%1,d=n.r+.92*(1-f);i.part("leaf",o,n.x+Math.sin(u)*d,f*n.r,n.z+Math.cos(u)*d,.034,.044,.19,-.32,u)}}function Fv(i,t,e){const{charge:n,pieces:s}=t.encounters.traffic;for(const f of s){const d=t.tick-f.born,g=Bt(d/27,0,1),x=f.from.x+(f.x-f.from.x)*g,m=f.from.z+(f.z-f.from.z)*g;i.push(x,0,m,d*.057);const p=.25+.04*Math.sin(e*(d>235?24:8));i.part("gleam",Mr,0,.046,0,p,1,p),i.push(0,(1-g)*.41+.94*Math.sin(g*pt),0,0,1.44),Go(i,"pat"),i.part("glint",Un,0,.37,0,.107,.107,1,-1,0,e),i.pop(),i.pop()}if(!n||n.phase==="clear")return;const r=Math.atan2(n.dir.x,n.dir.z),o=n.phase==="tracking",a=n.phase==="running",c=n.kind==="tractor",l=o?16756264:14034190,h=n.length-n.travel,u=n.at(0);if(h>0&&!n.outcome){i.push(u.x,0,u.z,r),i.part("path",l,0,.037,h/2,n.width,1,h);for(const f of[-1,1]){i.box(l,f*n.width,.049,h/2,.062,.012,h);for(let d=.82+e*(o?1.4:3.7)%1.62;d<h;d+=1.62)i.box(o?16768901:Un,f*.225,.062,d,.59,.014,.115,0,f*.66)}i.pop()}for(const f of n.offsets){const d=n.at(f);i.push(d.x,0,d.z,r);const g=Math.sin(e*32+f);c?(i.push(0,o?g*.018:0,0,pt,.55),Af(i,n.travel*1.8),i.pop()):(i.shadow(0,0,.41,.68),i.push(0,a?Math.abs(g)*.096:0,0,0,.87,a?g*.098:0),wn(i,"cow",e*(a?1.9:1)+f,1),i.pop());for(let x=0;x<(a?8:3);x++){const m=(e*(a?3.3:1.7)+x*.38)%1,p=(x%2?1:-1)*(c?.63:.27),S=(1-m)*(a?.21:.097);i.part("rock",x%3?15454876:11901545,p*(.96+m*.71),.135+m*.46,-n.radius-m*(a?1.72:.58),S)}i.pop()}}function Ov(i,t,e){const n=t.encounters,s=n.active,r=t.player,o=t.tick-n.began;if(s){if(s==="storm"){for(let a=0;a<125;a++){const c=(a*.381+e*1.74)%1,l=r.x+Math.sin(a*75)*11+c,h=r.z+Math.sin(a*43)*11;i.line(15723213,l,4-c*4,h,l-.126,4.46-c*4,h,.014,!0),c>.93&&i.part("gleam",Un,l,.036,h,.111,1,.081)}return}for(const[a,c]of n.points.entries()){if(c.gone)continue;const{x:l,z:h}=c,u=Math.max(0,c.delay-o);if(u>45)continue;const f=(s==="swarm"?.22:.49)+.052*Math.cos(e*6+a);if(i.part("gleam",s==="swarm"?11748644:Mr,l,.027,h,f,1,f),s==="swarm"){if(u)continue;i.push(l,.31+Math.sin(e*9+a)*.093,h,c.a+pt,1.88),yl(i,e+a),i.pop()}else if(s==="shower")i.push(l,3*(u/45)**2,h,0,1.45),Go(i,"pat"),i.part("glint",Mr,0,.39,0,.123,.123,1,-1,0,e),i.pop();else{if(i.push(l,0,h,c.a),i.shadow(0,0,.49,.48),s==="gold"){wn(i,"gold",e,1,!1,!0);for(let d=0;d<4;d++)i.part("glint",Un,.39*Math.sin(e*4+d*1.57),.52+.16*Math.sin(e*6+d),.41*Math.cos(e*4+d*1.57),.065,.065,1,-.89,-c.a)}else{i.part("gem",10248757,0,.29,-.11,.295,.298,.291),i.part("tegmen",4668225,0,.211,.21,.197,.144,.272),i.part("mantle",6767157,0,.163,.43,.181,.118,.111);for(const d of[-1,1]){for(let g=0;g<3;g++)i.line(3220001,d*.1,.19,.15+g*.097,d*.316,.017,.12+g*.176+.052*Math.sin(e*22+d*g),.027);i.part("gem",Un,d*.11,.22,.5,.026)}}i.pop()}}}}function Bv(i,t,e,n){const s=t.player;Nv(i,t,n),Uv(i,t,e,n),Ov(i,t,e),Fv(i,t,e),zv(i,t,e);for(let r=0;r<s.forms.flock*2;r++){const o=t.fire.bird(r);i.push(o.x,0,o.z,t.tick*.039+r*pt/s.forms.flock+pt*.5,.61),wn(i,"hen",e+r,1),i.pop()}for(const r of t.fire.eggs)i.orb(Un,r.x,.34+.61*Math.sin(r.age/16*pt),r.z,.077);for(const r of t.fire.clouds){const o=(.62+s.forms.gas*.22)*Math.min(1,(r.until-t.tick)/38);i.part("danger",6978612,r.x,.031,r.z,o,1,o);for(let a=0;a<3;a++){const c=(e+a*.31+r.z+50)%1;i.part("gem",11648076,r.x+.4*Math.sin(a*2),c*.48,r.z+.42*Math.cos(a*2),.082*o*(1-c))}}kv(i,t)}const Ci=16773053,Da=11743512,Hv=4007450;function Vv(i,t,e){const n=t.until-e<18,s=n?14235667:12011556;if(t.attack==="rush"){const{x:r,z:o}=t.start,a=Math.atan2(t.aim.x,t.aim.z);i.push(r,0,o,a),i.part("path",s,0,.023,t.reach/2,t.r,1,t.reach||.001);for(const c of[0,t.reach])i.part("danger",s,0,.022,c,t.r,1,t.r);for(const c of[-1,1])i.box(Da,c*t.r,.033,t.reach/2,n?.049:.024,.009,t.reach||.001),t.reach>1&&i.box(15245402,c*.19,.034,t.reach-.41,.47,.009,.056,0,c*.64);i.pop()}else{const r=t.attack==="acid"?t.end:t;i.push(r.x,0,r.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;if(t.attack==="fan"||t.attack==="slash"){i.part(t.attack,s,0,.021,0,o,1,o);for(const a of[-1,1])i.push(0,0,0,a*t.angle/2),i.box(Da,0,.032,o/2,.038,.01,o),i.pop()}else i.part("danger",s,0,.022,0,o,1,o),i.part("gleam",n?Ci:Da,0,.023,0,o,1,o);i.pop()}}function Gv(i,t,e,n){const s=Math.atan2(-t.aim.x,-t.aim.z),r=t.kind==="king";if(t.mode==="burrow"||t.mode==="emerge"||t.mode==="break"){const a=t.r*(1+.16*Math.sin(12*e));i.part("gleam",7488561,t.x,.021,t.z,a,1,a);for(let c=0;c<7;c++)i.part("rock",7885619,t.x+a*Math.cos(4*c),.06+.13*Math.sin(8*e+c),t.z+a*Math.sin(4*c),a*.22);if(t.mode==="burrow")return}t.mode==="tell"&&Vv(i,t,n);const o=t.mode==="tell"?-.18:t.mode==="recover"?.11:0;if(i.push(t.x,t.mode==="emerge"?-Math.max(0,(t.until-n)/60):0,t.z,s,t.elite?r?2.23:1.55:t.r*6.79,o),t.elite){if(_f(i,e,t.hurt>3?[11300940,16768412]:r?[3220257,t.phase===1?5522237:8862760]:[5713953,9324848],e*11,t.mode==="charge"?1:.42),r){for(const a of[-1,1])t.phase===1?(i.box(12949606,a*.119,.405,.13,.027,.026,.241,.04,-a*.27,-a*.37),i.box(13412725,a*.073,.397,-.192,.024,.026,.147,-.29,a*.21)):i.box(15899477,a*.107,.404,.124,.026,.027,.124,0,a*.33,-a*.43),i.part("cone",10779472,.184*a,.391,-.11,.062,.229,.061,-.34,0,-a*.54),i.part("gem",16028994,.132*a,.267,-.341,.035,.02,.036);i.part("horn",3418151,0,.147,-.558,.182,.394,.333),i.box(11440741,0,.461,-.863,.071,.048,.073,.37)}}else{if(Mf(i,e+t.id),t.kind==="guard"){i.part("neck",9519145,0,.112,-.07,.081,.068,.092);for(const a of[-1,1])i.line(12683345,.04*a,.087,-.136,.024*a,.163,-.218,.023,!0)}t.kind==="spit"&&(i.part("gem",7636789,0,.133,.112,.086,.087,.096),i.part("rock",14143621,0,.203,.113,.042)),i.shadow(0,0,.13,.2)}i.pop()}function Wv(i,t,e,n){for(const r of t.items){if(r.taken||r.reserved||!n(r.x,r.z))continue;const o=r.kind==="hen"||r.type==="animal",a=!o&&r.type!=="food",c=a?.066+.045*Math.sin(4*e+r.id):0;a&&(i.part("gleam",t.player.u>=r.need?Ci:9664072,r.x,.022,r.z,.449,1,.449),i.shadow(r.x,r.z,.48,.48)),i.push(r.x,c,r.z,o?r.angle:a?.37+.32*Math.sin(e+r.id):r.id*1.71,o||a?Ml(r.kind):1),a||i.shadow(0,0,r.r*1.3,r.r*1.61),o?wn(i,r.kind,e+r.id,r.kind==="hen"&&t.henState!=="idle"?1:.13,!!t.peck,t.henState==="flee"&&r.kind==="hen"):a?Nc(i,r.kind,e):Go(i,r.kind),i.pop()}for(const r of t.horde.list)n(r.x,r.z,r.elite?8:1)&&Gv(i,r,e,t.tick);let s=0;for(const r of t.fire.shots){const o=r.kind,a=Math.atan2(-r.d.x,-r.d.z),c=r.age/r.life;if(!(r.age>r.life))if(o==="venom"||o==="hive"){if(++s>5)continue;i.push(r.x,.49+.196*Math.sin(e*12+r.index),r.z,a,1.37),yl(i,e+.31*r.index),o==="venom"&&i.part("gem",10004794,0,0,.095,.059),i.pop()}else if(o==="hen"||o==="bombEgg"){i.push(r.x,.364+(o==="hen"?.22*Math.max(0,1-c):1.42*Math.sin(pt*c)),r.z,a,o==="hen"?1:1.54),i.orb(Ci,0,0,0,.063,.068,.095);for(const l of[-1,1])i.line(Ci,.027*l,0,.11,.03*l,0,.57,.013,!0);o==="bombEgg"&&i.line(Hv,0,.04,0,.074,.166,0,.014),i.pop()}else{const l=!!r.speed;i.push(r.x,l?0:.27+1.4*Math.sin(c*pt),r.z,a+pt/2,l?.68:.54),Nc(i,o,e*4),i.pop()}}for(const r of t.fire.flashes){const o=r.life/r.total,a=r.r*(1-.48*o);if(r.kind==="hit"){const c=r.r*(.85+.58*o)*Math.min(1,3*o);i.part("glint",12934194,r.x,.334,r.z,c,c,1,-.88,0,.29),i.part("glint",16773045,r.x,.357,r.z,c*.75,c*.75,1,-.88,0,.27);for(let l=0;l<4;l++){const h=l*1.64+r.x,u=r.r*(1.12+(1-o)*1.61);i.part("rock",l%2?16768138:9851953,r.x+Math.cos(h)*u,.23+.23*(1-o),r.z+Math.sin(h)*u,.052*o)}}else if(r.kind==="rod"||r.kind==="storm"){const c=r.to;let l=r.x,h=r.z;for(let u=1;u<=5;u++){const f=r.x+(c.x-r.x)*u/5+(u<5?.096*Math.sin(u*4):0),d=r.z+(c.z-r.z)*u/5;i.line(16772516,l,.39,h,f,.39,d,.024*o+.006),l=f,h=d}}else{const c=r.kind==="mushroom"||r.kind==="venom",l=c?9146439:r.kind==="barrel"||r.kind==="bombEgg"?13723437:Ci;i.part("gleam",l,r.x,.04,r.z,a,1,a),(c||l!==Ci)&&i.part("danger",l,r.x,.028,r.z,a,1,a);for(let h=0;h<12;h++){const u=h*pt/6+o;i.part("leaf",l,r.x+a*Math.sin(u),.099+.39*o,r.z+a*Math.cos(u),.033,.052,.26*o,0,u+(r.kind==="wind"?pt/2:0))}}}if(t.player.immune&&t.player.immune<60&&t.tick%12<7){const r=t.player;i.part("gleam",Ci,r.x,.033,r.z,r.r*1.04,1,r.r*1.04)}}const wi=74;function Xv(){const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d"),e=cn(47);t.fillStyle="#74502c",t.fillRect(24,0,80,512);for(let s=0;s<520;s++){t.globalAlpha=.24+e()*.54;const r=e()>.5?12+e()*14:99+e()*14;t.fillRect(r,e()*546-32,1+e()*6,2+e()**3*62)}t.globalCompositeOperation="destination-out";for(let s=0;s<380;s++)t.globalAlpha=.06+e()*.23,t.fillRect(e()*128,e()*572-60,.6+e()*6,2+e()*59);const n=new ol(i);return n.colorSpace=on,n.wrapT=lr,n}class Yv{points=[];geo=new ke;pos=new Je(new Float32Array(wi*6),3);uv=new Je(new Float32Array(wi*4),2);color=new Je(new Float32Array(wi*8),4);mesh=new $e(this.geo,new Zi({map:Xv(),vertexColors:!0,transparent:!0,opacity:.58,side:dn,depthWrite:!1}));constructor(){this.geo.setAttribute("position",this.pos),this.geo.setAttribute("uv",this.uv),this.geo.setAttribute("color",this.color);const t=[];for(let e=2;e<wi*2;e+=2)t.push(e-2,e-1,e,e,e-1,e+1);this.geo.setIndex(t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2}update(t,e,n,s,r){if(r&&(this.points=[]),s&&this.points.length===0)for(let o=wi-1;o>=0;o--){const a=o/(wi-1);this.points.push({x:t-6.29*a+1.58*Math.sin(a*3.82)*a,z:e+4*a+6*a*a,r:.56,d:(1-a)*12})}if(!s){const o=this.points.at(-1),a=o?Math.hypot(t-o.x,e-o.z):0;(!o||a>.096)&&(this.points.push({x:t,z:e,r:n*.84,d:(o?.d??0)+a}),this.points.length>wi&&this.points.shift())}for(let o=0;o<this.points.length;o++){const a=this.points[o],c=this.points[o-1]??a,l=this.points[o+1]??a,h=l.x-c.x,u=l.z-c.z,f=o/(this.points.length-1||1),d=a.r*(.31+.53*f)/(Math.hypot(h,u)||1);for(let g=0;g<2;g++){const x=2*o+g,m=(g*2-1)*d;this.pos.setXYZ(x,a.x+u*m,.006,a.z-h*m),this.uv.setXY(x,g,a.d*.47),this.color.setXYZW(x,1,1,1,Math.sqrt(f))}}this.geo.setDrawRange(0,Math.max(0,this.points.length-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=this.color.needsUpdate=!0}}const qv=new L(7.25,8.9,-2.84);class Zv{scene=new cp;cam=new ml(-4,4,4,-4,.1,120);renderer;sun=new Jp(16774633,3.06);grass=cu(!1);road=cu(!0);farmSet=Ba(!1).filter(t=>!bu(t)&&Math.abs(t.x)<12&&Math.abs(t.z)<16);trackSet=Ba(!0);p=new W_;trail=new Yv;staged=!1;w=0;h=0;span=0;time=0;fixture=!1;low=!1;race=!1;dust=[];rnd=cn(1022);lastDust=0;constructor(t){this.renderer=new N_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jc,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=.36,Object.assign(this.sun.shadow.camera,{near:.2,far:85}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.015,this.scene.background=new ne(11642472),this.scene.add(this.p.group,this.trail.mesh,this.grass,this.road,new jp(16774887,16768188,1.16),this.sun,this.sun.target),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.low?1:1.5)),this.renderer.setSize(this.w,this.h,!1),this.span=0}quality(t){this.low=t,t&&(this.dust.length=0),this.sun.castShadow=!t,this.renderer.shadowMap.enabled=!t,this.scene.traverse(e=>{e instanceof $e&&(e.material.needsUpdate=!0)}),this.resize()}effect(t,e=.42){if(t.kind==="ouch"||t.kind==="fallen"||t.kind==="erode"){const s=this.low?6:t.kind==="fallen"?25:Math.min(18,5+Math.ceil(-t.delta/40));for(let r=0;r<s;r++){const o=this.rnd()*2*pt,a=1.4+this.rnd()*2.7;this.dust.push({x:t.x+Math.cos(o)*e*.9,z:t.z+Math.sin(o)*e*.9,vx:Math.cos(o)*a,vz:Math.sin(o)*a,y:Math.max(.22,e*(.65+this.rnd()*.6)),t:0,color:r%3===0?11631431:6897959})}return}if(this.low||!["kill","pickup","bonus","hen","break","won","fuse","repel","spill"].includes(t.kind))return;const n=t.kind==="hen";for(let s=0;s<(["won","break","fuse","spill","repel"].includes(t.kind)?25:n?7:5);s++)this.dust.push({x:t.x,z:t.z,vx:this.rnd()*3-1.5,vz:this.rnd()*3-1.5,y:.5+this.rnd()*.6,t:0,color:n?16777215:t.kind==="kill"||t.kind==="break"||t.kind==="spill"?7815975:15189123})}project(t,e,n){const s=new L(t,e,n).project(this.cam);return{x:(s.x+1)*.5*this.w,y:(1-s.y)*.5*this.h}}render(t,e,n){const s=this.p,r=t.player,o=t.phase==="ready",a=this.w/this.h,c=t.mode==="downhill"&&!o,l=this.race!==c||!this.span||o;this.race=c,this.time+=e;const h=this.time;(o||l)&&(this.dust.length=0);const u=!!(t.horde.king||t.world.chief),f=r.r+Math.max(0,md-r.r)*.22,d=c?Math.max(An.escape.minWidthM,a*An.escape.heightM):o?Math.max(An.ready.minWidthM,a*An.ready.heightM):this.fixture?Math.max(zn.minWidth,r.r*2/zn.diameterRatio,a*9.8):u?Math.max(zn.bossWidth,a*14.8,f*7.6):Math.max(a>1?a*14.7:0,zn.minWidth,An.wide.minWidthM,r.r*2/zn.diameterRatio,f*An.wide.widthPerRadius,a*(An.wide.heightM+r.r*An.wide.heightPerRadius)),g=t.encounters.traffic.charge||t.hunts.current||t.world.chief,x=g?Math.max(d,16,a*15.4):r.rush||r.wind>=12?Math.max(d,13.5,a*13):d;this.span=l||this.staged?x:this.span+(x-this.span)*(1-Math.exp(-e/(g?.2:r.wind||r.rush?.age?.14:u?.2:zn.zoomSec)));const m=this.span,p=m/a,S=(c?An.escape.pitchDeg:o?An.ready.pitchDeg:zn.pitch)*pt/180,y=o?a>1?.49:.556:c?t.result?.end==="home"?.54:.622:zn.target[1],v=!c&&r.speed>.03?Math.min(m*.041,.34)*Bt(r.speed/2,0,1):0,T=c?0:r.x+v*r.fx-(o?0:(zn.target[0]-.5)*m),A=r.z-(y-.5)*p/Math.sin(S)+v*r.fz,R=o?1:r.r;this.trail.update(r.x,r.z,r.r,o||this.fixture,o!==this.staged||l&&!o),this.staged=o,Object.assign(this.cam,{left:-m/2,right:m/2,top:p/2,bottom:-p/2}),this.cam.position.set(T,R+40*Math.sin(S),A+40*Math.cos(S)),this.cam.lookAt(T,R,A),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.sun.target.position.set(T,0,A),this.sun.position.copy(qv).multiplyScalar(2.36).add(this.sun.target.position);const U=Math.max(m*.68,p*.94,5);Object.assign(this.sun.shadow.camera,{left:-U,right:U,top:U,bottom:-U}),this.sun.shadow.camera.updateProjectionMatrix(),this.road.visible=c,this.grass.visible=!c,this.grass.position.set(Math.round(T/24)*24,0,Math.round(A/32)*32),s.reset();const w=(_,C,k=1)=>Math.abs(_-T)<m*.5+k&&Math.abs(C-A)<p*.5/Math.sin(S)+k;if(o||this.fixture)lv(s,h,m,p,S,A,R,this.fixture);else for(const _ of c?this.trackSet:this.farmSet)w(_.x,_.z,_.kind==="rock"?.9:_.size*2.6)&&Bc(s,_,r.x,r.z,t);if(!c&&!o){if(!this.fixture)for(const _ of t.harvest.pieces)!_.gone&&w(_.x,_.z,_.size*2.65)&&Bc(s,_,r.x,r.z,t);this.fixture||Bv(s,t,h,w),Wv(s,t,h,w)}if(c&&hv(s,t,h),av(s,r,h,t.tick,n,o?1:0,t.slots),!this.low){if(this.lastDust>h&&(this.lastDust=h),o)for(let _=0;_<9;_++){const C=(h*.59+_*.11)%1;s.part("rock",15718820,r.x-1.56-C*1.32,.076+C*.249,r.z+1.41+C*1.21+.137*Math.sin(32*C+_),.15*(1-C),.128*(1-C),.134*(1-C),_,h)}if(r.speed>1&&h-this.lastDust>(r.boost||r.rush?.024:.098)&&!t.result){this.lastDust=h;const _=Vo(r.r)+Xe*.46;for(const C of[-1,1])this.dust.push({x:r.x-r.fx*_-r.fz*C*(.34*Xe),z:r.z-r.fz*_+r.fx*C*(.34*Xe),vx:C*.51,vz:-r.fz*.46,y:.035,t:0,color:15587240})}}if(this.dust.length){this.dust=this.dust.filter(_=>_.t<.54);for(const _ of this.dust){_.t+=e,_.x+=_.vx*e,_.z+=_.vz*e;const C=_.color===6897959||_.color===11631431,k=Bt(1-_.t/.54,0,1),O=C?Math.max(.04,_.y+_.t*(1.6-12*_.t)):_.y+_.t*(_.y>.1?3.6-_.t*5:.46);_.color===16777215?s.orb(_.color,_.x,O,_.z,.05*k,.158*k,.034*k,h,_.t,h*6):C?s.part("rock",_.color,_.x,O,_.z,.14*k,.1*k,.11*k,_.vx+_.t*5,_.vz):s.part("gem",_.color,_.x,O,_.z,.092*k)}}s.flush(),this.renderer.render(this.scene,this.cam)}}const En={hen:'<path d="M6 20l8 5-4-9 10 6 8 1 7-13 4 1 2-5 3 5 4 2-4 4-3 18-6 5-1 5 5 2h-9v-6h-5l-2 4 3 2h-8l3-8-6-4-9-3 5-1-9-7 8 3Z"/><circle cx="40" cy="14" r="1.4" fill="#453021"/>',hive:'<path d="M15 11q11-15 22 0zm-5 9 4-7h24l4 7zM7 29l2-7h34l2 7zM6 38l1-7h38l1 7H35q-3-10-8 0zm0 2h21v6H6zm29 0h11v6H35z"/>',barrel:'<path d="M10 9q16-8 32 0v5H10zm0 8h32v16H10zm0 19h32v7q-15 6-32 0z"/>',mushroom:'<path d="M5 27C0 7 47-9 48 27q-6 5-14 2l-3-4H20l-2 4q-10 3-13-2ZM21 28h10l3 17-17 1Z"/><circle cx="18" cy="16" r="4" fill="#79543a"/><circle cx="34" cy="21" r="3" fill="#79543a"/>',cactus:'<path d="M20 46V35H8V17h7v10h5V8q5-10 11 0v12h6V11h7v17H31v18Z"/>',wheel:'<circle cx="26" cy="26" r="18" stroke="currentColor" stroke-width="6" fill="none"/><path stroke="currentColor" stroke-width="4" d="M26 9v34M9 26h34M14 14l24 24M38 14 14 38"/>',mill:'<path d="M23 26 8 17 17 4l10 18 10-15 11 10-18 9 15 10-10 11-9-17-9 15-12-10zm1 4h4v19h-4Z"/>',rod:'<path d="M28 3 10 28h12l-4 21 25-31H30l8-15Z"/>',reach:'<path fill="none" stroke="currentColor" stroke-width="9" d="M12 8v20a14 14 0 0 0 28 0V8"/>',speed:'<path d="M17 8h15l-3 18q16-1 17 14H11Zm-11 9h11v4H6zm-3 8h13v4H3z"/>',shell:'<path d="M26 4 45 12q1 25-19 36Q6 38 7 12Z"/>',breath:'<path d="M6 11h29v6H6zm0 12h40v6H6zm0 12h23v6H6Z"/>',drift:'<path d="M7 26A19 19 0 1 1 31 45l-1-8a11 11 0 1 0-15-11h8L11 40 1 26Z"/>',aim:'<circle cx="26" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 2h4v15h-4zm0 33h4v15h-4zM2 24h15v4H2zm33 0h15v4H35z"/>',plus:'<path d="M21 7h10v14h14v10H31v14H21V31H7V21h14Z"/>',bite:'<path d="M25 2l7 15 16-4-10 14 10 13-17-3-5 13-6-13-16 5 9-15L5 11l15 6z"/>'};En.cool=En.rod;En.bombEgg='<path d="M18 13 Q27 3 34 14 C52 46 5 51 14 21Z"/><path stroke="currentColor" stroke-width="4" fill="none" d="M25 15Q25 1 38 6"/>';En.venom=En.hive+'<path d="M5 18Q20-13 47 17Z"/>';En.storm=En.mill+'<path d="M20 2h12l-3 19H18L7 37l22-12Z"/>';En.spike=En.wheel+'<path stroke="currentColor" stroke-width="4" d="M26 0v8m0 36v8M0 26h9m34 0h9M7 7l6 6m26 26 6 6M7 45l6-6m26-26 6-6"/>';const Yi=i=>'<svg aria-hidden="true" viewBox="0 0 52 52" fill="currentColor">'+(En[i]||En.plus)+"</svg>",Fi=i=>"★".repeat(i),vs=(i,t,e,n=i,s=!1)=>'<button class="card" data-action="pick-'+i+'" '+(s?"disabled":"")+">"+Yi(n)+"<span>"+t+"<small>"+e+"</small></span><b>›</b></button>",fo=(i,t)=>'<button class="link" data-action="'+i+'">'+t+"</button>",Ia={xp:"转为 8 经验",bulk:"加固粪球　+"+oe(_t.bulkU)+" kg",power:"全武器直伤 +3%",coins:"本局额外 5 金币"},ka=(i,t)=>{const e=Ae(i);return(e.count[t-1]>1?e.count[t-1]+" × ":"")+e.hit[t-1]+" 伤害 · "+e.cd+" 秒"};function Pf(i,t){const e=No(i),n=e.rankValues[t-1];return i==="reach"?"拾取距离 +"+n+" 米":i==="breath"?"滚动 "+n+" 米蓄满":i==="cool"?"冲刺冷却 "+n+" 秒":e.unit.replace(" %","")+n+"%"}function jv(i,t){if(Ia[t])return vs(t,t==="xp"&&i.level===_t.xpByLevel.length?Ia.coins:Ia[t],t==="xp"?"不占武器槽":"立即生效");const e=i.player,n=i.owned(t),s=Ht.weapons.find(l=>l.id===t);if(!n&&!s){const l=e.passives[t]||0;return vs(t,No(t).name+"　"+(l?"Ⅰ → Ⅱ":"Ⅰ"),Pf(t,l+1))}const r=i.mate(t);if(!n&&s)return vs(t,s.name+"　"+oe(s.needU)+" kg",s.effect,t,s.needU>e.u);if(!n)throw Error("Missing weapon "+t);const o=Ae(n.kind),a=n.rank,c=r&&n.kind===t?" · 配 "+Ae(r).name:"";return vs(t,o.name+"　"+a+" → "+(a+1)+" 星",o.hit[a-1]+" → "+o.hit[a]+" 伤害"+(o.count[a]>1?" × "+o.count[a]:"")+c,n.kind)}function $v(i){if(i.prompt==="evolve")return'<div class="mutate"><small>'+Ms[i.evolutions.length]+" kg　·　第 "+(i.evolutions.length+1)+" 次</small><h2>粪球进化</h2><p>任选一项，本局生效，不占武器槽</p></div>"+i.cards.map(s=>{const r=s,o=Bi[r],a=i.player.forms[r]+1;return vs(s,o.name+(a===2?" · 强化":""),Mu(r,a),o.icon)}).join("");const t=i.incoming;if(i.prompt==="fusion"){const n=Ht.fusions.find(o=>o.id===i.fusion),s=i.pair(n.id).map(o=>i.slots[o]),r=s[0].rank+s[1].rank-3;return'<h2>武器融合</h2><div class="parts">'+s.map(o=>"<span>"+Yi(o.kind)+Ae(o.kind).name+" "+Fi(o.rank)+"</span>").join("<b>+</b>")+'</div><div class="upgrade">'+Yi(n.id)+"<h3>"+n.name+" "+Fi(r)+"</h3><p>"+ka(n.id,r)+"</p><small>"+n.effect+'</small></div><button class="cta" data-action="pick-fuse">融合并腾出一格</button>'+fo("pick-later","稍后融合")}if(i.prompt==="swap"){const n=Ae(t);return"<h2>武器槽已满</h2><p>"+n.name+" · "+ka(t,1)+"</p><small>"+n.effect+"</small>"+i.slots.map((s,r)=>s?vs("swap"+r,"替换 "+Ae(s.kind).name+" "+Fi(s.rank),ka(s.kind,s.rank)+(cr(s.kind)?"":" · 将失去融合效果"),s.kind):"").join("")+fo("pick-xp",i.level===_t.xpByLevel.length?"换取 5 金币":"转为 8 经验")+fo("pick-leave","留在原地")}const e=i.prompt==="box";return"<h2>"+(e?"补给箱":"升级 · Lv."+(i.spent+2))+"</h2><p>"+(e?"任选一项，重量不足可稍后再来":"选择一项强化")+"</p>"+i.cards.map(n=>jv(i,n)).join("")+(e?fo("pick-leave","稍后再来"):"")}function Kv(i){const t=Ht.fusions.map(n=>{const s=i.slots.find(l=>l?.kind===n.id),r=i.pair(n.id).length>0,o=n.pair.map(l=>{const h=i.owned(l);return Ae(l).name+(h?" "+Fi(h.rank):" "+oe(Ht.weapons.find(u=>u.id===l).needU)+" kg")}).join(" + "),a=n.pair.find(l=>!i.owned(l)&&i.items.some(h=>h.kind===l&&!h.taken)),c=r?"fuse-"+n.id:a?"track-"+a:"";return'<button class="card" '+(!c||i.phase!=="farm"?"disabled":'data-action="'+c+'"')+">"+Yi(n.id)+"<span>"+n.name+(s?" "+Fi(s.rank):"")+"<small>"+o+"</small><small>"+n.effect+"</small></span><b>"+(r?"融合":s?"已装":a&&i.phase==="farm"?"寻路":"")+"</b></button>"}).join(""),e=Object.entries(i.player.passives).map(([n,s])=>"<small>"+No(n).name+" "+Fi(s)+"　"+Pf(n,s)+"</small>").join("");return"<h2>融合配方</h2><p>两件都升到二星即可融合</p>"+t+"<h3>被动能力</h3>"+(e||"<small>升级时可选择，最多四种</small>")+'<button class="cta" data-action="back">'+(i.phase==="farm"?"继续战斗":"返回首页")+"</button>"}function Jv(i){const t=Ms[i.evolutions.length],e=vu.filter(n=>i.player.forms[n]).map(n=>{const s=i.player.forms[n];return'<div class="gene">'+Yi(Bi[n].icon)+"<span>"+Bi[n].name+" "+Fi(s)+"<small>"+Mu(n,s)+"</small></span></div>"}).join("");return"<h2>吞噬与进化</h2><p>"+oe(i.player.u)+" kg　·　"+(t?"下次进化 "+t+" kg":i.player.frenzy?"暴走中":"1000 kg 暴走")+"</p><h3>守住粪球</h3><small>开局 "+oe(_t.startU)+" kg，粪球受击会掉重、缩小。低于 "+oe(_t.minU)+" kg 就会散掉，刚好 "+oe(_t.minU)+" kg 仍能继续。吞食、撞碎物体或捡回粪块都能让球重新变大。</small>"+e+"<h3>自由升级</h3><small>升级和进化可在本局内累计。点武器栏上方的按钮或按 U 打开，选一张后可继续战斗。一键升级会优先强化已有武器和进化，也可在设置中开启自动升级。补给箱、换装和融合由你决定。</small><h3>蓄力冲锋</h3><small>轻点冲刺。按住右下按钮或空格，用摇杆或方向键瞄准，松开后屎壳郎和粪球一起向前滚动，停在终点。蓄满能前进 7 米，沿途可碾压敌人、打断冲锋。撞上无法撞碎的障碍会停下。</small><h3>牛群与拖拉机</h3><small>黄线会预判去向，红线锁定后立刻转向，冲刺起步可侧闪。也可以在黄线出现时按住蓄力，对准来袭方向蓄满松开。迎击能震伤周围敌人，立即重置冷却并增加 "+oe(_t.counterU)+" kg。整场避开或击退来袭目标，额外增加 "+oe(_t.raidRewardU)+' kg。</small><small>暴走也挡不住冲撞。撞散后，5 秒内滚过金光粪块最多能捡回一半损失。</small><h3>领地首领</h3><small>开局满 20 秒且已在同一地形活动 7 秒后，首领会在突袭间隙出现。击败后需等 26 秒才能遇到下一位。击败可拿补给箱，每种首领每局仅可击败一次。离开过远会脱战。</small><small>牧场 · 金角羊王冲撞后震地。<br>松林 · 裂林獠王连续转向，狂暴后连冲三次。<br>赤岩坡 · 熔背蝎后喷洒毒液，穿过落点间隙。<br>湿地 · 深潭鳄王潜入水中，扑咬后会扫尾。</small><small>首领蓄势时能抵挡部分自动火力，满力球能打断冲锋。抓住破绽反击。粪球缩小时保留已有进化和武器。</small><h3>无界田野</h3><small>向任意方向滚动，穿过松林、赤岩坡和湿地。避开荆棘、冒火的裂口和减速的酸沼。红围巾公羊低头时，冲刺或蓄力冲锋可以把它击退。剩余 1 分钟时铁角王在附近出现。</small><h3>冰雹暴雨</h3><small>红圈收满前离开落点。冰雹会砸伤球体，蓝色积水会冲掉重量。雨中更容易打滑，拾取范围也会变大。</small><h3>田野食谱</h3><small>25 kg 草垛　·　40 kg 麦田　·　50 kg 羊<br>100 kg 散养牛和木车　·　200 kg 栅栏、树和风车<br>500 kg 农舍和停放的拖拉机　·　1000 kg 暴走</small><small>冲刺或蓄力冲锋可提前撞碎物体，获得一半重量。大建筑至少需 250 kg。火药桶会连爆。三连撞剩余冷却减半，五连撞立即重置。</small><h3>地形首领</h3><small>球重达到 100、250、500、1000 kg 时，首领强度各升一档。球缩小后，下次出招会减弱。首领蓄势时，蓄满力撞向它可以打断新招。</small><small>羊群夹击时走绿色通道。十字荆棘要斜着躲。毒针齐射时冲过弹幕。死亡漩涡会吸住球，向外冲锋逃脱。</small><h3>中后期伏击</h3><small>一分钟后，球越大越容易遭到追击。猎隼黄圈变红时立刻变向，被抓住就掉头、冲刺或蓄力冲锋。巨鼹会沿前进方向连续破土两次，每次都要横移躲开。</small><h3>铁角震波</h3><small>铁角王收招时会震地。退到金圈外，或在波纹接近时冲刺、蓄力冲锋穿过。蓄满力打断铁角王冲锋，可以重置冲刺冷却。破甲后震波更快更重。</small><h3>进化机会</h3><small>50、120、250、500 kg 各选一次，可叠加两级。暴走后移动加速，碾压伤害提高一半。</small><button class="cta" data-action="back">'+(i.phase==="ready"?"返回首页":"继续战斗")+"</button>"}const at=i=>document.getElementById(i),Qv='<svg viewBox="0 0 40 40" fill="currentColor"><rect x="9" y="8" rx="3" width="8" height="24"/><rect x="23" y="8" rx="3" width="8" height="24"/></svg>',du=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),pu=i=>(i/Yn).toFixed(2)+" 秒",rn=(i,t)=>'<div class="row">'+i+"<b>"+t+"</b></div>",tM={home:"冲线成功！",broken:"球撞碎了",caught:"被拖拉机追上了",timeout:"时间到了"};function Ze(i,t,e="cta"){return'<button data-action="'+i+'" class="'+e+'">'+t+"</button>"}const Na='<i class="coin"></i>';class eM{constructor(t){this.profile=t}profile;menu="";preview="";toast=0;duration=0;signals=[];state="";gain;comboUntil=0;hinted=!1;cash=-1;beltKey="";damage=[];bindBelt(t,e){Array.from(at("belt").children).forEach((n,s)=>{let r=0;n.addEventListener("pointerdown",()=>r=performance.now()),n.addEventListener("click",()=>{const o=t(),a=o.slots[s];if(this.menu||o.mode==="downhill"||o.result)return;if(!a){e("recipes");return}const c=cr(a.kind),l=o.mate(a.kind);if(c&&o.pair(c.id).length){o.reopen(c.id),e("cards");return}l&&!o.owned(l)&&performance.now()-r>=380?(o.tracked=l,this.alert("寻找"+Ae(l).name+" · "+Ae(a.kind).name+"可合成"+c.name)):e("recipes")})})}reset(){this.gain=void 0,this.comboUntil=0,this.hinted=!1,this.state="",this.beltKey="",this.duration=0,this.damage=[],document.querySelectorAll(".pop,.spark").forEach(t=>t.remove());for(const t of this.signals)t.hidden=!0}message(t,e=2.35){at("tip").textContent=t,this.duration=e}alert(t){clearTimeout(this.toast),at("alert").textContent=t,this.toast=window.setTimeout(()=>at("alert").textContent="",2400)}menuFor(t,e){const n=this.profile.data;if(this.menu=t,at("shade").hidden=!t,at("panel").className=t,!t){at("alert").textContent="";return}const s=(o,a=!1)=>"<h2>"+o+"</h2>"+(a?'<button aria-label="关闭" class="circle close" data-action="back">×</button>':"");let r="";if(t==="settings"){r=s(e.phase==="ready"?"游戏设置":"已暂停",!0);for(const[o,a]of[["sound","游戏音效"],["vibrate","震动反馈"],["gesture","单手双推冲刺"],["autoUpgrade","自动升级与进化"],["low","省电画质"]])o==="autoUpgrade"&&e.mode!=="farm"||(r+=Ze(o,a+'<i class="toggle '+(n[o]?"on":"")+'"></i>',"setting"));e.mode==="farm"&&(r+=Ze("growth","吞噬与进化指南","link")+Ze("recipes","融合配方与被动能力","link")),n.gesture&&(r+="<small>快速回中再向同一方向推满即可冲刺</small>"),r+=Ze("back",e.phase==="ready"?"返回首页":"继续游戏"),e.phase!=="ready"&&(r+=Ze("quit","退出本局","link"))}if(t==="quit"&&(r=s("退出本局？")+"<p>本局不会获得金币</p>"+Ze("back","继续游戏")+Ze("reset","确认退出","link")),t==="cards"&&(r=$v(e),e.growthCount&&(r+=Ze("quick","一键升级 ×"+e.growthCount)+"<small>优先强化已有武器和进化，保留装备与补给箱</small>"),r+=Ze("resume","继续战斗 · 保留选择","link")),t==="growth"&&(r=Jv(e)),t==="recipes"&&(r=Kv(e)),t==="skins"){const o=wo.find(a=>a.id===this.preview);r=s("甲壳衣橱",!0)+'<div class="funds">'+Na+n.coins+'</div><div class="samples">';for(const a of wo){const c=er[a.id];r+=Ze("preview-"+a.id,'<i style="--c:'+("#"+c[0].toString(16).padStart(6,"0"))+";--d:#"+c[1].toString(16).padStart(6,"0")+'"></i>'+a.name,"shell "+(this.preview===a.id?"selected":""))}r+="</div>"+Ze("wear",this.preview===n.skin?"已装备":n.unlocked.includes(this.preview)?"装备":Na+o.coins+" 解锁并装备")}if(t==="result"&&e.result){const o=e.result;if(o.mode==="farm"){const a=Pr[o.cause]??Ks[o.cause]?.[0]??o.cause,c=o.loadout.map(l=>l?"<span>"+Yi(l.kind)+Ae(l.kind).name+" "+l.rank+" 星</span>":"").join("");r=s(o.end==="won"?"击败铁角王！":o.end==="fallen"?"粪球散了！":"时间到了")+"<p>生存 "+du(o.sec)+"　·　Lv."+o.level+(a?"　·　败于"+a:"")+'</p><div class="finalSet">'+c+"</div>"+rn("击杀",String(o.kills))+rn("吞噬 / 撞碎",o.stats.eaten+" / "+o.stats.smashed)+rn("蓄力冲锋 / 最高连撞",o.stats.rushes+" / "+o.stats.best)+rn("迎击成功 / 被撞",o.stats.counters+" / "+o.stats.crashes)+rn("完成事件 / 区域首领",o.stats.events+" / "+o.stats.guardians)+rn("累计掉重",oe(o.stats.lostU)+" kg")+(o.forms.length?rn("进化",Array.from(new Set(o.forms)).map(l=>Bi[l].name).join(" · ")):"")+rn("最终重量",oe(o.u)+" kg"+(o.end==="fallen"?"，低于 "+oe(_t.minU)+" kg":""))+rn("田野最佳",oe(n.farmBest)+" kg")}else{const a=o.end==="home",c=a?o.hits?"完赛用时":"零碰撞完赛":"已跑路程",l=a?(o.elapsed/Yn).toFixed(2)+" <small>秒</small>":o.meters+" <small>m</small>";r=s(tM[o.end])+"<p>"+c+"</p><strong>"+l+"</strong>"+rn("最快完赛",n.downhillBestTicks?pu(n.downhillBestTicks):"暂未完赛")+rn("金草团",o.bonus+" / "+ae.gates.length)+rn("碰撞",o.hits+" / "+ae.maxHits)}r+=rn("获得金币",Na+" +"+o.coins)+Ze("replay",o.mode==="farm"?"再来一局":"再跑一次")+Ze("reset","返回首页","link")}this.profile.failed&&(r+=Ze("save","存档写入失败，点击重试","link")),at("panel").innerHTML=r,at("panel").scrollTop=0,at("panel").dataset.choice=e.prompt}event(t,e,n){const s=t.kind;s==="region"&&this.message(Hl[t.delta].join(" · "),2.4);const r=t.source;if(s==="guardian"&&this.message(Ei[r]+"出没 · "+Bl[r],2.4),s==="guardianTell"&&this.message(zl[r]+" · 蓄满撞首领可打断",1.45),s==="repulsed"&&this.message("击退"+Pr[r]+"！",.85),s==="enrage"&&this.message(Ei[r]+"狂暴！",1.4),s==="trophy"&&this.message("击败"+Ei[r]+" · 拾取补给箱",2.5),s==="retreat"&&this.message(Ei[r]+"离开了",1.2),s==="erode"&&t.source==="wash"&&this.message("雨水冲刷  "+oe(t.delta)+" kg · 离开积水",1.12),s==="ouch"&&t.source in Pr&&(this.comboUntil=e.tick+65,at("combo").textContent=(e.world.chief?.id===t.id?e.world.chief.name:Pr[t.source])+"  "+oe(t.delta)+" kg",at("combo").classList.add("impact")),(s==="eat"||s==="smash")&&this.message((s==="smash"?"撞碎":"吞下")+ai[t.source].name+"　+"+oe(t.delta)+" kg",.95),s==="locked"&&this.message(ai[t.source].name+"需 "+oe(t.delta)+" kg"+(t.delta<=2e3?" · 可以撞碎":""),1.18),s==="evolved"&&this.message(Bi[t.source].name+"进化成功",1.4),s==="frenzy"&&this.message("1000 kg 暴走！移速和碾压伤害提升"),s==="counter"&&this.message(t.source==="king"?"完美反击！冲刺已就绪":"完美反击！招式已打断",1.28),s==="throwoff"&&this.message("甩掉猎隼！",1.2),s==="evade"&&this.message(t.source==="quake"?"躲过震波！":t.source==="hawk"?"猎隼扑空！":"避开破土！",.78),s==="rushEnd"&&t.delta>=3&&this.message(t.delta>=5?"五连撞 · 冲锋已就绪":"三连撞 · 剩余冷却减半",1.35),s==="blocked"&&this.message("撞上障碍！",.65),s==="reward"&&this.message("事件完成 · "+Ks[t.source][0]+(t.delta?"　+"+oe(t.delta)+" kg":""),1.33),s==="stolen"&&this.message("丢失 "+oe(-t.delta)+" kg · 追上夺回",1.4),s==="robbed"&&!e.events.some(o=>o.kind==="stolen")&&this.message("粮袋被抢！追上拿补给",1.35),(s==="spill"||s==="sidestep"||s==="repel")&&(this.comboUntil=e.tick+(s==="spill"?84:61),at("combo").textContent=s==="spill"?(t.source==="tractor"?"拖拉机":"牛群")+"  "+oe(t.delta)+" kg":s==="sidestep"?"极限侧闪！":"迎击成功  +"+oe(t.delta)+" kg",at("combo").classList.toggle("impact",s==="spill")),s==="combo"&&!e.events.some(o=>o.kind==="repel"||o.kind==="spill")&&(at("combo").classList.remove("impact"),this.comboUntil=e.tick+61,at("combo").textContent=t.delta+" 连撞！"),s==="hit"){const o=this.damage.find(a=>a.id===t.id&&a.until-e.tick>22);o?o.n+=t.delta:this.damage.push({x:t.x,z:t.z,id:t.id,n:t.delta,until:e.tick+30,priority:t.source==="king"||t.source==="horn"});return}if(s==="kill"&&t.delta&&!n.low&&document.querySelectorAll(".spark").length<8){const o=n.project(t.x,.23,t.z),a=document.createElement("i");a.className="spark",a.style.left=o.x+"px",a.style.top=o.y+"px",at("hud").append(a),a.onanimationend=()=>a.remove()}if(!(s==="ouch"&&t.source)){if(["pickup","hen","bonus","ouch"].includes(s)){if(t.delta>0&&this.gain&&e.tick-this.gain.tick<13&&this.gain.el.isConnected){this.gain.total+=t.delta,this.gain.el.textContent="+"+oe(this.gain.total)+" kg";return}const o=document.createElement("div");t.delta>0&&(this.gain={tick:e.tick,total:t.delta,el:o}),o.className="pop"+(t.delta<0?" hurt":""),o.textContent=(t.delta>0?"+":"")+oe(t.delta)+" kg",at("hud").append(o),o.onanimationend=()=>o.remove()}if(s==="attach"){const o=Ae(t.source);this.message(o.name+" · "+(t.source==="hen"?"自动投蛋，右前方找蜂窝":t.source==="hive"?"自动派蜂，点武器槽查看融合":o.effect),t.source==="hive"?2.4:1.85),t.source==="hen"&&e.items.some(a=>!a.taken&&a.kind==="hive")&&(e.tracked="hive")}s==="need"&&this.message("还差 "+oe(t.delta)+" kg",.85),s==="fuse"&&this.message("融合成功 · "+Ae(t.source).name),s==="star"&&this.message(Ae(t.source).name+" · "+t.delta+" 星",1.1),s==="king"&&this.message("铁角王出战 · 蓄满迎击冲锋",2.5),s==="break"&&this.message("铁角王破甲 · 小心连续冲锋"),s==="warning"&&this.message("拖拉机快追上了！"),s==="elite"&&this.message("独角仙出现 · 击败后掉落补给箱"),s==="patch"&&this.message("草粪团出现 · "+(t.x<-1?"西侧":t.x>1?"东侧":"北侧")+"田野",1.5),s==="support"&&this.message("补给指引 · "+Ae(t.source).name),s==="kill"&&t.source==="horn"&&(this.message("独角仙倒下 · 滚向补给箱"),e.tracked="box"),s==="volley"&&this.message("冲刺齐射",.64)}}update(t,e,n){const s=t.player,r=t.phase==="ready",o=t.phase==="escape",a=t.phase==="farm";this.state!==t.phase&&(this.state=t.phase,document.body.dataset.state=t.phase,at("pause").innerHTML=Qv,at("pause").setAttribute("aria-label",r?"设置":"暂停"),r&&(at("farmNote").textContent="无限地图 · "+Ht.clock.endSecond/60+" 分钟",at("raceNote").textContent=this.profile.data.downhillBestTicks?"最佳 "+pu(this.profile.data.downhillBestTicks):ae.lengthM+" 米 · 30 秒")),this.cash!==this.profile.data.coins&&(this.cash=this.profile.data.coins,at("cash").textContent=String(this.cash));const c=(I,tt)=>{I.textContent!==tt&&(I.textContent=tt)},l=at("timer").lastElementChild,h=du(t.remaining);l.textContent!==h&&(l.innerHTML=h.slice(0,3)+"<span>"+h.slice(3)+"</span>"),at("timer").classList.toggle("late",a&&t.remaining<=10);const u=_t.xpByLevel,f=u[t.level-1],d=u[t.level],g=!d,x=o?Math.ceil(Math.max(0,ae.lengthM-t.s-1e-8))+" m":g?"MAX":"Lv."+t.level;c(at("level"),x),c(at("mass"),oe(s.u)+" kg");const m=a&&s.u<=_t.startU&&(t.stats.lostU>0||t.tick>=_t.firstProtectSec*Yn);at("mass").classList.toggle("fragile",m),at("mass").classList.toggle("losing",a&&s.hit>0);const p=o?t.s/ae.lengthM:g?1:(t.xp-f)/(d-f);at("weight").firstElementChild.style.width=Bt(p*100,0,100)+"%";const S=o?"剩余 "+x:g?"MAX":t.xp-f+" / "+(d-f)+" XP";c(at("weight").lastElementChild,S),at("weight").title=S;const y=t.world.chief,v=t.horde.king??y;at("king").hidden=!a||!v,a&&v&&(c(at("king").firstElementChild,(y?y.name+" · "+y.label:"铁角王 · "+(v.phase===1?"重甲":"破甲"))+"　"+Math.max(0,v.hp)+" / "+v.max),at("king").lastElementChild.firstElementChild.style.width=Math.max(0,v.hp/v.max*100)+"%"),at("king").classList.toggle("fury",y?.phase===2);const T=t.hunts.current;if(at("region").hidden=!a||e.fixture||!!v||!!t.encounters.active||!!T,!at("region").hidden){const I=Ga[t.world.land];c(at("region"),Hl[t.world.land][0]+" · "+(t.world.conquered(I)?"已击败"+Ei[I]:Ei[I]+"领地"))}at("lights").hidden=!o||!t.countdown,t.countdown&&c(at("lights").firstElementChild,String(Math.ceil(t.countdown/Yn)));const A=t.phase+t.slots.map(I=>I?I.kind+I.rank:"_").join();A!==this.beltKey&&(this.beltKey=A,Array.from(at("belt").children).forEach((I,tt)=>{const ot=t.slots[tt],V=ot?.kind||(r?["hen","hive"][tt]:""),nt=cr(V),Tt=!!nt&&t.pair(nt.id).length>0,Wt=V?Ae(V).name+(ot?" "+ot.rank+" 星":"")+(Tt?" · 点击融合":" · 查看配方"):"查看融合配方";I.setAttribute("title",Wt),I.setAttribute("aria-label",Wt),I.className=V?Tt?"paired":nt?"":"fused":"empty",I.innerHTML=V?Yi(V)+'<span class="dots">'+"<i></i>".repeat(ot?.rank||2)+"</span>":""}));const R=a&&s.wind>=Es,U=Yc(s),w=t.encounters.active;at("growth").hidden=!a||e.fixture;const _=a&&!e.fixture&&!this.menu&&!s.wind&&!s.rush?t.pendingCount:0;if(at("upgrade").hidden=!_,_){const I=t.growthCount?"可升级":t.held?t.held.type==="box"?"补给箱":"可换装":"可融合";c(at("upgrade").lastElementChild,I+" ×"+(t.growthCount||_))}const C=Ms[t.evolutions.length];c(at("growth").lastElementChild,C?t.unlocked>t.evolutions.length?"准备进化":"进化 "+C+" kg":s.frenzy?"暴走中":"暴走 1000 kg"),at("combo").hidden=!a||t.tick>=this.comboUntil;const k=y?.skill;at("encounter").hidden=!a||!w&&!T&&!y;const O=t.encounters.traffic.charge,q=O?.phase==="tracking";if(at("encounter").classList.toggle("alarm",T?t.tick>=T.lock&&!T.dodged:!!O&&!q&&!O.outcome||!!k),T){const I=T,tt=I.held,ot=I.kind==="quake",V=wt(I,s),nt=I.at-t.tick+(ot?Math.ceil(ws*Math.min(1,V/Eo)):0),Tt=I.resolved!==void 0?I.kind==="mole"&&I.round===1?"还有一击 · 准备横移":I.dodged?"成功避开":"粪球受损":tt?"急转掉头或冲刺甩开！":ot?V>Eo?"已在波圈外":nt<=12&&!s.cooldown?"现在冲刺！":"退到圈外或冲刺穿波":I.kind==="hawk"?t.tick<I.lock?"黄圈跟踪 · 等变红":"立刻变向躲开红圈！":"横移离开裂缝！";c(at("encounter").firstElementChild,tt?"鹰爪撕扯":Td[I.kind]),c(at("encounter").children[1],Tt),c(at("encounter").lastElementChild,tt?"剩"+tt.remaining+"次":I.kind==="mole"?I.round+" / 2":I.resolved!==void 0?"":(Math.max(1,Math.ceil(nt*10/Yn))/10).toFixed(1)+"s")}else if(y&&!O&&w!=="storm"){const I=y.mode==="tell"||y.mode==="charge"?y.tier:mo(s.u);c(at("encounter").firstElementChild,"强度 "+(I+1)+"/5"),c(at("encounter").children[1],k?zl[y.kind]:y.mode==="recover"?"趁破绽反击":Bl[y.kind]),c(at("encounter").lastElementChild,k&&t.tick<k.at?(Math.ceil((k.at-t.tick)*10/Yn)/10).toFixed(1)+"s":y.phase===2?"狂暴":"")}else if(w){const I=Ks[w];c(at("encounter").firstElementChild,I[0]);const tt=O?O.outcome==="hit"?"快捡回金光粪块":O.outcome==="counter"?"迎击成功 · 冷却重置":O.outcome==="evaded"?"成功闪避":q?s.cooldown?"黄线预判 · 等变红":"瞄准来向 · 长按蓄力":R?U===1?"松开迎击！":"蓄满后松开":s.rush?"迎面冲撞":"路线锁定 · 立即变向！":I[1];c(at("encounter").children[1],tt),c(at("encounter").lastElementChild,O?O.pass+" / "+O.total:Math.ceil((t.encounters.until-t.tick)/60)+"s")}at("bootLabel").hidden=!a||e.fixture,c(at("bootLabel"),R?U>=1?"满力 · 松开冲锋":"松开冲锋 "+Math.round(U*100)+"%":s.rush?"向前滚动！":s.cooldown?"冷却中":"长按蓄力"),at("boost").title=a?"轻点冲刺，长按空格或按钮蓄力，松开冲锋":"冲刺 · 空格",at("boost").setAttribute("aria-label",at("boost").title),at("boost").classList.toggle("charging",R);const W=at("boost").lastElementChild;W.style.display=s.cooldown||t.slow?"grid":"none",(s.cooldown||t.slow)&&c(W,(Math.ceil(Math.max(s.cooldown,t.slow)/6)/10).toFixed(1)),at("boost").classList.toggle("lit",a&&!R&&s.charge>=1),at("boost").style.setProperty("--fill",(R?U*360:a?s.charge*360:0)+"deg"),at("edges").classList.toggle("storm",a&&s.rainy),at("edges").classList.toggle("danger",o&&t.danger||a&&s.hit>0),c(at("route"),o?"金草团 "+t.bonus.size+" / "+ae.gates.length+`
碰撞 `+t.hits+" / "+ae.maxHits:""),a&&!this.menu&&(t.tick||this.message("滑动推球 · 低于 "+oe(_t.minU)+" kg 就会散掉",1.3),m&&(s.hit||this.duration<=0)&&this.message("快吞食！低于 "+oe(_t.minU)+" kg 就会散掉",1.2),t.tick>0&&t.tick<=6&&!this.profile.data.taught&&this.message("向前滚到 20 kg，再追母鸡",1.8),s.charge>=1&&!t.fire.volleys&&this.duration<=0&&!this.hinted&&t.slots.some(Boolean)&&(this.hinted=!0,this.message("蓄力已满 · 靠近敌人冲刺齐射",2.15))),this.duration-=n,a&&t.tick>=218&&t.tick<=222&&!t.stats.rushes&&this.message("长按冲刺或空格，瞄准后松开冲锋",2.9),at("tip").hidden=this.duration<=0||r||R;let X=0;const j=(I,tt,ot,V,nt=1,Tt=0)=>{if(ot<0||ot>e.w||V<0||V>e.h)return;if(!this.signals[X]){const $t=document.createElement("span");at("signals").append($t),this.signals.push($t)}const Wt=this.signals[X++];Wt.hidden=!1,Wt.className=I,c(Wt,tt),Wt.style.left=ot+"px",Wt.style.top=V+"px",Wt.style.rotate=Tt+"rad",Wt.style.setProperty("--hp",Math.max(0,nt)*100+"%")};if(a){const I=e.project(s.x,s.r,s.z);if(!e.fixture&&O&&!O.outcome){const V=O.at(0),nt=e.project(V.x,O.kind==="tractor"?2.2:1.32,V.z);j("incoming"+(q?" tracking":""),"!",Bt(nt.x,19,e.w-19),Bt(nt.y,e.h*.23,e.h*.84))}for(const V of t.world.engaged){if(V.hp<=0||V.guardian||V.mode==="emerge")continue;const nt=V.submerged?V.end:V,Tt=e.project(nt.x,V.submerged?.5:1.34,nt.z);Tt.y<e.h*.17||Tt.y>e.h*.83||(V.mode==="tell"?j("beastAlert",V.name+" · "+(V.submerged?"扑咬":V.kind==="scorpion"?"喷毒":"冲撞"),Bt(Tt.x,45,e.w-45),Tt.y):V.hp<V.max&&j("hp foe","",Tt.x,Tt.y,V.hp/V.max))}for(const V of t.horde.list)if(V.kind==="horn"){const nt=e.project(V.x,.91,V.z);j("hp foe","",nt.x,nt.y,V.hp/V.max)}for(const V of t.items){if(V.taken||V.reserved||V.type==="food"||V.type==="animal"&&wt(s,V)>s.r+2.1)continue;const nt=e.project(V.x,V.kind==="rod"?1.21:.98,V.z);nt.x<28||nt.x>e.w-28||nt.y<.135*e.h||nt.y>.85*e.h||V.type==="animal"&&s.u>=V.need||(s.u<V.need?j("need",oe(V.need)+" kg",nt.x,nt.y):(V.type==="box"||V.kind===t.tracked||wt(V,s)<3.15)&&j("need good",V.type==="box"?"补给箱":Ae(V.kind).name,nt.x,nt.y))}if(!e.fixture&&!O&&!s.rainy&&!y){const V=t.harvest.nearby(s,s.r+2.45).filter(nt=>Ui(nt)>=250&&nt.kind!=="keg").sort((nt,Tt)=>wt(nt,s)-wt(Tt,s));for(const nt of V.slice(0,2)){const Tt=e.project(nt.x,Math.min(nt.size*1.5,1.42),nt.z);Tt.y<e.h*.18||Tt.y>e.h*.78||Tt.x<42||Tt.x>e.w-42||j("need "+(s.u>=Ui(nt)?"good":""),ai[nt.kind].name+(s.u>=Ui(nt)?" · 可吞":" "+oe(Ui(nt))+" kg"),Tt.x,Tt.y)}}const tt=t.encounters.target,ot=(y?.submerged?{...y.end,kind:y.kind}:y)??(tt?{...tt,kind:"visitor"}:null)??t.items.filter(V=>V.kind===t.tracked&&!V.taken&&!V.reserved).sort((V,nt)=>wt(V,s)-wt(nt,s))[0]??t.horde.list.find(V=>V.kind===t.tracked)??v;if(ot){const V=e.project(ot.x,.21,ot.z);if(V.x<25||V.x>e.w-25||V.y<.16*e.h||V.y>.83*e.h){const nt=Math.atan2(V.y-I.y,V.x-I.x),Tt=Math.cos(nt),Wt=Math.sin(nt),$t=Math.min((Tt<0?I.x-24:e.w-I.x-24)/Math.abs(Tt),(Wt<0?I.y-e.h*.17:e.h*.8-I.y)/Math.abs(Wt));j("guide","➤",I.x+Tt*$t,I.y+Wt*$t,1,nt);const Z=(ot.kind==="visitor"&&w?Ks[w][0]:void 0)??(y?.kind===ot.kind?y.name:void 0)??Ae(ot.kind)?.name??{king:"铁角王",horn:"独角仙",box:"补给箱"}[ot.kind];Z&&j("need",Z,Bt(I.x+Tt*$t,31,e.w-31),I.y+Wt*$t+(Wt>.3?-20:24))}}this.damage=this.damage.filter(V=>t.tick<V.until);for(const V of this.damage.sort((nt,Tt)=>Number(Tt.priority)-Number(nt.priority)||Tt.n-nt.n).slice(0,6)){const nt=e.project(V.x,V.priority?1.28:.55,V.z);nt.y>.15*e.h&&j("number",String(V.n),nt.x,nt.y-(30-V.until+t.tick)*.87)}}for(;X<this.signals.length;X++)this.signals[X].hidden=!0}}const mu="beetleRoll.v2.save",Gc=wo.map(i=>i.id),gu=()=>({version:2,coins:0,unlocked:[Gc[0]],skin:Gc[0],runs:0,fieldStarts:0,layout:-1,downhillRuns:0,downhillBestTicks:0,wins:0,farmBest:0,bestTime:0,trial:"",credited:[],sound:!0,vibrate:!1,low:!1,gesture:!0,autoUpgrade:!1,taught:!1});class nM{constructor(t){this.disk=t;try{const e=t.getItem(mu);if(!e){const s=JSON.parse(t.getItem("beetleRoll.save.v1")||"null");if(s)for(const r of["sound","vibrate"])typeof s[r]=="boolean"&&(this.data[r]=s[r]);return}const n={...gu(),...JSON.parse(e)};if(n.version!==2||!Array.isArray(n.credited)||!Array.isArray(n.unlocked)||!Gc.includes(n.skin)||!n.unlocked.includes(n.skin)||![n.coins,n.runs,n.farmBest,n.wins,n.bestTime,n.downhillBestTicks,n.downhillRuns,n.fieldStarts].every(s=>Number.isSafeInteger(s)&&s>=0)||!Number.isInteger(n.layout)||n.layout<-1||n.layout>=zt.layouts.length)throw Error("invalid save");n.autoUpgrade=n.autoUpgrade===!0,this.data=n}catch{this.failed=!0}}disk;data=gu();failed=!1;get next(){return(this.data.layout+1)%zt.layouts.length}begin(t){this.data.layout=t,this.data.fieldStarts++,this.commit()}commit(){try{this.disk.setItem(mu,JSON.stringify(this.data)),this.failed=!1}catch{this.failed=!0}return!this.failed}reward(t,e){const n=this.data;return!t||n.credited.includes(t)?!1:(n.credited=[t,...n.credited.slice(0,63)],n.runs++,n.coins+=e.coins,e.mode==="farm"?(n.farmBest=Math.max(n.farmBest,e.u),n.bestTime=Math.max(n.bestTime,e.sec),e.end==="won"&&n.wins++):(n.downhillRuns++,e.end==="home"&&(!n.downhillBestTicks||e.elapsed<n.downhillBestTicks)&&(n.downhillBestTicks=e.elapsed)),this.commit(),!0)}wear(t){const e=this.data;if(!e.unlocked.includes(t)){const n=wo.find(s=>s.id===t);if(!n||n.coins>e.coins)return!1;e.coins-=n.coins,e.unlocked.push(t)}return e.skin=t,this.commit(),!0}}const iM=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];class sM{constructor(t,e,n,s,r,o){this.pad=t,this.race=o;const a=c=>{if(c.pointerId!==this.left)return;const l=t.clientWidth*.38,h=(c.clientX-this.origin.x)/l,u=(c.clientY-this.origin.y)/l,f=Math.hypot(h,u);this.stick=Ll(h,u),this.knob(h/Math.max(1,f),u/Math.max(1,f)),f<=.12&&this.last&&this.back===-1/0&&(this.back=c.timeStamp),f>=.9&&(this.gesture&&this.last&&c.timeStamp-this.back<280&&(this.last.x*h+this.last.z*u)/f>Math.cos(Math.PI/6)&&(this.dash=!0),this.last={x:h/f,z:u/f},this.back=-1/0)};window.addEventListener("pointerdown",c=>{if(r(),!n()||c.button!==0)return;const l=c.target;if(l.closest("button")){if(l.closest("#boost")){if(this.right!==-1)return;this.right=c.pointerId,this.race()&&(this.dash=!0),e.setPointerCapture(c.pointerId)}return}if(this.left!==-1)return;this.left=c.pointerId,l.setPointerCapture(this.left);const h=t.getBoundingClientRect();this.origin=t.contains(l)?{x:h.left+h.width/2,y:h.top+h.height/2}:{x:c.clientX,y:c.clientY},a(c)}),window.addEventListener("pointermove",a),window.addEventListener("pointerup",c=>{this.right===c.pointerId&&(this.right=-1,!this.race()&&!this.keys.has("Space")&&(this.dash=!0)),c.pointerId===this.left&&(this.last&&(this.back=c.timeStamp),this.left=-1,this.stick={x:0,z:0},this.knob(0,0))}),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("keydown",c=>{if(!(c.ctrlKey||c.metaKey||c.altKey)){if(r(),c.code==="Escape"&&!c.repeat){s();return}!n()||!iM.includes(c.code)||(c.preventDefault(),!c.repeat&&(this.keys.add(c.code),c.code==="Space"&&this.race()&&(this.dash=!0)))}}),window.addEventListener("keyup",c=>{this.keys.delete(c.code)&&c.code==="Space"&&this.right===-1&&!this.race()&&(this.dash=!0)})}pad;race;keys=new Set;left=-1;origin={x:0,y:0};stick={x:0,z:0};dash=!1;right=-1;canceled=!1;last;back=-1/0;gesture=!0;knob(t,e){const n=this.pad.firstElementChild;n.style.transform="translate("+t*64+"%,"+e*64+"%)"}read(){const t=(c,l)=>+(this.keys.has(c)||this.keys.has(l)),e=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=e||n?Ll(e,n):this.stick;this.left===-1&&this.knob(s.x,s.z);const r=this.dash;this.dash=!1;const o=!this.race()&&(this.right!==-1||this.keys.has("Space")),a=this.canceled;return this.canceled=!1,{...s,dash:r&&!o,hold:o,cancel:a}}clear(){this.canceled=!0,this.right=-1,this.left=-1,this.last=void 0,this.back=-1/0,this.keys.clear(),this.stick={x:0,z:0},this.knob(0,0),this.dash=!1}}class rM{ctx;volume;sound=!0;vibrate=!1;last=-1;chicken=new Map;enable(){!this.sound||!window.AudioContext||(this.ctx||(this.ctx=new AudioContext,this.volume=this.ctx.createGain(),this.volume.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}mute(t){this.volume&&(this.volume.gain.value=t?0:1)}chirp(t,e,n,s="sine",r=0,o=.12){const a=this.ctx;if(!a||!this.volume||!this.sound)return;const c=a.createOscillator(),l=a.createGain(),h=a.currentTime+r;c.type=s,c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+n),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(o,h+.008),l.gain.exponentialRampToValueAtTime(1e-4,h+n),c.connect(l),l.connect(this.volume),c.start(h),c.stop(h+n+.02)}play({kind:t,delta:e,id:n,source:s}){if(this.vibrate&&(e<0||t==="warning"||t==="raidLock"||t==="dash"||t==="rush")&&navigator.vibrate?.(e<0?45:18),!this.ctx||!this.sound)return;const r=this.ctx.currentTime;if(t==="thunder")this.chirp(167,40,.68,"sawtooth",0,.078),this.chirp(104,29,.66,"triangle",.17,.22);else if(t==="guardian"||t==="enrage")this.chirp(154,43,.62,"sawtooth",0,.085),this.chirp(94,46,.5,"triangle",.24,.21);else if(t==="hunt"||t==="huntLock")if(s==="hawk")this.chirp(1640,450,t==="hunt"?.48:.21,"triangle",0,.14);else for(let o=0;o<3;o++)this.chirp(s==="mole"?186:104,40,.22,"triangle",.15*o,.24);else if(t==="throwoff"||t==="evade")this.chirp(320,1060,.16,"sine",0,.09);else if(t==="guardianStrike")this.chirp(s==="scorpion"?1340:160,53,.38,"triangle",0,.26);else if(t==="beastTell"||t==="guardianTell")if(s==="scorpion")for(let o=0;o<4;o++)this.chirp(1300,340,.08,"sawtooth",o*.057,.034);else if(s==="croc")for(let o=0;o<4;o++)this.chirp(91+o*42,406,.15,"sine",o*.1,.132);else s==="boar"?this.chirp(135,55,.41,"sawtooth",0,.075):this.chirp(390,250,.28,"square",0,.039);else if(t==="raidLock")for(const o of s==="tractor"?[164,208]:[234,291])this.chirp(o,o*.89,.38,"sawtooth",0,.051);else if(t==="approach"||t==="encounter"&&["herd","tractor"].includes(s))this.chirp(158,280,.24,"triangle",0,.22),this.chirp(158,280,.24,"triangle",.19,.22);else if(t==="fallen")this.chirp(179,36,.36,"triangle",0,.23),this.chirp(97,40,.28,"sawtooth",.08,.06);else if(t==="ouch"&&s!=="herd"&&s!=="tractor")this.chirp(105,43,.12,"triangle",0,.22);else if(t==="repel"||t==="spill")this.chirp(162,33,.49,"triangle",0,.32),this.chirp(t==="repel"?830:98,54,.27,"sawtooth",.01,.088);else if(t==="rush"||t==="smash"||t==="eat"||t==="blocked")this.chirp(t==="rush"?275:144,31,.24,"triangle",0,.23),this.chirp(164,51,.11,"sawtooth",.026,.04);else if(t==="encounter"||t==="mutation"||t==="evolved"||t==="primed")this.chirp(413,1030,.18,"triangle"),this.chirp(850,1430,.16,"sine",.11,.072);else if(t==="horn"||t==="warning")for(const o of[221,279])this.chirp(o,o*.94,.6,"sawtooth",0,.059);else if(t==="hen"||t==="warn-hen"){if(r-(this.chicken.get(n)??-2)<1.5)return;this.chicken.set(n,r);for(let o=0;o<3;o++)this.chirp(510+o*60,282,.13,"triangle",o*.099)}else if(t==="dash")this.chirp(114,726,.349,"triangle");else if(t==="home"||t==="won")this.chirp(183,41,.49,"triangle"),this.chirp(1490,1380,.55,"sine",.11);else if(t==="fuse"||t==="star"||t==="attach")this.chirp(312,1060,.13,"triangle",0,.08),this.chirp(960,510,.22,"sine",.08,.05);else if(t==="tell"||t==="king")this.chirp(81,179,.49,"sawtooth",0,.038);else if(t==="volley"||t==="break")this.chirp(201,31,.29,"triangle",0,.21);else if(t==="fire"||t==="salvo"||t==="hit"){if(r-this.last<.08)return;this.last=r,s==="hive"||s==="venom"?this.chirp(206,157,.23,"sawtooth",0,.018):this.chirp(t==="hit"?195:514,89,.078,"triangle",0,.055)}else t==="cow"?this.chirp(1342,1210,.36):t.startsWith("warn-")?this.chirp(203,129,.35,"triangle"):e<0||["broken","timeout","caught","bump"].includes(t)?this.chirp(242,51,.36,"sawtooth",0,.06):e>0&&r-this.last>.08&&(this.chirp(378,968,.158),this.last=r)}}const oM=new URLSearchParams(location.search),we=new nM({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),ee=new eM(we),Dn=new rM,Lf=new dd,Uf=()=>Ht.seed+Math.floor(Math.random()*1e8);let Ot=new qc(we.data.fieldStarts?Uf():Ht.seed,"farm",we.next),Df="",bo=0,je=0,za=!1,Oi=!1,Wc=0,Is=!1,Xc=!0,Sn;try{Sn=new Zv(at("game"))}catch(i){throw at("shade").hidden=!1,at("panel").textContent="无法启动 3D 画面。请在支持 WebGL 2 的浏览器中开启硬件加速并刷新。",i}const wl=new sM(at("stick"),at("boost"),()=>!ee.menu&&!Oi&&!je&&!Is,kf,()=>Dn.enable(),()=>Ot.mode==="downhill");function If(){const i=we.data;wl.gesture=i.gesture,Dn.sound=i.sound,Dn.vibrate=i.vibrate,Dn.mute(!i.sound||Oi),Sn.low!==i.low&&Sn.quality(i.low)}function Tr(){wl.clear(),Ot.player.wind=0,bo=0,Lf.clear()}function ye(i){Tr(),Xc=!0,i==="cards"&&(Wc=performance.now()+175),ee.menuFor(i,Ot)}function kf(){je||Is||Ot.phase==="result"||(ee.menu==="cards"&&Ot.defer(),ye(ee.menu?"":"settings"))}function Ar(i="farm"){Ot.phase!=="ready"||ee.menu||(Ot.mode!==i&&(Ot=new qc(Ot.seed,i),ee.reset(),Sn.span=0,Tr()),ee.alert(""),Df=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),Ot.start(),i==="farm"&&ee.message(we.data.taught?"滚到 20 kg，再追母鸡":"滑动推球",2.2))}function aM(i=!1){const t=i?Ot.mode:"farm";Ot=new qc(Uf(),t,we.next),ee.reset(),ye(""),Dn.chicken.clear(),je=0,Sn.span=0,i&&Ar(t)}function ko(){we.data.autoUpgrade&&Ot.phase==="farm"&&!Ot.prompt&&!Ot.player.wind&&!Ot.player.rush&&Ot.growthCount&&Ot.quickUpgrade();for(const i of Ot.events)Sn.effect(i,Ot.player.r),Dn.play(i),ee.event(i,Ot,Sn),i.kind==="hen"&&!we.data.taught&&(we.data.taught=!0,we.commit());Ot.events.length=0,Ot.prompt&&!ee.menu&&ye("cards"),Ot.result&&!je&&!ee.menu&&(we.reward(Df,Ot.result),je=Ot.result.end==="home"||Ot.result.end==="won"?1.3:.48,Tr())}at("pause").onclick=kf;function Nf(){!ee.menu&&!Oi&&!Is&&!je&&Ot.openUpgrades()&&ko()}at("upgrade").onclick=Nf;window.addEventListener("keydown",i=>{i.code==="KeyU"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&Nf()});at("start").onclick=()=>Ar("farm");at("downhill").onclick=()=>Ar("downhill");at("boost").onclick=()=>{Ot.phase==="ready"&&ee.alert("轻点冲刺，长按瞄准，松开冲锋")};at("growth").onclick=()=>{Ot.phase==="farm"&&!ee.menu&&ye("growth")};at("skins").onclick=()=>{ee.preview=we.data.skin,ye("skins")};at("panel").onclick=i=>{const t=i.target.closest("button")?.dataset.action;if(!(!t||za)){if(za=!0,queueMicrotask(()=>za=!1),t==="back")ye("");else if(t==="resume")Ot.defer(),ye("");else if(t==="quick"){if(performance.now()<Wc||ks.size)return;const e=Ot.quickUpgrade();ye(""),ko(),e&&ee.message("已完成 "+e+" 次升级",1.25)}else if(t==="recipes")ye("recipes");else if(t==="growth")ye("growth");else if(t.startsWith("track-"))Ot.tracked=t.slice(6),ye(""),ee.message("跟随箭头寻找配件",1.65);else if(t.startsWith("fuse-"))Ot.reopen(t.slice(5)),ye(Ot.prompt?"cards":"");else if(t==="quit")ye("quit");else if(t==="reset"||t==="replay")aM(t==="replay");else if(t==="save")we.commit()?(ye(ee.menu),ee.alert("已保存")):ee.alert("无法保存，请检查浏览器存储权限");else if(t==="sound"||t==="vibrate"||t==="gesture"||t==="low"||t==="autoUpgrade")we.data[t]=!we.data[t],we.commit(),If(),ye("settings"),t==="sound"&&Dn.sound&&Dn.enable();else if(t.startsWith("preview-"))ee.preview=t.slice(8),ye("skins");else if(t==="wear")we.wear(ee.preview)?(ye(""),we.failed&&ee.alert("存档写入失败，可在设置中重试")):ee.alert("金币不足，完成田野或下坡挑战可赚金币");else if(t.startsWith("pick-")&&performance.now()>=Wc&&!ks.size){if(!Ot.choose(t.slice(5)))return;ye(""),ko()}}};const ks=new Set;window.addEventListener("pointerdown",i=>ks.add(i.pointerId));window.addEventListener("pointerup",i=>ks.delete(i.pointerId));window.addEventListener("pointercancel",i=>ks.delete(i.pointerId));function zf(){ks.clear(),Tr(),Ot.playing&&!ee.menu&&!Is&&ye("settings")}window.addEventListener("blur",zf);document.addEventListener("visibilitychange",()=>{Oi=document.hidden,Dn.mute(Oi||!Dn.sound),Oi?zf():Tr()});window.addEventListener("resize",()=>Sn.resize());window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("pointerup",()=>{je>0&&je<1.16&&(je=0,ye("result"))});function Ff(i){const t=bo?Math.max(0,(i-bo)/1e3):0;if(bo=i,!Oi){const e=Math.min(t,.1);!ee.menu&&!Is&&(je>0?(je=Math.max(0,je-e),je||ye("result")):Lf.advance(t,()=>{const s=wl.read();if(Ot.phase==="ready"&&(s.x||s.z)&&Ar(),Ot.phase==="farm"&&!Ot.farmTick){if(!s.x&&!s.z&&!s.hold&&!s.dash)return!0;we.begin(Ot.layout)}return Ot.step(s),ko(),!ee.menu&&!je}));const n=!!ee.menu||Is;(!n||!Sn.span||Xc)&&(Xc=!1,Sn.render(Ot,n?0:e,ee.menu==="skins"?ee.preview:we.data.skin)),ee.update(Ot,Sn,n?0:e)}requestAnimationFrame(Ff)}If();ee.bindBelt(()=>Ot,ye);oM.get("mode")==="downhill"&&Ar("downhill");we.failed&&ee.alert("存档读取失败，可在设置中重试");requestAnimationFrame(Ff);
