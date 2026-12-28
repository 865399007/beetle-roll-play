(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const yf={escapeSec:30},Sf={dashFactor:1.8,dashSec:.45,dashCooldownSec:5},bf={wide:{minWidthM:7.72,widthPerRadius:8.25,heightM:9.68,heightPerRadius:2.45},ready:{pitchDeg:36,minWidthM:9.02,heightM:9.56},escape:{pitchDeg:38,minWidthM:18.5,heightM:22}},Ef={damagePct:10},ba={clock:yf,move:Sf,camera:bf,contact:Ef,escape:{startU:1e3,countdownSec:3,rewards:{metersPerCoin:10,perBonus:3,finish:10,clean:5},lengthM:100,halfWidthM:7,speedMps:4,sideSpeedMps:5,tractorStartM:-8,tractorSpeedMps:3.95,slowSpeedMps:1,slowSec:1.5,maxHits:3,postHalfWidthM:1.5,gateBonusU:50,bonusRadiusM:.25,gates:[{s:14,blockX:0,bonusX:3.6},{s:32,blockX:3.6,bonusX:-3.6},{s:50,blockX:-3.6,bonusX:0},{s:68,blockX:0,bonusX:-3.6},{s:86,blockX:-3.6,bonusX:3.6}]}},wf=1228,Tf=10,Af={hz:60,maxSteps:6,bossSecond:240,endSecond:300},Rf={hp:100,hurtLockSec:.8,startU:50,radiusM:.42,maxRadiusM:1.32,deadZone:.12,lightMps:2.8,heavyMps:2.3,lightDpsTurn:540,heavyDpsTurn:250,heavyAtU:1e3,accelerateSec:.1,brakeSec:.16,dashSec:.35,dashSpeedFactor:2,dashCdSec:4,dashIFrameSec:.2,chargeM:10,rollMinMps:.6,rollHitCdSec:.55,rollHit:12,kgPerBonus:10,dashHitFactor:2,pickupPadM:.12,weaponSlots:4,passiveSlots:4,xpByLevel:[0,10,32,58,93,134,182,238,304,382,474,580,700,836,990],duplicateXp:8,fallbackHeal:15,firstProtectSec:8},Cf={halfX:12,halfZ:16,home:[0,10],gridM:2,starter:[["pellet",0,9],["clod",0,8],["carrot",0,7],["clod",0,6],["pat",0,5]],fixedHen:[0,3.7],forcedHive:[3,2],pods:[[-3.5,2],[-8,7],[8,8],[-8,-3],[8,-5],[0,-11]],podOrder:["cactus","wheel","barrel","mushroom","mill","rod"],layouts:[[0,1,2,3,4,5],[4,5,3,0,1,2],[2,4,1,5,3,0]],blockers:[["cottage",-8.8,-12.4,1.4,.85],["shed",-6,-11.8,.8,.65],["cart",8.7,12.3,.6,.4],["rocks",-9,12,.6,.55],["pine",9.6,-12.2,.35,.35]],food:[{id:"pellet",name:"羊粪粒",gainU:10,n:32,respawn:14,r:.1},{id:"clod",name:"草粪团",gainU:30,n:16,respawn:20,r:.16},{id:"carrot",name:"胡萝卜",gainU:30,n:10,respawn:23,r:.14},{id:"pat",name:"大牛粪",gainU:50,n:8,respawn:28,r:.21}],livestock:[["sheep",6,500,100,.22],["cow",1,1e3,200,.42]],henBonusU:80,sourceR:.25,resupplyAt:[48,144],bonusPatchAt:[60,156],patchCenters:[[-5,0],[5,-1],[0,-6]],patchSec:20,patchFood:5},Pf={pitch:56,minWidth:6.6,diameterRatio:.265,zoomSec:.35,target:[.52,.57],bossWidth:11.6},Lf=[{id:"hen",name:"母鸡",needU:200,cd:1.2,range:4.5,hit:[16,24,32],count:[1,1,1],effect:"鸡蛋直射，命中首个目标"},{id:"hive",name:"蜂窝",needU:250,cd:1.5,range:5,hit:[8,9,10],count:[2,3,4],effect:"按精英优先派蜂，每蜂命中一次"},{id:"barrel",name:"油桶",needU:350,cd:2.4,range:3.8,hit:[26,38,52],count:[1,1,1],effect:"投掷油罐，落点半径 1.15 m 爆炸"},{id:"mushroom",name:"蘑菇",needU:400,cd:2,range:3.6,hit:[6,9,12],count:[3,3,3],effect:"半径 1.1 m 孢子区，0、0.5、1 秒各一跳"},{id:"cactus",name:"仙人掌",needU:250,cd:1,range:1.6,hit:[11,17,24],count:[1,1,1],effect:"球缘向外发刺，范围内每敌一次"},{id:"wheel",name:"车轮",needU:300,cd:1.6,range:4.2,hit:[16,24,32],count:[1,1,1],effect:"穿透直线上的前三个敌人"},{id:"mill",name:"风车",needU:450,cd:2.1,range:3.8,hit:[18,27,36],count:[1,1,1],effect:"半径 1.4 m 阵风，将小怪向落点拉 0.65 m"},{id:"rod",name:"避雷针",needU:500,cd:1.4,range:4.5,hit:[14,21,28],count:[1,1,1],effect:"首击后向 1.8 m 内不同单位跳跃两次"}],Df=[{id:"bombEgg",name:"爆炸鸡蛋",pair:["hen","barrel"],cd:1.2,range:4.6,hit:[46,56,66],count:[1,1,1],effect:"每枚鸡蛋落点半径 1.35 m 爆炸一次"},{id:"venom",name:"毒蜂群",pair:["hive","mushroom"],cd:1.5,range:5,hit:[13,16,18],count:[4,4,4],effect:"四蜂追击，每蜂命中附加半径 0.8 m 的半伤毒雾"},{id:"spike",name:"滚刺轮",pair:["cactus","wheel"],cd:1.2,range:4.2,hit:[40,49,58],count:[1,1,1],effect:"直线穿透 5 敌，同时对 1 m 内未中者造成一半伤害"},{id:"storm",name:"雷暴风眼",pair:["mill","rod"],cd:1.4,range:4.5,hit:[40,49,58],count:[1,1,1],effect:"半径 1.6 m 拉拢后击中至多 5 个敌人"}],Uf=[{id:"reach",name:"黏性",rankValues:[.25,.5],unit:"普通拾取额外距离 m"},{id:"speed",name:"健足",rankValues:[8,16],unit:"移动速度增加 %"},{id:"shell",name:"甲壳",rankValues:[12,24],unit:"受伤减少 %"},{id:"breath",name:"蓄力",rankValues:[9,8],unit:"齐射充能距离 m"},{id:"drift",name:"转向",rankValues:[20,40],unit:"转速增加 %"},{id:"cool",name:"急行",rankValues:[3.5,3],unit:"冲刺冷却秒数"},{id:"aim",name:"瞄准",rankValues:[10,20],unit:"武器索敌距离增加 %"},{id:"bite",name:"重击",rankValues:[10,20],unit:"碾压伤害增加 %"}],If=[{id:"ant",name:"工蚁",hp:12,r:.14,speed:1.1,damage:9,xp:1,cd:1.2,tell:.25},{id:"guard",name:"兵蚁",hp:36,r:.21,speed:.9,damage:15,xp:2,cd:2,tell:.45},{id:"spit",name:"酸蚁",hp:24,r:.16,speed:.85,damage:12,xp:2,cd:3,tell:.7},{id:"horn",name:"独角仙",hp:480,r:.66,speed:1.35,damage:28,xp:18,cd:5,tell:1.1},{id:"ram",name:"公羊",hp:100,r:.44,speed:1.64,damage:15,xp:4,cd:5,tell:.85},{id:"boar",name:"野猪",hp:145,r:.53,speed:2.15,damage:21,xp:6,cd:3.8,tell:.87},{id:"scorpion",name:"赤岩蝎",hp:96,r:.46,speed:1.55,damage:16,xp:5,cd:4.2,tell:1.16},{id:"croc",name:"沼鳄",hp:155,r:.56,speed:1.85,damage:23,xp:7,cd:5.2,tell:1.32},{id:"king",name:"铁角王",hp:3900,r:.92,speed:1.4,damage:34,xp:0,cd:4.5,tell:1.25}],Nf=[{start:0,end:24,every:3,batches:[[2,0,0]]},{start:24,end:72,every:3,batches:[[3,0,0],[3,1,0]]},{start:72,end:120,every:3,batches:[[3,1,0],[3,1,1]]},{start:120,end:168,every:2.5,batches:[[3,2,1]]},{start:168,end:216,every:2,batches:[[3,2,1]]},{start:216,end:240,every:2,batches:[[4,2,2]]},{start:240,end:300,every:4,batches:[[3,1,0]]}],kf=[[84,480],[196,780]],zf=60,Ff=2,Of={clearCoins:60,perLevel:5,perMinute:5,skins:[["charcoal","炭黑",0],["umber","赤褐",200],["silver","岩灰",420],["amber","古铜",720]]},Wt={seed:wf,kgUnits:Tf,clock:Af,player:Rf,map:Cf,camera:Pf,weapons:Lf,fusions:Df,passives:Uf,enemies:If,waves:Nf,eliteSpawns:kf,maxMob:zf,maxElite:Ff,meta:Of},{player:Nt,map:It,clock:oo,camera:Fn}=Wt,{escape:re,move:Ea,contact:Bf,camera:Tn}=ba,mo=Wt.meta.skins.map(([i,t,e])=>({id:String(i),name:String(t),coins:+e})),gs=oo.hz,Jt=1/gs,st=i=>Math.round(i*gs),De=i=>String(i/Wt.kgUnits),Zt=(i,t,e)=>Math.max(t,Math.min(e,i)),Hf=i=>Math.min(Nt.maxRadiusM,Nt.radiusM*Math.cbrt(i/Nt.startU)),Te=i=>Vf[i],Vf=Object.fromEntries([...Wt.weapons,...Wt.fusions].map(i=>[i.id,i])),Qs=i=>Wt.fusions.find(t=>t.pair.includes(i)),bo=i=>Wt.passives.find(t=>t.id===i),Ve=(i,t)=>{const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n);return s?{x:e/s,z:n/s}:{x:0,z:-1}},jh={x:0,z:0},wt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function ml(i,t){const e=Math.hypot(i,t);if(e<=Nt.deadZone)return{...jh};const n=(Math.min(1,e)-Nt.deadZone)/(1-Nt.deadZone)/e;return{x:Math.round(i*n*1e3)/1e3,z:Math.round(t*n*1e3)/1e3}}function an(i){return function(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}}const fr=It.blockers.map(([i,t,e,n,s])=>({kind:String(i),x:+t,z:+e,w:+n,d:+s}));function Zs(i,t,e=fr){return(e.open||Math.abs(i.x)+t<=It.halfX&&Math.abs(i.z)+t<=It.halfZ)&&e.every(n=>Math.hypot(Math.max(0,Math.abs(n.x-i.x)-n.w),Math.max(0,Math.abs(n.z-i.z)-n.d))>t)}function Ae(i,t,e=fr){e.open||(i.x=Zt(i.x,t-It.halfX,It.halfX-t),i.z=Zt(i.z,t-It.halfZ,It.halfZ-t));for(const n of e){const s=i.x-n.x,r=i.z-n.z,o=s-Zt(s,-n.w,n.w),a=r-Zt(r,-n.d,n.d),c=o*o+a*a;if(!(c>=t*t))if(!c)n.w-Math.abs(s)<n.d-Math.abs(r)?i.x=n.x+(n.w+t)*Math.sign(s||1):i.z=n.z+(n.d+t)*Math.sign(r||1);else{const l=t/Math.sqrt(c)-1;i.x+=o*l,i.z+=a*l}}}function si(i,t,e,n){const s=i.x-e.x,r=i.z-e.z,o=t.x-i.x,a=t.z-i.z,c=s*s+r*r-n*n;if(c<=0)return 0;const l=o*o+a*a,h=o*s+a*r,u=h*h-l*c;return!l||h>=0||u<0?1/0:(-h-Math.sqrt(u))/l}function Gf(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-8)return;const r=s/(2*n),o=Math.sin(r)/s,a=e*o,c=-t*o,l=Math.cos(r),[h,u,f,d]=i;i[0]=l*h+a*d-c*u,i[1]=l*u+c*h-a*f,i[2]=l*f+c*d+a*u,i[3]=l*d-a*h-c*f;const g=Math.hypot(...i);for(let x=0;x<4;x++)i[x]/=g}class Wf{left=0;dropped=0;clear(){this.left=0}advance(t,e){for(this.left+=Math.max(0,t)*gs,this.left>oo.maxSteps&&(this.dropped+=this.left-oo.maxSteps,this.left=oo.maxSteps);this.left>=1-1e-9;)if(this.left-=1,!e()){this.clear();break}}}const dr=[50,120,250,500],Ui={blast:{name:"爆裂球",icon:"bombEgg",text:["碾中敌人引爆周围，造成 28 伤害","爆炸扩大，伤害升到 48"]},spark:{name:"雷鸣球",icon:"rod",text:["每滚 5 米，电击 3 个目标","每滚 4 米，电击 5 个目标"]},thorns:{name:"荆棘球",icon:"spike",text:["每秒刺伤贴身敌人，静止也生效","刺伤范围扩大，伤害翻倍"]},magnet:{name:"贪吃球",icon:"reach",text:["吸入附近食物，多获得 25% 重量","吸力加倍，多获得 50% 重量"]},flock:{name:"鸡群球",icon:"hen",text:["两只小鸡护卫，轮流投蛋","四只小鸡护卫，投蛋加快"]},gas:{name:"沼气球",icon:"mushroom",text:["滚动留下 3 秒毒雾，持续伤敌","毒雾扩大，伤害翻倍"]},iron:{name:"重岩球",icon:"shell",text:["碾伤 +60%，减伤 15%，减速 6%","碾伤 +120%，减伤 30%，减速 12%"]}},$h=Object.keys(Ui),Kh=(i,t)=>Ui[i].text[t-1],Xf=()=>({blast:0,spark:0,thorns:0,magnet:0,flock:0,gas:0,iron:0});class Yf{constructor(t=!1){this.racing=t,t&&(this.x=this.z=0,this.immune=0,this.save())}racing;x=It.home[0];z=It.home[1];u=Nt.startU;before={x:this.x,z:this.z};speed=0;angle=0;turn=1;dist=0;hit=0;immune=st(Nt.firstProtectSec);cooldown=0;boost=0;charge=0;hp=Nt.hp;maxHp=Nt.hp;rot=[0,0,0,1];passives={};attached=[];mud=0;blocks=fr.slice();forms=Xf();wind=0;flight;rainy=!1;recoil;get frenzy(){return this.u>=1e4&&!this.racing}get r(){return this.racing?Math.min(1.2,.34*Math.cbrt(this.u/50)):Hf(this.u)+Math.min(.91,Math.max(0,Math.cbrt(this.u/1550)-1))}get fx(){return Math.sin(this.angle)}get fz(){return-Math.cos(this.angle)}value(t,e=0){return this.passives[t]?bo(t).rankValues[this.passives[t]-1]:e}mult(t){return 1+this.value(t)/100}get dashTicks(){return st(this.racing?Ea.dashCooldownSec:this.value("cool",Nt.dashCdSec))}save(){this.before.x=this.x,this.before.z=this.z}advance(){const t=this.x-this.before.x,e=this.z-this.before.z;this.dist+=Math.hypot(t,e),Gf(this.rot,t,e,this.r)}socket(t){const e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n),r=s?e/s:this.fx,o=s?n/s:this.fz,a=.62,[c,l,h,u]=this.rot,f=Math.hypot(1,a),d=2*(h*a-l*o),g=2*(c*o-h*r),x=2*(l*r-c*a);return[(r+u*d+h*g-l*x)/f,(a+u*g+c*x-h*d)/f,(o+u*x+l*d-c*g)/f]}move(t){this.save();const e=Zt((this.u-Nt.startU)/(Nt.heavyAtU-Nt.startU),0,1),n=Math.min(1,Math.hypot(t.x,t.z));if(n&&!this.boost){const x=(Nt.lightDpsTurn+(Nt.heavyDpsTurn-Nt.lightDpsTurn)*e)*this.mult("drift")*Math.PI/180*Jt,m=Math.atan2(t.x,-t.z)-this.angle;let p=Math.atan2(Math.sin(m),Math.cos(m));Math.abs(Math.abs(p)-Math.PI)<1e-6&&(p=this.turn*Math.PI),Math.abs(p)>1e-5&&(this.turn=Math.sign(p)),this.angle+=Zt(p,-x,x)}const s=!!t.dash&&!this.cooldown&&!this.boost&&(!!n||this.speed>.02);s&&(this.boost=st(Nt.dashSec),this.cooldown=this.dashTicks,this.immune=Math.max(this.immune,st(Nt.dashIFrameSec)));const r=this.boost>0,o=(Nt.lightMps+(Nt.heavyMps-Nt.lightMps)*e)*this.mult("speed")*(this.mud>0?.67:1)*(1-.06*this.forms.iron)*(this.frenzy?1.27:1);r?this.speed=o*Nt.dashSpeedFactor:this.speed+=(o*n-this.speed)*(1-Math.exp(-Jt/(n?Nt.accelerateSec:Nt.brakeSec*(this.rainy?3.8:1)))),this.speed<.02&&(this.speed=0);const a=this.fx*this.speed*Jt,c=this.fz*this.speed*Jt;if(this.x+=a,this.z+=c,this.recoil){const x=this.recoil;this.x+=x.x*.18,this.z+=x.z*.18,x.x*=.82,x.z*=.82,Math.hypot(x.x,x.z)<.02&&(this.recoil=void 0)}const l=this.x,h=this.z;Ae(this,this.r,this.blocks),r&&(this.boost--,Math.hypot(this.x-l,this.z-h)>1e-6&&(this.boost=0,this.speed=0));const u=this.x-this.before.x,f=this.z-this.before.z,d=Math.abs(u)<=Math.abs(a)+1e-6&&Math.abs(f)<=Math.abs(c)+1e-6||Math.hypot(u,f)<=this.speed*Jt+1e-6,g=d?Math.hypot(u,f):0;return(d||this.recoil)&&this.advance(),r||(this.charge=Math.min(1,this.charge+g/this.value("breath",Nt.chargeM))),this.charge>1-1e-8&&(this.charge=1),{dash:s,boosted:r,rolling:g/Jt>=Nt.rollMinMps}}}const qf=["heal","life","power","coins"],Zf=i=>Nt.xpByLevel.filter(t=>i>=t).length;class jf{constructor(t=Wt.seed,e=!1){this.seed=t,this.player=new Yf(e),this.genes=an(t+773),this.draw=an(t+537)}seed;player;farmTick=0;roadTick=0;slots=Array(Nt.weaponSlots).fill(null);xp=0;kills=0;spent=0;power=0;extra=0;prompt="";cards=[];events=[];choices=[];fusion="";tracked="";prompted=new Set;henBonus=!1;seq=0;evolutions=[];unlocked=0;genes;draw;queue=[];requested="";declined=!1;get tick(){return this.farmTick+this.roadTick}get level(){return Zf(this.xp)}get held(){return this.queue[0]}get incoming(){return this.requested||this.held?.kind||""}emit(t,e=0,n=this.player,s=0,r=""){this.events.push({kind:t,delta:e,x:n.x,z:n.z,tick:this.tick,seq:++this.seq,id:s,source:r})}owned(t){return this.slots.find(e=>e&&(e.kind===t||e.kind===Qs(t)?.id))}pair(t){const e=Wt.fusions.find(s=>s.id===t);if(!e)return[];const n=e.pair.map(s=>this.slots.findIndex(r=>r?.kind===s&&r.rank>=2)).sort((s,r)=>s-r);return n[0]<0?[]:n}get available(){return Wt.fusions.filter(t=>this.pair(t.id).length)}mate(t){return Qs(t)?.pair.find(e=>e!==t)}missing(){const t=[];for(const e of this.slots){const n=e&&this.mate(e.kind);n&&!this.owned(n)&&t.push(n)}return t}addXp(t){this.xp+=t}convert(){this.level>=Nt.xpByLevel.length?this.extra+=5:this.addXp(Nt.duplicateXp)}star(t){if(t.rank===3){this.convert(),this.emit("converted");return}t.rank++,this.emit("star",t.rank,this.player,0,t.kind)}mount(t,e,n){const s=this.player;let r=s.socket(e);for(let o=1;o<=10&&this.slots.some((a,c)=>a&&n!==c&&a.local.reduce((l,h,u)=>l+h*r[u],0)>.61);o++){const a=o*2.4,c=.93-.18*o,l=Math.sqrt(1-c*c);r=[Math.cos(a)*l,c,Math.sin(a)*l]}this.slots[n]={kind:t,rank:1,cd:0,local:r,since:this.tick},t==="hen"&&!this.henBonus&&(s.u+=It.henBonusU,this.henBonus=!0,this.emit("hen",It.henBonusU)),this.emit("attach",0,s,n,t),this.tracked===t&&(this.tracked="")}complete(t=!0){const e=this.queue.shift();e&&(e.taken=t,e.ignore=!t),this.declined=!1,this.requested=""}reserve(t){!t.taken&&!t.ignore&&!this.queue.includes(t)&&this.queue.push(t)}boxes(){const t=[...this.missing(),...this.slots.filter(e=>e&&e.rank<3).map(e=>e.kind)];return[...new Set(t)].slice(0,2).concat(this.player.hp<this.player.maxHp?"heal":"xp")}draft(){const t=this.player,e=this.slots.filter(r=>r&&r.rank<3).map(r=>r.kind),n=Wt.passives.map(r=>r.id).filter(r=>(t.passives[r]||0)<2&&(t.passives[r]||Object.keys(t.passives).length<Nt.passiveSlots)),s=r=>{const o=[];for(const a of r){if(this.cards.includes(a))continue;o.push(a);const c=this.mate(a);c&&this.owned(a)?.rank===1&&(this.owned(c)?.rank||0)>=2&&o.push(a)}o.length&&this.cards.push(o[Math.floor(this.draw()*o.length)])};for(s(e),s(n);this.cards.length<Math.min(3,e.length+n.length);)s([...e,...n]);for(const r of qf)this.cards.length<3&&(r!=="heal"||t.hp<t.maxHp)&&this.cards.push(r)}upgrade(t){const e=this.player,n=this.owned(t);if(n)this.star(n);else if(t==="heal")e.hp=Math.min(e.maxHp,e.hp+Nt.fallbackHeal);else if(t==="life")e.maxHp+=5,e.hp+=5;else if(t==="power")this.power+=3;else if(t==="coins")this.extra+=5;else if(t==="xp")this.convert();else{const s=e.dashTicks;e.passives[t]=(e.passives[t]||0)+1,t==="cool"&&(e.cooldown=Math.ceil(e.cooldown*e.dashTicks/s))}}offer(t){this.prompted.add(t),this.prompt="fusion",this.fusion=t}reopen(t){!this.prompt&&this.pair(t).length&&this.offer(t)}decisions(t=!1){if(this.prompt)return;for(;this.held;){const n=this.held;if(n.type==="box"&&!this.requested){if(t)return;this.cards=this.boxes(),this.prompt="box";return}const s=this.incoming,r=this.owned(s),o=this.slots.indexOf(null);if(r)this.star(r);else if(o>=0)this.mount(s,n,o);else{const a=this.queue.findIndex((l,h)=>h>0&&l.type==="weapon"&&this.owned(l.kind));if(a>0){const[l]=this.queue.splice(a,1);this.star(this.owned(l.kind)),l.taken=!0;continue}if(t)return;const c=this.available[0];c&&!this.declined?this.offer(c.id):this.prompt="swap";return}this.complete()}if(t)return;const e=this.available.find(n=>!this.prompted.has(n.id));if(e){this.offer(e.id);return}if(this.evolutions.length<Math.min(dr.length,this.unlocked)){const n=$h.filter(r=>this.player.forms[r]<2),s=n.find(r=>this.player.forms[r]===1);for(s&&this.cards.push(n.splice(n.indexOf(s),1)[0]);this.cards.length<3;)this.cards.push(n.splice(Math.floor(this.genes()*n.length),1)[0]);this.prompt="evolve",this.emit("mutation");return}this.spent<this.level-1&&(this.prompt="level",this.draft(),this.emit("level"))}choose(t){const e=this.prompt;if(!e)return!1;if(e==="evolve"){if(!this.cards.includes(t))return!1;const n=t;this.evolutions.push(n),this.emit("evolved",++this.player.forms[n],this.player,0,t)}else if(e==="level"){if(!this.cards.includes(t))return!1;this.upgrade(t),this.spent++}else if(e==="fusion")if(t==="fuse"){const[n,s]=this.pair(this.fusion);if(n===void 0)return!1;const r=this.slots[n],o=this.slots[s];this.slots[n]={kind:this.fusion,rank:r.rank+o.rank-3,local:r.local,since:this.tick,cd:Math.min(r.cd,o.cd,st(Te(this.fusion).cd))},this.slots[s]=null,this.tracked="",this.emit("fuse",0,this.player,n,this.fusion)}else if(t==="later")this.declined=!!this.held;else return!1;else if(t==="leave")this.complete(!1);else if(e==="box"){if(!this.cards.includes(t))return!1;const n=Wt.weapons.find(s=>s.id===t);if(n){if(!this.owned(t)&&n.needU>this.player.u)return!1;this.requested=t}else this.upgrade(t),this.complete()}else{if(t==="xp")this.convert();else if(/^swap[0-3]$/.test(t))this.mount(this.incoming,this.held,Number(t.slice(-1)));else return!1;this.complete()}return this.choices.push({tick:this.tick,action:t}),this.prompt="",this.cards=[],this.fusion="",this.decisions(),!0}}class $f extends jf{constructor(t=Wt.seed,e=!1,n=0){if(super(t,e),this.layout=n,this.drops=an(t+73),!e){this.source("hen",...Do(It.fixedHen)),this.source("hive",...Do(It.forcedHive)),It.layouts[n].forEach((s,r)=>this.source(It.podOrder[s],...Do(It.pods[r])));for(const[s,r,o]of It.starter)this.food(String(s),+r,+o);for(const s of It.food)for(let r=this.items.filter(o=>o.kind===s.id).length;r<s.n;r++){const o=this.spot(null,300);if(!o)throw Error("田野布点失败");this.food(s.id,o.x,o.z)}for(const[s,r,o,a,c]of It.livestock)for(let l=0;l<+r;l++)this.drop("animal",String(s),s==="sheep"?-9+l%3*1.15:6,s==="sheep"?-9.3+Math.floor(l/3)*1.16+.26*Math.sin(l*8):-8,+c,+o,+a)}}layout;items=[];drops;next=0;prevPatch=-1;peck=0;warned=!1;peckNext=0;fled=-1;henState="idle";drop(t,e,n,s,r,o=0,a=0){const c={id:++this.next,type:t,kind:e,x:n,z:s,r,need:o,gain:a,base:{x:n,z:s},taken:!1,ignore:!1,locked:!1,until:0,angle:2.25,respawn:0};return this.items.push(c),c}source(t,e,n){const s=Wt.weapons.find(r=>r.id===t);return this.drop("weapon",t,e,n,It.sourceR,s.needU)}food(t,e,n){const s=It.food.find(r=>r.id===t);return this.drop("food",t,e,n,s.r,0,s.gainU)}spot(t,e=20){let n;for(let s=0;s<e;s++){const r=t?{x:t.x+this.drops()*8-4,z:t.z+this.drops()*8-4}:{x:(this.drops()*2-1)*(It.halfX-.65),z:(this.drops()*2-1)*(It.halfZ-.65)};if(!(!Zs(r,.36,this.player.blocks)||!t&&Math.abs(r.x)<.9&&r.z>1.5&&r.z<11.5)&&!(t&&wt(this.player,r)<=this.player.r+1.5)&&!this.items.some(o=>!o.taken&&wt(r,o)<.75)){if(!t||wt(r,this.player)>6)return r;n=r}}return n}patch(t){for(let e=0;e<It.patchFood;e++){const n=e*2*Math.PI/It.patchFood,s={x:t.x+Math.cos(n),z:t.z+Math.sin(n)};Ae(s,.23,this.player.blocks),this.food("clod",s.x,s.z).until=this.tick+st(It.patchSec)}this.emit("patch",0,t)}resupply(){const t=this.player,e=this.tick;if(It.bonusPatchAt.some(n=>e===st(n))){const n=It.patchCenters.map((o,a)=>a).filter(o=>o!==this.prevPatch);this.prevPatch=n[Math.floor(this.drops()*n.length)];const[s,r]=It.patchCenters[this.prevPatch];this.patch({x:s+Math.round(t.x/(It.halfX*2))*It.halfX*2,z:r+Math.round(t.z/(It.halfZ*2))*It.halfZ*2})}if(e===st(It.resupplyAt[0])&&this.slots.filter(Boolean).length<2){const n=this.items.filter(s=>!s.taken&&s.type==="weapon"&&!this.owned(s.kind)&&t.u>=s.need).sort((s,r)=>+(r.kind==="hive"||r.kind==="hen")-+(s.kind==="hive"||s.kind==="hen")||wt(s,t)-wt(r,t))[0];if(n)for(let s=0;s<12;s++){const r=t.angle+(s%2?1:-1)*s*.27,o={x:t.x+Math.sin(r)*(t.r+1.5),z:t.z-Math.cos(r)*(t.r+1.5)};if(Zs(o,.35,t.blocks)&&!this.items.some(a=>!a.taken&&a!==n&&wt(a,o)<.55)){Object.assign(n,o,{base:o,ignore:!1}),this.tracked=n.kind,this.emit("support",0,n,n.id,n.kind);return}}this.patch({x:t.x+t.fx*2.6,z:t.z+t.fz*2.6})}if(e===st(It.resupplyAt[1])&&!this.slots.some(n=>n&&Wt.fusions.some(s=>n.kind===s.id))){const n=this.missing()[0];n&&(this.items.filter(r=>!r.taken&&r.kind===n).sort((r,o)=>wt(r,t)-wt(o,t))[0]?this.tracked=n:(this.drop("box","box",t.x,t.z,.29),this.tracked="box"),this.emit("support",0,t,0,n))}}animateDrops(t){const e=this.player,n=this.tick;for(const s of this.items){if(s.taken){if(s.respawn&&s.respawn<=n){const c=this.spot(s.base);c?Object.assign(s,c,{id:++this.next,taken:!1,respawn:0}):s.respawn=n+st(1)}continue}if(s.until&&n>=s.until){s.taken=!0;continue}if(s.type==="food"&&e.forms.magnet){const c=wt(e,s);if(c>e.r&&c<e.r+1.65*e.forms.magnet){const l=Ve(s,e);s.x+=l.x*Jt*5.5,s.z+=l.z*Jt*5.5}}if(s.type==="animal"){const c=n*.007+s.id*2.4;s.x=s.base.x+.29*Math.sin(c),s.z=s.base.z+.19*Math.cos(c),s.angle=Math.atan2(Math.cos(c),-Math.sin(c))}if(s.kind!=="hen")continue;const r=wt(e,s)-e.r,o=Ve(s,e);let a=0;if(e.u>=s.need?(this.peck=0,this.fled<0&&(this.fled=n),this.henState="flee",r<4.2&&(n-this.fled)%st(1.5)<st(.9)&&(a=-1.15)):this.peck?--this.peck===0&&(this.warned&&r<=.46&&t(4,-1),this.warned=!0,this.henState="idle"):r<=.52&&n>=this.peckNext?(this.peck=st(.45),this.peckNext=n+st(2),this.henState="warn",this.emit("warn-hen")):r<4.2&&r>.41?(this.henState="chase",a=.69):this.henState="idle",s.angle=Math.atan2(o.x,o.z)+(this.henState==="flee"?Math.PI:0),s.x+=o.x*a*Jt,s.z+=o.z*a*Jt,e.u<s.need&&wt(s,s.base)>2){const c=Ve(s.base,s);s.x=s.base.x+2*c.x,s.z=s.base.z+2*c.z}Ae(s,s.r,e.blocks)}}collect(){const t=this.player,e=[];for(const s of this.items){if(s.taken)continue;const r=t.r+s.r+(s.type==="food"?Nt.pickupPadM+t.value("reach")+(t.rainy?.8:0):0);if(Math.abs(s.x-t.x)>r+.35||Math.abs(s.z-t.z)>r+.35){s.ignore=s.locked=!1;continue}const o=si(t.before,t,s,r);o<=1?e.push({d:s,time:o}):wt(t,s)>r+.08&&(s.ignore=!1)}const n={food:0,animal:1,weapon:2,box:3};e.sort((s,r)=>n[s.d.type]-n[r.d.type]||s.time-r.time||s.d.id-r.d.id);for(const{d:s}of e){if(t.u<s.need){!s.locked&&s.kind!=="hen"&&this.emit("need",s.need-t.u,s,s.id,s.kind),s.locked=!0;continue}if(s.type==="weapon"||s.type==="box"){this.reserve(s);continue}s.taken=!0,s.type==="food"&&!s.until&&(s.respawn=this.tick+st(It.food.find(o=>o.id===s.kind).respawn));const r=Math.round(s.gain*(s.type==="food"?1+t.forms.magnet*.25:1));t.u+=r,t.attached.push({kind:s.kind,local:t.socket(s),tick:this.tick,animal:s.type==="animal"}),t.attached.length>8&&t.attached.shift(),this.emit("pickup",r,s,s.id,s.kind)}this.decisions(!0)}}function Do(i){return[i[0],i[1]]}const Kf=["ant","guard","spit","horn","king"],Jh=Object.fromEntries(Wt.enemies.map(i=>[i.id,i]));class Qh{constructor(t,e,n,s){this.id=t,this.kind=e,this.x=n.x,this.z=n.z,this.cfg=Jh[e],this.r=this.cfg.r,this.hp=this.max=s??this.cfg.hp}id;kind;x;z;cfg;r;hp;max;mode="walk";attack="bite";until=0;ready=0;nextRoll=0;step=0;hurt=0;phase=1;breaks=0;double=!1;struck=!1;aim={x:0,z:1};start={x:0,z:0};end={x:0,z:0};reach=0;angle=0;guardian=!1;get wildlife(){return!1}power=0;get elite(){return this.kind==="king"||this.kind==="horn"}get active(){return this.hp>0&&this.mode!=="burrow"}}function Jf(i,t,e){const n=wt(i,t);if(n>i.reach+e)return!1;if(n<=e||!i.angle)return!0;const s=Ve(i,t),r=Math.acos(Zt(s.x*i.aim.x+s.z*i.aim.z,-1,1))-i.angle/2;if(r<=0)return!0;const o=Zt(n*Math.cos(r),0,i.reach);return n*n+o*o-2*n*o*Math.cos(r)<=e*e}class Qf{list=[];king;id=0;rng;totals={requested:0,spawned:0,skipped:0,elites:0,boss:0};last=-1;constructor(t){this.rng=an(t+173)}spawn(t,e,n){const s=new Qh(++this.id,t,e,n);return this.list.push(s),t==="king"&&(this.king=s,this.totals.boss++),t==="horn"&&this.totals.elites++,s}spot(t,e,n,s=!1){const r=t.player,o=this.king?Wt.camera.bossWidth:Math.max(Wt.camera.minWidth,2*r.r/Wt.camera.diameterRatio);for(let a=0;a<30;a++){const c=a<6&&this.rng()<.19&&!s,l=a<8?n:a<16?-n:this.rng()>.5?1:-1,h=r.x+(c?this.rng()-.5:l*(.5+.065*this.rng()))*o+l*.32,u=r.z+(c?-o*1.4:(this.rng()-.59)*o*.92),f={x:h,z:u};if(!(wt(r,f)<(s?4:r.r+2+e)||!Zs(f,e,r.blocks))&&!(a<15&&this.list.some(d=>wt(d,f)<d.r+e+.05)))return f}}waves(t){const e=t.tick,n=t.player;if(e!==this.last){if(this.last=e,e%60===0){this.list=this.list.filter(s=>s.elite||wt(s,n)<28);for(const s of this.list){if(!s.elite||wt(s,n)<18)continue;const r=this.spot(t,s.r,1,!0);r&&Object.assign(s,r,{mode:"emerge",until:e+st(1),ready:e+st(1),double:!1})}}for(const[s,r]of Wt.eliteSpawns)if(e===st(s)&&this.list.filter(o=>o.kind==="horn").length<Wt.maxElite){const o=this.spawn("horn",this.spot(t,.66,1,!0)??{x:n.x+5,z:n.z},r);o.ready=e+st(1),t.emit("elite",0,o,o.id),t.tracked="horn"}if(e===st(Wt.clock.bossSecond)&&!this.king){this.list=this.list.filter(o=>!o.elite).sort((o,a)=>wt(o,n)-wt(a,n)).slice(0,15);const s={x:n.x,z:n.z+(n.z>-9?-4.28:4.28)},r=this.spawn("king",Zs(s,.92,n.blocks)?s:this.spot(t,.92,1,!0)??{x:n.x+5,z:n.z});r.mode="emerge",r.until=e+st(1),r.ready=r.until,t.emit("king",0,r,r.id),t.tracked="king"}for(const s of Wt.waves){const r=e-st(s.start),o=st(s.every);if(r<0||e>=st(s.end)||r%o)continue;const a=s.batches[r/o%s.batches.length];let c=this.list.filter(l=>!l.elite).length;for(let l=0;l<3;l++)for(let h=0;h<a[l];h++){const u=++this.totals.requested,f=Kf[l],d=c<Wt.maxMob&&this.spot(t,Jh[f].r,u%2?1:-1);if(!d){this.totals.skipped++;continue}const g=this.spawn(f,d);c++,this.totals.spawned++,g.mode="burrow",g.until=e+st(.8)}}}}tell(t,e,n,s=!1){const r=t.tick,o=t.player,a=e.kind==="king";e.mode="tell",e.attack=n,e.start={x:e.x,z:e.z},e.aim=Ve(e,o),e.reach=e.r+.08,e.angle=0,e.power=e.cfg.damage,e.struck=!1;let c=e.cfg.tell;if(s||(e.ready=r+st(e.cfg.cd)),n==="rush"){const l=s?4:a?5.5:4.5;s&&(c=.8),e.reach=0;for(let h=1;h<=Math.ceil(l*40);h++){const u=Math.min(l,h/40);if(!Zs({x:e.x+e.aim.x*u,z:e.z+e.aim.z*u},e.r,o.blocks))break;e.reach=u}e.end={x:e.x+e.aim.x*e.reach,z:e.z+e.aim.z*e.reach}}else if(n==="acid"){const l=o.speed>.6?o.r*.62:0;e.end={x:o.x-o.fx*l,z:o.z-o.fz*l},e.reach=.65}else n==="slash"?(e.angle=70*Math.PI/180,e.reach=e.r+.6):n==="slam"?(c=1,e.reach=2.3,e.power=27):n==="fan"&&(c=.9,e.angle=110*Math.PI/180,e.reach=2.8,e.power=30);e.until=r+st(c),e.elite&&t.emit("tell",0,e,e.id,n)}action(t,e,n){const s=t.tick,r=t.player;if(e.hurt&&e.hurt--,e.mode==="burrow"||e.mode==="emerge"||e.mode==="recover"||e.mode==="break"){if(s<e.until)return;e.mode="walk"}if(e.mode==="pause"){s>=e.until&&this.tell(t,e,"rush",!0);return}if(e.mode==="tell"){if(s<e.until)return;if(e.attack==="rush")e.mode="charge";else{(e.attack==="acid"?wt(e.end,r)<=e.reach+r.r:Jf(e,r,r.r))&&n(e.power,e.id);const c=e.attack==="acid"?e.end:e;t.emit("strike",0,c,e.id,e.attack),e.mode="recover",e.until=s+st(e.elite?.8:.22);return}}if(e.mode==="charge"){const c={x:e.x,z:e.z},l=Math.min(wt(e.end,e),Jt*(e.kind==="king"?7:6));e.x+=l*e.aim.x,e.z+=l*e.aim.z,!e.struck&&si(c,e,r,e.r+r.r)<=1&&(n(e.power,e.id),e.struck=!0),wt(e,e.end)<1e-5&&(e.double?(e.mode="pause",e.double=!1,e.until=s+st(.35)):(e.mode="recover",e.until=s+st(e.kind==="king"?1.1:1)));return}const o=wt(r,e)-r.r-e.r;if(e.aim=Ve(e,r),s>=e.ready){if(e.elite&&(e.kind==="king"||o<4.4)){const c=e.phase===1?["rush","rush","slam"]:["rush","slam","fan"],l=e.kind==="horn"?"rush":c[e.step++%3];e.double=e.phase===2&&l==="rush",this.tell(t,e,l);return}if(e.kind==="spit"&&o<=3.5){this.tell(t,e,"acid");return}if(e.kind==="guard"&&o<=.55){this.tell(t,e,"slash");return}if(e.kind==="ant"&&o<=.08){this.tell(t,e,"bite");return}}const a=e.kind==="spit"?o<2.6?-1:o>3.5?1:0:o>(e.elite?.57:.014)?1:0;e.x+=Jt*e.cfg.speed*e.aim.x*a,e.z+=Jt*e.cfg.speed*e.aim.z*a,Ae(e,e.r,t.player.blocks)}step(t,e){const n=new Map;for(const s of this.list){if(this.action(t,s,e),s.mode!=="walk"||s.elite)continue;const r=Math.floor(s.x/2)+Math.floor(s.z/2)*32;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=n.get(r+o+a*32);if(c)for(const l of c){const h=s.x-l.x,u=s.z-l.z,f=s.r+l.r+.023,d=h*h+u*u;if(d<f*f){const g=Math.sqrt(d)||.001,x=.52*(f-g)/g;s.x+=h*x,s.z+=u*x,l.x-=h*x,l.z-=u*x,Ae(l,l.r,t.player.blocks)}}}Ae(s,s.r,t.player.blocks),n.has(r)||n.set(r,[]),n.get(r).push(s)}}cleanup(t){for(const n of this.list)n.hp<=0&&(t.kills++,t.addXp(n.cfg.xp),t.emit("kill",n.cfg.xp,n,n.id,n.kind),n.kind==="horn"&&t.drop("box","box",n.x,n.z,.3));this.list=this.list.filter(n=>n.hp>0);const e=this.king;e&&e.hp>0&&e.phase===1&&e.hp<=e.max/2&&(e.phase=2,e.breaks++,e.step=0,e.mode="break",e.double=!1,e.until=t.tick+st(.8),e.ready=Math.max(e.ready,e.until),t.emit("break",0,e,e.id))}}const Wi=Math.PI,Uo=[-1,1];function wa(i){const t=[],e=an(895);function n(s,r,o,a=1,c=0){t.push({kind:s,x:r,z:o,size:a,yaw:c})}if(i){for(let s=-109;s<16;s+=2.3)for(const r of Uo)n("fence",7.25*r,s,2.31,Wi/2),e()<.58&&n("tree",r*(8.33+e()*1.43),s,1.2+e()*1.12,e()*Wi),n("rock",r*(7.86+e()*2),s+.633,1+e()*1.55);for(const s of Uo)for(let r=-115;r<20;r+=17){const o=r+(s>0?8:0)+e()*2,a=(r+115)/17+(s>0?1:0);if(a%3===0)n("barn",s*13.6,o,3.06+.55*e(),-(.35+.35*e())*s),n("hay",s*12.7,o+4,1.96,s*.25),n("barn",s*17.58,o-1.1,1.9,-.83*s);else if(a%3===1){n("crate",s*13.1,o+2,1.73,-.94*s),n("fence",s*14.1,o-1,6.6,.27*s);for(let c=0;c<5;c++)n("sheep",s*(11.7+e()*4.5),o+5+c*1.22,1.21,-s*(1.91+e()*.86))}else{for(let c=0;c<2;c++)n("hay",s*13.61,o+c*3.5,2.39,-.17*s);n("crate",s*12.85,o+7,1.94,-s*.42)}for(let c=0;c<4;c++)n("tree",s*(16.9+e()*3.8),o+4+e()*9,1.2+e()*1.8,e()*Wi)}}else{for(const{kind:s,x:r,z:o,w:a}of fr)(s==="cottage"||s==="shed")&&n("barn",r,o,a*1.38,.49),s==="pine"&&n("tree",r,o,1.43),s==="cart"&&n("crate",r,o,1.33,-.96),s==="rocks"&&n("rock",r,o,3.39);for(const s of Uo){for(let r=-12;r<It.halfX;r+=.88)n("tree",r,s*(It.halfZ+1.24+e()*2),.64+e()*1.28,e()*Wi);for(let r=-16;r<It.halfZ;r+=.95)n("tree",s*(It.halfX+1.26+e()*2),r,.61+e()*1.24,e()*Wi);for(let r=-12;r<=12;r+=2)n("post",r,s*16);for(let r=-14;r<=14;r+=2)n("post",s*12,r)}for(const[s,r,o]of[[-9.2,13.5,5],[8,-13,5],[13,4,6],[-14,-8,6],[5,17,5],[-6,-17,5],[14,-5,6]])for(let a=0;a<o;a++)n("tree",s+(e()-.5)*2,r+(e()-.5)*2,.66+e()*.77,e()*Wi);for(const[s,r,o]of[[-8.4,-10.44,1.1],[4.92,-7.29,.92],[-4.89,6,.79],[6.19,11,.92],[3.3,-12,.95]])n("hay",s,r,o,-.57);for(const[s,r,o]of[[-10.41,-10.82,-.47],[-6,-13.23,.26],[9.1,11.55,.31],[6.93,12.29,.56],[-5.3,6.7,.3],[5.7,-8.5,.37],[-2.86,11.91,-.33],[2.78,8.61,.42],[-3.13,3.7,-.28]])n("fence",s,r,1.58,o);for(const[s,r]of[[0,-.5],[1.19,-1.6],[-3,-4.2],[4,5.6],[-6.6,8.5],[7.8,-10],[.5,-8.2],[-5.4,-6.5],[8,.2]])n("bale",s,r,.57,.31);for(const[s,r]of[[-1.4,-1.7],[.35,-2.8],[6.1,3.3],[-5.6,-3],[2.4,-9.7],[-7,9.4],[9,-2.2],[-9,2.7]])n("keg",s,r,1,0);for(const[s,r]of[[3.8,-3.1],[5.1,-3.3],[-5.5,.3],[8.9,6.4],[-2.7,-10.8],[-7.7,12.6],[-9.9,-4.4],[7.2,-13.4]])n("tree",s,r,.98+e()*.38,e());n("tractor",-6.8,12.6,.46,.92),n("barn",9.4,2.9,1.34,-.48),n("crate",-3.6,-7.6,1.1,.85),n("windmill",4.2,-11.1,1.32,.35);for(let s=0;s<89;s++){const r=e()*24-12,o=e()*32-16;Math.abs(r)<1.3&&o>1||(n("rock",r,o,e()*.51+.25,s),s%3===0&&n("sprig",r+.18,o-.074,.71+s%5*.075,s*1.2))}}return t}const ri={sprig:{name:"嫩草",need:5,gain:1,color:10064180},rock:{name:"石块",need:12,gain:2,color:11640454},bale:{name:"草垛",need:25,gain:9,color:14922826},keg:{name:"火药桶",need:30,gain:10,color:13391650},hay:{name:"麦田",need:40,gain:23,color:15384417},crate:{name:"木车",need:100,gain:44,color:9393205},fence:{name:"栅栏",need:200,gain:24,color:9459251},tree:{name:"松树",need:200,gain:38,color:6578989},windmill:{name:"风车",need:200,gain:56,color:11756342},barn:{name:"农舍",need:500,gain:135,color:12082487},tractor:{name:"拖拉机",need:500,gain:150,color:12207916}};function Ri(i){return(i.kind==="rock"&&i.size>2?100:ri[i.kind].need)*10}const tu=i=>!!ri[i.kind]&&Math.abs(i.x)<It.halfX&&Math.abs(i.z)<It.halfZ;function gl(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.cos(i.yaw),r=Math.sin(i.yaw);if(i.kind==="fence"||i.kind==="hay"||i.kind==="barn"){const o=i.kind==="fence"?.07:i.size*.49;return Math.hypot(Math.max(0,Math.abs(e*s-n*r)-i.size*(i.kind==="fence"?.5:.76)),Math.max(0,Math.abs(n*s+e*r)-o))}return Math.hypot(e,n)-i.size*({rock:.19,sprig:.08,tree:.25,crate:.52,bale:.74,keg:.25,tractor:1.65,windmill:.4}[i.kind]??0)}const td=wa(!1).filter(tu);class ed{pieces=td.map(t=>({...t}));cargo=[];debris=[];scars=[];blocks=Object.assign(fr.slice(),{open:!0});constructor(){for(const t of this.pieces){if(!["windmill","tractor","barn"].includes(t.kind)||this.blocks.some(n=>n.x===t.x&&n.z===t.z))continue;const e=t.kind==="windmill"?.4:t.kind==="tractor"?.72:.92;this.blocks.push({x:t.x,z:t.z,w:e,d:e*.84,kind:t.kind})}}nearby(t,e){return this.pieces.filter(n=>!n.gone&&Math.abs(n.x-t.x)<e+2&&Math.abs(n.z-t.z)<e+2&&gl(n,t)<=e)}crush(t,e){e.gone||(e.gone=!0,this.debris.push({o:e,tick:t.tick,intact:!1}),this.scars.push(e))}take(t,e,n){if(e.gone)return;const s=t.player,r=ri[e.kind];e.gone=!0;const o=this.blocks.findIndex(h=>h.x===e.x&&h.z===e.z);o>=0&&this.blocks.splice(o,1);const a=Ri(e)>=1e3,c=10*Math.round((e.kind==="rock"&&a?30:r.gain)*(n?1:.5));s.u+=c;const l=e.kind==="sprig"||e.kind==="rock"&&!a;if(!l){if(this.debris.push({o:e,tick:t.tick,intact:n}),this.scars.push(e),n&&e.kind!=="keg"){const h=s.socket(e);this.cargo=this.cargo.filter(u=>u.local.reduce((f,d,g)=>f+d*h[g],0)<.55),this.cargo.length>=3&&this.cargo.shift(),this.cargo.push({o:e,local:h})}if(e.kind==="keg"){t.fire.burst(e,2.24,84,"barrel");for(const h of this.nearby(e,2.24))Ri(h)<=2e3&&this.take(t,h,!1)}else a&&t.fire.burst(e,1.9,45,"charge")}if(n?t.stats.eaten++:t.stats.smashed++,s.flight&&!l){const h=++s.flight.combo;h>1&&t.emit("combo",h,e)}t.emit(l?"pickup":n?"eat":"smash",c,e,0,e.kind)}step(t,e){const n=t.player;this.debris=this.debris.filter(s=>t.tick-s.tick<40);for(const s of this.pieces){if(s.gone)continue;if(Math.abs(n.x-s.x)>n.r+2.4||Math.abs(n.z-s.z)>n.r+2.4){s.blocked=!1;continue}const r=this.blocks.find(l=>l.x===s.x&&l.z===s.z),o=r?Math.hypot(Math.max(0,Math.abs(n.x-s.x)-r.w),Math.max(0,Math.abs(n.z-s.z)-r.d)):gl(s,n);if(o>n.r+.015){o>n.r+.3&&(s.blocked=!1);continue}const a=Ri(s),c=e&&(a<=2e3||n.u>=a*.5);n.u>=a||c||s.kind==="keg"?this.take(t,s,n.u>=a&&s.kind!=="keg"):!s.blocked&&a>=250&&(s.blocked=!0,t.emit("locked",a,s,0,s.kind))}n.flight||Ae(n,n.r,this.blocks),n.frenzy&&!t.stats.frenzy&&(t.stats.frenzy=!0,t.emit("frenzy"),t.fire.burst(n,6,180,"barrel"))}}const br={hail:"冰雹",wash:"冲刷",briar:"荆棘",bog:"酸沼",vent:"地火",ram:"公羊",boar:"野猪",scorpion:"赤岩蝎",croc:"沼鳄",venom:"毒液",ant:"工蚁",guard:"兵蚁",spit:"酸蚁",horn:"独角仙",king:"铁角王"};function eu(i,t,e=0){const n=i.player,s=t==="wash"?5:Math.max(3,Math.round(e*.57)),r=Math.max(0,Math.min(n.u-Nt.startU,Math.ceil(n.u*s/100)));n.u-=r,i.stats.lostU+=r,r&&i.emit("erode",-r,n,0,t)}const Ta=st(1.16);class xl{ice=[];soak=0;damaged=!1;step(t,e,n){const s=t.player,r=t.tick;if(e%st(3)===24&&r+Ta<t.encounters.until){const a=Math.floor(e/st(3)),c=a>0&&s.speed>.4&&!s.flight?Math.min(s.speed,3)*.82:0,l=s.angle+a*1.37;for(let h=0;h<(a===0?3:5);h++){const u=l+(h-1)*Math.PI/2,f=h?3.7+s.r*.54:0;this.ice.push({x:s.x+s.fx*c+Math.sin(u)*f,z:s.z+s.fz*c+Math.cos(u)*f,r:h?.88:1.15,at:r+Ta})}t.emit("thunder")}let o=!1;this.ice=this.ice.filter(a=>{const c=r-a.at;if(c<0)return!0;if(c>=st(2.8))return!1;const l=wt(s,a);if(!c){t.fire.flash("hit",a,a.r);for(const h of t.harvest.nearby(a,a.r))["bale","fence","sprig"].includes(h.kind)&&t.harvest.crush(t,h);l<=a.r+s.r*.48&&!s.immune&&n(r<st(80)?13:18,-101,"hail")}return l<a.r+.14&&!s.flight&&(o=!0),!0}),o?++this.soak>=st(.65)&&(this.soak=0,eu(t,"wash")):this.soak=0}}const nd=(i,t)=>i.x*t.x+i.z*t.z,id={x:0,z:0};class _l{constructor(t,e,n,s,r){this.kind=e,this.pass=n,this.total=s;const o=e==="tractor",a=t.player;this.lockAt=t.tick+st(n===1?.86:.68),this.speed=(o?11.7:10.4)+(t.tick>=st(100)?1.5:0),this.radius=o?.98:.43,this.offsets=o?[0]:[0,-.83,.83],this.width=o?this.radius:this.radius+.83;const c=a.angle+r*(n===1?1.24:n===2?1.94:1.52);this.start={x:a.x+Math.sin(c)*6.2,z:a.z-Math.cos(c)*6.2},this.track(t)}kind;pass;total;start={x:0,z:0};dir={x:0,z:1};phase="tracking";outcome;lockAt;launchAt=0;travel=0;speed;radius;offsets;width;length=18;track(t){const e=t.player,n=Math.min(3.1,Math.hypot(e.x-e.before.x,e.z-e.before.z)/Jt),s=Ve(e.before,e),r=.38+(this.width+e.r)/2.55,o={x:e.x+s.x*n*r,z:e.z+s.z*n*r};this.dir=Ve(this.start,o),this.launchAt=this.lockAt+st(Math.max(.44,r-wt(this.start,o)/this.speed))}at(t,e=this.travel){const n=e-(t?.96:0);return{x:this.start.x+this.dir.x*n+this.dir.z*t,z:this.start.z+this.dir.z*n-this.dir.x*t}}step(t,e){const n=t.player;if(this.phase==="tracking"){if(this.track(t),t.tick<this.lockAt)return;this.phase="locked",t.emit("raidLock",this.pass,this.start,0,this.kind)}const s=t.tick>=this.launchAt;if(!s&&!n.flight)return;const r=this.travel;if(s&&(this.phase="running",this.travel+=this.speed*Jt),s&&this.kind==="tractor")for(const o of t.harvest.nearby(this.at(0),this.radius))(o.kind==="fence"||o.kind==="bale")&&t.harvest.crush(t,o);for(const o of this.offsets){if(this.outcome)break;const a=this.at(o,r),c=this.at(o);if(si({x:a.x-n.before.x,z:a.z-n.before.z},{x:c.x-n.x,z:c.z-n.z},id,this.radius+n.r)>1)continue;const l=n.flight;if(l&&!l.returning&&l.power===1&&nd(l.dir,this.dir)<-.5){this.outcome="counter",this.phase="clear",t.stats.counters++;const h=Math.min(2,n.maxHp-n.hp);n.hp+=h,n.cooldown=0,l.combo++,l.returning=!0,t.fire.burst(c,3.4,90,"kick"),t.emit("repel",h,c,0,this.kind);return}if(s){if(n.boost>=st(Nt.dashSec-Nt.dashIFrameSec)&&Math.abs(n.fx*this.dir.x+n.fz*this.dir.z)<.76){this.outcome="evaded",t.emit("sidestep");break}this.outcome="hit",e.crash(t,this)}}this.travel>=this.length&&(this.phase="clear",this.outcome??="evaded")}}class sd{charge;pieces=[];hits=0;next=0;side=1;begin(t,e,n){this.hits=0,this.side=n;const s=t.tick<st(80)?2:3;this.charge=new _l(t,e,1,s,n),this.next=t.tick+st(3.9)}step(t){let e=this.charge;if(e.phase==="clear"){if(e.pass===e.total)return!0;if(t.tick<this.next)return!1;this.next=t.tick+st(3.9),this.side*=-1,this.charge=e=new _l(t,e.kind,e.pass+1,e.total,this.side),t.emit("approach",e.pass,e.start,0,e.kind)}return e.step(t,this),!1}crash(t,e){const n=t.player,s=e.kind==="tractor";this.hits++,t.stats.crashes++;const r=t.hurt(s?30:21,s?-61:-60,e.kind),o=Math.min(n.u-Nt.startU,Math.floor(n.u*r/122));if(n.u-=o,t.stats.lostU+=o,n.hit=st(.32),n.boost=0,n.wind=0,n.flight)n.flight.returning=!0;else{n.speed=0;const c=s?1.55:1.04;n.recoil={x:e.dir.x*c,z:e.dir.z*c}}t.emit("spill",-o,n,0,e.kind),t.fire.flash("hit",n,n.r+.52);const a={x:n.x,z:n.z};for(let c=0;c<3;c++){const l=Math.floor(o*(c+1)/6)-Math.floor(o*c/6);if(!l)continue;const h=Math.atan2(-e.dir.x,-e.dir.z)+(c-1)*1.25,u={x:n.x+Math.sin(h)*(n.r+1.15),z:n.z+Math.cos(h)*(n.r+1.15),born:t.tick,from:a,u:l};Ae(u,.2,n.blocks),this.pieces.push(u)}}recover(t){if(!this.pieces.length)return;const e=t.player;this.pieces=this.pieces.filter(n=>{const s=t.tick-n.born;return s>st(5)?!1:s<st(.46)||wt(n,e)>e.r+.21?!0:(e.u+=n.u,t.emit("pickup",n.u,n,0,"salvage"),!1)})}}const Vs={gold:["黄金母鸡","抓住它拿补给箱"],herd:["牛群暴走","变红后转向 · 蓄满迎击"],swarm:["蜂群来袭","踹球撞散蜂群"],storm:["冰雹暴雨","躲开红圈 · 积水冲掉重量"],shower:["天降大粪","抢收金色粪团"],tractor:["拖拉机突袭","变红后转向 · 蓄满迎击"],thief:["抢球大盗","追上对手，夺回粮袋"]},rd=Object.keys(Vs);class od{active;until=0;next=st(12);began=0;points=[];deck=[];rng;stolen=0;traffic=new sd;weather=new xl;index=0;constructor(t){this.rng=an(t+407)}choose(){const t=this.index++;if(t%2===0)return t%4===0?"herd":"tractor";if(t%6===1)return"storm";if(!this.deck.length){this.deck=rd.filter(e=>e!=="herd"&&e!=="tractor"&&e!=="storm");for(let e=this.deck.length-1;e>0;e--){const n=Math.floor(this.rng()*(e+1));[this.deck[e],this.deck[n]]=[this.deck[n],this.deck[e]]}}return this.deck.pop()}start(t,e){const n=t.player;this.stolen=0,this.active=e,this.traffic.charge=void 0,this.points=[],this.began=t.tick,this.until=t.tick+st(13),this.next=t.tick+st(16+Math.floor(4*this.rng())),n.rainy=e==="storm",n.rainy&&(this.weather=new xl);const s=(r,o,a=0,c=0,l=0)=>{this.points.push({x:r,z:o,a:l,speed:c,delay:a,hit:!1,gone:!1})};if(e==="herd"||e==="tractor")this.traffic.begin(t,e,this.rng()<.5?-1:1);else if(e!=="storm"){const r=e==="swarm"?9:e==="shower"?12:1;for(let o=0;o<r;o++){const a=n.angle+Math.PI*2*o/r+(r===1?.37:this.rng()*.4),c=n.r+1.8+this.rng()*1.7,l={x:n.x+Math.sin(a)*c,z:n.z-Math.cos(a)*c};Ae(l,.38,n.blocks),wt(l,n)<n.r+.9&&(l.x=n.x+(n.x>0?-c:c),Ae(l,.38,n.blocks)),s(l.x,l.z,e==="shower"?o*20+46:e==="swarm"?45+o*9:0,0,a)}}t.emit("encounter",0,n,0,e)}get target(){if(!(this.active!=="gold"&&this.active!=="thief"))return this.points.find(t=>!t.gone)}stop(t,e){const n=e?Math.min(this.traffic.charge?5:6,t.player.maxHp-t.player.hp):0;this.traffic.charge=void 0,e&&(t.stats.events++,t.player.hp+=n),t.emit(e?"reward":"missed",n,t.player,0,this.active),this.active=void 0,t.player.rainy=!1,this.weather.ice=[],this.points=[]}step(t,e){const n=t.player,s=t.tick;this.traffic.recover(t),!this.active&&s>=this.next&&s<st(Wt.clock.bossSecond-14)&&this.start(t,this.choose());const r=this.active;if(!r)return;const o=s-this.began;if(s>=this.until){this.stop(t,r==="storm"&&!this.weather.damaged||r==="shower"&&this.points.filter(a=>a.gone).length>=5);return}if(r==="storm")return this.weather.step(t,o,e);if(r==="herd"||r==="tractor"){this.traffic.step(t)&&this.stop(t,!this.traffic.hits);return}for(const[a,c]of this.points.entries()){if(c.gone||c.delay>o)continue;const l=Ve(c,n);if(r!=="shower"){const f=r==="gold"||r==="thief"&&c.hit;c.a=Math.atan2(l.x,l.z)+(f?Math.PI:0)+Math.sin(o*.052+a)*.57;const d=r==="swarm"?1.7:r==="gold"?1.63:2.05;c.x+=Math.sin(c.a)*Jt*d,c.z+=Math.cos(c.a)*Jt*d,Ae(c,.2,n.blocks)}if(wt(c,n)>n.r+.23)continue;const h=n.flight||n.boost||n.frenzy;if(r==="thief"&&!c.hit&&!h){c.hit=!0,this.stolen=Math.min(50,n.u-50),n.u-=this.stolen,t.stats.lostU+=this.stolen,this.stolen&&t.emit("stolen",-this.stolen),e(10,-50),c.x+=n.x>0?-3.35:3.35,Ae(c,.25,n.blocks),t.emit("robbed");continue}if(r==="swarm"&&!h){e(7,-80-a),c.hit=!0,c.gone=!0;continue}c.gone=!0;const u=r==="gold"?300:r==="shower"?120:r==="swarm"?40:400+this.stolen;n.u+=u,t.emit("pickup",u,c),t.fire.flash("charge",c,.6),(r==="gold"||r==="thief")&&t.drop("box","box",n.x,n.z,.3)}if(this.points.every(a=>a.gone)){const a=this.points.filter(c=>!c.hit).length;r==="swarm"&&a>=4&&t.drop("box","box",n.x,n.z,.3),this.stop(t,r==="swarm"?a>=4:!0)}}}const xs=st(.2),Aa=st(.95),Lc=i=>Zt((i.wind-xs)/(Aa-xs),0,1),Ra=i=>3.6+i*3.4,vl=i=>({x:i.x,z:i.z}),ad={dash:!1,boosted:!1,rolling:!1};function cd(i,t){const e=i.player;if(e.flight)return n(i,e.flight);if(t.cancel&&(e.wind=0),t.hold&&!e.cooldown&&!e.boost&&!t.cancel){if(e.wind===Aa-1&&i.emit("primed"),e.wind=Math.min(Aa,e.wind+1),e.wind>=xs)return e.save(),e.speed=0,(t.x||t.z)&&(e.angle=Math.atan2(t.x,-t.z)),ad}else if(e.wind>=xs&&!t.cancel){const s=Lc(e);return e.wind=0,e.cooldown=e.dashTicks,e.flight={home:vl(e),dir:{x:e.fx,z:e.fz},power:s,travel:0,age:0,returning:!1,turns:[],hits:new Set,combo:0,chase:0},i.stats.kicks++,i.emit("kick",Math.round(100*s)),i.fire.flash("charge",e,e.r+.35),n(i,e.flight)}else t.hold||(e.wind=0);if(t.dash&&!t.hold&&!e.cooldown&&!t.x&&!t.z)return e.move({...t,x:e.fx,z:e.fz});return e.move(t);function n(s,r){e.save(),r.age++;const o=Math.max(0,t.x*e.fx+t.z*e.fz);if(!r.turns.length&&r.chase<2.4&&wt(e,r.home)>1){const l=o*Jt*3.4;r.home.x+=e.fx*l,r.home.z+=e.fz*l,r.chase+=l,Ae(r.home,e.r,e.blocks)}let a=!1;if(r.returning){const l=r.turns.at(-1)??r.home,h=Jt*12.5;wt(e,l)<=h?(e.x=l.x,e.z=l.z,r.turns.length?r.turns.pop():a=!0):(r.dir=Ve(e,l),e.x+=r.dir.x*h,e.z+=r.dir.z*h)}else{const l=Math.min((8+4*r.power)*Jt,Ra(r.power)-r.travel),h=e.x+r.dir.x*l,u=e.z+r.dir.z*l;e.x=h,e.z=u,r.travel+=l,Ae(e,e.r,e.blocks);const f=e.x-h,d=e.z-u,g=Math.hypot(f,d);if(g>1e-6){const x=(r.dir.x*f+r.dir.z*d)/(g*g);x<0&&(r.dir.x-=2*x*f,r.dir.z-=2*x*d,r.turns.push(vl(e)),s.fire.flash("charge",e,e.r+.3),s.emit("bank"))}(r.travel>=Ra(r.power)-1e-6||r.turns.length>=2)&&(r.returning=!0,s.fire.burst(e,e.r+1.15+r.power,Math.round(16+28*r.power),"kick"))}e.speed=wt(e,e.before)/Jt,e.advance(),e.immune=Math.max(e.immune,2);const c=r.age===1;return a&&(Ae(e,e.r,e.blocks),e.speed=0,e.flight=void 0,e.immune=Math.max(e.immune,10),r.combo>=3&&(e.cooldown=r.combo>=5?0:Math.floor(e.cooldown/2)),s.emit("catch",r.combo)),{rolling:!a,dash:c,boosted:!0}}}const Ca=["ram","boar","scorpion","croc"],yi={ram:"金角羊王",boar:"裂林獠王",scorpion:"熔背蝎后",croc:"深潭鳄王"},ld={ram:"侧闪后远离震地圈",boar:"换向连冲 · 满力踹断",scorpion:"穿过毒圈间隙",croc:"离开水纹 · 提防扫尾"},hd={x:0,z:0};class Er extends Qh{constructor(t,e,n,s){super(t,e,n,s),this.home=n,s&&(this.guardian=!0,this.r*=1.64,this.mode="emerge")}home;marks=[];windup=0;chain=0;respawn=0;sweepAt=-1/0;get jawOffset(){return this.guardian?1.95:1.08}get wildlife(){return!0}get elite(){return this.guardian}get submerged(){return this.kind==="croc"&&this.mode==="tell"&&this.attack==="bite"}get active(){return super.active&&!this.submerged&&this.mode!=="emerge"}get name(){return this.guardian?yi[this.kind]:this.cfg.name}get label(){return this.mode==="recover"?"破绽 · 反击":this.mode!=="tell"&&this.mode!=="charge"?this.phase===2?"狂暴":"出没":this.attack==="slam"?this.kind==="croc"?"扫尾 · 远离":"震地 · 远离":this.kind==="croc"?"伏击 · 离开水纹":this.kind==="scorpion"?"毒雨 · 躲开落点":this.kind==="boar"?this.chain?"回身冲撞":"獠牙冲锋":"低头冲撞"}recover(t){this.mode="recover",this.until=t+st(this.guardian?1.22:1.04),this.ready=t+st(this.guardian?this.phase===2?1.75:2.3:this.cfg.cd),this.chain=0}telegraph(t,e=!1){const n=t.player,s=t.tick;this.mode="tell",this.start={x:this.x,z:this.z},this.windup=st(e?1.06:this.chain?.94:this.cfg.tell),this.until=s+this.windup;const r=this.phase===2;this.power=this.cfg.damage+(this.guardian?r?14:11:0);const o=this.kind==="ram"?.46:this.kind==="boar"?.88:this.kind==="scorpion"?.73:.92,a=n.flight?0:Math.min(3,n.speed)*o,c={x:n.x+n.fx*a,z:n.z+n.fz*a};if(this.aim=Ve(this,c),this.marks=[],e)this.attack="slam",this.reach=this.kind==="croc"?2.35:2,this.marks=[this.start];else if(this.kind==="croc")this.attack="bite",this.reach=this.guardian?1.78:1.24,this.end=c,this.marks=[c];else if(this.kind==="scorpion"){if(this.attack="acid",this.reach=this.guardian?1.19:.98,this.end=c,this.marks=[c],this.guardian)for(const l of[-1,1])this.marks.push({x:this.end.x+3.05*l*this.aim.z,z:this.end.z-3.05*l*this.aim.x}),r&&this.marks.push({x:this.end.x+3.72*l*this.aim.x,z:this.end.z+3.72*l*this.aim.z})}else this.attack="rush",this.reach=this.kind==="ram"?8:10,this.end={x:this.x+this.aim.x*this.reach,z:this.z+this.aim.z*this.reach};t.emit("beastTell",this.power,this,this.id,this.kind)}afterRush(t){this.guardian&&this.kind==="ram"&&wt(this,t.player)<4.2?this.telegraph(t,!0):this.guardian&&this.kind==="boar"&&this.chain<(this.phase===2?2:1)?(this.chain++,this.telegraph(t)):this.recover(t.tick)}act(t,e){const n=t.tick,s=t.player;if(this.hurt&&this.hurt--,this.guardian&&this.hp<=this.max/2&&this.phase===1&&(this.phase=2,t.emit("enrage",0,this,this.id,this.kind)),this.mode==="recover"||this.mode==="emerge"){if(n<this.until)return;this.mode="walk",this.chain=0}const r=wt(this,s);if(this.mode==="walk"){const o=!this.guardian&&(wt(s,this.home)>10||n<st(10)),a=o?this.home:s;this.aim=Ve(this,a);const c=this.kind==="ram"?4.2:this.kind==="boar"?5.4:6.1;if(!o&&n>=this.ready&&r<c+s.r){this.telegraph(t);return}if(o?wt(this,a)>.13:r>s.r+(this.kind==="scorpion"?3.6:1.07)){const l=this.cfg.speed*(this.guardian?1.55:1);this.x+=this.aim.x*l*Jt,this.z+=this.aim.z*l*Jt,Ae(this,this.r,s.blocks)}return}if(!this.guardian&&this.attack==="rush"&&(s.boost||s.flight)&&r<=s.r+this.r+.16){this.recover(n),t.fire.flash("charge",this,1),t.emit("repulsed",0,this,this.id,this.kind);return}if(this.mode==="tell"){if(n<this.until)return;if(this.attack!=="rush"){this.submerged?(this.x=this.end.x-this.aim.x*this.jawOffset,this.z=this.end.z-this.aim.z*this.jawOffset,Ae(this,this.r,s.blocks)):this.attack==="slam"&&(this.sweepAt=n);for(const o of this.marks)t.fire.flash("hit",o,this.reach),this.attack==="acid"&&t.world.pools.push({...o,r:this.reach,ready:n+st(.9),until:n+st(3.3)}),wt(o,s)<=this.reach+s.r*.46&&e(this.power,this.id,this.kind);this.guardian&&this.attack==="bite"?this.telegraph(t,!0):this.recover(n);return}this.mode="charge"}if(this.mode==="charge"){const o={x:this.x-s.before.x,z:this.z-s.before.z},a=Math.min(wt(this,this.end),Jt*(this.kind==="ram"?9.5:12.8));this.x+=this.aim.x*a,this.z+=this.aim.z*a;const c=si(o,{x:this.x-s.x,z:this.z-s.z},hd,this.r+s.r)<=1;c&&e(this.power,this.id,this.kind),(c||wt(this,this.end)<1e-5)&&this.afterRush(t)}}}const Ml=[["牧场","留神公羊顶撞"],["荆棘松林","野猪刨地后侧闪"],["赤岩坡","赤岩蝎喷毒 · 离开红圈"],["酸水湿地","沼鳄伏击 · 离开水纹"]],Pa=It.halfX*2,La=It.halfZ*2;function yl(i,t){return((i+3*t+2*Math.floor(i*t/3))%4+4)%4}const nu=(i,t)=>(t+i.offset)%st(3.6),ud=(i,t)=>i+","+t;class fd{cache=new Map;active=new Set;col=1/0;row=1/0;land=0;traps=[];animals=[];pools=[];engaged=[];chief;serial=-1e3;get visited(){return this.cache.size}create(t,e,n){const s={drops:[],props:[],traps:[],animals:[]};if(!e&&!n)return s.animals.push(new Er(this.serial--,"ram",{x:10.6,z:-3.6}),new Er(this.serial--,"ram",{x:-11.1,z:4.5})),s;const r=an(t.seed^Math.imul(e,73856093)^Math.imul(n,19349663)),o=g=>g[Math.floor(r()*g.length)],a=yl(e,n),c=e*Pa,l=n*La,h=(g,x)=>({x:c+g,z:l+x}),u=(g,x,m)=>s.props.push({...x,kind:g,size:m,yaw:r()*Math.PI*2}),f=t.items.length,d=["hive",...It.podOrder];for(let g=0;g<2;g++){const x=h((g?1:-1)*(4+4*r()),(g?1:-1)*(4+7*r()));t.source(d[(Math.abs(e*3+n*5)+g*3)%d.length],x.x,x.z)}for(let g=0;g<6;g++){const x=r()*6.28,m=(r()-.5)*17,p=(r()-.5)*25;for(let y=0;y<5;y++)t.food(o(["pellet","carrot","clod","pat"]),c+m+(y-2)*Math.sin(x),l+p+(y-2)*Math.cos(x))}for(let g=0;g<10;g++){const x=h((r()-.5)*21,(r()-.5)*29);if(a===0){const m=o(["fence","bale","hay","keg","crate"]);u(m,x,m==="bale"?.63:m==="fence"?1.86:1)}else if(a===1)for(let m=0;m<3;m++)u("tree",{x:x.x+r()*1.58,z:x.z+r()*1.41},.7+r()*.72);else a===2?u(g%4?"rock":"keg",x,g%4?1.3+1.95*r():1):(u("sprig",x,1.32),u("rock",{x:x.x+.46,z:x.z-.3},1.5))}if(a)for(let g=0;g<6;g++)s.traps.push({...h((g%2?1:-1)*(2+r()*6),(Math.floor(g/2)-1)*10+r()*4-2),kind:a===1?"briar":a===2?"vent":"bog",r:a===3?2.48:1.57,offset:Math.floor(r()*216),ready:0});for(let g=0;g<(a?2:4);g++){const x=h((r()-.5)*18,(r()-.5)*28);g<2?s.animals.push(new Er(this.serial--,Ca[a],x)):t.drop("animal","cow",x.x,x.z,.42,1e3,200)}return s.drops=t.items.splice(f),s}stream(t){const e=t.player.flight?.home??t.player,n=Math.floor(e.x/Pa+.5),s=Math.floor(e.z/La+.5);if(n===this.col&&s===this.row)return;const r=new Set,o=yl(n,s);o!==this.land&&(this.survey=0,t.emit("region",o,e)),this.col=n,this.row=s,this.land=o;for(let a=n-1;a<=n+1;a++)for(let c=s-1;c<=s+1;c++){const l=ud(a,c);if(r.add(l),this.active.has(l))continue;const h=this.cache.get(l)??this.create(t,a,c);this.cache.set(l,h),t.harvest.pieces.push(...h.props),t.items.push(...h.drops),this.traps.push(...h.traps),this.animals.push(...h.animals)}for(const a of this.active){if(r.has(a))continue;const c=this.cache.get(a),l=new Set(c.drops),h=new Set(c.props);t.items=t.items.filter(u=>!l.has(u)),t.harvest.pieces=t.harvest.pieces.filter(u=>!h.has(u)),this.traps=this.traps.filter(u=>!c.traps.includes(u)),this.animals=this.animals.filter(u=>!c.animals.includes(u))}this.active=r}conquered(t){return this.defeated.has(t)}survey=0;next=st(20);defeated=new Set;decide(t){const e=t.tick,n=t.player,s=st(Wt.clock.bossSecond),r=Ca[this.land];if(this.survey++,this.chief){(e>=s-1||wt(this.chief,n)>16)&&(t.emit("retreat",0,this.chief,this.chief.id,this.chief.kind),this.chief=void 0,this.next=e+st(12));return}if(!this.animals.length||this.defeated.has(r)||e<this.next||this.survey<st(7)||e>=s-st(20)||t.encounters.traffic.charge||t.encounters.active==="storm"||t.horde.list.some(u=>u.kind==="horn"))return;const o=n.r+4.1,a=n.angle+.45,c={x:n.x+o*Math.sin(a),z:n.z-o*Math.cos(a)};Ae(c,1,n.blocks);const l=400+Math.floor(e/60)*4+Math.min(490,Math.floor(n.u*.055)),h=this.chief=new Er(this.serial--,r,c,l);h.aim=Ve(h,n),h.until=e+st(.92),t.emit("guardian",l,h,h.id,r)}cleanup(t){for(const e of this.engaged){if(e.hp>0||e.respawn)continue;t.kills++,e.respawn=t.tick+st(32);const n=e.guardian?20:e.cfg.xp;t.addXp(n),t.emit("kill",n,e,e.id,e.kind),e.guardian&&(this.defeated.add(e.kind),this.next=t.tick+st(26),this.chief=void 0,t.stats.guardians++,t.drop("box","box",e.x,e.z,.35),t.emit("trophy",0,e,e.id,e.kind),t.tracked="box")}}step(t,e){const n=t.player,s=t.tick;n.mud&&n.mud--,this.decide(t),this.engaged.length=0;for(const r of this.animals){if(r.hp<=0){if(s<r.respawn||wt(n,r.home)<6)continue;Object.assign(r,r.home,{hp:r.max,mode:"walk",respawn:0,chain:0})}r.act(t,e),wt(r,n)<11&&this.engaged.push(r)}this.chief&&(this.chief.act(t,e),this.engaged.push(this.chief)),this.pools=this.pools.filter(r=>r.until<=s?!1:(!n.flight&&!n.boost&&s>=r.ready&&wt(r,n)<r.r+n.r*.2&&(e(9,-171,"venom"),r.ready=s+st(1)),!0));for(const r of this.traps)n.flight||n.boost||wt(n,r)>r.r+n.r*.26||(r.kind==="bog"&&(n.mud=12),!(n.immune||s<r.ready)&&(r.kind==="vent"&&nu(r,s)<st(2.98)||(e(r.kind==="vent"?22:r.kind==="bog"?8:12,-104,r.kind),r.ready=s+st(1.28))))}}const dd=(i,t,e)=>wt(t,i)-t.r-(wt(e,i)-e.r)||t.id-e.id;class pd{constructor(t,e){this.g=t,this.enemies=e}g;enemies;shots=[];flashes=[];serial=0;lastArc=0;blastAt=0;lastCloud=-10;clouds=[];eggs=[];bird(t){const e=this.g.player,n=this.g.tick*.039+t*Math.PI/Math.max(1,e.forms.flock);return{x:e.x+(e.r+.54)*Math.sin(n),z:e.z+(e.r+.54)*Math.cos(n)}}fired={};volleys=0;damage={};pending=new Map;flash(t,e,n,s=e,r=12){this.flashes.push({x:e.x,z:e.z,kind:t,r:n,to:{x:s.x,z:s.z},life:r,total:r})}hit(t,e,n){t.kind==="king"&&n!=="kick"&&n!=="roll"&&t.mode!=="break"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*(t.phase===1?.26:.48)))),t.guardian&&n!=="kick"&&n!=="roll"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*.42))),this.pending.set(t,(this.pending.get(t)||0)+e),this.damage[n]=(this.damage[n]||0)+e}area(t,e){return this.enemies().filter(n=>n.active&&wt(n,t)<=e+n.r).sort((n,s)=>dd(t,n,s))}target(t,e){const n=this.g.player,s=this.area(n,e+n.r);if(t==="hive"||t==="venom")return s.find(r=>r.kind==="king")||s.find(r=>r.elite)||s[0];if(t==="mill"||t==="mushroom"||t==="storm"){let r=0,o=s[0];for(const a of s.slice(0,8)){const c=this.area(a,t==="mill"?1.4:t==="storm"?1.6:1.1).length;c>r&&(o=a,r=c)}return o}return s[0]}arc(t,e,n,s){this.flash(t,n,.036,e),this.hit(e,s,t)}launch(t,e=!1){const n=this.g,s=n.player,r=t.kind,o=Te(r),a=o.range*s.mult("aim"),c=t.rank-1,l=this.target(r,a);if(!l)return!1;const h=Ve(s,l),u={x:s.x+s.r*h.x,z:s.z+s.r*h.z},f={x:l.x,z:l.z},d=Math.floor(o.hit[c]*(100+n.power)/100),g=++this.serial;if(this.fired[r]=(this.fired[r]||0)+1,n.emit(e?"salvo":"fire",0,u,g,r),r==="cactus"){for(const x of this.area(s,a+s.r))this.hit(x,d,r);this.flash(r,s,a+s.r)}else if(r==="rod"){const x=new Set;let m=l,p=u;for(;m&&x.size<3;)this.arc(r,m,p,d),x.add(m.id),p=m,m=this.area(p,1.8).find(y=>!x.has(y.id))}else if(r==="mill"||r==="storm"){const x=r==="mill"?1.4:1.6,m=this.area(f,x);for(const p of m)if(!p.elite&&!p.wildlife){const y=Ve(p,f),E=Math.min(.65,wt(p,f));p.x+=y.x*E,p.z+=y.z*E,Ae(p,p.r,s.blocks)}for(const p of m.slice(0,r==="mill"?m.length:5))r==="mill"?this.hit(p,d,r):this.arc(r,p,u,d);this.flash("wind",f,x)}else{const x=r==="hive"||r==="venom",p=x?6.5:r==="wheel"||r==="spike"?7:r==="hen"?8:0;for(let y=0;y<(x?o.count[c]:1);y++){const E=x?(y-(o.count[c]-1)/2)*.14:0,M={id:g,kind:r,x:u.x-h.z*E,z:u.z+h.x*E,from:u,to:f,d:h,target:l.id,age:0,life:x?st(2):p?st(a/p)+1:st(.35),speed:p,power:d,range:a,hit:new Set,again:!1,index:y,near:r==="spike"?this.area(s,s.r+1).map(A=>A.id):[]};this.shots.push(M)}}return e||(t.cd=st(o.cd)),!0}burst(t,e,n,s){this.splash(s,t,e,n)}mutate(){const t=this.g,e=t.player,n=e.forms;if(n.spark&&e.dist-this.lastArc>=6-n.spark){const s=this.area(e,e.r+4.1).slice(0,1+2*n.spark);let r=e;for(const o of s)this.arc("rod",o,r,19+7*n.spark),r=o;s.length&&(this.lastArc=e.dist)}if(n.thorns&&t.tick%60===0){const s=e.r+.67+.34*n.thorns;this.area(e,s).length&&this.splash("cactus",e,s,22*n.thorns)}if(n.gas&&(e.dist-this.lastCloud>.94&&(this.clouds.push({x:e.x,z:e.z,until:t.tick+180}),this.lastCloud=e.dist),this.clouds=this.clouds.filter(s=>s.until>t.tick),t.tick%24===0))for(const s of this.enemies())s.active&&this.clouds.some(r=>wt(r,s)<s.r+.62+.22*n.gas)&&this.hit(s,8*n.gas,"gas");if(n.flock){const s=n.flock===1?33:19;if(t.tick%s===0){const r=this.bird(t.tick/s%(2*n.flock)),o=this.area(r,4.7)[0];o&&this.eggs.push({...r,from:r,age:0,target:o,damage:15})}this.eggs=this.eggs.filter(r=>{const o=r.target;return o.active?(r.age++,r.x=r.from.x+(o.x-r.from.x)*r.age/16,r.z=r.from.z+(o.z-r.from.z)*r.age/16,r.age<16?!0:(this.hit(o,r.damage,"flock"),!1)):!1})}}splash(t,e,n,s){for(const r of this.area(e,n))this.hit(r,s,t);this.flash(t,e,n,e,15)}advance(t){const e=t.kind,n=e==="hive"||e==="venom";if(t.age++,!t.speed){const c=Math.min(1,t.age/t.life);if(t.x=t.from.x+(t.to.x-t.from.x)*c,t.z=t.from.z+(t.to.z-t.from.z)*c,c<1)return!0;if(e==="mushroom"){const l=t.age-t.life;return l%st(.5)===0&&this.splash(e,t,1.1,t.power),l<st(1)}return this.splash(e,t,e==="barrel"?1.15:1.35,t.power),!1}const s={x:t.x,z:t.z};if(n){let c=this.enemies().find(l=>l.id===t.target&&l.active);if(!c&&!t.again&&(t.again=!0,c=this.area(t,t.range)[0],c&&(t.target=c.id)),!c)return!1;if(t.d=Ve(t,c),t.x+=t.d.x*t.speed*Jt,t.z+=t.d.z*t.speed*Jt,si(s,t,c,c.r+.07)<=1){if(this.hit(c,t.power,e),e==="venom"){this.flash("venom",c,.8);for(const l of this.area(c,.8).filter(h=>h!==c).slice(0,3))this.hit(l,Math.floor(t.power/2),e)}return!1}return t.age<t.life}const r=Math.min(t.speed*Jt,t.range);t.x+=t.d.x*r,t.z+=t.d.z*r,t.range-=r;const o=[];for(const c of this.enemies()){if(!c.active||t.hit.has(c.id))continue;const l=si(s,t,c,c.r+(e==="hen"?.07:.19));l<=1&&o.push({m:c,t:l})}const a=e==="hen"?1:e==="wheel"?3:5;for(const{m:c}of o.sort((l,h)=>l.t-h.t||l.m.id-h.m.id))if(t.hit.add(c.id),this.hit(c,t.power,e),t.hit.size>=a)break;if(t.hit.size<a&&t.range>1e-6)return!0;if(e==="spike")for(const c of this.enemies())c.active&&t.near.includes(c.id)&&!t.hit.has(c.id)&&this.hit(c,Math.floor(t.power/2),e);return!1}step(t,e,n){const s=this.g,r=s.player;if(this.flashes=this.flashes.filter(a=>--a.life>0),this.mutate(),t){const a=Math.floor((Nt.rollHit+Math.floor(Math.min(6e3,r.u)/(10*Nt.kgPerBonus)))*r.mult("bite")*(n?Nt.dashHitFactor:1)*(1+r.forms.iron*.6)*(r.frenzy?1.5:1));for(const c of this.enemies()){const l=r.flight,h=l?.returning?-c.id:c.id;c.active&&(l?!l.hits.has(h):c.nextRoll<=s.tick)&&si(r.before,r,c,r.r+c.r)<=1&&(l?(l.hits.add(h),this.hit(c,a+Math.round(26+54*l.power),"kick"),++l.combo>1&&s.emit("combo",l.combo,c),(c.elite||c.wildlife)&&l.power>=.95&&c.attack==="rush"&&(c.mode==="charge"||c.mode==="tell")&&(c.mode="recover",c.until=s.tick+84,c.double=!1,c.ready=c.until+40,this.flash("charge",c,1.5),s.emit("counter",0,c))):this.hit(c,a,"roll"),r.forms.blast&&s.tick>=this.blastAt&&(this.blastAt=s.tick+24,this.splash("barrel",c,1.1+.5*r.forms.blast,8+20*r.forms.blast)),c.nextRoll=s.tick+st(Nt.rollHitCdSec))}}let o=!1;for(const a of s.slots)a&&(a.cd>0&&a.cd--,a.cd||this.launch(a),e&&r.charge>=1&&this.launch(a,!0)&&(o=!0));o&&(r.charge=0,this.volleys++,this.flash("charge",r,r.r+.4),s.emit("volley")),this.shots=this.shots.filter(a=>this.advance(a));for(const[a,c]of this.pending)a.hp-=c,a.hurt=7,this.flash("hit",a,.22),s.emit("hit",c,a,a.id,a.kind);this.pending.clear()}}function md(i,t,e,n=0){return Wt.meta.perMinute*Math.floor(i/60)+Wt.meta.perLevel*t+(e?Wt.meta.clearCoins:0)+n}function gd(i,t){const e=Math.floor(i.farmTick*Jt);return Object.freeze({mode:"farm",end:t,sec:e,u:i.player.u,level:i.level,cause:t==="fallen"?i.lastHit:"",stats:{...i.stats},forms:i.evolutions.slice(),kills:i.kills,loadout:i.slots.map(n=>n&&{kind:n.kind,rank:n.rank}),coins:md(e,i.level,t==="won",i.extra)})}function xd(i,t,e,n,s,r){const o=i==="home"?re.lengthM:Math.floor(t+1e-8),a=re.rewards,c=Math.floor(o/a.metersPerCoin)+s*a.perBonus+(i==="home"?a.finish+(n?0:a.clean):0);return Object.freeze({mode:"downhill",end:i,meters:o,elapsed:e,hits:n,bonus:s,u:r,coins:c})}class Dc extends $f{constructor(t=Wt.seed,e="farm",n=0){super(t,e==="downhill",n),this.mode=e,this.encounters=new od(t),e==="farm"&&(this.player.blocks=this.harvest.blocks),this.horde=new Qf(t),this.fire=new pd(this,()=>this.world.engaged.length?this.horde.list.concat(this.world.engaged):this.horde.list),e==="downhill"&&(this.player.u=re.startU)}mode;phase="ready";result;horde;fire;world=new fd;harvest=new ed;encounters;stats={eaten:0,smashed:0,kicks:0,best:0,events:0,crashes:0,counters:0,guardians:0,lostU:0,damage:0,frenzy:!1};countdown=0;s=0;tractor=re.tractorStartM;hits=0;slow=0;gate=0;bonus=new Set;danger=!1;lastHit="";wound=0;culprit=0;hazard;threaten=(t,e,n)=>{(t>this.wound||t===this.wound&&e<this.culprit)&&(this.wound=t,this.culprit=e,this.hazard=n)};get remaining(){const t=this.mode==="farm"?Wt.clock.endSecond:ba.clock.escapeSec;return Math.max(0,Math.ceil((st(t)-this.tick)*Jt))}get playing(){return(this.phase==="farm"||this.phase==="escape")&&!this.prompt}start(){this.phase==="ready"&&(this.mode==="downhill"?(this.phase="escape",this.countdown=st(re.countdownSec)):(this.phase="farm",this.world.stream(this),this.horde.waves(this)))}race(t){const e=this.player;this.roadTick++,e.save();const n=re.halfWidthM-e.r;e.x=Zt(e.x+Zt(t.x,-1,1)*re.sideSpeedMps*Jt,-n,n);const s=this.s;e.speed=this.slow?re.slowSpeedMps:re.speedMps*(e.boost?Ea.dashFactor:1),this.slow&&this.slow--,e.boost&&e.boost--,this.s+=e.speed*Jt,this.tractor+=re.tractorSpeedMps*Jt,e.z=-this.s,e.angle=Math.atan2((e.x-e.before.x)*.42,e.speed*Jt),e.advance();const r=re.gates[this.gate];if(r&&s<r.s&&this.s+1e-8>=r.s){const c=e.before.x+(e.x-e.before.x)*(r.s-s)/(this.s-s);if(Math.abs(c-r.blockX)<=re.postHalfWidthM+e.r){const l=Math.min(e.u-Nt.startU,Math.floor(e.u*Bf.damagePct/100));e.u-=l,e.hit=st(.24),this.emit("ouch",-l),this.hits++,this.slow=st(re.slowSec),e.boost=0}else!this.bonus.has(this.gate)&&Math.abs(c-r.bonusX)<=re.bonusRadiusM+e.r&&(this.bonus.add(this.gate),e.u+=re.gateBonusU,this.emit("bonus",re.gateBonusU));this.gate++}const o=this.s-this.tractor<3;o&&!this.danger&&this.emit("warning"),this.danger=o;const a=this.s+1e-8>=re.lengthM?"home":this.hits>=re.maxHits?"broken":this.tractor>=this.s-1e-8?"caught":this.roadTick>=st(ba.clock.escapeSec)?"timeout":null;a&&(this.result=xd(a,this.s,this.roadTick,this.hits,this.bonus.size,e.u),this.phase="result",this.emit(a))}hurt(t,e,n=""){const s=this.player,r=Math.max(1,Math.floor(t*(100-s.value("shell")-15*s.forms.iron)/100));return this.stats.damage+=Math.min(r,s.hp),s.hp=Math.max(0,s.hp-r),s.hit=st(.18),s.immune=st(Nt.hurtLockSec),this.lastHit=(this.world.chief?.id===e?this.world.chief.name:"")||n||(e<=-80?"swarm":e===-50?"thief":e===-1?"hen":this.horde.list.find(o=>o.id===e)?.kind??""),this.emit("ouch",-r,s,e,n),r}step(t=jh){if(!this.playing)return;if(this.countdown){this.countdown--,this.countdown||this.emit("horn");return}const e=this.player;if(e.hit&&e.hit--,e.cooldown&&e.cooldown--,this.phase==="escape"&&t.dash&&!e.cooldown&&!this.slow&&(e.boost=st(Ea.dashSec),e.cooldown=e.dashTicks,this.emit("dash")),this.phase==="escape"){this.race(t);return}this.wound=0,this.world.stream(this),this.resupply(),this.animateDrops(this.threaten);const{rolling:n,dash:s,boosted:r}=cd(this,t);if(s&&!e.flight&&this.emit("dash"),this.harvest.step(this,r),this.world.step(this,this.threaten),this.encounters.step(this,this.threaten),this.horde.step(this,this.threaten),this.collect(),this.fire.step(n,s,r),e.flight&&(this.stats.best=Math.max(this.stats.best,e.flight.combo)),this.wound&&!e.immune){const a=this.hazard??this.horde.list.find(l=>l.id===this.culprit)?.kind,c=this.hurt(this.wound,this.culprit,a);a&&(eu(this,a,c),this.hazard==="hail"&&(this.encounters.weather.damaged=!0))}e.immune&&e.immune--,this.world.cleanup(this),this.horde.cleanup(this),this.farmTick++;const o=this.horde.king&&this.horde.king.hp<=0?"won":this.farmTick>=st(Wt.clock.endSecond)?"timeout":e.hp<=0?"fallen":null;if(o){this.result=gd(this,o),this.phase="result",this.emit(o);return}this.horde.waves(this),!e.flight&&e.wind===0&&(this.unlocked=dr.filter(a=>e.u>=a*10).length,this.decisions())}}const Uc="180",_d=0,Sl=1,vd=2,Ic=1,Md=2,Wn=3,ci=0,je=1,dn=2,oi=0,fs=1,bl=2,El=3,wl=4,yd=5,Ti=100,Sd=101,bd=102,Ed=103,wd=104,Td=200,Ad=201,Rd=202,Cd=203,Da=204,Ua=205,Pd=206,Ld=207,Dd=208,Ud=209,Id=210,Nd=211,kd=212,zd=213,Fd=214,Ia=0,Na=1,ka=2,_s=3,za=4,Fa=5,Oa=6,Ba=7,Nc=0,Od=1,Bd=2,ai=0,Hd=1,Vd=2,Gd=3,Wd=4,Xd=5,Yd=6,qd=7,iu=300,vs=301,Ms=302,Ha=303,Va=304,Eo=306,tr=1e3,Ci=1001,Ga=1002,on=1003,Zd=1004,wr=1005,Cn=1006,Io=1007,Pi=1008,In=1009,su=1010,ru=1011,er=1012,kc=1013,Ii=1014,Pn=1015,pr=1016,zc=1017,Fc=1018,nr=1020,ou=35902,au=35899,cu=1021,lu=1022,yn=1023,ir=1026,sr=1027,Oc=1028,Bc=1029,hu=1030,Hc=1031,Vc=1033,ao=33776,co=33777,lo=33778,ho=33779,Wa=35840,Xa=35841,Ya=35842,qa=35843,Za=36196,ja=37492,$a=37496,Ka=37808,Ja=37809,Qa=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,xc=36286,jd=3200,$d=3201,uu=0,Kd=1,ei="",sn="srgb",ys="srgb-linear",go="linear",ae="srgb",Xi=7680,Tl=519,Jd=512,Qd=513,t0=514,fu=515,e0=516,n0=517,i0=518,s0=519,Al=35044,Rl="300 es",Ln=2e3,xo=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],No=Math.PI/180,_c=180/Math.PI;function Rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function r0(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function Ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const A=Math.sqrt(E),T=Math.atan2(A,p*y);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}const M=a*y;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zo=new L,Cl=new Ke;class Ht{constructor(t,e,n,s,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],E=s[4],M=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+c*A,r[3]=o*m+a*E+c*T,r[6]=o*p+a*M+c*R,r[1]=l*x+h*y+u*A,r[4]=l*m+h*E+u*T,r[7]=l*p+h*M+u*R,r[2]=f*x+d*y+g*A,r[5]=f*m+d*E+g*T,r[8]=f*p+d*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new Ht;function du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){const i=_o("canvas");return i.style.display="block",i}const Pl={};function rr(i){i in Pl||(Pl[i]=!0,console.warn(i))}function a0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ll=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){const i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const te=c0();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class l0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=_o("canvas")),Yi.width=t.width,Yi.height=t.height;const s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let h0=0;class Gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oo(s[o].image)):r.push(Oo(s[o]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?l0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let u0=0;const Bo=new L;class Ge extends As{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Ci,s=Ci,r=Cn,o=Pi,a=yn,c=In,l=Ge.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Rs(),this.name="",this.source=new Gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=iu;Ge.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,M=(d+1)/2,A=(p+1)/2,T=(h+f)/4,R=(u+x)/4,D=(g+m)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=R/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class f0 extends As{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends f0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pu extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class d0 extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Ar.subVectors(this.max,Ds),qi.subVectors(t.a,Ds),Zi.subVectors(t.b,Ds),ji.subVectors(t.c,Ds),jn.subVectors(Zi,qi),$n.subVectors(ji,Zi),fi.subVectors(qi,ji);let e=[0,-jn.z,jn.y,0,-$n.z,$n.y,0,-fi.z,fi.y,jn.z,0,-jn.x,$n.z,0,-$n.x,fi.z,0,-fi.x,-jn.y,jn.x,0,-$n.y,$n.x,0,-fi.y,fi.x,0];return!Ho(e,qi,Zi,ji,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,qi,Zi,ji,Ar))?!1:(Rr.crossVectors(jn,$n),e=[Rr.x,Rr.y,Rr.z],Ho(e,qi,Zi,ji,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,Tr=new Bi,qi=new L,Zi=new L,ji=new L,jn=new L,$n=new L,fi=new L,Ds=new L,Ar=new L,Rr=new L,di=new L;function Ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);const a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const p0=new Bi,Us=new L,Vo=new L;class mr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):p0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Vo)),this.expandByPoint(Us.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bn=new L,Go=new L,Cr=new L,Kn=new L,Wo=new L,Pr=new L,Xo=new L;class mu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Go);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=Kn.dot(this.direction),c=-Kn.dot(Cr),l=Kn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Go).addScaledVector(Cr,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),Pr.subVectors(n,t),Xo.crossVectors(Wo,Pr);let o=this.direction.dot(Xo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const c=a*this.direction.dot(Pr.crossVectors(Kn,Pr));if(c<0)return null;const l=a*this.direction.dot(Wo.cross(Kn));if(l<0||c+l>o)return null;const h=-a*Kn.dot(Xo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Jn.crossVectors(n,tn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Jn.crossVectors(n,tn)),Jn.normalize(),Lr.crossVectors(tn,Jn),s[0]=Jn.x,s[4]=Lr.x,s[8]=tn.x,s[1]=Jn.y,s[5]=Lr.y,s[9]=tn.y,s[2]=Jn.z,s[6]=Lr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],E=n[7],M=n[11],A=n[15],T=s[0],R=s[4],D=s[8],S=s[12],_=s[1],C=s[5],N=s[9],B=s[13],O=s[2],W=s[6],X=s[10],j=s[14],H=s[3],F=s[7],q=s[11],ot=s[15];return r[0]=o*T+a*_+c*O+l*H,r[4]=o*R+a*C+c*W+l*F,r[8]=o*D+a*N+c*X+l*q,r[12]=o*S+a*B+c*j+l*ot,r[1]=h*T+u*_+f*O+d*H,r[5]=h*R+u*C+f*W+d*F,r[9]=h*D+u*N+f*X+d*q,r[13]=h*S+u*B+f*j+d*ot,r[2]=g*T+x*_+m*O+p*H,r[6]=g*R+x*C+m*W+p*F,r[10]=g*D+x*N+m*X+p*q,r[14]=g*S+x*B+m*j+p*ot,r[3]=y*T+E*_+M*O+A*H,r[7]=y*R+E*C+M*W+A*F,r[11]=y*D+E*N+M*X+A*q,r[15]=y*S+E*B+M*j+A*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,E=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=e*y+n*E+s*M+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=y*R,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*R,t[4]=E*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=M*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=A*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,E=c*h,M=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+M)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+E)*R,s[9]=(m-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const o=$i.set(s[4],s[5],s[6]).length(),a=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===xo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new L,xn=new ce,m0=new L(0,0,0),g0=new L(1,1,1),Jn=new L,Lr=new L,tn=new L,Ul=new ce,Il=new Ke;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let x0=0;const Nl=new L,Ki=new Ke,Hn=new ce,Dr=new L,Is=new L,_0=new L,v0=new Ke,kl=new L(1,0,0),zl=new L(0,1,0),Fl=new L(0,0,1),Ol={type:"added"},M0={type:"removed"},Ji={type:"childadded",child:null},Yo={type:"childremoved",child:null};class ke extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new L,e=new bn,n=new Ke,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Is,Dr,this.up):Hn.lookAt(Dr,Is,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,v0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,Vn=new L,qo=new L,Gn=new L,Qi=new L,ts=new L,Bl=new L,Zo=new L,jo=new L,$o=new L,Ko=new Me,Jo=new Me,Qo=new Me;class Mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Vn.subVectors(n,e),qo.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(Vn),c=_n.dot(qo),l=Vn.dot(Vn),h=Vn.dot(qo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ko.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ko,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector(Qo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Vn.subVectors(t,e),_n.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),_n.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Qi.subVectors(s,n),ts.subVectors(r,n),Zo.subVectors(t,n);const c=Qi.dot(Zo),l=ts.dot(Zo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);const h=Qi.dot(jo),u=ts.dot(jo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Qi,o);$o.subVectors(t,r);const d=Qi.dot($o),g=ts.dot($o);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ts,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Bl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Bl,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=r0(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ta(o,r,t+1/3),this.g=ta(o,r,t),this.b=ta(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return te.workingToColorSpace(Oe.copy(this),t),Math.round(Yt(Oe.r*255,0,255))*65536+Math.round(Yt(Oe.g*255,0,255))*256+Math.round(Yt(Oe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=sn){te.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Ur);const n=ko(Qn.h,Ur.h,e),s=ko(Qn.s,Ur.s,e),r=ko(Qn.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Kt;Kt.NAMES=xu;let y0=0;class gr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=fs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Hi extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new L,Ir=new pt;let S0=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}}class _u extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let b0=0;const hn=new ce,ea=new ke,es=new L,en=new Bi,Ns=new Bi,Le=new L;class Ne extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?vu:_u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(en.min,Ns.min),en.expandByPoint(Le),Le.addVectors(en.max,Ns.max),en.expandByPoint(Le)):(en.expandByPoint(Ns.min),en.expandByPoint(Ns.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),Le.add(es)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new L,c[D]=new L;const l=new L,h=new L,u=new L,f=new pt,d=new pt,g=new pt,x=new L,m=new L;function p(D,S,_){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[D].add(x),a[S].add(x),a[_].add(x),c[D].add(m),c[S].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){const _=y[D],C=_.start,N=_.count;for(let B=C,O=C+N;B<O;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const E=new L,M=new L,A=new L,T=new L;function R(D){A.fromBufferAttribute(s,D),T.copy(A);const S=a[D];E.copy(S),E.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(T,S);const C=M.dot(c[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,C)}for(let D=0,S=y.length;D<S;++D){const _=y[D],C=_.start,N=_.count;for(let B=C,O=C+N;B<O;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new ce,pi=new mu,Nr=new mr,Vl=new L,kr=new L,zr=new L,Fr=new L,na=new L,Or=new L,Gl=new L,Br=new L;class Ze extends ke{constructor(t=new Ne,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(na.fromBufferAttribute(u,t),o?Or.addScaledVector(na,h):Or.addScaledVector(na.sub(e),h))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(Nr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Nr,Vl)===null||pi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=E;M<A;M+=3){const T=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);s=Hr(this,p,t,n,l,h,u,T,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=Hr(this,o,t,n,l,h,u,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=E;M<A;M+=3){const T=M,R=M+1,D=M+2;s=Hr(this,p,t,n,l,h,u,T,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,E=m+1,M=m+2;s=Hr(this,o,t,n,l,h,u,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function E0(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Br);return l<e.near||l>e.far?null:{distance:l,point:Br.clone(),object:i}}function Hr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,kr),i.getVertexPosition(c,zr),i.getVertexPosition(l,Fr);const h=E0(i,t,e,n,kr,zr,Fr,Gl);if(h){const u=new L;Mn.getBarycoord(Gl,kr,zr,Fr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Mn.getNormal(kr,zr,Fr,f.normal),h.face=f,h.barycoord=u}return h}class Vi extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(x,m,p,y,E,M,A,T,R,D,S){const _=M/R,C=A/D,N=M/2,B=A/2,O=T/2,W=R+1,X=D+1;let j=0,H=0;const F=new L;for(let q=0;q<X;q++){const ot=q*C-B;for(let zt=0;zt<W;zt++){const ne=zt*_-N;F[x]=ne*y,F[m]=ot*E,F[p]=O,l.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=T>0?1:-1,h.push(F.x,F.y,F.z),u.push(zt/R),u.push(1-q/D),j+=1}}for(let q=0;q<D;q++)for(let ot=0;ot<R;ot++){const zt=f+ot+W*q,ne=f+ot+W*(q+1),le=f+(ot+1)+W*(q+1),ie=f+(ot+1)+W*q;c.push(zt,ne,ie),c.push(ne,le,ie),H+=6}a.addGroup(d,H,S),d+=H,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=Ss(i[e]);for(const s in n)t[s]=n[s]}return t}function w0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const T0={clone:Ss,merge:Xe};var A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=w0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new L,Wl=new pt,Xl=new pt;class vn extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class C0 extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new vn(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new vn(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new vn(ns,is,t,e);a.layers=this.layers,this.add(a);const c=new vn(ns,is,t,e);c.layers=this.layers,this.add(c);const l=new vn(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Su extends Ge{constructor(t=[],e=vs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class P0 extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Su(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:oi});r.uniforms.tEquirect.value=e;const o=new Ze(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Cn),new C0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Gs extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L0={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class D0 extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class U0 extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new ce,ql=new ce,Vr=[],Zl=new Bi,I0=new ce,ks=new Ze,zs=new mr;class N0 extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Zl.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),zs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),ql.multiplyMatrices(n,ss),ks.matrixWorld=ql,ks.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){const c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new U0(new Float32Array(s*this.count),s,this.count,Oc,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sa=new L,k0=new L,z0=new Ht;class Si{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=sa.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||z0.getNormalMatrix(t),s=this.coplanarPoint(sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new mr,F0=new pt(.5,.5),Gr=new L;class Wc{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-y).normalize(),s[1].setComponents(l+o,d+h,p+g,A+y).normalize(),s[2].setComponents(l+a,d+u,p+x,A+E).normalize(),s[3].setComponents(l-a,d-u,p-x,A-E).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,p-m,A-M).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-M).normalize(),e===Ln)s[5].setComponents(l+c,d+f,p+m,A+M).normalize();else if(e===xo)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);const e=F0.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xc extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bu extends Ge{constructor(t,e,n=Ii,s,r,o,a=on,c=on,l,h=ir,u=1){if(h!==ir&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Eu extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class js extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ps extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function y(){const M=new L,A=new L;let T=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const S=[],_=D/r,C=_*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,O=B*c+a,W=Math.sin(O),X=Math.cos(O);A.x=C*W,A.y=-_*n+m,A.z=C*X,u.push(A.x,A.y,A.z),M.set(W,R,X).normalize(),f.push(M.x,M.y,M.z),d.push(B,1-_),S.push(g++)}x.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const _=x[S][D],C=x[S+1][D],N=x[S+1][D+1],B=x[S][D+1];(t>0||S!==0)&&(h.push(_,C,B),T+=3),(e>0||S!==r-1)&&(h.push(C,N,B),T+=3)}l.addGroup(p,T,0),p+=T}function E(M){const A=g,T=new pt,R=new L;let D=0;const S=M===!0?t:e,_=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const O=N/s*c+a,W=Math.cos(O),X=Math.sin(O);R.x=S*X,R.y=m*_,R.z=S*W,u.push(R.x,R.y,R.z),f.push(0,_,0),T.x=W*.5+.5,T.y=X*.5*_+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){const B=A+N,O=C+N;M===!0?h.push(O,O+1,B):h.push(O+1,O,B),D+=3}l.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xr extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const E=new L,M=new L,A=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],E),d(e[T+1],M),d(e[T+2],A),c(E,M,A,y)}function c(y,E,M,A){const T=A+1,R=[];for(let D=0;D<=T;D++){R[D]=[];const S=y.clone().lerp(M,D/T),_=E.clone().lerp(M,D/T),C=T-D;for(let N=0;N<=C;N++)N===0&&D===T?R[D][N]=S:R[D][N]=S.clone().lerp(_,N/C)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){const _=Math.floor(S/2);S%2===0?(f(R[D][_+1]),f(R[D+1][_]),f(R[D][_])):(f(R[D][_+1]),f(R[D+1][_+1]),f(R[D+1][_]))}}function l(y){const E=new L;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){const y=new L;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const M=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const E=o[y+0],M=o[y+2],A=o[y+4],T=Math.max(E,M,A),R=Math.min(E,M,A);T>.9&&R<.1&&(E<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){const M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){const y=new L,E=new L,M=new L,A=new L,T=new pt,R=new pt,D=new pt;for(let S=0,_=0;S<r.length;S+=9,_+=6){y.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),D.set(o[_+4],o[_+5]),A.copy(y).add(E).add(M).divideScalar(3);const C=m(A);x(T,_+0,y,C),x(R,_+2,E,C),x(D,_+4,M,C)}}function x(y,E,M,A){A<0&&y.x===1&&(o[E]=y.x-1),M.x===0&&M.z===0&&(o[E]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.vertices,t.indices,t.radius,t.details)}}class Yc extends xr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yc(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new ce;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Yt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qc extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class O0 extends qc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Wr=new L,ra=new Zc,oa=new Zc,aa=new Zc;class B0 extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),l=Wr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ra.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),oa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),aa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ra.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),aa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ra.calc(c),oa.calc(c),aa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function H0(i,t){const e=1-i;return e*e*t}function V0(i,t){return 2*(1-i)*i*t}function G0(i,t){return i*i*t}function $s(i,t,e,n){return H0(i,t)+V0(i,e)+G0(i,n)}function W0(i,t){const e=1-i;return e*e*e*t}function X0(i,t){const e=1-i;return 3*e*e*i*t}function Y0(i,t){return 3*(1-i)*i*i*t}function q0(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return W0(i,t)+X0(i,e)+Y0(i,n)+q0(i,s)}class wu extends kn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z0 extends kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y),Ks(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tu extends kn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j0 extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends kn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $0 extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(jl(a,c.x,l.x,h.x,u.x),jl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:B0,CubicBezierCurve:wu,CubicBezierCurve3:Z0,EllipseCurve:qc,LineCurve:Tu,LineCurve3:j0,QuadraticBezierCurve:Au,QuadraticBezierCurve3:$0,SplineCurve:Ru});class K0 extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $l[s.type]().fromJSON(s))}return this}}class Kl extends K0{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Tu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Au(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new wu(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ru(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new qc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cu extends Kl{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Kl().fromJSON(s))}return this}}function J0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Pu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ip(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return or(r,o,e,a,c,l,0),o}function Pu(i,t,e,n,s){let r;if(s===pp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jl(o/n|0,i[o],i[o+1],r);return r&&bs(r,r.next)&&(cr(r),r=r.next),r}function ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bs(e,e.next)||xe(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?tp(i,n,s,r):Q0(i)){t.push(c.i,i.i,l.i),cr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ep(ki(i),t),or(i,t,e,n,s,r,2)):o===2&&np(i,t,e,n,s,r):or(ki(i),t,e,n,s,r,1);break}}}function Q0(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ws(s,a,r,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=vc(d,g,t,e,n),y=vc(x,m,t,e,n);let E=i.prevZ,M=i.nextZ;for(;E&&E.z>=p&&M&&M.z<=y;){if(E.x>=d&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ws(a,h,c,u,l,f,E.x,E.y)&&xe(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ws(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ws(a,h,c,u,l,f,E.x,E.y)&&xe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ws(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ep(i,t){let e=i;do{const n=e.prev,s=e.next.next;!bs(n,s)&&Du(n,e,e.next,s)&&ar(n,s)&&ar(s,n)&&(t.push(n.i,e.i,s.i),cr(e),cr(e.next),e=i=s),e=e.next}while(e!==i);return ki(e)}function np(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&up(o,a)){let c=Uu(o,a);o=ki(o,o.next),c=ki(c,c.next),or(o,t,e,n,s,r,0),or(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ip(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Pu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hp(l))}s.sort(sp);for(let r=0;r<s.length;r++)e=rp(s[r],e);return e}function sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rp(i,t){const e=op(i,t);if(!e)return t;const n=Uu(e,i);return ki(n,n.next),ki(e,e.next)}function op(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(bs(i,e))return e;do{if(bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Lu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);ar(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ap(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ap(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function cp(i,t,e,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lp(s)}function lp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ws(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Lu(i,t,e,n,s,r,o,a)}function up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fp(i,t)&&(ar(i,t)&&ar(t,i)&&dp(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||bs(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bs(i,t){return i.x===t.x&&i.y===t.y}function Du(i,t,e,n){const s=Yr(xe(i,t,e)),r=Yr(xe(i,t,n)),o=Yr(xe(e,n,i)),a=Yr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Xr(i,e,t)||r===0&&Xr(i,n,t)||o===0&&Xr(e,i,n)||a===0&&Xr(e,t,n))}function Xr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yr(i){return i>0?1:i<0?-1:0}function fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Du(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function dp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){const e=Mc(i.i,i.x,i.y),n=Mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jl(i,t,e,n){const s=Mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class mp{static triangulate(t,e,n=2){return J0(t,e,n)}}class Js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ql(t),th(n,t);let o=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,th(n,e[c]);const a=mp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class wo extends xr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wo(t.radius,t.detail)}}class jc extends xr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jc(t.radius,t.detail)}}class zi extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let E=0;E<l;E++){const M=E*u-r;g.push(M,-y,0),x.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const E=y+l*p,M=y+l*(p+1),A=y+1+l*(p+1),T=y+1+l*p;d.push(E,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.widthSegments,t.heightSegments)}}class $c extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new pt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,E=y,M=y+n+1,A=y+n+2,T=y+1;a.push(E,M,T),a.push(M,A,T)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Kc extends Ne{constructor(t=new Cu([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Js.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Js.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Js.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],E=y[0]+u,M=y[1]+u,A=y[2]+u;n.push(E,M,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return gp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Kc(n,t.curveSegments)}}function gp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Jc extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+M,1-E),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const E=h[p][y+1],M=h[p][y],A=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&d.push(E,M,T),(p!==n-1||c<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qc extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Iu extends gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xp extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _p extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Nu extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vp extends Nu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ca=new ce,eh=new L,nh=new L;class Mp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tl extends yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yp extends Mp{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sp extends Nu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new yp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bp extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ih(i,t,e,n){const s=Ep(n);switch(e){case cu:return i*t;case Oc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case hu:return i*t*2/s.components*s.byteLength;case Hc:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Za:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(i){switch(i){case In:case su:return{byteLength:1,components:1};case er:case ru:case pr:return{byteLength:2,components:1};case zc:case Fc:return{byteLength:2,components:4};case Ii:case kc:case Pn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);function ku(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Em=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Up,batching_pars_vertex:Ip,batching_vertex:Np,begin_vertex:kp,beginnormal_vertex:zp,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:qp,color_vertex:Zp,common:jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Qp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:cm,fog_vertex:lm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:Mm,lights_phong_fragment:ym,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Em,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Um,map_particle_fragment:Im,map_particle_pars_fragment:Nm,metalnessmap_fragment:km,metalnessmap_pars_fragment:zm,morphinstance_vertex:Fm,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Jm,opaque_fragment:Qm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:yg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:Eg,background_vert:wg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distanceRGBA_vert:Ug,distanceRGBA_frag:Ig,equirect_vert:Ng,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:Bg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:qg,meshphong_frag:Zg,meshphysical_vert:jg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:Qg,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},ct={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Rn={basic:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Xe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Xe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Xe([ct.points,ct.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Xe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Xe([ct.common,ct.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Xe([ct.sprite,ct.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Xe([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Xe([ct.lights,ct.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Rn.physical={uniforms:Xe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const qr={r:0,b:0,g:0},gi=new bn,r1=new ce;function o1(i,t,e,n,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function x(E){let M=!1;const A=g(E);A===null?p(a,c):A&&A.isColor&&(p(A,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===Eo)?(h===void 0&&(h=new Ze(new Vi(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Ss(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(M.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(gi)),h.material.toneMapped=te.getTransfer(A.colorSpace)!==ae,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ze(new zi(2,2),new li({name:"BackgroundMaterial",uniforms:Ss(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(A.colorSpace)!==ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,M){E.getRGB(qr,Mu(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m,dispose:y}}function a1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(_,C,N,B,O){let W=!1;const X=u(B,N,C);r!==X&&(r=X,l(r.object)),W=d(_,B,N,O),W&&g(_,B,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(_,C,N,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,N){const B=N.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let W=O[C.id];W===void 0&&(W={},O[C.id]=W);let X=W[B];return X===void 0&&(X=f(c()),W[B]=X),X}function f(_){const C=[],N=[],B=[];for(let O=0;O<e;O++)C[O]=0,N[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,C,N,B){const O=r.attributes,W=C.attributes;let X=0;const j=N.getAttributes();for(const H in j)if(j[H].location>=0){const q=O[H];let ot=W[H];if(ot===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),q===void 0||q.attribute!==ot||ot&&q.data!==ot.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(_,C,N,B){const O={},W=C.attributes;let X=0;const j=N.getAttributes();for(const H in j)if(j[H].location>=0){let q=W[H];q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));const ot={};ot.attribute=q,q&&q.data&&(ot.data=q.data),O[H]=ot,X++}r.attributes=O,r.attributesNum=X,r.index=B}function x(){const _=r.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){const N=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;N[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),O[_]!==C&&(i.vertexAttribDivisor(_,C),O[_]=C)}function y(){const _=r.newAttributes,C=r.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==_[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function E(_,C,N,B,O,W,X){X===!0?i.vertexAttribIPointer(_,C,N,O,W):i.vertexAttribPointer(_,C,N,B,O,W)}function M(_,C,N,B){x();const O=B.attributes,W=N.getAttributes(),X=C.defaultAttributeValues;for(const j in W){const H=W[j];if(H.location>=0){let F=O[j];if(F===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(F=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(F=_.instanceColor)),F!==void 0){const q=F.normalized,ot=F.itemSize,zt=t.get(F);if(zt===void 0)continue;const ne=zt.buffer,le=zt.type,ie=zt.bytesPerElement,$=le===i.INT||le===i.UNSIGNED_INT||F.gpuType===kc;if(F.isInterleavedBufferAttribute){const Q=F.data,gt=Q.stride,kt=F.offset;if(Q.isInstancedInterleavedBuffer){for(let Tt=0;Tt<H.locationSize;Tt++)p(H.location+Tt,Q.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Tt=0;Tt<H.locationSize;Tt++)E(H.location+Tt,ot/H.locationSize,le,q,gt*ie,(kt+ot/H.locationSize*Tt)*ie,$)}else{if(F.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,F.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Q=0;Q<H.locationSize;Q++)E(H.location+Q,ot/H.locationSize,le,q,ot*ie,ot/H.locationSize*Q*ie,$)}}else if(X!==void 0){const q=X[j];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(H.location,q);break;case 3:i.vertexAttrib3fv(H.location,q);break;case 4:i.vertexAttrib4fv(H.location,q);break;default:i.vertexAttrib1fv(H.location,q)}}}}y()}function A(){D();for(const _ in n){const C=n[_];for(const N in C){const B=C[N];for(const O in B)h(B[O].object),delete B[O];delete C[N]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const N in C){const B=C[N];for(const O in B)h(B[O].object),delete B[O];delete C[N]}delete n[_.id]}function R(_){for(const C in n){const N=n[C];if(N[_.id]===void 0)continue;const B=N[_.id];for(const O in B)h(B[O].object),delete B[O];delete N[_.id]}}function D(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function c1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function l1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:A,maxSamples:T}}function h1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Si,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,E=y*4;let M=p.clippingState||null;c.value=M,M=h(g,f,E,d);for(let A=0;A!==E;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=d;E!==x;++E,M+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function u1(i){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=vs:a===Va&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new P0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const cs=4,sh=[.125,.215,.35,.446,.526,.582],Ai=20,la=new tl,rh=new Kt;let ha=null,ua=0,fa=0,da=!1;const bi=(1+Math.sqrt(5))/2,rs=1/bi,oh=[new L(-bi,rs,0),new L(bi,rs,0),new L(-rs,0,bi),new L(rs,0,bi),new L(0,bi,-rs),new L(0,bi,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],f1=new L;class ah{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=f1}=r;ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,fa),this._renderer.xr.enabled=da,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:pr,format:yn,colorSpace:ys,depthBuffer:!1},s=ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(r)),this._blurMaterial=p1(r,t,e)}return s}_compileMaterial(t){const e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,s,r){const c=new vn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rh),u.toneMapping=ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Hi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Ze(new Vi,x);let p=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(rh),p=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const A=this._cubeSize;Zr(s,M*A,E>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=oh[(s-r-1)%oh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ze(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let y=0;for(let R=0;R<Ai;++R){const D=R/x,S=Math.exp(-D*D/2);p.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const M=this._sizeLods[s],A=3*M*(s>E-cs?s-E+cs:0),T=4*(this._cubeSize-M);Zr(e,A,T,3*M,2*M),c.setRenderTarget(e),c.render(u,la)}}function d1(i){const t=[],e=[],n=[];let s=i;const r=i-cs+1+sh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cs?c=sh[o-i+cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),E=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,D=T>2?0:-1,S=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];y.set(S,x*g*T),E.set(f,m*g*T);const _=[T,T,T,T,T,T];M.set(_,p*g*T)}const A=new Ne;A.setAttribute("position",new $e(y,x)),A.setAttribute("uv",new $e(E,m)),A.setAttribute("faceIndex",new $e(M,p)),t.push(A),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ch(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p1(i,t,e){const n=new Float32Array(Ai),s=new L(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function lh(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function hh(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function m1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ha||c===Va,h=c===vs||c===Ms;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ah(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ah(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x1(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let E=0,M=y.length;E<M;E+=3){const A=y[E+0],T=y[E+1],R=y[E+2];f.push(A,T,T,R,R,A)}}else if(g!==void 0){const y=g.array;x=g.version;for(let E=0,M=y.length/3-1;E<M;E+=3){const A=E+0,T=E+1,R=E+2;f.push(A,T,T,R,R,A)}}else return;const m=new(du(f)?vu:_u)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M1(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let A=a.attributes.position.count*M,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*T*4*u),D=new pu(R,A,T,u);D.type=Pn,D.needsUpdate=!0;const S=M*4;for(let C=0;C<u;C++){const N=p[C],B=y[C],O=E[C],W=A*T*4*C;for(let X=0;X<N.count;X++){const j=X*S;g===!0&&(s.fromBufferAttribute(N,X),R[W+j+0]=s.x,R[W+j+1]=s.y,R[W+j+2]=s.z,R[W+j+3]=0),x===!0&&(s.fromBufferAttribute(B,X),R[W+j+4]=s.x,R[W+j+5]=s.y,R[W+j+6]=s.z,R[W+j+7]=0),m===!0&&(s.fromBufferAttribute(O,X),R[W+j+8]=s.x,R[W+j+9]=s.y,R[W+j+10]=s.z,R[W+j+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new pt(A,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function y1(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const zu=new Ge,uh=new bu(1,1),Fu=new pu,Ou=new d0,Bu=new Su,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function E1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function w1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function T1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Ce(e,n)}}function A1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Ce(e,n)}}function R1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Ce(e,n)}}function C1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function L1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function D1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function U1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function N1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function k1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function z1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=fu,r=uh):r=zu,e.setTexture2D(t||r,s)}function F1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function O1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bu,s)}function B1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function H1(i){switch(i){case 5126:return S1;case 35664:return b1;case 35665:return E1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return U1;case 36294:return I1;case 36295:return N1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function V1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function W1(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function X1(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Y1(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z1(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function Q1(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zu,r[o])}function sx(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ou,r[o])}function rx(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bu,r[o])}function ox(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fu,r[o])}function ax(i){switch(i){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return Y1;case 35675:return q1;case 35676:return Z1;case 5124:case 35670:return j1;case 35667:case 35671:return $1;case 35668:case 35672:return K1;case 35669:case 35673:return J1;case 5125:return Q1;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}class cx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}}class lx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}}class hx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function xh(i,t){i.seq.push(t),i.map[t.id]=t}function ux(i,t,e){const n=i.name,s=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),o=pa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xh(e,l===void 0?new cx(a,i,t):new lx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hx(a),xh(e,u)),e=u}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ux(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function _h(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const fx=37297;let dx=0;function px(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const vh=new Ht;function mx(i){te._getMatrix(vh,te.workingColorSpace,i);const t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(t),a)}else return r}function gx(i,t){const e=mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xx(i,t){let e;switch(t){case Hd:e="Linear";break;case Vd:e="Reinhard";break;case Gd:e="Cineon";break;case Wd:e="ACESFilmic";break;case Yd:e="AgX";break;case qd:e="Neutral";break;case Xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new L;function _x(){te.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Mx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xs(i){return i!==""}function yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Sx,Ex)}const bx=new Map;function Ex(i,t){let e=Gt[t];if(e===void 0){const n=bx.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(wx,Tx)}function Tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ax(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Rx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case Ms:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function Px(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nc:t="ENVMAP_BLENDING_MULTIPLY";break;case Od:t="ENVMAP_BLENDING_MIX";break;case Bd:t="ENVMAP_BLENDING_ADD";break}return t}function Lx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ax(e),l=Rx(e),h=Cx(e),u=Px(e),f=Lx(e),d=vx(e),g=Mx(r),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ai?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,gx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=yc(o),o=yh(o,e),o=Sh(o,e),a=yc(a),a=yh(a,e),a=Sh(a,e),o=bh(o),a=bh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+o,M=y+p+a,A=_h(s,s.VERTEX_SHADER,E),T=_h(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(T)||"",W=N.trim(),X=B.trim(),j=O.trim();let H=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{const q=Mh(s,A,"vertex"),ot=Mh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+q+`
`+ot)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||j==="")&&(F=!1);F&&(C.diagnostics={runnable:H,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(T),D=new uo(s,x),S=yx(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,fx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let Ux=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Nx(t),e.set(t,n)),n}}class Nx{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}}function kx(i,t,e,n,s,r,o){const a=new gu,c=new Ix,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,C,N,B){const O=N.fog,W=B.geometry,X=S.isMeshStandardMaterial?N.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),H=j&&j.mapping===Eo?j.image.height:null,F=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=q!==void 0?q.length:0;let zt=0;W.morphAttributes.position!==void 0&&(zt=1),W.morphAttributes.normal!==void 0&&(zt=2),W.morphAttributes.color!==void 0&&(zt=3);let ne,le,ie,$;if(F){const se=Rn[F];ne=se.vertexShader,le=se.fragmentShader}else ne=S.vertexShader,le=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const Q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,jt=!!S.map,ze=!!S.matcap,P=!!j,de=!!S.aoMap,Ot=!!S.lightMap,Dt=!!S.bumpMap,vt=!!S.normalMap,pe=!!S.displacementMap,Mt=!!S.emissiveMap,Vt=!!S.metalnessMap,Pe=!!S.roughnessMap,ye=S.anisotropy>0,w=S.clearcoat>0,v=S.dispersion>0,z=S.iridescence>0,Z=S.sheen>0,J=S.transmission>0,Y=ye&&!!S.anisotropyMap,Et=w&&!!S.clearcoatMap,rt=w&&!!S.clearcoatNormalMap,yt=w&&!!S.clearcoatRoughnessMap,St=z&&!!S.iridescenceMap,nt=z&&!!S.iridescenceThicknessMap,ft=Z&&!!S.sheenColorMap,Lt=Z&&!!S.sheenRoughnessMap,bt=!!S.specularMap,ht=!!S.specularColorMap,Bt=!!S.specularIntensityMap,U=J&&!!S.transmissionMap,it=J&&!!S.thicknessMap,at=!!S.gradientMap,mt=!!S.alphaMap,tt=S.alphaTest>0,K=!!S.alphaHash,_t=!!S.extensions;let Ft=ai;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const ue={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:le,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ys,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:ze,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:H,aoMap:de,lightMap:Ot,bumpMap:Dt,normalMap:vt,displacementMap:f&&pe,emissiveMap:Mt,normalMapObjectSpace:vt&&S.normalMapType===Kd,normalMapTangentSpace:vt&&S.normalMapType===uu,metalnessMap:Vt,roughnessMap:Pe,anisotropy:ye,anisotropyMap:Y,clearcoat:w,clearcoatMap:Et,clearcoatNormalMap:rt,clearcoatRoughnessMap:yt,dispersion:v,iridescence:z,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:bt,specularColorMap:ht,specularIntensityMap:Bt,transmission:J,transmissionMap:U,thicknessMap:it,gradientMap:at,opaque:S.transparent===!1&&S.blending===fs&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:K,combine:S.combine,mapUv:jt&&x(S.map.channel),aoMapUv:de&&x(S.aoMap.channel),lightMapUv:Ot&&x(S.lightMap.channel),bumpMapUv:Dt&&x(S.bumpMap.channel),normalMapUv:vt&&x(S.normalMap.channel),displacementMapUv:pe&&x(S.displacementMap.channel),emissiveMapUv:Mt&&x(S.emissiveMap.channel),metalnessMapUv:Vt&&x(S.metalnessMap.channel),roughnessMapUv:Pe&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(S.sheenRoughnessMap.channel),specularMapUv:bt&&x(S.specularMap.channel),specularColorMapUv:ht&&x(S.specularColorMap.channel),specularIntensityMapUv:Bt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:mt&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(vt||ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(jt||mt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:zt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:Mt&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(_,S),E(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function E(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const _=g[S.type];let C;if(_){const N=Rn[_];C=T0.clone(N.uniforms)}else C=S.uniforms;return C}function A(S,_){let C;for(let N=0,B=h.length;N<B;N++){const O=h[N];if(O.cacheKey===_){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Dx(i,_,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:D}}function zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Fx),n.length>1&&n.sort(f||wh),s.length>1&&s.sort(f||wh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ox(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Th,i.set(n,[o])):s>=r.length?(o=new Th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Kt};break;case"SpotLight":e={position:new L,direction:new L,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Vx=0;function Gx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wx(i){const t=new Bx,e=Hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ce,o=new ce;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,E=0,M=0,A=0,T=0,R=0;l.sort(Gx);for(let S=0,_=l.length;S<_;S++){const C=l[S],N=C.color,B=C.intensity,O=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],B);R++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=O,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[x]=X;const j=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,j.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=j.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=W,M++}x++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const j=C.shadow,H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==E||D.numSpotShadows!==M||D.numSpotMaps!==A||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=E,D.numSpotShadows=M,D.numSpotMaps=A,D.numLightProbes=R,n.version=Vx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const E=l[p];if(E.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ah(i){const t=new Wx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Xx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ah(i),t.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`;function Zx(i,t,e){let n=new Wc;const s=new pt,r=new pt,o=new Me,a=new xp({depthPacking:$d}),c=new _p,l={},h=e.maxTextureSize,u={[ci]:je,[je]:ci,[dn]:dn},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Yx,fragmentShader:qx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let p=this.type;this.render=function(T,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==Wn&&this.type===Wn,O=p===Wn&&this.type!==Wn;for(let W=0,X=T.length;W<X;W++){const j=T[W],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const F=H.getFrameExtents();if(s.multiply(F),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,H.mapSize.y=r.y)),H.map===null||B===!0||O===!0){const ot=this.type!==Wn?{minFilter:on,magFilter:on}:{};H.map!==null&&H.map.dispose(),H.map=new Ni(s.x,s.y,ot),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const q=H.getViewportCount();for(let ot=0;ot<q;ot++){const zt=H.getViewport(ot);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),N.viewport(o),H.updateMatrices(j,ot),n=H.getFrustum(),M(R,D,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Wn&&y(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,C)};function y(T,R){const D=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,D,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,D,d,x,null)}function E(T,R,D,S){let _=null;const C=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=_.uuid,B=R.uuid;let O=l[N];O===void 0&&(O={},l[N]=O);let W=O[B];W===void 0&&(W=_.clone(),O[B]=W,R.addEventListener("dispose",A)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,S===Wn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=i.properties.get(_);N.light=D}return _}function M(T,R,D,S,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const B=t.update(T),O=T.material;if(Array.isArray(O)){const W=B.groups;for(let X=0,j=W.length;X<j;X++){const H=W[X],F=O[H.materialIndex];if(F&&F.visible){const q=E(T,F,S,_);T.onBeforeShadow(i,T,R,D,B,q,H),i.renderBufferDirect(D,null,B,q,T,H),T.onAfterShadow(i,T,R,D,B,q,H)}}}else if(O.visible){const W=E(T,O,S,_);T.onBeforeShadow(i,T,R,D,B,W,null),i.renderBufferDirect(D,null,B,W,T,null),T.onAfterShadow(i,T,R,D,B,W,null)}}const N=T.children;for(let B=0,O=N.length;B<O;B++)M(N[B],R,D,S,_)}function A(T){T.target.removeEventListener("dispose",A);for(const D in l){const S=l[D],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const jx={[Ia]:Na,[ka]:Oa,[za]:Ba,[_s]:Fa,[Na]:Ia,[Oa]:ka,[Ba]:za,[Fa]:_s};function $x(i,t){function e(){let U=!1;const it=new Me;let at=null;const mt=new Me(0,0,0,0);return{setMask:function(tt){at!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){U=tt},setClear:function(tt,K,_t,Ft,ue){ue===!0&&(tt*=Ft,K*=Ft,_t*=Ft),it.set(tt,K,_t,Ft),mt.equals(it)===!1&&(i.clearColor(tt,K,_t,Ft),mt.copy(it))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,at=null,mt=null,tt=null;return{setReversed:function(K){if(it!==K){const _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),it=K;const Ft=tt;tt=null,this.setClear(Ft)}},getReversed:function(){return it},setTest:function(K){K?Q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(K){at!==K&&!U&&(i.depthMask(K),at=K)},setFunc:function(K){if(it&&(K=jx[K]),mt!==K){switch(K){case Ia:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=K}},setLocked:function(K){U=K},setClear:function(K){tt!==K&&(it&&(K=1-K),i.clearDepth(K),tt=K)},reset:function(){U=!1,at=null,mt=null,tt=null,it=!1}}}function s(){let U=!1,it=null,at=null,mt=null,tt=null,K=null,_t=null,Ft=null,ue=null;return{setTest:function(se){U||(se?Q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(se){it!==se&&!U&&(i.stencilMask(se),it=se)},setFunc:function(se,zn,wn){(at!==se||mt!==zn||tt!==wn)&&(i.stencilFunc(se,zn,wn),at=se,mt=zn,tt=wn)},setOp:function(se,zn,wn){(K!==se||_t!==zn||Ft!==wn)&&(i.stencilOp(se,zn,wn),K=se,_t=zn,Ft=wn)},setLocked:function(se){U=se},setClear:function(se){ue!==se&&(i.clearStencil(se),ue=se)},reset:function(){U=!1,it=null,at=null,mt=null,tt=null,K=null,_t=null,Ft=null,ue=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,E=null,M=null,A=null,T=null,R=new Kt(0,0,0),D=0,S=!1,_=null,C=null,N=null,B=null,O=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=j>=2);let F=null,q={};const ot=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),ne=new Me().fromArray(ot),le=new Me().fromArray(zt);function ie(U,it,at,mt){const tt=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<at;_t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(it+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return K}const $={};$[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(_s),Dt(!1),vt(Sl),Q(i.CULL_FACE),de(oi);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,it){return u[U]!==it?(i.bindFramebuffer(U,it),u[U]=it,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Tt(U,it){let at=d,mt=!1;if(U){at=f.get(it),at===void 0&&(at=[],f.set(it,at));const tt=U.textures;if(at.length!==tt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,_t=tt.length;K<_t;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=tt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function jt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const ze={[Ti]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};ze[Ed]=i.MIN,ze[wd]=i.MAX;const P={[Td]:i.ZERO,[Ad]:i.ONE,[Rd]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,it,at,mt,tt,K,_t,Ft,ue,se){if(U===oi){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),U!==yd){if(U!==m||se!==S){if((p!==Ti||M!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,M=Ti),se)switch(U){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,E=null,A=null,T=null,R.set(0,0,0),D=0,m=U,S=se}return}tt=tt||it,K=K||at,_t=_t||mt,(it!==p||tt!==M)&&(i.blendEquationSeparate(ze[it],ze[tt]),p=it,M=tt),(at!==y||mt!==E||K!==A||_t!==T)&&(i.blendFuncSeparate(P[at],P[mt],P[K],P[_t]),y=at,E=mt,A=K,T=_t),(Ft.equals(R)===!1||ue!==D)&&(i.blendColor(Ft.r,Ft.g,Ft.b,ue),R.copy(Ft),D=ue),m=U,S=!1}function Ot(U,it){U.side===dn?gt(i.CULL_FACE):Q(i.CULL_FACE);let at=U.side===je;it&&(at=!at),Dt(at),U.blending===fs&&U.transparent===!1?de(oi):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const mt=U.stencilWrite;a.setTest(mt),mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){_!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),_=U)}function vt(U){U!==_d?(Q(i.CULL_FACE),U!==C&&(U===Sl?i.cullFace(i.BACK):U===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),C=U}function pe(U){U!==N&&(X&&i.lineWidth(U),N=U)}function Mt(U,it,at){U?(Q(i.POLYGON_OFFSET_FILL),(B!==it||O!==at)&&(i.polygonOffset(it,at),B=it,O=at)):gt(i.POLYGON_OFFSET_FILL)}function Vt(U){U?Q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=i.TEXTURE0+W-1),F!==U&&(i.activeTexture(U),F=U)}function ye(U,it,at){at===void 0&&(F===null?at=i.TEXTURE0+W-1:at=F);let mt=q[at];mt===void 0&&(mt={type:void 0,texture:void 0},q[at]=mt),(mt.type!==U||mt.texture!==it)&&(F!==at&&(i.activeTexture(at),F=at),i.bindTexture(U,it||$[U]),mt.type=U,mt.texture=it)}function w(){const U=q[F];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function Lt(U){le.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function bt(U,it){let at=l.get(it);at===void 0&&(at=new WeakMap,l.set(it,at));let mt=at.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(it,U.name),at.set(U,mt))}function ht(U,it){const mt=l.get(it).get(U);c.get(it)!==mt&&(i.uniformBlockBinding(it,mt,U.__bindingPointIndex),c.set(it,mt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,E=null,M=null,A=null,T=null,R=new Kt(0,0,0),D=0,S=!1,_=null,C=null,N=null,B=null,O=null,ne.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:gt,bindFramebuffer:kt,drawBuffers:Tt,useProgram:jt,setBlending:de,setMaterial:Ot,setFlipSided:Dt,setCullFace:vt,setLineWidth:pe,setPolygonOffset:Mt,setScissorTest:Vt,activeTexture:Pe,bindTexture:ye,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:St,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:yt,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Et,scissor:ft,viewport:Lt,reset:Bt}}function Kx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return d?new OffscreenCanvas(w,v):_o("canvas")}function x(w,v,z){let Z=1;const J=ye(w);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Y=Math.floor(Z*J.width),Et=Math.floor(Z*J.height);u===void 0&&(u=g(Y,Et));const rt=v?g(Y,Et):u;return rt.width=Y,rt.height=Et,rt.getContext("2d").drawImage(w,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Et+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,v,z,Z,J=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=v;if(v===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),v===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){const Et=J?go:te.getTransfer(Z);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Et===ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(w,v){let z;return w?v===null||v===Ii||v===nr?z=i.DEPTH24_STENCIL8:v===Pn?z=i.DEPTH32F_STENCIL8:v===er&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===nr?z=i.DEPTH_COMPONENT24:v===Pn?z=i.DEPTH_COMPONENT32F:v===er&&(z=i.DEPTH_COMPONENT16),z}function A(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==Cn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){const v=w.target;v.removeEventListener("dispose",T),D(v),v.isVideoTexture&&h.delete(v)}function R(w){const v=w.target;v.removeEventListener("dispose",R),_(v)}function D(w){const v=n.get(w);if(v.__webglInit===void 0)return;const z=w.source,Z=f.get(z);if(Z){const J=Z[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(w),Object.keys(Z).length===0&&f.delete(z)}n.remove(w)}function S(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const z=w.source,Z=f.get(z);delete Z[v.__cacheKey],o.memory.textures--}function _(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let J=0;J<v.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=w.textures;for(let Z=0,J=z.length;Z<J;Z++){const Y=n.get(z[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(w)}let C=0;function N(){C=0}function B(){const w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function O(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function W(w,v){const z=n.get(w);if(w.isVideoTexture&&Vt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){const Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,w,v);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function X(w,v){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){$(z,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function j(w,v){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){$(z,w,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function H(w,v){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const F={[tr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},q={[on]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},ot={[Jd]:i.NEVER,[s0]:i.ALWAYS,[Qd]:i.LESS,[fu]:i.LEQUAL,[t0]:i.EQUAL,[i0]:i.GEQUAL,[e0]:i.GREATER,[n0]:i.NOTEQUAL};function zt(w,v){if(v.type===Pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Cn||v.magFilter===Io||v.magFilter===wr||v.magFilter===Pi||v.minFilter===Cn||v.minFilter===Io||v.minFilter===wr||v.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,F[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,F[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,F[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,q[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,q[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===on||v.minFilter!==wr&&v.minFilter!==Pi||v.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ne(w,v){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",T));const Z=v.source;let J=f.get(Z);J===void 0&&(J={},f.set(Z,J));const Y=O(v);if(Y!==w.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),J[Y].usedTimes++;const Et=J[w.__cacheKey];Et!==void 0&&(J[w.__cacheKey].usedTimes--,Et.usedTimes===0&&S(v)),w.__cacheKey=Y,w.__webglTexture=J[Y].texture}return z}function le(w,v,z){return Math.floor(Math.floor(w/z)/v)}function ie(w,v,z,Z){const Y=w.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,Z,v.data);else{Y.sort((nt,ft)=>nt.start-ft.start);let Et=0;for(let nt=1;nt<Y.length;nt++){const ft=Y[Et],Lt=Y[nt],bt=ft.start+ft.count,ht=le(Lt.start,v.width,4),Bt=le(ft.start,v.width,4);Lt.start<=bt+1&&ht===Bt&&le(Lt.start+Lt.count-1,v.width,4)===ht?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++Et,Y[Et]=Lt)}Y.length=Et+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let nt=0,ft=Y.length;nt<ft;nt++){const Lt=Y[nt],bt=Math.floor(Lt.start/4),ht=Math.ceil(Lt.count/4),Bt=bt%v.width,U=Math.floor(bt/v.width),it=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Bt,U,it,at,z,Z,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function $(w,v,z){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);const J=ne(w,v),Y=v.source;e.bindTexture(Z,w.__webglTexture,i.TEXTURE0+z);const Et=n.get(Y);if(Y.version!==Et.__version||J===!0){e.activeTexture(i.TEXTURE0+z);const rt=te.getPrimaries(te.workingColorSpace),yt=v.colorSpace===ei?null:te.getPrimaries(v.colorSpace),St=v.colorSpace===ei||rt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=x(v.image,!1,s.maxTextureSize);nt=Pe(v,nt);const ft=r.convert(v.format,v.colorSpace),Lt=r.convert(v.type);let bt=E(v.internalFormat,ft,Lt,v.colorSpace,v.isVideoTexture);zt(Z,v);let ht;const Bt=v.mipmaps,U=v.isVideoTexture!==!0,it=Et.__version===void 0||J===!0,at=Y.dataReady,mt=A(v,nt);if(v.isDepthTexture)bt=M(v.format===sr,v.type),it&&(U?e.texStorage2D(i.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ft,Lt,null));else if(v.isDataTexture)if(Bt.length>0){U&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,bt,ht.width,ht.height,0,ft,Lt,ht.data);v.generateMipmaps=!1}else U?(it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height),at&&ie(v,nt,ft,Lt)):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ft,Lt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Bt[0].width,Bt[0].height,nt.depth);for(let tt=0,K=Bt.length;tt<K;tt++)if(ht=Bt[tt],v.format!==yn)if(ft!==null)if(U){if(at)if(v.layerUpdates.size>0){const _t=ih(ht.width,ht.height,v.format,v.type);for(const Ft of v.layerUpdates){const ue=ht.data.subarray(Ft*_t/ht.data.BYTES_PER_ELEMENT,(Ft+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Ft,ht.width,ht.height,1,ft,ue)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,bt,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,ft,Lt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,bt,ht.width,ht.height,nt.depth,0,ft,Lt,ht.data)}else{U&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],v.format!==yn?ft!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,bt,ht.width,ht.height,0,ft,Lt,ht.data)}else if(v.isDataArrayTexture)if(U){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,nt.width,nt.height,nt.depth),at)if(v.layerUpdates.size>0){const tt=ih(nt.width,nt.height,v.format,v.type);for(const K of v.layerUpdates){const _t=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ft,Lt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(v.isData3DTexture)U?(it&&e.texStorage3D(i.TEXTURE_3D,mt,bt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(v.isFramebufferTexture){if(it)if(U)e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,bt,tt,K,0,ft,Lt,null),tt>>=1,K>>=1}}else if(Bt.length>0){if(U&&it){const tt=ye(Bt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,tt.width,tt.height)}for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft,Lt,ht):e.texImage2D(i.TEXTURE_2D,tt,bt,ft,Lt,ht);v.generateMipmaps=!1}else if(U){if(it){const tt=ye(nt);e.texStorage2D(i.TEXTURE_2D,mt,bt,tt.width,tt.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,bt,ft,Lt,nt);m(v)&&p(Z),Et.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Q(w,v,z){if(v.image.length!==6)return;const Z=ne(w,v),J=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const Y=n.get(J);if(J.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);const Et=te.getPrimaries(te.workingColorSpace),rt=v.colorSpace===ei?null:te.getPrimaries(v.colorSpace),yt=v.colorSpace===ei||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const St=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!St&&!nt?ft[K]=x(v.image[K],!0,s.maxCubemapSize):ft[K]=nt?v.image[K].image:v.image[K],ft[K]=Pe(v,ft[K]);const Lt=ft[0],bt=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),Bt=E(v.internalFormat,bt,ht,v.colorSpace),U=v.isVideoTexture!==!0,it=Y.__version===void 0||Z===!0,at=J.dataReady;let mt=A(v,Lt);zt(i.TEXTURE_CUBE_MAP,v);let tt;if(St){U&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Bt,Lt.width,Lt.height);for(let K=0;K<6;K++){tt=ft[K].mipmaps;for(let _t=0;_t<tt.length;_t++){const Ft=tt[_t];v.format!==yn?bt!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ft.width,Ft.height,bt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Bt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ft.width,Ft.height,bt,ht,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Bt,Ft.width,Ft.height,0,bt,ht,Ft.data)}}}else{if(tt=v.mipmaps,U&&it){tt.length>0&&mt++;const K=ye(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Bt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,bt,ht,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,ft[K].width,ft[K].height,0,bt,ht,ft[K].data);for(let _t=0;_t<tt.length;_t++){const ue=tt[_t].image[K].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,ue.width,ue.height,bt,ht,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Bt,ue.width,ue.height,0,bt,ht,ue.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt,ht,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,bt,ht,ft[K]);for(let _t=0;_t<tt.length;_t++){const Ft=tt[_t];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,bt,ht,Ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Bt,bt,ht,Ft.image[K])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),Y.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function gt(w,v,z,Z,J,Y){const Et=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),yt=E(z.internalFormat,Et,rt,z.colorSpace),St=n.get(v),nt=n.get(z);if(nt.__renderTarget=v,!St.__hasExternalTextures){const ft=Math.max(1,v.width>>Y),Lt=Math.max(1,v.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,yt,ft,Lt,v.depth,0,Et,rt,null):e.texImage2D(J,Y,yt,ft,Lt,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,nt.__webglTexture,0,pe(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(w,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const Z=v.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=M(v.stencilBuffer,J),Et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=pe(v);Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Y,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,w)}else{const Z=v.textures;for(let J=0;J<Z.length;J++){const Y=Z[J],Et=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),yt=E(Y.internalFormat,Et,rt,Y.colorSpace),St=pe(v);z&&Mt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,yt,v.width,v.height):Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,yt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,yt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const J=Z.__webglTexture,Y=pe(v);if(v.depthTexture.format===ir)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(v.depthTexture.format===sr)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function jt(w){const v=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Z}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Z=w.texture.mipmaps;Z&&Z.length>0?Tt(v.__webglFramebuffer[0],w):Tt(v.__webglFramebuffer,w)}else if(z){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),kt(v.__webglDepthbuffer[Z],w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{const Z=w.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),kt(v.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(w,v,z){const Z=n.get(w);v!==void 0&&gt(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&jt(w)}function P(w){const v=w.texture,z=n.get(w),Z=n.get(v);w.addEventListener("dispose",R);const J=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Et=J.length>1;if(Et||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let yt=0;yt<v.mipmaps.length;yt++)z.__webglFramebuffer[rt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,yt=J.length;rt<yt;rt++){const St=n.get(J[rt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Mt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const yt=J[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const St=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),ft=E(yt.internalFormat,St,nt,yt.colorSpace,w.isXRRenderTarget===!0),Lt=pe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),zt(i.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)gt(z.__webglFramebuffer[rt][yt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt);else gt(z.__webglFramebuffer[rt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,yt=J.length;rt<yt;rt++){const St=J[rt],nt=n.get(St);let ft=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ft=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),zt(ft,St),gt(z.__webglFramebuffer,w,St,i.COLOR_ATTACHMENT0+rt,ft,0),m(St)&&p(ft)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),zt(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)gt(z.__webglFramebuffer[yt],w,v,i.COLOR_ATTACHMENT0,rt,yt);else gt(z.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,rt,0);m(v)&&p(rt),e.unbindTexture()}w.depthBuffer&&jt(w)}function de(w){const v=w.textures;for(let z=0,Z=v.length;z<Z;z++){const J=v[z];if(m(J)){const Y=y(w),Et=n.get(J).__webglTexture;e.bindTexture(Y,Et),p(Y),e.unbindTexture()}}}const Ot=[],Dt=[];function vt(w){if(w.samples>0){if(Mt(w)===!1){const v=w.textures,z=w.width,Z=w.height;let J=i.COLOR_BUFFER_BIT;const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(w),rt=v.length>1;if(rt)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const yt=w.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<v.length;St++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);const nt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,i.NEAREST),c===!0&&(Ot.length=0,Dt.length=0,Ot.push(i.COLOR_ATTACHMENT0+St),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ot.push(Y),Dt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);const nt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(w){return Math.min(s.maxSamples,w.samples)}function Mt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(w){const v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Pe(w,v){const z=w.colorSpace,Z=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ys&&z!==ei&&(te.getTransfer(z)===ae?(Z!==yn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function ye(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=ze,this.setupRenderTarget=P,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Mt}function Jx(i,t){function e(n,s=ei){let r;const o=te.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===pr)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===lu)return i.RGB;if(n===yn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===Ya||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===ja||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===ja)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Eu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:Qx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends As{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new e_,p={},y=e.getContextAttributes();let E=null,M=null;const A=[],T=[],R=new pt;let D=null;const S=new vn;S.viewport=new Me;const _=new vn;_.viewport=new Me;const C=[S,_],N=new bp;let B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=A[$];return Q===void 0&&(Q=new ia,A[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=A[$];return Q===void 0&&(Q=new ia,A[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=A[$];return Q===void 0&&(Q=new ia,A[$]=Q),Q.getHandSpace()};function W($){const Q=T.indexOf($.inputSource);if(Q===-1)return;const gt=A[Q];gt!==void 0&&(gt.update($.inputSource,$.frame,l||o),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){const Q=T[$];Q!==null&&(T[$]=null,A[$].disconnect(Q))}B=null,O=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,kt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?sr:ir,kt=y.stencil?nr:Ii);const jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ni(f.textureWidth,f.textureHeight,{format:yn,type:In,depthTexture:new bu(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ni(d.framebufferWidth,d.framebufferHeight,{format:yn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let Q=0;Q<$.removed.length;Q++){const gt=$.removed[Q],kt=T.indexOf(gt);kt>=0&&(T[kt]=null,A[kt].disconnect(gt))}for(let Q=0;Q<$.added.length;Q++){const gt=$.added[Q];let kt=T.indexOf(gt);if(kt===-1){for(let jt=0;jt<A.length;jt++)if(jt>=T.length){T.push(gt),kt=jt;break}else if(T[jt]===null){T[jt]=gt,kt=jt;break}if(kt===-1)break}const Tt=A[kt];Tt&&Tt.connect(gt)}}const H=new L,F=new L;function q($,Q,gt){H.setFromMatrixPosition(Q.matrixWorld),F.setFromMatrixPosition(gt.matrixWorld);const kt=H.distanceTo(F),Tt=Q.projectionMatrix.elements,jt=gt.projectionMatrix.elements,ze=Tt[14]/(Tt[10]-1),P=Tt[14]/(Tt[10]+1),de=(Tt[9]+1)/Tt[5],Ot=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],vt=(jt[8]+1)/jt[0],pe=ze*Dt,Mt=ze*vt,Vt=kt/(-Dt+vt),Pe=Vt*-Dt;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pe),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ye=ze+Vt,w=P+Vt,v=pe-Pe,z=Mt+(kt-Pe),Z=de*P/w*ye,J=Ot*P/w*ye;$.projectionMatrix.makePerspective(v,z,Z,J,ye,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ot($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,gt=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),N.near=_.near=S.near=Q,N.far=_.far=S.far=gt,(B!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,O=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;const kt=$.parent,Tt=N.cameras;ot(N,kt);for(let jt=0;jt<Tt.length;jt++)ot(Tt[jt],kt);Tt.length===2?q(N,S,_):N.projectionMatrix.copy(S.projectionMatrix),zt($,N,kt)};function zt($,Q,gt){gt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_c*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let ne=null;function le($,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let kt=!1;gt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let P=0;P<gt.length;P++){const de=gt[P];let Ot=null;if(d!==null)Ot=d.getViewport(de);else{const vt=u.getViewSubImage(f,de);Ot=vt.viewport,P===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let Dt=C[P];Dt===void 0&&(Dt=new vn,Dt.layers.enable(P),Dt.viewport=new Me,C[P]=Dt),Dt.matrix.fromArray(de.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(de.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),P===0&&(N.matrix.copy(Dt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(Dt)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const P=u.getDepthInformation(gt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<gt.length;P++){const de=gt[P].camera;if(de){let Ot=p[de];Ot||(Ot=new Eu,p[de]=Ot);const Dt=u.getCameraImage(de);Ot.sourceTexture=Dt}}}}for(let gt=0;gt<A.length;gt++){const kt=T[gt],Tt=A[gt];kt!==null&&Tt!==void 0&&Tt.update(kt,Q,l||o)}ne&&ne($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ie=new ku;ie.setAnimationLoop(le),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}}const xi=new bn,i_=new ce;function s_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),E=y.envMap,M=y.envMapRotation;E&&(m.envMap.value=E,xi.copy(M),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(xi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){const M=E.program;n.uniformBlockBinding(y,M)}function l(y,E){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(y,A);const T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){const E=u();y.__bindingPointIndex=E;const M=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,R=M.length;T<R;T++){const D=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,_=D.length;S<_;S++){const C=D[S];if(d(C,T,S,A)===!0){const N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let W=0;W<B.length;W++){const X=B[W],j=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+O,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,E,M,A){const T=y.value,R=E+"_"+M;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{const D=A[R];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return A[R]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(y){const E=y.uniforms;let M=0;const A=16;for(let R=0,D=E.length;R<D;R++){const S=Array.isArray(E[R])?E[R]:[E[R]];for(let _=0,C=S.length;_<C;_++){const N=S[_],B=Array.isArray(N.value)?N.value:[N.value];for(let O=0,W=B.length;O<W;O++){const X=B[O],j=x(X),H=M%A,F=H%j.boundary,q=H+F;M+=F,q!==0&&A-q<j.storage&&(M+=A-q),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=j.storage}}}const T=M%A;return T>0&&(M+=A-T),y.__size=M,y.__cache={},this}function x(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class o_{constructor(t={}){const{canvas:e=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=sn;let T=0,R=0,D=null,S=-1,_=null;const C=new Me,N=new Me;let B=null;const O=new Kt(0);let W=0,X=e.width,j=e.height,H=1,F=null,q=null;const ot=new Me(0,0,X,j),zt=new Me(0,0,X,j);let ne=!1;const le=new Wc;let ie=!1,$=!1;const Q=new ce,gt=new L,kt=new Me,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function ze(){return D===null?H:1}let P=n;function de(b,I){return e.getContext(b,I)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),P===null){const I="webgl2";if(P=de(I,b),P===null)throw de(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ot,Dt,vt,pe,Mt,Vt,Pe,ye,w,v,z,Z,J,Y,Et,rt,yt,St,nt,ft,Lt,bt,ht,Bt;function U(){Ot=new g1(P),Ot.init(),bt=new Jx(P,Ot),Dt=new l1(P,Ot,t,bt),vt=new $x(P,Ot),Dt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),pe=new v1(P),Mt=new zx,Vt=new Kx(P,Ot,vt,Mt,Dt,bt,pe),Pe=new u1(M),ye=new m1(M),w=new wp(P),ht=new a1(P,w),v=new x1(P,w,pe,ht),z=new y1(P,v,w,pe),nt=new M1(P,Dt,Vt),rt=new h1(Mt),Z=new kx(M,Pe,ye,Ot,Dt,ht,rt),J=new s_(M,Mt),Y=new Ox,Et=new Xx(Ot),St=new o1(M,Pe,ye,vt,z,d,c),yt=new Zx(M,z,Dt),Bt=new r_(P,pe,Dt,vt),ft=new c1(P,Ot,pe),Lt=new _1(P,Ot,pe),pe.programs=Z.programs,M.capabilities=Dt,M.extensions=Ot,M.properties=Mt,M.renderLists=Y,M.shadowMap=yt,M.state=vt,M.info=pe}U();const it=new n_(M,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=Ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(X,j,!1))},this.getSize=function(b){return b.set(X,j)},this.setSize=function(b,I,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,j=I,e.width=Math.floor(b*H),e.height=Math.floor(I*H),V===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(X*H,j*H).floor()},this.setDrawingBufferSize=function(b,I,V){X=b,j=I,H=V,e.width=Math.floor(b*V),e.height=Math.floor(I*V),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(ot)},this.setViewport=function(b,I,V,G){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,I,V,G),vt.viewport(C.copy(ot).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,I,V,G){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,I,V,G),vt.scissor(N.copy(zt).multiplyScalar(H).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){vt.setScissorTest(ne=b)},this.setOpaqueSort=function(b){F=b},this.setTransparentSort=function(b){q=b},this.getClearColor=function(b){return b.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,V=!0){let G=0;if(b){let k=!1;if(D!==null){const et=D.texture.format;k=et===Vc||et===Hc||et===Bc}if(k){const et=D.texture.type,ut=et===In||et===Ii||et===er||et===nr||et===zc||et===Fc,xt=St.getClearColor(),dt=St.getClearAlpha(),Pt=xt.r,Ut=xt.g,Rt=xt.b;ut?(g[0]=Pt,g[1]=Ut,g[2]=Rt,g[3]=dt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Pt,x[1]=Ut,x[2]=Rt,x[3]=dt,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}I&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),St.dispose(),Y.dispose(),Et.dispose(),Mt.dispose(),Pe.dispose(),ye.dispose(),z.dispose(),ht.dispose(),Bt.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",wn),it.removeEventListener("sessionend",ll),hi.stop()};function at(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=pe.autoReset,I=yt.enabled,V=yt.autoUpdate,G=yt.needsUpdate,k=yt.type;U(),pe.autoReset=b,yt.enabled=I,yt.autoUpdate=V,yt.needsUpdate=G,yt.type=k}function tt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function K(b){const I=b.target;I.removeEventListener("dispose",K),_t(I)}function _t(b){Ft(b),Mt.remove(b)}function Ft(b){const I=Mt.get(b).programs;I!==void 0&&(I.forEach(function(V){Z.releaseProgram(V)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,V,G,k,et){I===null&&(I=Tt);const ut=k.isMesh&&k.matrixWorld.determinant()<0,xt=mf(b,I,V,G,k);vt.setMaterial(G,ut);let dt=V.index,Pt=1;if(G.wireframe===!0){if(dt=v.getWireframeAttribute(V),dt===void 0)return;Pt=2}const Ut=V.drawRange,Rt=V.attributes.position;let qt=Ut.start*Pt,oe=(Ut.start+Ut.count)*Pt;et!==null&&(qt=Math.max(qt,et.start*Pt),oe=Math.min(oe,(et.start+et.count)*Pt)),dt!==null?(qt=Math.max(qt,0),oe=Math.min(oe,dt.count)):Rt!=null&&(qt=Math.max(qt,0),oe=Math.min(oe,Rt.count));const _e=oe-qt;if(_e<0||_e===1/0)return;ht.setup(k,G,xt,V,dt);let fe,he=ft;if(dt!==null&&(fe=w.get(dt),he=Lt,he.setIndex(fe)),k.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*ze()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(k.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),vt.setLineWidth(Ct*ze()),k.isLineSegments?he.setMode(P.LINES):k.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else k.isPoints?he.setMode(P.POINTS):k.isSprite&&he.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))he.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ct=k._multiDrawStarts,me=k._multiDrawCounts,Qt=k._multiDrawCount,Je=dt?w.get(dt).bytesPerElement:1,Gi=Mt.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<Qt;Qe++)Gi.setValue(P,"_gl_DrawID",Qe),he.render(Ct[Qe]/Je,me[Qe])}else if(k.isInstancedMesh)he.renderInstances(qt,_e,k.count);else if(V.isInstancedBufferGeometry){const Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,me=Math.min(V.instanceCount,Ct);he.renderInstances(qt,_e,me)}else he.render(qt,_e)};function ue(b,I,V){b.transparent===!0&&b.side===dn&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Sr(b,I,V),b.side=ci,b.needsUpdate=!0,Sr(b,I,V),b.side=dn):Sr(b,I,V)}this.compile=function(b,I,V=null){V===null&&(V=b),p=Et.get(V),p.init(I),E.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==V&&b.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const et=k.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){const xt=et[ut];ue(xt,V,k),G.add(xt)}else ue(et,V,k),G.add(et)}),p=E.pop(),G},this.compileAsync=function(b,I,V=null){const G=this.compile(b,I,V);return new Promise(k=>{function et(){if(G.forEach(function(ut){Mt.get(ut).currentProgram.isReady()&&G.delete(ut)}),G.size===0){k(b);return}setTimeout(et,10)}Ot.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let se=null;function zn(b){se&&se(b)}function wn(){hi.stop()}function ll(){hi.start()}const hi=new ku;hi.setAnimationLoop(zn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(b){se=b,it.setAnimationLoop(b),b===null?hi.stop():hi.start()},it.addEventListener("sessionstart",wn),it.addEventListener("sessionend",ll),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,I,D),p=Et.get(b,E.length),p.init(I),E.push(p),Q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),le.setFromProjectionMatrix(Q,Ln,I.reversedDepth),$=this.localClippingEnabled,ie=rt.init(this.clippingPlanes,$),m=Y.get(b,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){const et=M.xr.getDepthSensingMesh();et!==null&&Po(et,I,-1/0,M.sortObjects)}Po(b,I,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(F,q),jt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,jt&&St.addToRenderList(m,b),this.info.render.frame++,ie===!0&&rt.beginShadows();const V=p.state.shadowsArray;yt.render(V,b,I),ie===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(p.setupLights(),I.isArrayCamera){const et=I.cameras;if(k.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){const dt=et[ut];ul(G,k,b,dt)}jt&&St.render(b);for(let ut=0,xt=et.length;ut<xt;ut++){const dt=et[ut];hl(m,b,dt,dt.viewport)}}else k.length>0&&ul(G,k,b,I),jt&&St.render(b),hl(m,b,I);D!==null&&R===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(M,b,I),ht.resetDefaultState(),S=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],ie===!0&&rt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Po(b,I,V,G){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||le.intersectsSprite(b)){G&&kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);const ut=z.update(b),xt=b.material;xt.visible&&m.push(b,ut,xt,V,kt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||le.intersectsObject(b))){const ut=z.update(b),xt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),kt.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),kt.copy(ut.boundingSphere.center)),kt.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(xt)){const dt=ut.groups;for(let Pt=0,Ut=dt.length;Pt<Ut;Pt++){const Rt=dt[Pt],qt=xt[Rt.materialIndex];qt&&qt.visible&&m.push(b,ut,qt,V,kt.z,Rt)}}else xt.visible&&m.push(b,ut,xt,V,kt.z,null)}}const et=b.children;for(let ut=0,xt=et.length;ut<xt;ut++)Po(et[ut],I,V,G)}function hl(b,I,V,G){const k=b.opaque,et=b.transmissive,ut=b.transparent;p.setupLightsView(V),ie===!0&&rt.setGlobalState(M.clippingPlanes,V),G&&vt.viewport(C.copy(G)),k.length>0&&yr(k,I,V),et.length>0&&yr(et,I,V),ut.length>0&&yr(ut,I,V),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ul(b,I,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ni(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?pr:In,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const et=p.state.transmissionRenderTarget[G.id],ut=G.viewport||C;et.setSize(ut.z*M.transmissionResolutionScale,ut.w*M.transmissionResolutionScale);const xt=M.getRenderTarget(),dt=M.getActiveCubeFace(),Pt=M.getActiveMipmapLevel();M.setRenderTarget(et),M.getClearColor(O),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),jt&&St.render(V);const Ut=M.toneMapping;M.toneMapping=ai;const Rt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ie===!0&&rt.setGlobalState(M.clippingPlanes,G),yr(b,V,G),Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let oe=0,_e=I.length;oe<_e;oe++){const fe=I[oe],he=fe.object,Ct=fe.geometry,me=fe.material,Qt=fe.group;if(me.side===dn&&he.layers.test(G.layers)){const Je=me.side;me.side=je,me.needsUpdate=!0,fl(he,V,G,Ct,me,Qt),me.side=Je,me.needsUpdate=!0,qt=!0}}qt===!0&&(Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et))}M.setRenderTarget(xt,dt,Pt),M.setClearColor(O,W),Rt!==void 0&&(G.viewport=Rt),M.toneMapping=Ut}function yr(b,I,V){const G=I.isScene===!0?I.overrideMaterial:null;for(let k=0,et=b.length;k<et;k++){const ut=b[k],xt=ut.object,dt=ut.geometry,Pt=ut.group;let Ut=ut.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),xt.layers.test(V.layers)&&fl(xt,I,V,dt,Ut,Pt)}}function fl(b,I,V,G,k,et){b.onBeforeRender(M,I,V,G,k,et),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(M,I,V,G,b,et),k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,M.renderBufferDirect(V,I,G,k,b,et),k.side=ci,k.needsUpdate=!0,M.renderBufferDirect(V,I,G,k,b,et),k.side=dn):M.renderBufferDirect(V,I,G,k,b,et),b.onAfterRender(M,I,V,G,k,et)}function Sr(b,I,V){I.isScene!==!0&&(I=Tt);const G=Mt.get(b),k=p.state.lights,et=p.state.shadowsArray,ut=k.state.version,xt=Z.getParameters(b,k.state,et,I,V),dt=Z.getProgramCacheKey(xt);let Pt=G.programs;G.environment=b.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(b.isMeshStandardMaterial?ye:Pe).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",K),Pt=new Map,G.programs=Pt);let Ut=Pt.get(dt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ut)return pl(b,xt),Ut}else xt.uniforms=Z.getUniforms(b),b.onBeforeCompile(xt,M),Ut=Z.acquireProgram(xt,dt),Pt.set(dt,Ut),G.uniforms=xt.uniforms;const Rt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),pl(b,xt),G.needsLights=xf(b),G.lightsStateVersion=ut,G.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function dl(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=uo.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function pl(b,I){const V=Mt.get(b);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function mf(b,I,V,G,k){I.isScene!==!0&&(I=Tt),Vt.resetTextureUnits();const et=I.fog,ut=G.isMeshStandardMaterial?I.environment:null,xt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ys,dt=(G.isMeshStandardMaterial?ye:Pe).get(G.envMap||ut),Pt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!V.morphAttributes.position,qt=!!V.morphAttributes.normal,oe=!!V.morphAttributes.color;let _e=ai;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_e=M.toneMapping);const fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=fe!==void 0?fe.length:0,Ct=Mt.get(G),me=p.state.lights;if(ie===!0&&($===!0||b!==_)){const We=b===_&&G.id===S;rt.setState(G,b,We)}let Qt=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==me.state.version||Ct.outputColorSpace!==xt||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==dt||G.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Rt||Ct.morphNormals!==qt||Ct.morphColors!==oe||Ct.toneMapping!==_e||Ct.morphTargetsCount!==he)&&(Qt=!0):(Qt=!0,Ct.__version=G.version);let Je=Ct.currentProgram;Qt===!0&&(Je=Sr(G,I,k));let Gi=!1,Qe=!1,Ps=!1;const ge=Je.getUniforms(),cn=Ct.uniforms;if(vt.useProgram(Je.program)&&(Gi=!0,Qe=!0,Ps=!0),G.id!==S&&(S=G.id,Qe=!0),Gi||_!==b){vt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(P,"projectionMatrix",b.projectionMatrix),ge.setValue(P,"viewMatrix",b.matrixWorldInverse);const Ye=ge.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,gt.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Qe=!0,Ps=!0)}if(k.isSkinnedMesh){ge.setOptional(P,k,"bindMatrix"),ge.setOptional(P,k,"bindMatrixInverse");const We=k.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ge.setValue(P,"boneTexture",We.boneTexture,Vt))}k.isBatchedMesh&&(ge.setOptional(P,k,"batchingTexture"),ge.setValue(P,"batchingTexture",k._matricesTexture,Vt),ge.setOptional(P,k,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",k._indirectTexture,Vt),ge.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",k._colorsTexture,Vt));const ln=V.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&nt.update(k,V,Je),(Qe||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,ge.setValue(P,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=dt,cn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(cn.envMapIntensity.value=I.environmentIntensity),Qe&&(ge.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ct.needsLights&&gf(cn,Ps),et&&G.fog===!0&&J.refreshFogUniforms(cn,et),J.refreshMaterialUniforms(cn,G,H,j,p.state.transmissionRenderTarget[b.id]),uo.upload(P,dl(Ct),cn,Vt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(uo.upload(P,dl(Ct),cn,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(P,"center",k.center),ge.setValue(P,"modelViewMatrix",k.modelViewMatrix),ge.setValue(P,"normalMatrix",k.normalMatrix),ge.setValue(P,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const We=G.uniformsGroups;for(let Ye=0,Lo=We.length;Ye<Lo;Ye++){const ui=We[Ye];Bt.update(ui,Je),Bt.bind(ui,Je)}}return Je}function gf(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function xf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,I,V){const G=Mt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(b.texture).__webglTexture=I,Mt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){const V=Mt.get(b);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0};const _f=P.createFramebuffer();this.setRenderTarget=function(b,I=0,V=0){D=b,T=I,R=V;let G=!0,k=null,et=!1,ut=!1;if(b){const dt=Mt.get(b);if(dt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Vt.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Rt=b.depthTexture;if(dt.__boundDepthTexture!==Rt){if(Rt!==null&&Mt.has(Rt)&&(b.width!==Rt.image.width||b.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(b)}}const Pt=b.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);const Ut=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?k=Ut[I][V]:k=Ut[I],et=!0):b.samples>0&&Vt.useMultisampledRTT(b)===!1?k=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[V]:k=Ut,C.copy(b.viewport),N.copy(b.scissor),B=b.scissorTest}else C.copy(ot).multiplyScalar(H).floor(),N.copy(zt).multiplyScalar(H).floor(),B=ne;if(V!==0&&(k=_f),vt.bindFramebuffer(P.FRAMEBUFFER,k)&&G&&vt.drawBuffers(b,k),vt.viewport(C),vt.scissor(N),vt.setScissorTest(B),et){const dt=Mt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,V)}else if(ut){const dt=I;for(let Pt=0;Pt<b.textures.length;Pt++){const Ut=Mt.get(b.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,V,dt)}}else if(b!==null&&V!==0){const dt=Mt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(b,I,V,G,k,et,ut,xt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){vt.bindFramebuffer(P.FRAMEBUFFER,dt);try{const Pt=b.textures[xt],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-G&&V>=0&&V<=b.height-k&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(I,V,G,k,bt.convert(Ut),bt.convert(Rt),et))}finally{const Pt=D!==null?Mt.get(D).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,I,V,G,k,et,ut,xt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(I>=0&&I<=b.width-G&&V>=0&&V<=b.height-k){vt.bindFramebuffer(P.FRAMEBUFFER,dt);const Pt=b.textures[xt],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(I,V,G,k,bt.convert(Ut),bt.convert(Rt),0);const oe=D!==null?Mt.get(D).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,oe);const _e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await a0(P,_e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(qt),P.deleteSync(_e),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,V=0){const G=Math.pow(2,-V),k=Math.floor(b.image.width*G),et=Math.floor(b.image.height*G),ut=I!==null?I.x:0,xt=I!==null?I.y:0;Vt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,ut,xt,k,et),vt.unbindTexture()};const vf=P.createFramebuffer(),Mf=P.createFramebuffer();this.copyTextureToTexture=function(b,I,V=null,G=null,k=0,et=null){et===null&&(k!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=k,k=0):et=0);let ut,xt,dt,Pt,Ut,Rt,qt,oe,_e;const fe=b.isCompressedTexture?b.mipmaps[et]:b.image;if(V!==null)ut=V.max.x-V.min.x,xt=V.max.y-V.min.y,dt=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,Ut=V.min.y,Rt=V.isBox3?V.min.z:0;else{const ln=Math.pow(2,-k);ut=Math.floor(fe.width*ln),xt=Math.floor(fe.height*ln),b.isDataArrayTexture?dt=fe.depth:b.isData3DTexture?dt=Math.floor(fe.depth*ln):dt=1,Pt=0,Ut=0,Rt=0}G!==null?(qt=G.x,oe=G.y,_e=G.z):(qt=0,oe=0,_e=0);const he=bt.convert(I.format),Ct=bt.convert(I.type);let me;I.isData3DTexture?(Vt.setTexture3D(I,0),me=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Vt.setTexture2DArray(I,0),me=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(I,0),me=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);const Qt=P.getParameter(P.UNPACK_ROW_LENGTH),Je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gi=P.getParameter(P.UNPACK_SKIP_PIXELS),Qe=P.getParameter(P.UNPACK_SKIP_ROWS),Ps=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);const ge=b.isDataArrayTexture||b.isData3DTexture,cn=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){const ln=Mt.get(b),We=Mt.get(I),Ye=Mt.get(ln.__renderTarget),Lo=Mt.get(We.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let ui=0;ui<dt;ui++)ge&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,k,Rt+ui),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,et,_e+ui)),P.blitFramebuffer(Pt,Ut,ut,xt,qt,oe,ut,xt,P.DEPTH_BUFFER_BIT,P.NEAREST);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Mt.has(b)){const ln=Mt.get(b),We=Mt.get(I);vt.bindFramebuffer(P.READ_FRAMEBUFFER,vf),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mf);for(let Ye=0;Ye<dt;Ye++)ge?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,k,Rt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,k),cn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,et,_e+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,et),k!==0?P.blitFramebuffer(Pt,Ut,ut,xt,qt,oe,ut,xt,P.COLOR_BUFFER_BIT,P.NEAREST):cn?P.copyTexSubImage3D(me,et,qt,oe,_e+Ye,Pt,Ut,ut,xt):P.copyTexSubImage2D(me,et,qt,oe,Pt,Ut,ut,xt);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else cn?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(me,et,qt,oe,_e,ut,xt,dt,he,Ct,fe.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(me,et,qt,oe,_e,ut,xt,dt,he,fe.data):P.texSubImage3D(me,et,qt,oe,_e,ut,xt,dt,he,Ct,fe):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,qt,oe,ut,xt,he,Ct,fe.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,qt,oe,fe.width,fe.height,he,fe.data):P.texSubImage2D(P.TEXTURE_2D,et,qt,oe,ut,xt,he,Ct,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ps),et===0&&I.generateMipmaps&&P.generateMipmap(me),vt.unbindTexture()},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&Vt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Vt.setTextureCube(b,0):b.isData3DTexture?Vt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Vt.setTexture2DArray(b,0):Vt.setTexture2D(b,0),vt.unbindTexture()},this.resetState=function(){T=0,R=0,D=null,vt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const Fs=new L;function un(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fs.copy(t),Fs[n]=0,Fs.normalize();const l=.5*o/(o+a),h=1-Fs.angleTo(i)/c;return Math.sign(Fs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class nl extends Vi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=un(x,l,"z","y",r,n),d[y+1]=1-un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-un(x,l,"z","y",r,n),d[y+1]=1-un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-un(x,l,"x","z",r,t),d[y+1]=un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-un(x,l,"x","z",r,t),d[y+1]=1-un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-un(x,l,"x","y",r,t),d[y+1]=1-un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=un(x,l,"x","y",r,t),d[y+1]=1-un(x,l,"y","x",r,e);break}}static fromJSON(t){return new nl(t.width,t.height,t.depth,t.segments,t.radius)}}function Hu(i=!1){const t=document.createElement("canvas");t.width=t.height=i?768:384;const e=t.getContext("2d"),n=an(i?2478:1823),s=t.width;e.fillStyle="#808080",e.fillRect(0,0,s,s);function r(a,c,l,h,u,f,d){const g=[[-.5,.22],[-.47,-.14],[-.48,-.33],[-.34,-.29],[-.3,-.48],[.14,-.41],[.48,-.19],[.36,-.04],[.54,.09],[.29,.31],[.07,.27],[-.19,.5],[-.44,.43],[-.38,.27]];e.fillStyle=f?"#fafafa":"#080808",e.globalAlpha=d;for(let x=a<l?-1:0;x<=(a+l>s?1:0);x++)for(let m=c<l?-1:0;m<=(c+l>s?1:0);m++){e.save(),e.translate(a-x*s,c-m*s),e.rotate(u),e.scale(l,h),e.beginPath();for(const[p,y]of g)e.lineTo(p,y);e.closePath(),e.fill(),e.globalAlpha=d*.47,e.fillRect(-.29,-.51,.62,.047),e.fillRect(-.48,.39,.65,.057),e.restore()}}for(let a=0;a<(i?920:460);a++){const c=s*(a<80?.13+.31*n():.022+.15*n()),l=n()*s,h=n()*s,u=i?-.26+.27*Math.sin(9*h/s)+n()*.15:-.12+.47*Math.sin(8*h/s)+.21*n();r(l,h,c,c*(.064+n()*(a<80?.6:.217)),u,n()>.47,.065+n()*.255)}for(let a=0;a<(i?4900:730);a++){const c=1+s*(i?.008:.029)*n();r(s*n(),s*n(),c,.7+n()*.8,i?-.36:-.05,n()>.45,.09+n()*.28)}const o=new Xc(t);return o.wrapS=o.wrapT=tr,o.anisotropy=2,o}const a_=Hu();function il(i,t=!1){const e=new Iu({flatShading:!0,vertexColors:t,map:a_});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      float pigment=texture2D(map,vMapUv).r-.502;
      diffuseColor.rgb*=1.0+vec3(1.0,.94,.79)*pigment*${i.toFixed(3)};
    `)},e.customProgramCacheKey=()=>"gouache-"+i,e}function Rh(i,t=!1){const e=[],n=[],s=[],r=[],o=[[-1,0,.5],[-.89,.56,.85],[-.62,.868,1.02],[-.3,.985,1.17],[-.047,1,1.09],[0,t?.929:1,t?.3:1.09],[.047,1,1.03],[.3,.988,1.05],[.62,.855,1.24],[.89,.56,1.04],[1,0,.61],[.73,-.44,.49],[0,-.59,.46],[-.73,-.44,.46]],a=o.length;for(let h=0;h<i.length;h++){const[u,f,d,g,x]=i[h];for(let m=0;m<a;m++){const[p,y,E]=o[m],M=e.length/3;e.push(p*f,g+y*d,u),n.push(.5+u*.48,y<0?.96:.5+.486*p);const A=E*x;if(s.push(A*1.023,A,A*.978),h){const T=(m+1)%a+h*a;r.push(M-a,M,T,T,T-a,M-a)}}}const c=(i.length-1)*a;for(let h=1;h<a-1;h++)r.push(0,h,h+1,c,c+h+1,c+h);const l=new Ne;return l.setAttribute("position",new Xt(e,3)),l.setAttribute("color",new Xt(s,3)),l.setAttribute("uv",new Xt(n,2)),l.setIndex(r),l}function c_(){const i=[[0,.236,.013,.57],[.114,.26,.004,.7],[.174,.307,-.016,.75],[.199,.361,-.009,.84],[.21,.399,.005,1.02],[.172,.42,.004,.8],[.18,.46,.025,1.28],[.132,.452,.012,.83],[.121,.499,.044,1.34],[.077,.48,.02,.79],[.055,.557,.093,1.66],[0,.497,.022,.72]],t=[...i,...i.slice(1,-1).reverse().map(([h,...u])=>[-h,...u])],e=t.length,n=[],s=[],r=[],o=[];function a(h,u,f,d){n.push(h,u,f),s.push(.5+h*2.1,(f-.2)*2.5),r.push(d*.98,d,d*1.047)}a(0,.107,.344,1.12);for(const[h,u,f,d]of[[.48,.087,0,1.32],[.74,.048,.06,1.04],[.92,.019,.54,1.15],[1,0,1,1.44],[.94,-.026,.86,.45]]){const g=n.length/3;for(const[x,[m,p,y,E]]of t.entries()){const M=x*Math.PI*2/e,A=h<.75?0:h<.93?.64:1,T=.214*Math.sin(M),R=.373-.139*Math.cos(M);a((T+(m-T)*A)*h,u+y*f+Math.cos(M)*.023*(1-A),.344+(R+(p-R)*A-.344)*h,d*(1+(E-1)*A));const D=g+x,S=g+(x+1)%e;g===1?o.push(0,S,D):o.push(D-e,S-e,S,D-e,S,D)}}const c=n.length/3;a(0,-.055,.33,.38);for(let h=0;h<e;h++)o.push(c,c-e+h,c-e+(h+1)%e);const l=new Ne;return l.setAttribute("position",new Xt(n,3)),l.setAttribute("color",new Xt(r,3)),l.setAttribute("uv",new Xt(s,2)),l.setIndex(o),l}function Ch(i,t){const e=new ps(i,t,1,6),n=[],s=e.attributes.position;for(let r=0;r<s.count;r++){const o=.78+.38*(s.getY(r)+.5)+.18*s.getX(r);n.push(o,o*.986,o*.946)}return e.setAttribute("color",new Xt(n,3)),e}const At=Math.PI;function Ph(i,t,e){const n=new wo(1,e),s=n.attributes.position,r=[],o=an(i);for(let a=0;a<s.count;a+=3){const c=(e?.81:.84)+(e?.3:.25)*o(),l=(o()-.5)*.135;for(let h=a;h<a+3;h++){const u=new L().fromBufferAttribute(s,h),f=1+t*Math.cos(u.z*11-u.y*7)*Math.sin(u.x*9+u.z*7);s.setXYZ(h,u.x*f,u.y*f,u.z*f);const d=c*(1+.053*u.y+.093*u.x-.018*u.z);r.push(d*(1+l*.59),d,d*(1-l))}}return n.setAttribute("color",new Xt(r,3)),n.computeVertexNormals(),n}function Os(i,t=8){const e=[],n=[];for(const[c,l,h,u]of i){const f=e.length/3;for(let d=0;d<t;d++){const g=(d+.5)*At*2/t;if(e.push(l*Math.cos(g),u+h*Math.sin(g),c),f){const x=f+d,m=f+(d+1)%t;n.push(x-t,m-t,m,x-t,m,x)}}}const s=e.length/3-t;for(let c=1;c<t-1;c++)n.push(0,c+1,c,s,s+c,s+c+1);const r=new Ne;r.setAttribute("position",new Xt(e,3));const o=[];for(let c=0;c<e.length/3;c++)o.push(.5+e[c*3+2]*.48,c%t/t);r.setAttribute("uv",new Xt(o,2)),r.setIndex(n);const a=r.toNonIndexed();return a.computeVertexNormals(),a}function l_(){const i=new Cu;for(let t=0;t<16;t++){const e=At*t/8,n=t%2?.294:[1,.71,.9,.76,1,.72,.97,.64][t/2];t===0?i.moveTo(n,0):i.lineTo(n*Math.cos(e),n*Math.sin(e))}return i.closePath(),new Kc(i)}const Vu={glint:l_(),tegmen:Rh([[-1,.35,.37,-.14,.56],[-.89,.53,.7,-.044,.81],[-.58,.832,.933,.03,.95],[-.13,.979,1,.02,1.07],[.52,1,.972,0,1],[.89,.894,.856,-.01,.92],[1,.83,.78,-.031,.56]],!0),mantle:Rh([[-1,.842,.853,0,.74],[-.632,1,.998,.023,1.13],[.087,.984,.971,0,1],[.779,.77,.85,-.086,.83],[1,.63,.61,-.143,.65]]),shovel:c_(),femur:Ch(.684,1),shin:Ch(1,.512),ball:Ph(731,.047,2),rock:Ph(989,.212,0),gem:new Yc(1),shell:Os([[-1,.74,.75,.03],[-.67,.98,.97,.043],[.31,1,1,0],[.78,.86,.82,-.036],[1,.55,.52,-.086]],10),neck:Os([[-1,.69,.56,-.1],[-.58,.9,.84,-.01],[.34,1,1,.01],[1,.94,.85,0]],9),horn:Os([[-1,.024,.024,1.41],[-.95,.134,.11,.92],[-.87,.214,.206,.48],[-.7,.267,.266,.06],[-.46,.344,.286,-.216],[0,.44,.36,-.32],[.52,.51,.46,-.16],[1,.56,.57,.03]],7),pine:Os([[-1,.006,.006,0],[-.65,.34,.34,0],[.54,1,1,0],[1,.746,.746,0]],6),leaf:new jc(1),round:new Jc(1,8,5),bead:new wo(1),block:new Vi,soft:new nl(1,1,1,1,.121),rod:new ps(1,1,1,7),cone:new ps(.012,1,1,6),hoop:new Qc(.913,.087,5,12),hive:new ps(.896,1,1,13),straw:Os([[-1,.5,.77,0],[-.53,1,1,.32],[.78,.85,.87,.09],[1,.75,.73,-.18]],5),danger:new js(1,32).rotateX(-At/2),path:new zi(2,1).rotateX(-At/2),fan:new js(1,32,-At/2-55*At/180,110*At/180).rotateX(-At/2),slash:new js(1,18,-At/2-35*At/180,70*At/180).rotateX(-At/2),gleam:new $c(.956,1,36).rotateX(-At/2),shade:new zi(2,2).rotateX(-At/2)},h_=il(.59),Lh=il(.82,!0),Bs=il(.91,!0),vo=document.createElement("canvas");vo.width=vo.height=64;const sl=vo.getContext("2d"),Ao=sl.createRadialGradient(32,32,0,32,32,32);Ao.addColorStop(0,"rgba(53,30,18,.58)");Ao.addColorStop(.6,"rgba(53,35,18,.22)");Ao.addColorStop(1,"rgba(40,39,21,0)");sl.fillStyle=Ao;sl.fillRect(0,0,64,64);const u_=new Hi({map:new Xc(vo),transparent:!0,depthWrite:!1}),$r=new Hi({transparent:!0,opacity:.46,depthWrite:!1,side:dn}),f_=new Hi({transparent:!0,opacity:.79,depthWrite:!1}),d_={shade:u_,glint:new Hi({side:dn}),tegmen:Bs,mantle:Bs,shovel:Bs,femur:Bs,shin:Bs,ball:Lh,rock:Lh,danger:$r,path:$r,fan:$r,slash:$r,gleam:f_},Dh=new bn,Kr=new L,Jr=new L,Qr=new Ke,Uh=new Kt,Ih=new L(0,1,0),os=new L,to=new ce;class p_{group=new Gs;batches=new Map;stack=[new ce];level=0;reset(){this.level=0;for(const t of this.batches.values())t.count=0}flush(){for(const t of this.batches.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}push(t=0,e=0,n=0,s=0,r=1,o=0,a=0,c){const l=this.stack[this.level++];(this.stack[this.level]??=new ce).compose(Kr.set(t,e,n),c??Qr.setFromEuler(Dh.set(o,s,a,"YXZ")),Jr.setScalar(r)).premultiply(l)}pop(){this.level--}draw(t,e){let n=this.batches.get(t);if(!n||n.count===n.instanceMatrix.count){const s=n?n.count*2:128,r=new N0(Vu[t],d_[t]??h_,s);r.count=n?.count??0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=t!=="glint"&&!r.material.transparent,n&&(r.instanceMatrix.array.set(n.instanceMatrix.array),r.setColorAt(0,Uh),r.instanceColor.array.set(n.instanceColor.array),this.group.remove(n),n.dispose()),this.batches.set(t,r),this.group.add(r),n=r}n.setMatrixAt(n.count,to.premultiply(this.stack[this.level])),n.setColorAt(n.count++,Uh.setHex(e))}part(t,e,n,s,r,o,a=o,c=o,l=0,h=0,u=0){to.compose(Kr.set(n,s,r),Qr.setFromEuler(Dh.set(l,h,u,"YXZ")),Jr.set(o,a,c)),this.draw(t,e)}orb(t,e,n,s,r,o=r,a=r,c=0,l=0,h=0){this.part("round",t,e,n,s,r,o,a,c,l,h)}board(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}line(t,e,n,s,r,o,a,c,l=!1){os.set(r-e,o-n,a-s);const h=os.length();to.compose(Kr.set((r+e)*.5,(o+n)*.5,(a+s)*.5),Qr.setFromUnitVectors(Ih,os.normalize()),Jr.set(c,h||.001,c)),this.draw(l?"cone":"rod",t)}bone(t,e,n,s,r,o=1){os.subVectors(s,n);const a=os.length();to.compose(Kr.lerpVectors(n,s,.5),Qr.setFromUnitVectors(Ih,os.normalize()),Jr.set(r,a+.015,r*o)),this.draw(t,e)}shadow(t,e,n,s=n){this.part("shade",16777215,t,.009,e,n,1,s)}}const Nh=Vu.ball.getAttribute("position"),eo=Array.from({length:Nh.count},(i,t)=>new L().fromBufferAttribute(Nh,t)),kh=new mu,zh=new L;function Ro(i){kh.direction.copy(i);for(let t=0;t<eo.length;t+=3)if(kh.intersectTriangle(eo[t],eo[t+1],eo[t+2],!1,zh))return zh.length();return 1}const He=.78,lr=.61,m_=2*Math.PI,Gu=.735;function Es(i){const t=Math.max(0,i-Gu*He);return Math.sqrt(i*i-t*t)+He*.572}function g_(i,t,e,n,s=i){const r=i/He,o=(t/(He*lr)+(e===1?.5:0)+.082)%1,a=.57,c=Math.max(0,(o-a)/(1-a)),l=o<a?o/a:1-c*c*(3-2*c)+(1-a)/a*c*(1-c)*(1-2*c),h=Math.sin(c*Math.PI)**2*n,u=Math.min(.28,.51*r),d=Math.asin((Math.min(Gu,r*.955)-r)/Math.sqrt(r*r-u*u))+(l-.5)*lr*a/r*n+e*(1-n)*.095,g=Math.sqrt(r*r-u*u);return{x:e*(u+.115*h),y:s/He+g*Math.sin(d),z:-Es(i)/He+g*Math.cos(d)+.145*h,planted:c===0||n===0}}function x_(i,t,e,n){const s=(i/(He*lr)+(t===1?.5:0)+(e?.5:0)+.08)%1,r=.62,o=Math.max(0,(s-r)/(1-r)),a=Math.sin(Math.PI*o)**2*n,c=(s-r/2-o*o*(3-2*o))*lr;return{x:t*((e?.358:.435)+a*.038),y:.019+a*(e?.109:.078),z:(e?.445:.035)+c*n+t*.039*(1-n),planted:o===0||n===0}}const Wu=i=>m_*i/(He*lr),Mo=[-1,1],ve=new L,Se=new L,Ue=new L,ws=new L,Yn=new L,as=new L,no=new L,An=new L,__=new L,v_=new L(0,1,0),Xu=new Ke,Li=3155236,ma=8021075,M_=12204325;function Yu(i,t,e,n,s){as.subVectors(Se,ws);const r=Math.max(.001,as.length());as.multiplyScalar(1/r);const o=(r*r+i*i-t*t)/(2*r);no.set(e,n,s),no.addScaledVector(as,-no.dot(as)).normalize(),ve.copy(ws).addScaledVector(as,o).addScaledVector(no,Math.sqrt(Math.max(1e-4,i*i-o*o)))}function y_(i,t,e,n,s,r,o,a,c){const l=n/He,h=g_(n,e.dist,t,o,s),u=s/He,f=-Es(n)/He;An.set(h.x,h.y-u,h.z-f);const d=An.length();An.normalize();const g=Ro(__.copy(An).applyAxisAngle(v_,-r).applyQuaternion(Xu));if(Se.copy(An).multiplyScalar(d+(g-1)*l+.014),Se.y+=u,Se.z+=f,e.flight){const m=e.flight,p=Math.max(0,1-m.age/13),y=Wu(m.chase)*t;Se.set(t*(.32-.053*p),.026+p*.58+Math.max(0,Math.sin(y))*.098,-.481-.274*p+.123*Math.cos(y)),An.set(0,1-p,p).normalize()}ws.set(.157*t,.337+a,-.173),Yu(.344,.451,t,.53,-.46),i.bone("femur",c,ws,ve,.054,.91),i.part("gem",Li,ve.x,ve.y,ve.z,.039,.042,.04),Yn.lerpVectors(ve,Se,.79),i.bone("shin",c,ve,Yn,.039,.9),i.bone("femur",Li,Yn,Se,.026),Ue.lerpVectors(ve,Yn,.42),i.line(ma,ve.x+t*.019,ve.y+.012,ve.z,Ue.x+.025*t,Ue.y+.017,Ue.z,.01,!0),Ue.lerpVectors(ve,Yn,.84),i.line(c,Ue.x,Ue.y,Ue.z,Ue.x+t*.053,Ue.y+.061,Ue.z-.057,.022,!0),i.part("leaf",ma,ve.x+.018*t,ve.y+.018,ve.z,.022,.017,.027);const x=-Math.atan2(An.y,An.z);i.push(Se.x,Se.y,Se.z,Math.atan2(An.x,An.z),1,x),i.part("gem",Li,0,0,.005,.042,.073,.027),i.line(c,0,.033,.023,.021*t,.098,-.017,.021,!0),i.line(ma,-.01*t,.031,.018,-.02*t,.079,-.014,.012,!0),i.pop()}function Fh(i,t,e,n,s,r,o){const a=x_(n.flight?.chase??n.dist,t,e,s);if(ws.set(.156*t,(e?.19:.246)+r,e?.207:-.016),Se.set(a.x,a.y,a.z),Yu(e?.224:.221,e?.29:.307,t,.81,e?-.14:-1),i.bone("femur",o,ws,ve,e?.05:.041),i.part("gem",o,ve.x,ve.y,ve.z,.035,.038,.037),Yn.lerpVectors(ve,Se,e?.86:.76),i.bone("shin",e?o:Li,ve,Yn,e?.058:.041,.66),i.bone("femur",Li,Yn,Se,e?.039:.026),e)for(let c=0;c<3;c++)Ue.lerpVectors(ve,Yn,.53+c*.19),i.line(o,Ue.x,Ue.y,Ue.z,Ue.x+.094*t,Ue.y-.029,Ue.z+.037,.026,!0);i.line(Li,Se.x,Se.y,Se.z,Se.x+t*.048,Se.y-.007,Se.z+(e?.103:.071),e?.023:.018,!0),a.planted||i.shadow(Se.x,Se.z,.064,.079)}function S_(i,t,e,n){i.push(0,.035,.098,0,1,-.073),i.part("neck",8463384,0,0,0,.284,.218,.056),i.part("neck",M_,0,.012,.011,.291,.24,.055),i.part("neck",15296316,0,.029,.05,.286,.229,.013,-.042),i.part("rock",14042151,-.202,.151,-.026,.084,.081,.082,.32,-.41);for(const s of Mo){const r=s===1?.895:.736,o=c=>{const l=t*(5+e*3)-c*5+s*.9,h=(n?.068:.124)*c;return[-.204-(n?.29:.49)*c+s*h+.083*Math.sin(l+.6)*c-.087*Math.sin(c*5),.16+Math.sin(l+.46)*c*.127+(n?.239:.195)*c+.025*Math.sin(c*5),-.016+c*(r+(n?.158:0))+.041*c*Math.cos(l)+s*.059*c]};let a=o(0);for(let c=1;c<=7;c++){const l=c/7,h=o(l),u=h[0]-a[0],f=h[1]-a[1],d=h[2]-a[2],g=Math.hypot(u,f,d);i.box(c===1?9511960:s===1?13056547:14897197,(a[0]+h[0])*.5,(a[1]+h[1])*.5,(a[2]+h[2])*.5,.103-.044*l,.015,g+.024,-Math.asin(f/g),Math.atan2(u,d),s*.38+Math.sin(2*t-4*l)*.38),a=h}}i.pop()}function b_(i,t,e,n){i.part("shovel",e,0,0,0,1);for(const s of Mo){i.part("gem",1251098,s*.165,.048,.345,.031,.021,.054,.37,.42*s,-s*.71),i.part("leaf",11639671,s*.18,.062,.345,.008,.005,.024,.37,.42*s,-s*.71);const o=.235+Math.sin(t*4+s)*.022,a=.168+Math.cos(t*3.5+s)*.014;i.line(Li,s*.169,0,.384,s*.224,.059,.497,.015),i.line(e,s*.224,.059,.497,s*o,a,.664,.012),i.push(s*o,a,.664,s*.33,1,-.59);for(let c=-1;c<=1;c++)i.part("leaf",c===0?n:e,c*.014,0,.023,.015,.016,.053-Math.abs(c)*.009,0,c*.39);i.pop()}}function E_(i,t,e,n,s,r,o){const a=r?.837:t.angle,c=t.flight?Math.min(1,t.flight.chase*2):Zt(Math.min(t.speed,60*Math.hypot(t.x-t.before.x,t.z-t.before.z))/.47,0,1),l=Wu(t.flight?.chase??t.dist),h=t.boost>0,[u,f]=o,d=.008*Math.sin(3.7*e)+.018*Math.cos(l*2)*c-(h?.037:0)-Math.min(1,t.wind/57)*.035;Xu.fromArray(t.rot).invert(),i.push(t.flight?t.flight.home.x-t.x:0,0,t.flight?t.flight.home.z-t.z:0,-a),i.push(0,0,Es(n),0,He),i.shadow(0,.078,.43,.57);for(const g of Mo)y_(i,g,t,n,s,a,c,d,u),Fh(i,g,!1,t,c,d,u),Fh(i,g,!0,t,c,d,u);i.push(0,.259+d,.006,0,1,.307+.029*Math.sin(l*2)*c,.043*Math.sin(l)*c),i.part("shell",2169111,0,-.06,-.002,.255,.139,.352),i.part("tegmen",f,0,.025,-.158,.288,.215,.253);for(const g of Mo){for(const[x,m,p]of[[.082,.224,-.177],[.166,.194,-.15],[.23,.152,-.146]])i.part("leaf",u,x*g,m,p,.006,.005,.124,-.011,0,-g*.34);i.part("leaf",7957339,.159*g,.202,-.08,.012,.008,.07,-.026,0,-g*.45)}i.part("mantle",f,0,.016,.19,.277,.201,.135),b_(i,e,u,f),S_(i,e,c,h),i.pop(),i.pop(),i.pop()}const Xn=3221023,ni=16773840,io=16775391,yo=11418924,ls=15582584,Be=[-1,1],Sc={charcoal:[3353642,5326916],umber:[5777440,9914418],silver:[3948868,8883335],amber:[7227426,13273921]};function Co(i,t){if(t==="apple")i.part("gem",11154978,0,.123,0,.137,.145,.125,.27,.4),i.line(Xn,0,.196,0,.035,.298,0,.012),i.part("leaf",5791786,-.049,.237,0,.093,.028,.053,0,.3,-.54);else if(t==="carrot"){i.line(14120488,.135,.077,0,-.21,.015,0,.082,!0);for(let e=-1;e<=1;e++)i.part("leaf",e?5465127:7897653,.205,.123,.049*e,.12,.035,.034,0,-e*.52,.39)}else if(t==="pellet"){for(const e of Be)i.part("rock",7620396,.077*e,.064,.048,.09,.082,.088,.6,e);i.part("rock",8606262,0,.093,-.062,.104,.102,.096,-.1,.49)}else{const e=t==="pat";i.part("gem",6371103,0,.073,0,e?.309:.195,.113,e?.264:.185,.18,.438),i.part("rock",8999987,0,.143,0,e?.237:.179,.145,e?.217:.172,-.3,.184);for(let n=0;n<3;n++)i.box(ls,.081*Math.sin(n*2),.255,.058*Math.cos(n*2),.019,.018,.115,n*.36,n*1.45)}}function Nn(i,t,e,n=0,s=!1,r=!1){const o=Math.sin(e*13)*n;if(t==="hen"||t==="gold"){const c=t==="gold"?16165148:ni;for(const l of Be){const h=l*o*.093,u=Math.max(0,l*o)*.085;i.line(12879424,l*.078,.034+u,h,l*.071,.199,0,.019),i.line(15316062,l*.078,.024+u,h-.027,l*.08,.022+u,h+.091,.016)}i.push(0,.264+Math.abs(o)*.043,0,0,1,.025*Math.sin(4*e)),i.part("gem",c,0,0,0,.199,.19,.282,-.21);for(const l of Be){const h=r?.97+Math.sin(e*22)*.59:0;i.part("rock",t==="gold"?16764484:16115654,l*(.151+h*.084),.023+h*.108,-.049,.085,.131,.197,.28+h*.32,0,-l*h);for(let u=0;u<3;u++)i.part("leaf",u%2?io:c,l*(.03+u*.024),.16-u*.049,-.289,.054,.077,.237,.71-.17*u,-l*.18)}i.push(0,.103,.207,0,1,s?.7:Math.sin(e*3)*.047),i.part("cone",io,0,.042,.014,.148,.396,.145,.32),i.part("gem",c,0,.201,.069,.099,.121,.111),i.line(15312450,0,.192,.147,0,.183,.266,.045,!0);for(const l of Be)i.part("bead",Xn,.073*l,.219,.123,.018);for(let l=0;l<3;l++)i.part("rock",yo,0,.293,.117-l*.06,.042,.064+l*.009,.044);i.part("rock",yo,0,.129,.137,.032,.054,.04),i.pop(),i.pop();return}const a=t==="cow";i.push(0,0,0,0,a?1.12:.79);for(const c of Be)for(const l of Be){const h=l*.308+o*c*l*.087;i.box(a?ni:Xn,c*.173,.19,h,.081,.341,.091,o*c*l*.34),i.box(Xn,c*.173,.05,h,.087,.095,.096)}if(i.push(0,.464+Math.abs(o)*.036,0),a)i.part("soft",ni,0,0,-.037,.657,.528,1.048);else{i.part("shell",16049867,0,0,-.041,.382,.306,.56,-.04),i.part("neck",16773071,0,-.013,.349,.329,.291,.184);for(const c of Be)i.part("leaf",3680544,c*.177,.136,.522,.154,.061,.079,0,-c*.11,c*.21)}if(a){for(const c of Be)i.part("gem",4010795,.229*c,.138,-.179,.14,.158,.227,0,0,c*.57),i.part("gem",3484966,.306*c,-.026,.151,.058,.152,.149);i.line(Xn,0,.13,-.534,-.099,-.225,-.718,.014),i.part("rock",Xn,-.112,-.243,-.72,.048,.084,.042),i.part("soft",7881512,0,.013,.433,.503,.46,.117),i.part("cone",ls,0,-.231,.51,.097,.166,.085)}else i.part("rock",io,0,.045,-.567,.076,.103,.077);i.push(0,.071,.506,Math.sin(e*2)*.12,1,s?.64:.11),i.part("soft",a?4798508:3024931,0,.015,0,.366,.369,.346);for(const c of Be)i.part("leaf",Xn,c*.222,.131,-.048,.136,.062,.067,0,.22,-c*.26),a&&i.line(ni,.113*c,.153,0,.244*c,.303,-.055,.061,!0),i.part("bead",a?io:13085568,.142*c,.052,.172,.023);if(a){i.part("soft",14391161,0,-.084,.159,.423,.196,.221);for(const c of Be)i.part("rock",8930867,.102*c,-.059,.266,.028)}i.pop(),i.pop(),i.pop()}function w_(i){const t=[.337,.343,.325,.286,.233,.157];for(let e=0;e<t.length;e++){const n=t[e],s=.018+e*.095;i.part("hive",11104565,0,s-.014,0,n*.99,.092,n*.99),i.part("hive",[14195010,14919250,15182934,15578721,15842662,16764794][e],0,s+.003,0,n,.082,n),i.part("hive",e<3?15711083:16767111,0,s+.039,0,n*.937,.016,n*.937)}i.part("gem",16107637,0,.535,0,.148,.044,.148),i.push(0,0,0,.2),i.box(7619358,0,.056,.331,.139,.131,.04),i.part("rod",7619358,0,.118,.331,.069,.041,.07,At/2),i.box(3350806,0,.053,.35,.104,.125,.027),i.part("rod",3350806,0,.112,.351,.053,.027,.054,At/2),i.box(16237671,0,-.001,.352,.159,.026,.083),i.pop()}const Oh=an(292),so=Array.from({length:24},(i,t)=>{const e=new L().setFromSphericalCoords(1,Math.acos(1-2*(t+.5)/24),2.39996*t+.27);return{n:e,q:new Ke().setFromUnitVectors(new L(0,1,0),e),d:Ro(e),roll:Oh()*At,h:.09+.109*Oh()}});function T_(i,t,e){const n=e.forms;if(i.part("ball",e.frenzy?12747312:n.iron?6707280:n.blast?10043938:n.gas?7431727:n.spark?5653581:8673336,0,0,0,t),n.thorns||n.spark||n.magnet||n.iron||n.blast)for(let s=0;s<so.length;s++){const{n:r,q:o,d:a}=so[s];i.push(r.x*t*a,r.y*t*a,r.z*t*a,0,1,0,0,o),n.thorns&&i.part("cone",s%2?5781283:13876869,0,.081,0,.074,.285+.089*n.thorns,.074),n.spark&&s%3===0&&i.part("leaf",16767857,0,.063,0,.084,.194,.071,.13),n.iron&&s%2===1&&i.part("rock",10064251,0,0,0,.17,.13,.19),n.blast&&s%2===0&&i.part("gem",16747825,0,.021,0,.113,.064,.083),n.magnet&&s%4===1&&i.part("hoop",10561569,0,.046,0,.132,.14,.14),i.pop()}for(let s=0;s<Math.min(so.length,4+Math.floor(20*t*t));s++){const{n:r,d:o,q:a,roll:c,h:l}=so[s];i.push(r.x*o*t,r.y*o*t,r.z*o*t,0,.97,0,0,a),i.push(0,0,0,c),s%6===0?(i.part("rock",6175014,0,-.025,.012,.142,.079,.162,.36),i.part("rock",s%12===0?10061685:11508359,0,.022,0,.121,.103,.135,.37,0,.29)):s%5===2?i.part("rock",7488811,0,-.038,0,.157,.083,.088,.36):(i.part("straw",5847846,.007,.006,-.005,.027,.014,l),i.part("straw",s%2?15909497:14131286,0,.019,0,.023,.013,l),s%4===1&&i.part("straw",13208903,.037,.009,.067,.009,.011,.066,0,.148)),i.pop(),i.pop()}}function qu(i,t,e,n,s){const r=e[0],o=e[1],a=A_(r,o),l=.219+(.012*Math.sin(t*4)+.018*s*Math.cos(2*n));i.shadow(0,.03,.341,.54);for(const h of Be)for(let u=-1;u<=1;u++){const f=(u?1:-1)*h,d=Math.sin(n)*f*s,g=Math.max(0,Math.cos(n)*f)*s,x=u*.236+.02,m=x+.123*d+.14*u,p=x+.068*d+.063*u;i.line(r,.135*h,l-.023,x,.284*h,.162+g*.047,p,.027),i.line(2497559,.284*h,.162+g*.047,p,.347*h,.037+g*.109,m,.021),i.line(r,.347*h,.037+g*.109,m,.397*h,.01+g*.1,m+u*.041,.017,!0)}i.push(0,l,.029,0,1,-.056,.022*Math.sin(n)*s),i.part("shell",o,0,.031,.133,.232,.186,.317),i.part("shell",r,0,-.04,.103,.226,.149,.305),i.box(2169111,0,.214,.079,.012,.01,.281),i.box(2169111,0,.195,.298,.012,.009,.174,.223),i.box(2169111,0,.15,.406,.012,.01,.117,.7),i.part("neck",a,0,.018,-.175,.233,.195,.119),i.part("neck",r,0,-.024,-.318,.184,.144,.098),i.part("horn",r,0,-.055,-.571,.193,.258,.263),i.part("horn",o,0,.109,-.419,.151,.114,.189,0,0,At),i.part("cone",r,0,.016,-.559,.043,.146,.041,-.312),i.pop()}function A_(i,t){return(i&16711422)+(t&16711422)>>1}function bc(i,t,e,n=!1){if(t==="box"){i.box(10049844,0,.225,0,.74,.45,.57);for(const o of Be)i.box(15184736,.239*o,.25,0,.066,.52,.596);i.box(5324852,0,.216,.305,.15,.171,.044),i.part("gem",ls,0,.225,.34,.047);return}if(t==="hen"){i.push(0,0,0,1.3),Nn(i,"hen",e,0,!1,n),i.pop();return}if(t==="barrel"||t==="bombEgg"){i.part("rod",10831145,0,.277,0,.282,.545,.28);for(let o=0;o<7;o++)i.push(0,0,0,o*2*At/7),i.box(8533022,.004,.276,.255,.021,.461,.022),i.box(13920057,.021,.211,.255,.009,.18,.019),i.pop();for(const o of[.046,.286,.528])i.part("rod",5324852,0,o,0,.304,.055,.304);i.part("rod",13593410,0,.565,0,.234,.018,.231),i.part("rod",5324852,.103,.579,-.079,.058,.024,.058),t==="bombEgg"&&(i.push(0,.395,0,.75,.87),Nn(i,"hen",e,.2,!1,n),i.pop())}if((t==="hive"||t==="venom")&&(i.push(0,.043,0,0,1,.025*Math.sin(e*5)),w_(i),i.pop()),t==="mushroom"||t==="venom"){t==="mushroom"&&i.part("rod",ni,0,.205,0,.133,.412,.13);const o=t==="mushroom"?.366:.527;i.part("hive",15715986,0,o-.069,0,.317,.093,.325),i.part("gem",10959143,0,o,0,.388,.234,.37);for(let a=0;a<5;a++)i.part("bead",ni,.199*Math.cos(a*1.257),o+.179,.187*Math.sin(a*1.257),.047,.03,.046)}if(t==="cactus"){i.part("soft",6385732,0,.385,0,.24,.79,.25);for(const a of Be){i.part("soft",6385732,a*.178,.295+.082*a,0,.292,.171,.171),i.part("soft",6385732,a*.291,.397+.082*a,0,.155,.339,.157);for(let c=0;c<3;c++)i.line(ls,a*.105,.23+c*.198,.075,a*.186,.29+c*.198,.149,.027,!0)}i.part("gem",yo,0,.799,0,.109,.085,.096)}if(t==="wheel"||t==="spike"){i.push(0,.343,0,0,1,0,e*1.81),i.part("hoop",9589556,0,0,0,.371,.371,.7),i.part("hoop",5324852,0,0,0,.405,.405,.46);for(let o=0;o<4;o++)i.box(9589556,0,0,0,.036,.65,.052,0,0,o*At/4);if(i.part("rod",ls,0,0,0,.081,.169,.081,At/2),i.part("rod",5324852,0,0,.086,.047,.043,.047,At/2),t==="spike")for(let o=0;o<10;o++){const a=Math.sin(o*.628),c=Math.cos(o*.628);i.line(4538933,.382*a,.382*c,0,.574*a,.574*c,0,.066,!0)}i.pop()}if(t==="rod"||t==="storm"){i.part("rod",5324852,0,.39,0,.056,.78,.056);for(const o of[.28,.37,.46])i.part("rod",ls,0,o,0,.127,.043,.127);i.part("cone",Xn,0,.876,0,.098,.394,.103);for(const o of Be)i.line(5394248,0,.589,0,.186*o,.857,0,.024);i.part("gem",ni,0,1.048,0,.051)}if(t==="mill"||t==="storm"){i.box(9589556,0,.289,.077,.097,.571,.091),i.push(0,.551,.166,0,1,0,e*2.67);for(let o=0;o<4;o++)i.push(0,0,0,0,1,0,o*At/2),i.box(5324852,0,.22,0,.026,.46,.031),i.box(t==="mill"?ni:8688024,.074,.307,0,.129,.273,.021,.19),i.box(t==="mill"?12275761:15450990,.075,.404,.044,.135,.049,.026,.19),i.pop();i.part("gem",yo,0,0,.04,.083),i.pop()}}const Hs=new Ke,_i=new L,Ec=new L(0,1,0),hs=new Ke,ga=new L,R_=new Ke,Ys=new L,wc=new Ke;function rl(i){return i==="sheep"?.52:i==="cow"?.75:i==="hen"?.901:i==="hive"?.848:.815}function Zu(i){const t=Zt((.06-i)/.83,0,1);return t*t*(3-2*t)}function xa(i,t,e,n,s,r,o){const a=n.y;if(a<-.91)return;const c=Zt(1-o/10,0,1),l=s*Ro(Ys.copy(n).applyQuaternion(wc))-.032+c*.116,h=rl(t),u=Zu(a),d=Zt((t==="hen"||t==="bombEgg"?.12:t==="hive"||t==="venom"?.29:.55)+Math.max(0,-a)*1.53,0,1);hs.setFromUnitVectors(Ec,n),i.push(n.x*l,r+n.y*l,n.z*l,0,h,0,0,hs),a>0&&i.shadow(0,0,.39,.35),i.pop(),hs.slerp(R_,1-d);const g=Math.max(.01,l-u*.55);i.push(n.x*g,r+n.y*l-u*.82,n.z*g,0,h,0,0,hs);const x=t==="hive"||t==="venom"?-.53:t==="hen"?-.313:t==="bombEgg"?-.21:0;i.push(0,0,0,0,1,x*Zt(.8+a,0,1)),bc(i,t,e,o<39),i.pop(),i.pop()}const C_=new L(-.62,.77,.1).normalize(),P_=new L(.64,.32,.69).normalize();function L_(i,t,e,n,s,r=0,o=[]){const a=r>0,c=a?r:t.r;i.push(t.x,0,t.z),i.shadow(0,0,c*1.25,c*1.19),Hs.fromArray(t.rot),wc.copy(Hs).invert();const l=c*(1-.046*Math.sin(t.hit*.22));i.push(0,l,0,0,1,0,0,Hs),T_(i,c,t);for(const h of t.attached){_i.fromArray(h.local);const u=ga.copy(_i).applyQuaternion(Hs).y;if(u<-.91)continue;const f=h.animal?.37:.19,d=n-h.tick,g=c*Ro(_i)-f*.37+.108*Zt(1-d/10,0,1),x=Zu(u)*(h.animal?.78:.41),m=Math.max(.01,g-x);Ys.copy(Ec).applyQuaternion(wc).multiplyScalar(-x*1.75).addScaledVector(_i,m),hs.setFromUnitVectors(Ec,_i),i.push(Ys.x,Ys.y,Ys.z,0,h.animal?rl(h.kind):.67,0,0,hs),h.animal?Nn(i,h.kind,e,1,!1,d<st(.65)):Co(i,h.kind),i.pop()}if(i.pop(),a)xa(i,"hen",e,C_,c,l,50),xa(i,"hive",e,P_,c,l,50);else for(const h of o){if(!h)continue;_i.fromArray(h.local).normalize(),ga.copy(_i).applyQuaternion(Hs);const u=n-h.since;xa(i,h.kind,e,ga,c,l,u)}E_(i,t,e,c,l,a,Sc[s]??Sc.charcoal),i.pop()}function ju(i,t){for(let e=-1;e<=1;e++){i.part("rock",e===1?6304801:4269593,0,.079,e*.106,e===1?.057:.047,.047,e===1?.085:.058);for(const n of Be){const s=e*.041;i.line(2628627,0,.067,s,.088*n,.09,s+e*.029,.009),i.line(2628627,.088*n,.09,s+e*.029,.122*n,.006,s+e*.071+.022*Math.sin(t*17+e*3)*n,.008),e<0&&i.line(2628627,.026*n,.104,-.133,.062*n,.17,-.205,.006)}}}function ol(i,t){i.part("shell",Xn,0,0,0,.056,.056,.104);for(const e of Be)i.part("rod",15316029,0,0,e*.035,.058,.026,.058,At/2),i.part("leaf",16773827,e*.082,.104+.036*Math.cos(t*38),.084,.168,.027,.071,-.31,-.53*e,e*(.662+.41*Math.cos(t*38)));i.part("gem",2826265,0,0,-.085,.053)}const al=15386484,mn=7360823,Ie=4731428,$u=10253902,qs=16180931,Ts=11030844,Zn=[-1,1],D_=Hu(!0);function Bh(i){const t=i?180:144,e=an(566),n=new zi(t,i?t:192,i?18:36,i?18:48),s=n.attributes.position;for(let l=0;l<s.count;l++){const h=l%37%6+Math.floor(l/37)%8*6;s.setX(l,s.getX(l)+(i?(e()-.5)*3:Math.sin(41*h)*1.28)),s.setY(l,s.getY(l)+(i?(e()-.5)*3:Math.cos(17*h)*1.28))}const r=n.toNonIndexed(),o=[];for(let l=0;l<r.attributes.position.count;l+=3){const h=.966+(i?e():.5+.5*Math.sin(l%36*31+Math.floor(l/216)%8*13))*.074;for(let u=0;u<3;u++)o.push(h,h,h)}r.setAttribute("color",new Xt(o,3));const a=new Iu({color:11184494,vertexColors:!0,map:D_});a.onBeforeCompile=l=>{l.vertexShader=`varying vec2 field;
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
          vec2 grid=(where+0.5*vec2(sin(where.y*.74),sin(where.x*.85)))/vec2(${Pa}.0,${La}.0);
          vec2 tile=floor(grid);
          vec2 f=smoothstep(vec2(.39),vec2(.61),fract(grid));
          diffuseColor.rgb*=mix(mix(landTint(tile),landTint(tile+vec2(1.,0.)),f.x),
            mix(landTint(tile+vec2(0.,1.)),landTint(tile+vec2(1.)),f.x),f.y);
          `}
    `)},a.customProgramCacheKey=()=>i?"lane":"meadow";const c=new Ze(r,a);return c.rotation.x=-At/2,c.position.z=i?-50:0,c.receiveShadow=!0,c}function Ei(i,t,e=.59){const n=Math.max(1,Math.round(t/e));for(let s=0;s<=n;s++){const r=-t/2+t*s/n;i.box(mn,r,.164,0,.052,.349,.056,0,0,Math.sin(s*3.43)*.044)}for(const s of[.119,.242])i.box(s>.2?mn:Ie,0,s,-.026,t+.092,.047,.036)}function Tc(i){i.box(15587509,0,.293,0,1.24,.586,.883);for(const e of Zn){i.push(e*.363,.808,0,0,1,0,-.566*e);for(let n=0;n<7;n++){const s=(n-3)*.157;i.box([10767416,11754306,10767928,11293244,10899768,10570809,11359808][n],0,0,s,.895,.05,.158),i.box(9519407,.052*e,.026,s-.077,.777,.004,.007),i.part("leaf",12940369,e*(n%3-.9)*.18,.025,s+.046,.172,.003,.004,0,.019)}i.box(7550497,e*.449,-.01,0,.027,.077,1.133),i.pop(),i.box(7682342,e*.37,.767,0,.89,.038,1.105,0,0,-.566*e);for(let n=0;n<8;n++)i.box(15587509,0,.585+n*.051,e*.416,1.244-n*.154,.055,.062);i.box(Ie,e*.601,.303,.441,.048,.606,.051),i.box(Ie,e*.302,.771,.465,.786,.056,.049,0,0,-e*.565),i.box(Ie,0,.578,.463,1.31,.043,.054),i.box(Ie,0,.756,.465,.048,.36,.042),i.box(Ie,e*.618,.573,0,.048,.055,.931),i.box(Ie,e*.618,.29,-.426,.046,.58,.042);for(const n of[-.216,.198])i.box(Ie,e*.625,.346,n,.024,.158,.126)}i.box(12428150,0,.036,0,1.306,.071,.936),i.box(11819580,0,1.057,0,.064,.044,1.13),i.box(Ie,-.172,.214,.452,.257,.447,.037),i.box(mn,-.172,.207,.473,.205,.406,.035),i.box(13152393,-.172,.019,.538,.29,.04,.113),i.box(5913385,.23,1.168,-.228,.183,.038,.184),i.box(Ie,.325,.343,.454,.137,.162,.034),i.box(16771778,.239,.981,-.228,.159,.393,.15),i.box(5389867,.239,1.18,-.228,.119,.012,.116)}function Ku(i){i.box(9531462,0,.037,0,1.689,.079,1.114);for(let t=0;t<11;t++){const e=(t-5)*.151,n=.187+.045*Math.sin(6.87*t);i.box(t%2?13210956:13804891,e,n*.5,0,.116,n,1.105);for(let s=0;s<5;s++){const r=(s-2)*.213,o=[15186264,15911541,16636037,15252586][(3*t+s)%4],a=Math.cos(3.41*t+s)*.021;i.box(o,e,n+a,r,.133,.066,.221,.027,0,.073),i.part("straw",16768906,e-.034,n+.034+a,r-.014,.018,.012,.114,.069,.098),i.part("leaf",16768140,e+.035,n+.049+a,r+.013,.023,.017,.121,.14,-.08)}for(const s of[-1,1])for(let r=0;r<3;r++){const o=n+.045+.036*Math.sin(t+r*4);i.box(r%2?14396768:15780216,e+.036*(r-1),o*.55,s*.544,.021,o,.034,s*.084)}}}function Ju(i){i.part("rod",Ie,0,.23,0,.067,.476,.07),i.part("pine",5526574,0,1.052,0,.324,.32,.864,At/2,.274,.025),i.shadow(0,0,.31)}function Qu(i){for(let t=-1;t<=1;t++)i.box(t===0?6505516:mn,t*.164,.201,0,.159,.068,.774);for(const t of Zn){for(let e=0;e<3;e++)i.box([7489838,9396801,10055238][e],t*(.246+.016*e),.246+e*.091,0,.044,.083,.793,0,0,-.144*t);i.box(12488802,t*.284,.464,0,.051,.014,.817),i.box($u,0,.329,t*.367,.545,.26,.052),i.box(Ie,t*.163,.139,.714,.038,.054,.85,.193),i.part("hoop",Ie,.327*t,.228,0,.225,.225,.29,0,At/2);for(let e=0;e<4;e++)i.box(mn,.327*t,.228,0,.041,.394,.026,e*At/4)}i.part("rod",Ie,0,.228,0,.048,.786,.048,0,0,At/2)}function tf(i){for(let t=0;t<3;t++){i.push(t===2?0:t?.486:-.486,t===2?.64:0,0,t*.021),i.part("soft",al,0,.335,0,.95,.677,.814);for(const e of Zn)i.box(9920307,e*.257,.337,0,.054,.692,.829);i.pop()}}function Ac(i,t,e,n,s){const{kind:r,x:o,z:a,size:c,yaw:l}=t;if(s?.mode==="farm"&&(r==="hay"||r==="fence")&&s.horde.list.some(f=>f.elite&&(wt(f,t)<f.r+c*.91||f.mode==="tell"&&(f.attack==="rush"?si(f.start,f.end,t,f.r+c*.85)<=1:wt(f,t)<=f.reach+c*.9)))){i.box(r==="hay"?al:mn,o,.006,a,c*(r==="hay"?1.65:1),.009,r==="hay"?c:.075,0,l);return}if(r==="fence"){i.push(o,0,a,l),Ei(i,c,.79),i.pop();return}const u=a>=n&&["barn","tree"].includes(r)?Zt(Math.max(Math.abs(e-o)/(c*(r==="tree"?.55:1.07)),(a-n)/(c*2.12)),.36,1):1;if(i.push(o,0,a,l,c*u),r==="sprig"){for(let f=-1;f<=1;f++)i.part("leaf",f?9932878:12692313,f*.053,.063,.015*f,.026,.116,.02,0,f,-f*.78);i.shadow(0,0,.134,.092)}r==="tractor"&&nf(i,0),r==="windmill"&&k_(i,s?s.tick/60:0),r==="bale"&&tf(i),r==="keg"&&N_(i),r==="barn"&&Tc(i),r==="sheep"&&Nn(i,"sheep",o+a),r==="tree"&&Ju(i),r==="crate"&&Qu(i),r==="hay"&&Ku(i),r==="post"&&i.box(mn,0,.127,0,.076,.267,.075),r==="rock"&&i.part("rock",11048573,0,.025,0,.208,.174,.177,.55),i.pop()}function U_(i,t,e,n,s,r,o,a=!1){const c=Math.min(e/9,n/9.5),l=Zt((e/n-.49)/.62,0,1),h=(f,d)=>f+(d-f)*l;function u(f,d,g=0,x=1){i.push((f-.5)*e,0,r+(d-.5)*n/Math.sin(s)-o/Math.tan(s),g,c*x)}u(h(.162,.162),h(.184,.294),-1.045,h(.925,1.05)),Tc(i),i.push(.897,0,-.76,.036,.534),Tc(i),i.pop(),i.push(1.567,0,-1.483,1.24),Ei(i,1.64),i.pop(),i.push(-.41,0,1.257,-1.25),Ei(i,.876),i.pop(),i.push(.12,0,1.593,.33),Ei(i,1.124),i.pop(),i.push(.378,0,-1.662),i.box(mn,0,.433,0,.046,.94,.041),i.box(mn,0,.784,0,.471,.049,.044);for(const f of Zn)i.box(Ie,f*.157,.823,0,.026,.081,.034);i.pop(),i.pop(),u(.197,h(.235,.362),.59,.706),Ku(i),i.pop();for(const[f,d,g]of[[.092,.267,.81],[.14,.308,.81],[.215,.317,1.05],[.3,.301,.87],[.366,.27,1.02],[.277,.284,1.04],[.307,.253,.96]])u(f+.012*Math.sin(t*.31+g*17),h(d,d*1.18+.038),2.04+.18*Math.sin(f*34+t*.43),g*.405),Nn(i,"sheep",t+f*6,.18),i.pop();for(const[f,d,g]of[[.79,.192,.54],[.835,.174,.865],[.909,.159,1.12],[.962,.152,.702],[.063,.867,.91],[.123,.849,1.11],[.196,.825,.79],[.166,.886,.602],[.019,.827,.743]])u(f,d+(d<.5?h(.011,.099):0),f*19,g),Ju(i),i.pop();for(const[f,d,g]of[[.044,.245,.67],[.935,.203,1.33],[.882,.196,.65],[.263,.841,1.17],[.211,.852,.48],[.856,.709,.739],[.797,.76,.38],[.124,.724,.44],[.679,.841,.39]])u(f,d+(d<.5?h(.005,.082):0),f*13,g),i.part("rock",10654076,0,.032,0,.321,.264,.231,.36,.19),i.pop();if(u(.867,.832,-1.03,1.032),Qu(i),i.pop(),u(.754,.78,.732),Ei(i,1.78),i.pop(),u(.914,.749,.249),Ei(i,1.69),i.pop(),u(h(.676,.666),.808,.629),Ei(i,1.06),i.pop(),!a){u(.724+.009*Math.sin(t*.36),h(.358,.377),2.114,1.494),qu(i,t,[5780258,9260082],t*4,.207),i.pop();for(let f=0;f<5;f++){const d=f*2.399+t*.83;u(.902+.043*Math.sin(d),h(.318,.393)+.038*Math.cos(d),1.03+.54*Math.cos(d),1.32),i.push(0,.224+.054*Math.cos(5*t+f),0),ol(i,t+f),i.pop(),i.pop()}for(const[f,d,g,x]of[[.194,.439,-1.02,6],[.117,.511,-1.32,4],[.844,.47,1.19,7]])for(let m=0;m<x;m++){const p=m*2.4+f*8;u(f+.052*(m%3-1)+.009*Math.sin(t*.6+p)+(m>=3?.025:0),d+h(0,.058)+.038*(Math.floor(m/3)-.5)+.009*Math.cos(t*.6+p),g+.247*Math.sin(p+t*.42),1.05),ju(i,t+m),i.pop()}for(const[f,d]of[[.288,.454],[.311,.401],[.347,.427],[.258,.395],[.339,.762],[.413,.722],[.448,.695],[.375,.74],[.405,.397],[.631,.465]])u(f,d+(d<.46?h(0,.044):0),d*13),i.part("rock",8607284,0,.057,0,.094,.091,.079),i.pop()}}function I_(i,t,e){for(let n=0;n<=re.lengthM;n+=10)if(!(Math.abs(t.s-n)>36))for(const s of Zn){const r=s*(re.halfWidthM+.08),o=n%50===0?2.7:1.65;i.part("rod",mn,r,o/2,-n,.055,o,.055),i.part("gem",qs,r,o,-n,.105);for(let a=0;a<4;a++){const c=.075*Math.sin(e*5+a-n);i.box(n%20===0?Ts:qs,r+s*(.148+a*.275),o-.43+c,-n+.058*a,.32,.64-.134*a,.069,0,-.15*s)}}for(const[n,s]of re.gates.entries())if(!(Math.abs(t.s-s.s)>39)){i.push(s.blockX,0,-s.s,0,1.49),i.shadow(0,0,1.7,.95),tf(i),i.box(Ts,0,.57,.47,1.75,.23,.071);for(let r=-3;r<=3;r++)i.box(qs,r*.24,.57,.516,.09,.265,.07,0,0,-.44);if(i.pop(),n>=t.gate&&!t.bonus.has(n)){i.push(s.bonusX,0,-s.s),i.shadow(0,0,.85);for(const r of Zn)i.box(16770722,r*.384,.019,1.376,.93,.022,.154,0,-r*.556);for(let r=0;r<6;r++)i.part("leaf",14061095,0,.606+.063*Math.sin(e*6),0,.69,.472,.48,0,e+r,r);for(let r=0;r<6;r++)i.part("gem",16773498,.59*Math.cos(r+e),.58+Math.sin(4*e+r)*.6,.6*Math.sin(r+e),.098);i.pop()}}if(i.push(t.player.x*.83,.04*Math.sin(18*e),-t.tractor),ef(i,-t.tractor),i.pop(),re.lengthM-t.s<39){i.push(0,0,-100);for(let n=-14;n<=14;n++)for(let s=0;s<2;s++)i.box((n+s)%2?3482417:qs,n*.48,.015,s*.48,.48,.03,.48);for(let n=0;n<=10;n++){const s=n*At/10;i.part("gem",n%2?8999990:10643520,6*Math.cos(s),4*Math.sin(s),-4,2.2,2,2,0,n)}i.orb(3613492,0,.12,-4.29,6,4,.98),i.part("soft",6585478,0,.11,-.75,6.8,t.phase==="result"?.14:.32,2.19),i.pop()}}function ef(i,t){i.shadow(0,1.8,2.5,3.31),i.part("soft",Ts,0,1.1,1.66,2.12,1.56,3.07),i.box(3024675,0,.99,.096,1.49,.837,.146);for(let e=-3;e<=3;e++)i.box(11184029,e*.181,1.04,0,.08,.72,.09);for(const e of Zn){i.orb(16772979,.816*e,1.55,.166,.219);for(const n of Zn){const s=n===1?.96:.68;i.push(e*1.23,s,1.93+n*.978,0,s,t/s),i.part("rod",3353378,0,0,0,1,.599,1,0,0,At/2),i.part("rod",al,e*.315,0,0,.57,.117,.57,0,0,At/2);for(let r=0;r<10;r++)i.box(3156773,0,0,0,.701,2.07,.166,r*At/10);i.pop()}}i.box(6644043,0,2.36,2.62,1.988,1.34,1.47),i.part("soft",Ts,0,3.1,2.61,2.34,.248,1.9);for(const e of Zn)i.box(Ie,e*.937,2.52,1.915,.089,1.24,.114),i.box(15521154,e*.811,2.94,1.651,.316,.138,.196);i.box(6894890,0,3.239,2.54,1.57,.04,.805),i.part("rod",16756036,.77,3.29,2.852,.144,.27,.144),i.part("rod",3158325,.68,2.24,1,.128,1.443,.128)}function nf(i,t){i.push(0,0,-1.72),ef(i,t),i.pop()}function N_(i){i.part("hive",10565663,0,.31,0,.29,.59,.29);for(const t of[.065,.485,.574])i.part("rod",Ie,0,t,0,.286,.046,.286);i.part("rod",15783828,0,.279,0,.285,.089,.285),i.part("rod",4732715,0,.615,0,.242,.028,.242),i.line(mn,0,.613,0,.115,.787,.03,.024),i.part("glint",16771484,.11,.794,.03,.112,.112,1,-1)}function k_(i,t){i.part("hive",14204298,0,.616,0,.38,1.23,.38),i.part("cone",Ts,0,1.446,0,.474,.43,.474),i.box(Ie,0,.17,.355,.175,.34,.06),i.push(0,1.12,.437,0,1,0,t*.7);for(let e=0;e<4;e++){i.push(0,0,0,0,1,0,At*e/2),i.box(mn,0,.46,0,.049,.92,.052),i.box(qs,.096,.58,0,.132,.61,.03);for(let n=0;n<3;n++)i.box($u,.094,.346+n*.224,.016,.18,.021,.022);i.pop()}i.part("gem",Ts,0,0,.038,.103),i.pop()}const fo=16770735,sf=16774094,ii=2825496,Fi=15380551,So=12664352,pn=[-1,1];function z_(i,t,e,n){i.push(0,0,0,0,1.38),Nn(i,"sheep",t,Math.abs(e)),i.box(So,0,.405,.265,.473,.35,.12);for(const s of pn){i.push(.21*s,.54,.43,At/2,n?1.35:1);for(let r=0;r<7;r++){const o=-.68+r*.81,a=.184-r*.011;i.part("gem",n?r%2?16767605:Fi:r%2?12423260:10317886,Math.sin(o)*a,Math.cos(o)*a,s*r*.017,.102-r*.008)}i.pop()}i.pop()}function F_(i,t,e,n,s){const r=n?5649195:7685175,o=3482666;for(const a of pn)for(const c of pn)i.push(.229*a,.355,.34*c,0,1,e*c*a*.56),i.part("gem",r,0,-.111,0,.118,.188,.127),i.part("soft",ii,0,-.31,.021,.125,.119,.174),i.pop();i.push(0,.48+Math.abs(e)*.048,0,0,1,s?.19:0),i.part("gem",r,0,0,-.09,.408,.398,.651),i.part("gem",n?8143919:9917242,0,.028,.29,.41,.437,.428);for(let a=0;a<6;a++)i.part("leaf",a%2?o:4663338,0,.297+a*.028,-.415+a*.161,.128,.12+a*.011,.221,-.61);i.line(ii,0,.118,-.61,.07,.26,-.886,.037),i.part("leaf",o,.07,.26,-.89,.06,.099,.079),i.push(0,0,.551,Math.sin(4*t)*.05),i.part("gem",r,0,0,.072,.341,.306,.342),i.part("soft",6501934,0,-.058,.302,.381,.247,.339,.21),i.part("soft",11427912,0,-.09,.471,.322,.198,.088);for(const a of pn)i.part("bead",ii,a*.075,-.088,.516,.029,.048,.014),i.part("leaf",o,a*.239,.239,.006,.131,.226,.109,-.34,0,-a*.54),i.part("gem",ii,a*.234,.075,.257,.084,.064,.071),i.part("bead",s?16731937:Fi,a*.249,.078,.306,.044),i.line(fo,a*.142,-.126,.307,a*.31,-.016,.398,.096,!0),i.part("cone",sf,a*.329,.093,.398,.077,n?.42:.265,.087,-.18,0,-a*.19);i.pop(),i.pop()}function O_(i,t,e,n,s){const r=n?2643787:4679479,o=n?7115891:8886086;for(let a=1;a<=6;a++){const c=.365-.049*a;i.part("gem",a%2?r:o,Math.sin(t*4-a*.62)*a*.045,.11+c*.31,-.35-a*.178,c,c*.61,.271)}i.part("gem",r,0,.235,0,.439,.251,.831);for(const a of pn){for(const c of pn){const l=.42*c+e*a*c*.114;i.line(r,.281*a,.21,l,.52*a,.112,l-.114,.157,!0),i.part("gem",r,.543*a,.065,l,.106,.079,.169)}for(let c=0;c<6;c++)i.part("leaf",c%2?o:6521161,.153*a,.445-Math.abs(c-3)*.026,-.59+c*.193,.111,.134,.198,-.61)}i.push(0,.17,.57,Math.sin(t*3)*.069),i.part("soft",13741927,0,-.062,.321,.499,.13,.876),i.box(7812662,0,.008,.326,.441,.034,.8),i.push(0,0,0,0,1,s?-.53:-.112),i.part("soft",r,0,.123,.288,.546,.192,.958);for(const a of pn){i.part("gem",o,.223*a,.221,.01,.118),i.part("bead",Fi,a*.23,.26,.085,.074),i.part("bead",ii,a*.23,.28,.131,.021,.063,.031),i.part("bead",ii,a*.131,.213,.669,.037);for(let c=0;c<5;c++)i.part("cone",sf,.241*a,.005,.22+c*.113,.046,c%2?.109:.162,.046,At)}i.pop(),i.pop()}function B_(i,t,e,n,s){const r=n?6562617:9910564,o=n?11876648:12671530;for(const a of pn){for(let c=0;c<4;c++){const l=(c-1.5)*.183,h=Math.sin(t*12+c)*e*.1;i.line(r,a*.183,.173,l,a*.464,.27,l+h,.065,!0),i.line(ii,a*.46,.27,l+h,a*.65,.011,l*1.55+h,.046,!0)}i.push(a*.318,.185,.246,a*(.3+Math.sin(t*4)*.171)),i.line(r,0,0,0,0,.045,.324,.117,!0),i.part("gem",o,0,.058,.417,.192,.165,.242);for(const c of pn)i.part("leaf",r,.098*c,.063,.657,.072,.077,.237,0,-c*.22);i.pop()}for(let a=0;a<5;a++)i.part("gem",a%2?r:o,0,.237,-.37+a*.183,.324,.192,.253);for(const a of pn)i.part("bead",Fi,a*.123,.352,.492,.047);i.push(0,0,-.47,Math.sin(t*3)*.18);for(let a=0;a<7;a++){const c=a*.523;i.part("gem",a%2?r:o,0,.682-.416*Math.cos(c),-.417*Math.sin(c)+c*.133,.147-a*.007)}i.part("gem",s?15071353:7902771,0,1.08,.439,.171),i.part("cone",ii,0,.946,.577,.087,.391,.087,2.44),i.pop()}function H_(i,t,e,n){const s=Zt(1-(t.until-n)/t.windup,0,1),r=s>.75?15805450:So;if(t.attack==="rush"){i.push(t.x,0,t.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;i.part("path",r,0,.062,o/2,t.r,1,o);for(const a of pn){i.box(fo,a*t.r,.076,o/2,.033,.021,o);for(let c=1;c<o;c++)i.box(fo,.129*a,.079,c+s*.84,.35,.013,.069,0,a*.65)}i.pop()}else for(const o of t.marks){const a=t.reach;if(i.part("danger",r,o.x,.081,o.z,a,1,a),i.part("gleam",fo,o.x,.089,o.z,a,1,a),i.part("gleam",16762986,o.x,.09,o.z,a*s,1,a*s),t.submerged){for(let c=0;c<2;c++){const l=a*((e*1.7+c*.5)%1);i.part("gleam",12642778,o.x,.095,o.z,l,1,l)}for(const c of pn)i.part("gem",3360044,o.x+c*.215,.15,o.z,.144),i.part("gem",Fi,o.x+c*.215,.238,o.z+.055,.062)}else if(t.attack==="acid"&&s>.36){const c=(s-.36)/.64;i.orb(11850820,t.x+(o.x-t.x)*c,.18+Math.sin(c*At)*2.63+.86*(1-c),t.z+(o.z-t.z)*c,.196)}}}function Hh(i,t,e,n){const s=t.mode==="tell",r=t.mode==="charge";s&&H_(i,t,e,n);let o=t.x,a=t.z,c=0;if(t.submerged){const d=Zt(1-(t.until-n)/t.windup,0,1),g=Zt(d*1.38,0,1);o+=(t.end.x-t.aim.x*t.jawOffset-t.x)*g,a+=(t.end.z-t.aim.z*t.jawOffset-t.z)*g,c=Math.min(1,Math.sin(Math.PI*d)*1.7)*t.r*.84,i.part("danger",3237724,o,.04,a,1.67*t.r,1,1.27*t.r);for(let x=0;x<8;x++){const m=(.92+.44*Math.sin(e*10+x))*t.r;i.part("gem",13298907,o+Math.sin(x*2.4)*m,.07+.07*Math.cos(x+e*15),a+Math.cos(x*2.4)*m,.062)}}const l=t.guardian,h=Math.sin(e*(r?27:12)+t.id)*(r?1:s?.21:.55),u=(l?1.75:1)*(t.kind==="croc"?.91:1),f=t.kind==="croc"?Zt((n-t.sweepAt+11)/17,0,1)*At*2:0;if(i.push(o,0,a,Math.atan2(t.aim.x,t.aim.z)+f,u),i.shadow(0,0,.54,t.kind==="croc"?1.24:.81),l&&!t.submerged&&i.part("gleam",t.phase===2?So:Fi,0,.056,0,.85,1,.85),i.push(0,-c+(t.mode==="emerge"?-Math.max(0,(t.until-n)/55):0)+Math.abs(h)*.056,0,0,1,t.hurt>3?-.16:s&&t.attack==="rush"?.15:0),t.kind==="ram"?z_(i,e,h,l):t.kind==="boar"?F_(i,e,h,l,s):t.kind==="croc"?O_(i,e,h,l,s||t.mode==="recover"):B_(i,e,h,l,s),l){const d=t.kind==="croc"?.47:t.kind==="boar"?.976:t.kind==="ram"?1.04:.49;i.push(0,d,t.kind==="croc"?.55:t.kind==="scorpion"?.29:.42);const g=t.phase===2?16740892:Fi;i.part("hive",g,0,0,0,.218,.097,.218);for(let x=0;x<5;x++){const m=x*2*At/5;i.part("cone",g,Math.sin(m)*.185,.124,Math.cos(m)*.185,.102,.229,.102,.17,m)}i.part("gem",So,0,.067,.199,.061),i.pop()}if(i.pop(),r||s&&t.attack==="rush")for(let d=0;d<6;d++){const g=(e*3+d*.234)%1;i.part("rock",d%2?13610089:14993801,(d%2?1:-1)*(.35+g*.17),g*.31,-.6-g*(r?1.13:.34),.125*(1-g))}i.pop()}function V_(i,t,e,n){for(const s of t.world.pools){const r=s.r*Zt((s.until-t.tick)/24,0,1);i.part("danger",7439135,s.x,.047,s.z,r,1,r),i.part("gleam",14017100,s.x,.049,s.z,r,1,r);for(let o=0;o<5;o++){const a=(e*1.7+o*.621)%1;i.orb(12836691,s.x+Math.sin(o*3.6)*r*.65,.07+a*.3,s.z+Math.cos(o*3.6)*r*.65,.109*(1-a))}}for(const s of t.world.animals)s.hp>0&&n(s.x,s.z,s.mode==="tell"?10:2)&&Hh(i,s,e,t.tick);t.world.chief&&Hh(i,t.world.chief,e,t.tick)}const Rc=16768648,Vh=12707827;function G_(i,t,e){for(const n of t.encounters.weather.ice){const s=n.at-t.tick,r=n.r;if(i.push(n.x,0,n.z),s>0){const o=1-s/Ta;i.part("danger",12989213,0,.052,0,r,1,r),i.part("gleam",Rc,0,.055,0,r,1,r),i.part("gleam",16774083,0,.058,0,o*r,1,o*r);for(let a=0;a<4;a++){const c=a*At/2;i.box(Rc,Math.sin(c)*r,.066,Math.cos(c)*r,.095,.027,.31,0,c)}if(s<41){const a=.17+7.8*(1-(1-s/41)**2);i.part("gem",Vh,0,a,0,r*.53,r*.71,r*.53,e*6,n.x,e*3),i.part("glint",16777215,.21,a+.24,.26,.28,.26,1,-1,0,e),i.line(15399679,0,a+.38,0,.1,a+1.95,0,.06,!0)}}else{const o=(r+.14)*Zt((168+s)/18,0,1);i.part("danger",3758429,0,.034,0,o,1,o),i.part("gleam",11589578,0,.043,0,o,1,o);for(let a=0;a<5;a++){const c=Zt(-s/30,0,1),l=a*2.4+n.z,h=c*o*(.52+a%3*.23),u=.14*(1-.56*c);i.part("rock",Vh,h*Math.sin(l),u+Math.sin(At*c)*(.71+a*.16),h*Math.cos(l),u,u,u,c*5,l)}}i.pop()}}function W_(i,t,e,n){for(const s of t.world.traps){if(!n(s.x,s.z,3))continue;i.push(s.x,0,s.z,s.offset);const r=s.r,o=s.kind==="bog",a=s.kind==="vent",c=nu(s,t.tick),l=c>=179,h=o?4808485:a?c>115?12859156:6170907:9122848;i.part("danger",h,0,.021,0,r,1,r),i.part("gleam",o?12372572:a&&c>115?16751160:7616288,0,.035,0,r,1,r);for(let u=0;u<13;u++){const f=u*2.4,d=r*(.22+u%5*.176),g=Math.sin(f)*d,x=Math.cos(f)*d;if(o)if(u%3){const m=(e*.5+u/7)%1,p=Math.sin(At*m)*.119;i.part("gem",u%2?12508755:13757085,g,.028+m*.113,x,p,p*.7,p)}else{i.push(Math.cos(f)*r,0,Math.sin(f)*r,f);for(let m=-1;m<2;m++)i.part("leaf",m?6843942:11707202,.11*m,.21,0,.091,.077,.59,1.05,f,m*.5);i.pop()}else if(a){if(i.part("rock",u%2?6765612:8802617,Math.sin(f)*r*.85,.049,Math.cos(f)*r*.85,.26,.16,.2,0,f),c>115){const m=(e*2+u*.24)%1;i.part("cone",u%2?15290648:16759347,g,l?m*.86:.07,x,l?.24:.08,l?1+m:.12,l?.24:.08,.08,f)}}else i.part("leaf",u%2?4671777:7365153,g,.12,x,.36,.16,.63,.18,f),i.part("cone",12138528,g,.26,x,.123,.55,.123,.39,f),i.part("cone",Rc,g+Math.sin(f)*.09,.47,x+Math.cos(f)*.09,.061,.23,.061,.39,f)}i.pop()}V_(i,t,e,n),G_(i,t,e)}const X_=new L(0,1,0),vi=new L,Gh=new Ke,Wh=new Ke,hr=16764245,Dn=16773313,Y_=7954741;function q_(i,t){const e=t.player;Gh.fromArray(e.rot);for(const{o:n,local:s}of t.harvest.cargo){if(vi.fromArray(s).applyQuaternion(Gh),vi.y<-.42)continue;const r=Zt((.17-vi.y)/.59,0,1),o=e.r*.916-r*r*n.size*1.5;Wh.setFromUnitVectors(X_,vi),i.push(e.x+o*vi.x,e.r+o*vi.y,e.z+o*vi.z,0,1,0,0,Wh),Ac(i,{...n,x:0,z:0},100,100),i.pop()}}function Z_(i,t,e){for(const n of t.harvest.scars)if(e(n.x,n.z,2)){i.push(n.x,0,n.z,n.yaw),i.shadow(0,0,n.size*.83,n.kind==="fence"?.2:n.size*.56);for(let s=0;s<5;s++)i.part("leaf",s%2?Y_:ri[n.kind].color,Math.sin(s*2.21)*n.size*.47,.014,.2*Math.cos(s*3),.041,.016,.128,0,s*4.5);i.pop()}for(const{o:n,tick:s}of t.harvest.debris){const r=Zt((t.tick-s)/40,0,1),o=ri[n.kind].color,a=n.kind==="keg";for(let c=0;c<16;c++){const l=c*2.4+n.x,h=(.21+c%5*.34+Number(a))*(.23+r*1.6),u=.086+Math.max(0,Math.sin(At*r))*(.44+c%6*.244),f=1-r*r;i.part(c%2?"block":"rock",c%4===0?Dn:o,n.x+h*Math.sin(l),u,n.z+h*Math.cos(l),.075*f,.053*f,(c%2?.36:.081)*f,r*9+c,l,r*5)}r<.6&&i.part("gleam",a?16745263:Dn,n.x,.033,n.z,.37+r*2.9,1,.37+r*2.9)}}function j_(i,t,e){const n=t.player,s=n.flight;if(!s&&n.wind<xs)return;const r=s?s.power:Lc(n),o=r===1?hr:Dn,a=.047*Math.cos(e*12),c=n.r+.1+a;if(i.part("gleam",o,n.x,.048,n.z,c,1,c),s){for(let h=0;h<11;h++){const u=.41+h%3*.197+(e*6+h*.113)%1,f=(h%2?1:-1)*(.53+h%5*.12)*n.r,d=n.x-s.dir.z*f-s.dir.x*n.r*.71,g=n.z+s.dir.x*f-s.dir.z*n.r*.71,x=n.r*(.21+h%4*.29);i.line(h%2?hr:Dn,d,x,g,d-u*s.dir.x,x,g-u*s.dir.z,.023,!0)}return}i.push(n.x,0,n.z,Math.atan2(n.fx,n.fz));const l=Ra(r);i.part("path",15119449,0,.03,l/2,n.r*.85,1,l);for(const h of[-1,1]){i.box(o,h*n.r*.85,.042,l/2,.022,.015,l);for(let u=n.r+e*1.3%.7;u<l-.44;u+=.7)i.box(o,h*.119,.056,u,.303,.013,.063,0,h*.64);i.box(o,h*.214,.056,l-.152,.571,.023,.115,0,h*.67)}i.pop();for(let h=0;h<14;h++){const u=h*2.4+e,f=(h/14+e*1.64)%1,d=n.r+.92*(1-f);i.part("leaf",o,n.x+Math.sin(u)*d,f*n.r,n.z+Math.cos(u)*d,.034,.044,.19,-.32,u)}}function $_(i,t,e){const{charge:n,pieces:s}=t.encounters.traffic;for(const f of s){const d=t.tick-f.born,g=Zt(d/27,0,1),x=f.from.x+(f.x-f.from.x)*g,m=f.from.z+(f.z-f.from.z)*g;i.push(x,0,m,d*.057);const p=.25+.04*Math.sin(e*(d>235?24:8));i.part("gleam",hr,0,.046,0,p,1,p),i.push(0,(1-g)*.41+.94*Math.sin(g*At),0,0,1.44),Co(i,"pat"),i.part("glint",Dn,0,.37,0,.107,.107,1,-1,0,e),i.pop(),i.pop()}if(!n||n.phase==="clear")return;const r=Math.atan2(n.dir.x,n.dir.z),o=n.phase==="tracking",a=n.phase==="running",c=n.kind==="tractor",l=o?16756264:14034190,h=n.length-n.travel,u=n.at(0);if(h>0&&!n.outcome){i.push(u.x,0,u.z,r),i.part("path",l,0,.037,h/2,n.width,1,h);for(const f of[-1,1]){i.box(l,f*n.width,.049,h/2,.062,.012,h);for(let d=.82+e*(o?1.4:3.7)%1.62;d<h;d+=1.62)i.box(o?16768901:Dn,f*.225,.062,d,.59,.014,.115,0,f*.66)}i.pop()}for(const f of n.offsets){const d=n.at(f);i.push(d.x,0,d.z,r);const g=Math.sin(e*32+f);c?(i.push(0,o?g*.018:0,0,At,.55),nf(i,n.travel*1.8),i.pop()):(i.shadow(0,0,.41,.68),i.push(0,a?Math.abs(g)*.096:0,0,0,.87,a?g*.098:0),Nn(i,"cow",e*(a?1.9:1)+f,1),i.pop());for(let x=0;x<(a?8:3);x++){const m=(e*(a?3.3:1.7)+x*.38)%1,p=(x%2?1:-1)*(c?.63:.27),y=(1-m)*(a?.21:.097);i.part("rock",x%3?15454876:11901545,p*(.96+m*.71),.135+m*.46,-n.radius-m*(a?1.72:.58),y)}i.pop()}}function K_(i,t,e){const n=t.encounters,s=n.active,r=t.player,o=t.tick-n.began;if(s){if(s==="storm"){for(let a=0;a<125;a++){const c=(a*.381+e*1.74)%1,l=r.x+Math.sin(a*75)*11+c,h=r.z+Math.sin(a*43)*11;i.line(15723213,l,4-c*4,h,l-.126,4.46-c*4,h,.014,!0),c>.93&&i.part("gleam",Dn,l,.036,h,.111,1,.081)}return}for(const[a,c]of n.points.entries()){if(c.gone)continue;const{x:l,z:h}=c,u=Math.max(0,c.delay-o);if(u>45)continue;const f=(s==="swarm"?.22:.49)+.052*Math.cos(e*6+a);if(i.part("gleam",s==="swarm"?11748644:hr,l,.027,h,f,1,f),s==="swarm"){if(u)continue;i.push(l,.31+Math.sin(e*9+a)*.093,h,c.a+At,1.88),ol(i,e+a),i.pop()}else if(s==="shower")i.push(l,3*(u/45)**2,h,0,1.45),Co(i,"pat"),i.part("glint",hr,0,.39,0,.123,.123,1,-1,0,e),i.pop();else{if(i.push(l,0,h,c.a),i.shadow(0,0,.49,.48),s==="gold"){Nn(i,"gold",e,1,!1,!0);for(let d=0;d<4;d++)i.part("glint",Dn,.39*Math.sin(e*4+d*1.57),.52+.16*Math.sin(e*6+d),.41*Math.cos(e*4+d*1.57),.065,.065,1,-.89,-c.a)}else{i.part("gem",10248757,0,.29,-.11,.295,.298,.291),i.part("tegmen",4668225,0,.211,.21,.197,.144,.272),i.part("mantle",6767157,0,.163,.43,.181,.118,.111);for(const d of[-1,1]){for(let g=0;g<3;g++)i.line(3220001,d*.1,.19,.15+g*.097,d*.316,.017,.12+g*.176+.052*Math.sin(e*22+d*g),.027);i.part("gem",Dn,d*.11,.22,.5,.026)}}i.pop()}}}}function J_(i,t,e,n){const s=t.player;Z_(i,t,n),W_(i,t,e,n),K_(i,t,e),$_(i,t,e),j_(i,t,e);for(let r=0;r<s.forms.flock*2;r++){const o=t.fire.bird(r);i.push(o.x,0,o.z,t.tick*.039+r*At/s.forms.flock+At*.5,.61),Nn(i,"hen",e+r,1),i.pop()}for(const r of t.fire.eggs)i.orb(Dn,r.x,.34+.61*Math.sin(r.age/16*At),r.z,.077);for(const r of t.fire.clouds){const o=(.62+s.forms.gas*.22)*Math.min(1,(r.until-t.tick)/38);i.part("danger",6978612,r.x,.031,r.z,o,1,o);for(let a=0;a<3;a++){const c=(e+a*.31+r.z+50)%1;i.part("gem",11648076,r.x+.4*Math.sin(a*2),c*.48,r.z+.42*Math.cos(a*2),.082*o*(1-c))}}q_(i,t)}const wi=16773053,_a=11743512,Q_=4007450;function tv(i,t,e){const n=t.until-e<18,s=n?14235667:12011556;if(t.attack==="rush"){const{x:r,z:o}=t.start,a=Math.atan2(t.aim.x,t.aim.z);i.push(r,0,o,a),i.part("path",s,0,.023,t.reach/2,t.r,1,t.reach||.001);for(const c of[0,t.reach])i.part("danger",s,0,.022,c,t.r,1,t.r);for(const c of[-1,1])i.box(_a,c*t.r,.033,t.reach/2,n?.049:.024,.009,t.reach||.001),t.reach>1&&i.box(15245402,c*.19,.034,t.reach-.41,.47,.009,.056,0,c*.64);i.pop()}else{const r=t.attack==="acid"?t.end:t;i.push(r.x,0,r.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;if(t.attack==="fan"||t.attack==="slash"){i.part(t.attack,s,0,.021,0,o,1,o);for(const a of[-1,1])i.push(0,0,0,a*t.angle/2),i.box(_a,0,.032,o/2,.038,.01,o),i.pop()}else i.part("danger",s,0,.022,0,o,1,o),i.part("gleam",n?wi:_a,0,.023,0,o,1,o);i.pop()}}function ev(i,t,e,n){const s=Math.atan2(-t.aim.x,-t.aim.z),r=t.kind==="king";if(t.mode==="burrow"||t.mode==="emerge"||t.mode==="break"){const a=t.r*(1+.16*Math.sin(12*e));i.part("gleam",7488561,t.x,.021,t.z,a,1,a);for(let c=0;c<7;c++)i.part("rock",7885619,t.x+a*Math.cos(4*c),.06+.13*Math.sin(8*e+c),t.z+a*Math.sin(4*c),a*.22);if(t.mode==="burrow")return}t.mode==="tell"&&tv(i,t,n);const o=t.mode==="tell"?-.18:t.mode==="recover"?.11:0;if(i.push(t.x,t.mode==="emerge"?-Math.max(0,(t.until-n)/60):0,t.z,s,t.elite?r?2.23:1.55:t.r*6.79,o),t.elite){if(qu(i,e,t.hurt>3?[11300940,16768412]:r?[3220257,t.phase===1?5522237:8862760]:[5713953,9324848],e*11,t.mode==="charge"?1:.42),r){for(const a of[-1,1])t.phase===1?(i.box(12949606,a*.119,.405,.13,.027,.026,.241,.04,-a*.27,-a*.37),i.box(13412725,a*.073,.397,-.192,.024,.026,.147,-.29,a*.21)):i.box(15899477,a*.107,.404,.124,.026,.027,.124,0,a*.33,-a*.43),i.part("cone",10779472,.184*a,.391,-.11,.062,.229,.061,-.34,0,-a*.54),i.part("gem",16028994,.132*a,.267,-.341,.035,.02,.036);i.part("horn",3418151,0,.147,-.558,.182,.394,.333),i.box(11440741,0,.461,-.863,.071,.048,.073,.37)}}else{if(ju(i,e+t.id),t.kind==="guard"){i.part("neck",9519145,0,.112,-.07,.081,.068,.092);for(const a of[-1,1])i.line(12683345,.04*a,.087,-.136,.024*a,.163,-.218,.023,!0)}t.kind==="spit"&&(i.part("gem",7636789,0,.133,.112,.086,.087,.096),i.part("rock",14143621,0,.203,.113,.042)),i.shadow(0,0,.13,.2)}i.pop()}function nv(i,t,e,n){for(const r of t.items){if(r.taken||!n(r.x,r.z))continue;const o=r.kind==="hen"||r.type==="animal",a=!o&&r.type!=="food",c=a?.066+.045*Math.sin(4*e+r.id):0;a&&(i.part("gleam",t.player.u>=r.need?wi:9664072,r.x,.022,r.z,.449,1,.449),i.shadow(r.x,r.z,.48,.48)),i.push(r.x,c,r.z,o?r.angle:a?.37+.32*Math.sin(e+r.id):r.id*1.71,o||a?rl(r.kind):1),a||i.shadow(0,0,r.r*1.3,r.r*1.61),o?Nn(i,r.kind,e+r.id,r.kind==="hen"&&t.henState!=="idle"?1:.13,!!t.peck,t.henState==="flee"&&r.kind==="hen"):a?bc(i,r.kind,e):Co(i,r.kind),i.pop()}for(const r of t.horde.list)n(r.x,r.z,r.elite?8:1)&&ev(i,r,e,t.tick);let s=0;for(const r of t.fire.shots){const o=r.kind,a=Math.atan2(-r.d.x,-r.d.z),c=r.age/r.life;if(!(r.age>r.life))if(o==="venom"||o==="hive"){if(++s>5)continue;i.push(r.x,.49+.196*Math.sin(e*12+r.index),r.z,a,1.37),ol(i,e+.31*r.index),o==="venom"&&i.part("gem",10004794,0,0,.095,.059),i.pop()}else if(o==="hen"||o==="bombEgg"){i.push(r.x,.364+(o==="hen"?.22*Math.max(0,1-c):1.42*Math.sin(At*c)),r.z,a,o==="hen"?1:1.54),i.orb(wi,0,0,0,.063,.068,.095);for(const l of[-1,1])i.line(wi,.027*l,0,.11,.03*l,0,.57,.013,!0);o==="bombEgg"&&i.line(Q_,0,.04,0,.074,.166,0,.014),i.pop()}else{const l=!!r.speed;i.push(r.x,l?0:.27+1.4*Math.sin(c*At),r.z,a+At/2,l?.68:.54),bc(i,o,e*4),i.pop()}}for(const r of t.fire.flashes){const o=r.life/r.total,a=r.r*(1-.48*o);if(r.kind==="hit"){const c=r.r*(.85+.58*o)*Math.min(1,3*o);i.part("glint",12934194,r.x,.334,r.z,c,c,1,-.88,0,.29),i.part("glint",16773045,r.x,.357,r.z,c*.75,c*.75,1,-.88,0,.27);for(let l=0;l<4;l++){const h=l*1.64+r.x,u=r.r*(1.12+(1-o)*1.61);i.part("rock",l%2?16768138:9851953,r.x+Math.cos(h)*u,.23+.23*(1-o),r.z+Math.sin(h)*u,.052*o)}}else if(r.kind==="rod"||r.kind==="storm"){const c=r.to;let l=r.x,h=r.z;for(let u=1;u<=5;u++){const f=r.x+(c.x-r.x)*u/5+(u<5?.096*Math.sin(u*4):0),d=r.z+(c.z-r.z)*u/5;i.line(16772516,l,.39,h,f,.39,d,.024*o+.006),l=f,h=d}}else{const c=r.kind==="mushroom"||r.kind==="venom",l=c?9146439:r.kind==="barrel"||r.kind==="bombEgg"?13723437:wi;i.part("gleam",l,r.x,.04,r.z,a,1,a),(c||l!==wi)&&i.part("danger",l,r.x,.028,r.z,a,1,a);for(let h=0;h<12;h++){const u=h*At/6+o;i.part("leaf",l,r.x+a*Math.sin(u),.099+.39*o,r.z+a*Math.cos(u),.033,.052,.26*o,0,u+(r.kind==="wind"?At/2:0))}}}if(t.player.immune&&t.player.immune<60&&t.tick%12<7){const r=t.player;i.part("gleam",wi,r.x,.033,r.z,r.r*1.04,1,r.r*1.04)}}const Mi=74;function iv(){const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d"),e=an(47);t.fillStyle="#74502c",t.fillRect(24,0,80,512);for(let s=0;s<520;s++){t.globalAlpha=.24+e()*.54;const r=e()>.5?12+e()*14:99+e()*14;t.fillRect(r,e()*546-32,1+e()*6,2+e()**3*62)}t.globalCompositeOperation="destination-out";for(let s=0;s<380;s++)t.globalAlpha=.06+e()*.23,t.fillRect(e()*128,e()*572-60,.6+e()*6,2+e()*59);const n=new Xc(i);return n.colorSpace=sn,n.wrapT=tr,n}class sv{points=[];geo=new Ne;pos=new $e(new Float32Array(Mi*6),3);uv=new $e(new Float32Array(Mi*4),2);color=new $e(new Float32Array(Mi*8),4);mesh=new Ze(this.geo,new Hi({map:iv(),vertexColors:!0,transparent:!0,opacity:.58,side:dn,depthWrite:!1}));constructor(){this.geo.setAttribute("position",this.pos),this.geo.setAttribute("uv",this.uv),this.geo.setAttribute("color",this.color);const t=[];for(let e=2;e<Mi*2;e+=2)t.push(e-2,e-1,e,e,e-1,e+1);this.geo.setIndex(t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2}update(t,e,n,s,r){if(r&&(this.points=[]),s&&this.points.length===0)for(let o=Mi-1;o>=0;o--){const a=o/(Mi-1);this.points.push({x:t-6.29*a+1.58*Math.sin(a*3.82)*a,z:e+4*a+6*a*a,r:.56,d:(1-a)*12})}if(!s){const o=this.points.at(-1),a=o?Math.hypot(t-o.x,e-o.z):0;(!o||a>.096)&&(this.points.push({x:t,z:e,r:n*.84,d:(o?.d??0)+a}),this.points.length>Mi&&this.points.shift())}for(let o=0;o<this.points.length;o++){const a=this.points[o],c=this.points[o-1]??a,l=this.points[o+1]??a,h=l.x-c.x,u=l.z-c.z,f=o/(this.points.length-1||1),d=a.r*(.31+.53*f)/(Math.hypot(h,u)||1);for(let g=0;g<2;g++){const x=2*o+g,m=(g*2-1)*d;this.pos.setXYZ(x,a.x+u*m,.006,a.z-h*m),this.uv.setXY(x,g,a.d*.47),this.color.setXYZW(x,1,1,1,Math.sqrt(f))}}this.geo.setDrawRange(0,Math.max(0,this.points.length-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=this.color.needsUpdate=!0}}const rv=new L(7.25,8.9,-2.84);class ov{scene=new D0;cam=new tl(-4,4,4,-4,.1,120);renderer;sun=new Sp(16774633,3.06);grass=Bh(!1);road=Bh(!0);farmSet=wa(!1).filter(t=>!tu(t)&&Math.abs(t.x)<12&&Math.abs(t.z)<16);trackSet=wa(!0);p=new p_;trail=new sv;staged=!1;w=0;h=0;span=0;time=0;fixture=!1;low=!1;race=!1;dust=[];rnd=an(1022);lastDust=0;constructor(t){this.renderer=new o_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ic,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=.36,Object.assign(this.sun.shadow.camera,{near:.2,far:85}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.015,this.scene.background=new Kt(11642472),this.scene.add(this.p.group,this.trail.mesh,this.grass,this.road,new vp(16774887,16768188,1.16),this.sun,this.sun.target),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.low?1:1.5)),this.renderer.setSize(this.w,this.h,!1),this.span=0}quality(t){this.low=t,t&&(this.dust.length=0),this.sun.castShadow=!t,this.renderer.shadowMap.enabled=!t,this.scene.traverse(e=>{e instanceof Ze&&(e.material.needsUpdate=!0)}),this.resize()}effect(t){if(this.low||!["kill","pickup","bonus","hen","break","won","fuse","ouch","repel","spill"].includes(t.kind))return;const e=t.kind==="hen";for(let n=0;n<(["won","break","fuse","spill","repel"].includes(t.kind)?25:e?7:5);n++)this.dust.push({x:t.x,z:t.z,vx:this.rnd()*3-1.5,vz:this.rnd()*3-1.5,y:.5+this.rnd()*.6,t:0,color:e?16777215:t.kind==="kill"||t.kind==="break"||t.kind==="spill"?7815975:15189123})}project(t,e,n){const s=new L(t,e,n).project(this.cam);return{x:(s.x+1)*.5*this.w,y:(1-s.y)*.5*this.h}}render(t,e,n){const s=this.p,r=t.player,o=t.phase==="ready",a=this.w/this.h,c=t.mode==="downhill"&&!o,l=this.race!==c||!this.span||o;this.race=c,this.time+=e;const h=this.time;(o||l)&&(this.dust.length=0);const u=!!(t.horde.king||t.world.chief),f=c?Math.max(Tn.escape.minWidthM,a*Tn.escape.heightM):o?Math.max(Tn.ready.minWidthM,a*Tn.ready.heightM):this.fixture?Math.max(Fn.minWidth,r.r*2/Fn.diameterRatio,a*9.8):u?Math.max(Fn.bossWidth,a*14.8,r.r*7.6):Math.max(a>1?a*14.7:0,Fn.minWidth,Tn.wide.minWidthM,r.r*2/Fn.diameterRatio,r.r*Tn.wide.widthPerRadius,a*(Tn.wide.heightM+r.r*Tn.wide.heightPerRadius)),d=t.encounters.traffic.charge,g=d?Math.max(f,16,a*15.4):r.flight||r.wind>=12?Math.max(f,13.5,a*13):f;this.span=l||this.staged?g:this.span+(g-this.span)*(1-Math.exp(-e/(d?.2:r.wind||r.flight?.age?.14:u?.2:Fn.zoomSec)));const x=this.span,m=x/a,p=(c?Tn.escape.pitchDeg:o?Tn.ready.pitchDeg:Fn.pitch)*At/180,y=o?a>1?.49:.556:c?t.result?.end==="home"?.54:.622:Fn.target[1],E=!c&&r.speed>.03?Math.min(x*.041,.34)*Zt(r.speed/2,0,1):0,M=r.flight?.home??r,A=c?0:(r.x+M.x)*.5+(r.flight?0:E)*r.fx-(o?0:(Fn.target[0]-.5)*x),T=(r.z+M.z)*.5-(y-.5)*m/Math.sin(p)+(r.flight?0:E)*r.fz,R=o?1:r.r;this.trail.update(r.x,r.z,r.r,o||this.fixture,o!==this.staged||l&&!o),this.staged=o,Object.assign(this.cam,{left:-x/2,right:x/2,top:m/2,bottom:-m/2}),this.cam.position.set(A,R+40*Math.sin(p),T+40*Math.cos(p)),this.cam.lookAt(A,R,T),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.sun.target.position.set(A,0,T),this.sun.position.copy(rv).multiplyScalar(2.36).add(this.sun.target.position);const D=Math.max(x*.68,m*.94,5);Object.assign(this.sun.shadow.camera,{left:-D,right:D,top:D,bottom:-D}),this.sun.shadow.camera.updateProjectionMatrix(),this.road.visible=c,this.grass.visible=!c,this.grass.position.set(Math.round(A/24)*24,0,Math.round(T/32)*32),s.reset();const S=(_,C,N=1)=>Math.abs(_-A)<x*.5+N&&Math.abs(C-T)<m*.5/Math.sin(p)+N;if(o||this.fixture)U_(s,h,x,m,p,T,R,this.fixture);else for(const _ of c?this.trackSet:this.farmSet)S(_.x,_.z,_.kind==="rock"?.9:_.size*2.6)&&Ac(s,_,r.x,r.z,t);if(!c&&!o){if(!this.fixture)for(const _ of t.harvest.pieces)!_.gone&&S(_.x,_.z,_.size*2.65)&&Ac(s,_,r.x,r.z,t);this.fixture||J_(s,t,h,S),nv(s,t,h,S)}if(c&&I_(s,t,h),L_(s,r,h,t.tick,n,o?1:0,t.slots),!this.low){if(this.lastDust>h&&(this.lastDust=h),o)for(let _=0;_<9;_++){const C=(h*.59+_*.11)%1;s.part("rock",15718820,r.x-1.56-C*1.32,.076+C*.249,r.z+1.41+C*1.21+.137*Math.sin(32*C+_),.15*(1-C),.128*(1-C),.134*(1-C),_,h)}if(!r.flight&&r.speed>1&&h-this.lastDust>(r.boost?.024:.098)&&!t.result){this.lastDust=h;const _=Es(r.r)+He*.46;for(const C of[-1,1])this.dust.push({x:r.x-r.fx*_-r.fz*C*(.34*He),z:r.z-r.fz*_+r.fx*C*(.34*He),vx:C*.51,vz:-r.fz*.46,y:.035,t:0,color:15587240})}this.dust=this.dust.filter(_=>_.t<.54);for(const _ of this.dust){_.t+=e,_.x+=_.vx*e,_.z+=_.vz*e;const C=Zt(1-_.t/.54,0,1),N=_.y+_.t*(_.y>.1?3.6-_.t*5:.46);_.color===16777215?s.orb(_.color,_.x,N,_.z,.05*C,.158*C,.034*C,h,_.t,h*6):s.part("gem",_.color,_.x,N,_.z,.092*C)}}s.flush(),this.renderer.render(this.scene,this.cam)}}const En={hen:'<path d="M6 20l8 5-4-9 10 6 8 1 7-13 4 1 2-5 3 5 4 2-4 4-3 18-6 5-1 5 5 2h-9v-6h-5l-2 4 3 2h-8l3-8-6-4-9-3 5-1-9-7 8 3Z"/><circle cx="40" cy="14" r="1.4" fill="#453021"/>',hive:'<path d="M15 11q11-15 22 0zm-5 9 4-7h24l4 7zM7 29l2-7h34l2 7zM6 38l1-7h38l1 7H35q-3-10-8 0zm0 2h21v6H6zm29 0h11v6H35z"/>',barrel:'<path d="M10 9q16-8 32 0v5H10zm0 8h32v16H10zm0 19h32v7q-15 6-32 0z"/>',mushroom:'<path d="M5 27C0 7 47-9 48 27q-6 5-14 2l-3-4H20l-2 4q-10 3-13-2ZM21 28h10l3 17-17 1Z"/><circle cx="18" cy="16" r="4" fill="#79543a"/><circle cx="34" cy="21" r="3" fill="#79543a"/>',cactus:'<path d="M20 46V35H8V17h7v10h5V8q5-10 11 0v12h6V11h7v17H31v18Z"/>',wheel:'<circle cx="26" cy="26" r="18" stroke="currentColor" stroke-width="6" fill="none"/><path stroke="currentColor" stroke-width="4" d="M26 9v34M9 26h34M14 14l24 24M38 14 14 38"/>',mill:'<path d="M23 26 8 17 17 4l10 18 10-15 11 10-18 9 15 10-10 11-9-17-9 15-12-10zm1 4h4v19h-4Z"/>',rod:'<path d="M28 3 10 28h12l-4 21 25-31H30l8-15Z"/>',reach:'<path fill="none" stroke="currentColor" stroke-width="9" d="M12 8v20a14 14 0 0 0 28 0V8"/>',speed:'<path d="M17 8h15l-3 18q16-1 17 14H11Zm-11 9h11v4H6zm-3 8h13v4H3z"/>',shell:'<path d="M26 4 45 12q1 25-19 36Q6 38 7 12Z"/>',breath:'<path d="M6 11h29v6H6zm0 12h40v6H6zm0 12h23v6H6Z"/>',drift:'<path d="M7 26A19 19 0 1 1 31 45l-1-8a11 11 0 1 0-15-11h8L11 40 1 26Z"/>',aim:'<circle cx="26" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 2h4v15h-4zm0 33h4v15h-4zM2 24h15v4H2zm33 0h15v4H35z"/>',plus:'<path d="M21 7h10v14h14v10H31v14H21V31H7V21h14Z"/>',bite:'<path d="M25 2l7 15 16-4-10 14 10 13-17-3-5 13-6-13-16 5 9-15L5 11l15 6z"/>'};En.cool=En.rod;En.bombEgg='<path d="M18 13 Q27 3 34 14 C52 46 5 51 14 21Z"/><path stroke="currentColor" stroke-width="4" fill="none" d="M25 15Q25 1 38 6"/>';En.venom=En.hive+'<path d="M5 18Q20-13 47 17Z"/>';En.storm=En.mill+'<path d="M20 2h12l-3 19H18L7 37l22-12Z"/>';En.spike=En.wheel+'<path stroke="currentColor" stroke-width="4" d="M26 0v8m0 36v8M0 26h9m34 0h9M7 7l6 6m26 26 6 6M7 45l6-6m26-26 6-6"/>';const Oi=i=>'<svg aria-hidden="true" viewBox="0 0 52 52" fill="currentColor">'+(En[i]||En.plus)+"</svg>",Di=i=>"★".repeat(i),us=(i,t,e,n=i,s=!1)=>'<button class="card" data-action="pick-'+i+'" '+(s?"disabled":"")+">"+Oi(n)+"<span>"+t+"<small>"+e+"</small></span><b>›</b></button>",ro=(i,t)=>'<button class="link" data-action="'+i+'">'+t+"</button>",va={xp:"转为 8 经验",heal:"恢复 15 生命",life:"生命上限 +5 并恢复 5 点",power:"全武器直伤 +3%",coins:"本局额外 5 金币"},Ma=(i,t)=>{const e=Te(i);return(e.count[t-1]>1?e.count[t-1]+" × ":"")+e.hit[t-1]+" 伤害 · "+e.cd+" 秒"};function rf(i,t){const e=bo(i),n=e.rankValues[t-1];return i==="reach"?"拾取距离 +"+n+" 米":i==="breath"?"滚动 "+n+" 米蓄满":i==="cool"?"冲刺冷却 "+n+" 秒":e.unit.replace(" %","")+n+"%"}function av(i,t){if(va[t])return us(t,t==="xp"&&i.level===Nt.xpByLevel.length?va.coins:va[t],t==="xp"?"不占武器槽":"立即生效");const e=i.player,n=i.owned(t),s=Wt.weapons.find(l=>l.id===t);if(!n&&!s){const l=e.passives[t]||0;return us(t,bo(t).name+"　"+(l?"Ⅰ → Ⅱ":"Ⅰ"),rf(t,l+1))}const r=i.mate(t);if(!n&&s)return us(t,s.name+"　"+De(s.needU)+" kg",s.effect,t,s.needU>e.u);if(!n)throw Error("Missing weapon "+t);const o=Te(n.kind),a=n.rank,c=r&&n.kind===t?" · 配 "+Te(r).name:"";return us(t,o.name+"　"+a+" → "+(a+1)+" 星",o.hit[a-1]+" → "+o.hit[a]+" 伤害"+(o.count[a]>1?" × "+o.count[a]:"")+c,n.kind)}function cv(i){if(i.prompt==="evolve")return'<div class="mutate"><small>'+dr[i.evolutions.length]+" kg　·　第 "+(i.evolutions.length+1)+" 次</small><h2>粪球进化</h2><p>任选一项，本局生效，不占武器槽</p></div>"+i.cards.map(s=>{const r=s,o=Ui[r],a=i.player.forms[r]+1;return us(s,o.name+(a===2?" · 强化":""),Kh(r,a),o.icon)}).join("");const t=i.incoming;if(i.prompt==="fusion"){const n=Wt.fusions.find(o=>o.id===i.fusion),s=i.pair(n.id).map(o=>i.slots[o]),r=s[0].rank+s[1].rank-3;return'<h2>武器融合</h2><div class="parts">'+s.map(o=>"<span>"+Oi(o.kind)+Te(o.kind).name+" "+Di(o.rank)+"</span>").join("<b>+</b>")+'</div><div class="upgrade">'+Oi(n.id)+"<h3>"+n.name+" "+Di(r)+"</h3><p>"+Ma(n.id,r)+"</p><small>"+n.effect+'</small></div><button class="cta" data-action="pick-fuse">融合并腾出一格</button>'+ro("pick-later","稍后融合")}if(i.prompt==="swap"){const n=Te(t);return"<h2>武器槽已满</h2><p>"+n.name+" · "+Ma(t,1)+"</p><small>"+n.effect+"</small>"+i.slots.map((s,r)=>s?us("swap"+r,"替换 "+Te(s.kind).name+" "+Di(s.rank),Ma(s.kind,s.rank)+(Qs(s.kind)?"":" · 将失去融合效果"),s.kind):"").join("")+ro("pick-xp",i.level===Nt.xpByLevel.length?"换取 5 金币":"转为 8 经验")+ro("pick-leave","留在原地")}const e=i.prompt==="box";return"<h2>"+(e?"补给箱":"升级 · Lv."+(i.spent+2))+"</h2><p>"+(e?"任选一项，重量不足可稍后再来":"选择一项强化")+"</p>"+i.cards.map(n=>av(i,n)).join("")+(e?ro("pick-leave","稍后再来"):"")}function lv(i){const t=Wt.fusions.map(n=>{const s=i.slots.find(l=>l?.kind===n.id),r=i.pair(n.id).length>0,o=n.pair.map(l=>{const h=i.owned(l);return Te(l).name+(h?" "+Di(h.rank):" "+De(Wt.weapons.find(u=>u.id===l).needU)+" kg")}).join(" + "),a=n.pair.find(l=>!i.owned(l)&&i.items.some(h=>h.kind===l&&!h.taken)),c=r?"fuse-"+n.id:a?"track-"+a:"";return'<button class="card" '+(!c||i.phase!=="farm"?"disabled":'data-action="'+c+'"')+">"+Oi(n.id)+"<span>"+n.name+(s?" "+Di(s.rank):"")+"<small>"+o+"</small><small>"+n.effect+"</small></span><b>"+(r?"融合":s?"已装":a&&i.phase==="farm"?"寻路":"")+"</b></button>"}).join(""),e=Object.entries(i.player.passives).map(([n,s])=>"<small>"+bo(n).name+" "+Di(s)+"　"+rf(n,s)+"</small>").join("");return"<h2>融合配方</h2><p>两件都升到二星即可融合</p>"+t+"<h3>被动能力</h3>"+(e||"<small>升级时可选择，最多四种</small>")+'<button class="cta" data-action="back">'+(i.phase==="farm"?"继续战斗":"返回首页")+"</button>"}function hv(i){const t=dr[i.evolutions.length],e=$h.filter(n=>i.player.forms[n]).map(n=>{const s=i.player.forms[n];return'<div class="gene">'+Oi(Ui[n].icon)+"<span>"+Ui[n].name+" "+Di(s)+"<small>"+Kh(n,s)+"</small></span></div>"}).join("");return"<h2>吞噬与进化</h2><p>"+De(i.player.u)+" kg　·　"+(t?"下次进化 "+t+" kg":i.player.frenzy?"暴走中":"1000 kg 暴走")+"</p>"+e+'<h3>后脚踹球</h3><small>轻点冲刺。按住右下按钮或空格，用摇杆或方向键瞄准，松开踹球。蓄满可打断冲锋，向前追能更快接回球。</small><h3>牛群与拖拉机</h3><small>黄线会预判去向，红线锁定后立刻转向，冲刺起步可侧闪。也可以在黄线出现时按住蓄力，对准来袭方向蓄满松开。迎击能震伤周围敌人，立即重置冷却并恢复 2 HP。整轮无伤避开或击退，恢复 5 HP。</small><small>暴走也挡不住冲撞。每次撞击会损失生命和重量，5 秒内滚过金光粪块可捡回一半重量。</small><h3>领地首领</h3><small>开局满 20 秒且已在同一地形活动 7 秒后，首领会在突袭间隙出现。击败后需等 26 秒才能遇到下一位。击败可拿补给箱，每种首领每局仅可击败一次。离开过远会脱战。</small><small>牧场 · 金角羊王冲撞后震地。<br>松林 · 裂林獠王连续转向，狂暴后连冲三次。<br>赤岩坡 · 熔背蝎后喷洒毒液，穿过落点间隙。<br>湿地 · 深潭鳄王潜入水中，扑咬后会扫尾。</small><small>首领蓄势时能抵挡部分自动火力，满力球能打断冲锋。抓住破绽反击。被攻击会损失生命和重量，已有进化保留。</small><h3>无界田野</h3><small>向任意方向滚动，穿过松林、赤岩坡和湿地。避开荆棘、冒火的裂口和减速的酸沼。红围巾公羊低头时，冲刺或踹球可以把它击退。剩余 1 分钟时铁角王在附近出现。</small><h3>冰雹暴雨</h3><small>红圈收满前离开落点。冰雹会砸伤球体，蓝色积水会冲掉重量。雨中更容易打滑，拾取范围也会变大。</small><h3>田野食谱</h3><small>25 kg 草垛　·　40 kg 麦田　·　50 kg 羊<br>100 kg 散养牛和木车　·　200 kg 栅栏、树和风车<br>500 kg 农舍和停放的拖拉机　·　1000 kg 暴走</small><small>冲刺或踹球可提前撞碎物体，获得一半重量。大建筑至少需 250 kg。火药桶会连爆。三连撞剩余冷却减半，五连撞立即重置。</small><h3>进化机会</h3><small>50、120、250、500 kg 各选一次，可叠加两级。暴走后移动加速，碾压伤害提高一半。</small><button class="cta" data-action="back">'+(i.phase==="ready"?"返回首页":"继续战斗")+"</button>"}const lt=i=>document.getElementById(i),uv='<svg viewBox="0 0 40 40" fill="currentColor"><rect x="9" y="8" rx="3" width="8" height="24"/><rect x="23" y="8" rx="3" width="8" height="24"/></svg>',Xh=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),Yh=i=>(i/gs).toFixed(2)+" 秒",nn=(i,t)=>'<div class="row">'+i+"<b>"+t+"</b></div>",fv={home:"冲线成功！",broken:"球撞碎了",caught:"被拖拉机追上了",timeout:"时间到了"};function fn(i,t,e="cta"){return'<button data-action="'+i+'" class="'+e+'">'+t+"</button>"}const ya='<i class="coin"></i>';class dv{constructor(t){this.profile=t}profile;menu="";preview="";toast=0;duration=0;signals=[];state="";gain;comboUntil=0;hinted=!1;cash=-1;beltKey="";damage=[];bindBelt(t,e){Array.from(lt("belt").children).forEach((n,s)=>{let r=0;n.addEventListener("pointerdown",()=>r=performance.now()),n.addEventListener("click",()=>{const o=t(),a=o.slots[s];if(this.menu||o.mode==="downhill"||o.result)return;if(!a){e("recipes");return}const c=Qs(a.kind),l=o.mate(a.kind);if(c&&o.pair(c.id).length){o.reopen(c.id),e("cards");return}l&&!o.owned(l)&&performance.now()-r>=380?(o.tracked=l,this.alert("寻找"+Te(l).name+" · "+Te(a.kind).name+"可合成"+c.name)):e("recipes")})})}reset(){this.gain=void 0,this.comboUntil=0,this.hinted=!1,this.state="",this.beltKey="",this.duration=0,this.damage=[],document.querySelectorAll(".pop,.spark").forEach(t=>t.remove());for(const t of this.signals)t.hidden=!0}message(t,e=2.35){lt("tip").textContent=t,this.duration=e}alert(t){clearTimeout(this.toast),lt("alert").textContent=t,this.toast=window.setTimeout(()=>lt("alert").textContent="",2400)}menuFor(t,e){const n=this.profile.data;if(this.menu=t,lt("shade").hidden=!t,lt("panel").className=t,!t){lt("alert").textContent="";return}const s=(o,a=!1)=>"<h2>"+o+"</h2>"+(a?'<button aria-label="关闭" class="circle close" data-action="back">×</button>':"");let r="";if(t==="settings"){r=s(e.phase==="ready"?"游戏设置":"已暂停",!0);for(const[o,a]of[["sound","游戏音效"],["vibrate","震动反馈"],["gesture","单手双推冲刺"],["low","省电画质"]])r+=fn(o,a+'<i class="toggle '+(n[o]?"on":"")+'"></i>',"setting");e.mode==="farm"&&(r+=fn("growth","吞噬与进化指南","link")+fn("recipes","融合配方与被动能力","link")),n.gesture&&(r+="<small>快速回中再向同一方向推满即可冲刺</small>"),r+=fn("back",e.phase==="ready"?"返回首页":"继续游戏"),e.phase!=="ready"&&(r+=fn("quit","退出本局","link"))}if(t==="quit"&&(r=s("退出本局？")+"<p>本局不会获得金币</p>"+fn("back","继续游戏")+fn("reset","确认退出","link")),t==="cards"&&(r=cv(e)),t==="growth"&&(r=hv(e)),t==="recipes"&&(r=lv(e)),t==="skins"){const o=mo.find(a=>a.id===this.preview);r=s("甲壳衣橱",!0)+'<div class="funds">'+ya+n.coins+'</div><div class="samples">';for(const a of mo){const c=Sc[a.id];r+=fn("preview-"+a.id,'<i style="--c:'+("#"+c[0].toString(16).padStart(6,"0"))+";--d:#"+c[1].toString(16).padStart(6,"0")+'"></i>'+a.name,"shell "+(this.preview===a.id?"selected":""))}r+="</div>"+fn("wear",this.preview===n.skin?"已装备":n.unlocked.includes(this.preview)?"装备":ya+o.coins+" 解锁并装备")}if(t==="result"&&e.result){const o=e.result;if(o.mode==="farm"){const a=br[o.cause]??Vs[o.cause]?.[0]??(o.cause==="hen"?"母鸡":o.cause),c=o.loadout.map(l=>l?"<span>"+Oi(l.kind)+Te(l.kind).name+" "+l.rank+" 星</span>":"").join("");r=s(o.end==="won"?"击败铁角王！":o.end==="fallen"?"田野失守":"时间到了")+"<p>生存 "+Xh(o.sec)+"　·　Lv."+o.level+(a?"　·　败于"+a:"")+'</p><div class="finalSet">'+c+"</div>"+nn("击杀",String(o.kills))+nn("吞噬 / 撞碎",o.stats.eaten+" / "+o.stats.smashed)+nn("踹球 / 最高连撞",o.stats.kicks+" / "+o.stats.best)+nn("迎击成功 / 被撞",o.stats.counters+" / "+o.stats.crashes)+nn("完成事件 / 区域首领",o.stats.events+" / "+o.stats.guardians)+nn("承伤 / 损失重量",o.stats.damage+" HP / "+De(o.stats.lostU)+" kg")+(o.forms.length?nn("进化",Array.from(new Set(o.forms)).map(l=>Ui[l].name).join(" · ")):"")+nn("最终重量",De(o.u)+" kg")+nn("田野最佳",De(n.farmBest)+" kg")}else{const a=o.end==="home",c=a?o.hits?"完赛用时":"零碰撞完赛":"已跑路程",l=a?(o.elapsed/gs).toFixed(2)+" <small>秒</small>":o.meters+" <small>m</small>";r=s(fv[o.end])+"<p>"+c+"</p><strong>"+l+"</strong>"+nn("最快完赛",n.downhillBestTicks?Yh(n.downhillBestTicks):"暂未完赛")+nn("金草团",o.bonus+" / "+re.gates.length)+nn("碰撞",o.hits+" / "+re.maxHits)}r+=nn("获得金币",ya+" +"+o.coins)+fn("replay",o.mode==="farm"?"再来一局":"再跑一次")+fn("reset","返回首页","link")}this.profile.failed&&(r+=fn("save","存档写入失败，点击重试","link")),lt("panel").innerHTML=r,lt("panel").scrollTop=0,lt("panel").dataset.choice=e.prompt}event(t,e,n){const s=t.kind;s==="region"&&this.message(Ml[t.delta].join(" · "),2.4);const r=t.source;if(s==="guardian"&&this.message(yi[r]+"出没 · "+ld[r],2.4),s==="repulsed"&&this.message("击退"+br[r]+"！",.85),s==="enrage"&&this.message(yi[r]+"狂暴！",1.4),s==="trophy"&&this.message("击败"+yi[r]+" · 拾取补给箱",2.5),s==="retreat"&&this.message(yi[r]+"离开了",1.2),s==="erode"&&t.source==="wash"&&this.message("雨水冲刷  "+De(t.delta)+" kg · 离开积水",1.12),s==="ouch"&&t.source in br){this.comboUntil=e.tick+65;const o=e.events.find(a=>a.kind==="erode"&&a.source===t.source)?.delta;lt("combo").textContent=(e.world.chief?.id===t.id?e.world.chief.name:br[t.source])+"  "+t.delta+" HP"+(o?"  "+De(o)+" kg":""),lt("combo").classList.add("impact")}if((s==="eat"||s==="smash")&&this.message((s==="smash"?"撞碎":"吞下")+ri[t.source].name+"　+"+De(t.delta)+" kg",.95),s==="locked"&&this.message(ri[t.source].name+"需 "+De(t.delta)+" kg"+(t.delta<=2e3?" · 可以踹碎":""),1.18),s==="evolved"&&this.message(Ui[t.source].name+"进化成功",1.4),s==="frenzy"&&this.message("1000 kg 暴走！移速和碾压伤害提升"),s==="counter"&&this.message("完美反击！冲锋已打断",1.28),s==="catch"&&t.delta>=3&&this.message(t.delta>=5?"五连撞 · 踹球已就绪":"三连撞 · 剩余冷却减半",1.35),s==="bank"&&this.message("反弹！",.55),s==="reward"&&this.message("事件完成 · "+Vs[t.source][0]+(t.delta?"　+"+t.delta+" HP":""),1.33),s==="stolen"&&this.message("丢失 "+De(-t.delta)+" kg · 追上夺回",1.4),s==="robbed"&&!e.events.some(o=>o.kind==="stolen")&&this.message("粮袋被抢！追上拿补给",1.35),(s==="spill"||s==="sidestep"||s==="repel")&&(this.comboUntil=e.tick+(s==="spill"?84:61),lt("combo").textContent=s==="spill"?(t.source==="tractor"?"拖拉机":"牛群")+"  "+(e.events.find(o=>o.kind==="ouch"&&o.source===t.source)?.delta??"")+" HP"+(t.delta?"  "+De(t.delta)+" kg":""):s==="sidestep"?"极限侧闪！":t.delta?"迎击成功  +"+t.delta+" HP":"迎击成功！",lt("combo").classList.toggle("impact",s==="spill")),s==="combo"&&!e.events.some(o=>o.kind==="repel"||o.kind==="spill")&&(lt("combo").classList.remove("impact"),this.comboUntil=e.tick+61,lt("combo").textContent=t.delta+" 连撞！"),s==="hit"){const o=this.damage.find(a=>a.id===t.id&&a.until-e.tick>22);o?o.n+=t.delta:this.damage.push({x:t.x,z:t.z,id:t.id,n:t.delta,until:e.tick+30,priority:t.source==="king"||t.source==="horn"});return}if(s==="kill"&&t.delta&&!n.low&&document.querySelectorAll(".spark").length<8){const o=n.project(t.x,.23,t.z),a=document.createElement("i");a.className="spark",a.style.left=o.x+"px",a.style.top=o.y+"px",lt("hud").append(a),a.onanimationend=()=>a.remove()}if(!(s==="ouch"&&t.source)){if(["pickup","hen","bonus","ouch"].includes(s)){if(t.delta>0&&this.gain&&e.tick-this.gain.tick<13&&this.gain.el.isConnected){this.gain.total+=t.delta,this.gain.el.textContent="+"+De(this.gain.total)+" kg";return}const o=document.createElement("div");t.delta>0&&(this.gain={tick:e.tick,total:t.delta,el:o}),o.className="pop"+(t.delta<0?" hurt":""),o.textContent=(t.delta>0?"+":"")+(s==="ouch"&&e.mode==="farm"?t.delta+" HP":De(t.delta)+" kg"),lt("hud").append(o),o.onanimationend=()=>o.remove()}if(s==="attach"){const o=Te(t.source);this.message(o.name+" · "+(t.source==="hen"?"自动投蛋，右前方找蜂窝":t.source==="hive"?"自动派蜂，点武器槽查看融合":o.effect),t.source==="hive"?2.4:1.85),t.source==="hen"&&e.items.some(a=>!a.taken&&a.kind==="hive")&&(e.tracked="hive")}s==="need"&&this.message("还差 "+De(t.delta)+" kg",.85),s==="fuse"&&this.message("融合成功 · "+Te(t.source).name),s==="star"&&this.message(Te(t.source).name+" · "+t.delta+" 星",1.1),s==="king"&&this.message("铁角王出战 · 满力踹球打断冲锋",2.5),s==="break"&&this.message("铁角王破甲 · 小心连续冲锋"),s==="warning"&&this.message("拖拉机快追上了！"),s==="elite"&&this.message("独角仙出现 · 击败后掉落补给箱"),s==="patch"&&this.message("草粪团出现 · "+(t.x<-1?"西侧":t.x>1?"东侧":"北侧")+"田野",1.5),s==="support"&&this.message("补给指引 · "+Te(t.source).name),s==="kill"&&t.source==="horn"&&(this.message("独角仙倒下 · 滚向补给箱"),e.tracked="box"),s==="volley"&&this.message("冲刺齐射",.64)}}update(t,e,n){const s=t.player,r=t.phase==="ready",o=t.phase==="escape",a=t.phase==="farm";this.state!==t.phase&&(this.state=t.phase,document.body.dataset.state=t.phase,lt("pause").innerHTML=uv,lt("pause").setAttribute("aria-label",r?"设置":"暂停"),r&&(lt("farmNote").textContent="无限地图 · "+Wt.clock.endSecond/60+" 分钟",lt("raceNote").textContent=this.profile.data.downhillBestTicks?"最佳 "+Yh(this.profile.data.downhillBestTicks):re.lengthM+" 米 · 30 秒")),this.cash!==this.profile.data.coins&&(this.cash=this.profile.data.coins,lt("cash").textContent=String(this.cash));const c=(O,W)=>{O.textContent!==W&&(O.textContent=W)},l=lt("timer").lastElementChild,h=Xh(t.remaining);l.textContent!==h&&(l.innerHTML=h.slice(0,3)+"<span>"+h.slice(3)+"</span>"),lt("timer").classList.toggle("late",a&&t.remaining<=10);const u=Nt.xpByLevel,f=u[t.level-1],d=u[t.level],g=!d,x=o?Math.ceil(Math.max(0,re.lengthM-t.s-1e-8))+" m":g?"MAX":"Lv."+t.level;c(lt("level"),x),c(lt("mass"),De(s.u)+" kg");const m=o?t.s/re.lengthM:g?1:(t.xp-f)/(d-f);lt("weight").firstElementChild.style.width=Zt(m*100,0,100)+"%";const p=o?"剩余 "+x:g?"MAX":t.xp-f+" / "+(d-f)+" XP";c(lt("weight").lastElementChild,p),lt("weight").title=p;const y=t.world.chief,E=t.horde.king??y;if(lt("king").hidden=!a||!E,a&&E&&(c(lt("king").firstElementChild,(y?y.name+" · "+y.label:"铁角王 · "+(E.phase===1?"重甲":"破甲"))+"　"+Math.max(0,E.hp)+" / "+E.max),lt("king").lastElementChild.firstElementChild.style.width=Math.max(0,E.hp/E.max*100)+"%"),lt("king").classList.toggle("fury",y?.phase===2),lt("region").hidden=!a||e.fixture||!!E||!!t.encounters.active,!lt("region").hidden){const O=Ca[t.world.land];c(lt("region"),Ml[t.world.land][0]+" · "+(t.world.conquered(O)?"已击败"+yi[O]:yi[O]+"领地"))}lt("lights").hidden=!o||!t.countdown,t.countdown&&c(lt("lights").firstElementChild,String(Math.ceil(t.countdown/gs)));const M=t.phase+t.slots.map(O=>O?O.kind+O.rank:"_").join();M!==this.beltKey&&(this.beltKey=M,Array.from(lt("belt").children).forEach((O,W)=>{const X=t.slots[W],j=X?.kind||(r?["hen","hive"][W]:""),H=Qs(j),F=!!H&&t.pair(H.id).length>0,q=j?Te(j).name+(X?" "+X.rank+" 星":"")+(F?" · 点击融合":" · 查看配方"):"查看融合配方";O.setAttribute("title",q),O.setAttribute("aria-label",q),O.className=j?F?"paired":H?"":"fused":"empty",O.innerHTML=j?Oi(j)+'<span class="dots">'+"<i></i>".repeat(X?.rank||2)+"</span>":""}));const A=a&&s.wind>=xs,T=Lc(s),R=t.encounters.active;lt("growth").hidden=!a||e.fixture;const D=dr[t.evolutions.length];c(lt("growth").lastElementChild,D?s.u>=D*10?"准备进化":"进化 "+D+" kg":s.frenzy?"暴走中":"暴走 1000 kg"),lt("combo").hidden=!a||t.tick>=this.comboUntil,lt("encounter").hidden=!a||!R;const S=t.encounters.traffic.charge,_=S?.phase==="tracking";if(lt("encounter").classList.toggle("alarm",!!S&&!_&&!S.outcome),R){const O=Vs[R];c(lt("encounter").firstElementChild,O[0]);const W=S?S.outcome==="hit"?"快捡回金光粪块":S.outcome==="counter"?"迎击成功 · 冷却重置":S.outcome==="evaded"?"成功闪避":_?s.cooldown?"黄线预判 · 等变红":"瞄准来向 · 长按蓄力":A?T===1?"松开迎击！":"蓄满后松开":s.flight?"小心回球":"路线锁定 · 立即变向！":O[1];c(lt("encounter").children[1],W),c(lt("encounter").lastElementChild,S?S.pass+" / "+S.total:Math.ceil((t.encounters.until-t.tick)/60)+"s")}lt("bootLabel").hidden=!a||e.fixture,c(lt("bootLabel"),A?T>=1?"满力 · 松开踹球":"松开踹球 "+Math.round(T*100)+"%":s.flight?s.flight.returning?"接球":"追球":s.cooldown?"冷却中":"长按踹球"),lt("boost").title=a?"轻点冲刺，长按空格或按钮蓄力，松开踹球":"冲刺 · 空格",lt("boost").setAttribute("aria-label",lt("boost").title),lt("boost").classList.toggle("charging",A);const C=lt("boost").lastElementChild;C.style.display=s.cooldown||t.slow?"grid":"none",(s.cooldown||t.slow)&&c(C,(Math.ceil(Math.max(s.cooldown,t.slow)/6)/10).toFixed(1)),lt("boost").classList.toggle("lit",a&&!A&&s.charge>=1),lt("boost").style.setProperty("--fill",(A?T*360:a?s.charge*360:0)+"deg"),lt("edges").classList.toggle("storm",a&&s.rainy),lt("edges").classList.toggle("danger",o&&t.danger||a&&s.hit>0),c(lt("route"),o?"金草团 "+t.bonus.size+" / "+re.gates.length+`
碰撞 `+t.hits+" / "+re.maxHits:""),a&&!this.menu&&(!t.tick&&!this.profile.data.taught&&this.message("滑动推球",1.3),t.tick>0&&t.tick<=6&&!this.profile.data.taught&&this.message("向前滚到 20 kg，再追母鸡",1.8),s.charge>=1&&!t.fire.volleys&&this.duration<=0&&!this.hinted&&t.slots.some(Boolean)&&(this.hinted=!0,this.message("蓄力已满 · 靠近敌人冲刺齐射",2.15))),this.duration-=n,a&&t.tick>=218&&t.tick<=222&&!t.stats.kicks&&this.message("长按冲刺或空格，瞄准后松开踹球",2.9),lt("tip").hidden=this.duration<=0||r||A;let N=0;const B=(O,W,X,j,H=1,F=0)=>{if(X<0||X>e.w||j<0||j>e.h)return;if(!this.signals[N]){const ot=document.createElement("span");lt("signals").append(ot),this.signals.push(ot)}const q=this.signals[N++];q.hidden=!1,q.className=O,c(q,W),q.style.left=X+"px",q.style.top=j+"px",q.style.rotate=F+"rad",q.style.setProperty("--hp",Math.max(0,H)*100+"%")};if(a){const O=e.project(s.x,s.r,s.z),W=s.flight?.home??s,X=e.project(W.x-s.fx*Es(s.r),He*.91,W.z-s.fz*Es(s.r));if(B("hp"+(s.hp<=25?" critical":""),"",X.x,X.y-5,s.hp/s.maxHp),!e.fixture&&(B("life"+(s.hp<=30?" low":""),s.hp+" HP",X.x,X.y-19),S&&!S.outcome)){const F=S.at(0),q=e.project(F.x,S.kind==="tractor"?2.2:1.32,F.z);B("incoming"+(_?" tracking":""),"!",Zt(q.x,19,e.w-19),Zt(q.y,e.h*.23,e.h*.84))}for(const F of t.world.engaged){if(F.hp<=0||F.guardian||F.mode==="emerge")continue;const q=F.submerged?F.end:F,ot=e.project(q.x,F.submerged?.5:1.34,q.z);ot.y<e.h*.17||ot.y>e.h*.83||(F.mode==="tell"?B("beastAlert",F.name+" · "+(F.submerged?"扑咬":F.kind==="scorpion"?"喷毒":"冲撞"),Zt(ot.x,45,e.w-45),ot.y):F.hp<F.max&&B("hp foe","",ot.x,ot.y,F.hp/F.max))}for(const F of t.horde.list)if(F.kind==="horn"){const q=e.project(F.x,.91,F.z);B("hp foe","",q.x,q.y,F.hp/F.max)}for(const F of t.items){if(F.taken||F.type==="food"||F.type==="animal"&&wt(s,F)>s.r+2.1)continue;const q=e.project(F.x,F.kind==="rod"?1.21:.98,F.z);q.x<28||q.x>e.w-28||q.y<.135*e.h||q.y>.85*e.h||F.type==="animal"&&s.u>=F.need||(s.u<F.need?B("need",De(F.need)+" kg",q.x,q.y):(F.type==="box"||F.kind===t.tracked||wt(F,s)<3.15)&&B("need good",F.type==="box"?"补给箱":Te(F.kind).name,q.x,q.y))}if(!e.fixture&&!S&&!s.rainy&&!y){const F=t.harvest.nearby(s,s.r+2.45).filter(q=>Ri(q)>=250&&q.kind!=="keg").sort((q,ot)=>wt(q,s)-wt(ot,s));for(const q of F.slice(0,2)){const ot=e.project(q.x,Math.min(q.size*1.5,1.42),q.z);ot.y<e.h*.18||ot.y>e.h*.78||ot.x<42||ot.x>e.w-42||B("need "+(s.u>=Ri(q)?"good":""),ri[q.kind].name+(s.u>=Ri(q)?" · 可吞":" "+De(Ri(q))+" kg"),ot.x,ot.y)}}const j=t.encounters.target,H=(y?.submerged?{...y.end,kind:y.kind}:y)??(j?{...j,kind:"visitor"}:null)??t.items.filter(F=>F.kind===t.tracked&&!F.taken).sort((F,q)=>wt(F,s)-wt(q,s))[0]??t.horde.list.find(F=>F.kind===t.tracked)??E;if(H){const F=e.project(H.x,.21,H.z);if(F.x<25||F.x>e.w-25||F.y<.16*e.h||F.y>.83*e.h){const q=Math.atan2(F.y-O.y,F.x-O.x),ot=Math.cos(q),zt=Math.sin(q),ne=Math.min((ot<0?O.x-24:e.w-O.x-24)/Math.abs(ot),(zt<0?O.y-e.h*.17:e.h*.8-O.y)/Math.abs(zt));B("guide","➤",O.x+ot*ne,O.y+zt*ne,1,q);const le=(H.kind==="visitor"&&R?Vs[R][0]:void 0)??(y?.kind===H.kind?y.name:void 0)??Te(H.kind)?.name??{king:"铁角王",horn:"独角仙",box:"补给箱"}[H.kind];le&&B("need",le,Zt(O.x+ot*ne,31,e.w-31),O.y+zt*ne+(zt>.3?-20:24))}}this.damage=this.damage.filter(F=>t.tick<F.until);for(const F of this.damage.sort((q,ot)=>Number(ot.priority)-Number(q.priority)||ot.n-q.n).slice(0,6)){const q=e.project(F.x,F.priority?1.28:.55,F.z);q.y>.15*e.h&&B("number",String(F.n),q.x,q.y-(30-F.until+t.tick)*.87)}}for(;N<this.signals.length;N++)this.signals[N].hidden=!0}}const qh="beetleRoll.v2.save",Cc=mo.map(i=>i.id),Zh=()=>({version:2,coins:0,unlocked:[Cc[0]],skin:Cc[0],runs:0,fieldStarts:0,layout:-1,downhillRuns:0,downhillBestTicks:0,wins:0,farmBest:0,bestTime:0,trial:"",credited:[],sound:!0,vibrate:!1,low:!1,gesture:!0,taught:!1});class pv{constructor(t){this.disk=t;try{const e=t.getItem(qh);if(!e){const s=JSON.parse(t.getItem("beetleRoll.save.v1")||"null");if(s)for(const r of["sound","vibrate"])typeof s[r]=="boolean"&&(this.data[r]=s[r]);return}const n={...Zh(),...JSON.parse(e)};if(n.version!==2||!Array.isArray(n.credited)||!Array.isArray(n.unlocked)||!Cc.includes(n.skin)||!n.unlocked.includes(n.skin)||![n.coins,n.runs,n.farmBest,n.wins,n.bestTime,n.downhillBestTicks,n.downhillRuns,n.fieldStarts].every(s=>Number.isSafeInteger(s)&&s>=0)||!Number.isInteger(n.layout)||n.layout<-1||n.layout>=It.layouts.length)throw Error("invalid save");this.data=n}catch{this.failed=!0}}disk;data=Zh();failed=!1;get next(){return(this.data.layout+1)%It.layouts.length}begin(t){this.data.layout=t,this.data.fieldStarts++,this.commit()}commit(){try{this.disk.setItem(qh,JSON.stringify(this.data)),this.failed=!1}catch{this.failed=!0}return!this.failed}reward(t,e){const n=this.data;return!t||n.credited.includes(t)?!1:(n.credited=[t,...n.credited.slice(0,63)],n.runs++,n.coins+=e.coins,e.mode==="farm"?(n.farmBest=Math.max(n.farmBest,e.u),n.bestTime=Math.max(n.bestTime,e.sec),e.end==="won"&&n.wins++):(n.downhillRuns++,e.end==="home"&&(!n.downhillBestTicks||e.elapsed<n.downhillBestTicks)&&(n.downhillBestTicks=e.elapsed)),this.commit(),!0)}wear(t){const e=this.data;if(!e.unlocked.includes(t)){const n=mo.find(s=>s.id===t);if(!n||n.coins>e.coins)return!1;e.coins-=n.coins,e.unlocked.push(t)}return e.skin=t,this.commit(),!0}}const mv=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];class gv{constructor(t,e,n,s,r,o){this.pad=t,this.race=o;const a=c=>{if(c.pointerId!==this.left)return;const l=t.clientWidth*.38,h=(c.clientX-this.origin.x)/l,u=(c.clientY-this.origin.y)/l,f=Math.hypot(h,u);this.stick=ml(h,u),this.knob(h/Math.max(1,f),u/Math.max(1,f)),f<=.12&&this.last&&this.back===-1/0&&(this.back=c.timeStamp),f>=.9&&(this.gesture&&this.last&&c.timeStamp-this.back<280&&(this.last.x*h+this.last.z*u)/f>Math.cos(Math.PI/6)&&(this.dash=!0),this.last={x:h/f,z:u/f},this.back=-1/0)};window.addEventListener("pointerdown",c=>{if(r(),!n()||c.button!==0)return;const l=c.target;if(l.closest("button")){if(l.closest("#boost")){if(this.right!==-1)return;this.right=c.pointerId,this.race()&&(this.dash=!0),e.setPointerCapture(c.pointerId)}return}if(this.left!==-1)return;this.left=c.pointerId,l.setPointerCapture(this.left);const h=t.getBoundingClientRect();this.origin=t.contains(l)?{x:h.left+h.width/2,y:h.top+h.height/2}:{x:c.clientX,y:c.clientY},a(c)}),window.addEventListener("pointermove",a),window.addEventListener("pointerup",c=>{this.right===c.pointerId&&(this.right=-1,!this.race()&&!this.keys.has("Space")&&(this.dash=!0)),c.pointerId===this.left&&(this.last&&(this.back=c.timeStamp),this.left=-1,this.stick={x:0,z:0},this.knob(0,0))}),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("keydown",c=>{if(!(c.ctrlKey||c.metaKey||c.altKey)){if(r(),c.code==="Escape"&&!c.repeat){s();return}!n()||!mv.includes(c.code)||(c.preventDefault(),!c.repeat&&(this.keys.add(c.code),c.code==="Space"&&this.race()&&(this.dash=!0)))}}),window.addEventListener("keyup",c=>{this.keys.delete(c.code)&&c.code==="Space"&&this.right===-1&&!this.race()&&(this.dash=!0)})}pad;race;keys=new Set;left=-1;origin={x:0,y:0};stick={x:0,z:0};dash=!1;right=-1;canceled=!1;last;back=-1/0;gesture=!0;knob(t,e){const n=this.pad.firstElementChild;n.style.transform="translate("+t*64+"%,"+e*64+"%)"}read(){const t=(c,l)=>+(this.keys.has(c)||this.keys.has(l)),e=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=e||n?ml(e,n):this.stick;this.left===-1&&this.knob(s.x,s.z);const r=this.dash;this.dash=!1;const o=!this.race()&&(this.right!==-1||this.keys.has("Space")),a=this.canceled;return this.canceled=!1,{...s,dash:r&&!o,hold:o,cancel:a}}clear(){this.canceled=!0,this.right=-1,this.left=-1,this.last=void 0,this.back=-1/0,this.keys.clear(),this.stick={x:0,z:0},this.knob(0,0),this.dash=!1}}class xv{ctx;volume;sound=!0;vibrate=!1;last=-1;chicken=new Map;enable(){!this.sound||!window.AudioContext||(this.ctx||(this.ctx=new AudioContext,this.volume=this.ctx.createGain(),this.volume.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}mute(t){this.volume&&(this.volume.gain.value=t?0:1)}chirp(t,e,n,s="sine",r=0,o=.12){const a=this.ctx;if(!a||!this.volume||!this.sound)return;const c=a.createOscillator(),l=a.createGain(),h=a.currentTime+r;c.type=s,c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+n),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(o,h+.008),l.gain.exponentialRampToValueAtTime(1e-4,h+n),c.connect(l),l.connect(this.volume),c.start(h),c.stop(h+n+.02)}play({kind:t,delta:e,id:n,source:s}){if(this.vibrate&&(e<0||t==="warning"||t==="raidLock"||t==="dash"||t==="kick")&&navigator.vibrate?.(e<0?45:18),!this.ctx||!this.sound)return;const r=this.ctx.currentTime;if(t==="thunder")this.chirp(167,40,.68,"sawtooth",0,.078),this.chirp(104,29,.66,"triangle",.17,.22);else if(t==="guardian"||t==="enrage")this.chirp(154,43,.62,"sawtooth",0,.085),this.chirp(94,46,.5,"triangle",.24,.21);else if(t==="beastTell")if(s==="scorpion")for(let o=0;o<4;o++)this.chirp(1300,340,.08,"sawtooth",o*.057,.034);else if(s==="croc")for(let o=0;o<4;o++)this.chirp(91+o*42,406,.15,"sine",o*.1,.132);else s==="boar"?this.chirp(135,55,.41,"sawtooth",0,.075):this.chirp(390,250,.28,"square",0,.039);else if(t==="raidLock")for(const o of s==="tractor"?[164,208]:[234,291])this.chirp(o,o*.89,.38,"sawtooth",0,.051);else if(t==="approach"||t==="encounter"&&["herd","tractor"].includes(s))this.chirp(158,280,.24,"triangle",0,.22),this.chirp(158,280,.24,"triangle",.19,.22);else if(t==="repel"||t==="spill")this.chirp(162,33,.49,"triangle",0,.32),this.chirp(t==="repel"?830:98,54,.27,"sawtooth",.01,.088);else if(t==="kick"||t==="smash"||t==="eat"||t==="bank")this.chirp(t==="kick"?275:144,31,.24,"triangle",0,.23),this.chirp(164,51,.11,"sawtooth",.026,.04);else if(t==="encounter"||t==="mutation"||t==="evolved"||t==="primed")this.chirp(413,1030,.18,"triangle"),this.chirp(850,1430,.16,"sine",.11,.072);else if(t==="horn"||t==="warning")for(const o of[221,279])this.chirp(o,o*.94,.6,"sawtooth",0,.059);else if(t==="hen"||t==="warn-hen"){if(r-(this.chicken.get(n)??-2)<1.5)return;this.chicken.set(n,r);for(let o=0;o<3;o++)this.chirp(510+o*60,282,.13,"triangle",o*.099)}else if(t==="dash")this.chirp(114,726,.349,"triangle");else if(t==="home"||t==="won")this.chirp(183,41,.49,"triangle"),this.chirp(1490,1380,.55,"sine",.11);else if(t==="fuse"||t==="star"||t==="attach")this.chirp(312,1060,.13,"triangle",0,.08),this.chirp(960,510,.22,"sine",.08,.05);else if(t==="tell"||t==="king")this.chirp(81,179,.49,"sawtooth",0,.038);else if(t==="volley"||t==="break")this.chirp(201,31,.29,"triangle",0,.21);else if(t==="fire"||t==="salvo"||t==="hit"){if(r-this.last<.08)return;this.last=r,s==="hive"||s==="venom"?this.chirp(206,157,.23,"sawtooth",0,.018):this.chirp(t==="hit"?195:514,89,.078,"triangle",0,.055)}else t==="cow"?this.chirp(1342,1210,.36):t.startsWith("warn-")?this.chirp(203,129,.35,"triangle"):e<0||["broken","timeout","caught","bump"].includes(t)?this.chirp(242,51,.36,"sawtooth",0,.06):e>0&&r-this.last>.08&&(this.chirp(378,968,.158),this.last=r)}}const _v=new URLSearchParams(location.search),we=new pv({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),ee=new dv(we),Un=new xv,of=new Wf,af=()=>Wt.seed+Math.floor(Math.random()*1e8);let $t=new Dc(we.data.fieldStarts?af():Wt.seed,"farm",we.next),cf="",po=0,rn=0,Sa=!1,ms=!1,lf=0,ur=!1,Pc=!0,Sn;try{Sn=new ov(lt("game"))}catch(i){throw lt("shade").hidden=!1,lt("panel").textContent="无法启动 3D 画面。请在支持 WebGL 2 的浏览器中开启硬件加速并刷新。",i}const cl=new gv(lt("stick"),lt("boost"),()=>!ee.menu&&!ms&&!rn&&!ur,uf,()=>Un.enable(),()=>$t.mode==="downhill");function hf(){const i=we.data;cl.gesture=i.gesture,Un.sound=i.sound,Un.vibrate=i.vibrate,Un.mute(!i.sound||ms),Sn.low!==i.low&&Sn.quality(i.low)}function _r(){cl.clear(),$t.player.wind=0,po=0,of.clear()}function Ee(i){_r(),Pc=!0,i==="cards"&&(lf=performance.now()+440),ee.menuFor(i,$t)}function uf(){rn||ur||$t.phase==="result"||ee.menu==="cards"||Ee(ee.menu?"":"settings")}function vr(i="farm"){$t.phase!=="ready"||ee.menu||($t.mode!==i&&($t=new Dc($t.seed,i),ee.reset(),Sn.span=0,_r()),ee.alert(""),cf=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),$t.start(),i==="farm"&&ee.message(we.data.taught?"滚到 20 kg，再追母鸡":"滑动推球",2.2))}function vv(i=!1){const t=i?$t.mode:"farm";$t=new Dc(af(),t,we.next),ee.reset(),Ee(""),Un.chicken.clear(),rn=0,Sn.span=0,i&&vr(t)}function ff(){for(const i of $t.events)Sn.effect(i),Un.play(i),ee.event(i,$t,Sn),i.kind==="hen"&&!we.data.taught&&(we.data.taught=!0,we.commit());$t.events.length=0,$t.prompt&&!ee.menu&&Ee("cards"),$t.result&&!rn&&!ee.menu&&(we.reward(cf,$t.result),rn=$t.result.end==="home"||$t.result.end==="won"?1.3:.48,_r())}lt("pause").onclick=uf;lt("start").onclick=()=>vr("farm");lt("downhill").onclick=()=>vr("downhill");lt("boost").onclick=()=>{$t.phase==="ready"&&ee.alert("轻点冲刺，长按瞄准，松开踹球")};lt("growth").onclick=()=>{$t.phase==="farm"&&!ee.menu&&Ee("growth")};lt("skins").onclick=()=>{ee.preview=we.data.skin,Ee("skins")};lt("panel").onclick=i=>{const t=i.target.closest("button")?.dataset.action;if(!(!t||Sa)){if(Sa=!0,queueMicrotask(()=>Sa=!1),t==="back")Ee("");else if(t==="recipes")Ee("recipes");else if(t==="growth")Ee("growth");else if(t.startsWith("track-"))$t.tracked=t.slice(6),Ee(""),ee.message("跟随箭头寻找配件",1.65);else if(t.startsWith("fuse-"))$t.reopen(t.slice(5)),Ee($t.prompt?"cards":"");else if(t==="quit")Ee("quit");else if(t==="reset"||t==="replay")vv(t==="replay");else if(t==="save")we.commit()?(Ee(ee.menu),ee.alert("已保存")):ee.alert("无法保存，请检查浏览器存储权限");else if(t==="sound"||t==="vibrate"||t==="gesture"||t==="low")we.data[t]=!we.data[t],we.commit(),hf(),Ee("settings"),t==="sound"&&Un.sound&&Un.enable();else if(t.startsWith("preview-"))ee.preview=t.slice(8),Ee("skins");else if(t==="wear")we.wear(ee.preview)?(Ee(""),we.failed&&ee.alert("存档写入失败，可在设置中重试")):ee.alert("金币不足，完成田野或下坡挑战可赚金币");else if(t.startsWith("pick-")&&performance.now()>=lf&&!Mr.size){if(!$t.choose(t.slice(5)))return;Ee(""),ff()}}};const Mr=new Set;window.addEventListener("pointerdown",i=>Mr.add(i.pointerId));window.addEventListener("pointerup",i=>Mr.delete(i.pointerId));window.addEventListener("pointercancel",i=>Mr.delete(i.pointerId));function df(){Mr.clear(),_r(),$t.playing&&!ee.menu&&!ur&&Ee("settings")}window.addEventListener("blur",df);document.addEventListener("visibilitychange",()=>{ms=document.hidden,Un.mute(ms||!Un.sound),ms?df():_r()});window.addEventListener("resize",()=>Sn.resize());window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("pointerup",()=>{rn>0&&rn<1.16&&(rn=0,Ee("result"))});function pf(i){const t=po?Math.max(0,(i-po)/1e3):0;if(po=i,!ms){const e=Math.min(t,.1);!ee.menu&&!ur&&(rn>0?(rn=Math.max(0,rn-e),rn||Ee("result")):of.advance(t,()=>{const s=cl.read();if($t.phase==="ready"&&(s.x||s.z)&&vr(),$t.phase==="farm"&&!$t.farmTick){if(!s.x&&!s.z&&!s.hold&&!s.dash)return!0;we.begin($t.layout)}return $t.step(s),ff(),!ee.menu&&!rn}));const n=!!ee.menu||ur;(!n||!Sn.span||Pc)&&(Pc=!1,Sn.render($t,n?0:e,ee.menu==="skins"?ee.preview:we.data.skin)),ee.update($t,Sn,n?0:e)}requestAnimationFrame(pf)}hf();ee.bindBelt(()=>$t,Ee);_v.get("mode")==="downhill"&&vr("downhill");we.failed&&ee.alert("存档读取失败，可在设置中重试");requestAnimationFrame(pf);
