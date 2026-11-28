import {PROMOTION_TECHNIQUES} from './promotions-v6.mjs';
import {TRIPLE_TECHS_V6} from './bonds-v6.mjs';
/**
 * V5 deterministic tactical rules, modelled on Shining Force II principles:
 * agility turn order (allies and enemies interleaved), move-then-command turns,
 * ATT vs DEF damage reduced by land effect, dodges, critical hits, counterattacks,
 * EXP and level-ups. No DOM, sound or content in here; randomness is a seeded PRNG
 * stored in the state so saves, replays and tests are reproducible.
 */
const neighbors=(x,y)=>[[x+1,y],[x,y-1],[x,y+1],[x-1,y]];
export const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const tile=(s,x,y)=>s.map[y]?.[x]??'#';
const LINE_DIRS={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
export function lineTilesFor(s,from,dir,length=3){
 const vec=LINE_DIRS[dir];
 if(!vec||!s?.map?.length||!from)return [];
 const out=[];
 const h=s.map.length,w=s.map[0]?.length||0;
 for(let i=1;i<=length;i++){
  const x=from.x+vec[0]*i,y=from.y+vec[1]*i;
  if(x<0||y<0||y>=h||x>=w)break;
  out.push({x,y});
 }
 return out;
}
export const traversable=t=>typeof t==='string'&&t.length===1&&'.MTEDWNS^vsU<>C'.includes(t);
/** Land effect: percent of incoming damage absorbed by the defender's tile. */
export const LAND={'.':15,T:30,C:30,M:0,E:0,W:0,N:0,S:0,'^':10,'v':10,D:10,s:10,U:10,'<':10,'>':10};
export const landEffect=t=>LAND[t]??0;
export const canPass=(s,u,t)=>traversable(t)||(Boolean(s?.flightRules)&&t==='~'&&!u?.flightless&&!u?.grounded);
export const canStop=(s,u,t)=>traversable(t)||(Boolean(s?.flightRules)&&t==='~'&&u?.trait==='sea');
export const effectiveDefeatMode=s=>s?.nonLethal?'classic':(s?.defeatMode==='guardian'||s?.defeatMode==='hard'?s.defeatMode:'classic');
const unitMov=(s,u)=>(u?.mov||0)+(s?.flightRules?(u?.thermalMov||0):0);
const isStoop=(s,a,aAt,dAt,isCounter=false)=>Boolean(s?.flightRules&&!isCounter&&aAt&&dAt&&tile(s,aAt.x,aAt.y)==='T'&&tile(s,dAt.x,dAt.y)!=='T');
/** Shared unit-aware land cover: includes equipped grip_claws (+10% on T perches), Weather Drill (+5% on T), and Digger sand footing (+5% on D). */
export function landEffectForUnit(s,u,at=u){
 const t=tile(s,at.x,at.y);
 const base=landEffect(t);
 let bonus=0;
 if(t==='T'){
  if(u?.accessory==='grip_claws')bonus+=10;
  if(u?.drill==='weather')bonus+=5;
 }
 if(t==='D'&&u?.id==='digger')bonus+=5;
 return Math.min(50,base+bonus);
}
export const SIGHT=2;
export const SPELLS={
 echo:{id:'echo',name:'ECHO CALL',mp:3,range:3,exp:22,stun:1,alertDrop:1,kind:'call',targetType:'foe',desc:'Throw a sharp canyon call that turns a foe away and skips their next turn (alert -1).'},
 sand:{id:'sand',name:'SAND FLING',mp:2,range:2,dmg:3,stun:1,exp:24,kind:'field',targetType:'foe',desc:'Kick desert grit across a foe’s eyes (3 dmg + stun).'},
 boast:{id:'boast',name:'WAR BOAST',mp:3,range:2,dmg:6,stun:1,exp:28,kind:'call',targetType:'foe',desc:'Bellow a Great Grey challenge that rattles a nearby foe (6 dmg + stun).'},
 gust:{id:'gust',name:'WING GUST',mp:3,range:2,dmg:5,exp:26,kind:'wing',targetType:'foe',desc:'Drive a heavy downbeat of wind across 2 tiles (5 dmg, no counter).'},
 lore:{id:'lore',name:'STAR SIGHT',mp:3,range:3,dmg:4,stun:1,exp:26,kind:'call',targetType:'foe',desc:'Read a foe’s balance from afar and strike their blind angle (4 dmg + stun).'},
 fleck_read:{id:'fleck_read',name:'READ FLECKS',mp:2,range:3,exp:26,kind:'observe',targetType:'fleck_or_ally',disruptFleck:true,clearFleck:true,buffDef:2,fleckShieldRounds:2,defDuration:'battle',desc:'Read magnetic fleck currents from range 3: extinguish an active Fleck Brazier from afar, or steady an ally (+2 DEF for battle [max +4], clears Flecked & grants a 2-round Fleck Shield).'},
 dart:{id:'dart',name:'DART STRIKE',mp:2,range:2,dmg:5,critChance:0.25,exp:24,kind:'wing',targetType:'foe',desc:'Swift pygmy-owl swoop from two tiles away (5 dmg, 25% crit, no counter).'},
 mend:{id:'mend',name:'TEND WING',mp:3,range:2,heal:8,exp:24,kind:'care',targetType:'ally',desc:'Preens and binds a bruised ally’s wing (+8 HP).'},
 mend_wing:{id:'mend_wing',name:'MEND WING',mp:3,range:1,revive:0.5,exp:24,kind:'care',targetType:'grounded_ally',desc:'Binds a grounded ally’s wing so it can fly again (revives at 50% HP).'},
 pinecone:{id:'pinecone',name:'PINECONE TOSS',mp:2,range:2,dmg:3,exp:20,kind:'field',targetType:'foe',desc:'Lob a heavy fir cone from cover (3 dmg, no counter).'},
 cheer:{id:'cheer',name:'NEST CHEER',mp:2,range:2,buffDef:2,exp:18,kind:'call',targetType:'ally',desc:'Rally a friend’s stance from across the clearing (+2 DEF).'},
 branch_brace:{id:'branch_brace',name:'BRANCH BRACE',mp:2,range:1,buffDef:2,exp:18,kind:'stance',targetType:'self_or_ally',desc:'Lock talons into bark or rock to steady yourself or an adjacent ally (+2 DEF).'},
 starlight_guide:{id:'starlight_guide',name:'STARLIGHT GUIDE',mp:2,range:3,buffAgi:2,buffDef:1,exp:20,kind:'call',targetType:'ally',desc:'Call a crisp star-bearing to an ally (+2 AGI, +1 DEF).'},
 cinder_break:{id:'cinder_break',name:'CINDER BREAK',mp:2,range:2,dmg:4,defDebuff:2,exp:24,kind:'wing',targetType:'foe',desc:'Crack a foe’s guard (-2 DEF for battle) & scorch across 2 tiles.'},
 squall_ward:{id:'squall_ward',name:'SQUALL WARD',mp:2,range:2,buffAgi:2,buffDef:1,exp:20,kind:'call',targetType:'ally',desc:'Sweep a tailwind mantle onto an ally (+2 AGI, +1 DEF for battle).'},
 ...(PROMOTION_TECHNIQUES||{})
};
export const TECHNIQUES=SPELLS;
/** Chrono Trigger-style collaborative Dual-Tech Band Combos (shared MP + partner proximity + Band Bond scaling). */
export const DUAL_TECHS={
 echoing_gale:{
  id:'echoing_gale',name:'ECHOING GALE',pair:['soren','gylfie'],bondKey:'soren_gylfie',
  mpCost:2,partnerMp:2,partnerRange:2,range:2,dmg:8,guaranteedCrit:true,stun:1,alertDrop:1,exp:30,
  kind:'dual',targetType:'foe',
  callout:'Gylfie snaps a blinding Echo bearing as Soren dives through the blind angle!',
  desc:'Soren + Gylfie Dual-Tech: guaranteed crit dive (8+ dmg, stun, alert -1, no counter).'
 },
 great_grey_breaker:{
  id:'great_grey_breaker',name:'GREAT GREY BREAKER',pair:['soren','twilight'],bondKey:'soren_twilight',altBondKey:'digger_twilight',
  mpCost:2,partnerMp:2,partnerRange:2,range:2,dmg:10,defDebuff:3,exp:32,
  kind:'dual',targetType:'foe',
  callout:'Twilight’s bellowing sweep shatters their guard as Soren drives a crushing dive!',
  desc:'Soren + Twilight Dual-Tech: heavy armor-shredding combo (10+ dmg, -3 DEF for battle).'
 },
 earth_star_trap:{
  id:'earth_star_trap',name:'EARTH & STAR TRAP',pair:['digger','otulissa'],bondKey:'soren_digger',altBondKey:'otulissa_primrose',altBondKeys:['digger_otulissa'],
  mpCost:2,partnerMp:2,partnerRange:3,range:3,dmg:9,stun:1,defDebuff:2,exp:32,
  kind:'dual',targetType:'foe',
  callout:'Digger undermines the enemy’s footing while Otulissa strikes down the star-line!',
  desc:'Digger + Otulissa Dual-Tech: long-range snare & Star Sight strike (9+ dmg, stun, -2 DEF).'
 },
 sand_thunder_rally:{
  id:'sand_thunder_rally',name:'SAND & THUNDER',pair:['digger','twilight'],bondKey:'digger_twilight',
  mpCost:2,partnerMp:2,partnerRange:2,range:2,dmg:9,stun:1,selfDefBuff:1,exp:30,
  kind:'dual',targetType:'foe',
  callout:'Digger kicks a blinding Kuneer sand-screen as Twilight drops like an anvil!',
  desc:'Digger + Twilight Dual-Tech: blinding slam (9+ dmg, stun) + steels both owls (+1 DEF).'
 },
 pygmy_star_volley:{
  id:'pygmy_star_volley',name:'PYGMY STAR VOLLEY',pair:['otulissa','primrose'],bondKey:'otulissa_primrose',
  mpCost:2,partnerMp:2,partnerRange:3,range:3,dmg:9,critChance:0.5,defDebuff:2,exp:30,
  kind:'dual',targetType:'foe',
  callout:'Otulissa calls the slipstream angle as Primrose darts straight through her wake!',
  desc:'Otulissa + Primrose Dual-Tech: rapid slipstream dive (9+ dmg, 50% crit, -2 DEF).'
 }
};
/** Triple-Tech Band finishers (Sprint S7: Hearth & Star, Ember Echelon). */
export const TRIPLE_TECHS={...(TRIPLE_TECHS_V6||{})};
/** Quad-Tech Band finishers (Sprint S4: Band of Four; Sprint S7 extends this shape for Triple-Techs). */
export const QUAD_TECHS={
 band_of_four:{
  id:'band_of_four',name:'BAND OF FOUR',squad:['soren','gylfie','twilight','digger'],leader:'soren',
  mpCost:3,partnerMp:1,partnerRange:2,range:2,dmg:18,splashDmg:6,selfDefBuff:1,exp:40,
  kind:'quad',targetType:'foe',
  callout:'Soren, Gylfie, Twilight, and Digger dive together — the Original Band, unbroken!',
  desc:'Original Band Quad-Tech: 18 dmg to target + 6 to adjacent foes, +1 DEF to all four (3+1+1+1 MP, no counter).'
 }
};
export const ITEMS={herb:{id:'herb',name:'Healing Herb',heal:6,exp:15}};
const EXP_PER_LEVEL=100;
export const alive=u=>Boolean(u&&!u.escaped&&!u.carriedOff&&u.hp>0);
export const isGrounded=u=>Boolean(u&&u.side==='hero'&&u.grounded&&u.hp<=0&&!u.carriedOff&&!u.escaped);
export const unit=(s,id)=>s.units.find(u=>u.id===id);
export const activeUnit=s=>s.active?unit(s,s.active):null;
const heroes=s=>s.units.filter(u=>u.side==='hero');
const enemies=s=>s.units.filter(u=>u.side==='enemy');
const log=(s,type,details={})=>{s.events.push({type,...details});};

/* ---------- seeded randomness ---------- */
function roll(s){ // mulberry32 step, state kept in s.seed
 let t=(s.seed=(s.seed+0x6D2B79F5)>>>0);
 t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);
 return((t^(t>>>14))>>>0)/4294967296;
}
const chance=(s,p)=>s.fixed?p>=.5:roll(s)<p;

/* ---------- pathing ---------- */
const hasObjectiveAt=(s,x,y)=>Boolean((s?.objectives||[]).some(o=>o.x===x&&o.y===y));
const blocksStop=(u,mover,ignoreUnit=null)=>(alive(u)||isGrounded(u))&&u!==mover&&u!==ignoreUnit;
const blocksPass=(u,mover,ignoreUnit=null)=>(alive(u)||isGrounded(u))&&u!==ignoreUnit&&u.side!==mover.side;
function routes(s,mover,budget,ignoreUnit=null){
 const foe=(x,y)=>s.units.some(u=>blocksPass(u,mover,ignoreUnit)&&u.x===x&&u.y===y);
 const queue=[{x:mover.x,y:mover.y,distance:0,path:[]}],seen=new Set([mover.x+','+mover.y]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];if(p.distance>=budget)continue;
  for(const [x,y] of neighbors(p.x,p.y)){
   const k=x+','+y;if(seen.has(k)||!canPass(s,mover,tile(s,x,y))||foe(x,y))continue;
   seen.add(k);queue.push({x,y,distance:p.distance+1,path:[...p.path,[x,y]]});
  }
 }
 // Allies may fly past each other (including grounded allies) but never share a perch; units may only stop on canStop tiles without objectives.
 return queue.slice(1).filter(p=>canStop(s,mover,tile(s,p.x,p.y))&&!hasObjectiveAt(s,p.x,p.y)&&!s.units.some(u=>blocksStop(u,mover,ignoreUnit)&&u.x===p.x&&u.y===p.y));
}
/** Tiles the active hero can fly over (canPass) within movement budget but cannot land on (!canStop). */
export function passOverTiles(s){
 const h=activeUnit(s);
 if(!s?.flightRules||s.status!=='playing'||!h||h.side!=='hero')return [];
 const budget=unitMov(s,h);
 const foe=(x,y)=>s.units.some(u=>blocksPass(u,h)&&u.x===x&&u.y===y);
 const queue=[{x:h.x,y:h.y,distance:0}],seen=new Set([h.x+','+h.y]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];if(p.distance>=budget)continue;
  for(const [x,y] of neighbors(p.x,p.y)){
   const k=x+','+y;if(seen.has(k)||!canPass(s,h,tile(s,x,y))||foe(x,y))continue;
   seen.add(k);queue.push({x,y,distance:p.distance+1});
  }
 }
 return queue.slice(1).filter(p=>!canStop(s,h,tile(s,p.x,p.y)));
}
/** Shortest contiguous legal path from `from` to `dest` avoiding obstacles/water, living foes, and occupied stops. */
export function legalPathBetween(s,mover,from,dest,ignoreUnit=null){
 if(!s||!mover||!from||!dest)return null;
 if(!canStop(s,mover,tile(s,dest.x,dest.y)))return null;
 if(hasObjectiveAt(s,dest.x,dest.y))return null;
 const foe=(x,y)=>s.units.some(u=>blocksPass(u,mover,ignoreUnit)&&u.x===x&&u.y===y);
 if(foe(dest.x,dest.y))return null;
 const occupiedDest=s.units.some(u=>blocksStop(u,mover,ignoreUnit)&&u.x===dest.x&&u.y===dest.y);
 if(occupiedDest&&!(dest.x===mover.x&&dest.y===mover.y))return null;
 if(from.x===dest.x&&from.y===dest.y)return [];
 const q=[{x:from.x,y:from.y,path:[]}],seen=new Set([from.x+','+from.y]);
 for(let i=0;i<q.length;i++){
  const p=q[i];
  for(const [x,y] of neighbors(p.x,p.y)){
   const k=x+','+y;if(seen.has(k)||!canPass(s,mover,tile(s,x,y))||foe(x,y))continue;
   const nextPath=[...p.path,[x,y]];
   if(x===dest.x&&y===dest.y)return nextPath;
   seen.add(k);q.push({x,y,path:nextPath});
  }
 }
 return null;
}

/* ---------- fleck magnetic fields & status helpers ---------- */
/** Set of "x,y" keys within Manhattan radius of any active fleck source. */
export function fleckTiles(s){
 const set=new Set();
 if(!s?.fleckSources?.length||!s?.map?.length)return set;
 const bh=s.map.length,bw=s.map[0]?.length||0;
 for(const src of s.fleckSources){
  if(!src?.active)continue;
  const rad=src.radius??2;
  for(let y=Math.max(0,src.y-rad);y<=Math.min(bh-1,src.y+rad);y++){
   for(let x=Math.max(0,src.x-rad);x<=Math.min(bw-1,src.x+rad);x++){
    if(Math.abs(x-src.x)+Math.abs(y-src.y)<=rad&&traversable(tile(s,x,y)))set.add(x+','+y);
   }
  }
 }
 return set;
}
export function isInFleckField(s,pos){
 return Boolean(s&&pos&&fleckTiles(s).has(pos.x+','+pos.y));
}
export function isUnitFlecked(s,u,at=u){
 if(!u||u.side!=='hero'||(u.fleckShield||0)>0)return false;
 const moved=Boolean(at&&(at.x!==u.x||at.y!==u.y));
 if(moved)return isInFleckField(s,at);
 return Boolean(u.flecked||isInFleckField(s,at));
}
export function fleckPenaltyForUnit(s,u,at=u){
 if(!isUnitFlecked(s,u,at))return {active:false,hitPenalty:0,defPenalty:0};
 return {active:true,hitPenalty:0.20,defPenalty:u?.fleckDefImmune?0:2};
}
export function isNextToWater(s,pos){
 if(!s||!pos)return false;
 for(const [nx,ny] of neighbors(pos.x,pos.y)){
  if(tile(s,nx,ny)==='~')return true;
 }
 return false;
}

