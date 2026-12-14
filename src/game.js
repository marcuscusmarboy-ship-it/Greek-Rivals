import * as THREE from "three";
import {heroes,heroNames,teamUps} from "./heroes.js";
import {buildArena} from "./arena.js";
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,180),renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.domElement.id="game";document.body.appendChild(renderer.domElement);
let player=null,units=[],projectiles=[],particles=[],keys={},mouse=new THREE.Vector2(),ray=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0),target=new THREE.Vector3(),selected="Zeus",active=false,paused=false,elapsed=0,blue=0,red=0,ult=0,lastShot=0,lastFrame=0,arena=null;
const mat=(color,metalness=.15,roughness=.55)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
function model(name,team){
 const d=heroes[name],g=new THREE.Group(),primary=mat(team?0xb8474b:d.color,.35,.4),gold=mat(0xe0bd72,.55,.35),skin=mat(0xd9b18e);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.58,.82,5,10),primary);torso.position.y=1.48;torso.castShadow=true;g.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.39,16,12),skin);head.position.y=2.48;head.castShadow=true;g.add(head);
 const helm=new THREE.Mesh(new THREE.SphereGeometry(.43,16,10,0,Math.PI*2,0,Math.PI/2),gold);helm.position.y=2.65;g.add(helm);
 const cape=new THREE.Mesh(new THREE.ConeGeometry(.7,1.5,8),mat(team?0x552e39:0x263b59));cape.position.set(0,1.45,-.58);cape.rotation.x=Math.PI;g.add(cape);
 const arms=[],legs=[];
 for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*.65,1.95,0);const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.58,4,7),primary);arm.position.y=-.34;a.add(arm);const hand=new THREE.Mesh(new THREE.SphereGeometry(.16,8,8),skin);hand.position.y=-.7;a.add(hand);g.add(a);arms.push(a);
 const l=new THREE.Group();l.position.set(s*.29,.85,0);const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.22,.65,4,7),primary);leg.position.y=-.34;l.add(leg);const boot=new THREE.Mesh(new THREE.BoxGeometry(.38,.2,.48),gold);boot.position.set(0,-.72,.1);l.add(boot);g.add(l);legs.push(l);
 const shoulder=new THREE.Mesh(new THREE.SphereGeometry(.29,10,8),gold);shoulder.position.set(s*.68,2.03,0);g.add(shoulder)}
 const weapon=new THREE.Mesh(new THREE.BoxGeometry(.13,1.35,.14),gold);weapon.position.set(.84,1.42,.1);weapon.rotation.z=-.28;g.add(weapon);weapon.visible=false;
 const bladeMat=mat(0xdce8f1,.78,.22),dark=mat(0x292b3d,.5,.38),glow=new THREE.MeshBasicMaterial({color:d.color});
 const addWeapon=(geo,pos,rot=new THREE.Vector3())=>{const m=new THREE.Mesh(geo,gold);m.position.copy(pos);m.rotation.set(rot.x,rot.y,rot.z);m.castShadow=true;g.add(m);return m};
 const addBlade=(pos,rot=new THREE.Vector3())=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,1.45,.055),bladeMat);m.position.copy(pos);m.rotation.set(rot.x,rot.y,rot.z);m.castShadow=true;g.add(m);return m};
 if(name==="Zeus"){addWeapon(new THREE.CylinderGeometry(.075,.11,2.15,10),new THREE.Vector3(.82,1.62,0),new THREE.Vector3(0,0,-.12));addWeapon(new THREE.OctahedronGeometry(.28),new THREE.Vector3(.82,2.78,0));for(let i=0;i<3;i++){const arc=new THREE.Mesh(new THREE.TorusGeometry(.35+i*.08,.035,6,18),glow);arc.position.set(.82,2.78,0);arc.rotation.set(i*.7,i*.8,0);g.add(arc)}}
 if(name==="Athena"){addWeapon(new THREE.CylinderGeometry(.045,.065,2.05,8),new THREE.Vector3(.83,1.7,0),new THREE.Vector3(0,0,-.12));addWeapon(new THREE.ConeGeometry(.13,.38,8),new THREE.Vector3(.83,2.9,0),new THREE.Vector3(0,0,0));const shield=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,.16,12),gold);shield.rotation.x=Math.PI/2;shield.position.set(-.83,1.65,.18);g.add(shield);const boss=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),bladeMat);boss.position.set(-.83,1.65,.29);g.add(boss)}
 if(name==="Ares"){addBlade(new THREE.Vector3(.82,1.55,.05),new THREE.Vector3(0,0,-.2));addBlade(new THREE.Vector3(-.82,1.55,.05),new THREE.Vector3(0,0,.2));for(const s of [-1,1])addWeapon(new THREE.BoxGeometry(.23,.2,.18),new THREE.Vector3(s*.82,.78,.05))}
 if(name==="Minotaur"){const axe=addWeapon(new THREE.BoxGeometry(.16,1.75,.16),new THREE.Vector3(.88,1.5,0),new THREE.Vector3(0,0,-.18));const headAxe=new THREE.Mesh(new THREE.ConeGeometry(.48,.65,4),bladeMat);headAxe.position.set(1.12,2.25,0);headAxe.rotation.z=-Math.PI/2;g.add(headAxe)}
 if(name==="Cerberus"){for(const s of [-1,1]){const claw=addWeapon(new THREE.ConeGeometry(.12,.5,6),new THREE.Vector3(s*.72,.95,.25),new THREE.Vector3(-.35,0,s*.25))}}
 if(name==="Hades"){addWeapon(new THREE.CylinderGeometry(.07,.09,2.2,9),new THREE.Vector3(.86,1.65,0),new THREE.Vector3(0,0,-.12));addWeapon(new THREE.ConeGeometry(.3,.7,7),new THREE.Vector3(.86,2.95,0));for(let i=0;i<3;i++){const orb=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),glow);const a=i*Math.PI*2/3;orb.position.set(.86+Math.cos(a)*.42,2.9+Math.sin(a)*.25,.08);g.add(orb)}}
 if(name==="Kronos"){addWeapon(new THREE.CylinderGeometry(.065,.09,2.1,10),new THREE.Vector3(.84,1.65,0),new THREE.Vector3(0,0,-.12));const clock=new THREE.Mesh(new THREE.TorusGeometry(.48,.07,8,24),gold);clock.position.set(.84,2.8,0);g.add(clock);for(let i=0;i<4;i++){const tick=new THREE.Mesh(new THREE.BoxGeometry(.07,.18,.06),bladeMat);const a=i*Math.PI/2;tick.position.set(.84+Math.cos(a)*.43,2.8+Math.sin(a)*.43,0);tick.rotation.z=-a;g.add(tick)}}
 if(name==="Hermes"){addBlade(new THREE.Vector3(.8,1.55,.05),new THREE.Vector3(0,0,-.1));for(const s of [-1,1]){const wing=new THREE.Mesh(new THREE.ConeGeometry(.22,1.25,7),gold);wing.position.set(s*.42,.3,.25);wing.rotation.z=s*.8;g.add(wing);const feather=new THREE.Mesh(new THREE.ConeGeometry(.09,.55,6),bladeMat);feather.position.set(s*.42,.08,.4);feather.rotation.z=s*.8;g.add(feather)}}
 if(name==="Thanatos"){addWeapon(new THREE.CylinderGeometry(.055,.08,1.8,8),new THREE.Vector3(.82,1.45,0),new THREE.Vector3(0,0,-.22));const curve=new THREE.Mesh(new THREE.TorusGeometry(.48,.09,7,16,Math.PI),bladeMat);curve.position.set(.88,2.48,0);curve.rotation.z=-.35;g.add(curve)}
 if(name==="Perseus"){addBlade(new THREE.Vector3(.82,1.5,.05),new THREE.Vector3(0,0,-.1));const shield=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.16,12),gold);shield.rotation.x=Math.PI/2;shield.position.set(-.82,1.6,.18);g.add(shield);const mirror=new THREE.Mesh(new THREE.CircleGeometry(.39,16),mat(0x8fd8e7,.8,.12));mirror.position.set(-.82,1.6,.28);g.add(mirror)}
 const marker=new THREE.Mesh(new THREE.RingGeometry(.72,.86,28),new THREE.MeshBasicMaterial({color:team?0xff5b62:0x5dbdff,side:THREE.DoubleSide,transparent:true,opacity:.75}));marker.rotation.x=-Math.PI/2;marker.position.y=.045;g.add(marker);
 if(name==="Minotaur"){for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(.16,.85,8),gold);h.position.set(s*.48,2.9,0);h.rotation.z=s*.8;g.add(h)}const snout=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.45),mat(0x80543d));snout.position.set(0,2.25,.28);g.add(snout)}
 if(name==="Cerberus"){for(const [x,y] of [[-.48,2.55],[0,2.8],[.48,2.55]]){const h=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),mat(0x55415e));h.position.set(x,y,.04);g.add(h)}}
 if(name==="Medusa"){for(let i=0;i<9;i++){const a=i*Math.PI*2/9,snake=new THREE.Mesh(new THREE.CylinderGeometry(.07,.12,.85,7),mat(0x51b38d));snake.position.set(Math.cos(a)*.4,2.95,Math.sin(a)*.4);snake.rotation.z=Math.cos(a)*.65;g.add(snake)}}
 if(name==="Hydra"){for(let i=0;i<3;i++){const neck=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1.15,8),mat(0x489a76));neck.position.set((i-1)*.4,2.85,0);neck.rotation.z=(i-1)*-.27;g.add(neck);const h=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),mat(0x65b88e));h.position.set((i-1)*.43,3.42,.02);g.add(h)}}
 if(name==="Hades"||name==="Thanatos"){const hood=new THREE.Mesh(new THREE.ConeGeometry(.65,.8,7),mat(0x352b4c));hood.position.y=2.95;g.add(hood)}
 if(name==="Hermes"){for(const s of [-1,1]){const wing=new THREE.Mesh(new THREE.ConeGeometry(.17,.9,7),gold);wing.position.set(s*.7,2.65,-.1);wing.rotation.z=s*-.9;g.add(wing)}}
 if(name==="Perseus"){const shield=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.13,16),gold);shield.rotation.x=Math.PI/2;shield.position.set(.9,1.6,.18);g.add(shield)}
 g.userData={arms,legs,phase:Math.random()*6};return g;
}
function spawn(name,team,x,z,isPlayer=false){const d=heroes[name],group=model(name,team);group.position.set(x,0,z);scene.add(group);const u={name,team,group,hp:d.hp,max:d.hp,speed:d.speed,player:isPlayer,alive:true,respawn:0,qcd:0,ecd:0,ult:0,stun:0,guard:0,mark:0,think:0,lastAttack:0};units.push(u);return u}
function effect(pos,color,size=1){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),new THREE.MeshBasicMaterial({color,wireframe:true,transparent:true,opacity:.85}));m.position.copy(pos);m.scale.setScalar(size);scene.add(m);particles.push({m,life:.55,size})}
function beam(from,to,team,damage,color=0xffd37c,speed=28,owner=null){const dir=to.clone().sub(from).normalize(),m=new THREE.Mesh(new THREE.SphereGeometry(.19,10,8),new THREE.MeshBasicMaterial({color}));m.position.copy(from);scene.add(m);projectiles.push({m,dir,team,damage,speed,life:2,owner})}
function aim(){ray.setFromCamera(mouse,camera);ray.ray.intersectPlane(floor,target);return target}
function nearest(unit,team){let best=null,dist=Infinity;for(const e of units){if(!e.alive||e.team===team)continue;const d=e.group.position.distanceTo(unit.group.position);if(d<dist){best=e;dist=d}}return best}
function damage(e,n,source){if(!e.alive||e.guard>performance.now())return;e.hp-=n;if(source?.player)ult=clamp(ult+n*.16,0,100);effect(e.group.position.clone().add(new THREE.Vector3(0,1.6,0)),e.team?0xff6c70:0x7acbff,.7);if(e.hp<=0){e.alive=false;e.respawn=performance.now()+4500;e.group.visible=false;if(source?.player){ult=clamp(ult+18,0,100);notify("ELIMINATION")}updateScore()}}
function notify(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1200)}
function updateScore(){$("blueScore").textContent=Math.floor(blue);$("redScore").textContent=Math.floor(red)}
function fire(u,to){const p=u.group.position.clone().add(new THREE.Vector3(0,1.9,0));beam(p,to,u.team,u.player?26:14,u.team?0xff7377:heroes[u.name].color,28,u)}
function ability(key){if(!active||paused||!player.alive)return;const now=performance.now(),u=player,p=u.group.position,d=heroes[u.name];if(key==="q"&&now<u.qcd||key==="e"&&now<u.ecd)return;if(key==="q")u.qcd=now+7500;else u.ecd=now+6800;effect(p.clone().add(new THREE.Vector3(0,1.4,0)),d.color,1.4);
 const foes=units.filter(e=>e.alive&&e.team!==u.team&&e.group.position.distanceTo(p)<13),allies=units.filter(e=>e.alive&&e.team===u.team&&e.group.position.distanceTo(p)<11);
 if(key==="q"){
  if(u.name==="Athena"||u.name==="Hydra"||u.name==="Kronos")u.hp=Math.min(u.max,u.hp+85);
  if(u.name==="Hades"||u.name==="Cerberus")allies.forEach(a=>a.hp=Math.min(a.max,a.hp+55));
  if(u.name==="Perseus"||u.name==="Athena")u.guard=now+1900;
  if(u.name==="Minotaur"){for(const e of foes.slice(0,3))damage(e,28,u)}
  if(u.name==="Zeus"||u.name==="Medusa"||u.name==="Thanatos")for(const e of foes.slice(0,u.name==="Zeus"?3:1))damage(e,48,u);
  if(u.name==="Ares"||u.name==="Cerberus")for(const e of foes)damage(e,32,u);
  if(u.name==="Hermes"){u.speed*=1.65;u.boost=now+1800}
  if(u.name==="Hydra")u.regen=now+3500;
  if(u.name==="Kronos")allies.forEach(a=>{a.speed*=1.35;a.boost=now+2500});
  if(u.name==="Hades")foes.forEach(e=>{e.speed*=.65;e.slow=now+1800});
  if(u.name==="Thanatos"){const t=nearest(u,u.team);if(t)t.mark=now+4000}
  notify(d.q.toUpperCase());
 }else{
  const dest=aim(),dir=dest.clone().sub(p);dir.y=0;if(dir.lengthSq()<.1)dir.set(0,0,-1);dir.normalize();
  if(u.name==="Perseus"){u.group.visible=false;u.stealth=now+1600;u.guard=now+1900}
  else if(u.name==="Kronos"){u.hp=Math.min(u.max,u.hp+65);u.group.position.x-=dir.x*4;u.group.position.z-=dir.z*4}
  else if(u.name==="Hades"){u.group.position.addScaledVector(dir,6);foes.forEach(e=>{if(e.group.position.distanceTo(p)<5){e.speed*=.6;e.slow=now+1800}})}
  else if(u.name==="Thanatos"){const t=nearest(u,u.team);if(t&&t.mark>now)u.group.position.copy(t.group.position).add(new THREE.Vector3(0,0,2));else u.group.position.addScaledVector(dir,7)}
  else {u.group.position.addScaledVector(dir,u.name==="Hermes"?11:u.name==="Minotaur"?8:6);for(const e of foes)if(e.group.position.distanceTo(u.group.position)<3.5)damage(e,u.name==="Minotaur"?70:42,u)}
  if(u.name==="Hermes"){u.speed*=1.65;u.boost=now+1900}
  notify(d.e.toUpperCase());
 }
 u.group.position.x=clamp(u.group.position.x,-33,33);u.group.position.z=clamp(u.group.position.z,-33,33);
}
function ultimate(){if(!active||paused||!player?.alive||ult<100)return;ult=0;const p=player.group.position,foes=units.filter(e=>e.alive&&e.team===1&&e.group.position.distanceTo(p)<17),allies=units.filter(e=>e.alive&&e.team===0&&e.group.position.distanceTo(p)<15);foes.forEach(e=>damage(e,95,player));allies.forEach(e=>e.hp=Math.min(e.max,e.hp+65));player.hp=Math.min(player.max,player.hp+60);effect(p.clone().add(new THREE.Vector3(0,2,0)),heroes[player.name].color,4);notify(heroes[player.name].r.toUpperCase())}
function botThink(u,dt,now){if(!u.alive)return;u.think-=dt;if(u.think>0)return;u.think=.24+Math.random()*.18;const targetUnit=nearest(u,u.team);if(!targetUnit)return;const p=u.group.position,t=targetUnit.group.position,dist=p.distanceTo(t),dir=t.clone().sub(p);dir.y=0;dir.normalize();const desired=u.name==="Hades"||u.name==="Kronos"||u.name==="Medusa"||u.name==="Zeus"?9:4.5;if(dist>desired+1){p.addScaledVector(dir,u.speed*.55*u.think)}else if(dist<desired-2){p.addScaledVector(dir,-u.speed*.3*u.think)}u.group.lookAt(t.x,0,t.z);if(dist<17&&now-u.lastAttack>1350){u.lastAttack=now;fire(u,t.clone().add(new THREE.Vector3(0,1.5,0)))}if(dist<3.2&&now-(u.lastMelee||0)>1250){u.lastMelee=now;damage(targetUnit,12,u)}p.x=clamp(p.x,-33,33);p.z=clamp(p.z,-33,33)}
function update(dt,now){elapsed+=dt;for(const u of units){if(!u.alive){if(now>u.respawn){u.alive=true;u.hp=u.max;u.group.visible=true;u.group.position.set(u.team?((Math.random()-.5)*25):((Math.random()-.5)*25),0,u.team?-22:22)}continue}if(u.boost&&now>u.boost){u.speed=heroes[u.name].speed;u.boost=0}if(u.slow&&now>u.slow){u.speed=heroes[u.name].speed;u.slow=0}if(u.stealth&&now>u.stealth){u.group.visible=true;u.stealth=0}if(u.regen>now)u.hp=Math.min(u.max,u.hp+dt*13);
 if(!u.player)botThink(u,dt,now);
 const moving=u.player?Math.abs(keys.w||keys.s||keys.a||keys.d)>0:false;const phase=now*.008+u.group.userData.phase;for(let i=0;i<2;i++){u.group.userData.legs[i].rotation.x=moving?Math.sin(phase+i*Math.PI)*.55:0;u.group.userData.arms[i].rotation.x=moving?Math.sin(phase+i*Math.PI)*.28:0}
 }
 // Capture sanctuary: numerical team advantage controls steady score.
 let blueNear=0,redNear=0;for(const u of units){if(!u.alive||u.group.position.length()>9.2)continue;if(u.team===0)blueNear++;else redNear++}if(blueNear>redNear)blue+=dt*1.8;else if(redNear>blueNear)red+=dt*1.8;updateScore();
 const state=blueNear&&redNear&&blueNear===redNear?"CONTESTED":blueNear>redNear?"ALLIANCE CONTROL":redNear>blueNear?"RIVAL CONTROL":"SANCTUARY · NEUTRAL";$("objectiveState").textContent=state;arena.ring.material.color.set(blueNear>redNear?0x64bfff:redNear>blueNear?0xff6868:0xf1ce83);$("objective").textContent="CAPTURE THE SANCTUARY · "+String(Math.floor(elapsed/60)).padStart(2,"0")+":"+String(Math.floor(elapsed%60)).padStart(2,"0");
 for(let i=projectiles.length-1;i>=0;i--){const s=projectiles[i];s.m.position.addScaledVector(s.dir,s.speed*dt);s.life-=dt;const hit=units.find(e=>e.alive&&e.team!==s.team&&e.group.position.distanceTo(s.m.position)<1.1);if(hit){damage(hit,s.damage,s.owner);scene.remove(s.m);projectiles.splice(i,1)}else if(s.life<=0){scene.remove(s.m);projectiles.splice(i,1)}}
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt;p.m.scale.multiplyScalar(1+dt*2);p.m.material.opacity=Math.max(0,p.life*1.5);p.m.rotation.y+=dt*2;if(p.life<=0){scene.remove(p.m);particles.splice(i,1)}}
 if(blue>=100||red>=100||elapsed>=300){active=false;paused=false;$("pause").hidden=true;$("matchEnd").hidden=false;const winner=blue===red?"DRAW":blue>red?"ALLIANCE VICTORY":"RIVAL VICTORY";$("matchResult").textContent=winner;$("matchSummary").textContent="Final Sanctuary score · Alliance "+Math.floor(blue)+" — "+Math.floor(red)+" Rivals";}
 if(player){$("health").style.width=100*player.hp/player.max+"%";$("hptext").textContent=Math.ceil(player.hp)+" / "+player.max;$("ultMeter").style.width=ult+"%";$("ultText").textContent="ULTIMATE "+Math.floor(ult)+"%";$("qcd").textContent=player.qcd>now?((player.qcd-now)/1000).toFixed(1)+"s":"";$("ecd").textContent=player.ecd>now?((player.ecd-now)/1000).toFixed(1)+"s":""}
}
function frame(now){if(!active)return;requestAnimationFrame(frame);const dt=Math.min(.04,(now-lastFrame)/1000||0);lastFrame=now;if(!paused){if(player?.alive){const dir=new THREE.Vector3((keys.d?1:0)-(keys.a?1:0),0,(keys.s?1:0)-(keys.w?1:0));if(keys.shift&&now>(player.dashReady||0)){if(!dir.lengthSq())dir.set(Math.sin(player.group.rotation.y),0,Math.cos(player.group.rotation.y));dir.normalize();player.group.position.addScaledVector(dir,8.5);player.dashReady=now+2600;keys.shift=false;effect(player.group.position.clone().add(new THREE.Vector3(0,1,0)),heroes[player.name].color,1.1)}if(dir.lengthSq()) {dir.normalize();player.group.position.addScaledVector(dir,player.speed*dt);player.group.rotation.y=Math.atan2(dir.x,dir.z)}if(keys.mouse&&now-lastShot>340){lastShot=now;player.group.userData.arms[0].rotation.x=-.7;fire(player,aim())}const point=aim();if(Number.isFinite(point.x))player.group.lookAt(point.x,0,point.z)}
 update(dt,now)}
 const p=player?.group.position||new THREE.Vector3();const desired=new THREE.Vector3(p.x,p.y+13,p.z+18);camera.position.lerp(desired,.09);camera.lookAt(p.x,1.1,p.z);renderer.render(scene,camera)}
