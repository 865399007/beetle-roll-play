(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const td={escapeSec:30},ed={dashFactor:1.8,dashSec:.45,dashCooldownSec:5},nd={ready:{pitchDeg:36},escape:{pitchDeg:38,minWidthM:18.5,heightM:22}},id={damagePct:10},qa={clock:td,move:ed,camera:nd,contact:id,escape:{startU:1e3,countdownSec:3,rewards:{metersPerCoin:10,perBonus:3,finish:10,clean:5},lengthM:100,halfWidthM:7,speedMps:4,sideSpeedMps:5,tractorStartM:-8,tractorSpeedMps:3.95,slowSpeedMps:1,slowSec:1.5,maxHits:3,postHalfWidthM:1.5,gateBonusU:50,bonusRadiusM:.25,gates:[{s:14,blockX:0,bonusX:3.6},{s:32,blockX:3.6,bonusX:-3.6},{s:50,blockX:-3.6,bonusX:0},{s:68,blockX:0,bonusX:-3.6},{s:86,blockX:-3.6,bonusX:3.6}]}},sd=1228,rd=10,od={hz:60,maxSteps:6,bossSecond:240,endSecond:300},ad={hurtLockSec:.8,startU:50,minU:10,impactBaseU:200,radiusM:.05,maxRadiusM:1.32,growthStartM:6,growthEndM:540,matureScaleM:.53,startMps:.66,startAccelerateSec:.2,cruiseRadiusM:.255,deadZone:.12,lightMps:2.8,heavyMps:2.3,lightDpsTurn:540,heavyDpsTurn:250,heavyAtU:1e3,accelerateSec:.1,brakeSec:.16,dashSec:.35,dashByRadius:[[.05,.3,1.1],[.11,.56,2],[.33,1.05,3.6],[.575,1.4,5.2],[.95,1.72,6.5],[1.35,1.9,7]],dashCdSec:4,dashIFrameSec:.2,chargeM:10,rollMinMps:.6,rollHitCdSec:.55,rollHit:12,kgPerBonus:10,dashHitFactor:2,pickupPadM:.12,weaponSlots:4,passiveSlots:4,xpByLevel:[0,10,32,58,93,134,182,238,304,382,474,580,700,836,990],duplicateXp:8,bulkU:150,counterU:20,raidRewardU:50,eventRewardU:60,firstProtectSec:12,unarmedProtectSec:22,starterSec:30},cd={halfX:12,halfZ:16,home:[0,10],gridM:2,starter:[["pellet",.11,9.26],["clod",-.16,8.09],["carrot",-.07,7.41],["clod",.21,6.13],["pat",-.09,5]],fixedHen:[0,3.7],forcedHive:[3,2],pods:[[-3.5,2],[-8,7],[8,8],[-8,-3],[8,-5],[0,-11]],podOrder:["cactus","wheel","barrel","mushroom","mill","rod"],layouts:[[0,1,2,3,4,5],[4,5,3,0,1,2],[2,4,1,5,3,0]],blockers:[["cottage",-8.8,-12.4,1.4,1],["shed",-5.5,-11.8,1.06,.76],["cart",8.7,12.3,.6,.4],["rocks",-9,12,.6,.55],["pine",9.6,-12.2,.35,.35]],food:[{id:"pellet",name:"羊粪粒",gainU:10,n:32,respawn:14,r:.1},{id:"clod",name:"草粪团",gainU:30,n:16,respawn:20,r:.16},{id:"carrot",name:"胡萝卜",gainU:30,n:10,respawn:23,r:.14},{id:"pat",name:"大牛粪",gainU:50,n:8,respawn:28,r:.21}],livestock:[["sheep",6,500,100,.22],["cow",1,1e3,200,.42]],henBonusU:80,sourceR:.25,resupplyAt:[48,144],bonusPatchAt:[60,156],patchCenters:[[-5,0],[5,-1],[0,-6]],patchSec:20,patchFood:5},ld={pitch:56,startWidth:1.3,startHeight:2.05,minWidth:6.6,diameterRatio:.265,zoomSec:.78,target:[.52,.57],bossWidth:11.6},hd=[{id:"hen",name:"母鸡",needU:200,cd:1.2,range:4.5,hit:[16,24,32],count:[1,1,1],effect:"鸡蛋直射，命中首个目标"},{id:"hive",name:"蜂窝",needU:250,cd:1.5,range:5,hit:[8,9,10],count:[2,3,4],effect:"按精英优先派蜂，每蜂命中一次"},{id:"barrel",name:"油桶",needU:350,cd:2.4,range:3.8,hit:[26,38,52],count:[1,1,1],effect:"投掷油罐，落点半径 1.15 m 爆炸"},{id:"mushroom",name:"蘑菇",needU:400,cd:2,range:3.6,hit:[6,9,12],count:[3,3,3],effect:"半径 1.1 m 孢子区，0、0.5、1 秒各一跳"},{id:"cactus",name:"仙人掌",needU:250,cd:1,range:1.6,hit:[11,17,24],count:[1,1,1],effect:"球缘向外发刺，范围内每敌一次"},{id:"wheel",name:"车轮",needU:300,cd:1.6,range:4.2,hit:[16,24,32],count:[1,1,1],effect:"穿透直线上的前三个敌人"},{id:"mill",name:"风车",needU:450,cd:2.1,range:3.8,hit:[18,27,36],count:[1,1,1],effect:"半径 1.4 m 阵风，将小怪向落点拉 0.65 m"},{id:"rod",name:"避雷针",needU:500,cd:1.4,range:4.5,hit:[14,21,28],count:[1,1,1],effect:"首击后向 1.8 m 内不同单位跳跃两次"}],ud=[{id:"bombEgg",name:"爆炸鸡蛋",pair:["hen","barrel"],cd:1.2,range:4.6,hit:[46,56,66],count:[1,1,1],effect:"每枚鸡蛋落点半径 1.35 m 爆炸一次"},{id:"venom",name:"毒蜂群",pair:["hive","mushroom"],cd:1.5,range:5,hit:[13,16,18],count:[4,4,4],effect:"四蜂追击，每蜂命中附加半径 0.8 m 的半伤毒雾"},{id:"spike",name:"滚刺轮",pair:["cactus","wheel"],cd:1.2,range:4.2,hit:[40,49,58],count:[1,1,1],effect:"直线穿透 5 敌，同时对 1 m 内未中者造成一半伤害"},{id:"storm",name:"雷暴风眼",pair:["mill","rod"],cd:1.4,range:4.5,hit:[40,49,58],count:[1,1,1],effect:"半径 1.6 m 拉拢后击中至多 5 个敌人"}],fd=[{id:"reach",name:"黏性",rankValues:[.25,.5],unit:"普通拾取额外距离 m"},{id:"speed",name:"健足",rankValues:[8,16],unit:"移动速度增加 %"},{id:"shell",name:"甲壳",rankValues:[12,24],unit:"受击掉重减少 %"},{id:"breath",name:"蓄力",rankValues:[9,8],unit:"齐射充能距离 m"},{id:"drift",name:"转向",rankValues:[20,40],unit:"转速增加 %"},{id:"cool",name:"急行",rankValues:[3.5,3],unit:"冲刺冷却秒数"},{id:"aim",name:"瞄准",rankValues:[10,20],unit:"武器索敌距离增加 %"},{id:"bite",name:"重击",rankValues:[10,20],unit:"碾压伤害增加 %"}],dd=[{id:"ant",name:"工蚁",hp:12,r:.042,speed:1.1,damage:9,xp:1,cd:1.2,tell:.25},{id:"guard",name:"兵蚁",hp:36,r:.059,speed:.9,damage:15,xp:2,cd:2,tell:.45},{id:"spit",name:"酸蚁",hp:24,r:.048,speed:.85,damage:12,xp:2,cd:3,tell:.7},{id:"horn",name:"独角仙",hp:480,r:.66,speed:1.35,damage:28,xp:18,cd:5,tell:1.1},{id:"ram",name:"公羊",hp:100,r:.44,speed:1.64,damage:15,xp:4,cd:5,tell:.85},{id:"boar",name:"野猪",hp:145,r:.53,speed:2.15,damage:21,xp:6,cd:3.8,tell:.87},{id:"scorpion",name:"赤岩蝎",hp:96,r:.46,speed:1.55,damage:16,xp:5,cd:4.2,tell:1.16},{id:"croc",name:"沼鳄",hp:155,r:.56,speed:1.85,damage:23,xp:7,cd:5.2,tell:1.32},{id:"king",name:"铁角王",hp:3900,r:.92,speed:1.4,damage:34,xp:0,cd:4.5,tell:1.25}],pd=[{start:0,end:24,every:3,batches:[[2,0,0]]},{start:24,end:72,every:3,batches:[[3,0,0],[3,1,0]]},{start:72,end:120,every:3,batches:[[3,1,0],[3,1,1]]},{start:120,end:168,every:2.5,batches:[[3,2,1]]},{start:168,end:216,every:2,batches:[[3,2,1]]},{start:216,end:240,every:2,batches:[[4,2,2]]},{start:240,end:300,every:4,batches:[[3,1,0]]}],md=[[84,480],[196,780]],gd=60,xd=2,_d={clearCoins:60,perLevel:5,perMinute:5,skins:[["charcoal","炭黑",0],["umber","赤褐",200],["silver","岩灰",420],["amber","古铜",720]]},Ft={seed:sd,kgUnits:rd,clock:od,player:ad,map:cd,camera:ld,weapons:hd,fusions:ud,passives:fd,enemies:dd,waves:pd,eliteSpawns:md,maxMob:gd,maxElite:xd,meta:_d},{player:ct,map:Ht,clock:bo,camera:An}=Ft,{escape:oe,move:ja,contact:vd,camera:Nr}=qa,ko=Ft.meta.skins.map(([i,t,e])=>({id:String(i),name:String(t),coins:+e})),Wn=bo.hz,Kt=1/Wn,Z=i=>Math.round(i*Wn),ia=[[500,50],[1200,1e3],[2500,1e4],[5e3,1e5],[1e4,1e6]];function Hi(i){if(i<=500)return i/10;for(let t=1;t<ia.length;t++){const[e,n]=ia[t];if(i>=e)continue;const[s,r]=ia[t-1],o=Math.log(i/s)/Math.log(e/s);return Math.round(r*(n/r)**o*10)/10}return i*100}function vs(i){const t=Math.abs(i);return t<1e3?Number(i.toFixed(1))+" g":Number((i/1e3).toFixed(t<1e4?3:2))+" kg"}const Re=i=>vs(Hi(i)),Io=(i,t)=>vs(Hi(i+t)-Hi(i)),It=(i,t,e)=>Math.max(t,Math.min(e,i));function Ol(i){const t=Math.cbrt(i/ct.startU);return t<=1?ct.radiusM*t:Math.min(ct.maxRadiusM,ct.radiusM+ct.matureScaleM*(t-1))}const Ee=i=>Md[i],Md=Object.fromEntries([...Ft.weapons,...Ft.fusions].map(i=>[i.id,i])),hr=i=>Ft.fusions.find(t=>t.pair.includes(i)),Er=i=>Ft.passives.find(t=>t.id===i),de=(i,t)=>{const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n);return s?{x:e/s,z:n/s}:{x:0,z:-1}},Tu={x:0,z:0},xt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Bl(i,t){const e=Math.hypot(i,t);if(e<=ct.deadZone)return{...Tu};const n=(Math.min(1,e)-ct.deadZone)/(1-ct.deadZone)/e;return{x:Math.round(i*n*1e3)/1e3,z:Math.round(t*n*1e3)/1e3}}function $e(i){return function(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}}const Tr=Ht.blockers.map(([i,t,e,n,s])=>({kind:String(i),x:+t,z:+e,w:+n,d:+s}));function Yn(i,t,e=Tr){return(e.open||Math.abs(i.x)+t<=Ht.halfX&&Math.abs(i.z)+t<=Ht.halfZ)&&e.every(n=>Math.hypot(Math.max(0,Math.abs(n.x-i.x)-n.w),Math.max(0,Math.abs(n.z-i.z)-n.d))>t)}function ve(i,t,e=Tr){e.open||(i.x=It(i.x,t-Ht.halfX,Ht.halfX-t),i.z=It(i.z,t-Ht.halfZ,Ht.halfZ-t));for(const n of e){const s=i.x-n.x,r=i.z-n.z,o=s-It(s,-n.w,n.w),a=r-It(r,-n.d,n.d),c=o*o+a*a;if(!(c>=t*t))if(!c)n.w-Math.abs(s)<n.d-Math.abs(r)?i.x=n.x+(n.w+t)*Math.sign(s||1):i.z=n.z+(n.d+t)*Math.sign(r||1);else{const l=t/Math.sqrt(c)-1;i.x+=o*l,i.z+=a*l}}}function qn(i,t,e,n){const s=i.x-e.x,r=i.z-e.z,o=t.x-i.x,a=t.z-i.z,c=s*s+r*r-n*n;if(c<=0)return 0;const l=o*o+a*a,h=o*s+a*r,u=h*h-l*c;return!l||h>=0||u<0?1/0:(-h-Math.sqrt(u))/l}function Za(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-8)return;const r=s/(2*n),o=Math.sin(r)/s,a=e*o,c=-t*o,l=Math.cos(r),[h,u,f,d]=i;i[0]=l*h+a*d-c*u,i[1]=l*u+c*h-a*f,i[2]=l*f+c*d+a*u,i[3]=l*d-a*h-c*f;const g=Math.hypot(...i);for(let x=0;x<4;x++)i[x]/=g}class yd{left=0;dropped=0;clear(){this.left=0}advance(t,e){for(this.left+=Math.max(0,t)*Wn,this.left>bo.maxSteps&&(this.dropped+=this.left-bo.maxSteps,this.left=bo.maxSteps);this.left>=1-1e-9;)if(this.left-=1,!e()){this.clear();break}}}const bs=[50,120,250,500],Vi={blast:{name:"爆裂球",icon:"bombEgg",text:["碾中敌人引爆周围，造成 28 伤害","爆炸扩大，伤害升到 48"]},spark:{name:"雷鸣球",icon:"rod",text:["每滚 5 米，电击 3 个目标","每滚 4 米，电击 5 个目标"]},thorns:{name:"荆棘球",icon:"spike",text:["每秒刺伤贴身敌人，静止也生效","刺伤范围扩大，伤害翻倍"]},magnet:{name:"贪吃球",icon:"reach",text:["吸入附近食物，多获得 25% 重量","吸力加倍，多获得 50% 重量"]},flock:{name:"鸡群球",icon:"hen",text:["两只小鸡护卫，轮流投蛋","四只小鸡护卫，投蛋加快"]},gas:{name:"沼气球",icon:"mushroom",text:["滚动留下 3 秒毒雾，持续伤敌","毒雾扩大，伤害翻倍"]},iron:{name:"重岩球",icon:"shell",text:["碾伤 +60%，掉重减少 15%，减速 6%","碾伤 +120%，掉重减少 30%，减速 12%"]}},Au=Object.keys(Vi),Ru=(i,t)=>Vi[i].text[t-1],Sd=()=>({blast:0,spark:0,thorns:0,magnet:0,flock:0,gas:0,iron:0}),Cu=["微型","小型","中型","巨型"];function Pu(i,t){const e=ct.dashByRadius,n=t?2:1;if(i<=e[0][0])return e[0][n]*i/e[0][0];for(let s=1;s<e.length;s++){const r=e[s-1],o=e[s];if(i<=o[0])return r[n]+(o[n]-r[n])*(i-r[0])/(o[0]-r[0])}return e[e.length-1][n]}class bd{constructor(t=!1){this.racing=t,t&&(this.x=this.z=0,this.immune=0,this.save())}racing;x=Ht.home[0];z=Ht.home[1];u=ct.startU;before={x:this.x,z:this.z};speed=0;angle=0;turn=1;dist=0;hit=0;immune=Z(ct.firstProtectSec);cooldown=0;boost=0;dashSpeed=0;charge=0;rot=[0,0,0,1];passives={};attached=[];mud=0;blocks=Tr.slice();forms=Sd();wind=0;rush;rainy=!1;recoil;get band(){const t=this.r*2;return t<.66?0:t<1.15?1:t<1.9?2:3}get lift(){if(!this.recoil)return 0;const t=this.recoil.age/this.recoil.duration;return 4*t*(1-t)*this.recoil.peak}launch({dir:t,meters:e}){if(this.broken||this.racing||e<=0)return;const n=Math.hypot(t.x,t.z);n&&(this.wind=this.speed=this.boost=0,this.rush&&(this.rush.interrupted=!0),this.recoil={x:this.x,z:this.z,dx:e*t.x/n,dz:e*t.z/n,age:0,duration:Z(.22+.055*e),peak:.22+.245*e,blocked:!1})}advanceImpact(){const t=this.recoil;this.save();const e=++t.age/t.duration;if(!t.blocked){const n=e*(1.4-.4*e),s=this.x=t.x+t.dx*n,r=this.z=t.z+t.dz*n;ve(this,this.r,this.blocks),t.blocked=Math.hypot(s-this.x,r-this.z)>1e-6,Za(this.rot,this.x-this.before.x,this.z-this.before.z,this.r)}t.age>=t.duration&&(this.recoil=void 0)}get frenzy(){return this.u>=1e4&&!this.racing}get broken(){return!this.racing&&this.u<ct.minU}get r(){if(this.racing)return Math.min(1.2,.34*Math.cbrt(this.u/50));if(this.u<=ct.startU)return Ol(this.u);const t=It((this.dist-ct.growthStartM)/(ct.growthEndM-ct.growthStartM),0,1),e=ct.radiusM*(this.u/ct.startU)**.46,n=1+(ct.maxRadiusM-ct.radiusM)/ct.matureScaleM,s=Math.max(0,Math.cbrt(this.u/ct.startU)/n-1),r=Ol(this.u)+s/(1+s/.91);return e+(r-e)*t*t*(3-2*t)}get fx(){return Math.sin(this.angle)}get fz(){return-Math.cos(this.angle)}value(t,e=0){return this.passives[t]?Er(t).rankValues[this.passives[t]-1]:e}mult(t){return 1+this.value(t)/100}get dashTicks(){return Z(this.racing?ja.dashCooldownSec:this.value("cool",ct.dashCdSec))}save(){this.before.x=this.x,this.before.z=this.z}advance(){const t=this.x-this.before.x,e=this.z-this.before.z;this.dist+=Math.hypot(t,e),Za(this.rot,t,e,this.r)}socket(t){const e=t.x-this.x,n=t.z-this.z,s=Math.hypot(e,n),r=s?e/s:this.fx,o=s?n/s:this.fz,a=.62,[c,l,h,u]=this.rot,f=Math.hypot(1,a),d=2*(h*a-l*o),g=2*(c*o-h*r),x=2*(l*r-c*a);return[(r+u*d+h*g-l*x)/f,(a+u*g+c*x-h*d)/f,(o+u*x+l*d-c*g)/f]}move(t){this.save();const e=It((this.u-ct.startU)/(ct.heavyAtU-ct.startU),0,1),n=Math.min(1,Math.hypot(t.x,t.z));if(n&&!this.boost){const M=(ct.lightDpsTurn+(ct.heavyDpsTurn-ct.lightDpsTurn)*e)*this.mult("drift")*Math.PI/180*Kt,y=Math.atan2(t.x,-t.z)-this.angle;let _=Math.atan2(Math.sin(y),Math.cos(y));Math.abs(Math.abs(_)-Math.PI)<1e-6&&(_=this.turn*Math.PI),Math.abs(_)>1e-5&&(this.turn=Math.sign(_)),this.angle+=It(_,-M,M)}const s=!!t.dash&&!this.cooldown&&!this.boost&&(!!n||this.speed>.02);s&&(this.boost=Z(ct.dashSec),this.dashSpeed=Pu(this.r,!1)/(this.boost*Kt),this.cooldown=this.dashTicks,this.immune=Math.max(this.immune,Z(ct.dashIFrameSec)));const r=this.boost>0,o=It((this.r-ct.radiusM)/(ct.cruiseRadiusM-ct.radiusM),0,1),a=ct.lightMps+(ct.heavyMps-ct.lightMps)*e,c=ct.startAccelerateSec+(ct.accelerateSec-ct.startAccelerateSec)*o,l=(ct.startMps+(a-ct.startMps)*o)*this.mult("speed")*(this.mud>0?.67:1)*(1-.06*this.forms.iron)*(this.frenzy?1.27:1);r?this.speed=this.dashSpeed:this.speed+=(l*n-this.speed)*(1-Math.exp(-Kt/(n?c:ct.brakeSec*(this.rainy?3.8:1)))),this.speed<.02&&(this.speed=0);const h=this.fx*this.speed*Kt,u=this.fz*this.speed*Kt;this.x+=h,this.z+=u;const f=this.x,d=this.z;ve(this,this.r,this.blocks),r&&(this.boost--,Math.hypot(this.x-f,this.z-d)>1e-6&&(this.boost=0,this.speed=0));const g=this.x-this.before.x,x=this.z-this.before.z,m=Math.abs(g)<=Math.abs(h)+1e-6&&Math.abs(x)<=Math.abs(u)+1e-6||Math.hypot(g,x)<=this.speed*Kt+1e-6,p=m?Math.hypot(g,x):0;return m&&this.advance(),r&&!this.boost&&(this.speed=Math.min(this.speed,l*n)),r||(this.charge=Math.min(1,this.charge+p/this.value("breath",ct.chargeM))),this.charge>1-1e-8&&(this.charge=1),{dash:s,boosted:r,rolling:p/Kt>=ct.rollMinMps}}}const Fr=["bulk","power","coins"],si=3,wd=i=>ct.xpByLevel.filter(t=>i>=t).length;class Ed{constructor(t=Ft.seed,e=!1){this.seed=t,this.player=new bd(e),this.genes=$e(t+773),this.draw=$e(t+537)}seed;player;farmTick=0;roadTick=0;slots=Array(ct.weaponSlots).fill(null);xp=0;kills=0;spent=0;power=0;extra=0;prompt="";cards=[];bundles=[];events=[];choices=[];fusion="";tracked="";prompted=new Set;drafts={};henBonus=!1;seq=0;evolutions=[];unlocked=0;genes;draw;queue=[];requested="";declined=!1;get tick(){return this.farmTick+this.roadTick}get level(){return wd(this.xp)}get held(){return this.queue[0]}get levelCount(){return Math.min(si,Math.max(0,this.level-1-this.spent))}get evolutionCount(){return Math.max(0,this.unlocked-this.evolutions.length)}get growthCount(){return this.levelCount+this.evolutionCount}get pendingCount(){return this.growthCount+this.queue.length+this.available.filter(t=>!this.prompted.has(t.id)).length}recordGrowth(){this.unlocked=Math.max(this.unlocked,bs.filter(t=>this.player.u>=t*Ft.kgUnits).length)}get incoming(){return this.requested||this.held?.kind||""}emit(t,e=0,n=this.player,s=0,r=""){this.events.push({afterU:this.player.u,kind:t,delta:e,x:n.x,z:n.z,tick:this.tick,seq:++this.seq,id:s,source:r})}owned(t){return this.slots.find(e=>e&&(e.kind===t||e.kind===hr(t)?.id))}pair(t){const e=Ft.fusions.find(s=>s.id===t);if(!e)return[];const n=e.pair.map(s=>this.slots.findIndex(r=>r?.kind===s&&r.rank>=2)).sort((s,r)=>s-r);return n[0]<0?[]:n}get available(){return Ft.fusions.filter(t=>this.pair(t.id).length)}mate(t){return hr(t)?.pair.find(e=>e!==t)}missing(){const t=[];for(const e of this.slots){const n=e&&this.mate(e.kind);n&&!this.owned(n)&&t.push(n)}return t}addXp(t){this.xp+=t}convert(){this.level>=ct.xpByLevel.length?this.extra+=5:this.addXp(ct.duplicateXp)}star(t){if(t.rank===3){this.convert(),this.emit("converted");return}t.rank++,this.emit("star",t.rank,this.player,0,t.kind)}mount(t,e,n){const s=this.player;let r=s.socket(e);for(let o=1;o<=10&&this.slots.some((a,c)=>a&&n!==c&&a.local.reduce((l,h,u)=>l+h*r[u],0)>.61);o++){const a=o*2.4,c=.93-.18*o,l=Math.sqrt(1-c*c);r=[Math.cos(a)*l,c,Math.sin(a)*l]}this.slots[n]={kind:t,rank:1,cd:0,local:r,since:this.tick},t==="hen"&&!this.henBonus&&(s.u+=Ht.henBonusU,this.henBonus=!0,this.emit("hen",Ht.henBonusU)),this.emit("attach",0,s,n,t),this.tracked===t&&(this.tracked="")}complete(t=!0){const e=this.queue.shift();e&&(e.reserved=!1,e.taken=t,e.ignore=!t),this.declined=!1,this.requested=""}reserve(t){t.taken||t.ignore||t.reserved||(t.reserved=!0,this.queue.push(t))}boxes(){const t=[...this.missing(),...this.slots.filter(e=>e&&e.rank<3).map(e=>e.kind)];return[...new Set(t)].slice(0,2).concat(this.player.u<bs[0]*Ft.kgUnits?"bulk":"xp")}pool(t=[]){const e=this.player,n=a=>t.filter(c=>c===a).length,s=this.slots.filter(a=>a&&a.rank+n(a.kind)<3).map(a=>a.kind),r=new Set(Object.keys(e.passives));for(const a of t)Ft.passives.some(c=>c.id===a)&&r.add(a);const o=Ft.passives.map(a=>a.id).filter(a=>(e.passives[a]||0)+n(a)<2&&(r.has(a)||r.size<ct.passiveSlots));return{ws:s,ps:o}}draft(){const{ws:t,ps:e}=this.pool(),n=s=>{const r=[];for(const o of s){if(this.cards.includes(o))continue;r.push(o);const a=this.mate(o);a&&this.owned(o)?.rank===1&&(this.owned(a)?.rank||0)>=2&&r.push(o)}r.length&&this.cards.push(r[Math.floor(this.draw()*r.length)])};for(n(t),n(e);this.cards.length<Math.min(3,t.length+e.length);)n([...t,...e]);for(const s of Fr)this.cards.length<3&&this.cards.push(s)}makeBundles(){const t=new Set,e=n=>n.slice().sort().join("/");return this.cards.map((n,s)=>{const r=[n];for(;r.length<si;){const{ws:o,ps:a}=this.pool(r),c=[...o,...a],l=Math.floor(this.draw()*c.length),u=[n,...c.slice(l),...c.slice(0,l),...Fr].find(f=>(c.includes(f)||Fr.includes(f))&&(r.length<si-1||!t.has(e([...r,f]))));r.push(u??Fr[s])}return t.add(e(r)),r})}upgrade(t){const e=this.player,n=this.owned(t);if(n)this.star(n);else if(t==="bulk")e.u+=ct.bulkU,this.emit("pickup",ct.bulkU),this.recordGrowth();else if(t==="power")this.power+=3;else if(t==="coins")this.extra+=5;else if(t==="xp")this.convert();else{const s=e.dashTicks;e.passives[t]=(e.passives[t]||0)+1,t==="cool"&&(e.cooldown=Math.ceil(e.cooldown*e.dashTicks/s))}}offer(t){this.prompt="fusion",this.fusion=t}reopen(t){!this.prompt&&this.pair(t).length&&this.offer(t)}decisions(t=!1){if(this.prompt)return;if(t){for(let n=0;n<this.queue.length;){const s=this.queue[n],r=this.owned(s.kind),o=this.slots.indexOf(null);if(s.type!=="weapon"||!r&&o<0){n++;continue}r?this.star(r):this.mount(s.kind,s,o),s.reserved=!1,s.taken=!0,this.queue.splice(n,1)}return}if(this.offerFullBank())return;for(;this.held;){const n=this.held;if(n.type==="box"&&!this.requested){this.cards=this.boxes(),this.prompt="box";return}const s=this.incoming,r=this.owned(s),o=this.slots.indexOf(null);if(r)this.star(r);else if(o>=0)this.mount(s,n,o);else{const a=this.queue.findIndex((l,h)=>h>0&&l.type==="weapon"&&this.owned(l.kind));if(a>0){const[l]=this.queue.splice(a,1);this.star(this.owned(l.kind)),l.reserved=!1,l.taken=!0;continue}const c=this.available[0];c&&!this.declined?this.offer(c.id):this.prompt="swap";return}this.complete()}const e=this.available.find(n=>!this.prompted.has(n.id));if(e){this.offer(e.id);return}this.offerGrowth()}offerGrowth(){if(this.evolutions.length<Math.min(bs.length,this.unlocked)){if(this.prompt="evolve",this.drafts.evolve){this.cards=this.drafts.evolve;return}const t=Au.filter(n=>this.player.forms[n]<2),e=t.find(n=>this.player.forms[n]===1);for(e&&this.cards.push(t.splice(t.indexOf(e),1)[0]);this.cards.length<3;)this.cards.push(t.splice(Math.floor(this.genes()*t.length),1)[0]);this.emit("mutation");return}this.offerLevel()}offerFullBank(){return this.prompt||this.levelCount<si||this.player.wind||this.player.rush||this.player.recoil?!1:(this.offerLevel(),!0)}offerLevel(){if(this.levelCount){this.prompt="level";const t=this.drafts.level;t&&t.every(e=>!Ee(e)||this.slots.some(n=>n?.kind===e&&n.rank<3))?this.cards=t:this.draft(),this.bundles=this.levelCount===si?this.makeBundles():[],this.emit("level")}}defer(){return this.bundles.length?!1:((this.prompt==="level"||this.prompt==="evolve")&&(this.drafts[this.prompt]=this.cards),this.prompt="",this.cards=[],this.fusion="",!0)}choose(t){const e=this.prompt;if(!e)return!1;if(e==="evolve"){if(!this.cards.includes(t))return!1;const n=t;this.evolutions.push(n),this.emit("evolved",++this.player.forms[n],this.player,0,t)}else if(e==="level"){if(!this.cards.includes(t))return!1;const n=this.bundles[this.cards.indexOf(t)]??[t];for(const s of n)this.upgrade(s);this.spent+=n.length,n.length===si&&this.emit("bundle",si)}else if(e==="fusion")if(t==="fuse"){const[n,s]=this.pair(this.fusion);if(n===void 0)return!1;const r=this.slots[n],o=this.slots[s];this.slots[n]={kind:this.fusion,rank:r.rank+o.rank-3,local:r.local,since:this.tick,cd:Math.min(r.cd,o.cd,Z(Ee(this.fusion).cd))},this.slots[s]=null,this.tracked="",this.emit("fuse",0,this.player,n,this.fusion)}else if(t==="later")this.prompted.add(this.fusion),this.declined=!!this.held;else return!1;else if(t==="leave")this.complete(!1);else if(e==="box"){if(!this.cards.includes(t))return!1;const n=Ft.weapons.find(s=>s.id===t);if(n){if(!this.owned(t)&&n.needU>this.player.u)return!1;this.requested=t}else this.upgrade(t),this.complete()}else{if(t==="xp")this.convert();else if(/^swap[0-3]$/.test(t))this.mount(this.incoming,this.held,Number(t.slice(-1)));else return!1;this.complete()}return this.choices.push({tick:this.tick,action:t}),(e==="level"||e==="evolve")&&delete this.drafts[e],this.prompt="",this.cards=[],this.fusion="",this.bundles.length?(this.bundles=[],this.offerFullBank()):this.decisions(),!0}}class Td extends Ed{constructor(t=Ft.seed,e=!1,n=0){if(super(t,e),this.layout=n,this.drops=$e(t+73),!e){this.source("hen",...sa(Ht.fixedHen)),this.source("hive",...sa(Ht.forcedHive)),Ht.layouts[n].forEach((s,r)=>this.source(Ht.podOrder[s],...sa(Ht.pods[r])));for(const[s,r,o]of Ht.starter)this.food(String(s),+r,+o);for(const s of Ht.food)for(let r=this.items.filter(o=>o.kind===s.id).length;r<s.n;r++){const o=this.spot(null,300);if(!o)throw Error("田野布点失败");this.food(s.id,o.x,o.z)}for(const[s,r,o,a,c]of Ht.livestock)for(let l=0;l<+r;l++)this.drop("animal",String(s),s==="sheep"?-9+l%3*1.15:6,s==="sheep"?-9.3+Math.floor(l/3)*1.16+.26*Math.sin(l*8):-8,+c,+o,+a)}}layout;items=[];drops;next=0;prevPatch=-1;peck=0;warned=!1;peckNext=0;fled=-1;henState="idle";drop(t,e,n,s,r,o=0,a=0){const c={id:++this.next,type:t,kind:e,x:n,z:s,r,need:o,gain:a,base:{x:n,z:s},taken:!1,ignore:!1,locked:!1,until:0,angle:2.25,respawn:0};return this.items.push(c),c}source(t,e,n){const s=Ft.weapons.find(r=>r.id===t);return this.drop("weapon",t,e,n,Ht.sourceR,s.needU)}food(t,e,n){const s=Ht.food.find(r=>r.id===t);return this.drop("food",t,e,n,s.r,0,s.gainU)}spot(t,e=20){let n;for(let s=0;s<e;s++){const r=t?{x:t.x+this.drops()*8-4,z:t.z+this.drops()*8-4}:{x:(this.drops()*2-1)*(Ht.halfX-.65),z:(this.drops()*2-1)*(Ht.halfZ-.65)};if(!(!Yn(r,.36,this.player.blocks)||!t&&Math.abs(r.x)<.9&&r.z>1.5&&r.z<11.5)&&!(t&&xt(this.player,r)<=this.player.r+1.5)&&!this.items.some(o=>!o.taken&&xt(r,o)<.75)){if(!t||xt(r,this.player)>6)return r;n=r}}return n}patch(t){for(let e=0;e<Ht.patchFood;e++){const n=e*2*Math.PI/Ht.patchFood,s={x:t.x+Math.cos(n),z:t.z+Math.sin(n)};ve(s,.23,this.player.blocks),this.food("clod",s.x,s.z).until=this.tick+Z(Ht.patchSec)}this.emit("patch",0,t)}get startingOut(){return this.tick<Z(ct.starterSec)&&!this.slots.some(Boolean)}get starterTarget(){if(!this.startingOut)return;const t=this.player,e=this.items.find(r=>r.kind==="hen"&&!r.taken&&!r.reserved);if(!e||t.u>=e.need)return e;let n,s=1/0;for(const r of this.items){if(r.type!=="food"||r.taken)continue;const o=xt(t,r);o<s&&(s=o,n=r)}return n}helpStart(){const t=this.player,e=this.items.find(n=>n.kind==="hen"&&!n.taken&&!n.reserved);if(!(!e||t.rush||t.recoil)){if(t.u<e.need){const n=Math.min(3,Math.ceil((e.need-t.u)/50));for(let s=0;s<n;s++){const r=[.7,1.32,2.16][s],o=.2*Math.sin(s*2.4+this.tick),a={x:t.x+t.fx*r+t.fz*o,z:t.z+t.fz*r-t.fx*o};Yn(a,.22,t.blocks)&&!this.items.some(c=>!c.taken&&xt(c,a)<.51)&&(this.food("pat",a.x,a.z).until=this.tick+Z(5))}}if(xt(e,t)>4.8){const n={x:t.x+t.fx*2.65,z:t.z+t.fz*2.65};Yn(n,e.r,t.blocks)&&Object.assign(e,n,{base:n})}}}resupply(){const t=this.player,e=this.tick;if(this.startingOut&&e>=Z(7)&&(e-Z(7))%Z(4)===0&&this.helpStart(),Ht.bonusPatchAt.some(n=>e===Z(n))){const n=Ht.patchCenters.map((o,a)=>a).filter(o=>o!==this.prevPatch);this.prevPatch=n[Math.floor(this.drops()*n.length)];const[s,r]=Ht.patchCenters[this.prevPatch];this.patch({x:s+Math.round(t.x/(Ht.halfX*2))*Ht.halfX*2,z:r+Math.round(t.z/(Ht.halfZ*2))*Ht.halfZ*2})}if(e===Z(Ht.resupplyAt[0])&&this.slots.filter(Boolean).length<2){const n=this.items.filter(s=>!s.taken&&s.type==="weapon"&&!this.owned(s.kind)&&t.u>=s.need).sort((s,r)=>+(r.kind==="hive"||r.kind==="hen")-+(s.kind==="hive"||s.kind==="hen")||xt(s,t)-xt(r,t))[0];if(n)for(let s=0;s<12;s++){const r=t.angle+(s%2?1:-1)*s*.27,o={x:t.x+Math.sin(r)*(t.r+1.5),z:t.z-Math.cos(r)*(t.r+1.5)};if(Yn(o,.35,t.blocks)&&!this.items.some(a=>!a.taken&&a!==n&&xt(a,o)<.55)){Object.assign(n,o,{base:o,ignore:!1}),this.tracked=n.kind,this.emit("support",0,n,n.id,n.kind);return}}this.patch({x:t.x+t.fx*2.6,z:t.z+t.fz*2.6})}if(e===Z(Ht.resupplyAt[1])&&!this.slots.some(n=>n&&Ft.fusions.some(s=>n.kind===s.id))){const n=this.missing()[0];n&&(this.items.filter(r=>!r.taken&&r.kind===n).sort((r,o)=>xt(r,t)-xt(o,t))[0]?this.tracked=n:(this.drop("box","box",t.x,t.z,.29),this.tracked="box"),this.emit("support",0,t,0,n))}}animateDrops(t){const e=this.player,n=this.tick,s=this.startingOut&&n>=Z(7);for(const r of this.items){if(r.reserved)continue;if(r.taken){if(r.respawn&&r.respawn<=n){const l=this.spot(r.base);l?Object.assign(r,l,{id:++this.next,taken:!1,respawn:0}):r.respawn=n+Z(1)}continue}if(r.until&&n>=r.until){r.taken=!0;continue}if(r.type==="food"&&e.forms.magnet){const l=xt(e,r);if(l>e.r&&l<e.r+1.65*e.forms.magnet){const h=de(r,e);r.x+=h.x*Kt*5.5,r.z+=h.z*Kt*5.5}}if(r.type==="animal"){const l=n*.007+r.id*2.4;r.x=r.base.x+.29*Math.sin(l),r.z=r.base.z+.19*Math.cos(l),r.angle=Math.atan2(Math.cos(l),-Math.sin(l))}if(r.kind!=="hen")continue;const o=xt(e,r)-e.r,a=de(r,e);let c=0;if(s&&e.u>=r.need?(this.peck=0,this.henState="chase",o>.2&&(c=1.4)):e.u>=r.need?(this.peck=0,this.fled<0&&(this.fled=n),this.henState="flee",o<4.2&&(n-this.fled)%Z(1.5)<Z(.9)&&(c=-.79)):this.peck?--this.peck===0&&(this.warned&&o<=.46&&t(4,-1),this.warned=!0,this.henState="idle"):o<=.52&&n>=this.peckNext?(this.peck=Z(.45),this.peckNext=n+Z(2),this.henState="warn",this.emit("warn-hen")):o<4.2&&o>.41?(this.henState="chase",c=.44):this.henState="idle",r.angle=Math.atan2(a.x,a.z)+(this.henState==="flee"?Math.PI:0),r.x+=a.x*c*Kt,r.z+=a.z*c*Kt,e.u<r.need&&xt(r,r.base)>2){const l=de(r.base,r);r.x=r.base.x+2*l.x,r.z=r.base.z+2*l.z}ve(r,r.r,e.blocks)}}collect(){const t=this.player,e=[],n=this.startingOut&&this.tick>=Z(7);for(const r of this.items){if(r.taken||r.reserved)continue;const o=t.r+r.r+(n&&(r.type==="food"||r.kind==="hen")?.22:0)+(r.type==="food"?ct.pickupPadM+t.value("reach")+(t.rainy?.8:0):0);if(Math.abs(r.x-t.x)>o+.35||Math.abs(r.z-t.z)>o+.35){r.ignore=r.locked=!1;continue}const a=qn(t.before,t,r,o);a<=1?e.push({d:r,time:a}):xt(t,r)>o+.08&&(r.ignore=!1)}const s={food:0,animal:1,weapon:2,box:3};e.sort((r,o)=>s[r.d.type]-s[o.d.type]||r.time-o.time||r.d.id-o.d.id);for(const{d:r}of e){if(t.u<r.need){!r.locked&&r.kind!=="hen"&&this.emit("need",r.need-t.u,r,r.id,r.kind),r.locked=!0;continue}if(r.type==="weapon"||r.type==="box"){this.reserve(r);continue}r.taken=!0,r.type==="food"&&!r.until&&(r.respawn=this.tick+Z(Ht.food.find(a=>a.id===r.kind).respawn));const o=Math.round(r.gain*(r.type==="food"?1+t.forms.magnet*.25:1));t.u+=o,t.attached.push({kind:r.kind,local:t.socket(r),tick:this.tick,animal:r.type==="animal"}),t.attached.length>8&&t.attached.shift(),this.emit("pickup",o,r,r.id,r.kind)}this.decisions(!0)}}function sa(i){return[i[0],i[1]]}const Ad=["ant","guard","spit","horn","king"],Lu=Object.fromEntries(Ft.enemies.map(i=>[i.id,i]));class Uu{constructor(t,e,n,s){this.id=t,this.kind=e,this.x=n.x,this.z=n.z,this.cfg=Lu[e],this.r=this.cfg.r,this.hp=this.max=s??this.cfg.hp}id;kind;x;z;cfg;r;hp;max;mode="walk";attack="bite";until=0;ready=0;nextRoll=0;step=0;hurt=0;phase=1;breaks=0;double=!1;struck=!1;aim={x:0,z:1};start={x:0,z:0};end={x:0,z:0};reach=0;angle=0;guardian=!1;get wildlife(){return!1}power=0;get elite(){return this.kind==="king"||this.kind==="horn"}get active(){return this.hp>0&&this.mode!=="burrow"}interrupt(t){this.mode="recover",this.until=t+84,this.double=!1,this.ready=this.until+40}}function Rd(i,t,e){const n=xt(i,t);if(n>i.reach+e)return!1;if(n<=e||!i.angle)return!0;const s=de(i,t),r=Math.acos(It(s.x*i.aim.x+s.z*i.aim.z,-1,1))-i.angle/2;if(r<=0)return!0;const o=It(n*Math.cos(r),0,i.reach);return n*n+o*o-2*n*o*Math.cos(r)<=e*e}class Cd{list=[];king;id=0;rng;totals={requested:0,spawned:0,skipped:0,elites:0,boss:0};last=-1;constructor(t){this.rng=$e(t+173)}spawn(t,e,n){const s=new Uu(++this.id,t,e,n);return this.list.push(s),t==="king"&&(this.king=s,this.totals.boss++),t==="horn"&&this.totals.elites++,s}spot(t,e,n,s=!1){const r=t.player,o=this.king?Ft.camera.bossWidth:Math.max(Ft.camera.minWidth,2*r.r/Ft.camera.diameterRatio);for(let a=0;a<30;a++){const c=a<6&&this.rng()<.19&&!s,l=a<8?n:a<16?-n:this.rng()>.5?1:-1,h=r.x+(c?this.rng()-.5:l*(.5+.065*this.rng()))*o+l*.32,u=r.z+(c?-o*1.4:(this.rng()-.59)*o*.92),f={x:h,z:u};if(!(xt(r,f)<(s?4:r.r+2+e)||!Yn(f,e,r.blocks))&&!(a<15&&this.list.some(d=>xt(d,f)<d.r+e+.05)))return f}}waves(t){const e=t.tick,n=t.player;if(e!==this.last){if(this.last=e,e%60===0){this.list=this.list.filter(s=>s.elite||xt(s,n)<28);for(const s of this.list){if(!s.elite||xt(s,n)<18)continue;const r=this.spot(t,s.r,1,!0);r&&Object.assign(s,r,{mode:"emerge",until:e+Z(1),ready:e+Z(1),double:!1})}}for(const[s,r]of Ft.eliteSpawns)if(e===Z(s)&&this.list.filter(o=>o.kind==="horn").length<Ft.maxElite){const o=this.spawn("horn",this.spot(t,.66,1,!0)??{x:n.x+5,z:n.z},r);o.ready=e+Z(1),t.emit("elite",0,o,o.id),t.tracked="horn"}if(e===Z(Ft.clock.bossSecond)&&!this.king){this.list=this.list.filter(o=>!o.elite).sort((o,a)=>xt(o,n)-xt(a,n)).slice(0,15);const s={x:n.x,z:n.z+(n.z>-9?-4.28:4.28)},r=this.spawn("king",Yn(s,.92,n.blocks)?s:this.spot(t,.92,1,!0)??{x:n.x+5,z:n.z});r.mode="emerge",r.until=e+Z(1),r.ready=r.until,t.emit("king",0,r,r.id),t.tracked="king"}for(const s of Ft.waves){const r=e-Z(s.start),o=Z(s.every);if(r<0||e>=Z(s.end)||r%o)continue;const a=s.batches[r/o%s.batches.length];let c=this.list.filter(l=>!l.elite).length;for(let l=0;l<3;l++)for(let h=0;h<a[l];h++){const u=++this.totals.requested,f=Ad[l],d=c<Ft.maxMob&&this.spot(t,Lu[f].r,u%2?1:-1);if(!d){this.totals.skipped++;continue}const g=this.spawn(f,d);c++,this.totals.spawned++,g.mode="burrow",g.until=e+Z(.8)}}}}tell(t,e,n,s=!1){const r=t.tick,o=t.player,a=e.kind==="king";e.mode="tell",e.attack=n,e.start={x:e.x,z:e.z},e.aim=de(e,o),e.reach=e.r+.08,e.angle=0,e.power=e.cfg.damage,e.struck=!1;let c=e.cfg.tell;if(s||(e.ready=r+Z(e.cfg.cd)),n==="rush"){const l=s?4:a?5.5:4.5;s&&(c=.8),e.reach=0;for(let h=1;h<=Math.ceil(l*40);h++){const u=Math.min(l,h/40);if(!Yn({x:e.x+e.aim.x*u,z:e.z+e.aim.z*u},e.r,o.blocks))break;e.reach=u}e.end={x:e.x+e.aim.x*e.reach,z:e.z+e.aim.z*e.reach}}else if(n==="acid"){const l=o.speed>.6?o.r*.62:0;e.end={x:o.x-o.fx*l,z:o.z-o.fz*l},e.reach=.65}else n==="slash"?(e.angle=70*Math.PI/180,e.reach=e.r+.6):n==="slam"?(c=1,e.reach=2.3,e.power=27):n==="fan"&&(c=.9,e.angle=110*Math.PI/180,e.reach=2.8,e.power=30);e.until=r+Z(c),e.elite&&t.emit("tell",0,e,e.id,n)}action(t,e,n){const s=t.tick,r=t.player;if(e.hurt&&e.hurt--,e.mode==="burrow"||e.mode==="emerge"||e.mode==="recover"||e.mode==="break"){if(s<e.until)return;e.mode="walk"}if(e.mode==="pause"){s>=e.until&&this.tell(t,e,"rush",!0);return}if(e.mode==="tell"){if(s<e.until)return;if(e.attack==="rush")e.mode="charge";else{(e.attack==="acid"?xt(e.end,r)<=e.reach+r.r:Rd(e,r,r.r))&&n(e.power,e.id,e.kind,e.elite?{dir:de(e,r),meters:e.attack==="slam"?2.9:2.1}:void 0);const l=e.attack==="acid"?e.end:e;t.emit("strike",0,l,e.id,e.attack),e.mode="recover",e.until=s+Z(e.elite?.8:.22);return}}if(e.mode==="charge"){const l={x:e.x,z:e.z},h=Math.min(xt(e.end,e),Kt*(e.kind==="king"?7:6));e.x+=h*e.aim.x,e.z+=h*e.aim.z,!e.struck&&qn(l,e,r,e.r+r.r)<=1&&(n(e.power,e.id,e.kind,{dir:e.aim,meters:e.kind==="king"?3.8:2.6}),e.struck=!0),xt(e,e.end)<1e-5&&(e.double?(e.mode="pause",e.double=!1,e.until=s+Z(.35)):(e.mode="recover",e.until=s+Z(e.kind==="king"?1.1:1)));return}const o=xt(r,e)-r.r-e.r;if(e.aim=de(e,r),s>=e.ready){if(e.elite&&(e.kind==="king"||o<4.4)){const l=e.phase===1?["rush","rush","slam"]:["rush","slam","fan"],h=e.kind==="horn"?"rush":l[e.step++%3];e.double=e.phase===2&&h==="rush",this.tell(t,e,h);return}if(e.kind==="spit"&&o<=3.5){this.tell(t,e,"acid");return}if(e.kind==="guard"&&o<=.55){this.tell(t,e,"slash");return}if(e.kind==="ant"&&o<=.08){this.tell(t,e,"bite");return}}const a=e.kind==="spit"?o<2.6?-1:o>3.5?1:0:o>(e.elite?.57:.014)?1:0,c=!e.elite&&t.tick>=Z(7)&&t.startingOut?.48:e.cfg.speed;e.x+=Kt*c*e.aim.x*a,e.z+=Kt*c*e.aim.z*a,ve(e,e.r,t.player.blocks)}step(t,e){const n=new Map;for(const s of this.list){if(this.action(t,s,e),s.mode!=="walk"||s.elite)continue;const r=Math.floor(s.x/2)+Math.floor(s.z/2)*32;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=n.get(r+o+a*32);if(c)for(const l of c){const h=s.x-l.x,u=s.z-l.z,f=s.r+l.r+.023,d=h*h+u*u;if(d<f*f){const g=Math.sqrt(d)||.001,x=.52*(f-g)/g;s.x+=h*x,s.z+=u*x,l.x-=h*x,l.z-=u*x,ve(l,l.r,t.player.blocks)}}}ve(s,s.r,t.player.blocks),n.has(r)||n.set(r,[]),n.get(r).push(s)}}cleanup(t){for(const n of this.list)n.hp<=0&&(t.kills++,t.addXp(n.cfg.xp),t.emit("kill",n.cfg.xp,n,n.id,n.kind),n.kind==="horn"&&t.drop("box","box",n.x,n.z,.3));this.list=this.list.filter(n=>n.hp>0);const e=this.king;e&&e.hp>0&&e.phase===1&&e.hp<=e.max/2&&(e.phase=2,e.breaks++,e.step=0,e.mode="break",e.double=!1,e.until=t.tick+Z(.8),e.ready=Math.max(e.ready,e.until),t.emit("break",0,e,e.id))}}const ts=Math.PI,ra=[-1,1];function Ka(i){const t=[],e=$e(895);function n(s,r,o,a=1,c=0){t.push({kind:s,x:r,z:o,size:a,yaw:c})}if(i){for(let s=-109;s<16;s+=2.3)for(const r of ra)n("fence",7.25*r,s,2.31,ts/2),e()<.58&&n("tree",r*(8.33+e()*1.43),s,1.2+e()*1.12,e()*ts),n("rock",r*(7.86+e()*2),s+.633,1+e()*1.55);for(const s of ra)for(let r=-115;r<20;r+=17){const o=r+(s>0?8:0)+e()*2,a=(r+115)/17+(s>0?1:0);if(a%3===0)n("barn",s*13.6,o,3.06+.55*e(),-(.35+.35*e())*s),n("hay",s*12.7,o+4,1.96,s*.25),n("barn",s*17.58,o-1.1,1.9,-.83*s);else if(a%3===1){n("crate",s*13.1,o+2,1.73,-.94*s),n("fence",s*14.1,o-1,6.6,.27*s);for(let c=0;c<5;c++)n("sheep",s*(11.7+e()*4.5),o+5+c*1.22,.86,-s*(1.91+e()*.86))}else{for(let c=0;c<2;c++)n("hay",s*13.61,o+c*3.5,2.39,-.17*s);n("crate",s*12.85,o+7,1.94,-s*.42)}for(let c=0;c<4;c++)n("tree",s*(16.9+e()*3.8),o+4+e()*9,1.2+e()*1.8,e()*ts)}}else{for(const{kind:s,x:r,z:o,w:a}of Tr)(s==="cottage"||s==="shed")&&n("barn",r,o,a/.62,.49),s==="pine"&&n("tree",r,o,1.43),s==="cart"&&n("crate",r,o,.91,-.96),s==="rocks"&&n("rock",r,o,3.39);for(const s of ra){for(let r=-12;r<Ht.halfX;r+=.88)n("tree",r,s*(Ht.halfZ+1.24+e()*2),.64+e()*1.28,e()*ts);for(let r=-16;r<Ht.halfZ;r+=.95)n("tree",s*(Ht.halfX+1.26+e()*2),r,.61+e()*1.24,e()*ts);for(let r=-12;r<=12;r+=2)n("post",r,s*16);for(let r=-14;r<=14;r+=2)n("post",s*12,r)}for(const[s,r,o]of[[-9.2,13.5,5],[8,-13,5],[13,4,6],[-14,-8,6],[5,17,5],[-6,-17,5],[14,-5,6]])for(let a=0;a<o;a++)n("tree",s+(e()-.5)*2,r+(e()-.5)*2,.66+e()*.77,e()*ts);for(const[s,r,o]of[[-8.4,-10.44,1.1],[4.92,-7.29,.92],[-4.89,6,.79],[6.19,11,.92],[3.3,-12,.95]])n("hay",s,r,o,-.57);for(const[s,r,o]of[[-10.41,-10.82,-.47],[-6,-13.23,.26],[9.1,11.55,.31],[6.93,12.29,.56],[-5.3,6.7,.3],[5.7,-8.5,.37],[-2.86,11.91,-.33],[2.78,8.61,.42],[-3.13,3.7,-.28]])n("fence",s,r,1.58,o);for(const[s,r]of[[0,3.55],[1.21,2.46],[-3,-4.2],[4,5.6],[-6.6,8.5],[7.8,-10],[.5,-8.2],[-5.4,-6.5],[8,.2]])n("bale",s,r,.57,.31);for(const[s,r]of[[-1.1,1.85],[.1,2.84],[6.1,3.3],[-5.6,-3],[2.4,-9.7],[-7,9.4],[9,-2.2],[-9,2.7]])n("keg",s,r,.68,0);for(const[s,r]of[[3.8,-3.1],[5.1,-3.3],[-5.5,.3],[8.9,6.4],[-2.7,-10.8],[-7.7,12.6],[-9.9,-4.4],[7.2,-13.4]])n("tree",s,r,.98+e()*.38,e());n("tractor",-6.8,12.6,.38,.92),n("barn",9.4,2.9,2.18,-.48),n("crate",-3.6,-7.6,.91,.85),n("windmill",4.2,-11.1,1.32,.35);for(let s=0;s<89;s++){const r=e()*24-12,o=e()*32-16;Math.abs(r)<1.3&&o>1||(n("rock",r,o,e()*.51+.25,s),s%3===0&&n("sprig",r+.18,o-.074,.71+s%5*.075,s*1.2))}}return t}const ci={sprig:{name:"泥块",need:5,gain:1,color:9724990},rock:{name:"石块",need:12,gain:2,color:11640454},bale:{name:"草垛",need:25,gain:9,color:14922826},keg:{name:"火药桶",need:30,gain:10,color:13391650},hay:{name:"麦田",need:40,gain:23,color:15384417},crate:{name:"木车",need:100,gain:44,color:9393205},fence:{name:"栅栏",need:200,gain:24,color:9459251},tree:{name:"松树",need:200,gain:38,color:6578989},windmill:{name:"风车",need:200,gain:56,color:11756342},barn:{name:"农舍",need:500,gain:135,color:12082487},tractor:{name:"拖拉机",need:500,gain:150,color:12207916}};function Di(i){return(i.kind==="rock"&&i.size>2?100:ci[i.kind].need)*10}const Du=i=>!!ci[i.kind]&&Math.abs(i.x)<Ht.halfX&&Math.abs(i.z)<Ht.halfZ;function Hl(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.cos(i.yaw),r=Math.sin(i.yaw);if(i.kind==="fence"||i.kind==="hay"||i.kind==="barn"){const o=i.kind==="fence"?.07:i.size*.49;return Math.hypot(Math.max(0,Math.abs(e*s-n*r)-i.size*(i.kind==="fence"?.5:.76)),Math.max(0,Math.abs(n*s+e*r)-o))}return Math.hypot(e,n)-i.size*({rock:.19,sprig:.08,tree:.25,crate:.52,bale:.74,keg:.25,tractor:1.65,windmill:.4}[i.kind]??0)}const Pd=Ka(!1).filter(Du);class Ld{pieces=Pd.map(t=>({...t}));cargo=[];debris=[];scars=[];blocks=Object.assign(Tr.slice(),{open:!0});constructor(){for(const t of this.pieces){if(!["windmill","tractor","barn"].includes(t.kind)||this.blocks.some(n=>n.x===t.x&&n.z===t.z))continue;const e=t.kind==="windmill"?.4:t.kind==="tractor"?.68:t.size*.62;this.blocks.push({x:t.x,z:t.z,w:e,d:t.kind==="barn"?t.size*.44:e*.84,kind:t.kind})}}nearby(t,e){return this.pieces.filter(n=>!n.gone&&Math.abs(n.x-t.x)<e+2&&Math.abs(n.z-t.z)<e+2&&Hl(n,t)<=e)}crush(t,e){e.gone||(e.gone=!0,this.debris.push({o:e,tick:t.tick,intact:!1}),this.scars.push(e))}take(t,e,n){if(e.gone)return;const s=t.player,r=ci[e.kind];e.gone=!0;const o=this.blocks.findIndex(h=>h.x===e.x&&h.z===e.z);o>=0&&this.blocks.splice(o,1);const a=Di(e)>=1e3,c=10*Math.round((e.kind==="rock"&&a?30:r.gain)*(n?1:.5));s.u+=c;const l=e.kind==="sprig"||e.kind==="rock"&&!a;if(!l){if(this.debris.push({o:e,tick:t.tick,intact:n}),this.scars.push(e),n&&e.kind!=="keg"){const h=s.socket(e);this.cargo=this.cargo.filter(u=>u.local.reduce((f,d,g)=>f+d*h[g],0)<.55),this.cargo.length>=3&&this.cargo.shift(),this.cargo.push({o:e,local:h})}if(e.kind==="keg"){t.fire.burst(e,2.24,84,"barrel");for(const h of this.nearby(e,2.24))Di(h)<=2e3&&this.take(t,h,!1)}else a&&t.fire.burst(e,1.9,45,"charge")}if(n?t.stats.eaten++:t.stats.smashed++,s.rush&&!l){const h=++s.rush.combo;h>1&&t.emit("combo",h,e)}t.emit(l?"pickup":n?"eat":"smash",c,e,0,e.kind)}step(t,e){const n=t.player;this.debris=this.debris.filter(s=>t.tick-s.tick<40);for(const s of this.pieces){if(s.gone)continue;if(Math.abs(n.x-s.x)>n.r+2.4||Math.abs(n.z-s.z)>n.r+2.4){s.blocked=!1;continue}const r=this.blocks.find(l=>l.x===s.x&&l.z===s.z),o=r?Math.hypot(Math.max(0,Math.abs(n.x-s.x)-r.w),Math.max(0,Math.abs(n.z-s.z)-r.d)):Hl(s,n);if(o>n.r+.015){o>n.r+.3&&(s.blocked=!1);continue}const a=Di(s),c=e&&(a<=2e3||n.u>=a*.5);n.u>=a||c||s.kind==="keg"?this.take(t,s,n.u>=a&&s.kind!=="keg"):!s.blocked&&a>=250&&(s.blocked=!0,t.emit("locked",a,s,0,s.kind))}ve(n,n.r,this.blocks),n.frenzy&&!t.stats.frenzy&&(t.stats.frenzy=!0,t.emit("frenzy"),t.fire.burst(n,6,180,"barrel"))}}const Ud={hawk:"猎隼俯冲",mole:"巨鼹连掘",quake:"铁角震波"},_s=5.6,Vl=Z(.86),Dd=Math.PI*2/3,As=Z(1.08),zo=7.6,oa=Z(Ft.clock.bossSecond);function ku(i,t){return It((t-i.at)/As,0,1)*zo}class kd{current;next=1/0;remaining=0;first="hawk";nextKind="hawk";quakeAt=oa;window(t){t.player.band===0||t.tick<Z(60)||t.tick>=oa||(this.next=t.tick+Z(.55),this.remaining=t.player.u>=2500?3:t.player.u>=1e3||t.tick>=Z(150)?2:1,this.nextKind=this.first,this.first=this.first==="hawk"?"mole":"hawk")}launch(t,e,n=1){const s=t.player,r=t.horde.king,o=e==="quake"&&r?r:s,a=e==="hawk"?1.85:e==="mole"?n===1?1.5:1.32:r?.phase===2?1.06:1.31,c={kind:e,round:n,x:o.x,z:o.z,began:t.tick,lock:t.tick+(e==="hawk"?Z(.8):0),at:t.tick+Z(a),yaw:Math.atan2(s.fx,s.fz),radius:e==="hawk"?1.18+s.r*.69:e==="mole"?.84+s.r*.56:zo};this.current=c,t.emit("hunt",n,o,0,e)}strike(t,e,n,s,r){const o=t.player,a=n&&!o.immune&&!o.rush&&!o.boost&&!o.broken;return e.resolved=t.tick,e.dodged=!a,a?(t.loseMass(o.u*s/100+r*Ft.kgUnits,-130,e.kind),e.kind!=="hawk"&&o.launch({dir:de(e,o),meters:e.kind==="quake"?3.2:2.2})):t.emit("evade",0,o,0,e.kind),a}hawk(t,e){const n=t.player,s=t.tick;if(e.held){const r=e.held,o=Math.acos(It(Math.cos(n.angle-r.angle),-1,1));if(n.boost||n.rush||o>=Dd){e.held=void 0,e.dodged=!0,e.resolved=s,t.emit("throwoff",0,n,0,e.kind);return}s>=r.next&&(t.loseMass(n.u*.18+25,-131,"talons"),r.next+=Vl,--r.remaining===0&&(e.held=void 0,e.resolved=s))}else if(s<=e.lock){const r=Math.min(n.speed,3.3)*.84;e.x=n.x+n.fx*r,e.z=n.z+n.fz*r,s===e.lock&&t.emit("huntLock",0,e,0,e.kind)}else s===e.at&&this.strike(t,e,xt(e,n)<=e.radius,34,5)&&!n.broken&&(e.resolved=void 0,e.held={angle:n.angle,next:s+Vl,remaining:3},t.emit("snared",0,n,0,e.kind))}step(t){const e=t.tick,n=t.player,s=t.horde.king;if(n.broken)return;(t.encounters.rooster||t.encounters.traffic.charge||t.encounters.active==="storm"||s||e>=oa)&&(this.remaining=0,this.current?.kind!=="quake"&&(this.current=void 0));const o=this.current;if(!o){if(s&&e>=this.quakeAt&&s.hp>0&&s.mode==="recover")this.launch(t,"quake"),this.quakeAt=e+Z(s.phase===2?3.55:6.2);else if(this.remaining&&e>=this.next){if(n.band===0){this.remaining=0;return}this.launch(t,n.band===1?"hawk":this.nextKind),this.nextKind=this.nextKind==="hawk"?"mole":"hawk",this.next=e+Z(5.28),this.remaining--,n.u<300&&(this.remaining=0)}return}if(o.resolved!==void 0){if(e-o.resolved<Z(.42)||o.kind==="quake"&&e<o.at+As)return;o.kind==="mole"&&o.round===1?this.launch(t,"mole",2):this.current=void 0;return}if(o.kind==="hawk"&&this.hawk(t,o),o.kind==="mole"&&e===o.at){const a=n.x-o.x,c=n.z-o.z,l=a*Math.cos(o.yaw)-c*Math.sin(o.yaw),h=a*Math.sin(o.yaw)+c*Math.cos(o.yaw);this.strike(t,o,Math.abs(l)<=o.radius&&Math.abs(h)<=_s,38,7)}o.kind==="quake"&&e>=o.at&&(xt(o,n)<=ku(o,e)?this.strike(t,o,!0,s?.phase===2?51:42,9):e-o.at>=As&&this.strike(t,o,!1,0,0))}}const Or={rooster:"公鸡啄击",hawk:"猎隼",talons:"鹰爪撕扯",mole:"巨鼹",quake:"铁角震波",hen:"母鸡",swarm:"蜂群",hail:"冰雹",wash:"冲刷",briar:"荆棘",bog:"酸沼",vent:"地火",ram:"公羊",boar:"野猪",scorpion:"赤岩蝎",croc:"沼鳄",venom:"毒液",ant:"工蚁",guard:"兵蚁",spit:"酸蚁",horn:"独角仙",king:"铁角王"},$a=Z(1.16);class Gl{ice=[];soak=0;damaged=!1;step(t,e,n){const s=t.player,r=t.tick;if(e%Z(3)===24&&r+$a<t.encounters.until){const a=Math.floor(e/Z(3)),c=a>0&&s.speed>.4&&!s.rush?Math.min(s.speed,3)*.82:0,l=s.angle+a*1.37;for(let h=0;h<(a===0?3:5);h++){const u=l+(h-1)*Math.PI/2,f=h?3.7+s.r*.54:0;this.ice.push({x:s.x+s.fx*c+Math.sin(u)*f,z:s.z+s.fz*c+Math.cos(u)*f,r:h?.88:1.15,at:r+$a})}t.emit("thunder")}let o=!1;this.ice=this.ice.filter(a=>{const c=r-a.at;if(c<0)return!0;if(c>=Z(2.8))return!1;const l=xt(s,a);if(!c){t.fire.flash("hit",a,a.r);for(const h of t.harvest.nearby(a,a.r))["bale","fence","sprig"].includes(h.kind)&&t.harvest.crush(t,h);l<=a.r+s.r*.48&&!s.immune&&n(r<Z(80)?13:18,-101,"hail")}return l<a.r+.14&&!s.rush&&(o=!0),!0}),o?++this.soak>=Z(.65)&&(this.soak=0,t.hurt(5,-102,"wash")):this.soak=0}}class Id{constructor(t,e){this.side=e;const n=t.player;this.x=n.x+(n.fx*.7+n.fz*e)*2.3,this.z=n.z+(n.fz*.7-n.fx*e)*2.3,ve(this,.23,n.blocks),this.begin(t)}side;x;z;aim={x:0,z:1};mark={x:0,z:0};from={x:0,z:0};radius=0;pass=1;total=3;lock=0;at=0;hit=!1;countered=!1;begin(t){this.lock=t.tick+Z(this.pass===1?1.13:.86),this.at=this.lock+Z(.62),this.track(t)}track(t){const e=t.player,n=Math.min(1.58,.54*xt(e,e.before)/Kt),s=de(e.before,e);this.mark={x:e.x+n*s.x,z:e.z+n*s.z},ve(this.mark,e.r,e.blocks),this.radius=Math.min(.62+e.r,.19+1.45*e.r),this.aim=de(this,this.mark)}progress(t){return It((t-this.lock)/(this.at-this.lock),0,1)}step(t,e){const n=t.player,s=t.tick;if(s<=this.lock){this.track(t);const r={x:n.x+n.fx*.91+n.fz*this.side*1.41,z:n.z+n.fz*.91-n.fx*this.side*1.41},o=de(this,r),a=Math.min(4.2*Kt,xt(this,r));this.x+=o.x*a,this.z+=o.z*a,ve(this,.22,n.blocks),this.aim=de(this,this.mark),s===this.lock&&(this.from={x:this.x,z:this.z})}else if(s<=this.at){const r=this.progress(s);this.x=this.from.x+(this.mark.x-this.aim.x*.29-this.from.x)*r,this.z=this.from.z+(this.mark.z-this.aim.z*.29-this.from.z)*r}if(!n.recoil&&(n.rush||n.boost)&&xt(this,n)<=n.r+.31)return this.countered=!0,t.stats.counters++,t.fire.flash("charge",this,.92),t.emit("repulsed",0,this,-62,"rooster"),!0;if(s===this.at&&(t.fire.flash("hit",this.mark,this.radius),!n.recoil&&!n.rush&&!n.boost&&!n.immune&&xt(this.mark,n)<=this.radius?(this.hit=!0,e(16,-62,"rooster",{dir:this.aim,meters:1.12})):t.emit("sidestep")),s>=this.at+Z(.64)){if(this.pass===this.total||n.band>0)return!0;this.pass++,this.begin(t)}return!1}}const zd=(i,t)=>i.x*t.x+i.z*t.z,Nd={x:0,z:0};class Wl{constructor(t,e,n,s,r){this.kind=e,this.pass=n,this.total=s;const o=e==="tractor",a=e==="rams",c=t.player;this.lockAt=t.tick+Z(n===1?.86:.68),this.speed=(o?11.7:a?8.9:10.4)+(t.tick>=Z(100)?1.5:0),this.radius=o?.98:a?.3:.43,this.offsets=o?[0]:a?[0,-.56,.56]:[0,-.83,.83],this.width=this.radius+this.offsets[this.offsets.length-1];const l=c.angle+r*(n===1?1.24:n===2?1.94:1.52);this.start={x:c.x+Math.sin(l)*6.2,z:c.z-Math.cos(l)*6.2},this.track(t)}kind;pass;total;start={x:0,z:0};dir={x:0,z:1};phase="tracking";outcome;lockAt;launchAt=0;travel=0;speed;radius;offsets;width;length=18;track(t){const e=t.player,n=Math.min(3.1,Math.hypot(e.x-e.before.x,e.z-e.before.z)/Kt),s=de(e.before,e),r=.38+(this.width+e.r)/2.55,o={x:e.x+s.x*n*r,z:e.z+s.z*n*r};this.dir=de(this.start,o),this.launchAt=this.lockAt+Z(Math.max(.44,r-xt(this.start,o)/this.speed))}at(t,e=this.travel){const n=e-(t?.96:0);return{x:this.start.x+this.dir.x*n+this.dir.z*t,z:this.start.z+this.dir.z*n-this.dir.x*t}}step(t,e){const n=t.player;if(this.phase==="tracking"){if(this.track(t),t.tick<this.lockAt)return;this.phase="locked",t.emit("raidLock",this.pass,this.start,0,this.kind)}const s=t.tick>=this.launchAt;if(!s&&!n.rush)return;const r=this.travel;if(s&&(this.phase="running",this.travel+=this.speed*Kt),s&&this.kind==="tractor")for(const o of t.harvest.nearby(this.at(0),this.radius))(o.kind==="fence"||o.kind==="bale")&&t.harvest.crush(t,o);for(const o of this.offsets){if(this.outcome)break;const a=this.at(o,r),c=this.at(o);if(qn({x:a.x-n.before.x,z:a.z-n.before.z},{x:c.x-n.x,z:c.z-n.z},Nd,this.radius+n.r)>1)continue;const l=n.rush;if(l&&l.power===1&&zd(l.dir,this.dir)<-.5){this.outcome="counter",this.phase="clear",t.stats.counters++,n.u+=ct.counterU,n.cooldown=0,l.combo++,t.fire.burst(c,3.4,90,"rush"),t.emit("repel",ct.counterU,c,0,this.kind);return}if(s){if(n.boost>=Z(ct.dashSec-ct.dashIFrameSec)&&Math.abs(n.fx*this.dir.x+n.fz*this.dir.z)<.76){this.outcome="evaded",t.emit("sidestep");break}this.outcome="hit",e.crash(t,this)}}this.travel>=this.length&&(this.phase="clear",this.outcome??="evaded")}}class Fd{charge;pieces=[];hits=0;next=0;side=1;begin(t,e,n){this.hits=0,this.side=n;const s=t.tick<Z(80)?2:3;this.charge=new Wl(t,e,1,s,n),this.next=t.tick+Z(3.9)}step(t){let e=this.charge;if(e.phase==="clear"){if(e.pass===e.total)return!0;if(t.tick<this.next)return!1;this.next=t.tick+Z(3.9),this.side*=-1,this.charge=e=new Wl(t,e.kind,e.pass+1,e.total,this.side),t.emit("approach",e.pass,e.start,0,e.kind)}return e.step(t,this),!1}crash(t,e){const n=t.player,s=e.kind==="tractor",r=e.kind==="rams";this.hits++,t.stats.crashes++;const o=t.hurt(s?30:r?16:21,s?-61:r?-63:-60,e.kind,{dir:e.dir,meters:s?4.2:r?1.85:3});n.hit=Z(.32),t.emit("spill",-o,n,0,e.kind),t.fire.flash("hit",n,n.r+.52);const a={x:n.x,z:n.z};for(let c=0;c<3;c++){const l=Math.floor(o*(c+1)/6)-Math.floor(o*c/6);if(!l)continue;const h=Math.atan2(-e.dir.x,-e.dir.z)+(c-1)*1.25,u={x:n.x+Math.sin(h)*(n.r+1.15),z:n.z+Math.cos(h)*(n.r+1.15),born:t.tick,from:a,u:l};ve(u,.2,n.blocks),this.pieces.push(u)}}recover(t){if(!this.pieces.length)return;const e=t.player;this.pieces=this.pieces.filter(n=>{const s=t.tick-n.born;return s>Z(5)?!1:e.recoil||s<Z(.46)||xt(n,e)>e.r+.21?!0:(e.u+=n.u,t.emit("pickup",n.u,n,0,"salvage"),!1)})}}const Hs={rooster:["公鸡连啄","变红后转向 · 冲刺撞开"],rams:["羊群猛冲","红线锁定后横移"],gold:["黄金母鸡","抓住它拿补给箱"],herd:["牛群暴走","变红后转向 · 蓄满迎击"],swarm:["蜂群来袭","蓄力撞散蜂群"],storm:["冰雹暴雨","躲开红圈 · 积水冲掉重量"],shower:["天降大粪","抢收金色粪团"],tractor:["拖拉机突袭","变红后转向 · 蓄满迎击"],thief:["抢球大盗","追上对手，夺回粮袋"]},Od=["gold","swarm","shower","thief"];class Bd{active;until=0;next=Z(20);began=0;points=[];deck=[];rng;stolen=0;rooster;traffic=new Fd;weather=new Gl;index=0;constructor(t){this.rng=$e(t+407)}heavyWaves=0;choose(t){const e=this.index++;if(e%2===0){const n=t.player.band;return n===0?"rooster":n===1?"rams":n===2?"herd":this.heavyWaves++%2===0?"tractor":"herd"}if(e%6===1)return"storm";if(!this.deck.length){this.deck=Od.slice();for(let n=this.deck.length-1;n>0;n--){const s=Math.floor(this.rng()*(n+1));[this.deck[n],this.deck[s]]=[this.deck[s],this.deck[n]]}}return this.deck.pop()}start(t,e){const n=t.player;this.stolen=0,this.rooster=void 0,this.active=e,this.traffic.charge=void 0,this.points=[],this.began=t.tick,this.until=t.tick+Z(13),this.next=t.tick+Z(16+Math.floor(4*this.rng())),n.rainy=e==="storm",n.rainy&&(this.weather=new Gl);const s=(r,o,a=0,c=0,l=0)=>{this.points.push({x:r,z:o,a:l,speed:c,delay:a,hit:!1,gone:!1})};if(e==="rooster")this.rooster=new Id(t,this.rng()<.5?-1:1),t.tick<Z(35)&&(this.rooster.total=2);else if(e==="rams"||e==="herd"||e==="tractor")this.traffic.begin(t,e,this.rng()<.5?-1:1);else if(e!=="storm"){t.hunts.window(t);const r=e==="swarm"?9:e==="shower"?12:1;for(let o=0;o<r;o++){const a=n.angle+Math.PI*2*o/r+(r===1?.37:this.rng()*.4),c=n.r+1.8+this.rng()*1.7,l={x:n.x+Math.sin(a)*c,z:n.z-Math.cos(a)*c};ve(l,.38,n.blocks),xt(l,n)<n.r+.9&&(l.x=n.x+(n.x>0?-c:c),ve(l,.38,n.blocks)),s(l.x,l.z,e==="shower"?o*20+46:e==="swarm"?45+o*9:0,0,a)}}t.emit("encounter",0,n,0,e)}get target(){if(!(this.active!=="gold"&&this.active!=="thief"))return this.points.find(t=>!t.gone)}stop(t,e){const n=e?this.traffic.charge?ct.raidRewardU:ct.eventRewardU:0;this.traffic.charge=void 0,e&&(t.stats.events++,t.player.u+=n),t.emit(e?"reward":"missed",n,t.player,0,this.active),this.active=void 0,this.rooster=void 0,t.player.rainy=!1,this.weather.ice=[],this.points=[]}step(t,e){const n=t.player,s=t.tick;this.traffic.recover(t),!this.active&&s>=this.next&&(!t.startingOut||n.band>0)&&s<Z(Ft.clock.bossSecond-14)&&this.start(t,this.choose(t));const r=this.active;if(!r)return;const o=s-this.began;if(s>=this.until){this.stop(t,r==="storm"&&!this.weather.damaged||r==="shower"&&this.points.filter(a=>a.gone).length>=5);return}if(r==="storm")return this.weather.step(t,o,e);if(this.rooster){const a=this.rooster;a.step(t,e)&&this.stop(t,a.countered||!a.hit);return}if(r==="rams"||r==="herd"||r==="tractor"){this.traffic.step(t)&&this.stop(t,!this.traffic.hits);return}for(const[a,c]of this.points.entries()){if(c.gone||c.delay>o)continue;const l=de(c,n);if(r!=="shower"){const f=r==="gold"||r==="thief"&&c.hit;c.a=Math.atan2(l.x,l.z)+(f?Math.PI:0)+Math.sin(o*.052+a)*.57;const d=r==="swarm"?1.7:r==="gold"?1.63:2.05;c.x+=Math.sin(c.a)*Kt*d,c.z+=Math.cos(c.a)*Kt*d,ve(c,.2,n.blocks)}if(n.recoil||xt(c,n)>n.r+.23)continue;const h=n.rush||n.boost||n.frenzy;if(r==="thief"&&!c.hit&&!h){if(n.immune)continue;c.hit=!0,this.stolen=t.loseMass(5*Ft.kgUnits,-50,"thief"),this.stolen&&t.emit("stolen",-this.stolen),c.x+=n.x>0?-3.35:3.35,ve(c,.25,n.blocks),t.emit("robbed");continue}if(r==="swarm"&&!h){e(7,-80-a),c.hit=!0,c.gone=!0;continue}c.gone=!0;const u=r==="gold"?300:r==="shower"?120:r==="swarm"?40:400+this.stolen;n.u+=u,t.emit("pickup",u,c),t.fire.flash("charge",c,.6),(r==="gold"||r==="thief")&&t.drop("box","box",n.x,n.z,.3)}if(this.points.every(a=>a.gone)){const a=this.points.filter(c=>!c.hit).length;r==="swarm"&&a>=4&&t.drop("box","box",n.x,n.z,.3),this.stop(t,r==="swarm"?a>=4:!0)}}}const Gi=Z(.2),Ja=Z(.95),qo=i=>It((i.wind-Gi)/(Ja-Gi),0,1),ur=(i,t)=>Pu(i,!0)*(.5+.5*t);function Hd(i,t){const e=i.player;if(e.recoil)return e.advanceImpact(),e.recoil||i.emit("land"),{dash:!1,boosted:!1,rolling:!1};if(e.rush)return Xl(e,e.rush);if(t.cancel&&(e.wind=0),t.hold&&!e.cooldown&&!e.boost&&!t.cancel){if(e.wind===Ja-1&&i.emit("primed"),e.wind=Math.min(Ja,e.wind+1),e.wind>=Gi)return e.save(),e.speed=0,(t.x||t.z)&&(e.angle=Math.atan2(t.x,-t.z)),{dash:!1,boosted:!1,rolling:!1}}else if(e.wind>=Gi&&!t.cancel){const n=qo(e);e.wind=0,e.cooldown=e.dashTicks;const s=ur(e.r,n);return e.rush={dir:{x:e.fx,z:e.fz},power:n,range:s,remaining:s,age:0,hits:new Set,combo:0},i.stats.rushes++,i.emit("rush",Math.round(100*n)),i.fire.flash("charge",e,e.r+.35),Xl(e,e.rush)}else t.hold||(e.wind=0);return t.dash&&!t.hold&&!e.cooldown&&!t.x&&!t.z?e.move({...t,x:e.fx,z:e.fz}):e.move(t)}function Xl(i,t){i.save();const e=Math.min(Math.min(8+4*t.power,2+1.6*t.range)*Kt,t.remaining);i.x+=t.dir.x*e,i.z+=t.dir.z*e,t.obstacle=Yn(i,i.r,i.blocks)?void 0:{x:i.x,z:i.z},t.obstacle&&ve(i,i.r,i.blocks);const n=xt(i.before,i);return t.remaining-=Math.min(n,e),i.speed=n/Kt,i.advance(),i.immune=Math.max(i.immune,2),{dash:++t.age===1,boosted:!0,rolling:!0}}function Vd(i){const t=i.player,e=t.rush;!e||e.interrupted||(e.obstacle&&!Yn(e.obstacle,t.r,t.blocks)&&(e.remaining=0,i.emit("blocked")),e.remaining<=1e-6&&i.fire.burst(t,t.r+1.15+e.power,Math.round(16+28*e.power),"rush"))}function Gd(i){const t=i.player,e=t.rush;e&&(i.stats.best=Math.max(i.stats.best,e.combo),!(!e.interrupted&&e.remaining>1e-6)&&(t.rush=void 0,t.speed=0,t.immune=Math.max(t.immune,10),e.combo>=3&&(t.cooldown=e.combo>=5?0:Math.floor(t.cooldown/2)),i.emit("rushEnd",e.combo)))}const Wd={ram:"羊群夹击",boar:"十字荆棘",scorpion:"毒针齐射",croc:"死亡漩涡"},Yl={ram:"穿过绿色缺口",boar:"斜向躲开十字",scorpion:"冲过毒针",croc:"冲出漩涡"},wo=i=>i>=1e4?4:i>=5e3?3:i>=2500?2:i>=1e3?1:0,ql=1.88,ki=8,Iu=5.8,Eo=10.5,jl=Z(.91),Xd={ram:1.35,boar:1.76,scorpion:1.32,croc:2.22};class Yd{constructor(t,e,n){this.tier=n,this.kind=t.kind,this.origin={x:t.x,z:t.z},this.target={x:e.player.x,z:e.player.z},this.axis=de(this.origin,this.target);const s=t.phase===2;if(t.windup=Z(Xd[t.kind]-.052*n-(s?.08:0)),this.at=e.tick+t.windup,this.gap=(t.step%4<2?1:-1)*ql,this.speed=0,this.kind==="ram"){const r=2+Math.ceil(n/2);for(let o=-r;o<=r;o++){const a=o*ql;a!==this.gap&&this.lanes.push(a)}this.radius=.79+n*.063,this.speed=8.5+n*1.2,this.duration=Z(2*ki/this.speed)}else if(this.kind==="boar")this.radius=.83+n*.17,this.duration=Z(.45+.1*n);else if(this.kind==="scorpion"){this.radius=.48+.052*n,this.speed=6.3+.74*n;const r=2+Math.ceil(n/2),o=1+ +(n>=2)+ +(n>=4),a=Math.atan2(this.axis.x,this.axis.z);for(let c=0;c<o;c++)for(let l=-r;l<=r;l++){const h=a+(l+c%2*.5)*.34;this.rays.push({x:Math.sin(h),z:Math.cos(h),delay:c*jl})}this.duration=Math.ceil(Eo/this.speed/Kt)+(o-1)*jl}else this.radius=2.18+n*.27,this.speed=.92+n*.245,this.duration=Z(.46)}tier;kind;origin;target;axis;at;duration;radius;speed;gap;lanes=[];rays=[];hit=new Set;point(t,e){const{x:n,z:s}=this.axis;return{x:this.target.x+e*n+t*s,z:this.target.z+e*s-t*n}}herdAt(t){return It((t-this.at)*Kt*this.speed-ki,-ki,ki)}dart(t,e){const n=It((e-this.at-t.delay)*Kt*this.speed,0,Eo);return{x:this.origin.x+n*t.x,z:this.origin.z+n*t.z}}live(t,e){const n=e-this.at-t.delay;return n>=0&&n<=Math.ceil(Eo/this.speed/Kt)}step(t,e,n){const s=e.tick,r=e.player,o=s-this.at;if(o<0){if(this.kind==="croc"&&!r.rush&&!r.boost&&!r.recoil){const l=xt(this.target,r);if(l>0&&l<this.radius+2.1){const h=de(r,this.target),u=Math.min(l,this.speed*Kt*(1+.32*o/t.windup)),{x:f,z:d}=r;r.x+=h.x*u,r.z+=h.z*u,ve(r,r.r,r.blocks),Za(r.rot,r.x-f,r.z-d,r.r)}}return!1}o||(t.mode="charge",e.emit("guardianStrike",this.tier,this.target,t.id,t.kind),this.kind==="croc"&&(Object.assign(t,this.point(0,-t.jawOffset)),ve(t,t.r,r.blocks),e.fire.flash("hit",this.target,this.radius)));const a=(l=0)=>{this.hit.has(l)||(this.hit.add(l),!r.rush&&!r.boost&&n(t.power,t.id,t.kind,this.kind==="scorpion"?void 0:{dir:this.kind==="ram"?this.axis:de(t,r),meters:2.35+this.tier*.23}))},c=(l,h)=>qn({x:l.x-r.before.x,z:l.z-r.before.z},{x:h.x-r.x,z:h.z-r.z},{x:0,z:0},this.radius)<=1;switch(this.kind){case"ram":for(const l of this.lanes)c(this.point(l,this.herdAt(s-1)),this.point(l,this.herdAt(s)))&&a();break;case"boar":{const l=Math.abs(r.x-this.target.x),h=Math.abs(r.z-this.target.z);Math.min(l,h)<=this.radius&&Math.max(l,h)<=Iu&&a();break}case"scorpion":for(const l of this.rays)this.live(l,s)&&c(this.dart(l,s-1),this.dart(l,s))&&a(l.delay);break;case"croc":!o&&xt(r,this.target)<=this.radius&&a();break}return o>=this.duration}}const Qa=["ram","boar","scorpion","croc"],Ti={ram:"金角羊王",boar:"裂林獠王",scorpion:"熔背蝎后",croc:"深潭鳄王"},Zl={ram:"侧闪后远离震地圈",boar:"换向连冲 · 蓄满迎击",scorpion:"穿过毒圈间隙",croc:"离开水纹 · 提防扫尾"},qd={x:0,z:0};class Br extends Uu{constructor(t,e,n,s){super(t,e,n,s),this.home=n,s&&(this.guardian=!0,this.r*=1.64,this.mode="emerge")}home;skill;tier=0;specialNext;marks=[];windup=0;chain=0;respawn=0;sweepAt=-1/0;get jawOffset(){return this.guardian?1.95:1.08}get wildlife(){return!0}get elite(){return this.guardian}get submerged(){return this.kind==="croc"&&this.mode==="tell"&&this.attack==="bite"}get active(){return super.active&&!this.submerged&&this.mode!=="emerge"}get name(){return this.guardian?Ti[this.kind]:this.cfg.name}get label(){return this.skill?Wd[this.kind]:this.mode==="recover"?"破绽 · 反击":this.mode!=="tell"&&this.mode!=="charge"?this.phase===2?"狂暴":"出没":this.attack==="slam"?this.kind==="croc"?"扫尾 · 远离":"震地 · 远离":this.kind==="croc"?"伏击 · 离开水纹":this.kind==="scorpion"?"毒雨 · 躲开落点":this.kind==="boar"?this.chain?"回身冲撞":"獠牙冲锋":"低头冲撞"}interrupt(t){super.interrupt(t),this.skill=void 0,this.chain=0}recover(t){this.skill=void 0,this.mode="recover",this.until=t+Z(this.guardian?1.22-this.tier*.07:1.04),this.ready=t+Z(this.guardian?(this.phase===2?1.75:2.3)-this.tier*.17:this.cfg.cd),this.chain=0}telegraph(t,e=!1){const n=t.player,s=t.tick;this.mode="tell",this.start={x:this.x,z:this.z},this.tier=this.guardian?wo(n.u):0,this.windup=Z((e?1.06:this.chain?.94:this.cfg.tell)-this.tier*.036),this.until=s+this.windup;const r=this.phase===2;if(this.power=this.cfg.damage+(this.guardian?(r?14:11)+this.tier*3:0),this.guardian&&!e&&!this.chain){const l=this.specialNext??this.tier>0;if(this.specialNext=!l,this.step++,l){this.attack="special";const h=this.skill=new Yd(this,t,this.tier);this.power+=6,this.until=h.at,this.aim=h.axis,this.reach=h.radius,this.marks=[],t.emit("guardianTell",this.tier,this,this.id,this.kind);return}}const o=this.kind==="ram"?.46:this.kind==="boar"?.88:this.kind==="scorpion"?.73:.92,a=n.rush?0:Math.min(3,n.speed)*o,c={x:n.x+n.fx*a,z:n.z+n.fz*a};if(this.aim=de(this,c),this.marks=[],e)this.attack="slam",this.reach=this.kind==="croc"?2.35:2,this.marks=[this.start];else if(this.kind==="croc")this.attack="bite",this.reach=this.guardian?1.78:1.24,this.end=c,this.marks=[c];else if(this.kind==="scorpion"){if(this.attack="acid",this.reach=this.guardian?1.19:.98,this.end=c,this.marks=[c],this.guardian)for(const l of[-1,1])this.marks.push({x:this.end.x+3.05*l*this.aim.z,z:this.end.z-3.05*l*this.aim.x}),r&&this.marks.push({x:this.end.x+3.72*l*this.aim.x,z:this.end.z+3.72*l*this.aim.z})}else this.attack="rush",this.reach=this.kind==="ram"?8:10,this.end={x:this.x+this.aim.x*this.reach,z:this.z+this.aim.z*this.reach};t.emit("beastTell",this.power,this,this.id,this.kind)}afterRush(t){this.guardian&&this.kind==="ram"&&xt(this,t.player)<4.2?this.telegraph(t,!0):this.guardian&&this.kind==="boar"&&this.chain<(this.phase===2?2:1)?(this.chain++,this.telegraph(t)):this.recover(t.tick)}act(t,e){const n=t.tick,s=t.player;if(this.hurt&&this.hurt--,this.guardian&&this.hp<=this.max/2&&this.phase===1&&(this.phase=2,t.emit("enrage",0,this,this.id,this.kind)),this.mode==="recover"||this.mode==="emerge"){if(n<this.until)return;this.mode="walk",this.chain=0}const r=xt(this,s);if(this.mode==="walk"){const o=!this.guardian&&(s.band===0||xt(s,this.home)>10||n<Z(10)),a=o?this.home:s;this.aim=de(this,a);const c=this.kind==="ram"?4.2:this.kind==="boar"?5.4:6.1,l=this.guardian&&(this.specialNext??wo(s.u)>0);if(!o&&n>=this.ready&&r<(l?8.6:c)+s.r){this.telegraph(t);return}if(o?xt(this,a)>.13:r>s.r+(this.kind==="scorpion"?3.6:1.07)){const h=this.cfg.speed*(this.guardian?1.55+wo(s.u)*.12:1);this.x+=this.aim.x*h*Kt,this.z+=this.aim.z*h*Kt,ve(this,this.r,s.blocks)}return}if(this.skill){this.skill.step(this,t,e)&&this.recover(n);return}if(!this.guardian&&this.attack==="rush"&&(s.boost||s.rush)&&r<=s.r+this.r+.16){this.recover(n),t.fire.flash("charge",this,1),t.emit("repulsed",0,this,this.id,this.kind);return}if(this.mode==="tell"){if(n<this.until)return;if(this.attack!=="rush"){this.submerged?(this.x=this.end.x-this.aim.x*this.jawOffset,this.z=this.end.z-this.aim.z*this.jawOffset,ve(this,this.r,s.blocks)):this.attack==="slam"&&(this.sweepAt=n);for(const o of this.marks)t.fire.flash("hit",o,this.reach),this.attack==="acid"&&t.world.pools.push({...o,r:this.reach,ready:n+Z(.9),until:n+Z(3.3)}),xt(o,s)<=this.reach+s.r*.46&&e(this.power,this.id,this.kind,this.attack==="acid"?void 0:{dir:de(this,s),meters:this.guardian?2.3:1.5});this.guardian&&this.attack==="bite"?this.telegraph(t,!0):this.recover(n);return}this.mode="charge"}if(this.mode==="charge"){const o={x:this.x-s.before.x,z:this.z-s.before.z},a=Math.min(xt(this,this.end),Kt*((this.kind==="ram"?9.5:12.8)+this.tier*.72));this.x+=this.aim.x*a,this.z+=this.aim.z*a;const c=qn(o,{x:this.x-s.x,z:this.z-s.z},qd,this.r+s.r)<=1;if(c&&s.rush?.power===1&&this.guardian){this.interrupt(n),t.fire.flash("charge",this,1.5),t.emit("counter",0,this,this.id,this.kind);return}c&&e(this.power,this.id,this.kind,{dir:this.aim,meters:(this.kind==="ram"?1.8:2.35)+(this.guardian?.85:0)}),(c||xt(this,this.end)<1e-5)&&this.afterRush(t)}}}const Kl=[["牧场","留神公羊顶撞"],["荆棘松林","野猪刨地后侧闪"],["赤岩坡","赤岩蝎喷毒 · 离开红圈"],["酸水湿地","沼鳄伏击 · 离开水纹"]],tc=Ht.halfX*2,ec=Ht.halfZ*2;function $l(i,t){return((i+3*t+2*Math.floor(i*t/3))%4+4)%4}const zu=(i,t)=>(t+i.offset)%Z(3.6),jd=(i,t)=>i+","+t;class Zd{cache=new Map;active=new Set;col=1/0;row=1/0;land=0;traps=[];animals=[];pools=[];engaged=[];chief;serial=-1e3;get visited(){return this.cache.size}create(t,e,n){const s={drops:[],props:[],traps:[],animals:[]};if(!e&&!n)return s.animals.push(new Br(this.serial--,"ram",{x:10.6,z:-3.6}),new Br(this.serial--,"ram",{x:-11.1,z:4.5})),s;const r=$e(t.seed^Math.imul(e,73856093)^Math.imul(n,19349663)),o=g=>g[Math.floor(r()*g.length)],a=$l(e,n),c=e*tc,l=n*ec,h=(g,x)=>({x:c+g,z:l+x}),u=(g,x,m)=>s.props.push({...x,kind:g,size:m,yaw:r()*Math.PI*2}),f=t.items.length,d=["hive",...Ht.podOrder];for(let g=0;g<2;g++){const x=h((g?1:-1)*(4+4*r()),(g?1:-1)*(4+7*r()));t.source(d[(Math.abs(e*3+n*5)+g*3)%d.length],x.x,x.z)}for(let g=0;g<6;g++){const x=r()*6.28,m=(r()-.5)*17,p=(r()-.5)*25;for(let M=0;M<5;M++)t.food(o(["pellet","carrot","clod","pat"]),c+m+(M-2)*Math.sin(x),l+p+(M-2)*Math.cos(x))}for(let g=0;g<10;g++){const x=h((r()-.5)*21,(r()-.5)*29);if(a===0){const m=o(["fence","bale","hay","keg","crate"]);u(m,x,m==="bale"?.63:m==="fence"?1.86:1)}else if(a===1)for(let m=0;m<3;m++)u("tree",{x:x.x+r()*1.58,z:x.z+r()*1.41},.7+r()*.72);else a===2?u(g%4?"rock":"keg",x,g%4?1.3+1.95*r():1):(u("sprig",x,1.32),u("rock",{x:x.x+.46,z:x.z-.3},1.5))}if(a)for(let g=0;g<6;g++)s.traps.push({...h((g%2?1:-1)*(2+r()*6),(Math.floor(g/2)-1)*10+r()*4-2),kind:a===1?"briar":a===2?"vent":"bog",r:a===3?2.48:1.57,offset:Math.floor(r()*216),ready:0});for(let g=0;g<(a?2:4);g++){const x=h((r()-.5)*18,(r()-.5)*28);g<2?s.animals.push(new Br(this.serial--,Qa[a],x)):t.drop("animal","cow",x.x,x.z,.42,1e3,200)}return s.drops=t.items.splice(f),s}stream(t){const e=t.player,n=Math.floor(e.x/tc+.5),s=Math.floor(e.z/ec+.5);if(n===this.col&&s===this.row)return;const r=new Set,o=$l(n,s);o!==this.land&&(this.survey=0,t.emit("region",o,e)),this.col=n,this.row=s,this.land=o;for(let a=n-1;a<=n+1;a++)for(let c=s-1;c<=s+1;c++){const l=jd(a,c);if(r.add(l),this.active.has(l))continue;const h=this.cache.get(l)??this.create(t,a,c);this.cache.set(l,h),t.harvest.pieces.push(...h.props),t.items.push(...h.drops),this.traps.push(...h.traps),this.animals.push(...h.animals)}for(const a of this.active){if(r.has(a))continue;const c=this.cache.get(a),l=new Set(c.drops),h=new Set(c.props);t.items=t.items.filter(u=>!l.has(u)),t.harvest.pieces=t.harvest.pieces.filter(u=>!h.has(u)),this.traps=this.traps.filter(u=>!c.traps.includes(u)),this.animals=this.animals.filter(u=>!c.animals.includes(u))}this.active=r}conquered(t){return this.defeated.has(t)}survey=0;next=Z(20);defeated=new Set;decide(t){const e=t.tick,n=t.player,s=Z(Ft.clock.bossSecond),r=Qa[this.land];if(this.survey++,this.chief){(e>=s-1||xt(this.chief,n)>16)&&(t.emit("retreat",0,this.chief,this.chief.id,this.chief.kind),this.chief=void 0,this.next=e+Z(12));return}if(n.band===0||!this.animals.length||this.defeated.has(r)||e<this.next||this.survey<Z(7)||e>=s-Z(20)||t.hunts.current||t.encounters.rooster||t.encounters.traffic.charge||t.encounters.active==="storm"||t.horde.list.some(u=>u.kind==="horn"))return;const o=n.r+4.1,a=n.angle+.45,c={x:n.x+o*Math.sin(a),z:n.z-o*Math.cos(a)};ve(c,1,n.blocks);const l=400+Math.floor(e/60)*4+Math.min(490,Math.floor(n.u*.055)),h=this.chief=new Br(this.serial--,r,c,l);h.aim=de(h,n),h.until=e+Z(.92),t.emit("guardian",l,h,h.id,r)}cleanup(t){for(const e of this.engaged){if(e.hp>0||e.respawn)continue;t.kills++,e.respawn=t.tick+Z(32);const n=e.guardian?20:e.cfg.xp;t.addXp(n),t.emit("kill",n,e,e.id,e.kind),e.guardian&&(this.defeated.add(e.kind),this.next=t.tick+Z(26),this.chief=void 0,t.stats.guardians++,t.drop("box","box",e.x,e.z,.35),t.emit("trophy",0,e,e.id,e.kind),t.tracked="box")}}step(t,e){const n=t.player,s=t.tick;n.mud&&n.mud--,this.decide(t),this.engaged.length=0;for(const r of this.animals){if(r.hp<=0){if(s<r.respawn||xt(n,r.home)<6)continue;Object.assign(r,r.home,{hp:r.max,mode:"walk",respawn:0,chain:0})}r.act(t,e),xt(r,n)<11&&this.engaged.push(r)}this.chief&&(this.chief.act(t,e),this.engaged.push(this.chief)),this.pools=this.pools.filter(r=>r.until<=s?!1:(!n.rush&&!n.boost&&s>=r.ready&&xt(r,n)<r.r+n.r*.2&&(e(9,-171,"venom"),r.ready=s+Z(1)),!0));for(const r of this.traps)n.rush||n.boost||xt(n,r)>r.r+n.r*.26||(r.kind==="bog"&&(n.mud=12),!(n.immune||s<r.ready)&&(r.kind==="vent"&&zu(r,s)<Z(2.98)||(e(r.kind==="vent"?22:r.kind==="bog"?8:12,-104,r.kind),r.ready=s+Z(1.28))))}}const Kd=(i,t,e)=>xt(t,i)-t.r-(xt(e,i)-e.r)||t.id-e.id;class $d{constructor(t,e){this.g=t,this.enemies=e}g;enemies;shots=[];flashes=[];serial=0;lastArc=0;blastAt=0;lastCloud=-10;clouds=[];eggs=[];bird(t){const e=this.g.player,n=this.g.tick*.039+t*Math.PI/Math.max(1,e.forms.flock);return{x:e.x+(e.r+.54)*Math.sin(n),z:e.z+(e.r+.54)*Math.cos(n)}}fired={};volleys=0;damage={};pending=new Map;flash(t,e,n,s=e,r=12){this.flashes.push({x:e.x,z:e.z,kind:t,r:n,to:{x:s.x,z:s.z},life:r,total:r})}hit(t,e,n){t.kind==="king"&&n!=="rush"&&n!=="roll"&&t.mode!=="break"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*(t.phase===1?.26:.48)))),t.guardian&&n!=="rush"&&n!=="roll"&&t.mode!=="recover"&&(e=Math.max(1,Math.round(e*.42))),this.pending.set(t,(this.pending.get(t)||0)+e),this.damage[n]=(this.damage[n]||0)+e}area(t,e){return this.enemies().filter(n=>n.active&&xt(n,t)<=e+n.r).sort((n,s)=>Kd(t,n,s))}target(t,e){const n=this.g.player,s=this.area(n,e+n.r);if(t==="hive"||t==="venom")return s.find(r=>r.kind==="king")||s.find(r=>r.elite)||s[0];if(t==="mill"||t==="mushroom"||t==="storm"){let r=0,o=s[0];for(const a of s.slice(0,8)){const c=this.area(a,t==="mill"?1.4:t==="storm"?1.6:1.1).length;c>r&&(o=a,r=c)}return o}return s[0]}arc(t,e,n,s){this.flash(t,n,.036,e),this.hit(e,s,t)}launch(t,e=!1){const n=this.g,s=n.player,r=t.kind,o=Ee(r),a=o.range*s.mult("aim"),c=t.rank-1,l=this.target(r,a);if(!l)return!1;const h=de(s,l),u={x:s.x+s.r*h.x,z:s.z+s.r*h.z},f={x:l.x,z:l.z},d=Math.floor(o.hit[c]*(100+n.power)/100),g=++this.serial;if(this.fired[r]=(this.fired[r]||0)+1,n.emit(e?"salvo":"fire",0,u,g,r),r==="cactus"){for(const x of this.area(s,a+s.r))this.hit(x,d,r);this.flash(r,s,a+s.r)}else if(r==="rod"){const x=new Set;let m=l,p=u;for(;m&&x.size<3;)this.arc(r,m,p,d),x.add(m.id),p=m,m=this.area(p,1.8).find(M=>!x.has(M.id))}else if(r==="mill"||r==="storm"){const x=r==="mill"?1.4:1.6,m=this.area(f,x);for(const p of m)if(!p.elite&&!p.wildlife){const M=de(p,f),y=Math.min(.65,xt(p,f));p.x+=M.x*y,p.z+=M.z*y,ve(p,p.r,s.blocks)}for(const p of m.slice(0,r==="mill"?m.length:5))r==="mill"?this.hit(p,d,r):this.arc(r,p,u,d);this.flash("wind",f,x)}else{const x=r==="hive"||r==="venom",p=x?6.5:r==="wheel"||r==="spike"?7:r==="hen"?8:0;for(let M=0;M<(x?o.count[c]:1);M++){const y=x?(M-(o.count[c]-1)/2)*.14:0,_={id:g,kind:r,x:u.x-h.z*y,z:u.z+h.x*y,from:u,to:f,d:h,target:l.id,age:0,life:x?Z(2):p?Z(a/p)+1:Z(.35),speed:p,power:d,range:a,hit:new Set,again:!1,index:M,near:r==="spike"?this.area(s,s.r+1).map(A=>A.id):[]};this.shots.push(_)}}return e||(t.cd=Z(o.cd)),!0}burst(t,e,n,s){this.splash(s,t,e,n)}mutate(){const t=this.g,e=t.player,n=e.forms;if(n.spark&&e.dist-this.lastArc>=6-n.spark){const s=this.area(e,e.r+4.1).slice(0,1+2*n.spark);let r=e;for(const o of s)this.arc("rod",o,r,19+7*n.spark),r=o;s.length&&(this.lastArc=e.dist)}if(n.thorns&&t.tick%60===0){const s=e.r+.67+.34*n.thorns;this.area(e,s).length&&this.splash("cactus",e,s,22*n.thorns)}if(n.gas&&(e.dist-this.lastCloud>.94&&(this.clouds.push({x:e.x,z:e.z,until:t.tick+180}),this.lastCloud=e.dist),this.clouds=this.clouds.filter(s=>s.until>t.tick),t.tick%24===0))for(const s of this.enemies())s.active&&this.clouds.some(r=>xt(r,s)<s.r+.62+.22*n.gas)&&this.hit(s,8*n.gas,"gas");if(n.flock){const s=n.flock===1?33:19;if(t.tick%s===0){const r=this.bird(t.tick/s%(2*n.flock)),o=this.area(r,4.7)[0];o&&this.eggs.push({...r,from:r,age:0,target:o,damage:15})}this.eggs=this.eggs.filter(r=>{const o=r.target;return o.active?(r.age++,r.x=r.from.x+(o.x-r.from.x)*r.age/16,r.z=r.from.z+(o.z-r.from.z)*r.age/16,r.age<16?!0:(this.hit(o,r.damage,"flock"),!1)):!1})}}splash(t,e,n,s){for(const r of this.area(e,n))this.hit(r,s,t);this.flash(t,e,n,e,15)}advance(t){const e=t.kind,n=e==="hive"||e==="venom";if(t.age++,!t.speed){const c=Math.min(1,t.age/t.life);if(t.x=t.from.x+(t.to.x-t.from.x)*c,t.z=t.from.z+(t.to.z-t.from.z)*c,c<1)return!0;if(e==="mushroom"){const l=t.age-t.life;return l%Z(.5)===0&&this.splash(e,t,1.1,t.power),l<Z(1)}return this.splash(e,t,e==="barrel"?1.15:1.35,t.power),!1}const s={x:t.x,z:t.z};if(n){let c=this.enemies().find(l=>l.id===t.target&&l.active);if(!c&&!t.again&&(t.again=!0,c=this.area(t,t.range)[0],c&&(t.target=c.id)),!c)return!1;if(t.d=de(t,c),t.x+=t.d.x*t.speed*Kt,t.z+=t.d.z*t.speed*Kt,qn(s,t,c,c.r+.07)<=1){if(this.hit(c,t.power,e),e==="venom"){this.flash("venom",c,.8);for(const l of this.area(c,.8).filter(h=>h!==c).slice(0,3))this.hit(l,Math.floor(t.power/2),e)}return!1}return t.age<t.life}const r=Math.min(t.speed*Kt,t.range);t.x+=t.d.x*r,t.z+=t.d.z*r,t.range-=r;const o=[];for(const c of this.enemies()){if(!c.active||t.hit.has(c.id))continue;const l=qn(s,t,c,c.r+(e==="hen"?.07:.19));l<=1&&o.push({m:c,t:l})}const a=e==="hen"?1:e==="wheel"?3:5;for(const{m:c}of o.sort((l,h)=>l.t-h.t||l.m.id-h.m.id))if(t.hit.add(c.id),this.hit(c,t.power,e),t.hit.size>=a)break;if(t.hit.size<a&&t.range>1e-6)return!0;if(e==="spike")for(const c of this.enemies())c.active&&t.near.includes(c.id)&&!t.hit.has(c.id)&&this.hit(c,Math.floor(t.power/2),e);return!1}step(t,e,n){const s=this.g,r=s.player;if(this.flashes=this.flashes.filter(a=>--a.life>0),this.mutate(),t){const a=Math.floor((ct.rollHit+Math.floor(Math.min(6e3,r.u)/(10*ct.kgPerBonus)))*r.mult("bite")*(n?ct.dashHitFactor:1)*(1+r.forms.iron*.6)*(r.frenzy?1.5:1));for(const c of this.enemies()){const l=r.rush,h=c.id;c.active&&(l?!l.hits.has(h):c.nextRoll<=s.tick)&&qn(r.before,r,c,r.r+c.r)<=1&&(l?(l.hits.add(h),this.hit(c,a+Math.round(26+54*l.power),"rush"),++l.combo>1&&s.emit("combo",l.combo,c),(c.elite||c.wildlife)&&l.power>=.95&&(c.attack==="rush"||c.attack==="special"&&c.mode==="tell")&&(c.mode==="charge"||c.mode==="tell")&&(c.interrupt(s.tick),this.flash("charge",c,1.5),c.kind==="king"&&(r.cooldown=0),s.emit("counter",0,c,c.id,c.kind))):this.hit(c,a,"roll"),r.forms.blast&&s.tick>=this.blastAt&&(this.blastAt=s.tick+24,this.splash("barrel",c,1.1+.5*r.forms.blast,8+20*r.forms.blast)),c.nextRoll=s.tick+Z(ct.rollHitCdSec))}}let o=!1;for(const a of s.slots)a&&(a.cd>0&&a.cd--,a.cd||this.launch(a),e&&r.charge>=1&&this.launch(a,!0)&&(o=!0));o&&(r.charge=0,this.volleys++,this.flash("charge",r,r.r+.4),s.emit("volley")),this.shots=this.shots.filter(a=>this.advance(a));for(const[a,c]of this.pending)a.hp-=c,a.hurt=7,this.flash("hit",a,.22),s.emit("hit",c,a,a.id,a.kind);this.pending.clear()}}function Jd(i,t,e,n=0){return Ft.meta.perMinute*Math.floor(i/60)+Ft.meta.perLevel*t+(e?Ft.meta.clearCoins:0)+n}function Qd(i,t){const e=Math.floor(i.farmTick*Kt);return Object.freeze({mode:"farm",end:t,sec:e,u:i.player.u,level:i.level,cause:t==="fallen"?i.lastHit:"",stats:{...i.stats},forms:i.evolutions.slice(),kills:i.kills,loadout:i.slots.map(n=>n&&{kind:n.kind,rank:n.rank}),coins:Jd(e,i.level,t==="won",i.extra)})}function t0(i,t,e,n,s,r){const o=i==="home"?oe.lengthM:Math.floor(t+1e-8),a=oe.rewards,c=Math.floor(o/a.metersPerCoin)+s*a.perBonus+(i==="home"?a.finish+(n?0:a.clean):0);return Object.freeze({mode:"downhill",end:i,meters:o,elapsed:e,hits:n,bonus:s,u:r,coins:c})}class tl extends Td{constructor(t=Ft.seed,e="farm",n=0){super(t,e==="downhill",n),this.mode=e,this.encounters=new Bd(t),e==="farm"&&(this.player.blocks=this.harvest.blocks),this.horde=new Cd(t),this.fire=new $d(this,()=>this.world.engaged.length?this.horde.list.concat(this.world.engaged):this.horde.list),e==="downhill"&&(this.player.u=oe.startU)}mode;phase="ready";result;horde;fire;world=new Zd;harvest=new Ld;encounters;hunts=new kd;stats={eaten:0,smashed:0,rushes:0,best:0,events:0,crashes:0,counters:0,guardians:0,lostU:0,lostGrams:0,frenzy:!1};countdown=0;s=0;tractor=oe.tractorStartM;hits=0;slow=0;gate=0;bonus=new Set;danger=!1;lastHit="";wound=0;culprit=0;hazard;impact;threaten=(t,e,n,s)=>{(t>this.wound||t===this.wound&&e<this.culprit)&&(this.wound=t,this.culprit=e,this.hazard=n,this.impact=s)};get remaining(){const t=this.mode==="farm"?Ft.clock.endSecond:qa.clock.escapeSec;return Math.max(0,Math.ceil((Z(t)-this.tick)*Kt))}get playing(){return(this.phase==="farm"||this.phase==="escape")&&!this.prompt}openUpgrades(){return this.phase!=="farm"||this.prompt||this.player.rush||this.player.wind||this.player.recoil||!this.pendingCount?!1:(this.decisions(),!!this.prompt)}start(){this.phase==="ready"&&(this.mode==="downhill"?(this.phase="escape",this.countdown=Z(oe.countdownSec)):(this.phase="farm",this.world.stream(this),this.horde.waves(this)))}race(t){const e=this.player;this.roadTick++,e.save();const n=oe.halfWidthM-e.r;e.x=It(e.x+It(t.x,-1,1)*oe.sideSpeedMps*Kt,-n,n);const s=this.s;e.speed=this.slow?oe.slowSpeedMps:oe.speedMps*(e.boost?ja.dashFactor:1),this.slow&&this.slow--,e.boost&&e.boost--,this.s+=e.speed*Kt,this.tractor+=oe.tractorSpeedMps*Kt,e.z=-this.s,e.angle=Math.atan2((e.x-e.before.x)*.42,e.speed*Kt),e.advance();const r=oe.gates[this.gate];if(r&&s<r.s&&this.s+1e-8>=r.s){const c=e.before.x+(e.x-e.before.x)*(r.s-s)/(this.s-s);if(Math.abs(c-r.blockX)<=oe.postHalfWidthM+e.r){const l=Math.min(e.u-ct.startU,Math.floor(e.u*vd.damagePct/100));e.u-=l,e.hit=Z(.24),this.emit("ouch",-l),this.hits++,this.slow=Z(oe.slowSec),e.boost=0}else!this.bonus.has(this.gate)&&Math.abs(c-r.bonusX)<=oe.bonusRadiusM+e.r&&(this.bonus.add(this.gate),e.u+=oe.gateBonusU,this.emit("bonus",oe.gateBonusU));this.gate++}const o=this.s-this.tractor<3;o&&!this.danger&&this.emit("warning"),this.danger=o;const a=this.s+1e-8>=oe.lengthM?"home":this.hits>=oe.maxHits?"broken":this.tractor>=this.s-1e-8?"caught":this.roadTick>=Z(qa.clock.escapeSec)?"timeout":null;a&&(this.result=t0(a,this.s,this.roadTick,this.hits,this.bonus.size,e.u),this.phase="result",this.emit(a))}hurt(t,e,n,s){const r=Math.max(ct.impactBaseU,this.player.u),o=this.loseMass(r*t/100,e,n);return o&&s&&this.player.launch(s),o}loseMass(t,e,n){const s=this.player;if(t<=0||s.broken||s.racing)return 0;const r=n==="wash",o=r?0:s.value("shell")+15*s.forms.iron,a=Math.min(s.u,Math.max(1,Math.round(t*(100-o)/100)));return s.u-=a,this.stats.lostU+=a,this.stats.lostGrams+=Hi(s.u+a)-Hi(s.u),s.hit=Z(.18),r||(s.immune=Z(ct.hurtLockSec)),this.lastHit=this.world.chief?.id===e?this.world.chief.name:n,this.emit(r?"erode":"ouch",-a,s,e,n),a}finishField(t){this.result=Qd(this,t),this.phase="result",this.emit(t)}step(t=Tu){if(!this.playing)return;if(this.countdown){this.countdown--,this.countdown||this.emit("horn");return}const e=this.player;if(e.hit&&e.hit--,e.cooldown&&e.cooldown--,this.phase==="escape"&&t.dash&&!e.cooldown&&!this.slow&&(e.boost=Z(ja.dashSec),e.cooldown=e.dashTicks,this.emit("dash")),this.phase==="escape"){this.race(t);return}if(e.broken)return this.finishField("fallen");this.wound=0,this.world.stream(this),this.resupply(),this.animateDrops(this.threaten);const{rolling:n,dash:s,boosted:r}=Hd(this,t);if(s&&!e.rush&&this.emit("dash"),e.recoil||this.harvest.step(this,r),this.world.step(this,this.threaten),this.encounters.step(this,this.threaten),this.horde.step(this,this.threaten),this.hunts.step(this),this.wound&&!e.immune&&!e.broken){const o=this.hazard??this.horde.list.find(a=>a.id===this.culprit)?.kind??(this.culprit===-1?"hen":"swarm");this.hurt(this.wound,this.culprit,o,this.impact),o==="hail"&&(this.encounters.weather.damaged=!0)}if(e.broken)return this.farmTick++,this.finishField("fallen");if(e.recoil||this.collect(),Vd(this),this.fire.step(n&&!e.recoil,s&&!e.recoil,r&&!e.recoil),Gd(this),e.immune&&(e.immune>1||this.tick+1>=Z(ct.unarmedProtectSec)||!this.startingOut)&&e.immune--,this.world.cleanup(this),this.horde.cleanup(this),this.farmTick++,this.horde.king&&this.horde.king.hp<=0)return this.finishField("won");if(this.farmTick>=Z(Ft.clock.endSecond))return this.finishField("timeout");this.horde.waves(this),this.recordGrowth(),this.offerFullBank()}}const el="180",e0=0,Jl=1,n0=2,nl=1,i0=2,Vn=3,di=0,Ze=1,fn=2,li=0,ws=1,Ql=2,th=3,eh=4,s0=5,Li=100,r0=101,o0=102,a0=103,c0=104,l0=200,h0=201,u0=202,f0=203,nc=204,ic=205,d0=206,p0=207,m0=208,g0=209,x0=210,_0=211,v0=212,M0=213,y0=214,sc=0,rc=1,oc=2,Rs=3,ac=4,cc=5,lc=6,hc=7,il=0,S0=1,b0=2,hi=0,w0=1,E0=2,T0=3,A0=4,R0=5,C0=6,P0=7,Nu=300,Cs=301,Ps=302,uc=303,fc=304,jo=306,fr=1e3,Ii=1001,dc=1002,an=1003,L0=1004,Hr=1005,Cn=1006,aa=1007,zi=1008,Dn=1009,Fu=1010,Ou=1011,dr=1012,sl=1013,Wi=1014,Pn=1015,Ar=1016,rl=1017,ol=1018,pr=1020,Bu=35902,Hu=35899,Vu=1021,Gu=1022,Sn=1023,mr=1026,gr=1027,al=1028,cl=1029,Wu=1030,ll=1031,hl=1033,To=33776,Ao=33777,Ro=33778,Co=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,vc=37492,Mc=37496,yc=37808,Sc=37809,bc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Lc=37818,Uc=37819,Dc=37820,kc=37821,Ic=36492,zc=36494,Nc=36495,Fc=36283,Oc=36284,Bc=36285,Hc=36286,U0=3200,D0=3201,Xu=0,k0=1,ri="",on="srgb",Ls="srgb-linear",No="linear",ce="srgb",es=7680,nh=519,I0=512,z0=513,N0=514,Yu=515,F0=516,O0=517,B0=518,H0=519,ih=35044,sh="300 es",Ln=2e3,Fo=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Vc=180/Math.PI;function Fs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function V0(i,t){return(i%t+t)%t}function la(i,t,e){return(1-e)*i+e*t}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,p*M);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new P,rh=new Je;class Yt{constructor(t,e,n,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],y=s[4],_=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*y+c*T,r[6]=o*p+a*_+c*R,r[1]=l*x+h*M+u*A,r[4]=l*m+h*y+u*T,r[7]=l*p+h*_+u*R,r[2]=f*x+d*M+g*A,r[5]=f*m+d*y+g*T,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new Yt;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function G0(){const i=Oo("canvas");return i.style.display="block",i}const oh={};function xr(i){i in oh||(oh[i]=!0,console.warn(i))}function W0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ah=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:t,whitePoint:n,transfer:No,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const se=X0();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class Y0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Oo("canvas")),ns.width=t.width,ns.height=t.height;const s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let q0=0;class ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fa(s[o].image)):r.push(fa(s[o]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Y0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let j0=0;const da=new P;class Ve extends Ns{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ii,s=Ii,r=Cn,o=zi,a=Sn,c=Dn,l=Ve.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Fs(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Nu;Ve.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(d+1)/2,A=(p+1)/2,T=(h+f)/4,R=(u+x)/4,U=(g+m)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=R/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z0 extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ul(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends Z0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class K0 extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Gr.subVectors(this.max,Gs),is.subVectors(t.a,Gs),ss.subVectors(t.b,Gs),rs.subVectors(t.c,Gs),Jn.subVectors(ss,is),Qn.subVectors(rs,ss),xi.subVectors(is,rs);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-xi.z,xi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,xi.z,0,-xi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-xi.y,xi.x,0];return!pa(e,is,ss,rs,Gr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,is,ss,rs,Gr))?!1:(Wr.crossVectors(Jn,Qn),e=[Wr.x,Wr.y,Wr.z],pa(e,is,ss,rs,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new P,new P,new P,new P,new P,new P,new P,new P],xn=new P,Vr=new Ki,is=new P,ss=new P,rs=new P,Jn=new P,Qn=new P,xi=new P,Gs=new P,Gr=new P,Wr=new P,_i=new P;function pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);const a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=t.dot(_i),l=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $0=new Ki,Ws=new P,ma=new P;class Rr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(ma)),this.expandByPoint(Ws.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Nn=new P,ga=new P,Xr=new P,ti=new P,xa=new P,Yr=new P,_a=new P;class Zu{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ga.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xr),a=ti.dot(this.direction),c=-ti.dot(Xr),l=ti.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ga).addScaledVector(Xr,f),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),Yr.subVectors(n,t),_a.crossVectors(xa,Yr);let o=this.direction.dot(_a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const c=a*this.direction.dot(Yr.crossVectors(ti,Yr));if(c<0)return null;const l=a*this.direction.dot(xa.cross(ti));if(l<0||c+l>o)return null;const h=-a*ti.dot(_a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,Q0)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ei.crossVectors(n,en),ei.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ei.crossVectors(n,en)),ei.normalize(),qr.crossVectors(en,ei),s[0]=ei.x,s[4]=qr.x,s[8]=en.x,s[1]=ei.y,s[5]=qr.y,s[9]=en.y,s[2]=ei.z,s[6]=qr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],y=n[7],_=n[11],A=n[15],T=s[0],R=s[4],U=s[8],b=s[12],w=s[1],L=s[5],N=s[9],B=s[13],G=s[2],W=s[6],Y=s[10],$=s[14],D=s[3],O=s[7],Q=s[11],ht=s[15];return r[0]=o*T+a*w+c*G+l*D,r[4]=o*R+a*L+c*W+l*O,r[8]=o*U+a*N+c*Y+l*Q,r[12]=o*b+a*B+c*$+l*ht,r[1]=h*T+u*w+f*G+d*D,r[5]=h*R+u*L+f*W+d*O,r[9]=h*U+u*N+f*Y+d*Q,r[13]=h*b+u*B+f*$+d*ht,r[2]=g*T+x*w+m*G+p*D,r[6]=g*R+x*L+m*W+p*O,r[10]=g*U+x*N+m*Y+p*Q,r[14]=g*b+x*B+m*$+p*ht,r[3]=M*T+y*w+_*G+A*D,r[7]=M*R+y*L+_*W+A*O,r[11]=M*U+y*N+_*Y+A*Q,r[15]=M*b+y*B+_*$+A*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=e*M+n*y+s*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=M*R,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*R,t[4]=y*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=A*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,y=c*h,_=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(m-M)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,h=1/o,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new P,_n=new le,J0=new P(0,0,0),Q0=new P(1,1,1),ei=new P,qr=new P,en=new P,lh=new le,hh=new Je;class wn{constructor(t=0,e=0,n=0,s=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const uh=new P,as=new Je,Fn=new le,jr=new P,Xs=new P,ep=new P,np=new Je,fh=new P(1,0,0),dh=new P(0,1,0),ph=new P(0,0,1),mh={type:"added"},ip={type:"removed"},cs={type:"childadded",child:null},va={type:"childremoved",child:null};class Ne extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new P,e=new wn,n=new Je,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Yt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Xs,jr,this.up):Fn.lookAt(jr,Xs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Fn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new P(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new P,On=new P,Ma=new P,Bn=new P,ls=new P,hs=new P,gh=new P,ya=new P,Sa=new P,ba=new P,wa=new Se,Ea=new Se,Ta=new Se;class yn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),On.subVectors(n,e),Ma.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(On),c=vn.dot(Ma),l=On.dot(On),h=On.dot(Ma),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wa,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),On.subVectors(t,e),vn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),vn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ls.subVectors(s,n),hs.subVectors(r,n),ya.subVectors(t,n);const c=ls.dot(ya),l=hs.dot(ya);if(c<=0&&l<=0)return e.copy(n);Sa.subVectors(t,s);const h=ls.dot(Sa),u=hs.dot(Sa);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ls,o);ba.subVectors(t,r);const d=ls.dot(ba),g=hs.dot(ba);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(gh,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(ls,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=V0(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return se.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=on){se.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Zr);const n=la(ni.h,Zr.h,e),s=la(ni.s,Zr.s,e),r=la(ni.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new ee;ee.NAMES=$u;let sp=0;class Cr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=ws,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $i extends Cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new P,Kr=new yt;let rp=0;class Ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}}class Ju extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qu extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let op=0;const hn=new le,Ra=new Ne,us=new P,nn=new Ki,Ys=new Ki,De=new P;class ze extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Qu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,Ys.min),nn.expandByPoint(De),De.addVectors(nn.max,Ys.max),nn.expandByPoint(De)):(nn.expandByPoint(Ys.min),nn.expandByPoint(Ys.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),De.add(us)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new P,c[U]=new P;const l=new P,h=new P,u=new P,f=new yt,d=new yt,g=new yt,x=new P,m=new P;function p(U,b,w){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[U].add(x),a[b].add(x),a[w].add(x),c[U].add(m),c[b].add(m),c[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,b=M.length;U<b;++U){const w=M[U],L=w.start,N=w.count;for(let B=L,G=L+N;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const y=new P,_=new P,A=new P,T=new P;function R(U){A.fromBufferAttribute(s,U),T.copy(A);const b=a[U];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(T,b);const L=_.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,L)}for(let U=0,b=M.length;U<b;++U){const w=M[U],L=w.start,N=w.count;for(let B=L,G=L+N;B<G;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xh=new le,vi=new Zu,$r=new Rr,_h=new P,Jr=new P,Qr=new P,to=new P,Ca=new P,eo=new P,vh=new P,no=new P;class je extends Ne{constructor(t=new ze,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ca.fromBufferAttribute(u,t),o?eo.addScaledVector(Ca,h):eo.addScaledVector(Ca.sub(e),h))}e.add(eo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!($r.containsPoint(vi.origin)===!1&&(vi.intersectSphere($r,_h)===null||vi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(xh.copy(r).invert(),vi.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){const T=a.getX(_),R=a.getX(_+1),U=a.getX(_+2);s=io(this,p,t,n,l,h,u,T,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=io(this,o,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){const T=_,R=_+1,U=_+2;s=io(this,p,t,n,l,h,u,T,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,y=m+1,_=m+2;s=io(this,o,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ap(i,t,e,n,s,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;no.copy(a),no.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:i}}function io(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Jr),i.getVertexPosition(c,Qr),i.getVertexPosition(l,to);const h=ap(i,t,e,n,Jr,Qr,to,vh);if(h){const u=new P;yn.getBarycoord(vh,Jr,Qr,to,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,u,new yt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,c,l,u,new yt)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};yn.getNormal(Jr,Qr,to,f.normal),h.face=f,h.barycoord=u}return h}class Ji extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,m,p,M,y,_,A,T,R,U,b){const w=_/R,L=A/U,N=_/2,B=A/2,G=T/2,W=R+1,Y=U+1;let $=0,D=0;const O=new P;for(let Q=0;Q<Y;Q++){const ht=Q*L-B;for(let wt=0;wt<W;wt++){const K=wt*w-N;O[x]=K*M,O[m]=ht*y,O[p]=G,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=T>0?1:-1,h.push(O.x,O.y,O.z),u.push(wt/R),u.push(1-Q/U),$+=1}}for(let Q=0;Q<U;Q++)for(let ht=0;ht<R;ht++){const wt=f+ht+W*Q,K=f+ht+W*(Q+1),ut=f+(ht+1)+W*(Q+1),_t=f+(ht+1)+W*Q;c.push(wt,K,_t),c.push(K,ut,_t),D+=6}a.addGroup(d,D,b),d+=D,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function cp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const lp={clone:Us,merge:We};var hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ef extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new P,Mh=new yt,yh=new yt;class Mn extends ef{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,yh),e.subVectors(yh,Mh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ds=1;class fp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(fs,ds,t,e);s.layers=this.layers,this.add(s);const r=new Mn(fs,ds,t,e);r.layers=this.layers,this.add(r);const o=new Mn(fs,ds,t,e);o.layers=this.layers,this.add(o);const a=new Mn(fs,ds,t,e);a.layers=this.layers,this.add(a);const c=new Mn(fs,ds,t,e);c.layers=this.layers,this.add(c);const l=new Mn(fs,ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nf extends Ve{constructor(t=[],e=Cs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dp extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:li});r.uniforms.tEquirect.value=e;const o=new je(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=Cn),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Qs extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class mp extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gp extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sh extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ps=new le,bh=new le,so=[],wh=new Ki,xp=new le,qs=new je,js=new Rr;class _p extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),wh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),js.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),bh.multiplyMatrices(n,ps),qs.matrixWorld=bh,qs.raycast(t,so);for(let o=0,a=so.length;o<a;o++){const c=so[o];c.instanceId=r,c.object=this,e.push(c)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gp(new Float32Array(s*this.count),s,this.count,al,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const La=new P,vp=new P,Mp=new Yt;class Ai{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=La.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Rr,yp=new yt(.5,.5),ro=new P;class fl{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],y=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-M).normalize(),s[1].setComponents(l+o,d+h,p+g,A+M).normalize(),s[2].setComponents(l+a,d+u,p+x,A+y).normalize(),s[3].setComponents(l-a,d-u,p-x,A-y).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,A-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-_).normalize(),e===Ln)s[5].setComponents(l+c,d+f,p+m,A+_).normalize();else if(e===Fo)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);const e=yp.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dl extends Ve{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sf extends Ve{constructor(t,e,n=Wi,s,r,o,a=an,c=an,l,h=mr,u=1){if(h!==mr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class rf extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class or extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ts extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function M(){const _=new P,A=new P;let T=0;const R=(e-t)/n;for(let U=0;U<=r;U++){const b=[],w=U/r,L=w*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,G=B*c+a,W=Math.sin(G),Y=Math.cos(G);A.x=L*W,A.y=-w*n+m,A.z=L*Y,u.push(A.x,A.y,A.z),_.set(W,R,Y).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-w),b.push(g++)}x.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){const w=x[b][U],L=x[b+1][U],N=x[b+1][U+1],B=x[b][U+1];(t>0||b!==0)&&(h.push(w,L,B),T+=3),(e>0||b!==r-1)&&(h.push(L,N,B),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){const A=g,T=new yt,R=new P;let U=0;const b=_===!0?t:e,w=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;const L=g;for(let N=0;N<=s;N++){const G=N/s*c+a,W=Math.cos(G),Y=Math.sin(G);R.x=b*Y,R.y=m*w,R.z=b*W,u.push(R.x,R.y,R.z),f.push(0,w,0),T.x=W*.5+.5,T.y=Y*.5*w+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){const B=A+N,G=L+N;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pr extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new P,_=new P,A=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],A),c(y,_,A,M)}function c(M,y,_,A){const T=A+1,R=[];for(let U=0;U<=T;U++){R[U]=[];const b=M.clone().lerp(_,U/T),w=y.clone().lerp(_,U/T),L=T-U;for(let N=0;N<=L;N++)N===0&&U===T?R[U][N]=b:R[U][N]=b.clone().lerp(w,N/L)}for(let U=0;U<T;U++)for(let b=0;b<2*(T-U)-1;b++){const w=Math.floor(b/2);b%2===0?(f(R[U][w+1]),f(R[U+1][w]),f(R[U][w])):(f(R[U][w+1]),f(R[U+1][w+1]),f(R[U+1][w]))}}function l(M){const y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new P;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],_=o[M+2],A=o[M+4],T=Math.max(y,_,A),R=Math.min(y,_,A);T>.9&&R<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const M=new P,y=new P,_=new P,A=new P,T=new yt,R=new yt,U=new yt;for(let b=0,w=0;b<r.length;b+=9,w+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),A.copy(M).add(y).add(_).divideScalar(3);const L=m(A);x(T,w+0,M,L),x(R,w+2,y,L),x(U,w+4,_,L)}}function x(M,y,_,A){A<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.vertices,t.indices,t.radius,t.details)}}class pl extends Pr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],o=[],a=new P,c=new le;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ml extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sp extends ml{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const oo=new P,Ua=new gl,Da=new gl,ka=new gl;class bp extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),l=oo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ua.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Da.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ka.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Da.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ka.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ua.calc(c),Da.calc(c),ka.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Eh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function wp(i,t){const e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function ar(i,t,e,n){return wp(i,t)+Ep(i,e)+Tp(i,n)}function Ap(i,t){const e=1-i;return e*e*e*t}function Rp(i,t){const e=1-i;return 3*e*e*i*t}function Cp(i,t){return 3*(1-i)*i*i*t}function Pp(i,t){return i*i*i*t}function cr(i,t,e,n,s){return Ap(i,t)+Rp(i,e)+Cp(i,n)+Pp(i,s)}class of extends kn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lp extends kn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y),cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class af extends kn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Up extends kn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends kn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dp extends kn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lf extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eh(a,c.x,l.x,h.x,u.x),Eh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var Th=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:bp,CubicBezierCurve:of,CubicBezierCurve3:Lp,EllipseCurve:ml,LineCurve:af,LineCurve3:Up,QuadraticBezierCurve:cf,QuadraticBezierCurve3:Dp,SplineCurve:lf});class kp extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Th[s.type]().fromJSON(s))}return this}}class Ah extends kp{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new af(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new cf(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new of(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new ml(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hf extends Ah{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ah().fromJSON(s))}return this}}function Ip(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=uf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return _r(r,o,e,a,c,l,0),o}function uf(i,t,e,n,s){let r;if(s===$p(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(Mr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||_e(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Np(i,n,s,r):zp(i)){t.push(c.i,i.i,l.i),Mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fp(Yi(i),t),_r(i,t,e,n,s,r,2)):o===2&&Op(i,t,e,n,s,r):_r(Yi(i),t,e,n,s,r,1);break}}}function zp(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&tr(s,a,r,c,o,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Np(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Gc(d,g,t,e,n),M=Gc(x,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,c,u,l,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&tr(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,c,u,l,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&tr(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ds(n,s)&&df(n,e,e.next,s)&&vr(n,s)&&vr(s,n)&&(t.push(n.i,e.i,s.i),Mr(e),Mr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jp(o,a)){let c=pf(o,a);o=Yi(o,o.next),c=Yi(c,c.next),_r(o,t,e,n,s,r,0),_r(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=uf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qp(l))}s.sort(Hp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){const e=Gp(i,t);if(!e)return t;const n=pf(e,i);return Yi(n,n.next),Yi(e,e.next)}function Gp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ff(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);vr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Wp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Wp(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Xp(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function tr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ff(i,t,e,n,s,r,o,a)}function jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zp(i,t)&&(vr(i,t)&&vr(t,i)&&Kp(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Ds(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){const s=co(_e(i,t,e)),r=co(_e(i,t,n)),o=co(_e(e,n,i)),a=co(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&ao(i,e,t)||r===0&&ao(i,n,t)||o===0&&ao(e,i,n)||a===0&&ao(e,t,n))}function ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function Zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Kp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){const e=Wc(i.i,i.x,i.y),n=Wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){const s=Wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $p(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Jp{static triangulate(t,e,n=2){return Ip(t,e,n)}}class lr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ch(t),Ph(n,t);let o=t.length;e.forEach(Ch);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ph(n,e[c]);const a=Jp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ch(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Zo extends Pr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zo(t.radius,t.detail)}}class xl extends Pr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xl(t.radius,t.detail)}}class qi extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let y=0;y<l;y++){const _=y*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const y=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),T=M+1+l*p;d.push(y,_,T),d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.width,t.height,t.widthSegments,t.heightSegments)}}class _l extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new P,g=new yt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const M=p+m,y=M,_=M+n+1,A=M+n+2,T=M+1;a.push(y,_,T),a.push(_,A,T)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vl extends ze{constructor(t=new hf([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];lr.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=lr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){const M=x[m],y=M[0]+u,_=M[1]+u,A=M[2]+u;n.push(y,_,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Qp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new vl(n,t.curveSegments)}}function Qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ml extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],_=h[p][M],A=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||c<Math.PI)&&d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yl extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mf extends Cr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tm extends Cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class em extends Cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gf extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nm extends gf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ia=new le,Lh=new P,Uh=new P;class im{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Sl extends ef{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sm extends im{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rm extends gf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new sm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class om extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Dh(i,t,e,n){const s=am(n);switch(e){case Vu:return i*t;case al:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case zc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function am(i){switch(i){case Dn:case Fu:return{byteLength:1,components:1};case dr:case Ou:case Ar:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Wi:case sl:case Pn:return{byteLength:4,components:1};case Bu:case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);function xf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,a1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:ym,iridescence_fragment:Sm,bumpmap_pars_fragment:bm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Lm,common:Um,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:km,displacementmap_pars_vertex:Im,displacementmap_vertex:zm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:e1,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:qm,fog_fragment:jm,fog_pars_fragment:Zm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:$m,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:o1,lights_physical_pars_fragment:a1,lights_fragment_begin:c1,lights_fragment_maps:l1,lights_fragment_end:h1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:x1,map_particle_pars_fragment:_1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:M1,morphinstance_vertex:y1,morphcolor_vertex:S1,morphnormal_vertex:b1,morphtarget_pars_vertex:w1,morphtarget_vertex:E1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:I1,opaque_fragment:z1,packing:N1,premultiplied_alpha_fragment:F1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:H1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:X1,shadowmap_vertex:Y1,shadowmask_pars_fragment:q1,skinbase_vertex:j1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:$1,specularmap_fragment:J1,specularmap_pars_fragment:Q1,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:cg,background_frag:lg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:_g,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:yg,meshbasic_vert:Sg,meshbasic_frag:bg,meshlambert_vert:wg,meshlambert_frag:Eg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ug,meshphysical_frag:Dg,meshtoon_vert:kg,meshtoon_frag:Ig,points_vert:zg,points_frag:Ng,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:Hg},ft={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rn={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Rn.physical={uniforms:We([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const lo={r:0,b:0,g:0},yi=new wn,Vg=new le;function Gg(i,t,e,n,s,r,o){const a=new ee(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const A=g(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===jo)?(h===void 0&&(h=new je(new Ji(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Us(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(_.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(yi)),h.material.toneMapped=se.getTransfer(A.colorSpace)!==ce,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new je(new qi(2,2),new pi({name:"BackgroundMaterial",uniforms:Us(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(lo,tf(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:M}}function Wg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,L,N,B,G){let W=!1;const Y=u(B,N,L);r!==Y&&(r=Y,l(r.object)),W=d(w,B,N,G),W&&g(w,B,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(w,L,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,L,N){const B=N.wireframe===!0;let G=n[w.id];G===void 0&&(G={},n[w.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let Y=W[B];return Y===void 0&&(Y=f(c()),W[B]=Y),Y}function f(w){const L=[],N=[],B=[];for(let G=0;G<e;G++)L[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,L,N,B){const G=r.attributes,W=L.attributes;let Y=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){const Q=G[D];let ht=W[D];if(ht===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),Q===void 0||Q.attribute!==ht||ht&&Q.data!==ht.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function g(w,L,N,B){const G={},W=L.attributes;let Y=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){let Q=W[D];Q===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));const ht={};ht.attribute=Q,Q&&Q.data&&(ht.data=Q.data),G[D]=ht,Y++}r.attributes=G,r.attributesNum=Y,r.index=B}function x(){const w=r.newAttributes;for(let L=0,N=w.length;L<N;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){const N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),G[w]!==L&&(i.vertexAttribDivisor(w,L),G[w]=L)}function M(){const w=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==w[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function y(w,L,N,B,G,W,Y){Y===!0?i.vertexAttribIPointer(w,L,N,G,W):i.vertexAttribPointer(w,L,N,B,G,W)}function _(w,L,N,B){x();const G=B.attributes,W=N.getAttributes(),Y=L.defaultAttributeValues;for(const $ in W){const D=W[$];if(D.location>=0){let O=G[$];if(O===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){const Q=O.normalized,ht=O.itemSize,wt=t.get(O);if(wt===void 0)continue;const K=wt.buffer,ut=wt.type,_t=wt.bytesPerElement,q=ut===i.INT||ut===i.UNSIGNED_INT||O.gpuType===sl;if(O.isInterleavedBufferAttribute){const tt=O.data,Mt=tt.stride,Vt=O.offset;if(tt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<D.locationSize;Ut++)p(D.location+Ut,tt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ut=0;Ut<D.locationSize;Ut++)m(D.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ut=0;Ut<D.locationSize;Ut++)y(D.location+Ut,ht/D.locationSize,ut,Q,Mt*_t,(Vt+ht/D.locationSize*Ut)*_t,q)}else{if(O.isInstancedBufferAttribute){for(let tt=0;tt<D.locationSize;tt++)p(D.location+tt,O.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let tt=0;tt<D.locationSize;tt++)m(D.location+tt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let tt=0;tt<D.locationSize;tt++)y(D.location+tt,ht/D.locationSize,ut,Q,ht*_t,ht/D.locationSize*tt*_t,q)}}else if(Y!==void 0){const Q=Y[$];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(D.location,Q);break;case 3:i.vertexAttrib3fv(D.location,Q);break;case 4:i.vertexAttrib4fv(D.location,Q);break;default:i.vertexAttrib1fv(D.location,Q)}}}}M()}function A(){U();for(const w in n){const L=n[w];for(const N in L){const B=L[N];for(const G in B)h(B[G].object),delete B[G];delete L[N]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const N in L){const B=L[N];for(const G in B)h(B[G].object),delete B[G];delete L[N]}delete n[w.id]}function R(w){for(const L in n){const N=n[L];if(N[w.id]===void 0)continue;const B=N[w.id];for(const G in B)h(B[G].object),delete B[G];delete N[w.id]}}function U(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Xg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const U=R===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!U)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function qg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ai,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,y=M*4;let _=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let A=0;A!==y;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jg(i){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=Cs:a===fc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===uc||a===fc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new dp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ms=4,kh=[.125,.215,.35,.446,.526,.582],Ui=20,za=new Sl,Ih=new ee;let Na=null,Fa=0,Oa=0,Ba=!1;const Ri=(1+Math.sqrt(5))/2,ms=1/Ri,zh=[new P(-Ri,ms,0),new P(Ri,ms,0),new P(-ms,0,Ri),new P(ms,0,Ri),new P(0,Ri,-ms),new P(0,Ri,ms),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zg=new P;class Nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Zg}=r;Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,Fa,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ar,format:Sn,colorSpace:Ls,depthBuffer:!1},s=Fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=$g(r,t,e)}return s}_compileMaterial(t){const e=new je(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,s,r){const c=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ih),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new $i({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new je(new Ji,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(Ih),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;ho(s,_*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ho(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new je(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let M=0;for(let R=0;R<Ui;++R){const U=R/x,b=Math.exp(-U*U/2);p.push(b),R===0?M+=b:R<m&&(M+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const _=this._sizeLods[s],A=3*_*(s>y-Ms?s-y+Ms:0),T=4*(this._cubeSize-_);ho(e,A,T,3*_,2*_),c.setRenderTarget(e),c.render(u,za)}}function Kg(i){const t=[],e=[],n=[];let s=i;const r=i-Ms+1+kh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=kh[o-i+Ms-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,U=T>2?0:-1,b=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];M.set(b,x*g*T),y.set(f,m*g*T);const w=[T,T,T,T,T,T];_.set(w,p*g*T)}const A=new ze;A.setAttribute("position",new Ke(M,x)),A.setAttribute("uv",new Ke(y,m)),A.setAttribute("faceIndex",new Ke(_,p)),t.push(A),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fh(i,t,e){const n=new Xi(i,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $g(i,t,e){const n=new Float32Array(Ui),s=new P(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Oh(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Bh(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function Jg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===uc||c===fc,h=c===Cs||c===Ps;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tx(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let y=0,_=M.length;y<_;y+=3){const A=M[y+0],T=M[y+1],R=M[y+2];f.push(A,T,T,R,R,A)}}else if(g!==void 0){const M=g.array;x=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const A=y+0,T=y+1,R=y+2;f.push(A,T,T,R,R,A)}}else return;const m=new(qu(f)?Qu:Ju)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ex(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,t,e){const n=new WeakMap,s=new Se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*T*4*u),U=new ju(R,A,T,u);U.type=Pn,U.needsUpdate=!0;const b=_*4;for(let L=0;L<u;L++){const N=p[L],B=M[L],G=y[L],W=A*T*4*L;for(let Y=0;Y<N.count;Y++){const $=Y*b;g===!0&&(s.fromBufferAttribute(N,Y),R[W+$+0]=s.x,R[W+$+1]=s.y,R[W+$+2]=s.z,R[W+$+3]=0),x===!0&&(s.fromBufferAttribute(B,Y),R[W+$+4]=s.x,R[W+$+5]=s.y,R[W+$+6]=s.z,R[W+$+7]=0),m===!0&&(s.fromBufferAttribute(G,Y),R[W+$+8]=s.x,R[W+$+9]=s.y,R[W+$+10]=s.z,R[W+$+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new yt(A,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function sx(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const _f=new Ve,Hh=new sf(1,1),vf=new ju,Mf=new K0,yf=new nf,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vh[s];if(r===void 0&&(r=new Float32Array(s),Vh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function lx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Le(e,n)}}function hx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),Le(e,n)}}function ux(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),Le(e,n)}}function fx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function gx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function _x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Mx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Yu,r=Hh):r=_f,e.setTexture2D(t||r,s)}function yx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mf,s)}function Sx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yf,s)}function bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vf,s)}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}function Ex(i,t){i.uniform1fv(this.addr,t)}function Tx(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Ax(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Rx(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Cx(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Px(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ux(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function zx(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Fx(i,t){i.uniform3uiv(this.addr,t)}function Ox(i,t){i.uniform4uiv(this.addr,t)}function Bx(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_f,r[o])}function Hx(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mf,r[o])}function Vx(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yf,r[o])}function Gx(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vf,r[o])}function Wx(i){switch(i){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Ux;case 35667:case 35671:return Dx;case 35668:case 35672:return kx;case 35669:case 35673:return Ix;case 5125:return zx;case 36294:return Nx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Xx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}}class qx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function qh(i,t){i.seq.push(t),i.map[t.id]=t}function jx(i,t,e){const n=i.name,s=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),o=Ha.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qh(e,l===void 0?new Xx(a,i,t):new Yx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new qx(a),qh(e,u)),e=u}}}class Po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function jh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zx=37297;let Kx=0;function $x(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zh=new Yt;function Jx(i){se._getMatrix(Zh,se.workingColorSpace,i);const t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case No:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(t),a)}else return r}function Qx(i,t){const e=Jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t_(i,t){let e;switch(t){case w0:e="Linear";break;case E0:e="Reinhard";break;case T0:e="Cineon";break;case A0:e="ACESFilmic";break;case C0:e="AgX";break;case P0:e="Neutral";break;case R0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const uo=new P;function e_(){se.getLuminanceCoefficients(uo);const i=uo.x.toFixed(4),t=uo.y.toFixed(4),e=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function i_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function er(i){return i!==""}function $h(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(r_,a_)}const o_=new Map;function a_(i,t){let e=jt[t];if(e===void 0){const n=o_.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}const c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(i){return i.replace(c_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function h_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===i0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function d_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case S0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function p_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=h_(e),l=u_(e),h=f_(e),u=d_(e),f=p_(e),d=n_(e),g=i_(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(m=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Xc(o),o=$h(o,e),o=Jh(o,e),a=Xc(a),a=$h(a,e),a=Jh(a,e),o=Qh(o),a=Qh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,_=M+p+a,A=jh(s,s.VERTEX_SHADER,y),T=jh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(T)||"",W=N.trim(),Y=B.trim(),$=G.trim();let D=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{const Q=Kh(s,A,"vertex"),ht=Kh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+Q+`
`+ht)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||$==="")&&(O=!1);O&&(L.diagnostics={runnable:D,programLog:W,vertexShader:{log:Y,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(A),s.deleteShader(T),U=new Po(s,x),b=s_(s,x)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Zx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let g_=0;class x_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new __(t),e.set(t,n)),n}}class __{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}}function v_(i,t,e,n,s,r,o){const a=new Ku,c=new x_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,L,N,B){const G=N.fog,W=B.geometry,Y=b.isMeshStandardMaterial?N.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),D=$&&$.mapping===jo?$.image.height:null,O=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=Q!==void 0?Q.length:0;let wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let K,ut,_t,q;if(O){const re=Rn[O];K=re.vertexShader,ut=re.fragmentShader}else K=b.vertexShader,ut=b.fragmentShader,c.update(b),_t=c.getVertexShaderID(b),q=c.getFragmentShaderID(b);const tt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,te=!!b.map,Fe=!!b.matcap,C=!!$,pe=!!b.aoMap,Wt=!!b.lightMap,Ot=!!b.bumpMap,Tt=!!b.normalMap,me=!!b.displacementMap,At=!!b.emissiveMap,qt=!!b.metalnessMap,Ue=!!b.roughnessMap,be=b.anisotropy>0,E=b.clearcoat>0,v=b.dispersion>0,F=b.iridescence>0,j=b.sheen>0,et=b.transmission>0,X=be&&!!b.anisotropyMap,Lt=E&&!!b.clearcoatMap,at=E&&!!b.clearcoatNormalMap,Rt=E&&!!b.clearcoatRoughnessMap,Ct=F&&!!b.iridescenceMap,st=F&&!!b.iridescenceThicknessMap,gt=j&&!!b.sheenColorMap,Nt=j&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,pt=!!b.specularColorMap,Xt=!!b.specularIntensityMap,k=et&&!!b.transmissionMap,rt=et&&!!b.thicknessMap,lt=!!b.gradientMap,St=!!b.alphaMap,nt=b.alphaTest>0,J=!!b.alphaHash,Et=!!b.extensions;let Gt=hi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ue={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:ut,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&B.instanceColor!==null,instancingMorph:Vt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ls,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:Fe,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:D,aoMap:pe,lightMap:Wt,bumpMap:Ot,normalMap:Tt,displacementMap:f&&me,emissiveMap:At,normalMapObjectSpace:Tt&&b.normalMapType===k0,normalMapTangentSpace:Tt&&b.normalMapType===Xu,metalnessMap:qt,roughnessMap:Ue,anisotropy:be,anisotropyMap:X,clearcoat:E,clearcoatMap:Lt,clearcoatNormalMap:at,clearcoatRoughnessMap:Rt,dispersion:v,iridescence:F,iridescenceMap:Ct,iridescenceThicknessMap:st,sheen:j,sheenColorMap:gt,sheenRoughnessMap:Nt,specularMap:Pt,specularColorMap:pt,specularIntensityMap:Xt,transmission:et,transmissionMap:k,thicknessMap:rt,gradientMap:lt,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:nt,alphaHash:J,combine:b.combine,mapUv:te&&x(b.map.channel),aoMapUv:pe&&x(b.aoMap.channel),lightMapUv:Wt&&x(b.lightMap.channel),bumpMapUv:Ot&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:me&&x(b.displacementMap.channel),emissiveMapUv:At&&x(b.emissiveMap.channel),metalnessMapUv:qt&&x(b.metalnessMap.channel),roughnessMapUv:Ue&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:Lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(b.sheenRoughnessMap.channel),specularMapUv:Pt&&x(b.specularMap.channel),specularColorMapUv:pt&&x(b.specularColorMap.channel),specularIntensityMapUv:Xt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:rt&&x(b.thicknessMap.channel),alphaMapUv:St&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Tt||be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(te||St),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Et&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&b.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)w.push(L),w.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(M(w,b),y(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const w=g[b.type];let L;if(w){const N=Rn[w];L=lp.clone(N.uniforms)}else L=b.uniforms;return L}function A(b,w){let L;for(let N=0,B=h.length;N<B;N++){const G=h[N];if(G.cacheKey===w){L=G,++L.usedTimes;break}}return L===void 0&&(L=new m_(i,w,b,r),h.push(L)),L}function T(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:U}}function M_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||y_),n.length>1&&n.sort(f||eu),s.length>1&&s.sort(f||eu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function S_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new nu,i.set(n,[o])):s>=r.length?(o=new nu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ee};break;case"SpotLight":e={position:new P,direction:new P,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function w_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let E_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A_(i){const t=new b_,e=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new le,o=new le;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,_=0,A=0,T=0,R=0;l.sort(T_);for(let b=0,w=l.length;b<w;b++){const L=l[b],N=L.color,B=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],B);R++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,D=e.get(L);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,M++}n.directional[d]=Y,d++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(N).multiplyScalar(B),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[x]=Y;const $=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,$.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,L.castShadow){const D=e.get(L);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=W,_++}x++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(N).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Y,m++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const $=L.shadow,D=e.get(L);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,D.shadowCameraNear=$.camera.near,D.shadowCameraFar=$.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==y||U.numSpotShadows!==_||U.numSpotMaps!==A||U.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=y,U.numSpotShadows=_,U.numSpotMaps=A,U.numLightProbes=R,n.version=E_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function iu(i){const t=new A_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new iu(i),t.set(s,[a])):r>=o.length?(a=new iu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(i,t,e){let n=new fl;const s=new yt,r=new yt,o=new Se,a=new tm({depthPacking:D0}),c=new em,l={},h=e.maxTextureSize,u={[di]:Ze,[Ze]:di,[fn]:fn},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:C_,fragmentShader:P_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let p=this.type;this.render=function(T,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(li),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let W=0,Y=T.length;W<Y;W++){const $=T[W],D=$.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const O=D.getFrameExtents();if(s.multiply(O),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,D.mapSize.y=r.y)),D.map===null||B===!0||G===!0){const ht=this.type!==Vn?{minFilter:an,magFilter:an}:{};D.map!==null&&D.map.dispose(),D.map=new Xi(s.x,s.y,ht),D.map.texture.name=$.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const Q=D.getViewportCount();for(let ht=0;ht<Q;ht++){const wt=D.getViewport(ht);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),N.viewport(o),D.updateMatrices($,ht),n=D.getFrustum(),_(R,U,D.camera,$,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&M(D,U),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,L)};function M(T,R){const U=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,U,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,U,d,x,null)}function y(T,R,U,b){let w=null;const L=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=U.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=w.uuid,B=R.uuid;let G=l[N];G===void 0&&(G={},l[N]=G);let W=G[B];W===void 0&&(W=w.clone(),G[B]=W,R.addEventListener("dispose",A)),w=W}if(w.visible=R.visible,w.wireframe=R.wireframe,b===Vn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=i.properties.get(w);N.light=U}return w}function _(T,R,U,b,w){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const B=t.update(T),G=T.material;if(Array.isArray(G)){const W=B.groups;for(let Y=0,$=W.length;Y<$;Y++){const D=W[Y],O=G[D.materialIndex];if(O&&O.visible){const Q=y(T,O,b,w);T.onBeforeShadow(i,T,R,U,B,Q,D),i.renderBufferDirect(U,null,B,Q,T,D),T.onAfterShadow(i,T,R,U,B,Q,D)}}}else if(G.visible){const W=y(T,G,b,w);T.onBeforeShadow(i,T,R,U,B,W,null),i.renderBufferDirect(U,null,B,W,T,null),T.onAfterShadow(i,T,R,U,B,W,null)}}const N=T.children;for(let B=0,G=N.length;B<G;B++)_(N[B],R,U,b,w)}function A(T){T.target.removeEventListener("dispose",A);for(const U in l){const b=l[U],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const U_={[sc]:rc,[oc]:lc,[ac]:hc,[Rs]:cc,[rc]:sc,[lc]:oc,[hc]:ac,[cc]:Rs};function D_(i,t){function e(){let k=!1;const rt=new Se;let lt=null;const St=new Se(0,0,0,0);return{setMask:function(nt){lt!==nt&&!k&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){k=nt},setClear:function(nt,J,Et,Gt,ue){ue===!0&&(nt*=Gt,J*=Gt,Et*=Gt),rt.set(nt,J,Et,Gt),St.equals(rt)===!1&&(i.clearColor(nt,J,Et,Gt),St.copy(rt))},reset:function(){k=!1,lt=null,St.set(-1,0,0,0)}}}function n(){let k=!1,rt=!1,lt=null,St=null,nt=null;return{setReversed:function(J){if(rt!==J){const Et=t.get("EXT_clip_control");J?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),rt=J;const Gt=nt;nt=null,this.setClear(Gt)}},getReversed:function(){return rt},setTest:function(J){J?tt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(J){lt!==J&&!k&&(i.depthMask(J),lt=J)},setFunc:function(J){if(rt&&(J=U_[J]),St!==J){switch(J){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=J}},setLocked:function(J){k=J},setClear:function(J){nt!==J&&(rt&&(J=1-J),i.clearDepth(J),nt=J)},reset:function(){k=!1,lt=null,St=null,nt=null,rt=!1}}}function s(){let k=!1,rt=null,lt=null,St=null,nt=null,J=null,Et=null,Gt=null,ue=null;return{setTest:function(re){k||(re?tt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(re){rt!==re&&!k&&(i.stencilMask(re),rt=re)},setFunc:function(re,In,Tn){(lt!==re||St!==In||nt!==Tn)&&(i.stencilFunc(re,In,Tn),lt=re,St=In,nt=Tn)},setOp:function(re,In,Tn){(J!==re||Et!==In||Gt!==Tn)&&(i.stencilOp(re,In,Tn),J=re,Et=In,Gt=Tn)},setLocked:function(re){k=re},setClear:function(re){ue!==re&&(i.clearStencil(re),ue=re)},reset:function(){k=!1,rt=null,lt=null,St=null,nt=null,J=null,Et=null,Gt=null,ue=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,_=null,A=null,T=null,R=new ee(0,0,0),U=0,b=!1,w=null,L=null,N=null,B=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,$=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),Y=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Y=$>=2);let O=null,Q={};const ht=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),K=new Se().fromArray(ht),ut=new Se().fromArray(wt);function _t(k,rt,lt,St){const nt=new Uint8Array(4),J=i.createTexture();i.bindTexture(k,J),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<lt;Et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return J}const q={};q[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Rs),Ot(!1),Tt(Jl),tt(i.CULL_FACE),pe(li);function tt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Mt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Vt(k,rt){return u[k]!==rt?(i.bindFramebuffer(k,rt),u[k]=rt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ut(k,rt){let lt=d,St=!1;if(k){lt=f.get(rt),lt===void 0&&(lt=[],f.set(rt,lt));const nt=k.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Et=nt.length;J<Et;J++)lt[J]=i.COLOR_ATTACHMENT0+J;lt.length=nt.length,St=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,St=!0);St&&i.drawBuffers(lt)}function te(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const Fe={[Li]:i.FUNC_ADD,[r0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};Fe[a0]=i.MIN,Fe[c0]=i.MAX;const C={[l0]:i.ZERO,[h0]:i.ONE,[u0]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[x0]:i.SRC_ALPHA_SATURATE,[m0]:i.DST_COLOR,[d0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[g0]:i.ONE_MINUS_DST_COLOR,[p0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(k,rt,lt,St,nt,J,Et,Gt,ue,re){if(k===li){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),k!==s0){if(k!==m||re!==b){if((p!==Li||_!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,_=Li),re)switch(k){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,y=null,A=null,T=null,R.set(0,0,0),U=0,m=k,b=re}return}nt=nt||rt,J=J||lt,Et=Et||St,(rt!==p||nt!==_)&&(i.blendEquationSeparate(Fe[rt],Fe[nt]),p=rt,_=nt),(lt!==M||St!==y||J!==A||Et!==T)&&(i.blendFuncSeparate(C[lt],C[St],C[J],C[Et]),M=lt,y=St,A=J,T=Et),(Gt.equals(R)===!1||ue!==U)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ue),R.copy(Gt),U=ue),m=k,b=!1}function Wt(k,rt){k.side===fn?Mt(i.CULL_FACE):tt(i.CULL_FACE);let lt=k.side===Ze;rt&&(lt=!lt),Ot(lt),k.blending===ws&&k.transparent===!1?pe(li):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const St=k.stencilWrite;a.setTest(St),St&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),At(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Tt(k){k!==e0?(tt(i.CULL_FACE),k!==L&&(k===Jl?i.cullFace(i.BACK):k===n0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),L=k}function me(k){k!==N&&(Y&&i.lineWidth(k),N=k)}function At(k,rt,lt){k?(tt(i.POLYGON_OFFSET_FILL),(B!==rt||G!==lt)&&(i.polygonOffset(rt,lt),B=rt,G=lt)):Mt(i.POLYGON_OFFSET_FILL)}function qt(k){k?tt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Ue(k){k===void 0&&(k=i.TEXTURE0+W-1),O!==k&&(i.activeTexture(k),O=k)}function be(k,rt,lt){lt===void 0&&(O===null?lt=i.TEXTURE0+W-1:lt=O);let St=Q[lt];St===void 0&&(St={type:void 0,texture:void 0},Q[lt]=St),(St.type!==k||St.texture!==rt)&&(O!==lt&&(i.activeTexture(lt),O=lt),i.bindTexture(k,rt||q[k]),St.type=k,St.texture=rt)}function E(){const k=Q[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function Nt(k){ut.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ut.copy(k))}function Pt(k,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let St=lt.get(k);St===void 0&&(St=i.getUniformBlockIndex(rt,k.name),lt.set(k,St))}function pt(k,rt){const St=l.get(rt).get(k);c.get(rt)!==St&&(i.uniformBlockBinding(rt,St,k.__bindingPointIndex),c.set(rt,St))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,Q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,_=null,A=null,T=null,R=new ee(0,0,0),U=0,b=!1,w=null,L=null,N=null,B=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Mt,bindFramebuffer:Vt,drawBuffers:Ut,useProgram:te,setBlending:pe,setMaterial:Wt,setFlipSided:Ot,setCullFace:Tt,setLineWidth:me,setPolygonOffset:At,setScissorTest:qt,activeTexture:Ue,bindTexture:be,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:Ct,texImage3D:st,updateUBOMapping:Pt,uniformBlockBinding:pt,texStorage2D:at,texStorage3D:Rt,texSubImage2D:j,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:Lt,scissor:gt,viewport:Nt,reset:Xt}}function k_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return d?new OffscreenCanvas(E,v):Oo("canvas")}function x(E,v,F){let j=1;const et=be(E);if((et.width>F||et.height>F)&&(j=F/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(j*et.width),Lt=Math.floor(j*et.height);u===void 0&&(u=g(X,Lt));const at=v?g(X,Lt):u;return at.width=X,at.height=Lt,at.getContext("2d").drawImage(E,0,0,X,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+Lt+")."),at}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,v,F,j,et=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=v;if(v===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),v===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){const Lt=et?No:se.getTransfer(j);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=Lt===ce?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(E,v){let F;return E?v===null||v===Wi||v===pr?F=i.DEPTH24_STENCIL8:v===Pn?F=i.DEPTH32F_STENCIL8:v===dr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wi||v===pr?F=i.DEPTH_COMPONENT24:v===Pn?F=i.DEPTH_COMPONENT32F:v===dr&&(F=i.DEPTH_COMPONENT16),F}function A(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==Cn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){const v=E.target;v.removeEventListener("dispose",T),U(v),v.isVideoTexture&&h.delete(v)}function R(E){const v=E.target;v.removeEventListener("dispose",R),w(v)}function U(E){const v=n.get(E);if(v.__webglInit===void 0)return;const F=E.source,j=f.get(F);if(j){const et=j[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(E),Object.keys(j).length===0&&f.delete(F)}n.remove(E)}function b(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const F=E.source,j=f.get(F);delete j[v.__cacheKey],o.memory.textures--}function w(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let et=0;et<v.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[j][et]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=E.textures;for(let j=0,et=F.length;j<et;j++){const X=n.get(F[j]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(F[j])}n.remove(E)}let L=0;function N(){L=0}function B(){const E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function G(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function W(E,v){const F=n.get(E);if(E.isVideoTexture&&qt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function Y(E,v){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){q(F,E,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function $(E,v){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){q(F,E,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function D(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){tt(F,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const O={[fr]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[dc]:i.MIRRORED_REPEAT},Q={[an]:i.NEAREST,[L0]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},ht={[I0]:i.NEVER,[H0]:i.ALWAYS,[z0]:i.LESS,[Yu]:i.LEQUAL,[N0]:i.EQUAL,[B0]:i.GEQUAL,[F0]:i.GREATER,[O0]:i.NOTEQUAL};function wt(E,v){if(v.type===Pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Cn||v.magFilter===aa||v.magFilter===Hr||v.magFilter===zi||v.minFilter===Cn||v.minFilter===aa||v.minFilter===Hr||v.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,O[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,O[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,O[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Q[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Q[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===an||v.minFilter!==Hr&&v.minFilter!==zi||v.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function K(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));const j=v.source;let et=f.get(j);et===void 0&&(et={},f.set(j,et));const X=G(v);if(X!==E.__cacheKey){et[X]===void 0&&(et[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),et[X].usedTimes++;const Lt=et[E.__cacheKey];Lt!==void 0&&(et[E.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(v)),E.__cacheKey=X,E.__webglTexture=et[X].texture}return F}function ut(E,v,F){return Math.floor(Math.floor(E/F)/v)}function _t(E,v,F,j){const X=E.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,j,v.data);else{X.sort((st,gt)=>st.start-gt.start);let Lt=0;for(let st=1;st<X.length;st++){const gt=X[Lt],Nt=X[st],Pt=gt.start+gt.count,pt=ut(Nt.start,v.width,4),Xt=ut(gt.start,v.width,4);Nt.start<=Pt+1&&pt===Xt&&ut(Nt.start+Nt.count-1,v.width,4)===pt?gt.count=Math.max(gt.count,Nt.start+Nt.count-gt.start):(++Lt,X[Lt]=Nt)}X.length=Lt+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let st=0,gt=X.length;st<gt;st++){const Nt=X[st],Pt=Math.floor(Nt.start/4),pt=Math.ceil(Nt.count/4),Xt=Pt%v.width,k=Math.floor(Pt/v.width),rt=pt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Xt,k,rt,lt,F,j,v.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function q(E,v,F){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);const et=K(E,v),X=v.source;e.bindTexture(j,E.__webglTexture,i.TEXTURE0+F);const Lt=n.get(X);if(X.version!==Lt.__version||et===!0){e.activeTexture(i.TEXTURE0+F);const at=se.getPrimaries(se.workingColorSpace),Rt=v.colorSpace===ri?null:se.getPrimaries(v.colorSpace),Ct=v.colorSpace===ri||at===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let st=x(v.image,!1,s.maxTextureSize);st=Ue(v,st);const gt=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type);let Pt=y(v.internalFormat,gt,Nt,v.colorSpace,v.isVideoTexture);wt(j,v);let pt;const Xt=v.mipmaps,k=v.isVideoTexture!==!0,rt=Lt.__version===void 0||et===!0,lt=X.dataReady,St=A(v,st);if(v.isDepthTexture)Pt=_(v.format===gr,v.type),rt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,gt,Nt,null));else if(v.isDataTexture)if(Xt.length>0){k&&rt&&e.texStorage2D(i.TEXTURE_2D,St,Pt,Xt[0].width,Xt[0].height);for(let nt=0,J=Xt.length;nt<J;nt++)pt=Xt[nt],k?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,nt,Pt,pt.width,pt.height,0,gt,Nt,pt.data);v.generateMipmaps=!1}else k?(rt&&e.texStorage2D(i.TEXTURE_2D,St,Pt,st.width,st.height),lt&&_t(v,st,gt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,gt,Nt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Pt,Xt[0].width,Xt[0].height,st.depth);for(let nt=0,J=Xt.length;nt<J;nt++)if(pt=Xt[nt],v.format!==Sn)if(gt!==null)if(k){if(lt)if(v.layerUpdates.size>0){const Et=Dh(pt.width,pt.height,v.format,v.type);for(const Gt of v.layerUpdates){const ue=pt.data.subarray(Gt*Et/pt.data.BYTES_PER_ELEMENT,(Gt+1)*Et/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Gt,pt.width,pt.height,1,gt,ue)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Pt,pt.width,pt.height,st.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,gt,Nt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Pt,pt.width,pt.height,st.depth,0,gt,Nt,pt.data)}else{k&&rt&&e.texStorage2D(i.TEXTURE_2D,St,Pt,Xt[0].width,Xt[0].height);for(let nt=0,J=Xt.length;nt<J;nt++)pt=Xt[nt],v.format!==Sn?gt!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,nt,Pt,pt.width,pt.height,0,gt,Nt,pt.data)}else if(v.isDataArrayTexture)if(k){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Pt,st.width,st.height,st.depth),lt)if(v.layerUpdates.size>0){const nt=Dh(st.width,st.height,v.format,v.type);for(const J of v.layerUpdates){const Et=st.data.subarray(J*nt/st.data.BYTES_PER_ELEMENT,(J+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,gt,Nt,Et)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,gt,Nt,st.data);else if(v.isData3DTexture)k?(rt&&e.texStorage3D(i.TEXTURE_3D,St,Pt,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,gt,Nt,st.data);else if(v.isFramebufferTexture){if(rt)if(k)e.texStorage2D(i.TEXTURE_2D,St,Pt,st.width,st.height);else{let nt=st.width,J=st.height;for(let Et=0;Et<St;Et++)e.texImage2D(i.TEXTURE_2D,Et,Pt,nt,J,0,gt,Nt,null),nt>>=1,J>>=1}}else if(Xt.length>0){if(k&&rt){const nt=be(Xt[0]);e.texStorage2D(i.TEXTURE_2D,St,Pt,nt.width,nt.height)}for(let nt=0,J=Xt.length;nt<J;nt++)pt=Xt[nt],k?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,gt,Nt,pt):e.texImage2D(i.TEXTURE_2D,nt,Pt,gt,Nt,pt);v.generateMipmaps=!1}else if(k){if(rt){const nt=be(st);e.texStorage2D(i.TEXTURE_2D,St,Pt,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,Pt,gt,Nt,st);m(v)&&p(j),Lt.__version=X.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function tt(E,v,F){if(v.image.length!==6)return;const j=K(E,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const X=n.get(et);if(et.version!==X.__version||j===!0){e.activeTexture(i.TEXTURE0+F);const Lt=se.getPrimaries(se.workingColorSpace),at=v.colorSpace===ri?null:se.getPrimaries(v.colorSpace),Rt=v.colorSpace===ri||Lt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Ct&&!st?gt[J]=x(v.image[J],!0,s.maxCubemapSize):gt[J]=st?v.image[J].image:v.image[J],gt[J]=Ue(v,gt[J]);const Nt=gt[0],Pt=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),Xt=y(v.internalFormat,Pt,pt,v.colorSpace),k=v.isVideoTexture!==!0,rt=X.__version===void 0||j===!0,lt=et.dataReady;let St=A(v,Nt);wt(i.TEXTURE_CUBE_MAP,v);let nt;if(Ct){k&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Xt,Nt.width,Nt.height);for(let J=0;J<6;J++){nt=gt[J].mipmaps;for(let Et=0;Et<nt.length;Et++){const Gt=nt[Et];v.format!==Sn?Pt!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Gt.width,Gt.height,Pt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Gt.width,Gt.height,Pt,pt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,Xt,Gt.width,Gt.height,0,Pt,pt,Gt.data)}}}else{if(nt=v.mipmaps,k&&rt){nt.length>0&&St++;const J=be(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(st){k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Pt,pt,gt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,gt[J].width,gt[J].height,0,Pt,pt,gt[J].data);for(let Et=0;Et<nt.length;Et++){const ue=nt[Et].image[J].image;k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,ue.width,ue.height,Pt,pt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,Xt,ue.width,ue.height,0,Pt,pt,ue.data)}}else{k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,pt,gt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Pt,pt,gt[J]);for(let Et=0;Et<nt.length;Et++){const Gt=nt[Et];k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,Pt,pt,Gt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,Xt,Pt,pt,Gt.image[J])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),X.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Mt(E,v,F,j,et,X){const Lt=r.convert(F.format,F.colorSpace),at=r.convert(F.type),Rt=y(F.internalFormat,Lt,at,F.colorSpace),Ct=n.get(v),st=n.get(F);if(st.__renderTarget=v,!Ct.__hasExternalTextures){const gt=Math.max(1,v.width>>X),Nt=Math.max(1,v.height>>X);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,X,Rt,gt,Nt,v.depth,0,Lt,at,null):e.texImage2D(et,X,Rt,gt,Nt,0,Lt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,st.__webglTexture,0,me(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,st.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(E,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const j=v.depthTexture,et=j&&j.isDepthTexture?j.type:null,X=_(v.stencilBuffer,et),Lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=me(v);At(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,X,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,E)}else{const j=v.textures;for(let et=0;et<j.length;et++){const X=j[et],Lt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),Rt=y(X.internalFormat,Lt,at,X.colorSpace),Ct=me(v);F&&At(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Rt,v.width,v.height):At(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const et=j.__webglTexture,X=me(v);if(v.depthTexture.format===mr)At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(v.depthTexture.format===gr)At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function te(E){const v=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=j}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const j=E.texture.mipmaps;j&&j.length>0?Ut(v.__webglFramebuffer[0],E):Ut(v.__webglFramebuffer,E)}else if(F){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),Vt(v.__webglDepthbuffer[j],E,!1);else{const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}else{const j=E.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Vt(v.__webglDepthbuffer,E,!1);else{const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(E,v,F){const j=n.get(E);v!==void 0&&Mt(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&te(E)}function C(E){const v=E.texture,F=n.get(E),j=n.get(v);E.addEventListener("dispose",R);const et=E.textures,X=E.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[at]=[];for(let Rt=0;Rt<v.mipmaps.length;Rt++)F.__webglFramebuffer[at][Rt]=i.createFramebuffer()}else F.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)F.__webglFramebuffer[at]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let at=0,Rt=et.length;at<Rt;at++){const Ct=n.get(et[at]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&At(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){const Rt=et[at];F.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[at]);const Ct=r.convert(Rt.format,Rt.colorSpace),st=r.convert(Rt.type),gt=y(Rt.internalFormat,Ct,st,Rt.colorSpace,E.isXRRenderTarget===!0),Nt=me(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,F.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),wt(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)Mt(F.__webglFramebuffer[at][Rt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt);else Mt(F.__webglFramebuffer[at],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let at=0,Rt=et.length;at<Rt;at++){const Ct=et[at],st=n.get(Ct);let gt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,st.__webglTexture),wt(gt,Ct),Mt(F.__webglFramebuffer,E,Ct,i.COLOR_ATTACHMENT0+at,gt,0),m(Ct)&&p(gt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),wt(at,v),v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)Mt(F.__webglFramebuffer[Rt],E,v,i.COLOR_ATTACHMENT0,at,Rt);else Mt(F.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,at,0);m(v)&&p(at),e.unbindTexture()}E.depthBuffer&&te(E)}function pe(E){const v=E.textures;for(let F=0,j=v.length;F<j;F++){const et=v[F];if(m(et)){const X=M(E),Lt=n.get(et).__webglTexture;e.bindTexture(X,Lt),p(X),e.unbindTexture()}}}const Wt=[],Ot=[];function Tt(E){if(E.samples>0){if(At(E)===!1){const v=E.textures,F=E.width,j=E.height;let et=i.COLOR_BUFFER_BIT;const X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(E),at=v.length>1;if(at)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Rt=E.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const st=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,et,i.NEAREST),c===!0&&(Wt.length=0,Ot.length=0,Wt.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Wt.push(X),Ot.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const st=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function me(E){return Math.min(s.maxSamples,E.samples)}function At(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qt(E){const v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ue(E,v){const F=E.colorSpace,j=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Ls&&F!==ri&&(se.getTransfer(F)===ce?(j!==Sn||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=D,this.rebindTextures=Fe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=At}function I_(i,t){function e(n,s=ri){let r;const o=se.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===Sn)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Wu)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===vc||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===vc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Uc||n===Dc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===zc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`;class F_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new rf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pi({vertexShader:z_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O_ extends Ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new F_,p={},M=e.getContextAttributes();let y=null,_=null;const A=[],T=[],R=new yt;let U=null;const b=new Mn;b.viewport=new Se;const w=new Mn;w.viewport=new Se;const L=[b,w],N=new om;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=A[q];return tt===void 0&&(tt=new Pa,A[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=A[q];return tt===void 0&&(tt=new Pa,A[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=A[q];return tt===void 0&&(tt=new Pa,A[q]=tt),tt.getHandSpace()};function W(q){const tt=T.indexOf(q.inputSource);if(tt===-1)return;const Mt=A[tt];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,l||o),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let q=0;q<A.length;q++){const tt=T[q];tt!==null&&(T[q]=null,A[q].disconnect(tt))}B=null,G=null,m.reset();for(const q in p)delete p[q];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Vt=null,Ut=null;M.depth&&(Ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?gr:mr,Vt=M.stencil?pr:Wi);const te={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xi(f.textureWidth,f.textureHeight,{format:Sn,type:Dn,depthTexture:new sf(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(q){for(let tt=0;tt<q.removed.length;tt++){const Mt=q.removed[tt],Vt=T.indexOf(Mt);Vt>=0&&(T[Vt]=null,A[Vt].disconnect(Mt))}for(let tt=0;tt<q.added.length;tt++){const Mt=q.added[tt];let Vt=T.indexOf(Mt);if(Vt===-1){for(let te=0;te<A.length;te++)if(te>=T.length){T.push(Mt),Vt=te;break}else if(T[te]===null){T[te]=Mt,Vt=te;break}if(Vt===-1)break}const Ut=A[Vt];Ut&&Ut.connect(Mt)}}const D=new P,O=new P;function Q(q,tt,Mt){D.setFromMatrixPosition(tt.matrixWorld),O.setFromMatrixPosition(Mt.matrixWorld);const Vt=D.distanceTo(O),Ut=tt.projectionMatrix.elements,te=Mt.projectionMatrix.elements,Fe=Ut[14]/(Ut[10]-1),C=Ut[14]/(Ut[10]+1),pe=(Ut[9]+1)/Ut[5],Wt=(Ut[9]-1)/Ut[5],Ot=(Ut[8]-1)/Ut[0],Tt=(te[8]+1)/te[0],me=Fe*Ot,At=Fe*Tt,qt=Vt/(-Ot+Tt),Ue=qt*-Ot;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ue),q.translateZ(qt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ut[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const be=Fe+qt,E=C+qt,v=me-Ue,F=At+(Vt-Ue),j=pe*C/E*be,et=Wt*C/E*be;q.projectionMatrix.makePerspective(v,F,j,et,be,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ht(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,Mt=q.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),N.near=w.near=b.near=tt,N.far=w.far=b.far=Mt,(B!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=q.layers.mask|6,b.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;const Vt=q.parent,Ut=N.cameras;ht(N,Vt);for(let te=0;te<Ut.length;te++)ht(Ut[te],Vt);Ut.length===2?Q(N,b,w):N.projectionMatrix.copy(b.projectionMatrix),wt(q,N,Vt)};function wt(q,tt,Mt){Mt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let K=null;function ut(q,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Vt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Vt=!0);for(let C=0;C<Mt.length;C++){const pe=Mt[C];let Wt=null;if(d!==null)Wt=d.getViewport(pe);else{const Tt=u.getViewSubImage(f,pe);Wt=Tt.viewport,C===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let Ot=L[C];Ot===void 0&&(Ot=new Mn,Ot.layers.enable(C),Ot.viewport=new Se,L[C]=Ot),Ot.matrix.fromArray(pe.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(pe.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),C===0&&(N.matrix.copy(Ot.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Vt===!0&&N.cameras.push(Ot)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const C=u.getDepthInformation(Mt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<Mt.length;C++){const pe=Mt[C].camera;if(pe){let Wt=p[pe];Wt||(Wt=new rf,p[pe]=Wt);const Ot=u.getCameraImage(pe);Wt.sourceTexture=Ot}}}}for(let Mt=0;Mt<A.length;Mt++){const Vt=T[Mt],Ut=A[Mt];Vt!==null&&Ut!==void 0&&Ut.update(Vt,tt,l||o)}K&&K(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const _t=new xf;_t.setAnimationLoop(ut),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const Si=new wn,B_=new le;function H_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,Si.copy(_),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Si)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function l(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(M,A);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const y=u();M.__bindingPointIndex=y;const _=i.createBuffer(),A=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=_.length;T<R;T++){const U=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,w=U.length;b<w;b++){const L=U[b];if(d(L,T,b,A)===!0){const N=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<B.length;W++){const Y=B[W],$=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,N+G,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,A){const T=M.value,R=y+"_"+_;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{const U=A[R];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return A[R]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(M){const y=M.uniforms;let _=0;const A=16;for(let R=0,U=y.length;R<U;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,L=b.length;w<L;w++){const N=b[w],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,W=B.length;G<W;G++){const Y=B[G],$=x(Y),D=_%A,O=D%$.boundary,Q=D+O;_+=O,Q!==0&&A-Q<$.storage&&(_+=A-Q),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=$.storage}}}const T=_%A;return T>0&&(_+=A-T),M.__size=_,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class G_{constructor(t={}){const{canvas:e=G0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=on;let T=0,R=0,U=null,b=-1,w=null;const L=new Se,N=new Se;let B=null;const G=new ee(0);let W=0,Y=e.width,$=e.height,D=1,O=null,Q=null;const ht=new Se(0,0,Y,$),wt=new Se(0,0,Y,$);let K=!1;const ut=new fl;let _t=!1,q=!1;const tt=new le,Mt=new P,Vt=new Se,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Fe(){return U===null?D:1}let C=n;function pe(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${el}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",nt,!1),C===null){const I="webgl2";if(C=pe(I,S),C===null)throw pe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Wt,Ot,Tt,me,At,qt,Ue,be,E,v,F,j,et,X,Lt,at,Rt,Ct,st,gt,Nt,Pt,pt,Xt;function k(){Wt=new Qg(C),Wt.init(),Pt=new I_(C,Wt),Ot=new Yg(C,Wt,t,Pt),Tt=new D_(C,Wt),Ot.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),me=new nx(C),At=new M_,qt=new k_(C,Wt,Tt,At,Ot,Pt,me),Ue=new jg(_),be=new Jg(_),E=new cm(C),pt=new Wg(C,E),v=new tx(C,E,me,pt),F=new sx(C,v,E,me),st=new ix(C,Ot,qt),at=new qg(At),j=new v_(_,Ue,be,Wt,Ot,pt,at),et=new H_(_,At),X=new S_,Lt=new R_(Wt),Ct=new Gg(_,Ue,be,Tt,F,d,c),Rt=new L_(_,F,Ot),Xt=new V_(C,me,Ot,Tt),gt=new Xg(C,Wt,me),Nt=new ex(C,Wt,me),me.programs=j.programs,_.capabilities=Ot,_.extensions=Wt,_.properties=At,_.renderLists=X,_.shadowMap=Rt,_.state=Tt,_.info=me}k();const rt=new O_(_,C);this.xr=rt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(Y,$,!1))},this.getSize=function(S){return S.set(Y,$)},this.setSize=function(S,I,H=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,$=I,e.width=Math.floor(S*D),e.height=Math.floor(I*D),H===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Y*D,$*D).floor()},this.setDrawingBufferSize=function(S,I,H){Y=S,$=I,D=H,e.width=Math.floor(S*H),e.height=Math.floor(I*H),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,I,H,V){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,I,H,V),Tt.viewport(L.copy(ht).multiplyScalar(D).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,I,H,V){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,I,H,V),Tt.scissor(N.copy(wt).multiplyScalar(D).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(S){Tt.setScissorTest(K=S)},this.setOpaqueSort=function(S){O=S},this.setTransparentSort=function(S){Q=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,H=!0){let V=0;if(S){let z=!1;if(U!==null){const it=U.texture.format;z=it===hl||it===ll||it===cl}if(z){const it=U.texture.type,mt=it===Dn||it===Wi||it===dr||it===pr||it===rl||it===ol,bt=Ct.getClearColor(),vt=Ct.getClearAlpha(),zt=bt.r,Bt=bt.g,Dt=bt.b;mt?(g[0]=zt,g[1]=Bt,g[2]=Dt,g[3]=vt,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=zt,x[1]=Bt,x[2]=Dt,x[3]=vt,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}I&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ct.dispose(),X.dispose(),Lt.dispose(),At.dispose(),Ue.dispose(),be.dispose(),F.dispose(),pt.dispose(),Xt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Tn),rt.removeEventListener("sessionend",Dl),mi.stop()};function lt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=me.autoReset,I=Rt.enabled,H=Rt.autoUpdate,V=Rt.needsUpdate,z=Rt.type;k(),me.autoReset=S,Rt.enabled=I,Rt.autoUpdate=H,Rt.needsUpdate=V,Rt.type=z}function nt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){const I=S.target;I.removeEventListener("dispose",J),Et(I)}function Et(S){Gt(S),At.remove(S)}function Gt(S){const I=At.get(S).programs;I!==void 0&&(I.forEach(function(H){j.releaseProgram(H)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,H,V,z,it){I===null&&(I=Ut);const mt=z.isMesh&&z.matrixWorld.determinant()<0,bt=jf(S,I,H,V,z);Tt.setMaterial(V,mt);let vt=H.index,zt=1;if(V.wireframe===!0){if(vt=v.getWireframeAttribute(H),vt===void 0)return;zt=2}const Bt=H.drawRange,Dt=H.attributes.position;let Qt=Bt.start*zt,ae=(Bt.start+Bt.count)*zt;it!==null&&(Qt=Math.max(Qt,it.start*zt),ae=Math.min(ae,(it.start+it.count)*zt)),vt!==null?(Qt=Math.max(Qt,0),ae=Math.min(ae,vt.count)):Dt!=null&&(Qt=Math.max(Qt,0),ae=Math.min(ae,Dt.count));const Me=ae-Qt;if(Me<0||Me===1/0)return;pt.setup(z,V,bt,H,vt);let fe,he=gt;if(vt!==null&&(fe=E.get(vt),he=Nt,he.setIndex(fe)),z.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*Fe()),he.setMode(C.LINES)):he.setMode(C.TRIANGLES);else if(z.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),Tt.setLineWidth(kt*Fe()),z.isLineSegments?he.setMode(C.LINES):z.isLineLoop?he.setMode(C.LINE_LOOP):he.setMode(C.LINE_STRIP)}else z.isPoints?he.setMode(C.POINTS):z.isSprite&&he.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))he.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const kt=z._multiDrawStarts,ge=z._multiDrawCounts,ie=z._multiDrawCount,Qe=vt?E.get(vt).bytesPerElement:1,Qi=At.get(V).currentProgram.getUniforms();for(let tn=0;tn<ie;tn++)Qi.setValue(C,"_gl_DrawID",tn),he.render(kt[tn]/Qe,ge[tn])}else if(z.isInstancedMesh)he.renderInstances(Qt,Me,z.count);else if(H.isInstancedBufferGeometry){const kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ge=Math.min(H.instanceCount,kt);he.renderInstances(Qt,Me,ge)}else he.render(Qt,Me)};function ue(S,I,H){S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,zr(S,I,H),S.side=di,S.needsUpdate=!0,zr(S,I,H),S.side=fn):zr(S,I,H)}this.compile=function(S,I,H=null){H===null&&(H=S),p=Lt.get(H),p.init(I),y.push(p),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==H&&S.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const V=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let mt=0;mt<it.length;mt++){const bt=it[mt];ue(bt,H,z),V.add(bt)}else ue(it,H,z),V.add(it)}),p=y.pop(),V},this.compileAsync=function(S,I,H=null){const V=this.compile(S,I,H);return new Promise(z=>{function it(){if(V.forEach(function(mt){At.get(mt).currentProgram.isReady()&&V.delete(mt)}),V.size===0){z(S);return}setTimeout(it,10)}Wt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let re=null;function In(S){re&&re(S)}function Tn(){mi.stop()}function Dl(){mi.start()}const mi=new xf;mi.setAnimationLoop(In),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(S){re=S,rt.setAnimationLoop(S),S===null?mi.stop():mi.start()},rt.addEventListener("sessionstart",Tn),rt.addEventListener("sessionend",Dl),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,I,U),p=Lt.get(S,y.length),p.init(I),y.push(p),tt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ut.setFromProjectionMatrix(tt,Ln,I.reversedDepth),q=this.localClippingEnabled,_t=at.init(this.clippingPlanes,q),m=X.get(S,M.length),m.init(),M.push(m),rt.enabled===!0&&rt.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&ea(it,I,-1/0,_.sortObjects)}ea(S,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,Q),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&Ct.addToRenderList(m,S),this.info.render.frame++,_t===!0&&at.beginShadows();const H=p.state.shadowsArray;Rt.render(H,S,I),_t===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,z=m.transmissive;if(p.setupLights(),I.isArrayCamera){const it=I.cameras;if(z.length>0)for(let mt=0,bt=it.length;mt<bt;mt++){const vt=it[mt];Il(V,z,S,vt)}te&&Ct.render(S);for(let mt=0,bt=it.length;mt<bt;mt++){const vt=it[mt];kl(m,S,vt,vt.viewport)}}else z.length>0&&Il(V,z,S,I),te&&Ct.render(S),kl(m,S,I);U!==null&&R===0&&(qt.updateMultisampleRenderTarget(U),qt.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(_,S,I),pt.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],_t===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ea(S,I,H,V){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ut.intersectsSprite(S)){V&&Vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);const mt=F.update(S),bt=S.material;bt.visible&&m.push(S,mt,bt,H,Vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ut.intersectsObject(S))){const mt=F.update(S),bt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Vt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Vt.copy(mt.boundingSphere.center)),Vt.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(bt)){const vt=mt.groups;for(let zt=0,Bt=vt.length;zt<Bt;zt++){const Dt=vt[zt],Qt=bt[Dt.materialIndex];Qt&&Qt.visible&&m.push(S,mt,Qt,H,Vt.z,Dt)}}else bt.visible&&m.push(S,mt,bt,H,Vt.z,null)}}const it=S.children;for(let mt=0,bt=it.length;mt<bt;mt++)ea(it[mt],I,H,V)}function kl(S,I,H,V){const z=S.opaque,it=S.transmissive,mt=S.transparent;p.setupLightsView(H),_t===!0&&at.setGlobalState(_.clippingPlanes,H),V&&Tt.viewport(L.copy(V)),z.length>0&&Ir(z,I,H),it.length>0&&Ir(it,I,H),mt.length>0&&Ir(mt,I,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Il(S,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Xi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ar:Dn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=p.state.transmissionRenderTarget[V.id],mt=V.viewport||L;it.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);const bt=_.getRenderTarget(),vt=_.getActiveCubeFace(),zt=_.getActiveMipmapLevel();_.setRenderTarget(it),_.getClearColor(G),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),te&&Ct.render(H);const Bt=_.toneMapping;_.toneMapping=hi;const Dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),_t===!0&&at.setGlobalState(_.clippingPlanes,V),Ir(S,H,V),qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ae=0,Me=I.length;ae<Me;ae++){const fe=I[ae],he=fe.object,kt=fe.geometry,ge=fe.material,ie=fe.group;if(ge.side===fn&&he.layers.test(V.layers)){const Qe=ge.side;ge.side=Ze,ge.needsUpdate=!0,zl(he,H,V,kt,ge,ie),ge.side=Qe,ge.needsUpdate=!0,Qt=!0}}Qt===!0&&(qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it))}_.setRenderTarget(bt,vt,zt),_.setClearColor(G,W),Dt!==void 0&&(V.viewport=Dt),_.toneMapping=Bt}function Ir(S,I,H){const V=I.isScene===!0?I.overrideMaterial:null;for(let z=0,it=S.length;z<it;z++){const mt=S[z],bt=mt.object,vt=mt.geometry,zt=mt.group;let Bt=mt.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),bt.layers.test(H.layers)&&zl(bt,I,H,vt,Bt,zt)}}function zl(S,I,H,V,z,it){S.onBeforeRender(_,I,H,V,z,it),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(_,I,H,V,S,it),z.transparent===!0&&z.side===fn&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,_.renderBufferDirect(H,I,V,z,S,it),z.side=di,z.needsUpdate=!0,_.renderBufferDirect(H,I,V,z,S,it),z.side=fn):_.renderBufferDirect(H,I,V,z,S,it),S.onAfterRender(_,I,H,V,z,it)}function zr(S,I,H){I.isScene!==!0&&(I=Ut);const V=At.get(S),z=p.state.lights,it=p.state.shadowsArray,mt=z.state.version,bt=j.getParameters(S,z.state,it,I,H),vt=j.getProgramCacheKey(bt);let zt=V.programs;V.environment=S.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(S.isMeshStandardMaterial?be:Ue).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",J),zt=new Map,V.programs=zt);let Bt=zt.get(vt);if(Bt!==void 0){if(V.currentProgram===Bt&&V.lightsStateVersion===mt)return Fl(S,bt),Bt}else bt.uniforms=j.getUniforms(S),S.onBeforeCompile(bt,_),Bt=j.acquireProgram(bt,vt),zt.set(vt,Bt),V.uniforms=bt.uniforms;const Dt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Fl(S,bt),V.needsLights=Kf(S),V.lightsStateVersion=mt,V.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Bt,V.uniformsList=null,Bt}function Nl(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Po.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Fl(S,I){const H=At.get(S);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function jf(S,I,H,V,z){I.isScene!==!0&&(I=Ut),qt.resetTextureUnits();const it=I.fog,mt=V.isMeshStandardMaterial?I.environment:null,bt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ls,vt=(V.isMeshStandardMaterial?be:Ue).get(V.envMap||mt),zt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color;let Me=hi;V.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Me=_.toneMapping);const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=fe!==void 0?fe.length:0,kt=At.get(V),ge=p.state.lights;if(_t===!0&&(q===!0||S!==w)){const Ge=S===w&&V.id===b;at.setState(V,S,Ge)}let ie=!1;V.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ge.state.version||kt.outputColorSpace!==bt||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==vt||V.fog===!0&&kt.fog!==it||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==zt||kt.vertexTangents!==Bt||kt.morphTargets!==Dt||kt.morphNormals!==Qt||kt.morphColors!==ae||kt.toneMapping!==Me||kt.morphTargetsCount!==he)&&(ie=!0):(ie=!0,kt.__version=V.version);let Qe=kt.currentProgram;ie===!0&&(Qe=zr(V,I,z));let Qi=!1,tn=!1,Bs=!1;const xe=Qe.getUniforms(),cn=kt.uniforms;if(Tt.useProgram(Qe.program)&&(Qi=!0,tn=!0,Bs=!0),V.id!==b&&(b=V.id,tn=!0),Qi||w!==S){Tt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),xe.setValue(C,"projectionMatrix",S.projectionMatrix),xe.setValue(C,"viewMatrix",S.matrixWorldInverse);const Xe=xe.map.cameraPosition;Xe!==void 0&&Xe.setValue(C,Mt.setFromMatrixPosition(S.matrixWorld)),Ot.logarithmicDepthBuffer&&xe.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,tn=!0,Bs=!0)}if(z.isSkinnedMesh){xe.setOptional(C,z,"bindMatrix"),xe.setOptional(C,z,"bindMatrixInverse");const Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),xe.setValue(C,"boneTexture",Ge.boneTexture,qt))}z.isBatchedMesh&&(xe.setOptional(C,z,"batchingTexture"),xe.setValue(C,"batchingTexture",z._matricesTexture,qt),xe.setOptional(C,z,"batchingIdTexture"),xe.setValue(C,"batchingIdTexture",z._indirectTexture,qt),xe.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&xe.setValue(C,"batchingColorTexture",z._colorsTexture,qt));const ln=H.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&st.update(z,H,Qe),(tn||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,xe.setValue(C,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(cn.envMap.value=vt,cn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(cn.envMapIntensity.value=I.environmentIntensity),tn&&(xe.setValue(C,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Zf(cn,Bs),it&&V.fog===!0&&et.refreshFogUniforms(cn,it),et.refreshMaterialUniforms(cn,V,D,$,p.state.transmissionRenderTarget[S.id]),Po.upload(C,Nl(kt),cn,qt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Po.upload(C,Nl(kt),cn,qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(C,"center",z.center),xe.setValue(C,"modelViewMatrix",z.modelViewMatrix),xe.setValue(C,"normalMatrix",z.normalMatrix),xe.setValue(C,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ge=V.uniformsGroups;for(let Xe=0,na=Ge.length;Xe<na;Xe++){const gi=Ge[Xe];Xt.update(gi,Qe),Xt.bind(gi,Qe)}}return Qe}function Zf(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Kf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,I,H){const V=At.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),At.get(S.texture).__webglTexture=I,At.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const H=At.get(S);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0};const $f=C.createFramebuffer();this.setRenderTarget=function(S,I=0,H=0){U=S,T=I,R=H;let V=!0,z=null,it=!1,mt=!1;if(S){const vt=At.get(S);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(vt.__hasExternalTextures)qt.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Dt=S.depthTexture;if(vt.__boundDepthTexture!==Dt){if(Dt!==null&&At.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}const zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);const Bt=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Bt[I])?z=Bt[I][H]:z=Bt[I],it=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?z=At.get(S).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[H]:z=Bt,L.copy(S.viewport),N.copy(S.scissor),B=S.scissorTest}else L.copy(ht).multiplyScalar(D).floor(),N.copy(wt).multiplyScalar(D).floor(),B=K;if(H!==0&&(z=$f),Tt.bindFramebuffer(C.FRAMEBUFFER,z)&&V&&Tt.drawBuffers(S,z),Tt.viewport(L),Tt.scissor(N),Tt.setScissorTest(B),it){const vt=At.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,H)}else if(mt){const vt=I;for(let zt=0;zt<S.textures.length;zt++){const Bt=At.get(S.textures[zt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+zt,Bt.__webglTexture,H,vt)}}else if(S!==null&&H!==0){const vt=At.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(S,I,H,V,z,it,mt,bt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt){Tt.bindFramebuffer(C.FRAMEBUFFER,vt);try{const zt=S.textures[bt],Bt=zt.format,Dt=zt.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-V&&H>=0&&H<=S.height-z&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+bt),C.readPixels(I,H,V,z,Pt.convert(Bt),Pt.convert(Dt),it))}finally{const zt=U!==null?At.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(C.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,I,H,V,z,it,mt,bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt)if(I>=0&&I<=S.width-V&&H>=0&&H<=S.height-z){Tt.bindFramebuffer(C.FRAMEBUFFER,vt);const zt=S.textures[bt],Bt=zt.format,Dt=zt.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qt),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+bt),C.readPixels(I,H,V,z,Pt.convert(Bt),Pt.convert(Dt),0);const ae=U!==null?At.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(C.FRAMEBUFFER,ae);const Me=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await W0(C,Me,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(Qt),C.deleteSync(Me),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,H=0){const V=Math.pow(2,-H),z=Math.floor(S.image.width*V),it=Math.floor(S.image.height*V),mt=I!==null?I.x:0,bt=I!==null?I.y:0;qt.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,mt,bt,z,it),Tt.unbindTexture()};const Jf=C.createFramebuffer(),Qf=C.createFramebuffer();this.copyTextureToTexture=function(S,I,H=null,V=null,z=0,it=null){it===null&&(z!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let mt,bt,vt,zt,Bt,Dt,Qt,ae,Me;const fe=S.isCompressedTexture?S.mipmaps[it]:S.image;if(H!==null)mt=H.max.x-H.min.x,bt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,zt=H.min.x,Bt=H.min.y,Dt=H.isBox3?H.min.z:0;else{const ln=Math.pow(2,-z);mt=Math.floor(fe.width*ln),bt=Math.floor(fe.height*ln),S.isDataArrayTexture?vt=fe.depth:S.isData3DTexture?vt=Math.floor(fe.depth*ln):vt=1,zt=0,Bt=0,Dt=0}V!==null?(Qt=V.x,ae=V.y,Me=V.z):(Qt=0,ae=0,Me=0);const he=Pt.convert(I.format),kt=Pt.convert(I.type);let ge;I.isData3DTexture?(qt.setTexture3D(I,0),ge=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qt.setTexture2DArray(I,0),ge=C.TEXTURE_2D_ARRAY):(qt.setTexture2D(I,0),ge=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const ie=C.getParameter(C.UNPACK_ROW_LENGTH),Qe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Qi=C.getParameter(C.UNPACK_SKIP_PIXELS),tn=C.getParameter(C.UNPACK_SKIP_ROWS),Bs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,zt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Dt);const xe=S.isDataArrayTexture||S.isData3DTexture,cn=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const ln=At.get(S),Ge=At.get(I),Xe=At.get(ln.__renderTarget),na=At.get(Ge.__renderTarget);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let gi=0;gi<vt;gi++)xe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,At.get(S).__webglTexture,z,Dt+gi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,At.get(I).__webglTexture,it,Me+gi)),C.blitFramebuffer(zt,Bt,mt,bt,Qt,ae,mt,bt,C.DEPTH_BUFFER_BIT,C.NEAREST);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||At.has(S)){const ln=At.get(S),Ge=At.get(I);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,Jf),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Qf);for(let Xe=0;Xe<vt;Xe++)xe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ln.__webglTexture,z,Dt+Xe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ln.__webglTexture,z),cn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.__webglTexture,it,Me+Xe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ge.__webglTexture,it),z!==0?C.blitFramebuffer(zt,Bt,mt,bt,Qt,ae,mt,bt,C.COLOR_BUFFER_BIT,C.NEAREST):cn?C.copyTexSubImage3D(ge,it,Qt,ae,Me+Xe,zt,Bt,mt,bt):C.copyTexSubImage2D(ge,it,Qt,ae,zt,Bt,mt,bt);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else cn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(ge,it,Qt,ae,Me,mt,bt,vt,he,kt,fe.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,it,Qt,ae,Me,mt,bt,vt,he,fe.data):C.texSubImage3D(ge,it,Qt,ae,Me,mt,bt,vt,he,kt,fe):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,it,Qt,ae,mt,bt,he,kt,fe.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,it,Qt,ae,fe.width,fe.height,he,fe.data):C.texSubImage2D(C.TEXTURE_2D,it,Qt,ae,mt,bt,he,kt,fe);C.pixelStorei(C.UNPACK_ROW_LENGTH,ie),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Qe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qi),C.pixelStorei(C.UNPACK_SKIP_ROWS,tn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Bs),it===0&&I.generateMipmaps&&C.generateMipmap(ge),Tt.unbindTexture()},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){T=0,R=0,U=null,Tt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Zs=new P;function un(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();const l=.5*o/(o+a),h=1-Zs.angleTo(i)/c;return Math.sign(Zs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class wl extends Ji{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new P,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=un(x,l,"z","y",r,n),d[M+1]=1-un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[M+0]=1-un(x,l,"z","y",r,n),d[M+1]=1-un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[M+0]=1-un(x,l,"x","z",r,t),d[M+1]=un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-un(x,l,"x","z",r,t),d[M+1]=1-un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-un(x,l,"x","y",r,t),d[M+1]=1-un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[M+0]=un(x,l,"x","y",r,t),d[M+1]=1-un(x,l,"y","x",r,e);break}}static fromJSON(t){return new wl(t.width,t.height,t.depth,t.segments,t.radius)}}function Sf(i=!1){const t=document.createElement("canvas");t.width=t.height=i?768:384;const e=t.getContext("2d"),n=$e(i?2478:1823),s=t.width;e.fillStyle="#808080",e.fillRect(0,0,s,s);function r(a,c,l,h,u,f,d){const g=[[-.5,.22],[-.47,-.14],[-.48,-.33],[-.34,-.29],[-.3,-.48],[.14,-.41],[.48,-.19],[.36,-.04],[.54,.09],[.29,.31],[.07,.27],[-.19,.5],[-.44,.43],[-.38,.27]];e.fillStyle=f?"#fafafa":"#080808",e.globalAlpha=d;for(let x=a<l?-1:0;x<=(a+l>s?1:0);x++)for(let m=c<l?-1:0;m<=(c+l>s?1:0);m++){e.save(),e.translate(a-x*s,c-m*s),e.rotate(u),e.scale(l,h),e.beginPath();for(const[p,M]of g)e.lineTo(p,M);e.closePath(),e.fill(),e.globalAlpha=d*.47,e.fillRect(-.29,-.51,.62,.047),e.fillRect(-.48,.39,.65,.057),e.restore()}}for(let a=0;a<(i?920:460);a++){const c=s*(a<80?.13+.31*n():.022+.15*n()),l=n()*s,h=n()*s,u=i?-.26+.27*Math.sin(9*h/s)+n()*.15:-.12+.47*Math.sin(8*h/s)+.21*n();r(l,h,c,c*(.064+n()*(a<80?.6:.217)),u,n()>.47,.065+n()*.255)}for(let a=0;a<(i?4900:730);a++){const c=1+s*(i?.008:.029)*n();r(s*n(),s*n(),c,.7+n()*.8,i?-.36:-.05,n()>.45,.09+n()*.28)}const o=new dl(t);return o.wrapS=o.wrapT=fr,o.anisotropy=2,o}const W_=Sf();function El(i,t=!1){const e=new mf({flatShading:!0,vertexColors:t,map:W_});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      float pigment=texture2D(map,vMapUv).r-.502;
      diffuseColor.rgb*=1.0+vec3(1.0,.94,.79)*pigment*${i.toFixed(3)};
    `)},e.customProgramCacheKey=()=>"gouache-"+i,e}function su(i,t=!1){const e=[],n=[],s=[],r=[],o=[[-1,0,.5],[-.89,.56,.85],[-.62,.868,1.02],[-.3,.985,1.17],[-.047,1,1.09],[0,t?.929:1,t?.3:1.09],[.047,1,1.03],[.3,.988,1.05],[.62,.855,1.24],[.89,.56,1.04],[1,0,.61],[.73,-.44,.49],[0,-.59,.46],[-.73,-.44,.46]],a=o.length;for(let h=0;h<i.length;h++){const[u,f,d,g,x]=i[h];for(let m=0;m<a;m++){const[p,M,y]=o[m],_=e.length/3;e.push(p*f,g+M*d,u),n.push(.5+u*.48,M<0?.96:.5+.486*p);const A=y*x;if(s.push(A*1.023,A,A*.978),h){const T=(m+1)%a+h*a;r.push(_-a,_,T,T,T-a,_-a)}}}const c=(i.length-1)*a;for(let h=1;h<a-1;h++)r.push(0,h,h+1,c,c+h+1,c+h);const l=new ze;return l.setAttribute("position",new $t(e,3)),l.setAttribute("color",new $t(s,3)),l.setAttribute("uv",new $t(n,2)),l.setIndex(r),l}function X_(){const i=[[0,.236,.013,.57],[.114,.26,.004,.7],[.174,.307,-.016,.75],[.199,.361,-.009,.84],[.21,.399,.005,1.02],[.172,.42,.004,.8],[.18,.46,.025,1.28],[.132,.452,.012,.83],[.121,.499,.044,1.34],[.077,.48,.02,.79],[.055,.557,.093,1.66],[0,.497,.022,.72]],t=[...i,...i.slice(1,-1).reverse().map(([h,...u])=>[-h,...u])],e=t.length,n=[],s=[],r=[],o=[];function a(h,u,f,d){n.push(h,u,f),s.push(.5+h*2.1,(f-.2)*2.5),r.push(d*.98,d,d*1.047)}a(0,.107,.344,1.12);for(const[h,u,f,d]of[[.48,.087,0,1.32],[.74,.048,.06,1.04],[.92,.019,.54,1.15],[1,0,1,1.44],[.94,-.026,.86,.45]]){const g=n.length/3;for(const[x,[m,p,M,y]]of t.entries()){const _=x*Math.PI*2/e,A=h<.75?0:h<.93?.64:1,T=.214*Math.sin(_),R=.373-.139*Math.cos(_);a((T+(m-T)*A)*h,u+M*f+Math.cos(_)*.023*(1-A),.344+(R+(p-R)*A-.344)*h,d*(1+(y-1)*A));const U=g+x,b=g+(x+1)%e;g===1?o.push(0,b,U):o.push(U-e,b-e,b,U-e,b,U)}}const c=n.length/3;a(0,-.055,.33,.38);for(let h=0;h<e;h++)o.push(c,c-e+h,c-e+(h+1)%e);const l=new ze;return l.setAttribute("position",new $t(n,3)),l.setAttribute("color",new $t(r,3)),l.setAttribute("uv",new $t(s,2)),l.setIndex(o),l}function ru(i,t){const e=new Ts(i,t,1,6),n=[],s=e.attributes.position;for(let r=0;r<s.count;r++){const o=.78+.38*(s.getY(r)+.5)+.18*s.getX(r);n.push(o,o*.986,o*.946)}return e.setAttribute("color",new $t(n,3)),e}const dt=Math.PI;function ou(i,t,e){const n=new Zo(1,e),s=n.attributes.position,r=[],o=$e(i);for(let a=0;a<s.count;a+=3){const c=(e?.81:.84)+(e?.3:.25)*o(),l=(o()-.5)*.135;for(let h=a;h<a+3;h++){const u=new P().fromBufferAttribute(s,h),f=1+t*Math.cos(u.z*11-u.y*7)*Math.sin(u.x*9+u.z*7);s.setXYZ(h,u.x*f,u.y*f,u.z*f);const d=c*(1+.053*u.y+.093*u.x-.018*u.z);r.push(d*(1+l*.59),d,d*(1-l))}}return n.setAttribute("color",new $t(r,3)),n.computeVertexNormals(),n}function Ks(i,t=8){const e=[],n=[];for(const[c,l,h,u]of i){const f=e.length/3;for(let d=0;d<t;d++){const g=(d+.5)*dt*2/t;if(e.push(l*Math.cos(g),u+h*Math.sin(g),c),f){const x=f+d,m=f+(d+1)%t;n.push(x-t,m-t,m,x-t,m,x)}}}const s=e.length/3-t;for(let c=1;c<t-1;c++)n.push(0,c+1,c,s,s+c,s+c+1);const r=new ze;r.setAttribute("position",new $t(e,3));const o=[];for(let c=0;c<e.length/3;c++)o.push(.5+e[c*3+2]*.48,c%t/t);r.setAttribute("uv",new $t(o,2)),r.setIndex(n);const a=r.toNonIndexed();return a.computeVertexNormals(),a}function Y_(){const i=new hf;for(let t=0;t<16;t++){const e=dt*t/8,n=t%2?.294:[1,.71,.9,.76,1,.72,.97,.64][t/2];t===0?i.moveTo(n,0):i.lineTo(n*Math.cos(e),n*Math.sin(e))}return i.closePath(),new vl(i)}const bf={glint:Y_(),tegmen:su([[-1,.35,.37,-.14,.56],[-.89,.53,.7,-.044,.81],[-.58,.832,.933,.03,.95],[-.13,.979,1,.02,1.07],[.52,1,.972,0,1],[.89,.894,.856,-.01,.92],[1,.83,.78,-.031,.56]],!0),mantle:su([[-1,.842,.853,0,.74],[-.632,1,.998,.023,1.13],[.087,.984,.971,0,1],[.779,.77,.85,-.086,.83],[1,.63,.61,-.143,.65]]),shovel:X_(),femur:ru(.684,1),shin:ru(1,.512),ball:ou(731,.047,2),rock:ou(989,.212,0),gem:new pl(1),shell:Ks([[-1,.74,.75,.03],[-.67,.98,.97,.043],[.31,1,1,0],[.78,.86,.82,-.036],[1,.55,.52,-.086]],10),neck:Ks([[-1,.69,.56,-.1],[-.58,.9,.84,-.01],[.34,1,1,.01],[1,.94,.85,0]],9),horn:Ks([[-1,.024,.024,1.41],[-.95,.134,.11,.92],[-.87,.214,.206,.48],[-.7,.267,.266,.06],[-.46,.344,.286,-.216],[0,.44,.36,-.32],[.52,.51,.46,-.16],[1,.56,.57,.03]],7),pine:Ks([[-1,.006,.006,0],[-.65,.34,.34,0],[.54,1,1,0],[1,.746,.746,0]],6),leaf:new xl(1),round:new Ml(1,8,5),bead:new Zo(1),block:new Ji,soft:new wl(1,1,1,1,.121),rod:new Ts(1,1,1,7),cone:new Ts(.012,1,1,6),hoop:new yl(.913,.087,5,12),hive:new Ts(.896,1,1,13),straw:Ks([[-1,.5,.77,0],[-.53,1,1,.32],[.78,.85,.87,.09],[1,.75,.73,-.18]],5),danger:new or(1,32).rotateX(-dt/2),path:new qi(2,1).rotateX(-dt/2),fan:new or(1,32,-dt/2-55*dt/180,110*dt/180).rotateX(-dt/2),slash:new or(1,18,-dt/2-35*dt/180,70*dt/180).rotateX(-dt/2),gleam:new _l(.956,1,36).rotateX(-dt/2),shade:new qi(2,2).rotateX(-dt/2)},q_=El(.59),au=El(.82,!0),$s=El(.91,!0),Bo=document.createElement("canvas");Bo.width=Bo.height=64;const Tl=Bo.getContext("2d"),$o=Tl.createRadialGradient(32,32,0,32,32,32);$o.addColorStop(0,"rgba(53,30,18,.58)");$o.addColorStop(.6,"rgba(53,35,18,.22)");$o.addColorStop(1,"rgba(40,39,21,0)");Tl.fillStyle=$o;Tl.fillRect(0,0,64,64);const j_=new $i({map:new dl(Bo),transparent:!0,depthWrite:!1}),fo=new $i({transparent:!0,opacity:.46,depthWrite:!1,side:fn}),Z_=new $i({transparent:!0,opacity:.79,depthWrite:!1}),K_={shade:j_,glint:new $i({side:fn}),tegmen:$s,mantle:$s,shovel:$s,femur:$s,shin:$s,ball:au,rock:au,danger:fo,path:fo,fan:fo,slash:fo,gleam:Z_},cu=new wn,po=new P,mo=new P,go=new Je,lu=new ee,hu=new P(0,1,0),gs=new P,xo=new le;class $_{group=new Qs;batches=new Map;stack=[new le];level=0;reset(){this.level=0;for(const t of this.batches.values())t.count=0}flush(){for(const t of this.batches.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}push(t=0,e=0,n=0,s=0,r=1,o=0,a=0,c){const l=this.stack[this.level++];(this.stack[this.level]??=new le).compose(po.set(t,e,n),c??go.setFromEuler(cu.set(o,s,a,"YXZ")),mo.setScalar(r)).premultiply(l)}pop(){this.level--}draw(t,e){let n=this.batches.get(t);if(!n||n.count===n.instanceMatrix.count){const s=n?n.count*2:128,r=new _p(bf[t],K_[t]??q_,s);r.count=n?.count??0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=t!=="glint"&&!r.material.transparent,n&&(r.instanceMatrix.array.set(n.instanceMatrix.array),r.setColorAt(0,lu),r.instanceColor.array.set(n.instanceColor.array),this.group.remove(n),n.dispose()),this.batches.set(t,r),this.group.add(r),n=r}n.setMatrixAt(n.count,xo.premultiply(this.stack[this.level])),n.setColorAt(n.count++,lu.setHex(e))}part(t,e,n,s,r,o,a=o,c=o,l=0,h=0,u=0){xo.compose(po.set(n,s,r),go.setFromEuler(cu.set(l,h,u,"YXZ")),mo.set(o,a,c)),this.draw(t,e)}orb(t,e,n,s,r,o=r,a=r,c=0,l=0,h=0){this.part("round",t,e,n,s,r,o,a,c,l,h)}board(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){this.part("block",t,e,n,s,r,o,a,c,l,h)}line(t,e,n,s,r,o,a,c,l=!1){gs.set(r-e,o-n,a-s);const h=gs.length();xo.compose(po.set((r+e)*.5,(o+n)*.5,(a+s)*.5),go.setFromUnitVectors(hu,gs.normalize()),mo.set(c,h||.001,c)),this.draw(l?"cone":"rod",t)}bone(t,e,n,s,r,o=1){gs.subVectors(s,n);const a=gs.length();xo.compose(po.lerpVectors(n,s,.5),go.setFromUnitVectors(hu,gs.normalize()),mo.set(r,a+.015,r*o)),this.draw(t,e)}shadow(t,e,n,s=n){this.part("shade",16777215,t,.009,e,n,1,s)}}const uu=bf.ball.getAttribute("position"),_o=Array.from({length:uu.count},(i,t)=>new P().fromBufferAttribute(uu,t)),fu=new Zu,du=new P;function Jo(i){fu.direction.copy(i);for(let t=0;t<_o.length;t+=3)if(fu.intersectTriangle(_o[t],_o[t+1],_o[t+2],!1,du))return du.length();return 1}const Lr=.1,Qo=i=>i?.34:Lr,yr=.61,J_=2*Math.PI,wf=.735;function Sr(i,t=Lr){const e=Math.max(0,i-wf*t);return Math.sqrt(i*i-e*e)+t*.572}function Q_(i,t,e,n,s=i,r=Lr){const o=i/r,a=(t/(r*yr)+(e===1?.5:0)+.082)%1,c=.57,l=Math.max(0,(a-c)/(1-c)),h=a<c?a/c:1-l*l*(3-2*l)+(1-c)/c*l*(1-l)*(1-2*l),u=Math.sin(l*Math.PI)**2*n,f=Math.min(.28,.51*o),g=Math.asin((Math.min(wf,o*.955)-o)/Math.sqrt(o*o-f*f))+(h-.5)*yr*c/o*n+e*(1-n)*.095,x=Math.sqrt(o*o-f*f);return{x:e*(f+.115*u),y:s/r+x*Math.sin(g),z:-Sr(i,r)/r+x*Math.cos(g)+.145*u,planted:l===0||n===0}}function tv(i,t,e,n,s=Lr){const r=(i/(s*yr)+(t===1?.5:0)+(e?.5:0)+.08)%1,o=.62,a=Math.max(0,(r-o)/(1-o)),c=Math.sin(Math.PI*a)**2*n,l=(r-o/2-a*a*(3-2*a))*yr;return{x:t*((e?.358:.435)+c*.038),y:.019+c*(e?.109:.078),z:(e?.445:.035)+l*n+t*.039*(1-n),planted:a===0||n===0}}const ev=(i,t=Lr)=>J_*i/(t*yr),Ho=[-1,1],ye=new P,Ae=new P,ke=new P,ks=new P,Xn=new P,xs=new P,vo=new P,Hn=new P,nv=new P,iv=new P(0,1,0),Ef=new Je,Fi=3155236,Va=8021075,sv=12204325;function Tf(i,t,e,n,s){xs.subVectors(Ae,ks);const r=Math.max(.001,xs.length());xs.multiplyScalar(1/r);const o=(r*r+i*i-t*t)/(2*r);vo.set(e,n,s),vo.addScaledVector(xs,-vo.dot(xs)).normalize(),ye.copy(ks).addScaledVector(xs,o).addScaledVector(vo,Math.sqrt(Math.max(1e-4,i*i-o*o)))}function rv(i,t,e,n,s,r,o,a,c){const l=Qo(e.racing),h=n/l,u=Q_(n,e.dist,t,o,s,l),f=s/l,d=-Sr(n,l)/l;Hn.set(u.x,u.y-f,u.z-d);const g=Hn.length();Hn.normalize();const x=Jo(nv.copy(Hn).applyAxisAngle(iv,-r).applyQuaternion(Ef));Ae.copy(Hn).multiplyScalar(g+(x-1)*h+.014),Ae.y+=f,Ae.z+=d,ks.set(.157*t,.337+a,-.173),Tf(.344,.451,t,.53,-.46),i.bone("femur",c,ks,ye,.054,.91),i.part("gem",Fi,ye.x,ye.y,ye.z,.039,.042,.04),Xn.lerpVectors(ye,Ae,.79),i.bone("shin",c,ye,Xn,.039,.9),i.bone("femur",Fi,Xn,Ae,.026),ke.lerpVectors(ye,Xn,.42),i.line(Va,ye.x+t*.019,ye.y+.012,ye.z,ke.x+.025*t,ke.y+.017,ke.z,.01,!0),ke.lerpVectors(ye,Xn,.84),i.line(c,ke.x,ke.y,ke.z,ke.x+t*.053,ke.y+.061,ke.z-.057,.022,!0),i.part("leaf",Va,ye.x+.018*t,ye.y+.018,ye.z,.022,.017,.027);const m=-Math.atan2(Hn.y,Hn.z);i.push(Ae.x,Ae.y,Ae.z,Math.atan2(Hn.x,Hn.z),1,m),i.part("gem",Fi,0,0,.005,.042,.073,.027),i.line(c,0,.033,.023,.021*t,.098,-.017,.021,!0),i.line(Va,-.01*t,.031,.018,-.02*t,.079,-.014,.012,!0),i.pop()}function pu(i,t,e,n,s,r,o){const a=tv(n.dist,t,e,s,Qo(n.racing));if(ks.set(.156*t,(e?.19:.246)+r,e?.207:-.016),Ae.set(a.x,a.y,a.z),Tf(e?.224:.221,e?.29:.307,t,.81,e?-.14:-1),i.bone("femur",o,ks,ye,e?.05:.041),i.part("gem",o,ye.x,ye.y,ye.z,.035,.038,.037),Xn.lerpVectors(ye,Ae,e?.86:.76),i.bone("shin",e?o:Fi,ye,Xn,e?.058:.041,.66),i.bone("femur",Fi,Xn,Ae,e?.039:.026),e)for(let c=0;c<3;c++)ke.lerpVectors(ye,Xn,.53+c*.19),i.line(o,ke.x,ke.y,ke.z,ke.x+.094*t,ke.y-.029,ke.z+.037,.026,!0);i.line(Fi,Ae.x,Ae.y,Ae.z,Ae.x+t*.048,Ae.y-.007,Ae.z+(e?.103:.071),e?.023:.018,!0),!a.planted&&!n.recoil&&i.shadow(Ae.x,Ae.z,.064,.079)}function ov(i,t,e,n){i.push(0,.035,.098,0,1,-.073),i.part("neck",8463384,0,0,0,.284,.218,.056),i.part("neck",sv,0,.012,.011,.291,.24,.055),i.part("neck",15296316,0,.029,.05,.286,.229,.013,-.042),i.part("rock",14042151,-.202,.151,-.026,.084,.081,.082,.32,-.41);for(const s of Ho){const r=s===1?.895:.736,o=c=>{const l=t*(5+e*3)-c*5+s*.9,h=(n?.068:.124)*c;return[-.204-(n?.29:.49)*c+s*h+.083*Math.sin(l+.6)*c-.087*Math.sin(c*5),.16+Math.sin(l+.46)*c*.127+(n?.239:.195)*c+.025*Math.sin(c*5),-.016+c*(r+(n?.158:0))+.041*c*Math.cos(l)+s*.059*c]};let a=o(0);for(let c=1;c<=7;c++){const l=c/7,h=o(l),u=h[0]-a[0],f=h[1]-a[1],d=h[2]-a[2],g=Math.hypot(u,f,d);i.box(c===1?9511960:s===1?13056547:14897197,(a[0]+h[0])*.5,(a[1]+h[1])*.5,(a[2]+h[2])*.5,.103-.044*l,.015,g+.024,-Math.asin(f/g),Math.atan2(u,d),s*.38+Math.sin(2*t-4*l)*.38),a=h}}i.pop()}function av(i,t,e,n){i.part("shovel",e,0,0,0,1);for(const s of Ho){i.part("gem",1251098,s*.165,.048,.345,.031,.021,.054,.37,.42*s,-s*.71),i.part("leaf",11639671,s*.18,.062,.345,.008,.005,.024,.37,.42*s,-s*.71);const o=.235+Math.sin(t*4+s)*.022,a=.168+Math.cos(t*3.5+s)*.014;i.line(Fi,s*.169,0,.384,s*.224,.059,.497,.015),i.line(e,s*.224,.059,.497,s*o,a,.664,.012),i.push(s*o,a,.664,s*.33,1,-.59);for(let c=-1;c<=1;c++)i.part("leaf",c===0?n:e,c*.014,0,.023,.015,.016,.053-Math.abs(c)*.009,0,c*.39);i.pop()}}function mu(i,t,e,n,s,r,o){const a=r?.837:t.angle,c=It(Math.min(t.speed,60*Math.hypot(t.x-t.before.x,t.z-t.before.z))/.47,0,1),l=Qo(t.racing),h=ev(t.dist,l),u=t.boost>0||!!t.rush||!!t.recoil,[f,d]=o,g=.008*Math.sin(3.7*e)+.018*Math.cos(h*2)*c-(u?.037:0)-Math.min(1,t.wind/57)*.035;Ef.fromArray(t.rot).invert(),i.push(0,0,0,-a),i.push(0,0,Sr(n,l),0,l),i.shadow(0,.078,.43,.57),i.pop(),i.push(0,r?0:t.lift,Sr(n,l),0,l);for(const x of Ho)rv(i,x,t,n,s,a,c,g,f),pu(i,x,!1,t,c,g,f),pu(i,x,!0,t,c,g,f);i.push(0,.259+g,.006,0,1,.307+.029*Math.sin(h*2)*c,.043*Math.sin(h)*c),i.part("shell",2169111,0,-.06,-.002,.255,.139,.352),i.part("tegmen",d,0,.025,-.158,.288,.215,.253);for(const x of Ho){for(const[m,p,M]of[[.082,.224,-.177],[.166,.194,-.15],[.23,.152,-.146]])i.part("leaf",f,m*x,p,M,.006,.005,.124,-.011,0,-x*.34);i.part("leaf",7957339,.159*x,.202,-.08,.012,.008,.07,-.026,0,-x*.45)}i.part("mantle",d,0,.016,.19,.277,.201,.135),av(i,e,f,d),ov(i,e,c,u),i.pop(),i.pop(),i.pop()}const Gn=3221023,oi=16773840,Mo=16775391,Vo=11418924,ys=15582584,He=[-1,1],nr={charcoal:[3353642,5326916],umber:[5777440,9914418],silver:[3948868,8883335],amber:[7227426,13273921]};function ta(i,t){if(t==="apple")i.part("gem",11154978,0,.123,0,.137,.145,.125,.27,.4),i.line(Gn,0,.196,0,.035,.298,0,.012),i.part("leaf",5791786,-.049,.237,0,.093,.028,.053,0,.3,-.54);else if(t==="carrot"){i.line(14120488,.135,.077,0,-.21,.015,0,.082,!0);for(let e=-1;e<=1;e++)i.part("leaf",e?5465127:7897653,.205,.123,.049*e,.12,.035,.034,0,-e*.52,.39)}else if(t==="pellet"){for(const e of He)i.part("rock",7620396,.077*e,.064,.048,.09,.082,.088,.6,e);i.part("rock",8606262,0,.093,-.062,.104,.102,.096,-.1,.49)}else{const e=t==="pat";i.part("gem",6371103,0,.073,0,e?.309:.195,.113,e?.264:.185,.18,.438),i.part("rock",8999987,0,.143,0,e?.237:.179,.145,e?.217:.172,-.3,.184);for(let n=0;n<3;n++)i.box(ys,.081*Math.sin(n*2),.255,.058*Math.cos(n*2),.019,.018,.115,n*.36,n*1.45)}}function mn(i,t,e,n=0,s=!1,r=!1){const o=Math.sin(e*13)*n;if(t==="hen"||t==="gold"||t==="rooster"){const c=t==="rooster",l=c?11814942:t==="gold"?16165148:oi;for(const h of He){const u=h*o*.093,f=Math.max(0,h*o)*.085;i.line(12879424,h*.078,.034+f,u,h*.071,.199,0,.019),i.line(15316062,h*.078,.024+f,u-.027,h*.08,.022+f,u+.091,.016)}i.push(0,.264+Math.abs(o)*.043,0,0,1,.025*Math.sin(4*e)),i.part("gem",l,0,0,0,.199,.19,.282,-.21);for(const h of He){const u=r?.97+Math.sin(e*22)*.59:0;i.part("rock",c?2701366:t==="gold"?16764484:16115654,h*(.151+u*.084),.023+u*.108,-.049,.085,.131,.197,.28+u*.32,0,-h*u);for(let f=0;f<3;f++)i.part("leaf",c?f%2?1655615:2437174:f%2?Mo:l,h*(.03+f*.024),.16-f*.049,-.289,.054,.077,c?.415:.237,(c?1.05:.71)-.17*f,-h*.18)}i.push(0,.103,.207,0,1,s?.7:Math.sin(e*3)*.047),i.part("cone",c?15768616:Mo,0,.042,.014,.148,.396,.145,.32),i.part("gem",l,0,.201,.069,.099,.121,.111),i.line(15312450,0,.192,.147,0,.183,.266,.045,!0);for(const h of He)i.part("bead",Gn,.073*h,.219,.123,.018);for(let h=0;h<3;h++)i.part("rock",c?15742999:Vo,0,.293,.117-h*.06,c?.066:.042,(c?.126:.064)+h*.009,.044);i.part("rock",Vo,0,.129,.137,.032,.054,.04),i.pop(),i.pop();return}const a=t==="cow";i.push(0,0,0,0,a?1.12:.79);for(const c of He)for(const l of He){const h=l*.308+o*c*l*.087;i.box(a?oi:Gn,c*.173,.19,h,.081,.341,.091,o*c*l*.34),i.box(Gn,c*.173,.05,h,.087,.095,.096)}if(i.push(0,.464+Math.abs(o)*.036,0),a)i.part("soft",oi,0,0,-.037,.657,.528,1.048);else{i.part("shell",16049867,0,0,-.041,.382,.306,.56,-.04),i.part("neck",16773071,0,-.013,.349,.329,.291,.184);for(const c of He)i.part("leaf",3680544,c*.177,.136,.522,.154,.061,.079,0,-c*.11,c*.21)}if(a){for(const c of He)i.part("gem",4010795,.229*c,.138,-.179,.14,.158,.227,0,0,c*.57),i.part("gem",3484966,.306*c,-.026,.151,.058,.152,.149);i.line(Gn,0,.13,-.534,-.099,-.225,-.718,.014),i.part("rock",Gn,-.112,-.243,-.72,.048,.084,.042),i.part("soft",7881512,0,.013,.433,.503,.46,.117),i.part("cone",ys,0,-.231,.51,.097,.166,.085)}else i.part("rock",Mo,0,.045,-.567,.076,.103,.077);i.push(0,.071,.506,Math.sin(e*2)*.12,1,s?.64:.11),i.part("soft",a?4798508:3024931,0,.015,0,.366,.369,.346);for(const c of He)i.part("leaf",Gn,c*.222,.131,-.048,.136,.062,.067,0,.22,-c*.26),a&&i.line(oi,.113*c,.153,0,.244*c,.303,-.055,.061,!0),i.part("bead",a?Mo:13085568,.142*c,.052,.172,.023);if(a){i.part("soft",14391161,0,-.084,.159,.423,.196,.221);for(const c of He)i.part("rock",8930867,.102*c,-.059,.266,.028)}i.pop(),i.pop(),i.pop()}function cv(i){const t=[.337,.343,.325,.286,.233,.157];for(let e=0;e<t.length;e++){const n=t[e],s=.018+e*.095;i.part("hive",11104565,0,s-.014,0,n*.99,.092,n*.99),i.part("hive",[14195010,14919250,15182934,15578721,15842662,16764794][e],0,s+.003,0,n,.082,n),i.part("hive",e<3?15711083:16767111,0,s+.039,0,n*.937,.016,n*.937)}i.part("gem",16107637,0,.535,0,.148,.044,.148),i.push(0,0,0,.2),i.box(7619358,0,.056,.331,.139,.131,.04),i.part("rod",7619358,0,.118,.331,.069,.041,.07,dt/2),i.box(3350806,0,.053,.35,.104,.125,.027),i.part("rod",3350806,0,.112,.351,.053,.027,.054,dt/2),i.box(16237671,0,-.001,.352,.159,.026,.083),i.pop()}const gu=$e(292),yo=Array.from({length:24},(i,t)=>{const e=new P().setFromSphericalCoords(1,Math.acos(1-2*(t+.5)/24),2.39996*t+.27);return{n:e,q:new Je().setFromUnitVectors(new P(0,1,0),e),d:Jo(e),roll:gu()*dt,h:.09+.109*gu()}});function lv(i,t,e){const n=e.forms;if(i.part("ball",e.frenzy?12747312:n.iron?6707280:n.blast?10043938:n.gas?7431727:n.spark?5653581:8673336,0,0,0,t),n.thorns||n.spark||n.magnet||n.iron||n.blast)for(let s=0;s<yo.length;s++){const{n:r,q:o,d:a}=yo[s];i.push(r.x*t*a,r.y*t*a,r.z*t*a,0,Math.min(1,t*3.6),0,0,o),n.thorns&&i.part("cone",s%2?5781283:13876869,0,.081,0,.074,.285+.089*n.thorns,.074),n.spark&&s%3===0&&i.part("leaf",16767857,0,.063,0,.084,.194,.071,.13),n.iron&&s%2===1&&i.part("rock",10064251,0,0,0,.17,.13,.19),n.blast&&s%2===0&&i.part("gem",16747825,0,.021,0,.113,.064,.083),n.magnet&&s%4===1&&i.part("hoop",10561569,0,.046,0,.132,.14,.14),i.pop()}for(let s=0;s<Math.min(yo.length,4+Math.floor(20*t*t));s++){const{n:r,d:o,q:a,roll:c,h:l}=yo[s];i.push(r.x*o*t,r.y*o*t,r.z*o*t,0,.19,0,0,a),i.push(0,0,0,c),s%6===0?(i.part("rock",6175014,0,-.025,.012,.142,.079,.162,.36),i.part("rock",s%12===0?10061685:11508359,0,.022,0,.121,.103,.135,.37,0,.29)):s%5===2?i.part("rock",7488811,0,-.038,0,.157,.083,.088,.36):(i.part("straw",5847846,.007,.006,-.005,.027,.014,l),i.part("straw",s%2?15909497:14131286,0,.019,0,.023,.013,l),s%4===1&&i.part("straw",13208903,.037,.009,.067,.009,.011,.066,0,.148)),i.pop(),i.pop()}}function Af(i,t,e,n,s){const r=e[0],o=e[1],a=hv(r,o),l=.219+(.012*Math.sin(t*4)+.018*s*Math.cos(2*n));i.shadow(0,.03,.341,.54);for(const h of He)for(let u=-1;u<=1;u++){const f=(u?1:-1)*h,d=Math.sin(n)*f*s,g=Math.max(0,Math.cos(n)*f)*s,x=u*.236+.02,m=x+.123*d+.14*u,p=x+.068*d+.063*u;i.line(r,.135*h,l-.023,x,.284*h,.162+g*.047,p,.027),i.line(2497559,.284*h,.162+g*.047,p,.347*h,.037+g*.109,m,.021),i.line(r,.347*h,.037+g*.109,m,.397*h,.01+g*.1,m+u*.041,.017,!0)}i.push(0,l,.029,0,1,-.056,.022*Math.sin(n)*s),i.part("shell",o,0,.031,.133,.232,.186,.317),i.part("shell",r,0,-.04,.103,.226,.149,.305),i.box(2169111,0,.214,.079,.012,.01,.281),i.box(2169111,0,.195,.298,.012,.009,.174,.223),i.box(2169111,0,.15,.406,.012,.01,.117,.7),i.part("neck",a,0,.018,-.175,.233,.195,.119),i.part("neck",r,0,-.024,-.318,.184,.144,.098),i.part("horn",r,0,-.055,-.571,.193,.258,.263),i.part("horn",o,0,.109,-.419,.151,.114,.189,0,0,dt),i.part("cone",r,0,.016,-.559,.043,.146,.041,-.312),i.pop()}function hv(i,t){return(i&16711422)+(t&16711422)>>1}function Go(i,t,e,n=!1){if(t==="box"){i.box(10049844,0,.225,0,.74,.45,.57);for(const o of He)i.box(15184736,.239*o,.25,0,.066,.52,.596);i.box(5324852,0,.216,.305,.15,.171,.044),i.part("gem",ys,0,.225,.34,.047);return}if(t==="hen"){i.push(0,0,0,1.3),mn(i,"hen",e,0,!1,n),i.pop();return}if(t==="barrel"||t==="bombEgg"){i.part("rod",10831145,0,.277,0,.282,.545,.28);for(let o=0;o<7;o++)i.push(0,0,0,o*2*dt/7),i.box(8533022,.004,.276,.255,.021,.461,.022),i.box(13920057,.021,.211,.255,.009,.18,.019),i.pop();for(const o of[.046,.286,.528])i.part("rod",5324852,0,o,0,.304,.055,.304);i.part("rod",13593410,0,.565,0,.234,.018,.231),i.part("rod",5324852,.103,.579,-.079,.058,.024,.058),t==="bombEgg"&&(i.push(0,.395,0,.75,.87),mn(i,"hen",e,.2,!1,n),i.pop())}if((t==="hive"||t==="venom")&&(i.push(0,.043,0,0,1,.025*Math.sin(e*5)),cv(i),i.pop()),t==="mushroom"||t==="venom"){t==="mushroom"&&i.part("rod",oi,0,.205,0,.133,.412,.13);const o=t==="mushroom"?.366:.527;i.part("hive",15715986,0,o-.069,0,.317,.093,.325),i.part("gem",10959143,0,o,0,.388,.234,.37);for(let a=0;a<5;a++)i.part("bead",oi,.199*Math.cos(a*1.257),o+.179,.187*Math.sin(a*1.257),.047,.03,.046)}if(t==="cactus"){i.part("soft",6385732,0,.385,0,.24,.79,.25);for(const a of He){i.part("soft",6385732,a*.178,.295+.082*a,0,.292,.171,.171),i.part("soft",6385732,a*.291,.397+.082*a,0,.155,.339,.157);for(let c=0;c<3;c++)i.line(ys,a*.105,.23+c*.198,.075,a*.186,.29+c*.198,.149,.027,!0)}i.part("gem",Vo,0,.799,0,.109,.085,.096)}if(t==="wheel"||t==="spike"){i.push(0,.343,0,0,1,0,e*1.81),i.part("hoop",9589556,0,0,0,.371,.371,.7),i.part("hoop",5324852,0,0,0,.405,.405,.46);for(let o=0;o<4;o++)i.box(9589556,0,0,0,.036,.65,.052,0,0,o*dt/4);if(i.part("rod",ys,0,0,0,.081,.169,.081,dt/2),i.part("rod",5324852,0,0,.086,.047,.043,.047,dt/2),t==="spike")for(let o=0;o<10;o++){const a=Math.sin(o*.628),c=Math.cos(o*.628);i.line(4538933,.382*a,.382*c,0,.574*a,.574*c,0,.066,!0)}i.pop()}if(t==="rod"||t==="storm"){i.part("rod",5324852,0,.39,0,.056,.78,.056);for(const o of[.28,.37,.46])i.part("rod",ys,0,o,0,.127,.043,.127);i.part("cone",Gn,0,.876,0,.098,.394,.103);for(const o of He)i.line(5394248,0,.589,0,.186*o,.857,0,.024);i.part("gem",oi,0,1.048,0,.051)}if(t==="mill"||t==="storm"){i.box(9589556,0,.289,.077,.097,.571,.091),i.push(0,.551,.166,0,1,0,e*2.67);for(let o=0;o<4;o++)i.push(0,0,0,0,1,0,o*dt/2),i.box(5324852,0,.22,0,.026,.46,.031),i.box(t==="mill"?oi:8688024,.074,.307,0,.129,.273,.021,.19),i.box(t==="mill"?12275761:15450990,.075,.404,.044,.135,.049,.026,.19),i.pop();i.part("gem",Vo,0,0,.04,.083),i.pop()}}const Js=new Je,bi=new P,Yc=new P(0,1,0),Ss=new Je,Ga=new P,uv=new Je,ir=new P,qc=new Je;function $n(i){return i==="rooster"?.54:i==="sheep"?.62:i==="cow"?.65:i==="hen"||i==="gold"||i==="bombEgg"?.32:i==="hive"||i==="venom"?.46:.48}function Rf(i){const t=It((.06-i)/.83,0,1);return t*t*(3-2*t)}function fv(i,t,e,n,s,r,o){const a=n.y;if(a<-.91)return;const c=It(1-o/10,0,1),l=s*Jo(ir.copy(n).applyQuaternion(qc))-.032+c*.116,h=$n(t),u=Rf(a),d=It((t==="hen"||t==="bombEgg"?.12:t==="hive"||t==="venom"?.29:.55)+Math.max(0,-a)*1.53,0,1);Ss.setFromUnitVectors(Yc,n),i.push(n.x*l,r+n.y*l,n.z*l,0,h,0,0,Ss),a>0&&i.shadow(0,0,.39,.35),i.pop(),Ss.slerp(uv,1-d);const g=Math.max(.01,l-u*.55);i.push(n.x*g,r+n.y*l-u*.82,n.z*g,0,h,0,0,Ss);const x=t==="hive"||t==="venom"?-.53:t==="hen"?-.313:t==="bombEgg"?-.21:0;i.push(0,0,0,0,1,x*It(.8+a,0,1)),Go(i,t,e,o<39),i.pop(),i.pop()}function dv(i,t,e,n,s,r=!1,o=[]){const a=t.r;if(i.push(t.x,0,t.z),!r&&t.broken){mu(i,t,e,.35,.12,!1,nr[s]??nr.charcoal),i.pop();return}const c=r?0:t.lift,l=a*(1-c*.16);i.shadow(0,0,l*1.25,l*1.19),Js.fromArray(t.rot),qc.copy(Js).invert();const h=a*(1-.046*Math.sin(t.hit*.22))+c;i.push(0,h,0,0,1,0,0,Js),lv(i,a,t);for(const u of t.attached){bi.fromArray(u.local);const f=Ga.copy(bi).applyQuaternion(Js).y;if(f<-.91||!u.animal&&a<.16||u.animal&&2*a<(u.kind==="cow"?1.1:.68))continue;const d=u.animal?.37:.19,g=n-u.tick,x=a*Jo(bi)-d*.37+.108*It(1-g/10,0,1),m=Rf(f)*(u.animal?.78:.41),p=Math.max(.01,x-m);ir.copy(Yc).applyQuaternion(qc).multiplyScalar(-m*1.75).addScaledVector(bi,p),Ss.setFromUnitVectors(Yc,bi),i.push(ir.x,ir.y,ir.z,0,u.animal?$n(u.kind):.56,0,0,Ss),u.animal?mn(i,u.kind,e,1,!1,g<Z(.65)):ta(i,u.kind),i.pop()}i.pop();for(const u of o){if(!u)continue;bi.fromArray(u.local).normalize(),Ga.copy(bi).applyQuaternion(Js);const f=n-u.since;fv(i,u.kind,e,Ga,a,h,f)}mu(i,t,e,a,h-c,r,nr[s]??nr.charcoal),i.pop()}function Cf(i,t){for(let e=-1;e<=1;e++){i.part("rock",e===1?6304801:4269593,0,.079,e*.106,e===1?.057:.047,.047,e===1?.085:.058);for(const n of He){const s=e*.041;i.line(2628627,0,.067,s,.088*n,.09,s+e*.029,.009),i.line(2628627,.088*n,.09,s+e*.029,.122*n,.006,s+e*.071+.022*Math.sin(t*17+e*3)*n,.008),e<0&&i.line(2628627,.026*n,.104,-.133,.062*n,.17,-.205,.006)}}}function Al(i,t){i.part("shell",Gn,0,0,0,.056,.056,.104);for(const e of He)i.part("rod",15316029,0,0,e*.035,.058,.026,.058,dt/2),i.part("leaf",16773827,e*.082,.104+.036*Math.cos(t*38),.084,.168,.027,.071,-.31,-.53*e,e*(.662+.41*Math.cos(t*38)));i.part("gem",2826265,0,0,-.085,.053)}const Rl=15386484,gn=7360823,Ie=4731428,Pf=10253902,sr=16180931,Is=11030844,Zn=[-1,1],pv=(()=>{const i=$e(88219),t=[];for(let e=0;e<435;e++){const n=(i()-.5)*11,s=.75+i()*14;if(Math.hypot(n,s-10)<.24||t.some(o=>Math.hypot(n-o.x,s-o.z)<.25))continue;const r=i()<.41;t.push({x:n,z:s,size:(.008+.021*i()**2)*(r?1.17:1),yaw:i()*2*dt,soil:r,chips:Math.floor(1+4.8*i()**2)})}return t})();function mv(i,t){for(const{x:e,z:n,size:s,yaw:r,soil:o,chips:a}of pv){if(!t(e,n,.18))continue;i.push(e,0,n,r,s);const c=o?10909772:9471346;i.part("rock",c,0,.18,0,1.08,o?.42:.73,.86,.12,r);for(let l=1;l<a;l++){const h=l*2.4+r,u=1.2+.62*l,f=.27+.28*Math.sin(4*h)**2;i.part("rock",o?l%2?9462847:11831891:l%2?12363911:8614746,Math.cos(h)*u,.2*f,Math.sin(h)*u,f,.56*f,.83*f,.22,h)}i.pop()}}const gv=Sf(!0);function xu(i){const t=i?180:144,e=$e(566),n=new qi(t,i?t:192,i?18:36,i?18:48),s=n.attributes.position;for(let l=0;l<s.count;l++){const h=l%37%6+Math.floor(l/37)%8*6;s.setX(l,s.getX(l)+(i?(e()-.5)*3:Math.sin(41*h)*1.28)),s.setY(l,s.getY(l)+(i?(e()-.5)*3:Math.cos(17*h)*1.28))}const r=n.toNonIndexed(),o=[];for(let l=0;l<r.attributes.position.count;l+=3){const h=.966+(i?e():.5+.5*Math.sin(l%36*31+Math.floor(l/216)%8*13))*.074;for(let u=0;u<3;u++)o.push(h,h,h)}r.setAttribute("color",new $t(o,3));const a=new mf({color:11184494,vertexColors:!0,map:gv});a.onBeforeCompile=l=>{l.vertexShader=`varying vec2 field;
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
          vec2 grid=(where+0.5*vec2(sin(where.y*.74),sin(where.x*.85)))/vec2(${tc}.0,${ec}.0);
          vec2 tile=floor(grid);
          vec2 f=smoothstep(vec2(.39),vec2(.61),fract(grid));
          diffuseColor.rgb*=mix(mix(landTint(tile),landTint(tile+vec2(1.,0.)),f.x),
            mix(landTint(tile+vec2(0.,1.)),landTint(tile+vec2(1.)),f.x),f.y);
          `}
    `)},a.customProgramCacheKey=()=>i?"lane":"meadow";const c=new je(r,a);return c.rotation.x=-dt/2,c.position.z=i?-50:0,c.receiveShadow=!0,c}function Ci(i,t,e=.59){const n=Math.max(1,Math.round(t/e));for(let s=0;s<=n;s++){const r=-t/2+t*s/n;i.box(gn,r,.164,0,.052,.349,.056,0,0,Math.sin(s*3.43)*.044)}for(const s of[.119,.242])i.box(s>.2?gn:Ie,0,s,-.026,t+.092,.047,.036)}function jc(i,t=!1){i.box(15587509,0,.293,0,1.24,.586,.883);for(const n of Zn){if(!t){i.push(n*.363,.808,0,0,1,0,-.566*n);for(let s=0;s<7;s++){const r=(s-3)*.157;i.box([10767416,11754306,10767928,11293244,10899768,10570809,11359808][s],0,0,r,.895,.05,.158),i.box(9519407,.052*n,.026,r-.077,.777,.004,.007),i.part("leaf",12940369,n*(s%3-.9)*.18,.025,r+.046,.172,.003,.004,0,.019)}i.box(7550497,n*.449,-.01,0,.027,.077,1.133),i.pop(),i.box(7682342,n*.37,.767,0,.89,.038,1.105,0,0,-.566*n);for(let s=0;s<8;s++)i.box(15587509,0,.585+s*.051,n*.416,1.244-s*.154,.055,.062)}i.box(Ie,n*.601,.303,.441,.048,.606,.051),t||i.box(Ie,n*.302,.771,.465,.786,.056,.049,0,0,-n*.565),i.box(Ie,0,.578,.463,1.31,.043,.054),t||i.box(Ie,0,.756,.465,.048,.36,.042),i.box(Ie,n*.618,.573,0,.048,.055,.931),i.box(Ie,n*.618,.29,-.426,.046,.58,.042);for(const s of[-.216,.198])i.box(Ie,n*.625,.346,s,.024,.158,.126)}i.box(12428150,0,.036,0,1.306,.071,.936),t||i.box(11819580,0,1.057,0,.064,.044,1.13),i.box(Ie,-.172,.214,.452,.257,.447,.037),i.box(gn,-.172,.207,.473,.205,.406,.035),i.box(13152393,-.172,.019,.538,.29,.04,.113),t||i.box(5913385,.23,1.168,-.228,.183,.038,.184),i.box(Ie,.325,.343,.454,.137,.162,.034),t||i.box(16771778,.239,.981,-.228,.159,.393,.15),t||i.box(5389867,.239,1.18,-.228,.119,.012,.116)}function Lf(i){i.box(9531462,0,.037,0,1.689,.079,1.114);for(let t=0;t<11;t++){const e=(t-5)*.151,n=.187+.045*Math.sin(6.87*t);i.box(t%2?13210956:13804891,e,n*.5,0,.116,n,1.105);for(let s=0;s<5;s++){const r=(s-2)*.213,o=[15186264,15911541,16636037,15252586][(3*t+s)%4],a=Math.cos(3.41*t+s)*.021;i.box(o,e,n+a,r,.133,.066,.221,.027,0,.073),i.part("straw",16768906,e-.034,n+.034+a,r-.014,.018,.012,.114,.069,.098),i.part("leaf",16768140,e+.035,n+.049+a,r+.013,.023,.017,.121,.14,-.08)}for(const s of[-1,1])for(let r=0;r<3;r++){const o=n+.045+.036*Math.sin(t+r*4);i.box(r%2?14396768:15780216,e+.036*(r-1),o*.55,s*.544,.021,o,.034,s*.084)}}}function Uf(i){i.part("rod",Ie,0,.23,0,.067,.476,.07),i.part("pine",5526574,0,1.052,0,.324,.32,.864,dt/2,.274,.025),i.shadow(0,0,.31)}function Df(i){for(let t=-1;t<=1;t++)i.box(t===0?6505516:gn,t*.164,.201,0,.159,.068,.774);for(const t of Zn){for(let e=0;e<3;e++)i.box([7489838,9396801,10055238][e],t*(.246+.016*e),.246+e*.091,0,.044,.083,.793,0,0,-.144*t);i.box(12488802,t*.284,.464,0,.051,.014,.817),i.box(Pf,0,.329,t*.367,.545,.26,.052),i.box(Ie,t*.163,.139,.714,.038,.054,.85,.193),i.part("hoop",Ie,.327*t,.228,0,.225,.225,.29,0,dt/2);for(let e=0;e<4;e++)i.box(gn,.327*t,.228,0,.041,.394,.026,e*dt/4)}i.part("rod",Ie,0,.228,0,.048,.786,.048,0,0,dt/2)}function kf(i){for(let t=0;t<3;t++){i.push(t===2?0:t?.486:-.486,t===2?.64:0,0,t*.021),i.part("soft",Rl,0,.335,0,.95,.677,.814);for(const e of Zn)i.box(9920307,e*.257,.337,0,.054,.692,.829);i.pop()}}function Zc(i,t,e,n,s){const{kind:r,x:o,z:a,size:c,yaw:l}=t;if(s?.mode==="farm"&&(r==="hay"||r==="fence")&&s.horde.list.some(f=>f.elite&&(xt(f,t)<f.r+c*.91||f.mode==="tell"&&(f.attack==="rush"?qn(f.start,f.end,t,f.r+c*.85)<=1:xt(f,t)<=f.reach+c*.9)))){i.box(r==="hay"?Rl:gn,o,.006,a,c*(r==="hay"?1.65:1),.009,r==="hay"?c:.075,0,l);return}if(r==="fence"){i.push(o,0,a,l),Ci(i,c,.79),i.pop();return}const h=a>=n&&a-n<c*1.45&&Math.abs(e-o)<c*.89,u=r==="tree"&&h?It(Math.max(Math.abs(e-o)/(c*.55),(a-n)/(c*2.12)),.78,1):1;i.push(o,0,a,l,c*u),r==="sprig"&&(i.part("rock",9724990,0,.018,0,.074,.044,.062,.19),i.part("rock",11567700,-.065,.007,.046,.038,.029,.032),i.part("rock",7819832,.072,.009,.031,.024,.021,.025)),r==="tractor"&&zf(i,0),r==="windmill"&&Mv(i,s?s.tick/60:0),r==="bale"&&kf(i),r==="keg"&&vv(i),r==="barn"&&jc(i,h),r==="sheep"&&mn(i,"sheep",o+a),r==="tree"&&Uf(i),r==="crate"&&Df(i),r==="hay"&&Lf(i),r==="post"&&i.box(gn,0,.127,0,.076,.267,.075),r==="rock"&&i.part("rock",11048573,0,.025,0,.208,.174,.177,.55),i.pop()}function xv(i,t,e,n,s,r,o,a=!1){const c=Math.min(e/9,n/9.5),l=It((e/n-.49)/.62,0,1),h=(f,d)=>f+(d-f)*l;function u(f,d,g=0,x=1){i.push((f-.5)*e,0,r+(d-.5)*n/Math.sin(s)-o/Math.tan(s),g,c*x)}u(h(.162,.162),h(.184,.294),-1.045,h(.925,1.05)),jc(i),i.push(.897,0,-.76,.036,.534),jc(i),i.pop(),i.push(1.567,0,-1.483,1.24),Ci(i,1.64),i.pop(),i.push(-.41,0,1.257,-1.25),Ci(i,.876),i.pop(),i.push(.12,0,1.593,.33),Ci(i,1.124),i.pop(),i.push(.378,0,-1.662),i.box(gn,0,.433,0,.046,.94,.041),i.box(gn,0,.784,0,.471,.049,.044);for(const f of Zn)i.box(Ie,f*.157,.823,0,.026,.081,.034);i.pop(),i.pop(),u(.197,h(.235,.362),.59,.706),Lf(i),i.pop();for(const[f,d,g]of[[.092,.267,.81],[.14,.308,.81],[.215,.317,1.05],[.3,.301,.87],[.366,.27,1.02],[.277,.284,1.04],[.307,.253,.96]])u(f+.012*Math.sin(t*.31+g*17),h(d,d*1.18+.038),2.04+.18*Math.sin(f*34+t*.43),g*.26),mn(i,"sheep",t+f*6,.18),i.pop();for(const[f,d,g]of[[.79,.192,.54],[.835,.174,.865],[.909,.159,1.12],[.962,.152,.702],[.063,.867,.91],[.123,.849,1.11],[.196,.825,.79],[.166,.886,.602],[.019,.827,.743]])u(f,d+(d<.5?h(.011,.099):0),f*19,g),Uf(i),i.pop();for(const[f,d,g]of[[.044,.245,.67],[.935,.203,1.33],[.882,.196,.65],[.263,.841,1.17],[.211,.852,.48],[.856,.709,.739],[.797,.76,.38],[.124,.724,.44],[.679,.841,.39]])u(f,d+(d<.5?h(.005,.082):0),f*13,g),i.part("rock",10654076,0,.032,0,.321,.264,.231,.36,.19),i.pop();if(u(.867,.832,-1.03,.55),Df(i),i.pop(),u(.754,.78,.732),Ci(i,1.78),i.pop(),u(.914,.749,.249),Ci(i,1.69),i.pop(),u(h(.676,.666),.808,.629),Ci(i,1.06),i.pop(),!a){u(.724+.009*Math.sin(t*.36),h(.358,.377),2.114,.82),Af(i,t,[5780258,9260082],t*4,.207),i.pop();for(let f=0;f<5;f++){const d=f*2.399+t*.83;u(.902+.043*Math.sin(d),h(.318,.393)+.038*Math.cos(d),1.03+.54*Math.cos(d),.93),i.push(0,.224+.054*Math.cos(5*t+f),0),Al(i,t+f),i.pop(),i.pop()}for(const[f,d,g,x]of[[.194,.439,-1.02,6],[.117,.511,-1.32,4],[.844,.47,1.19,7]])for(let m=0;m<x;m++){const p=m*2.4+f*8;u(f+.052*(m%3-1)+.009*Math.sin(t*.6+p)+(m>=3?.025:0),d+h(0,.058)+.038*(Math.floor(m/3)-.5)+.009*Math.cos(t*.6+p),g+.247*Math.sin(p+t*.42),.285/c),Cf(i,t+m),i.pop()}for(const[f,d]of[[.288,.454],[.311,.401],[.347,.427],[.258,.395],[.339,.762],[.413,.722],[.448,.695],[.375,.74],[.405,.397],[.631,.465]])u(f,d+(d<.46?h(0,.044):0),d*13),i.part("rock",8607284,0,.057,0,.094,.091,.079),i.pop()}}function _v(i,t,e){for(let n=0;n<=oe.lengthM;n+=10)if(!(Math.abs(t.s-n)>36))for(const s of Zn){const r=s*(oe.halfWidthM+.08),o=n%50===0?2.7:1.65;i.part("rod",gn,r,o/2,-n,.055,o,.055),i.part("gem",sr,r,o,-n,.105);for(let a=0;a<4;a++){const c=.075*Math.sin(e*5+a-n);i.box(n%20===0?Is:sr,r+s*(.148+a*.275),o-.43+c,-n+.058*a,.32,.64-.134*a,.069,0,-.15*s)}}for(const[n,s]of oe.gates.entries())if(!(Math.abs(t.s-s.s)>39)){i.push(s.blockX,0,-s.s,0,1.49),i.shadow(0,0,1.7,.95),kf(i),i.box(Is,0,.57,.47,1.75,.23,.071);for(let r=-3;r<=3;r++)i.box(sr,r*.24,.57,.516,.09,.265,.07,0,0,-.44);if(i.pop(),n>=t.gate&&!t.bonus.has(n)){i.push(s.bonusX,0,-s.s),i.shadow(0,0,.85);for(const r of Zn)i.box(16770722,r*.384,.019,1.376,.93,.022,.154,0,-r*.556);for(let r=0;r<6;r++)i.part("leaf",14061095,0,.606+.063*Math.sin(e*6),0,.69,.472,.48,0,e+r,r);for(let r=0;r<6;r++)i.part("gem",16773498,.59*Math.cos(r+e),.58+Math.sin(4*e+r)*.6,.6*Math.sin(r+e),.098);i.pop()}}if(i.push(t.player.x*.83,.04*Math.sin(18*e),-t.tractor),If(i,-t.tractor),i.pop(),oe.lengthM-t.s<39){i.push(0,0,-100);for(let n=-14;n<=14;n++)for(let s=0;s<2;s++)i.box((n+s)%2?3482417:sr,n*.48,.015,s*.48,.48,.03,.48);for(let n=0;n<=10;n++){const s=n*dt/10;i.part("gem",n%2?8999990:10643520,6*Math.cos(s),4*Math.sin(s),-4,2.2,2,2,0,n)}i.orb(3613492,0,.12,-4.29,6,4,.98),i.part("soft",6585478,0,.11,-.75,6.8,t.phase==="result"?.14:.32,2.19),i.pop()}}function If(i,t){i.shadow(0,1.8,2.5,3.31),i.part("soft",Is,0,1.1,1.66,2.12,1.56,3.07),i.box(3024675,0,.99,.096,1.49,.837,.146);for(let e=-3;e<=3;e++)i.box(11184029,e*.181,1.04,0,.08,.72,.09);for(const e of Zn){i.orb(16772979,.816*e,1.55,.166,.219);for(const n of Zn){const s=n===1?.96:.68;i.push(e*1.23,s,1.93+n*.978,0,s,t/s),i.part("rod",3353378,0,0,0,1,.599,1,0,0,dt/2),i.part("rod",Rl,e*.315,0,0,.57,.117,.57,0,0,dt/2);for(let r=0;r<10;r++)i.box(3156773,0,0,0,.701,2.07,.166,r*dt/10);i.pop()}}i.box(6644043,0,2.36,2.62,1.988,1.34,1.47),i.part("soft",Is,0,3.1,2.61,2.34,.248,1.9);for(const e of Zn)i.box(Ie,e*.937,2.52,1.915,.089,1.24,.114),i.box(15521154,e*.811,2.94,1.651,.316,.138,.196);i.box(6894890,0,3.239,2.54,1.57,.04,.805),i.part("rod",16756036,.77,3.29,2.852,.144,.27,.144),i.part("rod",3158325,.68,2.24,1,.128,1.443,.128)}function zf(i,t){i.push(0,0,-1.72),If(i,t),i.pop()}function vv(i){i.part("hive",10565663,0,.31,0,.29,.59,.29);for(const t of[.065,.485,.574])i.part("rod",Ie,0,t,0,.286,.046,.286);i.part("rod",15783828,0,.279,0,.285,.089,.285),i.part("rod",4732715,0,.615,0,.242,.028,.242),i.line(gn,0,.613,0,.115,.787,.03,.024),i.part("glint",16771484,.11,.794,.03,.112,.112,1,-1)}function Mv(i,t){i.part("hive",14204298,0,.616,0,.38,1.23,.38),i.part("cone",Is,0,1.446,0,.474,.43,.474),i.box(Ie,0,.17,.355,.175,.34,.06),i.push(0,1.12,.437,0,1,0,t*.7);for(let e=0;e<4;e++){i.push(0,0,0,0,1,0,dt*e/2),i.box(gn,0,.46,0,.049,.92,.052),i.box(sr,.096,.58,0,.132,.61,.03);for(let n=0;n<3;n++)i.box(Pf,.094,.346+n*.224,.016,.18,.021,.022);i.pop()}i.part("gem",Is,0,0,.038,.103),i.pop()}const Kn=16770986,br=16759616,Cl=14628889,yv=8727319,ui=i=>It(i,0,1);function Sv(i,t,e){for(let n=-2;n<=2;n++)i.part("leaf",n%2?5057569:7159845,n*.116,.04,-.83,.17,.09,.58,.04,-n*.18),i.part("leaf",Kn,n*.153,.045,-1.12,.136,.071,.21,.04,-n*.18);i.orb(6501667,0,0,0,.39,.37,.89,-.1),i.orb(13933141,0,-.13,.36,.33,.28,.56,-.15);for(const n of[-1,1]){i.push(n*.25,.14,.17,0,1,0,n*t),i.part("leaf",8472101,n*.7,0,.08,1.02,.18,.63,0,n*.07);for(let r=0;r<7;r++){const o=r/6,a=.36+o*1.12;i.part("leaf",r%2?3746082:4796970,n*a,0,-.31+o*.45,.196,.09,.77+.22*o,.05,-n*(.19+.91*o)),i.part("leaf",r%2?11099693:9589549,n*a,.073,o*.53,.18,.094,.57,.05,-n*(.21+.87*o)),i.part("leaf",r%2?16766338:15183952,n*(a-.035),.136,.11+o*.53,.1,.05,.25,.05,-n*(.21+.87*o))}i.pop();const s=e?.52:.29;i.line(14716966,n*.17,-.15,.12,n*.32,-.45,s,.074);for(let r=-1;r<=1;r++)i.line(3744801,n*.32,-.44,s,n*.32+r*.14,-.66,s+.17,.051,!0)}i.orb(16047254,0,.15,.66,.34,.32,.39),i.orb(10311981,0,.26,.58,.316,.252,.32),i.part("gem",br,0,.06,1,.131,.14,.236,.24),i.line(4401178,0,.05,1.15,0,-.096,1.19,.075,!0);for(const n of[-1,1])i.orb(3153949,n*.224,.18,.893,.08,.07,.095),i.part("leaf",16237163,n*.2,.25,.89,.073,.049,.188,0,-n*.78)}function bv(i,t,e){const n=t.tick,s=t.player,r=n<e.lock,o=!!e.held,a=ui((n-e.lock)/(e.at-e.lock)),c=e.resolved===void 0?0:ui((n-e.resolved)/25),l=r?.4+.5*ui((n-e.began)/(e.lock-e.began)):1,h=o||e.resolved!==void 0&&e.resolved>e.at,u=h?s.x:e.x,f=h?s.z:e.z;if(!o&&e.resolved===void 0){i.push(u,0,f);const p=r?br:Cl,M=e.radius;i.part("danger",p,0,.065,0,M,1,M),i.part("gleam",Kn,0,.07,0,M,1,M),i.part("gleam",p,0,.08,0,M*(1.5-.49*a),1,M*(1.5-.49*a));for(let y=0;y<4;y++){i.push(0,0,0,y*dt/2+dt/4);const _=M+.25+.13*Math.cos(n*.25);for(const A of[-1,1])i.box(Kn,.13*A,.083,_,.082,.045,.41,0,A*.78);i.pop()}i.pop()}const d=o?0:(1-a)*3.9-c*4.6,g=.29,x=s.r*2+s.lift+.35*g,m=o?x:(e.dodged&&!h?.78:x)+(1-a*a)*3.25+c*3.3;i.push(u+d*.75,0,f-d*.66,-.85),i.shadow(0,0,l*2.8*g,l*.93*g),i.push(0,m,0,0,g,o?.05:.27*(1-c)-c*.55),Sv(i,o?.43+Math.sin(n*.37)*.51:Math.sin(n*.17)*.21+.12,o),i.pop(),i.pop()}function wv(i,t){i.push(0,t,0),i.orb(4796714,0,0,0,.87,.99,.72),i.orb(6636859,0,.42,.15,.76,.64,.73),i.orb(12745554,0,.32,.64,.49,.34,.52,-.1),i.part("gem",13662826,0,.5,1.07,.23,.16,.17);for(const e of[-1,1]){i.orb(2366233,e*.385,.61,.74,.081,.085,.089),i.orb(Kn,e*.376,.644,.796,.026),i.orb(7881266,e*.82,.34,.12,.33,.46,.36,0,0,-e*.55),i.orb(12745816,e*1.02,.62,.29,.38,.31,.31);for(let n=-1;n<=1;n++)i.line(Kn,e*(1.02+n*.17),.68,.36,e*(1.1+n*.26),1.04-Math.abs(n)*.11,.65,.115,!0);for(let n=-1;n<=1;n++)i.line(3548447,e*.25,.39,.97,e*.81,.46+n*.093,.99,.017,!0)}i.pop()}function Ev(i,t,e){const n=ui((t.tick-e.began)/(e.at-e.began)),s=ui((t.tick-e.at)/25),r=Math.sin(dt*ui((n-.75)*1.75+.59*s)),o=e.radius;if(i.push(e.x,0,e.z,e.yaw),n<1){i.part("path",Cl,0,.06,0,o,1,_s*2);for(const a of[-1,1]){i.box(br,o*a,.075,0,.067,.034,_s*2),i.box(16773037,o*a,.098,0,.085,.038,n*_s*2);for(const c of[-3.4,0,3.4]){const l=a*(o+.31+.22*Math.sin(t.tick*.19));for(const h of[-1,1])i.box(Kn,l,.08,c+h*.22,.65,.04,.115,0,a*h*.71)}}}for(let a=0;a<24;a++){const c=a*1.84,l=(a/24-.5)*_s*2,h=Math.cos(c)*.29,u=Math.max(0,Math.sin(dt*s))*(.45+.76*(a%3));i.box(5647388,h,.067,l,.22+.21*n,.04,.83,0,-Math.sin(c)*.68);for(const f of[-1,1]){const d=(.09+.24*n)*(1-s);i.part("rock",a%2?10051643:7950386,h+f*(.42+s*(.8+a%3)),.04+u,l,d,d*.91,d*1.2,c+s*6,a),n===1&&i.part("cone",a%3?12087356:15044940,f*(o*.55+h),u*.33,l,.41,(1-s)*1.7,.38,f*.25,0,-f*.42)}}i.push(0,0,_s*(n-1)*.82+1.65,e.yaw>0?.38:-.38,.42),i.shadow(0,0,1.73,1.33),n>.75&&wv(i,-1.25+r*1.97),i.pop(),i.pop()}function Tv(i,t,e){const n=t.tick,s=ui((n-e.began)/(e.at-e.began)),r=ku(e,n),o=ui((n-e.at)/As);if(i.push(e.x,0,e.z),i.part("gleam",br,0,.08,0,e.radius,1,e.radius),s<1){const a=1.25+(1-s)*2.15;i.part("danger",yv,0,.055,0,a,1,a),i.part("gleam",Kn,0,.08,0,a,1,a);for(let c=0;c<12;c++)i.push(0,0,0,c*dt/6),i.box(16496965,0,.09,2.6+s,.063,.038,1.8+s*2),i.pop()}else if(r>0&&n<=e.at+As){i.part("gleam",Cl,0,.072,0,r+.22,1,r+.22),i.part("gleam",Kn,0,.103,0,r,1,r);for(let a=0;a<36;a++)i.push(0,0,0,a*dt/18),i.part("rock",a%2?9391148:11821623,0,.08,r-.16,.19+.51*o,.28+.1*Math.sin(a*1.63),.27,0,a*.21),i.part("leaf",a%3?br:Kn,0,.23,r+.06,.12,.61,.14,.76),i.pop()}i.pop()}function Av(i,t){const e=t.hunts.current;e&&(e.kind==="hawk"?bv(i,t,e):e.kind==="mole"?Ev(i,t,e):Tv(i,t,e))}const Wo=16763494,Xo=16773315,Nf=13714211,fi=[-1,1],Kc=i=>Math.atan2(i.x,i.z);function Rv(i,t,e,n,s){const r=t.herdAt(e),o=ki-r,a=e>=t.at;i.push(t.target.x,0,t.target.z,Kc(t.axis)),i.part("path",6803067,t.gap,.063,0,.89,1,ki*2);for(const c of fi){i.box(13238169,t.gap+c*.83,.077,0,.081,.028,ki*2);for(let l=-3;l<=3;l++)i.box(15138749,t.gap+c*.22,.08,l*1.84+n*1.48%1.84,.61,.041,.115,0,c*.7)}for(const c of t.lanes){if(o>0&&(i.part("path",a?12269084:12404262,c,.055,r+o*.5,t.radius*.92,1,o),!a)){i.box(Wo,c,.078,r+s*o*.5,.053,.023,o*s);for(let h=0;h<4;h++)for(const u of fi)i.box(Xo,c+u*.14,.087,r+1.2+3.8*h+s*1.28,.38,.025,.085,0,u*.72)}const l=Math.abs(Math.sin(n*16+c*1.7));i.push(c,0,r,0,$n("sheep"),0,0),i.shadow(0,0,.53,.72),i.push(0,a?.11*l:0,0,0,1,a?-.12:.08),mn(i,"sheep",n+c,a?1:.12),i.box(Nf,0,.4,.24,.415,.27,.112);for(const h of fi)i.part("gem",Wo,h*.17,.51,.4,.081,.096,.132);if(i.pop(),a)for(let h=0;h<3;h++){const u=(n*3+h*.337)%1;i.part("rock",14858865,Math.cos(h*4)*.26,.06+.24*u,-.34-.77*u,.125*(1-u))}i.pop()}i.pop()}function Cv(i,t,e,n){const s=Iu,r=e>=t.at,o=It((e-t.at)/t.duration,0,1),a=r?It(Math.min(o*6+.19,(1-o)*5),0,1):n*.16;i.push(t.target.x,0,t.target.z);for(let c=0;c<2;c++){i.push(0,0,0,c*dt/2),i.part("path",r?7877396:Nf,0,.061,0,t.radius,1,2*s);for(const l of fi)i.box(Wo,t.radius*l,.072,0,.065,.024,2*s),i.box(Xo,t.radius*l,.085,0,.083,.031,2*s*n);for(let l=-10;l<=10;l++){const h=.31*Math.sin(l*2.62),u=l*s/10;if(i.box(5384219,h,.064,u,.184,.058,.95,0,Math.sin(l*1.92)*.64),!(!r&&Math.abs(l)%2))for(const f of fi){const d=(.47+f*h*.5)*t.radius,g=a*(1.51+.44*Math.sin(l*3.74+f));i.part("rock",l%2?6370591:8606001,d*f,.06,u,.35,.12+.19*a,.42,0,l),i.part("cone",l%2?10826268:7680025,d*f,g*.47,u,.245,g,.254,.09*Math.sin(l),0,-f*.34),i.part("cone",16764019,f*(d+g*.26),g*.76,u,.107,g*.44,.11,.09*Math.sin(l),0,-f*.34)}}i.pop()}for(let c=0;c<4;c++){i.push(0,0,0,dt*.25+c*dt*.5);for(const l of fi)i.box(Xo,.23*l,.094,t.radius*1.45+.68+n*.35,.62,.047,.115,0,l*.67);i.pop()}i.pop()}function Pv(i,t,e,n){for(const s of t.rays){const r=t.at+s.delay-e;if(r>0){if(s.delay&&r>43)continue;i.push(t.origin.x,0,t.origin.z,Kc(s));const o=Eo;i.part("path",10046498,0,.064,o*.5,t.radius*.63,1,o),i.box(15071863,0,.078,o*.5*n,.058,.033,o*n);for(const a of fi)i.box(Xo,.126*a,.084,o*n-.055,.33,.027,.085,0,a*.77);i.pop()}else if(t.live(s,e)){const o=t.dart(s,e);i.push(o.x,0,o.z,Kc(s)),i.shadow(0,0,.28,.71),i.part("gleam",15400837,0,.098,0,t.radius,1,t.radius),i.part("leaf",6366521,0,.65,0,.195,.23,.81),i.part("cone",15007607,0,.65,.43,.14,.81,.14,dt/2);for(let a=0;a<4;a++)i.part("gem",a%2?9817880:14483326,Math.sin(a*4)*.11,.63,-.26-a*.27,.169-a*.031);i.pop()}}}function Lv(i,t,e,n,s){const r=e>=t.at,o=t.radius,a=It((e-t.at)/t.duration,0,1);i.push(t.target.x,0,t.target.z),i.part("danger",937812,0,.059,0,o,1,o),i.part("gleam",r?16748874:Wo,0,.076,0,o,1,o),i.part("gleam",12843237,0,.082,0,o*s,1,o*s);for(let c=0;c<4;c++){const l=c*dt/2+n*2.85;for(let u=0;u<14;u++){const f=l-u*.124,d=o*(.12+u*.0605);i.push(Math.sin(f)*d,0,Math.cos(f)*d,f),i.part("leaf",u%4===0?14942199:6669232,0,.106+.03*Math.cos(n*5+u),0,.31,.03,.088,0,.32),i.pop()}i.push(0,0,0,c*dt/2+dt*.25);const h=o+1.7-n*1.63%1.36;for(const u of fi)i.box(12386285,.19*u,.087,h,.53,.028,.086,0,-u*.72);i.pop()}if(r)for(let c=0;c<18;c++){const l=2*dt*c/18,h=o*(.93-a*.66),u=Math.sin(a*dt)*1.52+.06;i.push(Math.sin(l)*h,0,Math.cos(l)*h,l),i.part("cone",c%2?12514790:8506062,0,u*.5,0,.29,u,.32,-.47),i.part("gem",14811121,0,u*1.32,-u*.42,.109),i.pop()}i.pop()}function Uv(i,t,e,n,s){const r=It(1-(t.at-e)/s,0,1);switch(t.kind){case"ram":return Rv(i,t,e,n,r);case"boar":return Cv(i,t,e,r);case"scorpion":return Pv(i,t,e,r);case"croc":return Lv(i,t,e,n,r)}}const Lo=16770735,Ff=16774094,ai=2825496,ji=15380551,Yo=12664352,pn=[-1,1];function Dv(i,t,e,n){i.push(0,0,0,0,1.38),mn(i,"sheep",t,Math.abs(e)),i.box(Yo,0,.405,.265,.473,.35,.12);for(const s of pn){i.push(.21*s,.54,.43,dt/2,n?1.35:1);for(let r=0;r<7;r++){const o=-.68+r*.81,a=.184-r*.011;i.part("gem",n?r%2?16767605:ji:r%2?12423260:10317886,Math.sin(o)*a,Math.cos(o)*a,s*r*.017,.102-r*.008)}i.pop()}i.pop()}function kv(i,t,e,n,s){const r=n?5649195:7685175,o=3482666;for(const a of pn)for(const c of pn)i.push(.229*a,.355,.34*c,0,1,e*c*a*.56),i.part("gem",r,0,-.111,0,.118,.188,.127),i.part("soft",ai,0,-.31,.021,.125,.119,.174),i.pop();i.push(0,.48+Math.abs(e)*.048,0,0,1,s?.19:0),i.part("gem",r,0,0,-.09,.408,.398,.651),i.part("gem",n?8143919:9917242,0,.028,.29,.41,.437,.428);for(let a=0;a<6;a++)i.part("leaf",a%2?o:4663338,0,.297+a*.028,-.415+a*.161,.128,.12+a*.011,.221,-.61);i.line(ai,0,.118,-.61,.07,.26,-.886,.037),i.part("leaf",o,.07,.26,-.89,.06,.099,.079),i.push(0,0,.551,Math.sin(4*t)*.05),i.part("gem",r,0,0,.072,.341,.306,.342),i.part("soft",6501934,0,-.058,.302,.381,.247,.339,.21),i.part("soft",11427912,0,-.09,.471,.322,.198,.088);for(const a of pn)i.part("bead",ai,a*.075,-.088,.516,.029,.048,.014),i.part("leaf",o,a*.239,.239,.006,.131,.226,.109,-.34,0,-a*.54),i.part("gem",ai,a*.234,.075,.257,.084,.064,.071),i.part("bead",s?16731937:ji,a*.249,.078,.306,.044),i.line(Lo,a*.142,-.126,.307,a*.31,-.016,.398,.096,!0),i.part("cone",Ff,a*.329,.093,.398,.077,n?.42:.265,.087,-.18,0,-a*.19);i.pop(),i.pop()}function Iv(i,t,e,n,s){const r=n?2643787:4679479,o=n?7115891:8886086;for(let a=1;a<=6;a++){const c=.365-.049*a;i.part("gem",a%2?r:o,Math.sin(t*4-a*.62)*a*.045,.11+c*.31,-.35-a*.178,c,c*.61,.271)}i.part("gem",r,0,.235,0,.439,.251,.831);for(const a of pn){for(const c of pn){const l=.42*c+e*a*c*.114;i.line(r,.281*a,.21,l,.52*a,.112,l-.114,.157,!0),i.part("gem",r,.543*a,.065,l,.106,.079,.169)}for(let c=0;c<6;c++)i.part("leaf",c%2?o:6521161,.153*a,.445-Math.abs(c-3)*.026,-.59+c*.193,.111,.134,.198,-.61)}i.push(0,.17,.57,Math.sin(t*3)*.069),i.part("soft",13741927,0,-.062,.321,.499,.13,.876),i.box(7812662,0,.008,.326,.441,.034,.8),i.push(0,0,0,0,1,s?-.53:-.112),i.part("soft",r,0,.123,.288,.546,.192,.958);for(const a of pn){i.part("gem",o,.223*a,.221,.01,.118),i.part("bead",ji,a*.23,.26,.085,.074),i.part("bead",ai,a*.23,.28,.131,.021,.063,.031),i.part("bead",ai,a*.131,.213,.669,.037);for(let c=0;c<5;c++)i.part("cone",Ff,.241*a,.005,.22+c*.113,.046,c%2?.109:.162,.046,dt)}i.pop(),i.pop()}function zv(i,t,e,n,s){const r=n?6562617:9910564,o=n?11876648:12671530;for(const a of pn){for(let c=0;c<4;c++){const l=(c-1.5)*.183,h=Math.sin(t*12+c)*e*.1;i.line(r,a*.183,.173,l,a*.464,.27,l+h,.065,!0),i.line(ai,a*.46,.27,l+h,a*.65,.011,l*1.55+h,.046,!0)}i.push(a*.318,.185,.246,a*(.3+Math.sin(t*4)*.171)),i.line(r,0,0,0,0,.045,.324,.117,!0),i.part("gem",o,0,.058,.417,.192,.165,.242);for(const c of pn)i.part("leaf",r,.098*c,.063,.657,.072,.077,.237,0,-c*.22);i.pop()}for(let a=0;a<5;a++)i.part("gem",a%2?r:o,0,.237,-.37+a*.183,.324,.192,.253);for(const a of pn)i.part("bead",ji,a*.123,.352,.492,.047);i.push(0,0,-.47,Math.sin(t*3)*.18);for(let a=0;a<7;a++){const c=a*.523;i.part("gem",a%2?r:o,0,.682-.416*Math.cos(c),-.417*Math.sin(c)+c*.133,.147-a*.007)}i.part("gem",s?15071353:7902771,0,1.08,.439,.171),i.part("cone",ai,0,.946,.577,.087,.391,.087,2.44),i.pop()}function Nv(i,t,e,n){const s=It(1-(t.until-n)/t.windup,0,1),r=s>.75?15805450:Yo;if(t.attack==="rush"){i.push(t.x,0,t.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;i.part("path",r,0,.062,o/2,t.r,1,o);for(const a of pn){i.box(Lo,a*t.r,.076,o/2,.033,.021,o);for(let c=1;c<o;c++)i.box(Lo,.129*a,.079,c+s*.84,.35,.013,.069,0,a*.65)}i.pop()}else for(const o of t.marks){const a=t.reach;if(i.part("danger",r,o.x,.081,o.z,a,1,a),i.part("gleam",Lo,o.x,.089,o.z,a,1,a),i.part("gleam",16762986,o.x,.09,o.z,a*s,1,a*s),t.submerged){for(let c=0;c<2;c++){const l=a*((e*1.7+c*.5)%1);i.part("gleam",12642778,o.x,.095,o.z,l,1,l)}for(const c of pn)i.part("gem",3360044,o.x+c*.215,.15,o.z,.144),i.part("gem",ji,o.x+c*.215,.238,o.z+.055,.062)}else if(t.attack==="acid"&&s>.36){const c=(s-.36)/.64;i.orb(11850820,t.x+(o.x-t.x)*c,.18+Math.sin(c*dt)*2.63+.86*(1-c),t.z+(o.z-t.z)*c,.196)}}}function _u(i,t,e,n){const s=t.mode==="tell",r=t.mode==="charge"&&!t.skill;t.skill?Uv(i,t.skill,n,e,t.windup):s&&Nv(i,t,e,n);let o=t.x,a=t.z,c=0;if(t.submerged){const d=It(1-(t.until-n)/t.windup,0,1),g=It(d*1.38,0,1);o+=(t.end.x-t.aim.x*t.jawOffset-t.x)*g,a+=(t.end.z-t.aim.z*t.jawOffset-t.z)*g,c=Math.min(1,Math.sin(Math.PI*d)*1.7)*t.r*.84,i.part("danger",3237724,o,.04,a,1.67*t.r,1,1.27*t.r);for(let x=0;x<8;x++){const m=(.92+.44*Math.sin(e*10+x))*t.r;i.part("gem",13298907,o+Math.sin(x*2.4)*m,.07+.07*Math.cos(x+e*15),a+Math.cos(x*2.4)*m,.062)}}const l=t.guardian,h=Math.sin(e*(r?27:12)+t.id)*(r?1:s?.21:.55),u=(l?1.32:1)*{ram:.47,boar:.46,croc:.64,scorpion:.29}[t.kind],f=t.kind==="croc"?It((n-t.sweepAt+11)/17,0,1)*dt*2:0;if(i.push(o,0,a,Math.atan2(t.aim.x,t.aim.z)+f,u),i.shadow(0,0,.54,t.kind==="croc"?1.24:.81),l&&!t.submerged&&i.part("gleam",t.phase===2?Yo:ji,0,.056,0,.85,1,.85),i.push(0,-c+(t.mode==="emerge"?-Math.max(0,(t.until-n)/55):0)+Math.abs(h)*.056,0,0,1,t.hurt>3?-.16:s&&t.attack==="rush"?.15:0),t.kind==="ram"?Dv(i,e,h,l):t.kind==="boar"?kv(i,e,h,l,s):t.kind==="croc"?Iv(i,e,h,l,s||t.mode==="recover"):zv(i,e,h,l,s),l){const d=t.kind==="croc"?.47:t.kind==="boar"?.976:t.kind==="ram"?1.04:.49;i.push(0,d,t.kind==="croc"?.55:t.kind==="scorpion"?.29:.42);const g=t.phase===2?16740892:ji;i.part("hive",g,0,0,0,.218,.097,.218);for(let x=0;x<5;x++){const m=x*2*dt/5;i.part("cone",g,Math.sin(m)*.185,.124,Math.cos(m)*.185,.102,.229,.102,.17,m)}i.part("gem",Yo,0,.067,.199,.061),i.pop()}if(i.pop(),r||s&&t.attack==="rush")for(let d=0;d<6;d++){const g=(e*3+d*.234)%1;i.part("rock",d%2?13610089:14993801,(d%2?1:-1)*(.35+g*.17),g*.31,-.6-g*(r?1.13:.34),.125*(1-g))}i.pop()}function Fv(i,t,e,n){for(const s of t.world.pools){const r=s.r*It((s.until-t.tick)/24,0,1);i.part("danger",7439135,s.x,.047,s.z,r,1,r),i.part("gleam",14017100,s.x,.049,s.z,r,1,r);for(let o=0;o<5;o++){const a=(e*1.7+o*.621)%1;i.orb(12836691,s.x+Math.sin(o*3.6)*r*.65,.07+a*.3,s.z+Math.cos(o*3.6)*r*.65,.109*(1-a))}}for(const s of t.world.animals)s.hp>0&&n(s.x,s.z,s.mode==="tell"?10:2)&&_u(i,s,e,t.tick);t.world.chief&&_u(i,t.world.chief,e,t.tick)}const $c=16768648,vu=12707827;function Ov(i,t,e){for(const n of t.encounters.weather.ice){const s=n.at-t.tick,r=n.r;if(i.push(n.x,0,n.z),s>0){const o=1-s/$a;i.part("danger",12989213,0,.052,0,r,1,r),i.part("gleam",$c,0,.055,0,r,1,r),i.part("gleam",16774083,0,.058,0,o*r,1,o*r);for(let a=0;a<4;a++){const c=a*dt/2;i.box($c,Math.sin(c)*r,.066,Math.cos(c)*r,.095,.027,.31,0,c)}if(s<41){const a=.17+7.8*(1-(1-s/41)**2);i.part("gem",vu,0,a,0,r*.53,r*.71,r*.53,e*6,n.x,e*3),i.part("glint",16777215,.21,a+.24,.26,.28,.26,1,-1,0,e),i.line(15399679,0,a+.38,0,.1,a+1.95,0,.06,!0)}}else{const o=(r+.14)*It((168+s)/18,0,1);i.part("danger",3758429,0,.034,0,o,1,o),i.part("gleam",11589578,0,.043,0,o,1,o);for(let a=0;a<5;a++){const c=It(-s/30,0,1),l=a*2.4+n.z,h=c*o*(.52+a%3*.23),u=.14*(1-.56*c);i.part("rock",vu,h*Math.sin(l),u+Math.sin(dt*c)*(.71+a*.16),h*Math.cos(l),u,u,u,c*5,l)}}i.pop()}}function Bv(i,t,e,n){for(const s of t.world.traps){if(!n(s.x,s.z,3))continue;i.push(s.x,0,s.z,s.offset);const r=s.r,o=s.kind==="bog",a=s.kind==="vent",c=zu(s,t.tick),l=c>=179,h=o?4808485:a?c>115?12859156:6170907:9122848;i.part("danger",h,0,.021,0,r,1,r),i.part("gleam",o?12372572:a&&c>115?16751160:7616288,0,.035,0,r,1,r);for(let u=0;u<13;u++){const f=u*2.4,d=r*(.22+u%5*.176),g=Math.sin(f)*d,x=Math.cos(f)*d;if(o)if(u%3){const m=(e*.5+u/7)%1,p=Math.sin(dt*m)*.119;i.part("gem",u%2?12508755:13757085,g,.028+m*.113,x,p,p*.7,p)}else{i.push(Math.cos(f)*r,0,Math.sin(f)*r,f);for(let m=-1;m<2;m++)i.part("leaf",m?6843942:11707202,.11*m,.21,0,.091,.077,.59,1.05,f,m*.5);i.pop()}else if(a){if(i.part("rock",u%2?6765612:8802617,Math.sin(f)*r*.85,.049,Math.cos(f)*r*.85,.26,.16,.2,0,f),c>115){const m=(e*2+u*.24)%1;i.part("cone",u%2?15290648:16759347,g,l?m*.86:.07,x,l?.24:.08,l?1+m:.12,l?.24:.08,.08,f)}}else i.part("leaf",u%2?4671777:7365153,g,.12,x,.36,.16,.63,.18,f),i.part("cone",12138528,g,.26,x,.123,.55,.123,.39,f),i.part("cone",$c,g+Math.sin(f)*.09,.47,x+Math.cos(f)*.09,.061,.23,.061,.39,f)}i.pop()}Fv(i,t,e,n),Ov(i,t,e),Av(i,t)}const Hv=new P(0,1,0),wi=new P,Mu=new Je,yu=new Je,wr=16764245,dn=16773313,Vv=7954741;function Gv(i,t){const e=t.player;Mu.fromArray(e.rot);for(const{o:n,local:s}of t.harvest.cargo){if(n.size*(n.kind==="tractor"?3.9:n.kind==="barn"||n.kind==="bale"?1.55:1)>e.r*2||(wi.fromArray(s).applyQuaternion(Mu),wi.y<-.42))continue;const o=It((.17-wi.y)/.59,0,1),a=e.r*.916-o*o*n.size*1.5;yu.setFromUnitVectors(Hv,wi),i.push(e.x+a*wi.x,e.r+e.lift+a*wi.y,e.z+a*wi.z,0,1,0,0,yu),Zc(i,{...n,x:0,z:0},100,100),i.pop()}}function Wv(i,t,e){for(const n of t.harvest.scars)if(e(n.x,n.z,2)){i.push(n.x,0,n.z,n.yaw),i.shadow(0,0,n.size*.83,n.kind==="fence"?.2:n.size*.56);for(let s=0;s<5;s++)i.part("leaf",s%2?Vv:ci[n.kind].color,Math.sin(s*2.21)*n.size*.47,.014,.2*Math.cos(s*3),.041,.016,.128,0,s*4.5);i.pop()}for(const{o:n,tick:s}of t.harvest.debris){const r=It((t.tick-s)/40,0,1),o=ci[n.kind].color,a=n.kind==="keg";for(let c=0;c<16;c++){const l=c*2.4+n.x,h=(.21+c%5*.34+Number(a))*(.23+r*1.6),u=.086+Math.max(0,Math.sin(dt*r))*(.44+c%6*.244),f=1-r*r;i.part(c%2?"block":"rock",c%4===0?dn:o,n.x+h*Math.sin(l),u,n.z+h*Math.cos(l),.075*f,.053*f,(c%2?.36:.081)*f,r*9+c,l,r*5)}r<.6&&i.part("gleam",a?16745263:dn,n.x,.033,n.z,.37+r*2.9,1,.37+r*2.9)}}function Xv(i,t,e){const n=t.player,s=n.rush;if(!s&&n.wind<Gi)return;const r=s?s.power:qo(n),o=r===1?wr:dn,a=It(n.r*3.5,.22,1),c=a*.047*Math.cos(e*12),l=n.r+.1*a+c;if(i.part("gleam",o,n.x,.048,n.z,l,1,l),s){for(let u=0;u<11;u++){const f=a*(.41+u%3*.197+(e*6+u*.113)%1),d=(u%2?1:-1)*(.53+u%5*.12)*n.r,g=n.x-s.dir.z*d-s.dir.x*n.r*.71,x=n.z+s.dir.x*d-s.dir.z*n.r*.71,m=n.r*(.21+u%4*.29);i.line(u%2?wr:dn,g,m,x,g-f*s.dir.x,m,x-f*s.dir.z,.023*a,!0)}return}i.push(n.x,0,n.z,Math.atan2(n.fx,n.fz));const h=ur(n.r,r);i.part("path",15119449,0,.03,h/2,n.r*.85,1,h);for(const u of[-1,1]){i.box(o,u*n.r*.85,.042,h/2,.022*a,.015*a,h);for(let f=n.r+e*1.3%(.85*a);f<h-.44*a;f+=.85*a)i.box(o,u*.119*a,.045,f,.303*a,.013,.063*a,0,u*.64);i.box(o,u*.214*a,.045,h-.152*a,.571*a,.023,.115*a,0,u*.67)}i.pop();for(let u=0;u<14;u++){const f=u*2.4+e,d=(u/14+e*1.64)%1,g=n.r+.92*a*(1-d);i.part("leaf",o,n.x+Math.sin(f)*g,d*n.r,n.z+Math.cos(f)*g,.034*a,.044*a,.19*a,-.32,f)}}function Yv(i,t,e){const{charge:n,pieces:s}=t.encounters.traffic;for(const d of s){const g=t.tick-d.born,x=It(g/27,0,1),m=d.from.x+(d.x-d.from.x)*x,p=d.from.z+(d.z-d.from.z)*x;i.push(m,0,p,g*.057);const M=.25+.04*Math.sin(e*(g>235?24:8));i.part("gleam",wr,0,.046,0,M,1,M),i.push(0,(1-x)*.41+.94*Math.sin(x*dt),0,0,1.44),ta(i,"pat"),i.part("glint",dn,0,.37,0,.107,.107,1,-1,0,e),i.pop(),i.pop()}if(!n||n.phase==="clear")return;const r=Math.atan2(n.dir.x,n.dir.z),o=n.phase==="tracking",a=n.phase==="running",c=n.kind==="tractor",l=n.kind==="rams"?"sheep":"cow",h=o?16756264:14034190,u=n.length-n.travel,f=n.at(0);if(u>0&&!n.outcome){i.push(f.x,0,f.z,r),i.part("path",h,0,.037,u/2,n.width,1,u);for(const d of[-1,1]){i.box(h,d*n.width,.049,u/2,.062,.012,u);for(let g=.82+e*(o?1.4:3.7)%1.62;g<u;g+=1.62)i.box(o?16768901:dn,d*.225,.062,g,.59,.014,.115,0,d*.66)}i.pop()}for(const d of n.offsets){const g=n.at(d);i.push(g.x,0,g.z,r);const x=Math.sin(e*32+d);c?(i.push(0,o?x*.018:0,0,dt,.38),zf(i,n.travel*1.8),i.pop()):(i.shadow(0,0,n.kind==="rams"?.2:.31,n.kind==="rams"?.32:.55),i.push(0,a?Math.abs(x)*.096:0,0,0,$n(l),a?x*.098:0),mn(i,l,e*(a?1.9:1)+d,1),i.pop());for(let m=0;m<(a?8:3);m++){const p=(e*(a?3.3:1.7)+m*.38)%1,M=(m%2?1:-1)*(c?.63:.27),y=(1-p)*(a?.21:.097);i.part("rock",m%3?15454876:11901545,M*(.96+p*.71),.135+p*.46,-n.radius-p*(a?1.72:.58),y)}i.pop()}}function qv(i,t,e){const n=t.encounters,s=n.active,r=t.player,o=t.tick-n.began;if(s){if(n.rooster){const a=n.rooster,c=a.progress(t.tick),l=t.tick>=a.lock,h=c>0&&c<1;if(t.tick<=a.at){const{x:f,z:d}=a.mark,g=l?13579545:16165413,x=a.radius;i.part("danger",g,f,.039,d,x,1,x),i.part("gleam",g,f,.05,d,x,1,x),i.part("gleam",dn,f,.054,d,x*(1-.9*c),1,x*(1-.9*c));for(let m=0;m<4;m++){const p=m*dt/2;i.box(dn,f+x*Math.sin(p),.061,d+x*Math.cos(p),.06,.02,.21,0,p)}}i.shadow(a.x,a.z,.23,.24);const u=It(1-Math.abs(t.tick-a.at)/11,0,1);i.push(a.x,.76*Math.sin(dt*c)+.06*u,a.z,Math.atan2(a.aim.x,a.aim.z),$n("rooster"),u*.72),mn(i,"rooster",e,l?0:1,u>.25,h),i.pop();return}if(s==="storm"){for(let a=0;a<125;a++){const c=(a*.381+e*1.74)%1,l=r.x+Math.sin(a*75)*11+c,h=r.z+Math.sin(a*43)*11;i.line(15723213,l,4-c*4,h,l-.126,4.46-c*4,h,.014,!0),c>.93&&i.part("gleam",dn,l,.036,h,.111,1,.081)}return}for(const[a,c]of n.points.entries()){if(c.gone)continue;const{x:l,z:h}=c,u=Math.max(0,c.delay-o);if(u>45)continue;const f=(s==="swarm"?.22:.49)+.052*Math.cos(e*6+a);if(i.part("gleam",s==="swarm"?11748644:wr,l,.027,h,f,1,f),s==="swarm"){if(u)continue;i.push(l,.31+Math.sin(e*9+a)*.093,h,c.a+dt,1.05),Al(i,e+a),i.pop()}else if(s==="shower")i.push(l,3*(u/45)**2,h,0,1.45),ta(i,"pat"),i.part("glint",wr,0,.39,0,.123,.123,1,-1,0,e),i.pop();else{if(i.push(l,0,h,c.a,s==="gold"?$n(s):.48),i.shadow(0,0,.49,.48),s==="gold"){mn(i,"gold",e,1,!1,!0);for(let d=0;d<4;d++)i.part("glint",dn,.39*Math.sin(e*4+d*1.57),.52+.16*Math.sin(e*6+d),.41*Math.cos(e*4+d*1.57),.065,.065,1,-.89,-c.a)}else{i.part("gem",10248757,0,.29,-.11,.295,.298,.291),i.part("tegmen",4668225,0,.211,.21,.197,.144,.272),i.part("mantle",6767157,0,.163,.43,.181,.118,.111);for(const d of[-1,1]){for(let g=0;g<3;g++)i.line(3220001,d*.1,.19,.15+g*.097,d*.316,.017,.12+g*.176+.052*Math.sin(e*22+d*g),.027);i.part("gem",dn,d*.11,.22,.5,.026)}}i.pop()}}}}function jv(i,t,e,n){const s=t.player;Wv(i,t,n),Bv(i,t,e,n),qv(i,t,e),Yv(i,t,e),Xv(i,t,e);for(let r=0;r<s.forms.flock*2;r++){const o=t.fire.bird(r);i.push(o.x,0,o.z,t.tick*.039+r*dt/s.forms.flock+dt*.5,$n("hen")),mn(i,"hen",e+r,1),i.pop()}for(const r of t.fire.eggs)i.orb(dn,r.x,.34+.61*Math.sin(r.age/16*dt),r.z,.077);for(const r of t.fire.clouds){const o=(.62+s.forms.gas*.22)*Math.min(1,(r.until-t.tick)/38);i.part("danger",6978612,r.x,.031,r.z,o,1,o);for(let a=0;a<3;a++){const c=(e+a*.31+r.z+50)%1;i.part("gem",11648076,r.x+.4*Math.sin(a*2),c*.48,r.z+.42*Math.cos(a*2),.082*o*(1-c))}}Gv(i,t)}const Pi=16773053,Wa=11743512,Zv=4007450;function Kv(i,t,e){const n=t.until-e<18,s=n?14235667:12011556;if(t.attack==="rush"){const{x:r,z:o}=t.start,a=Math.atan2(t.aim.x,t.aim.z);i.push(r,0,o,a),i.part("path",s,0,.023,t.reach/2,t.r,1,t.reach||.001);for(const c of[0,t.reach])i.part("danger",s,0,.022,c,t.r,1,t.r);for(const c of[-1,1])i.box(Wa,c*t.r,.033,t.reach/2,n?.049:.024,.009,t.reach||.001),t.reach>1&&i.box(15245402,c*.19,.034,t.reach-.41,.47,.009,.056,0,c*.64);i.pop()}else{const r=t.attack==="acid"?t.end:t;i.push(r.x,0,r.z,Math.atan2(t.aim.x,t.aim.z));const o=t.reach;if(t.attack==="fan"||t.attack==="slash"){i.part(t.attack,s,0,.021,0,o,1,o);for(const a of[-1,1])i.push(0,0,0,a*t.angle/2),i.box(Wa,0,.032,o/2,.038,.01,o),i.pop()}else i.part("danger",s,0,.022,0,o,1,o),i.part("gleam",n?Pi:Wa,0,.023,0,o,1,o);i.pop()}}function $v(i,t,e,n){const s=Math.atan2(-t.aim.x,-t.aim.z),r=t.kind==="king";if(t.mode==="burrow"||t.mode==="emerge"||t.mode==="break"){const a=t.r*(1+.16*Math.sin(12*e));i.part("gleam",7488561,t.x,.021,t.z,a,1,a);for(let c=0;c<7;c++)i.part("rock",7885619,t.x+a*Math.cos(4*c),.06+.13*Math.sin(8*e+c),t.z+a*Math.sin(4*c),a*.22);if(t.mode==="burrow")return}t.mode==="tell"&&Kv(i,t,n);const o=t.mode==="tell"?-.18:t.mode==="recover"?.11:0;if(i.push(t.x,t.mode==="emerge"?-Math.max(0,(t.until-n)/60):0,t.z,s,t.elite?r?1.65:1.2:t.r*6.79,o),t.elite){if(Af(i,e,t.hurt>3?[11300940,16768412]:r?[3220257,t.phase===1?5522237:8862760]:[5713953,9324848],e*11,t.mode==="charge"?1:.42),r){for(const a of[-1,1])t.phase===1?(i.box(12949606,a*.119,.405,.13,.027,.026,.241,.04,-a*.27,-a*.37),i.box(13412725,a*.073,.397,-.192,.024,.026,.147,-.29,a*.21)):i.box(15899477,a*.107,.404,.124,.026,.027,.124,0,a*.33,-a*.43),i.part("cone",10779472,.184*a,.391,-.11,.062,.229,.061,-.34,0,-a*.54),i.part("gem",16028994,.132*a,.267,-.341,.035,.02,.036);i.part("horn",3418151,0,.147,-.558,.182,.394,.333),i.box(11440741,0,.461,-.863,.071,.048,.073,.37)}}else{if(Cf(i,e+t.id),t.kind==="guard"){i.part("neck",9519145,0,.112,-.07,.081,.068,.092);for(const a of[-1,1])i.line(12683345,.04*a,.087,-.136,.024*a,.163,-.218,.023,!0)}t.kind==="spit"&&(i.part("gem",7636789,0,.133,.112,.086,.087,.096),i.part("rock",14143621,0,.203,.113,.042)),i.shadow(0,0,.13,.2)}i.pop()}function Jv(i,t,e,n){for(const r of t.items){if(r.taken||r.reserved||!n(r.x,r.z))continue;const o=r.kind==="hen"||r.type==="animal",a=!o&&r.type!=="food",c=a?.066+.045*Math.sin(4*e+r.id):0;a&&(i.part("gleam",t.player.u>=r.need?Pi:9664072,r.x,.022,r.z,.29,1,.29),i.shadow(r.x,r.z,.32,.32)),i.push(r.x,c,r.z,o?r.angle:a?.37+.32*Math.sin(e+r.id):r.id*1.71,o||a?$n(r.kind):r.kind==="pellet"?.22:r.kind==="clod"?.31:.42),a||i.shadow(0,0,r.r*1.3,r.r*1.61),o?mn(i,r.kind,e+r.id,r.kind==="hen"&&t.henState!=="idle"?1:.13,!!t.peck,t.henState==="flee"&&r.kind==="hen"):a?Go(i,r.kind,e):ta(i,r.kind),i.pop()}for(const r of t.horde.list)n(r.x,r.z,r.elite?8:1)&&$v(i,r,e,t.tick);let s=0;for(const r of t.fire.shots){const o=r.kind,a=Math.atan2(-r.d.x,-r.d.z),c=r.age/r.life;if(!(r.age>r.life))if(o==="venom"||o==="hive"){if(++s>5)continue;i.push(r.x,.49+.196*Math.sin(e*12+r.index),r.z,a,1.37),Al(i,e+.31*r.index),o==="venom"&&i.part("gem",10004794,0,0,.095,.059),i.pop()}else if(o==="hen"||o==="bombEgg"){i.push(r.x,.364+(o==="hen"?.22*Math.max(0,1-c):1.42*Math.sin(dt*c)),r.z,a,o==="hen"?1:1.54),i.orb(Pi,0,0,0,.063,.068,.095);for(const l of[-1,1])i.line(Pi,.027*l,0,.11,.03*l,0,.57,.013,!0);o==="bombEgg"&&i.line(Zv,0,.04,0,.074,.166,0,.014),i.pop()}else{const l=!!r.speed;i.push(r.x,l?0:.27+1.4*Math.sin(c*dt),r.z,a+dt/2,l?.68:.54),Go(i,o,e*4),i.pop()}}for(const r of t.fire.flashes){const o=r.life/r.total,a=r.r*(1-.48*o);if(r.kind==="hit"){const c=r.r*(.85+.58*o)*Math.min(1,3*o);i.part("glint",12934194,r.x,.334,r.z,c,c,1,-.88,0,.29),i.part("glint",16773045,r.x,.357,r.z,c*.75,c*.75,1,-.88,0,.27);for(let l=0;l<4;l++){const h=l*1.64+r.x,u=r.r*(1.12+(1-o)*1.61);i.part("rock",l%2?16768138:9851953,r.x+Math.cos(h)*u,.23+.23*(1-o),r.z+Math.sin(h)*u,.052*o)}}else if(r.kind==="rod"||r.kind==="storm"){const c=r.to;let l=r.x,h=r.z;for(let u=1;u<=5;u++){const f=r.x+(c.x-r.x)*u/5+(u<5?.096*Math.sin(u*4):0),d=r.z+(c.z-r.z)*u/5;i.line(16772516,l,.39,h,f,.39,d,.024*o+.006),l=f,h=d}}else{const c=r.kind==="mushroom"||r.kind==="venom",l=c?9146439:r.kind==="barrel"||r.kind==="bombEgg"?13723437:Pi;i.part("gleam",l,r.x,.04,r.z,a,1,a),(c||l!==Pi)&&i.part("danger",l,r.x,.028,r.z,a,1,a);for(let h=0;h<12;h++){const u=h*dt/6+o;i.part("leaf",l,r.x+a*Math.sin(u),.099+.39*o,r.z+a*Math.cos(u),.033,.052,.26*o,0,u+(r.kind==="wind"?dt/2:0))}}}if(t.player.immune&&t.player.immune<60&&t.tick%12<7){const r=t.player;i.part("gleam",Pi,r.x,.033,r.z,r.r*1.04,1,r.r*1.04)}}const Ei=74;function Qv(){const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d"),e=$e(47);t.fillStyle="#74502c",t.fillRect(24,0,80,512);for(let s=0;s<520;s++){t.globalAlpha=.24+e()*.54;const r=e()>.5?12+e()*14:99+e()*14;t.fillRect(r,e()*546-32,1+e()*6,2+e()**3*62)}t.globalCompositeOperation="destination-out";for(let s=0;s<380;s++)t.globalAlpha=.06+e()*.23,t.fillRect(e()*128,e()*572-60,.6+e()*6,2+e()*59);const n=new dl(i);return n.colorSpace=on,n.wrapT=fr,n}class tM{points=[];geo=new ze;pos=new Ke(new Float32Array(Ei*6),3);uv=new Ke(new Float32Array(Ei*4),2);color=new Ke(new Float32Array(Ei*8),4);mesh=new je(this.geo,new $i({map:Qv(),vertexColors:!0,transparent:!0,opacity:.58,side:fn,depthWrite:!1}));constructor(){this.geo.setAttribute("position",this.pos),this.geo.setAttribute("uv",this.uv),this.geo.setAttribute("color",this.color);const t=[];for(let e=2;e<Ei*2;e+=2)t.push(e-2,e-1,e,e,e-1,e+1);this.geo.setIndex(t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2}update(t,e,n,s,r){if(r&&(this.points=[]),s&&this.points.length===0)for(let o=Ei-1;o>=0;o--){const a=o/(Ei-1);this.points.push({x:t-6.29*a+1.58*Math.sin(a*3.82)*a,z:e+4*a+6*a*a,r:Math.min(.56,n*.84),d:(1-a)*12})}if(!s){const o=this.points.at(-1),a=o?Math.hypot(t-o.x,e-o.z):0;(!o||a>Math.min(.096,n*.47))&&(this.points.push({x:t,z:e,r:n*.84,d:(o?.d??0)+a}),this.points.length>Ei&&this.points.shift())}for(let o=0;o<this.points.length;o++){const a=this.points[o],c=this.points[o-1]??a,l=this.points[o+1]??a,h=l.x-c.x,u=l.z-c.z,f=o/(this.points.length-1||1),d=a.r*(.31+.53*f)/(Math.hypot(h,u)||1);for(let g=0;g<2;g++){const x=2*o+g,m=(g*2-1)*d;this.pos.setXYZ(x,a.x+u*m,.006,a.z-h*m),this.uv.setXY(x,g,a.d*.47),this.color.setXYZW(x,1,1,1,Math.sqrt(f))}}this.geo.setDrawRange(0,Math.max(0,this.points.length-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=this.color.needsUpdate=!0}}const eM=new P(7.25,8.9,-2.84);function nM(i,t){const e=Math.max(0,i-ct.radiusM),n=An.startWidth+e*7.5+2.37*(1-Math.exp(-e*3.2)),s=An.startHeight+11.65*(1-Math.exp(-e*1.75))+e*1.8;return Math.max(n,t*s,2*i/An.diameterRatio)}class iM{scene=new mp;cam=new Sl(-4,4,4,-4,.1,120);renderer;sun=new rm(16774633,3.06);grass=xu(!1);road=xu(!0);farmSet=Ka(!1).filter(t=>!Du(t)&&Math.abs(t.x)<12&&Math.abs(t.z)<16);trackSet=Ka(!0);p=new $_;trail=new tM;staged=!1;w=0;h=0;span=0;time=0;fixture=!1;low=!1;race=!1;dust=[];rnd=$e(1022);lastDust=0;inAir=!1;constructor(t){this.renderer=new G_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=nl,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=.36,Object.assign(this.sun.shadow.camera,{near:.2,far:85}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.015,this.scene.background=new ee(11642472),this.scene.add(this.p.group,this.trail.mesh,this.grass,this.road,new nm(16774887,16768188,1.16),this.sun,this.sun.target),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.low?1:1.5)),this.renderer.setSize(this.w,this.h,!1),this.span=0}quality(t){this.low=t,t&&(this.dust.length=0),this.sun.castShadow=!t,this.renderer.shadowMap.enabled=!t,this.scene.traverse(e=>{e instanceof je&&(e.material.needsUpdate=!0)}),this.resize()}effect(t,e=.42){if(t.kind==="ouch"||t.kind==="fallen"||t.kind==="erode"){const s=this.low?6:t.kind==="fallen"?25:Math.min(18,5+Math.ceil(-t.delta/40));for(let r=0;r<s;r++){const o=this.rnd()*2*dt,a=1.4+this.rnd()*2.7;this.dust.push({x:t.x+Math.cos(o)*e*.9,z:t.z+Math.sin(o)*e*.9,vx:Math.cos(o)*a,vz:Math.sin(o)*a,y:Math.max(.22,e*(.65+this.rnd()*.6)),t:0,color:r%3===0?11631431:6897959})}return}if(this.low)return;if(t.kind==="land"){for(let s=0;s<12;s++){const r=s*dt/6,o=Math.sin(r),a=Math.cos(r);this.dust.push({x:t.x+o*e*.68,z:t.z+a*e*.68,vx:o*2.4,vz:a*2.4,y:.14+this.rnd()*.21,t:0,color:s%2?13345894:15718049})}return}if(!["kill","pickup","bonus","hen","break","won","fuse","repel","spill"].includes(t.kind))return;const n=t.kind==="hen";for(let s=0;s<(["won","break","fuse","spill","repel"].includes(t.kind)?25:n?7:5);s++)this.dust.push({x:t.x,z:t.z,vx:this.rnd()*3-1.5,vz:this.rnd()*3-1.5,y:.5+this.rnd()*.6,t:0,color:n?16777215:t.kind==="kill"||t.kind==="break"||t.kind==="spill"?7815975:15189123})}project(t,e,n){const s=new P(t,e,n).project(this.cam);return{x:(s.x+1)*.5*this.w,y:(1-s.y)*.5*this.h}}render(t,e,n){const s=this.p,r=t.player,o=t.phase==="ready",a=this.w/this.h,c=t.mode==="downhill"&&!o,l=this.race!==c||!this.span||o;this.race=c,this.time+=e;const h=this.time;(o||l)&&(this.dust.length=0);const u=!!(t.horde.king||t.world.chief),f=c?Math.max(Nr.escape.minWidthM,a*Nr.escape.heightM):o?Math.max(3.95,a*5.85):this.fixture?Math.max(An.minWidth,r.r*2/An.diameterRatio,a*9.8):nM(r.r,a),d=t.encounters.traffic.charge||t.hunts.current||t.world.chief,g=r.wind>=Gi||!!r.rush,x=r.rush?.power??qo(r),m=d?Math.max(15,a*14.5):u?Math.max(An.bossWidth,a*14.8):0,p=r.rush?.range??ur(r.r,x),M=g?Math.max(f,p*(2.48*Math.abs(r.fx)+.23),p*a*((r.fz>0?3.35:2.42)*Math.abs(r.fz)+.22)):0,y=c||o||this.fixture?f:Math.max(f,m,M),_=y>this.span,A=_&&g?.11:_&&(d||u)?.43:An.zoomSec;this.span=l||this.staged?y:this.span+(y-this.span)*(1-Math.exp(-e/A));const T=this.span,R=T/a,U=(c?Nr.escape.pitchDeg:o?Nr.ready.pitchDeg:An.pitch)*dt/180,b=o?a>1?.49:.556:c?t.result?.end==="home"?.54:.622:An.target[1],w=!c&&r.speed>.03?Math.min(T*.041,.34)*It(r.speed/2,0,1):0,L=r.recoil,N=L?.peak?.56*(r.lift/L.peak)**2:0,B=c?0:r.x+w*r.fx-(o?0:(An.target[0]-.5)*T)-(L?(r.x-L.x)*N:0),G=r.z-(b-.5)*R/Math.sin(U)+w*r.fz-(L?(r.z-L.z)*N:0),W=r.r;L||this.trail.update(r.x,r.z,r.r,o||this.fixture,this.inAir||o!==this.staged||l&&!o),this.inAir=!!L,this.staged=o,Object.assign(this.cam,{left:-T/2,right:T/2,top:R/2,bottom:-R/2}),this.cam.position.set(B,W+40*Math.sin(U),G+40*Math.cos(U)),this.cam.lookAt(B,W,G),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.sun.target.position.set(B,0,G),this.sun.position.copy(eM).multiplyScalar(2.36).add(this.sun.target.position);const Y=Math.max(T*.68,R*.94,3);Object.assign(this.sun.shadow.camera,{left:-Y,right:Y,top:Y,bottom:-Y}),this.sun.shadow.camera.updateProjectionMatrix(),this.road.visible=c,this.grass.visible=!c,this.grass.position.set(Math.round(B/24)*24,0,Math.round(G/32)*32),s.reset();const $=(D,O,Q=1)=>Math.abs(D-B)<T*.5+Q&&Math.abs(O-G)<R*.5/Math.sin(U)+Q;if(o||this.fixture)xv(s,h,T,R,U,G,W,this.fixture);else for(const D of c?this.trackSet:this.farmSet)$(D.x,D.z,D.kind==="rock"?.9:D.size*2.6)&&Zc(s,D,r.x,r.z,t);if(!c&&!o){if(this.fixture||mv(s,$),!this.fixture)for(const D of t.harvest.pieces)!D.gone&&$(D.x,D.z,D.size*2.65)&&Zc(s,D,r.x,r.z,t);this.fixture||jv(s,t,h,$),Jv(s,t,h,$)}if(c&&_v(s,t,h),o){const D=.224+.011*Math.sin(h*3);s.part("gleam",16772526,r.x-.04,.016,r.z+.04,D,1,D);for(const[O,Q,ht]of[["hen",.44,-.54],["hive",.9,-.71]])s.push(r.x+Q,0,r.z+ht,0,$n(O)),s.shadow(0,0,.42,.35),Go(s,O,h),s.pop()}if(!c&&!o&&!this.fixture&&!r.broken&&r.r*2*this.w/T<10){const D=T*10/this.w;s.part("gleam",16772268,r.x,.013,r.z,D,1,D)}if(dv(s,r,h,t.tick,n,o,t.slots),!this.low){if(this.lastDust>h&&(this.lastDust=h),o)for(let D=0;D<9;D++){const O=(h*.59+D*.11)%1;s.part("rock",15718820,r.x-.13-O*.36,.076+O*.249,r.z+.115+O*.29+.035*Math.sin(32*O+D),.026*(1-O),.024*(1-O),.025*(1-O),D,h)}if(r.speed>1&&h-this.lastDust>(r.boost||r.rush?.024:.098)&&!t.result){this.lastDust=h;const D=Qo(r.racing),O=Sr(r.r,D)+D*.46;for(const Q of[-1,1])this.dust.push({x:r.x-r.fx*O-r.fz*Q*(.34*D),z:r.z-r.fz*O+r.fx*Q*(.34*D),vx:Q*.51,vz:-r.fz*.46,y:.035,t:0,color:15587240})}}if(this.dust.length){this.dust=this.dust.filter(D=>D.t<.54);for(const D of this.dust){D.t+=e,D.x+=D.vx*e,D.z+=D.vz*e;const O=D.color===6897959||D.color===11631431,Q=It(1-D.t/.54,0,1),ht=O?Math.max(.04,D.y+D.t*(1.6-12*D.t)):D.y+D.t*(D.y>.1?3.6-D.t*5:.46);D.color===16777215?s.orb(D.color,D.x,ht,D.z,.05*Q,.158*Q,.034*Q,h,D.t,h*6):O?s.part("rock",D.color,D.x,ht,D.z,.14*Q,.1*Q,.11*Q,D.vx+D.t*5,D.vz):s.part("gem",D.color,D.x,ht,D.z,Math.min(.092,r.r*.35)*Q)}}s.flush(),this.renderer.render(this.scene,this.cam)}}const En={hen:'<path d="M6 20l8 5-4-9 10 6 8 1 7-13 4 1 2-5 3 5 4 2-4 4-3 18-6 5-1 5 5 2h-9v-6h-5l-2 4 3 2h-8l3-8-6-4-9-3 5-1-9-7 8 3Z"/><circle cx="40" cy="14" r="1.4" fill="#453021"/>',hive:'<path d="M15 11q11-15 22 0zm-5 9 4-7h24l4 7zM7 29l2-7h34l2 7zM6 38l1-7h38l1 7H35q-3-10-8 0zm0 2h21v6H6zm29 0h11v6H35z"/>',barrel:'<path d="M10 9q16-8 32 0v5H10zm0 8h32v16H10zm0 19h32v7q-15 6-32 0z"/>',mushroom:'<path d="M5 27C0 7 47-9 48 27q-6 5-14 2l-3-4H20l-2 4q-10 3-13-2ZM21 28h10l3 17-17 1Z"/><circle cx="18" cy="16" r="4" fill="#79543a"/><circle cx="34" cy="21" r="3" fill="#79543a"/>',cactus:'<path d="M20 46V35H8V17h7v10h5V8q5-10 11 0v12h6V11h7v17H31v18Z"/>',wheel:'<circle cx="26" cy="26" r="18" stroke="currentColor" stroke-width="6" fill="none"/><path stroke="currentColor" stroke-width="4" d="M26 9v34M9 26h34M14 14l24 24M38 14 14 38"/>',mill:'<path d="M23 26 8 17 17 4l10 18 10-15 11 10-18 9 15 10-10 11-9-17-9 15-12-10zm1 4h4v19h-4Z"/>',rod:'<path d="M28 3 10 28h12l-4 21 25-31H30l8-15Z"/>',reach:'<path fill="none" stroke="currentColor" stroke-width="9" d="M12 8v20a14 14 0 0 0 28 0V8"/>',speed:'<path d="M17 8h15l-3 18q16-1 17 14H11Zm-11 9h11v4H6zm-3 8h13v4H3z"/>',shell:'<path d="M26 4 45 12q1 25-19 36Q6 38 7 12Z"/>',breath:'<path d="M6 11h29v6H6zm0 12h40v6H6zm0 12h23v6H6Z"/>',drift:'<path d="M7 26A19 19 0 1 1 31 45l-1-8a11 11 0 1 0-15-11h8L11 40 1 26Z"/>',aim:'<circle cx="26" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 2h4v15h-4zm0 33h4v15h-4zM2 24h15v4H2zm33 0h15v4H35z"/>',plus:'<path d="M21 7h10v14h14v10H31v14H21V31H7V21h14Z"/>',bite:'<path d="M25 2l7 15 16-4-10 14 10 13-17-3-5 13-6-13-16 5 9-15L5 11l15 6z"/>'};En.cool=En.rod;En.bombEgg='<path d="M18 13 Q27 3 34 14 C52 46 5 51 14 21Z"/><path stroke="currentColor" stroke-width="4" fill="none" d="M25 15Q25 1 38 6"/>';En.venom=En.hive+'<path d="M5 18Q20-13 47 17Z"/>';En.storm=En.mill+'<path d="M20 2h12l-3 19H18L7 37l22-12Z"/>';En.spike=En.wheel+'<path stroke="currentColor" stroke-width="4" d="M26 0v8m0 36v8M0 26h9m34 0h9M7 7l6 6m26 26 6 6M7 45l6-6m26-26 6-6"/>';const Zi=i=>'<svg aria-hidden="true" viewBox="0 0 52 52" fill="currentColor">'+(En[i]||En.plus)+"</svg>",Oi=i=>"★".repeat(i),Ni=(i,t,e,n=i,s=!1)=>'<button class="card" data-action="pick-'+i+'" '+(s?"disabled":"")+">"+Zi(n)+"<span>"+t+"<small>"+e+"</small></span><b>›</b></button>",So=(i,t)=>'<button class="link" data-action="'+i+'">'+t+"</button>",rr={xp:"转为 8 经验",bulk:"加固粪球",power:"全武器直伤 +3%",coins:"本局额外 5 金币"},Uo=(i,t)=>{const e=Ee(i);return(e.count[t-1]>1?e.count[t-1]+" × ":"")+e.hit[t-1]+" 伤害 · "+e.cd+" 秒"};function Pl(i,t){const e=Er(i),n=e.rankValues[t-1];return i==="reach"?"拾取距离 +"+n+" 米":i==="breath"?"滚动 "+n+" 米蓄满":i==="cool"?"冲刺冷却 "+n+" 秒":e.unit.replace(" %","")+n+"%"}function sM(i,t){if(rr[t])return Ni(t,t==="xp"&&i.level===ct.xpByLevel.length?rr.coins:t==="bulk"?rr.bulk+"　+"+Io(i.player.u,ct.bulkU):rr[t],t==="xp"?"不占武器槽":"立即生效");const e=i.player,n=i.owned(t),s=Ft.weapons.find(l=>l.id===t);if(!n&&!s){const l=e.passives[t]||0;return Ni(t,Er(t).name+"　"+(l?"Ⅰ → Ⅱ":"Ⅰ"),Pl(t,l+1))}const r=i.mate(t);if(!n&&s)return Ni(t,s.name+"　"+Re(s.needU),s.effect,t,s.needU>e.u);if(!n)throw Error("Missing weapon "+t);const o=Ee(n.kind),a=n.rank,c=r&&n.kind===t?" · 配 "+Ee(r).name:"";return Ni(t,o.name+"　"+a+" → "+(a+1)+" 星",o.hit[a-1]+" → "+o.hit[a]+" 伤害"+(o.count[a]>1?" × "+o.count[a]:"")+c,n.kind)}function rM(i,t){const e=[...new Set(t)].map(c=>{const l=t.filter(f=>f===c).length,h=i.owned(c);if(h)return Ee(c).name+"　"+h.rank+" → "+(h.rank+l)+" 星";if(c==="bulk")return"粪球 +"+Io(i.player.u,l*ct.bulkU);if(c==="power")return"全武器直伤 +"+3*l+"%";if(c==="coins")return"额外金币 +"+5*l;const u=i.player.passives[c]||0;return Er(c).name+"　"+u+" → "+(u+l)+" 级"}),n=t[0],s=i.owned(n),r=t.filter(c=>c===n).length,o=s?Uo(n,s.rank+r):rr[n]?"三次强化叠加":Pl(n,(i.player.passives[n]||0)+r),a=e.slice(1);return Ni(n,e[0],[o,...a].join("<br>"))}function oM(i){if(i.prompt==="level"&&i.bundles.length)return'<div class="bank"><small>Lv.'+(i.spent+2)+" — Lv."+(i.spent+1+i.levelCount)+"</small><h2>已攒满 3 级</h2><p>任选一组，三次强化一起生效</p></div>"+i.bundles.map(n=>rM(i,n)).join("");if(i.prompt==="evolve"){const n=bs[i.evolutions.length];return'<div class="mutate"><small>'+Re(n*Ft.kgUnits)+"　·　第 "+(i.evolutions.length+1)+" 次</small><h2>粪球进化</h2><p>任选一项，本局生效，不占武器槽</p></div>"+i.cards.map(s=>{const r=s,o=Vi[r],a=i.player.forms[r]+1;return Ni(s,o.name+(a===2?" · 强化":""),Ru(r,a),o.icon)}).join("")}const t=i.incoming;if(i.prompt==="fusion"){const n=Ft.fusions.find(o=>o.id===i.fusion),s=i.pair(n.id).map(o=>i.slots[o]),r=s[0].rank+s[1].rank-3;return'<h2>武器融合</h2><div class="parts">'+s.map(o=>"<span>"+Zi(o.kind)+Ee(o.kind).name+" "+Oi(o.rank)+"</span>").join("<b>+</b>")+'</div><div class="upgrade">'+Zi(n.id)+"<h3>"+n.name+" "+Oi(r)+"</h3><p>"+Uo(n.id,r)+"</p><small>"+n.effect+'</small></div><button class="cta" data-action="pick-fuse">融合并腾出一格</button>'+So("pick-later","稍后融合")}if(i.prompt==="swap"){const n=Ee(t);return"<h2>武器槽已满</h2><p>"+n.name+" · "+Uo(t,1)+"</p><small>"+n.effect+"</small>"+i.slots.map((s,r)=>s?Ni("swap"+r,"替换 "+Ee(s.kind).name+" "+Oi(s.rank),Uo(s.kind,s.rank)+(hr(s.kind)?"":" · 将失去融合效果"),s.kind):"").join("")+So("pick-xp",i.level===ct.xpByLevel.length?"换取 5 金币":"转为 8 经验")+So("pick-leave","留在原地")}const e=i.prompt==="box";return"<h2>"+(e?"补给箱":"升级 · Lv."+(i.spent+2))+"</h2><p>"+(e?"任选一项，重量不足可稍后再来":"选择一项强化")+"</p>"+i.cards.map(n=>sM(i,n)).join("")+(e?So("pick-leave","稍后再来"):"")}function aM(i){const t=Ft.fusions.map(n=>{const s=i.slots.find(l=>l?.kind===n.id),r=i.pair(n.id).length>0,o=n.pair.map(l=>{const h=i.owned(l);return Ee(l).name+(h?" "+Oi(h.rank):" "+Re(Ft.weapons.find(u=>u.id===l).needU))}).join(" + "),a=n.pair.find(l=>!i.owned(l)&&i.items.some(h=>h.kind===l&&!h.taken)),c=r?"fuse-"+n.id:a?"track-"+a:"";return'<button class="card" '+(!c||i.phase!=="farm"?"disabled":'data-action="'+c+'"')+">"+Zi(n.id)+"<span>"+n.name+(s?" "+Oi(s.rank):"")+"<small>"+o+"</small><small>"+n.effect+"</small></span><b>"+(r?"融合":s?"已装":a&&i.phase==="farm"?"寻路":"")+"</b></button>"}).join(""),e=Object.entries(i.player.passives).map(([n,s])=>"<small>"+Er(n).name+" "+Oi(s)+"　"+Pl(n,s)+"</small>").join("");return"<h2>融合配方</h2><p>两件都升到二星即可融合</p>"+t+"<h3>被动能力</h3>"+(e||"<small>升级时可选择，最多四种</small>")+'<button class="cta" data-action="back">'+(i.phase==="farm"?"继续战斗":"返回首页")+"</button>"}function cM(i){const t=bs[i.evolutions.length],e=Au.filter(n=>i.player.forms[n]).map(n=>{const s=i.player.forms[n];return'<div class="gene">'+Zi(Vi[n].icon)+"<span>"+Vi[n].name+" "+Oi(s)+"<small>"+Ru(n,s)+"</small></span></div>"}).join("");return"<h2>吞噬与进化</h2><p>"+Re(i.player.u)+"　·　"+(t?"下次进化 "+Re(t*Ft.kgUnits):i.player.frenzy?"暴走中":"1000 kg 暴走")+"</p><h3>当前体型 · "+Cu[i.player.band]+"</h3><small>微型时公鸡连续扑啄，落点变红后横移，或冲刺撞开它。长到小型会遇到羊群和领地首领，中型会引来牛群，巨型会引来拖拉机。按每波开始时的球径决定，受击缩小后也会降档。</small><h3>守住粪球</h3><small>开局 "+Re(ct.startU)+"，粪球受击会掉重、缩小。低于 "+Re(ct.minU)+" 就会散掉，刚好 "+Re(ct.minU)+" 仍能继续。吞食、撞碎物体或捡回粪块都能让球重新变大。</small>"+e+"<h3>攒满 3 级再选</h3><small>普通升级可以先攒着。满 3 级会暂停战斗，选一组就能获得全部三次强化。想提前升级可点武器栏上方的按钮或按 U。粪球进化、武器融合、开箱和换装都由你决定，单独保留到本局结束。</small><h3>撞飞与落地</h3><small>重击会让屎壳郎和球一起腾空，碰到实心障碍会停止后移。落地后可以继续移动。遇到牛群或拖拉机，侧闪或蓄满迎击可避免被撞飞。</small><h3>蓄力冲锋</h3><small>轻点冲刺。按住右下按钮或空格，用摇杆或方向键瞄准，松开后屎壳郎和粪球一起向前滚动，停在终点。球越大，轻点和蓄力冲得越远。开局轻点 0.3 米、蓄满 1.1 米，长大后蓄满最远 7 米，沿途可碾压敌人、打断冲锋。撞上无法撞碎的障碍会停下。</small><h3>牛群与拖拉机</h3><small>黄线会预判去向，红线锁定后立刻转向，冲刺起步可侧闪。也可以在黄线出现时按住蓄力，对准来袭方向蓄满松开。迎击能震伤周围敌人，立即重置冷却并增重。整场避开或击退来袭目标，还有额外奖励。</small><small>暴走也挡不住冲撞。撞散后，5 秒内滚过金光粪块最多能捡回一半损失。</small><h3>领地首领</h3><small>达到小型、开局满 20 秒且已在同一地形活动 7 秒后，首领会在突袭间隙出现。击败后需等 26 秒才能遇到下一位。击败可拿补给箱，每种首领每局仅可击败一次。离开过远会脱战。</small><small>牧场 · 金角羊王冲撞后震地。<br>松林 · 裂林獠王连续转向，狂暴后连冲三次。<br>赤岩坡 · 熔背蝎后喷洒毒液，穿过落点间隙。<br>湿地 · 深潭鳄王潜入水中，扑咬后会扫尾。</small><small>首领蓄势时能抵挡部分自动火力，满力球能打断冲锋。抓住破绽反击。粪球缩小时保留已有进化和武器。</small><h3>无界田野</h3><small>向任意方向滚动，穿过松林、赤岩坡和湿地。避开荆棘、冒火的裂口和减速的酸沼。红围巾公羊低头时，冲刺或蓄力冲锋可以把它击退。剩余 1 分钟时铁角王在附近出现。</small><h3>冰雹暴雨</h3><small>红圈收满前离开落点。冰雹会砸伤球体，蓝色积水会冲掉重量。雨中更容易打滑，拾取范围也会变大。</small><h3>田野食谱</h3><small>25 g 草垛　·　40 g 麦田　·　50 g 羊<br>"+Re(1e3)+" 散养牛和木车　·　"+Re(2e3)+" 栅栏、树和风车<br>100 kg 农舍和停放的拖拉机　·　1000 kg 暴走</small><small>冲刺或蓄力冲锋可提前撞碎物体，获得部分重量。大建筑至少需 10 kg。火药桶会连爆。三连撞剩余冷却减半，五连撞立即重置。</small><h3>地形首领</h3><small>球重达到 "+Re(1e3)+'、10 kg、100 kg、1000 kg 时，首领强度各升一档。球缩小后，下次出招会减弱。首领蓄势时，蓄满力撞向它可以打断新招。</small><small>羊群夹击时走绿色通道。十字荆棘要斜着躲。毒针齐射时冲过弹幕。死亡漩涡会吸住球，向外冲锋逃脱。</small><h3>中后期伏击</h3><small>一分钟后，球越大越容易遭到追击。猎隼黄圈变红时立刻变向，被抓住就掉头、冲刺或蓄力冲锋。巨鼹会沿前进方向连续破土两次，每次都要横移躲开。</small><h3>铁角震波</h3><small>铁角王收招时会震地。退到金圈外，或在波纹接近时冲刺、蓄力冲锋穿过。蓄满力打断铁角王冲锋，可以重置冲刺冷却。破甲后震波更快更重。</small><h3>进化机会</h3><small>50 g、1 kg、10 kg、100 kg 各选一次，可叠加两级。暴走后移动加速，碾压伤害提高一半。</small><button class="cta" data-action="back">'+(i.phase==="ready"?"返回首页":"继续战斗")+"</button>"}const ot=i=>document.getElementById(i),lM='<svg viewBox="0 0 40 40" fill="currentColor"><rect x="9" y="8" rx="3" width="8" height="24"/><rect x="23" y="8" rx="3" width="8" height="24"/></svg>',Su=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),bu=i=>(i/Wn).toFixed(2)+" 秒",sn=(i,t)=>'<div class="row">'+i+"<b>"+t+"</b></div>",hM={home:"冲线成功！",broken:"球撞碎了",caught:"被拖拉机追上了",timeout:"时间到了"};function rn(i,t,e="cta"){return'<button data-action="'+i+'" class="'+e+'">'+t+"</button>"}const Xa='<i class="coin"></i>';class uM{constructor(t){this.profile=t}profile;menu="";preview="";toast=0;duration=0;signals=[];state="";gain;comboUntil=0;hinted=!1;cash=-1;beltKey="";damage=[];bindBelt(t,e){Array.from(ot("belt").children).forEach((n,s)=>{let r=0;n.addEventListener("pointerdown",()=>r=performance.now()),n.addEventListener("click",()=>{const o=t(),a=o.slots[s];if(this.menu||o.mode==="downhill"||o.result)return;if(!a){e("recipes");return}const c=hr(a.kind),l=o.mate(a.kind);if(c&&o.pair(c.id).length){o.reopen(c.id),e("cards");return}l&&!o.owned(l)&&performance.now()-r>=380?(o.tracked=l,this.alert("寻找"+Ee(l).name+" · "+Ee(a.kind).name+"可合成"+c.name)):e("recipes")})})}reset(){this.gain=void 0,this.comboUntil=0,this.hinted=!1,this.state="",this.beltKey="",this.duration=0,this.damage=[],document.querySelectorAll(".pop,.spark").forEach(t=>t.remove());for(const t of this.signals)t.hidden=!0}message(t,e=2.35){ot("tip").textContent=t,this.duration=e}alert(t){clearTimeout(this.toast),ot("alert").textContent=t,this.toast=window.setTimeout(()=>ot("alert").textContent="",2400)}menuFor(t,e){const n=this.profile.data;if(this.menu=t,ot("shade").hidden=!t,ot("panel").className=t,!t){ot("alert").textContent="";return}const s=(o,a=!1)=>"<h2>"+o+"</h2>"+(a?'<button aria-label="关闭" class="circle close" data-action="back">×</button>':"");let r="";if(t==="settings"){r=s(e.phase==="ready"?"游戏设置":"已暂停",!0);for(const[o,a]of[["sound","游戏音效"],["vibrate","震动反馈"],["gesture","单手双推冲刺"],["low","省电画质"]])r+=rn(o,a+'<i class="toggle '+(n[o]?"on":"")+'"></i>',"setting");e.mode==="farm"&&(r+=rn("growth","吞噬与进化指南","link")+rn("recipes","融合配方与被动能力","link")),n.gesture&&(r+="<small>快速回中再向同一方向推满即可冲刺</small>"),r+=rn("back",e.phase==="ready"?"返回首页":"继续游戏"),e.phase!=="ready"&&(r+=rn("quit","退出本局","link"))}if(t==="quit"&&(r=s("退出本局？")+"<p>本局不会获得金币</p>"+rn("back","继续游戏")+rn("reset","确认退出","link")),t==="cards"&&(r=oM(e),e.bundles.length||(r+=rn("resume","继续战斗 · 保留选择","link"))),t==="growth"&&(r=cM(e)),t==="recipes"&&(r=aM(e)),t==="skins"){const o=ko.find(a=>a.id===this.preview);r=s("甲壳衣橱",!0)+'<div class="funds">'+Xa+n.coins+'</div><div class="samples">';for(const a of ko){const c=nr[a.id];r+=rn("preview-"+a.id,'<i style="--c:'+("#"+c[0].toString(16).padStart(6,"0"))+";--d:#"+c[1].toString(16).padStart(6,"0")+'"></i>'+a.name,"shell "+(this.preview===a.id?"selected":""))}r+="</div>"+rn("wear",this.preview===n.skin?"已装备":n.unlocked.includes(this.preview)?"装备":Xa+o.coins+" 解锁并装备")}if(t==="result"&&e.result){const o=e.result;if(o.mode==="farm"){const a=Or[o.cause]??Hs[o.cause]?.[0]??o.cause,c=o.loadout.map(l=>l?"<span>"+Zi(l.kind)+Ee(l.kind).name+" "+l.rank+" 星</span>":"").join("");r=s(o.end==="won"?"击败铁角王！":o.end==="fallen"?"粪球散了！":"时间到了")+"<p>生存 "+Su(o.sec)+"　·　Lv."+o.level+(a?"　·　败于"+a:"")+'</p><div class="finalSet">'+c+"</div>"+sn("击杀",String(o.kills))+sn("吞噬 / 撞碎",o.stats.eaten+" / "+o.stats.smashed)+sn("蓄力冲锋 / 最高连撞",o.stats.rushes+" / "+o.stats.best)+sn("迎击成功 / 被撞",o.stats.counters+" / "+o.stats.crashes)+sn("完成事件 / 区域首领",o.stats.events+" / "+o.stats.guardians)+sn("累计掉重",vs(o.stats.lostGrams))+(o.forms.length?sn("进化",Array.from(new Set(o.forms)).map(l=>Vi[l].name).join(" · ")):"")+sn("最终重量",Re(o.u)+(o.end==="fallen"?"，低于 "+Re(ct.minU):""))+sn("田野最佳",Re(n.farmBest))}else{const a=o.end==="home",c=a?o.hits?"完赛用时":"零碰撞完赛":"已跑路程",l=a?(o.elapsed/Wn).toFixed(2)+" <small>秒</small>":o.meters+" <small>m</small>";r=s(hM[o.end])+"<p>"+c+"</p><strong>"+l+"</strong>"+sn("最快完赛",n.downhillBestTicks?bu(n.downhillBestTicks):"暂未完赛")+sn("金草团",o.bonus+" / "+oe.gates.length)+sn("碰撞",o.hits+" / "+oe.maxHits)}r+=sn("获得金币",Xa+" +"+o.coins)+rn("replay",o.mode==="farm"?"再来一局":"再跑一次")+rn("reset","返回首页","link")}this.profile.failed&&(r+=rn("save","存档写入失败，点击重试","link")),ot("panel").innerHTML=r,ot("panel").scrollTop=0,ot("panel").dataset.choice=e.prompt}event(t,e,n){const s=t.kind,r=e.mode==="farm"?Hi(t.afterU)-Hi(t.afterU-t.delta):t.delta*100,o=vs(r);s==="region"&&this.message(Kl[t.delta].join(" · "),2.4);const a=t.source;if(s==="guardian"&&this.message(Ti[a]+"出没 · "+Zl[a],2.4),s==="guardianTell"&&this.message(Yl[a]+" · 蓄满撞首领可打断",1.45),s==="repulsed"&&this.message("击退"+Or[a]+"！",.85),s==="enrage"&&this.message(Ti[a]+"狂暴！",1.4),s==="trophy"&&this.message("击败"+Ti[a]+" · 拾取补给箱",2.5),s==="retreat"&&this.message(Ti[a]+"离开了",1.2),s==="erode"&&t.source==="wash"&&this.message("雨水冲刷  "+o+" · 离开积水",1.12),s==="ouch"&&t.source in Or&&(this.comboUntil=e.tick+65,ot("combo").textContent=(e.world.chief?.id===t.id?e.world.chief.name:Or[t.source])+"  "+o,ot("combo").classList.add("impact")),(s==="eat"||s==="smash")&&this.message((s==="smash"?"撞碎":"吞下")+ci[t.source].name+"　+"+o,.95),s==="locked"&&this.message(ci[t.source].name+"需 "+Re(t.delta)+(t.delta<=2e3?" · 可以撞碎":""),1.18),s==="evolved"&&this.message(Vi[t.source].name+"进化成功",1.4),s==="frenzy"&&this.message("1000 kg 暴走！移速和碾压伤害提升"),s==="counter"&&this.message(t.source==="king"?"完美反击！冲刺已就绪":"完美反击！招式已打断",1.28),s==="throwoff"&&this.message("甩掉猎隼！",1.2),s==="evade"&&this.message(t.source==="quake"?"躲过震波！":t.source==="hawk"?"猎隼扑空！":"避开破土！",.78),s==="rushEnd"&&t.delta>=3&&this.message(t.delta>=5?"五连撞 · 冲锋已就绪":"三连撞 · 剩余冷却减半",1.35),s==="blocked"&&this.message("撞上障碍！",.65),s==="reward"&&this.message("事件完成 · "+Hs[t.source][0]+(t.delta?"　+"+o:""),1.33),s==="stolen"&&this.message("丢失 "+vs(-r)+" · 追上夺回",1.4),s==="robbed"&&!e.events.some(c=>c.kind==="stolen")&&this.message("粮袋被抢！追上拿补给",1.35),(s==="spill"||s==="sidestep"||s==="repel")&&(this.comboUntil=e.tick+(s==="spill"?84:61),ot("combo").textContent=s==="spill"?(t.source==="tractor"?"拖拉机":t.source==="rams"?"羊群":"牛群")+"  "+o:s==="sidestep"?"极限侧闪！":"迎击成功  +"+o,ot("combo").classList.toggle("impact",s==="spill")),s==="combo"&&!e.events.some(c=>c.kind==="repel"||c.kind==="spill")&&(ot("combo").classList.remove("impact"),this.comboUntil=e.tick+61,ot("combo").textContent=t.delta+" 连撞！"),s==="hit"){const c=this.damage.find(l=>l.id===t.id&&l.until-e.tick>22);c?c.n+=t.delta:this.damage.push({x:t.x,z:t.z,id:t.id,n:t.delta,until:e.tick+30,priority:t.source==="king"||t.source==="horn"});return}if(s==="kill"&&t.delta&&!n.low&&document.querySelectorAll(".spark").length<8){const c=n.project(t.x,.23,t.z),l=document.createElement("i");l.className="spark",l.style.left=c.x+"px",l.style.top=c.y+"px",ot("hud").append(l),l.onanimationend=()=>l.remove()}if(!(s==="ouch"&&t.source)){if(["pickup","hen","bonus","ouch"].includes(s)){if(t.delta>0&&this.gain&&e.tick-this.gain.tick<13&&this.gain.el.isConnected){this.gain.total+=r,this.gain.el.textContent="+"+vs(this.gain.total);return}const c=document.createElement("div");t.delta>0&&(this.gain={tick:e.tick,total:r,el:c}),c.className="pop"+(t.delta<0?" hurt":""),c.textContent=(t.delta>0?"+":"")+o,ot("hud").append(c),c.onanimationend=()=>c.remove()}if(s==="attach"){const c=Ee(t.source);this.message(c.name+" · "+(t.source==="hen"?"自动投蛋，跟箭头找蜂窝":t.source==="hive"?"自动派蜂，点武器槽查看融合":c.effect),t.source==="hive"?2.4:1.85),t.source==="hen"&&e.items.some(l=>!l.taken&&l.kind==="hive")&&(e.tracked="hive")}s==="need"&&this.message("还差 "+Io(t.afterU,t.delta),.85),s==="fuse"&&this.message("融合成功 · "+Ee(t.source).name),s==="star"&&this.message(Ee(t.source).name+" · "+t.delta+" 星",1.1),s==="bundle"&&this.message("已获得 "+t.delta+" 项强化",1.15),s==="king"&&this.message("铁角王出战 · 蓄满迎击冲锋",2.5),s==="break"&&this.message("铁角王破甲 · 小心连续冲锋"),s==="warning"&&this.message("拖拉机快追上了！"),s==="elite"&&this.message("独角仙出现 · 击败后掉落补给箱"),s==="patch"&&this.message("草粪团出现 · "+(t.x<-1?"西侧":t.x>1?"东侧":"北侧")+"田野",1.5),s==="support"&&this.message("补给指引 · "+Ee(t.source).name),s==="kill"&&t.source==="horn"&&(this.message("独角仙倒下 · 滚向补给箱"),e.tracked="box"),s==="volley"&&this.message("冲刺齐射",.64)}}update(t,e,n){const s=t.player,r=t.phase==="ready",o=t.phase==="escape",a=t.phase==="farm";this.state!==t.phase&&(this.state=t.phase,document.body.dataset.state=t.phase,ot("pause").innerHTML=lM,ot("pause").setAttribute("aria-label",r?"设置":"暂停"),r&&(ot("farmNote").textContent="无限地图 · "+Ft.clock.endSecond/60+" 分钟",ot("raceNote").textContent=this.profile.data.downhillBestTicks?"最佳 "+bu(this.profile.data.downhillBestTicks):oe.lengthM+" 米 · 30 秒")),this.cash!==this.profile.data.coins&&(this.cash=this.profile.data.coins,ot("cash").textContent=String(this.cash));const c=(O,Q)=>{O.textContent!==Q&&(O.textContent=Q)},l=ot("timer").lastElementChild,h=Su(t.remaining);l.textContent!==h&&(l.innerHTML=h.slice(0,3)+"<span>"+h.slice(3)+"</span>"),ot("timer").classList.toggle("late",a&&t.remaining<=10);const u=ct.xpByLevel,f=u[t.level-1],d=u[t.level],g=!d,x=o?Math.ceil(Math.max(0,oe.lengthM-t.s-1e-8))+" m":g?"MAX":"Lv."+t.level;c(ot("level"),x),c(ot("mass"),o?s.u/Ft.kgUnits+" kg":Re(s.u));const m=a&&s.u<=ct.startU&&(t.stats.lostU>0||t.tick>=ct.firstProtectSec*Wn);ot("mass").classList.toggle("fragile",m),ot("mass").classList.toggle("losing",a&&s.hit>0);const p=o?t.s/oe.lengthM:g?1:(t.xp-f)/(d-f);ot("weight").firstElementChild.style.width=It(p*100,0,100)+"%";const M=o?"剩余 "+x:g?"MAX":t.xp-f+" / "+(d-f)+" XP";c(ot("weight").lastElementChild,M),ot("weight").title=M;const y=t.world.chief,_=t.horde.king??y;ot("king").hidden=!a||!_,a&&_&&(c(ot("king").firstElementChild,(y?y.name+" · "+y.label:"铁角王 · "+(_.phase===1?"重甲":"破甲"))+"　"+Math.max(0,_.hp)+" / "+_.max),ot("king").lastElementChild.firstElementChild.style.width=Math.max(0,_.hp/_.max*100)+"%"),ot("king").classList.toggle("fury",y?.phase===2);const A=t.hunts.current;if(ot("region").hidden=!a||e.fixture||!!_||!!t.encounters.active||!!A,!ot("region").hidden){const O=Qa[t.world.land];c(ot("region"),Cu[s.band]+" · "+Kl[t.world.land][0]+" · "+(t.world.conquered(O)?"已击败"+Ti[O]:Ti[O]+"领地"))}ot("lights").hidden=!o||!t.countdown,t.countdown&&c(ot("lights").firstElementChild,String(Math.ceil(t.countdown/Wn)));const T=t.phase+t.slots.map(O=>O?O.kind+O.rank:"_").join();T!==this.beltKey&&(this.beltKey=T,Array.from(ot("belt").children).forEach((O,Q)=>{const ht=t.slots[Q],wt=ht?.kind||(r?["hen","hive"][Q]:""),K=hr(wt),ut=!!K&&t.pair(K.id).length>0,_t=wt?Ee(wt).name+(ht?" "+ht.rank+" 星":"")+(ut?" · 点击融合":" · 查看配方"):"查看融合配方";O.setAttribute("title",_t),O.setAttribute("aria-label",_t),O.className=wt?ut?"paired":K?"":"fused":"empty",O.innerHTML=wt?Zi(wt)+'<span class="dots">'+"<i></i>".repeat(ht?.rank||2)+"</span>":""}));const R=a&&s.wind>=Gi,U=qo(s),b=t.encounters.active;ot("growth").hidden=!a||e.fixture;const w=a&&!e.fixture&&!this.menu&&!s.wind&&!s.rush&&!s.recoil?t.pendingCount:0;if(ot("upgrade").hidden=!w,w){const O=t.held?t.held.type==="box"?"补给箱":"换装":w>t.growthCount?"融合":t.evolutionCount?"进化":"";c(ot("upgrade").lastElementChild,t.levelCount?(O?O+" · ":"")+"升级 "+t.levelCount+"/"+si:(O==="补给箱"?O:"可"+O)+" ×"+w)}const L=bs[t.evolutions.length];c(ot("growth").lastElementChild,L?t.unlocked>t.evolutions.length?"准备进化":"进化 "+Re(L*Ft.kgUnits):s.frenzy?"暴走中":"暴走 1000 kg"),ot("combo").hidden=!a||t.tick>=this.comboUntil;const N=y?.skill;ot("encounter").hidden=!a||!b&&!A&&!y;const B=t.encounters.rooster,G=t.encounters.traffic.charge,W=G?.phase==="tracking";if(ot("encounter").classList.toggle("alarm",A?t.tick>=A.lock&&!A.dodged:!!G&&!W&&!G.outcome||!!N||!!(B&&t.tick>=B.lock&&t.tick<=B.at)),A){const O=A,Q=O.held,ht=O.kind==="quake",wt=xt(O,s),K=O.at-t.tick+(ht?Math.ceil(As*Math.min(1,wt/zo)):0),ut=O.resolved!==void 0?O.kind==="mole"&&O.round===1?"还有一击 · 准备横移":O.dodged?"成功避开":"粪球受损":Q?"急转掉头或冲刺甩开！":ht?wt>zo?"已在波圈外":K<=12&&!s.cooldown?"现在冲刺！":"退到圈外或冲刺穿波":O.kind==="hawk"?t.tick<O.lock?"黄圈跟踪 · 等变红":"立刻变向躲开红圈！":"横移离开裂缝！";c(ot("encounter").firstElementChild,Q?"鹰爪撕扯":Ud[O.kind]),c(ot("encounter").children[1],ut),c(ot("encounter").lastElementChild,Q?"剩"+Q.remaining+"次":O.kind==="mole"?O.round+" / 2":O.resolved!==void 0?"":(Math.max(1,Math.ceil(K*10/Wn))/10).toFixed(1)+"s")}else if(B)c(ot("encounter").firstElementChild,Hs.rooster[0]),c(ot("encounter").children[1],t.tick>B.at?"冲刺撞开公鸡":t.tick>=B.lock?"离开红圈！":"黄圈预判 · 等变红"),c(ot("encounter").lastElementChild,B.pass+" / "+B.total);else if(y&&!G&&b!=="storm"){const O=y.mode==="tell"||y.mode==="charge"?y.tier:wo(s.u);c(ot("encounter").firstElementChild,"强度 "+(O+1)+"/5"),c(ot("encounter").children[1],N?Yl[y.kind]:y.mode==="recover"?"趁破绽反击":Zl[y.kind]),c(ot("encounter").lastElementChild,N&&t.tick<N.at?(Math.ceil((N.at-t.tick)*10/Wn)/10).toFixed(1)+"s":y.phase===2?"狂暴":"")}else if(b){const O=Hs[b];c(ot("encounter").firstElementChild,O[0]);const Q=G?G.outcome==="hit"?"快捡回金光粪块":G.outcome==="counter"?"迎击成功 · 冷却重置":G.outcome==="evaded"?"成功闪避":W?s.cooldown?"黄线预判 · 等变红":"瞄准来向 · 长按蓄力":R?U===1?"松开迎击！":"蓄满后松开":s.rush?"迎面冲撞":"路线锁定 · 立即变向！":O[1];c(ot("encounter").children[1],Q),c(ot("encounter").lastElementChild,G?G.pass+" / "+G.total:Math.ceil((t.encounters.until-t.tick)/60)+"s")}ot("bootLabel").hidden=!a||e.fixture,c(ot("bootLabel"),s.recoil?"被撞飞！":R?U>=1?"满力 · "+ur(s.r,U).toFixed(1)+" 米":"松开冲锋 "+ur(s.r,U).toFixed(1)+" 米":s.rush?"向前滚动！":s.cooldown?"冷却中":"长按蓄力"),ot("boost").title=a?"轻点冲刺，长按空格或按钮蓄力，松开冲锋":"冲刺 · 空格",ot("boost").setAttribute("aria-label",ot("boost").title),ot("boost").classList.toggle("charging",R);const Y=ot("boost").lastElementChild;Y.style.display=s.cooldown||t.slow?"grid":"none",(s.cooldown||t.slow)&&c(Y,(Math.ceil(Math.max(s.cooldown,t.slow)/6)/10).toFixed(1)),ot("boost").classList.toggle("lit",a&&!R&&s.charge>=1),ot("boost").style.setProperty("--fill",(R?U*360:a?s.charge*360:0)+"deg"),ot("edges").classList.toggle("storm",a&&s.rainy),ot("edges").classList.toggle("danger",o&&t.danger||a&&s.hit>0),c(ot("route"),o?"金草团 "+t.bonus.size+" / "+oe.gates.length+`
碰撞 `+t.hits+" / "+oe.maxHits:""),a&&!this.menu&&(t.tick||this.message("滑动推球 · 先吃到 20 g",1.3),m&&(s.hit||this.duration<=0)&&this.message("快吞食！低于 "+Re(ct.minU)+" 就会散掉",1.2),t.tick>0&&t.tick<=6&&!this.profile.data.taught&&this.message("沿着粪团滚到 20 g，再找母鸡",1.8),s.charge>=1&&!t.fire.volleys&&this.duration<=0&&!this.hinted&&t.slots.some(Boolean)&&(this.hinted=!0,this.message("蓄力已满 · 靠近敌人冲刺齐射",2.15))),this.duration-=n,a&&t.tick>=540&&t.tick<=544&&t.slots.some(Boolean)&&!t.stats.rushes&&this.message("长按冲刺或空格，瞄准后松开冲锋",2.9),ot("tip").hidden=this.duration<=0||r||R;let $=0;const D=(O,Q,ht,wt,K=1,ut=0)=>{if(ht<0||ht>e.w||wt<0||wt>e.h)return;if(!this.signals[$]){const q=document.createElement("span");ot("signals").append(q),this.signals.push(q)}const _t=this.signals[$++];_t.hidden=!1,_t.className=O,c(_t,Q),_t.style.left=ht+"px",_t.style.top=wt+"px",_t.style.rotate=ut+"rad",_t.style.setProperty("--hp",Math.max(0,K)*100+"%")};if(a){const O=e.project(s.x,s.r,s.z);if(!e.fixture&&G&&!G.outcome){const K=G.at(0),ut=e.project(K.x,G.kind==="tractor"?2.2:1.32,K.z);D("incoming"+(W?" tracking":""),"!",It(ut.x,19,e.w-19),It(ut.y,e.h*.23,e.h*.84))}for(const K of t.world.engaged){if(K.hp<=0||K.guardian||K.mode==="emerge")continue;const ut=K.submerged?K.end:K,_t=e.project(ut.x,K.submerged?.5:1.34,ut.z);_t.y<e.h*.17||_t.y>e.h*.83||(K.mode==="tell"?D("beastAlert",K.name+" · "+(K.submerged?"扑咬":K.kind==="scorpion"?"喷毒":"冲撞"),It(_t.x,45,e.w-45),_t.y):K.hp<K.max&&D("hp foe","",_t.x,_t.y,K.hp/K.max))}for(const K of t.horde.list)if(K.kind==="horn"){const ut=e.project(K.x,.91,K.z);D("hp foe","",ut.x,ut.y,K.hp/K.max)}for(const K of t.items){if(K.taken||K.reserved||K.type==="food"||K.type==="animal"&&xt(s,K)>s.r+2.1)continue;const ut=e.project(K.x,K.kind==="rod"?1.21:K.kind==="hen"?.41:.68,K.z);ut.x<28||ut.x>e.w-28||ut.y<.135*e.h||ut.y>.85*e.h||K.type==="animal"&&s.u>=K.need||(s.u<K.need?D("need",Re(K.need),ut.x,ut.y):(K.type==="box"||K.kind===t.tracked||xt(K,s)<3.15)&&D("need good",K.type==="box"?"补给箱":Ee(K.kind).name,ut.x,ut.y))}if(!e.fixture&&!G&&!s.rainy&&!y){const K=t.harvest.nearby(s,s.r+2.45).filter(ut=>Di(ut)>=250&&ut.kind!=="keg").sort((ut,_t)=>xt(ut,s)-xt(_t,s));for(const ut of K.slice(0,2)){const _t=e.project(ut.x,Math.min(ut.size*1.5,1.42),ut.z);_t.y<e.h*.18||_t.y>e.h*.78||_t.x<42||_t.x>e.w-42||D("need "+(s.u>=Di(ut)?"good":""),ci[ut.kind].name+(s.u>=Di(ut)?" · 可吞":" "+Re(Di(ut))),_t.x,_t.y)}}const Q=!e.fixture&&!R&&!t.tracked?t.starterTarget:void 0;if(Q?.type==="food"){const K=e.project(Q.x,.075,Q.z);K.x>32&&K.x<e.w-32&&K.y>e.h*.22&&K.y<e.h*.78&&xt(s,Q)>s.r+.29&&D("need good","+"+Io(s.u,Q.gain),K.x,K.y-10)}const ht=t.encounters.target,wt=(y?.submerged?{...y.end,kind:y.kind}:y)??(ht?{...ht,kind:"visitor"}:null)??Q??t.items.filter(K=>K.kind===t.tracked&&!K.taken&&!K.reserved).sort((K,ut)=>xt(K,s)-xt(ut,s))[0]??t.horde.list.find(K=>K.kind===t.tracked)??_;if(wt){const K=e.project(wt.x,wt===Q?.075:.21,wt.z);if(K.x<25||K.x>e.w-25||K.y<.16*e.h||K.y>.83*e.h){const ut=Math.atan2(K.y-O.y,K.x-O.x),_t=Math.cos(ut),q=Math.sin(ut),tt=Math.min((_t<0?O.x-24:e.w-O.x-24)/Math.abs(_t),(q<0?O.y-e.h*.17:e.h*.8-O.y)/Math.abs(q));D("guide","➤",O.x+_t*tt,O.y+q*tt,1,ut);const Mt=(wt.kind==="visitor"&&b?Hs[b][0]:void 0)??(y?.kind===wt.kind?y.name:void 0)??(Q?.type==="food"?"吞食":void 0)??Ee(wt.kind)?.name??{king:"铁角王",horn:"独角仙",box:"补给箱"}[wt.kind];Mt&&D("need",Mt,It(O.x+_t*tt,31,e.w-31),O.y+q*tt+(q>.3?-20:24))}}this.damage=this.damage.filter(K=>t.tick<K.until);for(const K of this.damage.sort((ut,_t)=>Number(_t.priority)-Number(ut.priority)||_t.n-ut.n).slice(0,6)){const ut=e.project(K.x,K.priority?1.28:.55,K.z);ut.y>.15*e.h&&D("number",String(K.n),ut.x,ut.y-(30-K.until+t.tick)*.87)}}for(;$<this.signals.length;$++)this.signals[$].hidden=!0}}const wu="beetleRoll.v2.save",Jc=ko.map(i=>i.id),Eu=()=>({version:2,coins:0,unlocked:[Jc[0]],skin:Jc[0],runs:0,fieldStarts:0,layout:-1,downhillRuns:0,downhillBestTicks:0,wins:0,farmBest:0,bestTime:0,trial:"",credited:[],sound:!0,vibrate:!1,low:!1,gesture:!0,taught:!1});class fM{constructor(t){this.disk=t;try{const e=t.getItem(wu);if(!e){const s=JSON.parse(t.getItem("beetleRoll.save.v1")||"null");if(s)for(const r of["sound","vibrate"])typeof s[r]=="boolean"&&(this.data[r]=s[r]);return}const n={...Eu(),...JSON.parse(e)};if(n.version!==2||!Array.isArray(n.credited)||!Array.isArray(n.unlocked)||!Jc.includes(n.skin)||!n.unlocked.includes(n.skin)||![n.coins,n.runs,n.farmBest,n.wins,n.bestTime,n.downhillBestTicks,n.downhillRuns,n.fieldStarts].every(s=>Number.isSafeInteger(s)&&s>=0)||!Number.isInteger(n.layout)||n.layout<-1||n.layout>=Ht.layouts.length)throw Error("invalid save");delete n.autoUpgrade,this.data=n}catch{this.failed=!0}}disk;data=Eu();failed=!1;get next(){return(this.data.layout+1)%Ht.layouts.length}begin(t){this.data.layout=t,this.data.fieldStarts++,this.commit()}commit(){try{this.disk.setItem(wu,JSON.stringify(this.data)),this.failed=!1}catch{this.failed=!0}return!this.failed}reward(t,e){const n=this.data;return!t||n.credited.includes(t)?!1:(n.credited=[t,...n.credited.slice(0,63)],n.runs++,n.coins+=e.coins,e.mode==="farm"?(n.farmBest=Math.max(n.farmBest,e.u),n.bestTime=Math.max(n.bestTime,e.sec),e.end==="won"&&n.wins++):(n.downhillRuns++,e.end==="home"&&(!n.downhillBestTicks||e.elapsed<n.downhillBestTicks)&&(n.downhillBestTicks=e.elapsed)),this.commit(),!0)}wear(t){const e=this.data;if(!e.unlocked.includes(t)){const n=ko.find(s=>s.id===t);if(!n||n.coins>e.coins)return!1;e.coins-=n.coins,e.unlocked.push(t)}return e.skin=t,this.commit(),!0}}const dM=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];class pM{constructor(t,e,n,s,r,o){this.pad=t,this.race=o;const a=c=>{if(c.pointerId!==this.left)return;const l=t.clientWidth*.38,h=(c.clientX-this.origin.x)/l,u=(c.clientY-this.origin.y)/l,f=Math.hypot(h,u);this.stick=Bl(h,u),this.knob(h/Math.max(1,f),u/Math.max(1,f)),f<=.12&&this.last&&this.back===-1/0&&(this.back=c.timeStamp),f>=.9&&(this.gesture&&this.last&&c.timeStamp-this.back<280&&(this.last.x*h+this.last.z*u)/f>Math.cos(Math.PI/6)&&(this.dash=!0),this.last={x:h/f,z:u/f},this.back=-1/0)};window.addEventListener("pointerdown",c=>{if(r(),!n()||c.button!==0)return;const l=c.target;if(l.closest("button")){if(l.closest("#boost")){if(this.right!==-1)return;this.right=c.pointerId,this.race()&&(this.dash=!0),e.setPointerCapture(c.pointerId)}return}if(this.left!==-1)return;this.left=c.pointerId,l.setPointerCapture(this.left);const h=t.getBoundingClientRect();this.origin=t.contains(l)?{x:h.left+h.width/2,y:h.top+h.height/2}:{x:c.clientX,y:c.clientY},a(c)}),window.addEventListener("pointermove",a),window.addEventListener("pointerup",c=>{this.right===c.pointerId&&(this.right=-1,!this.race()&&!this.keys.has("Space")&&(this.dash=!0)),c.pointerId===this.left&&(this.last&&(this.back=c.timeStamp),this.left=-1,this.stick={x:0,z:0},this.knob(0,0))}),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("keydown",c=>{if(!(c.ctrlKey||c.metaKey||c.altKey)){if(r(),c.code==="Escape"&&!c.repeat){s();return}!n()||!dM.includes(c.code)||(c.preventDefault(),!c.repeat&&(this.keys.add(c.code),c.code==="Space"&&this.race()&&(this.dash=!0)))}}),window.addEventListener("keyup",c=>{this.keys.delete(c.code)&&c.code==="Space"&&this.right===-1&&!this.race()&&(this.dash=!0)})}pad;race;keys=new Set;left=-1;origin={x:0,y:0};stick={x:0,z:0};dash=!1;right=-1;canceled=!1;last;back=-1/0;gesture=!0;knob(t,e){const n=this.pad.firstElementChild;n.style.transform="translate("+t*64+"%,"+e*64+"%)"}read(){const t=(c,l)=>+(this.keys.has(c)||this.keys.has(l)),e=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=e||n?Bl(e,n):this.stick;this.left===-1&&this.knob(s.x,s.z);const r=this.dash;this.dash=!1;const o=!this.race()&&(this.right!==-1||this.keys.has("Space")),a=this.canceled;return this.canceled=!1,{...s,dash:r&&!o,hold:o,cancel:a}}clear(){this.canceled=!0,this.right=-1,this.left=-1,this.last=void 0,this.back=-1/0,this.keys.clear(),this.stick={x:0,z:0},this.knob(0,0),this.dash=!1}}class mM{ctx;volume;sound=!0;vibrate=!1;last=-1;chicken=new Map;enable(){!this.sound||!window.AudioContext||(this.ctx||(this.ctx=new AudioContext,this.volume=this.ctx.createGain(),this.volume.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}mute(t){this.volume&&(this.volume.gain.value=t?0:1)}chirp(t,e,n,s="sine",r=0,o=.12){const a=this.ctx;if(!a||!this.volume||!this.sound)return;const c=a.createOscillator(),l=a.createGain(),h=a.currentTime+r;c.type=s,c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+n),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(o,h+.008),l.gain.exponentialRampToValueAtTime(1e-4,h+n),c.connect(l),l.connect(this.volume),c.start(h),c.stop(h+n+.02)}play({kind:t,delta:e,id:n,source:s}){if(this.vibrate&&(e<0||t==="warning"||t==="raidLock"||t==="dash"||t==="rush")&&navigator.vibrate?.(e<0?45:18),!this.ctx||!this.sound)return;const r=this.ctx.currentTime;if(t==="thunder")this.chirp(167,40,.68,"sawtooth",0,.078),this.chirp(104,29,.66,"triangle",.17,.22);else if(t==="guardian"||t==="enrage")this.chirp(154,43,.62,"sawtooth",0,.085),this.chirp(94,46,.5,"triangle",.24,.21);else if(t==="hunt"||t==="huntLock")if(s==="hawk")this.chirp(1640,450,t==="hunt"?.48:.21,"triangle",0,.14);else for(let o=0;o<3;o++)this.chirp(s==="mole"?186:104,40,.22,"triangle",.15*o,.24);else if(t==="throwoff"||t==="evade")this.chirp(320,1060,.16,"sine",0,.09);else if(t==="guardianStrike")this.chirp(s==="scorpion"?1340:160,53,.38,"triangle",0,.26);else if(t==="beastTell"||t==="guardianTell")if(s==="scorpion")for(let o=0;o<4;o++)this.chirp(1300,340,.08,"sawtooth",o*.057,.034);else if(s==="croc")for(let o=0;o<4;o++)this.chirp(91+o*42,406,.15,"sine",o*.1,.132);else s==="boar"?this.chirp(135,55,.41,"sawtooth",0,.075):this.chirp(390,250,.28,"square",0,.039);else if(t==="raidLock")for(const o of s==="tractor"?[164,208]:[234,291])this.chirp(o,o*.89,.38,"sawtooth",0,.051);else if(t==="approach"||t==="encounter"&&["herd","tractor"].includes(s))this.chirp(158,280,.24,"triangle",0,.22),this.chirp(158,280,.24,"triangle",.19,.22);else if(t==="fallen")this.chirp(179,36,.36,"triangle",0,.23),this.chirp(97,40,.28,"sawtooth",.08,.06);else if(t==="ouch"&&s!=="herd"&&s!=="tractor")this.chirp(105,43,.12,"triangle",0,.22);else if(t==="repel"||t==="spill")this.chirp(162,33,.49,"triangle",0,.32),this.chirp(t==="repel"?830:98,54,.27,"sawtooth",.01,.088);else if(t==="rush"||t==="smash"||t==="eat"||t==="blocked")this.chirp(t==="rush"?275:144,31,.24,"triangle",0,.23),this.chirp(164,51,.11,"sawtooth",.026,.04);else if(t==="encounter"||t==="mutation"||t==="evolved"||t==="primed")this.chirp(413,1030,.18,"triangle"),this.chirp(850,1430,.16,"sine",.11,.072);else if(t==="horn"||t==="warning")for(const o of[221,279])this.chirp(o,o*.94,.6,"sawtooth",0,.059);else if(t==="hen"||t==="warn-hen"){if(r-(this.chicken.get(n)??-2)<1.5)return;this.chicken.set(n,r);for(let o=0;o<3;o++)this.chirp(510+o*60,282,.13,"triangle",o*.099)}else if(t==="dash")this.chirp(114,726,.349,"triangle");else if(t==="home"||t==="won")this.chirp(183,41,.49,"triangle"),this.chirp(1490,1380,.55,"sine",.11);else if(t==="fuse"||t==="star"||t==="attach")this.chirp(312,1060,.13,"triangle",0,.08),this.chirp(960,510,.22,"sine",.08,.05);else if(t==="tell"||t==="king")this.chirp(81,179,.49,"sawtooth",0,.038);else if(t==="volley"||t==="break")this.chirp(201,31,.29,"triangle",0,.21);else if(t==="fire"||t==="salvo"||t==="hit"){if(r-this.last<.08)return;this.last=r,s==="hive"||s==="venom"?this.chirp(206,157,.23,"sawtooth",0,.018):this.chirp(t==="hit"?195:514,89,.078,"triangle",0,.055)}else t==="cow"?this.chirp(1342,1210,.36):t.startsWith("warn-")?this.chirp(203,129,.35,"triangle"):e<0||["broken","timeout","caught","bump"].includes(t)?this.chirp(242,51,.36,"sawtooth",0,.06):e>0&&r-this.last>.08&&(this.chirp(378,968,.158),this.last=r)}}const gM=new URLSearchParams(location.search),Ce=new fM({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),ne=new uM(Ce),Un=new mM,Of=new yd,Bf=()=>Ft.seed+Math.floor(Math.random()*1e8);let Zt=new tl(Ce.data.fieldStarts?Bf():Ft.seed,"farm",Ce.next),Hf="",Do=0,qe=0,Ya=!1,Bi=!1,Vf=0,zs=!1,Qc=!0,bn;try{bn=new iM(ot("game"))}catch(i){throw ot("shade").hidden=!1,ot("panel").textContent="无法启动 3D 画面。请在支持 WebGL 2 的浏览器中开启硬件加速并刷新。",i}const Ll=new pM(ot("stick"),ot("boost"),()=>!ne.menu&&!Bi&&!qe&&!zs,Wf,()=>Un.enable(),()=>Zt.mode==="downhill");function Gf(){const i=Ce.data;Ll.gesture=i.gesture,Un.sound=i.sound,Un.vibrate=i.vibrate,Un.mute(!i.sound||Bi),bn.low!==i.low&&bn.quality(i.low)}function Ur(){Ll.clear(),Zt.player.wind=0,Do=0,Of.clear()}function we(i){Ur(),Qc=!0,i==="cards"&&(Vf=performance.now()+(Zt.bundles.length?380:175)),ne.menuFor(i,Zt)}function Wf(){qe||zs||Zt.phase==="result"||ne.menu==="cards"&&!Zt.defer()||we(ne.menu?"":"settings")}function Dr(i="farm"){Zt.phase!=="ready"||ne.menu||(Zt.mode!==i&&(Zt=new tl(Zt.seed,i),ne.reset(),bn.span=0,Ur()),ne.alert(""),Hf=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),Zt.start(),i==="farm"&&ne.message(Ce.data.taught?"滚到 20 g，再追母鸡":"滑动推球",2.2))}function xM(i=!1){const t=i?Zt.mode:"farm";Zt=new tl(Bf(),t,Ce.next),ne.reset(),we(""),Un.chicken.clear(),qe=0,bn.span=0,i&&Dr(t)}function Ul(){for(const i of Zt.events)bn.effect(i,Zt.player.r),Un.play(i),ne.event(i,Zt,bn),i.kind==="hen"&&!Ce.data.taught&&(Ce.data.taught=!0,Ce.commit());Zt.events.length=0,Zt.prompt&&!ne.menu&&we("cards"),Zt.result&&!qe&&!ne.menu&&(Ce.reward(Hf,Zt.result),qe=Zt.result.end==="home"||Zt.result.end==="won"?1.3:.48,Ur())}ot("pause").onclick=Wf;function Xf(){!ne.menu&&!Bi&&!zs&&!qe&&Zt.openUpgrades()&&Ul()}ot("upgrade").onclick=Xf;window.addEventListener("keydown",i=>{i.code==="KeyU"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&Xf()});ot("start").onclick=()=>Dr("farm");ot("downhill").onclick=()=>Dr("downhill");ot("boost").onclick=()=>{Zt.phase==="ready"&&ne.alert("轻点冲刺，长按瞄准，松开冲锋")};ot("growth").onclick=()=>{Zt.phase==="farm"&&!ne.menu&&we("growth")};ot("skins").onclick=()=>{ne.preview=Ce.data.skin,we("skins")};ot("panel").onclick=i=>{const t=i.target.closest("button")?.dataset.action;if(!(!t||Ya)){if(Ya=!0,queueMicrotask(()=>Ya=!1),t==="back")we("");else if(t==="resume")Zt.defer()&&we("");else if(t==="recipes")we("recipes");else if(t==="growth")we("growth");else if(t.startsWith("track-"))Zt.tracked=t.slice(6),we(""),ne.message("跟随箭头寻找配件",1.65);else if(t.startsWith("fuse-"))Zt.reopen(t.slice(5)),we(Zt.prompt?"cards":"");else if(t==="quit")we("quit");else if(t==="reset"||t==="replay")xM(t==="replay");else if(t==="save")Ce.commit()?(we(ne.menu),ne.alert("已保存")):ne.alert("无法保存，请检查浏览器存储权限");else if(t==="sound"||t==="vibrate"||t==="gesture"||t==="low")Ce.data[t]=!Ce.data[t],Ce.commit(),Gf(),we("settings"),t==="sound"&&Un.sound&&Un.enable();else if(t.startsWith("preview-"))ne.preview=t.slice(8),we("skins");else if(t==="wear")Ce.wear(ne.preview)?(we(""),Ce.failed&&ne.alert("存档写入失败，可在设置中重试")):ne.alert("金币不足，完成田野或下坡挑战可赚金币");else if(t.startsWith("pick-")&&performance.now()>=Vf&&!kr.size){if(!Zt.choose(t.slice(5)))return;we(""),Ul()}}};const kr=new Set;window.addEventListener("pointerdown",i=>kr.add(i.pointerId));window.addEventListener("pointerup",i=>kr.delete(i.pointerId));window.addEventListener("pointercancel",i=>kr.delete(i.pointerId));function Yf(){kr.clear(),Ur(),Zt.playing&&!ne.menu&&!zs&&we("settings")}window.addEventListener("blur",Yf);document.addEventListener("visibilitychange",()=>{Bi=document.hidden,Un.mute(Bi||!Un.sound),Bi?Yf():Ur()});window.addEventListener("resize",()=>bn.resize());window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("pointerup",()=>{qe>0&&qe<1.16&&(qe=0,we("result"))});function qf(i){const t=Do?Math.max(0,(i-Do)/1e3):0;if(Do=i,!Bi){const e=Math.min(t,.1);!ne.menu&&!zs&&(qe>0?(qe=Math.max(0,qe-e),qe||we("result")):Of.advance(t,()=>{const s=Ll.read();if(Zt.phase==="ready"&&(s.x||s.z)&&Dr(),Zt.phase==="farm"&&!Zt.farmTick){if(!s.x&&!s.z&&!s.hold&&!s.dash)return!0;Ce.begin(Zt.layout)}return Zt.step(s),Ul(),!ne.menu&&!qe}));const n=!!ne.menu||zs;(!n||!bn.span||Qc)&&(Qc=!1,bn.render(Zt,n?0:e,ne.menu==="skins"?ne.preview:Ce.data.skin)),ne.update(Zt,bn,n?0:e)}requestAnimationFrame(qf)}Gf();ne.bindBelt(()=>Zt,we);gM.get("mode")==="downhill"&&Dr("downhill");Ce.failed&&ne.alert("存档读取失败，可在设置中重试");requestAnimationFrame(qf);