/* ---------- setup and turn order ---------- */
function makeUnit(p,side){
 const flightless=Boolean(p.flightless||(p.grounded&&(p.hp??0)>0));
 return {id:p.id,side,name:p.name??p.id,cls:p.cls??'',lv:p.lv??1,exp:p.exp??0,
  hp:p.hp,maxHp:p.maxHp??p.hp,mp:p.mp??0,maxMp:p.maxMp??p.mp??0,att:p.att,def:p.def,defBuff:p.defBuff??0,defDebuff:p.defDebuff??0,agi:p.agi,agiBuff:p.agiBuff??0,mov:p.mov,
  x:p.x,y:p.y,items:[...(p.items??[])],spells:[...(p.spells??[])],growth:p.growth??null,accessory:p.accessory??null,drill:p.drill??null,milestone:p.milestone??null,counterReduction:p.counterReduction??0,
  waterEvade:Number(p.waterEvade||0),fleckDefImmune:Boolean(p.fleckDefImmune),
  trait:p.trait??null,flightless,grounded:Boolean(p.grounded),groundedRound:p.groundedRound??null,carriedOff:Boolean(p.carriedOff),skipTurns:p.skipTurns??0,canCarry:Boolean(p.canCarry),canRelight:Boolean(p.canRelight),restNeeded:Boolean(p.restNeeded),
  windproof:Boolean(p.windproof),thermalMov:p.thermalMov??0,
  stoopBonus:Number(p.stoopBonus||0),carryUpgrade:Boolean(p.carryUpgrade),
  burn:p.burn?{dmg:p.burn.dmg,rounds:p.burn.rounds}:null,
  attBuff:Number(p.attBuff||0),attBuffRounds:Number(p.attBuffRounds||0),
  untargetable:Boolean(p.untargetable),
  hitDebuff:Number(p.hitDebuff||0),hitDebuffRounds:Number(p.hitDebuffRounds||0),
  negateNextHitRounds:Number(p.negateNextHitRounds||0),
  ai:p.ai??null,range:p.range??(p.ai==='ranged'?2:1),
  anchor:Array.isArray(p.anchor)?[p.anchor[0],p.anchor[1]]:null,
  radius:p.radius??(p.ai==='guardian'?2:null),
  heal:p.heal??(p.ai==='healer'?6:0),
  healCost:p.healCost??(p.ai==='healer'?2:0),
  route:p.route??[],routeIndex:0,stunned:p.stunned??p.stun??0,hunting:Boolean(p.hunting),escaped:false,variant:p.variant??0,
  boss:Boolean(p.boss),armoredBoss:Boolean(p.armoredBoss),ironMask:Boolean(p.ironMask),ledgePhase:Boolean(p.ledgePhase),
  maskUsedRound:p.maskUsedRound??null,ledgePhaseActive:Boolean(p.ledgePhaseActive),
  captive:Boolean(p.captive),protectTarget:Boolean(p.protectTarget),
  reserve:Boolean(p.reserve),rescueGuest:Boolean(p.rescueGuest),rescueOwlet:Boolean(p.rescueOwlet),
  flecked:Boolean(p.flecked),fleckShield:p.fleckShield??0,
  joinRound:p.joinRound??0,joinLine:p.joinLine??null,joinLines:p.joinLines??null,spawnFrom:p.spawnFrom??null,
  _appliedMods:p._appliedMods?{...p._appliedMods}:null,_bondGains:p._bondGains?{...p._bondGains}:null};
}
function freeSpotNear(s,tx,ty){
 const taken=(x,y)=>hasObjectiveAt(s,x,y)||s.units.some(u=>(alive(u)||isGrounded(u))&&u.x===x&&u.y===y);
 if(traversable(tile(s,tx,ty))&&!taken(tx,ty))return [tx,ty];
 const q=[[tx,ty]],seen=new Set([tx+','+ty]);
 for(let i=0;i<q.length;i++){
  const [x,y]=q[i];
  if(traversable(tile(s,x,y))&&!taken(x,y))return [x,y];
  for(const [nx,ny] of neighbors(x,y)){const k=nx+','+ny;if(!seen.has(k)){seen.add(k);q.push([nx,ny]);}}
 }
 return [tx,ty];
}
function orderRound(s){
 const live=s.units.filter(u=>alive(u)&&!u.captive).map((u,i)=>({id:u.id,key:(u.agi+(u.agiBuff||0))+(s.fixed?0:roll(s)*3)+(u.side==='hero'?.01:0)-i*1e-4}));
 s.queue=live.sort((a,b)=>b.key-a.key).map(u=>u.id);
}
function scaleNgPlusEnemy(raw,ngPlus){
 if(!ngPlus||ngPlus<=0||!raw)return raw;
 const hp=Math.round((raw.hp??10)*1.2);
 const maxHp=Math.round((raw.maxHp??raw.hp??10)*1.2);
 const att=Math.round((raw.att??5)*1.2);
 return {...raw,hp,maxHp,att,ngPlusScaled:true};
}
export function createBattle({map,heroes:h,enemies:e,reinforcements:r=[],enemyReinforcements:er=[],seed=20261118,maxRounds=20,fixed=false,nonLethal=false,escapeOnly=false,fleckObjective=false,rescueObjective=false,rescueOwletsOnly=false,calmRound1=false,initialAlert=0,beaconLit=false,beaconBonusRounds=0,holdRounds=0,bossWin=false,bandOfFourUnlocked=false,hearthAndStarUnlocked=false,emberEchelonUnlocked=false,objectives=[],protectTiles=[],protectLimit=3,protectRoundsCount=0,protectTurnHitRound=0,fireSchedule=[],fireTiles=[],barksPlayed=[],flightRules=false,defeatMode='classic',leaderId=undefined,missionCritical=[],fleckSources=[],scriptedOpening=null,fallenDecoys=[],bondRanks={},ngPlus=0}){
 const resolvedMode=defeatMode==='guardian'||defeatMode==='hard'?defeatMode:'classic';
 const resolvedLeader=leaderId!==undefined?leaderId:(h.some(p=>p.id==='soren')?'soren':(h[0]?.id??null));
 const resolvedCritical=[...new Set([...(Array.isArray(missionCritical)?missionCritical:[]),...h.filter(p=>p.protectTarget).map(p=>p.id)])];
 const ngPlusLevel=Math.max(0,Number(ngPlus)||0);
 const s={map:[...map],units:[...h.map(p=>makeUnit(p,'hero')),...e.map(p=>makeUnit(scaleNgPlusEnemy(p,ngPlusLevel),'enemy'))],
  pendingHeroes:r.map(p=>makeUnit(p,'hero')),
  pendingEnemies:(er||[]).map(p=>makeUnit(scaleNgPlusEnemy(p,ngPlusLevel),'enemy')),
  round:1,alert:Number(initialAlert)||0,status:'playing',active:null,queue:[],seed:seed>>>0,fixed,maxRounds,
  nonLethal:Boolean(nonLethal),escapeOnly:Boolean(escapeOnly),
  fleckObjective:Boolean(fleckObjective),rescueObjective:Boolean(rescueObjective),rescueOwletsOnly:Boolean(rescueOwletsOnly),calmRound1:Boolean(calmRound1),
  beaconLit:Boolean(beaconLit),beaconBonusRounds:Number(beaconBonusRounds)||0,
  bandHitBuff:0,bandHitBuffRounds:0,
  holdRounds:Number(holdRounds)||0,bossWin:Boolean(bossWin),bandOfFourUnlocked:Boolean(bandOfFourUnlocked),
  hearthAndStarUnlocked:Boolean(hearthAndStarUnlocked),emberEchelonUnlocked:Boolean(emberEchelonUnlocked),
  objectives:(objectives||[]).map(o=>{const mhp=o.maxHp??o.hp??12;const hp=o.hp??mhp;return {id:o.id,name:o.name||'lantern',x:o.x,y:o.y,hp,maxHp:mhp,def:o.def??2,lit:o.lit!==undefined?Boolean(o.lit):hp>0};}),
  protectTiles:(protectTiles||[]).map(p=>[p[0],p[1]]),
  protectLimit:Number(protectLimit)||3,
  protectRoundsCount:Number(protectRoundsCount)||0,
  protectTurnHitRound:Number(protectTurnHitRound)||0,
  fireSchedule:(fireSchedule||[]).map(f=>({round:f.round,tiles:(f.tiles||[]).map(p=>[p[0],p[1]])})),
  fireTiles:(fireTiles||[]).map(p=>[p[0],p[1]]),
  barksPlayed:Array.isArray(barksPlayed)?[...barksPlayed]:[],
  flightRules:Boolean(flightRules),
  defeatMode:resolvedMode,
  leaderId:resolvedLeader,
  missionCritical:resolvedCritical,
  anyHeroGrounded:false,
  fleckSources:(fleckSources||[]).map(src=>({id:src.id,name:src.name||'Fleck Brazier',x:src.x,y:src.y,radius:src.radius??2,active:src.active!==false,desc:src.desc||''})),
  scriptedOpening:scriptedOpening||null,
  fallenDecoys:(fallenDecoys||[]).map(d=>({...d})),
  bondRanks:{...(bondRanks||{})},ngPlus:ngPlusLevel,events:[]};
 if(s.fireSchedule.length)applyFireSchedule(s,1);
 orderRound(s);log(s,'round',{round:1,order:[...s.queue]});
 advance(s);
 return s;
}