export function initGame(){renderer.setSize(innerWidth,innerHeight);arena=buildArena(scene);const names=heroNames;player=spawn(selected,0,0,19,true);for(let i=0;i<5;i++)spawn(names[(i+1)%names.length],0,(i-2)*5,22+(i%2)*4);for(let i=0;i<6;i++)spawn(names[(i+4)%names.length],1,(i-2.5)*6,-19-(i%2)*4);active=true;paused=false;elapsed=0;blue=0;red=0;ult=0;$("menu").hidden=true;$("hud").hidden=false;$("heroName").textContent=selected.toUpperCase();$("role").textContent=heroes[selected].role;$("qname").textContent=heroes[selected].q;$("ename").textContent=heroes[selected].e;lastFrame=performance.now();requestAnimationFrame(frame)}
export function selectHero(name){if(heroes[name])selected=name}
export function setPause(v){paused=v;$("pause").hidden=!v}
export function setKey(k,v){keys[k]=v}
export function setMouse(x,y){mouse.set(x,y)}
export function attack(){if(!active||paused||!player?.alive)return;const now=performance.now();if(now-lastShot<340)return;lastShot=now;fire(player,aim())}
export function useAbility(k){ability(k)}
export function useUltimate(){ultimate()}
export function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}
export function isActive(){return active}