/* ---------- queries for the UI ---------- */
export function reachable(s){
 const h=activeUnit(s);if(s.status!=='playing'||!h||h.side!=='hero')return [];
 return routes(s,h,unitMov(s,h));
}
export function pathTo(s,x,y){
 const h=activeUnit(s);if(!h)return null;
 if(h.x===x&&h.y===y)return [];
 return reachable(s).find(p=>p.x===x&&p.y===y)?.path??null;
}
/** True if grounded ally (Guardian/Hard), living rescue owlet, or standing ally (with carryUpgrade) can be carried. */
function isCarryableAlly(s,g,carrier=null){
 if(!g||g.side!=='hero'||g.escaped)return false;
 if(carrier&&g.id===carrier.id)return false;
 if(g.rescueOwlet&&g.hp>0)return true;
 if(carrier?.carryUpgrade&&alive(g)&&!g.captive)return true;
 return effectiveDefeatMode(s)!=='classic'&&isGrounded(g);
}
/** Valid adjacent drop tiles for carrying grounded ally, rescue owlet, or standing ally (with carryUpgrade). */
export function carryDropTiles(s,targetId,destX,destY){
 const h=activeUnit(s),g=unit(s,targetId);
 if(!s||s.status!=='playing'||!h||h.side!=='hero'||!h.canCarry||!isCarryableAlly(s,g,h))return [];
 if(dist(h,g)!==1)return [];
 const out=[];
 for(const [dx,dy] of neighbors(destX,destY)){
  if(!canStop(s,g,tile(s,dx,dy)))continue;
  if(tile(s,dx,dy)==='E'&&!g.rescueOwlet)continue;
  if(hasObjectiveAt(s,dx,dy))continue;
  if(s.units.some(u=>blocksStop(u,h,g)&&u.x===dx&&u.y===dy))continue;
  out.push({x:dx,y:dy});
 }
 return out;
}
/** Legal destinations (at MOV-1, or full MOV with carryUpgrade) where the active carrier can carry `targetId` and drop them. */
export function carryRoutes(s,targetId){
 const h=activeUnit(s),g=unit(s,targetId);
 if(!s||s.status!=='playing'||!h||h.side!=='hero'||!h.canCarry||!isCarryableAlly(s,g,h))return [];
 if(dist(h,g)!==1)return [];
 const budget=h.carryUpgrade?unitMov(s,h):Math.max(1,unitMov(s,h)-1);
 const all=[{x:h.x,y:h.y,distance:0,path:[]},...routes(s,h,budget,g)];
 return all.filter(p=>(tile(s,p.x,p.y)!=='E'||g.rescueOwlet)&&carryDropTiles(s,targetId,p.x,p.y).length>0);
}
/** Shared enemy movement/stop legality helper: escape/rescue missions forbid guards from occupying 'E'. */
function legalEnemySteps(s,g,budget){
 const rawSteps=routes(s,g,budget);
 const keepExitOpen=Boolean(s.escapeOnly||s.rescueObjective);
 return keepExitOpen?rawSteps.filter(p=>tile(s,p.x,p.y)!=='E'):rawSteps;
}
function legalEnemyStopSpots(s,g,budget){
 const keepExitOpen=Boolean(s.escapeOnly||s.rescueObjective);
 const steps=legalEnemySteps(s,g,budget);
 return (!keepExitOpen||tile(s,g.x,g.y)!=='E')?[{x:g.x,y:g.y,path:[]},...steps]:steps;
}
/** Shared enemy pursuit resolution used by both execution and read-only intent preview. */
function resolveGuardHunting(s,g,prey){
 const sight=SIGHT+(s.alert>0?2:0);
 const sees=prey.some(h=>dist(h,g)<=sight);
 let huntingNow=Boolean(g.hunting);
 let noticed=false;
 if(!huntingNow&&sees){huntingNow=true;noticed=true;}
 else if(huntingNow&&s.alert===0&&!sees&&!prey.some(h=>dist(h,g)<=SIGHT+2)){huntingNow=false;}
 return {sight,sees,huntingNow,noticed};
}
// A threat outline is the envelope of legal move + attack positions, not the guard's AI choice.
export function strikeThreat(s,u){
 if(!alive(u)||u.stunned)return new Set();
 let positions=legalEnemyStopSpots(s,u,unitMov(s,u));
 if(u.ai==='guardian'&&Array.isArray(u.anchor)){
  const anc={x:u.anchor[0],y:u.anchor[1]},rad=u.radius??2;
  positions=positions.filter(p=>dist(p,anc)<=rad);
 }
 const rng=u.range??(u.ai==='ranged'?2:1);
 const out=new Set();
 const validTile=(x,y)=>traversable(tile(s,x,y))||(s.flightRules&&tile(s,x,y)==='~');
 for(const p of positions){
  for(let dx=-rng;dx<=rng;dx++){
   for(let dy=-rng;dy<=rng;dy++){
    const d=Math.abs(dx)+Math.abs(dy);
    if(d<1||d>rng)continue;
    const x=p.x+dx,y=p.y+dy;
    if(u.ai==='guardian'&&Array.isArray(u.anchor)&&dist({x,y},{x:u.anchor[0],y:u.anchor[1]})>(u.radius??2))continue;
    if(validTile(x,y))out.add(x+','+y);
   }
  }
 }
 return out;
}
/** Shared ally support/buff delta & anti-no-op calculation for preview, menu filtering, and execution. */
function allyBuffEffect(s,sp,u,atPos=u){
 const shieldRounds=sp.fleckShieldRounds||(sp.clearFleck?2:0);
 const buffDef=sp.buffDef?Math.max(0,Math.min(4,(u.defBuff||0)+sp.buffDef)-(u.defBuff||0)):0;
 const buffAgi=sp.buffAgi?Math.max(0,Math.min(4,(u.agiBuff||0)+sp.buffAgi)-(u.agiBuff||0)):0;
 const clearsFleck=Boolean(sp.clearFleck&&(u.flecked||isUnitFlecked(s,u,atPos)));
 const hasFleckContext=Boolean((s.fleckSources||[]).some(src=>src.active)||u.flecked||(u.fleckShield||0)>0);
 const fleckShieldGain=(sp.clearFleck&&hasFleckContext)?Math.max(0,shieldRounds-(u.fleckShield||0)):0;
 const appliesShield=Boolean(clearsFleck||fleckShieldGain>0);
 return {
  buffDef,
  buffAgi,
  defDuration:buffDef>0?(sp.defDuration||'battle'):null,
  clearsFleck,
  shieldRounds:appliesShield?shieldRounds:0,
  fleckShieldGain,
  appliesShield,
  hasEffect:buffDef>0||buffAgi>0||clearsFleck||fleckShieldGain>0
 };
}
/** Enumerate all techniques known by the active hero at (x,y), including disabled reasons. */
export function techniquesAt(s,x,y){
 const h=activeUnit(s);
 const rescueLocked=Boolean(s?.rescueObjective&&heroes(s).some(u=>u.captive));
 if(!h||h.side!=='hero'||s.status!=='playing'||pathTo(s,x,y)==null||(tile(s,x,y)==='E'&&!rescueLocked))return [];
 const at={x,y};
 const posOf=u=>(u===h?at:u);
 const effMode=effectiveDefeatMode(s);
 return h.spells.map(id=>SPELLS[id]).filter(Boolean).map(sp=>{
  const isBuff=Boolean(sp.buffDef||sp.buffAgi||sp.clearFleck||sp.negateNextHit);
  let targets=[];
  let cappedOnly=false;
  if(sp.revive){
   if(effMode==='guardian'){
    targets=heroes(s).filter(u=>isGrounded(u)&&dist(u,at)<=sp.range).map(u=>u.id);
   }
  }else if(sp.bandHitBuff){
   targets=[h.id];
  }else if(sp.adjacentAllyDef){
   const adj=heroes(s).filter(u=>alive(u)&&!u.captive&&u.id!==h.id&&dist(u,at)===1);
   const uncapped=adj.filter(u=>(u.defBuff||0)<4);
   cappedOnly=adj.length>0&&uncapped.length===0;
   targets=uncapped.length?[h.id]:[];
  }else if(sp.allyAttAura){
   const rad=sp.allyAttAura.radius??2;
   const near=heroes(s).filter(u=>alive(u)&&!u.captive&&dist(posOf(u),at)<=rad);
   targets=near.length?[h.id]:[];
  }else if(sp.untargetableUntilNextTurn){
   targets=h.untargetable?[]:[h.id];
  }else if(sp.areaHeal){
   const rad=sp.areaHeal.radius??1;
   const incSelf=sp.areaHeal.includeSelf!==false;
   const near=heroes(s).filter(u=>alive(u)&&!u.captive&&(incSelf||u.id!==h.id)&&dist(posOf(u),at)<=rad&&u.hp<u.maxHp);
   targets=near.length?[h.id]:[];
  }else if(sp.targetType==='tile'){
   const rad=sp.areaRadius??2;
   const liveFoes=enemies(s).filter(e=>alive(e));
   const hMap=s.map.length,wMap=s.map[0]?.length||0;
   for(let ty=0;ty<hMap;ty++){
    for(let tx=0;tx<wMap;tx++){
     if(Math.abs(tx-at.x)+Math.abs(ty-at.y)>sp.range)continue;
     if(!traversable(tile(s,tx,ty)))continue;
     if(liveFoes.some(e=>Math.abs(e.x-tx)+Math.abs(e.y-ty)<=rad))targets.push(`tile:${tx},${ty}`);
    }
   }
  }else if(sp.negateNextHit){
   targets=heroes(s).filter(u=>alive(u)&&!u.captive&&dist(posOf(u),at)<=sp.range).map(u=>u.id);
  }else if(sp.disruptFleck){
   const fTargets=(s.fleckSources||[]).filter(src=>src.active&&dist(src,at)<=sp.range).map(src=>'fleck:'+src.id);
   const alliesInRange=heroes(s).filter(u=>alive(u)&&!u.captive&&dist(posOf(u),at)<=sp.range);
   const effectiveAllies=alliesInRange.filter(u=>allyBuffEffect(s,sp,u,posOf(u)).hasEffect);
   cappedOnly=fTargets.length===0&&alliesInRange.length>0&&effectiveAllies.length===0;
   targets=[...fTargets,...effectiveAllies.map(u=>u.id)];
  }else if(sp.heal){
   targets=heroes(s).filter(u=>alive(u)&&!u.captive&&u.hp<u.maxHp&&dist(posOf(u),at)<=sp.range).map(u=>u.id);
  }else if(isBuff){
   const inRange=heroes(s).filter(u=>alive(u)&&!u.captive&&dist(posOf(u),at)<=sp.range);
   const uncapped=sp.clearFleck?inRange:inRange.filter(u=>allyBuffEffect(s,sp,u,posOf(u)).hasEffect);
   cappedOnly=inRange.length>0&&uncapped.length===0;
   targets=uncapped.map(u=>u.id);
  }else{
   targets=enemies(s).filter(u=>alive(u)&&dist(u,at)<=sp.range).map(u=>u.id);
  }
  let reason='';
  if(sp.revive&&effMode==='hard')reason='Reviving disabled in Hard mode';
  else if(h.mp<sp.mp)reason='Need '+sp.mp+' MP (have '+h.mp+')';
  else if(cappedOnly)reason=sp.disruptFleck?'Allies already at +4 DEF & full Fleck Shield':'Ally buffs already at +4 cap';
  else if(!targets.length)reason=sp.revive?'No grounded ally adjacent':sp.adjacentAllyDef?'No adjacent ally to shield':sp.areaHeal?'No injured ally nearby':sp.targetType==='tile'?'No foe within veil range':sp.untargetableUntilNextTurn?'Already burrowed':sp.disruptFleck?'No active Fleck Brazier or ally in range '+sp.range:sp.heal?'No injured ally in range '+sp.range:isBuff?'No ally in range '+sp.range:'No foe in range '+sp.range;
  return {
   id:sp.id,name:sp.name,mp:sp.mp,range:sp.range,kind:sp.kind||'technique',
   targetType:sp.targetType||(sp.heal||isBuff?'ally':'foe'),
   desc:sp.desc||'',usable:h.mp>=sp.mp&&targets.length>0,reason,targets
  };
 });
}
function dualTechBondBonus(s,dt){
 const order={C:0,B:1,A:2};
 const keys=[dt?.bondKey,dt?.altBondKey,...(dt?.altBondKeys||[])].filter(Boolean);
 let rank='C';
 for(const k of keys){
  const r=s?.bondRanks?.[k]||'C';
  if((order[r]||0)>(order[rank]||0))rank=r;
 }
 return {rank,bonusDmg:rank==='A'?4:rank==='B'?2:0};
}
/** Enumerate Chrono Trigger-style Dual-Tech, Triple-Tech & Quad-Tech Band Combos available to the active hero at (x,y). */
export function dualTechsAt(s,x,y){
 const h=activeUnit(s);
 const rescueLocked=Boolean(s?.rescueObjective&&heroes(s).some(u=>u.captive));
 if(!h||h.side!=='hero'||s.status!=='playing'||pathTo(s,x,y)==null||(tile(s,x,y)==='E'&&!rescueLocked))return [];
 const at={x,y};
 const out=[];
 for(const dt of Object.values(DUAL_TECHS)){
  if(!dt.pair.includes(h.id))continue;
  const partnerId=dt.pair[0]===h.id?dt.pair[1]:dt.pair[0];
  const partner=heroes(s).find(u=>u.id===partnerId&&alive(u)&&!u.captive);
  if(!partner)continue; // Never spoil unrecruited or absent allies
  const pDist=dist(at,partner);
  const inPartnerRange=pDist<=dt.partnerRange;
  const targets=enemies(s).filter(u=>alive(u)&&dist(u,at)<=dt.range).map(u=>u.id);
  const {rank:bondRank,bonusDmg:bondBonusDmg}=dualTechBondBonus(s,dt);
  let reason='';
  if(!inPartnerRange)reason='Move within '+dt.partnerRange+' tiles of '+partner.name+' (currently '+pDist+')';
  else if(h.mp<dt.mpCost)reason='Need '+dt.mpCost+' MP for '+h.name+' (have '+h.mp+')';
  else if(partner.mp<dt.partnerMp)reason=partner.name+' needs '+dt.partnerMp+' MP (has '+partner.mp+')';
  else if(!targets.length)reason='No foe in range '+dt.range;
  out.push({
   id:dt.id,name:dt.name,isDualTech:true,partnerId:partner.id,partnerName:partner.name,
   mp:dt.mpCost,partnerMp:dt.partnerMp,partnerRange:dt.partnerRange,range:dt.range,
   bondKey:dt.bondKey,bondRank,bondBonusDmg,
   kind:'dual',targetType:'foe',desc:dt.desc,callout:dt.callout,
   usable:inPartnerRange&&h.mp>=dt.mpCost&&partner.mp>=dt.partnerMp&&targets.length>0,
   reason,targets
  });
 }
 for(const tt of Object.values(TRIPLE_TECHS||{})){
  const unlocked=tt.unlockFlag?Boolean(s[tt.unlockFlag]||(tt.id==='ember_echelon'&&s.bondRanks?.otulissa_primrose==='A')):true;
  if(!unlocked)continue;
  if(h.id!==tt.leader)continue;
  const partnerIds=(tt.trio||[]).filter(id=>id!==tt.leader);
  const partnerUnits=partnerIds.map(id=>heroes(s).find(u=>u.id===id));
  if(partnerUnits.some(u=>!u))continue;
  const missing=partnerUnits.filter(u=>!alive(u)||u.captive);
  const tooFar=missing.length?[]:partnerUnits.filter(u=>dist(at,u)>tt.partnerRange);
  const lowMp=(missing.length||tooFar.length)?null:partnerUnits.find(u=>u.mp<tt.partnerMp);
  let targets=[];
  if(tt.targetType==='self'){
   const rad=tt.areaHeal?.radius??2;
   const needy=heroes(s).some(u=>alive(u)&&!u.captive&&dist(u===h?at:u,at)<=rad&&(u.hp<u.maxHp||(tt.clearFleck&&u.flecked)));
   if(needy)targets=[h.id];
  }else if(tt.targetType==='line'){
   const len=tt.line||3;
   for(const dir of ['N','S','E','W']){
    const linePts=lineTilesFor(s,at,dir,len);
    if(enemies(s).some(e=>alive(e)&&linePts.some(p=>p.x===e.x&&p.y===e.y))){
     targets.push('line:'+dir);
    }
   }
  }else{
   targets=enemies(s).filter(u=>alive(u)&&dist(u,at)<=tt.range).map(u=>u.id);
  }
  let reason='';
  if(missing.length)reason=missing.map(u=>u.name).join(', ')+' must be standing';
  else if(tooFar.length)reason=tooFar.map(u=>u.name).join(', ')+' must be within '+tt.partnerRange+' tiles';
  else if(h.mp<tt.mpCost)reason='Need '+tt.mpCost+' MP for '+h.name+' (have '+h.mp+')';
  else if(lowMp)reason=lowMp.name+' needs '+tt.partnerMp+' MP (has '+lowMp.mp+')';
  else if(!targets.length)reason=tt.targetType==='self'?'No injured or flecked ally within '+(tt.areaHeal?.radius??2):tt.targetType==='line'?'No foe on a 3-tile straight line':'No foe in range '+tt.range;
  out.push({
   id:tt.id,name:tt.name,isDualTech:true,isTripleTech:true,
   partnerId:partnerIds[0],partnerIds,partnerNames:partnerUnits.map(u=>u.name),
   partnerName:partnerUnits.map(u=>u.name).join(', '),
   mp:tt.mpCost,partnerMp:tt.partnerMp,partnerRange:tt.partnerRange,range:tt.range,
   cutin:tt.cutin||null,
   kind:'triple',targetType:tt.targetType||'foe',desc:tt.desc,callout:tt.callout,
   usable:!missing.length&&!tooFar.length&&h.mp>=tt.mpCost&&!lowMp&&targets.length>0,
   reason,targets
  });
 }
 if(s.bandOfFourUnlocked){
  for(const qt of Object.values(QUAD_TECHS)){
   if(h.id!==qt.leader)continue;
   const partnerIds=qt.squad.filter(id=>id!==qt.leader);
   const partnerUnits=partnerIds.map(id=>heroes(s).find(u=>u.id===id));
   if(partnerUnits.some(u=>!u))continue; // Require all 4 original Band owls in roster
   const missing=partnerUnits.filter(u=>!alive(u)||u.captive);
   const tooFar=missing.length?[]:partnerUnits.filter(u=>dist(at,u)>qt.partnerRange);
   const lowMp=(missing.length||tooFar.length)?null:partnerUnits.find(u=>u.mp<qt.partnerMp);
   const targets=enemies(s).filter(u=>alive(u)&&dist(u,at)<=qt.range).map(u=>u.id);
   let reason='';
   if(missing.length)reason=missing.map(u=>u.name).join(', ')+' must be standing';
   else if(tooFar.length)reason=tooFar.map(u=>u.name).join(', ')+' must be within '+qt.partnerRange+' tiles';
   else if(h.mp<qt.mpCost)reason='Need '+qt.mpCost+' MP for '+h.name+' (have '+h.mp+')';
   else if(lowMp)reason=lowMp.name+' needs '+qt.partnerMp+' MP (has '+lowMp.mp+')';
   else if(!targets.length)reason='No foe in range '+qt.range;
   out.push({
    id:qt.id,name:qt.name,isDualTech:true,isQuadTech:true,
    partnerId:partnerIds[0],partnerIds,partnerNames:partnerUnits.map(u=>u.name),
    partnerName:partnerUnits.map(u=>u.name).join(', '),
    mp:qt.mpCost,partnerMp:qt.partnerMp,partnerRange:qt.partnerRange,range:qt.range,
    splashDmg:qt.splashDmg,selfDefBuff:qt.selfDefBuff,
    kind:'quad',targetType:'foe',desc:qt.desc,callout:qt.callout,
    usable:!missing.length&&!tooFar.length&&h.mp>=qt.mpCost&&!lowMp&&targets.length>0,
    reason,targets
   });
  }
 }
 return out;
}
/** Commands available if the active hero stopped at (x,y). */
export function commandsAt(s,x,y){
 const h=activeUnit(s);const none={attack:[],magic:[],item:[],stay:false};
 const rescueLocked=Boolean(s?.rescueObjective&&heroes(s).some(u=>u.captive));
 if(!h||h.side!=='hero'||s.status!=='playing'||pathTo(s,x,y)==null){
  Object.defineProperty(none,'allTechniques',{value:[],enumerable:false});
  Object.defineProperty(none,'dualTechs',{value:[],enumerable:false});
  Object.defineProperty(none,'disable',{value:[],enumerable:false});
  Object.defineProperty(none,'rescue',{value:[],enumerable:false});
  Object.defineProperty(none,'rouse',{value:[],enumerable:false});
  Object.defineProperty(none,'carry',{value:[],enumerable:false});
  Object.defineProperty(none,'relight',{value:[],enumerable:false});
  return none;
 }
 if(tile(s,x,y)==='E'&&!rescueLocked){
  const ex={...none,stay:true,exit:true};
  Object.defineProperty(ex,'allTechniques',{value:[],enumerable:false});
  Object.defineProperty(ex,'dualTechs',{value:[],enumerable:false});
  Object.defineProperty(ex,'disable',{value:[],enumerable:false});
  Object.defineProperty(ex,'rescue',{value:[],enumerable:false});
  Object.defineProperty(ex,'rouse',{value:[],enumerable:false});
  Object.defineProperty(ex,'carry',{value:[],enumerable:false});
  Object.defineProperty(ex,'relight',{value:[],enumerable:false});
  return ex;
 }
 const at={x,y};
 const effMode=effectiveDefeatMode(s);
 const foes=enemies(s).filter(u=>alive(u)&&dist(u,at)===1).map(u=>u.id);
 const disable=(s.fleckSources||[]).filter(src=>src.active&&dist(src,at)===1).map(src=>src.id);
 const rescue=heroes(s).filter(u=>alive(u)&&u.captive&&dist(u,at)===1).map(u=>u.id);
 const rouse=effMode==='guardian'?heroes(s).filter(u=>isGrounded(u)&&dist(u,at)===1).map(u=>u.id):[];
 const carry=(h.canCarry&&x===h.x&&y===h.y)
  ?heroes(s).filter(u=>isCarryableAlly(s,u,h)&&dist(u,h)===1&&carryRoutes(s,u.id).length>0).map(u=>u.id)
  :[];
 const relight=(h.id==='soren'||h.canRelight)
  ?(s.objectives||[]).filter(o=>!o.lit&&dist(o,at)===1).map(o=>o.id)
  :[];
 const allTechniques=techniquesAt(s,x,y);
 const dualTechs=dualTechsAt(s,x,y);
 const magic=allTechniques.filter(t=>t.usable).map(t=>({id:t.id,targets:t.targets}));
 const friends=heroes(s).filter(u=>alive(u)&&!u.captive&&(u===h||dist(u,at)===1)).map(u=>u.id);
 const item=[...new Set(h.items)].map(id=>({id,targets:friends.filter(fid=>{const f=unit(s,fid);return f.hp<f.maxHp;})})).filter(i=>i.targets.length);
 const res={attack:foes,magic,item,stay:true,exit:false};
 Object.defineProperty(res,'allTechniques',{value:allTechniques,enumerable:false});
 Object.defineProperty(res,'dualTechs',{value:dualTechs,enumerable:false});
 Object.defineProperty(res,'disable',{value:disable,enumerable:disable.length>0});
 Object.defineProperty(res,'rescue',{value:rescue,enumerable:rescue.length>0});
 Object.defineProperty(res,'rouse',{value:rouse,enumerable:rouse.length>0});
 Object.defineProperty(res,'carry',{value:carry,enumerable:carry.length>0});
 Object.defineProperty(res,'relight',{value:relight,enumerable:relight.length>0});
 if(tile(s,x,y)==='E'&&rescueLocked){
  Object.defineProperty(res,'exitBlockedReason',{value:'Free Ezylryb before withdrawing to E!',enumerable:false});
 }
 return res;
}

/* ---------- combat ---------- */
function gainExp(s,u,amount,ev){
 if(u.side!=='hero'||amount<=0)return;
 amount=Math.min(49,Math.max(1,Math.round(amount)));
 u.exp+=amount;ev.exp={id:u.id,amount};
 while(u.exp>=EXP_PER_LEVEL){
  u.exp-=EXP_PER_LEVEL;u.lv++;
  const g=u.growth||{hp:2,att:1,def:1,agi:1},gains={};
  for(const [k,v] of Object.entries(g)){
   const n=v+(s.fixed?0:(roll(s)<.5?0:1));if(!n)continue;gains[k]=n;
   if(k==='hp'){u.maxHp+=n;u.hp+=n;}else if(k==='mp'){u.maxMp+=n;u.mp+=n;}else u[k]+=n;
  }
  ev.levelUp={id:u.id,lv:u.lv,gains};
  if(u.id==='soren'&&u.lv>=2&&!u.spells.includes('gust')){
   u.spells.push('gust');if(u.maxMp===0){u.maxMp=6;u.mp=6;gains.mp=6;}
   ev.learned='WING GUST';
  }
 }
}
const isBeaconActive=s=>Boolean(s&&(s.beaconLit||(s.beaconBonusRounds>0&&s.round<=s.beaconBonusRounds)));
const ironMaskReady=(s,d)=>Boolean(s&&d&&d.boss&&d.ironMask&&d.maskUsedRound!==s.round);
const applyIronMask=(s,d,rawDmg,consume=false)=>{
 if(!rawDmg||!ironMaskReady(s,d))return {damage:rawDmg,masked:false};
 const reduced=Math.max(1,rawDmg-3);
 if(consume)d.maskUsedRound=s.round;
 return {damage:reduced,masked:true};
};
const hitChance=(attacker,defender,s=null,attackerAt=attacker,defenderAt=defender,isCounter=false)=>{
 let base=.9-((defender.agi+(defender.agiBuff||0))-(attacker.agi+(attacker.agiBuff||0)))*.02;
 if(s&&attacker.side==='hero'){
  if(attacker.id==='soren'&&heroes(s).some(u=>u!==attacker&&alive(u)&&!u.captive&&dist(attackerAt,u)<=1))base+=.10;
  const ot=heroes(s).find(u=>u.id==='otulissa'&&alive(u)&&!u.captive);
  if(ot&&dist(attackerAt,ot===attacker?attackerAt:ot)<=2)base+=.10;
  if(isBeaconActive(s))base+=.10;
 }
 if(isStoop(s,attacker,attackerAt,defenderAt,isCounter))base+=.10;
 const nightSight=defender.id==='gylfie'&&s&&landEffectForUnit(s,defender,defenderAt)>=15;
 if(nightSight)base-=.15;
 const squallWing=Boolean(defender.id==='soren'&&defender.milestone==='squall_wing'&&s&&tile(s,defenderAt.x,defenderAt.y)==='T');
 if(squallWing)base-=.15;
 const waterEvadeBonus=(s&&Number(defender.waterEvade||0)>0&&isNextToWater(s,defenderAt))?Number(defender.waterEvade):0;
 if(waterEvadeBonus>0)base-=waterEvadeBonus/100;
 if(s?.bandHitBuffRounds>0&&attacker.side==='hero')base+=(s.bandHitBuff||0)/100;
 if(attacker.hitDebuffRounds>0&&attacker.hitDebuff)base-=attacker.hitDebuff/100;
 const minFloor=(nightSight||squallWing||attacker.hitDebuffRounds>0)?.25:.55;
 base=Math.min(.97,Math.max(minFloor,base));
 const pen=s?fleckPenaltyForUnit(s,attacker,attackerAt):{active:false,hitPenalty:0};
 return pen.active?Math.min(.97,Math.max(minFloor,base-pen.hitPenalty)):base;
};
const commanderAttBonus=(s,a,aAt=a)=>{
 if(!s||!a||a.side!=='enemy'||!aAt)return 0;
 return enemies(s).some(u=>alive(u)&&u.id!==a.id&&u.ai==='commander'&&dist(u,aAt)===1)?1:0;
};
const guardianDefBonus=(s,d,dAt=d)=>{
 if(!s||!d||d.side!=='enemy'||d.ai!=='guardian'||!Array.isArray(d.anchor)||!dAt)return 0;
 return (dAt.x===d.anchor[0]&&dAt.y===d.anchor[1])?1:0;
};
const strikeCritChance=1/16, counterChance=1/6;
const strikeRawDamage=(a,d,land,variance=1,crit=false,s=null,dAt=d,isCounter=false,aAt=a)=>{
 const pen=s?fleckPenaltyForUnit(s,d,dAt):{active:false,defPenalty:0};
 const guardDef=s?guardianDefBonus(s,d,dAt):0;
 const cmdAtt=s?commanderAttBonus(s,a,aAt):0;
 const auraAtt=(a.attBuffRounds>0&&a.attBuff)?a.attBuff:0;
 const effDef=Math.max(0,(d.def+(d.defBuff||0)+guardDef-(d.defDebuff||0))-pen.defPenalty);
 const bravado=(a.id==='twilight'&&(d.boss||d.armoredBoss))?2:0;
 let raw=Math.max(1,Math.round(Math.max(1,(a.att+cmdAtt+auraAtt)-effDef+bravado)*variance*(crit?1.5:1)*(1-land/100)));
 if(isStoop(s,a,aAt,dAt,isCounter))raw+=(a.stoopBonus||2);
 if(isCounter&&d.counterReduction)raw=Math.max(1,raw-d.counterReduction);
 return raw;
};
const strikeDamage=(a,d,land,variance=1,crit=false,s=null,dAt=d,isCounter=false,aAt=a)=>Math.min(d.hp,strikeRawDamage(a,d,land,variance,crit,s,dAt,isCounter,aAt));
const magicRawDamage=(sp,d,land,crit=false,s=null)=>{
 if(!sp.dmg)return 0;
 const fleckMult=(sp.vsFleckMultiplier&&s&&isInFleckField(s,d))?sp.vsFleckMultiplier:1;
 return Math.max(1,Math.round(sp.dmg*fleckMult*(crit?1.5:1)*(1-land/200)));
};
const magicDamage=(sp,d,land,crit=false,s=null)=>sp.dmg?Math.min(d.hp,magicRawDamage(sp,d,land,crit,s)):0;
const dualTechRawDamage=(dt,d,land,bondBonusDmg=0,crit=false)=>{
 const base=(dt.dmg||0)+bondBonusDmg;
 const mult=crit?(dt.guaranteedCrit?1.35:1.5):1;
 return Math.max(1,Math.round(base*mult*(1-land/200)));
};
const dualTechDamage=(dt,d,land,bondBonusDmg=0,crit=false)=>Math.min(d.hp,dualTechRawDamage(dt,d,land,bondBonusDmg,crit));
const healAmount=(d,max)=>Math.min(max,d.maxHp-d.hp);
export function predictCombat(s,a,d,from=a,spell=null){
 if(!s||!a||!d)return null;
 if(spell){
  if(spell.kind==='triple'||TRIPLE_TECHS[spell.id]){
   const tt=TRIPLE_TECHS[spell.id]||spell;
   if(tt.areaHeal){
    const rad=tt.areaHeal.radius??2;
    const affected=heroes(s).filter(u=>alive(u)&&!u.captive&&dist(u.id===a.id?from:u,from)<=rad&&(u.hp<u.maxHp||(tt.clearFleck&&u.flecked)));
    return {hit:1,crit:0,minDamage:0,maxDamage:0,heal:tt.areaHeal.heal||0,areaHeal:{...tt.areaHeal},
     clearsFleck:Boolean(tt.clearFleck),affectedCount:affected.length,buffDef:0,buffAgi:0,defDebuff:0,
     fleckShieldRounds:0,fleckShieldGain:0,isDualTech:true,isTripleTech:true,
     hasEffect:affected.length>0,stun:0,counter:null};
   }
   if(tt.targetType==='line'){
    const dir=d?.lineDir||(typeof d?.id==='string'&&d.id.startsWith('line:')?d.id.slice(5):null);
    const pts=dir?lineTilesFor(s,from,dir,tt.line||3):[];
    const lineTargets=enemies(s).filter(e=>alive(e)&&pts.some(p=>p.x===e.x&&p.y===e.y)).map(e=>{
     const m=applyIronMask(s,e,tt.dmg||10,false);
     return {id:e.id,name:e.name,damage:Math.min(e.hp,m.damage),ironMask:m.masked};
    });
    const maxD=lineTargets.length?Math.max(...lineTargets.map(t=>t.damage)):(tt.dmg||0);
    const minD=lineTargets.length?Math.min(...lineTargets.map(t=>t.damage)):(tt.dmg||0);
    return {hit:1,crit:0,minDamage:minD,maxDamage:maxD,heal:0,buffDef:0,buffAgi:0,defDebuff:0,
     clearsFleck:false,fleckShieldRounds:0,fleckShieldGain:0,isDualTech:true,isTripleTech:true,
     lineDir:dir,lineTiles:pts,lineTargets,affectedCount:lineTargets.length,
     burn:tt.burn?{...tt.burn}:null,ironMask:lineTargets.some(t=>t.ironMask),
     hasEffect:lineTargets.length>0,stun:0,counter:null};
   }
  }
  if(spell.kind==='quad'||QUAD_TECHS[spell.id]){
   const qt=QUAD_TECHS[spell.id]||spell;
   const masked=applyIronMask(s,d,qt.dmg,false);
   const dmg=Math.min(d.hp,masked.damage);
   const splashTargets=enemies(s).filter(e=>alive(e)&&e.id!==d.id&&dist(e,d)===1).map(e=>{
    const sm=applyIronMask(s,e,qt.splashDmg,false);
    return {id:e.id,name:e.name,damage:Math.min(e.hp,sm.damage),ironMask:sm.masked};
   });
   return {hit:1,crit:0,minDamage:dmg,maxDamage:dmg,heal:0,
    buffDef:qt.selfDefBuff||0,buffAgi:0,defDuration:qt.selfDefBuff?'battle':null,defDebuff:0,
    clearsFleck:false,fleckShieldRounds:0,fleckShieldGain:0,isDualTech:true,isQuadTech:true,
    ironMask:masked.masked,splashDamage:qt.splashDmg||0,splashTargets,
    hasEffect:true,stun:0,counter:null};
  }
  if(spell.kind==='dual'||DUAL_TECHS[spell.id]){
   const dt=DUAL_TECHS[spell.id]||spell;
   const {rank:bondRank,bonusDmg:bondBonusDmg}=dualTechBondBonus(s,dt);
   const land=landEffectForUnit(s,d,d);
   const isGuaranteed=Boolean(dt.guaranteedCrit);
   const rawDmg=dualTechRawDamage(dt,d,land,bondBonusDmg,isGuaranteed);
   const rawCrit=dualTechRawDamage(dt,d,land,bondBonusDmg,true);
   const mDmg=applyIronMask(s,d,rawDmg,false);
   const mCrit=applyIronMask(s,d,rawCrit,false);
   const dmg=Math.min(d.hp,mDmg.damage);
   const critDmg=Math.min(d.hp,mCrit.damage);
   return {hit:1,crit:isGuaranteed?1:(s.fixed?0:(dt.critChance||0)),minDamage:dmg,maxDamage:isGuaranteed?dmg:critDmg,heal:0,
    buffDef:dt.selfDefBuff||0,buffAgi:0,defDuration:dt.selfDefBuff?'battle':null,defDebuff:dt.defDebuff||0,
    clearsFleck:false,fleckShieldRounds:0,fleckShieldGain:0,isDualTech:true,bondRank,bondBonusDmg,
    ironMask:mDmg.masked,
    hasEffect:true,stun:dt.stun&&d.hp>dmg?dt.stun:0,counter:null};
  }
  if(d.isFleckSource){
   return {hit:1,crit:0,minDamage:0,maxDamage:0,heal:0,buffDef:0,buffAgi:0,defDebuff:0,stun:0,disruptsFleck:true,counter:null};
  }
  if(spell.revive){
   const reviveHp=Math.max(1,Math.ceil(d.maxHp*spell.revive));
   return {hit:1,crit:0,minDamage:0,maxDamage:0,heal:reviveHp,revive:true,reviveHp,
    buffDef:0,buffAgi:0,defDebuff:0,clearsFleck:false,fleckShieldRounds:0,fleckShieldGain:0,
    hasEffect:Boolean(isGrounded(d)&&effectiveDefeatMode(s)==='guardian'),stun:0,counter:null};
  }
  if(spell.bandHitBuff||spell.adjacentAllyDef||spell.allyAttAura||spell.untargetableUntilNextTurn||spell.areaHeal||spell.enemyHitDebuff||spell.negateNextHit){
   return {
    hit:1,crit:0,minDamage:0,maxDamage:0,
    heal:spell.areaHeal?spell.areaHeal.heal:0,
    areaHeal:spell.areaHeal?{...spell.areaHeal}:null,
    bandHitBuff:spell.bandHitBuff||0,
    adjacentAllyDef:spell.adjacentAllyDef||0,
    allyAttAura:spell.allyAttAura?{...spell.allyAttAura}:null,
    untargetable:Boolean(spell.untargetableUntilNextTurn),
    enemyHitDebuff:spell.enemyHitDebuff||0,
    negateNextHit:Boolean(spell.negateNextHit),
    rounds:spell.rounds||spell.allyAttAura?.rounds||0,
    buffDef:spell.adjacentAllyDef||0,buffAgi:0,defDebuff:0,
    clearsFleck:false,fleckShieldRounds:0,fleckShieldGain:0,
    hasEffect:true,stun:0,counter:null
   };
  }
  const heal=spell.heal?healAmount(d,spell.heal):0;
  const eff=(spell.buffDef||spell.buffAgi||spell.clearFleck)?allyBuffEffect(s,spell,d,d):{buffDef:0,buffAgi:0,defDuration:null,clearsFleck:false,shieldRounds:0,fleckShieldGain:0,appliesShield:false,hasEffect:false};
  const land=landEffectForUnit(s,d,d);
  const hits=spell.hits||1;
  const vsFleckActive=Boolean(spell.vsFleckMultiplier&&isInFleckField(s,d));
  const rawPerHit=magicRawDamage(spell,d,land,false,s);
  const rawCritHit=magicRawDamage(spell,d,land,Boolean(spell.critChance)&&!s.fixed,s);
  let minTotal=0,maxTotal=0,maskedAny=false;
  if(rawPerHit>0){
   const firstMin=applyIronMask(s,d,rawPerHit,false);
   const firstMax=applyIronMask(s,d,rawCritHit,false);
   maskedAny=firstMin.masked;
   minTotal=Math.min(d.hp,firstMin.damage+(hits-1)*rawPerHit);
   maxTotal=Math.min(d.hp,firstMax.damage+(hits-1)*rawCritHit);
  }
  const defDebuff=spell.defDebuff||0;
  return {hit:1,crit:s.fixed?0:(spell.critChance||0),hits,minDamage:minTotal,maxDamage:maxTotal,heal,
   vsFleckActive,burn:spell.burn?{...spell.burn}:null,
   buffDef:eff.buffDef,buffAgi:eff.buffAgi,defDuration:eff.defDuration,defDebuff,
   clearsFleck:eff.clearsFleck,fleckShieldRounds:eff.shieldRounds,fleckShieldGain:eff.fleckShieldGain,
   ironMask:maskedAny,
   hasEffect:Boolean(heal>0||minTotal>0||eff.hasEffect||spell.stun||defDebuff>0||spell.burn),
   stun:spell.stun&&d.hp>minTotal?spell.stun:0,counter:null};
 }
 const aPen=fleckPenaltyForUnit(s,a,from);
 const dPen=fleckPenaltyForUnit(s,d,d);
 const read=(attacker,defender,atA,atD,isCounter=false)=>{
  const land=landEffectForUnit(s,defender,atD);
  const warded=Boolean(defender.negateNextHitRounds>0);
  const minRaw=warded?0:strikeRawDamage(attacker,defender,land,s.fixed?1:.9,false,s,atD,isCounter,atA);
  const maxRaw=warded?0:strikeRawDamage(attacker,defender,land,s.fixed?1:1.1,false,s,atD,isCounter,atA);
  const mMin=warded?{damage:0,masked:false}:applyIronMask(s,defender,minRaw,false);
  const mMax=warded?{damage:0,masked:false}:applyIronMask(s,defender,maxRaw,false);
  const stoop=isStoop(s,attacker,atA,atD,isCounter);
  return {hit:s.fixed?1:hitChance(attacker,defender,s,atA,atD,isCounter),crit:s.fixed?0:strikeCritChance,
   minDamage:Math.min(defender.hp,mMin.damage),
   maxDamage:Math.min(defender.hp,mMax.damage),
   stoop,stoopBonus:stoop?(attacker.stoopBonus||2):0,
   warded,
   ironMask:mMin.masked};
 };
 const attack=read(a,d,from,d,false);
 // With accuracy below 100%, a would-be knockout can still miss and leave the target able to counter.
 const maySurvive=attack.hit<1||attack.minDamage<d.hp;
 const counter=(s.forceCounter||!s.fixed)&&dist(from,d)===1&&maySurvive?
  {...read(d,a,d,from,true),chance:s.forceCounter?1:counterChance,commanderBonus:commanderAttBonus(s,d,d)}:null;
 const squallWingActive=Boolean(d.id==='soren'&&d.milestone==='squall_wing'&&tile(s,d.x,d.y)==='T');
 const waterEvadeBonus=(Number(d.waterEvade||0)>0&&isNextToWater(s,d))?Number(d.waterEvade):0;
 const counterWaterEvadeBonus=(Number(a.waterEvade||0)>0&&isNextToWater(s,from))?Number(a.waterEvade):0;
 return {...attack,fleckedAttacker:aPen.active,fleckedDefender:dPen.active,hitPenalty:aPen.hitPenalty,defPenalty:dPen.defPenalty,fleckDefImmune:Boolean(dPen.active&&d.fleckDefImmune),waterEvadeBonus,counterWaterEvadeBonus,windproof:Boolean(a.windproof),beaconBonus:Boolean(isBeaconActive(s)&&a.side==='hero'),bandHitBonus:(s.bandHitBuffRounds>0&&a.side==='hero')?(s.bandHitBuff||0):0,attAuraBonus:(a.attBuffRounds>0&&a.attBuff)?a.attBuff:0,hitDebuffPenalty:(a.hitDebuffRounds>0&&a.hitDebuff)?a.hitDebuff:0,commanderBonus:commanderAttBonus(s,a,from),guardianAnchorBonus:guardianDefBonus(s,d,d),squallWingActive,counterReduction:Number(a.counterReduction||0),counter};
}
function strike(s,a,d,isCounter=false){
 const land=landEffectForUnit(s,d,d);
 const hpBefore=d.hp;
 const stoop=isStoop(s,a,a,d,isCounter);
 if(!chance(s,hitChance(a,d,s,a,d,isCounter)))return {actor:a.id,target:d.id,result:'miss',damage:0,hpBefore,hpAfter:hpBefore,maxHp:d.maxHp,land,stoop,ironMask:false};
 if(d.negateNextHitRounds>0){
  d.negateNextHitRounds=0;
  return {actor:a.id,target:d.id,result:'warded',warded:true,damage:0,hpBefore,hpAfter:hpBefore,maxHp:d.maxHp,land,stoop,ironMask:false};
 }
 const crit=!s.fixed&&roll(s)<strikeCritChance;
 const variance=s.fixed?1:.9+roll(s)*.2;
 const raw=strikeRawDamage(a,d,land,variance,crit,s,d,isCounter,a);
 const masked=applyIronMask(s,d,raw,true);
 const dmg=Math.min(d.hp,masked.damage);
 d.hp=hpBefore-dmg;
 return {actor:a.id,target:d.id,result:crit?'crit':'hit',damage:dmg,hpBefore,hpAfter:hpBefore-dmg,maxHp:d.maxHp,land,stoop,ironMask:masked.masked};
}
function battle(s,a,d){
 if(d.side==='enemy'&&d.ai!=='guardian')d.hunting=true;
 const ev={attacker:a.id,defender:d.id,ranged:dist(a,d)>1,exchanges:[]};
 const first=strike(s,a,d,false);ev.exchanges.push(first);
 if(a.side==='hero'&&first.damage)gainExp(s,a,36*first.damage/d.maxHp+(d.hp===0?25:0),ev);
 // Melee heroes cannot counter a ranged attack from distance 2.
 const canCounter=dist(a,d)===1;
 if(canCounter&&d.hp>0&&a.hp>0&&(s.forceCounter||(!s.fixed&&roll(s)<counterChance))){
  const back=strike(s,d,a,true);back.counter=true;ev.exchanges.push(back);
  if(d.side==='hero'&&back.damage)gainExp(s,d,36*back.damage/a.maxHp+(a.hp===0?25:0),ev);
 }
 log(s,'battle',ev);
 const effMode=effectiveDefeatMode(s);
 for(const u of [a,d]){
  if(u.hp<=0){
   u.hp=0;
   if(u.side==='enemy'){
    log(s,s.nonLethal?'yielded':'defeated',{id:u.id,name:u.name});
   }else{
    if(!u.rescueGuest)s.anyHeroGrounded=true;
    log(s,'fallen',{id:u.id,name:u.name});
    if(effMode!=='classic'){
     u.grounded=true;
     u.groundedRound=s.round;
     log(s,'grounded',{id:u.id,name:u.name,round:s.round});
    }
   }
  }
 }
}

/* ---------- enemy behaviour ---------- */
function heroThreatSet(s,prey){
 const set=new Set();
 for(const h of prey){
  const spots=[{x:h.x,y:h.y},...routes(s,h,unitMov(s,h))];
  for(const p of spots){
   set.add(p.x+','+p.y);
   for(const [nx,ny] of neighbors(p.x,p.y))set.add(nx+','+ny);
  }
 }
 return set;
}
function pickTarget(list){
 return [...list].sort((a,b)=>(a.hp-b.hp)||a.id.localeCompare(b.id))[0]||null;
}
function stepAlongPath(steps,path,maxLen){
 const cut=path.slice(0,maxLen);
 for(let n=cut.length;n>0;n--){
  const [x,y]=cut[n-1];
  const p=steps.find(q=>q.x===x&&q.y===y);
  if(p)return p;
 }
 return null;
}
function planAdvanceToObjective(s,g,litObjs,gMov,staySpot,sight,pursuit,keepExitOpen){
 const role=g.ai||'skirmisher';
 const rng=role==='ranged'?(g.range??2):1;
 const steps=legalEnemySteps(s,g,gMov);
 const far=routes(s,g,99);
 const objSpots=far.filter(p=>(!keepExitOpen||tile(s,p.x,p.y)!=='E')&&litObjs.some(o=>dist(o,p)<=rng&&dist(o,p)>=1))
  .sort((a,b)=>(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y));
 let stepDest=staySpot;
 if(objSpots.length){
  const cand=stepAlongPath(steps,objSpots[0].path,gMov);
  if(cand)stepDest=cand;
 }
 const nearest=[...litObjs].sort((a,b)=>(dist(a,g)-dist(b,g))||(a.hp-b.hp)||a.id.localeCompare(b.id))[0];
 return {kind:'advance',dest:{x:stepDest.x,y:stepDest.y},path:stepDest.path,targetId:nearest.id,targetName:nearest.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Closing on the '+nearest.name};
}
/** Unified read-only enemy role planner called by both enemyTurn() and predictEnemyIntent(). */
function planEnemyAction(s,g){
 const prey=heroes(s).filter(h=>alive(h)&&!h.captive&&!h.untargetable);
 const pursuit=resolveGuardHunting(s,g,prey);
 const sight=pursuit.sight;
 if(g.stunned>0)return {kind:'stunned',sightRadius:sight,dest:{x:g.x,y:g.y},path:[],huntingNow:Boolean(g.hunting),noticed:false,label:'Stunned — skips next turn'};
 if(s.calmRound1&&s.round===1&&!g.hunting)return {kind:'calm',sightRadius:sight,dest:{x:g.x,y:g.y},path:[],huntingNow:false,noticed:false,label:'Holding back on the opening round'};
 if(!prey.length)return {kind:'idle',sightRadius:sight,dest:{x:g.x,y:g.y},path:[],huntingNow:Boolean(g.hunting),noticed:false,label:'No targets in sight'};

 const role=g.ai||'skirmisher';
 const keepExitOpen=Boolean(s.escapeOnly||s.rescueObjective);
 const gMov=unitMov(s,g);
 const staySpot={x:g.x,y:g.y,path:[]};
 const minHeroDist=p=>Math.min(...prey.map(h=>dist(h,p)));

 // ---------- BOSS LEDGE PHASE TRIGGER (opt-in via g.boss && g.ledgePhase) ----------
 if(g.boss&&g.ledgePhase&&!g.ledgePhaseActive&&g.hp<g.maxHp/2){
  const stops=legalEnemyStopSpots(s,g,gMov);
  const ledges=stops.filter(p=>tile(s,p.x,p.y)==='T');
  if(ledges.length){
   const adjLedges=ledges.filter(p=>prey.some(h=>dist(h,p)===1));
   const pool=adjLedges.length?adjLedges:ledges;
   const best=[...pool].sort((a,b)=>(minHeroDist(a)-minHeroDist(b))||(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y))[0];
   const adjPrey=prey.filter(h=>dist(h,best)===1);
   if(adjPrey.length){
    const tgt=pickTarget(adjPrey);
    return {kind:'strike',triggerLedgePhase:true,dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Climbing to the ledges'};
   }
   return {kind:'ledgeClimb',triggerLedgePhase:true,dest:{x:best.x,y:best.y},path:best.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Climbing to the ledges'};
  }
  const steps=legalEnemySteps(s,g,gMov);
  const far=routes(s,g,99).filter(p=>tile(s,p.x,p.y)==='T').sort((a,b)=>(a.path.length-b.path.length)||(minHeroDist(a)-minHeroDist(b)));
  let stepDest=staySpot;
  if(far.length){
   const cand=stepAlongPath(steps,far[0].path,gMov);
   if(cand)stepDest=cand;
  }
  return {kind:'ledgeClimb',triggerLedgePhase:true,dest:{x:stepDest.x,y:stepDest.y},path:stepDest.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Climbing to the ledges'};
 }

 // ---------- LANTERN OBJECTIVES (opt-in when s.objectives has lit lanterns) ----------
 const litObjs=(s.objectives||[]).filter(o=>o.lit&&o.hp>0);
 const heroAdjNow=prey.some(h=>dist(h,g)===1);
 if(litObjs.length&&role!=='healer'&&role!=='guardian'&&!heroAdjNow){
  const rng=role==='ranged'?(g.range??2):1;
  const stops=legalEnemyStopSpots(s,g,gMov);
  const inRng=(p,o)=>role==='ranged'?(dist(o,p)<=rng&&dist(o,p)>=1):(dist(o,p)===1);
  const objSpots=stops.filter(p=>litObjs.some(o=>inRng(p,o)));
  if(objSpots.length){
   const safeSpots=role==='ranged'?objSpots.filter(p=>!prey.some(h=>dist(h,p)===1)):[];
   const pool=safeSpots.length?safeSpots:objSpots;
   const scoreObjSpot=p=>{
    const hitObjs=litObjs.filter(o=>inRng(p,o));
    const minHp=Math.min(...hitObjs.map(o=>o.hp*10));
    const distPref=(role==='ranged'&&hitObjs.some(o=>dist(o,p)===rng))?-5:0;
    return minHp+distPref+p.path.length*.1;
   };
   const best=[...pool].sort((a,b)=>scoreObjSpot(a)-scoreObjSpot(b)||(a.x-b.x)||(a.y-b.y))[0];
   const tgt=[...litObjs.filter(o=>inRng(best,o))].sort((a,b)=>(a.hp-b.hp)||a.id.localeCompare(b.id))[0];
   return {kind:'attackObjective',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Smashing the '+tgt.name};
  }
 }

 // ---------- ROLE: GUARDIAN ----------
 if(role==='guardian'){
  const anc=Array.isArray(g.anchor)?{x:g.anchor[0],y:g.anchor[1]}:{x:g.x,y:g.y};
  const rad=g.radius??2;
  const allStops=legalEnemyStopSpots(s,g,gMov);
  const inZone=allStops.filter(p=>dist(p,anc)<=rad);
  const candidates=inZone.length?inZone:[staySpot];
  const intruders=prey.filter(h=>dist(h,anc)<=rad);
  const nearBrazier=(s.fleckSources||[]).some(src=>src.active&&dist(src,anc)<=1);
  const postName=nearBrazier?'the brazier':(tile(s,anc.x,anc.y)==='T'?'the perch':'its post');
  if(intruders.length){
   const atkSpots=candidates.filter(p=>intruders.some(h=>dist(h,p)===1));
   if(atkSpots.length){
    const score=p=>{
     const onAnc=(p.x===anc.x&&p.y===anc.y)?-5:0;
     const tgtMin=Math.min(...intruders.filter(h=>dist(h,p)===1).map(h=>h.hp*10+landEffectForUnit(s,h,h)));
     return tgtMin+onAnc+p.path.length*.1;
    };
    const best=[...atkSpots].sort((a,b)=>score(a)-score(b)||(a.x-b.x)||(a.y-b.y))[0];
    const tgt=pickTarget(intruders.filter(h=>dist(h,best)===1));
    return {kind:'strike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:rad,huntingNow:false,noticed:false,label:'Holding '+postName+' against '+tgt.name};
   }
   const best=[...candidates].sort((a,b)=>{
    const da=Math.min(...intruders.map(h=>dist(h,a))),db=Math.min(...intruders.map(h=>dist(h,b)));
    return (da-db)||(dist(a,anc)-dist(b,anc))||(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y);
   })[0];
   return {kind:'guardHold',dest:{x:best.x,y:best.y},path:best.path,sightRadius:rad,huntingNow:false,noticed:false,label:'Holding '+postName};
  }
  // No intruders inside guarded area: return toward anchor without leaving radius
  let dest=staySpot;
  if(g.x!==anc.x||g.y!==anc.y){
   const onAnc=candidates.find(p=>p.x===anc.x&&p.y===anc.y);
   if(onAnc)dest=onAnc;
   else dest=[...candidates].sort((a,b)=>(dist(a,anc)-dist(b,anc))||(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y))[0];
  }
  return {kind:'guardHold',dest:{x:dest.x,y:dest.y},path:dest.path,sightRadius:rad,huntingNow:false,noticed:false,label:'Holding '+postName};
 }

 // ---------- ROLE: HEALER ----------
 if(role==='healer'){
  const healAmt=g.heal??6,healCost=g.healCost??2;
  const allies=enemies(s).filter(u=>alive(u)&&u.id!==g.id);
  const stops=legalEnemyStopSpots(s,g,gMov);
  const hThreat=heroThreatSet(s,prey);
  const wounded=allies.filter(a=>a.hp/a.maxHp<0.7);
  if((g.mp||0)>=healCost&&wounded.length){
   const reachableWounded=wounded.filter(a=>stops.some(p=>dist(p,a)<=2));
   if(reachableWounded.length){
    const target=[...reachableWounded].sort((a,b)=>{
     const fa=a.hp/a.maxHp,fb=b.hp/b.maxHp;
     return (fa-fb)||a.id.localeCompare(b.id);
    })[0];
    const healSpots=stops.filter(p=>dist(p,target)<=2);
    const best=[...healSpots].sort((a,b)=>{
     const sa=hThreat.has(a.x+','+a.y)?1:0,sb=hThreat.has(b.x+','+b.y)?1:0;
     if(sa!==sb)return sa-sb;
     const da=minHeroDist(a),db=minHeroDist(b);
     if(da!==db)return db-da;
     return (a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y);
    })[0];
    return {kind:'heal',dest:{x:best.x,y:best.y},path:best.path,targetId:target.id,targetName:target.name,healAmount:Math.min(healAmt,target.maxHp-target.hp),healCost,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Healing '+target.name};
   }
  }
  if(allies.length){
   const startAdj=prey.some(h=>dist(h,g)===1);
   const nonAdj=stops.filter(p=>!prey.some(h=>dist(h,p)===1));
   if(startAdj&&!nonAdj.length){
    const tgt=pickTarget(prey.filter(h=>dist(h,g)===1));
    return {kind:'strike',dest:{x:g.x,y:g.y},path:[],targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Fending off '+tgt.name};
   }
   const pool=nonAdj.length?nonAdj:stops;
   const best=[...pool].sort((a,b)=>{
    const scoreSpot=p=>{
     const inReach=hThreat.has(p.x+','+p.y)?100:0;
     const nearAlly=[...allies].sort((u,v)=>dist(u,p)-dist(v,p)||u.id.localeCompare(v.id))[0];
     const dAlly=dist(p,nearAlly);
     const dHero=minHeroDist(p);
     const allyHero=minHeroDist(nearAlly);
     // Keep at least 2 tiles behind the nearest ally (farther from heroes & >=2 from ally) while staying close enough to support.
     const behindPenalty=(dAlly>=2&&dHero>=allyHero+1)?0:(dAlly>=2?10:25);
     const tooFarPenalty=dAlly>4?(dAlly-4)*4:0;
     return inReach+behindPenalty+tooFarPenalty-dHero*2+p.path.length*.1;
    };
    return (scoreSpot(a)-scoreSpot(b))||(a.x-b.x)||(a.y-b.y);
   })[0];
   return {kind:'supportHold',dest:{x:best.x,y:best.y},path:best.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Keeping behind the line'};
  }
  // Cornered: no ally alive
  const atkSpots=stops.filter(p=>prey.some(h=>dist(h,p)===1));
  if(atkSpots.length){
   const best=[...atkSpots].sort((a,b)=>(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y))[0];
   const tgt=pickTarget(prey.filter(h=>dist(h,best)===1));
   return {kind:'strike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Fending off '+tgt.name};
  }
  const farBest=[...stops].sort((a,b)=>(minHeroDist(b)-minHeroDist(a))||(a.path.length-b.path.length))[0];
  return {kind:'retreat',dest:{x:farBest.x,y:farBest.y},path:farBest.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Retreating'};
 }

 // ---------- ROLE: RANGED ----------
 if(role==='ranged'){
  const rng=g.range??2;
  const stops=legalEnemyStopSpots(s,g,gMov);
  const startAdj=prey.some(h=>dist(h,g)===1);
  const safeDist2=stops.filter(p=>prey.some(h=>dist(h,p)===rng)&&!prey.some(h=>dist(h,p)===1));
  const anyDist2=stops.filter(p=>prey.some(h=>dist(h,p)===rng));
  const scoreSpot=(p,dReq)=>{
   const targets=prey.filter(h=>dist(h,p)===dReq);
   const minHp=Math.min(...targets.map(h=>h.hp*10+landEffectForUnit(s,h,h)));
   return minHp+p.path.length*.1;
  };
  if(safeDist2.length){
   const best=[...safeDist2].sort((a,b)=>scoreSpot(a,rng)-scoreSpot(b,rng)||(minHeroDist(b)-minHeroDist(a))||(a.x-b.x)||(a.y-b.y))[0];
   const tgt=pickTarget(prey.filter(h=>dist(h,best)===rng));
   return {kind:'rangedStrike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Dropping a stone on '+tgt.name};
  }
  if(startAdj){
   const nonAdj=stops.filter(p=>!prey.some(h=>dist(h,p)===1));
   if(nonAdj.length){
    const best=[...nonAdj].sort((a,b)=>{
     const da=Math.abs(minHeroDist(a)-rng),db=Math.abs(minHeroDist(b)-rng);
     return (da-db)||(minHeroDist(b)-minHeroDist(a))||(a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y);
    })[0];
    return {kind:'retreat',dest:{x:best.x,y:best.y},path:best.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Keeping distance'};
   }
   // Completely trapped adjacent: may attack at distance 1
   const tgt=pickTarget(prey.filter(h=>dist(h,g)===1));
   return {kind:'strike',dest:{x:g.x,y:g.y},path:[],targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Fending off '+tgt.name};
  }
  if(anyDist2.length){
   const best=[...anyDist2].sort((a,b)=>scoreSpot(a,rng)-scoreSpot(b,rng)||(a.x-b.x)||(a.y-b.y))[0];
   const tgt=pickTarget(prey.filter(h=>dist(h,best)===rng));
   return {kind:'rangedStrike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Dropping a stone on '+tgt.name};
  }
  if(litObjs.length&&!heroAdjNow)return planAdvanceToObjective(s,g,litObjs,gMov,staySpot,sight,pursuit,keepExitOpen);
  // Advance toward a legal distance-2 spot without stopping adjacent if possible
  const steps=legalEnemySteps(s,g,gMov);
  const far=routes(s,g,99);
  const near=far.filter(p=>(!keepExitOpen||tile(s,p.x,p.y)!=='E')&&prey.some(h=>dist(h,p)===rng)&&!prey.some(h=>dist(h,p)===1)).sort((a,b)=>a.path.length-b.path.length)[0]
   ||far.filter(p=>(!keepExitOpen||tile(s,p.x,p.y)!=='E')&&prey.some(h=>dist(h,p)===rng)).sort((a,b)=>a.path.length-b.path.length)[0];
  let stepDest=staySpot;
  if(near){
   const cand=stepAlongPath(steps.filter(q=>!prey.some(h=>dist(h,q)===1)),near.path,gMov)||stepAlongPath(steps,near.path,gMov);
   if(cand)stepDest=cand;
  }
  const closest=[...prey].sort((a,b)=>dist(a,g)-dist(b,g)||a.id.localeCompare(b.id))[0];
  return {kind:'advance',dest:{x:stepDest.x,y:stepDest.y},path:stepDest.path,targetId:closest.id,targetName:closest.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Circling to drop a stone on '+closest.name};
 }

 // ---------- ROLE: COMMANDER ----------
 if(role==='commander'){
  const alliesNear=enemies(s).some(u=>alive(u)&&u.id!==g.id&&dist(u,g)<=3);
  const stops=legalEnemyStopSpots(s,g,gMov);
  if(!alliesNear&&!(g.boss&&g.ledgePhase)){
   const best=[...stops].sort((a,b)=>{
    const da=minHeroDist(a),db=minHeroDist(b);
    if(da!==db)return db-da;
    const la=landEffectForUnit(s,g,a),lb=landEffectForUnit(s,g,b);
    if(la!==lb)return lb-la;
    return (a.path.length-b.path.length)||(a.x-b.x)||(a.y-b.y);
   })[0];
   const adjPrey=prey.filter(h=>dist(h,best)===1);
   if(adjPrey.length){
    const tgt=pickTarget(adjPrey);
    return {kind:'retreatStrike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Retreating'};
   }
   return {kind:'retreat',dest:{x:best.x,y:best.y},path:best.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:'Retreating'};
  }
  const atkSpots=stops.filter(p=>prey.some(h=>dist(h,p)===1));
  if(atkSpots.length){
   const score=p=>{
    const minHp=Math.min(...prey.filter(h=>dist(h,p)===1).map(h=>h.hp*10+landEffectForUnit(s,h,h)));
    const rallies=enemies(s).some(u=>alive(u)&&u.id!==g.id&&dist(u,p)===1)?-15:0;
    const onLedge=(g.ledgePhaseActive&&tile(s,p.x,p.y)==='T')?-50:0;
    return minHp+rallies+onLedge+p.path.length*.1;
   };
   const best=[...atkSpots].sort((a,b)=>score(a)-score(b)||(a.x-b.x)||(a.y-b.y))[0];
   const tgt=pickTarget(prey.filter(h=>dist(h,best)===1));
   const label=(g.ledgePhaseActive&&tile(s,best.x,best.y)==='T')?('Stooping from the ledge onto '+tgt.name):('Rallying the line against '+tgt.name);
   return {kind:'strike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt.id,targetName:tgt.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label};
  }
  if(litObjs.length&&!heroAdjNow)return planAdvanceToObjective(s,g,litObjs,gMov,staySpot,sight,pursuit,keepExitOpen);
  const steps=legalEnemySteps(s,g,gMov);
  const far=routes(s,g,99);
  const near=(g.ledgePhaseActive
   ?far.filter(p=>tile(s,p.x,p.y)==='T'&&prey.some(h=>dist(h,p)===1)).sort((a,b)=>a.path.length-b.path.length)[0]
   :null)
   ||far.filter(p=>(!keepExitOpen||tile(s,p.x,p.y)!=='E')&&prey.some(h=>dist(h,p)===1)).sort((a,b)=>a.path.length-b.path.length)[0];
  let stepDest=staySpot;
  if(near){
   const cand=stepAlongPath(steps,near.path,gMov);
   if(cand)stepDest=cand;
  }
  return {kind:'advance',dest:{x:stepDest.x,y:stepDest.y},path:stepDest.path,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:g.ledgePhaseActive?'Stalking from the ledges':'Rallying the line'};
 }

 // ---------- DEFAULT / SKIRMISHER (exact existing patrol -> hunt logic, bit-for-bit unchanged) ----------
 const plainLabel=g.ai==='skirmisher';
 const huntingNow=pursuit.huntingNow;
 const steps=legalEnemySteps(s,g,huntingNow?gMov:2);
 if(huntingNow){
  const spots=legalEnemyStopSpots(s,g,gMov).filter(p=>prey.some(h=>dist(h,p)===1));
  if(spots.length){
   const score=p=>Math.min(...prey.filter(h=>dist(h,p)===1).map(h=>h.hp*10+landEffectForUnit(s,h,h)))+p.path.length*.1;
   const best=[...spots].sort((a,b)=>score(a)-score(b))[0];
   const tgt=prey.filter(h=>dist(h,best)===1).sort((a,b)=>a.hp-b.hp)[0];
   return {kind:'strike',dest:{x:best.x,y:best.y},path:best.path,targetId:tgt?.id,targetName:tgt?.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:plainLabel?('Striking '+(tgt?.name||'ally')):('INTENT: Strike '+(tgt?.name||'ally')+' from ['+best.x+','+best.y+']')};
  }
  if(litObjs.length&&!heroAdjNow)return planAdvanceToObjective(s,g,litObjs,gMov,staySpot,sight,pursuit,keepExitOpen);
  const far=routes(s,g,99);
  const near=far.filter(p=>(!keepExitOpen||tile(s,p.x,p.y)!=='E')&&prey.some(h=>dist(h,p)===1)).sort((a,b)=>a.path.length-b.path.length)[0];
  let stepDest=staySpot;
  if(near){
   const cand=stepAlongPath(steps,near.path,gMov);
   if(cand)stepDest=cand;
  }
  const closest=prey.slice().sort((a,b)=>dist(a,g)-dist(b,g))[0];
  return {kind:'advance',dest:{x:stepDest.x,y:stepDest.y},path:stepDest.path,targetId:closest?.id,targetName:closest?.name,sightRadius:sight,huntingNow:true,noticed:pursuit.noticed,label:plainLabel?('Closing on '+(closest?.name||'the band')):('INTENT: Closing on '+(closest?.name||'band'))};
 }
 if(litObjs.length&&!heroAdjNow)return planAdvanceToObjective(s,g,litObjs,gMov,staySpot,sight,pursuit,keepExitOpen);
 let patDest=staySpot;
 let advanceRouteIndex=false;
 if(g.route?.length){
  let idx=g.routeIndex;
  let [rx,ry]=g.route[idx%g.route.length];
  if(rx===g.x&&ry===g.y){advanceRouteIndex=true;idx++;[rx,ry]=g.route[idx%g.route.length];}
  const far=routes(s,g,99).find(p=>p.x===rx&&p.y===ry);
  if(far?.path?.length){const [cx,cy]=far.path[0];const match=steps.find(q=>q.x===cx&&q.y===cy);if(match)patDest=match;}
 }
 return {kind:'patrol',dest:{x:patDest.x,y:patDest.y},path:patDest.path,advanceRouteIndex,sightRadius:sight,huntingNow:false,noticed:false,label:plainLabel?'Holding its beat':('PATROL (sight '+sight+') — holds beat unless spotted')};
}

function enemyTurn(s,g){
 const finishThermal=()=>{
  if(s.flightRules)g.thermalMov=(alive(g)&&tile(s,g.x,g.y)==='U')?1:0;
  if(s.protectTiles?.length&&alive(g)&&s.protectTiles.some(([px,py])=>Math.abs(g.x-px)+Math.abs(g.y-py)===1)){
   if(s.protectTurnHitRound!==s.round){
    s.protectTurnHitRound=s.round;
    s.protectRoundsCount=(s.protectRoundsCount||0)+1;
    log(s,'protectHit',{count:s.protectRoundsCount,limit:s.protectLimit||3,enemyId:g.id,enemyName:g.name,round:s.round});
   }
  }
 };
 if(g.stunned){g.stunned--;log(s,'stunned',{id:g.id});finishThermal();return;}
 if(s.calmRound1&&s.round===1&&!g.hunting){finishThermal();return;}
 const prey=heroes(s).filter(h=>alive(h)&&!h.captive&&!h.untargetable);if(!prey.length){finishThermal();return;}
 const plan=planEnemyAction(s,g);
 const isDefault=!g.ai||g.ai==='skirmisher';
 if(isDefault){
  g.hunting=plan.huntingNow;
  if(plan.noticed)log(s,'notice',{id:g.id});
  if(plan.advanceRouteIndex)g.routeIndex++;
 }else if(g.ai!=='guardian'){
  g.hunting=plan.huntingNow;
  if(plan.noticed)log(s,'notice',{id:g.id});
 }
 if(plan.path?.length){
  const from=[g.x,g.y];
  g.x=plan.dest.x;g.y=plan.dest.y;
  log(s,'enemyMove',{id:g.id,from,path:plan.path,hunting:g.hunting});
 }
 if(plan.triggerLedgePhase&&!g.ledgePhaseActive){
  g.ledgePhaseActive=true;
  log(s,'ledgePhase',{id:g.id,name:g.name,x:g.x,y:g.y});
 }
 if(plan.kind==='attackObjective'&&plan.targetId){
  const obj=(s.objectives||[]).find(o=>o.id===plan.targetId&&o.lit&&o.hp>0);
  if(obj){
   const dmg=Math.max(1,(g.att+commanderAttBonus(s,g,g))-(obj.def||0));
   const hpBefore=obj.hp;
   obj.hp=Math.max(0,obj.hp-dmg);
   const guttered=obj.hp<=0;
   if(guttered)obj.lit=false;
   log(s,'objectiveHit',{attacker:g.id,attackerName:g.name,target:obj.id,targetName:obj.name,damage:dmg,hpBefore,hpAfter:obj.hp,maxHp:obj.maxHp,guttered});
  }
  finishThermal();
  return;
 }
 if(plan.kind==='ledgeClimb'){finishThermal();return;}
 if(isDefault){
  if(!g.hunting&&prey.some(h=>dist(h,g)<=SIGHT)){g.hunting=true;log(s,'notice',{id:g.id});}
  if(!g.hunting){finishThermal();return;}
  const victims=prey.filter(h=>dist(h,g)===1).sort((a,b)=>a.hp-b.hp);
  if(victims.length)battle(s,g,victims[0]);
  finishThermal();
  return;
 }
 if(plan.kind==='heal'&&plan.targetId){
  const ally=unit(s,plan.targetId);
  if(ally&&alive(ally)&&(g.mp||0)>=(plan.healCost||2)){
   const mpBefore=g.mp;
   g.mp=Math.max(0,g.mp-(plan.healCost||2));
   const hpBefore=ally.hp;
   const gained=healAmount(ally,g.heal??6);
   ally.hp=hpBefore+gained;
   log(s,'enemyHeal',{caster:g.id,casterName:g.name,target:ally.id,targetName:ally.name,heal:gained,hpBefore,hpAfter:ally.hp,maxHp:ally.maxHp,mpBefore,mpAfter:g.mp});
  }
 }else if((plan.kind==='strike'||plan.kind==='rangedStrike'||plan.kind==='retreatStrike')&&plan.targetId){
  const tgt=unit(s,plan.targetId);
  if(tgt&&alive(tgt))battle(s,g,tgt);
 }
 finishThermal();
}
/** Pure read-only preview of an enemy unit's current declared intent (never mutates state or PRNG). */
export function predictEnemyIntent(s,g){
 if(!s||!alive(g)||g.side!=='enemy')return null;
 const plan=planEnemyAction(s,g);
 const out={kind:plan.kind,sightRadius:plan.sightRadius,dest:plan.dest,label:plan.label};
 if(plan.targetId)out.targetId=plan.targetId;
 if(plan.targetName)out.targetName=plan.targetName;
 if(plan.path?.length)out.path=plan.path;
 if(plan.healAmount!=null)out.healAmount=plan.healAmount;
 return out;
}

/* ---------- turn flow ---------- */
function checkEnd(s){
 const hs=heroes(s);
 const effMode=effectiveDefeatMode(s);
 if(effMode==='classic'){
  if(hs.some(h=>!h.escaped&&h.hp<=0)){s.status='lost';s.active=null;log(s,'lost',{reason:s.nonLethal?'yielded':'caught'});return true;}
 }else{
  const leader=s.leaderId?unit(s,s.leaderId):null;
  if(leader&&!leader.escaped&&(leader.hp<=0||isGrounded(leader)||leader.carriedOff)){
   s.status='lost';s.active=null;log(s,'lost',{reason:'leader_down',leaderId:leader.id,leaderName:leader.name});return true;
  }
  const critDown=(s.missionCritical||[]).map(id=>unit(s,id)).find(u=>u&&u.side==='hero'&&!u.escaped&&(u.hp<=0||isGrounded(u)||u.carriedOff));
  if(critDown){
   s.status='lost';s.active=null;log(s,'lost',{reason:'critical_down',unitId:critDown.id,unitName:critDown.name});return true;
  }
  const anyStanding=hs.some(h=>alive(h)&&!h.captive);
  const anyEscaped=hs.some(h=>h.escaped);
  if(!anyStanding&&!anyEscaped){
   s.status='lost';s.active=null;log(s,'lost',{reason:'all_grounded'});return true;
  }
 }
 if((s.objectives||[]).length>0&&s.objectives.every(o=>!o.lit)){
  s.status='lost';s.active=null;log(s,'lost',{reason:'dark'});return true;
 }
 if((s.protectTiles||[]).length>0&&(s.protectRoundsCount||0)>=(s.protectLimit||3)){
  s.status='lost';s.active=null;log(s,'lost',{reason:'hollow_broken',count:s.protectRoundsCount});return true;
 }
 const es=enemies(s);
 if(s.bossWin&&es.some(e=>e.boss)&&es.filter(e=>e.boss).every(e=>!alive(e))){
  s.status='won';s.active=null;log(s,'won',{reason:'boss'});return true;
 }
 if(s.fleckObjective){
  if((s.fleckSources||[]).length>0&&s.fleckSources.every(src=>!src.active)){
   s.status='won';s.active=null;log(s,'won',{reason:'flecks_disabled'});return true;
  }
  if(effMode!=='classic'&&!hs.some(h=>alive(h)&&!h.captive)){
   s.status='lost';s.active=null;log(s,'lost',{reason:'all_grounded'});return true;
  }
  return false;
 }
 if(s.rescueObjective){
  if(s.rescueOwletsOnly){
   const owlets=hs.filter(h=>h.rescueOwlet);
   if(owlets.some(o=>!o.escaped&&o.hp<=0)){s.status='lost';s.active=null;log(s,'lost',{reason:'owlet_lost'});return true;}
   if(owlets.length>0&&owlets.every(o=>o.escaped)){s.status='won';s.active=null;log(s,'won',{reason:'owlets_rescued'});return true;}
   if(effMode!=='classic'&&!hs.some(h=>alive(h)&&!h.captive&&!h.rescueOwlet)){
    s.status='lost';s.active=null;log(s,'lost',{reason:'all_grounded'});return true;
   }
   return false;
  }
  if(effMode==='classic'){
   if(hs.length>0&&hs.every(h=>!h.captive&&h.escaped)){s.status='won';s.active=null;log(s,'won',{reason:'extracted'});return true;}
  }else{
   const leader=s.leaderId?unit(s,s.leaderId):null;
   const standing=hs.filter(h=>!isGrounded(h)&&!h.carriedOff);
   if(hs.length>0&&(!leader||leader.escaped)&&!hs.some(h=>h.captive)&&standing.length>0&&standing.every(h=>h.escaped)){
    s.status='won';s.active=null;log(s,'won',{reason:'extracted'});return true;
   }
   if(!hs.some(h=>alive(h)&&!h.captive)){s.status='lost';s.active=null;log(s,'lost',{reason:'all_grounded'});return true;}
  }
  return false;
 }
 if(effMode==='classic'){
  if(hs.every(h=>h.escaped)){s.status='won';s.active=null;log(s,'won',{reason:'escaped'});return true;}
 }else{
  const leader=s.leaderId?unit(s,s.leaderId):null;
  const standing=hs.filter(h=>!isGrounded(h)&&!h.carriedOff);
  if(standing.length>0&&(!leader||leader.escaped)&&standing.every(h=>h.escaped)){
   s.status='won';s.active=null;log(s,'won',{reason:'escaped'});return true;
  }
 }
 const hasPendingEnemies=(s.pendingEnemies||[]).length>0;
 if(!s.escapeOnly&&!hasPendingEnemies&&es.length>0&&es.every(e=>!alive(e))){s.status='won';s.active=null;log(s,'won',{reason:s.nonLethal?'yielded':'routed'});return true;}
 if(effMode!=='classic'&&!hs.some(h=>alive(h)&&!h.captive)){
  s.status='lost';s.active=null;log(s,'lost',{reason:'all_grounded'});return true;
 }
 return false;
}
function applyEndOfRoundWinds(s){
 if(!s.flightRules)return;
 const liveUnits=s.units.filter(u=>alive(u)&&!u.captive&&!u.windproof).sort((a,b)=>a.id.localeCompare(b.id));
 for(const u of liveUnits){
  const ch=tile(s,u.x,u.y);
  if(ch!=='<'&&ch!=='>')continue;
  const dx=ch==='>'?1:-1;
  const nx=u.x+dx,ny=u.y;
  if(!canStop(s,u,tile(s,nx,ny)))continue;
  if(hasObjectiveAt(s,nx,ny))continue;
  const occupied=s.units.some(o=>(alive(o)||isGrounded(o))&&o!==u&&o.x===nx&&o.y===ny);
  if(occupied)continue;
  const from=[u.x,u.y];
  u.x=nx;u.y=ny;
  log(s,'windPush',{id:u.id,name:u.name,dir:dx>0?'east':'west',from,to:[nx,ny]});
 }
}
function applyFireSchedule(s,round){
 if(!s.fireSchedule||!s.fireSchedule.length)return;
 const due=s.fireSchedule.filter(e=>e.round===round);
 if(!due.length)return;
 const effMode=effectiveDefeatMode(s);
 for(const entry of due){
  for(const [fx,fy] of (entry.tiles||[])){
   if(fy<0||fy>=s.map.length||fx<0||fx>=(s.map[fy]?.length||0))continue;
   if(!s.fireTiles.some(p=>p[0]===fx&&p[1]===fy))s.fireTiles.push([fx,fy]);
   s.map[fy]=s.map[fy].slice(0,fx)+'X'+s.map[fy].slice(fx+1);
   const standing=s.units.filter(u=>!u.escaped&&(alive(u)||isGrounded(u)||u.captive)&&u.x===fx&&u.y===fy);
   if(!standing.length){
    log(s,'fireSpread',{round,tile:[fx,fy],pushed:null});
    continue;
   }
   for(const u of standing){
    const hpBefore=u.hp;
    u.hp=Math.max(0,u.hp-3);
    const [nx,ny]=freeSpotNear(s,fx,fy);
    u.x=nx;u.y=ny;
    log(s,'fireSpread',{round,tile:[fx,fy],pushed:{id:u.id,name:u.name,from:[fx,fy],to:[nx,ny],damage:hpBefore-u.hp,hpBefore,hpAfter:u.hp}});
    if(u.hp<=0){
     if(u.side==='enemy'){
      log(s,s.nonLethal?'yielded':'defeated',{id:u.id,name:u.name});
     }else{
      if(!u.rescueGuest&&!u.rescueOwlet)s.anyHeroGrounded=true;
      log(s,'fallen',{id:u.id,name:u.name});
      if(effMode!=='classic'&&!u.rescueOwlet){
       u.grounded=true;
       u.groundedRound=s.round;
       log(s,'grounded',{id:u.id,name:u.name,round:s.round});
      }
     }
    }
   }
  }
 }
}
function advance(s){
 for(let guard=0;guard<500;guard++){
  if(checkEnd(s))return s;
  if(!s.queue.length){
   if(s.holdRounds>0&&s.round>=s.holdRounds){s.status='won';s.active=null;log(s,'won',{reason:'held',round:s.round});return s;}
   if(s.round>=s.maxRounds){s.status='lost';s.active=null;log(s,'lost',{reason:'dawn'});return s;}
   applyEndOfRoundWinds(s);
   s.round++;
   applyFireSchedule(s,s.round);
   if(checkEnd(s))return s;
   if(effectiveDefeatMode(s)!=='classic'){
    for(const hu of heroes(s)){
     if(isGrounded(hu)&&hu.groundedRound!=null&&s.round>=hu.groundedRound+3){
      hu.carriedOff=true;
      hu.grounded=Boolean(hu.flightless);
      log(s,'carriedOff',{id:hu.id,name:hu.name,round:s.round});
     }
    }
   }
   for(const hu of heroes(s)){
    if(!alive(hu))continue;
    if(hu.fleckShield>0)hu.fleckShield=Math.max(0,hu.fleckShield-1);
    hu.flecked=hu.fleckShield>0?false:isInFleckField(s,hu);
   }
   if(s.bandHitBuffRounds>0){s.bandHitBuffRounds--;if(s.bandHitBuffRounds<=0)s.bandHitBuff=0;}
   for(const u of s.units){
    if(u.attBuffRounds>0){u.attBuffRounds--;if(u.attBuffRounds<=0)u.attBuff=0;}
    if(u.hitDebuffRounds>0){u.hitDebuffRounds--;if(u.hitDebuffRounds<=0)u.hitDebuff=0;}
    if(u.negateNextHitRounds>0)u.negateNextHitRounds--;
   }
   const arriving=(s.pendingHeroes||[]).filter(u=>u.joinRound<=s.round);
   if(arriving.length){
    s.pendingHeroes=s.pendingHeroes.filter(u=>u.joinRound>s.round);
    for(const u of arriving){
     const [fx,fy]=freeSpotNear(s,u.x,u.y);u.x=fx;u.y=fy;
     s.units.push(u);
     log(s,'reinforce',{id:u.id,x:fx,y:fy,spawnFrom:u.spawnFrom||[fx,Math.max(0,fy-1)],line:u.joinLine,lines:u.joinLines});
    }
   }
   const arrivingEnemies=(s.pendingEnemies||[]).filter(u=>u.joinRound<=s.round);
   if(arrivingEnemies.length){
    s.pendingEnemies=s.pendingEnemies.filter(u=>u.joinRound>s.round);
    for(const u of arrivingEnemies){
     const [fx,fy]=freeSpotNear(s,u.x,u.y);u.x=fx;u.y=fy;
     u.hunting=true;
     s.units.push(u);
     log(s,'enemyReinforce',{id:u.id,name:u.name,x:fx,y:fy,spawnFrom:u.spawnFrom||[fx,fy]});
    }
   }
   const moon=heroes(s).some(h=>alive(h)&&!h.captive&&tile(s,h.x,h.y)==='M');
   s.alert=moon?Math.max(s.alert,2):Math.max(0,s.alert-1);
   orderRound(s);log(s,'round',{round:s.round,order:[...s.queue],alert:s.alert});
  }
  const id=s.queue.shift(),u=unit(s,id);
  if(!alive(u)||u.captive)continue;
  if(u.untargetable)u.untargetable=false;
  if(u.burn&&u.burn.rounds>0){
   const bBefore=u.hp;
   const bdmg=Math.min(u.hp,u.burn.dmg||2);
   u.hp=bBefore-bdmg;
   u.burn.rounds--;
   if(u.burn.rounds<=0)u.burn=null;
   log(s,'burnTick',{id:u.id,name:u.name,damage:bdmg,hpBefore:bBefore,hpAfter:u.hp,maxHp:u.maxHp});
   if(u.hp<=0){
    if(u.side==='enemy'){log(s,s.nonLethal?'yielded':'defeated',{id:u.id,name:u.name});}
    else{
     if(!u.rescueGuest&&!u.rescueOwlet)s.anyHeroGrounded=true;
     log(s,'fallen',{id:u.id,name:u.name});
     if(effectiveDefeatMode(s)!=='classic'&&!u.rescueOwlet){u.grounded=true;u.groundedRound=s.round;log(s,'grounded',{id:u.id,name:u.name,round:s.round});}
    }
    continue;
   }
  }
  if(u.side==='hero'){
   if(u.skipTurns>0){
    u.skipTurns--;
    log(s,'stunned',{id:u.id,name:u.name,roused:true});
    continue;
   }
   s.active=id;log(s,'turn',{id});return s;
  }
  s.active=id;log(s,'turn',{id});enemyTurn(s,u);s.active=null;
 }
 return s;
}
const clone=st=>({...st,map:[...st.map],
 missionCritical:Array.isArray(st.missionCritical)?[...st.missionCritical]:[],
 protectTiles:(st.protectTiles||[]).map(p=>[p[0],p[1]]),
 fireSchedule:(st.fireSchedule||[]).map(f=>({round:f.round,tiles:(f.tiles||[]).map(p=>[p[0],p[1]])})),
 fireTiles:(st.fireTiles||[]).map(p=>[p[0],p[1]]),
 units:st.units.map(u=>({...u,items:[...u.items],spells:[...u.spells],burn:u.burn?{...u.burn}:null,route:u.route,anchor:Array.isArray(u.anchor)?[...u.anchor]:(u.anchor??null)})),
 pendingHeroes:(st.pendingHeroes||[]).map(u=>({...u,items:[...u.items],spells:[...u.spells],route:u.route,anchor:Array.isArray(u.anchor)?[...u.anchor]:(u.anchor??null)})),
 pendingEnemies:(st.pendingEnemies||[]).map(u=>({...u,items:[...u.items],spells:[...u.spells],route:u.route,anchor:Array.isArray(u.anchor)?[...u.anchor]:(u.anchor??null)})),
 objectives:(st.objectives||[]).map(o=>({...o})),
 barksPlayed:Array.isArray(st.barksPlayed)?[...st.barksPlayed]:[],
 fleckSources:(st.fleckSources||[]).map(src=>({...src})),
 fallenDecoys:(st.fallenDecoys||[]).map(d=>({...d})),
 bondRanks:{...(st.bondRanks||{})},queue:[...st.queue],events:[]});
/**
 * One complete hero turn: an optional move to (x,y) and one command.
 * action = {x,y,command:'attack'|'magic'|'dual'|'quad'|'item'|'disable'|'rescue'|'rouse'|'carry'|'relight'|'stay', target, spell, dual, quad, item, drop}
 */
export function act(state,action){
 const h0=activeUnit(state);
 if(!h0||h0.side!=='hero'||state.status!=='playing'||!action)return state;
 const x=action.x??h0.x,y=action.y??h0.y,c=action.command??'stay';
 if(!['attack','magic','dual','triple','quad','item','disable','rescue','rouse','carry','relight','stay'].includes(c))return state;
 let path=null;
 if(c==='carry'){
  const route=carryRoutes(state,action.target).find(p=>p.x===x&&p.y===y);
  if(!route||!Array.isArray(action.drop)||action.drop.length!==2)return state;
  const [dx,dy]=action.drop;
  if(!carryDropTiles(state,action.target,x,y).some(t=>t.x===dx&&t.y===dy))return state;
  path=route.path;
 }else{
  path=pathTo(state,x,y);
  if(path==null)return state;
  const cmds=commandsAt(state,x,y);
  if(c==='attack'&&!cmds.attack.includes(action.target))return state;
  if(c==='disable'&&!cmds.disable.includes(action.target))return state;
  if(c==='rescue'&&!cmds.rescue.includes(action.target))return state;
  if(c==='rouse'&&!cmds.rouse.includes(action.target))return state;
  if(c==='relight'&&!cmds.relight.includes(action.target))return state;
  if(c==='magic'&&!cmds.magic.find(m=>m.id===action.spell)?.targets.includes(action.target))return state;
  const techId=action.dual||action.triple||action.quad;
  if((c==='dual'||c==='triple'||c==='quad')&&!cmds.dualTechs.find(d=>d.id===techId&&d.usable&&(c!=='quad'||d.isQuadTech)&&(c!=='triple'||d.isTripleTech))?.targets.includes(action.target))return state;
  if(c==='item'&&!cmds.item.find(i=>i.id===action.item)?.targets.includes(action.target))return state;
 }
 const s=clone(state),h=activeUnit(s);
 const startPos=[h.x,h.y];
 if(path.length){
  const from=[h.x,h.y];h.x=x;h.y=y;log(s,'move',{id:h.id,from,path});
  if(path.some(([px,py])=>tile(s,px,py)==='M')){
   const was=s.alert;s.alert=3;
   log(s,'spotted',{id:h.id,first:was===0});
   for(const g of enemies(s))if(alive(g)&&!g.hunting&&g.ai!=='guardian'&&dist(h,g)<=6){g.hunting=true;log(s,'notice',{id:g.id});}
  }
 }
 if((s.fleckSources||[]).length){
  const wasFlecked=h.flecked;
  h.flecked=(h.fleckShield>0)?false:isInFleckField(s,h);
  if(!wasFlecked&&h.flecked)log(s,'flecked',{id:h.id,name:h.name});
 }
 const rescueLocked=Boolean(s.rescueObjective&&!s.rescueOwletsOnly&&heroes(s).some(u=>u.captive));
 if(c!=='carry'&&tile(s,h.x,h.y)==='E'&&!rescueLocked&&(!s.rescueOwletsOnly||h.rescueOwlet)){h.escaped=true;log(s,'escape',{id:h.id});}
 else if(c==='carry'){
  const g=unit(s,action.target);
  const [dx,dy]=action.drop;
  const gFrom=[g.x,g.y];
  g.x=dx;g.y=dy;
  if(g.rescueOwlet)g.captive=false;
  const ev={by:h.id,byName:h.name,target:g.id,targetName:g.name,from:gFrom,to:[dx,dy],carrierFrom:startPos,carrierTo:[h.x,h.y],path};
  gainExp(s,h,10,ev);
  log(s,'carried',ev);
  if(g.rescueOwlet&&tile(s,dx,dy)==='E'){
   g.escaped=true;
   log(s,'escape',{id:g.id,name:g.name});
  }
 }else if(c==='rouse'){
  const g=unit(s,action.target);
  const hpBefore=g.hp;
  g.hp=Math.max(1,Math.ceil(g.maxHp*0.25));
  g.grounded=Boolean(g.flightless);
  g.groundedRound=null;
  g.skipTurns=1;
  const ev={by:h.id,byName:h.name,target:g.id,targetName:g.name,hpBefore,hpAfter:g.hp,maxHp:g.maxHp};
  gainExp(s,h,10,ev);
  log(s,'roused',ev);
 }else if(c==='relight'){
  const obj=(s.objectives||[]).find(o=>o.id===action.target&&!o.lit);
  if(obj){
   const hpBefore=obj.hp;
   obj.hp=Math.min(obj.maxHp,6);
   obj.lit=true;
   const ev={by:h.id,byName:h.name,target:obj.id,targetName:obj.name,hpBefore,hpAfter:obj.hp,maxHp:obj.maxHp};
   gainExp(s,h,15,ev);
   log(s,'relight',ev);
  }
 }else if(c==='attack')battle(s,h,unit(s,action.target));
 else if(c==='triple'||(c==='dual'&&TRIPLE_TECHS[action.dual])){
  const tt=TRIPLE_TECHS[action.dual||action.triple];
  const partnerIds=(tt.trio||[]).filter(id=>id!==h.id);
  const partners=partnerIds.map(id=>unit(s,id));
  const mpBefore=h.mp;
  h.mp=Math.max(0,h.mp-tt.mpCost);
  for(const p of partners)p.mp=Math.max(0,p.mp-tt.partnerMp);
  if(tt.areaHeal){
   const rad=tt.areaHeal.radius??2;
   const amt=tt.areaHeal.heal||8;
   const healed=[];
   let clearedFleckCount=0;
   for(const u of heroes(s)){
    if(!alive(u)||u.captive||dist(u,h)>rad)continue;
    const before=u.hp;
    u.hp=Math.min(u.maxHp,u.hp+amt);
    const wasFlecked=Boolean(u.flecked);
    if(tt.clearFleck&&u.flecked){u.flecked=false;clearedFleckCount++;}
    if(u.hp>before||wasFlecked)healed.push({id:u.id,name:u.name,hpBefore:before,hpAfter:u.hp,heal:u.hp-before,clearedFleck:wasFlecked});
   }
   const ev={
    caster:h.id,partner:partnerIds[0],partners:partnerIds,target:h.id,dual:tt.id,name:tt.name,isTriple:true,
    mpBefore,mpAfter:h.mp,damage:0,healed,clearedFleckCount,cutin:tt.cutin||null
   };
   gainExp(s,h,tt.exp||30,ev);
   for(const p of partners)gainExp(s,p,Math.round((tt.exp||30)*0.5),{});
   log(s,'dualTech',ev);
  }else if(tt.targetType==='line'){
   const dir=typeof action.target==='string'&&action.target.startsWith('line:')?action.target.slice(5):'E';
   const pts=lineTilesFor(s,h,dir,tt.line||3);
   const hitFoes=enemies(s).filter(e=>alive(e)&&pts.some(p=>p.x===e.x&&p.y===e.y)).sort((a,b)=>dist(h,a)-dist(h,b)||a.id.localeCompare(b.id));
   const lineHits=[];
   let totalDmg=0,kills=0;
   for(const foe of hitFoes){
    const hpB=foe.hp;
    const m=applyIronMask(s,foe,tt.dmg||10,true);
    const dmg=Math.min(foe.hp,m.damage);
    foe.hp=hpB-dmg;
    totalDmg+=dmg;
    if(foe.ai!=='guardian'&&foe.hp>0)foe.hunting=true;
    if(tt.burn&&foe.hp>0)foe.burn={dmg:tt.burn.dmg||2,rounds:tt.burn.rounds||2};
    if(foe.hp<=0)kills++;
    lineHits.push({id:foe.id,name:foe.name,damage:dmg,hpBefore:hpB,hpAfter:foe.hp,maxHp:foe.maxHp,ironMask:m.masked,burn:Boolean(tt.burn&&foe.hp>0)});
   }
   const lead=lineHits[0]||null;
   const ev={
    caster:h.id,partner:partnerIds[0],partners:partnerIds,target:action.target,leadTarget:lead?.id||null,
    dual:tt.id,name:tt.name,isTriple:true,lineDir:dir,lineTiles:pts,lineHits,
    mpBefore,mpAfter:h.mp,damage:lead?.damage??totalDmg,totalDamage:totalDmg,
    hpBefore:lead?.hpBefore??0,hpAfter:lead?.hpAfter??0,maxHp:lead?.maxHp??0,
    ironMask:lineHits.some(x=>x.ironMask),burn:Boolean(tt.burn),cutin:tt.cutin||null
   };
   gainExp(s,h,(tt.exp||32)+(kills>0?20:0),ev);
   for(const p of partners)gainExp(s,p,Math.round((tt.exp||32)*0.5),{});
   log(s,'dualTech',ev);
   for(const lh of lineHits)if(lh.hpAfter<=0)log(s,s.nonLethal?'yielded':'defeated',{id:lh.id,name:lh.name});
  }
 }
 else if(c==='quad'||(c==='dual'&&QUAD_TECHS[action.dual])){
  const qt=QUAD_TECHS[action.dual||action.quad];
  const partnerIds=qt.squad.filter(id=>id!==h.id);
  const partners=partnerIds.map(id=>unit(s,id));
  const g=unit(s,action.target);
  const mpBefore=h.mp;
  h.mp=Math.max(0,h.mp-qt.mpCost);
  for(const p of partners)p.mp=Math.max(0,p.mp-qt.partnerMp);
  const hpBefore=g.hp;
  const m=applyIronMask(s,g,qt.dmg,true);
  const dmg=Math.min(g.hp,m.damage);
  g.hp=hpBefore-dmg;
  if(g.side==='enemy'&&g.ai!=='guardian'&&g.hp>0)g.hunting=true;
  const splash=[];
  const adjFoes=enemies(s).filter(e=>alive(e)&&e.id!==g.id&&dist(e,g)===1).sort((a,b)=>a.id.localeCompare(b.id));
  for(const sf of adjFoes){
   const sBefore=sf.hp;
   const sm=applyIronMask(s,sf,qt.splashDmg,true);
   const sdmg=Math.min(sf.hp,sm.damage);
   sf.hp=sBefore-sdmg;
   if(sf.ai!=='guardian'&&sf.hp>0)sf.hunting=true;
   splash.push({id:sf.id,name:sf.name,damage:sdmg,hpBefore:sBefore,hpAfter:sf.hp,maxHp:sf.maxHp,ironMask:sm.masked});
  }
  if(qt.selfDefBuff){
   for(const u of [h,...partners])u.defBuff=Math.min(4,(u.defBuff||0)+qt.selfDefBuff);
  }
  const ev={
   caster:h.id,partner:partnerIds[0],partners:partnerIds,target:g.id,dual:qt.id,name:qt.name,isQuad:true,
   mpBefore,mpAfter:h.mp,damage:dmg,crit:false,ironMask:m.masked,
   hpBefore,hpAfter:g.hp,maxHp:g.maxHp,splash,selfDefBuff:qt.selfDefBuff||0
  };
  gainExp(s,h,qt.exp+(g.hp===0?20:0),ev);
  for(const p of partners)gainExp(s,p,Math.round(qt.exp*0.5),{});
  log(s,'dualTech',ev);
  if(g.hp<=0)log(s,s.nonLethal?'yielded':'defeated',{id:g.id,name:g.name});
  for(const sf of splash)if(sf.hpAfter<=0)log(s,s.nonLethal?'yielded':'defeated',{id:sf.id,name:sf.name});
 }
 else if(c==='dual'){
  const dt=DUAL_TECHS[action.dual];
  const partnerId=dt.pair[0]===h.id?dt.pair[1]:dt.pair[0];
  const partner=unit(s,partnerId);
  const g=unit(s,action.target);
  const mpBefore=h.mp,partnerMpBefore=partner.mp;
  h.mp=Math.max(0,h.mp-dt.mpCost);
  partner.mp=Math.max(0,partner.mp-dt.partnerMp);
  const {rank:bondRank,bonusDmg:bondBonusDmg}=dualTechBondBonus(s,dt);
  const land=landEffectForUnit(s,g,g);
  const crit=Boolean(dt.guaranteedCrit)||(!s.fixed&&Boolean(dt.critChance)&&roll(s)<dt.critChance);
  const hpBefore=g.hp;
  const raw=dualTechRawDamage(dt,g,land,bondBonusDmg,crit);
  const m=applyIronMask(s,g,raw,true);
  const dmg=Math.min(g.hp,m.damage);
  g.hp=hpBefore-dmg;
  if(g.side==='enemy'&&g.ai!=='guardian'&&g.hp>0&&!dt.stun)g.hunting=true;
  if(dt.stun&&g.hp>0){g.stunned=dt.stun;g.hunting=false;}
  if(dt.defDebuff&&g.hp>0)g.defDebuff=Math.max(g.defDebuff||0,dt.defDebuff);
  if(dt.alertDrop)s.alert=Math.max(0,s.alert-dt.alertDrop);
  if(dt.selfDefBuff){
   h.defBuff=Math.min(4,(h.defBuff||0)+dt.selfDefBuff);
   partner.defBuff=Math.min(4,(partner.defBuff||0)+dt.selfDefBuff);
  }
  const ev={
   caster:h.id,partner:partner.id,target:g.id,dual:dt.id,name:dt.name,
   mpBefore,mpAfter:h.mp,partnerMpBefore,partnerMpAfter:partner.mp,
   damage:dmg,crit,ironMask:m.masked,bondRank,bondBonusDmg,hpBefore,hpAfter:g.hp,maxHp:g.maxHp,
   stunned:Boolean(dt.stun&&g.hp>0),defDebuff:(dt.defDebuff&&g.hp>0)?dt.defDebuff:0,
   selfDefBuff:dt.selfDefBuff||0
  };
  gainExp(s,h,dt.exp+(g.hp===0?20:0),ev);
  const pEv={};
  gainExp(s,partner,Math.round(dt.exp*0.65)+(g.hp===0?10:0),pEv);
  if(pEv.exp)ev.partnerExp=pEv.exp;
  if(pEv.levelUp)ev.partnerLevelUp=pEv.levelUp;
  log(s,'dualTech',ev);
  if(g.hp<=0)log(s,s.nonLethal?'yielded':'defeated',{id:g.id,name:g.name});
 }
 else if(c==='disable'){
  const src=(s.fleckSources||[]).find(f=>f.id===action.target&&f.active);
  if(src){
   src.active=false;
   for(const hu of heroes(s)){
    if(!hu.captive&&hu.flecked&&!isInFleckField(s,hu))hu.flecked=false;
   }
   const rem=(s.fleckSources||[]).filter(f=>f.active).length;
   const ev={by:h.id,sourceId:src.id,name:src.name,remaining:rem};
   gainExp(s,h,25,ev);
   log(s,'fleckDisabled',ev);
  }
 }else if(c==='rescue'){
  const ally=unit(s,action.target);
  if(ally&&ally.captive){
   ally.captive=false;
   if(!s.queue.includes(ally.id))s.queue.push(ally.id);
   const ev={by:h.id,id:ally.id,name:ally.name};
   gainExp(s,h,30,ev);
   log(s,'rescued',ev);
  }
 }else if(c==='magic'){
  const sp=SPELLS[action.spell];
  if(sp.disruptFleck&&typeof action.target==='string'&&action.target.startsWith('fleck:')){
   const srcId=action.target.slice(6);
   const src=(s.fleckSources||[]).find(f=>f.id===srcId&&f.active);
   if(src){
    h.mp-=sp.mp;src.active=false;
    for(const hu of heroes(s)){
     if(!hu.captive&&hu.flecked&&!isInFleckField(s,hu))hu.flecked=false;
    }
    const rem=(s.fleckSources||[]).filter(f=>f.active).length;
    const ev={caster:h.id,sourceId:src.id,name:src.name,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,remaining:rem};
    gainExp(s,h,sp.exp,ev);
    log(s,'fleckDisrupted',ev);
   }
  }else if(sp.revive){
   const g=unit(s,action.target);
   if(!isGrounded(g)||effectiveDefeatMode(s)!=='guardian')return state;
   h.mp-=sp.mp;
   const hpBefore=g.hp;
   g.hp=Math.max(1,Math.ceil(g.maxHp*sp.revive));
   g.grounded=Boolean(g.flightless);
   g.groundedRound=null;
   g.skipTurns=1;
   const ev={caster:h.id,target:g.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,heal:g.hp-hpBefore,hpBefore,hpAfter:g.hp,maxHp:g.maxHp,revived:true};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.bandHitBuff){
   h.mp-=sp.mp;
   s.bandHitBuff=sp.bandHitBuff;
   s.bandHitBuffRounds=sp.rounds||2;
   const ev={caster:h.id,target:h.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,bandHitBuff:sp.bandHitBuff,rounds:s.bandHitBuffRounds};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.adjacentAllyDef){
   h.mp-=sp.mp;
   const adj=heroes(s).filter(u=>alive(u)&&!u.captive&&u.id!==h.id&&dist(u,h)===1);
   const affected=[];
   for(const a of adj){
    const before=a.defBuff||0;
    a.defBuff=Math.min(4,before+sp.adjacentAllyDef);
    affected.push({id:a.id,name:a.name,buffDef:a.defBuff-before,defAfter:a.def+a.defBuff});
   }
   const ev={caster:h.id,target:h.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,adjacentAllyDef:sp.adjacentAllyDef,affected};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.allyAttAura){
   h.mp-=sp.mp;
   const rad=sp.allyAttAura.radius??2,att=sp.allyAttAura.att??1,rds=sp.allyAttAura.rounds??2;
   const affected=[];
   for(const a of heroes(s).filter(u=>alive(u)&&!u.captive&&dist(u,h)<=rad)){
    a.attBuff=Math.max(a.attBuff||0,att);
    a.attBuffRounds=Math.max(a.attBuffRounds||0,rds);
    affected.push({id:a.id,name:a.name,attBuff:a.attBuff,rounds:a.attBuffRounds});
   }
   const ev={caster:h.id,target:h.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,allyAttAura:{radius:rad,att,rounds:rds},affected};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.untargetableUntilNextTurn){
   h.mp-=sp.mp;
   h.untargetable=true;
   const ev={caster:h.id,target:h.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,untargetable:true};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.areaHeal){
   h.mp-=sp.mp;
   const rad=sp.areaHeal.radius??1,amt=sp.areaHeal.heal??6,incSelf=sp.areaHeal.includeSelf!==false;
   const healed=[];
   for(const a of heroes(s).filter(u=>alive(u)&&!u.captive&&(incSelf||u.id!==h.id)&&dist(u,h)<=rad)){
    const before=a.hp;
    const gain=healAmount(a,amt);
    a.hp=before+gain;
    if(gain>0)healed.push({id:a.id,name:a.name,heal:gain,hpBefore:before,hpAfter:a.hp,maxHp:a.maxHp});
   }
   const ev={caster:h.id,target:h.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,areaHeal:healed,heal:healed.reduce((acc,x)=>acc+x.heal,0)};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.targetType==='tile'&&typeof action.target==='string'&&action.target.startsWith('tile:')){
   const [tx,ty]=action.target.slice(5).split(',').map(Number);
   const rad=sp.areaRadius??2,debuff=sp.enemyHitDebuff??20,rds=sp.rounds??2;
   h.mp-=sp.mp;
   const affected=[];
   for(const foe of enemies(s).filter(e=>alive(e)&&Math.abs(e.x-tx)+Math.abs(e.y-ty)<=rad)){
    foe.hitDebuff=Math.max(foe.hitDebuff||0,debuff);
    foe.hitDebuffRounds=Math.max(foe.hitDebuffRounds||0,rds);
    affected.push({id:foe.id,name:foe.name,hitDebuff:foe.hitDebuff,rounds:foe.hitDebuffRounds});
   }
   const ev={caster:h.id,target:action.target,tile:[tx,ty],spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,enemyHitDebuff:debuff,rounds:rds,affected};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else if(sp.negateNextHit){
   const g=unit(s,action.target);
   h.mp-=sp.mp;
   g.negateNextHitRounds=Math.max(g.negateNextHitRounds||0,sp.rounds||2);
   const ev={caster:h.id,target:g.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,negateNextHit:true,rounds:g.negateNextHitRounds};
   gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
  }else{
   const g=unit(s,action.target);
   if(sp.buffDef||sp.buffAgi||sp.clearFleck){
    const eff=allyBuffEffect(s,sp,g,g);
    if(!eff.hasEffect&&!sp.clearFleck)return state;
    h.mp-=sp.mp;
    const hpBefore=g.hp;
    const beforeDef=g.def+(g.defBuff||0),beforeAgi=g.agi+(g.agiBuff||0);
    if(sp.buffDef)g.defBuff=Math.min(4,(g.defBuff||0)+sp.buffDef);
    if(sp.buffAgi)g.agiBuff=Math.min(4,(g.agiBuff||0)+sp.buffAgi);
    if(sp.clearFleck){g.flecked=false;const sr=sp.fleckShieldRounds||eff.shieldRounds||2;g.fleckShield=Math.max(g.fleckShield||0,sr);}
    const afterDef=g.def+(g.defBuff||0),afterAgi=g.agi+(g.agiBuff||0);
    const ev={caster:h.id,target:g.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,buffDef:afterDef-beforeDef,defDuration:eff.defDuration,defAfter:afterDef,buffAgi:afterAgi-beforeAgi,agiAfter:afterAgi,clearedFleck:eff.clearsFleck||Boolean(sp.clearFleck),fleckShield:g.fleckShield||0,fleckShieldGain:eff.fleckShieldGain,hpBefore,hpAfter:g.hp,maxHp:g.maxHp};
    gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
   }else{
    h.mp-=sp.mp;
    const hpBefore=g.hp;
    if(sp.heal){
     g.hp=hpBefore+healAmount(g,sp.heal);
     const ev={caster:h.id,target:g.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,heal:g.hp-hpBefore,hpBefore,hpAfter:g.hp,maxHp:g.maxHp};
     gainExp(s,h,sp.exp,ev);log(s,'magic',ev);
    }else{
     const land=landEffectForUnit(s,g,g);
     const hitCount=sp.hits||1;
     const hitLogs=[];
     let totalDmg=0,anyCrit=false,anyMasked=false;
     for(let hi=0;hi<hitCount&&g.hp>0;hi++){
      const crit=!s.fixed&&Boolean(sp.critChance)&&roll(s)<sp.critChance;
      if(crit)anyCrit=true;
      const raw=magicRawDamage(sp,g,land,crit,s);
      const m=raw>0?applyIronMask(s,g,raw,true):{damage:0,masked:false};
      if(m.masked)anyMasked=true;
      const dHit=raw>0?Math.min(g.hp,m.damage):0;
      g.hp-=dHit;
      totalDmg+=dHit;
      hitLogs.push({damage:dHit,crit,ironMask:m.masked});
     }
     if(g.side==='enemy'&&g.ai!=='guardian'&&g.hp>0&&!sp.stun)g.hunting=true;
     if(sp.stun&&g.hp>0){g.stunned=sp.stun;g.hunting=false;}
     if(sp.defDebuff&&g.hp>0)g.defDebuff=Math.max(g.defDebuff||0,sp.defDebuff);
     if(sp.burn&&g.hp>0)g.burn={dmg:sp.burn.dmg,rounds:sp.burn.rounds};
     if(sp.alertDrop)s.alert=Math.max(0,s.alert-sp.alertDrop);
     const ev={caster:h.id,target:g.id,spell:sp.id,mpBefore:h.mp+sp.mp,mpAfter:h.mp,damage:totalDmg,crit:anyCrit,hits:hitCount>1?hitLogs:undefined,ironMask:anyMasked,vsFleckActive:Boolean(sp.vsFleckMultiplier&&isInFleckField(s,g)),burn:sp.burn&&g.hp>0?{...sp.burn}:null,hpBefore,hpAfter:g.hp,maxHp:g.maxHp,stunned:Boolean(sp.stun&&g.hp>0),defDebuff:(sp.defDebuff&&g.hp>0)?sp.defDebuff:0};
     gainExp(s,h,sp.exp+(g.hp===0?18:0),ev);log(s,'magic',ev);
     if(g.hp<=0)log(s,s.nonLethal?'yielded':'defeated',{id:g.id,name:g.name});
    }
   }
  }
 }else if(c==='item'){
  const it=ITEMS[action.item],t=unit(s,action.target);h.items.splice(h.items.indexOf(it.id),1);
  const hpBefore=t.hp;t.hp=hpBefore+healAmount(t,it.heal);
  const ev={user:h.id,target:t.id,item:it.id,hpBefore,hpAfter:t.hp,maxHp:t.maxHp};gainExp(s,h,it.exp,ev);log(s,'item',ev);
 }else log(s,'stay',{id:h.id});
 if(s.flightRules)h.thermalMov=(alive(h)&&tile(s,h.x,h.y)==='U')?1:0;
 s.active=null;
 return advance(s);
}

/* ---------- Parliament Trials grading (S11b) ---------- */
export const TRIAL_GRADE_RANK={bronze:1,silver:2,gold:3};
export function compareTrialGrades(a,b){
 return (TRIAL_GRADE_RANK[String(a||'').toLowerCase()]||0)-(TRIAL_GRADE_RANK[String(b||'').toLowerCase()]||0);
}
export function bestTrialGrade(prev,next){
 if(!prev)return next||null;
 if(!next)return prev||null;
 return compareTrialGrades(next,prev)>0?next:prev;
}
export function gradeTrial(trial,st){
 if(!st||st.status!=='won')return null;
 const round=Number(st.round||1);
 const limit=Number(trial?.limit??st.maxRounds??20);
 const goldRounds=Number(trial?.goldRounds??limit);
 const anyDown=Boolean(st.anyHeroGrounded)||(st.units||[]).some(u=>u&&u.side==='hero'&&!u.rescueGuest&&!u.captive&&(u.hp<=0||isGrounded(u)||u.carriedOff));
 if(round<=goldRounds&&!anyDown)return 'gold';
 if(round<=limit)return 'silver';
 return 'bronze';
}

