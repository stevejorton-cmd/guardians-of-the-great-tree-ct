const BUILD_ID = "v6.0-chrono-edition";
if (typeof window !== "undefined") window.BUILD_ID = BUILD_ID;
import {playTytoIntro} from './intro.mjs';
import {chapters,chapter,prologue,tytoWest,tytoFloor,tytoScuffle,LEGACY_TYTO_SCUFFLE_MAPS,campBetweenChapters,cast,castOf,ENEMY_ARCHETYPES,POSE_META,ZONE_OBJECTS,WORLD_ZONES,WORLD_STRIPS,GEAR_ANCHORS,GRIP_CLAW_RIG,GEAR_LAYER_PREFIX,GEAR_LAYER_TINT,resolveGearLayer,resolveDialoguePortrait,FORGE_REWARD_ICONS,ARC_BATTLES as _BASE_ARC_BATTLES,SIEGE_BATTLES,ENCOUNTER_BATTLES,TRIAL_BATTLES,QUEST_BATTLES,fgObjects,OUTDOOR_SEAMS,ACCESSORIES,CHAW_TRAINING,CHAW_MILESTONES} from './chapter.mjs';
import {PARLIAMENT_TRIALS} from './encounters-v6.mjs';
import {QUEST_ORDER,QUESTS,QUEST_BATTLE_NOTES,HEARTH_AND_STAR_UNLOCK_LINE} from './quests-v6.mjs';
import {PROMOTION_LEVEL,PROMOTION_TECHNIQUES,PROMOTIONS,SECRET_ITEMS,PROMOTION_RITE} from './promotions-v6.mjs';
import {BOND_PAIRS_V6,BOND_PROGRESS,BOND_SCENES_V6,TRIPLE_TECHS_V6} from './bonds-v6.mjs';
import {MATERIALS,DROP_TABLES,FORGE_ACCESSORIES,RECIPES,FORGE_LINES,LEITMOTIFS,NG_PLUS} from './forge-and-finale-v6.mjs';
import {ACT1_CHECKLIST,ACT1_DEFAULT_FLAGS,ACT1_DIALOGUE,ACT1_FOLIOS,ACT1_FOLIO_ORDER,ACT1_POST_ESCAPE_REVISITS,ACT1_SCENES,firstMeatErrandCount,getAct1Objective} from './act1-scenes.mjs';
import {ACT2_CHECKLIST,ACT2_DEFAULT_FLAGS,ACT2_FOLIOS,ACT2_FOLIO_ORDER,ACT2_SCENES,getAct2Objective} from './act2-scenes.mjs';
import {ACT3_CHECKLIST,ACT3_DEFAULT_FLAGS,ACT3_FOLIOS,ACT3_SCENES,CHRONICLE_CARDS,EPILOGUE_SEQUENCE,SIEGE_BATTLE_TEXT,buildEpilogueChronicle,getAct3Objective} from './act3-scenes.mjs';
import {HEARTH_SANCTUARIES,WORLD_CONSEQUENCES,BOND_HEART_META,ALL_BOND_PAIRS_BASE,defaultWorldConsequences,ensureWorldFlags,recordWorldConsequence,getActiveConsequences,getHearthBuff,activateHearthBuff,consumeHearthBuff,applyHearthAndConsequenceBattleModifiers,bondSceneKey,recordBattleBondAdjacency,isBondRankUnlocked,getAvailableCampfireTalks,getReplayableCampfireTalks,buildBondHeartScene,BESTIARY_ENTRIES,formatDialogueHtml,formatDialoguePrefix,stripDialogueMarkup,ensurePersonalQuestFlags,getPersonalQuestState,isOtulissaQuestMissed,canOfferPersonalQuest,offerPersonalQuest,activatePersonalQuest,markPersonalQuestMissed,completePersonalQuest,listPersonalQuestObjectives,dropTableKeyForBattle,rollBattleDrops,applyMaterialDrops,parseTrialReward,awardTrialMaterialRewards,plusAccessoryId,buildPlusAccessory,allForgeAccessories,canCraftRecipe,craftRecipe,NG_PLUS_SLOT_SUFFIX,ngPlusSlotKey,buildNewGamePlusState,scaleEnemyStatsForNgPlus,takeNgPlusCallback,injectNgPlusCallback,previousPromotionLabel,startNewGamePlusInStorage} from './bond-and-world.mjs';
import {MUSIC_THEMES,MUSIC_THEME_LIST,MUSIC_STINGERS,MUSIC_MOTIFS,resolveThemeId,createScoreEngine} from './music.mjs';
import {DIR_VECTORS,OPPOSITE_DIR,MOTION_CONFIG,OWL_LOCOMOTION,locomotionFor,canOwlFlyNow,keyToExploreDir,createExploreInput,pressExploreDir,releaseExploreDir,clearExploreInput,chooseNextMoveDir,tryReverseSegment,computeOwlStrideFrame,pushTrailPoint,advanceCompanionTrail,CAMERA_CONFIG,createCameraRig,stepCameraLookAhead,computeCloseCameraTarget,stepSmoothCamera,createNpcWalker,tickNpcWalker,pauseNpcWalkerForTalk,resumeNpcWalker,updateNpcApproachReaction,validateNpcRoute,startNpcStoryMove,isNpcStoryMoveActive,patrolSees,contactKind,encounterBattleSetup,applyEncounterContactSetup,stepPatrolChase} from './explore-motion.mjs';
import {CT_TECHS,CT_DUAL_TECHS,CT_TRIPLE_TECHS,CT_ITEMS,selectActiveTrio,createCtBattle,livingHeroes,livingEnemies,livingCombatEnemies,activeBraziers,readyHeroes,targetsInArea,availableDualTechsFor,availableTripleTechsFor,executeHeroAction,tickAtb,awardCtBattleExp,gradeCtTrial} from './ct-battle.mjs';
import {createBattle,activeUnit,reachable,passOverTiles,pathTo,legalPathBetween,carryDropTiles,carryRoutes,lineTilesFor,commandsAt,techniquesAt,dualTechsAt,act,traversable,canPass,canStop,effectiveDefeatMode,landEffect,landEffectForUnit,fleckTiles,isInFleckField,isUnitFlecked,fleckPenaltyForUnit,unit,alive,isGrounded,dist,SPELLS,TECHNIQUES,DUAL_TECHS,TRIPLE_TECHS,QUAD_TECHS,ITEMS,predictCombat,predictEnemyIntent,strikeThreat,TRIAL_GRADE_RANK,compareTrialGrades,bestTrialGrade,gradeTrial} from './engine.mjs';
const ARC_BATTLES={..._BASE_ARC_BATTLES,...(SIEGE_BATTLES||{}),...(ENCOUNTER_BATTLES||{}),...(TRIAL_BATTLES||{}),...(QUEST_BATTLES||{})};

const $=id=>document.getElementById(id);
function setFormattedText(el,raw,visibleChars=null){
 if(!el)return;
 const plain=stripDialogueMarkup(raw);
 const slicePlain=visibleChars==null?plain:Array.from(plain).slice(0,visibleChars).join('');
 const html=visibleChars==null?formatDialogueHtml(raw):formatDialoguePrefix(raw,visibleChars);
 el.textContent=slicePlain;
 el.innerHTML=html;
}
const assets=globalThis.OWL_ASSETS||{};
const onlinePacks=globalThis.OWL_PACKS||{};
const hasBundledAssets=Boolean(globalThis.OWL_ASSETS);
const hasOnlinePacks=Boolean(globalThis.OWL_ONLINE&&globalThis.OWL_PACKS);
const PACK_LABELS={
 core:'Tyto Forest & Parliament Core',
 shared:'Band Battle Techniques & Gear',
 act1:'St. Aegolius Canyon',
 act2:'Kuneer, Hoolemere & Bitter Sea',
 'great-tree':'The Great Tree of Ga’Hoole',
 siege:'The Siege of the Great Tree'
};
const packLoadedSet=new Set();
const packInFlight=new Map();
const decodedImageUrls=new Set();
const preloadedImageCache=new Map();
const packKeysCache=new Map();
function keysInPack(packName){
 if(packKeysCache.has(packName))return packKeysCache.get(packName);
 const keys=[];
 for(const [k,meta] of Object.entries(onlinePacks)){
  if(meta&&meta.pack===packName)keys.push(k);
 }
 packKeysCache.set(packName,keys);
 return keys;
}
function assetUrl(key){
 if(!key)return '';
 if(key.startsWith('data:'))return key;
 if(assets[key])return assets[key];
 if(onlinePacks[key]?.url)return onlinePacks[key].url;
 return './assets/'+key;
}
const asset=assetUrl;
const hasAsset=key=>{
 if(!key)return false;
 if(hasBundledAssets)return Boolean(assets[key]);
 if(hasOnlinePacks)return Boolean(onlinePacks[key]?.url);
 return true;
};
const pickAsset=(preferred,fallback)=>(preferred&&hasAsset(preferred))?preferred:fallback;
const ACT1_CLIP_PATHS={
 'cutscene-tyto-storm.mp4':'./docs/act-1-cutscenes/clips/01-tyto-storm.mp4',
 'cutscene-tyto-hollow.mp4':'./docs/act-1-cutscenes/clips/02-tyto-inside-the-hollow.mp4',
 'cutscene-shadow-roots.mp4':'./docs/act-1-cutscenes/clips/03-shadow-under-the-roots.mp4',
 'cutscene-patrol-narrows.mp4':'./docs/act-1-cutscenes/clips/05-patrol-at-the-narrows.mp4',
 'cutscene-grimble-payoff.mp4':'./docs/act-1-cutscenes/clips/06-grimble-payoff.mp4',
 'cutscene-canyon-arrival.mp4':'./assets/cutscene-canyon-arrival.mp4',
 'cutscene-kuneer-crossing.mp4':'./assets/cutscene-kuneer-crossing.mp4'
};
const cutsceneSrc=key=>{
 if(!key)return '';
 if(hasBundledAssets)return assets[key]||'';
 if(hasOnlinePacks)return onlinePacks[key]?.url||'';
 return assets[key]||ACT1_CLIP_PATHS[key]||'';
};
const canDecodeBrowserImages=(()=>{
 try{return typeof Image==='function'&&('complete' in new Image());}catch{return false;}
})();
function loadAndDecodeImage(url){
 if(!url||decodedImageUrls.has(url)||!canDecodeBrowserImages)return Promise.resolve({ok:true,url});
 return new Promise(resolve=>{
  const img=new Image();
  let settled=false;
  let loadTimer=null;
  const done=ok=>{
   if(settled)return;
   settled=true;
   if(loadTimer){clearTimeout(loadTimer);loadTimer=null;}
   if(ok){decodedImageUrls.add(url);preloadedImageCache.set(url,img);}
   resolve({ok,url});
  };
  const safeDecode=()=>{
   if(loadTimer){clearTimeout(loadTimer);loadTimer=null;}
   if(typeof img.decode!=='function'){done(true);return;}
   let timer=setTimeout(()=>done(true),1500);
   img.decode().then(()=>{clearTimeout(timer);done(true);}).catch(()=>{clearTimeout(timer);done(true);});
  };
  loadTimer=setTimeout(()=>{
   if(!settled){img.onload=img.onerror=null;done(Boolean(img.complete&&img.naturalWidth>0));}
  },30000);
  img.decoding='async';
  img.onload=safeDecode;
  img.onerror=()=>done(false);
  img.src=url;
  if(img.complete&&img.naturalWidth>0)safeDecode();
 });
}
async function loadImageWithRetry(url,loader=loadAndDecodeImage){
 let res=await loader(url);
 if(!res?.ok)res=await loader(url);
 return res;
}
function setPackLoaderUI({visible=false,pct=0,status='',showError=false,onRetry=null,onContinue=null}){
 const el=$('pack-loader');
 if(!el)return;
 el.hidden=!visible;
 const fill=$('pack-loader-fill');
 if(fill)fill.style.width=Math.max(0,Math.min(100,Math.round(pct)))+'%';
 const st=$('pack-loader-status');
 if(st&&status)st.textContent=status;
 const acts=$('pack-loader-actions');
 if(acts)acts.hidden=!showError;
 const rBtn=$('pack-loader-retry');
 if(rBtn)rBtn.onclick=onRetry||null;
 const cBtn=$('pack-loader-continue');
 if(cBtn)cBtn.onclick=onContinue||null;
}
function ensurePack(name,opts={}){
 if(!hasOnlinePacks||!name||packLoadedSet.has(name))return Promise.resolve({pack:name,ok:true,failed:[]});
 if(!canDecodeBrowserImages){packLoadedSet.add(name);return Promise.resolve({pack:name,ok:true,failed:[]});}
 const showUi=Boolean(opts.showUi);
 if(packInFlight.has(name))return packInFlight.get(name);
 const keys=keysInPack(name).filter(k=>onlinePacks[k]?.type==='image/webp');
 if(!keys.length){
  packLoadedSet.add(name);
  return Promise.resolve({pack:name,ok:true,failed:[]});
 }
 const runLoad=async(targetKeys)=>{
  const total=targetKeys.length;
  let loaded=0;
  const failed=[];
  let uiShown=false;
  let uiTimer=null;
  const label=PACK_LABELS[name]||name;
  if(showUi){
   uiTimer=setTimeout(()=>{
    uiShown=true;
    setPackLoaderUI({visible:true,pct:(loaded/total)*100,status:`Loading ${label} (${loaded}/${total})…`});
   },80);
  }
  const CONCURRENCY=8;
  let cursor=0;
  const worker=async()=>{
   while(cursor<targetKeys.length){
    const k=targetKeys[cursor++];
    const url=onlinePacks[k]?.url;
    const res=await loadImageWithRetry(url);
    loaded++;
    if(!res.ok)failed.push(k);
    if(uiShown){
     setPackLoaderUI({visible:true,pct:(loaded/total)*100,status:`Loading ${label} (${loaded}/${total})…`});
    }
   }
  };
  await Promise.all(Array.from({length:Math.min(CONCURRENCY,targetKeys.length)},worker));
  if(uiTimer)clearTimeout(uiTimer);
  if(!failed.length){
   packLoadedSet.add(name);
   if(showUi)setPackLoaderUI({visible:false,pct:100,showError:false});
   return {pack:name,ok:true,failed:[]};
  }
  if(!showUi){
   return {pack:name,ok:false,failed};
  }
  return new Promise(resolve=>{
   setPackLoaderUI({
    visible:true,
    pct:(loaded/total)*100,
    status:`Could not load ${failed.length} asset${failed.length===1?'':'s'} in ${label}. Check connection and retry.`,
    showError:true,
    onRetry:()=>{
     setPackLoaderUI({visible:true,pct:0,status:`Retrying ${label}…`,showError:false});
     runLoad(failed).then(resolve);
    },
    onContinue:()=>{
     packLoadedSet.add(name);
     setPackLoaderUI({visible:false,pct:100,showError:false});
     resolve({pack:name,ok:false,failed});
    }
   });
  });
 };
 const p=runLoad(keys).finally(()=>{packInFlight.delete(name);});
 packInFlight.set(name,p);
 return p;
}
async function ensurePacks(names,opts={}){
 const list=[...new Set((names||[]).filter(Boolean))];
 if(!hasOnlinePacks||!list.length)return [];
 const pending=list.filter(n=>!packLoadedSet.has(n));
 if(!pending.length)return [];
 const out=[];
 for(const n of pending)out.push(await ensurePack(n,opts));
 return out;
}
function prefetchPack(name){
 if(!hasOnlinePacks||!name||packLoadedSet.has(name)||packInFlight.has(name))return;
 const kick=()=>{void ensurePack(name,{showUi:false}).catch(()=>{});};
 if(typeof requestIdleCallback==='function')requestIdleCallback(kick,{timeout:1500});
 else setTimeout(kick,120);
}
function packsForZone(zk){
 if(!zk)return ['core'];
 if(['familyNest','familyNestNight','prologue','tytoBough','tytoHigh','tytoWest','tytoFloor','tytoPebble'].includes(zk))return ['core'];
 if(['chapter','stAggiePits','stAggieWatch'].includes(zk))return ['core','act1'];
 if(['campBetweenChapters','kuneerDunes','chapter2'].includes(zk))return ['core','act2'];
 if(zk==='saguaroHollow')return ['core','great-tree','act2'];
 if(['chapter3','treeRoots','treeCanopy'].includes(zk))return ['core','great-tree'];
 return ['core','act2'];
}
function packsForChapter(idx){
 if(idx===0)return ['core','act1','shared'];
 if(idx===1)return ['core','act2','shared'];
 if(idx===2)return ['core','great-tree','shared'];
 return ['core','act2','shared'];
}
function packsForArcBattle(battleId){
 if(battleId==='aggiePitsSkirmish'||battleId==='encounterPelletUprising')return ['core','act1','act2','shared'];
 if(battleId==='hoolemereMistPatrol')return ['core','act2','shared'];
 if(typeof battleId==='string'&&battleId.startsWith('siege'))return ['core','great-tree','shared','siege'];
 if(TRIAL_BATTLES?.[battleId])return ['core','great-tree','act2','siege','shared'];
 if(ARC_BATTLES?.[battleId]?.questId)return ['core','great-tree','act1','act2','shared'];
 if(ENCOUNTER_BATTLES?.[battleId])return ['core','great-tree','act2','shared'];
 return ['core','act2','shared'];
}
function prefetchNextPack(){
 if(!hasOnlinePacks)return;
 if(storyFlags?.act2PostRescueSeen)prefetchPack('siege');
 if(inPrologue||['familyNest','prologue','tytoBough','tytoHigh','tytoWest','tytoFloor','tytoPebble'].includes(currentZoneKey)){
  prefetchPack('shared');prefetchPack('act1');
 }else if(currentZoneKey==='chapter'||currentZoneKey==='stAggiePits'||currentZoneKey==='stAggieWatch'||chapterIndex===0){
  prefetchPack('shared');prefetchPack('act2');
 }else if(inCamp||currentZoneKey==='campBetweenChapters'||currentZoneKey==='kuneerDunes'||currentZoneKey==='chapter2'||chapterIndex===1){
  prefetchPack('great-tree');
 }else if(chapterIndex===2||currentZoneKey==='chapter3'||currentZoneKey==='treeRoots'||currentZoneKey==='treeCanopy'){
  prefetchPack('act2');prefetchPack('great-tree');
 }else if(chapterIndex>=3){
  prefetchPack('great-tree');
 }
}
const skippedImmediateKeys=new Set();
function collectCastImmediateKeys(id,out,{battle=false}={}){
 if(!id)return;
 const c=cast?.[id]||ENEMY_ARCHETYPES?.[id];
 if(!c)return;
 const promo=typeof promoInfoFor==='function'?promoInfoFor(id):null;
 const promoKeys=promo?.art?[promo.art+'-portrait.webp','battle-'+promo.art+'.webp']:[];
 const list=battle
  ?[...promoKeys,c.battleReady,c.battleIdle,c.battle,c.battleCracked,c.portrait,c.bust,c.sprite,c.idle]
  :[...promoKeys,c.idle,c.sprite,c.portrait,c.bust,c.poses?.idle,c.poses?.neutral];
 for(const k of list)if(typeof k==='string'&&onlinePacks[k]?.type==='image/webp')out.add(k);
}
function collectZoneImmediateKeys(z){
 const out=new Set();
 if(!z)return [];
 if(typeof z.exploreBg==='string'&&onlinePacks[z.exploreBg]?.type==='image/webp')out.add(z.exploreBg);
 if(typeof z.mapBg==='string'&&onlinePacks[z.mapBg]?.type==='image/webp')out.add(z.mapBg);
 collectCastImmediateKeys('soren',out);
 collectCastImmediateKeys('gylfie',out);
 for(const npc of (z.exploreNpcs||[])){
  const cid=npc.id||npc.cast;
  collectCastImmediateKeys(cid,out);
  if(z===WORLD_ZONES?.familyNest){
   const c=cast?.[cid];
   const anim=[c?.flight,c?.poses?.launch,c?.poses?.land,...(Array.isArray(c?.poses?.walk)?c.poses.walk:[]),...(Array.isArray(c?.poses?.flight)?c.poses.flight:[])];
   for(const k of anim)if(typeof k==='string'&&onlinePacks[k]?.type==='image/webp')out.add(k);
  }
 }
 for(const enc of (z.encounters||[])){
  const cid=enc.sprite==='crow'?'crow':(enc.sprite==='pure-one'||enc.sprite==='pure_one')?'pure_one_soldier':(enc.sprite==='raider'?'raider':enc.sprite==='skua'?'skua':'guard');
  collectCastImmediateKeys(cid,out);
 }
 for(const prop of (z.exploreProps||[])){
  if(typeof prop.img==='string'&&onlinePacks[prop.img]?.type==='image/webp')out.add(prop.img);
 }
 return [...out];
}
function collectBattleImmediateKeys(spec,snapshot=null){
 const out=new Set();
 if(spec?.mapBg&&onlinePacks[spec.mapBg]?.type==='image/webp')out.add(spec.mapBg);
 const units=snapshot?.units||[...(spec?.heroes||[]),...(spec?.enemies||[])];
 for(const u of units)collectCastImmediateKeys(u.cast||u.archetype||u.id,out,{battle:true});
 for(const d of (snapshot?.fallenDecoys||spec?.fallenDecoys||[])){
  if(typeof d?.sprite==='string'&&onlinePacks[d.sprite]?.type==='image/webp')out.add(d.sprite);
 }
 return [...out];
}
function scheduleBackgroundPacks(packNames){
 if(!hasOnlinePacks)return;
 for(const p of new Set((packNames||[]).filter(Boolean)))prefetchPack(p);
 if(storyFlags?.promotions&&Object.keys(storyFlags.promotions).length)prefetchPack('great-tree');
 prefetchNextPack();
}
function ensureImmediateKeys(keys,bgPacks=[],{label='the Parliament',showUi=true}={}){
 if(!hasOnlinePacks||!canDecodeBrowserImages)return null;
 const pending=[...new Set((keys||[]).filter(k=>k&&onlinePacks[k]?.type==='image/webp'&&!decodedImageUrls.has(onlinePacks[k].url)&&!skippedImmediateKeys.has(k)))];
 if(!pending.length){
  scheduleBackgroundPacks(bgPacks);
  return null;
 }
 const runLoad=async(targetKeys)=>{
  const total=targetKeys.length;
  let loaded=0;
  const failed=[];
  let uiShown=false;
  let uiTimer=null;
  if(showUi){
   uiTimer=setTimeout(()=>{
    uiShown=true;
    setPackLoaderUI({visible:true,pct:(loaded/total)*100,status:`Loading ${label} (${loaded}/${total})…`});
   },120);
  }
  const CONCURRENCY=8;
  let cursor=0;
  const worker=async()=>{
   while(cursor<targetKeys.length){
    const k=targetKeys[cursor++];
    const url=onlinePacks[k]?.url;
    const res=await loadImageWithRetry(url);
    loaded++;
    if(!res.ok)failed.push(k);
    if(uiShown)setPackLoaderUI({visible:true,pct:(loaded/total)*100,status:`Loading ${label} (${loaded}/${total})…`});
   }
  };
  await Promise.all(Array.from({length:Math.min(CONCURRENCY,targetKeys.length)},worker));
  if(uiTimer)clearTimeout(uiTimer);
  if(!failed.length){
   if(showUi)setPackLoaderUI({visible:false,pct:100,showError:false});
   scheduleBackgroundPacks(bgPacks);
   return {ok:true,failed:[]};
  }
  if(!showUi)return {ok:false,failed};
  return new Promise(resolve=>{
   setPackLoaderUI({
    visible:true,
    pct:(loaded/total)*100,
    status:`Could not load ${failed.length} asset${failed.length===1?'':'s'} in ${label}. Check connection and retry.`,
    showError:true,
    onRetry:()=>{
     setPackLoaderUI({visible:true,pct:0,status:`Retrying ${label}…`,showError:false});
     runLoad(failed).then(resolve);
    },
    onContinue:()=>{
     for(const fk of failed)skippedImmediateKeys.add(fk);
     setPackLoaderUI({visible:false,pct:100,showError:false});
     scheduleBackgroundPacks(bgPacks);
     resolve({ok:false,failed});
    }
   });
  });
 };
 return runLoad(pending);
}
let packTransitionSeq=0;
function withPacksReady(packNames,fn){
 if(!hasOnlinePacks||!canDecodeBrowserImages)return fn();
 const pending=(packNames||[]).filter(p=>p&&!packLoadedSet.has(p));
 if(!pending.length)return fn();
 const seq=++packTransitionSeq;
 return ensurePacks(pending,{showUi:true}).then(()=>{if(seq!==packTransitionSeq)return;return fn();});
}
if(typeof window!=='undefined'){
 window.assetUrl=assetUrl;
 window.ensurePack=ensurePack;
 window.prefetchPack=prefetchPack;
}
const tytoIntroClips=()=>[
 {src:cutsceneSrc('cutscene-tyto-storm.mp4'),endAt:4.65},
 {src:cutsceneSrc('cutscene-tyto-hollow.mp4')}
].filter(c=>Boolean(c.src));
function playAct1Cutscene({clips,title='Tyto Forest',skipLabel='Skip · Continue',playLabel='Play clip',ariaLabel='Story cutscene',autoSkipOnReduced=true}){
 return new Promise(resolve=>{
  const dialog=$('tyto-intro'),video=$('tyto-intro-video'),play=$('tyto-intro-play'),skip=$('tyto-intro-skip');
  if(!dialog||!video||!play||!skip){resolve();return;}
  if($('new-game-rules'))$('new-game-rules').hidden=true;
  playTytoIntro({
   clips,dialog,video,play,skip,titleEl:$('tyto-intro-title'),title,skipLabel,playLabel,ariaLabel,
   reduced:reduced.matches,autoSkipOnReduced,mute,silent:true,onDone:resolve
  });
 });
}
const DRAFT_POSE_META={
 'soren-idle-neutral.webp':{ax:49.9,ay:97.7,scale:1,ox:0,facing:'left'},
 'soren-idle-blink.webp':{ax:49.9,ay:97.3,scale:1,ox:0,facing:'left'},
 'soren-idle-listen.webp':{ax:49.8,ay:97.3,scale:1,ox:0.1,facing:'left'},
 'soren-idle-stretch.webp':{ax:68.7,ay:98.2,scale:1,ox:-8.4,facing:'left'},
 'soren-perch-neutral.webp':{ax:50.2,ay:97.3,scale:1,ox:-0.1,facing:'left'},
 'soren-perch-brace.webp':{ax:51.3,ay:97.3,scale:1,ox:-0.6,facing:'left'},
 'soren-perch-regrip.webp':{ax:54.1,ay:97.3,scale:1,ox:-1.8,facing:'left'},
 'soren-perch-settle.webp':{ax:49.2,ay:97.3,scale:1,ox:0.4,facing:'left'},
 'gylfie-idle-neutral.webp':{ax:49.7,ay:97.3,scale:1,ox:0.1,facing:'right'},
 'gylfie-idle-blink.webp':{ax:49.8,ay:97.3,scale:1,ox:0.1,facing:'right'},
 'gylfie-idle-tilt.webp':{ax:49.6,ay:97.3,scale:1,ox:0.2,facing:'right'},
 'gylfie-idle-preen.webp':{ax:49.6,ay:97.3,scale:1,ox:0.2,facing:'right'},
 'gylfie-bank-glide.webp':{ax:50,ay:96.8,scale:1.1,ox:0,facing:'left'},
 'gylfie-bank-bank.webp':{ax:50,ay:97.7,scale:1.1,ox:0,facing:'left'},
 'gylfie-bank-brake.webp':{ax:51.5,ay:96.4,scale:1.1,ox:-0.7,facing:'left'},
 'gylfie-bank-settle.webp':{ax:50.1,ay:98.2,scale:1.1,ox:0,facing:'left'}
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const BASE_SAVE_KEY='great-tree-chrono-v1';
const SHORTCUT_PARAMS=['oasis','canyon','tree','act2','ch5','ch6','encounters','skip','pilot','owls','s2demo'];
const activeShortcut=(()=>{
 try{
  const qp=new URLSearchParams(globalThis.location?.search||'');
  return SHORTCUT_PARAMS.find(k=>qp.get(k)==='1')||null;
 }catch{return null;}
})();
const saveKey=activeShortcut?`${BASE_SAVE_KEY}-shortcut-${activeShortcut}`:BASE_SAVE_KEY;
const ngPlusSaveKey=ngPlusSlotKey(saveKey);
let activeSaveSlotKey=saveKey;
const CAM_PREF_KEY=`${BASE_SAVE_KEY}-cam-mode`;
const explicitUrlCam=(()=>{
 try{
  const c=new URLSearchParams(globalThis.location?.search||'').get('cam');
  return c==='wide'||c==='close'?c:null;
 }catch{return null;}
})();
const explicitUrlDefeatMode=(()=>{
 try{
  const m=new URLSearchParams(globalThis.location?.search||'').get('defeat');
  return m==='classic'||m==='guardian'||m==='hard'?m:null;
 }catch{return null;}
})();
const ROUSE_LINES={
 soren:'Come on. I’ve got you. Up.',
 gylfie:'Wings in, head up. We’re not done yet.',
 twilight:'On your talons! Nobody stays down while a Great Grey is watching.',
 digger:'Up you come. The ground’s no place for an owl. Trust me, I’d know.',
 otulissa:'Up, please. I refuse to record this battle as a loss.',
 primrose:'Up! Quick, before they see you.',
 eglantine:'You’re all right. Lean on me.'
};
const MEND_WING_LINE='Hold still. There. You can fly.';
const CARRY_LINE='Got you! Hold still, I’ll do the flying.';
const FEMALE_HERO_IDS=new Set(['gylfie','otulissa','primrose','eglantine']);
const heroPronoun=id=>FEMALE_HERO_IDS.has(id)?'she':'he';
const heroObjPronoun=id=>FEMALE_HERO_IDS.has(id)?'her':'him';
function normalizeDefeatMode(m){
 return m==='guardian'||m==='hard'||m==='classic'?m:'classic';
}
function resolveBattleDefeatMode(cfg){
 if(cfg?.nonLethal)return 'classic';
 if(explicitUrlDefeatMode)return explicitUrlDefeatMode;
 return normalizeDefeatMode(storyFlags?.defeatMode);
}
function prepareCarriedHeroes(rawHeroes,battleState){
 const eff=effectiveDefeatMode(battleState);
 return (rawHeroes||[]).map(u=>{
  const copy={...u};
  const wasDown=Boolean(isGrounded(u)||u.carriedOff||(u.hp??0)<=0);
  if(wasDown){
   const mhp=Math.max(1,copy.maxHp||copy.hp||10);
   copy.grounded=Boolean(copy.flightless);
   copy.groundedRound=null;
   copy.carriedOff=false;
   copy.skipTurns=0;
   copy.hp=Math.max(1,Math.ceil(mhp*0.25));
   copy.restNeeded=(eff==='hard');
  }
  return copy;
 });
}
const DEFEAT_MODE_OPTIONS=[
 {id:'guardian',name:'Guardian',rec:true,desc:'Only Soren falling ends a battle. Grounded friends can be roused.'},
 {id:'classic',name:'Classic',rec:false,desc:'Any owl falling ends the battle, as in the original.'},
 {id:'hard',name:'Hard',rec:false,desc:'Only Soren falling ends a battle, but grounded friends can’t be roused until the Band rests.'}
];
function clearPartyRestNeeded(){
 let healed=false;
 if(Array.isArray(carriedHeroes)){
  carriedHeroes=carriedHeroes.map(u=>{
   const mhp=u.maxHp||u.hp,mmp=u.maxMp||u.mp||0;
   if(u.hp<mhp||(u.mp||0)<mmp||u.restNeeded)healed=true;
   return {...u,hp:mhp,mp:mmp,restNeeded:false,grounded:Boolean(u.flightless),groundedRound:null,carriedOff:false,skipTurns:0};
  });
 }
 return healed;
}
function migrateDefeatModeUnit(u){
 if(!u||typeof u!=='object')return u;
 const copy={...u};
 if(copy.side==='hero'||copy.cls){
  if(copy.id==='primrose')copy.canCarry=true;
  if(copy.id==='eglantine'&&copy.cls!=='OWLET'){
   const sp=Array.isArray(copy.spells)?[...copy.spells]:[];
   if(!sp.includes('mend_wing'))sp.push('mend_wing');
   copy.spells=sp;
  }
 }
 if(copy.grounded===undefined)copy.grounded=false;
 if(copy.groundedRound===undefined)copy.groundedRound=null;
 if(copy.carriedOff===undefined)copy.carriedOff=false;
 if(copy.skipTurns===undefined)copy.skipTurns=0;
 if(copy.canCarry===undefined)copy.canCarry=(copy.id==='primrose');
 if(copy.canRelight===undefined)copy.canRelight=(copy.id==='soren');
 if(copy.restNeeded===undefined)copy.restNeeded=false;
 return copy;
}
function migrateBattleSnapshot(snap){
 if(!snap||typeof snap!=='object')return snap;
 const out=structuredClone(snap);
 out.defeatMode=normalizeDefeatMode(out.defeatMode||(storyFlags?.defeatMode)||'classic');
 if(out.leaderId===undefined){
  const hs=(out.units||[]).filter(u=>u.side==='hero');
  out.leaderId=hs.some(u=>u.id==='soren')?'soren':(hs[0]?.id??null);
 }
 if(!Array.isArray(out.missionCritical)){
  out.missionCritical=(out.units||[]).filter(u=>u.side==='hero'&&u.protectTarget).map(u=>u.id);
 }
 if(Array.isArray(out.units))out.units=out.units.map(migrateDefeatModeUnit);
 if(Array.isArray(out.pendingHeroes))out.pendingHeroes=out.pendingHeroes.map(migrateDefeatModeUnit);
 if(!Array.isArray(out.objectives))out.objectives=[];
 if(!Array.isArray(out.pendingEnemies))out.pendingEnemies=[];
 if(!Array.isArray(out.barksPlayed))out.barksPlayed=[];
 return out;
}
function readSavedCamPref(){
 try{
  const v=localStorage.getItem(CAM_PREF_KEY);
  return v==='wide'||v==='close'?v:null;
 }catch{return null;}
}
function writeSavedCamPref(m){
 if(noSaveSession||activeShortcut||(pilotModeActive&&!activeShortcut))return;
 try{if(m==='wide'||m==='close')localStorage.setItem(CAM_PREF_KEY,m);}catch{}
}
const TILE_INFO={'#':['ROCK WALL',0],O:['COUNCIL BRAZIER',0],'.':['SHADOW LEDGE',15],T:['SHELTER PERCH',30],M:['MOONLIGHT',0],E:['CLEFT EXIT',0],W:['WEST TRAIL',0],G:['RAVINE BELOW',0],'~':['DEEP WATER',0],D:['DESERT SAND',10],'^':['ASCENT STAIRS',10],'v':['DESCENT STAIRS',10],s:['PELLET STAIRS',10]};
const DESERT_TILE_INFO={...TILE_INFO,'#':['MESA WALL',0],'.':['CANYON SHADOW',15],T:['CACTUS COVER',30],M:['OPEN DUNE',0],E:['RIDGE EXIT',0],W:['OASIS TRAIL',0],'~':['OASIS POOL',0],'^':['SANDSTONE RAMP',10]};
const FOREST_TILE_INFO={...TILE_INFO,'#':['FIR TRUNK',0],'.':['MOSS BOUGH',15],T:['FLOWER BOUGH',30],M:['DUSK BEAM',0],E:['LOOKOUT EDGE',0],W:['BROOK TRAIL',0],'~':['FOREST BROOK',0]};
const TREE_TILE_INFO={...TILE_INFO,'#':['ANCIENT BARK',0],'.':['GREAT HALL',15],D:['LANTERN BOUGH',15],T:['CANOPY PERCH',30],M:['HOOLEMERE LIGHT',0],E:['EASTERN CLIFFS',0],'~':['CANAL WATER',0],'^':['NORTH STAIRS',10],'v':['SOUTH STAIRS',10]};
const DAYLIGHT_TILE_INFO={...TILE_INFO,'#':['SEA CLIFF',0],'.':['SHADED BOUGH',15],T:['CANOPY PERCH',30],M:['OPEN DAYLIGHT',0],E:['CLIFF EXIT',0],'~':['SURF BELOW',0]};
const FIRE_TILE_INFO={...TILE_INFO,'#':['CHARRED TRUNK',0],'.':['ASH HOLLOW',15],T:['DAMP FERN PERCH',30],M:['HOT EMBERS',0],E:['SMOKE CLEARING',0],'~':['FOREST STREAM',0]};

const nodes={};
const actorHeading=new Map();
const actorStrideParity=new Map();
let chapterIndex=0,inPrologue=false,inTytoWest=false,inCamp=false,currentZoneKey=null,carriedHeroes=null,bonusHerbs=0,bonusAtt=0;
let talkMemory=new Set(),openedProps=new Set(),vanishedNpcs=new Set(),exploreMenuOpen=false;
const defaultStoryFlags=()=>({
 defeatMode:'guardian',
 atbMode:'wait',
 activePartyIds:['soren','gylfie','twilight'],
 tytoOpeningSeen:false,
 firstMeatStarted:false,
 errandDown:false,
 errandMoss:false,
 errandCone:false,
 tytoScuffleDone:false,
 tytoLegendHeard:false,
 tytoPlithiverCreakHeard:false,
 firstMeatDone:false,
 tytoShortEarSeen:false,
 fallResolved:false,
 aggieIntakeSeen:false,
 aggieRollCallDone:false,
 aggieMoonDone:false,
 aggiePitsShiftDone:false,
 aggieHomeTalkDone:false,
 aggieWatchTruthDone:false,
 featherLessonSeen:false,
 flightGlideDone:false,
 aggieGrimbleBeaten:false,
 aggiePlanSeen:false,
 canyonGrimbleFell:false,
 canyonEscaped:false,
 oasisArrived:false,
 aggieSleepingLedgeSeen:false,
 aggieMoonPuzzleDone:false,
 aggieMoonGuardUsed:false,
 aggieMoonRoute:null,
 aggieMoonCrossed:false,
 aggieGrimbleMet:false,
 aggieGrimbleEveSeen:false,
 aggieGylfieEveSeen:false,
 flightUnlocked:false,
 escapeComplete:false,
 aggieRescueClueWatch:false,
 aggieRescueCluePits:false,
 aggieRescueFleckFound:false,
 aggieRescueMet:false,
 aggieRescueDone:false,
 aggieRescueRewarded:false,
 aggieRescueOasisAck:false,
 oasisSafeLandSeen:false,
 oasisFireRested:false,
 kuneerDiggerIntroSeen:false,
 kuneerAmbushResolved:false,
 tytoEarlyLookSeen:false,
 tytoEmptyHollowSeen:false,
 tytoBranchFeetSeen:false,
 tytoPlithiverMetPost:false,
 tytoPlithiverRecruited:false,
 tytoBarkRemembered:false,
 greatTreeReached:false,
 greatTreeRevealVideoSeen:false,
 canyonArrivalVideoSeen:false,
 kuneerCrossingVideoSeen:false,
 eglantineReunited:false,
 plithiverCacheMarked:{},
 tacticsSeen:{},
 unlockedFolios:[],
 unreadFolios:[],
 dialogueHistory:[],
 ...(ACT2_DEFAULT_FLAGS||{}),
 ...(ACT3_DEFAULT_FLAGS||{}),
 bandOfFourUnlocked:false,
 ch6Stage:0,
 ownedAccessories:[],
 equippedAccessories:{},
 lastNpcGearSig:{},
 chawDrills:{},
 spokenKeys:{},
 grantedKeys:{},
 reactedLines:{},
 activeHearthBuff:null,
 bondScenesSeen:{},
 worldConsequences:defaultWorldConsequences(),
 ch3Cleared:false,
 ch4Cleared:false,
 ch5Cleared:false,
 pelletPitsFreed:false,
 encountersCleared:[],
 trialGrades:{},
 trialHostSeen:false,
 personalQuests:{},
 secretItems:{},
 promotions:{},
 promotionRiteIntroSeen:false,
 bondProgress:{},
 hearthAndStarUnlocked:false,
 emberEchelonUnlocked:false,
 otulissaMissedLineSeen:false,
 materials:{},
 storyDropClaimed:{},
 trialRewardsClaimed:{},
 forgeFirstMaterialSeen:false,
 forgeCraftCount:0,
 ngPlus:0,
 ngPlusCallbacksSeen:{},
 previousPromotions:{},
 bestiarySeen:{},
 chronicle:[]
});
function syncWorldZoneMutations(){
 ensureWorldFlags(storyFlags);
 const pb=WORLD_ZONES?.tytoPebble;
 if(pb?.exploration){
  const bridged=Boolean(storyFlags.worldConsequences?.pebbleBridgeLaid);
  pb.exploration[6]=bridged?'#.............#':'#......~......#';
  if(pb.tileAnchors){
   if(bridged)pb.tileAnchors['7,6']=[7,5.64];
   else delete pb.tileAnchors['7,6'];
  }
 }
 const kd=WORLD_ZONES?.kuneerDunes;
 if(kd?.exits){
  const gSt=getPersonalQuestState(storyFlags,'gylfie');
  if(gSt==='active'||gSt==='done'){
   kd.exits['13,3']={target:'saguaroHollow',spawn:[1,4],dir:1,label:'Fly East to the Saguaro Hollow'};
  }else{
   delete kd.exits['13,3'];
  }
 }
 const pr=WORLD_ZONES?.prologue;
 if(pr?.exits){
  const sSt=getPersonalQuestState(storyFlags,'soren');
  if(sSt==='active'){
   pr.exits['13,4']={target:'familyNestNight',spawn:[7,3],dir:-1,label:'Enter the Empty Hollow at Night'};
  }else{
   delete pr.exits['13,4'];
  }
 }
}
let storyFlags=defaultStoryFlags();
let textSpeed='normal',battleSpeed='full';
try{
 const ts=localStorage.getItem('great-tree-text-speed');
 if(ts==='normal'||ts==='fast'||ts==='instant')textSpeed=ts;
 const bs=localStorage.getItem('great-tree-battle-speed');
 if(bs==='full'||bs==='quick'||bs==='turbo')battleSpeed=bs;
}catch{}
function setTextSpeed(val){
 if(val!=='normal'&&val!=='fast'&&val!=='instant')return;
 textSpeed=val;
 try{localStorage.setItem('great-tree-text-speed',val);}catch{}
 if($('text-speed-select'))$('text-speed-select').value=val;
}
function setBattleSpeed(val){
 if(val!=='full'&&val!=='quick'&&val!=='turbo'&&val!=='1x'&&val!=='2x'&&val!=='3x')return;
 if(val==='1x')val='full';
 else if(val==='2x')val='quick';
 else if(val==='3x')val='turbo';
 battleSpeed=val;
 try{localStorage.setItem('great-tree-battle-speed',val);}catch{}
 if($('battle-speed-select'))$('battle-speed-select').value=val;
 updateBattleSpeedButton();
}
function cycleBattleSpeed(){
 const next=battleSpeed==='full'?'quick':(battleSpeed==='quick'?'turbo':'full');
 setBattleSpeed(next);
}
function updateBattleSpeedButton(){
 const btnLbl=$('btn-battle-speed-lbl');
 if(btnLbl){
  btnLbl.textContent=battleSpeed==='turbo'?'3× TURBO':(battleSpeed==='quick'?'2× FAST':'1× SPD');
 }
 const btn=$('btn-battle-speed');
 if(btn){
  btn.classList.toggle('is-turbo',battleSpeed==='turbo');
  btn.classList.toggle('is-quick',battleSpeed==='quick');
  btn.setAttribute('aria-label','Battle animation speed: '+(battleSpeed==='turbo'?'3x Turbo':(battleSpeed==='quick'?'2x Fast':'1x Normal'))+' (hotkey T)');
 }
}
function pushDialogueLog(speaker,line){
 if(!line)return;
 const hist=storyFlags.dialogueHistory||(storyFlags.dialogueHistory=[]);
 const prev=hist[hist.length-1];
 if(prev&&prev.speaker===speaker&&prev.line===line)return;
 hist.push({speaker:String(speaker||''),line:String(line)});
 if(hist.length>60)hist.splice(0,hist.length-60);
}
function addChronicle(entry){
 if(!storyFlags.chronicle.includes(entry))storyFlags.chronicle.push(entry);
}

/* ---------- ACT 1 STORY FLAGS, ILLUMINATED FOLIOS & ON-SCREEN STAGE CUES ---------- */
function setAct1Flag(k,v=true){
 const prev=Boolean(storyFlags[k]);
 storyFlags[k]=v;
 if(k==='aggieMoonDone'&&v)storyFlags.aggieMoonPuzzleDone=true;
 if(k==='aggieMoonPuzzleDone'&&v)storyFlags.aggieMoonDone=true;
 if(k==='canyonEscaped'&&v)storyFlags.escapeComplete=true;
 if(k==='escapeComplete'&&v)storyFlags.canyonEscaped=true;
 if(k==='flightUnlocked'&&v)storyFlags.aggieGrimbleMet=true;
 if(k==='oasisArrived'&&v)storyFlags.oasisSafeLandSeen=true;
 if(k==='firstMeatDone'&&v)storyFlags.tytoOpeningSeen=true;
 if(v&&!prev){
  if(k==='errandDown'||k==='errandMoss'||k==='errandCone')scoreEngine?.playStinger?.('errand');
  else if(k==='flightUnlocked')scoreEngine?.playStinger?.('flight');
 }
}
function act1Ctx(extra={}){
 return {
  flags:storyFlags,
  setFlag:setAct1Flag,
  addChronicle,
  grantHerb:msg=>grantExploreHerb(msg||'RECEIVED HEALING HERB!'),
  triggerCue:cue=>{
   const curLine=scene?.lines?.[scene.i];
   if(curLine){
    curLine._ranCues=curLine._ranCues||new Set();
    if(curLine._ranCues.has(cue))return;
    curLine._ranCues.add(cue);
   }
   return runAct1StageCue(cue);
  },
  onConfirm:extra.onConfirm||(()=>{}),
  onCancel:extra.onCancel||(()=>{}),
  ...extra
 };
}
function act2Ctx(extra={}){
 return {
  flags:storyFlags,
  setFlag:(k,v=true)=>{
   storyFlags[k]=v;
   if(k==='act2PostRescueSeen'&&v)prefetchPack('siege');
  },
  addChronicle,
  grantHerb:msg=>grantExploreHerb(msg||'RECEIVED HEALING HERB!'),
  unlockFolio:id=>unlockFolio(id,{quiet:true}),
  ...extra
 };
}
function buildAct2Lines(key){
 const spec=ACT2_SCENES?.[key];
 if(!spec)return [];
 let lines=typeof spec==='function'?spec(act2Ctx()):(typeof spec.buildLines==='function'?spec.buildLines(act2Ctx()):(Array.isArray(spec)?spec:[]));
 if(key==='maskedLeaderOpening'){
  lines=injectNgPlusCallback(lines,storyFlags,4,l=>l?.speaker==='masked_leader');
 }
 return lines;
}
function act3Ctx(extra={}){
 return {
  flags:storyFlags,
  setFlag:(k,v=true)=>{storyFlags[k]=v;},
  addChronicle,
  grantHerb:msg=>grantExploreHerb(msg||'RECEIVED HEALING HERB!'),
  unlockFolio:id=>unlockFolio(id,{quiet:true}),
  ...extra
 };
}
function buildAct3Lines(key){
 const spec=ACT3_SCENES?.[key];
 if(!spec)return [];
 const raw=typeof spec==='function'?spec(act3Ctx()):(typeof spec.buildLines==='function'?spec.buildLines(act3Ctx()):(Array.isArray(spec)?spec:[]));
 let lines=raw.map(l=>({...l}));
 // Set bandOfFourUnlocked via app wiring in siegeHorn's onShow (without editing act3-scenes.mjs).
 if(key==='siegeHorn'&&lines.length){
  lines=injectNgPlusCallback(lines,storyFlags,5,l=>l?.speaker==='strix_struma'&&String(l?.line||'').includes('Spelled correctly'));
  const last=lines[lines.length-1];
  const prevOnShow=last.onShow;
  last.onShow=(...args)=>{
   prevOnShow?.(...args);
   storyFlags.bandOfFourUnlocked=true;
  };
 }
 return lines;
}

/* ---------- ILLUMINATED STORYBOOK LORE FOLIO OVERLAY (ACT I + ACT II + ACT III I–XIII) ---------- */
const ALL_FOLIOS={...(ACT1_FOLIOS||{}),...(ACT2_FOLIOS||{}),...(ACT3_FOLIOS||{})};
const ALL_FOLIO_ORDER=[...(ACT1_FOLIO_ORDER||[]),...(ACT2_FOLIO_ORDER||[]),...Object.keys(ACT3_FOLIOS||{})];
let activeFolioState=null,folioToastId=null,folioToastTimer=0;
function updateFolioBadges(){
 const unread=(storyFlags.unreadFolios||[]).filter(id=>Boolean(ALL_FOLIOS?.[id]));
 const count=unread.length;
 const dot=$('band-unread-dot');
 if(dot){dot.hidden=count===0;dot.textContent=count>0?String(count):'';}
 const tabBadge=$('folio-unread-badge');
 if(tabBadge){tabBadge.hidden=count===0;tabBadge.textContent=count>0?String(count):'';}
}
function hideFolioToast(){
 clearTimeout(folioToastTimer);folioToastTimer=0;folioToastId=null;
 const t=$('folio-toast');if(t)t.hidden=true;
}
function showFolioToast(folioId){
 const folio=ALL_FOLIOS?.[folioId];
 const t=$('folio-toast');
 if(!folio||!t)return;
 clearTimeout(folioToastTimer);
 folioToastId=folioId;
 const txt=$('folio-toast-text');
 if(txt)txt.textContent='Folio '+(folio.numeral||'I')+' unlocked · '+(folio.title||'Lore Folio');
 t.hidden=false;
 folioToastTimer=setTimeout(()=>{hideFolioToast();},7500);
}
function unlockFolio(folioId,{quiet=false}={}){
 if(!folioId||!ALL_FOLIOS?.[folioId])return false;
 storyFlags.unlockedFolios=storyFlags.unlockedFolios||[];
 storyFlags.unreadFolios=storyFlags.unreadFolios||[];
 const isNew=!storyFlags.unlockedFolios.includes(folioId);
 if(isNew){
  storyFlags.unlockedFolios.push(folioId);
  if(!storyFlags.unreadFolios.includes(folioId))storyFlags.unreadFolios.push(folioId);
  updateFolioBadges();
  if(quiet){
   ensureAudio();
   scoreEngine?.playStinger?.('folio');
   showFolioToast(folioId);
  }
 }
 return isNew;
}
function renderActiveFolio(){
 const st=activeFolioState;if(!st)return;
 const {folio,page}=st;
 const pages=Array.isArray(folio.pages)&&folio.pages.length?folio.pages:[{heading:'',paragraphs:folio.paragraphs||[folio.body||'']}];
 const p=pages[page]||pages[0];
 if($('folio-kicker'))$('folio-kicker').textContent=(folio.kicker||'CHRONICLE OF THE OWL KINGDOMS').toUpperCase();
 if($('folio-title'))$('folio-title').textContent=folio.title||'Chronicle Folio';
 if($('folio-subtitle'))$('folio-subtitle').textContent=folio.epigraph||folio.subtitle||'';
 const med=$('folio-medallion'),emb=$('folio-emblem-img');
 if(med&&emb){
  const pic=folio.portrait||folio.emblem||'';
  if(pic){emb.src=asset(pic);med.hidden=false;}
  else med.hidden=true;
 }
 const body=$('folio-body');
 if(body){
  const parts=[];
  const hArt=folio.headerArt||folio.headerImg||folio.img;
  if(page===0&&hArt&&hasAsset(hArt)){
   parts.push('<div class="folio-header-art"><img src="'+asset(hArt)+'" alt="'+(folio.title||'')+'"></div>');
  }
  if(p.heading)parts.push('<p style="font-weight:700;color:#6c2414;letter-spacing:.04em;margin-bottom:8px">'+formatDialogueHtml(p.heading)+'</p>');
  const paras=Array.isArray(p.paragraphs)?p.paragraphs:[String(p.paragraphs||'')];
  paras.forEach((txt,idx)=>{
   parts.push('<p'+(idx===0?' class="is-dropcap"':'')+'>'+formatDialogueHtml(txt)+'</p>');
  });
  if(page===pages.length-1&&folio.quote)parts.push('<div class="folio-quote">'+formatDialogueHtml(folio.quote)+'</div>');
  body.innerHTML=parts.join('');
 }
 if($('folio-page-num'))$('folio-page-num').textContent='Folio '+(folio.numeral||'I')+' · Page '+(page+1)+' of '+pages.length;
 const prevBtn=$('folio-prev'),nextBtn=$('folio-next');
 if(prevBtn)prevBtn.hidden=page<=0;
 if(nextBtn)nextBtn.textContent=page+1<pages.length?'Turn Page ▸':'Close Folio · Continue ▸';
}
function closeActiveFolio(){
 const st=activeFolioState;if(!st)return;
 activeFolioState=null;
 const dlg=$('folio-modal');
 if(dlg){
  dlg.removeEventListener('cancel',st.onCancel);
  dlg.removeEventListener('keydown',st.onKey);
  if(dlg.open)dlg.close();
 }
 if(st.returnFocus&&typeof st.returnFocus.focus==='function'){
  st.returnFocus.focus({preventScroll:true});
 }
 updateMusic();
 st.resolve();
}
function advanceActiveFolio(){
 const st=activeFolioState;if(!st)return false;
 const pages=Array.isArray(st.folio.pages)&&st.folio.pages.length?st.folio.pages:[{}];
 if(st.page+1<pages.length){
  st.page++;sfx.tick();renderActiveFolio();
  $('folio-next')?.focus?.({preventScroll:true});
  return true;
 }
 sfx.confirm();
 closeActiveFolio();
 return true;
}
function showFolio(folioId){
 const folio=ALL_FOLIOS?.[folioId];
 const dlg=$('folio-modal');
 if(!folio||!dlg)return Promise.resolve();
 unlockFolio(folioId);
 storyFlags.unreadFolios=(storyFlags.unreadFolios||[]).filter(id=>id!==folioId);
 updateFolioBadges();
 hideFolioToast();
 if(activeFolioState)closeActiveFolio();
 return new Promise(resolve=>{
  const returnFocus=document.activeElement;
  const onCancel=e=>{e.preventDefault();closeActiveFolio();};
  const onKey=e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeActiveFolio();}
   else if(e.key==='ArrowLeft'&&activeFolioState&&activeFolioState.page>0){
    e.preventDefault();activeFolioState.page--;sfx.tick();renderActiveFolio();
   }else if(e.key==='ArrowRight'||e.key==='Enter'||e.code==='Space'){
    if(e.target?.id==='folio-prev')return;
    e.preventDefault();advanceActiveFolio();
   }
  };
  activeFolioState={folio,page:0,resolve,returnFocus,onCancel,onKey};
  renderActiveFolio();
  if($('folio-prev'))$('folio-prev').onclick=()=>{
   if(activeFolioState&&activeFolioState.page>0){activeFolioState.page--;sfx.tick();renderActiveFolio();}
  };
  if($('folio-next'))$('folio-next').onclick=()=>advanceActiveFolio();
  dlg.addEventListener('cancel',onCancel);
  dlg.addEventListener('keydown',onKey);
  try{dlg.showModal();}catch{closeActiveFolio();return;}
  ensureAudio();scoreEngine?.playStinger?.('folio');updateMusic();
  $('folio-next')?.focus?.({preventScroll:true});
 });
}
window.showFolio=showFolio;

/* ---------- ON-SCREEN ACT 1 STAGING HELPERS (CAPTURE, FEATHER, GRIT-MAP, CREAK, GLIDE) ---------- */
const nestBeat=beat=>{$('screen').dataset.nestBeat=beat;};
function syncNestProps(){
 const isNest=currentZoneKey==='familyNest'&&mode!=='battle';
 const rim=$('nest-rim-fg'),twig=$('nest-twig'),star=$('hollow-star-window');
 if(!isNest){
  rim?.remove();twig?.remove();star?.remove();
  return;
 }
 const actorsEl=$('actors');
 if(!actorsEl)return;
 if(!rim){
  const el=document.createElement('div');
  el.id='nest-rim-fg';el.className='nest-rim-fg';el.setAttribute('aria-hidden','true');
  el.innerHTML='<svg viewBox="0 0 640 448" preserveAspectRatio="none"><defs><clipPath id="nest-rim-clip"><path d="M132 204 Q216 244 294 202 L298 256 Q216 286 128 256 Z"/></clipPath></defs><image href="'+asset('map-family-nest.webp')+'" x="0" y="0" width="640" height="448" preserveAspectRatio="none" clip-path="url(#nest-rim-clip)"/></svg>';
  actorsEl.append(el);
 }
 if(!twig){
  const el=document.createElement('div');
  el.id='nest-twig';el.className='nest-twig';el.setAttribute('aria-hidden','true');
  el.innerHTML='<svg viewBox="0 0 64 32"><path d="M6 20 Q24 14 40 16 L58 10 M38 16 L52 24" fill="none" stroke="#3c2614" stroke-width="5.5" stroke-linecap="round"/><path d="M6 20 Q24 14 40 16 L58 10 M38 16 L52 24" fill="none" stroke="#b98a52" stroke-width="2.6" stroke-linecap="round"/></svg>';
  actorsEl.append(el);
 }
 if(!star){
  const el=document.createElement('div');
  el.id='hollow-star-window';el.className='hollow-star-window';el.setAttribute('aria-hidden','true');
  const pos=ACT1_SCENES?.H2?.staging?.starWindowPos||{leftPct:51.0,topPct:10.6};
  el.style.left=pos.leftPct+'%';
  el.style.top=pos.topPct+'%';
  el.innerHTML='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="rgba(255,244,186,.22)"/><path d="M20 4 L22.6 15.8 L34 20 L22.6 24.2 L20 36 L17.4 24.2 L6 20 L17.4 15.8 Z" fill="#fff8d6" stroke="#f0d378" stroke-width="1"/></svg>';
  actorsEl.append(el);
 }
}
let starSidestepPending=false;
function setStarSidestepUI(active){
 starSidestepPending=Boolean(active);
 const bar=$('star-sidestep-bar');
 if(bar)bar.hidden=!starSidestepPending;
}
function completeStarSidestep(dx=-1){
 if(!starSidestepPending)return false;
 setStarSidestepUI(false);
 const stepDir=dx>=0?1:-1;
 const nx=Math.max(3,Math.min(7,xp.x+stepDir));
 xp={x:nx,y:xp.y};
 actor('soren',xp.x,xp.y,{active:true,dir:stepDir,heading:stepDir<0?'left':'right',pose:dirPoseFor('soren',stepDir<0?'left':'right','idle')});
 nestBeat('star-clear');
 sfx.confirm();
 if(scene&&scene.lines[scene.i]?.waitForStarSidestep){
  scene.lines[scene.i]._sidestepDone=true;
 }
 return true;
}
let tytoCaptureStage=null;
function tytoCaptureFrame(phase,label){
 if(!tytoCaptureStage){
  const root=document.createElement('div');root.className='tyto-capture-stage';
  root.style.setProperty('--bough','url("'+asset('map-tyto-outer-bough.webp')+'")');
  root.style.setProperty('--clearing','url("'+asset('map-tyto-floor.webp')+'")');
  root.style.setProperty('--canopy','url("'+asset('map-03-tyto-high-fir-canopy.webp')+'")');
  root.innerHTML='<span class="tyto-capture-contact" aria-hidden="true"></span>';
  const sprite=(role,file)=>{
   const im=document.createElement('img');im.className='tyto-capture-owl '+role;im.alt='';im.src=asset(file);root.append(im);return im;
  };
  const soren=sprite('tyto-film-soren','soren-idle.webp');
  const carrier=sprite('tyto-film-carrier','guard-flap1.webp');
  sprite('tyto-film-second','guard-flap2.webp');sprite('tyto-film-gylfie','gylfie-idle.webp');
  const grip=sprite('tyto-film-grip','carrier-grip-soren-grab.webp');
  const gripGylfie=sprite('tyto-film-grip-gylfie','carrier-grip-gylfie-fly.webp');
  const hasComp=hasBundledAssets?Boolean(assets['carrier-grip-soren-grab.webp']):true;
  root.dataset.composite=hasComp?'yes':'no';
  grip.onerror=()=>{root.dataset.composite='no';};
  const caption=document.createElement('span');caption.className='tyto-capture-caption';caption.setAttribute('aria-live','polite');root.append(caption);
  $('game').append(root);tytoCaptureStage={root,caption,soren,carrier,grip,gripGylfie};
 }
 const {root,caption,soren,carrier,grip,gripGylfie}=tytoCaptureStage;
 const pose=phase==='falling'?'soren-flap1.webp':phase==='landed'?'soren-land.webp':'soren-idle.webp';
 const adult=phase==='stoop'?'guard-land.webp':phase==='grasp'?'guard-launch.webp':'guard-flap1.webp';
 const gripFile=phase==='grasp'?'carrier-grip-soren-grab.webp':phase==='lift'?'carrier-grip-soren-lift.webp':'carrier-grip-soren-fly.webp';
 if(soren.getAttribute('src')!==asset(pose))soren.src=asset(pose);
 if(carrier.getAttribute('src')!==asset(adult))carrier.src=asset(adult);
 if(grip&&grip.getAttribute('src')!==asset(gripFile))grip.src=asset(gripFile);
 if(gripGylfie&&gripGylfie.getAttribute('src')!==asset('carrier-grip-gylfie-fly.webp'))gripGylfie.src=asset('carrier-grip-gylfie-fly.webp');
 root.dataset.phase=phase;
 if(label&&caption.textContent!==label)caption.textContent=label;
 updateMusic();
}
function endTytoCapture(){
 tytoCaptureStage?.root.remove();tytoCaptureStage=null;
 updateMusic();
}
async function animateTytoCapture(moving,settled,label,ms){
 const current=scene;
 if(!reduced.matches){
  tytoCaptureFrame(moving);await wait(ms);
 }
 if(scene===current)tytoCaptureFrame(settled,label);
}

let a7FeatherEl=null;
function ensureA7Feather(){
 if(a7FeatherEl&&a7FeatherEl.parent)return a7FeatherEl;
 const el=document.createElement('div');
 el.id='a7-feather-stage';el.className='a7-feather';el.setAttribute('aria-hidden','true');
 el.innerHTML='<svg viewBox="0 0 64 64"><path d="M16 50 C18 32 32 14 52 10 C48 28 36 44 18 52 Z" fill="#f7fbff" stroke="#7c93b2" stroke-width="2"/><path d="M12 54 Q30 34 50 12" fill="none" stroke="#b2c5dc" stroke-width="2.2" stroke-linecap="round"/></svg>';
 $('actors')?.append(el);
 a7FeatherEl=el;
 return el;
}
function removeA7Feather(){
 a7FeatherEl?.remove();a7FeatherEl=null;
}
function aggieCrackTile(){
 const obj=(ZONE_OBJECTS?.chapter||[]).find(o=>o.id==='aggie-updraft-crack');
 return obj?[obj.x,obj.y]:[5,6];
}
async function playFeatherOverCrackStage(){
 const [cx,cy]=aggieCrackTile();
 const el=ensureA7Feather();
 el.style.setProperty('--fx',String(Math.max(1,cx-2)));el.style.setProperty('--fy',String(Math.max(1,cy-1)));
 el.style.transform='translate(0px,0px) rotate(-14deg)';
 el.dataset.state='drift';
 panCamera(cx,cy);
 if(reduced.matches){
  el.style.setProperty('--fx',String(cx));el.style.setProperty('--fy',String(cy));
  el.style.transform='translate(0px,-56px) rotate(6deg)';
  el.dataset.state='hover';
  return;
 }
 await wait(160);
 el.style.setProperty('--fx',String(Math.max(1,cx-1)));el.style.setProperty('--fy',String(cy));
 el.style.transform='translate(4px,6px) rotate(12deg)';
 await wait(440);
 el.style.setProperty('--fx',String(cx));el.style.setProperty('--fy',String(cy));
 el.style.transform='translate(0px,8px) rotate(-6deg)';
 await wait(300);
 sfx.wingRustle();
 scoreEngine?.playStinger?.('flight');
 el.style.transform='translate(0px,-56px) rotate(8deg)';
 el.dataset.state='hover';
 await wait(880);
}
async function animateFeatherBlockRelease(){
 const [cx,cy]=aggieCrackTile();
 const el=ensureA7Feather();
 el.style.setProperty('--fx',String(cx));el.style.setProperty('--fy',String(cy));
 if(reduced.matches){el.style.transform='translate(0px,-56px)';el.dataset.state='hover';return;}
 el.dataset.state='drop';
 el.style.transform='translate(0px,6px) rotate(-18deg)';
 await wait(460);
 sfx.wingRustle();
 el.dataset.state='hover';
 el.style.transform='translate(0px,-58px) rotate(8deg)';
 await wait(420);
}

let gritMapEl=null;
function showGritMapOverlay(visible,highlight=null){
 if(!visible){gritMapEl?.remove();gritMapEl=null;return;}
 if(!gritMapEl){
  const d=document.createElement('div');d.id='grit-map-overlay';d.className='grit-map-overlay';d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="grit-map-title">GRIMBLE’S GRIT MAP · THE CANYON PASSAGE</div>'+
   '<svg viewBox="0 0 420 120">'+
   '<path d="M24 84 Q115 74 195 62 T388 32" fill="none" stroke="#c8a86b" stroke-width="2.6" stroke-dasharray="5 4"/>'+
   '<circle cx="32" cy="84" r="10" fill="#2c3a50" stroke="#e8ca86" stroke-width="2"/><text x="32" y="108" text-anchor="middle" fill="#efe2c4" font-size="10">Ledges</text>'+
   '<ellipse id="gm-moon" cx="152" cy="68" rx="34" ry="15" fill="rgba(255,236,154,.24)" stroke="#ffe596" stroke-width="1.5"/><text x="152" y="96" text-anchor="middle" fill="#ffe9a8" font-size="10">Moonlit Bridge</text>'+
   '<rect id="gm-cover" x="218" y="42" width="44" height="24" rx="8" fill="rgba(102,216,156,.2)" stroke="#8ef2be" stroke-width="1.5"/><text x="240" y="82" text-anchor="middle" fill="#a8f7cb" font-size="10">Perch Cover</text>'+
   '<polygon id="gm-exit" points="376,20 400,32 376,44" fill="rgba(126,214,255,.35)" stroke="#9be3ff" stroke-width="2"/><text x="382" y="60" text-anchor="middle" fill="#bdeeff" font-size="10">East Cleft</text>'+
   '</svg>';
  $('game')?.append(d);gritMapEl=d;
 }
 gritMapEl.dataset.highlight=highlight||'';
}

function pulseTimberCreak(x,y){
 if(reduced.matches)return;
 const r=document.createElement('div');r.className='creak-ripple';r.setAttribute('aria-hidden','true');
 r.style.setProperty('--rx',String(x));r.style.setProperty('--ry',String(y));
 $('actors')?.append(r);
 setTimeout(()=>r.remove(),760);
}

async function playCanyonUpdraftGlide(){
 const game=$('game');if(!game)return;
 scoreEngine?.play?.('canyon_flight',{fadeMs:900});
 scoreEngine?.playStinger?.('flight');
 const stage=document.createElement('div');
 stage.className='c5-glide-stage';
 stage.innerHTML='<div class="c5-wind" aria-hidden="true"></div><div class="c5-glide-caption">THE CANYON UPDRAFT · INTO THE NIGHT SKY</div>';
 const sorenImg=document.createElement('img');
 sorenImg.className='c5-glide-owl';sorenImg.alt='';sorenImg.src=asset('soren-flap1.webp');
 sorenImg.style.left='24%';sorenImg.style.top='76%';sorenImg.style.setProperty('--c5-face','-1');
 const gylfieImg=document.createElement('img');
 gylfieImg.className='c5-glide-owl';gylfieImg.alt='';gylfieImg.src=asset('gylfie-bank-glide.webp');
 gylfieImg.style.left='34%';gylfieImg.style.top='70%';gylfieImg.style.width='18%';gylfieImg.style.height='24%';gylfieImg.style.setProperty('--c5-face','-1');
 stage.append(gylfieImg,sorenImg);
 game.append(stage);
 try{
  if(reduced.matches){
   gylfieImg.style.left='68%';gylfieImg.style.top='28%';
   sorenImg.style.left='56%';sorenImg.style.top='34%';
   await wait(120);return;
  }
  sfx.wingRustle();
  await wait(80);
  gylfieImg.src=asset('gylfie-bank-bank.webp');
  sorenImg.src=asset('soren-flap2.webp');
  gylfieImg.style.left='54%';gylfieImg.style.top='46%';
  sorenImg.style.left='42%';sorenImg.style.top='54%';
  await wait(520);
  sfx.wingRustle();
  gylfieImg.src=asset('gylfie-bank-brake.webp');
  sorenImg.src=asset('soren-flap1.webp');
  gylfieImg.style.left='70%';gylfieImg.style.top='28%';
  sorenImg.style.left='58%';sorenImg.style.top='34%';
  await wait(520);
  gylfieImg.src=asset('gylfie-bank-settle.webp');
  sorenImg.src=asset('soren-land.webp');
  await wait(440);
 }finally{
  stage.remove();
 }
}

function pulseCanyonLandmarks(clear=false){
 const p=ACT1_SCENES?.C1?.staging?.pulseTiles;
 if(!p)return;
 const moonSet=new Set((p.moon||[]).map(([x,y])=>x+','+y));
 const covSet=new Set((p.cover||[]).map(([x,y])=>x+','+y));
 const exSet=new Set((p.exit||[]).map(([x,y])=>x+','+y));
 for(const b of tiles){
  const k=b.dataset.x+','+b.dataset.y;
  b.classList.toggle('c1-pulse-moon',!clear&&moonSet.has(k));
  b.classList.toggle('c1-pulse-perch',!clear&&covSet.has(k));
  b.classList.toggle('c1-pulse-exit',!clear&&exSet.has(k));
 }
}

async function runAct1StageCue(cue){
 if(!cue)return;
 const still=reduced.matches;
 const bowl=ACT1_SCENES?.H1?.staging?.nestBowl||{soren:[2.75,2.22],eglantine:[3.65,2.22],twig:[3.20,2.28]};
 switch(cue){
  case 'nest-sleep-establish':{
   syncNestProps();
   if(currentZoneKey!=='familyNest')return;
   const sNode=actor('soren',2,2,{active:true,dir:1,heading:'right',drawX:bowl.soren[0],drawY:bowl.soren[1],groundY:2.2,pose:'soren-idle.webp'});
   sNode.classList.add('is-sleeping');
   actor('eglantine',4,2,{dir:-1,heading:'left',drawX:bowl.eglantine[0],drawY:bowl.eglantine[1],groundY:2.25,pose:'eglantine-idle.webp'});
   nestBeat('sleep');
   break;
  }
  case 'nest-eglantine-reach':{
   syncNestProps();
   if(currentZoneKey!=='familyNest')return;
   actor('eglantine',4,2,{dir:-1,heading:'left',drawX:bowl.eglantine[0]-0.24,drawY:bowl.eglantine[1],groundY:2.25,pose:'eglantine-walk1.webp'});
   nestBeat('reach');
   if(!still)await wait(240);
   break;
  }
  case 'nest-twig-contact':{
   syncNestProps();
   if(currentZoneKey!=='familyNest')return;
   actor('eglantine',3,2,{dir:-1,heading:'left',drawX:bowl.eglantine[0]-0.32,drawY:bowl.eglantine[1],groundY:2.25,pose:'eglantine-launch.webp'});
   nestBeat('contact');
   if(!still)await wait(220);
   break;
  }
  case 'eglantine-hop-near':{
   syncNestProps();
   await wait(still?1:220);
   if(currentZoneKey!=='familyNest')return;
   actor('eglantine',6,2,{dir:-1,heading:'left'}).classList.add('is-hop');
   nestBeat('near');
   await wait(still?1:360);
   break;
  }
  case 'nest-wing-lift':{
   nodes.soren?.classList.remove('is-sleeping');
   actor('soren',2,2,{active:true,dir:1,heading:'right',drawX:bowl.soren[0],drawY:bowl.soren[1],groundY:2.2,pose:still?'soren-idle.webp':'soren-launch.webp',liftY:still?0:-4});
   nestBeat('lift');
   if(!still){await wait(260);actor('soren',2,2,{active:true,dir:1,heading:'right',drawX:bowl.soren[0],drawY:bowl.soren[1],groundY:2.2,pose:'soren-idle.webp',liftY:0});}
   break;
  }
  case 'nest-hold-still':{
   actor('soren',2,2,{active:true,dir:1,heading:'right',drawX:bowl.soren[0],drawY:bowl.soren[1],groundY:2.2,pose:'soren-perch-brace.webp'});
   nestBeat('lift');
   if(!still)await wait(220);
   break;
  }
  case 'nest-tug-done':{
   nodes.soren?.classList.remove('is-sleeping');
   actor('eglantine',4,2,{dir:-1,heading:'left',drawX:bowl.eglantine[0]+0.12,drawY:bowl.eglantine[1],groundY:2.25,pose:'eglantine-idle.webp'});
   nestBeat('tug');
   if(!still)await wait(220);
   break;
  }
  case 'nest-wake-exit':{
   nodes.soren?.classList.remove('is-sleeping');
   xp={x:5,y:2};gf={...xp};
   actor('soren',5,2,{active:true,dir:1,heading:'right',pose:'soren-idle.webp'});
   actor('eglantine',6,2,{dir:-1,heading:'left',pose:'eglantine-idle.webp'});
   nestBeat('kept');
   break;
  }
  case 'parents-exit-nest':{
   nodes.soren?.classList.remove('is-sleeping');
   if(xp.x<4){xp={x:5,y:2};gf={...xp};actor('soren',5,2,{active:true,dir:1,heading:'right',pose:'soren-idle.webp'});actor('eglantine',6,2,{dir:-1,heading:'left',pose:'eglantine-idle.webp'});}
   nestBeat('kept');
   if(nodes.noctus||nodes.marella){
    const rafInterp=(id,fromX,fromY,toX,toY,gy,durMs,{arc=0,hopPoses=false}={})=>new Promise(resolve=>{
     const t0=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
     let phase=0,lastT=t0;
     const step=()=>{
      if(currentZoneKey!=='familyNest'||!nodes[id]){resolve();return;}
      const now=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
      const dt=Math.min(0.05,Math.max(0,(now-lastT)/1000));
      lastT=now;
      const p=Math.min(1,(now-t0)/Math.max(16,durMs));
      phase=(phase+dt*2.4)%1;
      const cx=fromX+(toX-fromX)*p;
      const cy=fromY+(toY-fromY)*p;
      const arcY=4*p*(1-p)*arc;
      const st=computeOwlStrideFrame(id,'right',phase,dirPoseFor);
      let pose=st.pose,crouchSx=st.crouchSx,crouchSy=st.crouchSy,tilt=st.stepTilt,liftY=st.liftY||0,air=0;
      if(hopPoses){
       const poses=castOf(id).poses||{};
       air=4*p*(1-p)*0.42;
       pose=p<0.48?(poses.launch||id+'-launch.webp'):p<0.86?(poses.land||id+'-land.webp'):(poses.idle||id+'-idle.webp');
       if(p>=0.86){crouchSy=0.90;crouchSx=1.05;tilt=0;}
      }
      nodes[id]?.classList?.add?.('is-raf-motion');
      actor(id,Math.round(cx),Math.round(cy),{
       dir:1,heading:'right',pose,liftY,air,crouchSx,crouchSy,stepTilt:tilt,
       drawX:cx,drawY:cy-arcY,groundY:gy
      });
      if(p<1)requestAnimationFrame(step);
      else resolve();
     };
     requestAnimationFrame(step);
    });
    const runNoctus=async ()=>{
     if(!nodes.noctus)return;
     if(still){
      actor('noctus',8,3,{dir:1,heading:'right',drawX:8.42,drawY:3.22,groundY:3.3});
      nodes.noctus?.classList.add('exiting','cutscene-concealed');
      return;
     }
     if(hasBrowserMotionLoop()){
      await rafInterp('noctus',6.0,3.0,8.42,3.22,3.3,540);
      nodes.noctus?.classList.add('exiting','cutscene-concealed');
      return;
     }
     await motion('noctus',[[7,3],[8,3]],{flight:false,followCamera:false});
     actor('noctus',8,3,{dir:1,heading:'right',drawX:8.42,drawY:3.22,groundY:3.3,pose:'noctus-walk1.webp',moveMs:110});
     await wait(110);
     nodes.noctus?.classList.add('exiting','cutscene-concealed');
    };
    const runMarella=async ()=>{
     if(!nodes.marella)return;
     if(still){
      actor('marella',8,3,{dir:1,heading:'right',drawX:8.42,drawY:3.22,groundY:3.3});
      nodes.marella?.classList.add('exiting','cutscene-concealed');
      return;
     }
     if(hasBrowserMotionLoop()){
      await wait(150);
      await rafInterp('marella',3.92,2.34,4.22,2.42,2.40,150);
      await rafInterp('marella',4.22,2.42,5.06,3.82,4.15,240,{arc:0.36,hopPoses:true});
      sfx.talonWood?.();
      await rafInterp('marella',5.06,3.82,8.42,3.22,4.10,500);
      nodes.marella?.classList.add('exiting','cutscene-concealed');
      return;
     }
     // Stagger behind Noctus so parents never overlap; start planted inside bowl behind rim.
     await wait(160);
     actor('marella',4,2,{dir:1,heading:'right',drawX:4.08,drawY:2.38,groundY:2.38,pose:'marella-walk1.webp',moveMs:95});
     await wait(100);
     actor('marella',4,2,{dir:1,heading:'right',drawX:4.22,drawY:2.42,groundY:2.42,pose:'marella-idle.webp',crouchSy:0.84,crouchSx:1.09,moveMs:80});
     await wait(85);
     // Hop cleanly over the low right mossy rim onto wooden floorboards outside #nest-rim-fg.
     actor('marella',4,3,{dir:1,heading:'right',drawX:4.56,drawY:2.82,groundY:4.10,air:0.42,liftY:-14,pose:'marella-launch.webp',moveMs:105});
     await wait(105);
     actor('marella',5,3,{dir:1,heading:'right',drawX:4.92,drawY:3.44,groundY:4.15,air:0.20,liftY:-5,pose:'marella-land.webp',moveMs:90});
     await wait(90);
     actor('marella',5,4,{dir:1,heading:'right',drawX:5.06,drawY:3.82,groundY:4.15,air:0,liftY:0,crouchSy:0.88,crouchSx:1.06,pose:'marella-idle.webp',moveMs:75});
     sfx.talonWood?.();
     await wait(80);
     actor('marella',5,4,{dir:1,heading:'right',drawX:5.06,drawY:3.82,groundY:4.15,crouchSy:1,crouchSx:1,pose:'marella-idle.webp',moveMs:65});
     await wait(70);
     const plankSteps=[[6,4,5.96,3.80,'marella-walk1.webp'],[7,4,6.96,3.58,'marella-walk2.webp'],[8,3,7.88,3.34,'marella-walk1.webp']];
     for(const [tx,ty,dx,dy,wp] of plankSteps){
      actor('marella',tx,ty,{dir:1,heading:'right',drawX:dx,drawY:dy,groundY:4.05,pose:wp,moveMs:145});
      await wait(148);
     }
     actor('marella',8,3,{dir:1,heading:'right',drawX:8.42,drawY:3.22,groundY:3.3,pose:'marella-walk2.webp',moveMs:100});
     await wait(100);
     nodes.marella?.classList.add('exiting','cutscene-concealed');
    };
    await Promise.all([runNoctus(),runMarella()]);
   }
   break;
  }
  case 'star-blocked': syncNestProps();xp={x:5,y:2};actor('soren',5,2,{active:true,dir:1,heading:'right'});nestBeat('star-blocked');break;
  case 'star-clear': syncNestProps();if(xp.x===5&&xp.y===2){xp={x:4,y:2};actor('soren',4,2,{active:true,dir:-1,heading:'left'});}nestBeat('star-clear');break;
  case 'pan-brook-scuffle': panCamera(7,4);break;
  case 'soren-steps-in':
   if(nodes.soren){
    xp={x:11,y:4};
    actor('soren',11,4,{active:true,dir:-1,heading:'left'});
    if(nodes.eglantine)actor('eglantine',10,5,{dir:1,heading:'right'});
   }
   break;
  case 'bullies-flee-kludd-leaves':
   for(const bid of ['bramble','finch','kludd'])nodes[bid]?.classList.add('exiting','cutscene-concealed');
   break;
  case 'eglantine-walks-east':{
   if(nodes.eglantine){
    await runNpcStoryMove('eglantine',[[6,6],[7,6],[8,6],[9,6],[10,5],[11,4],[13,4]],{arrivePauseMs:0,followCamera:false});
    nodes.eglantine?.classList.add('exiting');
   }
   break;
  }
  case 'branch-creak-pattern': pulseTimberCreak(xp.x,xp.y);sfx.talonWood();break;
  case 'soren-soft-step': pulseTimberCreak(xp.x,xp.y);break;
  case 'branch-long-creak': pulseTimberCreak(xp.x,xp.y);break;
  case 'branching-complete':{
   if(nodes.soren&&!still){
    actor('soren',xp.x,xp.y,{active:true,pose:'soren-perch-settle.webp'});
    await wait(240);
   }
   break;
  }
  case 'noctus-bark-taps':
  case 'soren-bark-tap': pulseTimberCreak(xp.x,xp.y);sfx.talonWood();break;
  case 'ceremony-evening-glow': nestBeat('kept');break;
  case 'kludd-exits-ceremony':{
   if(nodes.kludd){
    await motion('kludd',[[8,3]],{flight:false,followCamera:false});
    nodes.kludd?.classList.add('exiting','cutscene-concealed');
   }
   break;
  }
  case 'parents-leave-hunt':{
   if(nodes.noctus||nodes.marella){
    const leaveN=async ()=>{
     if(!nodes.noctus)return;
     if(!still)await motion('noctus',[[8,3]],{flight:false,followCamera:false});
     nodes.noctus?.classList.add('exiting','cutscene-concealed');
    };
    const leaveM=async ()=>{
     if(!nodes.marella)return;
     if(!still){
      await wait(140);
      await motion('marella',[[5,3],[6,3],[7,3],[8,3]],{flight:false,followCamera:false});
     }
     nodes.marella?.classList.add('exiting','cutscene-concealed');
    };
    await Promise.all([leaveN(),leaveM()]);
   }
   break;
  }
  case 'outer-bough-stand': tytoCaptureFrame('bough','Outer branch above Tyto');break;
  case 'outer-bough-shove-fall': await animateTytoCapture('falling','landed','Soren falls into the fir clearing',640);break;
  case 'floor-landing-thud': tytoCaptureFrame('landed','The forest floor below the tree');break;
  case 'carrier-lands-root': tytoCaptureFrame('approach','A stranger sweeps down among the roots');break;
  case 'carrier-grip-grab':{
   if(!still){tytoCaptureFrame('stoop');await wait(290);}
   tytoCaptureFrame('grasp','The stranger catches Soren');
   break;
  }
  case 'carrier-grip-lift-fly':{
   await animateTytoCapture('lift','carried','Carried above the Tyto treetops',620);
   tytoCaptureFrame('flight','Beyond Tyto');
   break;
  }
  case 'transport-flight': tytoCaptureFrame('flight','Over the dark fir canopy');break;
  case 'transport-pair-gylfie': tytoCaptureFrame('pair','Another owl carries a little captive');break;
  case 'transport-descend-canyon': tytoCaptureFrame('pair','Descending toward St. Aegolius Canyon');break;
  case 'grimble-escort-step': panCamera(4,4);break;
  case 'roll-call-separate': panCamera(3,2);break;
  case 'moon-haze-creep': banner('THE MOONLIGHT PULLS AT YOUR THOUGHTS',1100);break;
  case 'moon-haze-break': banner('SHAKE OFF THE COUNT',900);break;
  case 'overseer-stalks-in': panCamera(6,4);break;
  case 'grimble-steps-between': panCamera(6,5);break;
  case 'grimble-climbs-stairs': panCamera(7,6);break;
  case 'watchtower-stars': panCamera(7,4);break;
  case 'grimble-watch-step': panCamera(7,2);break;
  case 'grimble-leaves-watch': nodes.grimble?.classList.add('exiting');break;
  case 'feather-whoosh-rise-hover': await playFeatherOverCrackStage();break;
  case 'grimble-wing-block-release': await animateFeatherBlockRelease();break;
  case 'soren-wing-lift':{
   if(nodes.soren&&!still){
    actor('soren',xp.x,xp.y,{active:true,pose:'soren-launch.webp',liftY:-4});
    await wait(240);
    actor('soren',xp.x,xp.y,{active:true,pose:'soren-idle.webp',liftY:0});
   }
   break;
  }
  case 'soren-steps-aside-gylfie-lift':{
   if(nodes.gylfie&&!still){
    actor('gylfie',gf.x,gf.y,{pose:'gylfie-launch.webp',liftY:-5});
    await wait(240);
    actor('gylfie',gf.x,gf.y,{pose:'gylfie-idle.webp',liftY:0});
   }
   break;
  }
  case 'glide-land-white-chip':{
   const chipObj=(ZONE_OBJECTS?.chapter||[]).find(o=>o.id==='aggie-white-chip');
   const wx=chipObj?.x??11,wy=chipObj?.y??7;
   sfx.wingRustle();
   if(!still){
    actor('soren',Math.round((xp.x+wx)/2),Math.round((xp.y+wy)/2),{active:true,flight:true,dir:1,pose:'soren-flap1.webp',liftY:-14,air:.8});
    await wait(220);
    actor('soren',wx,wy,{active:true,flight:false,dir:1,pose:'soren-land.webp',liftY:0,air:0});
    await wait(220);
   }
   actor('soren',xp.x,xp.y,{active:true,dir:1});
   break;
  }
  case 'glide-short-hop':{
   sfx.wingRustle();
   if(!still){
    actor('soren',xp.x,xp.y,{active:true,pose:'soren-launch.webp',liftY:-8,air:.5});
    await wait(220);
    actor('soren',xp.x,xp.y,{active:true,pose:'soren-land.webp',liftY:0,air:0});
   }
   break;
  }
  case 'grimble-glide-demo': sfx.wingRustle();panCamera(6,6);break;
  case 'gylfie-tight-turn-demo':{
   sfx.wingRustle();
   if(!still&&nodes.gylfie){
    actor('gylfie',gf.x,gf.y,{pose:'gylfie-bank-bank.webp',liftY:-12,air:.7});
    await wait(320);
    actor('gylfie',gf.x,gf.y,{pose:'gylfie-bank-settle.webp',liftY:0,air:0});
    await wait(200);
    actor('gylfie',gf.x,gf.y,{pose:'gylfie-idle.webp',liftY:0,air:0});
   }
   break;
  }
  case 'soren-wide-turn-land':
  case 'soren-tight-preview': sfx.wingRustle();break;
  case 'patrol-swoops-rim': panCamera(7,2);break;
  case 'guard-strikes-grimble': sfx.hit(false);panCamera(7,4);break;
  case 'guard-leaves-rim': panCamera(7,2);break;
  case 'owlets-rush-grimble': panCamera(6,6);break;
  case 'grit-map-open': showGritMapOverlay(true,'all');break;
  case 'grit-map-moon': showGritMapOverlay(true,'moon');break;
  case 'grit-map-cover': showGritMapOverlay(true,'cover');break;
  case 'grit-map-exit': showGritMapOverlay(true,'exit');break;
  case 'grit-map-close': showGritMapOverlay(false);break;
  case 'canyon-pulse-landmarks': pulseCanyonLandmarks(false);break;
  case 'grimble-steps-into-moonlight':{
   pulseCanyonLandmarks(true);
   actor('grimble',4,4,{dir:1,heading:'right'});
   panCamera(7,4);
   await motion('grimble',[[5,4],[6,4],[7,4]],{flight:false,followCamera:true});
   break;
  }
  case 'guards-alert-converge':{
   const targets=activeChapter()?.battle?.scriptedOpening?.round1GuardPositions||{guard1:[8,4],guard2:[9,4],guard3:[7,5]};
   banner('GUARDS ALERTED — CONVERGING ON GRIMBLE!',1000);
   await Promise.all(Object.entries(targets).map(([gid,[tx,ty]])=>{
    const u=state?unit(state,gid):null;
    if(u){u.x=tx;u.y=ty;u.hunting=true;}
    return motion(gid,[[tx,ty]],{flight:true,followCamera:false});
   }));
   break;
  }
  case 'grimble-fights-and-falls':{
   sfx.hit(true);
   scoreEngine?.playStinger?.('sacrifice');
   if(!still){
    actor('grimble',7,4,{dir:1,pose:'battle-grimble-attack.webp'});
    await wait(240);
   }
   nodes.grimble?.remove();delete nodes.grimble;
   if(state){
    state.fallenDecoys=[{
     id:'grimble',x:7,y:4,
     sprite:activeChapter()?.battle?.scriptedOpening?.fallSprite||'battle-grimble-fall.webp',
     inspect:activeChapter()?.battle?.scriptedOpening?.fallInspect||'Grimble — down on the stone, breathing hard. Don’t waste what he bought you.'
    }];
    syncFallenDecoys();
   }
   storyFlags.canyonGrimbleFell=true;
   await wait(still?20:320);
   break;
  }
  case 'pan-owlets-react': panCamera(1,4);break;
 }
}

const tytoOpeningScene=()=>ACT1_SCENES?.H1?ACT1_SCENES.H1.buildLines(act1Ctx()):[];
const nestStarScene=()=>ACT1_SCENES?.H2?ACT1_SCENES.H2.buildLines(act1Ctx()):[];
const tytoLegendScene=()=>ACT1_SCENES?.H8?ACT1_SCENES.H8.buildLines(act1Ctx()):[];
const tytoPlithiverWalkScene=()=>{
 if(!storyFlags.tytoScuffleDone){
  return [
   {speaker:'plithiver',line:'Eglantine hopped west along the trail toward Brook Clearing a moment ago, my dear—I have the fresh aired nest-down waiting over by my bench there!'}
  ];
 }
 return ACT1_SCENES?.H6?ACT1_SCENES.H6.buildLines(act1Ctx()):[];
};
const tytoFallAndTransportSequence=()=>{
 const h12=ACT1_SCENES?.H12?injectNgPlusCallback(ACT1_SCENES.H12.buildLines(act1Ctx()),storyFlags,0,l=>l?.speaker==='gylfie'&&String(l?.line||'').includes('stone coming up')):[];
 return [
  ...(ACT1_SCENES?.H10?ACT1_SCENES.H10.buildLines(act1Ctx()):[]),
  ...(ACT1_SCENES?.H11?ACT1_SCENES.H11.buildLines(act1Ctx()):[]),
  ...h12
 ];
};

const moonLessonActive=()=>activeExplore()===chapter&&!storyFlags.escapeComplete&&!storyFlags.aggieMoonPuzzleDone&&Boolean(storyFlags.aggieMoonRoute);
function moonDestination(){
 if(!moonLessonActive())return null;
 const r=storyFlags.aggieMoonRoute;
 if(r==='story'&&!storyFlags.aggieMoonCrossed)return {x:8,y:3,label:'Moonlit patch',help:'Walk to the pale patch below the upper wall.'};
 if(r==='shade')return {x:3,y:5,label:'West shelter',help:'Stop beside the left mossy boulder, on its north side.'};
 return {x:9,y:5,label:'East shelter',help:'Stop beside the right mossy boulder, on its north side.'};
}
function chooseMoonRoute(route){
 storyFlags.aggieMoonRoute=route;
 storyFlags.aggieMoonGuardUsed=false;
 storyFlags.aggieMoonCrossed=false;
}
const aggieSleepingLedgeAndMoonScene=()=>{
 if(storyFlags.aggiePitsShiftDone&&!storyFlags.aggieHomeTalkDone&&ACT1_SCENES?.A5){
  return ACT1_SCENES.A5.buildLines(act1Ctx());
 }
 if(storyFlags.aggieMoonPuzzleDone){
  return [{speaker:'gylfie',line:storyFlags.aggieWatchTruthDone?'That’s where I nearly answered to my number. Let’s find Grimble, by the lower shelf.':'That’s where I nearly answered to my number. Let’s take the Pellet Stairs down to work our shift—or head up to the Watchtower.'}];
 }
 if(moonLessonActive()){
  return [{speaker:'gylfie',line:moonDestination().help+' I’ll be with you.'}];
 }
 const a2=ACT1_SCENES?.A2?ACT1_SCENES.A2.buildLines(act1Ctx()):[];
 const a3=ACT1_SCENES?.A3?ACT1_SCENES.A3.buildLines(act1Ctx({onConfirm:route=>chooseMoonRoute(route)})):[];
 return [...a2,...a3];
};
// Resolution depends on reaching the actual painted landmarks, not advancing the conversation.
async function checkMoonLanding(previous){
 const dest=moonDestination();if(!dest)return false;
 if(currentMap[xp.y]?.[xp.x]==='M'&&storyFlags.aggieMoonRoute!=='story'){
  const last=previous||gf;
  xp={...last};
  const buddy=[[0,1],[1,0],[0,-1],[-1,0]].map(([dx,dy])=>({x:last.x+dx,y:last.y+dy})).find(p=>traversable(currentMap[p.y]?.[p.x])&&currentMap[p.y][p.x]==='.'&&!exploreBlocked(p.x,p.y));
  gf=buddy||{...last};
  actor('soren',xp.x,xp.y,{active:true});actor('gylfie',gf.x,gf.y);
  const warn=ACT1_SCENES?.A3?.exposedWarningLine||{speaker:'gylfie',line:'Soren! That’s the light. Come back to the shadow with me.'};
  await showMidExplore([warn]);
  exploreUI();return true;
 }
 if(dest.x!==xp.x||dest.y!==xp.y)return false;
 if(storyFlags.aggieMoonRoute==='story'&&!storyFlags.aggieMoonCrossed){
  storyFlags.aggieMoonCrossed=true;storyFlags.aggieMoonGuardUsed=true;
  const rawMid=ACT1_SCENES?.A3?.storyMidCrossingLine;
  const mid=typeof rawMid==='function'?rawMid(storyFlags):(rawMid||[{speaker:'gylfie',line:'One from below. I heard you, Soren. Now the rock on the right.'}]);
  await showMidExplore(Array.isArray(mid)?mid:[mid]);
  exploreUI();return true;
 }
 const route=storyFlags.aggieMoonRoute;
 setAct1Flag('aggieMoonDone',true);
 storyFlags.aggieMoonRoute=null;
 const doneLines=ACT1_SCENES?.A3?.completionLines?ACT1_SCENES.A3.completionLines(act1Ctx({route})):[
  {speaker:'attendant',speakerLabel:'Attendant · far off',line:'Count complete.'},
  {speaker:'gylfie',line:'There’s an owl down here by the shelf. He waited for the guard to go before he looked our way.'}
 ];
 await showMidExplore(doneLines);
 exploreUI();return true;
}

const aggieGrimbleScenes=()=>{
 if(!storyFlags.aggieMoonPuzzleDone&&!storyFlags.flightUnlocked){
  return [{speaker:'grimble',line:'Find your friend in the sleeping ledge by the upper-left rocks. I’ll wait here until you’re both clear of the moonlight.'}];
 }
 if(!storyFlags.aggiePitsShiftDone){
  return [
   {speaker:'grimble',line:'Don’t draw the overseer’s eye down here yet. Head down the recessed stairwell to the Pellet Pits and finish your sorting shift first.'},
   {speaker:'system',line:'Tactical Brief: Descend the southern stairs at [7,6] to reach the Pellet Pits.'}
  ];
 }
 if(!storyFlags.aggieHomeTalkDone){
  return [
   {speaker:'grimble',line:'You survived your shift—good. Get back up to the sheltered sleeping ledge with Gylfie and catch your breath before climbing higher.'},
   {speaker:'system',line:'Tactical Brief: Return to the upper ledge at [3,2] to speak with Gylfie.'}
  ];
 }
 if(!storyFlags.aggieWatchTruthDone){
  return [
   {speaker:'grimble',line:'Gylfie wanted a clear piece of sky to read the stars. Climb the north steps to the Upper Watchtower together before meeting me down here.'},
   {speaker:'system',line:'Tactical Brief: Ascend the northern stairway at [7,1] to the Upper Watchtower.'}
  ];
 }
 if(!storyFlags.featherLessonSeen&&ACT1_SCENES?.A7){
  const a7=ACT1_SCENES.A7.buildLines(act1Ctx());
  const cb1=takeNgPlusCallback(storyFlags,1,{markSeen:true});
  if(cb1){
   const choiceHost=a7.find(l=>Array.isArray(l?.choices)&&l.choices[0]?.lines);
   if(choiceHost)choiceHost.choices[0].lines=[...choiceHost.choices[0].lines,cb1];
   else a7.push(cb1);
  }
  return a7;
 }
 if(!storyFlags.flightGlideDone&&ACT1_SCENES?.A8){
  return ACT1_SCENES.A8.buildLines(act1Ctx());
 }
 if(!storyFlags.flightUnlocked&&ACT1_SCENES?.A9){
  return [
   ...ACT1_SCENES.A9.buildLines(act1Ctx()),
   ...(ACT1_SCENES.A10?ACT1_SCENES.A10.buildLines(act1Ctx()):[])
  ];
 }
 if(!storyFlags.aggieGrimbleBeaten&&ACT1_SCENES?.A10){
  return ACT1_SCENES.A10.buildLines(act1Ctx());
 }
 if(!storyFlags.aggiePlanSeen&&ACT1_SCENES?.A12){
  return ACT1_SCENES.A12.buildLines(act1Ctx());
 }
 if(!storyFlags.aggieGrimbleEveSeen&&ACT1_SCENES?.A13?.grimbleLines){
  return ACT1_SCENES.A13.grimbleLines(act1Ctx());
 }
 return [
  {speaker:'grimble',line:'Low enough she can climb back without you. She’ll want that, too. Head to the eastern notch when you’re ready.'}
 ];
};

const aggieRescueCompletionLines=()=>[
 {speaker:'captive',line:'I can sleep sideways.'},
 {speaker:'soren',line:'Is that how you usually sleep?'},
 {speaker:'captive',line:'I don’t know. I’ve never had room to try.'},
 {speaker:'gylfie',line:'We’ll leave you the middle.'},
 {speaker:'captive',line:'There’s moss on the lip. Take some for your feet. You did all that walking.'},
 {speaker:'system',line:storyFlags.aggieRescueRewarded?'Refuge open.':'Refuge open. Medicinal Moss ×1.',onShow:()=>{
  storyFlags.aggieRescueDone=true;
  addChronicle('One More Shadow · At the escape ledges, an owlet finally had room to stretch both wings.');
  if(!storyFlags.aggieRescueRewarded){
   storyFlags.aggieRescueRewarded=true;
   grantExploreHerb('REFUGE OPEN · MEDICINAL MOSS ×1!');
  }
 }}
];

// Escort movement is session-local. Existing discovery and reward flags stay unchanged;
// if a player reloads before arrival, the owlet can be picked up again at the pocket.
const AGGIE_ESCORT_GOALS={
 upper:{x:7,y:3,label:'Guard notch',help:'Walk to the wooden notch beside the moonlit patch.'},
 crossing:{x:8,y:3,label:'Pale crossing',help:'Walk through the marked pale patch while Gylfie watches the notch.'},
 lower:{x:5,y:5,label:'Covered bay',help:'Follow the lower shelf to the wide bay between the mossy rocks.'},
 refuge:{x:10,y:5,label:'Side refuge',help:'Walk to the marked shelf beside the eastern mossy rock.'}
};
let aggieEscort=null;
const aggieEscortGoal=()=>activeExplore()===chapter&&aggieEscort?AGGIE_ESCORT_GOALS[aggieEscort.stage]:null;
function beginAggieEscort(stage){
 aggieEscort={stage,captive:{x:3,y:1}};
 actor('captive',3,1,{dir:-1});
}
function aggieEscortRouteChoices(){
 const routes=[];
 if(storyFlags.aggieRescueClueWatch)routes.push({
  label:'Take the raised path.',
  onChoose:()=>beginAggieEscort('upper'),
  lines:[{speaker:'gylfie',line:'Walk to the wooden notch next to the pale patch. We can watch the guard from there.'}]
 });
 if(storyFlags.aggieRescueCluePits||storyFlags.escapeComplete)routes.push({
  label:'Take the covered path.',
  onChoose:()=>beginAggieEscort('lower'),
  lines:[{speaker:'gylfie',line:'Keep below the middle rocks. We’ll stop at the wide shelf before the next bend.'}]
 });
 routes.push({label:'Not yet.',lines:[
  {speaker:'soren',line:'I’m leaving the opening clear.'},
  {speaker:'captive',line:'Good. I like being able to see it.'}
 ]});
 return routes;
}

const aggieRescuePocketScene=()=>{
 if(storyFlags.aggieRescueDone){
  return [{speaker:'system',line:'The side pocket is empty. Small tracks lead to the refuge.'}];
 }
 if(moonLessonActive()){
  return [{speaker:'gylfie',line:'Let’s finish the moonlit crossing first. Then we can come back here.'}];
 }
 if(!storyFlags.escapeComplete&&!storyFlags.aggieRescueClueWatch&&!storyFlags.aggieRescueCluePits){
  return [{speaker:'system',line:'A feather stirs beyond the narrow bend. The upper lookout and the pits ledge both have a view in.'}];
 }
 if(!storyFlags.aggieRescueMet){
  return [
   {speaker:'captive',line:'Don’t pull. My wing opens. It just won’t open in here.',onShow:()=>{storyFlags.aggieRescueMet=true;}},
   {speaker:'soren',line:'All right. I’ll back up.'},
   {speaker:'captive',line:'Both of you?'},
   {speaker:'gylfie',line:'Especially me. I’m the one standing on your toe.'},
   {speaker:'captive',line:'There’s a shelf with a roof. I’ve looked at it every night. Would you go with me?',choices:aggieEscortRouteChoices()}
  ];
 }
 return [
  {speaker:'captive',line:'I’ve got my wing tucked. Are we going?',choices:aggieEscortRouteChoices()}
 ];
};

async function pauseAggieEscort(){
 let leave=false;
 await showMidExplore([
  {speaker:'system',line:'Pause the escort? The owlet will return to the pocket. You can try again later.',choices:[
   {label:'Keep walking together',lines:[]},
   {label:'Pause the escort',onChoose:()=>{leave=true;},lines:[
    {speaker:'captive',line:'I can get back to the pocket from here. Leave the opening clear for me.'}
   ]}
  ]}
 ]);
 if(leave)aggieEscort=null;
 exploreUI();
 return leave;
}

async function checkAggieEscortLanding(){
 const goal=aggieEscortGoal();
 if(!goal||goal.x!==xp.x||goal.y!==xp.y)return;
 if(aggieEscort.stage==='upper'){
  await showMidExplore([
   {speaker:'gylfie',line:'That’s the lookout above us. Let me watch from the wood where it’s dark.',choices:[
    {label:'Wait in cover',lines:[
     ...(storyFlags.tytoLegendHeard?[
      {speaker:'soren',line:'Da’s story, remember? Two taps from the Guardian.'},
      {speaker:'captive',line:'One tap from below. I think I can do that.'}
     ]:[]),
     {speaker:'gylfie',line:'Its head turned. Go across the pale patch now.',onShow:()=>{aggieEscort.stage='crossing';}}
    ]}
   ]}
  ]);
 }else if(aggieEscort.stage==='crossing'){
  aggieEscort.stage='refuge';
  await showMidExplore([{speaker:'captive',line:'I can see your back foot. Keep going.'}]);
 }else if(aggieEscort.stage==='lower'){
  aggieEscort.stage='refuge';
  await showMidExplore([
   {speaker:'captive',line:'Here’s the wide bit. Wait a breath.'},
   {speaker:'soren',line:'Does it hurt?'},
   {speaker:'captive',line:'Mostly it itches. There. Much better.'},
   {speaker:'gylfie',line:'Round the bend, past the mossy rock. The dry shelf is just beyond it.'}
  ]);
 }else{
  actor('captive',10,6,{dir:-1});
  await showMidExplore(aggieRescueCompletionLines());
  aggieEscort=null;
 }
}

const aggieRescueRefugeScene=()=>{
 if(!storyFlags.aggieRescueDone){
  return [{speaker:'system',line:storyFlags.aggieRescueMet?'The sheltered shelf waits at the far end of the ledge.':'A dry shelf beneath a lip of stone, wide enough for small wings.'}];
 }
 return [
  {speaker:'soren',line:'Two wings made those.'},
  {speaker:'gylfie',line:'Both at once, by the look of it.',choices:[
   {label:'Rest at the refuge.',onChoose:()=>{
    sfx.heal();
    clearPartyRestNeeded();
   },lines:[
    {speaker:'system',line:'You rest beneath the stone lip.'}
   ]},
   {label:'Keep moving.',lines:[
    {speaker:'system',line:'The refuge stays open.'}
   ]}
  ]}
 ];
};

const tytoPlithiverPostScene=()=>{
 const acceptLines=[
  {speaker:'soren',line:'Come with us. There’s room.'},
  {speaker:'plithiver',line:'I’ll hold on. You do the flying. We’ll both try not to tell the other how.'},
  {speaker:'system',line:'Mrs. Plithiver joined as a companion. Her Listen ability can find a nearby hidden cache.',onShow:()=>{
   storyFlags.tytoPlithiverRecruited=true;
   addChronicle('Companion: Mrs. Plithiver joined the Band for the journey to the Great Tree.');
  }}
 ];
 if(!storyFlags.tytoPlithiverMetPost){
  const prefix=!storyFlags.tytoEmptyHollowSeen?[
   {speaker:'plithiver',line:'The hollow’s empty, Soren. Before you go looking, I wanted you to hear it from me.'},
   {speaker:'soren',line:'All of it?'},
   {speaker:'plithiver',line:'I’ve been listening to it for a long time.',onShow:()=>{storyFlags.tytoEmptyHollowSeen=true;}}
  ]:[];
  return [
   ...prefix,
   {speaker:'plithiver',line:'I know that hop.',onShow:()=>{storyFlags.tytoPlithiverMetPost=true;}},
   {speaker:'soren',line:'I thought I’d come back too late.'},
   {speaker:'plithiver',line:'You came back. Are you going somewhere after this?'},
   {speaker:'soren',line:'We’re looking for the Great Tree.'},
   {speaker:'plithiver',line:'Good. I’m rather tired of knowing every sound this one makes.',choices:[
    {label:'Come with us',lines:acceptLines},
    {label:'Give me a moment',lines:[
     {speaker:'plithiver',line:'Take your moment. The branch and I aren’t going anywhere.'}
    ]}
   ]}
  ];
 }
 return [
  {speaker:'plithiver',line:'Shall we go before that gull starts explaining the weather again?',choices:[
   {label:'Come with us',lines:acceptLines},
   {label:'Not yet',lines:[
    {speaker:'plithiver',line:'I’ll be here when you’re ready.'}
   ]}
  ]}
 ];
};

const activeChapter=()=>chapters[chapterIndex]||chapter;
const activeExplore=()=>currentZoneKey?(WORLD_ZONES[currentZoneKey]||activeChapter()):inTytoWest?tytoWest:inPrologue?prologue:inCamp?campBetweenChapters:activeChapter();
globalThis.activeChapter=activeChapter;globalThis.activeExplore=activeExplore;
const activeTheme=()=>mode==='battle'?(ARC_BATTLES?.[activeCustomBattleId]?.battleTheme||ARC_BATTLES?.[activeCustomBattleId]?.theme||activeChapter().battleTheme||activeChapter().theme||'canyon'):(activeExplore().theme||'canyon');
const tileInfo=c=>{
 if(c==='U')return ['THERMAL UPDRAFT',10];
 if(c==='<')return ['WEST CROSSWIND',10];
 if(c==='>')return ['EAST CROSSWIND',10];
 const th=activeTheme();
 return (th==='desert'?DESERT_TILE_INFO:th==='forest'?FOREST_TILE_INFO:th==='tree'?TREE_TILE_INFO:th==='daylight'?DAYLIGHT_TILE_INFO:th==='fire'?FIRE_TILE_INFO:TILE_INFO)[c]||['SHADOW LEDGE',15];
};
const isEzylrybRescueBattle=(st=state)=>Boolean(st?.customBattleId==='act2MaskedLeader'||activeCustomBattleId==='act2MaskedLeader');
function ezylrybRescuePoseFor(u,kind='idle',stepIdx=0){
 const rp=cast.ezylryb?.rescuePoses;
 if(!rp)return cast.ezylryb?.token||'token-ezylryb.webp';
 if(u?.captive||kind==='hurt'||kind==='recoil')return rp.hurt;
 if(kind==='walk'&&Array.isArray(rp.walk)&&rp.walk.length)return rp.walk[stepIdx%rp.walk.length];
 return rp.ready;
}
function canUnitFlyInBattle(u,st=state){
 if(!u)return false;
 const c=castOf(u.id);
 if(c?.groundedOnly)return false;
 if(u.id==='ezylryb'&&isEzylrybRescueBattle(st))return false;
 if(st?.nonLethal||st?.groundedEncounter||activeCustomBattleId==='tytoScuffle')return false;
 if(u.side==='hero'&&!storyFlags.flightUnlocked)return false;
 return true;
}
function clearStaleTileIndicators({preserveKeyboardFocus=false}={}){
 lastHover='';
 if(mode==='explore'){
  const ex=activeExplore();
  if($('land-name')&&currentMap){
   const ch=currentMap[xp.y]?.[xp.x]??'#';
   updateLandWindow(ch);
   if(ex?.exploreLocation&&traversable(ch)){
    // Keep land readout accurate on active tile
   }
  }
 }
 if(!preserveKeyboardFocus){
  const ae=document.activeElement;
  if(ae?.classList?.contains?.('tile'))ae.blur?.();
 }
}
const heroCls=id=>id==='gylfie'?' is-gylfie':id==='primrose'?' is-primrose':id==='eglantine'?' is-eglantine':id==='twilight'?' is-twilight':id==='digger'?' is-digger':id==='otulissa'?' is-otulissa':'';
let tiles=[],currentMap=null,state=null,mode='title',locked=false,scene=null,xp={x:1,y:3},gf={x:1,y:4};
let battlePhase='idle'; // 'move' | 'menu' | 'target' | 'busy'
let preview=null,cursor={x:1,y:4},chosenCmd=null,targetList=[],targetIdx=0,inspectId=null,hoverLockUntil=0,lastHover='',showAllThreats=false;
let moves=0,retries=0,charTimer=0,bannerTimer=0;
let mute=false,ac=null;
try{mute=localStorage.getItem('great-tree-muted')==='true';}catch{}

/* ---------- ORCHESTRAL WEBAUDIO SCORE ENGINE (music.mjs) ---------- */
let musicTrack='',sfxMute=false,musicMute=false,musicVol=0.82,sfxVol=0.85;
try{
 musicMute=localStorage.getItem('great-tree-music-muted')==='true';
 sfxMute=localStorage.getItem('great-tree-sfx-muted')==='true';
 const mv=parseFloat(localStorage.getItem('great-tree-music-vol'));
 if(!Number.isNaN(mv))musicVol=Math.max(0,Math.min(1,mv));
 const sv=parseFloat(localStorage.getItem('great-tree-sfx-vol'));
 if(!Number.isNaN(sv))sfxVol=Math.max(0,Math.min(1,sv));
}catch{}
const scoreEngine=createScoreEngine({
 getMuted:()=>Boolean(mute||musicMute),
 getVolume:()=>musicVol,
 getContext:()=>ac
});
window.getScoreEngine=()=>scoreEngine;
window.getAudioPrefs=()=>({mute,musicMute,sfxMute,musicVol,sfxVol});

function stopMusic(fadeMs=450){
 musicTrack='';
 scoreEngine?.stop?.(fadeMs);
}

let epilogueMusicActive=false;
function playOwlMotif(owlId){
 if(!owlId||mute||musicMute||musicVol<=0)return null;
 const id=String(owlId).toLowerCase();
 if(!MUSIC_MOTIFS?.includes?.(id))return null;
 return scoreEngine?.playMotif?.(id)||null;
}
window.playOwlMotif=playOwlMotif;

function desiredMusicTheme(){
 if(epilogueMusicActive)return 'dawn_over_the_tree';
 if(activeFolioState)return 'folio_lore';
 if(tytoCaptureStage||currentZoneKey==='tytoFloor')return 'capture_night';
 if(mode==='title'||mode==='intro')return 'title';
 if(mode==='result')return state?.status==='won'?'canyon_flight':'st_aggie_gloom';
 if(mode==='battle'||(mode==='scene'&&state&&state.status==='playing')){
  if(activeCustomBattleId==='siegePicket'||activeCustomBattleId==='siegeFlightDeck')return 'siege_drums';
  if(activeCustomBattleId==='siegeCouncilHollow')return 'metal_beak';
  return state?.nonLethal?'scuffle':'canyon_stand';
 }
 if(currentZoneKey==='campBetweenChapters'||currentZoneKey==='chapter2'||currentZoneKey==='kuneerDunes')return 'oasis_stars';
 if(currentZoneKey==='chapter3'||currentZoneKey==='treeCanopy'||currentZoneKey==='treeRoots')return 'grimble_hope';
 if(currentZoneKey==='stAggieApproach'||currentZoneKey==='stAggieHighLookout'||currentZoneKey==='stAggieWatch')return 'grimble_hope';
 if(currentZoneKey==='stAggieLowWorks'||currentZoneKey==='stAggiePits')return 'st_aggie_gloom';
 if(currentZoneKey==='chapter')return (storyFlags.aggieWatchTruthDone&&!storyFlags.escapeComplete)?'grimble_hope':'st_aggie_gloom';
 if((currentZoneKey==='familyNest'||currentZoneKey==='tytoBough')&&storyFlags.tytoEmptyHollowSeen)return 'capture_night';
 if(currentZoneKey==='familyNest'||currentZoneKey==='tytoBough'||currentZoneKey==='prologue')return 'tyto_home';
 if(currentZoneKey==='tytoWest'||currentZoneKey==='tytoPebble'||currentZoneKey==='tytoHigh')return 'tyto_adventure';
 return 'tyto_home';
}

function updateMusic(){
 scoreEngine?.setMuted?.(Boolean(mute||musicMute));
 if(musicMute||mute||!ac||ac.state!=='running'||!ac.createGain){stopMusic(200);return;}
 const want=desiredMusicTheme();
 scoreEngine?.setDucking?.((scene&&!activeFolioState&&!tytoCaptureStage)?0.58:1.0);
 if(want===musicTrack&&scoreEngine?.isPlaying?.())return;
 musicTrack=want;
 scoreEngine?.play?.(want,{fadeMs:1200});
}
function ensureAudio(){
 if(mute)return;
 try{
  ac ||= new (window.AudioContext||window.webkitAudioContext)();
  scoreEngine?.unlock?.(ac);
  if(ac.state==='suspended')ac.resume().then(()=>{scoreEngine?.unlock?.(ac);updateMusic();}).catch(()=>{});
  else updateMusic();
 }catch{}
}
function tone(freq=440,len=.06,type='triangle',vol=.04,endFreq=null,delay=0,isMusic=false){
 if(mute||!ac||ac.state!=='running')return;
 if(isMusic&&musicMute)return;
 if(!isMusic&&sfxMute)return;
 try{
  const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,t);
  if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,t+len);
  const scale=isMusic?musicVol:sfxVol;
  const actualVol=((isMusic&&scene)?vol*0.45:vol)*scale;
  if(actualVol<=0.0001)return;
  g.gain.setValueAtTime(actualVol,t);
  g.gain.exponentialRampToValueAtTime(.00005,t+len);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len);
 }catch{}
}
const sfx={
 blip:f=>tone(f,.032,'triangle',.035,f*.78),
 tick:()=>tone(560,.028,'square',.018,480),
 confirm:()=>{tone(523,.055,'triangle',.04);tone(784,.08,'triangle',.04,null,.05);},
 cancel:()=>tone(360,.07,'triangle',.035,230),
 hit:crit=>{tone(crit?190:145,.16,'sawtooth',crit?.08:.065,55);if(crit)tone(880,.14,'square',.04,440,.03);},
 miss:()=>tone(440,.11,'sine',.03,220),
 echo:()=>{tone(587,.12,'sine',.045,null,0);tone(784,.14,'sine',.04,null,.08);tone(988,.22,'sine',.035,null,.16);},
 heal:()=>{tone(523,.1,'triangle',.04,null,0);tone(659,.1,'triangle',.04,null,.07);tone(784,.16,'triangle',.045,null,.14);},
 escape:()=>{tone(659,.08,'triangle',.045,null,0);tone(988,.16,'triangle',.05,null,.07);},
 levelUp:()=>{[523,659,784,1047].forEach((n,i)=>tone(n,i===3?.28:.11,'triangle',.05,null,i*.09));},
 talonSandstone:()=>tone(210,.025,'triangle',.022,115),
 talonWood:()=>tone(155,.028,'triangle',.024,92),
 talonSand:()=>tone(240,.022,'triangle',.018,95),
 wingRustle:()=>{tone(320,.055,'sine',.018,460);tone(240,.045,'triangle',.014,180,.02);},
 strikeWhoosh:()=>{tone(340,.07,'sine',.028,150);tone(180,.05,'triangle',.022,80,.015);},
 heavyImpact:()=>{tone(65,.26,'sawtooth',.08,30);tone(120,.20,'triangle',.055,45,.03);},
 fireCrackle:()=>{tone(165,.04,'triangle',.02,95);tone(290,.03,'sine',.015,180,.09);},
 atbReady:()=>{tone(880,.07,'triangle',.038,null,0);tone(1174,.11,'triangle',.042,null,.055);},
 combo:()=>{[523,659,784,1047,1318].forEach((f,i)=>tone(f,i===4?.26:.09,'triangle',.045,null,i*.045));},
 interrupt:()=>{tone(988,.08,'square',.05,1318,0);tone(1318,.18,'triangle',.055,1760,.06);tone(180,.14,'sawtooth',.04,90,.03);},
 warn:()=>{tone(220,.14,'sawtooth',.05,165,0);tone(196,.18,'sawtooth',.055,130,.15);},
 cyclone:()=>{tone(320,.18,'sine',.04,680,0);tone(540,.22,'triangle',.035,280,.08);},
 fire:()=>{tone(150,.18,'sawtooth',.055,85,0);tone(280,.16,'triangle',.04,130,.05);tone(420,.12,'sine',.03,210,.1);},
 beam:()=>{tone(740,.14,'sine',.042,1180,0);tone(1180,.18,'triangle',.038,620,.07);},
 magic:()=>{tone(587,.11,'sine',.04,784,0);tone(784,.15,'triangle',.038,988,.06);}
};
function soundUI(){
 const b=$('sound');if(!b)return;
 b.setAttribute('aria-pressed',String(!mute));
 b.setAttribute('aria-label',mute?'Turn sound on':'Turn sound off');
 b.innerHTML='♫ <span>Sound '+(mute?'off':'on')+'</span>';
}

/* ---------- SAVE / LOAD (BATTLE & EXPLORE CHECKPOINTS) ---------- */
let noSaveSession=false;
try{noSaveSession=new URLSearchParams(globalThis.location?.search||'').get('nosave')==='1';}catch{}
function serializeCurrentSave(){
 if((mode==='battle'||mode==='result')&&state){
  const cId=activeCustomBattleId||state.customBattleId||null;
  return {
   kind:mode==='result'?'result':'battle',
   chapterId:cId?0:activeChapter().id,
   customBattleId:cId,
   ...(cId?{inPrologue,currentZoneKey,xp,gf,carriedHeroes,bonusHerbs,bonusAtt}:{}),
   battle:state,storyFlags,
   talkMemory:[...talkMemory],openedProps:[...openedProps],vanishedNpcs:[...vanishedNpcs],moves,retries
  };
 }
 if(mode==='explore'){
  return {
   kind:'explore',inPrologue,inCamp,currentZoneKey,chapterIndex,xp,gf,carriedHeroes,bonusHerbs,bonusAtt,
   talkMemory:[...talkMemory],openedProps:[...openedProps],vanishedNpcs:[...vanishedNpcs],storyFlags
  };
 }
 return null;
}
function save(){
 if(noSaveSession||(pilotModeActive&&!activeShortcut))return;
 try{
  const payload=serializeCurrentSave();
  if(payload)localStorage.setItem(activeSaveSlotKey,JSON.stringify(payload));
  else localStorage.removeItem(activeSaveSlotKey);
 }catch{}
}
function isValidScuffleDryPos(mapRows,x,y){
 if(!Array.isArray(mapRows)||y<0||y>=mapRows.length)return false;
 const ch=mapRows[y]?.[x];
 return Boolean(ch&&ch!=='#'&&ch!=='~'&&ch!=='G');
}
function validateGuardiansSave(raw,{strictImport=false}={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 if(raw.kind==='explore'){
  if(strictImport){
   const hasKnownZone=!raw.currentZoneKey||Boolean(WORLD_ZONES?.[raw.currentZoneKey]);
   const hasFlags=raw.storyFlags&&typeof raw.storyFlags==='object'&&!Array.isArray(raw.storyFlags);
   const hasPos=raw.xp&&typeof raw.xp.x==='number'&&typeof raw.xp.y==='number';
   const hasChapter=typeof raw.chapterIndex==='number'&&raw.chapterIndex>=0&&raw.chapterIndex<=10;
   if(!hasKnownZone||(!hasFlags&&!hasPos&&!hasChapter))return null;
   if(!hasFlags&&!hasPos)return null;
  }
  return raw;
 }
 if(raw.customBattleId==='tytoScuffle'&&['playing','won','lost'].includes(raw?.battle?.status)&&Array.isArray(raw.battle.units)){
  const rawMapKey=Array.isArray(raw.battle.map)?raw.battle.map.join('|'):'';
  const isCurrent=Boolean(tytoScuffle&&rawMapKey===tytoScuffle.map.join('|'));
  const isLegacy=Boolean(!isCurrent&&Array.isArray(LEGACY_TYTO_SCUFFLE_MAPS)&&LEGACY_TYTO_SCUFFLE_MAPS.some(m=>m.join('|')===rawMapKey));
  if(isCurrent||isLegacy){
   return {...raw,kind:raw.kind==='result'&&raw.battle.status!=='playing'?'result':'battle',customBattleId:'tytoScuffle',legacyScuffleGrid:isLegacy};
  }
 }
 if(raw.customBattleId&&ARC_BATTLES?.[raw.customBattleId]&&['playing','won','lost'].includes(raw?.battle?.status)&&Array.isArray(raw.battle.units)){
  if(raw.battle.map?.join('|')===ARC_BATTLES[raw.customBattleId].map.join('|')){
   return {...raw,kind:raw.kind==='result'&&raw.battle.status!=='playing'?'result':'battle'};
  }
 }
 if(['playing','won','lost'].includes(raw?.battle?.status)&&Array.isArray(raw.battle.units)){
  const idx=Math.max(0,chapters.findIndex(c=>c.id===raw.chapterId));
  if(raw.battle.map?.join('|')===chapters[idx].battle.map.join('|'))return {...raw,kind:raw.kind==='result'&&raw.battle.status!=='playing'?'result':'battle',chapterIndex:idx};
 }
 if(raw.status==='playing'&&Array.isArray(raw.units)&&raw.map?.join('|')===chapter.battle.map.join('|'))return {kind:'battle',chapterIndex:0,battle:raw};
 return null;
}
function loadFromKey(k){
 try{
  const raw=JSON.parse(localStorage.getItem(k));
  return validateGuardiansSave(raw,{strictImport:false});
 }catch{}
 return null;
}
function load(){
 return loadFromKey(saveKey);
}
function loadNgPlus(){
 return loadFromKey(ngPlusSaveKey);
}
function latestFinishedSave(){
 const mainS=load();
 const ngS=loadNgPlus();
 const mainDone=Boolean(mainS?.storyFlags?.epilogueSeen);
 const ngDone=Boolean(ngS?.storyFlags?.epilogueSeen);
 if(!mainDone&&!ngDone)return null;
 if(ngDone&&(!mainDone||(Number(ngS?.storyFlags?.ngPlus)||0)>=(Number(mainS?.storyFlags?.ngPlus)||0)))return ngS;
 return mainS;
}
function describeGuardiansSave(s){
 if(!s)return 'Unknown chronicle';
 if(s.kind==='explore'){
  const zk=s.currentZoneKey||(s.inPrologue?'prologue':s.inCamp?'campBetweenChapters':'chapter');
  const loc=WORLD_ZONES?.[zk]?.exploreLocation||zk;
  const chNum=(s.chapterIndex||0)+1;
  return `Exploration Save · ${loc} (Chapter ${chNum})`;
 }
 const title=s.battle?.title||s.customBattleId||`Chapter ${s.chapterId||1}`;
 const rd=s.battle?.round?` · Round ${s.battle.round}`:'';
 return `Battle Save · ${title}${rd}`;
}
function exportGuardiansSave(){
 let rawStr=null;
 const live=serializeCurrentSave();
 if(live){
  save();
  rawStr=JSON.stringify(live,null,2);
 }else{
  try{
   const stored=localStorage.getItem(saveKey);
   if(stored&&validateGuardiansSave(JSON.parse(stored))){
    rawStr=JSON.stringify(JSON.parse(stored),null,2);
   }
  }catch{}
 }
 if(!rawStr){
  banner('NO SAVED CHRONICLE TO EXPORT YET',1800);
  if($('prompt-text'))$('prompt-text').textContent='Start a game first to create a save you can export.';
  return null;
 }
 const d=new Date();
 const stamp=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const filename=`guardians-save-${stamp}.json`;
 try{
  const blob=new Blob([rawStr],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=filename;a.style.display='none';
  document.body.appendChild(a);a.click();
  setTimeout(()=>{a.remove();URL.revokeObjectURL(url);},250);
 }catch{}
 banner('SAVE EXPORTED · '+filename,1800);
 return rawStr;
}
let pendingImportSave=null;
function importGuardiansSavePayload(raw,{confirmed=false,fromCampfire=false}={}){
 const valid=validateGuardiansSave(raw,{strictImport:true});
 if(!valid){
  banner('INVALID SAVE FILE — NOT A GUARDIANS SAVE',2200);
  if($('prompt-text'))$('prompt-text').textContent='That file is not a valid Guardians of the Great Tree save.';
  return {ok:false,reason:'invalid'};
 }
 if(!confirmed){
  pendingImportSave={raw,valid,fromCampfire};
  const dlg=$('save-import-dialog');
  if(dlg){
   const sum=$('save-import-summary');
   if(sum)sum.textContent=describeGuardiansSave(valid);
   const existing=load();
   const warn=$('save-import-warning');
   if(warn){
    warn.textContent=existing
     ?`This will overwrite your current save (${describeGuardiansSave(existing)}). Continue?`
     :'Import this Guardians of the Great Tree save into this browser?';
   }
   if(!dlg.open&&typeof dlg.showModal==='function')dlg.showModal();
   else dlg.open=true;
   return {ok:true,pendingConfirmation:true};
  }
 }
 try{
  localStorage.setItem(saveKey,JSON.stringify(raw));
 }catch{
  banner('COULD NOT WRITE IMPORTED SAVE',2000);
  return {ok:false,reason:'storage'};
 }
 pendingImportSave=null;
 const resumeBtn=$('resume');
 if(resumeBtn)resumeBtn.hidden=false;
 if(fromCampfire||mode!=='title'){
  const campDlg=$('campfire-modal');
  if(campDlg?.open)campDlg.close();
  resumeSaved(load());
 }
 banner('CHRONICLE SAVE IMPORTED',1800);
 return {ok:true,imported:true};
}
let importTriggeredFromCampfire=false;
function requestImportSaveFile({fromCampfire=false}={}){
 importTriggeredFromCampfire=Boolean(fromCampfire);
 const inp=$('import-save-input');
 if(!inp)return;
 inp.value='';
 inp.click();
}
if(typeof window!=='undefined'){
 window.serializeCurrentSave=serializeCurrentSave;
 window.validateGuardiansSave=validateGuardiansSave;
 window.exportGuardiansSave=exportGuardiansSave;
 window.importGuardiansSavePayload=importGuardiansSavePayload;
}
function resumeSaved(s){
 if(!s)return;
 treeWalkHeading=null;treeStrideParity=0;
 aggieEscort=null;
 storyFlags={...defaultStoryFlags(),...(s.storyFlags||{})};
 storyFlags.defeatMode=normalizeDefeatMode(storyFlags.defeatMode);
 if(storyFlags.bondRanks?.otulissa_primrose==='A')storyFlags.emberEchelonUnlocked=true;
 syncWorldZoneMutations();
 if(storyFlags.firstMeatDone&&!storyFlags.fallResolved){
  // Continuity Fix 1: normalize legacy First Meat saves so missing errands/ceremony flags never block departure.
  storyFlags.tytoOpeningSeen=true;
  storyFlags.firstMeatStarted=true;
  storyFlags.tytoScuffleDone=true;
  storyFlags.errandDown=true;
  storyFlags.errandMoss=true;
  storyFlags.errandCone=true;
  storyFlags.tytoPlithiverCreakHeard=true;
  storyFlags.tytoLegendHeard=true;
 }
 if(!s.storyFlags){
  if(!s.inPrologue&&s.customBattleId!=='tytoScuffle')storyFlags.fallResolved=true;
  if(s.inCamp||(s.chapterIndex||0)>=1){storyFlags.escapeComplete=true;storyFlags.flightUnlocked=true;}
  if((s.chapterIndex||0)>=2){storyFlags.kuneerAmbushResolved=true;storyFlags.greatTreeReached=true;}
 }
 const migratedCarried=Array.isArray(s.carriedHeroes)?s.carriedHeroes.map(migrateDefeatModeUnit):null;
 if(s.kind==='explore'){
  activeCustomBattleId=null;customBattleReturn=null;
  inPrologue=Boolean(s.inPrologue);inCamp=Boolean(s.inCamp);currentZoneKey=s.currentZoneKey||(inPrologue?'prologue':inCamp?'campBetweenChapters':null);chapterIndex=s.chapterIndex||0;
  carriedHeroes=migratedCarried;bonusHerbs=s.bonusHerbs||0;bonusAtt=s.bonusAtt||0;
  talkMemory=new Set(s.talkMemory||[]);openedProps=new Set(s.openedProps||[]);vanishedNpcs=new Set(s.vanishedNpcs||[]);
  xp=s.xp||{x:1,y:3};gf=s.gf||{x:1,y:4};
  if(!storyFlags.fallResolved&&!canStartTytoDeparture()){
   if(currentZoneKey==='tytoFloor'){currentZoneKey='prologue';inPrologue=true;xp={x:12,y:4};}
   else if(currentZoneKey==='prologue'&&xp.x>=13){xp={x:12,y:4};}
  }
  const resumedZone=activeExplore();
  if(!traversable(resumedZone.exploration[xp.y]?.[xp.x])||exploreBlocked(xp.x,xp.y)){
   const safeXp=safePartyLanding(resumedZone,xp.x,xp.y,1);
   if(traversable(resumedZone.exploration[safeXp.y]?.[safeXp.x])&&!exploreBlocked(safeXp.x,safeXp.y)){
    xp=safeXp;
   }else if(Array.isArray(resumedZone.start)){
    xp={x:resumedZone.start[0],y:resumedZone.start[1]};
   }
  }
  if(!isSoloExplore()&&(!traversable(resumedZone.exploration[gf.y]?.[gf.x])||exploreBlocked(gf.x,gf.y)||dist(xp,gf)>2||(gf.x===xp.x&&gf.y===xp.y)))gf=safePartyLanding(resumedZone,xp.x,xp.y,1);
  if(currentZoneKey==='familyNest')nestBeat('kept');
  enterExploreZone(resumedZone,{x:xp.x,y:xp.y,dir:1,zoneKey:currentZoneKey,gfPos:gf});
  if(currentZoneKey==='familyNest'&&canTriggerFirstMeatCeremony()&&ACT1_SCENES?.H9){
   void showMidExplore(ACT1_SCENES.H9.buildLines(act1Ctx())).then(()=>{exploreUI();});
  }else{
   banner('EXPLORATION RESUMED',1100);
  }
 }else if(s.customBattleId==='tytoScuffle'&&tytoScuffle){
  inPrologue=true;inTytoWest=true;inCamp=false;currentZoneKey='tytoWest';chapterIndex=0;
  carriedHeroes=migratedCarried;bonusHerbs=s.bonusHerbs||0;bonusAtt=s.bonusAtt||0;
  xp=s.xp||{x:5,y:4};gf=s.gf||{x:5,y:4};
  talkMemory=new Set(s.talkMemory||[]);openedProps=new Set(s.openedProps||[]);vanishedNpcs=new Set(s.vanishedNpcs||[]);
  moves=s.moves||0;retries=s.retries||0;
  if(s.legacyScuffleGrid){
   const bSnap=migrateBattleSnapshot(s.battle);
   const defaultsById=Object.fromEntries([...(tytoScuffle.heroes||[]),...(tytoScuffle.enemies||[])].map(u=>[u.id,u]));
   for(const u of bSnap.units||[]){
    const def=defaultsById[u.id];
    if(def){
     if(u.maxMp===undefined)u.maxMp=def.maxMp??0;
     if(u.mp===undefined)u.mp=def.mp??0;
     if(!Array.isArray(u.spells))u.spells=[...(def.spells||[])];
     if(!u.growth&&def.growth)u.growth={...def.growth};
    }
   }
   bSnap.map=[...tytoScuffle.map];
   if(!Array.isArray(bSnap.log))bSnap.log=[];
   if(!Array.isArray(bSnap.queue)){
    bSnap.queue=(bSnap.units||[]).filter(u=>(u.hp??0)>0&&u.id!==bSnap.active).sort((a,b)=>(b.agi||0)-(a.agi||0)).map(u=>u.id);
   }
   bSnap.alert=bSnap.alert??0;
   bSnap.seed=bSnap.seed??1;
   if(bSnap.status==='won'){
    storyFlags.tytoScuffleDone=true;
    startCustomBattle(tytoScuffle,bSnap);
   }else if(bSnap.status==='lost'){
    startCustomBattle(tytoScuffle,bSnap);
   }else{
    const seenCells=new Set();
    const aliveUnits=(bSnap.units||[]).filter(u=>(u.hp??0)>0);
    const allDryValid=aliveUnits.every(u=>{
     const k=u.x+','+u.y;
     if(seenCells.has(k)||!isValidScuffleDryPos(tytoScuffle.map,u.x,u.y))return false;
     seenCells.add(k);return true;
    });
    if(allDryValid){
     startCustomBattle(tytoScuffle,bSnap);
     banner('LEGACY SCUFFLE RESUMED ON UPDATED CLEARING',1400);
    }else{
     const entrySnap=s._encounterEntry||bSnap._encounterEntry||null;
     if(entrySnap){
      const preservedFlags=structuredClone(storyFlags);
      restoreEncounterEntry(entrySnap);
      storyFlags={...preservedFlags,...storyFlags};
     }
     startCustomBattle(tytoScuffle,null);
     banner('CLEARING UPDATED · SCUFFLE RESTARTED WITH PARTY & ITEMS INTACT',1700);
    }
   }
  }else{
   startCustomBattle(tytoScuffle,migrateBattleSnapshot(s.battle));
  }
 }else if(s.customBattleId&&ARC_BATTLES?.[s.customBattleId]){
  inPrologue=false;inTytoWest=false;inCamp=false;currentZoneKey=s.currentZoneKey||'stAggieApproach';chapterIndex=2;
  carriedHeroes=migratedCarried;bonusHerbs=s.bonusHerbs||0;bonusAtt=s.bonusAtt||0;
  talkMemory=new Set(s.talkMemory||[]);openedProps=new Set(s.openedProps||[]);vanishedNpcs=new Set(s.vanishedNpcs||[]);
  moves=s.moves||0;retries=s.retries||0;
  startArcBattle(s.customBattleId,migrateBattleSnapshot(s.battle),s.kind==='result');
 }else{
  activeCustomBattleId=null;customBattleReturn=null;
  const idx=s.chapterId?Math.max(0,chapters.findIndex(ch=>ch.id===s.chapterId)):(s.chapterIndex||0);
  if(idx>=0)storyFlags.fallResolved=true;
  if(idx>=1){storyFlags.escapeComplete=true;storyFlags.flightUnlocked=true;}
  if(idx>=2){storyFlags.kuneerAmbushResolved=true;storyFlags.greatTreeReached=true;}
  if(idx>=3){storyFlags.ch3Cleared=true;}
  talkMemory=new Set(s.talkMemory||[]);openedProps=new Set(s.openedProps||[]);vanishedNpcs=new Set(s.vanishedNpcs||[]);
  moves=s.moves||0;retries=s.retries||0;
  startBattle(migrateBattleSnapshot(s.battle),idx,s.kind==='result');
 }
}

/* ---------- SCREEN & CAMERA ---------- */
function applyTheme(){
 $('screen').dataset.theme=activeTheme();
 $('screen').dataset.mode=mode;
 $('screen').dataset.nestRoom=currentZoneKey==='familyNest'&&mode!=='battle'?'yes':'no';
 $('screen').dataset.boughRoom=currentZoneKey==='tytoBough'&&mode!=='battle'?'yes':'no';
 $('screen').dataset.camMode=isCloseCamActive()?'close':'wide';
 $('screen').dataset.nestVacant=String(currentZoneKey==='familyNest'&&storyFlags.fallResolved);
 $('screen').dataset.siegeNight=(mode==='battle'&&Boolean(ARC_BATTLES?.[activeCustomBattleId]?.nightFilter))?'yes':'no';
}
function syncTitleNgPlusUI(){
 const mainS=load();
 const ngS=loadNgPlus();
 const fin=latestFinishedSave();
 if($('resume'))$('resume').hidden=!mainS;
 const rNg=$('resume-ngplus');
 if(rNg)rNg.hidden=!ngS;
 const sNg=$('start-ngplus');
 if(sNg){
  sNg.hidden=!fin;
  if(fin){
   const nextN=(Number(fin.storyFlags?.ngPlus)||0)+1;
   sNg.textContent=nextN>1?('NEW GAME+ ('+nextN+')'):'NEW GAME+';
  }
 }
 const tLine=$('title-ngplus-line');
 if(tLine){
  tLine.hidden=!fin;
  tLine.textContent=fin?(NG_PLUS?.titleLine||'NEW GAME+ · The Band remembers more than it should.'):'';
 }
}
function setScreen(w){
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 if(w!=='game'&&typeof stopCtBattleUI==='function')stopCtBattleUI();
 if(w!=='game'&&typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();
 if(w!=='game'&&typeof stopPatrolLoop==='function'){stopPatrolLoop();clearPatrolCallout();}
 for(const id of ['title','game','result'])$(id).hidden=id!==w;
 $('to-title').hidden=w==='title';
 if(w==='title'){
  if(tytoCaptureStage){endTytoCapture();scene=null;clearTimeout(charTimer);}
  stopMusic();
  syncTitleNgPlusUI();
  const tBid=$('title-build-id');if(tBid)tBid.textContent='Build: '+BUILD_ID;
  const gBid=$('guide-build-id');if(gBid)gBid.innerHTML='<b>Build:</b> '+BUILD_ID;
 }
 else updateMusic();
 if(typeof syncMovePilotUI==='function')syncMovePilotUI();
}
function viewDims(){
 const cs=globalThis.getComputedStyle?.($('screen'));
 const cols=parseFloat(cs?.getPropertyValue('--view-cols'))||12;
 const rows=parseFloat(cs?.getPropertyValue('--view-rows'))||9;
 return {cols,rows};
}
function findExitTile(map){
 if(!map)return null;
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++)if(map[y][x]==='E')return {x,y};
 return null;
}
function updateExitGuide(cx,cy,cols,rows){
 const g=$('exit-guide');if(!g)return;
 // The exploration map has several destinations; a persistent generic EXIT points
 // to just the first E, sometimes even a locked story gate. Keep the tactical aid only.
 if(mode!=='battle'){g.hidden=true;return;}
 const ex=findExitTile(currentMap);
 if(!ex){g.hidden=true;return;}
 const offRight=ex.x>=cx+cols-0.35;
 const offLeft=ex.x<cx+0.35;
 const offBottom=ex.y>=cy+rows-0.35;
 const offTop=ex.y<cy+0.35;
 if(!offRight&&!offLeft&&!offBottom&&!offTop){g.hidden=true;return;}
 g.hidden=false;
 g.classList.toggle('dir-left',offLeft&&!offRight);
 g.textContent=offLeft&&!offRight?'⬅ EXIT':'EXIT ➜';
}
let activeStrip=null,activeChunk=null,gfWorld=null,stripBuildCount=0;
function stripForZone(zk){
 if(!zk||!WORLD_STRIPS)return null;
 for(const strip of Object.values(WORLD_STRIPS)){
  const chunk=strip?.chunks?.find?.(c=>c.key===zk);
  if(chunk)return {strip,chunk};
 }
 return null;
}
function chunkAtWorld(wx,wy,strip=activeStrip){
 if(!strip?.chunks)return null;
 for(const chunk of strip.chunks){
  if(wx>=chunk.ox&&wx<chunk.ox+chunk.w&&wy>=chunk.oy&&wy<chunk.oy+chunk.h){
   return {chunk,zone:WORLD_ZONES?.[chunk.key]||null,lx:wx-chunk.ox,ly:wy-chunk.oy};
  }
 }
 return null;
}
function updateChunkReveal(sorenWx,sorenWy){
 const board=$('board');if(!board||!activeStrip||!activeChunk)return;
 if(isCloseCamActive()){
  for(const el of board.querySelectorAll?.('.chunk-veil[data-veil-zone]')||[]){
   el.classList.remove('is-veiled');
   el.style.opacity='0';
   el.dataset.reveal='1';
   el.dataset.distance='0';
  }
  return;
 }
 for(const el of board.querySelectorAll?.('.chunk-veil[data-veil-zone]')||[]){
  const zk=el.dataset.veilZone;
  const ch=activeStrip.chunks.find(c=>c.key===zk);
  if(!ch)continue;
  if(zk===activeChunk.key){
   el.classList.remove('is-veiled');
   el.style.opacity='0';
   el.dataset.reveal='1';
   el.dataset.distance='0';
   continue;
  }
  const dx=sorenWx<ch.ox?(ch.ox-sorenWx):sorenWx>=ch.ox+ch.w?(sorenWx-(ch.ox+ch.w-1)):0;
  const dy=sorenWy<ch.oy?(ch.oy-sorenWy):sorenWy>=ch.oy+ch.h?(sorenWy-(ch.oy+ch.h-1)):0;
  const d=Math.hypot(dx,dy);
  const reveal=Math.max(0,Math.min(1,1-Math.max(0,d-0.5)/6.5));
  const rx=Math.max(0,Math.min(100,((sorenWx-ch.ox+0.5)/Math.max(1,ch.w))*100));
  const ry=Math.max(0,Math.min(100,((sorenWy-ch.oy+0.5)/Math.max(1,ch.h))*100));
  el.style.setProperty('--rx',rx.toFixed(1)+'%');
  el.style.setProperty('--ry',ry.toFixed(1)+'%');
  el.style.opacity=(0.88*(1-reveal)).toFixed(3);
  el.dataset.reveal=reveal.toFixed(2);
  el.dataset.distance=d.toFixed(1);
  el.classList.toggle('is-veiled',reveal<0.99);
 }
}
globalThis.getStripState=()=>({
 stripId:activeStrip?.id||null,
 activeChunkKey:activeChunk?.key||null,
 sorenLocal:{...xp},
 sorenWorld:activeChunk?{x:xp.x+activeChunk.ox,y:xp.y+activeChunk.oy}:null,
 gfLocal:{...gf},
 gfWorld:gfWorld?{...gfWorld}:null,
 camera:{
  x:parseFloat($('map-world')?.style.getPropertyValue('--cam-x'))||0,
  y:parseFloat($('map-world')?.style.getPropertyValue('--cam-y'))||0
 },
 veils:[...(document.querySelectorAll?.('#board .chunk-veil')||[])].map(el=>({
  zone:el.dataset.veilZone,
  reveal:+(el.dataset.reveal||0),
  opacity:parseFloat(el.style.opacity||'0'),
  veiled:el.classList.contains('is-veiled')
 })),
 stripBuildCount
});
let continuousCam={x:0,y:0};
function hopLandingPointsFor(ex,lx,ly){
 if(mode!=='explore'||!ex?.hopEdges||!Number.isFinite(lx)||!Number.isFinite(ly))return [];
 const rx=Math.round(lx),ry=Math.round(ly);
 const probes=[[rx,ry]];
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=rx+dx,ny=ry+dy;
  if(traversable(ex.exploration?.[ny]?.[nx])&&!edgeBlocked(ex,rx,ry,nx,ny))probes.push([nx,ny]);
 }
 const seen=new Set([rx+','+ry]);
 const pts=[];
 for(const k of Object.keys(ex.hopEdges)){
  const parts=k.split('|');
  if(parts.length!==2)continue;
  const [a,b]=parts;
  const [ax,ay]=a.split(',').map(Number);
  const [bx,by]=b.split(',').map(Number);
  for(const [sx,sy] of probes){
   const sk=sx+','+sy;
   let px=null,py=null;
   if(sk===a){px=bx;py=by;}
   else if(sk===b){px=ax;py=ay;}
   else continue;
   const pk=px+','+py;
   if(seen.has(pk))continue;
   seen.add(pk);
   const anc=ex.tileAnchors?.[pk];
   pts.push({x:anc?anc[0]:px,y:anc?anc[1]:py});
  }
 }
 return pts;
}
function currentSorenCameraWorld(){
 const ex=activeExplore();
 const ox=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.ox:0;
 const oy=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.oy:0;
 const tileAnchor=(mode==='explore'&&ex?.tileAnchors)?ex.tileAnchors[xp.x+','+xp.y]:null;
 const ax=tileAnchor?tileAnchor[0]:xp.x;
 const ay=tileAnchor?tileAnchor[1]:xp.y;
 return {wx:ax+ox,wy:ay+oy};
}
function resetExploreCameraRig(wx=null,wy=null){
 const cur=(wx===null||wy===null)?currentSorenCameraWorld():{wx,wy};
 stepCameraLookAhead(exploreCamRig,{wx:cur.wx,wy:cur.wy,dir:null,moving:false,dt:0,closeActive:isCloseCamActive(),snap:true});
}
function cameraTargetFor(fx,fy,{useLookAhead=true,gridX=null,gridY=null}={}){
 const ex=activeExplore();
 const tileAnchor=(mode==='explore'&&ex?.tileAnchors&&gridX===null&&gridY===null&&Number.isInteger(fx)&&Number.isInteger(fy))?ex.tileAnchors[fx+','+fy]:null;
 const ax=tileAnchor?tileAnchor[0]:fx;
 const ay=tileAnchor?tileAnchor[1]:fy;
 const stripMode=Boolean(activeStrip&&activeChunk&&mode!=='battle');
 const bw=stripMode?activeStrip.width:currentMap[0].length;
 const bh=stripMode?activeStrip.height:currentMap.length;
 const tx=stripMode?(ax+activeChunk.ox):ax;
 const ty=stripMode?(ay+activeChunk.oy):ay;
 const {cols,rows}=viewDims();
 if(isCloseCamActive()&&useLookAhead){
  const ox=stripMode?activeChunk.ox:0,oy=stripMode?activeChunk.oy:0;
  const keepPts=hopLandingPointsFor(ex,gridX??fx,gridY??fy).map(p=>({x:p.x+ox,y:p.y+oy}));
  const {cx,cy}=computeCloseCameraTarget({focusX:tx,focusY:ty,lookX:exploreCamRig.lookX,lookY:exploreCamRig.lookY,boardW:bw,boardH:bh,viewCols:cols,viewRows:rows,keepVisiblePoints:keepPts});
  return {cx,cy,cols,rows};
 }
 const cx=bw<=cols?-(cols-bw)/2:Math.max(0,Math.min(bw-cols,tx+.5-cols/2));
 const cy=bh<=rows?-(rows-bh)/2:Math.max(0,Math.min(bh-rows,ty+.5-rows/2));
 return {cx,cy,cols,rows};
}
function applyCameraXY(cx,cy,{snap=false,rafCam=false}={}){
 const mw=$('map-world');
 if(!mw)return;
 continuousCam={x:cx,y:cy};
 mw.classList?.toggle?.('is-raf-cam',Boolean(rafCam&&!snap));
 if(snap)mw.style.transition='none';
 mw.style.setProperty('--cam-x',cx.toFixed(3));
 mw.style.setProperty('--cam-y',cy.toFixed(3));
 if(snap){void mw.offsetWidth;mw.style.transition='';}
}
function panCamera(fx,fy,snap=false){
 if(!currentMap)return;
 const isPlayerFocus=mode==='explore'&&Math.abs(fx-xp.x)<=0.6&&Math.abs(fy-xp.y)<=0.6;
 const {cx,cy,cols,rows}=cameraTargetFor(fx,fy,{useLookAhead:isPlayerFocus});
 applyCameraXY(cx,cy,{snap,rafCam:false});
 updateExitGuide(cx,cy,cols,rows);
}
function setCursor(x,y,show=true,{mode:cMode='move'}={}){
 cursor={x,y};
 const c=$('cursor');if(!c)return;
 const ex=mode==='explore'?activeExplore():null;
 const hideExploreSelf=Boolean(mode==='explore'&&(cMode!=='inspect'||(x===xp.x&&y===xp.y)));
 c.hidden=!show||hideExploreSelf;
 c.dataset.cursorMode=mode==='battle'?cMode:(cMode==='inspect'?'inspect':'hint');
 const ox=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.ox:0;
 const oy=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.oy:0;
 const ba=(mode==='explore'&&ex===WORLD_ZONES?.tytoBough)?ex.tileAnchors?.[x+','+y]:null;
 const ax=ba?ba[0]:x,ay=ba?ba[1]:y;
 const celev=(mode==='explore'&&ex)?exploreTileElevation(ex,x,y):0;
 c.style.setProperty('--cx',ax+ox);c.style.setProperty('--cy',ay+oy);
 c.style.setProperty('--celev-y',celev+'px');
 if(currentMap)updateLandWindow(currentMap[y]?.[x]??'#');
}
function updateLandWindow(ch){
 const [name,pct]=tileInfo(ch);
 const eff=mode==='battle'?landEffect(ch):pct;
 $('land-pct').textContent=eff+'%';
 $('land-name').textContent=name;
 const badgeEl=$('land-badge');
 if(badgeEl){
  let badge='';
  if(ch==='T'||ch==='t')badge='Perch · High Cover';
  else if(eff>=20)badge='Dense Cover · +'+eff+'% Avoid';
  else if(eff>=15)badge='Ledge · Guard Cover';
  else if(ch==='F'||ch==='*'||(name&&name.includes('FLECK')))badge='Magnetic · -2 AGI';
  else if(name&&(name.includes('SAND')||name.includes('DUNE')))badge='Soft Sand · Light Footing';
  else if(eff>0)badge='Cover · +'+eff+'%';
  if(badge){badgeEl.textContent=badge;badgeEl.hidden=false;}
  else badgeEl.hidden=true;
 }
}
function brazierSvg(active=true){
 return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
  '<ellipse cx="32" cy="52" rx="18" ry="6" fill="rgba(7,12,24,.65)"/>'+
  '<path d="M18 48 L22 30 L42 30 L46 48 Z" fill="'+(active?'#404b5e':'#2c313b')+'" stroke="'+(active?'#96d8ff':'#5a6475')+'" stroke-width="2.2"/>'+
  '<ellipse cx="32" cy="30" rx="14" ry="5.5" fill="'+(active?'#1a3e5c':'#1a1e26')+'" stroke="'+(active?'#9be8ff':'#5c6472')+'" stroke-width="2"/>'+
  (active?'<path d="M24 29 Q28 11 32 16 Q36 8 40 28 Q35 23 32 28 Q28 22 24 29 Z" fill="#82ecff" opacity=".92"/><circle cx="32" cy="24" r="10" fill="#70dcff" opacity=".25"/>':'<path d="M24 29 Q32 24 40 29" fill="none" stroke="#6f7987" stroke-width="2" opacity=".65"/>')+
  '</svg>';
}
function lanternSvg(lit=true,hp=12,maxHp=12){
 const pct=Math.max(0,Math.min(100,Math.round(100*(hp||0)/Math.max(1,maxHp||12))));
 return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
  '<ellipse cx="32" cy="54" rx="18" ry="6" fill="rgba(7,12,24,.65)"/>'+
  (lit?'<circle cx="32" cy="28" r="22" fill="#ffb84d" opacity=".22"/>':'')+
  '<path d="M22 48 L24 22 L40 22 L42 48 Z" fill="'+(lit?'#5a3b22':'#282a31')+'" stroke="'+(lit?'#ffd27a':'#636875')+'" stroke-width="2.2" stroke-linejoin="round"/>'+
  '<path d="M20 22 L32 12 L44 22 Z" fill="'+(lit?'#734c29':'#343742')+'" stroke="'+(lit?'#ffd27a':'#636875')+'" stroke-width="2" stroke-linejoin="round"/>'+
  (lit
   ?'<rect x="26" y="25" width="12" height="17" rx="3" fill="#ffdf8a" opacity=".95"/><path d="M29 38 Q32 27 35 38 Q32 34 29 38 Z" fill="#ff8426"/>'
   :'<rect x="26" y="25" width="12" height="17" rx="3" fill="#171920"/><path d="M29 20 Q26 12 31 8 M35 19 Q39 11 34 6" fill="none" stroke="#9aa3b2" stroke-width="2" stroke-linecap="round" opacity=".75"/>')+
  '<rect x="16" y="53" width="32" height="5" rx="2.5" fill="rgba(12,14,22,.85)" stroke="rgba(255,255,255,.35)" stroke-width="1"/>'+
  '<rect x="17" y="54" width="'+(30*pct/100).toFixed(1)+'" height="3" rx="1.5" fill="'+(lit?'#ffbe4d':'#6f7787')+'"/>'+
  '</svg>';
}
function fillUnitBox(prefix,u){
 if(!u)return;
 if(u.isObjective){
  const dImg=$(prefix+'-diamond-img');
  if(dImg){dImg.src='data:image/svg+xml;utf8,'+encodeURIComponent(lanternSvg(Boolean(u.lit),u.hp,u.maxHp));dImg.dataset.variant='0';dImg.dataset.portrait='lantern';}
  $(prefix+'-name').textContent=(u.name||'Lantern-Hollow').replace(/^./,c=>c.toUpperCase());
  $(prefix+'-meta').textContent=u.lit?'LIT LANTERN':'GUTTERED';
  const hp=Math.max(0,u.hp??0),maxHp=Math.max(1,u.maxHp??12);
  $(prefix+'-hp-bar').style.width=(100*hp/maxHp)+'%';
  $(prefix+'-hp-val').textContent=hp+'/'+maxHp;
  if($(prefix+'-mp-bar'))$(prefix+'-mp-bar').style.width='0%';
  if($(prefix+'-mp-val'))$(prefix+'-mp-val').textContent='0/0';
  return;
 }
 if(u.isFleckSource){
  const dImg=$(prefix+'-diamond-img');
  if(dImg){dImg.src='data:image/svg+xml;utf8,'+encodeURIComponent(brazierSvg(u.active!==false));dImg.dataset.variant='0';dImg.dataset.portrait='brazier';}
  $(prefix+'-name').textContent=u.name||'Fleck Brazier';
  $(prefix+'-meta').textContent=u.active===false?'EXTINGUISHED':'MAGNETIC HAZARD';
  $(prefix+'-hp-bar').style.width=(u.active===false?0:100)+'%';
  $(prefix+'-hp-val').textContent=u.active===false?'0/1':'1/1';
  if($(prefix+'-mp-bar'))$(prefix+'-mp-bar').style.width='0%';
  if($(prefix+'-mp-val'))$(prefix+'-mp-val').textContent='0/0';
  return;
 }
 if(u.isTileTarget){
  const dImg=$(prefix+'-diamond-img');
  if(dImg){dImg.src=asset(castOf('digger')?.portrait||castOf('digger')?.token||'digger-portrait.webp');dImg.dataset.variant='0';dImg.dataset.portrait='tile';}
  $(prefix+'-name').textContent=u.name||('Tile ['+u.x+','+u.y+']');
  $(prefix+'-meta').textContent='AREA TARGET';
  $(prefix+'-hp-bar').style.width='100%';
  $(prefix+'-hp-val').textContent='['+u.x+','+u.y+']';
  if($(prefix+'-mp-bar'))$(prefix+'-mp-bar').style.width='0%';
  if($(prefix+'-mp-val'))$(prefix+'-mp-val').textContent='R2';
  return;
 }
 if(u.isLineTarget){
  const dImg=$(prefix+'-diamond-img');
  if(dImg){dImg.src=asset(promoPortraitFor('soren')||castOf('soren')?.portrait||'soren-portrait.webp');dImg.dataset.variant='0';dImg.dataset.portrait='line';}
  $(prefix+'-name').textContent=u.name||('Line '+u.lineDir);
  $(prefix+'-meta').textContent='3-TILE LINE';
  $(prefix+'-hp-bar').style.width='100%';
  $(prefix+'-hp-val').textContent=String(u.lineDir||'E');
  if($(prefix+'-mp-bar'))$(prefix+'-mp-bar').style.width='0%';
  if($(prefix+'-mp-val'))$(prefix+'-mp-val').textContent='L3';
  return;
 }
 const c=castOf(u.id);
 const dImg=$(prefix+'-diamond-img');
 const pKey=promoPortraitFor(u.id)||pickAsset(c.portrait,c.fallbackPortrait||c.token||'guard-bust.webp');
 if(dImg){dImg.src=asset(pKey);dImg.dataset.variant=String(u.variant||0);dImg.dataset.portrait=pKey||'';}
 $(prefix+'-name').textContent=u.name||c.name;
 $(prefix+'-meta').textContent=(u.cls||c.cls)+' LV'+(u.lv||1);
 const hp=Math.max(0,u.hp??0),maxHp=Math.max(1,u.maxHp??hp);
 const mp=Math.max(0,u.mp??0),maxMp=Math.max(1,u.maxMp??1);
 $(prefix+'-hp-bar').style.width=(100*hp/maxHp)+'%';
 $(prefix+'-hp-val').textContent=hp+'/'+maxHp;
 if($(prefix+'-mp-bar'))$(prefix+'-mp-bar').style.width=(u.maxMp?100*mp/maxMp:0)+'%';
 if($(prefix+'-mp-val'))$(prefix+'-mp-val').textContent=(u.maxMp?mp+'/'+u.maxMp:'0/0');
}
function banner(text,ms=1300){
 clearTimeout(bannerTimer);
 const b=$('phase-banner');b.textContent=text;b.hidden=false;
 bannerTimer=setTimeout(()=>{b.hidden=true;},reduced.matches?Math.min(ms,300):ms);
}
function hideBanner(){clearTimeout(bannerTimer);$('phase-banner').hidden=true;}
const unitPos=u=>(u&&u.id===state?.active&&preview)?preview:u;

/* Add map-local detail to the authored painting without distorting its tile geometry. */
const oasisSandstoneRamp='<g transform="translate(512 0)" aria-hidden="true">'+
 '<defs><linearGradient id="oasis-rise" x1="0" y1="0" x2=".72" y2="1"><stop stop-color="#edaa74"/><stop offset=".53" stop-color="#d38b59"/><stop offset="1" stop-color="#b36c49"/></linearGradient></defs>'+
 '<path d="M-10 113 7 75 13 43 35 17 61 15 69 33 59 60 57 87 70 112 55 128 13 134Z" fill="#6a382d" opacity=".29"/>'+
 '<path d="M-8 117 8 87 17 56 21 34 46 21 62 26 64 57 51 83 50 104 66 119 51 126 23 128 4 126Z" fill="#9b583f" stroke="#854632" stroke-width="2"/>'+
 '<path d="M-7 112 9 85 18 54 22 34 47 21 61 27 55 53 46 76 44 101 58 114 50 122 24 124 5 122Z" fill="url(#oasis-rise)" stroke="#a2694a" stroke-width="1.4"/>'+
 '<path d="M6 91Q22 87 44 92M14 70q19-5 35-1M20 49q15-5 34-5" fill="none" stroke="#935435" stroke-width="2.2" opacity=".62"/>'+
 '<path d="M1 106q23-8 41-4M11 85q20-5 35-1M17 65q12-5 28-5M21 45q13-7 31-9" fill="none" stroke="#f0b77d" stroke-width="2.6" opacity=".76"/>'+
 '<path d="M11 100 19 97m17 10 6-1m-13-31 8-2m-9-18 5-3m11-14 5-3m-25 83 11 1" fill="none" stroke="#b06c43" stroke-width="1.2" stroke-linecap="round"/>'+
 '<path d="M-10 129q25-14 67-6M-9 132q22-7 74-6" fill="none" stroke="#d69b6a" stroke-width="2" opacity=".7"/></g>';
const oasisRockLipBase='<g transform="translate(640 128)" aria-hidden="true">'+
 '<ellipse cx="32" cy="50" rx="33" ry="13" fill="#4a1f16" opacity=".38"/>'+
 '<path d="M-2 48 L4 34 L19 27 L46 28 L60 36 L66 49 L58 60 L34 64 L6 60 Z" fill="#8d3d2b" stroke="#421c15" stroke-width="2" stroke-linejoin="round"/>'+
 '<path d="M6 53 L28 57 L55 52" stroke="#df8a60" stroke-width="1.8" fill="none" opacity=".62"/></g>';
const burrowMouth='<g transform="translate(64 256)" aria-hidden="true">'+
 '<path d="M4 38Q9 19 27 16Q37 17 49 30L57 40 48 45 9 44Z" fill="#aa6a4b" stroke="#8e533d" stroke-width="1.8"/>'+
 '<path d="M10 39q7-12 22-12 12 2 17 13-18 7-39-1Z" fill="#50342c"/>'+
 '<path d="M8 35q10-14 25-13 9 2 14 7M11 46q19 6 41-1" stroke="#e2a979" stroke-width="2.8" fill="none"/>'+
 '<path d="m12 53 4 2m9-7 3 4m16-4 6 2" stroke="#a66b49" fill="none" stroke-linecap="round" stroke-width="1.6"/></g>';
const pebbleFootlogSvg='<g class="pebble-footlog" transform="translate(442 386)" aria-hidden="true">'+
 '<ellipse cx="38" cy="40" rx="34" ry="8" fill="rgba(10,32,44,.42)"/>'+
 '<path d="M-4 32 Q38 26 80 31 L81 42 Q38 45 -3 41 Z" fill="#6b4a2b" stroke="#3c2614" stroke-width="2"/>'+
 '<path d="M0 34 Q38 29 76 33" stroke="#9b7347" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+
 '<path d="M8 38 Q36 35 66 38" stroke="#4c3119" stroke-width="1.4" fill="none"/>'+
 '<ellipse cx="14" cy="31" rx="8" ry="3.2" fill="#5e8746" opacity=".82"/>'+
 '<ellipse cx="62" cy="33" rx="7" ry="2.8" fill="#557d41" opacity=".78"/></g>';
/* ---------- TERRAIN ARTWORK (HIGH-CONTRAST HAND-DRAWN LEDGES & CLIFFS) ---------- */
function paintTerrain(map,mapBg=null){
 const th=activeTheme(),desert=th==='desert',forest=th==='forest'||th==='tree',tree=th==='tree',day=th==='daylight',fire=th==='fire';
 const w=map[0].length*64,h=map.length*64;
 const pad=320;
 if(mapBg){
  const skirt=desert?'#7d3c2b':fire?'#3d2119':tree?'#4d2e18':forest?'#25542b':day?'#2b5d3b':'#242c45';
  const art='<rect x="'+(-pad)+'" y="'+(-pad)+'" width="'+(w+pad*2)+'" height="'+(h+pad*2)+'" fill="'+skirt+'"/>'+
   '<image href="'+asset(mapBg)+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/>'+
   (mapBg==='map-camp-oasis.webp'?(oasisSandstoneRamp+oasisRockLipBase):mapBg==='map-ch2-kuneer.webp'?burrowMouth:(mapBg==='map-04-tyto-pebble-bank.webp'&&storyFlags.worldConsequences?.pebbleBridgeLaid?pebbleFootlogSvg:''));
  const d=document.createElement('div');d.className='terrain-art';d.dataset.mapArt=mapBg;d.setAttribute('aria-hidden','true');
  d.innerHTML='<svg viewBox="'+(-pad)+' '+(-pad)+' '+(w+pad*2)+' '+(h+pad*2)+'" preserveAspectRatio="none">'+art+'</svg>';
  return d;
 }
 const jitter=(x,y,s)=>((x*197+y*313+s*421)*15401%251)/251;
 const one=(x,y)=>map[Math.max(0,Math.min(map.length-1,y))]?.[Math.max(0,Math.min(map[0].length-1,x))]??'#';
 const pattern=(id,file,W,H)=>'<pattern id="'+id+'" patternUnits="userSpaceOnUse" width="'+W+'" height="'+H+'"><image href="'+asset(file)+'" width="'+W+'" height="'+H+'" preserveAspectRatio="none"/></pattern>';
 const ledgeSrc=asset('terrain-ledge.webp');
 const seamlessLedge='<pattern id="ledge-tex" patternUnits="userSpaceOnUse" width="512" height="512">'+
  '<image href="'+ledgeSrc+'" width="256" height="256" preserveAspectRatio="none"/>'+
  '<g transform="translate(512 0) scale(-1 1)"><image href="'+ledgeSrc+'" width="256" height="256" preserveAspectRatio="none"/></g>'+
  '<g transform="translate(0 512) scale(1 -1)"><image href="'+ledgeSrc+'" width="256" height="256" preserveAspectRatio="none"/></g>'+
  '<g transform="translate(512 512) scale(-1 -1)"><image href="'+ledgeSrc+'" width="256" height="256" preserveAspectRatio="none"/></g>'+
  '</pattern>';
 const groundBase=desert?'#d69b5c':fire?'#5c4742':tree?'#a66f3f':forest?'#578c47':day?'#579156':'#6d687a';
 const pathBase=desert?'#ebb87a':fire?'#755a52':tree?'#c48852':forest?'#cfa26b':day?'#cfb47e':'#888296';
 const wallFill=desert?'#7d3c2b':fire?'#3d2119':tree?'#4d2e18':forest?'#25542b':day?'#2b5d3b':'#242c45';
 const wallHi=desert?'#c97553':fire?'#e67345':tree?'#73ab5e':forest?'#59a354':day?'#68b068':'#6e7b9e';
 const barkCol=desert?'#78482e':fire?'#4a281d':tree?'#593722':forest?'#593d28':day?'#594938':'#4f3d33';
 const isDrop=ch=>ch==='~'||ch==='G';
 const isWall=ch=>ch==='#';
 const isWalk=ch=>!isDrop(ch)&&!isWall(ch);
 const canyonPath=(m,x,y)=>!forest&&!desert&&!day&&!fire&&y===4;

 let art='<defs>'+
  seamlessLedge+
  pattern('rock-tex','terrain-rock.webp',256,256)+
  pattern('water-tex','terrain-water.webp',320,320)+
  '<radialGradient id="moon-pool" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="'+(fire?'#ff984f':day?'#e6f5ff':'#fff4bd')+'" stop-opacity=".62"/><stop offset="55%" stop-color="'+(fire?'#ff5a26':day?'#a8dcff':'#f7da8e')+'" stop-opacity=".30"/><stop offset="100%" stop-color="#fff2b8" stop-opacity="0"/></radialGradient>'+
  '</defs>';

 // Continuous outer-world terrain skirt (zero black bars around edges!)
 art+='<rect x="'+(-pad)+'" y="'+(-pad)+'" width="'+(w+pad*2)+'" height="'+(h+pad*2)+'" fill="'+wallFill+'"/>';
 if(!forest&&!day)art+='<rect x="'+(-pad)+'" y="'+(-pad)+'" width="'+(w+pad*2)+'" height="'+(h+pad*2)+'" fill="url(#rock-tex)" opacity=".28"/>';

 // Continuous sweeping walkable ground canvas across the interior + open edge trails
 art+='<rect x="0" y="0" width="'+w+'" height="'+h+'" fill="'+groundBase+'"/>';
 for(let y=0;y<map.length;y++){
  if(isWalk(one(0,y)))art+='<rect x="'+(-pad)+'" y="'+(y*64)+'" width="'+(pad+4)+'" height="64" fill="'+pathBase+'"/>';
  if(isWalk(one(map[0].length-1,y)))art+='<rect x="'+(w-4)+'" y="'+(y*64)+'" width="'+(pad+4)+'" height="64" fill="'+pathBase+'"/>';
 }
 if(!forest&&!day)art+='<rect x="0" y="0" width="'+w+'" height="'+h+'" fill="url(#ledge-tex)" opacity="'+(desert?.25:fire?.45:.52)+'"/>';

 // Winding natural footpaths, grass tufts & wildflowers across walkable terrain!
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const t=one(x,y),X=x*64,Y=y*64,v=jitter(x,y,1),j=jitter(x,y,3);
  if(isWalk(t)){
   // Soft winding path along main routes ('D' tiles or middle rows leading to E)
   if(t==='D'||t==='E'||(forest&&y===4)||(canyonPath(map,x,y))){
    art+='<ellipse cx="'+(X+32)+'" cy="'+(Y+32)+'" rx="34" ry="26" fill="'+pathBase+'" opacity=".75"/>';
   }else if(v>.35){
    art+='<ellipse cx="'+(X+30+j*14)+'" cy="'+(Y+32+v*14)+'" rx="'+(24+v*14)+'" ry="'+(16+j*10)+'" fill="'+(forest?'#4a7d3c':day?'#4a824a':desert?'#c4874b':'#5e5a6b')+'" opacity=".42"/>';
   }
   // Crisp Zelda / Lewis & Clark grass blades & tiny wildflowers
   if(forest||day){
    if(v>.25){
     const gx=X+14+j*34,gy=Y+18+v*30;
     art+='<path d="M'+gx+' '+gy+' l-2 -6 M'+(gx+4)+' '+gy+' l1 -7 M'+(gx+8)+' '+gy+' l3 -5" stroke="#31592b" stroke-width="1.8" stroke-linecap="round"/>';
    }
    if(j>.76){
     const fx=X+18+v*28,fy=Y+16+j*28;
     art+='<circle cx="'+fx+'" cy="'+fy+'" r="2.6" fill="'+(v>.88?'#ffdf6b':'#fff6d6')+'"/><circle cx="'+fx+'" cy="'+fy+'" r="1" fill="#e68a2e"/>';
    }
   }else if(desert&&v>.4){
    art+='<path d="M'+(X+10)+' '+(Y+26+j*18)+' q18 -5 36 0" stroke="#f0c389" stroke-opacity=".48" stroke-width="2" stroke-linecap="round" fill="none"/>';
   }else if(j>.64){
    art+='<circle cx="'+(X+16+v*32)+'" cy="'+(Y+20+j*26)+'" r="'+(2.2+v*2)+'" fill="#3a3647" opacity=".32"/>';
   }
   // Narrow bridge / root causeway when pinched on opposite sides
   const pinchH=!isWalk(one(x,y-1))&&!isWalk(one(x,y+1));
   const pinchV=!isWalk(one(x-1,y))&&!isWalk(one(x+1,y));
   if(pinchH){
    art+='<path d="M'+(X-4)+' '+(Y+10)+' Q'+(X+32)+' '+(Y+5)+' '+(X+68)+' '+(Y+10)+' V'+(Y+54)+' Q'+(X+32)+' '+(Y+59)+' '+(X-4)+' '+(Y+54)+' Z" fill="'+barkCol+'" stroke="#181b28" stroke-width="2"/>';
    art+='<path d="M'+(X+2)+' '+(Y+22)+' Q'+(X+32)+' '+(Y+18)+' '+(X+62)+' '+(Y+22)+' M'+(X+2)+' '+(Y+40)+' Q'+(X+32)+' '+(Y+44)+' '+(X+62)+' '+(Y+40)+'" stroke="#8f6d54" stroke-opacity=".65" stroke-width="2" fill="none"/>';
   }else if(pinchV){
    art+='<path d="M'+(X+10)+' '+(Y-4)+' Q'+(X+5)+' '+(Y+32)+' '+(X+10)+' '+(Y+68)+' H'+(X+54)+' Q'+(X+59)+' '+(Y+32)+' '+(X+54)+' '+(Y-4)+' Z" fill="'+barkCol+'" stroke="#181b28" stroke-width="2"/>';
    art+='<path d="M'+(X+22)+' '+(Y+2)+' Q'+(X+18)+' '+(Y+32)+' '+(X+22)+' '+(Y+62)+' M'+(X+40)+' '+(Y+2)+' Q'+(X+44)+' '+(Y+32)+' '+(X+40)+' '+(Y+62)+'" stroke="#8f6d54" stroke-opacity=".65" stroke-width="2" fill="none"/>';
   }
  }
 }

 // Continuous curved drop-offs & sparkling water (including bottom skirt)
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const t=one(x,y),X=x*64,Y=y*64,v=jitter(x,y,1);
  if(isDrop(t)){
   const water=t==='~';
   const hExt=y===map.length-1?pad+64:68;
   art+='<rect x="'+(X-2)+'" y="'+(Y-2)+'" width="68" height="'+hExt+'" fill="'+(water?(desert?'#228a94':day||forest?'#2e88b5':fire?'#1d4f5c':'#1a4d78'):(desert?'#4a241b':fire?'#26120e':forest?'#193b21':'#161c30'))+'"/>';
   if(water)art+='<path d="M'+(X+6)+' '+(Y+22+v*14)+' q22 -6 44 0" stroke="#bfefff" stroke-opacity=".58" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
  }
 }

 // Lush overlapping round tree canopies (forest/day/tree) or layered crags (canyon/desert)
 for(let y=-1;y<=map.length;y++)for(let x=-1;x<=map[0].length;x++){
  if(x>=0&&y>=0&&x<map[0].length&&y<map.length&&!isWall(one(x,y)))continue;
  if(y>=map.length&&isDrop(one(x,map.length-1)))continue;
  const X=x*64,Y=y*64,v=jitter(x+10,y+10,1),j=jitter(x+10,y+10,3);
  const openS=y+1<map.length&&isWalk(one(x,y+1));
  if(forest||day){
   // Overlapping rounded Zelda / Lewis & Clark tree canopies!
   art+='<ellipse cx="'+(X+32)+'" cy="'+(Y+54)+'" rx="30" ry="12" fill="#18331c" opacity=".45"/>';
   art+='<circle cx="'+(X+32+(v-.5)*6)+'" cy="'+(Y+30+(j-.5)*6)+'" r="31" fill="'+wallFill+'" stroke="#162b19" stroke-width="2.4"/>';
   art+='<circle cx="'+(X+30+(v-.5)*6)+'" cy="'+(Y+25+(j-.5)*6)+'" r="23" fill="'+wallHi+'" opacity=".82"/>';
   art+='<circle cx="'+(X+25+(v-.5)*4)+'" cy="'+(Y+19+(j-.5)*4)+'" r="12" fill="#92d479" opacity=".48"/>';
  }else{
   const openN=y-1>=0&&isWalk(one(x,y-1)),openW=x-1>=0&&isWalk(one(x-1,y)),openE=x+1<map[0].length&&isWalk(one(x+1,y));
   if(openS)art+='<ellipse cx="'+(X+32)+'" cy="'+(Y+66)+'" rx="38" ry="12" fill="#060914" opacity=".42"/>';
   const rx=openW||openE?22:0,ry=openN||openS?20:0;
   const padX=openW||openE?2:8,padY=openN||openS?2:8;
   art+='<rect x="'+(X-padX+(v-.5)*4)+'" y="'+(Y-padY+(j-.5)*4)+'" width="'+(64+padX*2)+'" height="'+(64+padY*2)+'" rx="'+Math.max(rx,ry,14)+'" fill="'+wallFill+'" stroke="'+(openS||openN||openW||openE?'#161926':'none')+'" stroke-width="2.4"/>';
   art+='<ellipse cx="'+(X+32+(j-.5)*10)+'" cy="'+(Y+24+(v-.5)*8)+'" rx="'+(24+v*8)+'" ry="'+(18+j*6)+'" fill="'+wallHi+'" opacity=".24"/>';
   if(openS)art+='<path d="M'+(X+6)+' '+(Y+52)+' Q'+(X+32)+' '+(Y+46+v*6)+' '+(X+58)+' '+(Y+52)+'" stroke="'+wallHi+'" stroke-opacity=".62" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
  }
 }

 // Curved cliff overhangs where walkable shelves drop into the ravine
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const t=one(x,y),X=x*64,Y=y*64,v=jitter(x,y,1),j=jitter(x,y,3);
  if(!isWalk(t))continue;
  if(isDrop(one(x,y+1))){
   art+='<path d="M'+(X-2)+' '+(Y+52)+' Q'+(X+32)+' '+(Y+48+j*4)+' '+(X+66)+' '+(Y+52)+' V'+(Y+66)+' H'+(X-2)+' Z" fill="#1b1e30" stroke="#111320" stroke-width="1.5"/>';
   art+='<path d="M'+(X-2)+' '+(Y+52)+' Q'+(X+32)+' '+(Y+48+j*4)+' '+(X+66)+' '+(Y+52)+'" stroke="'+(desert?'#dba476':fire?'#e07a5f':forest?'#89a870':day?'#a5cca8':'#c2a78f')+'" stroke-opacity=".68" stroke-width="2.4" fill="none"/>';
   if(v>.35)art+='<path d="M'+(X+20+j*24)+' '+(Y+54)+' Q'+(X+16+j*24)+' '+(Y+66)+' '+(X+22+j*24)+' '+(Y+74)+'" stroke="'+barkCol+'" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
  }
 }

 // Pass 2: Landmarks & special terrain (Soft Feathered Moonlight Pools, Varied Perches, Exit cleft)
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const t=one(x,y),X=x*64,Y=y*64,v=jitter(x,y,2),j=jitter(x,y,4);
  if(t==='M'){
   art+='<circle cx="'+(X+32)+'" cy="'+(Y+32)+'" r="44" fill="url(#moon-pool)"/>';
  }else if(t==='T'){
   const sc=(0.90+v*0.18).toFixed(2),ox=((j-.5)*6).toFixed(1);
   if(desert){
    // Desert saguaro cactus & sandstone perch (30% cover)
    art+='<g transform="translate('+(X+(+ox))+' '+Y+') scale('+sc+')">'+
     '<ellipse cx="32" cy="52" rx="22" ry="8" fill="#23120e" opacity=".45"/>'+
     '<path d="M12 50 L18 40 L46 40 L52 50 Z" fill="#854a36" stroke="#2c1714" stroke-width="1.8"/>'+
     '<rect x="27" y="13" width="10" height="33" rx="5" fill="#4f7443" stroke="#1e2d1d" stroke-width="2"/>'+
     '<path d="M27 32 H20 Q17 32 17 28 V21" stroke="#4f7443" stroke-width="6" stroke-linecap="round" fill="none"/>'+
     '<path d="M27 32 H20 Q17 32 17 28 V21" stroke="#1e2d1d" stroke-width="2" stroke-linecap="round" fill="none"/>'+
     '<path d="M37 29 H44 Q47 29 47 25 V19" stroke="#5f8850" stroke-width="6" stroke-linecap="round" fill="none"/>'+
     '<path d="M37 29 H44 Q47 29 47 25 V19" stroke="#1e2d1d" stroke-width="2" stroke-linecap="round" fill="none"/>'+
     '<path d="M30 16 V41" stroke="#7da868" stroke-width="2" stroke-linecap="round"/>'+
     '</g>';
   }else{
    // Organic cel-shaded perch & foliage cluster
    art+='<g transform="translate('+(X+(+ox))+' '+Y+') scale('+sc+')">'+
     '<ellipse cx="32" cy="50" rx="25" ry="9" fill="#0d1424" opacity=".5"/>'+
     '<path d="M7 48 L12 37 L24 34 L43 34 L55 39 L57 48 L42 52 L17 52 Z" fill="#59505c" stroke="#181f2e" stroke-width="1.8" stroke-linejoin="round"/>'+
     '<path d="M12 38 L24 35 L42 35 L52 39" stroke="#9e8b89" stroke-width="2" fill="none"/>'+
     '<path d="M12 40 C10 30 17 24 23 27 C24 19 35 16 40 23 C46 21 53 27 51 39 C44 43 20 43 12 40 Z" fill="#3a4f41" stroke="#172022" stroke-width="2" stroke-linejoin="round"/>'+
     '<path d="M16 34 C16 27 22 25 25 27 C27 21 35 20 39 25 C43 23 48 27 47 34 C38 32 25 32 16 34 Z" fill="#5d7856"/>'+
     '<path d="M26 24 C29 21 35 21 38 25" stroke="#91a874" stroke-width="2" stroke-linecap="round" fill="none"/>'+
     '</g>';
   }
  }else if(t==='E'){
   // Glowing fissure doorway
   art+='<g transform="translate('+X+' '+Y+')">'+
    '<path d="M9 58 V24 L19 10 L32 4 L45 10 L55 24 V58 Z" fill="#0f1524" stroke="#f0be6a" stroke-width="2.5"/>'+
    '<path d="M18 57 L32 14 L46 57 Z" fill="#ffcf70" opacity=".42"/>'+
    '</g>';
  }
 }
 const d=document.createElement('div');d.className='terrain-art';d.setAttribute('aria-hidden','true');
 d.innerHTML='<svg viewBox="'+(-pad)+' '+(-pad)+' '+(w+pad*2)+' '+(h+pad*2)+'" preserveAspectRatio="none">'+art+'</svg>';
 return d;
}

function exploreRouteName(ex,x,y,symbol){
 const target=ex.exits?.[x+','+y];
 if(ex===chapter&&target?.target==='campBetweenChapters'&&!storyFlags.escapeComplete)return 'Canyon escape';
 if(ex===chapter&&target?.target==='prologue'&&!storyFlags.escapeComplete)return 'Sealed western crevasse';
 if(ex===WORLD_ZONES.tytoHigh&&target?.target==='treeCanopy'&&(!storyFlags.flightUnlocked||!storyFlags.greatTreeReached))return 'High thermal · not yet open';
 if(ex===campBetweenChapters&&target?.target==='kuneerDunes')return 'Sandstone ramp to High Dunes';
 if(ex===chapters[2]&&target?.target==='treeCanopy')return 'North wooden stairs to Flight Deck';
 if(ex===chapters[2]&&target?.target==='treeRoots')return 'South wooden stairs to Forge Roots';
 if(ex===chapters[1]&&target?.target==='chapter3')return storyFlags.kuneerAmbushResolved?'Toward Hoolemere':'Scout the eastern ridge';
 if(ex===WORLD_ZONES.kuneerDunes&&target?.target==='treeRoots'&&!storyFlags.greatTreeReached)return 'Crossing to the Great Tree · not yet open';
 if(target)return ({prologue:'Home Hollow',familyNest:'Family hollow',tytoBough:'Home Bough',tytoWest:'Brook Clearing',tytoPebble:'Pebble Bank',tytoHigh:'High Fir Boughs',stAggieWatch:'Upper Watchtower',stAggiePits:'Pellet Pits',chapter:'Escape Ledges',campBetweenChapters:'Star-Mirror Oasis',chapter2:'Kuneer Burrows',kuneerDunes:'High Dunes',chapter3:'Council Hollow',treeRoots:'Forge Roots',treeCanopy:'Flight Deck',chapter4:'Puffin Coast'})[target.target]||target.label;
 if(symbol==='E'&&ex===prologue)return storyFlags.fallResolved?'Outer ledges':'Kludd’s lookout';
 // Authored east-side battle triggers without an explicit destination table.
 if(symbol==='E')return ex===chapter?'Canyon passage':'Onward passage';
 return '';
}
function renderOutdoorSeamChunks(isExploreMap,bw,bh){
 const world=$('map-world');
 if(!world)return;
 for(const old of world.querySelectorAll?.('.seam-chunk')||[])old.remove();
 if(!isExploreMap||!OUTDOOR_SEAMS)return;
 const zk=zoneKeyOf();
 const seen=new Set();
 for(const seam of Object.values(OUTDOOR_SEAMS)){
  if(!seam?.continuous||seam.from!==zk)continue;
  const nbr=WORLD_ZONES?.[seam.to];
  if(!nbr?.exploreBg)continue;
  const key=seam.to+':'+seam.offsetX+':'+seam.offsetY;
  if(seen.has(key))continue;
  seen.add(key);
  const nw=nbr.exploration?.[0]?.length||bw;
  const nh=nbr.exploration?.length||bh;
  const chunk=document.createElement('div');
  chunk.className='seam-chunk';
  chunk.dataset.seamTo=seam.to;
  chunk.dataset.seamEdge=seam.edge||'';
  chunk.setAttribute('aria-hidden','true');
  chunk.style.left=(seam.offsetX*nw*64)+'px';
  chunk.style.top=(seam.offsetY*nh*64)+'px';
  chunk.style.width=(nw*64)+'px';
  chunk.style.height=(nh*64)+'px';
  chunk.innerHTML='<img alt="" src="'+asset(nbr.exploreBg)+'">';
  world.insertBefore?.(chunk,$('board'));
 }
}
function continuousSeamAt(zk,x,y){
 if(!OUTDOOR_SEAMS)return null;
 for(const seam of Object.values(OUTDOOR_SEAMS)){
  if(!seam?.continuous||seam.from!==zk)continue;
  const idx=(seam.fromTiles||[]).findIndex(([fx,fy])=>fx===x&&fy===y);
  if(idx>=0){
   const dest=seam.toTiles?.[idx]||seam.toTiles?.[0]||[1,4];
   return {seam,target:seam.to,spawn:dest,dir:seam.offsetX<0?-1:seam.offsetX>0?1:1};
  }
 }
 return null;
}
let activeAmbientLayer=null;
function clearAmbientParticles(){
 if(activeAmbientLayer){activeAmbientLayer.remove?.();activeAmbientLayer=null;}
 const world=$('map-world');
 if(world){
  for(const old of world.querySelectorAll?.('.ambient-particles-layer')||[])old.remove?.();
 }
}
function mountAmbientParticles(zk){
 clearAmbientParticles();
 const world=$('map-world');
 if(!world||reduced.matches)return;
 const ex=WORLD_ZONES?.[zk]||activeExplore();
 const grid=ex?.exploration||[];
 const gh=grid.length||8,gw=grid[0]?.length||15;
 const bw=(activeStrip&&activeChunk)?activeStrip.width:gw;
 const bh=(activeStrip&&activeChunk)?activeStrip.height:gh;
 const ox=(activeStrip&&activeChunk)?activeChunk.ox:0;
 const oy=(activeStrip&&activeChunk)?activeChunk.oy:0;
 let seed=2166136261;
 for(let i=0;i<(zk||'').length;i++)seed=Math.imul(seed^zk.charCodeAt(i),16777619);
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return ((seed>>>0)%10000)/10000;};
 const toLeft=lx=>(((ox+lx)*100)/bw).toFixed(2)+'%';
 const toTop=ly=>(((oy+ly)*100)/bh).toFixed(2)+'%';
 const waterTiles=[],moonTiles=[];
 for(let y=0;y<gh;y++){
  const row=grid[y]||'';
  for(let x=0;x<gw;x++){
   if(row[x]==='~')waterTiles.push([x,y]);
   else if(row[x]==='M')moonTiles.push([x,y]);
  }
 }
 const layer=document.createElement('div');
 layer.className='ambient-particles-layer';
 layer.dataset.zone=zk||'';
 layer.setAttribute('aria-hidden','true');
 const addMote=(cls,lx,ly,dur,delay)=>{
  const m=document.createElement('div');
  m.className='ambient-mote '+cls;
  m.style.left=toLeft(lx);
  m.style.top=toTop(ly);
  m.style.setProperty?.('--dur',dur.toFixed(2)+'s');
  m.style.setProperty?.('--delay',delay.toFixed(2)+'s');
  layer.append(m);
 };
 const isTyto=zk==='prologue'||zk==='tytoBough'||zk==='tytoWest'||zk==='tytoHigh'||zk==='tytoPebble'||zk==='tytoFloor'||zk==='familyNest';
 const isAggie=zk==='chapter'||zk==='stAggieWatch'||zk==='stAggiePits'||zk==='stAggieApproach'||zk==='stAggieHighLookout'||zk==='stAggieLowWorks';
 const isDune=zk==='chapter2'||zk==='kuneerDunes'||zk==='campBetweenChapters';
 const isTree=zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy'||zk==='chapter4';
 if(isTyto){
  for(let i=0;i<14;i++){
   addMote('mote-tyto-spore',0.8+rand()*(gw-1.6),1.1+rand()*(gh-1.9),5.5+rand()*3.8,rand()*4.8);
  }
  if(waterTiles.length){
   const cnt=Math.min(6,waterTiles.length);
   for(let i=0;i<cnt;i++){
    const [wx,wy]=waterTiles[Math.floor(rand()*waterTiles.length)];
    addMote('mote-canal-glint',wx+0.2+rand()*0.6,wy+0.25+rand()*0.5,3.2+rand()*2.2,rand()*3.0);
   }
  }
 }else if(isAggie){
  for(let i=0;i<12;i++){
   if(moonTiles.length&&i<7){
    const [mx,my]=moonTiles[i%moonTiles.length];
    addMote('mote-aggie-dust',mx+0.15+rand()*0.7,my+0.15+rand()*0.7,6.0+rand()*4.0,rand()*5.0);
   }else{
    addMote('mote-aggie-dust',0.8+rand()*(gw-2.0),0.9+rand()*(gh-1.8),6.2+rand()*4.2,rand()*5.2);
   }
  }
 }else if(isDune){
  for(let i=0;i<14;i++){
   addMote('mote-dune-sand',0.4+rand()*(gw-2.2),1.0+rand()*(gh-1.8),4.0+rand()*3.2,rand()*4.0);
  }
  if(zk==='campBetweenChapters'){
   for(let i=0;i<5;i++){
    addMote('mote-forge-ember',6.6+rand()*0.8,5.6+rand()*0.7,4.0+rand()*2.4,rand()*3.5);
   }
   for(let i=0;i<Math.min(6,waterTiles.length);i++){
    const [wx,wy]=waterTiles[i%waterTiles.length];
    addMote('mote-canal-glint',wx+0.2+rand()*0.6,wy+0.25+rand()*0.5,3.1+rand()*2.0,rand()*2.8);
   }
  }
 }else if(isTree){
  if(zk==='chapter3'){
   for(let i=0;i<8;i++){
    addMote('mote-forge-ember',1.2+rand()*2.2,4.8+rand()*1.8,4.2+rand()*2.8,rand()*4.2);
   }
   for(let i=0;i<4;i++){
    addMote('mote-forge-ember',7.5+rand()*1.0,3.7+rand()*0.9,4.4+rand()*2.6,rand()*3.8);
   }
   const wCnt=waterTiles.length?Math.min(8,waterTiles.length):6;
   for(let i=0;i<wCnt;i++){
    const [wx,wy]=waterTiles.length?waterTiles[Math.floor(rand()*waterTiles.length)]:[3+i*1.8,8.2];
    addMote('mote-canal-glint',wx+0.2+rand()*0.6,wy+0.25+rand()*0.5,3.0+rand()*2.4,rand()*3.0);
   }
  }else if(zk==='treeRoots'){
   for(let i=0;i<14;i++){
    addMote('mote-forge-ember',1.5+rand()*(gw-3.0),2.0+rand()*(gh-2.6),4.0+rand()*3.0,rand()*4.5);
   }
  }else if(zk==='treeCanopy'){
   for(let i=0;i<12;i++){
    addMote('mote-tyto-spore',1.0+rand()*(gw-2.0),1.0+rand()*(gh-2.0),5.2+rand()*3.5,rand()*4.5);
   }
  }else{
   for(let i=0;i<12;i++){
    addMote('mote-forge-ember',2.0+rand()*(gw-3.0),1.5+rand()*(gh-2.5),4.2+rand()*3.0,rand()*4.2);
   }
   for(let i=0;i<Math.min(6,waterTiles.length);i++){
    const [wx,wy]=waterTiles[Math.floor(rand()*waterTiles.length)];
    addMote('mote-canal-glint',wx+0.2+rand()*0.6,wy+0.25+rand()*0.5,3.0+rand()*2.4,rand()*3.0);
   }
  }
 }else{
  const th=ex?.theme||'canyon';
  const moteCls=(th==='forest'||th==='tree')?'mote-tyto-spore':th==='desert'?'mote-dune-sand':th==='fire'?'mote-forge-ember':'mote-aggie-dust';
  for(let i=0;i<12;i++){
   addMote(moteCls,0.8+rand()*(gw-2.0),1.0+rand()*(gh-2.0),5.0+rand()*3.5,rand()*4.5);
  }
  if(waterTiles.length){
   for(let i=0;i<Math.min(6,waterTiles.length);i++){
    const [wx,wy]=waterTiles[Math.floor(rand()*waterTiles.length)];
    addMote('mote-canal-glint',wx+0.2+rand()*0.6,wy+0.25+rand()*0.5,3.0+rand()*2.4,rand()*3.0);
   }
  }
 }
 world.append(layer);
 activeAmbientLayer=layer;
}
globalThis.mountAmbientParticles=mountAmbientParticles;
globalThis.getActiveAmbientParticles=()=>activeAmbientLayer?.children||[];
function mountExploreBoard(ex,zk){
 const stInfo=stripForZone(zk);
 if(stInfo){
  paintContinuousStrip(stInfo.strip,zk);
 }else{
  paintMap(ex.exploration,ex.exploreBg);
 }
 mountAmbientParticles(zk);
}
function setBoardAriaLabel(label){
 const b=$('board');
 if(b&&label)b.setAttribute('aria-label',label);
}
function paintContinuousStrip(strip,focusKey){
 applyTheme();
 const info=strip.chunks.find(c=>c.key===focusKey)||strip.chunks[0];
 activeStrip=strip;activeChunk=info;stripBuildCount++;
 const focusZone=WORLD_ZONES?.[info.key]||activeExplore();
 currentMap=focusZone.exploration;
 const bw=strip.width,bh=strip.height;
 $('screen').style.setProperty('--board-w',bw);
 $('screen').style.setProperty('--board-h',bh);
 $('board').dataset.boardMode='explore';
 setBoardAriaLabel((focusZone.exploreLocation||'Exploration map')+' · Explore map');
 const frag=document.createDocumentFragment();tiles=[];
 const th=activeTheme();
 const skirtFill=th==='desert'?'#7d3c2b':th==='fire'?'#3d2119':th==='tree'?'#4d2e18':th==='forest'?'#25542b':th==='daylight'?'#2b5d3b':'#242c45';
 const skirtDiv=document.createElement('div');
 skirtDiv.className='terrain-art strip-skirt';skirtDiv.setAttribute('aria-hidden','true');
 skirtDiv.style.zIndex='-2';
 const swPx=bw*64,shPx=bh*64,pad=320;
 skirtDiv.innerHTML='<svg viewBox="'+(-pad)+' '+(-pad)+' '+(swPx+pad*2)+' '+(shPx+pad*2)+'" preserveAspectRatio="none"><rect x="'+(-pad)+'" y="'+(-pad)+'" width="'+(swPx+pad*2)+'" height="'+(shPx+pad*2)+'" fill="'+skirtFill+'"/></svg>';
 const world=$('map-world');
 if(world){
  for(const old of world.querySelectorAll?.('.seam-chunk')||[])old.remove();
  for(const old of world.querySelectorAll?.('.strip-chunk-art')||[])old.remove();
  for(const old of world.querySelectorAll?.('.strip-skirt')||[])old.remove();
  world.insertBefore?.(skirtDiv,$('board'));
 }else{
  frag.append(skirtDiv);
 }
 for(const ch of strip.chunks){
  const z=WORLD_ZONES?.[ch.key];if(!z?.exploreBg)continue;
  const cwPx=ch.w*64,chPx=ch.h*64;
  const overlaySvg=z.exploreBg==='map-camp-oasis.webp'?(oasisSandstoneRamp+oasisRockLipBase):z.exploreBg==='map-ch2-kuneer.webp'?burrowMouth:'';
  const bg=document.createElement('div');
  bg.className='strip-chunk-art'+(ch.key!==info.key?' seam-chunk':'');
  bg.dataset.chunkKey=ch.key;
  if(ch.key!==info.key)bg.dataset.seamTo=ch.key;
  bg.style.left=(ch.ox*100/bw)+'%';
  bg.style.top=(ch.oy*100/bh)+'%';
  bg.style.width=(ch.w*100/bw)+'%';
  bg.style.height=(ch.h*100/bh)+'%';
  bg.innerHTML='<svg viewBox="0 0 '+cwPx+' '+chPx+'" preserveAspectRatio="none" style="width:100%;height:100%;display:block"><image href="'+asset(z.exploreBg)+'" x="0" y="0" width="'+cwPx+'" height="'+chPx+'" preserveAspectRatio="none"/>'+overlaySvg+'</svg>';
  if(world)world.insertBefore?.(bg,$('board'));
  else frag.append(bg);
 }
 for(const ch of strip.chunks){
  const z=WORLD_ZONES?.[ch.key];if(!z?.exploration)continue;
  const silentCues=new Set(z.silentEdgeCues||[]);
  const isAct=ch.key===info.key;
  for(let ly=0;ly<ch.h;ly++)for(let lx=0;lx<ch.w;lx++){
   const c=z.exploration[ly]?.[lx]??'#';
   const wx=ch.ox+lx,wy=ch.oy+ly;
   const b=document.createElement('button');
   b.type='button';
   b.className='tile '+({'#':'rock','~':'water',G:'ground',M:'moon',E:'exit',T:'perch',D:'sand'}[c]||'shadow');
   b.style.gridColumn=String(wx+1);
   b.style.gridRow=String(wy+1);
   b.dataset.zone=ch.key;b.dataset.wx=String(wx);b.dataset.wy=String(wy);
   b.dataset.lx=String(lx);b.dataset.ly=String(ly);b.dataset.tile=c;
   if(isAct){b.dataset.x=String(lx);b.dataset.y=String(ly);}
   if(c==='E'||c==='W'||c==='^'||c==='v'||c==='s'){
    if(c==='E')b.dataset.exit='east';
    else if(c==='W')b.dataset.exit='west';
    else if(c==='^')b.dataset.exit='climb';
    else if(c==='v'||c==='s')b.dataset.exit='down';
   }else if(z.exits?.[lx+','+ly]){
    const ed=z.exits[lx+','+ly];
    b.dataset.exit=ed.stair?'down':ed.ramp?'climb':lx>=ch.w-2?'east':lx<=1?'west':ly<=1?'climb':'down';
   }
   const exitEntry=z.exits?.[lx+','+ly];
   const silentExit=Boolean(exitEntry?.silentCue||silentCues.has(lx+','+ly)||(z===WORLD_ZONES.familyNest&&lx===9&&ly===3));
   const route=b.dataset.exit&&!silentExit?exploreRouteName(z,lx,ly,c):'';
   if(route){
    b.dataset.route=route;b.dataset.hint=route;b.title=route;
    const dirMap={E:'›',W:'‹','^':'⌃',v:'⌄',s:'⌄'};
    b.dataset.direction=dirMap[c]||({east:'›',west:'‹',climb:'⌃',down:'⌄'})[b.dataset.exit]||'›';
   }
   b.setAttribute('aria-label',(route?'Passage: '+route:tileInfo(c)[0])+' '+(lx+1)+', '+(ly+1));
   b.addEventListener('click',()=>{if(mode==='explore'&&document.activeElement===b)b.blur();onTileClick(+b.dataset.wx-(activeChunk?.ox||0),+b.dataset.wy-(activeChunk?.oy||0));});
   b.addEventListener('pointermove',()=>onTileHover(+b.dataset.wx-(activeChunk?.ox||0),+b.dataset.wy-(activeChunk?.oy||0)));
   b.addEventListener('focus',()=>{if(mode==='explore'&&activeStrip){updateLandWindow(c);if(b.dataset.hint)$('land-name').textContent=b.dataset.hint;}});
   b.disabled=!traversable(c);b.tabIndex=(isAct&&!b.disabled)?0:-1;
   b.classList.toggle('is-other-chunk',!isAct);
   tiles.push(b);frag.append(b);
  }
 }
 for(const ch of strip.chunks){
  const veil=document.createElement('div');
  veil.className='chunk-veil';
  veil.dataset.veilZone=ch.key;
  veil.setAttribute('aria-hidden','true');
  veil.style.left=(ch.ox*100/bw)+'%';
  veil.style.top=(ch.oy*100/bh)+'%';
  veil.style.width=(ch.w*100/bw)+'%';
  veil.style.height=(ch.h*100/bh)+'%';
  frag.append(veil);
 }
 $('board').replaceChildren(frag);
 syncNestProps();
}
function paintMap(map,mapBg=null){
 activeStrip=null;activeChunk=null;gfWorld=null;
 const world=$('map-world');
 if(world){
  for(const old of world.querySelectorAll?.('.strip-chunk-art')||[])old.remove();
  for(const old of world.querySelectorAll?.('.strip-skirt')||[])old.remove();
 }
 applyTheme();
 currentMap=map;
 const bw=map[0].length,bh=map.length;
 $('screen').style.setProperty('--board-w',bw);
 $('screen').style.setProperty('--board-h',bh);
 const ex=activeExplore(),isExploreMap=map===ex.exploration;
 $('board').dataset.boardMode=isExploreMap?'explore':'battle';
 if(isExploreMap){
  setBoardAriaLabel((ex.exploreLocation||'Exploration map')+' · Explore map');
 }else{
  clearAmbientParticles();
  const bsTitle=ARC_BATTLES?.[activeCustomBattleId]?.title||activeChapter()?.title||'Tactical battle';
  setBoardAriaLabel(bsTitle+' · Tactical map');
 }
 const silentCues=new Set(ex.silentEdgeCues||[]);
 const frag=document.createDocumentFragment();tiles=[];
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){
  const c=map[y][x],b=document.createElement('button');
  b.type='button';
  b.className='tile '+({'#':'rock','~':'water',G:'ground',M:'moon',E:'exit',T:'perch',D:'sand',U:'thermal','<':'wind-w','>':'wind-e'}[c]||'shadow');
  b.dataset.x=x;b.dataset.y=y;b.dataset.tile=c;
  if(c==='U'&&hasAsset('overlay-thermal-updraft.webp')){
   const ov=document.createElement('img');
   ov.className='tile-overlay tile-overlay-thermal';
   ov.src=asset('overlay-thermal-updraft.webp');ov.alt='';ov.setAttribute('aria-hidden','true');
   b.append(ov);
  }else if((c==='>'||c==='<')&&hasAsset('overlay-crosswind.webp')){
   const ov=document.createElement('img');
   ov.className='tile-overlay tile-overlay-wind'+(c==='<'?' is-west':'');
   ov.src=asset('overlay-crosswind.webp');ov.alt='';ov.setAttribute('aria-hidden','true');
   b.append(ov);
  }
  const ta=isExploreMap&&ex===WORLD_ZONES.tytoBough?ex.tileAnchors?.[x+','+y]:null;
  if(ta&&traversable(c)){
   b.style.transform='translate('+((ta[0]-x)*100).toFixed(1)+'%,'+((ta[1]-y)*100).toFixed(1)+'%)';
  }
  if(c==='E'||c==='W'||c==='^'||c==='v'||c==='s'){
   if(c==='E')b.dataset.exit='east';
   else if(c==='W')b.dataset.exit='west';
   else if(c==='^')b.dataset.exit='climb';
   else if(c==='v'||c==='s')b.dataset.exit='down';
  }else if(isExploreMap&&ex.exits?.[x+','+y]){
   const ed=ex.exits[x+','+y];
   b.dataset.exit=ed.stair?'down':ed.ramp?'climb':x>=bw-2?'east':x<=1?'west':y<=1?'climb':'down';
  }
  const exitEntry=isExploreMap?ex.exits?.[x+','+y]:null;
  const silentExit=Boolean(exitEntry?.silentCue||silentCues.has(x+','+y)||(ex===WORLD_ZONES.familyNest&&x===9&&y===3));
  const route=isExploreMap&&b.dataset.exit&&!silentExit?exploreRouteName(ex,x,y,c):'';
  if(route){
   b.dataset.route=route;b.dataset.hint=route;b.title=route;
   const dirMap={E:'›',W:'‹','^':'⌃',v:'⌄',s:'⌄'};
   b.dataset.direction=dirMap[c]||({east:'›',west:'‹',climb:'⌃',down:'⌄'})[b.dataset.exit]||'›';
  }
  b.setAttribute('aria-label',(route?'Passage: '+route:tileInfo(c)[0])+' '+(x+1)+', '+(y+1));
  b.addEventListener('click',()=>{if(mode==='explore'&&document.activeElement===b)b.blur();onTileClick(x,y);});
  b.addEventListener('pointermove',()=>onTileHover(x,y));
  b.addEventListener('focus',()=>{if(mode==='explore'&&currentMap===map){updateLandWindow(c);if(b.dataset.hint)$('land-name').textContent=b.dataset.hint;}});
  b.disabled=!traversable(c);b.tabIndex=b.disabled?-1:0;
  tiles.push(b);frag.append(b);
 }
 frag.append(paintTerrain(map,mapBg));
 $('board').replaceChildren(frag);
 renderOutdoorSeamChunks(isExploreMap,bw,bh);
 syncNestProps();
 clearStaleTileIndicators();
}

/* ---------- ACTORS ON MAP (UNIVERSAL 4-WAY FACING: UP / DOWN / LEFT / RIGHT) ---------- */
function stepHeading(dx,dy,fallback='right'){
 if(dy<0&&Math.abs(dy)>=Math.abs(dx))return 'up';
 if(dy>0&&Math.abs(dy)>=Math.abs(dx))return 'down';
 if(dx<0)return 'left';
 if(dx>0)return 'right';
 return fallback;
}
function headingToDir(h,fallback=1){
 if(h==='left')return -1;
 if(h==='right')return 1;
 return fallback;
}
function dirPoseFor(id,heading,kind='idle',stepIdx=0){
 if(id==='ezylryb'&&mode==='battle'&&isEzylrybRescueBattle(state)){
  return ezylrybRescuePoseFor(unit(state,'ezylryb'),kind,stepIdx);
 }
 const c=castOf(id),p=c.poses||{};
 let chosen=null;
 if(heading==='up'&&p.up){
  if(kind==='walk'&&Array.isArray(p.up.walk)&&p.up.walk.length)chosen=p.up.walk[stepIdx%p.up.walk.length];
  else if(p.up.idle)chosen=p.up.idle;
 }else if(heading==='down'&&p.down){
  if(kind==='walk'&&Array.isArray(p.down.walk)&&p.down.walk.length)chosen=p.down.walk[stepIdx%p.down.walk.length];
  else if(p.down.idle)chosen=p.down.idle;
 }
 if(!chosen&&kind==='walk'&&Array.isArray(p.walk)&&p.walk.length)chosen=p.walk[stepIdx%p.walk.length];
 if(!chosen)chosen=p.idle||c.token||c.sprite;
 return pickAsset(chosen,c.token||c.sprite);
}
const isAxialSprite=name=>typeof name==='string'&&(name.includes('-up-')||name.includes('-down-')||treeMotionPoses.has(name));
function clearActorNodes(){
 for(const [id,n] of Object.entries(nodes)){n.remove();delete nodes[id];}
 actorHeading.clear();
}
function syncFallenDecoys(){
 for(const [k,el] of Object.entries(nodes)){
  if(k.startsWith('fallen-')){el.remove();delete nodes[k];}
 }
 if(mode!=='battle'||!state?.fallenDecoys?.length)return;
 for(const d of state.fallenDecoys){
  const key='fallen-'+d.id;
  const el=document.createElement('div');
  el.className='actor is-fallen-decoy';el.dataset.id=key;el.dataset.x=d.x;el.dataset.y=d.y;
  el.style.setProperty('--x',d.x);el.style.setProperty('--y',d.y);
  el.style.zIndex=String(Math.round((d.y+1)*10)+1);
  el.innerHTML='<span class="ring"></span><img alt="" src="'+asset(d.sprite||'battle-grimble-fall.webp')+'">';
  $('actors')?.append(el);
  nodes[key]=el;
 }
}
function syncArcBattleEntities(snap=state){
 for(const [k,el] of Object.entries(nodes)){
  if(k.startsWith('fleck_')||k.startsWith('obj_')){el.remove();delete nodes[k];}
 }
 if(mode!=='battle'||!snap)return;
 if(snap.fleckSources?.length){
  for(const src of snap.fleckSources){
   const key='fleck_'+src.id;
   const el=document.createElement('div');
   el.className='actor is-prop is-fleck-source'+(src.active?'':' is-disabled');
   el.dataset.id=src.id;el.dataset.x=src.x;el.dataset.y=src.y;
   el.style.setProperty('--x',src.x);el.style.setProperty('--y',src.y);
   el.style.zIndex=String(Math.round((src.y+1)*10)+1);
   el.title=(src.name||'Fleck Brazier')+(src.active?' (Active: -20% HIT / -2 DEF within 2 tiles)':' (Extinguished)');
   el.innerHTML='<span class="ring"></span>'+brazierSvg(src.active);
   $('actors')?.append(el);
   nodes[key]=el;
  }
 }
 if(snap.objectives?.length){
  for(const obj of snap.objectives){
   const key='obj_'+obj.id;
   const el=document.createElement('div');
   el.className='actor is-prop is-lantern-objective'+(obj.lit?' is-lit':' is-guttered');
   el.dataset.id=obj.id;el.dataset.objId=obj.id;el.dataset.lit=String(Boolean(obj.lit));
   el.dataset.x=obj.x;el.dataset.y=obj.y;
   el.style.setProperty('--x',obj.x);el.style.setProperty('--y',obj.y);
   el.style.zIndex=String(Math.round((obj.y+1)*10)+1);
   const lbl=(obj.name||'Lantern-Hollow').replace(/^./,c=>c.toUpperCase());
   el.title=lbl+(obj.lit?` (Lit · ${obj.hp}/${obj.maxHp} HP)`:' (Guttered · Soren can Relight from adjacent tile)');
   el.innerHTML='<span class="ring"></span>'+lanternSvg(Boolean(obj.lit),obj.hp,obj.maxHp);
   $('actors')?.append(el);
   nodes[key]=el;
  }
 }
 if(snap.fireTiles?.length){
  for(const [fx,fy] of snap.fireTiles){
   const key='fire_'+fx+'_'+fy;
   if(nodes[key])nodes[key].remove();
   const el=document.createElement('div');
   el.className='actor is-prop is-fire-tile';
   el.dataset.fireTile=`${fx},${fy}`;
   el.dataset.x=fx;el.dataset.y=fy;
   el.style.setProperty('--x',fx);el.style.setProperty('--y',fy);
   el.style.zIndex=String(Math.round((fy+1)*10)+1);
   el.title='Wildfire (Impassable)';
   el.innerHTML='<svg class="fire-tile-svg" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="54" rx="22" ry="7" fill="rgba(255,100,24,.45)"/><path class="flame-outer" d="M32 6 C44 20 52 30 48 44 C45 52 39 56 32 56 C25 56 19 52 16 44 C12 30 20 20 32 6 Z" fill="#ff5a1f"/><path class="flame-mid" d="M32 16 C40 26 44 34 41 44 C39 50 35 53 32 53 C29 53 25 50 23 44 C20 34 24 26 32 16 Z" fill="#ff9e2c"/><path class="flame-core" d="M32 28 C36 34 38 40 36 46 C35 49 33 51 32 51 C31 51 29 49 28 46 C26 40 28 34 32 28 Z" fill="#fff2a6"/></svg>';
   $('actors')?.append(el);
   nodes[key]=el;
  }
 }
 for(const u of (snap.units||[])){
  if(nodes[u.id]){
   nodes[u.id].classList.toggle('is-captive',Boolean(u.captive&&alive(u)));
   nodes[u.id].classList.toggle('is-shadow-enemy',Boolean(snap.customBattleId==='questEglantineNightmare'&&u.side==='enemy'));
  }
 }
 $('map-world')?.classList.toggle('is-night-filter',Boolean(mode==='battle'&&ARC_BATTLES?.[snap.customBattleId]?.nightFilter));
}
const wornAccessoryOf=id=>mode==='battle'&&state?(unit(state,id)?.accessory||null):(storyFlags.equippedAccessories?.[id]||null);
function poseKeyFromImg(imgName=''){
 if(!imgName)return 'side';
 if(imgName.includes('battle-gylfie-echo'))return 'battleEcho';
 if(imgName.includes('battle-soren-gust'))return 'battleGust';
 if(imgName.includes('scuffle-shoulder'))return 'scuffleShoulder';
 if(imgName.includes('scuffle-peck'))return 'scufflePeck';
 if(imgName.includes('scuffle-shove'))return 'scuffleShove';
 if(imgName.includes('-attack')||imgName.includes('-skill'))return 'battleAttack';
 if(imgName.includes('-flare'))return 'battleFlare';
 if(imgName.includes('-ready')||imgName.includes('-windup')||imgName.includes('-recover')||imgName.includes('-hurt')||imgName.includes('-victory')||(imgName.startsWith('battle-')&&imgName.includes('-launch')))return 'battleReady';
 if(imgName.includes('idle-neutral'))return 'idleNeutral';
 if(imgName.includes('idle-blink'))return 'idleBlink';
 if(imgName.includes('idle-listen'))return 'idleListen';
 if(imgName.includes('idle-tilt'))return 'idleTilt';
 if(imgName.includes('idle-stretch'))return 'idleStretch';
 if(imgName.includes('idle-preen'))return 'idlePreen';
 if(imgName.includes('perch-neutral'))return 'perchNeutral';
 if(imgName.includes('perch-brace'))return 'perchBrace';
 if(imgName.includes('perch-regrip'))return 'perchRegrip';
 if(imgName.includes('perch-settle'))return 'perchSettle';
 if(imgName.includes('bank-glide'))return 'bankGlide';
 if(imgName.includes('bank-bank'))return 'bankBank';
 if(imgName.includes('bank-brake'))return 'bankBrake';
 if(imgName.includes('bank-settle'))return 'bankSettle';
 if(imgName.includes('-up-walk1'))return 'upWalk1';
 if(imgName.includes('-up-walk2'))return 'upWalk2';
 if(imgName.includes('-up-')||imgName.includes('rear-'))return 'up';
 if(imgName.includes('-down-walk1'))return 'downWalk1';
 if(imgName.includes('-down-walk2'))return 'downWalk2';
 if(imgName.includes('-down-')||imgName.includes('front-'))return 'down';
 if(imgName.includes('walk1'))return 'walk1';
 if(imgName.includes('walk2'))return 'walk2';
 if(imgName.includes('launch'))return 'launch';
 if(imgName.includes('flap1'))return 'flap1';
 if(imgName.includes('flap2'))return 'flap2';
 if(imgName.includes('land')||imgName.includes('settle'))return 'land';
 if(imgName.includes('preen')||imgName.includes('stretch'))return 'preen';
 return 'side';
}
const GEAR_ANCHOR_ALIAS={
 idleNeutral:'side',idleBlink:'side',idleTilt:'side',idleStretch:'preen',idlePreen:'preen',
 perchNeutral:'land',perchSettle:'land',
 bankGlide:'flap1',bankBank:'flap2',bankBrake:'land',bankSettle:'land',
 upWalk1:'up',upWalk2:'up',downWalk1:'down',downWalk2:'down',
 battleEcho:'battleReady',battleGust:'battleAttack'
};
const OWL_GEAR_SCALE={soren:1,gylfie:0.96,twilight:1.12,digger:1.02,otulissa:1.0,primrose:0.90,eglantine:0.92};
function defaultGearLayerForPose(pk){
 if(pk==='up'||pk==='upWalk1'||pk==='upWalk2')return {layer:'grip-claws-rear.webp',w:11.6,h:11.2,rot:0};
 if(pk==='down'||pk==='downWalk1'||pk==='downWalk2'||pk==='battleFlare'||pk==='perchBrace')return {layer:'grip-claws-front.webp',w:11.6,h:12.6,rot:0};
 if(pk==='battleAttack'||pk==='flap1'||pk==='flap2'||pk==='land'||pk==='bankGlide'||pk==='bankBank')return {layer:'grip-claws-combat-underside.webp',w:12.2,h:9.6,rot:10};
 return {layer:'grip-claws-side-right.webp',w:12.4,h:8.8,rot:0};
}
function gearSvgFor(accId,unitId,imgName,isBattle=false){
 if(!accId||!GEAR_ANCHORS?.[unitId])return '';
 if(imgName==='battle-soren-gust.webp')return '';
 const pk=poseKeyFromImg(imgName);
 const tint=GEAR_LAYER_TINT?.[accId]||'';
 const tintAttr=tint?(' style="filter:'+tint+'" data-gear-tint="'+tint+'"'):'';
 const rig=GRIP_CLAW_RIG?.[unitId]?.[pk];
 if(rig&&!treeMotionPoses.has(imgName)&&GEAR_LAYER_PREFIX?.[accId]){
  const mapped=(rig.feet||[]).map(f=>({f,layer:resolveGearLayer(accId,f.layer,hasAsset)}));
  if(mapped.length&&mapped.every(m=>Boolean(m.layer))){
   const [vw,vh]=rig.vb||[240,220];
   const imgs=mapped.map(({f,layer})=>{
    const w=Number(f.w||26),h=Number(f.h||20);
    const rot=Number(f.rot||0),fx=Number(f.flipX||1);
    const tr='translate('+f.x+' '+f.y+')'+(rot?' rotate('+rot+')':'')+(fx<0?' scale(-1 1)':'');
    return '<g transform="'+tr+'"><image href="'+asset(layer)+'" x="'+(-w/2).toFixed(1)+'" y="'+(-h/2).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" preserveAspectRatio="xMidYMid meet"/></g>';
   }).join('');
   return '<svg data-gear-mode="painted" data-gear-acc="'+accId+'"'+tintAttr+' viewBox="0 0 '+vw+' '+vh+'" preserveAspectRatio="xMidYMax meet">'+imgs+'</svg>';
  }
 }
 const anc=GEAR_ANCHORS[unitId];
 const fb=GEAR_ANCHOR_ALIAS[pk]||pk;
 const pts=anc[pk]||anc[fb]||(isBattle?anc.battleReady:null)||anc.side;
 if(!pts?.length)return '';
 if(GEAR_LAYER_PREFIX?.[accId]){
  const poseMeta=defaultGearLayerForPose(pk);
  const layer=resolveGearLayer(accId,poseMeta.layer,hasAsset);
  if(layer){
   const owlSc=(OWL_GEAR_SCALE[unitId]||1)*(isBattle?1.22:1.0);
   const w=poseMeta.w*owlSc,h=poseMeta.h*owlSc;
   const imgs=pts.map(([x,y],idx)=>{
    const rot=poseMeta.rot?(idx===0?poseMeta.rot:-poseMeta.rot):0;
    const fx=(poseMeta.layer==='grip-claws-side-right.webp'||poseMeta.layer==='grip-claws-combat-underside.webp')?1:(idx===0?-1:1);
    const tr='translate('+x.toFixed(1)+' '+y.toFixed(1)+')'+(rot?' rotate('+rot+')':'')+(fx<0?' scale(-1 1)':'');
    return '<g transform="'+tr+'"><image href="'+asset(layer)+'" x="'+(-w/2).toFixed(1)+'" y="'+(-h/2).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" preserveAspectRatio="xMidYMid meet"/></g>';
   }).join('');
   return '<svg data-gear-mode="painted" data-gear-acc="'+accId+'"'+tintAttr+' viewBox="0 0 100 100" preserveAspectRatio="'+(isBattle?'none':'xMidYMax meet')+'">'+imgs+'</svg>';
  }
 }
 const sc=isBattle?1.18:1.05;
 const shapeFor=([x,y],idx)=>{
  const flip=idx===0?-1:1;
  if(accId==='grip_claws'||accId==='pitch_bound_grips'||accId==='pitch_bound_grips_plus'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<rect x="-4.4" y="-3.2" width="8.8" height="3.1" rx="1.2" fill="#3a4a60" stroke="#101826" stroke-width="1"/>'+
    '<path d="M-3.8,-0.2 L-5.0,3.2 M0,-0.2 L0,3.8 M3.8,-0.2 L5.0,3.2" stroke="#9ad6ff" stroke-width="1.35" stroke-linecap="round"/>'+
    '<circle cx="0" cy="-1.6" r="1.1" fill="#bfe6ff"/></g>';
  }
  if(accId==='spur_talons'||accId==='fleck_iron_spurs'||accId==='fleck_iron_spurs_plus'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<rect x="-4.0" y="-3.3" width="8.0" height="3.0" rx="1" fill="#523724" stroke="#180e07" stroke-width="1"/>'+
    '<path d="M'+(flip*3.2)+',-1.5 L'+(flip*7.6)+',-4.6 L'+(flip*5.6)+',0.2 Z" fill="#f0b660" stroke="#3b220c" stroke-width=".9"/>'+
    '<path d="M-3.0,-0.2 L-4.2,3.4 M3.0,-0.2 L4.2,3.4" stroke="#d89242" stroke-width="1.3" stroke-linecap="round"/></g>';
  }
  if(accId==='wind_anklet'||accId==='sea_glass_anklet'||accId==='sea_glass_anklet_plus'||accId==='silver_feather_charm'||accId==='silver_feather_charm_plus'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<ellipse cx="0" cy="-2.2" rx="4.4" ry="1.8" fill="none" stroke="#6ef2ff" stroke-width="1.6"/>'+
    '<ellipse cx="0" cy="-2.2" rx="4.4" ry="1.8" fill="none" stroke="#e9ffff" stroke-width=".7" stroke-dasharray="2.5 2"/>'+
    '<path d="M'+(flip*3.8)+',-2.2 Q'+(flip*8.2)+',-4.8 '+(flip*9.4)+',-1.4 Q'+(flip*6.8)+',-1.8 '+(flip*3.8)+',-1.6 Z" fill="#8ef7ff" stroke="#144d5c" stroke-width=".7"/></g>';
  }
  if(accId==='ember_guard'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<rect x="-4.4" y="-3.3" width="8.8" height="3.2" rx="1.1" fill="#6b3416" stroke="#220e05" stroke-width="1"/>'+
    '<path d="M-3.4,-1.7 L3.4,-1.7" stroke="#ffb35c" stroke-width="1.1" stroke-linecap="round"/>'+
    '<path d="M-3.0,-0.1 L-3.8,3.2 M3.0,-0.1 L3.8,3.2" stroke="#e07b39" stroke-width="1.25" stroke-linecap="round"/></g>';
  }
  if(accId==='down_claws'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<rect x="-4.6" y="-3.5" width="9.2" height="3.2" rx="1.1" fill="#2e3d4f" stroke="#0d141d" stroke-width="1"/>'+
    '<path d="M'+(flip*3.0)+',-2.0 L'+(flip*8.6)+',-5.0 L'+(flip*6.0)+',0.4 Z" fill="#cfdbe8" stroke="#1b2634" stroke-width=".9"/>'+
    '<path d="M-3.6,-0.2 L-5.2,3.8 M0,-0.2 L0,4.2 M3.6,-0.2 L5.2,3.8" stroke="#e8eff7" stroke-width="1.4" stroke-linecap="round"/></g>';
  }
  if(accId==='kielian_ice_talons'){
   return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+sc+')">'+
    '<rect x="-4.6" y="-3.5" width="9.2" height="3.2" rx="1.1" fill="#173448" stroke="#091b26" stroke-width="1"/>'+
    '<path d="M'+(flip*3.0)+',-2.0 L'+(flip*9.0)+',-5.5 L'+(flip*6.2)+',0.6 Z" fill="#9deaff" stroke="#124a61" stroke-width=".9"/>'+
    '<path d="M-3.6,-0.2 L-5.2,3.8 M0,-0.2 L0,4.2 M3.6,-0.2 L5.2,3.8" stroke="#a6f4ff" stroke-width="1.4" stroke-linecap="round"/></g>';
  }
  return '';
 };
 return '<svg data-gear-mode="vector-fallback" data-gear-acc="'+accId+'"'+tintAttr+' viewBox="0 0 100 100" preserveAspectRatio="'+(isBattle?'none':'xMidYMax meet')+'">'+pts.map(shapeFor).join('')+'</svg>';
}
function syncActorGear(el,unitId,imgName){
 const gearEl=el?.querySelector?.('.actor-gear');
 if(!gearEl)return;
 const accId=wornAccessoryOf(unitId);
 const pk=accId?poseKeyFromImg(imgName):'none';
 if(gearEl.dataset.accessory===(accId||'')&&gearEl.dataset.unitId===(unitId||'')&&gearEl.dataset.gearPose===pk)return;
 gearEl.dataset.accessory=accId||'';
 gearEl.dataset.unitId=unitId||'';
 gearEl.dataset.gearPose=pk;
 const svg=accId?gearSvgFor(accId,unitId,imgName,false):'';
 gearEl.dataset.gearMode=svg?(svg.includes('data-gear-mode="painted"')?'painted':'vector-fallback'):'none';
 if(svg){
  gearEl.innerHTML=svg;
  gearEl.hidden=false;
 }else{
  gearEl.innerHTML='';
  gearEl.hidden=true;
 }
}
function syncBattleHeroGear(heroU,imgName){
 const gearEl=$('b-hero-gear');
 if(!gearEl)return;
 const accId=heroU?.accessory||(mode==='battle'&&state?unit(state,heroU?.id)?.accessory:wornAccessoryOf(heroU?.id));
 const svg=accId&&heroU?.id?gearSvgFor(accId,heroU.id,imgName,true):'';
 gearEl.dataset.accessory=accId||'';
 gearEl.dataset.unitId=heroU?.id||'';
 gearEl.dataset.gearMode=svg?(svg.includes('data-gear-mode="painted"')?'painted':'vector-fallback'):'none';
 if(svg){
  gearEl.innerHTML=svg;
  gearEl.hidden=false;
 }else{
  gearEl.innerHTML='';
  gearEl.hidden=true;
 }
}
function syncExplorePartyGear(){
 if(mode!=='explore')return;
 for(const oid of ['soren','gylfie','twilight','digger','otulissa','primrose','eglantine']){
  if(nodes[oid])syncActorGear(nodes[oid],oid,nodes[oid].dataset.pose||'');
 }
}
const OWL_GAITS={
 soren:{stepMs:178,turnMs:46,plantMs:52,settleMs:62,liftY:-1.2,air:0.08,tilt:4.5,strideSquash:0.955,balanceFlick:false},
 eglantine:{stepMs:132,turnMs:32,plantMs:38,settleMs:56,liftY:-2.0,air:0.12,tilt:7.0,strideSquash:0.93,balanceFlick:true},
 gylfie:{stepMs:140,turnMs:34,plantMs:40,settleMs:50,liftY:-1.6,air:0.10,tilt:5.5,strideSquash:0.95,balanceFlick:false},
 bramble:{stepMs:188,turnMs:52,plantMs:58,settleMs:68,liftY:-1.0,air:0.06,tilt:6.0,strideSquash:0.92,balanceFlick:false},
 finch:{stepMs:126,turnMs:30,plantMs:36,settleMs:48,liftY:-2.2,air:0.14,tilt:7.5,strideSquash:0.94,balanceFlick:true},
 twilight:{stepMs:196,turnMs:56,plantMs:62,settleMs:72,liftY:-0.8,air:0.05,tilt:4.0,strideSquash:0.94,balanceFlick:false},
 digger:{stepMs:146,turnMs:36,plantMs:42,settleMs:54,liftY:-1.5,air:0.10,tilt:5.0,strideSquash:0.95,balanceFlick:false},
 otulissa:{stepMs:164,turnMs:42,plantMs:48,settleMs:58,liftY:-1.2,air:0.08,tilt:3.5,strideSquash:0.96,balanceFlick:false},
 primrose:{stepMs:128,turnMs:32,plantMs:36,settleMs:48,liftY:-1.8,air:0.12,tilt:6.0,strideSquash:0.95,balanceFlick:false},
 guard:{stepMs:182,turnMs:48,plantMs:54,settleMs:64,liftY:-1.0,air:0.06,tilt:4.0,strideSquash:0.95,balanceFlick:false},
 _default:{stepMs:158,turnMs:40,plantMs:44,settleMs:54,liftY:-1.4,air:0.09,tilt:4.5,strideSquash:0.95,balanceFlick:false}
};
const gaitOf=id=>{
 const raw=(id||'').replace(/\d+$/,'');
 return OWL_GAITS[id]||OWL_GAITS[raw]||OWL_GAITS._default;
};
function actor(id,x,y,{active=false,flight=false,dir=null,heading=null,variant=0,pose=null,liftY=0,elevY=null,air=0,crouchSx=1,crouchSy=1,stepTilt=0,moveMs=null,balanceFlick=false,groundY=null,drawX=null,drawY=null,motionStage='',stepMs=null,nodeKey=null,chunk=null}={}){
 const key=nodeKey||id;
 if(!nodeKey){
  for(const [nk,nel] of Object.entries(nodes)){
   if(nk.startsWith('nbr::')&&nk.endsWith('::'+id)){
    nel.remove();delete nodes[nk];
   }
  }
 }
 const resolvedElevY=elevY!==null?elevY:(mode==='explore'?exploreTileElevation(chunk?WORLD_ZONES?.[chunk.key]:activeExplore(),x,y):0);
 const anchor=(drawX===null||drawY===null)&&mode!=='battle'?(chunk?WORLD_ZONES?.[chunk.key]:activeExplore())?.tileAnchors?.[x+','+y]:null;
 const axLocal=drawX??anchor?.[0]??x;
 const ayLocal=drawY??anchor?.[1]??y;
 const stripActive=Boolean(activeStrip&&activeChunk&&mode!=='battle');
 const useGylfieWorld=stripActive&&key==='gylfie'&&gfWorld&&drawX===null&&drawY===null;
 const offX=stripActive&&!useGylfieWorld?(chunk?chunk.ox:activeChunk.ox):0;
 const offY=stripActive&&!useGylfieWorld?(chunk?chunk.oy:activeChunk.oy):0;
 const axDraw=useGylfieWorld?gfWorld.x:(axLocal+offX);
 const ayDraw=useGylfieWorld?gfWorld.y:(ayLocal+offY);
 const curWx=useGylfieWorld?gfWorld.x:(x+(chunk?chunk.ox:(stripActive?activeChunk.ox:0)));
 const curWy=useGylfieWorld?gfWorld.y:(y+(chunk?chunk.oy:(stripActive?activeChunk.oy:0)));
 let n=nodes[key];const c=castOf(id);
 if(!n){
  n=document.createElement('div');n.className='actor';n.dataset.id=id;n.dataset.variant=String(variant);
  n.innerHTML='<span class="ring"></span><img alt=""><span class="actor-gear" aria-hidden="true" hidden></span><span class="mini-hp" hidden><b></b></span><span class="unit-badge" hidden></span><span class="moon-pips" hidden aria-hidden="true"></span>';
  n.addEventListener('click',()=>{if(n.classList.contains('is-active')&&mode==='explore'&&!locked)onTileClick(xp.x,xp.y);});
  const initImg=n.querySelector('img');
  if(initImg){
   initImg.onerror=()=>{
    const fb=asset(c.poses?.idle||c.token||c.sprite);
    if(fb&&initImg.getAttribute('src')!==fb)initImg.src=fb;
   };
  }
  $('actors').append(n);nodes[key]=n;
 }
 const prevWx=n.dataset.wx!==undefined?+n.dataset.wx:(n.dataset.x!==undefined?+n.dataset.x:curWx);
 const prevWy=n.dataset.wy!==undefined?+n.dataset.wy:(n.dataset.y!==undefined?+n.dataset.y:curWy);
 const defaultDir=(id.startsWith('guard')||id.startsWith('raider')||id.startsWith('fguard')||id.startsWith('overseer')||id==='jatt'||id==='jutt'||id.startsWith('crow')||id==='grizz'||id.startsWith('scav')||id.startsWith('pure_one')||id.startsWith('rock_dropper')?-1:1);
 const prevDir=n.dataset.dir?+n.dataset.dir:defaultDir;
 const dx=curWx-prevWx,dy=curWy-prevWy;
 const resolvedHeading=heading
  ||(dir===1?'right':dir===-1?'left':null)
  ||((dx!==0||dy!==0)?stepHeading(dx,dy,actorHeading.get(key)||(prevDir<0?'left':'right')):null)
  ||actorHeading.get(key)
  ||(prevDir<0?'left':'right');
 actorHeading.set(key,resolvedHeading);
 const facingDir=dir ?? headingToDir(resolvedHeading,prevDir);
 n.dataset.dir=String(facingDir);
 n.dataset.heading=resolvedHeading;
 n.dataset.x=x;n.dataset.y=y;n.dataset.wx=String(curWx);n.dataset.wy=String(curWy);
 n.style.setProperty('--x',axDraw);n.style.setProperty('--y',ayDraw);
 n.dataset.motionStage=motionStage;
 n.classList.toggle('is-tree-motion',stepMs!==null);
 if(stepMs!==null)n.style.setProperty('--step-ms',stepMs+'ms');
 if(moveMs!==null)n.style.setProperty('--move-ms',moveMs+'ms');
 else if(n.style.removeProperty)n.style.removeProperty('--move-ms');
 else n.style.setProperty('--move-ms','160ms');
 n.classList.toggle('is-balance-flick',Boolean(balanceFlick));
 const gy=groundY??y;
 const tie=id==='soren'?4:id==='gylfie'?3:2;
 n.style.zIndex=String(Math.round((gy+1)*10)+tie);
 n.dataset.groundY=String(gy);
 const battleU=(mode==='battle'&&state)?unit(state,id):null;
 const isBattleGrounded=Boolean(battleU&&isGrounded(battleU));
 n.classList.toggle('is-active',active&&!isBattleGrounded);n.classList.toggle('in-flight',flight&&!isBattleGrounded);n.classList.remove('exiting');
 n.classList.toggle('is-grounded',isBattleGrounded);
 n.classList.toggle('is-airborne',air>0.1&&!isBattleGrounded);
 const hurtKey='battle-'+id+'-hurt.webp';
 const rawImgName=pose || (isBattleGrounded?(hasAsset(hurtKey)?hurtKey:(c.token||c.sprite)):(flight?c.flight:(id==='ezylryb'&&mode==='battle'&&isEzylrybRescueBattle(state))?ezylrybRescuePoseFor(unit(state,'ezylryb'),'idle',0):dirPoseFor(id,resolvedHeading,'idle')));
 const imgName=pickAsset(rawImgName,c.token||c.sprite);
 n.dataset.pose=imgName;
 // Axial front/rear sprites & candidate strips are centered, planted to 240x220, never horizontally mirrored.
 const pm=treeMotionPoses.has(imgName)
  ?{ax:50,ay:97.7,scale:1,ox:0,fixedFacing:true}
  :(POSE_META?.[imgName]||DRAFT_POSE_META[imgName]||(isAxialSprite(imgName)?{ax:50,ay:97.5,scale:1,ox:0,fixedFacing:true}:null));
 const natDir=(pm?.facing||c.facing)==='right'?1:-1;
 const faceMul=(pm?.fixedFacing||isAxialSprite(imgName)||facingDir===natDir)?1:-1;
 n.style.setProperty('--face',faceMul);
 n.style.setProperty('--ax',(pm?.ax??50)+'%');
 n.style.setProperty('--ay',(pm?.ay??97.5)+'%');
 n.style.setProperty('--pose-scale',String(pm?.scale??1));
 n.style.setProperty('--pose-ox',(pm?.ox??0).toFixed(1)+'%');
 n.style.setProperty('--lift-y',liftY+'px');
 n.style.setProperty('--elev-y',resolvedElevY+'px');
 n.style.setProperty('--air',String(air));
 n.style.setProperty('--crouch-sx',String(crouchSx));
 n.style.setProperty('--crouch-sy',String(crouchSy));
 n.style.setProperty('--step-tilt',(stepTilt||0)+'deg');
 const img=n.querySelector('img'),src=asset(imgName);
 if(img.getAttribute('src')!==src)img.src=src;
 syncActorGear(n,id,imgName);
 const hpEl=n.querySelector('.mini-hp'),badgeEl=n.querySelector('.unit-badge'),pipsEl=n.querySelector('.moon-pips');
 if(mode==='battle'&&state){
  const u=battleU;
  if(u&&isGrounded(u)){
   n.classList.remove('is-foe','is-captive');
   if(hpEl)hpEl.hidden=true;
   if(badgeEl)badgeEl.hidden=true;
   if(pipsEl){
    const left=Math.max(0,Math.min(3,3-((state.round||1)-(u.groundedRound??(state.round||1)))));
    pipsEl.dataset.pipsLeft=String(left);
    pipsEl.innerHTML=[0,1,2].map(i=>'<i class="moon-pip '+(i<left?'is-lit':'is-spent')+'"></i>').join('');
    pipsEl.hidden=false;
   }
  }else if(u&&alive(u)){
   n.classList.toggle('is-foe',u.side==='enemy');
   if(pipsEl)pipsEl.hidden=true;
   if(hpEl){
    hpEl.hidden=false;
    const fill=hpEl.querySelector('b');
    if(fill)fill.style.width=Math.max(0,Math.min(100,Math.round(100*u.hp/Math.max(1,u.maxHp||u.hp))))+'%';
   }
   if(badgeEl){
    const tileCh=state.map[y]?.[x];
    const sym=u.captive?'⛓':u.stunned>0?'💫':u.boss?'💀':(u.side==='enemy'&&u.hunting)?'!':(u.defBuff>0)?'🛡':tileCh==='T'?'🛡':'';
    badgeEl.hidden=!sym;
    if(sym)badgeEl.textContent=sym;
   }
   n.classList.toggle('is-captive',Boolean(u.captive&&alive(u)));
  }else{
   n.classList.remove('is-captive');
   if(hpEl)hpEl.hidden=true;
   if(badgeEl)badgeEl.hidden=true;
   if(pipsEl)pipsEl.hidden=true;
  }
 }else{
  n.classList.remove('is-foe');
  n.classList.remove('is-captive');
  n.classList.remove('is-grounded');
  if(hpEl)hpEl.hidden=true;
  if(badgeEl)badgeEl.hidden=true;
  if(pipsEl)pipsEl.hidden=true;
 }
 return n;
}
function stepActorMotion(id,fromX,fromY,toX,toY,{active=false,flight=false,variant=0,elevY=0,stepIdx=null,axis=null,motionStage='',balanceFlick=false}={}){
 const c=castOf(id),g=gaitOf(id);
 const heading=stepHeading(toX-fromX,toY-fromY,actorHeading.get(id)||'right');
 const dir=headingToDir(heading,nodes[id]?.dataset.dir?+nodes[id].dataset.dir:1);
 const rawStride=stepIdx!==null?stepIdx:(actorStrideParity.get(id)||0);
 const parity=rawStride%2;
 if(stepIdx===null)actorStrideParity.set(id,(rawStride+1)%12);
 const vertical=heading==='up'||heading==='down';
 const useAxial=vertical&&(heading==='up'?Boolean(c.poses?.up):Boolean(c.poses?.down));
 const effFlight=Boolean(flight&&!c.groundedOnly);
 const pose=axis==='north'
  ?treePose(id,'rear-walk',parity?'step-left':'step-right')
  :axis==='south'
   ?treePose(id,'front','step-off')
   :(!effFlight||useAxial)
    ?dirPoseFor(id,heading,'walk',rawStride)
    :(c.poses?.flight?.[rawStride%c.poses.flight.length]||dirPoseFor(id,heading,'walk',rawStride));
 const liftY=axis?0:useAxial?(g.liftY*0.8):(effFlight?-10:g.liftY);
 const air=axis?0:(effFlight?0.72:g.air);
 const horiz=heading==='right'?1:heading==='left'?-1:0;
 const stepTilt=axis?0:(effFlight&&!useAxial?(-horiz*6):(horiz*(parity?g.tilt:g.tilt*0.55)));
 const strideSy=axis?1:(effFlight&&!useAxial?1:g.strideSquash);
 const strideSx=Number((2-strideSy).toFixed(3));
 actor(id,toX,toY,{active,flight:effFlight&&!useAxial,dir,heading,variant,pose,liftY,elevY,air,crouchSx:strideSx,crouchSy:strideSy,stepTilt,moveMs:g.stepMs,balanceFlick,motionStage});
 return {heading,dir,parity,useAxial,gait:g};
}
const storyMotionActiveIds=new Set();
async function motion(id,path,{flight=true,variant=0,followCamera=true}={}){
 if(!path.length)return;
 storyMotionActiveIds.add(id);
 if(typeof cancelIdleFor==='function')cancelIdleFor(id);
 try{
 const c=castOf(id),g=gaitOf(id),isAct=()=>mode==='battle'&&state?.active===id;
 const effFlight=Boolean(flight&&!c.groundedOnly);
 const el0=nodes[id];
 const startX=el0&&el0.dataset.x!==undefined?+el0.dataset.x:path[0][0];
 const startY=el0&&el0.dataset.y!==undefined?+el0.dataset.y:path[0][1];
 const prevHeading=actorHeading.get(id)||(el0?.dataset.dir==='-1'?'left':'right');
 const firstHeading=stepHeading(path[0][0]-startX,path[0][1]-startY,prevHeading);
 // 1. Turn cleanly toward travel before lifting first foot (weight shift crouch, zero slide)
 if(firstHeading!==prevHeading){
  const turnDir=headingToDir(firstHeading,el0?.dataset.dir?+el0.dataset.dir:1);
  actor(id,startX,startY,{active:isAct(),flight:false,dir:turnDir,heading:firstHeading,variant,pose:dirPoseFor(id,firstHeading,'idle'),crouchSy:0.94,crouchSx:1.05,air:0,moveMs:g.turnMs});
  await wait(reduced.matches?6:g.turnMs);
 }
 // 2. Committed flight takeoff beat when unlocked & lateral
 if(effFlight&&c.poses?.launch&&(firstHeading==='left'||firstHeading==='right')){
  if(!reduced.matches)sfx.wingRustle?.();
  actor(id,startX,startY,{active:isAct(),flight:true,heading:firstHeading,variant,pose:c.poses.launch,crouchSy:0.90,crouchSx:1.06,air:0.28,moveMs:80});
  await wait(reduced.matches?8:68);
 }
 let lastHeading=firstHeading;
 for(let i=0;i<path.length;i++){
  const [x,y]=path[i];
  const el=nodes[id];
  const px=el&&el.dataset.x!==undefined?+el.dataset.x:x;
  const py=el&&el.dataset.y!==undefined?+el.dataset.y:y;
  const res=stepActorMotion(id,px,py,x,y,{active:isAct(),flight:effFlight,variant});
  lastHeading=res.heading;
  if(followCamera)panCamera(x,y);
  await wait(reduced.matches?10:g.stepMs);
 }
 // 3. Arrival: flight brake/land OR grounded talon plant & settle
 const [x,y]=path.at(-1);
 const vertical=lastHeading==='up'||lastHeading==='down';
 const useAxial=vertical&&(lastHeading==='up'?Boolean(c.poses?.up):Boolean(c.poses?.down));
 if(effFlight&&!useAxial&&c.poses?.land){
  const horiz=lastHeading==='right'?1:lastHeading==='left'?-1:0;
  actor(id,x,y,{active:isAct(),flight:true,heading:lastHeading,variant,pose:c.poses.land,liftY:-3,stepTilt:-horiz*4,air:0.34,crouchSy:0.95,moveMs:85});
  await wait(reduced.matches?8:78);
  if(!reduced.matches)sfx.talonWood?.();
 }
 if(!reduced.matches){
  actor(id,x,y,{active:isAct(),flight:false,heading:lastHeading,variant,pose:dirPoseFor(id,lastHeading,'idle'),liftY:0,stepTilt:0,air:0,crouchSy:0.93,crouchSx:1.05,balanceFlick:g.balanceFlick,moveMs:g.plantMs});
  await wait(g.plantMs);
 }
 actor(id,x,y,{active:isAct(),flight:false,heading:lastHeading,variant,pose:dirPoseFor(id,lastHeading,'idle'),liftY:0,stepTilt:0,air:0,crouchSy:1,crouchSx:1,balanceFlick:false,moveMs:g.settleMs});
 }finally{
  storyMotionActiveIds.delete(id);
 }
}
async function runNpcStoryMove(id,path=[],{arrivePauseMs=2600,followCamera=false,canStep=null}={}){
 const pts=(path||[]).map(p=>Array.isArray(p)?[Number(p[0]),Number(p[1])]:[Number(p?.x),Number(p?.y)]).filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y));
 if(!pts.length)return null;
 storyMotionActiveIds.add(id);
 if(typeof cancelIdleFor==='function')cancelIdleFor(id);
 try{
  const ex=activeExplore();
  const el=nodes[id];
  const curH=actorHeading.get(id)||(el?.dataset?.dir==='-1'?'left':'right');
  const existing=(zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(id):null;
  const startX=existing?existing.x:(el?.dataset?.x!==undefined?+el.dataset.x:pts[0][0]);
  const startY=existing?existing.y:(el?.dataset?.y!==undefined?+el.dataset.y:pts[0][1]);
  const w=existing||createNpcWalker({id,waypoints:[{x:startX,y:startY,pauseMs:0}],initialHeading:curH,initialPauseMs:0,approachReaction:'none'});
  const st=startNpcStoryMove(w,pts,{arrivePauseMs,heading:curH});
  if(!st||(!st.started&&st.immediate)){
   if(el){
    el.classList?.remove?.('is-raf-motion');
    actor(id,w.x,w.y,{dir:headingToDir(w.heading,el.dataset.dir?+el.dataset.dir:-1),heading:w.heading,pose:dirPoseFor(id,w.heading,'idle'),liftY:0,elevY:exploreTileElevation(ex,w.x,w.y),air:0,crouchSx:1,crouchSy:1,stepTilt:0,drawX:w.x,drawY:w.y,groundY:w.y});
   }
   return {id,x:w.x,y:w.y,completed:true,storyMovesCompleted:w.storyMovesCompleted||0};
  }
  const stepFn=typeof canStep==='function'?canStep:((nx,ny)=>{
   if(scene)return true;
   if(!ex?.exploration?.[ny]?.[nx])return true;
   return traversable(ex.exploration[ny][nx])&&!edgeBlocked(ex,w.x,w.y,nx,ny);
  });
  if(!hasBrowserMotionLoop()||reduced.matches){
   const [fx,fy]=pts[pts.length-1];
   const lh=stepHeading(fx-w.x,fy-w.y,w.heading);
   w.x=fx;w.y=fy;w.renderX=fx;w.renderY=fy;w.seg=null;w.heading=lh;
   w.mode='ambient';w.storyWaypoints=null;w.storyIndex=0;
   w.storyMovesCompleted=(w.storyMovesCompleted||0)+1;
   w.pauseMs=Math.max(0,Number(arrivePauseMs)||0);
   if(el){
    el.classList?.remove?.('is-raf-motion');
    actor(id,fx,fy,{dir:headingToDir(lh,el.dataset.dir?+el.dataset.dir:-1),heading:lh,pose:dirPoseFor(id,lh,'idle'),liftY:0,elevY:exploreTileElevation(ex,fx,fy),air:0,crouchSx:1,crouchSy:1,stepTilt:0,drawX:fx,drawY:fy,groundY:fy});
   }
   updateForegroundOcclusion();
   return {id,x:w.x,y:w.y,completed:true,storyMovesCompleted:w.storyMovesCompleted||0};
  }
  return await new Promise(resolve=>{
   let lastTs=0;
   const stepFrame=ts=>{
    if(!storyMotionActiveIds.has(id)||w.mode!=='story'){
     resolve({id,x:w.x,y:w.y,completed:w.mode!=='story',storyMovesCompleted:w.storyMovesCompleted||0});
     return;
    }
    const rawDt=lastTs?Math.max(0,(ts-lastTs)/1000):(1/60);
    lastTs=ts;
    const dt=Math.min(rawDt,MOTION_CONFIG.maxDtSec);
    const wasX=w.x,wasY=w.y;
    const res=tickNpcWalker(w,dt,stepFn,MOTION_CONFIG);
    const nEl=nodes[id];
    if(res.moving&&nEl){
     const stride=computeOwlStrideFrame(id,w.heading,w.stridePhase,dirPoseFor,w.seg?.progress??null);
     actor(id,w.x,w.y,{dir:headingToDir(w.heading,nEl.dataset.dir?+nEl.dataset.dir:-1),heading:w.heading,pose:stride.pose,liftY:stride.liftY||0,elevY:exploreTileElevation(ex,w.x,w.y),air:0,crouchSx:stride.crouchSx,crouchSy:stride.crouchSy,stepTilt:stride.stepTilt,drawX:w.renderX,drawY:w.renderY,groundY:w.renderY});
     nEl.classList?.add?.('is-raf-motion');
     if(followCamera)panCamera(w.renderX,w.renderY,false);
    }else if(res.event==='story-complete'){
     if(nEl){
      nEl.classList?.remove?.('is-raf-motion');
      actor(id,w.x,w.y,{dir:headingToDir(w.heading,nEl.dataset.dir?+nEl.dataset.dir:-1),heading:w.heading,pose:dirPoseFor(id,w.heading,'idle'),liftY:0,elevY:exploreTileElevation(ex,w.x,w.y),air:0,crouchSx:1,crouchSy:1,stepTilt:0,drawX:w.x,drawY:w.y,groundY:w.y});
     }
     updateForegroundOcclusion();
     resolve({id,x:w.x,y:w.y,completed:true,storyMovesCompleted:w.storyMovesCompleted||0});
     return;
    }
    if(w.x!==wasX||w.y!==wasY)updateForegroundOcclusion();
    requestAnimationFrame(stepFrame);
   };
   requestAnimationFrame(stepFrame);
  });
 }finally{
  storyMotionActiveIds.delete(id);
  if(!scene&&typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();
 }
}

/* ---------- CUTSCENES (SF2 06.PNG) ---------- */
function setHudForCutscene(open){
 $('win-land').hidden=open;
 $('win-unit').hidden=open;
 $('win-round').hidden=open;
 $('win-target').hidden=true;
 $('win-prompt').hidden=open;
 $('tactics-tip').hidden=true;
 if($('battle-quick-actions')&&open)$('battle-quick-actions').hidden=true;
 if($('tech-submenu'))$('tech-submenu').hidden=true;
 if($('take-wing-btn')&&open)$('take-wing-btn').hidden=true;
 if($('campfire-talk-btn')&&open)$('campfire-talk-btn').hidden=true;
 if($('campfire-gather-btn')&&open)$('campfire-gather-btn').hidden=true;
 if(!open){
  setStarSidestepUI(false);
  if(currentZoneKey==='familyNest'&&$('screen')?.dataset?.nestBeat==='star-clear')nestBeat('kept');
 }
 $('turn-preview').hidden=true;
 if($('turn-ribbon'))$('turn-ribbon').hidden=true;
 $('moon-path-warning').hidden=true;
 $('cross-menu').hidden=true;
 if($('explore-menu'))$('explore-menu').hidden=true;
 if($('exit-guide')&&open)$('exit-guide').hidden=true;
 $('screen').dataset.exploreScene=(open&&!state&&!tytoCaptureStage)?'yes':'no';
 if(open&&document.activeElement?.closest?.('button.tile'))document.activeElement.blur?.();
 $('cutscene').hidden=!open;
 applyTheme();
 if(open&&currentZoneKey==='familyNest'&&!state){resetExploreCameraRig(4,2.8);panCamera(4,2.8,true);}
 if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 scoreEngine?.setDucking?.((open&&!activeFolioState&&!tytoCaptureStage)?0.58:1.0);
}
function showScene(lines,done){
 prefetchNextPack();
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 if(typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();
 cancelActiveIdles();
 clearStaleTileIndicators();
 const copy=Array.isArray(lines)?[...lines]:[];
 const wrappedDone=(...args)=>{triggerAmbientLockout(4500);if(typeof done==='function')return done(...args);};
 clearAllNpcBubbles();
 if($('game')?.hidden)setScreen('game');
 mode='scene';scene={lines:copy,i:0,done:wrappedDone,typing:false,ready:false};
 setHudForCutscene(true);setCursor(0,0,false);
 if($('scene-choices'))$('scene-choices').hidden=true;
 setStarSidestepUI(false);
 $('next').focus({preventScroll:true});
 sceneLine();
}
function renderSceneChoices(a){
 const box=$('scene-choices');if(!box)return;
 if(!a.choices||!a.choices.length){box.hidden=true;box.replaceChildren(document.createDocumentFragment());return;}
 const frag=document.createDocumentFragment();
 a.choices.forEach((ch,idx)=>{
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='sf2-choice scene-choice-btn';
  btn.dataset.cidx=String(idx);
  setFormattedText(btn,ch.label);
  btn.addEventListener('click',()=>chooseSceneOption(idx));
  frag.append(btn);
 });
 box.replaceChildren(frag);
 box.hidden=false;
}
function chooseSceneOption(idx=0){
 ensureAudio();const s=scene;if(!s||!s.ready)return;
 const a=s.lines[s.i];
 if(!a||!a.choices||!a.choices.length){advanceScene();return;}
 if(s.typing){s.typing=false;clearTimeout(charTimer);setFormattedText($('line'),a.line);}
 const ch=a.choices[idx]||a.choices[0];
 if($('scene-choices'))$('scene-choices').hidden=true;
 setStarSidestepUI(false);
 sfx.confirm();
 ch.onChoose?.(storyFlags);
 if(ch.lines&&ch.lines.length){
  s.lines.splice(s.i+1,0,...ch.lines);
 }
 if(++s.i<s.lines.length){sceneLine();return;}
 scene=null;setHudForCutscene(false);s.done();
}
function orientSpeakersForLine(a){
 const s=scene;if(!s||mode!=='scene'||!a?.speaker||a.speaker==='system')return;
 if(a.stageCue&&String(a.stageCue).startsWith('nest-'))return;
 const spEl=nodes[a.speaker];
 if(!spEl||spEl.classList.contains('cutscene-concealed')||spEl.classList.contains('is-sleeping'))return;
 if(spEl.dataset.pose&&treeMotionPoses.has(spEl.dataset.pose))return;
 let otherId=a.speaker==='soren'?(s._lastOtherSpeaker||null):'soren';
 if(!otherId||otherId===a.speaker||!nodes[otherId]){
  const npcs=activeNpcs().filter(n=>n.id!==a.speaker&&nodes[n.id]&&!nodes[n.id].classList.contains('cutscene-concealed'));
  if(npcs.length){
   const sx=+spEl.dataset.x,sy=+spEl.dataset.y;
   npcs.sort((p,q)=>(Math.abs(p.x-sx)+Math.abs(p.y-sy))-(Math.abs(q.x-sx)+Math.abs(q.y-sy)));
   otherId=npcs[0].id;
  }else if(a.speaker==='soren'&&nodes.gylfie&&!nodes.gylfie.classList.contains('cutscene-concealed')){
   otherId='gylfie';
  }
 }
 if(a.speaker!=='soren')s._lastOtherSpeaker=a.speaker;
 const otEl=otherId?nodes[otherId]:null;
 if(!otEl||otEl.classList.contains('cutscene-concealed')||otEl.classList.contains('is-sleeping'))return;
 if(otEl.dataset.pose&&treeMotionPoses.has(otEl.dataset.pose))return;
 const spW=(zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(a.speaker):null;
 const otW=(zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(otherId):null;
 const sx=spW&&Number.isFinite(spW.renderX)?spW.renderX:+spEl.dataset.x;
 const sy=spW&&Number.isFinite(spW.renderY)?spW.renderY:+spEl.dataset.y;
 const ox=otW&&Number.isFinite(otW.renderX)?otW.renderX:+otEl.dataset.x;
 const oy=otW&&Number.isFinite(otW.renderY)?otW.renderY:+otEl.dataset.y;
 if(Math.abs(sx-ox)<0.05&&Math.abs(sy-oy)<0.05)return;
 const ex=activeExplore();
 const hSp=stepHeading(ox-sx,oy-sy,actorHeading.get(a.speaker)||'right');
 const hOt=stepHeading(sx-ox,sy-oy,actorHeading.get(otherId)||'left');
 const spVar=spEl.dataset.variant?+spEl.dataset.variant:0;
 const otVar=otEl.dataset.variant?+otEl.dataset.variant:0;
 if(spW)placeNpcWalkerNode(a.speaker,spW,{id:a.speaker,x:+spEl.dataset.x,y:+spEl.dataset.y,dir:+spEl.dataset.dir,variant:spVar},hSp,ex);
 else actor(a.speaker,+spEl.dataset.x,+spEl.dataset.y,{active:a.speaker==='soren',heading:hSp,dir:headingToDir(hSp,spEl.dataset.dir?+spEl.dataset.dir:1),variant:spVar,elevY:exploreTileElevation(ex,+spEl.dataset.x,+spEl.dataset.y)});
 if(otW)placeNpcWalkerNode(otherId,otW,{id:otherId,x:+otEl.dataset.x,y:+otEl.dataset.y,dir:+otEl.dataset.dir,variant:otVar},hOt,ex);
 else actor(otherId,+otEl.dataset.x,+otEl.dataset.y,{active:otherId==='soren',heading:hOt,dir:headingToDir(hOt,otEl.dataset.dir?+otEl.dataset.dir:1),variant:otVar,elevY:exploreTileElevation(ex,+otEl.dataset.x,+otEl.dataset.y)});
}
async function sceneLine(){
 const s=scene;if(!s)return;
 while(s.i<s.lines.length&&typeof s.lines[s.i]==='function'){
  const gen=s.lines[s.i](storyFlags);
  const arr=Array.isArray(gen)?gen:gen?[gen]:[];
  s.lines.splice(s.i,1,...arr);
 }
 if(s.i>=s.lines.length){
  setStarSidestepUI(false);
  scene=null;setHudForCutscene(false);s.done();return;
 }
 const a=s.lines[s.i];s.ready=false;clearTimeout(charTimer);
 setStarSidestepUI(false);
 a._ranCues=a._ranCues||new Set();
 if(a.folio&&!a._folioUnlocked){a._folioUnlocked=true;unlockFolio(a.folio,{quiet:true});}
 if(!a._shown){a._shown=true;a.onShow?.(storyFlags);}
 const c=castOf(a.speaker);
 const speakerLbl=a.speakerLabel||c.name;
 $('speaker').textContent=speakerLbl.toUpperCase();$('line').textContent='';
 if($('line-sr'))$('line-sr').textContent='';
 if(!a._logged){a._logged=true;pushDialogueLog(speakerLbl,a.line);}
 renderSceneChoices(a);
 const spNode=nodes[a.speaker];
 const spUnit=state?.units?.find(u=>u.id===a.speaker);
 const spNpc=activeNpcs().find(n=>n.id===a.speaker);
 const variant=a.variant??c.variant??spUnit?.variant??spNpc?.variant??(spNode?+spNode.dataset.variant:0)??0;
 // The speech bust is independent of all roster, field and battle sprites.
 const portraitFrame=$('dialogue-portrait-frame'), frontAtlas=$('dialogue-soren-atlas');
 const linePortrait=(typeof a.portrait==='string'&&a.portrait&&hasAsset(a.portrait))?a.portrait:null;
 const baseResolvedPort=linePortrait?{useSorenAtlas:false,isMood:false,src:linePortrait}:resolveDialoguePortrait(a.speaker,c,a.mood,hasAsset);
 const promoPort=(!linePortrait&&!baseResolvedPort.isMood)?promoPortraitFor(a.speaker):null;
 const resolvedPort=promoPort?{useSorenAtlas:false,isMood:false,src:promoPort}:baseResolvedPort;
 const fallbackPort=pickAsset(c.bust||c.portrait,c.fallbackPortrait||null);
 const hasPortrait=Boolean(linePortrait)||resolvedPort.useSorenAtlas||Boolean(resolvedPort.isMood||promoPort||fallbackPort);
 portraitFrame.hidden=a.speaker==='system'||Boolean(a.hidePortrait)||!hasPortrait;
 portraitFrame.dataset.front=String(resolvedPort.useSorenAtlas);
 portraitFrame.dataset.speaker=a.speaker||'';
 portraitFrame.dataset.mood=resolvedPort.isMood?(a.mood||''):'';
 portraitFrame.dataset.promo=promoInfoFor(a.speaker)?.id||'';
 if(resolvedPort.useSorenAtlas){
  if(!frontAtlas.getAttribute('href'))frontAtlas.setAttribute('href',asset('dialogue-soren-turnaround.webp'));
 }else if(!portraitFrame.hidden){
  const chosenPortKey=linePortrait||(resolvedPort.src&&hasAsset(resolvedPort.src)?resolvedPort.src:null)||fallbackPort||c.battle||c.sprite;
  $('portrait').src=asset(chosenPortKey);
  $('portrait').dataset.assetKey=chosenPortKey||'';
 }
 $('portrait').dataset.variant=String(variant||0);$('next').disabled=true;
 orientSpeakersForLine(a);
 const panSpW=(zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(a.speaker):null;
 const panX=panSpW&&Number.isFinite(panSpW.renderX)?panSpW.renderX:(spNode?+spNode.dataset.x:0);
 const panY=panSpW&&Number.isFinite(panSpW.renderY)?panSpW.renderY:(spNode?+spNode.dataset.y:0);
 if(spNode&&!spNode.classList.contains('cutscene-concealed'))panCamera(panX,panY);
 if(a.stageCue&&!a._ranCues.has(a.stageCue)){
  a._ranCues.add(a.stageCue);
  await runAct1StageCue(a.stageCue);
  if(scene!==s)return;
 }
 if(a.stageWait){await a.stageWait();if(scene!==s)return;}
 if(a.enter){
  const [first,...tail]=a.enter.path;
  actor(a.enter.id,...first,{dir:1});
  nodes[a.enter.id].classList.remove('cutscene-concealed');
  await wait(reduced.matches?15:100);
  await motion(a.enter.id,tail,{followCamera:true,flight:a.enter.flight!==false});
 }
 if(a.emote){
  const en=nodes[a.emote.id];
  if(en){en.classList.remove('is-hop');void en.offsetWidth;en.classList.add('is-hop');}
 }
 if(scene!==s)return;
 s.ready=true;$('next').disabled=false;
 if(a.waitForStarSidestep&&!a._sidestepDone)setStarSidestepUI(true);
 const announceSr=()=>{
  if(a._srAnnounced)return;
  a._srAnnounced=true;
  const srLine=stripDialogueMarkup(a.line);
  if($('line-sr'))$('line-sr').textContent=a.speaker==='system'?srLine:(speakerLbl+': '+srLine);
 };
 const finishTyping=()=>{
  s.typing=false;
  announceSr();
  $('next').setAttribute('aria-label',a.choices?.length?'Choose an option below':'Continue dialogue');
  if(a.choices?.length){
   $('scene-choices')?.querySelector?.('.scene-choice-btn')?.focus?.({preventScroll:true});
  }
 };
 if(!a.choices?.length)$('next').focus({preventScroll:true});
 s.typing=true;
 const stepDelay=textSpeed==='fast'?8:20;
 const punctDelay=textSpeed==='fast'?16:40;
 let i=0;const chars=Array.from(stripDialogueMarkup(a.line));
 const tick=()=>{
  if(scene!==s||!s.typing)return;
  i++;setFormattedText($('line'),a.line,i);
  if(i%3===1&&/\w/.test(chars[i-1]))sfx.blip(c.voice||435);
  if(i<chars.length)charTimer=setTimeout(tick,/[,.!?]/.test(chars[i-1])?punctDelay:stepDelay);
  else finishTyping();
 };
 $('next').setAttribute('aria-label','Reveal dialogue line');
 if(reduced.matches||textSpeed==='instant'){setFormattedText($('line'),a.line);finishTyping();}
 else tick();
}
async function advanceScene(){
 ensureAudio();
 if(activeFolioState){advanceActiveFolio();return;}
 const s=scene;if(!s||!s.ready)return;
 const a=s.lines[s.i];
 if(s.typing){
  s.typing=false;clearTimeout(charTimer);setFormattedText($('line'),a.line);
  if(!a._srAnnounced){
   a._srAnnounced=true;
   const lbl=a.speakerLabel||castOf(a.speaker).name;
   const srLine=stripDialogueMarkup(a.line);
   if($('line-sr'))$('line-sr').textContent=a.speaker==='system'?srLine:(lbl+': '+srLine);
  }
  $('next').setAttribute('aria-label',a?.choices?.length?'Choose an option below':'Continue dialogue');
  if(a?.choices?.length)$('scene-choices')?.querySelector?.('.scene-choice-btn')?.focus?.({preventScroll:true});
  return;
 }
 // Never silently auto-pick choice 0: focus the first choice and require explicit selection.
 if(a?.choices?.length){
  $('scene-choices')?.querySelector?.('.scene-choice-btn')?.focus?.({preventScroll:true});
  sfx.tick();
  return;
 }
 if(a?.waitForStarSidestep&&!a._sidestepDone){
  completeStarSidestep(-1);
 }
 setStarSidestepUI(false);
 sfx.tick();
 if(++s.i<s.lines.length){sceneLine();return;}
 if($('scene-choices'))$('scene-choices').hidden=true;
 showGritMapOverlay(false);
 removeA7Feather();
 scene=null;setHudForCutscene(false);s.done();
}

/* ---------- EXPLORATION (SF2 TOWN & CAMP ROAMING) ---------- */
const propSvg={
 fire:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="49" rx="18" ry="6" fill="#18100d" opacity=".6"/><path d="M18 48 L46 42 M18 42 L46 48" stroke="#5e3a24" stroke-width="5" stroke-linecap="round"/><path d="M32 14 C22 25 22 40 32 45 C42 40 42 25 32 14 Z" fill="#ff9e38" stroke="#24120c" stroke-width="2.5"/><path d="M32 24 C27 31 27 40 32 43 C37 40 37 31 32 24 Z" fill="#ffe77a"/></svg>'
};
const propGlintKind=p=>{
 if(!p||p.kind==='nestDoor'||p.kind==='fire'||p.id==='hub-fire')return null;
 if(p.kind==='flightPerch')return 'wind';
 if(p.loot||p.kind==='chest'||p.kind==='organic-feather')return 'loot';
 return 'lore';
};
const naturalPropSvg=(p,kind)=>{
 const id=String(p?.id||''),lbl=String(p?.label||''),tag=(id+' '+lbl).toLowerCase();
 if(kind==='wind'){
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
   '<ellipse cx="32" cy="48" rx="18" ry="6" fill="#0d1e28" opacity=".32"/>'+
   '<path d="M14 43 Q28 33 48 38" fill="none" stroke="#8adfff" stroke-width="2.2" stroke-linecap="round" opacity=".78"/>'+
   '<path d="M18 34 Q33 24 49 30" fill="none" stroke="#d4f5ff" stroke-width="1.7" stroke-linecap="round" opacity=".74"/>'+
   '<path d="M23 39 C26 33 34 32 37 36 C33 40 26 41 23 39 Z" fill="#7ab889" stroke="#2d5239" stroke-width="1.2"/>'+
   '<path d="M36 29 C39 24 46 24 48 28 C44 31 39 31 36 29 Z" fill="#9fd4a8" stroke="#2d5239" stroke-width="1.1"/>'+
   '<circle class="glint-mote-a" cx="27" cy="26" r="1.5" fill="#d9f6ff" opacity=".88"/>'+
   '<circle class="glint-mote-b" cx="42" cy="22" r="1.2" fill="#effbff" opacity=".82"/>'+
  '</svg>';
 }
 if(p?.kind==='organic-feather'||/feather|down|ch1-lore|empty-family-hollow/.test(tag)){
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
   '<ellipse cx="32" cy="47" rx="17" ry="5.5" fill="#121c14" opacity=".38"/>'+
   '<path d="M18 46 Q25 41 34 44 Q41 41 47 46 Q38 50 28 49 Z" fill="#46693f" opacity=".76"/>'+
   '<path d="M20 44 C24 31 35 22 46 20 C44 31 35 41 22 44 Z" fill="#f4ead5" stroke="#5e4630" stroke-width="1.5" stroke-linejoin="round"/>'+
   '<path d="M25 41 C30 33 37 27 44 23 C41 31 34 38 25 41 Z" fill="#dfc193" opacity=".85"/>'+
   '<path d="M18 46 Q31 34 45 21" fill="none" stroke="#6b4e35" stroke-width="1.6" stroke-linecap="round"/>'+
   '<path d="M29 31 L33 28 M34 27 L38 25 M27 36 L32 35" stroke="#8c694a" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>'+
   '<circle class="glint-mote-a" cx="24" cy="27" r="1.5" fill="#ffe98f" opacity=".9"/>'+
   '<circle class="glint-mote-b" cx="41" cy="25" r="1.2" fill="#fff7cc" opacity=".84"/>'+
  '</svg>';
 }
 if(kind==='loot'){
  if(/ch2-chest|hub-chest|desert|dunes|kuneer|oasis/.test(tag)){
   return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
    '<ellipse cx="32" cy="48" rx="19" ry="6" fill="#2a160e" opacity=".42"/>'+
    '<path d="M16 44 Q18 32 32 31 Q46 32 48 44 Q40 49 24 49 Z" fill="#9c7148" stroke="#4a2e1b" stroke-width="1.8"/>'+
    '<path d="M19 39 Q32 43 45 39 M21 44 Q32 47 43 44" fill="none" stroke="#6b4829" stroke-width="1.4" stroke-linecap="round"/>'+
    '<path d="M24 34 C25 27 31 25 33 32 C36 25 42 27 40 34 Z" fill="#7ca856" stroke="#314d22" stroke-width="1.4"/>'+
    '<path d="M14 46 Q24 40 35 45 L49 43 Q42 50 22 50 Z" fill="#b88658" stroke="#4a2e1b" stroke-width="1.4"/>'+
    '<circle class="glint-mote-a" cx="24" cy="24" r="1.6" fill="#ffe98f" opacity=".9"/>'+
    '<circle class="glint-mote-b" cx="40" cy="22" r="1.3" fill="#fff7cc" opacity=".85"/>'+
   '</svg>';
  }
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
   '<ellipse cx="32" cy="48" rx="19" ry="6.2" fill="#0e1911" opacity=".44"/>'+
   '<path d="M15 44 C16 33 25 29 33 30 C42 29 48 34 49 44 C43 49 21 49 15 44 Z" fill="#6d4c31" stroke="#382415" stroke-width="1.8"/>'+
   '<path d="M18 38 Q32 33 46 38 Q39 43 25 43 Z" fill="#8b6442" stroke="#382415" stroke-width="1.4"/>'+
   '<path d="M17 43 Q25 38 33 42 Q41 38 47 43" fill="none" stroke="#4b321e" stroke-width="1.5" stroke-linecap="round"/>'+
   '<path d="M16 38 Q22 31 30 35 Q36 30 43 35" fill="#4f7a43" stroke="#264020" stroke-width="1.3"/>'+
   '<path d="M28 33 C29 26 35 25 36 32 C39 26 44 28 41 34 Z" fill="#84b566" stroke="#2b4721" stroke-width="1.2"/>'+
   '<circle class="glint-mote-a" cx="23" cy="24" r="1.6" fill="#ffe98f" opacity=".92"/>'+
   '<circle class="glint-mote-b" cx="41" cy="23" r="1.3" fill="#fff7cc" opacity=".86"/>'+
  '</svg>';
 }
 if(p?.kind==='stone'||/stone|marker|tally/.test(tag)){
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
   '<ellipse cx="32" cy="48" rx="18" ry="5.8" fill="#0f1814" opacity=".42"/>'+
   '<path d="M17 46 L21 30 Q27 23 36 25 L45 33 L47 46 Q32 50 17 46 Z" fill="#6b776d" stroke="#343d36" stroke-width="1.8" stroke-linejoin="round"/>'+
   '<path d="M21 30 Q28 24 36 26 L42 32 Q33 35 23 33 Z" fill="#88968a" opacity=".88"/>'+
   '<path d="M19 32 Q26 26 33 30 Q38 27 43 32 Q34 36 21 35 Z" fill="#4f7845" stroke="#284223" stroke-width="1.2"/>'+
   '<path d="M29 38 A4 4 0 1 1 35 42 M27 41 L37 37" fill="none" stroke="#c8e2f5" stroke-width="1.4" stroke-linecap="round" opacity=".82"/>'+
   '<circle class="glint-mote-a" cx="37" cy="22" r="1.4" fill="#e8f3ff" opacity=".88"/>'+
  '</svg>';
 }
 if(/heap|track|scuff/.test(tag)){
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
   '<ellipse cx="32" cy="47" rx="18" ry="5.5" fill="#161310" opacity=".38"/>'+
   '<ellipse cx="26" cy="43" rx="7.5" ry="4.5" fill="#8b7e6e" stroke="#473f36" stroke-width="1.5"/>'+
   '<ellipse cx="37" cy="44" rx="6.8" ry="4.2" fill="#9e907f" stroke="#473f36" stroke-width="1.5"/>'+
   '<ellipse cx="32" cy="40" rx="6.2" ry="3.8" fill="#b3a492" stroke="#473f36" stroke-width="1.4"/>'+
   '<path d="M23 43 L28 41 M34 40 L39 42" stroke="#d8cbb8" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>'+
   '<circle class="glint-mote-a" cx="34" cy="27" r="1.4" fill="#e8f3ff" opacity=".85"/>'+
  '</svg>';
 }
 return '<svg viewBox="0 0 64 64" aria-hidden="true">'+
  '<ellipse cx="32" cy="47" rx="16" ry="5.2" fill="#101a13" opacity=".36"/>'+
  '<path d="M18 45 Q24 38 33 41 Q40 37 46 45 Q33 49 18 45 Z" fill="#4b7342" stroke="#263d21" stroke-width="1.4"/>'+
  '<path d="M23 42 C25 34 32 32 35 38 C38 33 44 35 42 42 Z" fill="#6f9c5e" stroke="#263d21" stroke-width="1.2"/>'+
  '<circle cx="29" cy="39" r="1.8" fill="#d4ecff" opacity=".9"/>'+
  '<circle cx="36" cy="41" r="1.4" fill="#e8f6ff" opacity=".86"/>'+
  '<circle class="glint-mote-a" cx="35" cy="26" r="1.4" fill="#e8f3ff" opacity=".88"/>'+
 '</svg>';
};
let exploreMoveMode='new';
let exploreCamMode=(activeShortcut==='owls'||activeShortcut==='pilot')?'wide':(readSavedCamPref()||'close');
const exploreCamRig=createCameraRig();
let pilotModeActive=false;
let pilotCompanionOverride=null;
const hasBrowserMotionLoop=()=>typeof requestAnimationFrame==='function'&&typeof HTMLElement==='function';
const isCloseCamActive=()=>exploreCamMode==='close'&&((mode==='explore'&&!scene)||(mode==='scene'&&!state&&zoneKeyOf()!=='familyNest'));
const useContinuousExplore=()=>hasBrowserMotionLoop()&&exploreMoveMode==='new'&&mode==='explore'&&!aggieEscortGoal();
const isSoloExplore=()=>{
 if(zoneKeyOf()==='tytoBough'&&!storyFlags.escapeComplete)return true;
 return pilotCompanionOverride!==null?!pilotCompanionOverride:Boolean(activeExplore().solo&&!storyFlags.escapeComplete);
};
const tinyPropSvg=body=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+body+'</svg>';
const detailArt={
 'hub-fire':tinyPropSvg('<ellipse cx="33" cy="48" rx="24" ry="7" fill="#713b2b" opacity=".55"/><path d="m9 49 9-8m24 1 13 7m-25 6 7 0" stroke="#58514a" stroke-width="6" stroke-linecap="round"/><path d="m20 48 24-8m-23-1 22 9" stroke="#764225" stroke-width="4" stroke-linecap="round"/><path d="m31 45q-13-7-5-18 1 7 6 7-4-8 7-19-3 8 4 17 6 10-5 13Z" fill="#f68b32" stroke="#8f4d32" stroke-width="1.7"/><path d="m32 43q-4-6 4-13 4 9 1 13z" fill="#ffdb84"/>')
};
const propTitle=p=>({
 'tyto-stone':'Star-carved stone','aggie-sleeping-ledge':'Sleeping ledge','ch1-lore':'Caught down feather','tyto-food':'Family food bowl','empty-family-hollow':'Family hollow','rescue-pocket':'Sheltered pocket','rescue-refuge':'Side refuge','ch1-nook':'Supply pouch','tyto-chest':'Twig chest','bark-fork':'Forked-post lookout','home-door':'Family hollow','hub-fire':'Campfire','hub-chest':'Driftwood stash','oasis-west-marker':'Western trail marker','nest-hearth-rest':'Warm nest moss','pebble-driftwood-log':'Fallen pine bough','canyon-scree-ledge':'Loose canyon scree'
})[p.id]||(p.label||p.id.replace(/-/g,' ').replace(/^./,c=>c.toUpperCase()));
const zoneKeyOf=()=>{
 const ex=activeExplore();
 return currentZoneKey||ex?.id||(ex===prologue?'prologue':ex===tytoWest?'tytoWest':ex===campBetweenChapters?'campBetweenChapters':'chapter');
};

function activeNpcsForZone(zk=zoneKeyOf(),ex=WORLD_ZONES?.[zk]||activeExplore()){
 let list=[];
 if(zk==='familyNest'&&!storyFlags.fallResolved){
  const ceremonyReady=canTriggerFirstMeatCeremony();
  list=[
   {id:'eglantine',x:6,y:2,dir:-1,approach:[5,2],role:'stargazer',dynamicLines:nestStarScene},
   ...((!storyFlags.tytoOpeningSeen||ceremonyReady)?[
    {id:'noctus',x:6,y:3,dir:-1,groundY:3.3,role:'watchful'},
    {id:'marella',x:4,y:2,dir:ceremonyReady?1:-1,drawX:!storyFlags.tytoOpeningSeen?3.92:4.15,drawY:!storyFlags.tytoOpeningSeen?2.34:2.42,groundY:!storyFlags.tytoOpeningSeen?2.34:2.42,role:'resting'}
   ]:[]),
   ...(ceremonyReady?[{id:'kludd',x:7,y:4,dir:-1,drawX:7.26,drawY:4.02,groundY:4.02,role:'restless'}]:[])
  ];
 }else if(zk==='familyNest'&&storyFlags.tytoEmptyHollowSeen&&storyFlags.eglantineReunited){
  list=[{id:'eglantine',x:6,y:2,dir:-1,role:'stargazer',lines:[
   {speaker:'eglantine',line:'It was a very small hole for a very big sky.'}
  ]}];
 }else if(zk==='prologue'){
  if(!storyFlags.fallResolved){
   const canDepart=canStartTytoDeparture();
   list=[
    {id:'plithiver',x:3,y:2,dir:-1,role:'listener',dynamicLines:tytoPlithiverWalkScene},
    {id:'kludd',x:10,y:2,dir:-1,role:'restless',isDepartureTrigger:canDepart,
     dynamicLines:()=>canDepart?null:(ACT1_SCENES?.H3?.kluddEarlyLines?ACT1_SCENES.H3.kluddEarlyLines(act1Ctx()):[])},
    ...(!storyFlags.firstMeatDone?[
     {id:'eglantine',x:6,y:3,dir:1,role:'stargazer',
      dynamicLines:()=>{
       if(storyFlags.errandDown&&storyFlags.errandMoss&&storyFlags.errandCone){
        return [{speaker:'eglantine',line:'You found everything! I’m keeping an eye on our star while Mum sets out the First Meat inside the hollow.'}];
       }
       if(talkMemory.has('eglantine')){
        return [{speaker:'eglantine',line:'See how clear it shines over the mossy fork? Go carefully, Soren—don’t step past the outer rim without looking.'}];
       }
       return [
        {speaker:'eglantine',line:'I hopped out to the bright gap where the fir needles aren’t in the way—look, my star is already waiting above the canopy!'},
        {speaker:'soren',line:'Stay where Da and Mum can see you, Egg. I’ll be right back from the boughs.'}
       ];
      }},
     {id:'noctus',x:10,y:5,dir:-1,role:'watchful',dynamicLines:()=>storyFlags.errandCone
      ?[{speaker:'noctus',line:'The pitch-cone is yours, Soren. Bring your bundles inside the hollow to your mother for First Meat.'}]
      :[{speaker:'noctus',line:'Your mother’s waiting by the east rim with your errands, Soren—and I’ll meet you up in the High Fir Boughs for proper branching!'}]},
     {id:'marella',x:12,y:5,dir:-1,role:'tending',dynamicLines:()=>ACT1_SCENES?.H3?ACT1_SCENES.H3.buildLines(act1Ctx()):tytoLegendScene()}
    ]:[])
   ];
  }
 }else if(zk==='tytoWest'){
  if(!storyFlags.fallResolved){
   list=[{id:'plithiver',x:5,y:3,dir:1,role:'listener',dynamicLines:tytoPlithiverWalkScene}];
  }else if(storyFlags.kuneerAmbushResolved&&!storyFlags.tytoPlithiverRecruited){
   list=[{id:'plithiver',x:5,y:3,dir:1,role:'listener',dynamicLines:tytoPlithiverPostScene}];
  }
 }else if(zk==='tytoHigh'){
  if(!storyFlags.fallResolved){
   list=[{id:'noctus',x:7,y:2,dir:-1,role:'watchful',dynamicLines:tytoLegendScene}];
  }
 }else if(zk==='tytoPebble'){
  if(!storyFlags.fallResolved){
   list=[{id:'fernwick',x:9,y:4,dir:-1,role:'watchful',dynamicLines:()=>ACT1_SCENES?.H7?ACT1_SCENES.H7.buildLines(act1Ctx()):(ex.exploreNpcs?.[0]?.lines||[])}];
  }
 }else if(zk==='chapter'||ex===chapter){
  if(!storyFlags.escapeComplete){
   const bpDef=(ex.exploreNpcs||[]).find(n=>n.id==='beanpole');
   const bx=bpDef&&traversable(ex.exploration[bpDef.y]?.[bpDef.x])?bpDef.x:9;
   const by=bpDef&&traversable(ex.exploration[bpDef.y]?.[bpDef.x])?bpDef.y:7;
   list=[
    {id:'grimble',x:6,y:6,dir:-1,role:'watchful',gift:'herb',dynamicLines:aggieGrimbleScenes},
    {id:'sorter',x:4,y:7,dir:1,role:'worker',variant:1,dynamicLines:()=>ACT1_SCENES?.A4?.sorterLines?ACT1_SCENES.A4.sorterLines(talkMemory.has('sorter')):[
     {speaker:'sorter',line:'Keep a piece of your own wondering tucked where the overseers cannot count it.'}
    ]},
    {id:'beanpole',x:bx,y:by,dir:-1,role:'resting',variant:2,dynamicLines:()=>ACT1_SCENES?.A4?.beanpoleLines?ACT1_SCENES.A4.beanpoleLines(talkMemory.has('beanpole')):[
     {speaker:'beanpole',line:'They called me Beanpole before I got tall. It’d be a pity to waste it now.'}
    ]},
    {id:'guard',x:10,y:1,dir:-1,role:'guard',
     lines:[{speaker:'guard',line:'Eyes down, hatchling. Keep to your sorting ledge and stay clear of the upper parapet.'}],
     doneLines:[{speaker:'guard',line:'Move along. The St. Aegolius watch misses nothing up here.'}]}
   ];
  }
 }else if(zk==='stAggiePits'){
  if(!storyFlags.escapeComplete){
   const sDef=(ex.exploreNpcs||[]).find(n=>n.id==='sorter');
   const bDef=(ex.exploreNpcs||[]).find(n=>n.id==='beanpole');
   const sOk=sDef&&traversable(ex.exploration[sDef.y]?.[sDef.x]);
   const bOk=bDef&&traversable(ex.exploration[bDef.y]?.[bDef.x]);
   list=[
    {id:'sorter',x:sOk?sDef.x:5,y:sOk?sDef.y:5,dir:1,role:'worker',variant:1,dynamicLines:()=>ACT1_SCENES?.A4?.sorterLines?ACT1_SCENES.A4.sorterLines(talkMemory.has('sorter')):[]},
    {id:'beanpole',x:bOk?bDef.x:9,y:bOk?bDef.y:5,dir:-1,role:'resting',variant:2,dynamicLines:()=>ACT1_SCENES?.A4?.beanpoleLines?ACT1_SCENES.A4.beanpoleLines(talkMemory.has('beanpole')):[]}
   ];
  }
 }else if(zk==='stAggieWatch'){
  if(!storyFlags.escapeComplete){
   if(!storyFlags.aggieWatchTruthDone&&ACT1_SCENES?.A6){
    list=[{id:'grimble',x:7,y:2,dir:-1,role:'watchful',dynamicLines:()=>{
     if(!storyFlags.aggiePitsShiftDone){
      return [
       {speaker:'grimble',line:'What are you two doing up on the watchtower parapet? Get back down the stairs—and head to the Pellet Pits to finish your sorting shift before the Overseer notices you’re missing.'},
       {speaker:'system',line:'Tactical Brief: Descend through the canyon stairs to the Pellet Pits at [7,6].'}
      ];
     }
     if(!storyFlags.aggieHomeTalkDone){
      return [
       {speaker:'grimble',line:'Too exposed up here right after a shift. Slip down to your sheltered sleeping ledge with Gylfie first, then come back quietly.'},
       {speaker:'system',line:'Tactical Brief: Return to the sleeping ledge at [3,2] to speak with Gylfie.'}
      ];
     }
     return ACT1_SCENES.A6.buildLines(act1Ctx());
    }}];
   }else{
    list=(ex.exploreNpcs||[]).map(n=>({...n,role:n.role||'watchful'}));
   }
  }
 }else if(zk==='campBetweenChapters'){
  const base=ex.exploreNpcs||[];
  const oasisList=storyFlags.kuneerAmbushResolved&&!base.some(n=>n.id==='twilight')
   ?[...base,{id:'twilight',x:5,y:5,dir:1,role:'resting',lines:[
     {speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'This Star-Mirror water almost shines as brightly as my plumage! Still—my gizzard stirs whenever the northern canyon winds blow over the sand.'},
     {speaker:'digger',line:'Good fire here too, though keep an ear on the western passes.'}
    ],doneLines:[
     {speaker:'twilight',line:'Whenever you want to talk Great Down steel—or challenge the ridge with me—just speak the word!'}
    ]}]
   :base;
  list=oasisList.map(n=>n.id==='brother'&&ACT1_SCENES?.C7?.barnabusLines?{
   ...n,role:'resting',dynamicLines:()=>ACT1_SCENES.C7.barnabusLines(talkMemory.has('brother'))
  }:{...n,role:n.role||'resting'});
 }else if(zk==='chapter2'||ex===chapters[1]){
  list=(ex.exploreNpcs||[]).map(n=>n.dynamic==='burrowGuide'&&storyFlags.kuneerAmbushResolved?{
   ...n,role:'watchful',lines:[{speaker:'digger',line:'A bit of sand came in, but both my doors open. That’s more than I could say before we met.'}],
   doneLines:[{speaker:'digger',line:'The wind will take the tracks. The burrow will keep.'}]
  }:{...n,role:n.role||'watchful'});
 }else if(zk==='chapter3'||zk==='treeCanopy'){
  const base=ex.exploreNpcs||[];
  const treeRole=id=>id==='twilight'?'guard':(id==='otulissa'||id==='bubo')?'worker':id==='primrose'?'helper':'watchful';
  if(storyFlags.act2Started&&!storyFlags.act2EzylrybRescued){
   list=base.filter(n=>n.id!=='ezylryb').map(n=>{
    if(zk==='chapter3'&&n.id==='otulissa'){
     return {...n,role:treeRole(n.id),dynamicLines:()=>buildAct2Lines('forbiddenBook')};
    }
    return {...n,role:n.role||treeRole(n.id)};
   });
   if(zk==='chapter3'){
    list.push({id:'eglantine',x:9,y:4,dir:-1,role:'stargazer',dynamicLines:()=>buildAct2Lines('eglantineHub')});
   }
  }else if(zk==='chapter3'&&storyFlags.act2EzylrybRescued){
   list=base.map(n=>{
    if(n.id==='ezylryb'){
     return {...n,role:treeRole(n.id),dynamicLines:()=>{
      if(!storyFlags.act2PostRescueSeen)return buildAct2Lines('postRescueCouncil');
      if(storyFlags.siegeComplete){
       return [{
        speaker:'ezylryb',
        line:'The Great Tree stands, Soren. Rest, visit Bubo’s forge, and fly wherever the Band is needed.',
        choices:[
         {label:'The Rite of the Chaws',onChoose:()=>{storyFlags._openPromotionRite=true;}},
         {label:'Just checking in',lines:[{speaker:'ezylryb',line:'Good. Keep your wings loose.'}]}
        ]
       }];
      }
      const bandIds=['soren','gylfie','digger','twilight','otulissa','primrose','eglantine'];
      const roster=explorePartyList();
      const anyUnderLv6=bandIds.some(id=>{
       const u=roster.find(p=>p.id===id)||carriedHeroes?.find(p=>p.id===id);
       return (u?.lv??4)<6;
      });
      return [{
       speaker:'ezylryb',
       line:'Hold the outer roosts sharp, Soren. Pure One scouts are probing Hoolemere mist tonight—when you give the word, I sound the horn-bough.',
       choices:[
        {label:'The Rite of the Chaws',onChoose:()=>{storyFlags._openPromotionRite=true;}},
        {
         label:'Answer the horn',
         onChoose:()=>{if(!anyUnderLv6)storyFlags._launchSiegeHorn=true;},
         lines:anyUnderLv6?[
          {
           speaker:'system',hidePortrait:true,
           line:'This is the last flight. The Band may not be ready. Answer the horn anyway?',
           choices:[
            {label:'Yes',onChoose:()=>{storyFlags._launchSiegeHorn=true;}},
            {label:'Not yet',lines:[{speaker:'ezylryb',line:'Good sense. See Bubo at the forge, check your feathers, and come back when the Band is ready.'}]}
           ]
          }
         ]:[]
        },
        {label:'Not yet',lines:[{speaker:'ezylryb',line:'Then sharpen your talons and come back when you are ready.'}]}
       ]
      }];
     }};
    }
    if(n.id==='otulissa'){
     return {...n,role:treeRole(n.id),dynamicLines:()=>[
      {speaker:'otulissa',line:'I’ve posted fleck readings at every watch perch along Hoolemere Sound. Let Kludd’s masked vanguard learn that our compasses stay true!'}
     ]};
    }
    return {...n,role:n.role||treeRole(n.id)};
   });
   list.push({id:'eglantine',x:9,y:4,dir:-1,role:'stargazer',lines:[
    {speaker:'eglantine',line:'Ezylryb’s wing feathers are mended and Bubo’s hearth is roaring! Everybody in Council Hollow is ready for the Siege!'}
   ]});
   list.push({id:'gylfie',x:4,y:5,dir:1,role:'stargazer',lines:[
    {speaker:'gylfie',line:'The stars over Hoolemere are clearer than they’ve been since we left Kuneer. Whenever you’re ready to fly, Soren, say the word.'}
   ]});
   if(!storyFlags.ch6Started&&getPersonalQuestState(storyFlags,'otulissa')==='active'){
    list.push({id:'strix_struma',x:6,y:3,dir:1,role:'watchful',lines:[
     {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'The braziers are lit in the old stores, young ones. Are you ready for the fleck-storm test?'}
    ]});
   }
  }else{
   list=base.map(n=>({...n,role:n.role||treeRole(n.id)}));
  }
 }else{
  const defaultRole=id=>id==='guard'?'guard':(id==='brother'||id==='beanpole')?'resting':(id==='bubo'||id==='sorter')?'worker':'watchful';
  list=(ex.exploreNpcs||[]).map(n=>({...n,role:n.role||defaultRole(n.id)}));
 }
 return list.filter(n=>!vanishedNpcs.has(n.id)).map(n=>{
  if(zk===npcWalkerZoneKey&&npcWalkers.has(n.id)){
   const w=npcWalkers.get(n.id);
   return {...n,x:w.x,y:w.y,heading:w.heading,dir:headingToDir(w.heading,n.dir??-1)};
  }
  return n;
 });
}
function activeNpcs(){
 return activeNpcsForZone(zoneKeyOf(),activeExplore());
}
const npcLastEmoteTime=new Map();
const npcLastBarkTime=new Map();
let lastProximityCheckTs=0;
const NPC_AMBIENT_BARKS={
 bubo:["Mind the forge embers, owlet!","Coal's burning bright today.","Good iron takes a patient hammer."],
 ezylryb:["Keep your wingtips level, Soren.","Feel the hollow's draft in your gizzard.","A true Guardian reads the wind."],
 eglantine:["Soren, look at the high boughs!","Did you find a moss feather?","The night air smells like fir needles!"],
 twilight:["A ballad for the road, perhaps?","My wings thirst for open skies!","Hark to the song of the stars!"],
 digger:["Soft sand underfoot—mind your step.","That's rather worth thinking through.","Keep your talons sharp, Soren."],
 otulissa:["The barometric draft is most intriguing.","Note the thermal updraft from the south.","The Kraal scrolls speak of this wind."],
 primrose:["Flight lanes clear to the canopy!","Keep up your speed!","Eyes sharp on the horizon!"],
 grimble:["Keep your head low out of the moon.","Quiet talons—listen closely.","Not every guard has forgotten the old ways."],
 guard:["Keep moving, owlet.","Eyes front—no whispering.","Numbers only in line."],
 overseer:["Back to the pellet trays!","No talking on the pit floor."],
 registrar:["State your number, owlet.","Keep the intake line moving."],
 attendant:["Eyes on the moon above.","No glancing to the ledges."],
 raider:["Keep moving through the pass.","No stragglers in the canyon!"],
 jutt:["Keep your eyes on the stone.","Nothing gets past this post."],
 jatt:["Move along or taste our talons.","The canyon pass is ours."],
 fernwick:["Mind the hollow draft, young ones.","Good to see you out on the bough.","Peace upon your nest tonight."],
 brother:["Glaux watch over your wingbeats.","The embers guide our path.","Seek wisdom in the quiet."],
 sorter:["Sorting... always sorting pellets.","So many flecks of stone...","Keep your head down."],
 beanpole:["Heavy trays tonight...","Watch the moonbeam by the arch.","Don't draw the overseer's eye."],
 captive:["What number was I again...?","Don't look up at the full moon..."],
 traveler:["Even the desert wrens keep low in Kuneer.","Sand-winds carry raiders from the east."],
 puffin:["Ahoy! Salt spray on the wind!","The northern swells are lively tonight!","Mind the hot cinders up the bluff!"],
 puffin_navigator:["Brrr—mind that blue sea-ice!","Polaris shines right through the flurry!","Don't slip into the mackerel!"],
 glaux_scout:["Skua wings over the outer pack-ice.","Keep to the leeward ice ridge.","Frost-Beak's patrols watch the floes."],
 noctus:["Spread those wings wide, Soren.","Listen to the rhythm of the firs."],
 marella:["Stay close to the home bough, little ones.","Be mindful of the sheer drop."],
 kludd:["Don't think you can climb higher than me.","Hmph—watch where you step."],
 bramble:["Bet I can hop that root faster!","My talons are ready for a scuffle!"],
 finch:["Wait up, Bramble!","Did you hear that rustle in the moss?"]
};
function hasChildWithClass(node,cls){
 if(!node?.children)return false;
 for(const ch of Array.from(node.children)){
  if(ch.classList?.contains?.(cls))return true;
 }
 return false;
}
function clearAllNpcBubbles(){
 for(const n of Object.values(nodes)){
  if(!n?.children)continue;
  for(const ch of [...Array.from(n.children)]){
   if(ch.classList?.contains?.('npc-emote-bubble')||ch.classList?.contains?.('npc-bark-bubble'))ch.remove?.();
  }
 }
}
function triggerNpcEmote(npcId,icon='!'){
 const node=nodes[npcId];
 if(!node||reduced.matches||hasChildWithClass(node,'npc-emote-bubble'))return;
 const el=document.createElement('div');
 el.className='npc-emote-bubble';
 el.textContent=icon;
 node.append(el);
 setTimeout(()=>el.remove?.(),1800);
}
function triggerNpcBark(npcId,text){
 const node=nodes[npcId];
 if(!node||reduced.matches||hasChildWithClass(node,'npc-bark-bubble')||scene)return;
 const el=document.createElement('div');
 el.className='npc-bark-bubble';
 el.textContent=text;
 node.append(el);
 setTimeout(()=>el.remove?.(),3600);
}
function checkNpcProximityInteractions(px,py){
 if(mode!=='explore'||scene||locked)return;
 if(typeof checkEncounterPatrolInteraction==='function'&&checkEncounterPatrolInteraction())return;
 const now=Date.now();
 const npcs=activeNpcs();
 for(const n of npcs){
  const w=(n.id&&zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(n.id):null;
  const nx=(w&&Number.isFinite(w.renderX))?w.renderX:n.x;
  const ny=(w&&Number.isFinite(w.renderY))?w.renderY:n.y;
  const d=Math.hypot(nx-px,ny-py);
  const baseId=(n.id||'').replace(/\d+$/,'');
  const node=nodes[n.id];
  if(d<=1.35){
   const lastBark=npcLastBarkTime.get(n.id)||0;
   const pool=NPC_AMBIENT_BARKS[n.id]||NPC_AMBIENT_BARKS[baseId]||null;
   if(pool&&pool.length&&now-lastBark>=22000){
    npcLastBarkTime.set(n.id,now);
    npcLastEmoteTime.set(n.id,now);
    if(node?.children){
     for(const ch of [...Array.from(node.children)]){
      if(ch.classList?.contains?.('npc-emote-bubble'))ch.remove?.();
     }
    }
    const bark=pool[Math.floor(Math.random()*pool.length)];
    triggerNpcBark(n.id,bark);
    continue;
   }
  }
  if(d<=1.95&&!hasChildWithClass(node,'npc-bark-bubble')){
   const lastEmote=npcLastEmoteTime.get(n.id)||0;
   if(now-lastEmote>=14000){
    npcLastEmoteTime.set(n.id,now);
    const friendly=['bubo','digger','twilight','otulissa','primrose','eglantine','marella','noctus','finch','bramble','puffin','puffin_navigator'];
    const mentor=['ezylryb','grimble','fernwick','brother','traveler','glaux_scout'];
    const sentry=['guard','raider','jutt','jatt','overseer','registrar','attendant','frost_beak','skua'];
    const icon=friendly.includes(baseId)?(Math.random()<0.5?'♪':'!'):mentor.includes(baseId)?'...':sentry.includes(baseId)?'!':'...';
    triggerNpcEmote(n.id,icon);
   }
  }
 }
}
globalThis.triggerNpcEmote=triggerNpcEmote;
globalThis.triggerNpcBark=triggerNpcBark;
globalThis.clearAllNpcBubbles=clearAllNpcBubbles;
globalThis.checkNpcProximityInteractions=checkNpcProximityInteractions;
function oasisCompanionLines(){
 if(storyFlags.aggieRescueDone&&!storyFlags.aggieRescueOasisAck)return [
  {speaker:'gylfie',line:'I keep trying to picture an owl sleeping sideways. I hope it was comfortable.',onShow:()=>{storyFlags.aggieRescueOasisAck=true;}},
  {speaker:'soren',line:'I’m glad we stopped.'}
 ];
 if(storyFlags.kuneerAmbushResolved)return [
  {speaker:'gylfie',line:'West to your hollow, or east through the burrows toward Hoolemere. We have a choice now.'}
 ];
 return [
  {speaker:'gylfie',line:'There’s water and a fire. Eat if you can. We’ll take the east trail when you’re ready.'},
  {speaker:'soren',line:'Will you stay while I get warm?'},
  {speaker:'gylfie',line:'I wasn’t going anywhere.'}
 ];
}
async function talkToOasisGylfie(){
 actor('soren',xp.x,xp.y,{active:true,dir:gf.x<xp.x?-1:gf.x>xp.x?1:-1});
 actor('gylfie',gf.x,gf.y,{dir:xp.x<gf.x?-1:xp.x>gf.x?1:1});
 panCamera((xp.x+gf.x)/2,(xp.y+gf.y)/2);
 await showMidExplore(oasisCompanionLines());
 exploreUI();
}

function activePropsForZone(zk=zoneKeyOf(),ex=WORLD_ZONES?.[zk]||activeExplore()){
 if(zk==='familyNest'&&storyFlags.fallResolved){
  return [
   {id:'empty-family-hollow',kind:'lore',x:5,y:2,dynamicLines:()=>{
    if(!storyFlags.kuneerAmbushResolved){
     // A1-HM-08 · A first look, too soon
     return [
      {speaker:'soren',line:'Eglantine’s little feather is still here.',onShow:()=>{storyFlags.tytoEarlyLookSeen=true;}},
      {speaker:'gylfie',line:'We can come back when we know the way out.',choices:[
       {label:'Stay a little',lines:[]},
       {label:'Return to the route',onChoose:()=>{storyFlags._returnToOasis=true;},lines:[]}
      ]}
     ];
    }
    if(!storyFlags.tytoEmptyHollowSeen){
     // A1-HM-09 · The Empty Hollow
     return [
      {speaker:'soren',line:'Eglantine used to sit right there, at that little hole in the bark.'},
      {speaker:'gylfie',line:'What was she looking at?'},
      {speaker:'soren',line:'One star. If I stood in the way, she’d make me duck.'},
      {speaker:'soren',line:'I thought I’d see her when she woke up.'},
      {speaker:'gylfie',line:'I’ll be right outside.'},
      {speaker:'soren',line:'Could you stay in here instead?'},
      {speaker:'gylfie',line:'Yes.',onShow:()=>{storyFlags.tytoEmptyHollowSeen=true;addChronicle('Homecoming: Returned to the Empty Hollow in Tyto Forest.');}}
     ];
    }
    // A1-HM-15 · Quiet return lines
    if(storyFlags.eglantineReunited){
     return [
      {speaker:'eglantine',line:'Everything used to be closer together.'},
      {speaker:'soren',line:'So did we.'}
     ];
    }
    return [
     {speaker:'soren',line:'I think I’ll leave the feather where it is.'}
    ];
   }}
  ];
 }
 if(zk==='familyNest'&&storyFlags.tytoOpeningSeen&&!storyFlags.fallResolved){
  return [
   {id:'nest-hearth-rest',kind:'lore',x:2,y:4,label:'Warm nest moss',onInteract:()=>restAtNestSanctuary()}
  ];
 }
 if(zk==='prologue'){
  return [
   {id:'home-door',kind:'nestDoor',x:2,y:3,enterBough:true,label:'Climb root steps up to Home Bough'},
   {id:'tyto-chest',kind:'chest',x:1,y:5,loot:'herb',
    dynamicLines:()=>ACT1_SCENES?.H3?.twigChestLines?ACT1_SCENES.H3.twigChestLines(openedProps.has('tyto-chest')):[
     {speaker:'soren',line:'My twig chest! Mum left a Healing Herb under my blue jay feather.'}
    ]},
   ...(!storyFlags.fallResolved?[{id:'tyto-food',kind:'lore',x:11,y:1,
    dynamicLines:()=>ACT1_SCENES?.H4?ACT1_SCENES.H4.buildLines(act1Ctx()):[
     {speaker:'soren',line:'That’s an awfully little piece for Kludd.'}
    ]}]:[]),
   {id:'tyto-stone',kind:'stone',x:3,y:5,
    dynamicLines:()=>{
     storyFlags.secretItems=storyFlags.secretItems||{};
     storyFlags.secretItems.eglantine_star_stone=true;
     return ACT1_SCENES?.H3?.starStoneLines?ACT1_SCENES.H3.starStoneLines():[
      {speaker:'soren',line:'An old mossy stone carved with stars beside the forest brook...'}
     ];
    }}
  ];
 }
 if(zk==='tytoWest'){
  const base=[...(ex.exploreProps||[])];
  if(storyFlags.kuneerAmbushResolved){
   base.push({
    id:'branch-creak-marker',kind:'lore',x:10,y:4,dynamicLines:()=>{
     storyFlags.tytoBranchFeetSeen=true;
     addChronicle('Two short creaks came from the bark nook. It may be worth a look.');
     return [
      {speaker:'twilight',line:'Something’s under us.'},
      {speaker:'soren',line:'Not under. In the branch.'},
      {speaker:'digger',line:'The little one that crosses the big one?'},
      ...(storyFlags.tytoPlithiverCreakHeard?[
       {speaker:'soren',line:'Yes. I know this sound.'}
      ]:[
       {speaker:'soren',line:'It keeps happening after the wind stops.'},
       {speaker:'digger',line:'Then let’s listen with our feet.'}
      ]),
      {speaker:'system',line:'Chronicle: Two short creaks came from the bark nook. It may be worth a look.'}
     ];
    }
   });
  }
  if(storyFlags.tytoPlithiverRecruited){
   base.push({
    id:'plithiver-nook',kind:'lore',x:5,y:3,lines:[
     {speaker:'plithiver',line:'Don’t wait on my account. I remember it well enough.'}
    ]
   });
  }
  return base;
 }
 if(zk==='tytoHigh'){
  return [
   {id:'bark-fork',kind:'lore',x:8,y:3,dynamicLines:()=>{
    if(!storyFlags.flightUnlocked||!storyFlags.kuneerAmbushResolved){
     if(!storyFlags.tytoShortEarSeen){
      storyFlags.tytoShortEarSeen=true;
      return [
       {speaker:'soren',line:'Look at the two forked posts up ahead. One of them has one short ear.'},
       ...(!storyFlags.fallResolved?[
        {speaker:'kludd',line:'Are you going to stand there naming the tree a piece at a time?'},
        {speaker:'soren',line:'Just the bits I want to find again.'}
       ]:[])
      ];
     }
     return [{speaker:'soren',line:'The wind twists between the posts. That must be where the high crossing starts.'}];
    }
    if(!storyFlags.tytoBarkRemembered){
     // A1-HM-13 · Two ears in the bark
     return [
      {speaker:'gylfie',line:'See the pale wind curling between those forked posts? That’s where the high crossing starts.',choices:[
       {label:'Remember the branch',onChoose:()=>{
        storyFlags.tytoBarkRemembered=true;
        addChronicle('The Branch Above Home · In High Fir Boughs, the high crossing starts between the two forked posts.');
       },lines:storyFlags.tytoLegendHeard?[
        {speaker:'soren',line:'Two from the branch. One from below.'},
        {speaker:'gylfie',line:'Are you waiting for someone?'},
        {speaker:'soren',line:'No. I wanted to know how it sounded up here.'},
        {speaker:'gylfie',line:'How does it sound?'},
        {speaker:'soren',line:'Smaller than I thought. Still enough.'},
        {speaker:'system',line:'Chronicle: “The Branch Above Home” recorded.'}
       ]:[
        {speaker:'soren',line:'Father used to say, “Soren, mind your toes.”'},
        {speaker:'gylfie',line:'Is that what he said before you left the nest?'},
        {speaker:'soren',line:'Yes. I wish he could see us here.'},
        {speaker:'system',line:'Chronicle: “The Branch Above Home” recorded.'}
       ]},
       {label:'Keep walking',lines:[]}
      ]}
     ];
    }
    return [{speaker:'gylfie',line:'You don’t have to ask me. I know the way back from here.'}];
   }},
   {id:'fir-cone-stash',kind:'lore',x:3,y:2,lines:[
    {speaker:'soren',line:'A cache of high fir cones wedged into the bark. Fresh pitch smells like sunrise.'}
   ]},
   ...(ex.exploreProps||[]).filter(p=>p.id!=='bark-fork'&&p.id!=='fir-cone-stash')
  ];
 }
 if(zk==='tytoPebble'){
  return [
   {id:'pebble-water',kind:'lore',x:9,y:3,dynamicLines:()=>ACT1_SCENES?.H7?.waterlineReflectionLines?ACT1_SCENES.H7.waterlineReflectionLines():[
    {speaker:'soren',line:'I can see the underside of our branch from here.'},
    {speaker:'soren',line:'From home I only see the top.'}
   ]},
   {id:'pebble-driftwood-log',kind:'lore',x:11,y:5,label:'Fallen pine bough',dynamicLines:()=>{
    if(storyFlags.worldConsequences?.pebbleBridgeLaid){
     return [
      {speaker:'soren',line:'The mossy pine bough is wedged firmly across the lower brook now—I can walk straight between the east and west docks.'}
     ];
    }
    return [
     {speaker:'soren',line:'A long, weathered pine bough is caught in the east reeds—just wide enough to span the narrow brook between the wooden docks.',choices:[
      {label:'Nudge the bough across the lower brook [7,6]',onChoose:()=>{
       const {newlyRecorded}=recordWorldConsequence(storyFlags,'pebbleBridgeLaid');
       if(newlyRecorded)addChronicle('World Ripple: Nudged a fallen pine bough across the Pebble Bank brook, linking both wooden docks.');
       storyFlags._refreshPebbleBridge=true;
      },lines:[
       {speaker:'soren',line:'Hnnnh—there! With a splash, the mossy pine settles right across the gap between the east and west dock planks!'},
       {speaker:'system',line:'World Ripple: Lower brook crossing [7,6] is now open! You can walk directly across the docks.'}
      ]},
      {label:'Leave it resting in the reeds',lines:[
       {speaker:'soren',line:'I’ll leave the bough where it lies for now.'}
      ]}
     ]}
    ];
   }},
   ...(ex.exploreProps||[])
  ];
 }
 if(zk==='tytoFloor'){
  const [hx,hy]=ex.rootHollow||[10,3];
  const extra=(ex.exploreProps||[]).filter(p=>p.id!=='floor-root-hollow');
  return [
   {id:'floor-root-hollow',kind:'lore',label:'White-tipped root hollow',x:hx,y:hy,onInteract:()=>triggerTytoFloorCapture()},
   ...extra
  ];
 }
 if(zk==='chapter'||ex===chapter){
  if(!storyFlags.escapeComplete){
   return [
    {id:'aggie-sleeping-ledge',kind:'lore',x:3,y:2,passable:true,dynamicLines:aggieSleepingLedgeAndMoonScene},
    {id:'rescue-pocket',kind:'lore',x:3,y:1,dynamicLines:aggieRescuePocketScene},
    {id:'rescue-refuge',kind:'lore',x:10,y:6,dynamicLines:aggieRescueRefugeScene},
    ...(ex.exploreProps||[])
   ];
  }
  return [
   {id:'practice-shelf',kind:'lore',x:6,y:6,lines:[
    {speaker:'soren',line:'The little feather always went right to the ceiling.'},
    {speaker:'gylfie',line:'He used to catch it before it did.'}
   ],doneLines:[
    {speaker:'system',line:'The current still rises here.'}
   ]},
   {id:'clay-tally',kind:'lore',x:2,y:4,lines:[
    {speaker:'system',line:'Water got into the clay. Whatever was written here has run together.'},
    {speaker:'gylfie',line:'Yours I can remember.'},
    {speaker:'soren',line:'My number?'},
    {speaker:'gylfie',line:'No, Soren.'}
   ],doneLines:[
    {speaker:'system',line:'A thumb-sized hollow in the clay.'}
   ]},
   {id:'blocked-notch',kind:'lore',x:11,y:2,lines:[
    {speaker:'system',line:'Only a strip of sky shows through the notch.'},
    {speaker:'gylfie',line:'We can leave this one quiet.'}
   ],doneLines:[
    {speaker:'system',line:'The wind comes through. There is no way down here.'}
   ]},
   {id:'rescue-pocket',kind:'lore',x:3,y:1,dynamicLines:aggieRescuePocketScene},
   {id:'rescue-refuge',kind:'lore',x:10,y:6,dynamicLines:aggieRescueRefugeScene},
   ...(ex.exploreProps||[])
  ];
 }
 if(zk==='stAggieWatch'){
  return [
   {id:'watch-overlook',kind:'lore',x:7,y:5,dynamicLines:()=>{
    if(!storyFlags.aggieRescueClueWatch){
     const pitsFirst=storyFlags.aggieRescueCluePits;
     storyFlags.aggieRescueClueWatch=true;
     addChronicle('One More Shadow · Optional. Someone is hiding on the escape ledges.');
     return [
      {speaker:'gylfie',line:'See that feather?'},
      {speaker:'soren',line:'I thought it was grass.'},
      {speaker:'gylfie',line:'Grass doesn’t duck when somebody looks at it. Watch the ledge now.'},
      {speaker:'system',line:'From the raised notch, Gylfie can see when the lookout turns away.'},
      ...(pitsFirst?[
       {speaker:'soren',line:'Same ledge as the little tracks. We can reach it up here, too.'},
       {speaker:'system',line:'Raised path marked.'}
      ]:[
       {speaker:'system',line:'Journal: One More Shadow · Optional. Someone is hiding on the escape ledges. Find the pocket below the watchtower.'}
      ])
     ];
    }
    return [{speaker:'system',line:'Raised path noted. Return to the sheltered pocket to begin the escort.'}];
   }},
   {id:'canyon-scree-ledge',kind:'lore',x:11,y:5,label:'Loose canyon scree',dynamicLines:()=>{
    if(storyFlags.worldConsequences?.canyonPatrolDistracted){
     return [
      {speaker:'gylfie',line:'The outer scree slope is already stirred up—the eastern watch guard keeps glancing the wrong way.'}
     ];
    }
    return [
     {speaker:'gylfie',line:'A stack of loose sandstone scree sits right above the outer patrol switchback. If we tip a pebble cascade down the far side, the guards below will turn away from our escape cleft.',choices:[
      {label:'Nudge loose scree down the outer slope',onChoose:()=>{
       const {newlyRecorded}=recordWorldConsequence(storyFlags,'canyonPatrolDistracted');
       if(newlyRecorded)addChronicle('World Ripple: Rolled loose sandstone scree off St. Aggie Watchtower, throwing off the midnight patrol rhythm.');
      },lines:[
       {speaker:'soren',line:'Easy... tap—clatter—there they go down the outer face!'},
       {speaker:'gylfie',line:'Hear that guard muttering below? When we make our run, the eastern lookout will be facing the wrong way.'},
       {speaker:'system',line:'World Ripple: Watchtower Scree Distraction active (Guard 3 starts Canyon Escape distracted Round 1).'}
      ]},
      {label:'Keep the ledge silent',lines:[
       {speaker:'soren',line:'Better stay quiet until we’re sure.'}
      ]}
     ]}
    ];
   }},
   ...(ex.exploreProps||[])
  ];
 }
 if(zk==='stAggiePits'){
  const heapIds=['pits-heap-1','pits-heap-2','pits-heap-3'];
  const heapCoords=[[4,5],[7,5],[10,5]];
  const heaps=heapCoords.map(([hx,hy],idx)=>({
   id:heapIds[idx],kind:'lore',label:'Pellet heap '+(idx+1),x:hx,y:hy,
   dynamicLines:()=>{
    if(storyFlags.escapeComplete||storyFlags.aggiePitsShiftDone){
     return [{speaker:'soren',line:'All three pellet heaps are sorted into neat bone rows. No reason to linger under the Overseer’s glare.'}];
    }
    if(!openedProps.has(heapIds[idx]))openedProps.add(heapIds[idx]);
    const doneCount=heapIds.filter(id=>openedProps.has(id)).length;
    if(doneCount>=3&&ACT1_SCENES?.A4){
     return ACT1_SCENES.A4.buildLines(act1Ctx());
    }
    return ACT1_SCENES?.A4?.heapLines?ACT1_SCENES.A4.heapLines(doneCount):[
     {speaker:'system',line:'Pellet heap sorted ('+doneCount+'/3).'}
    ];
   }
  }));
  return [
   ...heaps,
   {id:'pits-scuffs',kind:'lore',x:5,y:3,dynamicLines:()=>{
    if(!storyFlags.aggieRescueCluePits){
     const watchFirst=storyFlags.aggieRescueClueWatch;
     storyFlags.aggieRescueCluePits=true;
     addChronicle('One More Shadow · Optional. Small tracks lead back to the escape ledges.');
     return [
      {speaker:'soren',line:'Look how the dust is combed back, there and there.'},
      {speaker:'gylfie',line:'One little toe drags. Follow that line. It goes all the way behind the wall.'},
      {speaker:'soren',line:'There’s room to walk under the lip.'},
      ...(watchFirst?[
       {speaker:'gylfie',line:'There’s our way around the guard. It’s longer, but we won’t have to guess.'},
       {speaker:'system',line:'Covered path marked.'}
      ]:[
       {speaker:'system',line:'Journal: One More Shadow · Optional. Small tracks lead back to the escape ledges. Look for a pocket above the pits.'}
      ])
     ];
    }
    return [{speaker:'system',line:'Covered path noted. Return to the sheltered pocket to begin the escort.'}];
   }},
   {id:'pits-sorting-nook',kind:'lore',x:9,y:3,dynamicLines:()=>{
    if(!storyFlags.aggieRescueFleckFound){
     storyFlags.aggieRescueFleckFound=true;
     addChronicle('Evidence kept: Unidentified fleck found in the St. Aggie sorting dust.');
     return [
      {speaker:'soren',line:'Something little caught in my down.'},
      {speaker:'gylfie',line:'Tip it onto that leaf.'},
      {speaker:'soren',line:'There. Can you tell what it is?'},
      {speaker:'gylfie',line:'No. Fold the leaf over. We can look in better light.'},
      {speaker:'system',line:'Evidence kept: Unidentified fleck.'}
     ];
    }
    return [{speaker:'system',line:'Only sorting dust remains in the groove.'}];
   }},
   ...(ex.exploreProps||[])
  ];
 }
 if(zk==='campBetweenChapters'){
  return [
   {id:'oasis-west-marker',kind:'lore',x:1,y:2,dynamicLines:()=>{
    if(storyFlags.kuneerAmbushResolved&&!storyFlags.tytoEmptyHollowSeen){
     addChronicle('Tyto route: Oasis → outer ledges → Home Hollow.');
     return [
      {speaker:'soren',line:'Which trail brings us back to Tyto?'},
      {speaker:'gylfie',line:'West to the outer ledges. Then take the lower opening. We’re not going back through the academy.'},
      {speaker:'system',line:'Chronicle: Tyto route: Oasis → outer ledges → Home Hollow.'}
     ];
    }
    if(!storyFlags.aggieRescueDone){
     if(storyFlags.aggieRescueMet){
      return [
       {speaker:'soren',line:'That shelf had a roof at the far end. Could we come at it from outside?'},
       {speaker:'gylfie',line:'Yes. The west path comes in below the guard.'},
       {speaker:'system',line:'Return to the ledges if you wish. The onward route remains open.'}
      ];
     }
     if(storyFlags.aggieRescueClueWatch||storyFlags.aggieRescueCluePits){
      return [
       {speaker:'gylfie',line:'That little ledge we marked is on this side of the canyon now. The west path runs right under it.'},
       {speaker:'system',line:'Return to the ledges if you wish. The onward route remains open.'}
      ];
     }
     return [
      {speaker:'system',line:'West: outer canyon ledges. Small tracks cross the dust beside the path.'},
      {speaker:'system',line:'Return to the ledges if you wish. The onward route remains open.'}
     ];
    }
    return [
     {speaker:'soren',line:'I want to see where we flew out. I don’t want to go back in.'},
     {speaker:'gylfie',line:'Looking doesn’t mean going in.'}
    ];
   }},
   ...(ex.exploreProps||[])
  ];
 }
 if(zk==='chapter2'||ex===chapters[1]){
  return [
   {id:'ch2-chest',kind:'chest',x:2,y:2,loot:'herb',lines:[
    {speaker:'gylfie',line:'A woven yucca basket tucked beneath the shade of this saguaro!'},
    {speaker:'soren',line:'Fresh desert Healing Herbs inside! Somebody left supplies for wandering owls.'}
   ],doneLines:[
    {speaker:'soren',line:'Only warm desert grit inside the yucca basket now.'}
   ]},
   {id:'ch2-tracks',kind:'lore',x:12,y:6,dynamicLines:()=>storyFlags.kuneerAmbushResolved?[
    {speaker:'digger',line:'Those are our marks. I thought the wind would have taken them.'},
    {speaker:'gylfie',line:'It took the footprints, not the stones.'}
   ]:[
    {speaker:'soren',line:'Deep, jagged claw marks pressed into the crust of the salt pan.'},
    {speaker:'gylfie',line:'Heavy sentries landed here looking for burrows. We’d best keep tight formation when we cross the ridge.'}
   ]}
  ];
 }
 if(zk==='kuneerDunes'){
  return (ex.exploreProps||[]).map(p=>p.id==='dune-star-metal'?{...p,dynamicLines:()=>(storyFlags.kuneerDiggerIntroSeen||storyFlags.kuneerAmbushResolved)?[{speaker:'digger',line:'A glint of metallic meteoric ore half-buried in the shifting sand!'}]:p.lines}:p);
 }
 return ex.exploreProps||[];
}
function activeProps(){
 return activePropsForZone(zoneKeyOf(),activeExplore());
}

const npcAt=(x,y,zk=zoneKeyOf())=>activeNpcsForZone(zk).find(n=>{
 if(n.x===x&&n.y===y)return true;
 const w=(zk===npcWalkerZoneKey)?npcWalkers.get(n.id):null;
 return Boolean(w&&((w.seg&&w.seg.toX===x&&w.seg.toY===y)||(Math.round(w.renderX)===x&&Math.round(w.renderY)===y)));
});
const propAt=(x,y,zk=zoneKeyOf())=>activePropsForZone(zk).find(p=>p.x===x&&p.y===y);
const zoneObjectsOf=(zk=zoneKeyOf())=>ZONE_OBJECTS?.[zk]||[];
const zoneObstacleAt=(x,y,zk=zoneKeyOf())=>zoneObjectsOf(zk).find(o=>o.blocked&&!propAt(x,y,zk)&&o.footprint?.some(([fx,fy])=>fx===x&&fy===y));
const exploreBlocked=(x,y,zk=zoneKeyOf())=>{const p=propAt(x,y,zk);return Boolean(npcAt(x,y,zk)||(p&&!p.passable)||zoneObstacleAt(x,y,zk));};

const fgScenerySvg={
 'oasis-rock-lip':'<svg viewBox="0 0 64 128" aria-hidden="true">'+
  '<defs><linearGradient id="oasis-lip-grad" x1=".15" y1="0" x2=".85" y2="1">'+
  '<stop offset="0%" stop-color="#df7d56"/><stop offset="45%" stop-color="#c35b3f"/><stop offset="100%" stop-color="#8b3b2a"/>'+
  '</linearGradient></defs>'+
  '<!-- Faceted red-sandstone outcrop matching painted canyon rocks; upper lip sits at y=44..50 of tile [10,1] -->'+
  '<path d="M-2 110 L0 74 L7 53 L20 45 L39 44 L53 50 L62 66 L64 102 L55 117 L33 121 L8 117 Z" fill="url(#oasis-lip-grad)" stroke="#421c15" stroke-width="2.2" stroke-linejoin="round"/>'+
  '<!-- Sunlit top facet shelf -->'+
  '<path d="M7 55 L20 46 L39 45 L53 51 L46 62 L24 63 L11 60 Z" fill="#ea956b" opacity=".92"/>'+
  '<!-- Highlight speckles & angular facet planes -->'+
  '<path d="M10 53 L22 47 L38 47 L50 52" fill="none" stroke="#f7bc93" stroke-width="2" stroke-linecap="round" opacity=".82"/>'+
  '<path d="M4 78 L23 71 L47 72 L60 79 M6 97 L28 92 L57 96" fill="none" stroke="#682b1e" stroke-width="2" stroke-linecap="round" opacity=".76"/>'+
  '<ellipse cx="22" cy="54" rx="3.2" ry="1.6" fill="#f7c59f" opacity=".65"/>'+
  '<ellipse cx="30" cy="52" rx="2.1" ry="1.2" fill="#f7c59f" opacity=".55"/>'+
  '<ellipse cx="14" cy="115" rx="6.5" ry="3.2" fill="#a84b36" stroke="#421c15" stroke-width="1.5"/>'+
  '<ellipse cx="50" cy="116" rx="5.5" ry="2.8" fill="#b8563e" stroke="#421c15" stroke-width="1.5"/>'+
  '</svg>',
 'tree-bush':o=>{
  const clipId='tb-clip-'+o.id;
  const imgSrc=asset('map-14-great-tree-council-hollow.webp');
  return '<svg viewBox="0 0 64 128" aria-hidden="true">'+
   '<defs><clipPath id="'+clipId+'">'+
   '<path d="M1 104 C1 76 11 60 32 58 C53 60 63 76 63 104 C63 120 50 126 32 126 C14 126 1 120 1 104 Z"/>'+
   '</clipPath></defs>'+
   '<image href="'+imgSrc+'" x="'+(-o.x*64)+'" y="'+(-(o.y-1)*64)+'" width="1024" height="640" preserveAspectRatio="none" clip-path="url(#'+clipId+')"/>'+
   '</svg>';
 }
};
const boughMaskSvg=(id,pathD)=>{
 const clipId='bm-clip-'+id;
 const imgSrc=asset('map-tyto-home-bough-descent.webp');
 return '<svg viewBox="0 0 1024 576" preserveAspectRatio="none" aria-hidden="true">'+
  '<defs><clipPath id="'+clipId+'"><path d="'+pathD+'"/></clipPath></defs>'+
  '<image href="'+imgSrc+'" x="0" y="0" width="1024" height="576" preserveAspectRatio="none" clip-path="url(#'+clipId+')"/>'+
  '</svg>';
};
fgScenerySvg.boughMaskUpperLip=o=>boughMaskSvg(o.id,'M216,258 L352,262 Q364,268 358,280 Q340,287 320,285 Q292,282 266,285 L258,295 L250,288 L238,292 L220,286 Z');
fgScenerySvg.boughMaskRootBerm=o=>boughMaskSvg(o.id,'M230,362 Q272,364 308,376 Q350,384 398,400 L405,436 L220,422 Z');
fgScenerySvg.boughMaskTrailBush=o=>boughMaskSvg(o.id,'M882,456 Q896,440 916,444 Q926,412 954,394 Q988,382 1024,388 L1024,576 L868,576 Q874,536 894,518 Q882,494 878,472 Z');
const clipPath=(o,bg,w,h,pathD)=>{
 const r=o.artRect||{x:o.x*64,y:(o.y-1)*64,w:64,h:128};
 const cid='tbush-'+o.id;
 return '<svg viewBox="'+r.x+' '+r.y+' '+r.w+' '+r.h+'" preserveAspectRatio="none" aria-hidden="true">'+
  '<defs><clipPath id="'+cid+'"><path d="'+pathD+'"/></clipPath></defs>'+
  '<image href="'+asset(bg)+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none" clip-path="url(#'+cid+')"/>'+
  '</svg>';
};
fgScenerySvg['tyto-bough-nw']=o=>clipPath(o,'map-prologue-tyto.webp',960,576,'M190,248 Q190,212 202,190 Q222,174 244,194 Q266,178 292,190 Q314,206 314,248 Z');
fgScenerySvg['tyto-bough-ne']=o=>clipPath(o,'map-prologue-tyto.webp',960,576,'M500,250 Q502,206 528,186 Q552,174 574,196 Q596,184 618,200 Q636,214 636,250 Z');
fgScenerySvg['tyto-trunk-sw']=o=>clipPath(o,'map-prologue-tyto.webp',960,576,'M302,442 Q302,396 332,374 Q362,364 382,388 Q402,372 424,388 Q444,404 446,442 Z');
fgScenerySvg['tyto-trunk-se']=o=>clipPath(o,'map-prologue-tyto.webp',960,576,'M508,442 Q508,396 538,374 Q568,364 588,388 Q608,376 628,394 Q648,408 648,442 Z');
fgScenerySvg['west-fern-sw']=o=>clipPath(o,'map-tytowest-clearing.webp',960,576,'M178,444 Q180,398 206,378 Q232,368 250,392 Q270,376 294,390 Q318,406 318,444 Z');
fgScenerySvg['west-fern-se']=o=>clipPath(o,'map-tytowest-clearing.webp',960,576,'M624,444 Q626,400 652,380 Q676,370 694,394 Q712,382 734,396 Q758,412 758,444 Z');
fgScenerySvg['high-bough-divider']=o=>clipPath(o,'map-03-tyto-high-fir-canopy.webp',960,576,'M256,316 L256,238 Q288,214 320,236 Q352,216 384,236 Q416,214 448,236 Q480,214 512,236 Q544,216 576,236 Q608,214 640,236 Q672,218 704,240 L704,316 Z');
const fgSvgFor=o=>{
 const entry=fgScenerySvg[o.id]||fgScenerySvg[o.fgKind];
 return typeof entry==='function'?entry(o):entry||null;
};
const isRaisedStonePerch=(ex,x,y)=>Boolean(
 (ex===prologue||ex===WORLD_ZONES.tytoWest||ex===WORLD_ZONES.stAggieLowWorks)&&
 ex?.exploration?.[y]?.[x]==='T'
);
const exploreTileElevation=(ex,x,y)=>{
 if(ex?.elevations&&Object.prototype.hasOwnProperty.call(ex.elevations,x+','+y))return ex.elevations[x+','+y];
 if(isRaisedStonePerch(ex,x,y))return -18;
 if((ex===chapters[2]||ex===WORLD_ZONES.tytoHigh)&&ex.exploration?.[y]?.[x]==='T')return -5;
 return 0;
};

function updateForegroundOcclusion(){
 const swx=xp.x+(activeStrip&&activeChunk?activeChunk.ox:0);
 const swy=xp.y+(activeStrip&&activeChunk?activeChunk.oy:0);
 const gwx=gfWorld?gfWorld.x:(gf.x+(activeStrip&&activeChunk?activeChunk.ox:0));
 const gwy=gfWorld?gfWorld.y:(gf.y+(activeStrip&&activeChunk?activeChunk.oy:0));
 let sorenCovered=false,gylfieCovered=false;
 if(activeStrip&&activeChunk){
  for(const ch of activeStrip.chunks){
   const isAct=ch.key===activeChunk.key;
   const fgs=zoneObjectsOf(ch.key).filter(o=>o.occludes?.length&&fgSvgFor(o));
   for(const o of fgs){
    const key=isAct?('fg-'+o.id):('nbr::'+ch.key+'::fg-'+o.id);
    const el=nodes[key];
    const sBehind=o.occludes.some(([ox,oy])=>ox+ch.ox===swx&&oy+ch.oy===swy);
    const gBehind=!isSoloExplore()&&o.occludes.some(([ox,oy])=>ox+ch.ox===gwx&&oy+ch.oy===gwy);
    if(sBehind)sorenCovered=true;
    if(gBehind)gylfieCovered=true;
    if(el)el.classList.toggle('is-occluding',sBehind||gBehind);
   }
  }
 }else{
  const fgs=zoneObjectsOf().filter(o=>o.occludes?.length&&fgSvgFor(o));
  for(const o of fgs){
   const el=nodes['fg-'+o.id];
   const sBehind=o.occludes.some(([ox,oy])=>ox===xp.x&&oy===xp.y);
   const gBehind=!isSoloExplore()&&o.occludes.some(([ox,oy])=>ox===gf.x&&oy===gf.y);
   if(sBehind)sorenCovered=true;
   if(gBehind)gylfieCovered=true;
   if(el)el.classList.toggle('is-occluding',sBehind||gBehind);
  }
 }
 nodes.soren?.classList.toggle('is-behind-cover',sorenCovered);
 nodes.gylfie?.classList.toggle('is-behind-cover',gylfieCovered);
}

let worldDebugOpen=false;
try{worldDebugOpen=new URLSearchParams(globalThis.location?.search||'').get('debug')==='1';}catch{}
function renderWorldDebugLayer(){
 let layer=$('world-debug-layer');
 let legend=$('world-debug-legend');
 if(!worldDebugOpen||mode!=='explore'){if(layer)layer.remove();if(legend)legend.remove();return;}
 if(!layer){
  layer=document.createElement('div');layer.id='world-debug-layer';layer.className='world-debug-layer';layer.setAttribute('aria-hidden','true');
  $('board')?.append(layer);
 }
 if(!legend){
  legend=document.createElement('div');legend.id='world-debug-legend';legend.className='world-debug-legend';legend.setAttribute('aria-hidden','true');
  $('screen')?.append(legend);
 }
 legend.textContent='DEBUG [T] · RED Solid · BLU Water · GLD Stair · CYN Exit · MAG Cover · GRN BaseY';
 const ex=activeExplore();
 const map=currentMap||ex.exploration;
 const bw=map[0].length*64,bh=map.length*64;
 const objs=zoneObjectsOf();
 const stairSet=new Set();
 const occSet=new Set();
 for(const o of objs){
  if(o.kind==='stair'||o.kind==='ramp')for(const [fx,fy] of o.footprint||[])stairSet.add(fx+','+fy);
  for(const [ox,oy] of o.occludes||[])occSet.add(ox+','+oy);
 }
 let svg='<svg viewBox="0 0 '+bw+' '+bh+'" preserveAspectRatio="none">';
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const X=x*64,Y=y*64,k=x+','+y,ch=map[y][x],obs=zoneObstacleAt(x,y);
  const isWater=ch==='~',isDrop=ch==='G',isExit=Boolean(ex.exits?.[k])||ch==='E'||ch==='W';
  const isStair=ch==='^'||ch==='v'||stairSet.has(k);
  const isPerch=ch==='T'&&exploreTileElevation(ex,x,y)<0;
  const blk=!traversable(ch)||Boolean(obs)||Boolean(propAt(x,y));
  const fill=isWater?'rgba(40,150,255,.32)':isDrop?'rgba(145,80,220,.28)':isStair?'rgba(255,204,68,.24)':blk?'rgba(255,60,60,.22)':isPerch?'rgba(80,235,160,.16)':'none';
  const stroke=isExit&&!isStair?'#58e3ff':isStair?'#ffd86b':isPerch?'#55f2a8':'rgba(255,255,255,.22)';
  const sw=(isExit||isStair||isPerch)?2:1;
  svg+='<rect x="'+X+'" y="'+Y+'" width="64" height="64" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  if(occSet.has(k))svg+='<rect x="'+(X+3)+'" y="'+(Y+3)+'" width="58" height="58" fill="none" stroke="#ff7be8" stroke-width="1.5" stroke-dasharray="4 3"/>';
  svg+='<text x="'+(X+4)+'" y="'+(Y+13)+'" fill="#fff" font-size="10" font-family="monospace">'+x+','+y+'</text>';
  const tag=isWater?'~WTR':isDrop?'DROP':isStair?(ch==='^'?'STAIR^':'STAIRv'):isExit?'EXIT':obs?(obs.kind==='bench'?'BENCH':obs.kind==='bush'?'BUSH':'BLK'):isPerch?'PERCH':'';
  if(tag)svg+='<text x="'+(X+4)+'" y="'+(Y+57)+'" fill="#fff7cc" font-size="9" font-family="monospace">'+tag+'</text>';
 }
 for(const o of objs){
  const by=(o.baseY+1)*64-4;
  svg+='<line x1="'+(o.x*64+4)+'" y1="'+by+'" x2="'+(o.x*64+60)+'" y2="'+by+'" stroke="#44ff99" stroke-width="2.5"/>';
  if(o.approach)svg+='<circle cx="'+(o.approach[0]*64+32)+'" cy="'+(o.approach[1]*64+32)+'" r="10" fill="none" stroke="#ffd86b" stroke-width="2" stroke-dasharray="3 2"/>';
  if(o.restSpots){
   for(const [,pt] of Object.entries(o.restSpots)){
    svg+='<circle cx="'+(pt[0]*64+32)+'" cy="'+(pt[1]*64+32)+'" r="9" fill="none" stroke="#ff9d3b" stroke-width="2"/>';
   }
  }
 }
 svg+='</svg>';
 layer.innerHTML=svg;
}
globalThis.toggleWorldDebug=(force)=>{
 worldDebugOpen=typeof force==='boolean'?force:!worldDebugOpen;
 renderWorldDebugLayer();
 return worldDebugOpen;
};

function spawnExploreEntities(){
 const ex=activeExplore(),zk=zoneKeyOf();
 const chunksToSpawn=(activeStrip&&activeChunk)
  ?activeStrip.chunks
  :[{key:zk,ox:0,oy:0,w:ex.exploration?.[0]?.length||15,h:ex.exploration?.length||9}];
 const activeNpcIds=new Set();
 for(const ch of chunksToSpawn){
  if(!activeStrip||ch.key===activeChunk.key){
   const z=WORLD_ZONES?.[ch.key]||ex;
   for(const n of activeNpcsForZone(ch.key,z))activeNpcIds.add(n.id);
  }
 }
 const validIds=new Set(['soren',...(isSoloExplore()?[]:['gylfie']),...(aggieEscortGoal()?['captive']:[])]);
 for(const ch of chunksToSpawn){
  const isAct=!activeStrip||(ch.key===activeChunk.key);
  const z=WORLD_ZONES?.[ch.key]||ex;
  const pref=isAct?'':('nbr::'+ch.key+'::');
  for(const n of activeNpcsForZone(ch.key,z)){
   if(!isAct&&activeNpcIds.has(n.id))continue;
   validIds.add(pref+n.id);
  }
  for(const p of activePropsForZone(ch.key,z))validIds.add(pref+'prop-'+p.id);
  for(const o of zoneObjectsOf(ch.key).filter(obj=>fgSvgFor(obj)))validIds.add(pref+'fg-'+o.id);
  if(isAct&&typeof getActiveZonePatrols==='function'){
   for(const pat of getActiveZonePatrols(ch.key))validIds.add(pat.nodeKey);
  }
 }
 for(const [k,el] of Object.entries(nodes)){
  if(!validIds.has(k)){el.remove();delete nodes[k];}
 }
 for(const ch of chunksToSpawn){
  const isAct=!activeStrip||(ch.key===activeChunk.key);
  const z=WORLD_ZONES?.[ch.key]||ex;
  const pref=isAct?'':('nbr::'+ch.key+'::');
  const chOpt=activeStrip?ch:null;
  const npcs=activeNpcsForZone(ch.key,z),props=activePropsForZone(ch.key,z),fgs=zoneObjectsOf(ch.key).filter(o=>fgSvgFor(o));
  for(const n of npcs){
   if(!isAct&&activeNpcIds.has(n.id))continue;
   const w=(isAct&&ch.key===npcWalkerZoneKey)?npcWalkers.get(n.id):null;
   if(w?.seg){
    const nStride=computeOwlStrideFrame(n.id,w.heading,w.stridePhase,dirPoseFor,w.seg.progress??null);
    const nEl=actor(n.id,w.x,w.y,{nodeKey:pref+n.id,chunk:chOpt,dir:headingToDir(w.heading,n.dir??-1),heading:w.heading,variant:n.variant??0,pose:nStride.pose,liftY:nStride.liftY||0,crouchSx:nStride.crouchSx,crouchSy:nStride.crouchSy,stepTilt:nStride.stepTilt,drawX:w.renderX,drawY:w.renderY,groundY:w.renderY,elevY:exploreTileElevation(z,w.x,w.y)});
    nEl?.classList?.add?.('is-raf-motion');
   }else{
    const nx=w?w.x:n.x,ny=w?w.y:n.y,nHead=w?w.heading:n.heading;
    const rx=w&&Number.isFinite(w.renderX)?w.renderX:null;
    const ry=w&&Number.isFinite(w.renderY)?w.renderY:null;
    const nEl=actor(n.id,nx,ny,{nodeKey:pref+n.id,chunk:chOpt,dir:headingToDir(nHead,n.dir??-1),heading:nHead,variant:n.variant??0,drawX:rx??n.drawX??null,drawY:ry??n.drawY??null,groundY:ry??n.groundY??null,elevY:exploreTileElevation(z,nx,ny)});
    nEl?.classList?.toggle?.('is-raf-motion',Boolean(w));
   }
  }
  if(isAct&&typeof renderZoneEncounterPatrols==='function'){
   renderZoneEncounterPatrols(ch.key,z,chOpt);
  }
  for(const p of props){
   const key=pref+'prop-'+p.id;
   const gKind=propGlintKind(p);
   let el=nodes[key];
   if(!el){
    el=document.createElement('div');
    el.dataset.id='prop-'+p.id;
    el.innerHTML=gKind?naturalPropSvg(p,gKind):(p.kind==='nestDoor'?
     '<svg viewBox="0 0 64 64" aria-hidden="true">'+
      '<defs>'+
       '<linearGradient id="nd-bark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c5636"/><stop offset="55%" stop-color="#5a3c23"/><stop offset="100%" stop-color="#3c2615"/></linearGradient>'+
       '<radialGradient id="nd-glow" cx=".5" cy=".34" r=".58"><stop offset="0%" stop-color="#f2b25c" stop-opacity=".88"/><stop offset="45%" stop-color="#7c4820" stop-opacity=".92"/><stop offset="100%" stop-color="#22140c"/></radialGradient>'+
      '</defs>'+
      '<ellipse cx="32" cy="54" rx="28" ry="8" fill="#0d170f" opacity=".48"/>'+
      '<path d="M12 56 Q32 49 52 56 Q44 62 20 62 Z" fill="#9a754c" opacity=".72"/>'+
      '<path d="M4 54 C5 33 11 14 23 7 C31 3 38 4 45 9 C54 16 58 34 60 53 C51 56 44 53 32 53 C20 53 13 56 4 54 Z" fill="url(#nd-bark)" stroke="#2b1b0e" stroke-width="2" stroke-linejoin="round"/>'+
      '<path d="M10 52 C12 37 16 21 24 13 M53 51 C51 36 47 21 40 13 M15 53 C16 42 19 30 23 22 M48 52 C46 41 44 29 40 22" fill="none" stroke="#3b2514" stroke-width="1.5" stroke-linecap="round" opacity=".82"/>'+
      '<path d="M17 48 C18 23 24 14 32 14 C40 14 46 23 47 48 Z" fill="url(#nd-glow)" stroke="#29180d" stroke-width="1.8"/>'+
      '<path d="M21 44 Q32 40 43 44 L45 48 Q32 45 19 48 Z" fill="#b88c5a" stroke="#3c2514" stroke-width="1.3"/>'+
      '<path d="M16 49 Q32 44 48 49 L50 54 Q32 50 14 54 Z" fill="#cfa470" stroke="#3c2514" stroke-width="1.4"/>'+
      '<path d="M12 55 Q32 50 52 55 L54 59 Q32 55 10 59 Z" fill="#deb682" stroke="#3c2514" stroke-width="1.4"/>'+
      '<path d="M9 22 C11 11 20 5 29 5 C34 5 39 7 44 11 C38 13 33 11 27 13 C20 15 14 19 9 22 Z" fill="#4e7c3e" stroke="#243d1d" stroke-width="1.4"/>'+
      '<path d="M14 17 Q23 8 34 10 Q42 11 48 18 Q39 16 30 16 Q21 17 14 17 Z" fill="#76a858" opacity=".92"/>'+
      '<path d="M3 53 Q8 45 15 48 Q12 55 3 53 Z M49 48 Q56 44 61 52 Q53 55 49 48 Z" fill="#588747" stroke="#243d1d" stroke-width="1.3"/>'+
      '<circle cx="24" cy="11" r="1.4" fill="#fff6cf"/><circle cx="37" cy="12" r="1.2" fill="#fff6cf"/><circle cx="10" cy="49" r="1.3" fill="#fff6cf"/>'+
     '</svg>'
     :(detailArt[p.id]||propSvg[p.kind]||propSvg.fire));
    $('actors').append(el);nodes[key]=el;
   }
   el.className='actor is-prop'+(gKind?(' is-glint is-glint-'+gKind):' is-landmark');
   el.dataset.propKind=gKind||p.kind||'landmark';
   const [px,py]=z.tileAnchors?.[p.x+','+p.y]||[p.x,p.y];
   el.style.setProperty('--x',px+(chOpt?chOpt.ox:0));el.style.setProperty('--y',py+(chOpt?chOpt.oy:0));
   el.style.zIndex=String(Math.round((p.y+1)*10)+1);
   el.dataset.groundY=String(p.y);
   el.classList.toggle('is-opened',openedProps.has(p.id));
  }
  for(const o of fgs){
   const key=pref+'fg-'+o.id;
   let el=nodes[key];
   if(!el){
    el=document.createElement('div');
    el.className='actor is-fg-scenery'+(o.fullBoard?' is-full-board':'');el.dataset.id='fg-'+o.id;
    el.innerHTML=fgSvgFor(o);
    $('actors').append(el);nodes[key]=el;
   }
   if(!o.fullBoard){
    const fx=o.artRect?(o.artRect.x/64):o.x;
    const fy=o.artRect?(o.artRect.y/64):(o.y-1);
    el.style.setProperty('--x',fx+(chOpt?chOpt.ox:0));
    el.style.setProperty('--y',fy+(chOpt?chOpt.oy:0));
    if(o.artRect){
     el.style.setProperty('--fg-w',(o.artRect.w/64).toFixed(3));
     el.style.setProperty('--fg-h',(o.artRect.h/64).toFixed(3));
    }
   }
   el.style.zIndex=String(Math.round((o.baseY+1)*10)+(o.fullBoard?5:2));
   el.dataset.groundY=String(o.baseY);
  }
 }
 updateNearProps();
 updateForegroundOcclusion();
 renderWorldDebugLayer();
}
function updateNearProps(){
 if(mode!=='explore')return;
 const props=activeProps();
 for(const p of props){
  const el=nodes['prop-'+p.id];
  if(!el)continue;
  const near=Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=1;
  el.classList.toggle('is-near',near);
  el.classList.toggle('is-opened',openedProps.has(p.id));
 }
}
function refreshExploreHints(){
 const ex=activeExplore(),nearRoutes=[],moon=moonDestination(),escort=aggieEscortGoal(),dest=moon||escort;
 const props=new Map(activeProps().map(p=>[p.x+','+p.y,p]));
 const npcs=new Map(activeNpcs().map(n=>[n.x+','+n.y,n]));
 let guideStep=null;
 if(moon&&storyFlags.aggieMoonRoute==='guide')guideStep=routeExplore(dest.x,dest.y,true)?.[0];
 if(escort)guideStep=routeExplore(dest.x,dest.y,aggieEscort.stage!=='crossing',true)?.[0];
 for(const b of tiles){
  if(b.dataset.x===undefined){
   b.classList.remove('near-passage');
   continue;
  }
  const x=+b.dataset.x,y=+b.dataset.y,k=x+','+y,delta=Math.abs(x-xp.x)+Math.abs(y-xp.y);
  const p=props.get(k),n=npcs.get(k),obs=zoneObstacleAt(x,y);
  const goal=dest&&x===dest.x&&y===dest.y;
  const step=!goal&&guideStep&&x===guideStep[0]&&y===guideStep[1];
  const isOasisCompanion=ex===campBetweenChapters&&x===gf.x&&y===gf.y&&(x!==xp.x||y!==xp.y);
  let routeHint=b.dataset.route||'';
  if(ex.exits?.[k]?.target==='act2FleckStores'){
   if(storyFlags.act2EzylrybRescued)routeHint='Fleck Stores Silenced (Ezylryb rescued)';
   else if(storyFlags.act2FleckCleared)routeHint='Advance to Rescue Ezylryb · Masked Leader';
  }
  const hint=goal?dest.label:step?(escort?'Next step to '+escort.label:'Gylfie’s step'):p?propTitle(p):n?'Talk to '+castOf(n.id).name:isOasisCompanion?'Talk to Gylfie':obs?obs.label:routeHint;
  if(obs)b.dataset.obstacle=obs.id;else delete b.dataset.obstacle;
  if(goal)b.dataset.moonGoal=dest.label;else delete b.dataset.moonGoal;
  if(step)b.dataset.guideStep='yes';else delete b.dataset.guideStep;
  if(hint)b.dataset.hint=hint;else delete b.dataset.hint;
  b.title=hint;
  b.setAttribute('aria-label',(hint||tileInfo(b.dataset.tile)[0])+' · '+(x+1)+', '+(y+1));
  b.classList.remove('near-passage');
  if(b.dataset.route&&delta<=2)nearRoutes.push([delta,b]);
 }
 // A broad three-tile gate is a single passage, not three signs.
 const nearest=nearRoutes.sort((a,b)=>a[0]-b[0])[0];
 if(nearest&&!dest)nearest[1].classList.add('near-passage');
 if(escort){
  $('prompt-text').textContent=escort.help+' Select Soren to pause.';
 }else if(ex===chapter&&!storyFlags.escapeComplete){
  $('prompt-text').textContent=moon?(moon.help+(storyFlags.aggieMoonRoute==='guide'?' Follow the small guide dots.':'')):!storyFlags.aggieMoonPuzzleDone?'Find the sleeping ledge in the rocks near the upper-left wall.':!storyFlags.flightUnlocked?'Talk to Grimble on the low shelf by the two mossy boulders.':'The notch to the east leads out of the canyon.';
 }else if(ex===campBetweenChapters){
  if((xp.x===8&&xp.y===2)||(xp.x===9&&xp.y===1)){
   $('prompt-text').textContent='Sandstone ramp ahead · Step onto the ramp to climb to High Dunes.';
  }else if(Math.abs(xp.x-7)+Math.abs(xp.y-6)===1){
   $('prompt-text').textContent='Warm campfire stones · Click the fire or press Search to rest and warm your wings.';
  }else if(xp.x===10&&xp.y===1){
   $('prompt-text').textContent='Behind the sandstone outcrop · Walk south around the rock base to step in front.';
  }
 }else if(ex===chapters[2]){
  if((xp.x===8&&xp.y===2)||(xp.x===7&&xp.y===1)||(xp.x===9&&xp.y===1)){
   $('prompt-text').textContent='North wooden stairs ahead · Step onto the stairs to climb to the Upper Flight Deck.';
  }else if((xp.x===8&&xp.y===5)||(xp.x===7&&xp.y===6)){
   $('prompt-text').textContent='South wooden stairs ahead · Step onto the stairs to descend to the Forge Roots.';
  }else if(nodes.soren?.classList.contains('is-behind-cover')){
   $('prompt-text').textContent='Sheltered behind the council canopy bush · Walk south around the foliage to step in front.';
  }else if(Math.abs(xp.x-2)+Math.abs(xp.y-6)===1){
   $('prompt-text').textContent='Master Bubo at his forge station · Talk to Bubo for forged Iron Claws (+2 ATT).';
  }else if(Math.abs(xp.x-8)+Math.abs(xp.y-4)===1){
   $('prompt-text').textContent='Sacred Colliering brazier · Click the brazier or press Search to warm your wings.';
  }
 }
 updateNearProps();
}
function edgeBlocked(ex,x1,y1,x2,y2){
 const edges=ex?.blockedEdges;
 if(!edges?.length)return false;
 return edges.includes(x1+','+y1+'|'+x2+','+y2)||edges.includes(x2+','+y2+'|'+x1+','+y1);
}
function routeExplore(tx,ty,avoidMoon=false,escortOnly=false){
 const ex=activeExplore(),map=ex.exploration,q=[{x:xp.x,y:xp.y,path:[]}],seen=new Set([xp.x+','+xp.y]);
 for(let i=0;i<q.length;i++){
  const a=q[i];if(a.x===tx&&a.y===ty)return a.path;
  for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
   const x=a.x+dx,y=a.y+dy,k=x+','+y;
   const isDest=x===tx&&y===ty;
   if(!seen.has(k)&&traversable(map[y]?.[x])&&!edgeBlocked(ex,a.x,a.y,x,y)&&(!isRaisedStonePerch(ex,x,y)||isDest)&&!(avoidMoon&&map[y][x]==='M')&&!(ex===prologue&&!storyFlags.fallResolved&&map[y]?.[x]==='E'&&!isDest)&&(!escortOnly||(!ex.exits?.[k]&&!['E','W'].includes(map[y][x])))&&!exploreBlocked(x,y)){seen.add(k);q.push({x,y,path:[...a.path,[x,y]]});}
  }
 }
 return null;
}
function nearestAdjPath(tx,ty,preferred=null){
 const ex=activeExplore();
 if(Array.isArray(preferred)&&preferred.length===2){
  const [px,py]=preferred;
  if(px===xp.x&&py===xp.y&&!edgeBlocked(ex,px,py,tx,ty))return [];
  const prefPath=!edgeBlocked(ex,px,py,tx,ty)?routeExplore(px,py):null;
  if(prefPath!=null)return prefPath;
 }
 const map=ex.exploration;
 const adjWater=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>map[y+dy]?.[x+dx]==='~');
 const isEdge=(x,y)=>Boolean(ex.exits?.[x+','+y]||['E','W'].includes(map[y]?.[x]));
 const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[tx+dx,ty+dy])
  .filter(([x,y])=>!edgeBlocked(ex,x,y,tx,ty)&&(x===xp.x&&y===xp.y?true:routeExplore(x,y)!=null));
 if(!opts.length)return null;
 opts.sort((a,b)=>{
  const da=(a[0]===xp.x&&a[1]===xp.y?0:routeExplore(a[0],a[1]).length)+(isEdge(a[0],a[1])?20:0)+(adjWater(a[0],a[1])?1.5:0)+(isRaisedStonePerch(ex,a[0],a[1])?8:0);
  const db=(b[0]===xp.x&&b[1]===xp.y?0:routeExplore(b[0],b[1]).length)+(isEdge(b[0],b[1])?20:0)+(adjWater(b[0],b[1])?1.5:0)+(isRaisedStonePerch(ex,b[0],b[1])?8:0);
  return da-db;
 });
 const [bx,by]=opts[0];
 return (bx===xp.x&&by===xp.y)?[]:routeExplore(bx,by);
}
function explorePartyList(){
 const ch=activeChapter();
 if(!storyFlags.fallResolved){
  const s0=chapters[0].battle.heroes[0];
  const p0={...s0,lv:1,exp:0,maxHp:s0.hp,maxMp:0,mp:0};
  return [ensureUnitMods(p0,new Set([p0.id]))];
 }
 if(carriedHeroes?.length){
  let list=carriedHeroes.map(u=>stripUnitMods(u));
  if(chapterIndex>=2&&!inCamp&&!inPrologue){
   const extras=[...ch.battle.heroes];
   if((storyFlags.act2Started||storyFlags.eglantineReunited)&&!extras.some(u=>u.id==='eglantine')){
    const egSpec=chapters[3]?.battle?.reinforcements?.find?.(u=>u.id==='eglantine');
    if(egSpec)extras.push({...egSpec});
   }
   for(const spec of extras){
    if(!list.some(u=>u.id===spec.id))list.push({...spec,maxHp:spec.hp,maxMp:spec.mp??0});
   }
  }
  list=list.map(u=>{
   if(u.id==='otulissa'){
    const sp=(u.spells||[]).filter(id=>id!=='fleck_read');
    if(storyFlags.act2OtulissaSkillUnlocked)sp.push('fleck_read');
    return {...u,spells:[...new Set(sp)]};
   }
   return u;
  });
  const pIds=new Set(list.map(u=>u.id));
  if(storyFlags.tytoPlithiverRecruited)pIds.add('plithiver');
  return list.map(u=>ensureUnitMods(u,pIds));
 }
 const baseSpecs=[...ch.battle.heroes];
 if((storyFlags.act2Started||storyFlags.eglantineReunited)&&!baseSpecs.some(u=>u.id==='eglantine')){
  const egSpec=chapters[3]?.battle?.reinforcements?.find?.(u=>u.id==='eglantine');
  if(egSpec)baseSpecs.push({...egSpec});
 }
 const list=baseSpecs.map(spec=>{
  const merged={...spec};
  if(merged.id==='otulissa'){
   const sp=(merged.spells||[]).filter(id=>id!=='fleck_read');
   if(storyFlags.act2OtulissaSkillUnlocked)sp.push('fleck_read');
   merged.spells=[...new Set(sp)];
  }
  return merged;
 });
 const pIds=new Set(list.map(u=>u.id));
 if(storyFlags.tytoPlithiverRecruited)pIds.add('plithiver');
 return list.map(u=>ensureUnitMods(u,pIds));
}
function clearPathArrow(){
 const po=$('path-overlay');if(po)po.innerHTML='';
}
function drawMovementPathArrow(path,startUnit){
 const po=$('path-overlay');if(!po)return;
 if(!path||!path.length||!startUnit||!currentMap){po.innerHTML='';return;}
 const bw=currentMap[0].length*64,bh=currentMap.length*64;
 const pts=[[startUnit.x,startUnit.y],...path].map(([x,y])=>[x*64+32,y*64+32]);
 const poly=pts.map(p=>p.join(',')).join(' ');
 const [ex,ey]=pts.at(-1),[px,py]=pts.at(-2)||pts[0];
 const ang=Math.atan2(ey-py,ex-px)*180/Math.PI;
 po.innerHTML='<svg viewBox="0 0 '+bw+' '+bh+'" preserveAspectRatio="none">'+
  '<polyline points="'+poly+'" fill="none" stroke="rgba(30,18,5,.75)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<polyline points="'+poly+'" fill="none" stroke="#ffd86b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>'+
  '<g transform="translate('+ex+' '+ey+') rotate('+ang+')"><polygon points="-14,-14 14,0 -14,14 -6,0" fill="#fff6c2" stroke="#593608" stroke-width="2.5"/></g>'+
  '</svg>';
}
function activeFlightPerch(){
 if(mode!=='explore'||!storyFlags.flightUnlocked)return null;
 return activeProps().find(p=>p.flightGap&&Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=2)||null;
}
function updateTakeWingButton(){
 const btn=$('take-wing-btn');if(!btn)return;
 const perch=activeFlightPerch();
 btn.hidden=!perch;
 if(perch)btn.dataset.perchId=perch.id;
}
function activeCampfireTalks(){
 if(mode!=='explore')return [];
 const nearFire=activeProps().find(p=>(p.id==='hub-fire'||p.id==='tree-hearth')&&Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=2);
 if(!nearFire)return [];
 const partyIds=new Set(explorePartyList().map(u=>u.id));
 if(storyFlags.tytoPlithiverRecruited)partyIds.add('plithiver');
 const activePairs=BOND_PAIRS.filter(bp=>partyIds.has(bp.a)&&partyIds.has(bp.b));
 return getAvailableCampfireTalks(storyFlags,activePairs);
}
function activeCampfireReplays(){
 if(mode!=='explore')return [];
 const nearFire=activeProps().find(p=>(p.id==='hub-fire'||p.id==='tree-hearth')&&Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=2);
 if(!nearFire)return [];
 const partyIds=new Set(explorePartyList().map(u=>u.id));
 if(storyFlags.tytoPlithiverRecruited)partyIds.add('plithiver');
 const activePairs=BOND_PAIRS.filter(bp=>partyIds.has(bp.a)&&partyIds.has(bp.b));
 return getReplayableCampfireTalks(storyFlags,activePairs);
}
function activeCampfireTalk(){
 const talks=activeCampfireTalks();
 return talks[0]||null;
}
function updateCampfireTalkButton(){
 const btn=$('campfire-talk-btn');
 const gatherBtn=$('campfire-gather-btn');
 const wingVisible=$('take-wing-btn')&&!$('take-wing-btn').hidden;
 const talks=wingVisible?[]:activeCampfireTalks();
 const replays=wingVisible?[]:activeCampfireReplays();
 const talk=talks[0]||null;
 const nearFire=Boolean(!wingVisible&&activeProps().find(p=>(p.id==='hub-fire'||p.id==='tree-hearth')&&Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=2));

 if(btn){
  btn.hidden=!talk;
  if(talk){
   btn.dataset.pairKey=talk.pairKey;
   btn.dataset.targetRank=talk.targetRank;
   btn.textContent='CAMPFIRE TALK · '+talk.title.toUpperCase()+' ('+talk.targetRank+') ✦';
  }
 }
 if(gatherBtn){
  gatherBtn.hidden=!nearFire;
  if(nearFire){
   gatherBtn.textContent=talks.length
    ?'BAND GATHERING ('+talks.length+' TALK'+(talks.length>1?'S':'')+') ✦'
    :replays.length
    ?'BAND GATHERING (REPLAYS) ✦'
    :'BAND GATHERING ✦';
  }
 }
}

function openCampfireGathering(){
 if(locked)return;
 const dlg=$('campfire-modal');if(!dlg)return;
 ensureAudio();
 sfx.fireCrackle();
 const ex=activeExplore();
 const titleEl=$('campfire-modal-title');
 if(titleEl){
  titleEl.textContent=ex===campBetweenChapters
   ?'Star-Mirror Oasis Campfire'
   :ex===chapters[2]
   ?'Great Tree Council Hearth'
   :'The Ember Hearth';
 }
 const badgeEl=$('campfire-hearth-badge');
 if(badgeEl){
  const activeHearth=getHearthBuff(storyFlags);
  if(activeHearth){
   badgeEl.textContent='🔥 HEARTH ACTIVE: '+activeHearth.name.toUpperCase()+' ('+activeHearth.desc+')';
   badgeEl.style.display='inline-flex';
  }else{
   badgeEl.textContent='🔥 HEARTH READY · Rest by the coals to activate Sanctuary Hearth Buff for next battle';
   badgeEl.style.display='inline-flex';
  }
 }
 const partyIds=new Set(explorePartyList().map(u=>u.id));
 if(storyFlags.tytoPlithiverRecruited)partyIds.add('plithiver');
 const activePairs=BOND_PAIRS.filter(bp=>partyIds.has(bp.a)&&partyIds.has(bp.b));
 const talks=getAvailableCampfireTalks(storyFlags,activePairs);
 const replays=getReplayableCampfireTalks(storyFlags,activePairs);

 const bodyEl=$('campfire-modal-body');
 if(bodyEl){
  let html='';
  if(talks.length){
   html+='<div class="carbon-kicker" style="color:#ffdca0">✦ AVAILABLE CAMPFIRE TALKS ('+talks.length+')</div>'+
    '<div class="campfire-talk-list">'+talks.map(t=>{
     const bp=BOND_PAIRS.find(p=>p.key===t.pairKey);
     const ca=castOf(bp.a),cb=castOf(bp.b);
     const bonus=formatBondBonus(bp,t.targetRank);
     return '<div class="campfire-talk-card">'+
      '<div class="campfire-talk-portraits">'+
       '<div class="campfire-portrait-circle"><img src="'+asset(ca.portrait)+'" alt="'+ca.name+'"></div>'+
       '<div class="campfire-portrait-circle"><img src="'+asset(cb.portrait)+'" alt="'+cb.name+'"></div>'+
      '</div>'+
      '<div class="campfire-talk-info">'+
       '<div class="campfire-talk-meta">'+
        '<span class="carbon-pill carbon-pill-amber">RANK '+t.currentRank+' ➔ RANK '+t.targetRank+'</span>'+
        '<span style="font-size:11px;color:#c8ccd6;font-weight:700">'+t.title+'</span>'+
       '</div>'+
       '<div class="campfire-talk-title">“'+t.sceneTitle+'”</div>'+
       '<div class="campfire-talk-bonus">Combat Synergy: '+bonus+'</div>'+
      '</div>'+
      '<button type="button" class="carbon-btn carbon-btn-amber" data-gather-talk="'+t.pairKey+'" data-gather-rank="'+t.targetRank+'">GATHER &amp; TALK ✦</button>'+
     '</div>';
    }).join('')+'</div>';
  }else{
   html+='<div class="carbon-section" style="text-align:center;padding:14px;color:#c0c4ce">'+
    '<b>All current party members are in deep harmony.</b><br><small style="color:#9aa0ad">Travel with new allies or visit between battle chapters to share new Heart-to-Heart campfire talks.</small>'+
   '</div>';
  }

  if(replays.length){
   html+='<div class="carbon-kicker" style="margin-top:10px;color:#d8cbb0">✦ MEMORIES OF THE HEARTH ('+replays.length+' REPLAYS)</div>'+
    '<div class="campfire-talk-list">'+replays.map(r=>{
     const bp=BOND_PAIRS.find(p=>p.key===r.pairKey);
     const ca=castOf(bp.a),cb=castOf(bp.b);
     return '<div class="campfire-talk-card" style="padding:8px 12px;opacity:.9">'+
      '<div class="campfire-talk-portraits" style="transform:scale(.88)">'+
       '<div class="campfire-portrait-circle"><img src="'+asset(ca.portrait)+'" alt="'+ca.name+'"></div>'+
       '<div class="campfire-portrait-circle"><img src="'+asset(cb.portrait)+'" alt="'+cb.name+'"></div>'+
      '</div>'+
      '<div class="campfire-talk-info">'+
       '<div class="campfire-talk-meta">'+
        '<span class="carbon-pill">RANK '+r.targetRank+' VIGNETTE</span>'+
        '<span style="font-size:11px;color:#c8ccd6">'+r.title+'</span>'+
       '</div>'+
       '<div class="campfire-talk-title" style="font-size:.95rem">“'+r.sceneTitle+'”</div>'+
      '</div>'+
      '<button type="button" class="carbon-btn carbon-btn-secondary" data-gather-replay="'+r.pairKey+'" data-gather-rank="'+r.targetRank+'">REPLAY</button>'+
     '</div>';
    }).join('')+'</div>';
  }
  const curMode=normalizeDefeatMode(storyFlags.defeatMode);
  html+='<div class="campfire-rules-section" id="campfire-battle-rules">'+
   '<div class="carbon-kicker" style="color:#ffdca0">✦ BATTLE RULES · CURRENT: <span id="campfire-rule-current">'+curMode.toUpperCase()+'</span></div>'+
   '<div class="campfire-rules-list">'+DEFEAT_MODE_OPTIONS.map(opt=>{
    const active=opt.id===curMode;
    return '<button type="button" class="campfire-rule-btn'+(active?' is-active':'')+'" data-defeat-mode="'+opt.id+'" aria-pressed="'+String(active)+'">'+
     '<strong>'+opt.name+(opt.rec?' (recommended)':'')+(active?' · ACTIVE':'')+'</strong>'+
     '<small>'+opt.desc+'</small>'+
    '</button>';
   }).join('')+'</div></div>';
  bodyEl.innerHTML=html;

  for(const btn of bodyEl.querySelectorAll('button')){
   if(btn.dataset.gatherTalk){
    btn.addEventListener('click',()=>{
     const pk=btn.dataset.gatherTalk,tr=btn.dataset.gatherRank;
     dlg.close();
     void playCampfireBondTalk(pk,tr,{isReplay:false});
    });
   }else if(btn.dataset.gatherReplay){
    btn.addEventListener('click',()=>{
     const pk=btn.dataset.gatherReplay,tr=btn.dataset.gatherRank;
     dlg.close();
     void playCampfireBondTalk(pk,tr,{isReplay:true});
    });
   }else if(btn.dataset.defeatMode){
    btn.addEventListener('click',()=>{
     const nextMode=normalizeDefeatMode(btn.dataset.defeatMode);
     storyFlags.defeatMode=nextMode;
     save();
     sfx.tick();
     const lbl=$('campfire-rule-current');
     if(lbl)lbl.textContent=nextMode.toUpperCase();
     for(const rb of bodyEl.querySelectorAll('[data-defeat-mode]')){
      const opt=DEFEAT_MODE_OPTIONS.find(o=>o.id===rb.dataset.defeatMode);
      const isAct=rb.dataset.defeatMode===nextMode;
      rb.classList.toggle('is-active',isAct);
      rb.setAttribute('aria-pressed',String(isAct));
      const strong=rb.querySelector('strong');
      if(strong&&opt)strong.textContent=opt.name+(opt.rec?' (recommended)':'')+(isAct?' · ACTIVE':'');
     }
     banner('BATTLE RULES: '+nextMode.toUpperCase(),1200);
    });
   }
  }
 }

 const restBtn=$('campfire-rest-btn');
 if(restBtn){
  restBtn.onclick=async()=>{
   dlg.close();
   if(ex===campBetweenChapters){
    const fireProp=activeProps().find(p=>p.id==='hub-fire');
    if(fireProp)await restAtOasisCampfire(fireProp);
   }else if(ex===chapters[2]){
    const hearthProp=activeProps().find(p=>p.id==='tree-hearth');
    if(hearthProp)await warmAtTreeHearth(hearthProp);
   }else{
    sfx.fireCrackle();
    clearPartyRestNeeded();
    save();
    banner('Warmed wings by the embers · Party rested',1200);
   }
  };
 }

 const trioBtn=$('campfire-trio-btn');
 if(trioBtn){
  trioBtn.onclick=()=>{
   dlg.close();
   activeHubTab='trio';
   sfx.confirm();
   openPartyHub();
  };
 }
 const expBtn=$('campfire-export-save');
 if(expBtn){
  expBtn.onclick=()=>{sfx.confirm();exportGuardiansSave();};
 }
 const impBtn=$('campfire-import-save');
 if(impBtn){
  impBtn.onclick=()=>{sfx.confirm();requestImportSaveFile({fromCampfire:true});};
 }
 const closeBtn=$('campfire-close-btn');
 if(closeBtn){
  closeBtn.onclick=()=>{dlg.close();};
 }

 if(!dlg.open)dlg.showModal();
}
function exploreUI(){
 clearPathArrow();
 const ex=activeExplore();
 mode='explore';exploreMenuOpen=false;setHudForCutscene(false);applyTheme();
 setBoardAriaLabel((ex.exploreLocation||'Exploration map')+' · Explore map');
 if($('battle-quick-actions'))$('battle-quick-actions').hidden=true;
 if($('canyon-escaped-badge'))$('canyon-escaped-badge').hidden=true;
 if($('tech-submenu'))$('tech-submenu').hidden=true;
 $('round-lbl').textContent=(inPrologue?'HOME':inCamp?'CAMP':'EXPLORE')+(ex.exploreLocation?' · '+ex.exploreLocation:'');$('alert-badge').hidden=true;
 if($('turn-ribbon'))$('turn-ribbon').hidden=true;
 const sorenSpec=explorePartyList()[0];
 fillUnitBox('unit',{...sorenSpec,maxHp:sorenSpec.maxHp??sorenSpec.hp,maxMp:sorenSpec.maxMp??sorenSpec.mp??0,mp:sorenSpec.mp??0,lv:sorenSpec.lv??1});
 $('unit-exp').textContent='EXP '+(sorenSpec.exp??0)+'/100';
 const eqId=storyFlags.equippedAccessories?.soren;
 const eqName=eqId&&ACCESSORIES?.[eqId]?ACCESSORIES[eqId].name.toUpperCase():'';
 const hearth=getHearthBuff(storyFlags);
 $('unit-stats').textContent='ATT '+(sorenSpec.att+bonusAtt)+' · DEF '+sorenSpec.def+(eqName?' · '+eqName:bonusAtt?' · IRON CLAWS':'')+(bonusHerbs?' · +'+bonusHerbs+' HERB':'')+(hearth?' · '+hearth.shortTag:'');
 $('win-target').hidden=true;
 $('prompt-text').textContent=ex.exploreHint||(inPrologue?'Explore Tyto Forest Hollow: talk to Mrs. Plithiver, Eglantine, Noctus, Marella & Kludd!':inCamp?'Rest by the pool. The sandstone ramp leads to High Dunes; the trail east leads to the burrows.':activeChapter().id===4?'Talk to the puffins by the cove. The trail follows the coast east.':activeChapter().id===3?'Explore the Great Tree: visit Bubo’s Forge (+ATT & Talons), talk to Otulissa, Primrose & Ezylryb!':'Tap owls, glowing chests, or trails to explore (click Soren for Menu).');
 $('btn-cancel').hidden=true;
 if(currentZoneKey==='familyNest')$('prompt-text').textContent=storyFlags.fallResolved?'Look at the little feather in the nest, or leave through the opening on the right onto the bough.':'Talk to Eglantine, or walk out the opening on the right to climb down the Home Bough.';
 else if(currentZoneKey==='tytoBough')$('prompt-text').textContent=canTriggerFirstMeatCeremony()?'Hop back up into the glowing hollow [2,2] for your First Meat ceremony!':'Walk the living branch and switchback root down to the trail, or hop up [2,2] to the hollow.';
 else if(currentZoneKey==='tytoFloor'&&!storyFlags.aggieIntakeSeen)$('prompt-text').textContent=ex.exploreHint||'Follow the dim mossy clearing to the white-tipped root hollow at the northeast bend.';
 else if((currentZoneKey==='prologue'||currentZoneKey==='tytoWest'||currentZoneKey==='tytoPebble'||currentZoneKey==='tytoHigh')&&!storyFlags.fallResolved)$('prompt-text').textContent=getAct1Objective(storyFlags)||'Outside in Tyto. Talk to your family or follow the woodland paths.';
 else if(ex===chapters[1])$('prompt-text').textContent=storyFlags.kuneerAmbushResolved?'West returns to the Oasis. Take the east trail to continue toward Hoolemere.':'Cross the burrows to scout the eastern ridge.';
 else if(storyFlags.ch6Started)$('prompt-text').textContent=getAct3Objective(storyFlags)||$('prompt-text').textContent;
 else if(storyFlags.act2Started&&!storyFlags.act2PostRescueSeen)$('prompt-text').textContent=getAct2Objective(storyFlags)||$('prompt-text').textContent;
 if(storyFlags.act2PostRescueSeen)prefetchPack('siege');
 for(const b of tiles){
  const t=b.dataset.tile;b.disabled=!traversable(t);b.tabIndex=(b.dataset.x!==undefined&&!b.disabled)?0:-1;
  b.classList.remove('target','atk-target','heal-target');
 }
 const sPose=treeRestPose('soren',ex)||dirPoseFor('soren',actorHeading.get('soren')||'right','idle');
 const gPose=treeRestPose('gylfie',ex)||dirPoseFor('gylfie',actorHeading.get('gylfie')||'right','idle');
 actor('soren',xp.x,xp.y,{active:true,pose:sPose,elevY:exploreTileElevation(ex,xp.x,xp.y)});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{pose:gPose,elevY:exploreTileElevation(ex,gf.x,gf.y)});
 if(activeStrip&&activeChunk)updateChunkReveal(xp.x+activeChunk.ox,xp.y+activeChunk.oy);
 spawnExploreEntities();
 syncNestProps();
 refreshExploreHints();
 updateFolioBadges();
 updateTakeWingButton();
 updateCampfireTalkButton();
 setCursor(xp.x,xp.y,true);
 if(currentZoneKey==='familyNest')resetExploreCameraRig();
 panCamera(xp.x,xp.y,currentZoneKey==='familyNest');
 if(typeof syncNpcWalkersForZone==='function')syncNpcWalkersForZone();
 if(typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();
 if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 save();
}
function grantExploreHerb(msg='FOUND HEALING HERB!'){
 bonusHerbs++;sfx.levelUp();banner(msg,1400);
}
function hasAnyMaterial(flags=storyFlags){
 return Object.values(flags?.materials||{}).some(v=>Number(v||0)>0);
}
function grantExploreMaterial(matId,count=1){
 const mat=MATERIALS?.[matId];
 if(!mat)return;
 storyFlags.materials=storyFlags.materials||{};
 storyFlags.materials[matId]=(storyFlags.materials[matId]||0)+Math.max(1,Number(count||1));
 sfx.levelUp();
 save();
 banner('FOUND '+mat.name.toUpperCase()+(count>1?' ×'+count:'')+'!',1500);
}
function renderResultDrops(drops){
 const el=$('result-drops');
 if(!el)return;
 const list=(drops||[]).filter(d=>d&&d.id&&d.count>0);
 if(!list.length){
  el.innerHTML='';
  el.hidden=true;
  return;
 }
 el.innerHTML='<span class="result-drops-label">FORGE MATERIALS</span>'+list.map(d=>{
  const mat=MATERIALS?.[d.id]||{name:d.name||d.id,icon:d.icon||''};
  const iconHtml=mat.icon&&hasAsset(mat.icon)?'<img src="'+asset(mat.icon)+'" alt="'+mat.name+'">':'';
  return '<span class="result-drop-chip" data-mat-id="'+d.id+'">'+iconHtml+'<span>'+mat.name+(d.count>1?' ×'+d.count:'')+'</span></span>';
 }).join('');
 el.hidden=false;
}
function awardBattleVictoryDrops(battleId,st,{isStoryBattle=false,trialMeta=null,trialGrade=null}={}){
 if(!st)return [];
 if(Array.isArray(st._battleDrops))return st._battleDrops;
 let awarded=[];
 if(trialMeta&&trialGrade){
  awarded=awardTrialMaterialRewards(storyFlags,trialMeta,trialGrade);
 }else{
  const rolled=rollBattleDrops({
   battleId,
   seed:st.seed??20261118,
   enemies:(st.units||[]).filter(u=>u.side==='enemy'),
   storyBattle:isStoryBattle,
   storyDropClaimed:storyFlags.storyDropClaimed||{}
  });
  awarded=applyMaterialDrops(storyFlags,rolled,{storyBattleId:isStoryBattle?battleId:null});
 }
 st._battleDrops=awarded;
 return awarded;
}
function showMidExplore(lines){
 return new Promise(res=>{
  const prev=mode;
  showScene(lines,()=>{mode=prev;res();});
 });
}
let customBattleReturn=null;
let activeCustomBattleId=null;
async function finishTytoScuffle(won){
 if(!won){
  if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
  const defeatLine=ACT1_SCENES?.H5?.coaching?.defeat||'Easy now, Soren! Take a breath, keep your claws steady, and try again — Eglantine’s got your back!';
  await showMidExplore([{speaker:'plithiver',line:defeatLine}]);
  startCustomBattle(tytoScuffle);
  return;
 }
 const firstWin=!storyFlags.tytoScuffleDone;
 consumeHearthBuff(storyFlags);
 activeCustomBattleId=null;customBattleReturn=null;
 setAct1Flag('tytoScuffleDone',true);
 const retPos=tytoScuffle.returnSpots?.soren||[5,4];
 const egRet=tytoScuffle.returnSpots?.eglantine||[6,5];
 await enterExploreZone(tytoWest,{x:retPos[0],y:retPos[1],dir:-1,zoneKey:'tytoWest'});
 actor('eglantine',egRet[0],egRet[1],{dir:-1,heading:'left'});
 if(firstWin&&ACT1_SCENES?.H5?.postBattleLines){
  await showMidExplore(ACT1_SCENES.H5.postBattleLines(act1Ctx()));
 }
 if(!storyFlags.errandDown&&ACT1_SCENES?.H6){
  await showMidExplore(ACT1_SCENES.H6.buildLines(act1Ctx()));
 }
 save();
 exploreUI();
}
async function startTytoScuffleSequence(){
 if(storyFlags.tytoScuffleDone||!tytoScuffle)return;
 const h5=ACT1_SCENES?.H5?.staging;
 const egSpot=h5?.eglantineSpot||[10,5];
 const klSpot=h5?.kluddPerch||[10,2];
 const bSpot=h5?.bullySpots?.bramble||[5,4];
 const fSpot=h5?.bullySpots?.finch||[4,5];
 actor('soren',xp.x,xp.y,{active:true,dir:-1,heading:'left'});
 actor('eglantine',egSpot[0],egSpot[1],{dir:-1,heading:'left'});
 actor('bramble',bSpot[0],bSpot[1],{dir:1,heading:'right'});
 actor('finch',fSpot[0],fSpot[1],{dir:1,heading:'right'});
 actor('kludd',klSpot[0],klSpot[1],{dir:-1,heading:'left'});
 if(ACT1_SCENES?.H5){
  await showMidExplore(ACT1_SCENES.H5.buildLines(act1Ctx()));
 }
 customBattleReturn=finishTytoScuffle;
 startCustomBattle(tytoScuffle);
}
function canTriggerFirstMeatCeremony(){
 return Boolean(
  storyFlags.tytoOpeningSeen&&
  storyFlags.firstMeatStarted&&
  storyFlags.tytoScuffleDone&&
  storyFlags.errandDown&&storyFlags.errandMoss&&storyFlags.errandCone&&
  !storyFlags.firstMeatDone&&!storyFlags.fallResolved
 );
}
function canStartTytoDeparture(){
 return Boolean(
  storyFlags.tytoOpeningSeen&&
  storyFlags.firstMeatStarted&&
  storyFlags.tytoScuffleDone&&
  storyFlags.errandDown&&storyFlags.errandMoss&&storyFlags.errandCone&&
  storyFlags.firstMeatDone&&
  !storyFlags.fallResolved
 );
}
function earlyDepartureReminderLine(){
 if(!storyFlags.tytoOpeningSeen)return 'Wake up inside the hollow before heading out to the outer edge.';
 if(!storyFlags.firstMeatStarted)return 'Mum’s waiting by the east perch—talk to Marella before going near the outer bough.';
 if(!storyFlags.tytoScuffleDone)return 'Not yet—First Meat comes after helping Eglantine and Mrs. Plithiver west in Brook Clearing.';
 const left=[];
 if(!storyFlags.errandDown)left.push('Mrs. Plithiver west in Brook Clearing');
 if(!storyFlags.errandMoss)left.push('Mistress Fernwick south at Pebble Bank');
 if(!storyFlags.errandCone)left.push('Da north in High Fir Boughs');
 if(left.length)return 'Not yet—First Meat comes before the outer bough. Still waiting on '+left.join(' and ')+'.';
 return 'You’ve gathered everything—climb the bough back up into the family hollow for First Meat first!';
}
async function playCanyonArrivalVideoOnce(){
 if(storyFlags.canyonArrivalVideoSeen)return;
 storyFlags.canyonArrivalVideoSeen=true;
 save();
 if(reduced.matches)return;
 const src=cutsceneSrc('cutscene-canyon-arrival.mp4');
 if(!src)return;
 await playAct1Cutscene({
  clips:[src],title:'St. Aegolius Canyon',skipLabel:'Skip · Continue',
  ariaLabel:'The St. Aegolius patrol carries Soren and Gylfie down into the canyon'
 });
}
async function triggerTytoFloorCapture(){
 if(!canStartTytoDeparture()&&!storyFlags.fallResolved)return;
 sfx.escape();
 if(!reduced.matches){
  const clip3=cutsceneSrc('cutscene-shadow-roots.mp4');
  if(clip3){
   await playAct1Cutscene({
    clips:[clip3],title:'Shadow Under the Roots',skipLabel:'Skip · Continue',
    ariaLabel:'Soren crouches among the fir roots as a shadow passes overhead'
   });
  }
 }
 await showMidExplore([
  ...(ACT1_SCENES?.H11?ACT1_SCENES.H11.buildLines(act1Ctx()):[]),
  ...(ACT1_SCENES?.H12?ACT1_SCENES.H12.buildLines(act1Ctx()):[])
 ]);
 endTytoCapture();
 await playCanyonArrivalVideoOnce();
 setAct1Flag('fallResolved',true);
 currentZoneKey=null;inPrologue=false;
 start(0,null,true);
}
async function triggerTytoDeparturePrompt(){
 if(!canStartTytoDeparture()){
  if(currentZoneKey==='prologue'&&xp.x>=13){
   xp={x:12,y:4};actor('soren',xp.x,xp.y,{active:true,dir:-1,heading:'left'});
  }
  sfx.cancel();
  await showMidExplore([{speaker:'soren',line:earlyDepartureReminderLine()}]);
  exploreUI();
  return;
 }
 let proceed=false;
 const promptLines=ACT1_SCENES?.H10?.buildPrompt
  ?ACT1_SCENES.H10.buildPrompt(act1Ctx({onConfirm:()=>{proceed=true;},onCancel:()=>{proceed=false;}}))
  :[
   {speaker:'kludd',line:'I want the outside place by the hollow. Are you coming or not?',choices:[
    {label:'Follow Kludd · continue the story',onChoose:()=>{proceed=true;},lines:[{speaker:'soren',line:'Save me enough room to turn round.'}]},
    {label:'Stay in Tyto a while',onChoose:()=>{proceed=false;},lines:[{speaker:'soren',line:'Go on. I know the way.'}]}
   ]}
  ];
 await showMidExplore(promptLines);
 if(!proceed){
  if(xp.x>=13){xp={x:12,y:4};actor('soren',xp.x,xp.y,{active:true,dir:-1});}
  exploreUI();
  return;
 }
 sfx.escape();
 if(ACT1_SCENES?.H10){
  await showMidExplore(ACT1_SCENES.H10.buildLines(act1Ctx()));
 }
 endTytoCapture();
 if(WORLD_ZONES.tytoFloor){
  const tfStart=WORLD_ZONES.tytoFloor.start||[2,5];
  enterExploreZone(WORLD_ZONES.tytoFloor,{x:tfStart[0],y:tfStart[1],dir:1,zoneKey:'tytoFloor'});
  if(ACT1_SCENES?.H11?.openingLines){
   await showMidExplore(ACT1_SCENES.H11.openingLines());
   exploreUI();
  }
  return;
 }
 await triggerTytoFloorCapture();
}

function matchesReactiveWhen(when){
 if(!when)return false;
 const eqMap=storyFlags.equippedAccessories||{};
 const eqVals=Object.values(eqMap).filter(Boolean);
 const owned=storyFlags.ownedAccessories||[];
 if(when==='mixedGear'){
  return new Set(eqVals).size>=2;
 }
 if(when.startsWith('equippedBy:')){
  const [,oid,aid]=when.split(':');
  return Boolean(oid&&aid&&eqMap[oid]===aid);
 }
 if(when.startsWith('equipped:')){
  const aid=when.slice('equipped:'.length);
  return eqVals.includes(aid);
 }
 if(when==='ownedAnyUnequipped'){
  // Only true when accessories are owned and NONE are currently strapped onto any owl.
  return owned.length>0&&eqVals.length===0;
 }
 if(when.startsWith('flag:')){
  const fk=when.slice('flag:'.length);
  return Boolean(storyFlags[fk]);
 }
 return false;
}
function pickReactiveNpcLines(npc){
 if(!Array.isArray(npc.reactiveLines)||!npc.reactiveLines.length)return null;
 storyFlags.reactedLines=storyFlags.reactedLines||{};
 storyFlags.lastNpcGearSig=storyFlags.lastNpcGearSig||{};
 const gearSig=JSON.stringify(storyFlags.equippedAccessories||{})+'|'+(storyFlags.ownedAccessories||[]).slice().sort().join(',');
 if(storyFlags.lastNpcGearSig[npc.id]!==gearSig){
  storyFlags.lastNpcGearSig[npc.id]=gearSig;
  for(const r of npc.reactiveLines){
   if(r.id&&(r.when==='mixedGear'||r.when==='ownedAnyUnequipped'||r.when?.startsWith('equipped'))){
    delete storyFlags.reactedLines[r.id];
   }
  }
 }
 const sorted=[...npc.reactiveLines].sort((a,b)=>(b.priority||0)-(a.priority||0));
 for(const r of sorted){
  if(!matchesReactiveWhen(r.when))continue;
  if(r.id&&storyFlags.reactedLines[r.id])continue;
  if(r.id)storyFlags.reactedLines[r.id]=true;
  return r.lines;
 }
 return null;
}

function npcTileClearForTalk(tx,ty){
 if(tx===xp.x&&ty===xp.y)return false;
 if(!isSoloExplore()&&tx===gf.x&&ty===gf.y)return false;
 const org=exploreOrigin();
 if(moveState.seg&&(moveState.seg.toWx-org.ox)===tx&&(moveState.seg.toWy-org.oy)===ty)return false;
 return true;
}

function placeNpcWalkerNode(id,w,npc,heading,ex,pose=null){
 const el=nodes[id];
 const rx=(w&&Number.isFinite(w.renderX))?w.renderX:(w?w.x:npc?.x);
 const ry=(w&&Number.isFinite(w.renderY))?w.renderY:(w?w.y:npc?.y);
 const lx=w?w.x:npc.x,ly=w?w.y:npc.y;
 if(el)el.classList?.add?.('is-raf-motion');
 const defDir=npc?.dir??(el?.dataset?.dir?+el.dataset.dir:-1);
 const variant=npc?.variant??(el?.dataset?.variant?+el.dataset.variant:0);
 return actor(id,lx,ly,{
  dir:headingToDir(heading,defDir),
  heading,
  variant,
  pose:pose||dirPoseFor(id,heading,'idle'),
  liftY:0,
  air:0,
  crouchSx:1,
  crouchSy:1,
  stepTilt:0,
  drawX:rx,
  drawY:ry,
  groundY:ry,
  elevY:exploreTileElevation(ex,lx,ly)
 });
}

async function talkToNpc(npc){
 cancelActiveIdles();
 pendingTalkNpcWalker=null;
 const w=(npc?.id&&zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(npc.id):null;
 if(w){
  const stopped=pauseNpcWalkerForTalk(w,null,npcTileClearForTalk);
  if(stopped)npc={...npc,x:stopped.x,y:stopped.y};
 }
 try{
 if(currentZoneKey==='familyNest'&&!storyFlags.fallResolved&&npc.id==='eglantine'&&(xp.x!==5||xp.y!==2)){
  const p=routeExplore(5,2);
  if(p?.length){
   if(useContinuousExplore()&&typeof requestAnimationFrame==='function'){
    const {ox,oy}=exploreOrigin();
    await new Promise(res=>startContinuousClickPath(p.map(([lx,ly])=>[lx+ox,ly+oy]),res,null,true));
   }else{
    await walkExplorePath(p);
   }
  }
 }
 const nEl=nodes[npc.id];
 const rx=w&&Number.isFinite(w.renderX)?w.renderX:npc.x;
 const ry=w&&Number.isFinite(w.renderY)?w.renderY:npc.y;
 const hNpc=stepHeading(xp.x-rx,xp.y-ry,npc.dir<0?'left':'right');
 const hSoren=stepHeading(rx-xp.x,ry-xp.y,rx<xp.x?'left':'right');
 if(w){
  pauseNpcWalkerForTalk(w,hNpc);
  placeNpcWalkerNode(npc.id,w,npc,hNpc,activeExplore());
 }else if(nEl){
  nEl.classList?.remove?.('is-raf-motion');
  actor(npc.id,npc.x,npc.y,{heading:hNpc,dir:headingToDir(hNpc,npc.dir??-1),variant:npc.variant??0,pose:dirPoseFor(npc.id,hNpc,'idle')});
 }
 actor('soren',xp.x,xp.y,{active:true,heading:hSoren,dir:headingToDir(hSoren,1)});
 if(npc.isDepartureTrigger&&!storyFlags.fallResolved){
  sfx.confirm();
  await triggerTytoDeparturePrompt();
  return;
 }
 storyFlags.spokenKeys=storyFlags.spokenKeys||{};
 storyFlags.grantedKeys=storyFlags.grantedKeys||{};
 const sKey=npc.spokenKey||npc.id;
 const gKey=npc.grantKey||sKey;
 const seen=Boolean(storyFlags.spokenKeys[sKey]||(!npc.spokenKey&&talkMemory.has(npc.id)));
 const alreadyGranted=Boolean(storyFlags.grantedKeys[gKey]||(!npc.grantKey&&talkMemory.has(npc.id)));
 const mainGrimble=npc.id==='grimble'&&activeExplore()===chapter;
 const grimbleAlreadyTaught=storyFlags.aggieGrimbleMet;
 // A7 mandatory visual: Feather-Over-Crack animation plays only after Pits, Ledge regroup, and Watchtower truth!
 if(mainGrimble&&storyFlags.aggieMoonPuzzleDone&&storyFlags.aggiePitsShiftDone&&storyFlags.aggieHomeTalkDone&&storyFlags.aggieWatchTruthDone&&!storyFlags.featherLessonSeen){
  locked=true;
  await playFeatherOverCrackStage();
  locked=false;
 }
 storyFlags.reactedLines=storyFlags.reactedLines||{};
 let pass3Lines=null;
 if(currentZoneKey==='chapter3'&&storyFlags.hoolemerePatrolCleared&&!storyFlags.hoolemereCrossingOnly){
  if((npc.id==='digger'||npc.id==='twilight')&&storyFlags.patrolSharedDiggerTwilight&&!storyFlags.diggerTwilightBondBEarned){
   pass3Lines=buildAct2Lines('diggerTwilightBondBScene');
  }else if(npc.id==='ezylryb'&&!storyFlags.sorenChawMilestone){
   pass3Lines=buildAct2Lines('ezylrybMilestoneScene');
  }else if(seen&&!storyFlags.reactedLines['patrolDebrief_'+npc.id]){
   const keyMap={digger:'patrolDebriefDigger',twilight:'patrolDebriefTwilight',primrose:'patrolDebriefPrimrose',bubo:'patrolDebriefBubo'};
   if(keyMap[npc.id]){
    storyFlags.reactedLines['patrolDebrief_'+npc.id]=true;
    pass3Lines=buildAct2Lines(keyMap[npc.id]);
   }
  }
 }
 if(!pass3Lines&&(currentZoneKey==='chapter3'||currentZoneKey==='campBetweenChapters')&&npc.id==='twilight'){
  if((currentZoneKey==='chapter3'||storyFlags.kuneerAmbushResolved)&&!storyFlags.twilightQuestComplete){
   pass3Lines=buildAct2Lines('twilightQuestHook');
  }else if(storyFlags.twilightQuestComplete&&!storyFlags.reactedLines.twilightQuestVictoryAck){
   storyFlags.reactedLines.twilightQuestVictoryAck=true;
   pass3Lines=[{speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'Listen to the wind through my Great Down Battle Claws, Soren! Crows dive for cover before I even open my wings. The Band has no orphans, only warriors!'}];
  }
 }
 if(!pass3Lines&&storyFlags.act2EzylrybRescued){
  const pqLines=buildPersonalQuestNpcLines(npc.id,currentZoneKey);
  if(pqLines)pass3Lines=pqLines;
 }
 const reactive=(seen&&!pass3Lines&&!npc.act2Scene&&!npc.dynamicLines)?pickReactiveNpcLines(npc):null;
 const lines=pass3Lines||(npc.act2Scene?buildAct2Lines(npc.act2Scene):(npc.dynamicLines?npc.dynamicLines():(reactive||(seen&&npc.doneLines?npc.doneLines:npc.lines))));
 storyFlags.spokenKeys[sKey]=true;
 talkMemory.add(npc.id);
 storyFlags._launchTwilightQuest=false;
 storyFlags._launchAggiePitsSkirmish=false;
 storyFlags._launchSiegeHorn=false;
 storyFlags._openPromotionRite=false;
 storyFlags._launchPersonalQuestBattle=null;
 storyFlags._travelPersonalQuestZone=null;
 sfx.confirm();
 await showMidExplore(lines);
 if(storyFlags._openPromotionRite){
  storyFlags._openPromotionRite=false;
  sfx.confirm();
  await openPromotionRite();
  return;
 }
 if(storyFlags._launchPersonalQuestBattle){
  const qOwl=storyFlags._launchPersonalQuestBattle;
  storyFlags._launchPersonalQuestBattle=null;
  sfx.confirm();
  await startPersonalQuestBattle(qOwl);
  return;
 }
 if(storyFlags._travelPersonalQuestZone){
  const dest=storyFlags._travelPersonalQuestZone;
  storyFlags._travelPersonalQuestZone=null;
  const tz=WORLD_ZONES?.[dest.zoneKey];
  if(tz){
   sfx.confirm();
   enterExploreZone(tz,{x:dest.x,y:dest.y,dir:dest.dir??1,zoneKey:dest.zoneKey});
   return;
  }
 }
 if(storyFlags._launchSiegeHorn){
  storyFlags._launchSiegeHorn=false;
  sfx.confirm();
  startChapter6Siege({playHornClip:true});
  return;
 }
 if(storyFlags._launchTwilightQuest){
  storyFlags._launchTwilightQuest=false;
  sfx.confirm();
  startArcBattle('twilightBallad');
  return;
 }
 if(storyFlags._launchAggiePitsSkirmish){
  storyFlags._launchAggiePitsSkirmish=false;
  sfx.confirm();
  startArcBattle('aggiePitsSkirmish');
  return;
 }
 ensureWorldFlags(storyFlags);
 if(npc.id==='ezylryb'&&storyFlags.worldConsequences?.pebbleFeatherKept&&!storyFlags.reactedLines.ezylrybPebbleFeather){
  storyFlags.reactedLines.ezylrybPebbleFeather=true;
  addChronicle('World Ripple: Ezylryb recognized the silver-tipped feather from Pebble Bank as an elder Colliering scout’s plume.');
  await showMidExplore([
   {speaker:'ezylryb',line:'Hold on—what’s that silver-tipped primary tucked in your down, young Barn Owl? Let me see that quill!'},
   {speaker:'soren',line:'I found it beside the wet roots at Pebble Bank back in Tyto Forest, sir. It was too broad for any Tyto owl.'},
   {speaker:'ezylryb',line:'Heh! That’s an old Weather-chaw scout’s sea-feather—lost charting the forest thermals years back. Good eyes, Soren. Anyone who reads a river bend that closely belongs in the Weather Chaw!'}
  ]);
 }
 if((npc.id==='otulissa'||npc.id==='bubo')&&storyFlags.worldConsequences?.fleckEvidenceStudied&&!storyFlags.reactedLines.greatTreeFleckAck){
  storyFlags.reactedLines.greatTreeFleckAck=true;
  addChronicle('World Ripple: Great Tree elders examined Soren’s St. Aggie fleck leaf, fortifying the Band against magnetic fields.');
  await showMidExplore([
   {speaker:npc.id,line:npc.id==='otulissa'?'Wait—is that an actual magnetic fleck specimen folded inside a dry leaf from St. Aegolius?! Astonishing field preservation, Soren!':'Hoo—let old Bubo sniff that folded leaf! St. Aggie magnetic iron-dust, sure as forge sparks!'},
   {speaker:npc.id,line:'Knowing the grain of those flecks in advance will keep the whole Band steady when we fly near their braziers.'},
   {speaker:'system',line:'Tactical Brief: St. Aggie Fleck Study grants a 1-round Fleck Shield in Fleck battles.'}
  ]);
 }
 removeA7Feather();
 showGritMapOverlay(false);
 if(currentZoneKey==='familyNest'&&npc.id==='eglantine')nestBeat('kept');
 if(npc.gift==='herb'&&(mainGrimble?(!grimbleAlreadyTaught&&storyFlags.aggieGrimbleMet):!alreadyGranted)){
  storyFlags.grantedKeys[gKey]=true;
  grantExploreHerb('RECEIVED HEALING HERB!');
 }
 if(!alreadyGranted&&npc.gift==='iron_claws'){
  storyFlags.grantedKeys[gKey]=true;
  bonusAtt+=2;
  storyFlags.ownedAccessories=storyFlags.ownedAccessories||[];
  for(const aid of Object.keys(ACCESSORIES||{})){
   const a=ACCESSORIES[aid];
   if(!a?.craftedOnly&&(!a?.requiresFlag||storyFlags[a.requiresFlag])&&!storyFlags.ownedAccessories.includes(aid))storyFlags.ownedAccessories.push(aid);
  }
  sfx.levelUp();banner('FORGE UNLOCKED · IRON CLAWS (+2 ATT) & TALON ACCESSORIES!',1800);
 }
 if(npc.opensForge&&hasAnyMaterial(storyFlags)&&!storyFlags.forgeFirstMaterialSeen&&FORGE_LINES?.firstMaterial){
  storyFlags.forgeFirstMaterialSeen=true;
  await showMidExplore([FORGE_LINES.firstMaterial]);
 }
 if(!alreadyGranted&&npc.puffinQuest&&['puffin1','puffin2','puffin3'].every(id=>talkMemory.has(id))){
  storyFlags.grantedKeys[gKey]=true;
  bonusAtt+=2;bonusHerbs++;sfx.levelUp();
  await showMidExplore([
   {speaker:'puffin',line:'Splendid! You talked to every last puffin on the coast! Here—a pair of Star-Steel Talons and a bundle of lucky sea-moss!'},
   {speaker:'system',line:'Tactical Brief: Star-Steel Talons grant +2 ATT Band-wide, plus +1 Healing Herb.'}
  ]);
  banner('PUFFIN SECRET UNLOCKED! +2 ATT & HERB!',1800);
 }
 if(!alreadyGranted&&npc.heal){
  storyFlags.grantedKeys[gKey]=true;
  sfx.heal();
  clearPartyRestNeeded();
  banner('RESTED & HEALED BY GLAUXIAN BLESSING!',1500);
 }
 if(npc.vanishAfter){
  vanishedNpcs.add(npc.id);
  nodes[npc.id]?.classList.add('exiting');
  await wait(reduced.matches?20:320);
 }
 exploreUI();
 }finally{
  if(w){resumeNpcWalker(w,2800);if(typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();}
 }
}
async function restAtOasisCampfire(prop){
 locked=true;
 const sc=castOf('soren'),gc=castOf('gylfie');
 // 1. Move Soren to left safe spot [6,6] and Gylfie to right safe spot [8,6] along legal paths
 if(xp.x!==6||xp.y!==6){
  const sp=routeExplore(6,6);
  if(sp?.length)await walkExplorePath(sp);
 }
 locked=true;
 if(!isSoloExplore()&&(gf.x!==8||gf.y!==6)){
  const gp=routeBetween(gf.x,gf.y,8,6);
  if(gp?.length){
   for(let i=0;i<gp.length;i++){
    const [gx,gy]=gp[i];
    if(!reduced.matches){
     actor('gylfie',gx,gy,{pose:gc.poses?.walk?.[i%2],liftY:-2.5,air:0.3});
     await wait(42);
    }
    actor('gylfie',gx,gy,{pose:gc.poses?.idle,liftY:0,air:0});
    gf={x:gx,y:gy};updateForegroundOcclusion();
    await wait(reduced.matches?8:45);
   }
  }else if(gf.x===xp.x&&gf.y===xp.y){
   gf={x:6,y:7};
  }
 }
 // 2. Both face the campfire [7,6], frame camera so both owls and fire read clearly above dialogue
 actor('soren',xp.x,xp.y,{active:true,dir:1,pose:sc.poses?.idle});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:-1,pose:gc.poses?.idle});
 panCamera(7,5.4);
 const fireNode=nodes['prop-hub-fire'];
 fireNode?.classList.add('is-warming');
 sfx.fireCrackle();
 // 3. Physical wing-warming & settle action before first dialogue line
 if(!reduced.matches){
  actor('soren',xp.x,xp.y,{active:true,dir:1,pose:sc.poses?.launch,crouchSy:0.93,crouchSx:1.04});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:-1,pose:gc.poses?.preen||gc.poses?.launch,crouchSy:0.94});
  nodes.soren?.classList.add('is-warming-wings');
  nodes.gylfie?.classList.add('is-warming-wings');
  await wait(240);
  actor('soren',xp.x,xp.y,{active:true,dir:1,pose:sc.poses?.idle,crouchSy:0.96,elevY:1.5});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:-1,pose:gc.poses?.idle,crouchSy:0.96,elevY:1.5});
  await wait(140);
 }else{
  nodes.soren?.classList.add('is-warming-wings');
  nodes.gylfie?.classList.add('is-warming-wings');
  actor('soren',xp.x,xp.y,{active:true,dir:1,pose:sc.poses?.idle,crouchSy:0.96});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:-1,pose:gc.poses?.idle,crouchSy:0.96});
  await wait(12);
 }
 // 4. Apply honest stat check: only claim recovery if HP/MP or restNeeded actually changed
 const healedAny=clearPartyRestNeeded();
 const alreadyRested=storyFlags.oasisFireRested;
 storyFlags.oasisFireRested=true;
 const oasisHearth=activateHearthBuff(storyFlags,'oasis_resolve');
 if(!alreadyRested)addChronicle('Sanctuary Rest: Warmed wings at the Star-Mirror Oasis campfire (Oasis Hearth Resolve ready).');
 openedProps.add(prop.id);
 locked=false;
 const lines=alreadyRested?[
  {speaker:'soren',line:'The stones are still holding the heat.'},
  {speaker:'gylfie',line:'Just a moment more. Then we can move.'}
 ]:prop.lines;
 await showMidExplore(lines);
 fireNode?.classList.remove('is-warming');
 nodes.soren?.classList.remove('is-warming-wings');
 nodes.gylfie?.classList.remove('is-warming-wings');
 exploreUI();
 $('prompt-text').textContent=healedAny
  ?'Rested by the warm stones · HP & MP restored to full · '+oasisHearth.name+' active (+1 DEF, +1 AGI, 1-rd Fleck Shield next battle).'
  :'Rested by the warm stones · Wings warmed (HP & MP already full) · '+oasisHearth.name+' active.';
}

async function warmAtTreeHearth(prop){
 locked=true;
 const sc=castOf('soren'),gc=castOf('gylfie');
 if(xp.x!==7||xp.y!==4){
  const sp=routeExplore(7,4);
  if(sp?.length)await walkExplorePath(sp);
 }
 locked=true;
 if(!isSoloExplore()&&(gf.x!==9||gf.y!==4)){
  const gp=routeBetween(gf.x,gf.y,9,4);
  if(gp?.length){
   for(let i=0;i<gp.length;i++){
    const [gx,gy]=gp[i];
    if(!reduced.matches){
     actor('gylfie',gx,gy,{pose:gc.poses?.walk?.[i%2],liftY:-2.5,air:0.3});
     await wait(40);
    }
    actor('gylfie',gx,gy,{pose:gc.poses?.idle,liftY:0,air:0});
    gf={x:gx,y:gy};updateForegroundOcclusion();
    await wait(reduced.matches?8:42);
   }
  }
 }
 actor('soren',xp.x,xp.y,{active:true,dir:xp.x<=prop.x?1:-1,pose:sc.poses?.idle});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:gf.x>=prop.x?-1:1,pose:gc.poses?.idle});
 panCamera(8,4);
 const fireNode=nodes['prop-tree-hearth'];
 fireNode?.classList.add('is-warming');
 sfx.fireCrackle();
 if(!reduced.matches){
  actor('soren',xp.x,xp.y,{active:true,dir:xp.x<=prop.x?1:-1,pose:sc.poses?.launch,crouchSy:0.93,crouchSx:1.04});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:gf.x>=prop.x?-1:1,pose:gc.poses?.preen||gc.poses?.launch,crouchSy:0.94});
  nodes.soren?.classList.add('is-warming-wings');
  nodes.gylfie?.classList.add('is-warming-wings');
  await wait(220);
  actor('soren',xp.x,xp.y,{active:true,dir:xp.x<=prop.x?1:-1,pose:sc.poses?.idle,crouchSy:0.96,elevY:1});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:gf.x>=prop.x?-1:1,pose:gc.poses?.idle,crouchSy:0.96,elevY:1});
  await wait(120);
 }else{
  nodes.soren?.classList.add('is-warming-wings');
  nodes.gylfie?.classList.add('is-warming-wings');
  await wait(10);
 }
 clearPartyRestNeeded();
 const forgeHearth=activateHearthBuff(storyFlags,'forge_ember');
 if(!openedProps.has(prop.id))addChronicle('Sanctuary Rest: Warmed by the Colliering brazier (Colliering Hearth ready).');
 openedProps.add(prop.id);
 locked=false;
 await showMidExplore(prop.lines);
 fireNode?.classList.remove('is-warming');
 nodes.soren?.classList.remove('is-warming-wings');
 nodes.gylfie?.classList.remove('is-warming-wings');
 exploreUI();
 $('prompt-text').textContent='Warmed by the sacred Colliering brazier · '+forgeHearth.name+' active (+1 DEF, +1 AGI, 2-rd Fleck Shield next battle).';
}

async function restAtNestSanctuary(){
 locked=true;
 const sc=castOf('soren');
 sfx.confirm();
 if(!reduced.matches){
  actor('soren',xp.x,xp.y,{active:true,pose:sc.poses?.preen||sc.poses?.idle,crouchSy:0.94});
  await wait(180);
  actor('soren',xp.x,xp.y,{active:true,pose:sc.poses?.idle,crouchSy:1});
 }
 clearPartyRestNeeded();
 const nestHearth=activateHearthBuff(storyFlags,'nest_warmth');
 const firstNestRest=!openedProps.has('nest-hearth-rest');
 if(firstNestRest)addChronicle('Sanctuary Rest: Caught a quiet breath in the warm fir-moss of Home Hollow (Home Hollow Calm ready).');
 openedProps.add('nest-hearth-rest');
 locked=false;
 await showMidExplore(firstNestRest?[
  {speaker:'soren',line:'The nest moss still smells like warm fir needles and rain.'},
  {speaker:'system',line:'Sanctuary Buff: '+nestHearth.name+' active (+1 DEF for the next battle).'}
 ]:[
  {speaker:'soren',line:'Warm and quiet inside the hollow. My footing feels steady.'},
  {speaker:'system',line:'Sanctuary Buff: '+nestHearth.name+' active (+1 DEF for the next battle).'}
 ]);
 exploreUI();
 $('prompt-text').textContent='Rested in the warm nest moss · '+nestHearth.name+' active (+1 DEF next battle).';
}

async function playCampfireBondTalk(pairKey,targetRank,{isReplay=false}={}){
 if(!pairKey||!targetRank||locked)return;
 ensureWorldFlags(storyFlags);
 const cs=$('cutscene');
 sfx.fireCrackle();
 const bpPair=BOND_PAIRS.find(p=>p.key===pairKey);
 const motifOwl=bpPair?.owls?.find(o=>o!=='soren')||bpPair?.owls?.[0]||pairKey.split('_').find(o=>o!=='soren')||pairKey.split('_')[0];
 playOwlMotif(motifOwl);
 cs?.classList?.add?.('is-campfire-bond');
 try{
  const lines=buildBondHeartScene(pairKey,targetRank,storyFlags,{
   onFinish:()=>{
    if(!isReplay){
     storyFlags.bondRanks=storyFlags.bondRanks||{};
     storyFlags.bondRanks[pairKey]=targetRank;
     storyFlags.bondScenesSeen[bondSceneKey(pairKey,targetRank)]=true;
     if(pairKey==='otulissa_primrose'&&targetRank==='A'){
      storyFlags.emberEchelonUnlocked=true;
      addChronicle('Triple-Tech Unlocked: Ember Echelon (Soren + Otulissa + Primrose)!');
     }
     const meta=BOND_HEART_META?.[pairKey]?.[targetRank];
     const bp=BOND_PAIRS.find(p=>p.key===pairKey);
     if(bp&&meta)addChronicle('Band Bond ('+targetRank+'): '+bp.title+' — “'+meta.title+'”');
     sfx.levelUp();
     save();
    }
   }
  });
  await showMidExplore(lines);
 }finally{
  cs?.classList?.remove?.('is-campfire-bond');
 }
 exploreUI();
}

async function takeWingOverGap(prop){
 if(!prop)return;
 if(!storyFlags.flightUnlocked){
  const blocked=prop.blockedLines||[
   {speaker:'soren',line:'That forked perch across the gap is too wide for a hop. My flight feathers aren’t ready yet—I’ll come back once I can fly.'}
  ];
  sfx.cancel();
  await showMidExplore(blocked);
  exploreUI();
  return;
 }
 const ex=activeExplore();
 const sc=castOf('soren'),gc=castOf('gylfie');
 const startX=xp.x,startY=xp.y;
 const landX=prop.x,landY=prop.y;
 const dir=landX>=startX?1:-1;
 const heading=dir>0?'right':'left';
 // Verify landing square is on-map and not water/wall (allow flightPerch prop itself)
 const ch=ex.exploration?.[landY]?.[landX];
 if(!ch||ch==='#'||ch==='~'||ch==='G'){
  sfx.cancel();
  banner('NO SAFE LANDING PERCH ACROSS THAT GAP',1300);
  return;
 }
 locked=true;
 const still=reduced.matches;
 try{
  if(!still){
   // 1. Launch crouch on take-off perch
   actor('soren',startX,startY,{active:true,flight:false,dir,heading,pose:sc.poses?.launch||'soren-launch.webp',crouchSy:0.9,crouchSx:1.06});
   if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{flight:false,dir,heading,pose:gc.poses?.launch||'gylfie-launch.webp',crouchSy:0.92});
   await wait(135);
   // 2. Wingbeat arc across the gap with airborne shadow below altitude
   sfx.wingRustle();
   const midX=(startX+landX)/2,midY=(startY+landY)/2;
   actor('soren',landX,landY,{active:true,flight:true,dir,heading,drawX:midX,drawY:midY,groundY:midY,pose:sc.poses?.flight?.[0]||'soren-flap1.webp',liftY:-26,air:1.0});
   if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{flight:true,dir,heading,drawX:(gf.x+startX)/2,drawY:(gf.y+startY)/2,groundY:(gf.y+startY)/2,pose:'gylfie-bank-glide.webp',liftY:-20,air:0.9});
   panCamera(midX,midY);
   await wait(175);
   actor('soren',landX,landY,{active:true,flight:true,dir,heading,drawX:(midX+landX)/2,drawY:(midY+landY)/2,groundY:(midY+landY)/2,pose:sc.poses?.flight?.[1]||'soren-flap2.webp',liftY:-16,air:0.75});
   if(!isSoloExplore())actor('gylfie',startX,startY,{flight:true,dir,heading,drawX:startX,drawY:startY,groundY:startY,pose:'gylfie-bank-bank.webp',liftY:-14,air:0.65});
   await wait(165);
   // 3. Anchored landing on the far perch
   sfx.talonWood();
   actor('soren',landX,landY,{active:true,flight:false,dir,heading,pose:sc.poses?.land||'soren-land.webp',liftY:0,air:0,crouchSy:0.92});
   if(!isSoloExplore())actor('gylfie',startX,startY,{flight:false,dir,heading,pose:'gylfie-bank-settle.webp',liftY:0,air:0,crouchSy:0.94});
   await wait(140);
  }
  const seen=openedProps.has(prop.id);
  openedProps.add(prop.id);
  actor('soren',startX,startY,{active:true,flight:false,dir,heading,pose:dirPoseFor('soren',heading,'idle'),liftY:0,air:0});
  if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{flight:false,dir,heading,pose:dirPoseFor('gylfie',heading,'idle'),liftY:0,air:0});
  locked=false;
  const lines=seen&&prop.doneLines?prop.doneLines:prop.lines;
  if(lines?.length)await showMidExplore(lines);
  if(!seen&&prop.loot==='herb')grantExploreHerb('FOUND HEALING HERB ACROSS THE GAP!');
  exploreUI();
 }finally{
  locked=false;
 }
}

async function enterFamilyNestFromWorld(){
 enterExploreZone(WORLD_ZONES.familyNest,{x:7,y:3,dir:-1,zoneKey:'familyNest'});
 nestBeat('kept');
 if(canTriggerFirstMeatCeremony()&&ACT1_SCENES?.H9){
  await showMidExplore(ACT1_SCENES.H9.buildLines(act1Ctx()));
  exploreUI();
 }
}
async function launchHoolemerePatrolBriefing(){
 storyFlags._launchHoolemerePatrol=false;
 storyFlags._hoolemereCrossingMode=false;
 sfx.confirm();
 await showMidExplore(buildAct2Lines('hoolemerePatrolBriefing'));
 if(storyFlags._launchHoolemerePatrol){
  storyFlags._launchHoolemerePatrol=false;
  startArcBattle('hoolemereMistPatrol');
  return;
 }
 exploreUI();
}
async function searchProp(prop){
 if(prop.id==='hoolemere-watch-signal'){await launchHoolemerePatrolBriefing();return;}
 if(prop.enterNest){
  await enterFamilyNestFromWorld();
  return;
 }
 if(prop.enterBough){
  sfx.confirm();
  enterExploreZone(WORLD_ZONES.tytoBough,{x:12,y:7,dir:-1,zoneKey:'tytoBough'});
  return;
 }
 if(prop.flightGap||prop.requiresFlight){await takeWingOverGap(prop);return;}
 if(prop.onInteract){await prop.onInteract();return;}
 if(prop.id==='hub-fire'&&activeExplore()===campBetweenChapters){await restAtOasisCampfire(prop);return;}
 if(prop.id==='tree-hearth'&&activeExplore()===chapters[2]){await warmAtTreeHearth(prop);return;}
 if(prop.id==='parliament-trials-lectern'){await openParliamentTrials();return;}
 if(prop.id==='saguaro-hollow-nest'){
  openedProps.add(prop.id);
  sfx.confirm();
  await showMidExplore(QUESTS.gylfie.hollow);
  if(getPersonalQuestState(storyFlags,'gylfie')==='active'){
   await startPersonalQuestBattle('gylfie');
  }else{
   exploreUI();
  }
  return;
 }
 if(prop.id==='noctus-old-perch'){
  openedProps.add(prop.id);
  storyFlags.sorenHollowSeen=true;
  save();
  sfx.confirm();
  await showMidExplore(QUESTS.soren.hollow);
  exploreUI();
  return;
 }
 const seen=openedProps.has(prop.id);
 if(!seen&&prop.noticeCue)banner(prop.noticeCue,1200);
 const lines=prop.act2Scene?buildAct2Lines(prop.act2Scene):(prop.dynamicLines?prop.dynamicLines():(seen&&prop.doneLines?prop.doneLines:prop.lines));
 openedProps.add(prop.id);
 // Record cross-map Exploration Consequences cleanly
 const consequenceByProp={
  'tyto-detour-feather':'pebbleFeatherKept',
  'tyto-overlook-bough':'canopyCurrentsMapped',
  'pits-sorting-nook':'fleckEvidenceStudied',
  'oasis-west-marker':'oasisTrailScouted',
  'hub-chest':'oasisTrailScouted',
  'tree-tome':'seventhScrollStudied'
 };
 const wcKey=consequenceByProp[prop.id];
 if(wcKey){
  const {newlyRecorded,spec}=recordWorldConsequence(storyFlags,wcKey);
  if(newlyRecorded&&spec)addChronicle('World Ripple: '+spec.title+' — '+spec.summary);
 }
 sfx.confirm();
 await showMidExplore(lines);
 if(storyFlags._refreshPebbleBridge){
  storyFlags._refreshPebbleBridge=false;
  syncWorldZoneMutations();
  sfx.talonWood();
  mountExploreBoard(WORLD_ZONES.tytoPebble,'tytoPebble');
  exploreUI();
  banner('LOWER BROOK FOOTLOG LAID [7,6]!',1600);
  return;
 }
 if(storyFlags._returnToOasis){
  storyFlags._returnToOasis=false;
  enterExploreZone(campBetweenChapters,{x:2,y:4,dir:1,zoneKey:'campBetweenChapters'});
  return;
 }
 if(!seen&&prop.loot==='herb'&&!prop.act2Scene)grantExploreHerb('FOUND HEALING HERB!');
 if(!seen&&prop.materialLoot)grantExploreMaterial(prop.materialLoot,prop.materialCount||1);
 exploreUI();
}
function openExploreMenu(){
 if(mode!=='explore'||locked)return;
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 if(typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();
 if(aggieEscortGoal()){void pauseAggieEscort();return;}
 clearStaleTileIndicators();
 exploreMenuOpen=true;sfx.confirm();
 const em=$('explore-menu');if(!em)return;
 const {cols,rows}=viewDims();
 const camX=parseFloat($('map-world').style.getPropertyValue('--cam-x'))||0;
 const camY=parseFloat($('map-world').style.getPropertyValue('--cam-y'))||0;
 const ox=(activeStrip&&activeChunk)?activeChunk.ox:0,oy=(activeStrip&&activeChunk)?activeChunk.oy:0;
 const mx=Math.max(20,Math.min(80,((xp.x+ox+.5-camX)/cols)*100));
 const my=Math.max(28,Math.min(72,((xp.y+oy+.5-camY)/rows)*100));
 em.style.setProperty('--menu-x',mx.toFixed(1)+'%');
 em.style.setProperty('--menu-y',my.toFixed(1)+'%');
 em.hidden=false;
 $('prompt-text').textContent='Choose action · TALK, SEARCH, BAND, or ROAM.';
 em.querySelector?.('[data-ecmd=talk]')?.focus?.({preventScroll:true});
}
function closeExploreMenu(){
 exploreMenuOpen=false;if($('explore-menu'))$('explore-menu').hidden=true;triggerAmbientLockout(4500);exploreUI();if(typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();
}
function findTalkableAdjacentNpc(){
 const zk=zoneKeyOf(),npcs=activeNpcsForZone(zk);
 const sHead=actorHeading.get('soren')||'right';
 const [fdx,fdy]=DIR_VECTORS[sHead]||[1,0];
 const direct=npcAt(xp.x+fdx,xp.y+fdy,zk);
 if(direct)return direct;
 const coordsOf=n=>{
  const w=(zk===npcWalkerZoneKey)?npcWalkers.get(n.id):null;
  const rx=w&&Number.isFinite(w.renderX)?w.renderX:n.x;
  const ry=w&&Number.isFinite(w.renderY)?w.renderY:n.y;
  return {rx,ry};
 };
 const frontHit=npcs.find(n=>{
  const {rx,ry}=coordsOf(n);
  const fwd=(rx-xp.x)*fdx+(ry-xp.y)*fdy;
  const lat=Math.abs((rx-xp.x)*fdy-(ry-xp.y)*fdx);
  return fwd>0.1&&fwd<=1.55&&lat<0.55;
 });
 if(frontHit)return frontHit;
 return npcs.find(n=>{
  if(Math.abs(n.x-xp.x)+Math.abs(n.y-xp.y)===1)return true;
  const {rx,ry}=coordsOf(n);
  return (Math.abs(rx-xp.x)<0.45&&Math.abs(ry-xp.y)<=1.55)||(Math.abs(ry-xp.y)<0.45&&Math.abs(rx-xp.x)<=1.55);
 })||null;
}
async function selectExploreCmd(cmd){
 if(cmd==='close'){closeExploreMenu();return;}
 if(cmd==='party'){closeExploreMenu();showPartyModal();return;}
 const adjNpc=findTalkableAdjacentNpc();
 const adjProp=activeProps().find(p=>Math.abs(p.x-xp.x)+Math.abs(p.y-xp.y)<=1);
 if(cmd==='talk'){
  if(adjNpc){
   exploreMenuOpen=false;if($('explore-menu'))$('explore-menu').hidden=true;
   await talkToNpc(adjNpc);return;
  }
  closeExploreMenu();
  if(inCamp){await talkToOasisGylfie();return;}
  if(isSoloExplore()){
   await showMidExplore([{speaker:'soren',line:'No one right beside me—I can walk up to Mrs. Plithiver, Eglantine, Noctus, Marella, or Kludd!'}]);
  }else if((zoneKeyOf()==='chapter'||activeExplore()===chapter)&&!storyFlags.escapeComplete){
   if(!storyFlags.aggiePlanSeen){
    let preHint='Stay quiet near the ledges—let’s finish the moon crossing and work shift before planning our flight.';
    if(storyFlags.aggieWatchTruthDone&&!storyFlags.flightUnlocked)preHint='Grimble is waiting by the low southern shelf—let’s see what he meant about true wings first.';
    else if(storyFlags.flightUnlocked&&!storyFlags.aggiePlanSeen)preHint='Let’s hear Grimble’s full escape plan at the low shelf before we step out to the eastern notch.';
    else if(storyFlags.aggieHomeTalkDone&&!storyFlags.aggieWatchTruthDone)preHint='The north stairs lead up to the Watchtower—I can check the constellations there once it’s safe.';
    else if(storyFlags.aggiePitsShiftDone&&!storyFlags.aggieHomeTalkDone)preHint='Back to our sheltered sleeping ledge before the next patrol shift starts.';
    else if(storyFlags.aggieMoonPuzzleDone&&!storyFlags.aggiePitsShiftDone)preHint='Down those stairs to the south is our Pellet Pits shift. Best not skip roll call yet.';
    await showMidExplore([{speaker:'gylfie',line:preHint}]);
    exploreUI();return;
   }
   // A1-AG-11 · Talk to Gylfie on the eve of leaving (only after escape plan is set)
   if(!storyFlags.aggieGylfieEveSeen){
    storyFlags.aggieGylfieEveSeen=true;
    await showMidExplore([
     {speaker:'gylfie',line:'I’ve worked out the distance across the mouth. I’d have to lay end to end rather a lot of times.'},
     {speaker:'soren',line:'Do you want me to work it out in Sorens?'},
     {speaker:'gylfie',line:'No. I wanted you to say it scares you too.'},
     {speaker:'soren',line:'It scares me too.'}
    ]);
   }else{
    await showMidExplore([
     {speaker:'gylfie',line:'Better. It looked farther when I was the only one afraid.'}
    ]);
   }
  }else{
   await showMidExplore([{speaker:'gylfie',line:inCamp?'Take your time by the oasis water, Soren. Look around before we fly east.':'Stay sharp, Soren! Check near perches and talk to anyone along the ledge.'}]);
  }
  exploreUI();return;
 }
 if(cmd==='search'){
  if(adjProp){exploreMenuOpen=false;if($('explore-menu'))$('explore-menu').hidden=true;await searchProp(adjProp);return;}
  closeExploreMenu();
  if(storyFlags.tytoPlithiverRecruited){
   // A1-HM-14 · First field listening with Mrs. Plithiver
   const zk=zoneKeyOf();
   const cache=activeProps().find(p=>p.kind==='chest'&&!openedProps.has(p.id));
   if(cache){
    const cKey=zk+':'+cache.id;
    if(!storyFlags.plithiverCacheMarked[cKey]){
     storyFlags.plithiverCacheMarked[cKey]=true;
     await showMidExplore([
      {speaker:'plithiver',line:'Hold still. The branch is still telling me what moved.'},
      {speaker:'soren',line:'Which way?'},
      {speaker:'plithiver',line:'Under the heavier root. Not so fast this time.'},
      {speaker:'system',line:'A nearby hiding place was marked. You can still search it yourself.'}
     ]);
     panCamera(cache.x,cache.y);setCursor(cache.x,cache.y,true);
    }else{
     await showMidExplore([
      {speaker:'plithiver',line:'It hasn’t moved since I told you. Unless someone hid it better.'}
     ]);
    }
    exploreUI();return;
   }
   await showMidExplore([
    {speaker:'plithiver',line:'Just the bark settling. Let it be.'}
   ]);
   exploreUI();return;
  }
  await showMidExplore([{speaker:'soren',line:'Nothing hidden under these stones—just cool night grit.'}]);
  exploreUI();
 }
}
let activeHubTab='trio',selectedHubOwl='soren',selectedBestiarySpecies='barn_owl',selectedBestiaryCategory='all';
const CHAW_TREES={
 soren:[
  {id:'collier',name:'Colliering Chaw',desc:'Fire & coal flyers who dive into smoke and gale.',bonus:'ATT +2 · MP +2',gains:{att:2,maxMp:2,mp:2}},
  {id:'weather',name:'Weather Chaw',desc:'Storm-riders who read crosswinds and thermal drafts.',bonus:'AGI +2 · HP +3',gains:{agi:2,maxHp:3,hp:3}}
 ],
 gylfie:[
  {id:'nav',name:'Navigation Chaw',desc:'Celestial star-readers who guide the Band across trackless seas.',bonus:'MP +3 · AGI +2',gains:{maxMp:3,mp:3,agi:2}},
  {id:'echo',name:'Echo Vanguard',desc:'Acoustic scouts who shatter enemy lines with sonic screeches.',bonus:'ATT +2 · DEF +1',gains:{att:2,def:1}}
 ],
 digger:[
  {id:'track',name:'Track & Rescue Chaw',desc:'Deep-earth trackers who read every footprint and root tremor.',bonus:'AGI +2 · DEF +2',gains:{agi:2,def:2}},
  {id:'sentinel',name:'Dune Sentinel',desc:'Unshakable ground defenders of Kuneer.',bonus:'HP +4 · ATT +1',gains:{maxHp:4,hp:4,att:1}}
 ],
 twilight:[
  {id:'brawler',name:'Guardian Brawler',desc:'Front-line heavy strikers of the Orphan School of Tough Learning.',bonus:'ATT +3 · HP +2',gains:{att:3,maxHp:2,hp:2}},
  {id:'skald',name:'Battle Skald',desc:'Chanting warrior-poets whose verses rally the Band.',bonus:'MP +3 · DEF +2',gains:{maxMp:3,mp:3,def:2}}
 ],
 otulissa:[
  {id:'scholar',name:'Ga’Hoolian Lorekeeper',desc:'Masters of the Seventh Scroll and tactical formations.',bonus:'MP +3 · ATT +2',gains:{maxMp:3,mp:3,att:2}},
  {id:'storm',name:'Spotted Gale-Caller',desc:'High-altitude wind tacticians.',bonus:'AGI +2 · DEF +2',gains:{agi:2,def:2}}
 ],
 primrose:[
  {id:'rescue',name:'Search & Rescue Striker',desc:'Swift pygmy flyers who slip through any gap.',bonus:'AGI +3 · ATT +1',gains:{agi:3,att:1}},
  {id:'dart',name:'Crown Dart-Scout',desc:'Precision canopy ambushers.',bonus:'ATT +2 ·HP +2',gains:{att:2,maxHp:2,hp:2}}
 ],
 eglantine:[
  {id:'healer',name:'Ember Healer',desc:'Gentle feathers that mend scorched wings and broken spirits.',bonus:'MP +4 · HP +2',gains:{maxMp:4,mp:4,maxHp:2,hp:2}},
  {id:'mystic',name:'Gizzard Mystic',desc:'Clear-sighted owlets who resist all moon-blinking.',bonus:'DEF +2 · AGI +2',gains:{def:2,agi:2}}
 ]
};
const BOND_PAIRS=[
 {key:'soren_gylfie',a:'soren',b:'gylfie',title:'Soren & Gylfie',gains:{att:1,agi:1},bonus:'ATT +1 · AGI +1',line:'Gylfie: “Still keeping your place in the story, Soren?” Soren: “Every night we’re both in the sky.”'},
 {key:'digger_twilight',a:'digger',b:'twilight',title:'Digger & Twilight',gains:{def:1,maxHp:2,hp:2},bonus:'DEF +1 · HP +2',line:'Twilight: “Observe how my shadow inspires the very sand!” Digger: “It mostly tells the sand you’re blocking the sun, Twilight.”'},
 {key:'soren_plithiver',a:'soren',b:'plithiver',title:'Soren & Mrs. Plithiver',gains:{maxHp:2,hp:2,maxMp:1,mp:1},bonus:'HP +2 · MP +1',line:'Mrs. Plithiver: “Your wing-strokes sound steadier now, Soren. Your father would know that sound anywhere.”'},
 {key:'otulissa_primrose',a:'otulissa',b:'primrose',title:'Otulissa & Primrose',gains:{agi:2,maxMp:1,mp:1},bonus:'AGI +2 · MP +1',line:'Otulissa: “Proper echelon spacing, Primrose!” Primrose: “I’m so small I count as my own echelon!”'},
 {key:'soren_digger',a:'soren',b:'digger',title:'Soren & Digger',unlockAtRank:'B',gains:{def:1,agi:1},bonus:'DEF +1 · AGI +1 (from Rank B)',line:'Digger: “Sky gives you speed, Soren. Ground gives you patience.”'},
 ...(BOND_PAIRS_V6||[]).map(p=>({
  key:p.key,a:p.a,b:p.b,title:p.title,gains:{...(p.bonus||{})},bonus:p.bonusLabel||'',
  line:BOND_SCENES_V6?.[p.key]?.B?.title?('Campfire Heart-to-Heart: “'+BOND_SCENES_V6[p.key].B.title+'”'):p.title
 }))
];
function bondRankScale(rank){return rank==='A'?3:rank==='B'?2:1;}
function bondPairScale(bp,rank='C'){
 if(bp?.unlockAtRank==='B')return rank==='A'?2:rank==='B'?1:0;
 return bondRankScale(rank);
}
function formatBondBonus(bp,rank='C'){
 const mult=bondPairScale(bp,rank);
 if(mult<=0)return 'Unlocks via Campfire Heart-to-Heart (Rank B: DEF +1 · AGI +1)';
 const parts=[];
 if(bp.gains?.att)parts.push('ATT +'+(bp.gains.att*mult));
 if(bp.gains?.def)parts.push('DEF +'+(bp.gains.def*mult));
 if(bp.gains?.agi)parts.push('AGI +'+(bp.gains.agi*mult));
 if(bp.gains?.maxHp)parts.push('HP +'+(bp.gains.maxHp*mult));
 if(bp.gains?.maxMp)parts.push('MP +'+(bp.gains.maxMp*mult));
 return parts.length?parts.join(' · '):bp.bonus;
}
function computeUnitBondGains(unitId,partyIds){
 const out={att:0,def:0,agi:0,maxHp:0,hp:0,maxMp:0,mp:0};
 if(!partyIds||typeof partyIds[Symbol.iterator]!=='function')return out;
 const ids=partyIds instanceof Set?new Set(partyIds):new Set(partyIds);
 if(storyFlags.tytoPlithiverRecruited)ids.add('plithiver');
 for(const bp of BOND_PAIRS){
  if(bp.a!==unitId&&bp.b!==unitId)continue;
  if(!ids.has(bp.a)||!ids.has(bp.b))continue;
  const mult=bondPairScale(bp,storyFlags.bondRanks?.[bp.key]||'C');
  if(!mult)continue;
  for(const [k,v] of Object.entries(bp.gains||{}))out[k]=(out[k]||0)+v*mult;
 }
 return out;
}
function promoInfoFor(owlId,flags=storyFlags){
 const pid=flags?.promotions?.[owlId];
 if(!pid)return null;
 return PROMOTIONS?.[owlId]?.[pid]||null;
}
function hasSecretItemForOwl(owlId,flags=storyFlags){
 const branches=PROMOTIONS?.[owlId];
 if(!branches)return false;
 const first=Object.values(branches)[0];
 const itemKey=first?.secretItem;
 if(!itemKey)return false;
 if(flags?.secretItems?.[itemKey]||flags?.secretItems?.[owlId])return true;
 if(itemKey==='great_down_claws'&&flags?.twilightQuestComplete)return true;
 if(itemKey==='eglantine_star_stone'&&(openedProps?.has?.('tyto-stone')||flags?.spokenKeys?.['prologue::prop:tyto-stone']))return true;
 return false;
}
function promoDisplayTitle(branch,hasSecret){
 if(!branch)return '';
 return (hasSecret&&branch.secretTitle)?branch.secretTitle:branch.name;
}
function promoBattleReadyFor(id,fallback){
 const promo=promoInfoFor(id);
 if(promo?.art){
  const key='battle-'+promo.art+'.webp';
  if(hasAsset(key))return key;
 }
 return fallback;
}
function promoPortraitFor(id){
 const promo=promoInfoFor(id);
 if(promo?.art){
  const key=promo.art+'-portrait.webp';
  if(hasAsset(key))return key;
 }
 return null;
}
function promoChawTagClass(chaw){
 const key=String(chaw||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 return key?('promo-chaw-'+key):'promo-chaw-default';
}
function stripUnitMods(u){
 let out={...u,maxHp:u.maxHp??u.hp,maxMp:u.maxMp??u.mp??0,mp:u.mp??0,spells:[...(u.spells||[])],growth:u.growth?{...u.growth}:u.growth};
 if(u._appliedMods){
  const prev=u._appliedMods;
  for(const k of ['att','def','agi','maxHp','maxMp','mov']){
   if(prev[k])out[k]=(out[k]||0)-prev[k];
  }
 }
 if(u._appliedGrowth&&out.growth){
  for(const [k,v] of Object.entries(u._appliedGrowth)){
   if(v)out.growth[k]=Math.max(0,(out.growth[k]||0)-v);
  }
 }
 out._appliedGrowth=null;
 if(u._worldMpBuff){
  out.maxMp=Math.max(0,(out.maxMp||0)-u._worldMpBuff);
  out.mp=Math.max(0,Math.min(out.maxMp,(out.mp||0)-u._worldMpBuff));
  out._worldMpBuff=0;
 }
 out._seventhScrollMpApplied=false;
 if(u._grantedMilestoneSpell){
  out.spells=out.spells.filter(id=>id!==u._grantedMilestoneSpell);
  out._grantedMilestoneSpell=null;
 }
 if(u._grantedPromoSpell){
  out.spells=out.spells.filter(id=>id!==u._grantedPromoSpell);
  out._grantedPromoSpell=null;
 }
 if(u._baseCls){
  out.cls=u._baseCls;
 }
 out._appliedMods=null;
 out.accessory=null;
 out.drill=null;
 out.milestone=null;
 out.counterReduction=0;
 out.waterEvade=0;
 out.fleckDefImmune=false;
 out.windproof=false;
 out.stoopBonus=0;
 out.carryUpgrade=false;
 out.promotion=null;
 out.promotionChaw=null;
 out.promotionArt=null;
 out.promotionSecret=false;
 return out;
}
function ensureUnitMods(u,partyIds=null){
 storyFlags.chawPromotions=storyFlags.chawPromotions||{};
 storyFlags.promotions=storyFlags.promotions||{};
 storyFlags.talonUpgrades=storyFlags.talonUpgrades||{};
 storyFlags.bondRanks=storyFlags.bondRanks||{};
 storyFlags.equippedAccessories=storyFlags.equippedAccessories||{};
 storyFlags.chawDrills=storyFlags.chawDrills||{};
 const oldMaxHp=u.maxHp??u.hp;
 const oldMaxMp=u.maxMp??u.mp??0;
 const out=stripUnitMods(u);
 if(!out._baseCls)out._baseCls=out.cls||castOf(u.id)?.cls||'OWL';
 const applied={att:0,def:0,agi:0,maxHp:0,maxMp:0,mov:0};
 const addStat=(k,v)=>{
  if(!v)return;
  if(k==='hp'||k==='mp')return;
  out[k]=(out[k]||0)+v;
  applied[k]=(applied[k]||0)+v;
 };
 const pId=storyFlags.chawPromotions[u.id];
 const chaw=(CHAW_TREES[u.id]||[]).find(x=>x.id===pId);
 const up=storyFlags.talonUpgrades[u.id];
 if(chaw){
  out.cls=chaw.name.toUpperCase();
  for(const [k,v] of Object.entries(chaw.gains))addStat(k,v);
 }
 const promo=promoInfoFor(u.id,storyFlags);
 if(promo){
  const hasSecret=hasSecretItemForOwl(u.id,storyFlags);
  out.promotion=promo.id;
  out.promotionChaw=promo.chaw||null;
  out.promotionArt=promo.art||null;
  out.promotionSecret=hasSecret;
  out.cls=promoDisplayTitle(promo,hasSecret);
  addStat('maxHp',3);
  for(const pk of (promo.primary||[])){
   if(pk==='hp')addStat('maxHp',1);
   else if(pk==='mp')addStat('maxMp',1);
   else addStat(pk,1);
  }
  if(hasSecret){
   addStat('maxHp',1);
   addStat('maxMp',1);
   addStat('att',1);
   addStat('def',1);
   addStat('agi',1);
   addStat('mov',1);
  }
  if(promo.growth){
   const baseG={...(out.growth||{hp:2,mp:1,att:1,def:1,agi:1})};
   const appliedG={};
   for(const [gk,gv] of Object.entries(promo.growth)){
    if(!gv)continue;
    baseG[gk]=(baseG[gk]||0)+gv;
    appliedG[gk]=gv;
   }
   out.growth=baseG;
   out._appliedGrowth=appliedG;
  }
  if(promo.technique&&!out.spells.includes(promo.technique)){
   out.spells=[...out.spells,promo.technique];
   out._grantedPromoSpell=promo.technique;
  }
  if(promo.passive?.stoopBonus)out.stoopBonus=promo.passive.stoopBonus;
  if(promo.passive?.carryUpgrade){
   out.carryUpgrade=true;
   out.canCarry=true;
  }
 }
 if(up==='power')addStat('att',2);
 else if(up==='finesse')addStat('agi',2);
 else if(up==='focus'){addStat('maxMp',3);addStat('att',1);}
 else if(up==='balance'){addStat('def',2);addStat('maxHp',3);}
 const eqAccId=storyFlags.equippedAccessories[u.id];
 const acc=eqAccId&&ACCESSORIES?.[eqAccId]?ACCESSORIES[eqAccId]:null;
 if(acc){
  out.accessory=acc.id;
  if(acc.att)addStat('att',acc.att);
  if(acc.def)addStat('def',acc.def);
  if(acc.agi)addStat('agi',acc.agi);
  if(acc.maxMp)addStat('maxMp',acc.maxMp);
  if(acc.mov)addStat('mov',acc.mov);
  if(acc.counterReduction)out.counterReduction=Number(acc.counterReduction||0);
  if(acc.waterEvade)out.waterEvade=Number(acc.waterEvade||0);
  if(acc.fleckDefImmune)out.fleckDefImmune=true;
  if(acc.windproof)out.windproof=true;
 }
 if(u.id==='soren'&&storyFlags.sorenChawMilestone&&CHAW_MILESTONES?.[storyFlags.sorenChawMilestone]){
  const ms=CHAW_MILESTONES[storyFlags.sorenChawMilestone];
  out.milestone=ms.id;
  if(ms.movBonus)addStat('mov',ms.movBonus);
  if(ms.grantsSpell&&!out.spells.includes(ms.grantsSpell)){
   out.spells=[...out.spells,ms.grantsSpell];
   out._grantedMilestoneSpell=ms.grantsSpell;
  }
 }
 const drillId=storyFlags.chawDrills[u.id];
 const drill=drillId&&CHAW_TRAINING?.[drillId]?CHAW_TRAINING[drillId]:null;
 out.drill=drill?.id||null;
 if(drill){
  if(drill.att)addStat('att',drill.att);
  if(drill.def)addStat('def',drill.def);
  if(drill.agi)addStat('agi',drill.agi);
  if(drill.hp)addStat('maxHp',drill.hp);
  if(drill.mp)addStat('maxMp',drill.mp);
  if(drill.mov)addStat('mov',drill.mov);
 }
 const bondGains=computeUnitBondGains(u.id,partyIds);
 for(const [k,v] of Object.entries(bondGains))addStat(k,v);
 const hpDelta=out.maxHp-oldMaxHp;
 const mpDelta=out.maxMp-oldMaxMp;
 out.hp=Math.max(1,Math.min(out.maxHp,(u.hp??oldMaxHp)+hpDelta));
 out.mp=Math.max(0,Math.min(out.maxMp,(u.mp??oldMaxMp)+mpDelta));
 out._appliedMods=applied;
 out._bondGains=bondGains;
 return out;
}
function renderPartyHub(){
 const b=$('party-body');if(!b)return;
 const inBattle=(mode==='battle'&&state?.units&&state.units.length>0);
 if(inBattle){
  if(activeHubTab!=='battle-roster'&&activeHubTab!=='bonds'&&activeHubTab!=='folios'&&activeHubTab!=='bestiary'&&activeHubTab!=='log')activeHubTab='battle-roster';
 }else if(activeHubTab==='battle-roster'){
  activeHubTab='trio';
 }
 for(const tabBtn of $('hub-tabs')?.querySelectorAll?.('button')||[]){
  const ht=tabBtn.dataset.htab;
  if(inBattle){
   tabBtn.hidden=(ht==='trio'||ht==='promote'||ht==='upgrades'||ht==='gear');
  }else{
   tabBtn.hidden=(ht==='battle-roster');
  }
  tabBtn.classList.toggle('is-active',ht===activeHubTab);
 }
 updateFolioBadges();
 const closeBtn=$('party-close-btn');
 if(closeBtn)closeBtn.textContent=inBattle?'RETURN TO BATTLE':'RETURN TO EXPLORING';
 const rawParty=inBattle
  ?state.units.filter(u=>u.side==='hero').map(u=>{
     const status=u.escaped?'ESCAPED':(u.hp<=0||!alive(u))?'FALLEN':(u.id===state.active)?'ACTIVE TURN':(state.queue?.includes(u.id))?'NEXT UP':'ACTED';
     return {...u,battleStatus:status};
    })
  :explorePartyList();
 if(!rawParty.some(u=>u.id===selectedHubOwl))selectedHubOwl=rawParty[0]?.id||'soren';
 const cur=rawParty.find(u=>u.id===selectedHubOwl)||rawParty[0];
 const partyIds=new Set(rawParty.map(u=>u.id));
 if(inBattle&&state?.pendingHeroes?.length){
  for(const pu of state.pendingHeroes)partyIds.add(pu.id);
 }
 if(storyFlags.tytoPlithiverRecruited)partyIds.add('plithiver');
 const activeBonds=BOND_PAIRS.filter(bp=>partyIds.has(bp.a)&&partyIds.has(bp.b));
 const forgeUnlocked=Boolean(storyFlags.fallResolved);

 const rosterRoleOf=u=>{
  if(u?.rescueGuest||u?.id==='ezylryb')return 'RESCUE GUEST';
  if(u?.id==='plithiver')return 'COMPANION';
  if(u?.reserve)return 'RESERVE';
  return 'REGULAR';
 };
 const isGuestUnit=u=>Boolean(u?.rescueGuest||u?.id==='ezylryb');
 // Standard party cards summary always included so existing tests & quick glances work
 const cardsHtml=rawParty.map(u=>{
  const c=castOf(u.id);
  const role=rosterRoleOf(u);
  const sp=(u.spells||[]).map(id=>CT_TECHS[id]?.name||SPELLS[id]?.name||id).join(', ')||'Talon Strike';
  const herbs=(u.items||[]).length+(u.id==='soren'?bonusHerbs:0);
  const attTotal=u.att+(inBattle?0:bonusAtt);
  const accName=u.accessory&&ACCESSORIES?.[u.accessory]?ACCESSORIES[u.accessory].name:'';
  const attLine=' · ATT '+attTotal+(!inBattle&&bonusAtt?' (Iron Claws)':'')+' · AGI '+u.agi+' · DEF '+u.def;
  const roleTag=role!=='REGULAR'?' <span class="party-role-badge" style="color:#8ce6ff;font-size:10px;font-weight:900">['+role+']</span>':'';
  const stBadge=inBattle?' · <span style="color:#ffd86b;font-weight:900">['+u.battleStatus+']</span>':'';
  const promo=promoInfoFor(u.id);
  const portKey=promoPortraitFor(u.id)||c.portrait;
  const promoFallbackTag=(promo&&!promoPortraitFor(u.id))?' <span class="promo-class-tag '+promoChawTagClass(promo.chaw)+'">'+u.cls+'</span>':'';
  return '<div class="party-card" data-unit-id="'+u.id+'" data-role="'+role+'"><img data-variant="'+(u.variant||0)+'" data-asset-key="'+(portKey||'')+'" src="'+asset(portKey)+'" alt=""><div><b>'+u.name+'</b> · LV '+(u.lv||1)+roleTag+promoFallbackTag+stBadge+'<br>'+u.cls+' · HP '+u.hp+'/'+u.maxHp+' MP '+u.mp+'/'+u.maxMp+attLine+'<div class="party-skill">Techs: '+sp+(accName?' · Gear: '+accName:'')+' · Herbs: '+herbs+(PASSIVE_TRAITS[u.id]?'<br>Trait: '+PASSIVE_TRAITS[u.id]:'')+'</div></div></div>';
 }).join('');

 const owlSelectorHtml='<div class="dd2-owl-list">'+rawParty.map(u=>{
  const c=castOf(u.id);
  const role=rosterRoleOf(u);
  const portKey=promoPortraitFor(u.id)||c.portrait;
  const pillBadge=inBattle?'<span style="font-size:9px;color:#ffd86b;display:block">'+(role==='RESCUE GUEST'?'RESCUE GUEST · ':'')+u.battleStatus+'</span>':'';
  return '<button type="button" class="dd2-owl-pill'+(u.id===cur.id?' is-active':'')+'" data-select-owl="'+u.id+'"><img data-asset-key="'+(portKey||'')+'" src="'+asset(portKey)+'" alt=""><div><b>'+u.name+'</b><br>'+u.cls+pillBadge+'</div><span class="dd2-owl-lv">'+(u.lv||1)+'</span></button>';
 }).join('')+'</div>';

 if(activeHubTab==='trio'){
  const eligible=rawParty.filter(u=>u.id!=='plithiver'&&!isGuestUnit(u));
  if(!Array.isArray(storyFlags.activePartyIds)||!storyFlags.activePartyIds.length){
   storyFlags.activePartyIds=eligible.slice(0,3).map(u=>u.id);
  }
  const trioPick=selectActiveTrio(eligible,{activePartyIds:storyFlags.activePartyIds,maxSize:3});
  const activeSet=new Set(trioPick.active.map(u=>u.id));
  storyFlags.activePartyIds=[...activeSet];
  const atbModeNow=storyFlags.atbMode==='active'?'active':'wait';
  b.innerHTML=
   '<div class="ct-trio-note"><b>Chrono Trigger Active Trio (Max 3 Owls):</b> Choose which 3 owls fly into ATB battles together. Benched owls automatically earn <b>75% EXP</b> after every victory. ' +
   '<button type="button" class="ct-trio-btn" id="hub-atb-mode-toggle" style="margin-left:8px">ATB MODE: '+atbModeNow.toUpperCase()+'</button></div>'+
   '<div class="ct-trio-grid">'+eligible.map(u=>{
    const inTrio=activeSet.has(u.id);
    const c=castOf(u.id);
    const portKey=promoPortraitFor(u.id)||c.portrait;
    const techs=(u.spells||[]).map(id=>CT_TECHS[id]?.name||id).join(', ')||'Talon Strike';
    return '<div class="ct-trio-card'+(inTrio?' is-in-trio':'')+'" data-trio-owl="'+u.id+'">'+
     '<img src="'+asset(portKey)+'" alt="">'+
     '<div class="ct-trio-meta">'+
      '<div class="ct-trio-name">'+u.name+' <span style="font-size:11px;color:#ffd878">LV '+(u.lv||1)+'</span></div>'+
      '<div class="ct-trio-stats">'+u.cls+' · HP '+u.hp+'/'+u.maxHp+' · MP '+u.mp+'/'+u.maxMp+' · AGI '+u.agi+'<br>Techs: '+techs+'</div>'+
      '<button type="button" class="ct-trio-btn" data-toggle-trio="'+u.id+'">'+(inTrio?'★ IN ACTIVE TRIO (BENCH)':'+ ADD TO ACTIVE TRIO')+'</button>'+
     '</div></div>';
   }).join('')+'</div>';
  $('hub-atb-mode-toggle')?.addEventListener('click',()=>{
   storyFlags.atbMode=storyFlags.atbMode==='active'?'wait':'active';
   if($('atb-mode-select'))$('atb-mode-select').value=storyFlags.atbMode;
   save();sfx.tick();renderPartyHub();
  });
  for(const btn of b.querySelectorAll('[data-toggle-trio]')){
   btn.addEventListener('click',()=>{
    const oid=btn.dataset.toggleTrio;
    const curIds=[...(storyFlags.activePartyIds||[])].filter(id=>eligible.some(u=>u.id===id));
    if(curIds.includes(oid)){
     if(curIds.length<=1)return; // Always keep at least 1 active owl
     storyFlags.activePartyIds=curIds.filter(id=>id!==oid);
    }else{
     const next=[...curIds,oid];
     if(next.length>3)next.shift();
     storyFlags.activePartyIds=next;
    }
    save();sfx.tick();renderPartyHub();
   });
  }
  return;
 }

 if(activeHubTab==='log'){
  const hist=storyFlags.dialogueHistory||[];
  const logHtml=hist.length
   ?'<div class="dialogue-log-list">'+[...hist].reverse().map(e=>'<div class="dialogue-log-entry"><b>'+e.speaker+':</b> '+formatDialogueHtml(e.line)+'</div>').join('')+'</div>'
   :'<div class="dd2-rule-banner">No conversation lines recorded yet — talk to owls and inspect landmarks as you travel.</div>';
  b.innerHTML='<div class="dd2-rule-banner"><b>Conversation Log</b> · Recent dialogue lines (newest first, up to 60 lines).</div>'+logHtml;
  return;
 }

 if(activeHubTab==='folios'){
  const unlocked=new Set(storyFlags.unlockedFolios||[]);
  const unreadSet=new Set(storyFlags.unreadFolios||[]);
  const order=(Array.isArray(ALL_FOLIO_ORDER)&&ALL_FOLIO_ORDER.length)?ALL_FOLIO_ORDER:Object.keys(ALL_FOLIOS||{});
  const loreNavHtml='<div class="carbon-lore-nav"><button type="button" class="carbon-nav-btn is-active" data-lore-view="folios">ILLUMINATED FOLIOS (I–XII)</button><button type="button" class="carbon-nav-btn" data-lore-view="bestiary">SPECIES &amp; CREATURE BESTIARY</button></div>';
  const foliosHtml=loreNavHtml+
   '<div class="dd2-rule-banner"><b>Illuminated Lore Folios</b> · Discover rich chapters of Owl Kingdom history as you explore. Re-read any unlocked folio anytime.</div>'+
   '<div class="dd2-folios-grid">'+order.map(fid=>{
    const f=ALL_FOLIOS?.[fid];if(!f)return '';
    const isOpen=unlocked.has(fid);
    const isNew=isOpen&&unreadSet.has(fid);
    return '<div class="dd2-folio-card'+(isOpen?'':' is-locked')+'"><div><b>Folio '+(f.numeral||'I')+' · '+(isOpen?f.title:'Undiscovered Folio')+(isNew?' <span class="unread-badge">NEW</span>':'')+'</b>'+
     '<small>'+(isOpen?(f.epigraph||f.kicker||'Illuminated chronicle page'):'Unlocked as the journey unfolds ('+(f.unlockHint||'explore onward')+')')+'</small></div>'+
     '<button type="button" class="dd2-up-btn" data-folio-id="'+fid+'" '+(isOpen?'':'disabled')+'>'+(isOpen?'READ FOLIO':'LOCKED')+'</button></div>';
   }).join('')+'</div>';
  b.innerHTML=foliosHtml;
  for(const btn of b.querySelectorAll?.('button')||[]){
   if(btn.dataset.folioId){
    btn.addEventListener('click',()=>{sfx.confirm();showFolio(btn.dataset.folioId);});
   }else if(btn.dataset.loreView){
    btn.addEventListener('click',()=>{activeHubTab=btn.dataset.loreView;sfx.tick();renderPartyHub();});
   }
  }
  return;
 }

 if(activeHubTab==='bestiary'){
  const entries=Object.values(BESTIARY_ENTRIES||{});
  const curCat=selectedBestiaryCategory||'all';
  const filtered=curCat==='all'?entries:entries.filter(e=>e.category===curCat);
  if(!filtered.some(e=>e.id===selectedBestiarySpecies)){
   selectedBestiarySpecies=filtered[0]?.id||entries[0]?.id||'barn_owl';
  }
  const curSp=BESTIARY_ENTRIES?.[selectedBestiarySpecies]||filtered[0]||entries[0];
  const loreNavHtml='<div class="carbon-lore-nav"><button type="button" class="carbon-nav-btn" data-lore-view="folios">ILLUMINATED FOLIOS (I–XII)</button><button type="button" class="carbon-nav-btn is-active" data-lore-view="bestiary">SPECIES &amp; CREATURE BESTIARY</button></div>';
  const catCounts={all:entries.length,band:0,allies:0,creatures:0,enemies:0};
  for(const e of entries)if(catCounts[e.category]!==undefined)catCounts[e.category]++;
  const catBarHtml='<div class="carbon-cat-bar">'+
   '<button type="button" class="carbon-cat-pill'+(curCat==='all'?' is-active':'')+'" data-bcat="all">ALL ('+catCounts.all+')</button>'+
   '<button type="button" class="carbon-cat-pill'+(curCat==='band'?' is-active':'')+'" data-bcat="band">THE BAND ('+catCounts.band+')</button>'+
   '<button type="button" class="carbon-cat-pill'+(curCat==='allies'?' is-active':'')+'" data-bcat="allies">ALLIES ('+catCounts.allies+')</button>'+
   '<button type="button" class="carbon-cat-pill'+(curCat==='creatures'?' is-active':'')+'" data-bcat="creatures">CREATURES ('+catCounts.creatures+')</button>'+
   '<button type="button" class="carbon-cat-pill'+(curCat==='enemies'?' is-active':'')+'" data-bcat="enemies">HOSTILES ('+catCounts.enemies+')</button>'+
  '</div>';
  const ngLevel=Number(storyFlags.ngPlus||0);
  const bestiaryPortrait=e=>pickAsset(e.portrait,(e.id||'').includes('crow')?'sprite-crow.webp':'guard-bust.webp');
  const listHtml='<div class="carbon-species-items">'+filtered.map(e=>{
   const isSel=e.id===curSp.id;
   const ngTag=(ngLevel>0&&e.category==='enemies')?'<span class="carbon-pill carbon-pill-ngplus" style="font-size:8px">NG+</span>':'';
   return '<button type="button" class="carbon-species-item'+(isSel?' is-active':'')+'" data-bestiary-id="'+e.id+'">'+
    '<div class="carbon-species-thumb"><img src="'+asset(bestiaryPortrait(e))+'" alt="'+e.name+'"></div>'+
    '<div class="carbon-species-item-text"><span class="carbon-species-item-name">'+e.name+'</span>'+
    '<span class="carbon-species-item-latin">'+e.latin+'</span></div>'+
    ngTag+
    '<span class="carbon-pill" style="font-size:8.5px">'+e.categoryLabel+'</span></button>';
  }).join('')+'</div>';
  const curIsNgEnemy=ngLevel>0&&curSp.category==='enemies';
  const dispStats=curIsNgEnemy?scaleEnemyStatsForNgPlus(curSp.stats,ngLevel):curSp.stats;
  const statsHtml='<div class="carbon-stats-row">'+
   '<div class="carbon-stat-cell"><span>HP</span><b>'+dispStats.hp+'</b></div>'+
   '<div class="carbon-stat-cell"><span>ATT</span><b>'+dispStats.att+'</b></div>'+
   '<div class="carbon-stat-cell"><span>DEF</span><b>'+dispStats.def+'</b></div>'+
   '<div class="carbon-stat-cell"><span>AGI</span><b>'+dispStats.agi+'</b></div>'+
   '<div class="carbon-stat-cell"><span>MOV</span><b>'+dispStats.mov+'</b></div>'+
  '</div>';
  const skillsHtml='<div class="carbon-skills-grid">'+curSp.signatureSkills.map(sk=>
   '<div class="carbon-skill-box"><b>✦ '+sk.name+'</b><span>'+sk.desc+'</span></div>'
  ).join('')+'</div>';
  const storyReps=(()=>{
   if(curSp.id==='pure_one_raider')return storyFlags.act2EzylrybRescued?curSp.reps:'Jatt, Jutt, Krag, Masked Sentry';
   if(curSp.id==='whiskered_screech_owl'){
    if(!storyFlags.greatTreeReached&&!storyFlags.act2Started)return 'Whiskered Screech Owls of Kiel';
    return (storyFlags.act2EzylrybRescued||storyFlags.ch4Cleared||storyFlags.act2Started)?curSp.reps:'Ezylryb';
   }
   if(!storyFlags.fallResolved&&curSp.id!=='barn_owl'&&curSp.id!=='blind_snake')return 'Encountered later in the chronicle';
   return curSp.reps;
  })();
  const storyAnatomy=(()=>{
   if(curSp.id==='whiskered_screech_owl'&&!storyFlags.greatTreeReached&&!storyFlags.act2Started){
    return 'Distinguished by conspicuous facial bristles (whiskers) protruding beside the bill, small feathered ear tufts, and heavily barred bark-camouflaged plumage. In the Northern Kingdoms and the Great Tree, veteran Whiskered Screech Owls are revered as masters of atmospheric turbulence and storm-reading.';
   }
   return curSp.anatomy;
  })();
  const ngDossierPill=curIsNgEnemy?'<span class="carbon-pill carbon-pill-ngplus">NG+ · ×1.2 HP &amp; ATT</span>':'';
  const dossierHtml='<div class="carbon-species-dossier">'+
   '<div class="carbon-dossier-head">'+
    '<div class="carbon-dossier-avatar"><img src="'+asset(bestiaryPortrait(curSp))+'" alt="'+curSp.name+'"></div>'+
    '<div class="carbon-dossier-titles">'+
     '<div class="carbon-kicker">SPECIES DOSSIER · '+curSp.order.toUpperCase()+' · '+curSp.family.toUpperCase()+'</div>'+
     '<h3 class="carbon-dossier-name">'+curSp.name+'</h3>'+
     '<div class="carbon-dossier-latin"><em>'+curSp.latin+'</em> · Wingspan: '+curSp.wingspan+'</div>'+
     '<div class="carbon-pill-row">'+
      '<span class="carbon-pill carbon-pill-amber">🏰 '+curSp.kingdom+'</span>'+
      '<span class="carbon-pill">👑 Reps: '+storyReps+'</span>'+
      ngDossierPill+
     '</div>'+
    '</div>'+
   '</div>'+
   '<div class="carbon-section">'+
    '<div class="carbon-section-title"><span>🪶</span> Anatomy &amp; Kathryn Lasky Lore</div>'+
    '<p style="margin:0;font-size:11.5px;line-height:1.55;color:#d8dbe2">'+storyAnatomy+'</p>'+
   '</div>'+
   '<div class="carbon-section">'+
    '<div class="carbon-section-title"><span>⚔️</span> Tactical Battle Profile · '+curSp.combatRole+'</div>'+
    statsHtml+skillsHtml+
    '<div style="margin-top:6px;font-size:11px;color:#a8ffd2"><b>Dual-Tech Synergy:</b> '+curSp.dualTechSynergy+'</div>'+
   '</div>'+
   '<div class="carbon-section">'+
    '<div class="carbon-section-title"><span>🔥</span> Colliering, Charcoal &amp; Carbon Ember Lore</div>'+
    '<p style="margin:0;font-size:11.5px;line-height:1.55;color:#ffdca0">'+curSp.collieringAffinity+'</p>'+
   '</div>'+
  '</div>';
  b.innerHTML=loreNavHtml+
   '<div class="dd2-rule-banner"><b>Carbon Species &amp; Creature Compendium</b> · Natural history, Kathryn Lasky book lore, taxonomic classifications, combat profiles, and Colliering ember affinities across all '+entries.length+' owl species and creatures of the known kingdoms.</div>'+
   '<div class="carbon-bestiary-wrap">'+
   '<div class="carbon-species-list">'+catBarHtml+listHtml+'</div>'+
   dossierHtml+
  '</div>';
  for(const btn of b.querySelectorAll('button')){
   if(btn.dataset.loreView){
    btn.addEventListener('click',()=>{activeHubTab=btn.dataset.loreView;sfx.tick();renderPartyHub();});
   }else if(btn.dataset.bcat){
    btn.addEventListener('click',()=>{selectedBestiaryCategory=btn.dataset.bcat;sfx.tick();renderPartyHub();});
   }else if(btn.dataset.bestiaryId){
    btn.addEventListener('click',()=>{selectedBestiarySpecies=btn.dataset.bestiaryId;sfx.tick();renderPartyHub();});
   }
  }
  return;
 }

 if(inBattle&&activeHubTab==='bonds'){
  const shownBonds=activeBonds;
  const bondsHtml=shownBonds.length
   ?'<div class="dd2-bonds-grid">'+shownBonds.map(bp=>{
     const rank=storyFlags.bondRanks?.[bp.key]||'C';
     return '<div class="dd2-bond-card"><div><b>'+bp.title+'</b> <span style="color:#ffd86b;font-size:10px">[BAND BOND · ACTIVE]</span><br><span class="party-skill">Applied Combat Bonus: '+formatBondBonus(bp,rank)+'</span><br><small style="color:#d8cbb0">'+bp.line+'</small></div>'+
      '<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="dd2-bond-rank">'+rank+'</span>'+
      '<span style="font-size:9.5px;color:#b8ccb8">READ-ONLY</span></div></div>';
    }).join('')+'</div>'
   :'<div class="dd2-rule-banner">No active paired Bonds yet — travel together with allies to unlock paired combat bonuses.</div>';
  let extra='';
  if(storyFlags.tytoPlithiverRecruited){
   const pc=castOf('plithiver');
   extra+='<div class="party-card" style="margin-top:8px"><img src="'+asset(pc.portrait)+'" alt=""><div><b>Mrs. Plithiver</b> · COMPANION<br>NEST-MAID · Field Listening Active</div></div>';
  }
  extra+=renderPersonalQuestsSectionHtml();
  if(storyFlags.chronicle.length){
   extra+='<div class="party-card" style="margin-top:8px;grid-template-columns:1fr"><div><b>Chronicle &amp; Memories</b><div class="party-skill">'+storyFlags.chronicle.map(e=>'• '+e).join('<br>')+'</div></div></div>';
  }
  b.innerHTML='<div style="padding:10px 12px;background:rgba(8,16,40,.85);border:1px solid rgba(255,216,107,.3);border-radius:4px;color:#f0e4cf">'+
   '<div style="text-align:center;margin-bottom:8px"><b style="color:var(--sf-gold);font-size:13px;letter-spacing:.05em">BAND BONDS &amp; CHRONICLE · READ-ONLY</b></div>'+
   bondsHtml+extra+'</div>';
  return;
 }

 if(inBattle){
  const curBonds=activeBonds.filter(bp=>bp.a===cur.id||bp.b===cur.id);
  const bondCallout=(curBonds.length?curBonds:activeBonds).map(bp=>{
   const rank=storyFlags.bondRanks?.[bp.key]||'C';
   return '<div style="margin-top:10px;padding:8px 10px;background:rgba(16,32,46,.9);border:1px solid rgba(229,189,114,.45);border-radius:5px;text-align:left">'+
    '<b style="color:#ffe699">Band Bond · '+bp.title+' (Rank '+rank+')</b> <span class="party-skill">· '+formatBondBonus(bp,rank)+' (Active)</span><br>'+
    '<small style="color:#e6dac0">'+bp.line+'</small></div>';
  }).join('');
  b.innerHTML='<div class="dd2-upgrades-wrap">'+owlSelectorHtml+
   '<div style="padding:14px 12px;background:rgba(8,16,40,.85);border:1px solid rgba(255,216,107,.3);border-radius:4px;color:#f0e4cf;text-align:center">'+
   '<b style="color:var(--sf-gold);font-size:13px;letter-spacing:.05em">BATTLE ROSTER · READ-ONLY</b><br>'+
   'View Band combat stats without spending a turn. Upgrades and promotions are managed during exploration and camp.'+
   '<div style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;text-align:left">'+cardsHtml+'</div>'+
   bondCallout+
   '</div></div>';
  for(const btn of b.querySelectorAll?.('button')||[]){
   if(btn.dataset.selectOwl){
    btn.addEventListener('click',()=>{selectedHubOwl=btn.dataset.selectOwl;sfx.tick();renderPartyHub();});
   }
  }
  return;
 }

 if(activeHubTab==='upgrades'){
  if(isGuestUnit(cur)){
   b.innerHTML='<div class="dd2-rule-banner"><b>Mentor · Rescue Guest</b> · Ezylryb is temporarily escorted out of St. Aegolius and does not take Band talon upgrades.</div>'+
    '<div class="dd2-upgrades-wrap">'+owlSelectorHtml+'<div class="dd2-promote-card"><div><b>'+cur.name+'</b> · '+cur.cls+' LV '+cur.lv+'<br><span style="font-size:11px;color:#d6cbb5">Rescue guest mentor — upgrades apply only to permanent Band owls.</span></div></div></div>';
  }else{
   const curUp=storyFlags.talonUpgrades?.[cur.id]||null;
   const upGains={power:{att:2},finesse:{agi:2},focus:{maxMp:3,att:1},balance:{def:2,maxHp:3}};
   const prevG=upGains[curUp]||{};
   const baseStatWithoutUp=k=>{
    const curVal=k==='att'?(cur.att+bonusAtt):(cur[k]??0);
    return curVal-(prevG[k]||0);
   };
   const lockBanner=forgeUnlocked?'':'<div class="dd2-rule-banner"><b>Unlocks After Tyto</b> · Owlet footing stays unmodified during Tyto &amp; the Brook Scuffle; Talon Upgrades unlock after departure.</div>';
   const statLabel={att:'ATT',def:'DEF',agi:'AGI',maxHp:'HP',maxMp:'MP'};
   const pillars=[
    {id:'power',cls:'p-power',title:'POWER',sub:'Heavy Iron Claws',cand:{att:2}},
    {id:'finesse',cls:'p-finesse',title:'FINESSE',sub:'Feather-Light Talons',cand:{agi:2}},
    {id:'focus',cls:'p-focus',title:'FOCUS',sub:'Star-Metal Tips',cand:{maxMp:3,att:1}},
    {id:'balance',cls:'p-balance',title:'BALANCE',sub:'Ga’Hoolian Steel',cand:{def:2,maxHp:3}}
   ];
   b.innerHTML=lockBanner+'<div class="dd2-upgrades-wrap">'+owlSelectorHtml+'<div class="dd2-pillars">'+pillars.map(p=>{
    const chosen=curUp===p.id;
    const keys=[...new Set([...Object.keys(p.cand),...Object.keys(prevG)])];
    const rowsHtml=keys.map(k=>{
     const curVal=k==='att'?(cur.att+bonusAtt):(cur[k]??0);
     const nextVal=chosen?curVal:(baseStatWithoutUp(k)+(p.cand[k]||0));
     return '<div class="dd2-p-row"><span>'+(statLabel[k]||k.toUpperCase())+'</span><b>'+curVal+' ▸ '+nextVal+'</b></div>';
    }).join('');
    return '<div class="dd2-pillar '+p.cls+'"><div><div class="dd2-p-title">'+p.title+'</div><div class="dd2-p-sub">'+p.sub+'</div>'+
     '<div class="dd2-p-stats">'+rowsHtml+'</div></div>'+
     '<button type="button" class="dd2-up-btn" data-up-owl="'+cur.id+'" data-up-id="'+p.id+'" '+(!forgeUnlocked||chosen?'disabled':'')+'>'+(chosen?'EQUIPPED':!forgeUnlocked?'LOCKED':'UPGRADE')+'</button></div>';
   }).join('')+'</div></div>';
  }
  }else if(activeHubTab==='gear'){
  if(isGuestUnit(cur)){
   b.innerHTML='<div class="dd2-rule-banner"><b>Mentor · Rescue Guest</b> · Ezylryb fights with his own seasoned steel during the rescue extraction.</div>'+
    '<div class="dd2-upgrades-wrap">'+owlSelectorHtml+'<div class="dd2-promote-card"><div><b>'+cur.name+'</b> · '+cur.cls+' LV '+cur.lv+'<br><span style="font-size:11px;color:#d6cbb5">Forge fittings and Chaw drills apply only to permanent Band owls.</span></div></div></div>';
  }else{
   const eqId=storyFlags.equippedAccessories?.[cur.id]||null;
   const curAcc=eqId&&ACCESSORIES?.[eqId]?ACCESSORIES[eqId]:null;
   const owned=new Set(storyFlags.ownedAccessories||[]);
   const accList=Object.values(ACCESSORIES||{}).filter(acc=>(!acc.requiresFlag||storyFlags[acc.requiresFlag])&&(!acc.craftedOnly||owned.has(acc.id)||eqId===acc.id));
   const baseStatWithoutAcc=k=>{
    const curVal=k==='att'?(cur.att+bonusAtt):k==='maxMp'?(cur.maxMp??cur.mp??0):(cur[k]??0);
    return curVal-(curAcc?.[k]||0);
   };
   const accCards=accList.map(acc=>{
    const isEq=eqId===acc.id;
    const isOwned=forgeUnlocked&&(acc.craftedOnly?owned.has(acc.id):acc.requiresFlag?Boolean(storyFlags[acc.requiresFlag]):(owned.has(acc.id)||storyFlags.greatTreeReached||Boolean(storyFlags.grantedKeys?.['bubo-iron-claws'])));
    const nextAtt=baseStatWithoutAcc('att')+(acc.att||0);
    const nextDef=baseStatWithoutAcc('def')+(acc.def||0);
    const nextAgi=baseStatWithoutAcc('agi')+(acc.agi||0);
    const nextMp=baseStatWithoutAcc('maxMp')+(acc.maxMp||0);
    const nextMov=baseStatWithoutAcc('mov')+(acc.mov||0);
    const deltas=[];
    if((cur.att+bonusAtt)!==nextAtt||acc.att)deltas.push('ATT '+(cur.att+bonusAtt)+' → '+nextAtt);
    if(cur.def!==nextDef||acc.def)deltas.push('DEF '+cur.def+' → '+nextDef);
    if(cur.agi!==nextAgi||acc.agi)deltas.push('AGI '+cur.agi+' → '+nextAgi);
    if((cur.maxMp??0)!==nextMp||acc.maxMp)deltas.push('MP '+(cur.maxMp??0)+' → '+nextMp);
    if((cur.mov??5)!==nextMov||acc.mov)deltas.push('MOV '+(cur.mov??5)+' → '+nextMov);
    if(acc.counterReduction)deltas.push('-'+acc.counterReduction+' Counter DMG taken');
    if(acc.perchCoverBonus)deltas.push('T Perch Cover 30% → '+(30+acc.perchCoverBonus)+'%');
    if(acc.waterEvade)deltas.push('+'+acc.waterEvade+'% evade next to water');
    if(acc.fleckDefImmune)deltas.push('Immune to fleck -2 DEF');
    if(acc.windproof)deltas.push('Windproof (no wind push)');
    const accIcon=acc.icon&&hasAsset(acc.icon)?acc.icon:(acc.fallbackIcon||'');
    return '<div class="dd2-gear-card'+(isEq?' is-equipped':'')+'">'+
     '<div style="display:flex;align-items:center;gap:10px">'+
     (accIcon?'<img class="dd2-gear-icon" src="'+asset(accIcon)+'" alt="'+acc.name+'">':'')+
     '<div><b>'+acc.name+'</b> <span class="dd2-gear-meta">· '+(acc.slot||'talons').toUpperCase()+' · Cost: '+(acc.cost||0)+' · '+(isEq?'EQUIPPED':isOwned?'OWNED':forgeUnlocked?'BUBO’S FORGE':'LOCKED IN TYTO')+'</span>'+
     '<div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">'+acc.desc+'</div>'+
     '<div class="dd2-gear-delta">'+(deltas.join(' · ')||acc.summary)+'</div>'+
     '<div style="font-size:10px;color:#b8c4d8;margin-top:2px">'+acc.tradeoff+'</div></div></div>'+
     (isEq
      ?'<button type="button" class="dd2-up-btn" data-unequip-owl="'+cur.id+'">UNEQUIP</button>'
      :'<button type="button" class="dd2-up-btn" data-equip-owl="'+cur.id+'" data-acc-id="'+acc.id+'" '+(!isOwned?'disabled':'')+'>'+(isOwned?'EQUIP':'LOCKED')+'</button>')+
     '</div>';
   }).join('');
   const curDrillId=storyFlags.chawDrills?.[cur.id]||null;
   const drillList=Object.values(CHAW_TRAINING||{});
   const drillCards=drillList.map(dr=>{
    const isAct=curDrillId===dr.id;
    return '<div class="dd2-gear-card'+(isAct?' is-equipped':'')+'">'+
     '<div><b>'+dr.name+'</b> <span class="dd2-gear-meta">· '+(dr.storyLabel||'CHAW DRILL')+' · '+(isAct?'ACTIVE DRILL':forgeUnlocked?'AVAILABLE':'UNLOCKS LATER')+'</span>'+
     '<div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">'+dr.desc+'</div>'+
     '<div class="dd2-gear-delta">'+dr.summary+'</div></div>'+
     '<button type="button" class="dd2-up-btn" data-drill-owl="'+cur.id+'" data-drill-id="'+dr.id+'" '+(!forgeUnlocked||isAct?'disabled':'')+'>'+(isAct?'ACTIVE':!forgeUnlocked?'LOCKED':'DRILL')+'</button>'+
     '</div>';
   }).join('');
   const atGreatTree=Boolean(storyFlags.greatTreeReached||storyFlags.act2Started||storyFlags.grantedKeys?.['bubo-iron-claws']);
   const gearAccessible=Boolean(forgeUnlocked&&(atGreatTree||owned.size>0||Boolean(storyFlags.chawDrills?.[cur.id])));
   const coastReached=Boolean(storyFlags.ch3Cleared||storyFlags.grantedKeys?.['puffin3']||storyFlags.grantedKeys?.['puffin1']);
   const patrolStageReady=Boolean(atGreatTree&&(storyFlags.ch3Cleared||storyFlags.act2Started));
   const gearRuleBanner=gearAccessible
    ?'<b>Great Tree Forge &amp; Chaw Drills</b> · Equip one unlocked Talon Accessory and one Chaw Training Drill per owl. Exact stat &amp; cover deltas apply in battle.'
    :forgeUnlocked
     ?'<b>Gear &amp; Training</b> · Talon fittings and Chaw drills unlock once you reach a friendly forge and training ground.'
     :'<b>Gear &amp; Training (Early Tyto)</b> · Soren keeps unmodified owlet stats in Tyto. Talon fittings and training drills unlock later along the journey.';
   const bandRewardCards=[];
   if(FORGE_REWARD_ICONS?.iron_claws&&(Boolean(storyFlags.grantedKeys?.['bubo-iron-claws']||bonusAtt>0)||atGreatTree)){
    const hasIron=Boolean(storyFlags.grantedKeys?.['bubo-iron-claws']||bonusAtt>0);
    bandRewardCards.push('<div class="dd2-gear-card'+(hasIron?' is-equipped':'')+'"><div style="display:flex;align-items:center;gap:10px"><img class="dd2-gear-icon" src="'+asset(FORGE_REWARD_ICONS.iron_claws)+'" alt="Bubo’s Iron Claws"><div><b>Bubo’s Iron Claws</b> <span class="dd2-gear-meta">· BAND STORY REWARD · '+(hasIron?'FORGED (+2 ATT ALL)':'MEET BUBO AT GREAT TREE')+'</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Permanent Band-wide forging from Bubo (+2 ATT for every Band owl, non-swappable UI badge).</div></div></div></div>');
   }
   if(FORGE_REWARD_ICONS?.star_steel_talons&&(Boolean(storyFlags.grantedKeys?.['puffin3']||storyFlags.grantedKeys?.['puffin1'])||coastReached)){
    const hasStar=Boolean(storyFlags.grantedKeys?.['puffin3']||storyFlags.grantedKeys?.['puffin1']);
    bandRewardCards.push('<div class="dd2-gear-card'+(hasStar?' is-equipped':'')+'"><div style="display:flex;align-items:center;gap:10px"><img class="dd2-gear-icon" src="'+asset(FORGE_REWARD_ICONS.star_steel_talons)+'" alt="Star-Steel Talons"><div><b>Star-Steel Talons</b> <span class="dd2-gear-meta">· COAST STORY REWARD · '+(hasStar?'RECOVERED (+2 ATT ALL)':'PUFFIN COAST SECRET')+'</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Meteor-iron talon gift guarded by the Three Puffins (+2 ATT Band-wide, story reward icon only).</div></div></div></div>');
   }
   const totalHerbs=(cur.items||[]).length+(cur.id==='soren'?bonusHerbs:0);
   const curTechs=(cur.spells||[]).map(id=>{
    const sp=SPELLS?.[id];if(!sp)return null;
    const lockedReason=(id==='gust'&&!storyFlags.flightUnlocked)?'Requires unlocked flight (post-Canyon)':((id==='cinder_break'||id==='squall_ward')&&!storyFlags.chawMilestoneUnlocked)?'Requires Great Tree Chaw Milestone':null;
    return '<div class="dd2-gear-card"><div><b>'+sp.name+'</b> <span class="dd2-gear-meta">· '+(sp.mp||0)+' MP · RANGE '+(sp.range??1)+' · '+(lockedReason||'READY')+'</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">'+(sp.desc||'')+'</div></div></div>';
   }).filter(Boolean);
   let nextUnlockHint='';
   if(cur.id==='soren'){
    if(!storyFlags.fallResolved){
     nextUnlockHint='<div class="dd2-gear-card"><div><b>Next Reachable Milestone</b> <span class="dd2-gear-meta">· FIRST MEAT &amp; HOME BOUGH</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Explore Tyto Forest with your family and prepare for your First Meat ceremony.</div></div></div>';
    }else if(!storyFlags.flightUnlocked){
     nextUnlockHint='<div class="dd2-gear-card"><div><b>Next Reachable Technique</b> <span class="dd2-gear-meta">· FLIGHT LESSONS</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Complete Pellet Pits, Watchtower, and Grimble’s flight lessons to take wing.</div></div></div>';
    }else if(!(cur.spells||[]).includes('gust')){
     nextUnlockHint='<div class="dd2-gear-card"><div><b>Next Reachable Technique</b> <span class="dd2-gear-meta">· WING GUST</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Reach Level 2 in battle after learning to fly to unlock Wing Gust.</div></div></div>';
    }else if(patrolStageReady&&!storyFlags.chawMilestoneUnlocked){
     nextUnlockHint='<div class="dd2-gear-card"><div><b>Next Reachable Technique</b> <span class="dd2-gear-meta">· HOOLEMERE MIST PATROL</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Complete Hoolemere Mist Patrol (Flight Deck [11,4]) &amp; debrief Ezylryb for Cinder Break or Squall Wing.</div></div></div>';
    }
   }else if(cur.id==='otulissa'&&storyFlags.act2Started&&!storyFlags.act2BookDiscovered){
    nextUnlockHint='<div class="dd2-gear-card"><div><b>Next Reachable Technique</b> <span class="dd2-gear-meta">· FORBIDDEN BOOK</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Study the Forbidden Book in Council Hollow to unlock Read Flecks.</div></div></div>';
   }
   const hiddenSecretsCount=Object.values(ACCESSORIES||{}).filter(acc=>acc.requiresFlag&&!storyFlags[acc.requiresFlag]).length;
   const secretHintHtml=(hiddenSecretsCount>0&&patrolStageReady)
    ?'<div class="dd2-gear-card"><div><b>Undiscovered</b> <span class="dd2-gear-meta">· STORY FORGE SECRET</span><div style="font-size:10.5px;color:#b8c4d8;margin-top:2px">Earn additional Chaw or Forge fittings through upcoming Great Tree field patrols.</div></div></div>'
    :'';
   const talonStrikeCard='<div class="dd2-gear-card" data-action-id="talon_strike"><div><b>Talon Strike</b> <span class="dd2-gear-meta">· 0 MP · RANGE 1 · READY</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Standard melee talon attack.</div></div></div>';
   const inventoryHtml='<div data-hub-section="inventory" style="display:flex;flex-direction:column;gap:6px">'+
    '<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-top:6px">USABLE INVENTORY · '+cur.name.toUpperCase()+'</div>'+
    '<div class="dd2-gear-card"><div><b>Healing Herb × '+totalHerbs+'</b> <span class="dd2-gear-meta">· FIELD / BATTLE CONSUMABLE</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Restores +8 HP to user or an adjacent Band ally without spending MP.</div></div></div>'+
    '</div>';
   const actionsHtml='<div data-hub-section="actions" style="display:flex;flex-direction:column;gap:6px">'+
    '<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-top:6px">ACTIONS &amp; TECHNIQUES · '+cur.name.toUpperCase()+'</div>'+
    talonStrikeCard+curTechs.join('')+
    nextUnlockHint+secretHintHtml+
    '</div>';
   const gearSectionHtml=gearAccessible
    ?('<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px">TALON ACCESSORIES · '+cur.name.toUpperCase()+'</div>'+accCards+
     (bandRewardCards.length?'<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-top:6px">BAND STORY REWARDS (NON-SWAPPABLE)</div>'+bandRewardCards.join(''):'')+
     '<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-top:6px">CHAW TRAINING DRILLS · '+cur.name.toUpperCase()+'</div>'+drillCards)
    :('<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px">TALON GEAR · '+cur.name.toUpperCase()+'</div>'+
     '<div class="dd2-gear-card is-equipped"><div><b>Natural Owlet Talons</b> <span class="dd2-gear-meta">· EQUIPPED</span><div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">Unmodified natural footing; specialized fittings and training drills appear once discovered along the journey.</div></div></div>');
   b.innerHTML='<div class="dd2-rule-banner">'+gearRuleBanner+'</div>'+
    '<div class="dd2-upgrades-wrap">'+owlSelectorHtml+
    '<div style="display:flex;flex-direction:column;gap:8px">'+
    '<div data-hub-section="gear" style="display:flex;flex-direction:column;gap:6px">'+
    gearSectionHtml+'</div>'+
    inventoryHtml+actionsHtml+
    '</div></div>';
  }
 }else if(activeHubTab==='forge'){
  storyFlags.materials=storyFlags.materials||{};
  if(!forgeSpeechLine){
   if(hasAnyMaterial(storyFlags)&&!storyFlags.forgeFirstMaterialSeen&&FORGE_LINES?.firstMaterial){
    storyFlags.forgeFirstMaterialSeen=true;
    forgeSpeechLine=FORGE_LINES.firstMaterial;
    save();
   }else{
    forgeSpeechLine=FORGE_LINES?.open||{speaker:'bubo',line:'Bring me what you’ve gathered and I’ll see what it wants to be.'};
   }
  }
  const buboPortraitKey=castOf('bubo')?.portrait||castOf('bubo')?.bust||castOf('bubo')?.sprite||'bubo-bust.webp';
  const buboImg=buboPortraitKey&&hasAsset(buboPortraitKey)?'<img class="forge-bubo-portrait" src="'+asset(buboPortraitKey)+'" alt="Bubo">':'';
  const speechHtml='<div class="forge-bubo-banner" id="forge-bubo-banner">'+buboImg+
   '<div><div class="forge-bubo-speaker">BUBO · MASTER BLACKSMITH</div>'+
   '<div class="forge-bubo-quote" id="forge-bubo-line">“'+forgeSpeechLine.line+'”</div></div></div>';
  const matPills=Object.values(MATERIALS||{}).map(m=>{
   const qty=Number(storyFlags.materials[m.id]||0);
   const ic=m.icon&&hasAsset(m.icon)?'<img src="'+asset(m.icon)+'" alt="'+m.name+'">':'';
   return '<div class="forge-mat-pill'+(qty<=0?' is-zero':'')+'" data-mat-pill="'+m.id+'" title="'+m.desc+'">'+ic+'<span><b>'+m.name+'</b> ×'+qty+'</span></div>';
  }).join('');
  const ownedSet=new Set(storyFlags.ownedAccessories||[]);
  const recipeCards=(RECIPES||[]).map(rec=>{
   const target=ACCESSORIES?.[rec.makes]||FORGE_ACCESSORIES?.[rec.makes];
   if(!target)return '';
   const affordable=canCraftRecipe(storyFlags,rec);
   const title=rec.label||target.name;
   const targetIcon=target.icon&&hasAsset(target.icon)?'<img class="dd2-gear-icon" src="'+asset(target.icon)+'" alt="'+title+'">':'';
   const needsHtml=Object.entries(rec.needs||{}).map(([matId,needQty])=>{
    const m=MATERIALS?.[matId]||{name:matId,icon:''};
    const have=Number(storyFlags.materials[matId]||0);
    const short=have<needQty;
    const mic=m.icon&&hasAsset(m.icon)?'<img src="'+asset(m.icon)+'" alt="'+m.name+'">':'';
    return '<span class="forge-need-chip'+(short?' is-short':'')+'">'+mic+m.name+' '+have+'/'+needQty+'</span>';
   }).join('');
   const hasBase=ownedSet.has(rec.makes),hasPlus=ownedSet.has(plusAccessoryId(rec.makes));
   const ownedBadge=hasPlus?' · OWNED (+)':hasBase?' · OWNED':'';
   return '<div class="dd2-gear-card" data-recipe-id="'+rec.id+'">'+
    '<div style="display:flex;align-items:center;gap:10px">'+targetIcon+
    '<div><b>'+title+'</b>'+(rec.rarePlus?'<span class="forge-rare-tag">25% + MASTERWORK</span>':'')+
    ' <span class="dd2-gear-meta">· '+target.summary+ownedBadge+'</span>'+
    '<div style="font-size:10.5px;color:#e0d3b8;margin-top:2px">'+target.desc+'</div>'+
    '<div class="forge-recipe-needs">'+needsHtml+'</div></div></div>'+
    '<button type="button" class="dd2-up-btn'+(affordable?'':' is-missing')+'" data-craft-recipe="'+rec.id+'">'+(affordable?'CRAFT':'NEED MATS')+'</button>'+
    '</div>';
  }).join('');
  b.innerHTML=speechHtml+
   '<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-bottom:6px">FORGE MATERIALS SATCHEL</div>'+
   '<div class="forge-mat-grid">'+matPills+'</div>'+
   '<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;font-size:11px;margin-bottom:6px">BUBO’S RECIPES</div>'+
   '<div style="display:flex;flex-direction:column;gap:6px">'+recipeCards+'</div>';
 }else if(activeHubTab==='bonds'){
  ensureWorldFlags(storyFlags);
  const activeHearth=getHearthBuff(storyFlags);
  const hearthHtml=activeHearth
   ?'<div class="dd2-hearth-banner" data-hearth-active="'+activeHearth.id+'"><b>🔥 Sanctuary Hearth Active · '+activeHearth.name+'</b><br><span>'+activeHearth.desc+'</span></div>'
   :'';
  const bondIntro='<div class="dd2-rule-banner"><b>Band Bonds &amp; Campfire Heart-to-Hearts</b> · Paired owls share passive combat bonuses whenever both travel in your Band. Share a <b>Campfire Heart-to-Heart</b> to deepen Bonds from <b>Rank C</b> → <b>Rank B</b> → <b>Rank A</b>.</div>';
  const bondsHtml=activeBonds.length
   ?'<div class="dd2-bonds-grid">'+activeBonds.map(bp=>{
     const rank=storyFlags.bondRanks?.[bp.key]||'C';
     const nextRank=rank==='C'?'B':rank==='B'?'A':'A';
     const canTalk=rank!=='A'&&isBondRankUnlocked(storyFlags,bp.key,nextRank);
     const prog=Number(storyFlags.bondProgress?.[bp.key]||0);
     const needProg=nextRank==='B'?(BOND_PROGRESS?.rankB??6):(BOND_PROGRESS?.rankA??12);
     const v6Req=BOND_SCENES_V6?.[bp.key]?.[nextRank]?.requires||null;
     const reqMissing=Boolean(v6Req&&!storyFlags?.[v6Req]);
     const storyLocked=rank!=='A'&&!canTalk;
     const nextMeta=rank!=='A'?BOND_HEART_META?.[bp.key]?.[nextRank]:null;
     const replayRank=rank==='A'?'A':rank==='B'?'B':null;
     const lockLabel=bp.key==='digger_twilight'&&rank==='C'
      ?('HOOLEMERE / BOND '+prog+'/'+needProg)
      :reqMissing?'ADVANCE STORY'
      :('FIGHT ADJACENT '+prog+'/'+needProg);
     return '<div class="dd2-bond-card"><div><b>'+bp.title+'</b> <span style="color:#ffd86b;font-size:10px">[ACTIVE]</span><br><span class="party-skill">Pair Bonus: '+formatBondBonus(bp,rank)+'</span><br><small style="color:#d8cbb0">'+bp.line+'</small>'+
      (nextMeta&&!storyLocked?'<div style="font-size:10px;color:#ffdca0;margin-top:3px">Next Heart-to-Heart: “'+nextMeta.title+'”</div>':(rank!=='A'?'<div style="font-size:10px;color:#b7c5dd;margin-top:3px">Battle Bond Progress: '+prog+'/'+needProg+(reqMissing?' · Story milestone required':'')+'</div>':''))+'</div>'+
      '<div class="dd2-bond-actions"><span class="dd2-bond-rank">'+rank+'</span>'+
      (storyLocked
       ?'<span class="dd2-up-btn is-locked" data-bond-locked="'+bp.key+'" style="font-size:9px;opacity:.78;text-align:center">'+lockLabel+'</span>'
       :'<button type="button" class="dd2-up-btn'+(rank!=='A'?' is-campfire':'')+'" data-bond-key="'+bp.key+'" '+(rank==='A'?'disabled':'')+'>'+(rank==='A'?'MAX BOND':'CAMPFIRE '+rank+'▸'+nextRank)+'</button>')+
      (replayRank?'<button type="button" class="dd2-up-btn is-replay" data-bond-replay="'+bp.key+'" data-bond-rank="'+replayRank+'">REPLAY '+replayRank+'</button>':'')+
      '</div></div>';
    }).join('')+'</div>'
   :'<div class="dd2-rule-banner">No paired Band Bonds yet — new Bonds appear automatically once both owls join your journey.</div>';
  let extra='';
  const ripples=getActiveConsequences(storyFlags);
  if(ripples.length){
   extra+='<div class="party-card" style="margin-top:8px;grid-template-columns:1fr" data-world-ripples="1"><div><b>World Ripples &amp; Exploration Consequences ('+ripples.length+')</b><div class="dd2-ripple-grid">'+
    ripples.map(r=>'<div class="dd2-ripple-card"><b>'+r.title+'</b><span class="dd2-ripple-zone">'+r.zone+'</span><br><span>'+r.summary+'</span><br><small style="color:#a8ffd2">Payoff: '+r.payoff+'</small></div>').join('')+
    '</div></div></div>';
  }
  if(storyFlags.tytoPlithiverRecruited){
   const pc=castOf('plithiver');
   extra+='<div class="party-card" style="margin-top:8px"><img src="'+asset(pc.portrait)+'" alt=""><div><b>Mrs. Plithiver</b> · COMPANION<br>NEST-MAID · Field Listening Active<div class="party-skill">Use SEARCH to listen for hidden caches</div></div></div>';
  }
  extra+=renderPersonalQuestsSectionHtml();
  if(storyFlags.chronicle.length){
   extra+='<div class="party-card" style="margin-top:8px;grid-template-columns:1fr"><div><b>Chronicle &amp; Memories</b><div class="party-skill">'+storyFlags.chronicle.map(e=>'• '+e).join('<br>')+'</div></div></div>';
  }
  const campfireBtnHtml='<div style="margin:8px 0 10px"><button type="button" class="carbon-btn carbon-btn-amber" id="hub-open-campfire-btn" style="width:100%;font-size:12px">🔥 OPEN CAMPFIRE BAND GATHERING</button></div>';
  b.innerHTML=hearthHtml+bondIntro+campfireBtnHtml+bondsHtml+extra;
 }else if(isGuestUnit(cur)||!CHAW_TREES[cur.id]){
  const guestCard='<div class="dd2-rule-banner"><b>Mentor · Rescue Guest</b> · Ezylryb is temporarily escorted out of St. Aegolius and does not enter Band Chaw promotion trees.</div>'+
   '<div class="dd2-upgrades-wrap">'+owlSelectorHtml+
   '<div class="dd2-promote-card"><div class="dd2-tree-nodes"><div style="color:#e5bd72;font-weight:900;letter-spacing:.08em">EXTRACTION ALLY · '+cur.name.toUpperCase()+'</div>'+
   '<div class="dd2-chaw-node"><div><b>Weather Chaw Mentor (Rescue Guest)</b><br><span style="font-size:10px;color:#d6cbb5">Escort Ezylryb safely to the eastern extraction clefts (E). Permanent Band promotions belong only to your recruited owls.</span></div></div></div>'+
   '<div><div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;margin-bottom:4px">APTITUDES &amp; TRAIT</div>'+
   '<div class="dd2-p-stats"><div class="dd2-p-row"><span>HP</span><b>'+cur.hp+'/'+cur.maxHp+'</b></div>'+
   '<div class="dd2-p-row"><span>ATT</span><b>'+cur.att+'</b></div>'+
   '<div class="dd2-p-row"><span>DEF</span><b>'+cur.def+'</b></div>'+
   '<div class="dd2-p-row"><span>AGI</span><b>'+cur.agi+'</b></div>'+
   '<div class="dd2-p-row"><span>MOV</span><b>'+(cur.mov||5)+' TILES</b></div></div>'+
   '<div class="party-skill" style="margin-top:6px">Trait: '+(PASSIVE_TRAITS[cur.id]||'Veteran Weather Chaw')+'</div></div></div></div>';
  b.innerHTML=guestCard+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">'+cardsHtml+'</div>';
 }else{
  // Tab 1: CHAW PROMOTE & ROSTER (stacked vertically — zero overlap with APTITUDES & TRAIT!)
  const opts=CHAW_TREES[cur.id];
  const curProm=storyFlags.chawPromotions?.[cur.id]||null;
  const curChawObj=opts.find(x=>x.id===curProm)||null;
  const baseWithoutChaw=(statKey)=>{
   const curVal=statKey==='att'?(cur.att+bonusAtt):(cur[statKey]??0);
   const prevGain=curChawObj?.gains?.[statKey]||0;
   return curVal-prevGain;
  };
  const atGreatTreeChaw=Boolean(storyFlags.greatTreeReached||storyFlags.act2Started||storyFlags.chawMilestoneUnlocked);
  const chawRule='<div class="dd2-rule-banner" data-chaw-clarity="1">'+(forgeUnlocked?('<b>One active Chaw per owl · Reversible between battles outside combat</b> · Compare action &amp; stat deltas below before switching'+(atGreatTreeChaw?'; Story Milestones unlock via Great Tree patrols':'')+'. Bonuses do not stack.'):'<b>One active Chaw per owl</b> (Unlocks after Tyto · Reversible between battles outside combat) · Soren keeps unmodified owlet stats during Tyto &amp; the Brook Scuffle.')+'</div>';
  const promHtml=chawRule+'<div class="dd2-upgrades-wrap">'+owlSelectorHtml+
   '<div class="dd2-promote-card"><div class="dd2-tree-nodes"><div style="color:#e5bd72;font-weight:900;letter-spacing:.08em">CHAW ADVANCEMENT · '+cur.name.toUpperCase()+'</div>'+
   opts.map(o=>{
    const isC=curProm===o.id;
    const btnLbl=isC?'Active Chaw':!forgeUnlocked?'Locked in Tyto':(curProm?'Switch Chaw':'Choose Chaw');
    const previewKeys=['att','def','agi','maxHp','maxMp'].filter(k=>o.gains?.[k]||curChawObj?.gains?.[k]);
    const diffHtml=previewKeys.map(k=>{
     const lbl=k==='maxHp'?'HP':k==='maxMp'?'MP':k.toUpperCase();
     const nowVal=k==='att'?(cur.att+bonusAtt):(cur[k]??0);
     const nextVal=baseWithoutChaw(k)+(o.gains?.[k]||0);
     return '<span>'+lbl+' '+nowVal+' → '+nextVal+'</span>';
    }).join('');
    return '<div class="dd2-chaw-node'+(isC?' is-chosen':'')+'"><div><b>'+o.name+'</b><br><span style="font-size:10px;color:#d6cbb5">'+o.desc+'</span><div class="party-skill">'+o.bonus+'</div>'+
     (diffHtml?'<div class="dd2-chaw-diff">'+diffHtml+'</div>':'')+'</div>'+
     '<button type="button" class="dd2-up-btn" data-prom-owl="'+cur.id+'" data-prom-id="'+o.id+'" '+(!forgeUnlocked||isC?'disabled':'')+'>'+btnLbl+'</button></div>';
   }).join('')+
   (cur.id==='soren'&&storyFlags.chawMilestoneUnlocked&&CHAW_MILESTONES
    ?'<div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;margin-top:8px">CHAW MILESTONE · STORY-EARNED</div>'+
     Object.values(CHAW_MILESTONES).map(ms=>{
      const isM=storyFlags.sorenChawMilestone===ms.id;
      return '<div class="dd2-chaw-node'+(isM?' is-chosen':'')+'"><div><b>'+ms.name+'</b><br><span style="font-size:10px;color:#d6cbb5">'+ms.desc+'</span><div class="party-skill">'+ms.actionLabel+'</div></div>'+
       '<button type="button" class="dd2-up-btn" data-milestone-id="'+ms.id+'" '+(isM?'disabled':'')+'>'+(isM?'ACTIVE MILESTONE':storyFlags.sorenChawMilestone?'SWITCH MILESTONE':'CHOOSE MILESTONE')+'</button></div>';
     }).join('')
    :'')+
   '</div>'+
   '<div><div style="color:#e5bd72;font-weight:900;letter-spacing:.08em;margin-bottom:4px">APTITUDES &amp; TRAIT</div>'+
   '<div class="dd2-p-stats"><div class="dd2-p-row"><span>HP</span><b>'+cur.hp+'/'+cur.maxHp+'</b></div>'+
   '<div class="dd2-p-row"><span>ATT</span><b>'+(cur.att+bonusAtt)+'</b></div>'+
   '<div class="dd2-p-row"><span>DEF</span><b>'+cur.def+'</b></div>'+
   '<div class="dd2-p-row"><span>AGI</span><b>'+cur.agi+'</b></div>'+
   '<div class="dd2-p-row"><span>MOV</span><b>'+(cur.mov||5)+' TILES</b></div></div>'+
   '<div class="party-skill" style="margin-top:6px">Trait: '+(PASSIVE_TRAITS[cur.id]||'Ga’Hoolian Courage')+'</div></div></div></div>';
  b.innerHTML=promHtml+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">'+cardsHtml+'</div>';
 }

 // Wire interactive buttons inside party-body
 for(const btn of b.querySelectorAll?.('button')||[]){
  if(btn.dataset.selectOwl){
   btn.addEventListener('click',()=>{selectedHubOwl=btn.dataset.selectOwl;sfx.tick();renderPartyHub();});
  }else if(btn.dataset.upOwl){
   btn.addEventListener('click',()=>{
    storyFlags.talonUpgrades=storyFlags.talonUpgrades||{};
    storyFlags.talonUpgrades[btn.dataset.upOwl]=btn.dataset.upId;
    sfx.levelUp();save();renderPartyHub();exploreUI();
   });
  }else if(btn.dataset.promOwl){
   btn.addEventListener('click',()=>{
    storyFlags.chawPromotions=storyFlags.chawPromotions||{};
    storyFlags.chawPromotions[btn.dataset.promOwl]=btn.dataset.promId;
    sfx.levelUp();save();renderPartyHub();exploreUI();
   });
  }else if(btn.dataset.milestoneId){
   btn.addEventListener('click',()=>{
    storyFlags.sorenChawMilestone=btn.dataset.milestoneId;
    sfx.levelUp();save();renderPartyHub();exploreUI();
   });
  }else if(btn.dataset.equipOwl){
   btn.addEventListener('click',()=>{
    const oid=btn.dataset.equipOwl,aid=btn.dataset.accId;
    storyFlags.ownedAccessories=storyFlags.ownedAccessories||[];
    if(aid&&!storyFlags.ownedAccessories.includes(aid))storyFlags.ownedAccessories.push(aid);
    storyFlags.equippedAccessories=storyFlags.equippedAccessories||{};
    storyFlags.equippedAccessories[oid]=aid;
    sfx.levelUp();save();renderPartyHub();exploreUI();syncExplorePartyGear();
   });
  }else if(btn.dataset.unequipOwl){
   btn.addEventListener('click',()=>{
    storyFlags.equippedAccessories=storyFlags.equippedAccessories||{};
    delete storyFlags.equippedAccessories[btn.dataset.unequipOwl];
    sfx.cancel();save();renderPartyHub();exploreUI();syncExplorePartyGear();
   });
  }else if(btn.dataset.drillOwl){
   btn.addEventListener('click',()=>{
    storyFlags.chawDrills=storyFlags.chawDrills||{};
    storyFlags.chawDrills[btn.dataset.drillOwl]=btn.dataset.drillId;
    sfx.levelUp();save();renderPartyHub();exploreUI();
   });
  }else if(btn.dataset.craftRecipe){
   btn.addEventListener('click',()=>{
    const rec=(RECIPES||[]).find(r=>r.id===btn.dataset.craftRecipe);
    if(!rec)return;
    const res=craftRecipe(storyFlags,rec,{seed:storyFlags.forgeSeed||20261118});
    if(!res.ok){
     forgeSpeechLine=FORGE_LINES?.missing||{speaker:'bubo',line:'Not enough to work with yet. Fly a bit, fight a bit, bring me more.'};
     sfx.cancel();
     renderPartyHub();
     return;
    }
    forgeSpeechLine=res.isPlus?(FORGE_LINES?.plus||FORGE_LINES?.craft):(FORGE_LINES?.craft||{speaker:'bubo',line:'Clang. Clang. There.'});
    const forgedAcc=ACCESSORIES?.[res.itemId];
    sfx.levelUp();
    save();
    renderPartyHub();
    exploreUI();
    if(forgedAcc)banner('FORGED '+forgedAcc.name.toUpperCase()+'!',1700);
   });
  }else if(btn.dataset.bondKey){
   btn.addEventListener('click',()=>{
    storyFlags.bondRanks=storyFlags.bondRanks||{};
    const key=btn.dataset.bondKey;
    const curR=storyFlags.bondRanks[key]||'C';
    const nextR=curR==='C'?'B':'A';
    if(curR==='A')return;
    $('party-modal')?.close?.();
    void playCampfireBondTalk(key,nextR,{isReplay:false});
   });
  }else if(btn.dataset.bondReplay){
   btn.addEventListener('click',()=>{
    const key=btn.dataset.bondReplay;
    const r=btn.dataset.bondRank||'B';
    $('party-modal')?.close?.();
    void playCampfireBondTalk(key,r,{isReplay:true});
   });
  }
 }
 $('hub-open-campfire-btn')?.addEventListener?.('click',()=>{
  $('party-modal')?.close?.();
  openCampfireGathering();
 });
}
let forgeSpeechLine=null;
let partyModalReturnFocus=null;
function showPartyModal(){
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 const m=$('party-modal');if(!m)return;
 partyModalReturnFocus=document.activeElement;
 if(mode==='battle'&&state?.units?.length){
  activeHubTab='battle-roster';
  if(state.active&&state.units.some(u=>u.side==='hero'&&u.id===state.active))selectedHubOwl=state.active;
 }
 if(activeHubTab==='forge')forgeSpeechLine=null;
 renderPartyHub();
 m.showModal();
 const closeBtn=$('party-close-btn')||m.querySelector('.sf2-close')||m.querySelector('button');
 closeBtn?.focus?.({preventScroll:true});
}
$('party-modal')?.addEventListener?.('close',()=>{
 forgeSpeechLine=null;
 if(partyModalReturnFocus&&typeof partyModalReturnFocus.focus==='function'){
  partyModalReturnFocus.focus({preventScroll:true});
 }
 partyModalReturnFocus=null;
});
for(const tb of $('hub-tabs')?.querySelectorAll?.('button')||[]){
 tb.addEventListener('click',()=>{activeHubTab=tb.dataset.htab;if(activeHubTab==='forge')forgeSpeechLine=null;sfx.tick();renderPartyHub();});
}
let suppressedExitPos=null;
function safePartyLanding(ex,x,y,dir){
 const d=dir||1;
 const candidates=[
  {x:x-d,y},{x,y:y+1},{x,y:y-1},{x:x+d,y},
  {x:x-d,y:y-1},{x:x-d,y:y+1},{x:x+d,y:y-1},{x:x+d,y:y+1}
 ];
 const free=p=>(p.x!==x||p.y!==y)&&traversable(ex.exploration[p.y]?.[p.x])&&!exploreBlocked(p.x,p.y);
 const dryNonExit=p=>free(p)&&'.D'.includes(ex.exploration[p.y][p.x])&&!ex.exits?.[p.x+','+p.y];
 const nonExit=p=>free(p)&&!ex.exits?.[p.x+','+p.y]&&!'EW'.includes(ex.exploration[p.y][p.x]);
 return candidates.find(dryNonExit)||candidates.find(nonExit)||candidates.find(free)||{x,y};
}
const desertPartyLanding=safePartyLanding;
function switchStripFocus(newKey,lx,ly){
 if(!activeStrip)return false;
 const ch=activeStrip.chunks.find(c=>c.key===newKey);if(!ch)return false;
 const z=WORLD_ZONES?.[ch.key];if(!z)return false;
 activeChunk=ch;currentZoneKey=ch.key;
 inPrologue=currentZoneKey==='familyNest'||currentZoneKey==='tytoBough'||currentZoneKey==='prologue'||currentZoneKey==='tytoHigh'||currentZoneKey==='tytoPebble'||currentZoneKey==='tytoFloor';
 inTytoWest=currentZoneKey==='tytoWest';
 inCamp=currentZoneKey==='campBetweenChapters';
 if(currentZoneKey==='chapter2')chapterIndex=1;
 else if(currentZoneKey==='chapter3')chapterIndex=2;
 else if(currentZoneKey==='chapter4')chapterIndex=3;
 else if(currentZoneKey==='prologue'||currentZoneKey==='tytoWest'||currentZoneKey==='campBetweenChapters')chapterIndex=0;
 if(currentZoneKey==='stAggieHighLookout')storyFlags.act2HighVisited=true;
 if(currentZoneKey==='stAggieLowWorks')storyFlags.act2LowVisited=true;
 currentMap=z.exploration;
 applyTheme();
 xp={x:lx,y:ly};
 if(gfWorld)gf={x:gfWorld.x-ch.ox,y:gfWorld.y-ch.oy};
 for(const b of tiles){
  if(b.dataset.zone===ch.key){
   b.dataset.x=b.dataset.lx;b.dataset.y=b.dataset.ly;
   b.tabIndex=b.disabled?-1:0;
  }else{
   delete b.dataset.x;delete b.dataset.y;
   b.tabIndex=-1;
  }
 }
 for(const bg of $('map-world')?.querySelectorAll?.('.strip-chunk-art')||[]){
  const isNbr=bg.dataset.chunkKey!==ch.key;
  bg.classList.toggle('seam-chunk',isNbr);
  if(isNbr)bg.dataset.seamTo=bg.dataset.chunkKey;else delete bg.dataset.seamTo;
 }
 if(typeof initZoneNpcWalkers==='function')initZoneNpcWalkers(currentZoneKey,true);
 spawnExploreEntities();
 mountAmbientParticles(currentZoneKey);
 if(typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();
 updateChunkReveal(lx+ch.ox,ly+ch.oy);
 $('round-lbl').textContent=(inPrologue?'HOME':inCamp?'CAMP':'EXPLORE')+(z.exploreLocation?' · '+z.exploreLocation:'');
 updateMusic();
 triggerAmbientLockout(4500);
 return true;
}
function playZoneArrivalTransition(prevZoneKey,targetZoneKey,x,y,dir,ex){
 if(reduced.matches||!prevZoneKey||prevZoneKey===targetZoneKey)return;
 // Skip Great Tree stairs that run dedicated settleTreeStairArrival choreography
 if((prevZoneKey==='chapter3'&&targetZoneKey==='treeCanopy'&&x===1&&y===6)||
    (prevZoneKey==='treeCanopy'&&targetZoneKey==='chapter3'&&x===8&&y===2)||
    (prevZoneKey==='chapter3'&&targetZoneKey==='treeRoots'&&x===1&&y===6))return;
 const elv=exploreTileElevation(ex,x,y);
 const h=dir<0?'left':'right';
 const stillHere=()=>!locked&&!$('board')?.dataset?.animating&&mode==='explore'&&currentZoneKey===targetZoneKey&&xp.x===x&&xp.y===y&&!moveState.active&&!moveState.seg&&!scene;
 const settleCompanion=(pose1,lift1,pose2)=>{
  if(isSoloExplore()||!gf)return;
  const gElv=exploreTileElevation(ex,gf.x,gf.y);
  const gx=gf.x,gy=gf.y;
  actor('gylfie',gx,gy,{dir,heading:h,pose:pose1,liftY:lift1,elevY:gElv});
  setTimeout(()=>{
   if(!stillHere()||gf.x!==gx||gf.y!==gy)return;
   actor('gylfie',gx,gy,{dir,heading:h,pose:pose2,liftY:-2,crouchSx:1.03,crouchSy:0.96,elevY:gElv});
  },85);
  setTimeout(()=>{
   if(!stillHere()||gf.x!==gx||gf.y!==gy)return;
   actor('gylfie',gx,gy,{dir,heading:h,pose:dirPoseFor('gylfie',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:gElv});
  },175);
 };
 if(prevZoneKey==='tytoBough'&&targetZoneKey==='prologue'&&x===2&&y===4){
  actor('soren',2,4,{active:true,dir:1,heading:'down',pose:'soren-down-walk1.webp',liftY:-11,crouchSx:0.96,crouchSy:1.04,elevY:elv});
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',2,4,{active:true,dir:1,heading:'right',pose:'soren-perch-settle.webp',liftY:-4,crouchSx:1.05,crouchSy:0.94,elevY:elv});
  },85);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',2,4,{active:true,dir:1,heading:'right',pose:dirPoseFor('soren','right','idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
  },175);
  return;
 }
 if((prevZoneKey==='familyNest'&&targetZoneKey==='tytoBough')||(prevZoneKey==='tytoBough'&&targetZoneKey==='familyNest')||(prevZoneKey==='prologue'&&targetZoneKey==='tytoFloor')){
  actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'walk',0),liftY:-7,crouchSx:0.97,crouchSy:1.03,elevY:elv});
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-perch-settle.webp',liftY:-3,crouchSx:1.04,crouchSy:0.95,elevY:elv});
  },80);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
  },165);
  return;
 }
 const isStairDescend=(
  (prevZoneKey==='chapter3'&&targetZoneKey==='treeRoots')||
  (prevZoneKey==='treeCanopy'&&targetZoneKey==='chapter3')||
  (prevZoneKey==='stAggieWatch'&&targetZoneKey==='chapter')||
  (prevZoneKey==='chapter'&&targetZoneKey==='stAggiePits')||
  (prevZoneKey==='stAggieApproach'&&targetZoneKey==='stAggieLowWorks')||
  (prevZoneKey==='stAggieHighLookout'&&targetZoneKey==='stAggieApproach')
 );
 const isStairClimb=(
  (prevZoneKey==='treeRoots'&&targetZoneKey==='chapter3')||
  (prevZoneKey==='chapter3'&&targetZoneKey==='treeCanopy')||
  (prevZoneKey==='chapter'&&targetZoneKey==='stAggieWatch')||
  (prevZoneKey==='stAggiePits'&&targetZoneKey==='chapter')||
  (prevZoneKey==='stAggieApproach'&&targetZoneKey==='stAggieHighLookout')||
  (prevZoneKey==='stAggieLowWorks'&&targetZoneKey==='stAggieApproach')
 );
 if(isStairDescend){
  sfx?.talonWood?.();
  actor('soren',x,y,{active:true,dir,heading:'down',pose:'soren-down-walk1.webp',liftY:-9,crouchSx:0.96,crouchSy:1.04,elevY:elv});
  settleCompanion('gylfie-down-walk1.webp',-7,'gylfie-land.webp');
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-perch-settle.webp',liftY:-3,crouchSx:1.04,crouchSy:0.96,elevY:elv});
  },90);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
  },180);
  return;
 }
 if(isStairClimb){
  sfx?.talonWood?.();
  actor('soren',x,y,{active:true,dir,heading:'up',pose:'soren-up-walk1.webp',liftY:8,crouchSx:1.02,crouchSy:0.98,elevY:elv});
  settleCompanion('gylfie-up-walk1.webp',6,'gylfie-land.webp');
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-perch-settle.webp',liftY:-2,crouchSx:1.03,crouchSy:0.97,elevY:elv});
  },90);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
  },180);
  return;
 }
 if(prevZoneKey==='kuneerDunes'||targetZoneKey==='kuneerDunes'){
  actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'walk',0),liftY:-5,stepTilt:dir*0.06,elevY:elv});
  settleCompanion(dirPoseFor('gylfie',h,'walk',0),-4,'gylfie-land.webp');
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-perch-settle.webp',liftY:-2,crouchSx:1.04,crouchSy:0.95,elevY:elv});
  },85);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
  },175);
  return;
 }
 if(prevZoneKey==='tytoHigh'||targetZoneKey==='tytoHigh'||prevZoneKey==='tytoPebble'||targetZoneKey==='tytoPebble'||
    (prevZoneKey==='treeRoots'&&targetZoneKey==='treeCanopy')||(prevZoneKey==='treeCanopy'&&targetZoneKey==='treeRoots')||
    (prevZoneKey==='chapter3'&&targetZoneKey==='stAggieApproach')||(prevZoneKey==='stAggieApproach'&&targetZoneKey==='chapter3')||
    (prevZoneKey==='chapter'&&targetZoneKey==='prologue')||(prevZoneKey==='prologue'&&targetZoneKey==='chapter')){
  actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-flap1.webp',liftY:-11,air:0.85,elevY:elv});
  settleCompanion('gylfie-flap1.webp',-9,'gylfie-land.webp');
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-land.webp',liftY:-3,air:0.2,crouchSx:1.04,crouchSy:0.95,elevY:elv});
  },90);
  setTimeout(()=>{
   if(!stillHere())return;
   actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,air:0,crouchSx:1,crouchSy:1,elevY:elv});
  },185);
  return;
 }
 actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'walk',0),liftY:-4,elevY:elv});
 settleCompanion(dirPoseFor('gylfie',h,'walk',0),-3,'gylfie-land.webp');
 setTimeout(()=>{
  if(!stillHere())return;
  actor('soren',x,y,{active:true,dir,heading:h,pose:'soren-perch-settle.webp',liftY:-1,crouchSx:1.03,crouchSy:0.97,elevY:elv});
 },85);
 setTimeout(()=>{
  if(!stillHere())return;
  actor('soren',x,y,{active:true,dir,heading:h,pose:dirPoseFor('soren',h,'idle'),liftY:0,crouchSx:1,crouchSy:1,elevY:elv});
 },175);
}
globalThis.playZoneArrivalTransition=playZoneArrivalTransition;
function enterExploreZone(zone,{x,y,dir=1,zoneKey=null,seamless=false,gfPos=null}){
 const ex=typeof zone==='string'?WORLD_ZONES[zone]:zone;
 const nextKey=zoneKey||ex?.id||(ex===prologue?'prologue':ex===tytoWest?'tytoWest':ex===tytoFloor?'tytoFloor':ex===campBetweenChapters?'campBetweenChapters':null);
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectZoneImmediateKeys(ex),packsForZone(nextKey),{label:ex?.name||nextKey||'the Parliament',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return enterExploreZone(zone,{x,y,dir,zoneKey,seamless,gfPos});});
  }
 }
 syncWorldZoneMutations();
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 aggieEscort=null;activeCustomBattleId=null;customBattleReturn=null;
 treeWalkHeading=null;treeStrideParity=0;
 const stInfo=stripForZone(nextKey);
 if(stInfo&&activeStrip?.id===stInfo.strip.id&&seamless&&mode==='explore'){
  locked=false;state=null;battlePhase='idle';
  suppressedExitPos=x+','+y;
  globalThis.heldExitKeyLock=true;
  switchStripFocus(nextKey,x,y);
  if(typeof initZoneEncounterPatrols==='function')initZoneEncounterPatrols(nextKey,true);
  gf=gfPos||(isSoloExplore()?{x,y}:safePartyLanding(ex,x,y,dir));
  gfWorld={x:gf.x+activeChunk.ox,y:gf.y+activeChunk.oy};
  const initH=dir<0?'left':'right';
  actor('soren',xp.x,xp.y,{active:true,dir,heading:initH,elevY:exploreTileElevation(ex,xp.x,xp.y)});
  if(!isSoloExplore()&&gfWorld)actor('gylfie',gf.x,gf.y,{dir,heading:initH,elevY:exploreTileElevation(ex,gf.x,gf.y)});
  spawnExploreEntities();
  panCamera(xp.x,xp.y,false);
  triggerAmbientLockout(4500);
  exploreUI();
  return;
 }
 const prevZoneKey=currentZoneKey;
 currentZoneKey=nextKey;
 inPrologue=currentZoneKey==='familyNest'||currentZoneKey==='tytoBough'||currentZoneKey==='prologue'||currentZoneKey==='tytoHigh'||currentZoneKey==='tytoPebble'||currentZoneKey==='tytoFloor';
 inTytoWest=currentZoneKey==='tytoWest';
 inCamp=currentZoneKey==='campBetweenChapters';
 if(currentZoneKey==='chapter2')chapterIndex=1;
 else if(currentZoneKey==='chapter3')chapterIndex=2;
 else if(currentZoneKey==='chapter4')chapterIndex=3;
 if(currentZoneKey==='stAggieHighLookout')storyFlags.act2HighVisited=true;
 if(currentZoneKey==='stAggieLowWorks')storyFlags.act2LowVisited=true;
 locked=false;scene=null;state=null;battlePhase='idle';mode='explore';
 if($('battle-quick-actions'))$('battle-quick-actions').hidden=true;
 suppressedExitPos=x+','+y;
 if(!seamless)globalThis.heldExitKeyLock=true;
 setScreen('game');clearActorNodes();applyTheme();mountExploreBoard(ex,currentZoneKey);
 $('map-world')?.classList.toggle('is-night-filter',Boolean(ex?.nightFilter));
 if(typeof initZoneNpcWalkers==='function')initZoneNpcWalkers(currentZoneKey,true);
 if(typeof initZoneEncounterPatrols==='function')initZoneEncounterPatrols(currentZoneKey,true);
 xp={x,y};
 gf=gfPos||(isSoloExplore()?{x,y}:safePartyLanding(ex,x,y,dir));
 gfWorld=(activeStrip&&activeChunk)?(isSoloExplore()?{x:xp.x+activeChunk.ox,y:xp.y+activeChunk.oy}:{x:gf.x+activeChunk.ox,y:gf.y+activeChunk.oy}):null;
 const initH=dir<0?'left':'right';
 actor('soren',xp.x,xp.y,{active:true,dir,heading:initH,elevY:exploreTileElevation(ex,xp.x,xp.y)});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir,heading:initH,elevY:exploreTileElevation(ex,gf.x,gf.y)});
 if(activeStrip&&activeChunk)updateChunkReveal(xp.x+activeChunk.ox,xp.y+activeChunk.oy);
 spawnExploreEntities();
 playZoneArrivalTransition(prevZoneKey,currentZoneKey,x,y,dir,ex);
 resetExploreCameraRig();
 panCamera(xp.x,xp.y,!seamless);
 triggerAmbientLockout(4500);
 exploreUI();
 updateMusic();
 if(currentZoneKey==='saguaroHollow'&&!storyFlags.saguaroArriveSeen){
  storyFlags.saguaroArriveSeen=true;
  save();
  setTimeout(()=>{if(mode==='explore'&&currentZoneKey==='saguaroHollow')void showMidExplore(QUESTS.gylfie.arrive);},120);
 }
 if(prevZoneKey==='familyNestNight'&&currentZoneKey!=='familyNestNight'&&storyFlags.sorenHollowSeen&&getPersonalQuestState(storyFlags,'soren')==='active'){
  const res=completePersonalQuest(storyFlags,'soren',QUESTS);
  addChronicle(res.chronicle);
  syncWorldZoneMutations();
  save();
  setTimeout(()=>{if(mode==='explore')void showMidExplore(QUESTS.soren.done);},120);
 }
}
function evalTraversalStep(ex,from,to,{flightUnlocked=Boolean(storyFlags?.flightUnlocked)}={}){
 ex=ex||activeExplore();
 if(!ex?.exploration||!from||!to)return {legal:false,reason:'invalid-args'};
 const rows=ex.exploration.length,cols=ex.exploration[0]?.length||0;
 if(to.x<0||to.y<0||to.x>=cols||to.y>=rows)return {legal:false,reason:'oob'};
 const ch=ex.exploration[to.y]?.[to.x];
 if(!traversable(ch))return {legal:false,reason:'impassable-tile',tile:ch};
 if(Math.abs(to.x-from.x)+Math.abs(to.y-from.y)!==1)return {legal:false,reason:'non-adjacent'};
 if(edgeBlocked(ex,from.x,from.y,to.x,to.y))return {legal:false,reason:'blocked-edge'};
 const obs=(ZONE_OBJECTS[ex.id]||[]).some(o=>o.blocked&&o.footprint?.some(([ox,oy])=>ox===to.x&&oy===to.y));
 if(obs)return {legal:false,reason:'blocked-obstacle'};
 const fromElev=exploreTileElevation(ex,from.x,from.y);
 const toElev=exploreTileElevation(ex,to.x,to.y);
 const hopSpec=ex.hopEdges?.[from.x+','+from.y+'|'+to.x+','+to.y]||ex.hopEdges?.[to.x+','+to.y+'|'+from.x+','+from.y]||null;
 const perchHop=ch==='T'||ex.exploration[from.y]?.[from.x]==='T';
 let actionType='walk';
 if(hopSpec&&(hopSpec.arcHeight||0)>=0.25)actionType='ledge-hop';
 else if(hopSpec||(perchHop&&toElev!==fromElev))actionType=toElev<=fromElev?'step-up':'step-down';
 else if(toElev<fromElev)actionType='step-up';
 else if(toElev>fromElev)actionType='step-down';
 else if(flightUnlocked&&ch==='G')actionType='flight';
 return {
  legal:true,
  tile:ch,
  surface:tileInfo(ch)[0],
  fromElev,
  toElev,
  hopSpec,
  perchHop,
  actionType,
  anchor:ex.tileAnchors?.[to.x+','+to.y]||[to.x,to.y],
  heading:stepHeading(to.x-from.x,to.y-from.y,'right')
 };
}
window.__evalTraversalStep=evalTraversalStep;
function routeBetween(sx,sy,tx,ty,avoidMoon=false){
 const ex=activeExplore(),map=ex.exploration,q=[{x:sx,y:sy,path:[]}],seen=new Set([sx+','+sy]);
 for(let i=0;i<q.length;i++){
  const a=q[i];if(a.x===tx&&a.y===ty)return a.path;
  for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
   const x=a.x+dx,y=a.y+dy,k=x+','+y;
   const isDest=x===tx&&y===ty;
   if(!seen.has(k)&&traversable(map[y]?.[x])&&!edgeBlocked(ex,a.x,a.y,x,y)&&(!isRaisedStonePerch(ex,x,y)||isDest)&&!(avoidMoon&&map[y][x]==='M')&&!(ex===prologue&&!storyFlags.fallResolved&&map[y]?.[x]==='E'&&!isDest)&&!exploreBlocked(x,y)){seen.add(k);q.push({x,y,path:[...a.path,[x,y]]});}
  }
 }
 return null;
}
function routeStripWorld(swx,swy,twx,twy){
 if(!activeStrip)return null;
 const q=[{x:swx,y:swy,path:[]}],seen=new Set([swx+','+swy]);
 for(let i=0;i<q.length;i++){
  const a=q[i];if(a.x===twx&&a.y===twy)return a.path;
  const cur=chunkAtWorld(a.x,a.y);
  for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
   const x=a.x+dx,y=a.y+dy,k=x+','+y;
   if(seen.has(k))continue;
   const nxt=chunkAtWorld(x,y);if(!nxt||!nxt.zone)continue;
   if(!traversable(nxt.zone.exploration[nxt.ly]?.[nxt.lx]))continue;
   if(cur&&cur.chunk.key===nxt.chunk.key&&edgeBlocked(nxt.zone,cur.lx,cur.ly,nxt.lx,nxt.ly))continue;
   if(isRaisedStonePerch(nxt.zone,nxt.lx,nxt.ly)&&!(x===twx&&y===twy))continue;
   if(nxt.chunk.key==='prologue'&&!storyFlags.fallResolved&&nxt.zone.exploration[nxt.ly]?.[nxt.lx]==='E'&&!(x===twx&&y===twy))continue;
   if(exploreBlocked(nxt.lx,nxt.ly,nxt.chunk.key))continue;
   seen.add(k);q.push({x,y,path:[...a.path,[x,y]]});
  }
 }
 return null;
}
function nextStripCompanionStep(curGfW,prevSorenW,nextSorenWx,nextSorenWy){
 const [px,py]=prevSorenW;
 if(Math.abs(curGfW.x-px)+Math.abs(curGfW.y-py)<=1&&!(px===nextSorenWx&&py===nextSorenWy)){
  return {x:px,y:py};
 }
 const gp=routeStripWorld(curGfW.x,curGfW.y,px,py);
 if(gp?.length&&!(gp[0][0]===nextSorenWx&&gp[0][1]===nextSorenWy)){
  return {x:gp[0][0],y:gp[0][1]};
 }
 return {x:curGfW.x,y:curGfW.y};
}
function nextCompanionStep(gfPos,prevSoren,nextSorenX,nextSorenY){
 const [px,py]=prevSoren;
 if(Math.abs(gfPos.x-px)+Math.abs(gfPos.y-py)<=1&&!(px===nextSorenX&&py===nextSorenY)){
  return {x:px,y:py};
 }
 const gp=routeBetween(gfPos.x,gfPos.y,px,py);
 if(gp?.length&&!(gp[0][0]===nextSorenX&&gp[0][1]===nextSorenY)){
  return {x:gp[0][0],y:gp[0][1]};
 }
 return {x:gfPos.x,y:gfPos.y};
}
const treeMotionPoses=new Set(Object.entries({
 rear:['neutral','crouch','lift','settle'],
 front:['neutral','step-off','brake','land'],
 'rear-walk':['neutral','step-left','step-right','transfer']
}).flatMap(([set,frames])=>frames.flatMap(frame=>(set==='rear-walk'?['soren']:['soren','gylfie']).map(id=>'motion-'+id+'-'+set+'-'+frame+'.webp'))));
const treePose=(id,view,phase)=>'motion-'+id+'-'+view+'-'+phase+'.webp';
let treeWalkHeading=null;
let treeStrideParity=0;
const treeMotionZone=ex=>ex===chapters[2]||ex===WORLD_ZONES.treeCanopy;
function treeRestPose(id,ex){
 if(reduced.matches||!treeMotionZone(ex))return undefined;
 if(treeWalkHeading==='south')return treePose(id,'front','neutral');
 if(treeWalkHeading==='north'&&id==='soren')return treePose(id,'rear-walk','neutral');
}
async function walkExplorePath(path,{worldPath=false}={}){
 cancelActiveIdles();
 clearStaleTileIndicators();
 locked=true;
 if($('board'))$('board').dataset.animating='1';
 try{
 const sc=castOf('soren'),gc=castOf('gylfie');
 for(let i=0;i<path.length;i++){
  const [stepX,stepY]=path[i];
  let ex=activeExplore();
  const isTree=activeTheme()==='tree';
  let nx=stepX,ny=stepY,prev=[xp.x,xp.y],gNext,gMoved,sHeading,sDir,gHeading,gDir,nextElev,prevElev,gNextElev,gPrevElev;
  const sStride=(actorStrideParity.get('soren')||0);
  const sParity=sStride%2;
  actorStrideParity.set('soren',(sStride+1)%12);
  const gStride=(actorStrideParity.get('gylfie')||0);
  const gParity=gStride%2;
  if(worldPath&&activeStrip&&activeChunk){
   const prevW=[xp.x+activeChunk.ox,xp.y+activeChunk.oy];
   const curGfW=gfWorld||{x:gf.x+activeChunk.ox,y:gf.y+activeChunk.oy};
   sHeading=stepHeading(stepX-prevW[0],stepY-prevW[1],actorHeading.get('soren')||'right');
   sDir=headingToDir(sHeading,nodes.soren?.dataset.dir?+nodes.soren.dataset.dir:1);
   const gNextW=isSoloExplore()?{x:prevW[0],y:prevW[1]}:nextStripCompanionStep(curGfW,prevW,stepX,stepY);
   gMoved=gNextW.x!==curGfW.x||gNextW.y!==curGfW.y;
   gHeading=gMoved?stepHeading(gNextW.x-curGfW.x,gNextW.y-curGfW.y,actorHeading.get('gylfie')||sHeading):(actorHeading.get('gylfie')||sHeading);
   gDir=headingToDir(gHeading,nodes.gylfie?.dataset.dir?+nodes.gylfie.dataset.dir:sDir);
   if(gMoved)actorStrideParity.set('gylfie',(gStride+1)%12);
   gfWorld=gNextW;
   const destInfo=chunkAtWorld(stepX,stepY);
   if(destInfo&&destInfo.chunk.key!==activeChunk.key){
    switchStripFocus(destInfo.chunk.key,destInfo.lx,destInfo.ly);
    ex=activeExplore();
   }
   nx=stepX-activeChunk.ox;ny=stepY-activeChunk.oy;
   prev=[prevW[0]-activeChunk.ox,prevW[1]-activeChunk.oy];
   gNext={x:gNextW.x-activeChunk.ox,y:gNextW.y-activeChunk.oy};
   prevElev=exploreTileElevation(ex,prev[0],prev[1]);
   nextElev=exploreTileElevation(ex,nx,ny);
   gPrevElev=0;gNextElev=exploreTileElevation(ex,gNext.x,gNext.y);
  }else{
   sHeading=stepHeading(nx-prev[0],ny-prev[1],actorHeading.get('soren')||'right');
   sDir=headingToDir(sHeading,nodes.soren?.dataset.dir?+nodes.soren.dataset.dir:1);
   gNext=isSoloExplore()?{x:prev[0],y:prev[1]}:nextCompanionStep(gf,prev,nx,ny);
   gMoved=gNext.x!==gf.x||gNext.y!==gf.y;
   gHeading=gMoved?stepHeading(gNext.x-gf.x,gNext.y-gf.y,actorHeading.get('gylfie')||sHeading):(actorHeading.get('gylfie')||sHeading);
   gDir=headingToDir(gHeading,nodes.gylfie?.dataset.dir?+nodes.gylfie.dataset.dir:sDir);
   if(gMoved)actorStrideParity.set('gylfie',(gStride+1)%12);
   if(activeStrip&&activeChunk)gfWorld={x:gNext.x+activeChunk.ox,y:gNext.y+activeChunk.oy};
   prevElev=exploreTileElevation(ex,prev[0],prev[1]);
   nextElev=exploreTileElevation(ex,nx,ny);
   gPrevElev=exploreTileElevation(ex,gf.x,gf.y);
   gNextElev=exploreTileElevation(ex,gNext.x,gNext.y);
  }
  const sElevChange=nextElev!==prevElev;
  const gElevChange=!isSoloExplore()&&gNextElev!==gPrevElev;
  const onStairApproach=ex===chapters[2]&&nx===8||ex===WORLD_ZONES.treeCanopy&&nx===1;
  const axis=onStairApproach&&!sElevChange&&nx===prev[0]?(ny<prev[1]?'north':'south'):null;
  if(treeMotionZone(ex))treeWalkHeading=axis;
  const isFinalStep=i===path.length-1;
  const stepEval=evalTraversalStep(ex,{x:prev[0],y:prev[1]},{x:nx,y:ny});
  const hopSpec=stepEval.hopSpec||ex?.hopEdges?.[prev[0]+','+prev[1]+'|'+nx+','+ny]||ex?.hopEdges?.[nx+','+ny+'|'+prev[0]+','+prev[1]];
  const isFirstStep=i===0;
  const prevSHead=actorHeading.get('soren')||(nodes.soren?.dataset.dir==='-1'?'left':'right');
  const sg=gaitOf('soren'),gg=gaitOf('gylfie');
  if(!reduced.matches&&isFirstStep&&!axis&&!hopSpec&&sHeading!==prevSHead){
   actor('soren',prev[0],prev[1],{active:true,flight:false,dir:sDir,heading:sHeading,pose:dirPoseFor('soren',sHeading,'idle'),elevY:prevElev,crouchSy:0.94,crouchSx:1.04,moveMs:sg.turnMs});
   await wait(sg.turnMs);
  }
  if(!reduced.matches){
   if(hopSpec){
    const [sxDraw,syDraw]=ex.tileAnchors?.[prev[0]+','+prev[1]]||[prev[0],prev[1]];
    const [exDraw,eyDraw]=ex.tileAnchors?.[nx+','+ny]||[nx,ny];
    const isLedgeHop=stepEval.actionType==='ledge-hop';
    actor('soren',prev[0],prev[1],{active:true,flight:false,dir:sDir,heading:sHeading,pose:sc.poses?.perchBrace||'soren-perch-brace.webp',drawX:sxDraw,drawY:syDraw,groundY:prev[1],crouchSy:isLedgeHop?0.82:0.87,crouchSx:isLedgeHop?1.10:1.07,air:0,stepMs:isLedgeHop?75:60,motionStage:stepEval.actionType});
    await wait(isLedgeHop?85:65);
    const steps=hopSpec.steps||3,arcH=hopSpec.arcHeight??0.22,stepDur=hopSpec.ms||60;
    for(let st=1;st<=steps;st++){
     const t=st/steps;
     const hx=sxDraw+(exDraw-sxDraw)*t;
     const hy=syDraw+(eyDraw-syDraw)*t-4*t*(1-t)*arcH;
     const hPose=isLedgeHop
      ?(t<0.4?(sc.poses?.launch||'soren-launch.webp'):t<0.85?dirPoseFor('soren',sHeading,'walk',sParity):(sc.poses?.land||'soren-land.webp'))
      :(st===1?dirPoseFor('soren',sHeading,'walk',sParity):'soren-perch-settle.webp');
     actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:hPose,drawX:hx,drawY:hy,groundY:prev[1]+(ny-prev[1])*t,air:4*t*(1-t)*(isLedgeHop?0.48:0.25),stepMs:stepDur,motionStage:stepEval.actionType});
     if(st===1){
      stepCameraLookAhead(exploreCamRig,{wx:exDraw,wy:eyDraw,dir:sHeading,moving:true,dt:((hopSpec.steps||3)*(hopSpec.ms||60))/1000,closeActive:isCloseCamActive(),snap:false});
      panCamera(nx,ny,reduced.matches);
     }
     await wait(stepDur);
    }
    actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:isLedgeHop?(sc.poses?.land||'soren-land.webp'):'soren-perch-settle.webp',drawX:exDraw,drawY:eyDraw,groundY:ny,air:0,crouchSy:isLedgeHop?0.84:0.90,crouchSx:isLedgeHop?1.08:1.05,stepMs:65,motionStage:stepEval.actionType});
    sfx.talonWood();
    await wait(75);
    actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:'soren-perch-settle.webp',drawX:exDraw,drawY:eyDraw,groundY:ny,air:0,crouchSy:0.97,crouchSx:1.02,stepMs:55});
    await wait(55);
   }else if(sElevChange){
    const stoneHop=isRaisedStonePerch(ex,nx,ny)||isRaisedStonePerch(ex,prev[0],prev[1]);
    const isStepUp=nextElev<prevElev;
    const groundedHop=stoneHop||!storyFlags.flightUnlocked;
    actor('soren',prev[0],prev[1],{active:true,flight:false,dir:sDir,heading:sHeading,pose:groundedHop?(sc.poses?.perchBrace||'soren-perch-brace.webp'):sc.poses?.launch,elevY:prevElev,crouchSy:isStepUp?0.84:0.90,crouchSx:isStepUp?1.09:1.05,motionStage:stepEval.actionType});
    await wait(groundedHop?75:60);
    if(isStepUp){
     if(groundedHop)sfx.talonWood();else sfx.wingRustle();
    }
    const midPose=groundedHop
     ?(isStepUp?'soren-perch-regrip.webp':dirPoseFor('soren',sHeading,'walk',sParity))
     :(isStepUp?(sc.poses?.flight?.[0]||dirPoseFor('soren',sHeading,'walk',sParity)):dirPoseFor('soren',sHeading,'walk',sParity));
    actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:midPose,liftY:isStepUp?(stoneHop?-16:-11):-4,elevY:Math.round((prevElev+nextElev)/2),air:groundedHop?(isStepUp?0.4:0.25):(isStepUp?0.6:0.30),motionStage:stepEval.actionType});
    if(!isSoloExplore()){
     const gStoneHop=isRaisedStonePerch(ex,gNext.x,gNext.y)||isRaisedStonePerch(ex,gf.x,gf.y);
     const gGroundedHop=gStoneHop||!storyFlags.flightUnlocked;
     const gMidPose=gGroundedHop?dirPoseFor('gylfie',gHeading,'walk',gParity):(gElevChange?(gc.poses?.flight?.[0]||dirPoseFor('gylfie',gHeading,'walk',gParity)):dirPoseFor('gylfie',gHeading,'walk',gParity));
     actor('gylfie',gNext.x,gNext.y,{flight:false,dir:gDir,heading:gHeading,pose:gMidPose,liftY:gElevChange?-8:-2.5,elevY:gNextElev,air:gElevChange?0.45:0.3});
    }
    await wait(groundedHop?80:75);
    const landPose=(groundedHop||ex===WORLD_ZONES.tytoHigh&&nextElev<0)?(isStepUp?'soren-perch-settle.webp':dirPoseFor('soren',sHeading,'idle')):sc.poses?.land;
    actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:landPose,liftY:0,elevY:nextElev,air:0,crouchSy:isStepUp?0.93:0.89,motionStage:stepEval.actionType});
    if(stoneHop)sfx.talonSandstone();
    else if(activeTheme()==='desert'||ex?.theme==='desert')sfx.talonSand();
    else if(isTree||ex===WORLD_ZONES.tytoHigh)sfx.talonWood();
    await wait(65);
   }else{
    const sStepIdx=axis==='north'?(treeStrideParity++):sStride;
    const sPose=axis==='north'?treePose('soren','rear-walk',sStepIdx%2?'step-left':'step-right'):axis==='south'?treePose('soren','front','step-off'):dirPoseFor('soren',sHeading,'walk',sStepIdx);
    const sHoriz=sHeading==='right'?1:sHeading==='left'?-1:0;
    const gHoriz=gHeading==='right'?1:gHeading==='left'?-1:0;
    const sTilt=axis?0:(sHoriz*(sParity?sg.tilt:sg.tilt*0.55));
    const gTilt=gHoriz*(gParity?gg.tilt:gg.tilt*0.55);
    actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:sPose,liftY:axis?0:sg.liftY,elevY:nextElev,air:axis?0:sg.air,crouchSy:axis?1:sg.strideSquash,crouchSx:axis?1:Number((2-sg.strideSquash).toFixed(3)),stepTilt:sTilt,moveMs:sg.stepMs,motionStage:axis?'approach-'+axis:''});
    if(!isSoloExplore()){
     if(gMoved)actor('gylfie',gNext.x,gNext.y,{flight:gElevChange,dir:gDir,heading:gHeading,pose:dirPoseFor('gylfie',gHeading,'walk',gStride),liftY:gElevChange?-7:gg.liftY,elevY:gNextElev,air:gElevChange?0.6:gg.air,crouchSy:gElevChange?1:gg.strideSquash,stepTilt:gTilt,moveMs:gg.stepMs});
     else actor('gylfie',gNext.x,gNext.y,{flight:false,dir:gDir,heading:gHeading,pose:dirPoseFor('gylfie',gHeading,'idle'),liftY:0,elevY:gNextElev,air:0,stepTilt:0,moveMs:gg.settleMs});
    }
    if((activeTheme()==='desert'||ex?.theme==='desert')&&sParity===0)sfx.talonSand();
    else if(inCamp&&sParity===0)sfx.talonSandstone();
    else if((isTree||ex===WORLD_ZONES.tytoHigh)&&sParity===0)sfx.talonWood();
    if(aggieEscortGoal()){
     const back=gf;
     const was=aggieEscort.captive;
     if(Math.abs(back.x-was.x)+Math.abs(back.y-was.y)<=1&&traversable(ex.exploration[back.y]?.[back.x])&&!exploreBlocked(back.x,back.y)&&!(back.x===nx&&back.y===ny)){
      const cHeading=stepHeading(back.x-was.x,back.y-was.y,actorHeading.get('captive')||'right');
      aggieEscort.captive={...back};
      actor('captive',back.x,back.y,{heading:cHeading,pose:dirPoseFor('captive',cHeading,'walk',sParity)});
     }
    }
    gf=gNext;xp={x:nx,y:ny};
    if(suppressedExitPos&&(nx+','+ny)!==suppressedExitPos)suppressedExitPos=null;
    if(activeStrip&&activeChunk)updateChunkReveal(nx+activeChunk.ox,ny+activeChunk.oy);
    updateForegroundOcclusion();
    {
     const stepAnc=ex?.tileAnchors?.[xp.x+','+xp.y]||[xp.x,xp.y];
     const sOx=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.ox:0;
     const sOy=(activeStrip&&activeChunk&&mode!=='battle')?activeChunk.oy:0;
     stepCameraLookAhead(exploreCamRig,{wx:stepAnc[0]+sOx,wy:stepAnc[1]+sOy,dir:sHeading,moving:true,dt:(sg.stepMs||178)/1000,closeActive:isCloseCamActive(),snap:false});
    }
    setCursor(xp.x,xp.y,true);panCamera(xp.x,xp.y,reduced.matches&&ex===WORLD_ZONES?.tytoBough);
    await wait(sg.stepMs);
    const t=ex.exploration[ny][nx];
    if(!worldPath&&((t==='E'||t==='W')&&ex.exits?.[nx+','+ny]))break;
    if(!worldPath&&((t==='E'||t==='W')&&!ex.exits))break;
    if(!worldPath&&ex.exits?.[nx+','+ny]&&isFinalStep)break;
    continue;
   }
  }
  actor('soren',nx,ny,{active:true,flight:false,dir:sDir,heading:sHeading,pose:treeRestPose('soren',ex)||dirPoseFor('soren',sHeading,'idle'),liftY:0,elevY:nextElev,air:0,crouchSy:axis?1:.96,stepTilt:0});
  if(!isSoloExplore())actor('gylfie',gNext.x,gNext.y,{flight:false,dir:gDir,heading:gHeading,pose:dirPoseFor('gylfie',gHeading,'idle'),liftY:0,elevY:gNextElev,air:0,stepTilt:0});
  if(aggieEscortGoal()){
   const back=gf;
   const was=aggieEscort.captive;
   if(Math.abs(back.x-was.x)+Math.abs(back.y-was.y)<=1&&traversable(ex.exploration[back.y]?.[back.x])&&!exploreBlocked(back.x,back.y)&&!(back.x===nx&&back.y===ny)){
    aggieEscort.captive={...back};
    actor('captive',back.x,back.y);
   }
  }
  gf=gNext;xp={x:nx,y:ny};
  if(typeof updatePostNpcApproach==='function')updatePostNpcApproach();
  if(suppressedExitPos&&(nx+','+ny)!==suppressedExitPos)suppressedExitPos=null;
  if(activeStrip&&activeChunk)updateChunkReveal(nx+activeChunk.ox,ny+activeChunk.oy);
  updateForegroundOcclusion();
  setCursor(xp.x,xp.y,true);panCamera(xp.x,xp.y);
  await wait(reduced.matches?10:40);
  const t=ex.exploration[ny][nx];
  if(!worldPath&&((t==='E'||t==='W')&&ex.exits?.[nx+','+ny]))break;
  if(!worldPath&&((t==='E'||t==='W')&&!ex.exits))break;
 }
 const curCamPt=currentSorenCameraWorld();
 stepCameraLookAhead(exploreCamRig,{wx:curCamPt.wx,wy:curCamPt.wy,dir:null,moving:false,dt:0,closeActive:isCloseCamActive(),snap:false});
 const ex=activeExplore();
 const finalSHead=actorHeading.get('soren')||'right';
 const finalGHead=actorHeading.get('gylfie')||finalSHead;
 const endSg=gaitOf('soren');
 if(!reduced.matches){
  actor('soren',xp.x,xp.y,{active:true,heading:finalSHead,pose:treeRestPose('soren',ex)||dirPoseFor('soren',finalSHead,'idle'),liftY:0,elevY:exploreTileElevation(ex,xp.x,xp.y),air:0,crouchSy:0.94,crouchSx:1.04,stepTilt:0,moveMs:endSg.plantMs});
  await wait(endSg.plantMs);
 }
 actor('soren',xp.x,xp.y,{active:true,heading:finalSHead,pose:treeRestPose('soren',ex)||dirPoseFor('soren',finalSHead,'idle'),liftY:0,elevY:exploreTileElevation(ex,xp.x,xp.y),air:0,crouchSy:1,crouchSx:1,stepTilt:0,moveMs:endSg.settleMs});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{heading:finalGHead,pose:dirPoseFor('gylfie',finalGHead,'idle'),liftY:0,elevY:exploreTileElevation(ex,gf.x,gf.y),air:0,crouchSy:1,crouchSx:1,stepTilt:0});
  if(activeStrip&&activeChunk)updateChunkReveal(xp.x+activeChunk.ox,xp.y+activeChunk.oy);
  updateForegroundOcclusion();
 }finally{
  if($('board')?.dataset)delete $('board').dataset.animating;
  locked=false;
  clearStaleTileIndicators();
 }
 triggerAmbientLockout(4500);
}
async function climbOasisRamp(approachPath){
 if(approachPath.length)await walkExplorePath(approachPath);
 locked=true;
 const sc=castOf('soren'),gc=castOf('gylfie');
 const prevSoren={x:xp.x,y:xp.y};
 const rampDir=xp.x>8?-1:1;
 panCamera(8,2);
 // 1. Turn toward the sandstone ramp and crouch (anticipation) while Gylfie pauses behind
 actor('soren',xp.x,xp.y,{active:true,dir:rampDir,pose:sc.poses?.launch,crouchSy:0.9,crouchSx:1.05});
 if(!isSoloExplore())actor('gylfie',gf.x,gf.y,{dir:xp.x<gf.x?-1:1,pose:gc.poses?.idle});
 await wait(reduced.matches?8:110);
 // 2. Push-off and ascending arc onto [8,1]; contact shadow stays on sandstone floor
 sfx.wingRustle();
 xp={x:8,y:1};
 if(!reduced.matches){
  actor('soren',8,1,{active:true,dir:1,pose:sc.poses?.flight?.[0],liftY:-22,elevY:-7,air:1});
  await wait(95);
  actor('soren',8,1,{active:true,dir:1,pose:sc.poses?.flight?.[1],liftY:-14,elevY:-13,air:0.65});
  await wait(85);
 }
 // 3. Talon plant & weight settle on higher ledge [8,1]
 sfx.talonSandstone();
 actor('soren',8,1,{active:true,dir:1,pose:sc.poses?.land,liftY:0,elevY:-13,air:0,crouchSy:0.93});
 await wait(reduced.matches?8:90);
 actor('soren',8,1,{active:true,dir:1,pose:sc.poses?.idle,liftY:0,elevY:-13,air:0});
 // 4. Once ramp base is clear, Gylfie hops up onto the approach step without overlapping
 if(!isSoloExplore()){
  const gDest=nextCompanionStep(gf,[prevSoren.x,prevSoren.y],8,1);
  if(!reduced.matches){
   actor('gylfie',gf.x,gf.y,{dir:1,pose:gc.poses?.launch,crouchSy:0.92});
   await wait(65);
   actor('gylfie',gDest.x,gDest.y,{dir:1,pose:gc.poses?.flight?.[0],liftY:-12,elevY:-5,air:0.8});
   await wait(75);
   actor('gylfie',gDest.x,gDest.y,{dir:1,pose:gc.poses?.land,liftY:0,elevY:-5,air:0,crouchSy:0.95});
   await wait(65);
  }
  gf=gDest;
  actor('gylfie',gf.x,gf.y,{dir:1,pose:gc.poses?.idle,liftY:0,elevY:-5,air:0});
 }
 updateForegroundOcclusion();
 setCursor(8,1,true);
 await wait(reduced.matches?8:100);
 locked=false;
}
// Only the visibly painted wooden stairs use these direction-specific poses.
// Visual treadY / clearExtraY / followShort are calibrated directly against the
// painted wooden treads so talons stay on wood (never canal water or border hedges).
function treeStairFor(ex,x,y){
 if(ex===chapters[2]&&x===8&&y===1)return {view:'rear',foot:[8,2],exit:[8,1],treadY:0.78,elevation:-16,clearExtraY:-0.36,followShort:0.28};
 if(ex===WORLD_ZONES.treeCanopy&&x===1&&y===7)return {view:'front',foot:[1,6],exit:[1,7],treadY:6.72,elevation:0,clearExtraY:0.18,followShort:-0.34};
 if(ex===chapters[2]&&((x===8&&y===6)||(y===7&&(x===7||x===8)))){
  return {view:'front',foot:x===7?[7,6]:[8,5],exit:[x,y],treadY:6.22,elevation:11,clearExtraY:0.34,followShort:-0.40};
 }
 return null;
}
const TREE_STAIR_BEATS={
 rear:{
  soren:[['neutral','turn',0,0,0,95],['crouch','ready',0,0,0,135],['lift','lift',.52,-10,.66,135],['lift','crest',.83,-6,.42,98],['settle','land',1,0,0,160]],
  gylfie:[['neutral','turn',0,0,0,72],['crouch','ready',0,0,0,96],['lift','lift',.57,-9,.67,112],['lift','crest',.86,-4,.36,78],['settle','land',1,0,0,120]]
 },
 front:{
  soren:[['neutral','turn',0,0,0,92],['step-off','ready',0,0,0,122],['step-off','step-off',.34,-3,.25,102],['brake','brake',.77,-9,.63,155],['land','land',1,0,0,148]],
  gylfie:[['neutral','turn',0,0,0,74],['step-off','ready',0,0,0,92],['step-off','step-off',.38,-3,.25,80],['brake','brake',.80,-7,.63,114],['land','land',1,0,0,112]]
 }
};
async function climbTreeStair(approachPath,stair){
 const ex=activeExplore();
 if(approachPath.length)await walkExplorePath(approachPath);
 if(mode!=='explore'||activeExplore()!==ex||xp.x!==stair.foot[0]||xp.y!==stair.foot[1])return false;
 const leadNode=nodes.soren, here=()=>mode==='explore'&&activeExplore()===ex&&nodes.soren===leadNode;
 const [fx,fy]=stair.foot, [tx,ty]=stair.exit;
 const visualSign=stair.view==='rear'?-1:1;
 const boardEl=$('board');
 locked=true;
 if(!reduced.matches&&boardEl)boardEl.dataset.animating='1';
 document.activeElement?.blur?.();
 panCamera(fx,(fy+stair.treadY)/2);
 async function climb(id,endShort){
  if(reduced.matches)return true;
  const active=id==='soren';
  const render=(key,name,p,liftY,air,ms,extraY=0)=>{
   const drawY=fy+(stair.treadY+endShort-fy)*p+extraY;
   actor(id,fx,fy,{active,pose:treePose(id,stair.view,key),drawY,groundY:drawY,
    elevY:Math.round(stair.elevation*p),liftY,air,stepMs:ms,motionStage:stair.view+'-'+name});
  };
  for(const [key,name,p,lift,air,ms] of TREE_STAIR_BEATS[stair.view][id]){
   if(!here())return false;
   if(name==='lift'||name==='brake')sfx.wingRustle();
   if(name==='land')sfx.talonWood();
   render(key,name,p,lift,air,ms);
   await wait(ms);
  }
  if(!here())return false;
  // Clear the painted tread for the companion; integer exit destination is
  // still owned by stepExplore, never by the interpolated visual coordinate.
  if(active&&!isSoloExplore()){
   const clearY=stair.clearExtraY??(visualSign*.35);
   render('neutral','clear',1,0,0,105,clearY);
   await wait(105);
  }
  return here();
 }
 try{
  if(!await climb('soren',0))return false;
  if(!isSoloExplore()){
   let path=routeBetween(gf.x,gf.y,fx,fy);
   // A companion behind a doorway or wall takes the existing safe arrival;
   // do not snap it onto or path through an unrelated exit to play a pose.
   if(path&&path.every(([x,y])=>!ex.exits?.[x+','+y])){
    for(const [x,y] of path){
     if(!here())return false;
     const dir=x>gf.x?1:x<gf.x?-1:null;
     const vertical=gf.x===x;
     gf={x,y};
     if(!reduced.matches){
      actor('gylfie',x,y,{dir,pose:vertical?treePose('gylfie',stair.view,'neutral'):cast.gylfie.poses.walk[0],stepMs:76,motionStage:'follow-approach'});
      await wait(76);
     }
    }
    const fShort=stair.followShort??(-visualSign*.23);
    if(!await climb('gylfie',fShort))return false;
   }
  }
  if(!here())return false;
  xp={x:tx,y:ty};
  if(reduced.matches){
   actor('soren',tx,ty,{active:true});
   if(!isSoloExplore())actor('gylfie',gf.x,gf.y);
  }
  return true;
 }finally{if(boardEl)delete boardEl.dataset.animating;if(here())locked=false;}
}

async function settleTreeStairArrival(stair,ex){
 if(reduced.matches)return;
 const leadNode=nodes.soren;
 const here=()=>mode==='explore'&&activeExplore()===ex&&nodes.soren===leadNode;
 if(!here())return;
 const boardEl=$('board');
 locked=true;
 if(boardEl)boardEl.dataset.animating='1';
 document.activeElement?.blur?.();
 const landed=stair.view==='rear'?'settle':'land';
 const actors=[['soren',xp,true],...(!isSoloExplore()?[['gylfie',gf,false]]:[])];
 try{
  for(const [id,pos,active] of actors)actor(id,pos.x,pos.y,{active,pose:treePose(id,stair.view,landed),
   elevY:exploreTileElevation(ex,pos.x,pos.y),motionStage:stair.view+'-arrival'});
  await wait(180);
  if(!here())return;
  for(const [id,pos,active] of actors)actor(id,pos.x,pos.y,{active,pose:castOf(id).poses.idle,
   elevY:exploreTileElevation(ex,pos.x,pos.y),motionStage:'arrival-turn'});
  await wait(105);
 }finally{if(boardEl)delete boardEl.dataset.animating;if(here())locked=false;}
}
async function handleStAggieEscapeGate(){
 if(!storyFlags.aggieMoonPuzzleDone||!storyFlags.aggiePitsShiftDone||!storyFlags.aggieHomeTalkDone||!storyFlags.aggieWatchTruthDone||!storyFlags.flightUnlocked||!storyFlags.aggiePlanSeen){
  let hint='Find the sleeping ledge by the upper-left rocks first. We need to get clear of the moonlight before we can go anywhere.';
  if(storyFlags.aggieMoonPuzzleDone&&!storyFlags.aggiePitsShiftDone)hint='We can’t slip toward the notch yet—we still have to finish the Pellet Pits shift down the southern stairs.';
  else if(storyFlags.aggiePitsShiftDone&&!storyFlags.aggieHomeTalkDone)hint='Wait—let’s regroup at our sheltered sleeping ledge before sneaking up to the Watchtower.';
  else if(storyFlags.aggieHomeTalkDone&&!storyFlags.aggieWatchTruthDone)hint='We still need the star-bearings from the Upper Watchtower north of here—and to hear Grimble out up there.';
  else if(storyFlags.aggieWatchTruthDone&&!storyFlags.flightUnlocked)hint='We need Grimble’s flight lesson first. He’s waiting on the low shelf by the two mossy rocks.';
  else if(storyFlags.flightUnlocked&&!storyFlags.aggiePlanSeen)hint='Talk to Grimble by the low rocks once more so he can show us the grit escape plan before we try the eastern notch.';
  await showMidExplore([{speaker:'gylfie',line:hint}]);
  xp={x:10,y:4};actor('soren',xp.x,xp.y,{active:true,dir:-1});
  exploreUI();return;
 }
 let goCanyon=true;
 const gateLines=ACT1_SCENES?.A14
  ?ACT1_SCENES.A14.buildLines(act1Ctx({onConfirm:()=>{goCanyon=true;},onCancel:()=>{goCanyon=false;}}))
  :[
   {speaker:'grimble',line:'See that notch with the sky in it? Beyond it, the cliff gives out. Both of you go that far.'},
   {speaker:'gylfie',line:'There’s room for you after me.'},
   {speaker:'grimble',line:'There’s room for a guard after you, too. I’ll stay here.'},
   {speaker:'soren',line:'I want another answer.'},
   {speaker:'grimble',line:'So do I.',choices:[
    {label:'Go together',onChoose:()=>{goCanyon=true;},lines:[
     {speaker:'grimble',line:'Soren. Gylfie.'},
     {speaker:'grimble',line:'Good. Off you go.'}
    ]},
    {label:'Not yet.',onChoose:()=>{goCanyon=false;},lines:[
     {speaker:'gylfie',line:'Tell me when.'}
    ]}
   ]}
  ];
 await showMidExplore(gateLines);
 if(!goCanyon){xp={x:10,y:3};actor('soren',xp.x,xp.y,{active:true,dir:-1});exploreUI();return;}
 await playAct1Cutscene({
  clips:[cutsceneSrc('cutscene-patrol-narrows.mp4')],
  title:'Patrol at the Narrows',
  skipLabel:'Skip · Enter Canyon',
  ariaLabel:'Grimble stands before a patrolling St. Aegolius guard in the moonlit canyon narrows'
 });
 startBattle(null,0);
}
const moveInput=createExploreInput();
const moveState={
 rafId:0,
 timerId:0,
 lastTs:0,
 seg:null,
 stridePhase:0,
 trail:[],
 comp:{idx:0,t:0,wx:0,wy:0,heading:'right',moving:false,stridePhase:0},
 clickPath:[],
 pendingArrive:null,
 pendingInteract:false,
 reducedCooldownMs:0,
 wallHintKey:'',
 wallInteractLocked:false,
 active:false
};
function exploreOrigin(){
 return (activeStrip&&activeChunk)?{ox:activeChunk.ox,oy:activeChunk.oy}:{ox:0,oy:0};
}
function worldToLocalCoord(wx,wy){
 const {ox,oy}=exploreOrigin();
 return {x:wx-ox,y:wy-oy};
}
function ensureContinuousTrail(){
 const {ox,oy}=exploreOrigin();
 const sWx=xp.x+ox,sWy=xp.y+oy;
 if(moveState.trail.length){
  const tail=moveState.trail[moveState.trail.length-1];
  if(tail.wx===sWx&&tail.wy===sWy)return;
  if(Math.abs(tail.wx-sWx)+Math.abs(tail.wy-sWy)===1){
   pushTrailPoint(moveState.trail,sWx,sWy);
   return;
  }
  moveState.trail.length=0;
 }
 const gWx=(gfWorld?gfWorld.x:(gf.x+ox)),gWy=(gfWorld?gfWorld.y:(gf.y+oy));
 if(!isSoloExplore()&&(gWx!==sWx||gWy!==sWy)){
  moveState.trail.push({wx:gWx,wy:gWy});
  const gap=Math.abs(gWx-sWx)+Math.abs(gWy-sWy);
  if(gap===2){
   const bridge=(activeStrip&&typeof routeStripWorld==='function')?routeStripWorld(gWx,gWy,sWx,sWy):null;
   if(bridge?.length){
    for(const [bx,by] of bridge)pushTrailPoint(moveState.trail,bx,by);
   }else{
    pushTrailPoint(moveState.trail,sWx,sWy);
   }
  }else{
   pushTrailPoint(moveState.trail,sWx,sWy);
  }
  moveState.comp={
   idx:0,t:0,wx:gWx,wy:gWy,
   heading:actorHeading.get('gylfie')||stepHeading(sWx-gWx,sWy-gWy,'right'),
   moving:false,
   stridePhase:moveState.comp.stridePhase||0
  };
 }else{
  moveState.trail.push({wx:sWx,wy:sWy});
  moveState.comp={idx:0,t:0,wx:sWx,wy:sWy,heading:actorHeading.get('gylfie')||'right',moving:false,stridePhase:moveState.comp.stridePhase||0};
 }
}
function specialClimbAt(ex,lx,ly){
 if(!ex)return null;
 if(ex===campBetweenChapters&&lx===8&&ly===1)return {kind:'oasisRamp',x:lx,y:ly};
 const stair=treeStairFor(ex,lx,ly);
 if(stair)return {kind:'treeStair',stair,x:lx,y:ly};
 return null;
}
function inspectPilotStep(fromWx,fromWy,dir){
 const dv=DIR_VECTORS[dir];if(!dv)return {ok:false};
 const toWx=fromWx+dv[0],toWy=fromWy+dv[1];
 if(activeStrip&&activeChunk){
  const src=chunkAtWorld(fromWx,fromWy);
  const dst=chunkAtWorld(toWx,toWy);
  if(!src||!dst||!src.zone||!dst.zone)return {ok:false,oob:true};
  const ch=dst.zone.exploration[dst.ly]?.[dst.lx];
  const npc=npcAt(dst.lx,dst.ly,dst.chunk.key);
  const prop=propAt(dst.lx,dst.ly,dst.chunk.key);
  const obs=zoneObstacleAt(dst.lx,dst.ly,dst.chunk.key);
  if(src.chunk.key===dst.chunk.key&&edgeBlocked(dst.zone,src.lx,src.ly,dst.lx,dst.ly)){
   return {ok:false,edge:true,toWx,toWy,dst,npc,prop,obs,tile:ch};
  }
  if(!traversable(ch))return {ok:false,tileBlocked:true,toWx,toWy,dst,npc,prop,obs,tile:ch};
  if(npc||prop||obs)return {ok:false,entity:true,toWx,toWy,dst,npc,prop,obs,tile:ch};
  if(isRaisedStonePerch(dst.zone,dst.lx,dst.ly))return {ok:false,perch:true,toWx,toWy,dst,npc,prop,obs,tile:ch};
  const specialClimb=specialClimbAt(dst.zone,dst.lx,dst.ly);
  if(specialClimb)return {ok:false,specialClimb,toWx,toWy,dst,tile:ch};
  return {ok:true,toWx,toWy,dst,tile:ch};
 }
 const ex=activeExplore();
 if(toWx<0||toWy<0||toWy>=ex.exploration.length||toWx>=ex.exploration[0].length)return {ok:false,oob:true};
 const ch=ex.exploration[toWy]?.[toWx];
 const npc=npcAt(toWx,toWy),prop=propAt(toWx,toWy),obs=zoneObstacleAt(toWx,toWy);
 if(edgeBlocked(ex,fromWx,fromWy,toWx,toWy))return {ok:false,edge:true,toWx,toWy,npc,prop,obs,tile:ch};
 if(!traversable(ch))return {ok:false,tileBlocked:true,toWx,toWy,npc,prop,obs,tile:ch};
 if(npc||prop||obs)return {ok:false,entity:true,toWx,toWy,npc,prop,obs,tile:ch};
 if(isRaisedStonePerch(ex,toWx,toWy))return {ok:false,perch:true,toWx,toWy,npc,prop,obs,tile:ch};
 const specialClimb=specialClimbAt(ex,toWx,toWy);
 if(specialClimb)return {ok:false,specialClimb,toWx,toWy,tile:ch};
 return {ok:true,toWx,toWy,tile:ch};
}
function faceBlockedExploreDir(dir,check){
 const ex=activeExplore();
 const fDir=headingToDir(dir,1);
 actor('soren',xp.x,xp.y,{active:true,dir:fDir,heading:dir,elevY:exploreTileElevation(ex,xp.x,xp.y)});
 const key=(xp.x+','+xp.y+'|'+dir);
 if(moveState.wallHintKey!==key){
  moveState.wallHintKey=key;
  sfx.tick();
  if(check.obs)$('prompt-text').textContent=check.obs.label+' blocks that square — walk around the base.';
  else if(check.edge)$('prompt-text').textContent='Sheer bark drop here — follow the living branch around the bend.';
  else if(check.tile==='~')$('prompt-text').textContent=activeTheme()==='tree'?'Deep Great Tree canal water blocks that square — stay on the dry wooden ledges.':'Deep water blocks that square — stay on dry ground.';
  else if(check.tile==='G')$('prompt-text').textContent='Steep mossy drop-off blocks that square — stay on the dry platform.';
  else if(check.tileBlocked)$('prompt-text').textContent=activeTheme()==='tree'?'Dense Great Tree boughs block that square — follow the wooden walkway.':'Solid wall blocks that square — walk around it.';
 }
}
function stopContinuousExplore({clearInput=false,snap=false}={}){
 if(moveState.rafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(moveState.rafId);
 if(moveState.timerId)clearTimeout(moveState.timerId);
 moveState.rafId=0;moveState.timerId=0;moveState.lastTs=0;
 moveState.seg=null;moveState.clickPath.length=0;moveState.pendingArrive=null;moveState.pendingInteract=false;
 moveState.reducedCooldownMs=0;moveState.wallHintKey='';moveState.wallInteractLocked=false;
 moveState.active=false;
 if(clearInput)clearExploreInput(moveInput);
 nodes.soren?.classList?.remove?.('is-raf-motion');
 nodes.gylfie?.classList?.remove?.('is-raf-motion');
 $('map-world')?.classList?.remove?.('is-raf-cam');
 if($('board')?.dataset)delete $('board').dataset.animating;
 if(snap&&mode==='explore'&&activeExplore()){
  const ex=activeExplore();
  const sHead=actorHeading.get('soren')||'right';
  const gHead=actorHeading.get('gylfie')||sHead;
  actor('soren',xp.x,xp.y,{active:true,dir:headingToDir(sHead,1),heading:sHead,pose:dirPoseFor('soren',sHead,'idle'),liftY:0,elevY:exploreTileElevation(ex,xp.x,xp.y),air:0,crouchSx:1,crouchSy:1,stepTilt:0});
  if(!isSoloExplore()&&nodes.gylfie){
   actor('gylfie',gf.x,gf.y,{flight:false,dir:headingToDir(gHead,1),heading:gHead,pose:dirPoseFor('gylfie',gHead,'idle'),liftY:0,elevY:exploreTileElevation(ex,gf.x,gf.y),air:0,crouchSx:1,crouchSy:1,stepTilt:0});
  }
  panCamera(xp.x,xp.y,true);
 }
}
function commitContinuousTile(toWx,toWy,{wasClickPath=false}={}){
 const dst=(activeStrip&&activeChunk)?chunkAtWorld(toWx,toWy):null;
 if(dst&&dst.chunk.key!==activeChunk.key){
  if(dst.chunk.key==='chapter2'&&!storyFlags.kuneerDiggerIntroSeen){
   return 'interrupt-kuneer-intro';
  }
  switchStripFocus(dst.chunk.key,dst.lx,dst.ly);
 }else{
  const loc=worldToLocalCoord(toWx,toWy);
  xp={x:loc.x,y:loc.y};
 }
 pushTrailPoint(moveState.trail,toWx,toWy);
 if(!isSoloExplore()&&moveState.trail.length>=2){
  const gTail=moveState.trail[Math.min(moveState.comp.idx,moveState.trail.length-2)];
  if(gTail){
   const gLoc=worldToLocalCoord(gTail.wx,gTail.wy);
   gf={x:gLoc.x,y:gLoc.y};
   if(activeStrip&&activeChunk)gfWorld={x:gTail.wx,y:gTail.wy};
  }
 }
 if(suppressedExitPos&&(xp.x+','+xp.y)!==suppressedExitPos)suppressedExitPos=null;
 if(activeStrip&&activeChunk)updateChunkReveal(toWx,toWy);
 updateForegroundOcclusion();
 if(typeof updatePostNpcApproach==='function')updatePostNpcApproach();
 updateNearProps();
 moveState.wallHintKey='';moveState.wallInteractLocked=false;
 const ex=activeExplore(),zk=zoneKeyOf(),posKey=xp.x+','+xp.y;
 if(zk==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone&&(!wasClickPath||!moveState.clickPath.length)){
  return 'interrupt-scuffle';
 }
 if(zk==='tytoFloor'&&!storyFlags.aggieIntakeSeen){
  const [hx,hy]=ex.rootHollow||[10,3];
  if((xp.x===hx&&xp.y===hy+1)||(xp.x===hx+1&&(xp.y===hy||xp.y===hy+1)))return 'interrupt-finalize';
 }
 if(moonLessonActive()){
  const md=moonDestination();
  if((ex.exploration[xp.y]?.[xp.x]==='M'&&storyFlags.aggieMoonRoute!=='story')||(md&&md.x===xp.x&&md.y===xp.y))return 'interrupt-finalize';
 }
 const tileCh=ex.exploration[xp.y]?.[xp.x];
 const isSeamOnStrip=Boolean(activeStrip&&continuousSeamAt(zk,xp.x,xp.y));
 const isExitStep=(tileCh==='E'||tileCh==='W'||tileCh==='^'||tileCh==='v'||tileCh==='s'||Boolean(ex.exits?.[posKey]));
 if(isExitStep&&!isSeamOnStrip&&suppressedExitPos!==posKey&&!moveState.pendingInteract&&(!wasClickPath||!moveState.clickPath.length)){
  return 'interrupt-finalize';
 }
 const exitDef=suppressedExitPos===posKey?null:ex.exits?.[posKey];
 if(exitDef){
  if(!isSeamOnStrip&&!moveState.pendingInteract&&(!wasClickPath||!moveState.clickPath.length))return 'interrupt-finalize';
  if(!wasClickPath&&(zk==='prologue'||zk==='tytoWest')&&!storyFlags.tytoScuffleDone)return 'interrupt-finalize';
 }
 return 'ok';
}
const NPC_EXPLORE_ROUTES={
 prologue:[{
  id:'eglantine',
  initialHeading:'right',
  initialPauseMs:350,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:6,y:3,pauseMs:9400,roleAction:'star_gaze',restGlance:'star_gaze'},
   {x:7,y:3,pauseMs:0},
   {x:7,y:2,pauseMs:10400,roleAction:'star_gaze',restGlance:'glance_sound',lookAt:'soren'},
   {x:6,y:2,pauseMs:0}
  ]
 },{
  id:'kludd',
  initialHeading:'left',
  initialPauseMs:1100,
  approachReaction:'turn_away',
  approachRadius:2,
  approachHoldMs:1400,
  activeWhen:()=>!canStartTytoDeparture(),
  waypoints:[
   {x:10,y:2,pauseMs:9200,roleAction:'shift_weight',restGlance:'glance_sound'},
   {x:11,y:2,pauseMs:8600,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 },{
  id:'noctus',
  initialHeading:'down',
  initialPauseMs:2200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:10,y:5,pauseMs:11400,lookAt:'marella',restGlance:'glance_sound'},
   {x:10,y:6,pauseMs:0},
   {x:10,y:7,pauseMs:12200,lookAt:'soren',roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:10,y:6,pauseMs:0}
  ]
 },{
  id:'marella',
  initialHeading:'left',
  initialPauseMs:1350,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:12,y:5,pauseMs:14600,roleAction:'tend_perch',restGlance:'tend_perch'},
   {x:12,y:6,pauseMs:13800,roleAction:'tend_perch',restGlance:'glance_sound'}
  ]
 }],
 tytoHigh:[{
  id:'noctus',
  initialHeading:'left',
  initialPauseMs:1200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:7,y:2,pauseMs:11200,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:6,y:2,pauseMs:11800,roleAction:'shift_weight',restGlance:'glance_sound'},
   {x:7,y:2,pauseMs:0},
   {x:8,y:2,pauseMs:12400,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 tytoPebble:[{
  id:'fernwick',
  initialHeading:'left',
  initialPauseMs:2800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:9,y:4,pauseMs:9600,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:10,y:4,pauseMs:10800,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 }],
 chapter:[{
  id:'guard',
  initialHeading:'down',
  initialPauseMs:1400,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:10,y:1,pauseMs:9400,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'glance_sound'},
   {x:9,y:1,pauseMs:10400,roleAction:'guard_scan',scanDirs:['down','right'],restGlance:'shift_weight'},
   {x:10,y:1,pauseMs:0},
   {x:11,y:1,pauseMs:10800,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'glance_sound'}
  ]
 },{
  id:'sorter',
  initialHeading:'right',
  initialPauseMs:1900,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:4,y:7,pauseMs:12800,roleAction:'worker_sort',restGlance:'glance_sound'},
   {x:5,y:7,pauseMs:13400,roleAction:'worker_sort',restGlance:'shift_weight'}
  ]
 },{
  id:'grimble',
  initialHeading:'left',
  initialPauseMs:3200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:6,y:6,pauseMs:10600,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:5,y:6,pauseMs:11400,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'beanpole',
  initialHeading:'left',
  initialPauseMs:3400,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:9,y:7,pauseMs:11800,roleAction:'shift_weight',restGlance:'glance_sound'},
   {x:8,y:7,pauseMs:12600,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 stAggieWatch:[{
  id:'grimble',
  initialHeading:'left',
  initialPauseMs:3200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:7,y:2,pauseMs:10200,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'glance_sound'},
   {x:6,y:2,pauseMs:11200,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 stAggiePits:[{
  id:'sorter',
  initialHeading:'right',
  initialPauseMs:1800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:5,y:5,pauseMs:12400,roleAction:'worker_sort',restGlance:'glance_sound'},
   {x:6,y:5,pauseMs:13600,roleAction:'worker_sort',restGlance:'shift_weight'}
  ]
 }],
 stAggieApproach:[{
  id:'digger',
  initialHeading:'right',
  initialPauseMs:1600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:8,y:5,pauseMs:9800,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:9,y:5,pauseMs:11200,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'otulissa',
  initialHeading:'right',
  initialPauseMs:2900,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:4,y:5,pauseMs:10400,roleAction:'worker_sort',restGlance:'glance_sound'},
   {x:5,y:5,pauseMs:11200,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 stAggieHighLookout:[{
  id:'guard',
  initialHeading:'down',
  initialPauseMs:3800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:7,y:2,pauseMs:9600,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'glance_sound'},
   {x:6,y:2,pauseMs:10600,roleAction:'guard_scan',scanDirs:['down','right'],restGlance:'shift_weight'}
  ]
 }],
 stAggieLowWorks:[{
  id:'digger',
  initialHeading:'right',
  initialPauseMs:1600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:3,y:6,pauseMs:10200,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:4,y:6,pauseMs:11600,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 }],
 chapter2:[{
  id:'digger',
  initialHeading:'right',
  initialPauseMs:1500,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:2,y:5,pauseMs:10400,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:3,y:5,pauseMs:9600,roleAction:'shift_weight',restGlance:'glance_sound'},
   {x:2,y:5,pauseMs:0},
   {x:2,y:4,pauseMs:11000,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 },{
  id:'traveler',
  initialHeading:'right',
  initialPauseMs:2800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:4,y:6,pauseMs:10200,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:5,y:6,pauseMs:11400,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 }],
 kuneerDunes:[{
  id:'traveler',
  initialHeading:'right',
  initialPauseMs:2600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:6,y:2,pauseMs:9800,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:7,y:2,pauseMs:10800,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 }],
 chapter3:[{
  id:'digger',
  initialHeading:'right',
  initialPauseMs:2600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:5,y:5,pauseMs:10800,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:5,y:4,pauseMs:11600,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'twilight',
  initialHeading:'left',
  initialPauseMs:1800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:6,y:5,pauseMs:12800,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'shift_weight'},
   {x:6,y:4,pauseMs:14200,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'otulissa',
  initialHeading:'left',
  initialPauseMs:1600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:11,y:2,pauseMs:11400,roleAction:'worker_sort',restGlance:'glance_sound'},
   {x:11,y:3,pauseMs:12600,roleAction:'glance_sound',restGlance:'worker_sort'}
  ]
 },{
  id:'primrose',
  initialHeading:'left',
  initialPauseMs:1300,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:11,y:6,pauseMs:8600,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:12,y:6,pauseMs:9800,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'eglantine',
  initialHeading:'left',
  initialPauseMs:1200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:9,y:4,pauseMs:9400,roleAction:'star_gaze',restGlance:'star_gaze'},
   {x:10,y:4,pauseMs:10600,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 treeRoots:[{
  id:'bubo',
  initialHeading:'left',
  initialPauseMs:2800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:7,y:2,pauseMs:10400,roleAction:'worker_sort',restGlance:'shift_weight'},
   {x:8,y:2,pauseMs:11200,roleAction:'shift_weight',restGlance:'worker_sort'}
  ]
 }],
 treeCanopy:[{
  id:'ezylryb',
  initialHeading:'left',
  initialPauseMs:2800,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1200,
  waypoints:[
   {x:7,y:2,pauseMs:10800,roleAction:'guard_scan',scanDirs:['down','left'],restGlance:'glance_sound'},
   {x:6,y:2,pauseMs:11600,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 }],
 chapter4:[{
  id:'puffin1',
  initialHeading:'right',
  initialPauseMs:2200,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:4,y:2,pauseMs:9400,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:5,y:2,pauseMs:10400,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 },{
  id:'puffin2',
  initialHeading:'left',
  initialPauseMs:2600,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:7,y:5,pauseMs:9800,roleAction:'shift_weight',restGlance:'glance_sound'},
   {x:8,y:5,pauseMs:10800,roleAction:'glance_sound',restGlance:'shift_weight'}
  ]
 },{
  id:'puffin3',
  initialHeading:'left',
  initialPauseMs:3000,
  approachReaction:'face',
  approachRadius:1,
  approachHoldMs:1100,
  waypoints:[
   {x:10,y:2,pauseMs:10200,roleAction:'glance_sound',restGlance:'shift_weight'},
   {x:9,y:2,pauseMs:11200,roleAction:'shift_weight',restGlance:'glance_sound'}
  ]
 }]
};
const npcWalkers=new Map();
let npcWalkerZoneKey='';
let npcLoopRafId=0,npcLoopLastTs=0;
let pendingTalkNpcWalker=null;
const postApproachCooldown=new Map();
function stopNpcWalkLoop(){
 if(npcLoopRafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(npcLoopRafId);
 npcLoopRafId=0;npcLoopLastTs=0;
}
function initZoneNpcWalkers(zk=zoneKeyOf(),reset=true){
 if(reset){
  stopNpcWalkLoop();
  npcWalkers.clear();
  pendingTalkNpcWalker=null;
  postApproachCooldown.clear();
  npcWalkerZoneKey=zk||'';
 }
 const specs=NPC_EXPLORE_ROUTES[zk];
 if(!specs?.length)return;
 if(zk==='prologue'&&storyFlags.fallResolved)return;
 if((zk==='chapter'||zk==='stAggiePits')&&storyFlags.escapeComplete)return;
 const z=WORLD_ZONES?.[zk]||activeExplore();
 const activeIds=new Set(activeNpcsForZone(zk,z).map(n=>n.id));
 for(const spec of specs){
  if(vanishedNpcs.has(spec.id)||!activeIds.has(spec.id))continue;
  if(typeof spec.activeWhen==='function'&&!spec.activeWhen())continue;
  if(!reset&&npcWalkers.has(spec.id))continue;
  npcWalkers.set(spec.id,createNpcWalker(spec));
 }
}
function syncNpcWalkersForZone(){
 const zk=zoneKeyOf();
 if(zk!==npcWalkerZoneKey){
  initZoneNpcWalkers(zk,true);
  return;
 }
 if(zk==='prologue'&&storyFlags.fallResolved){
  stopNpcWalkLoop();npcWalkers.clear();return;
 }
 if((zk==='chapter'||zk==='stAggiePits')&&storyFlags.escapeComplete){
  stopNpcWalkLoop();npcWalkers.clear();return;
 }
 const specs=NPC_EXPLORE_ROUTES[zk]||[];
 const z=WORLD_ZONES?.[zk]||activeExplore();
 const activeIds=new Set(activeNpcsForZone(zk,z).map(n=>n.id));
 for(const id of [...npcWalkers.keys()]){
  const spec=specs.find(s=>s.id===id);
  if(vanishedNpcs.has(id)||!activeIds.has(id)||!spec||(typeof spec.activeWhen==='function'&&!spec.activeWhen())){
   npcWalkers.delete(id);
  }
 }
}
function updatePostNpcApproach(){
 if(mode!=='explore'||locked||scene||exploreMenuOpen||activeFolioState||reduced.matches)return;
 const zk=zoneKeyOf(),ex=activeExplore();
 if(!ex||zk==='familyNest'&&!storyFlags.tytoOpeningSeen)return;
 const now=Date.now();
 for(const n of activeNpcsForZone(zk,ex)){
  if(zk===npcWalkerZoneKey&&npcWalkers.has(n.id))continue;
  if(storyMotionActiveIds.has(n.id))continue;
  if(n.drawX!=null||n.drawY!=null||n.groundY!=null)continue;
  const nEl=nodes[n.id];
  if(!nEl)continue;
  const ck=zk+':'+n.id;
  const d=Math.abs(xp.x-n.x)+Math.abs(xp.y-n.y);
  if(d>2){
   if(postApproachCooldown.has(ck)){
    postApproachCooldown.set(ck,Math.min(postApproachCooldown.get(ck),now+350));
   }
   continue;
  }
  if(d===1&&(postApproachCooldown.get(ck)||0)<=now){
   postApproachCooldown.set(ck,now+6500);
   if(activeIdleRestorers.has(n.id))cancelIdleFor(n.id);
   const h=stepHeading(xp.x-n.x,xp.y-n.y,n.dir<0?'left':'right');
   actor(n.id,n.x,n.y,{dir:headingToDir(h,n.dir??-1),heading:h,variant:n.variant??0,pose:dirPoseFor(n.id,h,'idle'),elevY:exploreTileElevation(ex,n.x,n.y)});
   if(typeof triggerQuietActionNow==='function'){
    const actName=n.role==='worker'?'shift_weight':'glance_sound';
    triggerQuietActionNow(n.id,{action:actName,lookAt:'soren'},ex,n.x,n.y,zk,now);
   }
  }
 }
}
function npcCanStepTo(nx,ny,walker){
 const ex=activeExplore();
 if(!ex?.exploration||ny<0||nx<0||ny>=ex.exploration.length||nx>=ex.exploration[0].length)return false;
 if(!traversable(ex.exploration[ny]?.[nx]))return false;
 if(edgeBlocked(ex,walker.x,walker.y,nx,ny))return false;
 if(isRaisedStonePerch(ex,nx,ny))return false;
 const {ox,oy}=exploreOrigin();
 if(nx===xp.x&&ny===xp.y)return false;
 if(moveState.seg&&((moveState.seg.toWx-ox)===nx&&(moveState.seg.toWy-oy)===ny))return false;
 if(!isSoloExplore()){
  if(nx===gf.x&&ny===gf.y)return false;
  if(Math.round(moveState.comp.wx-ox)===nx&&Math.round(moveState.comp.wy-oy)===ny)return false;
 }
 if(propAt(nx,ny,npcWalkerZoneKey)||zoneObstacleAt(nx,ny,npcWalkerZoneKey))return false;
 for(const n of activeNpcsForZone(npcWalkerZoneKey,ex)){
  if(n.id===walker.id)continue;
  if(n.x===nx&&n.y===ny)return false;
 }
 for(const [oid,ow] of npcWalkers){
  if(oid===walker.id)continue;
  if(ow.x===nx&&ow.y===ny)return false;
  if(ow.seg&&ow.seg.toX===nx&&ow.seg.toY===ny)return false;
 }
 return true;
}
// ───────────────────────── S6b · Visible Encounter Patrol System ─────────────────────────
const encounterPatrols=new Map();
let encounterPatrolZoneKey='';
let encounterZoneEnteredAt=0;
let patrolLoopRafId=0,patrolLoopLastTs=0;
let patrolCalloutTimer=0;
let activeEncounterContext=null;

function resolvePatrolCastId(sprite){
 if(!sprite)return 'guard';
 if(sprite==='crow')return 'crow';
 if(sprite==='pure-one'||sprite==='pure_one'||sprite==='pure_one_soldier')return 'pure_one_soldier';
 if(sprite==='raider')return 'raider';
 if(sprite==='skua')return 'skua';
 if(cast?.[sprite])return sprite;
 return 'guard';
}
function evalEncounterCondition(cond,flags){
 if(typeof cond==='function')return Boolean(cond(flags||{}));
 if(typeof cond!=='string'||!cond.trim())return true;
 // Safe boolean flag expression evaluator supporting &&, ||, !, and flag names.
 const parts=cond.split('&&').map(s=>s.trim()).filter(Boolean);
 for(const p of parts){
  const neg=p.startsWith('!');
  const key=neg?p.slice(1).trim():p;
  const val=Boolean(flags?.[key]);
  if(neg?val:!val)return false;
 }
 return true;
}
function clearPatrolCallout(){
 if(patrolCalloutTimer){clearTimeout(patrolCalloutTimer);patrolCalloutTimer=0;}
 const el=document.getElementById('patrol-callout');
 if(el)el.remove();
}
function showPatrolCallout(entry,kind='ping'){
 if(!entry||!entry.line)return;
 clearPatrolCallout();
 const host=$('stage')?.parentElement||$('stage')||document.body;
 if(!host)return;
 const el=document.createElement('div');
 el.id='patrol-callout';
 el.className='patrol-callout'+(kind==='spotted'?' is-spotted':'');
 el.dataset.kind=kind;
 el.dataset.speaker=entry.speaker||'';
 const label=entry.speakerLabel||castOf(entry.speaker||'soren')?.name||'Scout';
 const sp=document.createElement('span');
 sp.className='patrol-callout-speaker';
 sp.textContent=label;
 const txt=document.createElement('span');
 txt.className='patrol-callout-text';
 setFormattedText(txt,entry.line);
 el.append(sp,txt);
 host.append(el);
 pushDialogueLog(label,entry.line);
 patrolCalloutTimer=setTimeout(()=>{el.remove?.();patrolCalloutTimer=0;},4200);
}
function triggerPatrolAlertEmote(nodeKey){
 const node=nodes[nodeKey];
 if(!node)return;
 for(const ch of [...Array.from(node.children||[])]){
  if(ch.classList?.contains?.('patrol-alert-emote'))ch.remove?.();
 }
 const el=document.createElement('div');
 el.className='npc-emote-bubble patrol-alert-emote'+(reduced.matches?' is-static-badge':'');
 el.textContent='!';
 node.append(el);
}
function stopPatrolLoop(){
 if(patrolLoopRafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(patrolLoopRafId);
 patrolLoopRafId=0;patrolLoopLastTs=0;
}
function activeEncounterSpecsForZone(zk,z){
 const list=z?.encounters||[];
 if(!list.length)return [];
 const cleared=new Set(Array.isArray(storyFlags.encountersCleared)?storyFlags.encountersCleared:[]);
 return list.filter(enc=>{
  if(!enc||!enc.id||!Array.isArray(enc.route)||!enc.route.length)return false;
  if(enc.once!==false&&(cleared.has(enc.id)||vanishedNpcs.has(enc.id)))return false;
  if(!evalEncounterCondition(enc.availableWhen,storyFlags))return false;
  return true;
 });
}
function getActiveZonePatrols(zk=zoneKeyOf()){
 if(zk!==encounterPatrolZoneKey)return [];
 return [...encounterPatrols.values()];
}
function initZoneEncounterPatrols(zk=zoneKeyOf(),reset=true){
 if(reset){
  stopPatrolLoop();
  clearPatrolCallout();
  encounterPatrols.clear();
  encounterPatrolZoneKey=zk||'';
  encounterZoneEnteredAt=Date.now();
 }
 const z=WORLD_ZONES?.[zk]||activeExplore();
 const specs=activeEncounterSpecsForZone(zk,z);
 if(!specs.length)return;
 for(const enc of specs){
  if(!reset&&encounterPatrols.has(enc.id))continue;
  const wps=enc.route.map(([rx,ry])=>({x:rx,y:ry,pauseMs:650}));
  const first=wps[0],second=wps[1]||first;
  const initHeading=stepHeading(second.x-first.x,second.y-first.y,'left');
  const castId=resolvePatrolCastId(enc.sprite);
  const walker=createNpcWalker({
   id:castId,
   waypoints:wps,
   initialHeading:initHeading,
   initialPauseMs:350,
   approachReaction:'none',
   approachRadius:0
  });
  encounterPatrols.set(enc.id,{
   id:enc.id,
   spec:enc,
   castId,
   nodeKey:'patrol-'+enc.id,
   walker,
   alerted:false,
   spottedAt:0,
   pinged:false,
   pingedThisVisit:false,
   pingCount:0,
   engaging:false
  });
 }
}
function renderSinglePatrol(p,z,chOpt=null){
 const w=p.walker;
 const isMoving=Boolean(w.seg);
 const pose=isMoving
  ?computeOwlStrideFrame(p.castId,w.heading,w.stridePhase,dirPoseFor,w.seg?.progress??null)
  :{pose:dirPoseFor(p.castId,w.heading,'idle'),liftY:0,crouchSx:1,crouchSy:1,stepTilt:0};
 const el=actor(p.castId,w.x,w.y,{
  nodeKey:p.nodeKey,
  chunk:chOpt,
  dir:headingToDir(w.heading,-1),
  heading:w.heading,
  pose:pose.pose,
  liftY:pose.liftY||0,
  crouchSx:pose.crouchSx??1,
  crouchSy:pose.crouchSy??1,
  stepTilt:pose.stepTilt||0,
  drawX:Number.isFinite(w.renderX)?w.renderX:w.x,
  drawY:Number.isFinite(w.renderY)?w.renderY:w.y,
  groundY:Number.isFinite(w.renderY)?w.renderY:w.y,
  elevY:exploreTileElevation(z,w.x,w.y)
 });
 if(el){
  el.classList?.add?.('is-encounter-patrol','is-raf-motion');
  el.dataset.patrolId=p.id;
 }
 return el;
}
function renderZoneEncounterPatrols(zk,z,chOpt=null){
 if(zk!==encounterPatrolZoneKey)return;
 for(const p of encounterPatrols.values()){
  renderSinglePatrol(p,z,chOpt);
  if(p.alerted&&!hasChildWithClass(nodes[p.nodeKey],'patrol-alert-emote')){
   triggerPatrolAlertEmote(p.nodeKey);
  }
 }
}
function isPatrolUiBlocked(){
 return mode!=='explore'||locked||Boolean(scene)||exploreMenuOpen||Boolean(activeFolioState)||Boolean($('guide')?.open||$('party-modal')?.open||$('tyto-intro')?.open||$('folio-modal')?.open||$('campfire-modal')?.open||$('bestiary-modal')?.open||$('forge-modal')?.open||$('trials-modal')?.open||$('promotion-modal')?.open);
}
function isPatrolInEntryGrace(now=Date.now()){
 return (now-encounterZoneEnteredAt)<1500;
}
function patrolCanStepTo(nx,ny,walker,patrolId){
 const ex=activeExplore(),zk=zoneKeyOf();
 if(!ex?.exploration||ny<0||nx<0||ny>=ex.exploration.length||nx>=ex.exploration[0].length)return false;
 if(!traversable(ex.exploration[ny]?.[nx]))return false;
 if(edgeBlocked(ex,walker.x,walker.y,nx,ny))return false;
 if(isRaisedStonePerch(ex,nx,ny))return false;
 // Patrols never block zone exits or story NPC tiles or props/obstacles
 if(ex.exits?.[nx+','+ny])return false;
 if(propAt(nx,ny,zk)||zoneObstacleAt(nx,ny,zk))return false;
 if(nx===xp.x&&ny===xp.y)return false;
 for(const n of activeNpcsForZone(zk,ex)){
  if(n.x===nx&&n.y===ny)return false;
 }
 for(const [oid,op] of encounterPatrols){
  if(oid===patrolId)continue;
  if(op.walker.x===nx&&op.walker.y===ny)return false;
  if(op.walker.seg&&op.walker.seg.toX===nx&&op.walker.seg.toY===ny)return false;
 }
 return true;
}
function engageEncounterPatrol(p,kind){
 if(!p||p.engaging)return;
 p.engaging=true;
 stopPatrolLoop();
 clearPatrolCallout();
 if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});
 const ex=activeExplore();
 const zk=zoneKeyOf();
 activeEncounterContext={
  enc:p.spec,
  encId:p.id,
  zoneKey:zk,
  contact:kind||'meet',
  returnStart:Array.isArray(ex?.start)?[ex.start[0],ex.start[1]]:[xp.x,xp.y]
 };
 startArcBattle(p.spec.battleId,null,false,{
  encounterContact:kind||'meet',
  encounterSpec:p.spec,
  encounterZoneKey:zk,
  encounterReturnStart:activeEncounterContext.returnStart
 });
}
function hasGylfieInActiveParty(){
 if(isSoloExplore())return false;
 if(Array.isArray(carriedHeroes)&&carriedHeroes.length){
  return carriedHeroes.some(u=>u.id==='gylfie');
 }
 return true;
}
function checkEncounterPatrolInteraction(now=Date.now()){
 if(isPatrolUiBlocked()||isPatrolInEntryGrace(now))return false;
 const zk=zoneKeyOf();
 if(zk!==encounterPatrolZoneKey||!encounterPatrols.size)return false;
 const ex=activeExplore();
 if(!ex?.exploration)return false;
 for(const p of encounterPatrols.values()){
  if(p.engaging)continue;
  const w=p.walker;
  const d=Math.abs(xp.x-w.x)+Math.abs(xp.y-w.y);
  if(d<=1){
   const kind=contactKind(w,xp,{alerted:p.alerted,pinged:p.pinged});
   engageEncounterPatrol(p,kind||'meet');
   return true;
  }
  if(!p.alerted&&!p.pingedThisVisit&&hasGylfieInActiveParty()&&d<=4&&p.spec.ping){
   p.pinged=true;
   p.pingedThisVisit=true;
   p.pingCount=(p.pingCount||0)+1;
   showPatrolCallout(p.spec.ping,'ping');
  }
  if(!p.alerted&&patrolSees(w,xp,ex.exploration,p.spec.sight??3)){
   p.alerted=true;
   p.spottedAt=now;
   w.seg=null;
   w.renderX=w.x;
   w.renderY=w.y;
   w.heading=stepHeading(xp.x-w.x,xp.y-w.y,w.heading);
   renderSinglePatrol(p,ex,activeStrip?activeChunk:null);
   triggerPatrolAlertEmote(p.nodeKey);
   if(p.spec.spottedBark)showPatrolCallout(p.spec.spottedBark,'spotted');
  }
 }
 return false;
}
function ensurePatrolLoop(){
 if(patrolLoopRafId)return;
 if(!hasBrowserMotionLoop())return;
 if(isPatrolUiBlocked())return;
 const zk=zoneKeyOf();
 if(zk!==encounterPatrolZoneKey)initZoneEncounterPatrols(zk,true);
 if(!encounterPatrols.size)return;
 patrolLoopLastTs=0;
 patrolLoopRafId=requestAnimationFrame(tickEncounterPatrols);
}
function tickEncounterPatrols(ts){
 patrolLoopRafId=0;
 if(!hasBrowserMotionLoop()||isPatrolUiBlocked()){
  stopPatrolLoop();
  return;
 }
 const zk=zoneKeyOf();
 if(zk!==encounterPatrolZoneKey||!encounterPatrols.size){
  stopPatrolLoop();
  return;
 }
 const rawDt=patrolLoopLastTs?Math.max(0,(ts-patrolLoopLastTs)/1000):(1/60);
 patrolLoopLastTs=ts;
 const dt=Math.min(rawDt,MOTION_CONFIG.maxDtSec);
 const now=Date.now();
 if(!isPatrolInEntryGrace(now)){
  const ex=activeExplore();
  const chOpt=activeStrip?activeChunk:null;
  if(checkEncounterPatrolInteraction(now))return;
  for(const p of encounterPatrols.values()){
   if(p.engaging)continue;
   const w=p.walker;
   if(p.alerted){
    if(now-p.spottedAt>=500){
     const res=stepPatrolChase(w,xp,dt,(nx,ny,wk)=>patrolCanStepTo(nx,ny,wk,p.id),1.5,MOTION_CONFIG);
     renderSinglePatrol(p,ex,chOpt);
     if(res.event==='contact'||(Math.abs(xp.x-w.x)+Math.abs(xp.y-w.y)<=1)){
      engageEncounterPatrol(p,'spotted');
      return;
     }
    }
   }else{
    tickNpcWalker(w,dt,(nx,ny,wk)=>patrolCanStepTo(nx,ny,wk,p.id),MOTION_CONFIG);
    renderSinglePatrol(p,ex,chOpt);
    if(Math.abs(xp.x-w.x)+Math.abs(xp.y-w.y)<=1){
     const kind=contactKind(w,xp,{alerted:false,pinged:p.pinged});
     engageEncounterPatrol(p,kind||'meet');
     return;
    }
   }
  }
 }
 if(!isPatrolUiBlocked()&&encounterPatrols.size){
  patrolLoopRafId=requestAnimationFrame(tickEncounterPatrols);
 }
}
function findEncounterSpecByBattleId(battleId){
 for(const [zk,z] of Object.entries(WORLD_ZONES||{})){
  for(const enc of (z?.encounters||[])){
   if(enc.battleId===battleId)return {enc,zoneKey:zk,zone:z};
  }
 }
 return null;
}
function filterEncounterLines(lines,st,zoneKey){
 if(!Array.isArray(lines)||!lines.length)return [];
 const partyHeroIds=new Set((st?.units||[]).filter(u=>u.side==='hero'&&!u.rescueGuest).map(u=>u.id));
 const playableRoster=new Set(['soren','gylfie','digger','twilight','otulissa','primrose','eglantine']);
 const zNpcs=new Set(activeNpcsForZone(zoneKey,WORLD_ZONES?.[zoneKey]).map(n=>n.id));
 return lines.filter(l=>{
  if(!l||!l.line)return false;
  const sp=l.speaker;
  if(playableRoster.has(sp))return partyHeroIds.has(sp);
  if(sp==='bubo')return zNpcs.has('bubo')||zoneKey==='treeRoots'||Boolean(storyFlags.greatTreeReached);
  return true;
 });
}
globalThis.__getEncounterPatrolState=()=>{
 const out={};
 for(const [id,p] of encounterPatrols){
  out[id]={
   id,x:p.walker.x,y:p.walker.y,renderX:p.walker.renderX,renderY:p.walker.renderY,
   heading:p.walker.heading,alerted:p.alerted,spottedAt:p.spottedAt,
   pinged:p.pinged,pingedThisVisit:p.pingedThisVisit,pingCount:p.pingCount,
   stepsCompleted:p.walker.stepsCompleted,
   hasAlertBadge:hasChildWithClass(nodes[p.nodeKey],'patrol-alert-emote')
  };
 }
 return {zoneKey:encounterPatrolZoneKey,inGrace:isPatrolInEntryGrace(),uiBlocked:isPatrolUiBlocked(),patrols:out};
};

function ensureNpcWalkLoop(){
 if(typeof ensurePatrolLoop==='function')ensurePatrolLoop();
 if(npcLoopRafId)return;
 if(!hasBrowserMotionLoop()||exploreMoveMode!=='new'||reduced.matches)return;
 if(mode!=='explore'||locked||scene||exploreMenuOpen||activeFolioState)return;
 if($('guide')?.open||$('party-modal')?.open||$('tyto-intro')?.open||$('folio-modal')?.open)return;
 syncNpcWalkersForZone();
 if(!npcWalkers.size)return;
 npcLoopLastTs=0;
 npcLoopRafId=requestAnimationFrame(tickNpcWalkers);
}
function tickNpcWalkers(ts){
 npcLoopRafId=0;
 if(!hasBrowserMotionLoop()||exploreMoveMode!=='new'||reduced.matches||mode!=='explore'||locked||scene||exploreMenuOpen||activeFolioState||$('guide')?.open||$('party-modal')?.open||$('tyto-intro')?.open||$('folio-modal')?.open){
  stopNpcWalkLoop();
  return;
 }
 syncNpcWalkersForZone();
 if(!npcWalkers.size){stopNpcWalkLoop();return;}
 const rawDt=npcLoopLastTs?Math.max(0,(ts-npcLoopLastTs)/1000):(1/60);
 npcLoopLastTs=ts;
 const dt=Math.min(rawDt,MOTION_CONFIG.maxDtSec);
 const ex=activeExplore(),zk=zoneKeyOf(),now=Date.now();
 let anyCommitted=false;
 for(const [id,w] of npcWalkers){
  if(w.pausedForTalk||storyMotionActiveIds.has(id)||isNpcStoryMoveActive(w))continue;
  const wasTileX=w.x,wasTileY=w.y;
  const appr=updateNpcApproachReaction(w,xp.x,xp.y,dt);
  const nEl=nodes[id];
  if(!nEl)continue;
  if(appr?.event==='approach-react'){
   if(activeIdleRestorers.has(id))cancelIdleFor(id);
   nEl.classList?.add?.('is-raf-motion');
   actor(id,w.x,w.y,{
    dir:headingToDir(w.heading,nEl.dataset.dir?+nEl.dataset.dir:-1),
    heading:w.heading,
    pose:dirPoseFor(id,w.heading,'idle'),
    liftY:0,
    elevY:exploreTileElevation(ex,w.x,w.y),
    air:0,
    crouchSx:1,
    crouchSy:1,
    stepTilt:0,
    drawX:w.renderX,
    drawY:w.renderY,
    groundY:w.renderY
   });
   if(w.roleActionPending&&typeof triggerQuietActionNow==='function'){
    const actSpec=w.roleActionPending;w.roleActionPending=null;
    triggerQuietActionNow(id,actSpec,ex,w.x,w.y,zk,now);
   }
   checkNpcProximityInteractions(xp.x,xp.y);
  }
  const res=tickNpcWalker(w,dt,npcCanStepTo,MOTION_CONFIG);
  if(res.moving){
   if(activeIdleRestorers.has(id))cancelIdleFor(id);
   const stride=computeOwlStrideFrame(id,w.heading,w.stridePhase,dirPoseFor,w.seg?.progress??null);
   actor(id,w.x,w.y,{
    dir:headingToDir(w.heading,nEl.dataset.dir?+nEl.dataset.dir:-1),
    heading:w.heading,
    pose:stride.pose,
    liftY:stride.liftY||0,
    elevY:exploreTileElevation(ex,w.x,w.y),
    air:0,
    crouchSx:stride.crouchSx,
    crouchSy:stride.crouchSy,
    stepTilt:stride.stepTilt,
    drawX:w.renderX,
    drawY:w.renderY,
    groundY:w.renderY
   });
   nEl.classList?.add?.('is-raf-motion');
  }else if(res.event==='waypoint-pause'||res.event==='approach-stop'||res.event==='yield'){
   nEl.classList?.add?.('is-raf-motion');
   actor(id,w.x,w.y,{
    dir:headingToDir(w.heading,nEl.dataset.dir?+nEl.dataset.dir:-1),
    heading:w.heading,
    pose:dirPoseFor(id,w.heading,'idle'),
    liftY:0,
    elevY:exploreTileElevation(ex,w.x,w.y),
    air:0,
    crouchSx:1,
    crouchSy:1,
    stepTilt:0,
    drawX:w.renderX,
    drawY:w.renderY,
    groundY:w.renderY
   });
   if((res.event==='waypoint-pause'||res.event==='approach-stop')&&w.roleActionPending&&typeof triggerQuietActionNow==='function'){
    const actSpec=w.roleActionPending;w.roleActionPending=null;
    triggerQuietActionNow(id,actSpec,ex,w.x,w.y,zk,now);
   }
  }else if(res.event==='rest-glance'&&res.action&&typeof triggerQuietActionNow==='function'){
   triggerQuietActionNow(id,res.action,ex,w.x,w.y,zk,now);
  }
  if(w.x!==wasTileX||w.y!==wasTileY)anyCommitted=true;
 }
 if(anyCommitted)updateForegroundOcclusion();
 npcLoopRafId=requestAnimationFrame(tickNpcWalkers);
}
function syncMovePilotUI(){
 const zk=zoneKeyOf();
 const inReviewZones=mode==='explore'&&!scene;
 const showBar=Boolean(inReviewZones||(pilotModeActive&&mode==='explore'&&!scene&&zk!=='familyNest'));
 const closeOn=isCloseCamActive();
 const bar=$('move-ab-bar');
 if(bar){
  bar.hidden=!showBar;
  for(const el of bar.querySelectorAll('[data-pilot-only]'))el.hidden=!pilotModeActive;
  const oldBtn=$('move-mode-old'),newBtn=$('move-mode-new'),compBtn=$('move-companion-toggle');
  const wideBtn=$('cam-mode-wide'),closeBtn=$('cam-mode-close');
  const tytoBtn=$('move-scene-tyto'),boughBtn=$('move-scene-bough'),aggieBtn=$('move-scene-aggie');
  if(oldBtn){
   oldBtn.classList.toggle('is-old-active',exploreMoveMode==='old');
   oldBtn.setAttribute('aria-pressed',String(exploreMoveMode==='old'));
  }
  if(newBtn){
   newBtn.classList.toggle('is-active',exploreMoveMode==='new');
   newBtn.setAttribute('aria-pressed',String(exploreMoveMode==='new'));
  }
  if(wideBtn){
   wideBtn.classList.toggle('is-active',!closeOn);
   wideBtn.setAttribute('aria-pressed',String(!closeOn));
  }
  if(closeBtn){
   closeBtn.classList.toggle('is-close-active',closeOn);
   closeBtn.setAttribute('aria-pressed',String(closeOn));
  }
  if(compBtn){
   const boughSolo=zk==='tytoBough'&&!storyFlags.escapeComplete;
   const on=!isSoloExplore();
   compBtn.disabled=boughSolo;
   compBtn.classList.toggle('is-active',!boughSolo&&on);
   compBtn.setAttribute('aria-pressed',String(!boughSolo&&on));
   compBtn.textContent=boughSolo?'SOLO':(on?'GYLFIE ON':'+GYLFIE');
  }
  if(tytoBtn){
   const isTyto=zk==='prologue'||zk==='tytoWest';
   tytoBtn.classList.toggle('is-active',isTyto);
   tytoBtn.setAttribute('aria-pressed',String(isTyto));
  }
  if(boughBtn){
   const isBough=zk==='tytoBough';
   boughBtn.classList.toggle('is-active',isBough);
   boughBtn.setAttribute('aria-pressed',String(isBough));
  }
  if(aggieBtn){
   const isAggie=zk==='chapter';
   aggieBtn.classList.toggle('is-active',isAggie);
   aggieBtn.setAttribute('aria-pressed',String(isAggie));
  }
 }
 const bz=$('bezel-move-toggle');
 if(bz){
  bz.hidden=!showBar;
  bz.classList.toggle('is-new',exploreMoveMode==='new');
  bz.classList.toggle('is-old',exploreMoveMode==='old');
  bz.setAttribute('aria-pressed',String(exploreMoveMode==='new'));
  bz.textContent=exploreMoveMode==='new'?'Move: NEW':'Move: OLD';
 }
 const bzc=$('bezel-cam-toggle');
 if(bzc){
  bzc.hidden=!showBar;
  bzc.classList.toggle('is-close',closeOn);
  bzc.setAttribute('aria-pressed',String(closeOn));
  bzc.textContent=closeOn?'Cam: CLOSE':'Cam: WIDE';
 }
}
function finishContinuousSettled(){
 const pending=moveState.pendingArrive;
 const compPos=moveState.comp;
 const {ox,oy}=exploreOrigin();
 if(!isSoloExplore()&&moveState.trail.length){
  let gWx=Math.round(compPos.wx),gWy=Math.round(compPos.wy);
  if(compPos.idx<moveState.trail.length-1&&compPos.t>=0.5){
   const nv=moveState.trail[compPos.idx+1];gWx=nv.wx;gWy=nv.wy;
  }else if(moveState.trail[compPos.idx]){
   const cv=moveState.trail[compPos.idx];gWx=cv.wx;gWy=cv.wy;
  }
  const gl=worldToLocalCoord(gWx,gWy);
  if(gl.x===xp.x&&gl.y===xp.y&&moveState.trail.length>=2){
   const pv=moveState.trail[moveState.trail.length-2];
   gf={x:pv.wx-ox,y:pv.wy-oy};
   if(activeStrip&&activeChunk)gfWorld={x:pv.wx,y:pv.wy};
  }else{
   gf=gl;
   if(activeStrip&&activeChunk)gfWorld={x:gWx,y:gWy};
  }
 }
 if(typeof pending==='function'){
  stopContinuousExplore({clearInput:false,snap:true});
  clearExploreInput(moveInput);
  if($('board'))$('board').dataset.animating='1';
  Promise.resolve(pending()).catch(console.error).finally(()=>{
   if($('board')?.dataset)delete $('board').dataset.animating;
  });
  return;
 }
 stopContinuousExplore({clearInput:false,snap:true});
 const ex=activeExplore(),zk=zoneKeyOf(),posKey=xp.x+','+xp.y;
 const exitDef=suppressedExitPos===posKey?null:ex.exits?.[posKey];
 if(exitDef||continuousSeamAt(zk,xp.x,xp.y)||['E','W','^','v','s'].includes(ex.exploration[xp.y]?.[xp.x])){
  clearExploreInput(moveInput);
  void finalizeExploreStepArrival();
  return;
 }
 exploreUI();
 triggerAmbientLockout(4500);
 checkNpcProximityInteractions(xp.x,xp.y);
}
function exploreVisualAnchor(ex,lx,ly){
 const a=ex?.tileAnchors?.[lx+','+ly];
 return a?[a[0],a[1]]:[lx,ly];
}
function makeContinuousSeg(fromWx,fromWy,toWx,toWy,dir,overflowTiles=0){
 const ex=activeExplore(),{ox,oy}=exploreOrigin();
 const flx=fromWx-ox,fly=fromWy-oy,tlx=toWx-ox,tly=toWy-oy;
 const hop=ex?.hopEdges?.[flx+','+fly+'|'+tlx+','+tly]||ex?.hopEdges?.[tlx+','+tly+'|'+flx+','+fly]||null;
 const [fxA,fyA]=exploreVisualAnchor(ex,flx,fly);
 const [txA,tyA]=exploreVisualAnchor(ex,tlx,tly);
 const anchorDist=ex?.tileAnchors?Math.max(0.55,Math.hypot(txA-fxA,tyA-fyA)):1;
 const speedMul=(hop&&(hop.arcHeight||0)>=0.25)?0.85:1;
 const effDist=anchorDist/speedMul;
 return {fromWx,fromWy,toWx,toWy,dir,progress:Math.min(0.95,Math.max(0,overflowTiles)/effDist),dist:effDist,hop};
}
function renderContinuousFrame(sWx,sWy,sHeading,sMoving,dt,{drawLx=null,drawLy=null,groundY=null,hopSeg=null,gridX=null,gridY=null}={}){
 const {ox,oy}=exploreOrigin();
 const ex=activeExplore();
 const sDir=headingToDir(sHeading,nodes.soren?.dataset.dir?+nodes.soren.dataset.dir:1);
 const sStride=sMoving
  ?computeOwlStrideFrame('soren',sHeading,moveState.stridePhase,dirPoseFor)
  :{pose:dirPoseFor('soren',sHeading,'idle'),liftY:0,air:0,flight:false,crouchSy:1,crouchSx:1,stepTilt:0};
 const camLx=sWx-ox,camLy=sWy-oy;
 const sLx=drawLx??camLx,sLy=drawLy??camLy,sGy=groundY??sLy;
 const logX=gridX??Math.round(camLx),logY=gridY??Math.round(camLy);
 let sPose=sStride.pose,sAir=0,sCrouchSx=sStride.crouchSx,sCrouchSy=sStride.crouchSy,sTilt=sStride.stepTilt;
 if(hopSeg?.hop){
  const hp=hopSeg.progress,arcH=hopSeg.hop.arcHeight||0,isLedgeHop=arcH>=0.25;
  sAir=4*hp*(1-hp)*(isLedgeHop?0.48:0.22);
  if(isLedgeHop){
   const poses=castOf('soren').poses||{};
   sPose=hp<0.32?(poses.launch||'soren-launch.webp'):hp<0.80?sStride.pose:(poses.land||'soren-land.webp');
   if(hp>0.84){sCrouchSy=0.88;sCrouchSx=1.07;sTilt=0;}
  }
 }
 nodes.soren?.classList?.add?.('is-raf-motion');
 actor('soren',logX,logY,{
  active:true,flight:false,dir:sDir,heading:sHeading,
  pose:sPose,liftY:sStride.liftY||0,elevY:exploreTileElevation(ex,xp.x,xp.y),air:sAir,
  crouchSx:sCrouchSx,crouchSy:sCrouchSy,stepTilt:sTilt,
  drawX:sLx,drawY:sLy,groundY:sGy
 });
 if(sMoving){
  const now=Date.now();
  if(now-lastProximityCheckTs>=180){lastProximityCheckTs=now;checkNpcProximityInteractions(sLx,sLy);}
 }
 if(!isSoloExplore()&&nodes.gylfie){
  const comp=moveState.comp;
  const gHeading=comp.heading||sHeading;
  const gDir=headingToDir(gHeading,sDir);
  const gStride=comp.moving
   ?computeOwlStrideFrame('gylfie',gHeading,comp.stridePhase,dirPoseFor)
   :{pose:dirPoseFor('gylfie',gHeading,'idle'),liftY:0,air:0,flight:false,crouchSy:1,crouchSx:1,stepTilt:0};
  let gLx=comp.wx-ox,gLy=comp.wy-oy;
  if(ex?.tileAnchors&&moveState.trail.length>=2&&comp.idx<moveState.trail.length-1){
   const aPt=moveState.trail[comp.idx],bPt=moveState.trail[comp.idx+1];
   const [gAx,gAy]=exploreVisualAnchor(ex,aPt.wx-ox,aPt.wy-oy);
   const [gBx,gBy]=exploreVisualAnchor(ex,bPt.wx-ox,bPt.wy-oy);
   gLx=gAx+(gBx-gAx)*comp.t;gLy=gAy+(gBy-gAy)*comp.t;
  }else if(ex?.tileAnchors){
   [gLx,gLy]=exploreVisualAnchor(ex,gf.x,gf.y);
  }
  nodes.gylfie?.classList?.add?.('is-raf-motion');
  actor('gylfie',ex?.tileAnchors?gf.x:Math.round(gLx),ex?.tileAnchors?gf.y:Math.round(gLy),{
   active:false,flight:false,dir:gDir,heading:gHeading,
   pose:gStride.pose,liftY:gStride.liftY||0,elevY:exploreTileElevation(ex,gf.x,gf.y),air:0,
   crouchSx:gStride.crouchSx,crouchSy:gStride.crouchSy,stepTilt:gStride.stepTilt,
   drawX:gLx,drawY:gLy,groundY:ex?.tileAnchors?gf.y:gLy
  });
 }
 stepCameraLookAhead(exploreCamRig,{wx:sWx,wy:sWy,dir:sHeading,moving:sMoving,dt,closeActive:isCloseCamActive(),snap:false});
 const {cx:tx,cy:ty,cols,rows}=cameraTargetFor(camLx,camLy,{useLookAhead:true,gridX:xp.x,gridY:xp.y});
 const followRate=isCloseCamActive()?CAMERA_CONFIG.closeFollowRate:CAMERA_CONFIG.wideFollowRate;
 const nextCam=stepSmoothCamera(continuousCam.x,continuousCam.y,tx,ty,dt,followRate,reduced.matches);
 applyCameraXY(nextCam.x,nextCam.y,{snap:reduced.matches,rafCam:!reduced.matches});
 updateExitGuide(nextCam.x,nextCam.y,cols,rows);
 setCursor(xp.x,xp.y,true);
 return nextCam.settled;
}
function ensureContinuousLoop(){
 if(moveState.rafId)return;
 moveState.active=true;
 moveState.lastTs=0;
 if($('board'))$('board').dataset.animating='1';
 moveState.rafId=requestAnimationFrame(tickContinuousExplore);
}
function tickContinuousExplore(ts){
 moveState.rafId=0;
 if(!useContinuousExplore()||locked||scene||exploreMenuOpen||activeFolioState||$('guide')?.open||$('party-modal')?.open||$('tyto-intro')?.open||$('folio-modal')?.open){
  stopContinuousExplore({clearInput:true,snap:true});
  return;
 }
 const rawDt=moveState.lastTs?Math.max(0,(ts-moveState.lastTs)/1000):(1/60);
 moveState.lastTs=ts;
 const dt=Math.min(rawDt,MOTION_CONFIG.maxDtSec);
 const nowMs=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
 cancelIdleFor('soren');
 cancelIdleFor('gylfie');
 ensureContinuousTrail();
 const wasClickPath=moveState.clickPath.length>0||typeof moveState.pendingArrive==='function';
 if(reduced.matches){
  if(moveState.reducedCooldownMs>0)moveState.reducedCooldownMs-=dt*1000;
  let stepped=false;
  while(moveState.reducedCooldownMs<=0){
   let nextStep=null,dir=null;
   if(moveState.clickPath.length){
    const nxt=moveState.clickPath.shift();
    const {ox,oy}=exploreOrigin();
    const sWx=xp.x+ox,sWy=xp.y+oy;
    dir=stepHeading(nxt[0]-sWx,nxt[1]-sWy,actorHeading.get('soren')||'right');
    nextStep={toWx:nxt[0],toWy:nxt[1],dir};
   }else if(!wasClickPath){
    const {ox,oy}=exploreOrigin();
    const sWx=xp.x+ox,sWy=xp.y+oy;
    const nd=chooseNextMoveDir(moveInput,nowMs,d=>inspectPilotStep(sWx,sWy,d).ok,actorHeading.get('soren')||null);
    if(nd){
     const dv=DIR_VECTORS[nd];
     nextStep={toWx:sWx+dv[0],toWy:sWy+dv[1],dir:nd};
    }
   }
   if(!nextStep)break;
   const status=commitContinuousTile(nextStep.toWx,nextStep.toWy,{wasClickPath});
   actorHeading.set('soren',nextStep.dir);
   if(!isSoloExplore()){
    advanceCompanionTrail(moveState.comp,moveState.trail,1,nextStep.toWx,nextStep.toWy,MOTION_CONFIG);
   }
   stepped=true;
   if(status==='interrupt-kuneer-intro'){
    stopContinuousExplore({clearInput:true,snap:true});
    storyFlags.kuneerDiggerIntroSeen=true;
    currentZoneKey=null;inCamp=false;
    start(1,carriedHeroes,true);
    return;
   }
   if(status==='interrupt-scuffle'){
    stopContinuousExplore({clearInput:true,snap:true});
    void startTytoScuffleSequence();
    return;
   }
   if(status==='interrupt-finalize'){
    stopContinuousExplore({clearInput:true,snap:true});
    void finalizeExploreStepArrival();
    return;
   }
   moveState.reducedCooldownMs+=MOTION_CONFIG.reducedStepMs;
  }
  const {ox,oy}=exploreOrigin();
  const sWx=xp.x+ox,sWy=xp.y+oy;
  const sHead=actorHeading.get('soren')||'right';
  if(stepped){
   panCamera(xp.x,xp.y,true);
   actor('soren',xp.x,xp.y,{active:true,dir:headingToDir(sHead,1),heading:sHead,pose:dirPoseFor('soren',sHead,'idle'),elevY:exploreTileElevation(activeExplore(),xp.x,xp.y)});
   if(!isSoloExplore()&&nodes.gylfie)actor('gylfie',gf.x,gf.y,{dir:headingToDir(moveState.comp.heading||sHead,1),heading:moveState.comp.heading||sHead,pose:dirPoseFor('gylfie',moveState.comp.heading||sHead,'idle'),elevY:exploreTileElevation(activeExplore(),gf.x,gf.y)});
  }
  const stillGoing=moveState.clickPath.length>0||moveInput.held.length>0||Boolean(moveInput.pendingTapDir);
  if(stillGoing&&moveState.reducedCooldownMs>0){
   moveState.rafId=requestAnimationFrame(tickContinuousExplore);
  }else{
   finishContinuousSettled();
  }
  return;
 }
 if(!moveState.seg){
  const {ox,oy}=exploreOrigin();
  const sWx=xp.x+ox,sWy=xp.y+oy;
  if(moveState.clickPath.length){
   const nxt=moveState.clickPath.shift();
   const dir=stepHeading(nxt[0]-sWx,nxt[1]-sWy,actorHeading.get('soren')||'right');
   moveState.seg=makeContinuousSeg(sWx,sWy,nxt[0],nxt[1],dir);
  }else{
   const nd=chooseNextMoveDir(moveInput,nowMs,d=>inspectPilotStep(sWx,sWy,d).ok,actorHeading.get('soren')||null);
   if(nd){
    const dv=DIR_VECTORS[nd];
    moveState.seg=makeContinuousSeg(sWx,sWy,sWx+dv[0],sWy+dv[1],nd);
   }
  }
 }
 let interrupted=false;
 if(moveState.seg){
  moveState.seg.progress+=(dt*MOTION_CONFIG.sorenSpeed)/(moveState.seg.dist||1);
  moveState.stridePhase=(moveState.stridePhase+dt*MOTION_CONFIG.sorenStrideHz)%1;
  while(moveState.seg&&moveState.seg.progress>=1){
   const overflowTiles=(moveState.seg.progress-1)*(moveState.seg.dist||1);
   const finished=moveState.seg;
   const status=commitContinuousTile(finished.toWx,finished.toWy,{wasClickPath});
   if(finished.hop)sfx?.talonWood?.();
   if(status==='interrupt-kuneer-intro'){
    stopContinuousExplore({clearInput:true,snap:true});
    storyFlags.kuneerDiggerIntroSeen=true;
    currentZoneKey=null;inCamp=false;
    start(1,carriedHeroes,true);
    return;
   }
   if(status==='interrupt-scuffle'){
    stopContinuousExplore({clearInput:true,snap:true});
    void startTytoScuffleSequence();
    return;
   }
   if(status==='interrupt-finalize'){
    stopContinuousExplore({clearInput:true,snap:true});
    void finalizeExploreStepArrival();
    return;
   }
   let nextSeg=null;
   if(moveState.clickPath.length){
    const nxt=moveState.clickPath.shift();
    const nDir=stepHeading(nxt[0]-finished.toWx,nxt[1]-finished.toWy,finished.dir);
    nextSeg=makeContinuousSeg(finished.toWx,finished.toWy,nxt[0],nxt[1],nDir,overflowTiles);
   }else if(!moveState.pendingArrive){
    const nd=chooseNextMoveDir(moveInput,nowMs,d=>inspectPilotStep(finished.toWx,finished.toWy,d).ok,finished.dir);
    if(nd){
     const dv=DIR_VECTORS[nd];
     nextSeg=makeContinuousSeg(finished.toWx,finished.toWy,finished.toWx+dv[0],finished.toWy+dv[1],nd,overflowTiles);
    }else if(moveInput.held.length){
     const topDir=moveInput.held[moveInput.held.length-1];
     const chk=inspectPilotStep(finished.toWx,finished.toWy,topDir);
     if(chk.specialClimb){
      stopContinuousExplore({clearInput:true,snap:true});
      void stepExplore(chk.specialClimb.x,chk.specialClimb.y,{fromKeyboard:true});
      return;
     }
     if(!chk.ok&&!chk.oob)faceBlockedExploreDir(topDir,chk);
    }
   }
   moveState.seg=nextSeg;
   if(!nextSeg){interrupted=false;break;}
  }
 }
 if(interrupted)return;
 const {ox,oy}=exploreOrigin();
 const curEx=activeExplore();
 let sRenderWx,sRenderWy,drawLx=null,drawLy=null,groundY=null;
 if(curEx?.tileAnchors){
  if(moveState.seg){
   const seg=moveState.seg,p=seg.progress;
   const [fxA,fyA]=exploreVisualAnchor(curEx,seg.fromWx-ox,seg.fromWy-oy);
   const [txA,tyA]=exploreVisualAnchor(curEx,seg.toWx-ox,seg.toWy-oy);
   const baseX=fxA+(txA-fxA)*p,baseY=fyA+(tyA-fyA)*p;
   const arcOffset=4*p*(1-p)*(seg.hop?.arcHeight||0);
   sRenderWx=baseX+ox;
   sRenderWy=baseY+oy;
   drawLx=baseX;
   drawLy=baseY-arcOffset;
   const fyL=seg.fromWy-oy,tyL=seg.toWy-oy;
   groundY=fyL+(tyL-fyL)*p;
   if(currentZoneKey==='familyNest'&&((fyL<=2&&tyL>=3)||(fyL>=3&&tyL<=2))){
    groundY=Math.max(groundY,3.0);
   }
  }else{
   const [ax,ay]=exploreVisualAnchor(curEx,xp.x,xp.y);
   sRenderWx=ax+ox;sRenderWy=ay+oy;
   drawLx=ax;drawLy=ay;groundY=xp.y;
  }
 }else{
  sRenderWx=moveState.seg?(moveState.seg.fromWx+(moveState.seg.toWx-moveState.seg.fromWx)*moveState.seg.progress):(xp.x+ox);
  sRenderWy=moveState.seg?(moveState.seg.fromWy+(moveState.seg.toWy-moveState.seg.fromWy)*moveState.seg.progress):(xp.y+oy);
 }
 const sHead=moveState.seg?moveState.seg.dir:(actorHeading.get('soren')||'right');
 const sMoving=Boolean(moveState.seg);
 if(!isSoloExplore()&&nodes.gylfie){
  advanceCompanionTrail(moveState.comp,moveState.trail,dt,sRenderWx,sRenderWy,MOTION_CONFIG);
 }else{
  moveState.comp.moving=false;
 }
 const camSettled=renderContinuousFrame(sRenderWx,sRenderWy,sHead,sMoving,dt,{drawLx,drawLy,groundY,hopSeg:moveState.seg,gridX:xp.x,gridY:xp.y});
 const needMore=Boolean(moveState.seg)||moveState.clickPath.length>0||(!isSoloExplore()&&moveState.comp.moving)||!camSettled;
 if(needMore){
  moveState.rafId=requestAnimationFrame(tickContinuousExplore);
 }else{
  finishContinuousSettled();
 }
}
function handleContinuousExploreKeyDown(key,isRepeat=false){
 if(!useContinuousExplore()||typeof requestAnimationFrame!=='function')return false;
 if(isRepeat)return true;
 const dir=keyToExploreDir(key);if(!dir)return false;
 const nowMs=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
 cancelIdleFor('soren');
 cancelIdleFor('gylfie');
 if(pendingTalkNpcWalker){
  resumeNpcWalker(pendingTalkNpcWalker,800);
  pendingTalkNpcWalker=null;
  ensureNpcWalkLoop();
 }
 if(moveState.clickPath.length||moveState.pendingArrive){
  moveState.clickPath.length=0;
  moveState.pendingArrive=null;
  moveState.pendingInteract=false;
 }
 pressExploreDir(moveInput,dir,nowMs);
 if(moveState.seg){
  const rev=tryReverseSegment(moveState.seg,dir);
  if(rev){
   moveState.seg={...rev,dist:moveState.seg.dist,hop:moveState.seg.hop};
   moveInput.pendingTapDir=null;
   if(moveInput.bufferedDir===dir){moveInput.bufferedDir=null;moveInput.bufferedAt=0;}
   ensureContinuousLoop();
   return true;
  }
  ensureContinuousLoop();
  return true;
 }
 const {ox,oy}=exploreOrigin();
 const sWx=xp.x+ox,sWy=xp.y+oy;
 const check=inspectPilotStep(sWx,sWy,dir);
 if(!check.ok){
  if(check.specialClimb){
   clearExploreInput(moveInput);
   void stepExplore(check.specialClimb.x,check.specialClimb.y,{fromKeyboard:true});
   return true;
  }
  if((check.npc||check.prop)&&!moveState.wallInteractLocked){
   moveState.wallInteractLocked=true;
   clearExploreInput(moveInput);
   actor('soren',xp.x,xp.y,{active:true,dir:headingToDir(dir,1),heading:dir,elevY:exploreTileElevation(activeExplore(),xp.x,xp.y)});
   if(check.npc)void talkToNpc(check.npc);
   else void searchProp(check.prop);
   return true;
  }
  faceBlockedExploreDir(dir,check);
  clearExploreInput(moveInput);
  return true;
 }
 moveState.reducedCooldownMs=0;
 ensureContinuousLoop();
 if(reduced.matches)tickContinuousExplore(nowMs);
 return true;
}
function handleContinuousExploreKeyUp(key){
 const dir=keyToExploreDir(key);
 if(!dir)return;
 releaseExploreDir(moveInput,dir);
 moveState.wallInteractLocked=false;
 if(!moveInput.held.length)moveState.wallHintKey='';
}
function startContinuousClickPath(worldPath,pendingArrive=null,talkTargetWalker=null,isInteract=false){
 cancelIdleFor('soren');
 cancelIdleFor('gylfie');
 if(pendingTalkNpcWalker&&pendingTalkNpcWalker!==talkTargetWalker){
  resumeNpcWalker(pendingTalkNpcWalker,800);
 }
 pendingTalkNpcWalker=talkTargetWalker||null;
 ensureContinuousTrail();
 const cleaned=[];
 for(const pt of worldPath||[]){
  if(Array.isArray(pt)&&pt.length>=2)cleaned.push([pt[0],pt[1]]);
 }
 moveState.pendingArrive=pendingArrive;
 moveState.pendingInteract=Boolean(isInteract);
 moveState.clickPath=cleaned;
 moveState.wallHintKey='';
 moveState.wallInteractLocked=false;
 if(!moveState.seg&&!cleaned.length){
  if(typeof pendingArrive==='function'){
   const fn=pendingArrive;moveState.pendingArrive=null;
   if($('board'))$('board').dataset.animating='1';
   Promise.resolve(fn()).catch(console.error).finally(()=>{
    if($('board')?.dataset)delete $('board').dataset.animating;
   });
  }else{
   exploreUI();
  }
  return;
 }
 moveState.reducedCooldownMs=0;
 ensureContinuousLoop();
}
function startClearingPilot({moveMode='new',withGylfie=false,camMode=exploreCamMode}={}){
 stopContinuousExplore({clearInput:true,snap:false});
 pilotModeActive=true;
 exploreMoveMode=moveMode==='old'?'old':'new';
 exploreCamMode=camMode==='close'?'close':'wide';
 pilotCompanionOverride=Boolean(withGylfie);
 storyFlags=defaultStoryFlags();
 storyFlags.tytoOpeningSeen=true;
 storyFlags.firstMeatStarted=true;
 talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();
 bonusHerbs=0;bonusAtt=0;carriedHeroes=null;
 moveState.trail.length=0;moveState.stridePhase=0;moveState.comp.stridePhase=0;
 enterExploreZone(WORLD_ZONES.prologue,{x:2,y:4,dir:1,zoneKey:'prologue'});
 suppressedExitPos=null;
 syncMovePilotUI();
}
function startOwlReviewScene({scene:sceneKind='tyto',moveMode='new',withGylfie=true,camMode=exploreCamMode}={}){
 stopContinuousExplore({clearInput:true,snap:false});
 stopNpcWalkLoop();
 pilotModeActive=true;
 exploreMoveMode=moveMode==='old'?'old':'new';
 exploreCamMode=camMode==='close'?'close':'wide';
 pilotCompanionOverride=Boolean(withGylfie);
 storyFlags=defaultStoryFlags();
 storyFlags.tytoOpeningSeen=true;
 storyFlags.firstMeatStarted=true;
 talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();
 bonusHerbs=0;bonusAtt=0;
 moveState.trail.length=0;moveState.stridePhase=0;moveState.comp.stridePhase=0;
 if(sceneKind==='aggie'){
  storyFlags.fallResolved=true;
  storyFlags.aggieIntakeSeen=true;
  carriedHeroes=[
   {id:'soren',name:'Soren',cls:'BARN OWL',lv:1,hp:15,maxHp:15,mp:0,maxMp:0,att:9,def:4,agi:6,mov:5,items:['herb']},
   {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:1,hp:11,maxHp:11,mp:9,maxMp:9,att:6,def:3,agi:9,mov:6,items:['herb'],spells:['echo']}
  ];
  enterExploreZone(chapter,{x:4,y:5,dir:1,zoneKey:'chapter'});
 }else if(sceneKind==='tree'){
  carriedHeroes=null;
  enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
 }else if(sceneKind==='oasis'){
  carriedHeroes=null;
  enterExploreZone(WORLD_ZONES.campBetweenChapters,{x:2,y:4,dir:1,zoneKey:'campBetweenChapters'});
 }else if(sceneKind==='bough'){
  carriedHeroes=null;
  enterExploreZone(WORLD_ZONES.tytoBough,{x:3,y:2,dir:1,zoneKey:'tytoBough'});
 }else{
  carriedHeroes=null;
  enterExploreZone(WORLD_ZONES.prologue,{x:2,y:4,dir:1,zoneKey:'prologue'});
 }
 suppressedExitPos=null;
 syncNpcWalkersForZone();
 ensureNpcWalkLoop();
 syncMovePilotUI();
}
function setExploreMoveMode(nextMode){
 const clean=nextMode==='old'?'old':'new';
 stopContinuousExplore({clearInput:true,snap:true});
 if(clean!=='new')stopNpcWalkLoop();
 exploreMoveMode=clean;
 syncMovePilotUI();
 if(mode==='explore')exploreUI();
}
function setExploreCamMode(nextMode){
 const clean=nextMode==='close'?'close':'wide';
 exploreCamMode=clean;
 writeSavedCamPref(clean);
 applyTheme();
 resetExploreCameraRig();
 if(mode==='explore'&&activeExplore()){
  if(activeStrip&&activeChunk)updateChunkReveal(xp.x+activeChunk.ox,xp.y+activeChunk.oy);
  panCamera(xp.x,xp.y,true);
 }
 syncMovePilotUI();
}
function setPilotCompanion(on){
 stopContinuousExplore({clearInput:true,snap:true});
 pilotCompanionOverride=Boolean(on);
 moveState.trail.length=0;
 if(mode==='explore'&&activeExplore()){
  const ex=activeExplore();
  if(!isSoloExplore()){
   gf=safePartyLanding(ex,xp.x,xp.y,actorHeading.get('soren')==='left'?-1:1);
   if(activeStrip&&activeChunk)gfWorld={x:gf.x+activeChunk.ox,y:gf.y+activeChunk.oy};
  }else{
   nodes.gylfie?.remove?.();delete nodes.gylfie;
   gf={...xp};gfWorld=null;
  }
  exploreUI();
 }
 syncMovePilotUI();
}
function resetClearingPilotStart(){
 const zk=zoneKeyOf();
 if(zk==='chapter'&&pilotModeActive){
  startOwlReviewScene({scene:'aggie',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});
 }else if(zk==='tytoBough'){
  startOwlReviewScene({scene:'bough',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});
 }else{
  startClearingPilot({moveMode:exploreMoveMode,withGylfie:!isSoloExplore(),camMode:exploreCamMode});
 }
}
async function finalizeExploreStepArrival(stair=null){
 const ex=activeExplore();
 if(await checkMoonLanding(gf))return;
 const posKey=xp.x+','+xp.y;
 const zk=zoneKeyOf();
 if(zk==='tytoFloor'&&!storyFlags.aggieIntakeSeen){
  const [hx,hy]=ex.rootHollow||[10,3];
  if((xp.x===hx&&xp.y===hy+1)||(xp.x===hx+1&&(xp.y===hy||xp.y===hy+1))){
   await triggerTytoFloorCapture();
   return;
  }
 }
 if(suppressedExitPos===posKey){
  // Player just arrived here; don't immediately bounce back until they take a step
 }else{
  suppressedExitPos=null;
  const exitDef=ex.exits?.[posKey];
  if(exitDef){
   // Gate 1: Tyto <-> Great Tree thermal shortcut requires both flightUnlocked and greatTreeReached
   if(zk==='tytoHigh'&&exitDef.target==='treeCanopy'&&(!storyFlags.flightUnlocked||!storyFlags.greatTreeReached)){
    await showMidExplore([
     {speaker:'soren',line:storyFlags.flightUnlocked?'High thermal winds blow out toward open water. We don’t know the landing on the far side yet.':'Too wide for a hop. I’ll look from up close when I can fly.'}
    ]);
    exploreUI();return;
   }
   // Gate 2: Pre-escape St. Aggie west crevasse is locked until canyon escape is completed
   if((zk==='chapter'||ex===chapter)&&exitDef.target==='prologue'){
    if(!storyFlags.escapeComplete){
     await showMidExplore([
      {speaker:'gylfie',line:'That outer crevasse drops sheer into the dark. We have to fly the canyon mouth first.'}
     ]);
     exploreUI();return;
    }
    if(storyFlags.kuneerAmbushResolved&&!storyFlags.tytoEmptyHollowSeen){
     let followCrevasse=true;
     await showMidExplore([
      {speaker:'system',line:'The lower crevasse leads to Tyto.',choices:[
       {label:'Follow it',onChoose:()=>{followCrevasse=true;},lines:[]},
       {label:'Stay here',onChoose:()=>{followCrevasse=false;},lines:[]}
      ]}
     ]);
     if(!followCrevasse){exploreUI();return;}
    }
   }
   // Gate 3: St. Aggie eastern cleft (12,2/3/4) launches Canyon Battle if !escapeComplete
   if((zk==='chapter'||ex===chapter)&&exitDef.target==='campBetweenChapters'&&!storyFlags.escapeComplete){
    await handleStAggieEscapeGate();return;
   }
   // The high crossing is a return shortcut, not a way to skip the first arrival.
   if(zk==='kuneerDunes'&&exitDef.target==='treeRoots'&&!storyFlags.greatTreeReached){
    await showMidExplore([{speaker:'gylfie',line:'We can take this crossing once we know where to land. Let’s find the shore route through Kuneer first.'}]);
    exploreUI();return;
   }
   // Gate 4: Kuneer Burrows eastern exit launches the ambush, then the first Great Tree crossing.
   if((zk==='chapter2'||ex===chapters[1])&&exitDef.target==='chapter3'&&!storyFlags.greatTreeOpeningSeen){
    if(!storyFlags.kuneerAmbushResolved){
     showScene(chapters[1].scenes.gate,()=>startBattle(null,1));
     return;
    }
    let goHoolemere=true;
    let battleCrossing=false;
    await showMidExplore([
     {speaker:'twilight',line:'I’ve been told the Great Tree is visible from a very long way off.'},
     {speaker:'digger',line:'Have you been told which way?'},
     {speaker:'twilight',line:'I was getting to that.'},
     {speaker:'gylfie',line:'Hoolemere lies beyond this pass. But look at the heavy sea-fog swirling across the water—outriders are circling the mist thermal!'},
     {speaker:'soren',line:'Do you want to wait for a better night, or fight our way across the mist?'},
     {speaker:'gylfie',line:'We have four strong pairs of wings now.',choices:[
      {label:'Continue toward Hoolemere',onChoose:()=>{goHoolemere=true;battleCrossing=false;},lines:[]},
      {label:'Fly into the Mist Crossing (Tactical Skirmish)',onChoose:()=>{goHoolemere=true;battleCrossing=true;},lines:[
       {speaker:'twilight',line:'Splendid! Let them test the Band across the open sea!'}
      ]},
      {label:'Stay and explore',onChoose:()=>{goHoolemere=false;battleCrossing=false;},lines:[]}
     ]}
    ]);
    if(!goHoolemere){xp={x:13,y:4};actor('soren',xp.x,xp.y,{active:true,dir:-1});exploreUI();return;}
    await playKuneerCrossingVideoOnce();
    if(battleCrossing){
     storyFlags._hoolemereCrossingMode=true;
     startArcBattle('hoolemereMistPatrol');
     return;
    }
    await arriveAtGreatTree(carriedHeroes);
    return;
   }
   // Act II Great Tree departure guard: when Book is discovered, western arch or Flight Deck can fly to St. Aggie Approach.
   if(((zk==='chapter3'&&exitDef.target==='chapter2')||(zk==='treeCanopy'&&exitDef.target==='tytoHigh'))&&storyFlags.act2Started&&storyFlags.act2BookDiscovered&&!storyFlags.act2EzylrybRescued){
    let flyAggie=false;
    const altLbl=zk==='treeCanopy'?'Take the High Thermal to Tyto Forest Canopy':'Visit Kuneer Burrows instead';
    await showMidExplore([{speaker:'gylfie',line:(zk==='treeCanopy'?'This high thermal catches west across the Sea of Hoolemere straight toward St. Aegolius Approach for Ezylryb—or north toward Tyto. Where are we bound?':'Western thermal leads back toward Kuneer—or straight across Hoolemere to St. Aegolius Approach for Ezylryb. Where are we bound?'),choices:[
     {label:'Fly West to St. Aegolius Approach (Save Ezylryb)',onChoose:()=>{flyAggie=true;},lines:[]},
     {label:altLbl,onChoose:()=>{flyAggie=false;},lines:[]}
    ]}]);
    if(flyAggie){
     sfx.confirm();
     enterExploreZone(WORLD_ZONES.stAggieApproach,{x:2,y:4,dir:1,zoneKey:'stAggieApproach'});
     if(!storyFlags.act2ApproachSeen){
      await showMidExplore(buildAct2Lines('approachOpening'));
      exploreUI();
     }
     return;
    }
   }
   // Both entries into Kuneer must honor the first meeting with Digger.
   if(exitDef.target==='chapter2'&&!storyFlags.kuneerDiggerIntroSeen){
    storyFlags.kuneerDiggerIntroSeen=true;
    currentZoneKey=null;inCamp=false;
    start(1,carriedHeroes,true);
    return;
   }
   if(exitDef.kind==='battle'&&exitDef.target&&ARC_BATTLES?.[exitDef.target]){
    if(exitDef.target==='act2FleckStores'){
     if(storyFlags.act2EzylrybRescued){
      await showMidExplore([{speaker:'otulissa',line:'All three Fleck Braziers are extinguished and Ezylryb is already back at the Great Tree Council Hollow.'}]);
      exploreUI();return;
     }
     if(storyFlags.act2FleckCleared){
      sfx.escape();
      showScene(buildAct2Lines('maskedLeaderOpening'),()=>startArcBattle('act2MaskedLeader'));
      return;
     }
    }
    sfx.escape();
    const lines=buildAct2Lines('fleckStoresOpening');
    showScene(lines,()=>startArcBattle(exitDef.target));
    return;
   }
   if(exitDef.target==='familyNest'||exitDef.enterNest){
    sfx.confirm();
    await enterFamilyNestFromWorld();
    return;
   }
   const targetZone=WORLD_ZONES[exitDef.target];
   if(targetZone){
    if(exitDef.target==='chapter3'||exitDef.target==='treeRoots'||exitDef.target==='treeCanopy')storyFlags.greatTreeReached=true;
    const seamHit=continuousSeamAt(zk,xp.x,xp.y)||activeStrip?.chunks?.find?.(c=>c.key===exitDef.target);
    if(!seamHit)sfx.confirm();
    enterExploreZone(targetZone,{x:exitDef.spawn[0],y:exitDef.spawn[1],dir:exitDef.dir||1,zoneKey:exitDef.target,seamless:Boolean(seamHit)});
    if(stair)await settleTreeStairArrival(stair,targetZone);
    if(exitDef.target==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone){
     await startTytoScuffleSequence();
    }
    if(exitDef.target==='stAggieApproach'&&storyFlags.act2Started&&!storyFlags.act2ApproachSeen){
     await showMidExplore(buildAct2Lines('approachOpening'));
     exploreUI();
    }
    return;
   }
  }
 }
 const seamCross=suppressedExitPos===posKey?null:continuousSeamAt(zk,xp.x,xp.y);
 if(seamCross&&WORLD_ZONES[seamCross.target]){
  enterExploreZone(WORLD_ZONES[seamCross.target],{x:seamCross.spawn[0],y:seamCross.spawn[1],dir:seamCross.dir,zoneKey:seamCross.target,seamless:true});
  if(seamCross.target==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone)await startTytoScuffleSequence();
  return;
 }
 const land=ex.exploration[xp.y][xp.x];
 if(land==='W'){
  if(zk==='prologue'){
   enterExploreZone(tytoWest,{x:13,y:Math.min(5,Math.max(3,xp.y)),dir:-1,zoneKey:'tytoWest',seamless:true});
   if(!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone)await startTytoScuffleSequence();
   return;
  }
  if(zk==='chapter2'||(!inCamp&&chapterIndex===1)){enterExploreZone(campBetweenChapters,{x:13,y:Math.min(5,Math.max(3,xp.y)),dir:-1,zoneKey:'campBetweenChapters',seamless:true});return;}
  if(zk==='chapter4'||ex===chapters[3]){enterExploreZone(chapters[2],{x:13,y:Math.min(4,Math.max(3,xp.y)),dir:-1,zoneKey:'chapter3',seamless:true});return;}
 if(zk==='chapter5'||ex===chapters[4]){enterExploreZone(chapters[3],{x:13,y:Math.min(4,Math.max(3,xp.y)),dir:-1,zoneKey:'chapter4',seamless:true});return;}
 }
 if(land==='E'){
  if(zk==='tytoWest'){enterExploreZone(prologue,{x:1,y:Math.min(4,Math.max(3,xp.y)),dir:1,zoneKey:'prologue',seamless:true});return;}
  if(zk==='prologue'||zk==='tytoHigh'||zk==='tytoPebble'){
   if(!storyFlags.fallResolved){
    await triggerTytoDeparturePrompt();
    return;
   }
   // Post-escape return from Tyto East goes back to St. Aggie Outer Ledges without replaying the fall
   sfx.confirm();
   enterExploreZone(chapter,{x:1,y:4,dir:1,zoneKey:'chapter'});
   return;
  }
  if(zk==='campBetweenChapters'){
   if(!storyFlags.kuneerDiggerIntroSeen){
    storyFlags.kuneerDiggerIntroSeen=true;
    currentZoneKey=null;inCamp=false;start(1,carriedHeroes,true);return;
   }
   enterExploreZone(chapters[1],{x:1,y:3,dir:1,zoneKey:'chapter2',seamless:true});return;
  }
  if(zk==='chapter'||ex===chapter){
   if(!storyFlags.escapeComplete){
    await handleStAggieEscapeGate();return;
   }
   enterExploreZone(campBetweenChapters,{x:1,y:3,dir:1,zoneKey:'campBetweenChapters'});return;
  }
  if(zk==='chapter3'&&storyFlags.ch3Cleared){
   enterExploreZone(chapters[3],{x:1,y:Math.min(4,Math.max(3,xp.y)),dir:1,zoneKey:'chapter4',seamless:true});return;
  }
  if(zk==='chapter4'&&storyFlags.ch4Cleared){
   enterExploreZone(chapters[4],{x:1,y:Math.min(4,Math.max(3,xp.y)),dir:1,zoneKey:'chapter5',seamless:true});return;
  }
  const encounter=chapters.indexOf(ex);
  if(encounter>=0&&ex.scenes?.gate){
   // Continuity Fix 3: keep coast exploration open while preventing Chapter 4 First Fire launch before ch3Cleared.
   if(encounter===3&&!storyFlags.ch3Cleared){
    await showMidExplore([{speaker:'otulissa',line:'Look at that orange smoke across the eastern headland! Urgent, yes—but Black-Beak’s crows are still mobbing the Great Tree bluffs behind us. We deal with them first, then the fire.'}]);
    exploreUI();
    return;
   }
   if(encounter===4&&!storyFlags.ch4Cleared){
    await showMidExplore([{speaker:'otulissa',line:'Listen to that freezing gale over the eastern ice shelf! Not yet—the smoke comes first, and the whole Band with us, before anyone flies into the Bitter Sea.'}]);
    exploreUI();
    return;
   }
   sfx.escape();
   showScene(ex.scenes.gate,()=>startBattle(null,encounter));
   return;
  }
  exploreUI();
  return;
 }
 if(typeof updatePostNpcApproach==='function')updatePostNpcApproach();
 exploreUI();
 checkNpcProximityInteractions(xp.x,xp.y);
}
async function stepExplore(x,y,{fromKeyboard=false}={}){
 if(exploreMenuOpen)closeExploreMenu();
 const ex=activeExplore();
 const contClick=!fromKeyboard&&useContinuousExplore()&&typeof requestAnimationFrame==='function';
 const origin=exploreOrigin();
 const contStartWx=moveState.seg?moveState.seg.toWx:(xp.x+origin.ox);
 const contStartWy=moveState.seg?moveState.seg.toWy:(xp.y+origin.oy);
 if(activeStrip&&activeChunk){
  const twx=x+activeChunk.ox,twy=y+activeChunk.oy;
  const swx=xp.x+activeChunk.ox,swy=xp.y+activeChunk.oy;
  const targetInfo=chunkAtWorld(twx,twy);
  if(!targetInfo)return;
  if(targetInfo.chunk.key!==activeChunk.key||(fromKeyboard&&targetInfo.chunk.key!==activeChunk.key)){
   // Continuous cross-chunk movement inside active strip!
   const nZk=targetInfo.chunk.key,nEx=targetInfo.zone,nlx=targetInfo.lx,nly=targetInfo.ly;
   const targetNpc=npcAt(nlx,nly,nZk),targetProp=propAt(nlx,nly,nZk),targetObs=zoneObstacleAt(nlx,nly,nZk);
   if(targetObs){sfx.tick();$('prompt-text').textContent=targetObs.label+' blocks that square — walk around the base.';return;}
   if(targetNpc||targetProp){
    if(nZk==='chapter2'&&!storyFlags.kuneerDiggerIntroSeen){
     storyFlags.kuneerDiggerIntroSeen=true;
     currentZoneKey=null;inCamp=false;start(1,carriedHeroes,true);return;
    }
    const baseSwx=contClick?contStartWx:swx,baseSwy=contClick?contStartWy:swy;
    const adj=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[twx+dx,twy+dy]).filter(([wx,wy])=>(wx===baseSwx&&wy===baseSwy)||routeStripWorld(baseSwx,baseSwy,wx,wy)!=null);
    if(!adj.length)return;
    const best=adj.map(pt=>({pt,p:(pt[0]===baseSwx&&pt[1]===baseSwy)?[]:routeStripWorld(baseSwx,baseSwy,pt[0],pt[1])})).sort((a,b)=>a.p.length-b.p.length)[0];
    const finishCrossInteract=async()=>{
     suppressedExitPos=null;
     if(currentZoneKey==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone){
      await startTytoScuffleSequence();return;
     }
     if(targetNpc&&currentZoneKey===nZk)await talkToNpc(targetNpc);
     else if(targetProp&&currentZoneKey===nZk)await searchProp(targetProp);
     else exploreUI();
    };
    if(contClick){startContinuousClickPath(best?.p||[],finishCrossInteract,null,true);return;}
    if(best?.p?.length)await walkExplorePath(best.p,{worldPath:true});
    await finishCrossInteract();
    return;
   }
   if(nZk==='chapter2'&&!storyFlags.kuneerDiggerIntroSeen){
    storyFlags.kuneerDiggerIntroSeen=true;
    currentZoneKey=null;inCamp=false;start(1,carriedHeroes,true);return;
   }
   const baseSwx=contClick?contStartWx:swx,baseSwy=contClick?contStartWy:swy;
   const wPath=(twx===baseSwx&&twy===baseSwy)?[]:routeStripWorld(baseSwx,baseSwy,twx,twy);
   if(!wPath)return;
   const finishCrossWalk=async()=>{
    suppressedExitPos=null;
    if(currentZoneKey==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone){
     await startTytoScuffleSequence();return;
    }
    exploreUI();
   };
   if(contClick){startContinuousClickPath(wPath,finishCrossWalk);return;}
   if(!wPath.length)return;
   await walkExplorePath(wPath,{worldPath:true});
   await finishCrossWalk();
   return;
  }
  const seamOnTile=suppressedExitPos===(x+','+y)?null:continuousSeamAt(zoneKeyOf(),x,y);
  if(seamOnTile&&activeStrip.chunks.some(c=>c.key===seamOnTile.target)&&!fromKeyboard){
   const nCh=activeStrip.chunks.find(c=>c.key===seamOnTile.target);
   const crossLx=seamOnTile.spawn?.[0]??(seamOnTile.offsetX>0?1:nCh.w-2);
   const crossLy=seamOnTile.spawn?.[1]??y;
   if(seamOnTile.target==='chapter2'&&!storyFlags.kuneerDiggerIntroSeen){
    const wPre=routeStripWorld(swx,swy,twx,twy);
    if(wPre?.length)await walkExplorePath(wPre,{worldPath:true});
    storyFlags.kuneerDiggerIntroSeen=true;currentZoneKey=null;inCamp=false;start(1,carriedHeroes,true);return;
   }
   const baseSwx=contClick?contStartWx:swx,baseSwy=contClick?contStartWy:swy;
   const crossPath=routeStripWorld(baseSwx,baseSwy,nCh.ox+crossLx,nCh.oy+crossLy)||routeStripWorld(baseSwx,baseSwy,nCh.ox+(seamOnTile.seam.toTiles?.[0]?.[0]??crossLx),nCh.oy+crossLy);
   if(crossPath?.length){
    const finishSeam=async()=>{
     suppressedExitPos=xp.x+','+xp.y;
     if(currentZoneKey==='tytoWest'&&!storyFlags.fallResolved&&!storyFlags.tytoScuffleDone){
      await startTytoScuffleSequence();return;
     }
     exploreUI();
    };
    if(contClick){startContinuousClickPath(crossPath,finishSeam);return;}
    await walkExplorePath(crossPath,{worldPath:true});
    await finishSeam();
    return;
   }
  }
 }
 if(x<0||y<0||y>=ex.exploration.length||x>=ex.exploration[0].length)return;
 if(fromKeyboard&&Math.abs(x-xp.x)+Math.abs(y-xp.y)===1&&edgeBlocked(ex,xp.x,xp.y,x,y)){
  actor('soren',xp.x,xp.y,{active:true,dir:x<xp.x?-1:x>xp.x?1:null,elevY:exploreTileElevation(ex,xp.x,xp.y)});
  sfx.tick();
  $('prompt-text').textContent='Sheer bark drop here — follow the living branch around the bend.';
  return;
 }
 const escort=aggieEscortGoal();
 if(escort){
  if(ex.exits?.[x+','+y]||['E','W'].includes(ex.exploration[y]?.[x])||propAt(x,y)?.id==='rescue-pocket'){
   const leave=await pauseAggieEscort();
   if(!leave||propAt(x,y)?.id==='rescue-pocket')return;
  }else{
   if(x===xp.x&&y===xp.y){await pauseAggieEscort();return;}
   if(exploreBlocked(x,y)){
    banner('FINISH THE ESCORT OR RETURN TO THE POCKET',1200);
    return;
   }
   const atGoal=x===escort.x&&y===escort.y;
   // The pale patch is traversable only after the authored watch beat.
   if(ex.exploration[y]?.[x]==='M'&&(!atGoal||aggieEscort.stage!=='crossing')){
    banner('KEEP TO THE SHADOWS UNTIL GYLFIE SIGNALS',1200);
    return;
   }
   const p=routeExplore(x,y,aggieEscort.stage!=='crossing'||!atGoal,true);
   if(p?.length)await walkExplorePath(p);
   await checkAggieEscortLanding();
   exploreUI();
   return;
  }
 }
 if(x===xp.x&&y===xp.y){openExploreMenu();return;}
 let targetNpc=npcAt(x,y);
 const targetProp=propAt(x,y),targetObs=zoneObstacleAt(x,y);
 if(!targetNpc&&!targetProp&&!targetObs&&!fromKeyboard&&zoneKeyOf()===npcWalkerZoneKey){
  for(const [wid,rw] of npcWalkers){
   if(!rw.pausedForTalk&&Math.round(rw.renderX)===x&&Math.round(rw.renderY)===y){
    targetNpc=activeNpcs().find(n=>n.id===wid)||null;
    if(targetNpc)break;
   }
  }
 }
 if(targetNpc||targetProp){
  if(contClick){
   let talkN=targetNpc;
   let talkW=null;
   let tWx=x+origin.ox,tWy=y+origin.oy;
   if(talkN&&zoneKeyOf()===npcWalkerZoneKey&&npcWalkers.has(talkN.id)){
    talkW=npcWalkers.get(talkN.id);
    const frozen=pauseNpcWalkerForTalk(talkW,null,npcTileClearForTalk);
    if(frozen){
     talkN={...talkN,x:frozen.x,y:frozen.y};
     tWx=frozen.x+origin.ox;tWy=frozen.y+origin.oy;
     placeNpcWalkerNode(talkN.id,talkW,talkN,talkW.heading,ex);
    }
   }
   const rx=talkW&&Number.isFinite(talkW.renderX)?talkW.renderX:(talkN?.x??x);
   const ry=talkW&&Number.isFinite(talkW.renderY)?talkW.renderY:(talkN?.y??y);
   const nestEglantineNeedSlot=currentZoneKey==='familyNest'&&!storyFlags.fallResolved&&talkN?.id==='eglantine'&&(xp.x!==5||xp.y!==2);
   const sameRowAdj=Math.abs(xp.y-ry)<0.45&&Math.abs(xp.x-rx)>=0.45&&Math.abs(xp.x-rx)<=1.55;
   const sameColAdj=Math.abs(xp.x-rx)<0.45&&Math.abs(xp.y-ry)>=0.45&&Math.abs(xp.y-ry)<=1.55;
   const alreadyAdj=Boolean(!moveState.seg&&talkN&&!nestEglantineNeedSlot&&(sameRowAdj||sameColAdj)&&!edgeBlocked(ex,xp.x,xp.y,Math.round(rx),Math.round(ry)));
   if(alreadyAdj){
    startContinuousClickPath([],async()=>{await talkToNpc(talkN);},talkW,true);
    return;
   }
   const baseWx=contStartWx,baseWy=contStartWy;
   const routeTo=(wx,wy)=>(wx===baseWx&&wy===baseWy)?[]:(activeStrip?routeStripWorld(baseWx,baseWy,wx,wy):routeBetween(baseWx,baseWy,wx,wy));
   const adjPref=talkN?.approach||targetProp?.approach||null;
   const candidate=(adjPref&&!edgeBlocked(ex,adjPref[0],adjPref[1],tWx-origin.ox,tWy-origin.oy)&&routeTo(adjPref[0]+origin.ox,adjPref[1]+origin.oy)!=null)
    ?[[adjPref[0]+origin.ox,adjPref[1]+origin.oy]]
    :[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[tWx+dx,tWy+dy]).filter(([wx,wy])=>!edgeBlocked(ex,wx-origin.ox,wy-origin.oy,tWx-origin.ox,tWy-origin.oy)&&routeTo(wx,wy)!=null);
   if(!candidate.length){
    if(talkW){resumeNpcWalker(talkW,600);ensureNpcWalkLoop();}
    return;
   }
   const adjWater=(lx,ly)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>ex.exploration[ly+dy]?.[lx+dx]==='~');
   const isEdgeTile=(lx,ly)=>Boolean(ex.exits?.[lx+','+ly]||['E','W'].includes(ex.exploration[ly]?.[lx]));
   const score=({pt,p})=>{
    const lx=pt[0]-origin.ox,ly=pt[1]-origin.oy;
    return p.length+(isEdgeTile(lx,ly)?20:0)+(isRaisedStonePerch(ex,lx,ly)?8:0)+(adjWater(lx,ly)?1.5:0);
   };
   const chosen=candidate.map(pt=>({pt,p:routeTo(pt[0],pt[1])})).sort((a,b)=>score(a)-score(b))[0];
   startContinuousClickPath(chosen.p,async()=>{if(talkN)await talkToNpc(talkN);else await searchProp(targetProp);},talkW,true);
   return;
  }
  let talkN=targetNpc;
  let talkW=null;
  if(talkN&&zoneKeyOf()===npcWalkerZoneKey&&npcWalkers.has(talkN.id)){
   talkW=npcWalkers.get(talkN.id);
   const frozen=pauseNpcWalkerForTalk(talkW,null,npcTileClearForTalk);
   if(frozen){
    talkN={...talkN,x:frozen.x,y:frozen.y};
    if(pendingTalkNpcWalker&&pendingTalkNpcWalker!==talkW)resumeNpcWalker(pendingTalkNpcWalker,800);
    pendingTalkNpcWalker=talkW;
    placeNpcWalkerNode(talkN.id,talkW,talkN,talkW.heading,ex);
   }
  }
  const rx=talkW&&Number.isFinite(talkW.renderX)?talkW.renderX:(talkN?.x??x);
  const ry=talkW&&Number.isFinite(talkW.renderY)?talkW.renderY:(talkN?.y??y);
  const nestEglantineNeedSlot=currentZoneKey==='familyNest'&&!storyFlags.fallResolved&&talkN?.id==='eglantine'&&(xp.x!==5||xp.y!==2);
  const sameRowAdj=Math.abs(xp.y-ry)<0.45&&Math.abs(xp.x-rx)>=0.45&&Math.abs(xp.x-rx)<=1.55;
  const sameColAdj=Math.abs(xp.x-rx)<0.45&&Math.abs(xp.y-ry)>=0.45&&Math.abs(xp.y-ry)<=1.55;
  const alreadyAdj=Boolean(talkN&&!nestEglantineNeedSlot&&(sameRowAdj||sameColAdj)&&!edgeBlocked(ex,xp.x,xp.y,Math.round(rx),Math.round(ry)));
  const p=alreadyAdj?[]:nearestAdjPath(talkN?.x??x,talkN?.y??y,talkN?.approach||targetProp?.approach||null);
  if(p==null){
   if(talkW){pendingTalkNpcWalker=null;resumeNpcWalker(talkW,600);ensureNpcWalkLoop();}
   return;
  }
  let talked=false;
  try{
   if(p.length)await walkExplorePath(p);
   if(talkN){talked=true;await talkToNpc(talkN);}
   else await searchProp(targetProp);
  }finally{
   if(talkW&&!talked){pendingTalkNpcWalker=null;resumeNpcWalker(talkW,600);ensureNpcWalkLoop();}
  }
  return;
 }
 if(targetObs){
  actor('soren',xp.x,xp.y,{active:true,dir:x<xp.x?-1:x>xp.x?1:null,elevY:exploreTileElevation(ex,xp.x,xp.y)});
  sfx.tick();
  $('prompt-text').textContent=targetObs.label+' blocks that square — walk around the base.';
  return;
 }
 const targetTile=ex.exploration[y]?.[x];
 if(!traversable(targetTile)){
  actor('soren',xp.x,xp.y,{active:true,dir:x<xp.x?-1:x>xp.x?1:null,elevY:exploreTileElevation(ex,xp.x,xp.y)});
  sfx.tick();
  if(targetTile==='~'){
   $('prompt-text').textContent=activeTheme()==='tree'?'Deep Great Tree canal water blocks that square — stay on the dry wooden ledges.':'Deep water blocks that square — stay on dry ground.';
  }else if(targetTile==='G'){
   $('prompt-text').textContent='Steep mossy drop-off blocks that square — stay on the dry platform.';
  }else{
   $('prompt-text').textContent=activeTheme()==='tree'?'Dense Great Tree boughs block that square — follow the wooden walkway.':'Solid wall blocks that square — walk around it.';
  }
  return;
 }
 const avoidMoon=moonLessonActive()&&storyFlags.aggieMoonRoute!=='story'&&ex.exploration[y]?.[x]!=='M';
 const path=routeExplore(x,y,avoidMoon);if(!path?.length)return;
 const stair=treeStairFor(ex,x,y);
 if(ex===campBetweenChapters&&x===8&&y===1){
  if(moveState.active)stopContinuousExplore({clearInput:false,snap:true});
  await climbOasisRamp(path.slice(0,-1));
 }else if(stair){
  if(moveState.active)stopContinuousExplore({clearInput:false,snap:true});
  const approach=routeExplore(...stair.foot,false,true);
  if(approach){if(!await climbTreeStair(approach,stair))return;}
  else await walkExplorePath(path);
 }else if(contClick&&!isRaisedStonePerch(ex,x,y)&&!isRaisedStonePerch(ex,xp.x,xp.y)){
  const tWx=x+origin.ox,tWy=y+origin.oy;
  const contPath=(tWx===contStartWx&&tWy===contStartWy)
   ?[]
   :(activeStrip?routeStripWorld(contStartWx,contStartWy,tWx,tWy):routeBetween(contStartWx,contStartWy,tWx,tWy,avoidMoon));
  if(!contPath)return;
  startContinuousClickPath(contPath,()=>finalizeExploreStepArrival(null));
  return;
 }else{
  if(moveState.active)stopContinuousExplore({clearInput:false,snap:true});
  await walkExplorePath(path);
 }
 await finalizeExploreStepArrival(stair);
}

/* ---------- TACTICAL BATTLE & SF2 SELECT-MOVE-ACT FLOW ---------- */
function startPrologue(chosenDefeatMode=null,{ngPlusState=null}={}){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectZoneImmediateKeys(WORLD_ZONES.familyNest),packsForZone('familyNest'),{label:'Tyto Forest',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startPrologue(chosenDefeatMode,{ngPlusState});});
  }
 }
 aggieEscort=null;activeCustomBattleId=null;customBattleReturn=null;
 if(ngPlusState?.storyFlags){
  storyFlags={...defaultStoryFlags(),...structuredClone(ngPlusState.storyFlags)};
 }else{
  storyFlags=defaultStoryFlags();
 }
 if(chosenDefeatMode)storyFlags.defeatMode=normalizeDefeatMode(chosenDefeatMode);
 syncWorldZoneMutations();
 exploreMoveMode='new';
 exploreCamMode=explicitUrlCam||'close';
 if(!explicitUrlCam)writeSavedCamPref('close');
 inPrologue=true;inTytoWest=false;inCamp=false;currentZoneKey='familyNest';chapterIndex=0;carriedHeroes=null;bonusHerbs=0;bonusAtt=0;
 talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();
 const pr=WORLD_ZONES.familyNest;
 ensureAudio();locked=false;state=null;battlePhase='idle';mode='explore';
 setScreen('game');clearActorNodes();applyTheme();mountExploreBoard(pr,'familyNest');
 const bowl=ACT1_SCENES?.H1?.staging?.nestBowl||{soren:[2.75,2.22],eglantine:[3.65,2.22]};
 xp={x:5,y:2};gf={...xp};suppressedExitPos=null;
 spawnExploreEntities();
 syncNestProps();
 const sNode=actor('soren',2,2,{active:true,dir:1,heading:'right',drawX:bowl.soren[0],drawY:bowl.soren[1],groundY:2.2,pose:'soren-idle.webp'});
 sNode.classList.add('is-sleeping');
 actor('eglantine',4,2,{dir:-1,heading:'left',drawX:bowl.eglantine[0],drawY:bowl.eglantine[1],groundY:2.25,pose:'eglantine-idle.webp'});
 resetExploreCameraRig(4,2.8);
 panCamera(4,2.8,true);
 nestBeat('sleep');
 if(ngPlusState)save();
 showScene(tytoOpeningScene(),()=>{
  nodes.soren?.classList.remove('is-sleeping');
  xp={x:5,y:2};gf={...xp};
  storyFlags.tytoOpeningSeen=true;nestBeat('kept');exploreUI();
 });
}
function startCamp(carried){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectZoneImmediateKeys(campBetweenChapters),packsForZone('campBetweenChapters'),{label:'Star-Mirror Oasis',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startCamp(carried);});
  }
 }
 const freshArrival=!storyFlags.oasisArrived;
 if(!carried&&!activeShortcut){exploreMoveMode='new';exploreCamMode=explicitUrlCam||'close';if(!explicitUrlCam)writeSavedCamPref('close');}
 setAct1Flag('fallResolved',true);setAct1Flag('escapeComplete',true);setAct1Flag('flightUnlocked',true);setAct1Flag('oasisArrived',true);
 inPrologue=false;inTytoWest=false;inCamp=true;currentZoneKey='campBetweenChapters';chapterIndex=0;carriedHeroes=carried;state=null;battlePhase='idle';
 const camp=campBetweenChapters;
 ensureAudio();locked=false;mode='explore';
 setScreen('game');clearActorNodes();applyTheme();mountExploreBoard(camp,'campBetweenChapters');
 if(typeof initZoneNpcWalkers==='function')initZoneNpcWalkers('campBetweenChapters',true);
 const [sx,sy]=camp.start,[gx,gy]=camp.companion;
 xp={x:sx,y:sy};gf={x:gx,y:gy};
 gfWorld=(activeStrip&&activeChunk)?{x:gx+activeChunk.ox,y:gy+activeChunk.oy}:null;
 actor('soren',sx,sy,{active:true,dir:1});actor('gylfie',gx,gy,{dir:-1});
 if(activeStrip&&activeChunk)updateChunkReveal(sx+activeChunk.ox,sy+activeChunk.oy);
 spawnExploreEntities();resetExploreCameraRig();panCamera(sx,sy,true);
 const openingLines=ACT1_SCENES?.C7?ACT1_SCENES.C7.buildLines(act1Ctx()):camp.opening;
 showScene(openingLines,()=>{
  exploreUI();
  if(freshArrival)banner('ACT 1 COMPLETE · STAR-MIRROR OASIS',2200);
 });
}
async function playKuneerCrossingVideoOnce(){
 if(storyFlags.kuneerCrossingVideoSeen)return;
 storyFlags.kuneerCrossingVideoSeen=true;
 save();
 if(reduced.matches)return;
 const src=cutsceneSrc('cutscene-kuneer-crossing.mp4');
 if(!src)return;
 await playAct1Cutscene({
  clips:[src],title:'Across the Sea of Hoolemere',skipLabel:'Skip · Continue',
  ariaLabel:'Soren, Gylfie, Digger, and Twilight fly east from Kuneer toward the Sea of Hoolemere'
 });
}
async function arriveAtGreatTree(carry){
 await playKuneerCrossingVideoOnce();
 storyFlags.greatTreeOpeningSeen=true;
 // The current game jumps the crossing. Name the change of place, rather
 // than ask players to locate geography not present on the next map.
 start(2,carry,true);
}
function start(idx=0,carried=null,keepBonus=false){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const chObj=chapters[idx];
  const immKeys=[...collectZoneImmediateKeys(chObj),...collectBattleImmediateKeys(chObj?.battle)];
  const p=ensureImmediateKeys(immKeys,packsForChapter(idx),{label:chObj?.title||'Chapter '+(idx+1),showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return start(idx,carried,keepBonus);});
  }
 }
 treeWalkHeading=null;treeStrideParity=0;
 aggieEscort=null;activeCustomBattleId=null;customBattleReturn=null;
 if(!carried&&!keepBonus&&!activeShortcut){
  exploreMoveMode='new';
  exploreCamMode=explicitUrlCam||'close';
  if(!explicitUrlCam)writeSavedCamPref('close');
 }
 if(idx===0&&!carried&&!keepBonus){
  storyFlags=defaultStoryFlags();
  storyFlags.fallResolved=true;
  bonusHerbs=0;bonusAtt=0;
  talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();
 }else{
  storyFlags.fallResolved=true;
  if(idx>=1){storyFlags.escapeComplete=true;storyFlags.flightUnlocked=true;storyFlags.kuneerDiggerIntroSeen=true;}
  if(idx>=2){storyFlags.kuneerAmbushResolved=true;storyFlags.greatTreeReached=true;storyFlags.greatTreeOpeningSeen=true;}
  if(idx>=3){storyFlags.ch3Cleared=true;}
  if(idx>=4){storyFlags.ch4Cleared=true;storyFlags.eglantineReunited=true;}
  if(idx>=5){storyFlags.ch5Cleared=true;}
 }
 syncWorldZoneMutations();
 inPrologue=false;inTytoWest=false;inCamp=false;currentZoneKey=idx===0?'chapter':idx===1?'chapter2':idx===2?'chapter3':idx===3?'chapter4':idx===4?'chapter5':'chapter';chapterIndex=idx;carriedHeroes=carried;
 const ch=activeChapter();
 ensureAudio();locked=false;state=null;battlePhase='idle';mode='explore';
 setScreen('game');clearActorNodes();applyTheme();mountExploreBoard(ch.exploration?ch:WORLD_ZONES[currentZoneKey],currentZoneKey);
 if(typeof initZoneNpcWalkers==='function')initZoneNpcWalkers(currentZoneKey,true);
 const [sx,sy]=ch.start,[gx,gy]=ch.companion;
 xp={x:sx,y:sy};gf={x:gx,y:gy};
 gfWorld=(activeStrip&&activeChunk)?{x:gx+activeChunk.ox,y:gy+activeChunk.oy}:null;
 actor('soren',sx,sy,{active:true,dir:1});
 if(idx>=1)actor('gylfie',gx,gy,{dir:1});
 if(activeStrip&&activeChunk)updateChunkReveal(sx+activeChunk.ox,sy+activeChunk.oy);
 spawnExploreEntities();
 if(idx===1)nodes.digger?.classList.add('cutscene-concealed');
 resetExploreCameraRig();
 panCamera(sx,sy,true);
 if(idx===0)storyFlags.aggieIntakeSeen=true;
 let openLines=(idx===0&&ACT1_SCENES?.A1)?ACT1_SCENES.A1.buildLines(act1Ctx()):ch.scenes.opening;
 if(idx===2){
  openLines=injectNgPlusCallback(openLines,storyFlags,3,l=>l?.speaker==='gylfie'&&String(l?.line||'').includes('stairs in the trunk'));
 }
 if(idx===2&&hasOnlinePacks&&!storyFlags.greatTreeRevealVideoSeen){
  storyFlags.greatTreeRevealVideoSeen=true;
  const gtClip=cutsceneSrc('cutscene-great-tree-reveal.mp4');
  if(gtClip&&!reduced.matches){
   void playAct1Cutscene({
    clips:[gtClip],title:'The Great Tree of Ga’Hoole',skipLabel:'Skip · Continue',
    ariaLabel:'The Great Tree of Ga’Hoole rises from the moonlit Sea of Hoolemere'
   }).then(()=>showScene(openLines,()=>exploreUI()));
   return;
  }
 }
 showScene(openLines,()=>exploreUI());
}
function captureEncounterEntry(){
 return structuredClone({
  carriedHeroes,bonusAtt,bonusHerbs,storyFlags,
  returnZone:{zoneKey:zoneKeyOf(),x:xp.x,y:xp.y,dir:1},
  talkMemory:[...talkMemory],openedProps:[...openedProps],vanishedNpcs:[...vanishedNpcs]
 });
}
function restoreEncounterEntry(entry){
 if(!entry)return;
 carriedHeroes=entry.carriedHeroes?structuredClone(entry.carriedHeroes):null;
 bonusAtt=entry.bonusAtt||0;
 bonusHerbs=entry.bonusHerbs||0;
 storyFlags={...defaultStoryFlags(),...structuredClone(entry.storyFlags||{})};
 talkMemory=new Set(entry.talkMemory||[]);
 openedProps=new Set(entry.openedProps||[]);
 vanishedNpcs=new Set(entry.vanishedNpcs||[]);
}
let battleBondRoundAwarded=new Set();
let battleBondChipRound=0;
let bondChipTimer=null;
function showBattleBondChip(text='Bond +1'){
 const screen=$('screen');if(!screen)return;
 let chip=$('bond-plus-chip');
 if(!chip){
  chip=document.createElement('div');
  chip.id='bond-plus-chip';
  chip.className='bond-plus-chip';
  chip.setAttribute('role','status');
  chip.setAttribute('aria-live','polite');
  if(typeof screen.append==='function')screen.append(chip);
  else if(typeof screen.appendChild==='function')screen.appendChild(chip);
 }
 chip.textContent=text;
 chip.hidden=false;
 chip.classList.remove('is-show');
 void chip.offsetWidth;
 chip.classList.add('is-show');
 clearTimeout(bondChipTimer);
 bondChipTimer=setTimeout(()=>{if(chip)chip.hidden=true;},reduced.matches?600:1600);
}
function resetBattleBondTrackers(){
 battleBondRoundAwarded=new Set();
 battleBondChipRound=0;
}
function applyTripleTechFlagsToCfg(cfg){
 if(!cfg)return cfg;
 cfg.hearthAndStarUnlocked=Boolean(storyFlags.hearthAndStarUnlocked);
 cfg.emberEchelonUnlocked=Boolean(storyFlags.emberEchelonUnlocked||storyFlags.bondRanks?.otulissa_primrose==='A');
 return cfg;
}
/* ============================================================================
   CHRONO TRIGGER EDITION · ATB 2.0 BATTLE CONTROLLER
   Replaces the SF2/DD2 grid tactics loop across all story, encounter, quest,
   Parliament Trial, and Siege battles while preserving 100% of dialogue,
   quests, Forge, Promotions, Music/Leitmotifs, Epilogue, and New Game+.
   ============================================================================ */
let ctBattle=null;
let ctSession=null;
let ctUi={
 activeActorId:null,
 menu:'root', // 'root' | 'tech' | 'item' | 'target'
 techTab:'single', // 'single' | 'dual' | 'triple'
 pendingAction:null, // {kind, techId, itemId, spec}
 aimTargetId:null,
 rafId:null,
 lastTs:0,
 cutinActive:false,
 cutinTimer:null,
 bannerTimer:null,
 finishing:false,
 lastActorCount:-1,
 uiDirty:true,
 lastRenderTs:0
};

function ctSpeedMultiplier(){
 if(battleSpeed==='turbo')return 2.0;
 if(battleSpeed==='quick')return 1.5;
 return 1.0;
}

const ctActorPoses=new Map(); // unitId -> {pose, timer}
const ctRecentlyHitTimers=new Map(); // unitId -> timer

function setCtActorPose(unitId,pose,ms=360){
 const prev=ctActorPoses.get(unitId);
 if(prev?.timer)clearTimeout(prev.timer);
 const dur=Math.max(180,Math.round(ms/ctSpeedMultiplier()));
 const timer=setTimeout(()=>{
  ctActorPoses.delete(unitId);
  if(ctBattle)renderCtActors();
 },dur);
 ctActorPoses.set(unitId,{pose,timer});
 if(ctBattle)renderCtActors();
}

function markCtRecentlyHit(unitId,ms=1800){
 const prev=ctRecentlyHitTimers.get(unitId);
 if(prev)clearTimeout(prev);
 const node=document.querySelector(`#ct-actors .ct-actor[data-ct-id="${unitId}"]`);
 node?.classList.add('is-recently-hit');
 const t=setTimeout(()=>{
  ctRecentlyHitTimers.delete(unitId);
  const n=document.querySelector(`#ct-actors .ct-actor[data-ct-id="${unitId}"]`);
  n?.classList.remove('is-recently-hit');
 },ms);
 ctRecentlyHitTimers.set(unitId,t);
}

function ctActorHeightPx(kind,u){
 if(u.isBrazier)return 66;
 if(kind==='lantern')return 54;
 const id=String(u.id||'').toLowerCase();
 const cls=String(u.cls||'').toLowerCase();
 if(kind==='hero'){
  const pose=ctActorPoses.get(u.id)?.pose;
  const spreadMul=(pose==='attack'||pose==='skill')?1.22:1;
  if(id==='gylfie')return Math.round(78*spreadMul);
  if(id==='primrose'||id==='eglantine')return Math.round(84*spreadMul);
  if(id==='twilight')return Math.round(112*spreadMul);
  return Math.round(96*spreadMul); // Soren, Digger, Otulissa — agile Chrono Trigger hero scale!
 }
 if(id==='metal_beak'||u.bossRole==='metal_beak')return 224; // Towering Chrono Trigger Final Boss!
 if(u.boss||cls.includes('commander')||cls.includes('warlord')||cls.includes('leader')||id.includes('krag')||id.includes('grizz')||id.includes('overseer')||id.includes('frost_beak')||id.includes('masked_leader')||id.includes('crowboss')||id.includes('jatt')||id.includes('jutt'))return 154;
 if(id.includes('crow')||id.includes('skua')||id.includes('scav'))return 122;
 if(id==='bramble'||id==='finch')return 90; // Prologue fellow owlets match Soren's scale!
 return 138; // Armored Pure One Soldiers, Tenders, St. Aggie Guards clearly bigger than young owlets!
}

function ctHeroBattleSprite(u){
 const pose=ctActorPoses.get(u.id)?.pose;
 const c=castOf(u.id);
 if(pose==='attack'&&c.battleAttack&&hasAsset(c.battleAttack))return c.battleAttack;
 if(pose==='skill'){
  const sk=c.battleSkill||(u.id==='soren'?'battle-soren-gust.webp':u.id==='gylfie'?'battle-gylfie-echo.webp':null);
  if(sk&&hasAsset(sk))return sk;
  if(c.battleAttack&&hasAsset(c.battleAttack))return c.battleAttack;
 }
 if(pose==='hurt'&&c.battleHurt&&hasAsset(c.battleHurt))return c.battleHurt;
 const promo=promoInfoFor(u.id);
 if(promo?.art){
  const pBattle='battle-'+promo.art+'.webp';
  if(hasAsset(pBattle))return pBattle;
  const pReady=promo.art+'-ready.webp';
  if(hasAsset(pReady))return pReady;
 }
 return pickAsset(c.battle,pickAsset(c.sprite,c.portrait));
}

function ctEnemyBattleSprite(e){
 const pose=ctActorPoses.get(e.id)?.pose;
 const id=String(e.id||'');
 if(id==='metal_beak'||e.bossRole==='metal_beak'){
  if(pose==='attack'&&hasAsset('battle-metal-beak-attack.webp'))return 'battle-metal-beak-attack.webp';
  if(!e.ironMask&&hasAsset('battle-metal-beak-cracked.webp'))return 'battle-metal-beak-cracked.webp';
  if(hasAsset('battle-metal-beak-ready.webp'))return 'battle-metal-beak-ready.webp';
 }
 const c=castOf(e.id);
 if(pose==='attack'&&c.battleAttack&&hasAsset(c.battleAttack))return c.battleAttack;
 if(pose==='skill'&&id.includes('tender')&&hasAsset('battle-pure-one-tender-cast.webp'))return 'battle-pure-one-tender-cast.webp';
 if(pose==='skill'&&c.battleAttack&&hasAsset(c.battleAttack))return c.battleAttack;
 const baseKey=c.battle||c.sprite||c.portrait||'battle-guard-ready.webp';
 return pickAsset(baseKey,'battle-guard-ready.webp');
}

function updateCtTopControls(){
 const modeBtn=$('ct-atb-mode-btn');
 const spdBtn=$('ct-speed-btn');
 const curMode=ctBattle?.atbMode||(storyFlags.atbMode==='active'?'active':'wait');
 if(modeBtn){
  modeBtn.textContent=curMode==='active'?'ACTIVE':'WAIT';
  modeBtn.classList.toggle('is-active-mode',curMode==='active');
 }
 if(spdBtn){
  const mul=ctSpeedMultiplier();
  spdBtn.textContent=(mul===1?'1×':mul===1.5?'1.5×':'2×');
 }
 if($('atb-mode-select'))$('atb-mode-select').value=curMode;
}

function setCtBanner(text,variant='normal',holdMs=1650){
 const el=$('ct-top-banner');
 if(!el)return;
 if(!text){el.hidden=true;return;}
 el.hidden=false;
 el.textContent=text;
 el.classList.toggle('is-warn',variant==='warn');
 el.classList.toggle('is-combo',variant==='combo');
 if(ctUi.bannerTimer){clearTimeout(ctUi.bannerTimer);ctUi.bannerTimer=null;}
 if(holdMs>0){
  ctUi.bannerTimer=setTimeout(()=>{
   if(!ctBattle||ctBattle.status!=='playing'){el.hidden=true;return;}
   const mb=ctBattle.enemies.find(e=>!e.ko&&e.telegraph);
   if(mb){
    el.hidden=false;
    el.textContent=`⚠ ${mb.name.toUpperCase()}: ${mb.telegraph.name} (${mb.telegraph.secLeft.toFixed(1)}s) — STUN!`;
    el.classList.add('is-warn');
    el.classList.remove('is-combo');
   }else{
    el.hidden=true;
    el.classList.remove('is-warn','is-combo');
   }
  },holdMs);
 }
}

function updateCtObjectivePill(){
 const el=$('ct-obj-pill');
 if(!el||!ctBattle)return;
 const boss=ctBattle.enemies.find(e=>!e.ko&&(e.boss||e.id==='metal_beak'));
 if(boss){
  const pct=Math.max(0,Math.min(100,Math.round((boss.hp/Math.max(1,boss.maxHp))*100)));
  el.hidden=false;
  el.innerHTML=`<span>${boss.name.toUpperCase()}</span><span class="ct-boss-bar-wrap"><b style="width:${pct}%"></b></span><span>${boss.hp}/${boss.maxHp}</span>`;
 }else if(ctBattle.holdTargetSec>0){
  const rem=Math.max(0,Math.ceil(ctBattle.holdTargetSec-ctBattle.elapsedSec));
  el.hidden=false;
  el.textContent=`HOLD THE LINE · ${rem}s`;
 }else if(ctBattle.fleckObjective&&activeBraziers(ctBattle).length>0){
  el.hidden=false;
  el.textContent=`BRAZIERS LEFT: ${activeBraziers(ctBattle).length}`;
 }else if(ctBattle.lanterns.length>0){
  const lit=ctBattle.lanterns.filter(l=>l.lit).length;
  el.hidden=false;
  el.textContent=`LANTERNS ${lit}/${ctBattle.lanterns.length}`;
 }else if(ctBattle.isTrial){
  el.hidden=false;
  el.textContent=`TRIAL · ${Math.floor(ctBattle.elapsedSec)}s / ${Math.round(ctBattle.trialLimitSec)}s`;
 }else{
  el.hidden=true;
 }
}

function spawnCtPopup(bx,by,text,kind='dmg'){
 const host=$('ct-popups');
 if(!host)return;
 const div=document.createElement('div');
 div.className='ct-popup'+(kind==='crit'?' is-crit':kind==='heal'?' is-heal':kind==='miss'?' is-miss':kind==='info'?' is-info':'');
 div.style.left=Math.max(6,Math.min(94,bx))+'%';
 div.style.top=Math.max(12,Math.min(86,by-6))+'%';
 div.textContent=text;
 host.appendChild(div);
 setTimeout(()=>div.remove(),980);
}

function pulseCtActorAnim(unitId,cls,ms=320){
 const node=document.querySelector(`#ct-actors .ct-actor[data-ct-id="${unitId}"]`);
 if(!node)return;
 node.classList.remove(cls);
 void node.offsetWidth;
 node.classList.add(cls);
 setTimeout(()=>node.classList.remove(cls),ms);
}

function pulseCtStageShake(heavy=false){
 if(reduced.matches)return;
 const stage=$('ct-battle-stage');
 if(!stage)return;
 const cls=heavy?'is-heavy-shake':'is-shaking';
 stage.classList.remove('is-shaking','is-heavy-shake');
 void stage.offsetWidth;
 stage.classList.add(cls);
 setTimeout(()=>stage.classList.remove(cls),heavy?460:280);
}

function flashCtScreen(variant='gold'){
 if(reduced.matches)return;
 const fl=$('ct-screen-flash');
 if(!fl)return;
 fl.className='ct-screen-flash'+(variant==='crimson'?' is-crimson':variant==='cyan'?' is-cyan':'');
 fl.hidden=false;
 void fl.offsetWidth;
 setTimeout(()=>{fl.hidden=true;},430);
}

const ctDashReturnTimers=new Map();
function choreographCtStrike(actorId,targetX,targetY,{leap=false,fromEnemy=false}={}){
 const node=document.querySelector(`#ct-actors .ct-actor[data-ct-id="${actorId}"]`);
 if(!node||reduced.matches){
  pulseCtActorAnim(actorId,fromEnemy?'is-lunge-left':'is-lunge-right',280);
  return;
 }
 const prevTimer=ctDashReturnTimers.get(actorId);
 if(prevTimer)clearTimeout(prevTimer);
 const dashX=fromEnemy?Math.min(88,targetX+10):Math.max(12,targetX-10);
 const dashY=Math.max(18,Math.min(82,targetY));
 node.classList.add('is-dashing');
 if(leap)node.classList.add('is-leaping');
 node.style.left=dashX+'%';
 node.style.top=dashY+'%';
 const holdMs=Math.round((leap?390:310)/ctSpeedMultiplier());
 const t=setTimeout(()=>{
  ctDashReturnTimers.delete(actorId);
  node.classList.remove('is-leaping');
  const u=[...(ctBattle?.heroes||[]),...(ctBattle?.enemies||[])].find(x=>x.id===actorId);
  if(u){
   node.style.left=u.bx+'%';
   node.style.top=u.by+'%';
  }
  setTimeout(()=>node.classList.remove('is-dashing'),220);
 },holdMs);
 ctDashReturnTimers.set(actorId,t);
}

function choreographCtCombo(participantIds,targetX,targetY){
 const ids=participantIds||[];
 const offsets=[[-12,-10],[-12,10],[-6,-16],[-6,16]];
 ids.forEach((pid,i)=>{
  const off=offsets[i%offsets.length];
  choreographCtStrike(pid,Math.max(18,Math.min(86,targetX+off[0])),Math.max(18,Math.min(82,targetY+off[1])),{leap:i===0});
 });
}

function ctVfxKindForTech(techId,spec){
 const id=String(techId||'');
 if(id.includes('gust')||id.includes('whirl')||id.includes('sky_lance')||id==='echoing_gale'||id==='gale_sweep')return 'cyclone';
 if(id.includes('coal')||id.includes('ember')||id.includes('blaze')||id.includes('flame'))return 'fire';
 if(id.includes('slam')||id.includes('stoop')||id.includes('earth')||id==='boast'||id==='canyon_wall')return 'slam';
 if(id.includes('sand')||id.includes('tunnel'))return 'sand';
 if(id.includes('lore')||id.includes('frost')||id.includes('fleck')||id.includes('vortex')||spec?.shape==='line')return 'beam';
 if(id.includes('dart')||id.includes('streak'))return 'dart';
 if(spec?.targetSide==='ally'||spec?.relight||id.includes('mend')||id.includes('rescue')||id.includes('brace')||id.includes('hearth'))return 'heal';
 if(id.includes('echo')||id.includes('star')||id.includes('cheer')||id==='band_of_four')return 'star';
 return 'cyclone';
}

function spawnCtVfx(kind,{fromX=22,fromY=50,toX=70,toY=50,radius=18}={}){
 const svg=$('ct-vfx-svg');
 if(!svg)return;
 const ns='http://www.w3.org/2000/svg';
 const g=document.createElementNS(ns,'g');
 let html='';
 if(kind==='slash'||kind==='enemy_slash'){
  const col=kind==='enemy_slash'?'#ff5e6c':'#ffe066';
  const glow=kind==='enemy_slash'?'rgba(239,68,68,0.55)':'rgba(251,191,36,0.55)';
  html=
   `<path class="ct-vfx-slash" d="M ${toX-5.5} ${toY-7} Q ${toX+1} ${toY-1} ${toX+5.5} ${toY+7.5}" stroke="${glow}" stroke-width="1.05"/>`+
   `<path class="ct-vfx-slash" d="M ${toX-5.5} ${toY-7} Q ${toX+1} ${toY-1} ${toX+5.5} ${toY+7.5}" stroke="#ffffff" stroke-width="0.34"/>`+
   `<path class="ct-vfx-slash" d="M ${toX-2.8} ${toY-9} Q ${toX+3.2} ${toY-2.2} ${toX+7.5} ${toY+5.5}" stroke="${col}" stroke-width="0.58"/>`+
   `<path class="ct-vfx-slash" d="M ${toX-7.5} ${toY-4} Q ${toX-1.5} ${toY+2} ${toX+3} ${toY+9}" stroke="${col}" stroke-width="0.52"/>`+
   `<polygon class="ct-vfx-star" points="${toX},${toY-4.2} ${toX+1.1},${toY-1.1} ${toX+4.2},${toY} ${toX+1.1},${toY+1.1} ${toX},${toY+4.2} ${toX-1.1},${toY+1.1} ${toX-4.2},${toY} ${toX-1.1},${toY-1.1}" fill="#ffffff" opacity="0.95"/>`;
 }else if(kind==='cyclone'){
  const r=Math.max(11,Math.min(25,radius));
  html=
   `<circle class="ct-vfx-vortex" cx="${toX}" cy="${toY}" r="${r}" stroke="#6ee7b7" stroke-width="0.7" stroke-dasharray="9 5"/>`+
   `<circle class="ct-vfx-vortex" cx="${toX}" cy="${toY}" r="${r*0.64}" stroke="#fde047" stroke-width="0.6" stroke-dasharray="6 4"/>`+
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="${r*1.08}" stroke="#d1fae5" stroke-width="0.38"/>`;
 }else if(kind==='star'||kind==='interrupt'){
  const col=kind==='interrupt'?'#ffe066':'#93c5fd';
  const r=kind==='interrupt'?20:Math.max(12,radius);
  html=
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="${r}" stroke="${col}" stroke-width="0.8"/>`+
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="${r*0.58}" stroke="#fff7cc" stroke-width="0.45"/>`+
   `<polygon class="ct-vfx-star" points="${toX},${toY-9.5} ${toX+2.1},${toY-2.1} ${toX+9.5},${toY} ${toX+2.1},${toY+2.1} ${toX},${toY+9.5} ${toX-2.1},${toY+2.1} ${toX-9.5},${toY} ${toX-2.1},${toY-2.1}" fill="${col}" opacity="0.94"/>`;
 }else if(kind==='slam'){
  const r=Math.max(14,radius);
  html=
   `<ellipse class="ct-vfx-ring" cx="${toX}" cy="${toY+4}" rx="${r}" ry="${r*0.48}" stroke="#fbbf24" stroke-width="0.95"/>`+
   `<ellipse class="ct-vfx-ring" cx="${toX}" cy="${toY+4}" rx="${r*0.62}" ry="${r*0.3}" stroke="#fffbeb" stroke-width="0.48"/>`;
 }else if(kind==='sand'){
  const r=Math.max(13,radius);
  html=
   `<circle class="ct-vfx-vortex" cx="${toX}" cy="${toY}" r="${r}" stroke="#f59e0b" stroke-width="1.0" stroke-dasharray="5 4"/>`+
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="${r*0.7}" stroke="#fde68a" stroke-width="0.7" stroke-dasharray="3 4"/>`;
 }else if(kind==='beam'){
  const dx=toX-fromX,dy=toY-fromY,len=Math.hypot(dx,dy)||1;
  const ex=fromX+(dx/len)*105,ey=fromY+(dy/len)*105;
  html=
   `<line class="ct-vfx-beam" x1="${fromX}" y1="${fromY}" x2="${ex}" y2="${ey}" stroke="rgba(56,189,248,0.52)" stroke-width="2.4"/>`+
   `<line class="ct-vfx-beam" x1="${fromX}" y1="${fromY}" x2="${ex}" y2="${ey}" stroke="#f0f9ff" stroke-width="0.7"/>`+
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="10" stroke="#7dd3fc" stroke-width="0.6"/>`;
 }else if(kind==='fire'){
  const r=Math.max(12,radius);
  html=
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="${r}" stroke="#f97316" stroke-width="0.95"/>`+
   `<circle class="ct-vfx-star" cx="${toX}" cy="${toY}" r="${r*0.44}" fill="rgba(251,146,60,0.55)"/>`+
   `<circle class="ct-vfx-mote" cx="${toX-4}" cy="${toY-3}" r="1.2" fill="#fef08a"/>`+
   `<circle class="ct-vfx-mote" cx="${toX+5}" cy="${toY-4}" r="1.4" fill="#fb923c"/>`+
   `<circle class="ct-vfx-mote" cx="${toX}" cy="${toY-7}" r="1.0" fill="#ffffff"/>`;
 }else if(kind==='dart'){
  html=
   `<line class="ct-vfx-beam" x1="${fromX}" y1="${fromY}" x2="${toX+8}" y2="${toY}" stroke="#a5f3fc" stroke-width="0.95"/>`+
   `<line class="ct-vfx-beam" x1="${fromX}" y1="${fromY-2.2}" x2="${toX+6}" y2="${toY-2.2}" stroke="#ffffff" stroke-width="0.4"/>`+
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="8" stroke="#67e8f9" stroke-width="0.6"/>`;
 }else if(kind==='heal'){
  html=
   `<circle class="ct-vfx-ring" cx="${toX}" cy="${toY}" r="11" stroke="#6ee7b7" stroke-width="0.7"/>`+
   `<circle class="ct-vfx-mote" cx="${toX-5}" cy="${toY}" r="1.0" fill="#a7f3d0"/>`+
   `<circle class="ct-vfx-mote" cx="${toX+5}" cy="${toY-2}" r="1.2" fill="#fde68a"/>`+
   `<circle class="ct-vfx-mote" cx="${toX}" cy="${toY-6}" r="1.1" fill="#ffffff"/>`;
 }else if(kind==='enemy_aoe'){
  html=
   `<path class="ct-vfx-slash" d="M 86 20 Q 50 48 12 82" stroke="rgba(239,68,68,0.65)" stroke-width="1.6"/>`+
   `<path class="ct-vfx-slash" d="M 84 18 Q 48 46 10 78" stroke="#fecaca" stroke-width="0.55"/>`+
   `<circle class="ct-vfx-ring" cx="24" cy="56" r="22" stroke="#f87171" stroke-width="0.85"/>`;
 }
 g.innerHTML=html;
 svg.appendChild(g);
 setTimeout(()=>g.remove(),760);
}

function showCtComboCutin(techName,cutinKey,leadHeroId){
 if(leadHeroId&&scoreEngine?.playMotif){
  try{scoreEngine.playMotif(leadHeroId);}catch{}
 }
 const overlay=$('ct-combo-cutin');
 const img=$('ct-combo-cutin-img');
 const ban=$('ct-combo-cutin-banner');
 if(!overlay||!img||!ban)return;
 const resolvedKey=(cutinKey&&hasAsset(cutinKey))?cutinKey:(promoPortraitFor(leadHeroId)||castOf(leadHeroId).portrait||'dual-echoing-gale.webp');
 img.src=asset(resolvedKey);
 ban.textContent=`✦ ${String(techName||'COMBO TECH').toUpperCase()} ✦`;
 overlay.hidden=false;
 ctUi.cutinActive=true;
 if(ctUi.cutinTimer)clearTimeout(ctUi.cutinTimer);
 const dur=reduced.matches?260:Math.round(880/ctSpeedMultiplier());
 ctUi.cutinTimer=setTimeout(()=>{
  overlay.hidden=true;
  ctUi.cutinActive=false;
  ctUi.cutinTimer=null;
 },dur);
}

function ctTargetsForPending(){
 if(!ctBattle||!ctUi.pendingAction)return [];
 const {kind,spec}=ctUi.pendingAction;
 if(kind==='attack')return livingEnemies(ctBattle);
 if(kind==='item'){
  const item=CT_ITEMS[ctUi.pendingAction.itemId||'herb'];
  return (item?.includeKO&&ctBattle.defeatMode==='guardian')?ctBattle.heroes:livingHeroes(ctBattle);
 }
 if(!spec)return livingEnemies(ctBattle);
 if(spec.shape==='single_lantern')return ctBattle.lanterns;
 if(spec.targetSide==='ally')return (spec.includeKO&&ctBattle.defeatMode==='guardian')?ctBattle.heroes:livingHeroes(ctBattle);
 return livingEnemies(ctBattle);
}

function renderCtAoeSvg(){
 const svg=$('ct-aoe-svg');
 if(!svg)return;
 const parts=[];
 // Always show Metal Beak / boss crimson telegraph charge aura while active!
 if(ctBattle){
  for(const e of ctBattle.enemies){
   if(!e.ko&&e.telegraph){
    parts.push(`<circle class="ct-vfx-telegraph-pulse" cx="${e.bx}" cy="${e.by}" r="14"/>`);
    parts.push(`<line x1="${e.bx}" y1="${e.by}" x2="22" y2="52" stroke="rgba(248,113,113,0.45)" stroke-width="0.9" stroke-dasharray="2.5 2"/>`);
   }
  }
 }
 if(ctBattle&&ctUi.menu==='target'&&ctUi.pendingAction){
  const hero=ctBattle.heroes.find(h=>h.id===ctUi.activeActorId);
  const {kind,spec}=ctUi.pendingAction;
  const shape=kind==='attack'?'single':(spec?.shape||'single');
  const pool=ctTargetsForPending();
  const anchor=pool.find(t=>t.id===ctUi.aimTargetId)||pool[0];
  if(anchor){
   if(shape==='circle'){
    const r=Number(spec?.radius||22);
    parts.push(`<circle cx="${anchor.bx}" cy="${anchor.by}" r="${r}" fill="rgba(255,196,74,0.18)" stroke="#ffe07c" stroke-width="0.65" stroke-dasharray="2.4 1.6"/>`);
    parts.push(`<circle cx="${anchor.bx}" cy="${anchor.by}" r="2.2" fill="#ffe07c"/>`);
   }else if(shape==='line'&&hero){
    const dx=anchor.bx-hero.bx,dy=anchor.by-hero.by;
    const len=Math.hypot(dx,dy)||1;
    const ex=hero.bx+(dx/len)*105,ey=hero.by+(dy/len)*105;
    const w=Number(spec?.width||16);
    parts.push(`<line x1="${hero.bx}" y1="${hero.by}" x2="${ex}" y2="${ey}" stroke="rgba(120,214,255,0.28)" stroke-width="${w}" stroke-linecap="round"/>`);
    parts.push(`<line x1="${hero.bx}" y1="${hero.by}" x2="${ex}" y2="${ey}" stroke="#93e6ff" stroke-width="0.85" stroke-dasharray="3 2"/>`);
   }else if(shape==='all_enemies'){
    parts.push(`<rect x="44" y="10" width="52" height="80" rx="6" fill="rgba(255,144,82,0.12)" stroke="#ffb86c" stroke-width="0.65" stroke-dasharray="3 2"/>`);
   }else if(shape==='all_allies'){
    parts.push(`<rect x="4" y="12" width="38" height="76" rx="6" fill="rgba(110,231,183,0.14)" stroke="#6ee7b7" stroke-width="0.65" stroke-dasharray="3 2"/>`);
   }else{
    parts.push(`<circle cx="${anchor.bx}" cy="${anchor.by}" r="7.5" fill="rgba(255,224,124,0.16)" stroke="#ffe07c" stroke-width="0.7"/>`);
   }
  }
 }
 const nextHtml=parts.join('');
 if(svg.innerHTML!==nextHtml)svg.innerHTML=nextHtml;
}

function renderCtActors(){
 const host=$('ct-actors');
 if(!host||!ctBattle)return;
 const hero=ctBattle.heroes.find(h=>h.id===ctUi.activeActorId);
 let aoeHitIds=new Set();
 if(ctUi.menu==='target'&&ctUi.pendingAction){
  if(ctUi.pendingAction.kind==='attack'){
   if(ctUi.aimTargetId)aoeHitIds.add(ctUi.aimTargetId);
  }else if(ctUi.pendingAction.kind==='item'){
   if(ctUi.aimTargetId)aoeHitIds.add(ctUi.aimTargetId);
  }else if(ctUi.pendingAction.spec){
   const hitList=targetsInArea(ctBattle,hero,ctUi.pendingAction.spec,ctUi.aimTargetId);
   aoeHitIds=new Set(hitList.map(t=>t.id));
  }
 }

 const allEntities=[
  ...ctBattle.heroes.map(h=>({kind:'hero',u:h})),
  ...ctBattle.lanterns.map(l=>({kind:'lantern',u:l})),
  ...ctBattle.enemies.map(e=>({kind:'enemy',u:e}))
 ];

 const wantedIds=new Set(allEntities.map(x=>x.u.id));
 for(const child of [...host.children]){
  if(!wantedIds.has(child.dataset.ctId))child.remove();
 }

 const foesAlive=livingEnemies(ctBattle);
 const heroesAlive=livingHeroes(ctBattle);
 const avgEnemyX=foesAlive.length?foesAlive.reduce((s,e)=>s+e.bx,0)/foesAlive.length:70;
 const avgHeroX=heroesAlive.length?heroesAlive.reduce((s,h)=>s+h.bx,0)/heroesAlive.length:25;

 for(const {kind,u} of allEntities){
  let el=host.querySelector(`.ct-actor[data-ct-id="${u.id}"]`);
  if(!el){
   el=document.createElement('div');
   el.className='ct-actor';
   el.dataset.ctId=u.id;
   el.innerHTML=
    '<div class="ct-target-tag"><div class="ct-target-arrow">▼</div><div class="ct-target-pill"><div class="ct-target-name"></div><div class="ct-mini-hp"><b></b></div></div></div>'+
    '<div class="ct-actor-badges"></div>'+
    '<div class="ct-ground-shadow" aria-hidden="true"></div>'+
    '<div class="ct-turn-ring" aria-hidden="true"></div>'+
    '<div class="ct-sprite-wrap"></div>';
   el.addEventListener('mouseenter',()=>{
    if(ctUi.menu==='target'&&ctTargetsForPending().some(t=>t.id===u.id)){
     ctUi.aimTargetId=u.id;
     renderCtAoeSvg();
     renderCtTargetPanel();
    }
   });
   el.addEventListener('click',()=>{
    if(!ctBattle||ctBattle.status!=='playing'||ctUi.cutinActive)return;
    if(ctUi.menu==='target'){
     const valid=ctTargetsForPending().some(t=>t.id===u.id);
     if(valid){
      ctUi.aimTargetId=u.id;
      confirmCtTargetAction();
     }
     return;
    }
    if(kind==='hero'&&!u.ko&&u.atb>=100){
     ctUi.activeActorId=u.id;
     ctUi.menu='root';
     ctUi.pendingAction=null;
     ctUi.uiDirty=true;
     sfx.tick();
     renderCtBottomHud();
    }else if(kind==='enemy'&&!u.ko&&ctUi.activeActorId&&ctUi.menu==='root'){
     performCtHeroAction({heroId:ctUi.activeActorId,kind:'attack',targetId:u.id});
    }
   });
   host.appendChild(el);
  }

  const hPx=ctActorHeightPx(kind,u);
  el.style.setProperty('--ct-h',hPx+'px');
  if(!el.classList.contains('is-dashing')){
   el.style.left=u.bx+'%';
   el.style.top=u.by+'%';
   el.style.zIndex=String(Math.max(2,Math.round(u.by)));
  }

  // Dynamic Chrono Trigger facing: heroes face toward enemy pack (right), enemies face toward heroes (left)!
  const faceRight=kind==='hero'?(avgEnemyX>=u.bx):(avgHeroX>u.bx);
  el.classList.toggle('is-face-right',faceRight);
  el.classList.toggle('is-face-left',!faceRight);
  el.classList.toggle('is-hero',kind==='hero');
  el.classList.toggle('is-enemy',kind==='enemy'&&!u.isBrazier);
  el.classList.toggle('is-boss',Boolean(u.boss||u.id==='metal_beak'));
  el.classList.toggle('is-brazier',Boolean(u.isBrazier));
  el.classList.toggle('is-lantern',kind==='lantern');
  el.classList.toggle('is-ko',Boolean(u.ko));
  el.classList.toggle('is-ready-active',kind==='hero'&&u.id===ctUi.activeActorId&&u.atb>=100&&!u.ko);

  const isTargetable=ctUi.menu==='target'?ctTargetsForPending().some(t=>t.id===u.id):(kind==='enemy'&&!u.ko&&Boolean(ctUi.activeActorId));
  el.classList.toggle('is-selectable',isTargetable);
  el.classList.toggle('is-aimed',ctUi.menu==='target'&&ctUi.aimTargetId===u.id);
  el.classList.toggle('is-in-aoe',ctUi.menu==='target'&&aoeHitIds.has(u.id));

  // Sprite or Orb
  const wrap=el.querySelector('.ct-sprite-wrap');
  if(u.isBrazier){
   if(!wrap.querySelector('.ct-brazier-orb'))wrap.innerHTML='<div class="ct-brazier-orb" title="Fleck Brazier">❖</div>';
  }else if(kind==='lantern'){
   let orb=wrap.querySelector('.ct-lantern-orb');
   if(!orb){wrap.innerHTML='<div class="ct-lantern-orb">🔥</div>';orb=wrap.querySelector('.ct-lantern-orb');}
   orb.classList.toggle('is-snuffed',!u.lit);
   orb.textContent=u.lit?'🔥':'○';
  }else{
   const spKey=kind==='hero'?ctHeroBattleSprite(u):ctEnemyBattleSprite(u);
   const url=asset(spKey);
   let img=wrap.querySelector('img');
   if(!img){img=document.createElement('img');img.alt=u.name||'';wrap.innerHTML='';wrap.appendChild(img);}
   if(img.dataset.spKey!==spKey){img.dataset.spKey=spKey;img.src=url;}
  }

  // Floating target tag (hidden unless aimed, hovered, recently hit, or objective!)
  const nameTag=el.querySelector('.ct-target-name');
  const hpFill=el.querySelector('.ct-mini-hp>b');
  if(nameTag)nameTag.textContent=kind==='lantern'?(u.lit?u.name:`${u.name} (OUT)`):`${u.name} ${u.hp}/${u.maxHp}`;
  const pct=Math.max(0,Math.min(100,Math.round(((u.hp||0)/Math.max(1,u.maxHp||1))*100)));
  if(hpFill)hpFill.style.width=pct+'%';

  // Status badges (only active statuses — NO READY clutter floating over heroes!)
  const badges=[];
  if(u.ironMask&&!u.ko)badges.push('<span class="ct-badge is-mask">IRON MASK</span>');
  if(u.telegraph&&!u.ko)badges.push(`<span class="ct-badge is-telegraph">⚠ ${u.telegraph.name} ${u.telegraph.secLeft.toFixed(1)}s</span>`);
  if(u.stunSec>0&&!u.ko)badges.push(`<span class="ct-badge is-stun">STUN ${u.stunSec.toFixed(1)}s</span>`);
  if(u.burnSec>0&&!u.ko)badges.push('<span class="ct-badge is-burn">BURN</span>');
  if(u.shieldHits>0&&!u.ko)badges.push('<span class="ct-badge">SHIELD</span>');
  const badgeBox=el.querySelector('.ct-actor-badges');
  const bHtml=badges.join('');
  if(badgeBox&&badgeBox.innerHTML!==bHtml)badgeBox.innerHTML=bHtml;
 }
}

function renderCtPartyRows(){
 const host=$('ct-party-rows');
 if(!host||!ctBattle)return;
 for(const h of ctBattle.heroes){
  let row=host.querySelector(`.ct-party-row[data-hero-id="${h.id}"]`);
  if(!row){
   row=document.createElement('div');
   row.className='ct-party-row';
   row.dataset.heroId=h.id;
   row.innerHTML=
    `<div class="ct-p-name"></div>`+
    `<div class="ct-p-hp"></div>`+
    `<div class="ct-p-mp"></div>`+
    `<div class="ct-atb-wrap"><div class="ct-atb-bar"><b class="ct-atb-fill"></b></div><span class="ct-atb-st"></span></div>`;
   row.addEventListener('click',()=>{
    if(!ctBattle||ctBattle.status!=='playing')return;
    if(ctUi.menu==='target'&&ctTargetsForPending().some(t=>t.id===h.id)){
     ctUi.aimTargetId=h.id;
     confirmCtTargetAction();
     return;
    }
    if(!h.ko&&h.atb>=100){
     ctUi.activeActorId=h.id;
     ctUi.menu='root';
     ctUi.pendingAction=null;
     ctUi.uiDirty=true;
     sfx.tick();
     renderCtBottomHud();
    }
   });
   host.appendChild(row);
  }
  const isReady=!h.ko&&h.atb>=100&&h.stunSec<=0;
  row.classList.toggle('is-ready',isReady);
  row.classList.toggle('is-selected-actor',isReady&&ctUi.activeActorId===h.id);
  row.classList.toggle('is-ko',Boolean(h.ko));
  row.querySelector('.ct-p-name').textContent=h.name;
  const hpPct=Math.max(0,Math.min(100,Math.round((h.hp/Math.max(1,h.maxHp))*100)));
  const hpBox=row.querySelector('.ct-p-hp');
  hpBox.classList.toggle('is-low',hpPct<=30);
  hpBox.textContent=`${h.hp}/${h.maxHp}`;
  row.querySelector('.ct-p-mp').textContent=`${h.mp}/${h.maxMp}`;
  const atbPct=Math.max(0,Math.min(100,Math.round(h.atb)));
  row.querySelector('.ct-atb-fill').style.width=atbPct+'%';
  row.querySelector('.ct-atb-st').textContent=h.ko?'DOWN':h.stunSec>0?'STUN':isReady?'READY':`${atbPct}%`;
 }
}

function renderCtTechPanel(hero){
 const list=$('ct-tech-list');
 if(!list||!hero||!ctBattle)return;
 for(const tab of document.querySelectorAll('#ct-tech-panel .ct-tech-tab')){
  tab.classList.toggle('is-active',tab.dataset.cttab===ctUi.techTab);
 }
 list.innerHTML='';
 if(ctUi.techTab==='single'){
  const ids=(hero.techs||hero.spells||[]).filter(id=>CT_TECHS[id]);
  if(!ids.length){
   list.innerHTML='<div class="ct-sub-empty">No Single Techs learned yet.</div>';
   return;
  }
  for(const id of ids){
   const spec=CT_TECHS[id];
   const okMp=hero.mp>=(spec.mp||0);
   const okLantern=!spec.relight||ctBattle.lanterns.some(l=>!l.lit);
   const enabled=okMp&&okLantern;
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='ct-sub-item';
   btn.disabled=!enabled;
   btn.title=spec.desc||'';
   btn.innerHTML=`<span>${spec.name}</span><span class="ct-sub-shape">${spec.shape.replace('_',' ')}</span><span class="ct-sub-mp">${spec.mp||0} MP</span>`;
   btn.addEventListener('click',()=>{
    if(!enabled)return;
    sfx.tick();
    beginCtTargetSelect({kind:'tech',techId:id,spec});
   });
   list.appendChild(btn);
  }
 }else if(ctUi.techTab==='dual'){
  const duals=availableDualTechsFor(ctBattle,hero);
  if(!duals.length){
   list.innerHTML='<div class="ct-sub-empty">No Dual Techs for this active trio.</div>';
   return;
  }
  for(const d of duals){
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='ct-sub-item';
   btn.disabled=!d.ready;
   const partnerName=castOf(d.partnerId).name||d.partnerId;
   const statusTag=d.ready?`${d.mpCost} MP ea`:(d.reason==='partner-atb'?`${partnerName} ATB`:d.reason==='low-mp'?'LOW MP':'UNAVAILABLE');
   btn.title=`${d.desc||''} (with ${partnerName})`;
   btn.innerHTML=`<span>✦ ${d.name} <small style="opacity:.8">(${partnerName})</small></span><span class="ct-sub-shape">${d.shape.replace('_',' ')}</span><span class="ct-sub-mp">${statusTag}</span>`;
   btn.addEventListener('click',()=>{
    if(!d.ready)return;
    sfx.tick();
    beginCtTargetSelect({kind:'dual',techId:d.id,spec:d});
   });
   list.appendChild(btn);
  }
 }else{
  const triples=availableTripleTechsFor(ctBattle,hero);
  if(!triples.length){
   list.innerHTML='<div class="ct-sub-empty">Unlock Band of Four, Hearth &amp; Star, or Ember Echelon to unleash Triple/Quad Techs!</div>';
   return;
  }
  for(const t of triples){
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='ct-sub-item';
   btn.disabled=!t.ready;
   const statusTag=t.ready?(t.kind==='quad'?'3/1 MP':`${t.mpCost} MP ea`):(t.reason==='party-atb'?'WAIT ALL ATB':'LOW MP');
   btn.title=t.desc||'';
   btn.innerHTML=`<span>★ ${t.name}</span><span class="ct-sub-shape">${t.shape.replace('_',' ')}</span><span class="ct-sub-mp">${statusTag}</span>`;
   btn.addEventListener('click',()=>{
    if(!t.ready)return;
    sfx.tick();
    beginCtTargetSelect({kind:'triple',techId:t.id,spec:t});
   });
   list.appendChild(btn);
  }
 }
}

function renderCtItemPanel(hero){
 const list=$('ct-item-list');
 if(!list||!hero)return;
 const counts={};
 for(const id of (hero.items||[]))counts[id]=(counts[id]||0)+1;
 const entries=Object.entries(counts).filter(([id,n])=>n>0&&CT_ITEMS[id]);
 list.innerHTML='';
 if(!entries.length){
  list.innerHTML='<div class="ct-sub-empty">No items in pouch.</div>';
  return;
 }
 for(const [id,n] of entries){
  const spec=CT_ITEMS[id];
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='ct-sub-item';
  btn.title=spec.desc||'';
  btn.innerHTML=`<span>${spec.name}</span><span class="ct-sub-shape">×${n}</span><span class="ct-sub-mp">${spec.heal?`+${spec.heal} HP`:`+${spec.mpHeal||0} MP`}</span>`;
  btn.addEventListener('click',()=>{
   sfx.tick();
   beginCtTargetSelect({kind:'item',itemId:id,spec});
  });
  list.appendChild(btn);
 }
}

function renderCtTargetPanel(){
 const panel=$('ct-target-panel');
 const title=$('ct-target-title');
 const desc=$('ct-target-desc');
 const list=$('ct-target-list');
 if(!panel||!list||!ctUi.pendingAction||!ctBattle)return;
 const hero=ctBattle.heroes.find(h=>h.id===ctUi.activeActorId);
 const {kind,spec}=ctUi.pendingAction;
 const pool=ctTargetsForPending();
 if(!pool.some(t=>t.id===ctUi.aimTargetId))ctUi.aimTargetId=pool[0]?.id||null;

 const hitTargets=(kind==='attack'||kind==='item')
  ?(pool.find(t=>t.id===ctUi.aimTargetId)?[pool.find(t=>t.id===ctUi.aimTargetId)]:[])
  :targetsInArea(ctBattle,hero,spec,ctUi.aimTargetId);

 const label=kind==='attack'?'Talon Strike':(spec?.name||'Action');
 title.textContent=`Aim ${label} · Hits ${hitTargets.length} ${spec?.targetSide==='ally'?'ally':'target'}${hitTargets.length===1?'':'s'}`;
 desc.textContent=spec?.desc||'Click a target on the battlefield or below (Enter confirms, Esc cancels).';
 list.innerHTML='';
 for(const t of pool){
  const chip=document.createElement('button');
  chip.type='button';
  chip.className='ct-target-chip'+(t.id===ctUi.aimTargetId?' is-aimed':'');
  chip.textContent=t.isLantern?`${t.name} (${t.lit?'LIT':'OUT'})`:`${t.name} (${t.hp}/${t.maxHp})`;
  chip.addEventListener('mouseenter',()=>{
   ctUi.aimTargetId=t.id;
   renderCtAoeSvg();
   renderCtActors();
   renderCtTargetPanel();
  });
  chip.addEventListener('click',()=>{
   ctUi.aimTargetId=t.id;
   confirmCtTargetAction();
  });
  list.appendChild(chip);
 }
}

function renderCtBottomHud(){
 if(!ctBattle)return;
 const ready=readyHeroes(ctBattle);
 if(ctUi.activeActorId&&!ready.some(h=>h.id===ctUi.activeActorId)){
  ctUi.activeActorId=ready[0]?.id||null;
  ctUi.menu='root';
  ctUi.pendingAction=null;
  ctUi.aimTargetId=null;
 }else if(!ctUi.activeActorId&&ready.length){
  ctUi.activeActorId=ready[0].id;
  ctUi.menu='root';
 }

 const hero=ctBattle.heroes.find(h=>h.id===ctUi.activeActorId)||null;
 const actorName=$('ct-actor-name');
 const switchBtn=$('ct-switch-ready');
 const backBtn=$('ct-cmd-back');
 const rootBox=$('ct-root-cmds');
 const techPanel=$('ct-tech-panel');
 const itemPanel=$('ct-item-panel');
 const targetPanel=$('ct-target-panel');
 const fleeBtn=$('ct-cmd-flee');

 if(actorName){
  actorName.textContent=hero?`▸ ${hero.name.toUpperCase()} · READY`:'Charging ATB…';
 }
 if(switchBtn)switchBtn.hidden=ready.length<2;
 if(backBtn)backBtn.hidden=(ctUi.menu==='root'||!hero);
 if(fleeBtn)fleeBtn.disabled=!ctBattle.canFlee||!hero;

 const canAct=Boolean(hero);
 for(const b of rootBox?.querySelectorAll('button')||[]){
  if(b.dataset.ctcmd==='flee')b.disabled=!canAct||!ctBattle.canFlee;
  else b.disabled=!canAct;
 }

 if(rootBox)rootBox.hidden=(ctUi.menu!=='root');
 if(techPanel)techPanel.hidden=(ctUi.menu!=='tech');
 if(itemPanel)itemPanel.hidden=(ctUi.menu!=='item');
 if(targetPanel)targetPanel.hidden=(ctUi.menu!=='target');

 if(hero&&ctUi.menu==='tech')renderCtTechPanel(hero);
 if(hero&&ctUi.menu==='item')renderCtItemPanel(hero);
 if(hero&&ctUi.menu==='target')renderCtTargetPanel();

 renderCtPartyRows();
 renderCtAoeSvg();
 updateCtObjectivePill();
}

function beginCtTargetSelect(action){
 ctUi.pendingAction=action;
 const pool=ctTargetsForPending();
 if(!pool.length)return;
 // Immediate execute for all_allies / self if desired, or show preview first
 ctUi.menu='target';
 ctUi.aimTargetId=pool[0].id;
 ctUi.uiDirty=true;
 renderCtBottomHud();
 renderCtActors();
}

function confirmCtTargetAction(){
 if(!ctBattle||!ctUi.activeActorId||!ctUi.pendingAction)return;
 const actObj={
  heroId:ctUi.activeActorId,
  kind:ctUi.pendingAction.kind,
  techId:ctUi.pendingAction.techId||null,
  itemId:ctUi.pendingAction.itemId||null,
  targetId:ctUi.aimTargetId
 };
 performCtHeroAction(actObj);
}

function handleCtEvents(events){
 if(!Array.isArray(events)||!ctBattle)return;
 for(const ev of events){
  const actor=[...ctBattle.heroes,...ctBattle.enemies].find(u=>u.id===ev.actorId);
  if(ev.type==='attack'){
   const tgt=ctBattle.enemies.find(e=>e.id===ev.targetId);
   if(tgt){
    setCtActorPose(ev.actorId,'attack',380);
    choreographCtStrike(ev.actorId,tgt.bx,tgt.by,{leap:false,fromEnemy:false});
    spawnCtVfx('slash',{fromX:actor?.bx??22,fromY:actor?.by??50,toX:tgt.bx,toY:tgt.by});
    if(ev.hit){
     markCtRecentlyHit(tgt.id);
     pulseCtActorAnim(tgt.id,'is-hit-shake',280);
     pulseCtStageShake(Boolean(ev.crit||ev.maskBroken));
     sfx.hit?.(ev.crit);
     spawnCtPopup(tgt.bx,tgt.by,ev.crit?`${ev.dmg}!`:String(ev.dmg),ev.crit?'crit':'dmg');
     if(ev.maskBroken){
      sfx.interrupt?.();
      flashCtScreen('gold');
      spawnCtVfx('interrupt',{toX:tgt.bx,toY:tgt.by});
      setCtBanner('✦ METAL BEAK’S IRON MASK SHATTERS! ✦','combo',2800);
      spawnCtPopup(tgt.bx,tgt.by-10,'MASK SHATTERED!','crit');
     }else if(ev.maskBlocked){
      spawnCtPopup(tgt.bx,tgt.by-10,'IRON MASK ½','info');
     }
    }else{
     sfx.miss?.();
     spawnCtPopup(tgt.bx,tgt.by,'MISS','miss');
    }
   }
  }else if(ev.type==='tech'||ev.type==='dual'||ev.type==='triple'){
   const spec=ev.type==='dual'?CT_DUAL_TECHS[ev.techId]:ev.type==='triple'?CT_TRIPLE_TECHS[ev.techId]:CT_TECHS[ev.techId];
   const vfxKind=ctVfxKindForTech(ev.techId,spec);
   const firstHit=(ev.hits||[])[0];
   const primaryTarget=firstHit?[...ctBattle.enemies,...ctBattle.heroes,...ctBattle.lanterns].find(u=>u.id===firstHit.targetId):null;
   const tx=primaryTarget?.bx??72,ty=primaryTarget?.by??50;

   for(const pid of (ev.participants||[ev.actorId]))setCtActorPose(pid,'skill',460);
   if(ev.type==='dual'||ev.type==='triple'){
    choreographCtCombo(ev.participants||[ev.actorId],tx,ty);
    flashCtScreen(vfxKind==='beam'?'cyan':'gold');
    pulseCtStageShake(true);
    sfx.combo?.();
    showCtComboCutin(ev.techName,ev.cutin,ev.actorId);
    setCtBanner(ev.techName,'combo',2200);
   }else{
    if(vfxKind==='slam'||vfxKind==='dart'||vfxKind==='fire'){
     choreographCtStrike(ev.actorId,tx,ty,{leap:vfxKind==='slam'});
    }else{
     pulseCtActorAnim(ev.actorId,'is-lunge-right',320);
    }
    if(vfxKind==='cyclone')sfx.cyclone?.();
    else if(vfxKind==='fire')sfx.fire?.();
    else if(vfxKind==='slam'){sfx.heavyImpact?.();pulseCtStageShake(true);}
    else if(vfxKind==='beam'||vfxKind==='dart')sfx.beam?.();
    else if(vfxKind==='heal')sfx.heal?.();
    else if(vfxKind==='star')sfx.echo?.();
    else sfx.magic?.();
    setCtBanner(ev.techName,'normal',1500);
   }

   // Fire signature animated SVG Spell VFX at target(s)
   if(primaryTarget){
    spawnCtVfx(vfxKind,{fromX:actor?.bx??22,fromY:actor?.by??50,toX:tx,toY:ty,radius:Number(spec?.radius||20)});
   }
   for(const h of (ev.hits||[])){
    const target=[...ctBattle.enemies,...ctBattle.heroes,...ctBattle.lanterns].find(u=>u.id===h.targetId);
    if(!target)continue;
    if(target!==primaryTarget&&(vfxKind==='heal'||vfxKind==='star'||vfxKind==='fire'||ev.type==='dual'||ev.type==='triple')){
     spawnCtVfx(vfxKind,{fromX:actor?.bx??22,fromY:actor?.by??50,toX:target.bx,toY:target.by,radius:14});
    }
    if(h.relit){
     flashCtScreen('gold');
     spawnCtVfx('heal',{toX:target.bx,toY:target.by});
     spawnCtPopup(target.bx,target.by,'RELIT!','heal');
    }else if(h.revived){
     spawnCtVfx('heal',{toX:target.bx,toY:target.by});
     spawnCtPopup(target.bx,target.by,'REVIVED!','heal');
    }else if(h.heal>0){
     spawnCtPopup(target.bx,target.by,`+${h.heal}`,'heal');
    }else if(h.hit){
     markCtRecentlyHit(target.id);
     pulseCtActorAnim(target.id,'is-hit-shake',300);
     if(h.crit)pulseCtStageShake(false);
     spawnCtPopup(target.bx,target.by,h.crit?`${h.dmg}!`:String(h.dmg),h.crit?'crit':'dmg');
     if(h.interrupted){
      sfx.interrupt?.();
      flashCtScreen('gold');
      pulseCtStageShake(true);
      spawnCtVfx('interrupt',{toX:target.bx,toY:target.by});
      setCtBanner(`⚡ ${target.name} — INTERRUPTED! ⚡`,'combo',2400);
      spawnCtPopup(target.bx,target.by-12,'⚡ INTERRUPTED! ⚡','crit');
     }
     if(h.maskBroken){
      sfx.interrupt?.();
      flashCtScreen('gold');
      spawnCtVfx('interrupt',{toX:target.bx,toY:target.by});
      setCtBanner('✦ IRON MASK SHATTERED! ✦','combo',2400);
      spawnCtPopup(target.bx,target.by-10,'MASK SHATTERED!','crit');
     }
    }else if(h.hit===false){
     spawnCtPopup(target.bx,target.by,'MISS','miss');
    }
   }
  }else if(ev.type==='item'){
   const target=ctBattle.heroes.find(h=>h.id===ev.targetId);
   sfx.heal?.();
   if(target){
    spawnCtVfx('heal',{toX:target.bx,toY:target.by});
    if(ev.revived)spawnCtPopup(target.bx,target.by,'REVIVED!','heal');
    else if(ev.heal)spawnCtPopup(target.bx,target.by,`+${ev.heal} HP`,'heal');
    else if(ev.mpHeal)spawnCtPopup(target.bx,target.by,`+${ev.mpHeal} MP`,'info');
   }
   setCtBanner(CT_ITEMS[ev.itemId]?.name||'Item','normal',1300);
  }else if(ev.type==='boss_phase'){
   sfx.warn?.();
   flashCtScreen('crimson');
   pulseCtStageShake(true);
   setCtBanner('⚠ IRON SWOOP INCOMING — STUN TO INTERRUPT!','warn',4000);
   const mb=ctBattle.enemies.find(e=>e.id===ev.actorId);
   if(mb)spawnCtPopup(mb.bx,mb.by,'⚠ IRON SWOOP!','crit');
  }else if(ev.type==='enemy_attack'){
   const tgt=ctBattle.heroes.find(h=>h.id===ev.targetId);
   if(tgt){
    setCtActorPose(ev.actorId,'attack',380);
    choreographCtStrike(ev.actorId,tgt.bx,tgt.by,{fromEnemy:true});
    spawnCtVfx('enemy_slash',{fromX:actor?.bx??72,fromY:actor?.by??50,toX:tgt.bx,toY:tgt.by});
    if(ev.blocked){
     spawnCtPopup(tgt.bx,tgt.by,'SHIELDED!','info');
    }else if(ev.hit){
     setCtActorPose(tgt.id,'hurt',300);
     pulseCtActorAnim(tgt.id,'is-hit-shake',280);
     pulseCtStageShake(Boolean(ev.crit));
     sfx.hit?.(ev.crit);
     spawnCtPopup(tgt.bx,tgt.by,`-${ev.dmg}`,'dmg');
    }else{
     sfx.miss?.();
     spawnCtPopup(tgt.bx,tgt.by,'EVADE','miss');
    }
   }
  }else if(ev.type==='enemy_aoe'){
   setCtActorPose(ev.actorId,'attack',460);
   pulseCtActorAnim(ev.actorId,'is-lunge-left',360);
   flashCtScreen('crimson');
   pulseCtStageShake(true);
   spawnCtVfx('enemy_aoe',{});
   setCtBanner(ev.techName||'IRON SWOOP!','warn',2100);
   sfx.heavyImpact?.();
   for(const h of (ev.hits||[])){
    const tgt=ctBattle.heroes.find(u=>u.id===h.targetId);
    if(tgt){
     setCtActorPose(tgt.id,'hurt',320);
     pulseCtActorAnim(tgt.id,'is-hit-shake',320);
     spawnCtPopup(tgt.bx,tgt.by,(h.blocked||h.blockedByWard)?'SHIELD!':`-${h.dmg}`,(h.blocked||h.blockedByWard)?'info':'crit');
    }
   }
  }else if(ev.type==='enemy_heal'){
   setCtActorPose(ev.actorId,'skill',420);
   const tgt=ctBattle.enemies.find(e=>e.id===ev.targetId);
   if(tgt){
    markCtRecentlyHit(tgt.id);
    spawnCtVfx('heal',{toX:tgt.bx,toY:tgt.by});
    spawnCtPopup(tgt.bx,tgt.by,`+${ev.heal}`,'heal');
   }
   setCtBanner('Tender’s Mend','normal',1300);
  }else if(ev.type==='enemy_buff'||ev.type==='brazier_pulse'||ev.type==='reinforcement'){
   if(ev.type==='brazier_pulse')flashCtScreen('crimson');
   if(ev.banner)setCtBanner(ev.banner,'warn',1700);
  }else if(ev.type==='lantern_hit'){
   setCtActorPose(ev.actorId,'attack',360);
   const ln=ctBattle.lanterns.find(l=>l.id===ev.targetId);
   if(ln){
    spawnCtVfx('enemy_slash',{toX:ln.bx,toY:ln.by});
    spawnCtPopup(ln.bx,ln.by,ev.snuffed?'SNUFFED!':`-${ev.dmg}`,'crit');
   }
   if(ev.snuffed){sfx.warn?.();setCtBanner(`⚠ ${ln?.name||'LANTERN'} SNUFFED!`,'warn',2400);}
  }else if(ev.type==='burn'){
   const tgt=ctBattle.enemies.find(e=>e.id===ev.targetId);
   if(tgt){
    markCtRecentlyHit(tgt.id);
    spawnCtVfx('fire',{toX:tgt.bx,toY:tgt.by,radius:10});
    spawnCtPopup(tgt.bx,tgt.by,`-${ev.dmg} 🔥`,'dmg');
   }
  }else if(ev.type==='flee'){
   sfx.escape?.();
   setCtBanner('Taking Wing!','combo',1300);
  }
 }
}

function performCtHeroAction(opts){
 if(!ctBattle||ctBattle.status!=='playing')return {ok:false,reason:'not-playing'};
 const res=executeHeroAction(ctBattle,opts);
 if(!res.ok)return res;
 ctUi.menu='root';
 ctUi.pendingAction=null;
 ctUi.aimTargetId=null;
 const nextReady=readyHeroes(ctBattle);
 ctUi.activeActorId=nextReady[0]?.id||null;
 ctUi.uiDirty=true;
 handleCtEvents(res.events);
 renderCtActors();
 renderCtBottomHud();
 if(ctBattle.status!=='playing'){
  void finishCtBattle();
 }
 return res;
}

function stepCtAtbManual(dtMs=200){
 if(!ctBattle||ctBattle.status!=='playing')return null;
 const menuPaused=ctBattle.atbMode==='wait'&&(ctUi.menu==='tech'||ctUi.menu==='item'||ctUi.menu==='target');
 const prevReadyIds=new Set(readyHeroes(ctBattle).map(h=>h.id));
 const res=tickAtb(ctBattle,dtMs,{menuPaused,speedMul:ctSpeedMultiplier()});
 handleCtEvents(res.events);
 const nowReady=readyHeroes(ctBattle);
 const newlyReady=nowReady.some(h=>!prevReadyIds.has(h.id));
 if(!ctUi.activeActorId&&nowReady.length){
  ctUi.activeActorId=nowReady[0].id;
  ctUi.menu='root';
  sfx.atbReady?.();
 }else if(newlyReady){
  sfx.atbReady?.();
  ctUi.uiDirty=true;
 }
 renderCtActors();
 renderCtBottomHud();
 if(ctBattle.status!=='playing'){
  void finishCtBattle();
 }
 return res;
}

function ctBattleFrame(ts){
 if(!ctBattle||ctBattle.status!=='playing'){ctUi.rafId=null;return;}
 if(!ctUi.lastTs)ctUi.lastTs=ts;
 const dtMs=Math.min(80,Math.max(0,ts-ctUi.lastTs));
 ctUi.lastTs=ts;

 const modalOpen=Boolean($('guide')?.open||$('party-modal')?.open||ctUi.cutinActive||scene);
 if(!modalOpen&&dtMs>0){
  const menuPaused=ctBattle.atbMode==='wait'&&(ctUi.menu==='tech'||ctUi.menu==='item'||ctUi.menu==='target');
  const prevReadyIds=new Set(readyHeroes(ctBattle).map(h=>h.id));
  const res=tickAtb(ctBattle,dtMs,{menuPaused,speedMul:ctSpeedMultiplier()});
  if(res.events.length)handleCtEvents(res.events);
  const nowReady=readyHeroes(ctBattle);
  const newlyReady=nowReady.some(h=>!prevReadyIds.has(h.id));
  if(!ctUi.activeActorId&&nowReady.length){
   ctUi.activeActorId=nowReady[0].id;
   ctUi.menu='root';
   sfx.atbReady?.();
   ctUi.uiDirty=true;
  }else if(newlyReady){
   sfx.atbReady?.();
   ctUi.uiDirty=true;
  }
  renderCtActors();
  renderCtPartyRows();
  renderCtAoeSvg();
  updateCtObjectivePill();
  if(ctUi.uiDirty||(ts-ctUi.lastRenderTs>180)){
   ctUi.uiDirty=false;
   ctUi.lastRenderTs=ts;
   renderCtBottomHud();
  }
  if(ctBattle.status!=='playing'){
   void finishCtBattle();
   return;
  }
 }
 ctUi.rafId=requestAnimationFrame(ctBattleFrame);
}

function stopCtBattleUI(){
 if(ctUi.rafId){cancelAnimationFrame(ctUi.rafId);ctUi.rafId=null;}
 if(ctUi.cutinTimer){clearTimeout(ctUi.cutinTimer);ctUi.cutinTimer=null;}
 if(ctUi.bannerTimer){clearTimeout(ctUi.bannerTimer);ctUi.bannerTimer=null;}
 for(const t of ctDashReturnTimers.values())clearTimeout(t);
 ctDashReturnTimers.clear();
 for(const v of ctActorPoses.values())if(v?.timer)clearTimeout(v.timer);
 ctActorPoses.clear();
 for(const t of ctRecentlyHitTimers.values())clearTimeout(t);
 ctRecentlyHitTimers.clear();
 ctUi.cutinActive=false;
 $('ct-top-banner')&&($('ct-top-banner').hidden=true);
 $('ct-vfx-svg')&&($('ct-vfx-svg').innerHTML='');
 $('ct-screen-flash')&&($('ct-screen-flash').hidden=true);
 $('ct-combo-cutin')&&($('ct-combo-cutin').hidden=true);
 $('ct-battle-stage')&&($('ct-battle-stage').hidden=true);
 $('ct-battle-stage')?.classList.remove('is-entering','is-shaking','is-heavy-shake');
 $('game')?.classList.remove('is-ct-battle');
}

async function finishCtBattle(){
 if(!ctBattle||ctUi.finishing)return;
 ctUi.finishing=true;
 if(ctUi.rafId){cancelAnimationFrame(ctUi.rafId);ctUi.rafId=null;}
 const b=ctBattle;
 const sess=ctSession;
 const status=b.status;

 // Award EXP (100% active trio, 75% bench!) on victory
 let expSummary=null;
 if(status==='won'){
  const baseExp=b.bossWin?60:(b.isTrial?45:38);
  expSummary=awardCtBattleExp(b,baseExp);
  if((expSummary||[]).some(g=>g.lvUps>0))sfx.levelUp?.();
 }

 // Sync hero stats (proportionally restoring unscaled base maxHp/maxMp so HP never inflates across chapters!)
 const allUpdatedHeroes=[...b.heroes,...(b.benchHeroes||[])];
 const activeIdSet=new Set(b.heroes.map(h=>h.id));
 if(state&&Array.isArray(state.units)){
  for(const hu of allUpdatedHeroes){
   const stU=state.units.find(u=>u.id===hu.id&&u.side==='hero');
   if(stU){
    const origMaxHp=hu._origMaxHp!=null?hu._origMaxHp:hu.maxHp;
    const origMaxMp=hu._origMaxMp!=null?hu._origMaxMp:hu.maxMp;
    const hpRatio=hu.maxHp>0?(hu.hp/hu.maxHp):1;
    const mpRatio=hu.maxMp>0?(hu.mp/hu.maxMp):1;
    stU.lv=hu.lv;
    stU.exp=hu.exp;
    stU.maxHp=origMaxHp;
    stU.hp=status==='won'?Math.max(1,Math.min(origMaxHp,Math.round(origMaxHp*hpRatio))):Math.max(0,Math.round(origMaxHp*hpRatio));
    stU.maxMp=origMaxMp;
    stU.mp=Math.max(0,Math.min(origMaxMp,Math.round(origMaxMp*mpRatio)));
    stU.att=hu.att;
    stU.def=hu.def;
    stU.agi=hu.agi;
    stU.items=[...(hu.items||[])];
    stU.grounded=Boolean(hu.ko);
   }
  }
  state.round=Math.max(1,Math.ceil((b.elapsedSec||6)/6));
  state.anyHeroGrounded=Boolean(b.anyHeroKO);
  state.status=status==='fled'?'playing':status;
  state._ctSummary={
   elapsedSec:Number((b.elapsedSec||0).toFixed(1)),
   actionsTaken:b.actionsTaken||0,
   comboCount:(b.combosUsed||[]).length,
   activeIds:[...activeIdSet],
   benchIds:(b.benchHeroes||[]).map(h=>h.id),
   expGains:expSummary||[]
  };
  if(b.isTrial){
   state._ctTrialGrade=gradeCtTrial(b);
  }
 }

 // Record Bond Progress for fighting together in the Active Trio (+ bonus for Dual/Triple Techs!)
 if(status==='won'){
  storyFlags.bondProgress=storyFlags.bondProgress||{};
  const activeIds=b.heroes.map(h=>h.id);
  for(let i=0;i<activeIds.length;i++){
   for(let j=i+1;j<activeIds.length;j++){
    const key=bondSceneKey(activeIds[i],activeIds[j]);
    if(key)storyFlags.bondProgress[key]=(storyFlags.bondProgress[key]||0)+2;
   }
  }
  for(const combo of (b.combosUsed||[])){
   const owls=combo.owls||[];
   for(let i=0;i<owls.length;i++){
    for(let j=i+1;j<owls.length;j++){
     const key=bondSceneKey(owls[i],owls[j]);
     if(key)storyFlags.bondProgress[key]=(storyFlags.bondProgress[key]||0)+1;
    }
   }
  }
 }

 // Small pause to let final popup / cut-in breathe
 await wait(reduced.matches?120:420);
 stopCtBattleUI();
 ctBattle=null;
 ctSession=null;
 ctUi.finishing=false;

 if(status==='fled'){
  const meta=state?._encounterMeta||{};
  const retZ=state?._encounterEntry?.returnZone;
  const targetZk=meta.zoneKey||retZ?.zoneKey||currentZoneKey||'treeRoots';
  const targetZone=WORLD_ZONES?.[targetZk]||WORLD_ZONES.treeRoots;
  const rx=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.x)?retZ.x:(targetZone.start?.[0]??1);
  const ry=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.y)?retZ.y:(targetZone.start?.[1]??5);
  carriedHeroes=prepareCarriedHeroes(state?.units?.filter(u=>u.side==='hero')||[],state);
  activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
  enterExploreZone(targetZone,{x:rx,y:ry,dir:1,zoneKey:targetZk});
  save();
  return;
 }

 if(sess?.onFinish){
  await sess.onFinish(status==='won',expSummary);
 }
}

function handleCtKeyDown(e){
 if(!ctBattle||ctBattle.status!=='playing'||ctUi.cutinActive||scene)return false;
 if(e.key==='Tab'){
  e.preventDefault();
  const ready=readyHeroes(ctBattle);
  if(ready.length>1){
   const idx=ready.findIndex(h=>h.id===ctUi.activeActorId);
   ctUi.activeActorId=ready[(idx+1)%ready.length].id;
   ctUi.menu='root';
   ctUi.pendingAction=null;
   ctUi.uiDirty=true;
   sfx.tick();
   renderCtBottomHud();
  }
  return true;
 }
 if(e.key==='Escape'||e.key==='Backspace'){
  if(ctUi.menu!=='root'){
   e.preventDefault();
   ctUi.menu=ctUi.menu==='target'&&(ctUi.pendingAction?.kind==='tech'||ctUi.pendingAction?.kind==='dual'||ctUi.pendingAction?.kind==='triple')?'tech'
    :(ctUi.menu==='target'&&ctUi.pendingAction?.kind==='item'?'item':'root');
   if(ctUi.menu==='root')ctUi.pendingAction=null;
   ctUi.aimTargetId=null;
   ctUi.uiDirty=true;
   sfx.tick();
   renderCtBottomHud();
   renderCtActors();
   return true;
  }
  return false;
 }
 if(!ctUi.activeActorId)return false;

 if(ctUi.menu==='root'){
  if(e.key==='1'){e.preventDefault();beginCtTargetSelect({kind:'attack',spec:{name:'Talon Strike',shape:'single',targetSide:'enemy'}});return true;}
  if(e.key==='2'){e.preventDefault();ctUi.menu='tech';ctUi.uiDirty=true;sfx.tick();renderCtBottomHud();return true;}
  if(e.key==='3'){e.preventDefault();ctUi.menu='item';ctUi.uiDirty=true;sfx.tick();renderCtBottomHud();return true;}
  if(e.key==='4'&&ctBattle.canFlee){e.preventDefault();performCtHeroAction({heroId:ctUi.activeActorId,kind:'flee'});return true;}
  if(e.key==='Enter'||e.code==='Space'){
   e.preventDefault();
   beginCtTargetSelect({kind:'attack',spec:{name:'Talon Strike',shape:'single',targetSide:'enemy'}});
   return true;
  }
 }else if(ctUi.menu==='target'){
  const pool=ctTargetsForPending();
  if((e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='s'||e.key==='d')&&pool.length>1){
   e.preventDefault();
   const idx=pool.findIndex(t=>t.id===ctUi.aimTargetId);
   ctUi.aimTargetId=pool[(idx+1)%pool.length].id;
   sfx.tick();renderCtAoeSvg();renderCtActors();renderCtTargetPanel();
   return true;
  }
  if((e.key==='ArrowUp'||e.key==='ArrowLeft'||e.key==='w'||e.key==='a')&&pool.length>1){
   e.preventDefault();
   const idx=pool.findIndex(t=>t.id===ctUi.aimTargetId);
   ctUi.aimTargetId=pool[(idx-1+pool.length)%pool.length].id;
   sfx.tick();renderCtAoeSvg();renderCtActors();renderCtTargetPanel();
   return true;
  }
  if(e.key==='Enter'||e.code==='Space'){
   e.preventDefault();
   confirmCtTargetAction();
   return true;
  }
 }
 return false;
}

function wireCtStaticButtons(){
 if(wireCtStaticButtons._done)return;
 wireCtStaticButtons._done=true;
 $('ct-atb-mode-btn')?.addEventListener('click',()=>{
  const next=(storyFlags.atbMode==='active')?'wait':'active';
  storyFlags.atbMode=next;
  if(ctBattle)ctBattle.atbMode=next;
  updateCtTopControls();
  sfx.tick();
  save();
 });
 $('ct-speed-btn')?.addEventListener('click',()=>{
  const next=battleSpeed==='full'?'quick':battleSpeed==='quick'?'turbo':'full';
  setBattleSpeed(next);
  updateCtTopControls();
  sfx.tick();
 });
 $('ct-help-btn')?.addEventListener('click',()=>{
  $('guide')?.showModal?.();
 });
 $('ct-switch-ready')?.addEventListener('click',()=>{
  if(!ctBattle)return;
  const ready=readyHeroes(ctBattle);
  if(ready.length<2)return;
  const idx=ready.findIndex(h=>h.id===ctUi.activeActorId);
  ctUi.activeActorId=ready[(idx+1)%ready.length].id;
  ctUi.menu='root';
  ctUi.pendingAction=null;
  ctUi.uiDirty=true;
  sfx.tick();
  renderCtBottomHud();
 });
 $('ct-cmd-back')?.addEventListener('click',()=>{
  if(!ctBattle||ctUi.menu==='root')return;
  ctUi.menu=ctUi.menu==='target'&&(ctUi.pendingAction?.kind==='tech'||ctUi.pendingAction?.kind==='dual'||ctUi.pendingAction?.kind==='triple')?'tech'
   :(ctUi.menu==='target'&&ctUi.pendingAction?.kind==='item'?'item':'root');
  if(ctUi.menu==='root')ctUi.pendingAction=null;
  ctUi.aimTargetId=null;
  ctUi.uiDirty=true;
  sfx.tick();
  renderCtBottomHud();
  renderCtActors();
 });
 for(const b of document.querySelectorAll('#ct-root-cmds button[data-ctcmd]')){
  b.addEventListener('click',()=>{
   if(!ctBattle||!ctUi.activeActorId)return;
   const cmd=b.dataset.ctcmd;
   sfx.tick();
   if(cmd==='attack'){
    beginCtTargetSelect({kind:'attack',spec:{name:'Talon Strike',shape:'single',targetSide:'enemy'}});
   }else if(cmd==='tech'){
    ctUi.menu='tech';ctUi.techTab='single';ctUi.uiDirty=true;renderCtBottomHud();
   }else if(cmd==='item'){
    ctUi.menu='item';ctUi.uiDirty=true;renderCtBottomHud();
   }else if(cmd==='flee'&&ctBattle.canFlee){
    performCtHeroAction({heroId:ctUi.activeActorId,kind:'flee'});
   }
  });
 }
 for(const t of document.querySelectorAll('#ct-tech-panel .ct-tech-tab')){
  t.addEventListener('click',()=>{
   ctUi.techTab=t.dataset.cttab;
   sfx.tick();
   renderCtBottomHud();
  });
 }
}

function startCtBattleFromState(spec,{battleId,mapBg,bannerText,onFinish,canFlee=false,isTrial=false}={}){
 wireCtStaticButtons();
 stopCtBattleUI();

 const rawHeroes=(state?.units||[]).filter(u=>u.side==='hero'&&!u.captive&&!u.rescueOwlet);
 const rawEnemies=(state?.units||[]).filter(u=>u.side==='enemy');
 const requiredIds=[];
 if(spec?.questId&&rawHeroes.some(h=>h.id===spec.questId))requiredIds.push(spec.questId);
 if(rawHeroes.some(h=>h.id==='soren')&&!requiredIds.includes('soren'))requiredIds.push('soren');

 const encContact=state?._encounterMeta?.contact;
 const contact=encContact==='ambush'?'ambush':(encContact==='spotted'?'spotted':'normal');

 ctBattle=createCtBattle({
  battleId:battleId||state?.customBattleId||'battle',
  title:spec?.title||activeChapter()?.title||'Battle',
  heroes:rawHeroes,
  enemies:rawEnemies,
  enemyReinforcements:spec?.enemyReinforcements||[],
  activePartyIds:Array.isArray(storyFlags.activePartyIds)?storyFlags.activePartyIds:['soren','gylfie','twilight'],
  requiredHeroIds:requiredIds,
  defeatMode:state?.defeatMode||resolveBattleDefeatMode(spec),
  atbMode:storyFlags.atbMode==='active'?'active':'wait',
  contact,
  nonLethal:Boolean(spec?.nonLethal||state?.nonLethal),
  fleckObjective:Boolean(spec?.fleckObjective||state?.fleckObjective),
  fleckSources:spec?.fleckSources||state?.fleckSources||[],
  objectives:spec?.objectives||state?.objectives||[],
  holdRounds:Number(spec?.holdRounds||state?.holdRounds||0),
  bossWin:Boolean(spec?.bossWin||state?.bossWin||battleId==='siegeCouncilHollow'),
  bondRanks:{...(storyFlags.bondRanks||{})},
  storyFlags,
  ngPlus:Number(storyFlags.ngPlus||0),
  alreadyScaled:true,
  seed:(state?.seed||20261127)>>>0,
  canFlee:Boolean(canFlee),
  isTrial:Boolean(isTrial),
  trialTargetSec:Math.max(20,Number(spec?.goldRounds||spec?.parRounds||5)*6.5),
  trialLimitSec:Math.max(35,Number(spec?.maxRounds||8)*7.5)
 });

 ctSession={
  battleId:ctBattle.battleId,
  defaultBanner:bannerText||`✦ ${ctBattle.title.toUpperCase()} ✦`,
  onFinish
 };
 ctUi.activeActorId=readyHeroes(ctBattle)[0]?.id||null;
 ctUi.menu='root';
 ctUi.techTab='single';
 ctUi.pendingAction=null;
 ctUi.aimTargetId=null;
 ctUi.lastTs=0;
 ctUi.finishing=false;
 ctUi.uiDirty=true;

 const bgKey=mapBg||spec?.mapBg||activeChapter()?.battle?.mapBg||'canyon.webp';
 if($('ct-arena-bg'))$('ct-arena-bg').style.backgroundImage=`url("${asset(bgKey)}")`;
 $('game')?.classList.add('is-ct-battle');
 const ctStageEl=$('ct-battle-stage');
 if(ctStageEl){
  ctStageEl.hidden=false;
  if(!reduced.matches){
   ctStageEl.classList.remove('is-entering');
   void ctStageEl.offsetWidth;
   ctStageEl.classList.add('is-entering');
   setTimeout(()=>ctStageEl.classList.remove('is-entering'),520);
  }
 }
 $('ct-vfx-svg')&&($('ct-vfx-svg').innerHTML='');
 $('ct-actors')&&($('ct-actors').innerHTML='');
 $('ct-party-rows')&&($('ct-party-rows').innerHTML='');

 updateCtTopControls();
 if(contact==='ambush'){
  setCtBanner('✦ AMBUSH! FIRST STRIKE — BAND ATB CHARGED! ✦','combo',1600);
 }else if(contact==='spotted'){
  setCtBanner('⚠ SPOTTED! PATROL STRIKES FIRST!','warn',1600);
 }else{
  setCtBanner('', 'normal', 0);
 }
 renderCtActors();
 renderCtBottomHud();

 ctUi.rafId=requestAnimationFrame(ctBattleFrame);
}
if(typeof window!=='undefined'){
 window.getCtBattle=()=>ctBattle;
 window.ctPerformAction=opts=>performCtHeroAction(opts);
 window.ctTick=ms=>stepCtAtbManual(ms);
}

function startCustomBattle(battleSpec,snapshot=null){
 resetBattleBondTrackers();
 inCamp=false;inPrologue=true;inTytoWest=true;currentZoneKey='tytoWest';chapterIndex=0;
 showAllThreats=false;
 activeCustomBattleId=battleSpec?.id||'tytoScuffle';
 customBattleReturn=finishTytoScuffle;
  ensureAudio();mode='battle';locked=false;setScreen('game');clearActorNodes();applyTheme();
 resetExploreCameraRig(0,0);if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 if(snapshot){
  state=structuredClone(snapshot);
  state.customBattleId=activeCustomBattleId;
 }else{
  const entrySnap=captureEncounterEntry();
  const cfg=structuredClone(battleSpec);
  cfg.bondRanks={...(storyFlags.bondRanks||{})};
  cfg.defeatMode=resolveBattleDefeatMode(cfg);
  cfg.ngPlus=Number(storyFlags.ngPlus||0);
  applyTripleTechFlagsToCfg(cfg);
  const worldMods=applyHearthAndConsequenceBattleModifiers(cfg,storyFlags,{battleId:activeCustomBattleId});
  state=createBattle(cfg);
  state.customBattleId=activeCustomBattleId;
  state._encounterEntry=entrySnap;
  if(worldMods.length)state._worldModNotes=worldMods;
 }
 updateMusic();
 paintMap(state.map,battleSpec.mapBg||activeExplore()?.exploreBg);save();
 if(state.status==='won'){
  void finishTytoScuffle(true);return;
 }
 if(state.status==='lost'){
  void finishTytoScuffle(false);return;
 }
 startCtBattleFromState(battleSpec,{
  battleId:activeCustomBattleId,
  mapBg:battleSpec.mapBg||activeExplore()?.exploreBg||'tyto-west.webp',
  bannerText:snapshot?'SCUFFLE RESUMED':(battleSpec.banner||'BROOK CLEARING SCUFFLE · STAND UP FOR EGLANTINE!'),
  onFinish:won=>finishTytoScuffle(won)
 });
}
function startS2DemoBattle(){
 const baseCh3=chapters[2].battle;
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const set=new Set([baseCh3.mapBg]);
  for(const id of ['soren','gylfie','twilight','digger','pure_one_soldier','pure_one_tender','rock_dropper_crow'])collectCastImmediateKeys(id,set,{battle:true});
  const p=ensureImmediateKeys([...set],['core','shared','great-tree'],{label:'Practice Battle',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startS2DemoBattle();});
  }
 }
 const sol=ENEMY_ARCHETYPES.pure_one_soldier;
 const tnd=ENEMY_ARCHETYPES.pure_one_tender;
 const rdc=ENEMY_ARCHETYPES.rock_dropper_crow;
 const spec={
  id:'s2DemoBattle',
  title:'ATB Practice Skirmish',
  mapBg:baseCh3.mapBg,
  map:baseCh3.map,
  maxRounds:18,
  heroes:[
   {id:'soren',name:'Soren',cls:'BARN OWL',lv:3,hp:19,maxHp:19,mp:8,maxMp:8,att:12,def:6,agi:8,mov:5,x:2,y:4,items:['herb'],spells:['gust','branch_brace']},
   {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:3,hp:14,maxHp:14,mp:12,maxMp:12,att:8,def:5,agi:12,mov:6,x:2,y:5,items:['herb'],spells:['echo','starlight_guide']},
   {id:'twilight',name:'Twilight',cls:'GREAT GREY',lv:3,hp:24,maxHp:24,mp:8,maxMp:8,att:13,def:7,agi:6,mov:5,x:3,y:5,items:['herb'],spells:['boast','slam']},
   {id:'digger',name:'Digger',cls:'BURROWING',lv:3,hp:17,maxHp:17,mp:8,maxMp:8,att:9,def:5,agi:11,mov:6,x:3,y:3,items:['herb'],spells:['sand']}
  ],
  enemies:[
   {...sol,id:'pure_one_soldier1',name:'Pure One Soldier',lv:3,x:8,y:3,hunting:true},
   {...sol,id:'pure_one_soldier2',name:'Pure One Soldier',lv:3,x:8,y:5,hunting:true},
   {...sol,id:'pure_one_soldier3',name:'Pure One Commander',cls:'COMMANDER',ai:'commander',lv:3,x:9,y:5,hunting:true,variant:1},
   {...tnd,id:'pure_one_tender1',name:'Pure One Tender',lv:3,x:10,y:4,hunting:true},
   {...rdc,id:'rock_dropper_crow1',name:'Rock-Dropper Crow',lv:3,x:7,y:2,hunting:true}
  ]
 };
 inCamp=false;inPrologue=false;inTytoWest=false;chapterIndex=2;
 showAllThreats=false;
 activeCustomBattleId='s2DemoBattle';
 customBattleReturn=won=>{showEnd(Boolean(won));};
 ensureAudio();mode='battle';locked=false;setScreen('game');clearActorNodes();applyTheme();
 resetExploreCameraRig(0,0);if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 const demoCfg=structuredClone(spec);
 demoCfg.defeatMode=resolveBattleDefeatMode(demoCfg);
 demoCfg.ngPlus=Number(storyFlags.ngPlus||0);
 state=createBattle({...demoCfg,bondRanks:{...(storyFlags.bondRanks||{})}});
 state.customBattleId='s2DemoBattle';
 updateMusic();
 paintMap(state.map,spec.mapBg);save();
 startCtBattleFromState(spec,{
  battleId:'s2DemoBattle',
  mapBg:spec.mapBg,
  bannerText:'CHRONO ATB PRACTICE · COMBO TECHS & SPATIAL AOES',
  canFlee:true,
  onFinish:won=>{showEnd(Boolean(won));}
 });
}
function commitCanyonOpeningState(){
 const sc=activeChapter().battle?.scriptedOpening;
 if(!sc||!state)return;
 pulseCanyonLandmarks(true);
 const pos=sc.round1GuardPositions||{guard1:[8,4],guard2:[9,4],guard3:[7,5]};
 for(const [gid,[gx,gy]] of Object.entries(pos)){
  const u=unit(state,gid);if(u){u.x=gx;u.y=gy;u.hunting=true;}
 }
 if(!state.fallenDecoys?.length){
  state.fallenDecoys=[{
   id:'grimble',x:sc.fallTile?.[0]??7,y:sc.fallTile?.[1]??4,
   sprite:sc.fallSprite||'battle-grimble-fall.webp',
   inspect:sc.fallInspect||'Grimble — down on the stone, breathing hard. Don’t waste what he bought you.'
  }];
 }
 storyFlags.canyonGrimbleFell=true;
 delete state._canyonOpeningPending;
 syncActors();
 save();
}
async function runCanyonScriptedOpening(){
 const sc=activeChapter().battle?.scriptedOpening;
 if(!sc||!state)return;
 locked=true;
 syncActors();
 const lines=[
  ...(ACT1_SCENES?.C1?ACT1_SCENES.C1.buildLines(act1Ctx()):[]),
  ...(ACT1_SCENES?.C2?ACT1_SCENES.C2.buildLines(act1Ctx()):[]),
  ...(ACT1_SCENES?.C3?ACT1_SCENES.C3.buildLines(act1Ctx()):[])
 ];
 if(lines.length){
  await showMidScene(lines);
 }
 commitCanyonOpeningState();
 locked=false;
 const ch=activeChapter();
 startCtBattleFromState(ch.battle,{
  battleId:'chapter_1_canyon',
  mapBg:ch.battle.mapBg,
  bannerText:'ST. AEGOLIUS CANYON · BREAK THROUGH THE PATROL TO ESCAPE EAST!',
  onFinish:won=>won?triggerVictorySequence({freshCanyonEscape:true}):showEnd(false)
 });
}
function startBattle(snapshot=null,idx=chapterIndex,resultSeen=false,options={}){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const chSpec=chapters[idx]?.battle;
  const p=ensureImmediateKeys(collectBattleImmediateKeys(chSpec,snapshot),packsForChapter(idx),{label:chapters[idx]?.title||'Battle',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startBattle(snapshot,idx,resultSeen,options);});
  }
 }
 showAllThreats=false;
 activeCustomBattleId=null;customBattleReturn=null;
 inCamp=false;chapterIndex=idx;
 const ch=activeChapter();
  ensureAudio();mode='battle';locked=false;setScreen('game');clearActorNodes();applyTheme();
 resetExploreCameraRig(0,0);if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 const skipScripted=Boolean(options.skipScriptedOpening);
 const replayStand=Boolean(options.replayStand);
 if(snapshot){
  state=structuredClone(snapshot);
 }else{
  const entrySnap=captureEncounterEntry();
  const cfg=structuredClone(ch.battle);
  if(carriedHeroes){
   cfg.heroes=cfg.heroes.map(spec=>{
    const prevRaw=carriedHeroes.find(u=>u.id===spec.id);
    if(!prevRaw)return spec;
    const prev=stripUnitMods(prevRaw);
    const spells=[...new Set([...(spec.spells||[]),...(prev.spells||[])])];
    const baseMaxHp=Math.max(spec.hp||0,prev.maxHp||0);
    const baseMaxMp=Math.max(spec.mp||0,prev.maxMp||0);
    const startHp=prevRaw.restNeeded?Math.max(1,Math.min(baseMaxHp,prevRaw.hp||Math.ceil(baseMaxHp*0.25))):baseMaxHp;
    return {...spec,lv:prev.lv,exp:prev.exp,hp:startHp,maxHp:baseMaxHp,mp:baseMaxMp,maxMp:baseMaxMp,att:prev.att,def:prev.def,agi:prev.agi,canCarry:Boolean(spec.canCarry||prev.canCarry),restNeeded:Boolean(prevRaw.restNeeded),items:Array.isArray(prev.items)?[...prev.items]:[...(spec.items||[])],spells,_appliedMods:null};
   });
   carriedHeroes=null;
  }
  if(bonusAtt>0){cfg.heroes=cfg.heroes.map(u=>({...u,att:u.att+bonusAtt}));bonusAtt=0;}
  while(bonusHerbs>0&&cfg.heroes[0]){cfg.heroes[0].items=[...(cfg.heroes[0].items||[]),'herb'];bonusHerbs--;}
  const battlePartyIds=new Set([...cfg.heroes.map(u=>u.id),...((cfg.reinforcements||[]).map(u=>u.id))]);
  if(storyFlags.tytoPlithiverRecruited)battlePartyIds.add('plithiver');
  cfg.heroes=cfg.heroes.map(u=>ensureUnitMods(u,battlePartyIds));
  if(cfg.reinforcements)cfg.reinforcements=cfg.reinforcements.map(u=>ensureUnitMods(u,battlePartyIds));
  if(idx===0&&cfg.scriptedOpening&&skipScripted&&!replayStand){
   const pos=cfg.scriptedOpening.round1GuardPositions||{};
   cfg.enemies=cfg.enemies.map(e=>pos[e.id]?{...e,x:pos[e.id][0],y:pos[e.id][1],hunting:true}:e);
   cfg.fallenDecoys=[{
    id:'grimble',x:cfg.scriptedOpening.fallTile?.[0]??7,y:cfg.scriptedOpening.fallTile?.[1]??4,
    sprite:cfg.scriptedOpening.fallSprite||'battle-grimble-fall.webp',
    inspect:cfg.scriptedOpening.fallInspect||'Grimble — down on the stone, breathing hard. Don’t waste what he bought you.'
   }];
  }
  if(idx===4&&storyFlags.ch5Formation){
   const fm=storyFlags.ch5Formation;
   for(const hu of cfg.heroes){
    if(fm==='echelon'&&(hu.id==='soren'||hu.id==='twilight'))hu.defBuff=Math.min(4,(hu.defBuff||0)+1);
    else if(fm==='flank'&&(hu.id==='gylfie'||hu.id==='primrose'))hu.agiBuff=Math.min(4,(hu.agiBuff||0)+1);
    else if(fm==='anchor'&&(hu.id==='digger'||hu.id==='otulissa'))hu.defBuff=Math.min(4,(hu.defBuff||0)+1);
   }
  }
  cfg.bondRanks={...(storyFlags.bondRanks||{})};
  cfg.defeatMode=resolveBattleDefeatMode(cfg);
  cfg.ngPlus=Number(storyFlags.ngPlus||0);
  applyTripleTechFlagsToCfg(cfg);
  resetBattleBondTrackers();
  const worldMods=applyHearthAndConsequenceBattleModifiers(cfg,storyFlags,{chapterIndex:idx});
  state=createBattle(cfg);
  state._encounterEntry=entrySnap;
  if(worldMods.length)state._worldModNotes=worldMods;
  if(idx===0&&ch.battle?.scriptedOpening&&(replayStand||(!skipScripted&&!storyFlags.canyonGrimbleFell))){
   state._canyonOpeningPending=true;
  }
 }
 updateMusic();
 paintMap(state.map,activeChapter().battle.mapBg);save();
 if(state.status==='won'){
  if(resultSeen){showEnd(true);return;}
  triggerVictorySequence();return;
 }
 if(state.status==='lost'){showEnd(false);return;}
 if(snapshot&&idx===0&&ch.battle?.scriptedOpening&&state.status==='playing'){
  if(state._canyonOpeningPending||(!storyFlags.canyonGrimbleFell&&state.round===1&&!moves)){
   commitCanyonOpeningState();
  }
 }
 if(!snapshot&&idx===0&&ch.battle?.scriptedOpening){
  if(replayStand||(!skipScripted&&!storyFlags.canyonGrimbleFell)){
   void runCanyonScriptedOpening();
   return;
  }
 }
 const chBanner=snapshot?'ENCOUNTER RESUMED':(ch.id===5?'THE BITTER SEA & ICE TALONS!':ch.id===4?'THE FIRST FIRE!':ch.id===3?'CROWS AT FIRST LIGHT!':ch.id===2?'KUNEER DESERT AMBUSH!':'ST. AEGOLIUS CANYON ESCAPE!');
 startCtBattleFromState(ch.battle,{
  battleId:`chapter_${ch.id}`,
  mapBg:ch.battle.mapBg,
  bannerText:chBanner,
  onFinish:won=>won?triggerVictorySequence({freshCanyonEscape:ch.id===1}):showEnd(false)
 });
}
function startAct2Reunion(carried=null){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectZoneImmediateKeys(WORLD_ZONES.chapter3),packsForZone('chapter3'),{label:'The Great Tree of Ga’Hoole',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startAct2Reunion(carried);});
  }
 }
 treeWalkHeading=null;treeStrideParity=0;
 aggieEscort=null;activeCustomBattleId=null;customBattleReturn=null;
 if(!carried&&!activeShortcut){exploreMoveMode='new';exploreCamMode=explicitUrlCam||'close';if(!explicitUrlCam)writeSavedCamPref('close');}
 if(carried)carriedHeroes=structuredClone(carried);
 storyFlags.fallResolved=true;
 storyFlags.escapeComplete=true;
 storyFlags.flightUnlocked=true;
 storyFlags.kuneerDiggerIntroSeen=true;
 storyFlags.kuneerAmbushResolved=true;
 storyFlags.greatTreeReached=true;
 storyFlags.greatTreeOpeningSeen=true;
 storyFlags.ch3Cleared=true;
 storyFlags.eglantineReunited=true;
 storyFlags.act2Started=true;
 inPrologue=false;inTytoWest=false;inCamp=false;chapterIndex=2;
 enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
 if(!storyFlags.act2ReunionSeen){
  void showMidExplore(buildAct2Lines('reunion')).then(()=>{exploreUI();});
 }
}
function startChapter6Siege({shortcut=false,playHornClip=false}={}){
 if(shortcut){
  carriedHeroes=structuredClone(ARC_BATTLES.siegePicket.heroes).map(h=>({...h,maxHp:h.maxHp??h.hp,maxMp:h.maxMp??h.mp??0,restNeeded:false}));
  storyFlags.fallResolved=true;
  storyFlags.escapeComplete=true;
  storyFlags.flightUnlocked=true;
  storyFlags.kuneerAmbushResolved=true;
  storyFlags.greatTreeReached=true;
  storyFlags.greatTreeOpeningSeen=true;
  storyFlags.ch3Cleared=true;
  storyFlags.eglantineReunited=true;
  storyFlags.act2Started=true;
  storyFlags.act2EzylrybRescued=true;
  storyFlags.act2PostRescueSeen=true;
  storyFlags.act2OtulissaSkillUnlocked=true;
 }
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectZoneImmediateKeys(WORLD_ZONES.chapter3),['core','great-tree','shared','siege'],{label:'The Siege of the Great Tree',showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startChapter6Siege({shortcut,playHornClip});});
  }
 }
 inPrologue=false;inTytoWest=false;inCamp=false;chapterIndex=2;currentZoneKey='chapter3';
 activeCustomBattleId=null;customBattleReturn=null;
 ensureAudio();mode='explore';locked=false;setScreen('game');applyTheme();
 enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
 const runHornScene=()=>{
  showScene(buildAct3Lines('siegeHorn'),()=>{
   showScene(buildAct3Lines('picketBrief'),()=>startArcBattle('siegePicket'));
  });
 };
 if(playHornClip&&hasOnlinePacks&&!reduced.matches){
  const hornClip=cutsceneSrc('cutscene-siege-horn.mp4');
  if(hornClip){
   void playAct1Cutscene({
    clips:[hornClip],title:'The Horn-Bough Sounds',skipLabel:'Skip · Continue',
    ariaLabel:'The horn-bough sounds across the Great Tree as the Pure Ones approach'
   }).then(runHornScene);
   return;
  }
 }
 runHornScene();
}
function showEpilogueSlide({img=null,kicker='EPILOGUE',title='',paragraphs=[],counter='',isChronicle=false}={}){
 const ov=$('epilogue-overlay'),art=$('epilogue-art'),kick=$('epilogue-kicker'),ttl=$('epilogue-title'),body=$('epilogue-body'),cnt=$('epilogue-counter'),btn=$('epilogue-next');
 if(!ov||!body||!btn)return Promise.resolve();
 ov.classList.toggle('is-chronicle',Boolean(isChronicle));
 if(art){
  if(img&&hasAsset(img)){art.src=asset(img);art.hidden=false;}
  else{art.removeAttribute('src');art.hidden=true;}
 }
 if(kick)kick.textContent=kicker||'EPILOGUE';
 if(ttl)ttl.textContent=title||'';
 const paras=Array.isArray(paragraphs)?paragraphs:[String(paragraphs||'')];
 body.innerHTML=paras.map(p=>'<p>'+formatDialogueHtml(p)+'</p>').join('');
 if(cnt)cnt.textContent=counter||'';
 ov.hidden=false;
 btn.focus({preventScroll:true});
 return new Promise(resolve=>{
  let done=false;
  const finish=e=>{
   if(done)return;
   if(e){e.preventDefault?.();e.stopPropagation?.();}
   done=true;
   sfx.confirm();
   ov.removeEventListener('click',onClick);
   btn.removeEventListener('click',onBtn);
   window.removeEventListener('keydown',onKey,true);
   resolve();
  };
  const onClick=e=>finish(e);
  const onBtn=e=>finish(e);
  const onKey=e=>{
   if(e.key==='Enter'||e.code==='Space'||e.key==='ArrowRight'){finish(e);}
  };
  ov.addEventListener('click',onClick);
  btn.addEventListener('click',onBtn);
  window.addEventListener('keydown',onKey,true);
 });
}
async function runSiegeEpilogue(){
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const epKeys=['epilogue-panel-1.webp','epilogue-panel-2.webp','epilogue-panel-3.webp','epilogue-panel-4.webp','folio-the-siege.webp']
   .filter(k=>onlinePacks[k]?.type==='image/webp');
  const p=ensureImmediateKeys(epKeys,['siege','great-tree','core'],{label:'Dawn Over the Tree',showUi:true});
  if(p)await p;
 }
 activeCustomBattleId=null;customBattleReturn=null;
 inPrologue=false;inTytoWest=false;inCamp=false;chapterIndex=2;currentZoneKey='chapter3';
 mode='explore';setScreen('game');
 enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
 setHudForCutscene(true);
 epilogueMusicActive=true;
 updateMusic();
 const ov=$('epilogue-overlay');
 try{
  for(const step of (EPILOGUE_SEQUENCE||[])){
   if(step.kind==='panel'){
    await showEpilogueSlide({
     img:step.img,kicker:'EPILOGUE · DAWN OVER THE TREE',title:step.title||'',
     paragraphs:step.narration||[],isChronicle:false
    });
   }else if(step.kind==='scene'){
    if(ov)ov.hidden=true;
    const lines=buildAct3Lines(step.sceneId);
    if(lines.length)await showMidScene(lines);
   }else if(step.kind==='chronicle'){
    const cb6=takeNgPlusCallback(storyFlags,6,{markSeen:true});
    if(cb6){
     if(ov)ov.hidden=true;
     await showMidScene([cb6]);
    }
    const cards=buildEpilogueChronicle(storyFlags);
    for(let i=0;i<cards.length;i++){
     const c=cards[i];
     await showEpilogueSlide({
      img:null,kicker:c.kicker||'CHRONICLE',title:'The Chronicle of the Band',
      paragraphs:[c.text],counter:`${i+1} / ${cards.length}`,isChronicle:true
     });
    }
   }else if(step.kind==='folio'){
    if(ov)ov.hidden=true;
    unlockFolio(step.folioId,{quiet:false});
    await showFolio(step.folioId);
   }
  }
 }finally{
  epilogueMusicActive=false;
  if(ov)ov.hidden=true;
 }
 storyFlags.ch6Started=true;
 storyFlags.siegeComplete=true;
 storyFlags.epilogueSeen=true;
 storyFlags.ch6Stage=4;
 setHudForCutscene(false);
 enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
 updateMusic();
 exploreUI();
 save();
}
window.runSiegeEpilogue=runSiegeEpilogue;
function buildCarriedPartyForEncounter(spec,cfg){
 const baseHeroes=Array.isArray(cfg.heroes)?cfg.heroes:[];
 const slots=Array.isArray(spec.heroSlots)&&spec.heroSlots.length
  ?spec.heroSlots
  :baseHeroes.map(h=>[h.x,h.y]);
 const mapRows=cfg.map||[];
 const used=new Set();
 const pickSlot=(idx)=>{
  if(idx<slots.length){
   const [sx,sy]=slots[idx];
   const k=sx+','+sy;
   if(!used.has(k)){used.add(k);return [sx,sy];}
  }
  const [ox,oy]=slots[0]||[1,4];
  for(let r=1;r<=6;r++){
   for(let dy=-r;dy<=r;dy++){
    for(let dx=-r;dx<=r;dx++){
     if(Math.abs(dx)+Math.abs(dy)!==r)continue;
     const nx=ox+dx,ny=oy+dy,k=nx+','+ny;
     if(used.has(k))continue;
     const ch=mapRows[ny]?.[nx];
     if(ch&&traversable(ch)&&ch!=='~'&&ch!=='G'){used.add(k);return [nx,ny];}
    }
   }
  }
  return [ox,oy];
 };
 const sourceList=(Array.isArray(carriedHeroes)&&carriedHeroes.length)
  ?carriedHeroes.filter(u=>u&&!u.rescueGuest&&!u.captive&&u.id!=='ezylryb')
  :baseHeroes;
 const out=sourceList.map((raw,idx)=>{
  const prev=stripUnitMods(raw);
  const specMatch=baseHeroes.find(h=>h.id===prev.id)||{};
  const [hx,hy]=pickSlot(idx);
  const baseMaxHp=Math.max(specMatch.hp||0,prev.maxHp||prev.hp||12);
  const baseMaxMp=Math.max(specMatch.mp||0,prev.maxMp||prev.mp||0);
  const restFlag=Boolean(raw.restNeeded);
  const startHp=restFlag?Math.max(1,Math.min(baseMaxHp,raw.hp||Math.ceil(baseMaxHp*0.25))):baseMaxHp;
  const spells=[...new Set([...(specMatch.spells||[]),...(prev.spells||[])])];
  return {
   ...specMatch,
   ...prev,
   x:hx,y:hy,
   hp:startHp,maxHp:baseMaxHp,mp:baseMaxMp,maxMp:baseMaxMp,
   canCarry:Boolean(specMatch.canCarry||prev.canCarry||prev.id==='primrose'),
   canRelight:Boolean(specMatch.canRelight||prev.canRelight||prev.id==='soren'),
   restNeeded:restFlag,
   items:Array.isArray(prev.items)?[...prev.items]:[...(specMatch.items||['herb'])],
   spells,
   _appliedMods:null
  };
 });
 if(Array.isArray(spec.guestAllies)&&spec.guestAllies.length){
  for(const ga of spec.guestAllies){
   out.push({...structuredClone(ga),rescueGuest:true});
  }
 }
 return out;
}
function eligiblePromotionOwls(){
 if(!storyFlags.act2EzylrybRescued)return [];
 storyFlags.promotions=storyFlags.promotions||{};
 const roster=explorePartyList();
 return Object.keys(PROMOTIONS||{}).map(id=>roster.find(u=>u.id===id)).filter(u=>u&&(u.lv||1)>=PROMOTION_LEVEL&&!storyFlags.promotions[u.id]);
}
function ensurePromotionModal(){
 let dlg=$('promotion-modal');
 if(dlg)return dlg;
 dlg=document.createElement('dialog');
 dlg.id='promotion-modal';
 dlg.className='promo-modal';
 dlg.setAttribute('aria-label','The Rite of the Chaws');
 dlg.innerHTML='<div class="promo-panel"><header class="promo-head"><div><div class="promo-kicker">COUNCIL HOLLOW · THE RITE OF THE CHAWS</div><h2 class="promo-title" id="promo-title">Choose a Path</h2><p class="promo-sub" id="promo-sub"></p><div class="promo-secret-banner" id="promo-secret-banner" hidden></div></div><button type="button" class="trials-close" id="promo-close" aria-label="Close Rite of the Chaws">✕</button></header><div class="promo-branches" id="promo-branches"></div><div class="promo-confirm" id="promo-confirm" hidden><p class="promo-confirm-text" id="promo-confirm-text">The Tree does not ask twice.</p><div class="promo-confirm-actions"><button type="button" class="promo-btn-yes" id="promo-confirm-yes">Yes</button><button type="button" class="btn-secondary" id="promo-confirm-no">Go back</button></div></div><footer class="promo-foot"><span class="promo-foot-note">Promotion is permanent. Review both Chaw paths carefully.</span><button type="button" class="btn-secondary" id="promo-cancel">Step back</button></footer></div>';
 document.body.appendChild(dlg);
 return dlg;
}
function openPromotionPreviewForOwl(owlId){
 return new Promise(resolve=>{
  const dlg=ensurePromotionModal();
  const branches=Object.values(PROMOTIONS?.[owlId]||{});
  const roster=explorePartyList();
  const baseU=roster.find(u=>u.id===owlId);
  if(!baseU||!branches.length){resolve(null);return;}
  const hasSecret=hasSecretItemForOwl(owlId,storyFlags);
  const secretKey=branches[0]?.secretItem;
  const secretMeta=secretKey?SECRET_ITEMS?.[secretKey]:null;
  const titleEl=dlg.querySelector('#promo-title');
  const subEl=dlg.querySelector('#promo-sub');
  const secBanner=dlg.querySelector('#promo-secret-banner');
  const grid=dlg.querySelector('#promo-branches');
  const confirmBox=dlg.querySelector('#promo-confirm');
  const confirmTxt=dlg.querySelector('#promo-confirm-text');
  const yesBtn=dlg.querySelector('#promo-confirm-yes');
  const noBtn=dlg.querySelector('#promo-confirm-no');
  const closeBtn=dlg.querySelector('#promo-close');
  const cancelBtn=dlg.querySelector('#promo-cancel');
  if(titleEl)titleEl.textContent=baseU.name+' · LV '+baseU.lv+' ('+(baseU.cls||castOf(owlId)?.cls||'OWL')+')';
  const lastPromoLbl=previousPromotionLabel(storyFlags,owlId,PROMOTIONS);
  if(subEl){
   subEl.innerHTML='Select a permanent promotion class for '+baseU.name+'.'+(lastPromoLbl?(' <span class="promo-last-time">'+lastPromoLbl+'</span>'):'');
  }
  if(secBanner){
   if(hasSecret&&secretMeta){
    secBanner.hidden=false;
    secBanner.textContent='✦ '+secretMeta.name+' held — unlocks Secret Title and +1 to every stat!';
   }else{
    secBanner.hidden=true;
    secBanner.textContent='';
   }
  }
  let pendingBranch=null;
  let settled=false;
  const finish=val=>{
   if(settled)return;
   settled=true;
   if(dlg.open)dlg.close();
   resolve(val);
  };
  const showConfirm=branch=>{
   pendingBranch=branch;
   const dTitle=promoDisplayTitle(branch,hasSecret);
   if(confirmTxt)confirmTxt.textContent='Promote '+baseU.name+' to '+dTitle+'? The Tree does not ask twice.';
   if(confirmBox)confirmBox.hidden=false;
   yesBtn?.focus?.({preventScroll:true});
  };
  if(confirmBox)confirmBox.hidden=true;
  if(grid){
   grid.innerHTML='';
   for(const branch of branches){
    const dTitle=promoDisplayTitle(branch,hasSecret);
    const artKey='battle-'+branch.art+'.webp';
    const artOk=hasAsset(artKey);
    const deltas={hp:3,mp:0,att:0,def:0,agi:0,mov:0};
    for(const pk of (branch.primary||[])){
     if(pk==='hp')deltas.hp+=1;
     else if(pk==='mp')deltas.mp+=1;
     else if(deltas[pk]!=null)deltas[pk]+=1;
    }
    if(hasSecret){
     deltas.hp+=1;deltas.mp+=1;deltas.att+=1;deltas.def+=1;deltas.agi+=1;deltas.mov+=1;
    }
    const statLines=[
     {lbl:'HP',cur:baseU.maxHp??baseU.hp,d:deltas.hp},
     {lbl:'MP',cur:baseU.maxMp??baseU.mp??0,d:deltas.mp},
     {lbl:'ATT',cur:baseU.att,d:deltas.att},
     {lbl:'DEF',cur:baseU.def,d:deltas.def},
     {lbl:'AGI',cur:baseU.agi,d:deltas.agi},
     {lbl:'MOV',cur:baseU.mov,d:deltas.mov}
    ].filter(s=>s.d>0).map(s=>'<span class="promo-stat-chip">'+s.lbl+' +'+s.d+' <small>('+s.cur+'→'+(s.cur+s.d)+')</small></span>').join('');
    const growthLines=Object.entries(branch.growth||{}).filter(([,v])=>v>0).map(([k,v])=>k.toUpperCase()+' +'+v+'/lv').join(' · ');
    const tech=branch.technique?PROMOTION_TECHNIQUES?.[branch.technique]:null;
    const abilityHtml=tech
     ?'<div class="promo-ability"><b>Technique · '+tech.name+' ('+tech.mp+' MP):</b> '+tech.desc+'</div>'
     :branch.passive?.stoopBonus
      ?'<div class="promo-ability"><b>Passive · Storm Stoop:</b> Moving at least 2 tiles in a straight line adds +'+branch.passive.stoopBonus+' damage (replaces +2).</div>'
      :branch.passive?.carryUpgrade
       ?'<div class="promo-ability"><b>Passive · Captain’s Carry:</b> Carry costs no MOV penalty and can lift an adjacent standing ally as well as a grounded ally.</div>'
       :'';
    const artHtml=artOk
     ?'<div class="promo-art-wrap"><img class="promo-stance-art" src="'+asset(artKey)+'" alt="'+dTitle+' stance"></div>'
     :'<div class="promo-art-wrap is-fallback"><span class="promo-class-tag '+promoChawTagClass(branch.chaw)+'">'+dTitle+'</span></div>';
    const card=document.createElement('article');
    card.className='promo-card';
    card.dataset.branchId=branch.id;
    card.innerHTML=
     artHtml+
     '<div class="promo-card-body">'+
      '<div class="promo-card-head"><h3 class="promo-branch-name">'+dTitle+'</h3><span class="promo-chaw-pill '+promoChawTagClass(branch.chaw)+'">'+branch.chaw+' Chaw</span></div>'+
      (hasSecret&&branch.secretTitle?'<div class="promo-secret-pill">★ Secret Title · +1 to every stat</div>':'')+
      '<p class="promo-blurb">'+branch.blurb+'</p>'+
      '<div class="promo-stats-row">'+statLines+'</div>'+
      (growthLines?'<div class="promo-growth-row"><b>Growth:</b> '+growthLines+'</div>':'')+
      abilityHtml+
      '<button type="button" class="promo-choose-btn" data-choose-branch="'+branch.id+'">Choose '+dTitle+'</button>'+
     '</div>';
    card.querySelector('[data-choose-branch]')?.addEventListener('click',()=>{sfx.tick();showConfirm(branch);});
    grid.appendChild(card);
   }
  }
  yesBtn.onclick=()=>{sfx.confirm();finish(pendingBranch);};
  noBtn.onclick=()=>{sfx.cancel();pendingBranch=null;if(confirmBox)confirmBox.hidden=true;};
  closeBtn.onclick=()=>{sfx.cancel();finish(null);};
  cancelBtn.onclick=()=>{sfx.cancel();finish(null);};
  dlg.oncancel=e=>{e.preventDefault();sfx.cancel();finish(null);};
  if(!dlg.open)dlg.showModal();
 });
}
async function openPromotionRite(){
 const eligible=eligiblePromotionOwls();
 if(!eligible.length){
  await showMidExplore(PROMOTION_RITE.notYet);
  return;
 }
 if(!storyFlags.promotionRiteIntroSeen){
  storyFlags.promotionRiteIntroSeen=true;
  save();
  await showMidExplore(PROMOTION_RITE.intro);
 }
 let pickedOwl=null;
 await showMidExplore([{
  speaker:'ezylryb',
  line:'Who steps forward for the Rite of the Chaws?',
  choices:[
   ...eligible.map(u=>({
    label:u.name+' (LV '+u.lv+(hasSecretItemForOwl(u.id)?' ★':'')+')',
    onChoose:()=>{pickedOwl=u.id;}
   })),
   {label:'Not now',lines:[{speaker:'ezylryb',line:'The Rite will wait until you are sure.'}]}
  ]
 }]);
 if(!pickedOwl)return;
 const askLine=PROMOTION_RITE.ask?.[pickedOwl];
 if(askLine)await showMidExplore([askLine]);
 const chosen=await openPromotionPreviewForOwl(pickedOwl);
 if(!chosen)return;
 storyFlags.promotions=storyFlags.promotions||{};
 storyFlags.promotions[pickedOwl]=chosen.id;
 const hasSecret=hasSecretItemForOwl(pickedOwl,storyFlags);
 const dTitle=promoDisplayTitle(chosen,hasSecret);
 carriedHeroes=explorePartyList();
 save();
 addChronicle('Rite of the Chaws: '+castOf(pickedOwl).name+' promoted to '+dTitle+' ('+chosen.chaw+' Chaw).');
 sfx.levelUp();
 playOwlMotif(pickedOwl);
 const afterLines=[...(PROMOTION_RITE.after?.[chosen.id]||[])];
 if(hasSecret&&chosen.secretItem&&PROMOTION_RITE.secretBonus?.[chosen.secretItem]){
  afterLines.push(...PROMOTION_RITE.secretBonus[chosen.secretItem]);
 }
 if(afterLines.length)await showMidExplore(afterLines);
 exploreUI();
}
function ensureTrialsModal(){
 let dlg=$('trials-modal');
 if(dlg)return dlg;
 dlg=document.createElement('dialog');
 dlg.id='trials-modal';
 dlg.className='trials-modal';
 dlg.setAttribute('aria-label','Parliament Trials');
 dlg.innerHTML='<div class="trials-panel"><header class="trials-head"><div><div class="trials-kicker">COUNCIL HOLLOW · PARLIAMENT LECTERN</div><h2 class="trials-title">Parliament Trials</h2><p class="trials-sub">Fixed-party tactical puzzles. Lose as often as you like — defeat costs nothing.</p></div><button type="button" class="trials-close" id="trials-close" aria-label="Close Parliament Trials">✕</button></header><div class="trials-list" id="trials-list"></div><footer class="trials-foot"><span class="trials-grading-note">Gold: win within target rounds with no owl grounded · Silver: win within limit · Bronze: win</span><button type="button" class="btn-secondary" id="trials-done">Close</button></footer></div>';
 document.body.appendChild(dlg);
 dlg.querySelector('#trials-close')?.addEventListener('click',()=>closeParliamentTrialsModal());
 dlg.querySelector('#trials-done')?.addEventListener('click',()=>closeParliamentTrialsModal());
 dlg.addEventListener('close',()=>{if(mode==='explore')exploreUI();});
 return dlg;
}
function closeParliamentTrialsModal(){
 const dlg=$('trials-modal');
 if(dlg?.open)dlg.close();
}
function renderParliamentTrialsModal(){
 const dlg=ensureTrialsModal();
 const list=dlg.querySelector('#trials-list');
 if(!list)return;
 const grades=storyFlags.trialGrades||{};
 list.innerHTML='';
 for(const t of (PARLIAMENT_TRIALS?.trials||[])){
  // Hide trial_rescue until S8 adds Primrose's quest board & TRIAL_BATTLES.trial_rescue.
  if(!TRIAL_BATTLES?.[t.id])continue;
  const unlocked=!t.requires||evalEncounterCondition(t.requires,storyFlags);
  const best=grades[t.id]||null;
  const partyNames=(t.party||[]).map(id=>castOf(id)?.name||id).join(' · ');
  const card=document.createElement('article');
  card.className='trial-card'+(unlocked?'':' is-locked')+(best?' has-grade grade-'+best:'');
  card.dataset.trialId=t.id;
  const gradeLabel=best?best.toUpperCase():'UNGRADED';
  const lockNote=unlocked?'':'<div class="trial-lock-note">Unlocks after completing the Siege of the Great Tree.</div>';
  card.innerHTML=
   '<div class="trial-card-main">'+
    '<div class="trial-card-top"><h3 class="trial-name">'+t.name+'</h3><span class="trial-grade-pill grade-'+(best||'none')+'">'+gradeLabel+'</span></div>'+
    '<div class="trial-meta"><span><b>Party:</b> '+partyNames+'</span> · <span><b>Limit:</b> '+t.limit+' rounds</span> · <span><b>Gold:</b> ≤'+t.goldRounds+' rounds, no owl grounded</span></div>'+
    '<div class="trial-goal">'+t.goal+'</div>'+
    lockNote+
   '</div>'+
   '<div class="trial-card-actions"><button type="button" class="trial-start-btn" data-start-trial="'+t.id+'"'+(unlocked?'':' disabled')+'>'+(unlocked?'Begin Trial':'Locked')+'</button></div>';
  list.appendChild(card);
 }
 list.querySelectorAll('[data-start-trial]').forEach(btn=>{
  btn.addEventListener('click',()=>{
   const tid=btn.getAttribute('data-start-trial');
   if(!tid||btn.disabled)return;
   closeParliamentTrialsModal();
   startParliamentTrial(tid);
  });
 });
}
async function openParliamentTrials(){
 if(!storyFlags.trialHostSeen){
  storyFlags.trialHostSeen=true;
  save();
  await showMidExplore([PARLIAMENT_TRIALS.host]);
 }
 renderParliamentTrialsModal();
 const dlg=ensureTrialsModal();
 if(!dlg.open){
  if(typeof dlg.showModal==='function')dlg.showModal();
  else dlg.setAttribute('open','');
 }
 dlg.querySelector('.trial-start-btn:not([disabled])')?.focus?.({preventScroll:true});
}
function startParliamentTrial(trialId){
 if(!TRIAL_BATTLES?.[trialId])return;
 activeEncounterContext=null;
 startArcBattle(trialId,null,false,{isTrial:true,trialId});
}
window.openParliamentTrials=openParliamentTrials;
window.startParliamentTrial=startParliamentTrial;

function renderPersonalQuestsSectionHtml(){
 const items=listPersonalQuestObjectives(storyFlags,QUESTS,QUEST_ORDER);
 if(!items.length)return '';
 const badge=st=>st==='done'?'<span style="color:#9ef0b2">[DONE]</span>':st==='missed'?'<span style="color:#e69b8a">[MISSED]</span>':'<span style="color:#ffd86b">[ACTIVE]</span>';
 return '<div class="party-card" style="margin-top:8px;grid-template-columns:1fr" data-personal-quests="1"><div><b>Personal Quests</b><div class="party-skill">'+
  items.map(q=>'• '+q.title+' '+badge(q.status)).join('<br>')+
  '</div></div></div>';
}

function buildPersonalQuestNpcLines(npcId,zk){
 if(!storyFlags.act2EzylrybRescued)return null;
 ensurePersonalQuestFlags(storyFlags);
 // 1. Digger's personal quest: offered at Great Tree, entered via Kuneer Burrows (or flown from Great Tree)
 if(npcId==='digger'){
  const st=getPersonalQuestState(storyFlags,'digger');
  if((zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy')&&canOfferPersonalQuest(storyFlags,'digger',QUESTS)){
   const offer=QUESTS.digger.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'digger');
     activatePersonalQuest(storyFlags,'digger');
     addChronicle('Personal Quest: The Fleck-Cache of Ancient Kuneer — travel to Kuneer Burrows with Digger.');
    },
    choices:[
     {label:'Travel to Kuneer Burrows now',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'chapter2',x:3,y:5,dir:-1};}},
     {label:'We’ll head to Kuneer soon',lines:[{speaker:'digger',line:'Good. Meet me by the old burrows in Kuneer when you’re ready.'}]}
    ]
   }:ln);
   return offer;
  }
  if(st==='active'&&(zk==='chapter2'||zk==='chapter3')){
   return [{
    speaker:'digger',
    line:zk==='chapter2'?'The old fleck-cache shaft is just beneath these burrows. Ready to go down with me, Soren?':'Whenever you’re ready, we can head back to Kuneer and inspect that ancient cache.',
    choices:[
     {label:'Enter the Fleck-Cache of Ancient Kuneer',onChoose:()=>{storyFlags._launchPersonalQuestBattle='digger';}},
     {label:'Not yet',lines:[{speaker:'digger',line:'The sand’s kept it this long. It’ll wait a little longer.'}]}
    ]
   }];
  }
 }
 // 2 & 6. Gylfie's personal quest (The Saguaro Hollow) and Soren's personal quest (The Empty Hollow)
 if(npcId==='gylfie'&&(zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy')){
  const gSt=getPersonalQuestState(storyFlags,'gylfie');
  const sSt=getPersonalQuestState(storyFlags,'soren');
  const canG=canOfferPersonalQuest(storyFlags,'gylfie',QUESTS);
  const canS=canOfferPersonalQuest(storyFlags,'soren',QUESTS);
  if(canG&&canS){
   return [{
    speaker:'gylfie',
    line:'Soren—two trails have been weighing on me since we got back from St. Aegolius. Which one do you want to talk about first?',
    choices:[
     {label:'Gylfie’s quest · The Saguaro Hollow',lines:QUESTS.gylfie.offer.map((ln,idx,arr)=>idx===arr.length-1?{
      ...ln,
      onShow:()=>{
       offerPersonalQuest(storyFlags,'gylfie');
       activatePersonalQuest(storyFlags,'gylfie');
       syncWorldZoneMutations();
       addChronicle('Personal Quest: The Saguaro Hollow — reach Gylfie’s old saguaro east of Kuneer High Dunes.');
      },
      choices:[
       {label:'Fly to Kuneer High Dunes now',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'kuneerDunes',x:12,y:3,dir:1};}},
       {label:'We’ll fly to Kuneer soon',lines:[{speaker:'gylfie',line:'Look along the eastern edge of the High Dunes. You’ll see the three-armed saguaro from the ridge.'}]}
      ]
     }:ln)},
     {label:'Soren’s quest · The Empty Hollow',lines:QUESTS.soren.offer.map((ln,idx,arr)=>idx===arr.length-1?{
      ...ln,
      onShow:()=>{
       offerPersonalQuest(storyFlags,'soren');
       activatePersonalQuest(storyFlags,'soren');
       syncWorldZoneMutations();
       addChronicle('Personal Quest: The Empty Hollow — visit the family hollow in Tyto Forest at night.');
      },
      choices:[
       {label:'Fly to Tyto Forest tonight',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'prologue',x:12,y:4,dir:1};}},
       {label:'We’ll fly to Tyto soon',lines:[{speaker:'gylfie',line:'Whenever you’re ready, Soren. The hollow will be waiting in Tyto.'}]}
      ]
     }:ln)}
    ]
   }];
  }
  if(canG){
   return QUESTS.gylfie.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'gylfie');
     activatePersonalQuest(storyFlags,'gylfie');
     syncWorldZoneMutations();
     addChronicle('Personal Quest: The Saguaro Hollow — reach Gylfie’s old saguaro east of Kuneer High Dunes.');
    },
    choices:[
     {label:'Fly to Kuneer High Dunes now',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'kuneerDunes',x:12,y:3,dir:1};}},
     {label:'We’ll fly to Kuneer soon',lines:[{speaker:'gylfie',line:'Look along the eastern edge of the High Dunes. You’ll see the three-armed saguaro from the ridge.'}]}
    ]
   }:ln);
  }
  if(canS){
   return QUESTS.soren.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'soren');
     activatePersonalQuest(storyFlags,'soren');
     syncWorldZoneMutations();
     addChronicle('Personal Quest: The Empty Hollow — visit the family hollow in Tyto Forest at night.');
    },
    choices:[
     {label:'Fly to Tyto Forest tonight',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'prologue',x:12,y:4,dir:1};}},
     {label:'We’ll fly to Tyto soon',lines:[{speaker:'gylfie',line:'Whenever you’re ready, Soren. The hollow will be waiting in Tyto.'}]}
    ]
   }:ln);
  }
  if(gSt==='active'||sSt==='active'){
   const ch=[];
   if(gSt==='active')ch.push({label:'Fly to the Saguaro Hollow',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'saguaroHollow',x:1,y:4,dir:1};}});
   if(sSt==='active')ch.push({label:'Fly to the Empty Hollow in Tyto',onChoose:()=>{storyFlags._travelPersonalQuestZone={zoneKey:'familyNestNight',x:7,y:3,dir:-1};}});
   ch.push({label:'Not yet',lines:[{speaker:'gylfie',line:'Say the word whenever you’re ready to fly, Soren.'}]});
   return [{speaker:'gylfie',line:'Where shall we set our wings tonight, Soren?',choices:ch}];
  }
 }
 // 3. Otulissa's personal quest: Strix Struma's Lesson (playable ONLY before ch6Started)
 if(npcId==='otulissa'&&(zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy')){
  if(isOtulissaQuestMissed(storyFlags)){
   markPersonalQuestMissed(storyFlags,'otulissa');
   if(!storyFlags.otulissaMissedLineSeen){
    storyFlags.otulissaMissedLineSeen=true;
    return QUESTS.otulissa.missedLine;
   }
   return null;
  }
  const oSt=getPersonalQuestState(storyFlags,'otulissa');
  if(canOfferPersonalQuest(storyFlags,'otulissa',QUESTS)){
   return QUESTS.otulissa.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'otulissa');
     activatePersonalQuest(storyFlags,'otulissa');
     addChronicle('Personal Quest: Strix Struma’s Lesson — speak with Strix Struma in Council Hollow before the Siege.');
    },
    choices:[
     {label:'Begin Strix Struma’s test now',onChoose:()=>{storyFlags._launchPersonalQuestBattle='otulissa';}},
     {label:'Meet Strix Struma in Council Hollow',lines:[{speaker:'otulissa',line:'She is waiting near the centre of Council Hollow. Do not keep the Ryb of Navigation waiting.'}]}
    ]
   }:ln);
  }
  if(oSt==='active'&&!storyFlags.ch6Started){
   return [{
    speaker:'otulissa',
    line:'Strix Struma has the three braziers lit in the old stores. Shall we begin the fleck-storm test?',
    choices:[
     {label:'Begin Strix Struma’s Fleck-Storm Trial',onChoose:()=>{storyFlags._launchPersonalQuestBattle='otulissa';}},
     {label:'Not yet',lines:[{speaker:'otulissa',line:'Very well—but do not wait until the Siege horn sounds.'}]}
    ]
   }];
  }
 }
 if(npcId==='strix_struma'&&zk==='chapter3'&&!storyFlags.ch6Started&&getPersonalQuestState(storyFlags,'otulissa')==='active'){
  return [{
   speaker:'strix_struma',speakerLabel:'STRIX STRUMA',
   line:'The braziers are lit, young owls. Ready to fly through bad air?',
   choices:[
    {label:'Begin the Fleck-Storm Trial',onChoose:()=>{storyFlags._launchPersonalQuestBattle='otulissa';}},
    {label:'Give us a moment',lines:[{speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'A navigator does not hurry, nor linger. Return when ready.'}]}
   ]
  }];
 }
 // 4. Primrose's personal quest: Ember Rescue
 if(npcId==='primrose'&&(zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy')){
  const pSt=getPersonalQuestState(storyFlags,'primrose');
  if(canOfferPersonalQuest(storyFlags,'primrose',QUESTS)){
   return QUESTS.primrose.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'primrose');
     activatePersonalQuest(storyFlags,'primrose');
     addChronicle('Personal Quest: Ember Rescue — fly with Primrose to rescue three owlets from the spruce fire.');
    },
    choices:[
     {label:'Fly to the burning spruce woods now',onChoose:()=>{storyFlags._launchPersonalQuestBattle='primrose';}},
     {label:'We’ll fly right behind you',lines:[{speaker:'primrose',line:'Don’t take long, Soren. Fire doesn’t wait for anyone.'}]}
    ]
   }:ln);
  }
  if(pSt==='active'){
   return [{
    speaker:'primrose',
    line:'The smoke over the spruce woods is getting thicker. Ready to go after those three owlets?',
    choices:[
     {label:'Begin Ember Rescue',onChoose:()=>{storyFlags._launchPersonalQuestBattle='primrose';}},
     {label:'Not yet',lines:[{speaker:'primrose',line:'Hurry—I’ll keep my talons clear for Carry.'}]}
    ]
   }];
  }
 }
 // 5. Eglantine's personal quest: What the Moon Took
 if(npcId==='eglantine'&&(zk==='chapter3'||zk==='treeRoots'||zk==='treeCanopy')){
  const eSt=getPersonalQuestState(storyFlags,'eglantine');
  if(canOfferPersonalQuest(storyFlags,'eglantine',QUESTS)){
   return QUESTS.eglantine.offer.map((ln,idx,arr)=>idx===arr.length-1?{
    ...ln,
    onShow:()=>{
     offerPersonalQuest(storyFlags,'eglantine');
     activatePersonalQuest(storyFlags,'eglantine');
     addChronicle('Personal Quest: What the Moon Took — return to Tyto Forest with Eglantine to face the shadows.');
    },
    choices:[
     {label:'Fly back to Tyto Forest with Eglantine',onChoose:()=>{storyFlags._launchPersonalQuestBattle='eglantine';}},
     {label:'We’ll go together soon',lines:[{speaker:'eglantine',line:'Thank you, Soren. Just knowing you’ll come makes the dream smaller already.'}]}
    ]
   }:ln);
  }
  if(eSt==='active'){
   return [{
    speaker:'eglantine',
    line:'Ready to fly back to Tyto Forest and look at our old hollow while we’re awake?',
    choices:[
     {label:'Face the shadows in Tyto',onChoose:()=>{storyFlags._launchPersonalQuestBattle='eglantine';}},
     {label:'Not yet',lines:[{speaker:'eglantine',line:'Alright. Whenever you’re ready, Soren.'}]}
    ]
   }];
  }
 }
 return null;
}

async function startPersonalQuestBattle(owlId){
 const q=QUESTS?.[owlId];
 const battleId=q?.battleId;
 if(!q||!battleId||!ARC_BATTLES?.[battleId])return;
 ensurePersonalQuestFlags(storyFlags);
 if(getPersonalQuestState(storyFlags,owlId)==='none'||getPersonalQuestState(storyFlags,owlId)==='offered'){
  activatePersonalQuest(storyFlags,owlId);
 }
 if(owlId==='eglantine'&&Array.isArray(q.arrive)&&q.arrive.length){
  await showMidExplore(q.arrive);
 }
 if(Array.isArray(q.battleIntro)&&q.battleIntro.length){
  await showMidExplore(q.battleIntro);
 }
 startArcBattle(battleId,null,false,{questId:owlId});
}
window.startPersonalQuestBattle=startPersonalQuestBattle;
window.buildPersonalQuestNpcLines=buildPersonalQuestNpcLines;

function startArcBattle(battleId,snapshot=null,resultSeen=false,extraOpts=null){
 const spec=ARC_BATTLES?.[battleId];
 if(!spec)return;
 if(hasOnlinePacks&&canDecodeBrowserImages){
  const p=ensureImmediateKeys(collectBattleImmediateKeys(spec,snapshot),packsForArcBattle(battleId),{label:spec.title||battleId,showUi:true});
  if(p){
   const seq=++packTransitionSeq;
   return p.then(()=>{if(seq!==packTransitionSeq)return;return startArcBattle(battleId,snapshot,resultSeen,extraOpts);});
  }
 }
 showAllThreats=false;
 activeCustomBattleId=battleId;
 customBattleReturn=won=>finishArcBattle(battleId,won);
 inCamp=false;inPrologue=false;inTytoWest=false;chapterIndex=2;
  ensureAudio();mode='battle';locked=false;setScreen('game');clearActorNodes();applyTheme();
 resetExploreCameraRig(0,0);if(typeof syncMovePilotUI==='function')syncMovePilotUI();
 if(snapshot){
  state=structuredClone(snapshot);
  state.customBattleId=battleId;
 }else{
  const entrySnap=captureEncounterEntry();
  const siegeText=SIEGE_BATTLE_TEXT?.[battleId];
  const cfg=structuredClone(siegeText?{...spec,...siegeText}:spec);
  const isSiege=battleId.startsWith('siege');
  const isEncounter=Boolean(ENCOUNTER_BATTLES?.[battleId]);
  const isTrial=Boolean(TRIAL_BATTLES?.[battleId]);
  if(battleId==='act2FleckStores'){
   if(storyFlags.act2HighScouted)cfg.calmRound1=true;
   if(storyFlags.act2LowSabotaged&&cfg.fleckSources?.[0]){
    cfg.fleckSources[0].radius=1;
   }
  }
  if(battleId==='siegePicket'){
   storyFlags.ch6Stage=1;
   if(storyFlags.siegePicketPlan==='fleck_rafts'&&cfg.fleckSources?.[1]){
    cfg.fleckSources[1].active=false;
   }else if(storyFlags.siegePicketPlan==='beacons'){
    cfg.beaconBonusRounds=2;
   }
  }else if(battleId==='siegeFlightDeck'){
   storyFlags.ch6Stage=2;
  }else if(battleId==='siegeCouncilHollow'){
   storyFlags.ch6Stage=3;
   if(storyFlags.siegeTunnelRoute==='spring_root'&&cfg.springRootStarts){
    cfg.calmRound1=false;
    for(const hu of cfg.heroes){
     const pos=cfg.springRootStarts[hu.id];
     if(Array.isArray(pos)){hu.x=pos[0];hu.y=pos[1];}
    }
   }else{
    cfg.calmRound1=true;
   }
  }
  if(battleId==='hoolemereMistPatrol'){
   const dig=cfg.heroes.find(h=>h.id==='digger');
   const twi=cfg.heroes.find(h=>h.id==='twilight');
   const sor=cfg.heroes.find(h=>h.id==='soren');
   const pri=cfg.heroes.find(h=>h.id==='primrose');
   const c1=cfg.enemies.find(e=>e.id==='crow1');
   const cr1=cfg.enemies.find(e=>e.id==='courier1');
   if(storyFlags.patrolDiggerChoice==='chalk_ridge'){
    if(dig){dig.x=4;dig.y=2;}
    if(c1)c1.defDebuff=2;
   }else{
    if(dig)dig.items=[...(dig.items||[]),'herb'];
    if(sor)sor.defBuff=Math.min(4,(sor.defBuff||0)+1);
    if(pri)pri.defBuff=Math.min(4,(pri.defBuff||0)+1);
   }
   if(storyFlags.patrolTwilightChoice==='hold_causeway'){
    if(twi){twi.x=6;twi.y=5;twi.defBuff=Math.min(4,(twi.defBuff||0)+2);}
   }else if(storyFlags.patrolTwilightChoice==='flank_with_band'){
    for(const hu of cfg.heroes)hu.agiBuff=Math.min(4,(hu.agiBuff||0)+1);
   }
   if(storyFlags.patrolPrimroseChoice==='relight_beacon'){
    cfg.beaconLit=true;
   }else if(storyFlags.patrolPrimroseChoice==='intercept_courier'){
    if(pri){pri.x=5;pri.y=3;}
    if(cr1){cr1.hp=Math.max(1,cr1.hp-5);cr1.mov=Math.max(2,cr1.mov-1);}
   }
  }
  if(isEncounter){
   cfg.flightRules=true;
   cfg.heroes=buildCarriedPartyForEncounter(spec,cfg);
   carriedHeroes=null;
   const contact=extraOpts?.encounterContact||activeEncounterContext?.contact||'meet';
   applyEncounterContactSetup(cfg,contact);
  }else if(isTrial){
   cfg.flightRules=true;
   if(Array.isArray(carriedHeroes)&&carriedHeroes.length){
    cfg.heroes=cfg.heroes.map(hSpec=>{
     const prevRaw=carriedHeroes.find(u=>u.id===hSpec.id);
     if(!prevRaw)return hSpec;
     const prev=stripUnitMods(prevRaw);
     const spells=[...new Set([...(hSpec.spells||[]),...(prev.spells||[])])];
     const baseMaxHp=Math.max(hSpec.hp||0,prev.maxHp||0);
     const baseMaxMp=Math.max(hSpec.mp||0,prev.maxMp||0);
     return {...hSpec,lv:Math.max(hSpec.lv||1,prev.lv||1),exp:prev.exp??0,hp:baseMaxHp,maxHp:baseMaxHp,mp:baseMaxMp,maxMp:baseMaxMp,att:Math.max(hSpec.att||1,prev.att||1),def:Math.max(hSpec.def||0,prev.def||0),agi:Math.max(hSpec.agi||1,prev.agi||1),canCarry:Boolean(hSpec.canCarry||prev.canCarry),canRelight:Boolean(hSpec.canRelight||prev.canRelight||hSpec.id==='soren'),restNeeded:false,items:Array.isArray(prev.items)&&prev.items.length?[...prev.items]:[...(hSpec.items||['herb'])],spells,_appliedMods:null};
    });
   }
   carriedHeroes=null;
  }else if(spec.questId){
   cfg.flightRules=true;
   if(Array.isArray(carriedHeroes)&&carriedHeroes.length){
    const carriedIds=new Set(carriedHeroes.map(u=>u.id));
    const reqSet=new Set([spec.questId,...(spec.missionCritical||[])]);
    cfg.heroes=cfg.heroes.filter(hSpec=>hSpec.rescueOwlet||hSpec.captive||reqSet.has(hSpec.id)||carriedIds.has(hSpec.id)).map(hSpec=>{
     const prevRaw=carriedHeroes.find(u=>u.id===hSpec.id);
     if(!prevRaw)return hSpec;
     const prev=stripUnitMods(prevRaw);
     const spells=[...new Set([...(hSpec.spells||[]),...(prev.spells||[])])];
     const baseMaxHp=Math.max(hSpec.hp||0,prev.maxHp||0);
     const baseMaxMp=Math.max(hSpec.mp||0,prev.maxMp||0);
     const restFlag=Boolean(prevRaw.restNeeded);
     const startHp=restFlag?Math.max(1,Math.min(baseMaxHp,prevRaw.hp||Math.ceil(baseMaxHp*0.25))):baseMaxHp;
     return {...hSpec,lv:Math.max(hSpec.lv||1,prev.lv||1),exp:prev.exp??0,hp:startHp,maxHp:baseMaxHp,mp:baseMaxMp,maxMp:baseMaxMp,att:Math.max(hSpec.att||1,prev.att||1),def:Math.max(hSpec.def||0,prev.def||0),agi:Math.max(hSpec.agi||1,prev.agi||1),canCarry:Boolean(hSpec.canCarry||prev.canCarry),canRelight:Boolean(hSpec.canRelight||prev.canRelight||hSpec.id==='soren'),restNeeded:restFlag,items:Array.isArray(prev.items)?[...prev.items]:[...(hSpec.items||[])],spells,_appliedMods:null};
    });
   }
   carriedHeroes=null;
  }else if(carriedHeroes){
   cfg.heroes=cfg.heroes.map(hSpec=>{
    const prevRaw=carriedHeroes.find(u=>u.id===hSpec.id);
    if(!prevRaw)return hSpec;
    const prev=stripUnitMods(prevRaw);
    const spells=[...new Set([...(hSpec.spells||[]),...(prev.spells||[])])];
    const baseMaxHp=Math.max(hSpec.hp||0,prev.maxHp||0);
    const baseMaxMp=Math.max(hSpec.mp||0,prev.maxMp||0);
    // Between Siege stages, the Tree's healers restore every owl to full HP/MP and clear Hard restNeeded.
    const restFlag=isSiege?false:Boolean(prevRaw.restNeeded);
    const startHp=restFlag?Math.max(1,Math.min(baseMaxHp,prevRaw.hp||Math.ceil(baseMaxHp*0.25))):baseMaxHp;
    return {...hSpec,lv:prev.lv,exp:prev.exp,hp:startHp,maxHp:baseMaxHp,mp:baseMaxMp,maxMp:baseMaxMp,att:prev.att,def:prev.def,agi:prev.agi,canCarry:Boolean(hSpec.canCarry||prev.canCarry),canRelight:Boolean(hSpec.canRelight||prev.canRelight||hSpec.id==='soren'),restNeeded:restFlag,items:Array.isArray(prev.items)?[...prev.items]:[...(hSpec.items||[])],spells,_appliedMods:null};
   });
   carriedHeroes=null;
  }
  if(battleId==='hoolemereMistPatrol'&&storyFlags._hoolemereCrossingMode&&!storyFlags.greatTreeOpeningSeen){
   storyFlags._hoolemereCrossingMode=false;
   cfg.heroes=cfg.heroes.filter(u=>u.id!=='otulissa'&&u.id!=='primrose');
  }
  {
   const ot=cfg.heroes.find(u=>u.id==='otulissa');
   if(ot){
    const cleaned=(ot.spells||[]).filter(id=>id!=='fleck_read');
    ot.spells=(storyFlags.act2OtulissaSkillUnlocked||isSiege||isTrial||battleId==='questStrixLesson')?[...cleaned,'fleck_read']:cleaned;
   }
  }
  if(bonusAtt>0){
   cfg.heroes=cfg.heroes.map(u=>u.captive?u:{...u,att:u.att+bonusAtt});
   bonusAtt=0;
  }
  while(bonusHerbs>0&&cfg.heroes[0]){cfg.heroes[0].items=[...(cfg.heroes[0].items||[]),'herb'];bonusHerbs--;}
  const battlePartyIds=new Set(cfg.heroes.map(u=>u.id));
  if(storyFlags.tytoPlithiverRecruited)battlePartyIds.add('plithiver');
  cfg.heroes=cfg.heroes.map(u=>u.captive?u:ensureUnitMods(u,battlePartyIds));
  cfg.bondRanks={...(storyFlags.bondRanks||{})};
  cfg.defeatMode=resolveBattleDefeatMode(cfg);
  cfg.ngPlus=Number(storyFlags.ngPlus||0);
  cfg.bandOfFourUnlocked=Boolean(storyFlags.bandOfFourUnlocked);
  applyTripleTechFlagsToCfg(cfg);
  resetBattleBondTrackers();
  const worldMods=applyHearthAndConsequenceBattleModifiers(cfg,storyFlags,{battleId});
  state=createBattle(cfg);
  state.customBattleId=battleId;
  state._encounterEntry=entrySnap;
  if(isEncounter){
   const found=findEncounterSpecByBattleId(battleId);
   state._encounterMeta={
    encId:extraOpts?.encounterSpec?.id||activeEncounterContext?.encId||found?.enc?.id||battleId,
    zoneKey:extraOpts?.encounterZoneKey||activeEncounterContext?.zoneKey||found?.zoneKey||entrySnap?.returnZone?.zoneKey||'treeRoots',
    contact:extraOpts?.encounterContact||activeEncounterContext?.contact||'meet',
    returnStart:extraOpts?.encounterReturnStart||activeEncounterContext?.returnStart||found?.zone?.start||[1,7]
   };
  }
  if(worldMods.length)state._worldModNotes=worldMods;
 }
 updateMusic();
 paintMap(state.map,spec.mapBg);save();
 if(state.status==='won'){
  if(resultSeen){showArcEnd(battleId,true);return;}
  void finishArcBattle(battleId,true);return;
 }
 if(state.status==='lost'){showArcEnd(battleId,false);return;}
 const encContactBanner=state?._encounterMeta?.contact==='ambush'?'AMBUSH · FIRST-STRIKE ATB CHARGED!':(state?._encounterMeta?.contact==='spotted'?'SPOTTED · PATROL ATTACKS!':(spec.title||'ENCOUNTER').toUpperCase());
 const trialBanner=TRIAL_BATTLES?.[battleId]?('PARLIAMENT TRIAL · '+(spec.title||battleId).toUpperCase()):null;
 const arcBanner=snapshot?'ENCOUNTER RESUMED':(trialBanner||(ENCOUNTER_BATTLES?.[battleId]?encContactBanner:battleId==='siegePicket'?'SIEGE STAGE 1 · HOLD THE HOOLEMERE SHINGLE':battleId==='siegeFlightDeck'?'SIEGE STAGE 2 · KEEP THE LANTERN-HOLLOWS BURNING':battleId==='siegeCouncilHollow'?'SIEGE FINALE · METAL BEAK IN COUNCIL HOLLOW':battleId==='act2MaskedLeader'?'FREE EZYLRYB & BREAK THE PURE ONE GUARD':battleId==='hoolemereMistPatrol'?'SCATTER THE HOOLEMERE MIST PATROL':battleId==='aggiePitsSkirmish'?'DEFEAT OVERSEER FINNY & PIT SENTINELS':battleId==='twilightBallad'?'ROUT GRIZZ & THE DOWN-CLAW SCAVENGERS':(spec.title||'SMASH ALL FLECK BRAZIERS').toUpperCase()));
 startCtBattleFromState(spec,{
  battleId,
  mapBg:spec.mapBg,
  bannerText:arcBanner,
  canFlee:Boolean(ENCOUNTER_BATTLES?.[battleId]),
  isTrial:Boolean(TRIAL_BATTLES?.[battleId]),
  onFinish:won=>finishArcBattle(battleId,won)
 });
}
async function finishArcBattle(battleId,won){
 const spec=ARC_BATTLES?.[battleId];
 if(!spec)return;
 if(!won){
  if(TRIAL_BATTLES?.[battleId]){
   setHudForCutscene(true);
   await showMidScene([PARLIAMENT_TRIALS.failLine]);
  }
  showArcEnd(battleId,false);
  return;
 }
 scoreEngine?.playStinger?.('victory');
 consumeHearthBuff(storyFlags);
 setHudForCutscene(true);
 for(const u of state.units)if(u.side==='enemy'&&!(battleId==='siegeCouncilHollow'&&u.id==='metal_beak'))nodes[u.id]?.classList.add('exiting');
 if(battleId==='siegePicket'){
  await showMidScene(buildAct3Lines('picketVictory'));
  await showMidScene(buildAct3Lines('strixStrumaFalls'));
 }else if(battleId==='siegeFlightDeck'){
  await showMidScene(buildAct3Lines('flightDeckVictory'));
 }else if(battleId==='siegeCouncilHollow'){
  if(hasOnlinePacks&&!reduced.matches){
   const unmaskClip=cutsceneSrc('cutscene-metal-beak-unmasked.mp4');
   if(unmaskClip){
    await playAct1Cutscene({
     clips:[unmaskClip],title:'The Mask Breaks',skipLabel:'Skip · Continue',
     ariaLabel:'Metal Beak’s iron mask cracks open in Council Hollow'
    });
   }
  }
  await showMidScene(buildAct3Lines('metalBeakCracked'));
  await showMidScene(buildAct3Lines('siegeBroken'));
 }else if(battleId==='act2FleckStores'){
  storyFlags.act2FleckCleared=true;
  await showMidScene(buildAct2Lines('fleckStoresVictory'));
 }else if(battleId==='act2MaskedLeader'){
  storyFlags.act2EzylrybRescued=true;
  await showMidScene(buildAct2Lines('maskedLeaderEscape'));
 }else if(battleId==='aggiePitsSkirmish'){
  storyFlags.aggiePitsSkirmishWon=true;
  storyFlags.bag=storyFlags.bag||[];
  storyFlags.bag.push('herb');
  addChronicle('Act I Skirmish: Soren and Gylfie drove Overseer Finny’s sentinels back in the Pellet Pits, securing +1 Medicinal Moss.');
  await showMidScene([
   {speaker:'overseer',line:'Stand back—stand back! Sentinels, clear the lower chute! If Ablah General Skench hears two unblinked fledglings scattered a pit watch, she’ll have all our numbers!'},
   {speaker:'sorter',line:'Quiet... everybody back over your tin dishes before the upper lantern turns. Nobody on this floor has ever made an overseer step backward before.'},
   {speaker:'beanpole',line:'Here—Finny dropped the key-hook to the first-aid tin when your wing-gust tipped her tray. Take this dried moss poultice before she remembers it.'},
   {speaker:'gylfie',line:'Keep your beaks over the bones as if nothing happened. We won’t forget who helped us down here.'}
  ]);
 }else if(battleId==='hoolemereMistPatrol'){
  const isPreTreeCrossing=!storyFlags.greatTreeReached&&!storyFlags.greatTreeOpeningSeen;
  storyFlags.hoolemerePatrolCleared=true;
  storyFlags.hoolemereCrossingDone=true;
  storyFlags.hoolemereCrossingOnly=isPreTreeCrossing;
  await showMidScene(buildAct2Lines('hoolemerePatrolVictory'));
 }else if(battleId==='twilightBallad'){
  storyFlags.twilightQuestComplete=true;
  storyFlags.bondRanks=storyFlags.bondRanks||{};
  storyFlags.bondRanks.soren_twilight='A';
  storyFlags.bondRanks.digger_twilight='A';
  storyFlags.equippedAccessories=storyFlags.equippedAccessories||{};
  storyFlags.equippedAccessories.twilight='down_claws';
  storyFlags.ownedAccessories=storyFlags.ownedAccessories||[];
  if(!storyFlags.ownedAccessories.includes('down_claws'))storyFlags.ownedAccessories.push('down_claws');
  const twi=state.units.find(u=>u.id==='twilight');
  if(twi){
   const pIds=new Set(state.units.filter(u=>u.side==='hero'&&!u.rescueGuest).map(u=>u.id));
   if(storyFlags.tytoPlithiverRecruited)pIds.add('plithiver');
   Object.assign(twi,ensureUnitMods(twi,pIds));
  }
  unlockFolio('twilight_ballad_great_down',{quiet:true});
  addChronicle('Character Quest: Twilight reclaimed the Great Down Battle Claws (+3 ATT, +1 DEF, +1 Max MP) and deepened his Band Bonds to Rank A.');
  await showMidScene(buildAct2Lines('twilightQuestVictory'));
 }else if(ENCOUNTER_BATTLES?.[battleId]){
  const meta=state._encounterMeta||{};
  const found=findEncounterSpecByBattleId(battleId);
  const enc=found?.enc||activeEncounterContext?.enc||null;
  const encId=meta.encId||enc?.id||battleId;
  const encZoneKey=meta.zoneKey||found?.zoneKey||currentZoneKey;
  if(!enc||enc.once!==false){
   storyFlags.encountersCleared=Array.isArray(storyFlags.encountersCleared)?storyFlags.encountersCleared:[];
   if(!storyFlags.encountersCleared.includes(encId))storyFlags.encountersCleared.push(encId);
   vanishedNpcs.add(encId);
  }
  if(enc?.setsFlag)storyFlags[enc.setsFlag]=true;
  const winLines=filterEncounterLines(enc?.winLines||[],state,encZoneKey);
  if(winLines.length)await showMidScene(winLines);
 }else if(TRIAL_BATTLES?.[battleId]){
  const trialMeta=(PARLIAMENT_TRIALS?.trials||[]).find(t=>t.id===battleId)||{id:battleId,limit:spec.maxRounds,goldRounds:spec.goldRounds};
  const grade=state._ctTrialGrade||gradeTrial(trialMeta,state)||'bronze';
  storyFlags.trialGrades=storyFlags.trialGrades||{};
  const prevGrade=storyFlags.trialGrades[battleId]||null;
  const best=bestTrialGrade(prevGrade,grade);
  storyFlags.trialGrades[battleId]=best;
  state._trialGrade=grade;
  state._trialBest=best;
  awardBattleVictoryDrops(battleId,state,{trialMeta,trialGrade:grade});
  if(grade==='gold'&&prevGrade!=='gold'){
   await showMidScene([PARLIAMENT_TRIALS.goldLine]);
  }
 }else if(spec.questId&&QUESTS?.[spec.questId]){
  const qOwl=spec.questId;
  const q=QUESTS[qOwl];
  const res=completePersonalQuest(storyFlags,qOwl,QUESTS);
  addChronicle(res.chronicle);
  if(Array.isArray(q.done)&&q.done.length)await showMidScene(q.done);
  if(q.reward?.unlockTriple==='hearth_and_star'&&HEARTH_AND_STAR_UNLOCK_LINE){
   await showMidScene([HEARTH_AND_STAR_UNLOCK_LINE]);
  }
 }
 if(!TRIAL_BATTLES?.[battleId]){
  const isStoryArc=!ENCOUNTER_BATTLES?.[battleId];
  awardBattleVictoryDrops(battleId,state,{isStoryBattle:isStoryArc});
 }
 const isTrialWin=Boolean(TRIAL_BATTLES?.[battleId]);
 const isQuestWin=Boolean(spec.questId);
 const rawPlayedHeroes=prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'&&!u.rescueGuest&&!u.rescueOwlet&&u.id!=='ezylryb'&&(battleId==='act2MaskedLeader'||!u.captive)),state);
 const playedHeroes=(battleId.startsWith('siege')||isTrialWin||isQuestWin)
  ?rawPlayedHeroes.map(u=>({...u,hp:u.maxHp,mp:u.maxMp,restNeeded:false}))
  :rawPlayedHeroes;
 const prevCarried=Array.isArray(state._encounterEntry?.carriedHeroes)?state._encounterEntry.carriedHeroes:[];
 const carry=prevCarried.length
  ?[...playedHeroes,...prevCarried.filter(pu=>!playedHeroes.some(hu=>hu.id===pu.id)).map(pu=>(battleId.startsWith('siege')||isTrialWin||isQuestWin)?{...pu,hp:pu.maxHp??pu.hp,mp:pu.maxMp??pu.mp??0,restNeeded:false}:{...pu})]
  :playedHeroes;
 showArcEnd(battleId,true,carry);
}
function formatCtResultStats(st,{won,trialGrade=null,trialBest=null,isTrial=false}={}){
 const sum=st?._ctSummary;
 if(!won){
  return isTrial
   ?'Defeat in a Parliament Trial costs nothing. Try again or return to Council Hollow.'
   :'Retry restarts cleanly at the start of the encounter with full ATB setup.';
 }
 const timeStr=sum?`${sum.elapsedSec.toFixed(1)}s`:`${(st?.round||1)*6}s`;
 const actStr=sum?`${sum.actionsTaken} actions`:'battle cleared';
 const comboStr=(sum&&sum.comboCount>0)?` · ${sum.comboCount} combo${sum.comboCount===1?'':'s'}`:'';
 const benchStr=(sum&&sum.benchIds?.length)?' · Bench +75% EXP':'';
 if(trialGrade){
  return `Grade: ${trialGrade.toUpperCase()} (Best: ${(trialBest||trialGrade).toUpperCase()}) · ${timeStr} · ${actStr}${comboStr}`;
 }
 return `Cleared in ${timeStr} · ${actStr}${comboStr}${benchStr}`;
}
function renderResultRoster(units,won){
 const sum=state?._ctSummary||null;
 const activeSet=new Set(sum?.activeIds||[]);
 const benchSet=new Set(sum?.benchIds||[]);
 const gainMap=new Map((sum?.expGains||[]).map(g=>[g.id,g]));
 return (units||[]).filter(u=>u.side==='hero').map(u=>{
  const c=castOf(u.id);
  const wasDown=Boolean(isGrounded(u)||u.carriedOff||(u.hp??0)<=0);
  const vKey=(won&&!wasDown)?pickAsset(c?.battleVictory,null):null;
  const img=vKey?'<img class="roster-victory-img" src="'+asset(vKey)+'" alt="'+u.name+'">':'';
  const gain=gainMap.get(u.id);
  const badges=[];
  if(won&&activeSet.has(u.id))badges.push('<span class="ct-roster-badge is-trio">★ ACTIVE TRIO'+(gain?` +${gain.exp} EXP`:'')+'</span>');
  else if(won&&benchSet.has(u.id))badges.push('<span class="ct-roster-badge is-bench">BENCH 75%'+(gain?` +${gain.exp} EXP`:'')+'</span>');
  if(won&&gain&&gain.lvUps>0)badges.push('<span class="ct-roster-badge is-lvlup">▲ LEVEL UP!</span>');
  const badgeHtml=badges.length?'<div class="ct-roster-badges">'+badges.join('')+'</div>':'';
  const statLine=(won&&wasDown)
   ?'<span class="roster-grounded-note">KO’d · recovers at the next camp</span>'
   :'HP '+u.hp+'/'+u.maxHp+' · EXP '+u.exp+'/100';
  return '<div class="roster-card'+(vKey?' has-victory-img':'')+'">'+img+'<div><b>'+u.name+' · LV '+u.lv+'</b><br>'+statLine+badgeHtml+'</div></div>';
 }).join('');
}
function leaderDownInfo(st){
 const lostEv=(st?.events||[]).find(e=>e.type==='lost');
 if(lostEv?.reason==='leader_down'){
  const lid=lostEv.leaderId||st?.leaderId||'soren';
  const lname=lostEv.leaderName||unit(st,lid)?.name||castOf(lid).name||'Soren';
  return {leaderId:lid,title:lname+' is down!',sub:'The Band won\'t fly on without '+heroObjPronoun(lid)+'.'};
 }
 return null;
}
function showArcEnd(battleId,won,carry=null){
 const baseSpec=ARC_BATTLES?.[battleId];
 if(!baseSpec)return;
 const spec=SIEGE_BATTLE_TEXT?.[battleId]?{...baseSpec,...SIEGE_BATTLE_TEXT[battleId]}:baseSpec;
 const rawPlayed=carry||prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'&&!u.rescueGuest&&u.id!=='ezylryb'&&(battleId==='act2MaskedLeader'||!u.captive)),state);
 const playedHeroes=(won&&battleId.startsWith('siege'))
  ?rawPlayed.map(u=>({...u,hp:u.maxHp??u.hp,mp:u.maxMp??u.mp??0,restNeeded:false}))
  :rawPlayed;
 const prevCarried=(!carry&&Array.isArray(state._encounterEntry?.carriedHeroes))?state._encounterEntry.carriedHeroes:[];
 const heroesOut=prevCarried.length
  ?[...playedHeroes,...prevCarried.filter(pu=>!playedHeroes.some(hu=>hu.id===pu.id)).map(pu=>(won&&battleId.startsWith('siege'))?{...pu,hp:pu.maxHp??pu.hp,mp:pu.maxMp??pu.mp??0,restNeeded:false}:{...pu})]
  :playedHeroes;
 const ldInfo=!won?leaderDownInfo(state):null;
 if($('leader-down-banner'))$('leader-down-banner').hidden=true;
 if(won&&!Array.isArray(state?._battleDrops)&&!TRIAL_BATTLES?.[battleId]){
  awardBattleVictoryDrops(battleId,state,{isStoryBattle:!ENCOUNTER_BATTLES?.[battleId]});
 }
 mode='result';save();setScreen('result');updateMusic();
 $('result-kicker').textContent=won?spec.endWin.kicker:(ldInfo?'THE BAND HALTS':spec.endLose.kicker);
 $('result-title').textContent=won?spec.endWin.title:(ldInfo?ldInfo.title:spec.endLose.title);
 $('result-copy').textContent=won?spec.endWin.copy:(ldInfo?(ldInfo.sub+' '+spec.endLose.copy):spec.endLose.copy);
 $('result-roster').innerHTML=renderResultRoster(state.units,won);
 renderResultDrops(won?(state?._battleDrops||[]):[]);
 const trialGrade=TRIAL_BATTLES?.[battleId]?(state?._trialGrade||storyFlags.trialGrades?.[battleId]||null):null;
 $('result-stats').textContent=formatCtResultStats(state,{
  won,
  trialGrade,
  trialBest:state?._trialBest||storyFlags.trialGrades?.[battleId]||trialGrade,
  isTrial:Boolean(TRIAL_BATTLES?.[battleId])
 });
 const replayBtn=$('result-replay-stand');
 if(replayBtn)replayBtn.hidden=true;
 if(won&&battleId==='siegePicket'){
  $('result-main').textContent='NEXT: UPPER FLIGHT DECK';
  $('result-alt').textContent='TITLE SCREEN';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   showScene(buildAct3Lines('flightDeckBrief'),()=>startArcBattle('siegeFlightDeck'));
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   mode='title';setScreen('title');$('start').focus({preventScroll:true});
  };
 }else if(won&&battleId==='siegeFlightDeck'){
  $('result-main').textContent='NEXT: COUNCIL HOLLOW';
  $('result-alt').textContent='TITLE SCREEN';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   showScene(buildAct3Lines('councilHollowBrief'),()=>startArcBattle('siegeCouncilHollow'));
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   mode='title';setScreen('title');$('start').focus({preventScroll:true});
  };
 }else if(won&&battleId==='siegeCouncilHollow'){
  $('result-main').textContent='DAWN OVER THE TREE · EPILOGUE';
  $('result-alt').textContent='RETURN TO GREAT TREE';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   if(typeof runSiegeEpilogue==='function')void runSiegeEpilogue();
   else enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
  };
 }else if(won&&battleId==='act2FleckStores'){
  $('result-main').textContent='NEXT: FREE EZYLRYB · MASKED LEADER';
  $('result-alt').textContent='RETURN TO GREAT TREE';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   showScene(buildAct2Lines('maskedLeaderOpening'),()=>startArcBattle('act2MaskedLeader'));
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
  };
 }else if(won&&battleId==='act2MaskedLeader'){
  $('result-main').textContent='RETURN TO GREAT TREE · SIEGE COUNCIL';
  $('result-alt').textContent='TITLE SCREEN';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
   if(!storyFlags.act2PostRescueSeen){
    void showMidExplore(buildAct2Lines('postRescueCouncil')).then(()=>{exploreUI();});
   }
  };
  $('result-alt').onclick=()=>{
   activeCustomBattleId=null;customBattleReturn=null;
   mode='title';setScreen('title');$('start').focus({preventScroll:true});
  };
 }else if(won&&battleId==='aggiePitsSkirmish'){
  $('result-main').textContent='RETURN TO PELLET PITS';
  $('result-alt').textContent='ST. AGGIE LEDGES';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.stAggiePits,{x:7,y:3,dir:1,zoneKey:'stAggiePits'});
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.chapter,{x:6,y:6,dir:1,zoneKey:'chapter'});
  };
 }else if(won&&battleId==='hoolemereMistPatrol'){
  const fromCrossing=!storyFlags.greatTreeReached||!storyFlags.greatTreeOpeningSeen;
  $('result-main').textContent=fromCrossing?'ARRIVE AT GREAT TREE · COUNCIL HOLLOW':'RETURN TO GREAT TREE · COUNCIL HOLLOW';
  $('result-alt').textContent=fromCrossing?'RETURN TO KUNEER PASS':'UPPER FLIGHT DECK';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   if(fromCrossing){
    arriveAtGreatTree(carriedHeroes);
   }else{
    enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
   }
  };
  $('result-alt').onclick=()=>{
   moves=0;
   activeCustomBattleId=null;customBattleReturn=null;
   if(fromCrossing){
    enterExploreZone(WORLD_ZONES.chapter2,{x:13,y:4,dir:-1,zoneKey:'chapter2'});
   }else{
    enterExploreZone(WORLD_ZONES.treeCanopy,{x:10,y:4,dir:1,zoneKey:'treeCanopy'});
   }
  };
 }else if(won&&battleId==='twilightBallad'){
  $('result-main').textContent='RETURN TO GREAT TREE · COUNCIL HOLLOW';
  $('result-alt').textContent='CAMPFIRE AT OASIS';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   if(!storyFlags.greatTreeReached||!storyFlags.greatTreeOpeningSeen){
    arriveAtGreatTree(carriedHeroes);
   }else{
    enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:-1,zoneKey:'chapter3'});
   }
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;
   enterExploreZone(WORLD_ZONES.campBetweenChapters,{x:6,y:6,dir:-1,zoneKey:'campBetweenChapters'});
  };
 }else if(won&&ENCOUNTER_BATTLES?.[battleId]){
  const meta=state?._encounterMeta||{};
  const retZ=state?._encounterEntry?.returnZone;
  const targetZk=meta.zoneKey||retZ?.zoneKey||'treeRoots';
  const targetZone=WORLD_ZONES?.[targetZk]||WORLD_ZONES.treeRoots;
  const rx=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.x)?retZ.x:(targetZone.start?.[0]??1);
  const ry=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.y)?retZ.y:(targetZone.start?.[1]??5);
  $('result-main').textContent='RETURN TO '+(targetZone.exploreLocation||'ZONE');
  $('result-alt').textContent='TITLE SCREEN';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(targetZone,{x:rx,y:ry,dir:1,zoneKey:targetZk});
   save();
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   mode='title';setScreen('title');$('start').focus({preventScroll:true});
  };
 }else if(won&&spec.questId){
  const retZ=state?._encounterEntry?.returnZone;
  const targetZk=spec.returnZoneKey||retZ?.zoneKey||'chapter3';
  const targetZone=WORLD_ZONES?.[targetZk]||WORLD_ZONES.chapter3;
  const rx=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.x)?retZ.x:(targetZone.start?.[0]??7);
  const ry=retZ?.zoneKey===targetZk&&Number.isFinite(retZ?.y)?retZ.y:(targetZone.start?.[1]??5);
  $('result-main').textContent='RETURN TO '+(targetZone.exploreLocation||'GREAT TREE');
  $('result-alt').textContent='COUNCIL HOLLOW';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(targetZone,{x:rx,y:ry,dir:1,zoneKey:targetZk});
   save();
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
   save();
  };
 }else if(!won&&spec.questId){
  const retZ=state?._encounterEntry?.returnZone;
  const targetZk=retZ?.zoneKey||'chapter3';
  const targetZone=WORLD_ZONES?.[targetZk]||WORLD_ZONES.chapter3;
  const rx=Number.isFinite(retZ?.x)?retZ.x:(targetZone.start?.[0]??7);
  const ry=Number.isFinite(retZ?.y)?retZ.y:(targetZone.start?.[1]??5);
  $('result-main').textContent='TRY AGAIN';
  $('result-alt').textContent='RETURN TO '+(targetZone.exploreLocation||'GREAT TREE');
  $('result-main').onclick=()=>{
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   startArcBattle(battleId,null,false,{questId:spec.questId});
  };
  $('result-alt').onclick=()=>{
   moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   if(Array.isArray(carriedHeroes)){
    carriedHeroes=carriedHeroes.map(u=>({...u,hp:u.maxHp??u.hp,mp:u.maxMp??u.mp??0,restNeeded:false}));
   }
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(targetZone,{x:rx,y:ry,dir:1,zoneKey:targetZk});
   save();
  };
 }else if(won&&TRIAL_BATTLES?.[battleId]){
  const retZ=state?._encounterEntry?.returnZone;
  const rx=retZ?.zoneKey==='chapter3'&&Number.isFinite(retZ?.x)?retZ.x:5;
  const ry=retZ?.zoneKey==='chapter3'&&Number.isFinite(retZ?.y)?retZ.y:3;
  $('result-main').textContent='RETURN TO COUNCIL HOLLOW';
  $('result-alt').textContent='PARLIAMENT TRIALS';
  $('result-main').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:rx,y:ry,dir:1,zoneKey:'chapter3'});
   save();
  };
  $('result-alt').onclick=()=>{
   carriedHeroes=heroesOut;moves=0;retries=0;
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:rx,y:ry,dir:1,zoneKey:'chapter3'});
   save();
   void openParliamentTrials();
  };
 }else if(!won&&TRIAL_BATTLES?.[battleId]){
  const retZ=state?._encounterEntry?.returnZone;
  const rx=retZ?.zoneKey==='chapter3'&&Number.isFinite(retZ?.x)?retZ.x:5;
  const ry=retZ?.zoneKey==='chapter3'&&Number.isFinite(retZ?.y)?retZ.y:3;
  $('result-main').textContent='TRY AGAIN';
  $('result-alt').textContent='RETURN TO COUNCIL HOLLOW';
  $('result-main').onclick=()=>{
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   startParliamentTrial(battleId);
  };
  $('result-alt').onclick=()=>{
   moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(WORLD_ZONES.chapter3,{x:rx,y:ry,dir:1,zoneKey:'chapter3'});
   save();
  };
 }else if(!won&&ENCOUNTER_BATTLES?.[battleId]){
  const meta=state?._encounterMeta||{};
  const retZ=state?._encounterEntry?.returnZone;
  const targetZk=meta.zoneKey||retZ?.zoneKey||'treeRoots';
  const targetZone=WORLD_ZONES?.[targetZk]||WORLD_ZONES.treeRoots;
  const startPt=Array.isArray(meta.returnStart)?meta.returnStart:(Array.isArray(targetZone.start)?targetZone.start:[1,5]);
  $('result-main').textContent='TRY AGAIN';
  $('result-alt').textContent='FALL BACK TO ENTRANCE';
  $('result-main').onclick=()=>{
   retries++;moves=0;
   const savedMeta=state?._encounterMeta?structuredClone(state._encounterMeta):null;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   startArcBattle(battleId,null,false,savedMeta?{encounterContact:savedMeta.contact,encounterZoneKey:savedMeta.zoneKey,encounterReturnStart:savedMeta.returnStart}:null);
  };
  $('result-alt').onclick=()=>{
   moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   if(Array.isArray(carriedHeroes)){
    carriedHeroes=carriedHeroes.map(u=>({...u,hp:u.maxHp??u.hp,mp:u.maxMp??u.mp??0,restNeeded:false}));
   }
   activeCustomBattleId=null;customBattleReturn=null;activeEncounterContext=null;
   enterExploreZone(targetZone,{x:startPt[0],y:startPt[1],dir:1,zoneKey:targetZk});
   save();
  };
 }else{
  const retZ=state?._encounterEntry?.returnZone;
  const fromOasis=battleId==='twilightBallad'&&retZ?.zoneKey==='campBetweenChapters';
  const fromPits=battleId==='aggiePitsSkirmish';
  const fromCrossing=battleId==='hoolemereMistPatrol'&&(!storyFlags.greatTreeReached||!storyFlags.greatTreeOpeningSeen);
  const isSiegeLoss=battleId.startsWith('siege');
  $('result-main').textContent='TRY AGAIN';
  $('result-alt').textContent=isSiegeLoss?'RETURN TO COUNCIL HOLLOW':battleId==='hoolemereMistPatrol'?(fromCrossing?'FALL BACK TO KUNEER PASS':'RETURN TO UPPER FLIGHT DECK'):fromPits?'FALL BACK TO SORTING BENCH':fromOasis?'RETURN TO OASIS CAMP':battleId==='twilightBallad'?'RETURN TO GREAT TREE':'RECOVER AT ST. AGGIE APPROACH';
  $('result-main').onclick=()=>{
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   startArcBattle(battleId,null);
  };
  $('result-alt').onclick=()=>{
   moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   activeCustomBattleId=null;customBattleReturn=null;
   if(isSiegeLoss)enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:1,zoneKey:'chapter3'});
   else if(battleId==='hoolemereMistPatrol'){
    if(fromCrossing)enterExploreZone(WORLD_ZONES.chapter2,{x:13,y:4,dir:-1,zoneKey:'chapter2'});
    else enterExploreZone(WORLD_ZONES.treeCanopy,{x:10,y:4,dir:1,zoneKey:'treeCanopy'});
   }
   else if(fromPits)enterExploreZone(WORLD_ZONES.stAggiePits,{x:1,y:2,dir:1,zoneKey:'stAggiePits'});
   else if(fromOasis)enterExploreZone(WORLD_ZONES.campBetweenChapters,{x:6,y:6,dir:-1,zoneKey:'campBetweenChapters'});
   else if(battleId==='twilightBallad')enterExploreZone(WORLD_ZONES.chapter3,{x:7,y:5,dir:-1,zoneKey:'chapter3'});
   else enterExploreZone(WORLD_ZONES.stAggieApproach,{x:2,y:4,dir:1,zoneKey:'stAggieApproach'});
  };
 }
 $('result-main').focus({preventScroll:true});
}
function exitActorNode(id){
 const n=nodes[id];
 if(!n)return;
 n.classList.remove('is-grounded');
 const pips=n.querySelector?.('.moon-pips');
 if(pips)pips.hidden=true;
 n.classList.add('exiting');
}
function syncActors(hideMovedPreview=false){
 syncFallenDecoys();
 for(const u of state.units){
  if(!alive(u)&&!isGrounded(u)){exitActorNode(u.id);continue;}
  const isAct=u.id===state.active&&alive(u);
  const x=(isAct&&preview&&!hideMovedPreview)?preview.x:u.x;
  const y=(isAct&&preview&&!hideMovedPreview)?preview.y:u.y;
  actor(u.id,x,y,{active:isAct,variant:u.variant||0});
 }
 syncArcBattleEntities(state);
}
async function triggerVictorySequence({freshCanyonEscape=false}={}){
 scoreEngine?.playStinger?.('victory');
 if(activeCustomBattleId==='tytoScuffle'||state?.customBattleId==='tytoScuffle'){
  await finishTytoScuffle(true);return;
 }
 if(customBattleReturn){
  const cb=customBattleReturn;customBattleReturn=null;
  await cb(true);return;
 }
 if(activeCustomBattleId&&ARC_BATTLES?.[activeCustomBattleId]){
  await finishArcBattle(activeCustomBattleId,true);return;
 }
 const ch=activeChapter();
 consumeHearthBuff(storyFlags);
 if(ch.id===1){setAct1Flag('canyonEscaped',true);setAct1Flag('flightUnlocked',true);}
 if(ch.id===2&&!storyFlags.kuneerAmbushResolved){storyFlags.kuneerAmbushResolved=true;addChronicle('Optional: Return to Tyto. Ask at the Oasis about the western route.');}
 if(ch.id===3){storyFlags.greatTreeReached=true;storyFlags.ch3Cleared=true;}
 if(ch.id===4){storyFlags.eglantineReunited=true;storyFlags.ch4Cleared=true;}
 if(ch.id===5){storyFlags.ch5Cleared=true;}
 setHudForCutscene(true);
 for(const u of state.units)if(u.side==='enemy')nodes[u.id]?.classList.add('exiting');
 const liveHeroes=state.units.filter(u=>u.side==='hero');
 liveHeroes.forEach((u,i)=>{
  const pos=ch.id>=3?[[7,3],[8,3],[9,3],[10,3],[8,5],[9,5],[10,5]][i%7]:ch.id===2?[[8,3],[9,3],[10,4],[11,3]][i%4]:[[9,1],[10,1]][i%2];
  actor(u.id,pos[0],pos[1],{dir:i%2===0?1:-1});
 });
 panCamera(9,ch.id>=3?4:ch.id===2?3:1);
 if(ch.id===1&&freshCanyonEscape&&!reduced.matches){
  // C5 in-engine canyon updraft glide -> PR #4 Clip 06 standing ledge beat -> C6 quiet exchange
  await playCanyonUpdraftGlide();
  const payoffSrc=cutsceneSrc('cutscene-grimble-payoff.mp4');
  if(payoffSrc){
   await playAct1Cutscene({
    clips:[payoffSrc],
    title:'Beyond the Canyon',
    skipLabel:'Skip · Continue',
    ariaLabel:'Soren and Gylfie pause beyond the moonlit canyon as a pale feather drifts upward'
   });
  }
 }
 const escLines=chapterIndex===1
  ?injectNgPlusCallback(ch.scenes.escape,storyFlags,2,l=>l?.speaker==='twilight'&&String(l?.line||'').includes('thank me by name'))
  :ch.scenes.escape;
 showScene(escLines,()=>showEnd(true));
}
let carryTargetId=null,carryDest=null,carrySafestDrop=null;
function isSiegeBattleState(st=state){
 const cid=st?.customBattleId||activeCustomBattleId||'';
 return typeof cid==='string'&&cid.startsWith('siege');
}
function triggerSiegeBark(barkId){
 if(!barkId||!state||!isSiegeBattleState(state))return false;
 const played=state.barksPlayed||(state.barksPlayed=[]);
 if(played.includes(barkId))return false;
 const lines=ACT3_SCENES?.siegeBarks?.lines?.[barkId];
 if(!Array.isArray(lines)||!lines.length)return false;
 played.push(barkId);
 save();
 const formatted=[];
 for(const l of lines){
  const c=castOf(l.speaker);
  const who=l.speakerLabel||c.name||l.speaker;
  pushDialogueLog(who,l.line);
  formatted.push(who.toUpperCase()+': “'+stripDialogueMarkup(l.line)+'”');
 }
 banner(formatted.join(' · '),2500);
 return true;
}
function beginHeroPhase(isResume=false){
 clearRescuePan();
 setHudForCutscene(false);
 if($('leader-down-banner'))$('leader-down-banner').hidden=true;
 const es=state.units.filter(u=>u.side==='enemy');
 if(!state.escapeOnly&&!state.fleckObjective&&!state.rescueObjective&&!(state.pendingEnemies?.length)&&es.length>0&&es.every(e=>!alive(e))){
  state.status='won';save();triggerVictorySequence();return;
 }
 const h=activeUnit(state);
 if(!h){return;}
 battlePhase='move';preview={x:h.x,y:h.y};chosenCmd=null;inspectId=null;
 carryTargetId=null;carryDest=null;carrySafestDrop=null;
 hoverLockUntil=Date.now()+200;lastHover='';
 syncActors();
 setCursor(h.x,h.y,true);
 panCamera(h.x,h.y);
 renderBattleHUD();
 if(!isResume&&isSiegeBattleState(state)&&state.bandOfFourUnlocked&&h.id==='soren'){
  if(dualTechsAt(state,h.x,h.y).some(d=>d.id==='band_of_four'&&d.usable)){
   triggerSiegeBark('bandOfFourReady');
  }
 }
 if(!isResume)checkBattleCoachingOnHeroTurn();
 if($('tactics-tip')&&!$('tactics-tip').hidden)$('tactics-tip-close')?.focus?.({preventScroll:true});
 else tiles.find(b=>+b.dataset.x===h.x&&+b.dataset.y===h.y)?.focus?.({preventScroll:true});
}
const WEAPON_NAMES={
 soren:'Forged Talons',
 gylfie:'Navigator Claws',
 digger:'Burrowing Talons',
 twilight:'Great Grey Claws',
 otulissa:'Scholar Talons',
 primrose:'Pygmy Dart Claws',
 eglantine:'Empathetic Mend',
 guard:'St. Aggie Iron Claws',
 raider:'Kuneer Scout Claws',
 jutt:'Sentry Hooked Claws',
 jatt:'Raider Leader Claws',
 crow:'Pirate Crow Beak',
 crowboss:'Captain Black-Beak',
 krag:'Pure One Battle Claws',
 grizz:'Scavenger Cleaver Talons',
 scav:'Down-Claw Prowler Spurs'
};
const PASSIVE_TRAITS={
 soren:'Gizzard Compass (+10% HIT near allies)',
 gylfie:'Night Sight (+15% Shadow Evade)',
 digger:'Desert Footpads (Sand Cover & Blind)',
 twilight:'Orphan Bravado (+2 DMG vs Bosses)',
 otulissa:'Seventh Scroll (+10% Team HIT Aura)',
 primrose:'Fleet Wing (High-Crit Dart Strike)',
 eglantine:'Nest-Warmth (Mend Feather Healer)'
};
function weaponNameOf(u,spellId=null){
 if(spellId&&SPELLS[spellId])return SPELLS[spellId].name;
 const baseKey=(u?.id||'').replace(/\d+$/,'');
 if(u?.side==='hero'&&bonusAtt>0)return 'Forged Iron Claws';
 return WEAPON_NAMES[u?.id]||WEAPON_NAMES[baseKey]||'Battle Talons';
}
const percent=prob=>Math.round(prob*100)+'%';
const damageText=p=>p.minDamage===p.maxDamage?String(p.minDamage):p.minDamage+'–'+p.maxDamage;
const moveExposes=(st,x,y)=>Boolean(pathTo(st,x,y)?.some(([px,py])=>st.map[py]?.[px]==='M'));
let currentLessonId=null;
let lessonOpenedAt=0;
let lastEnemyTurnRecaps=[];
let tacticsTipsOff=false;
try{tacticsTipsOff=localStorage.getItem('great-tree-tactics-tips-off')==='true';}catch{}

function showBattleLesson(lessonId,text,{recap=null,actions=null,force=false}={}){
 const box=$('tactics-tip');
 if(!box)return;
 if(tacticsTipsOff&&!force){box.hidden=true;return;}
 const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});
 if(seen[lessonId]&&!force){return;}

 currentLessonId=lessonId;
 lessonOpenedAt=Date.now();
 hideBanner();
 const who=storyFlags.tytoPlithiverRecruited?'Mrs. Plithiver':'Mrs. Plithiver · a lesson remembered';
 const whoEl=$('tactics-tip-who');if(whoEl)whoEl.textContent=who;
 const portrait=$('tactics-tip-portrait');
 if(portrait){
  portrait.hidden=false;
  if(!portrait.getAttribute('src'))portrait.setAttribute('src',asset('sprite-plithiver.webp'));
 }
 const recapEl=$('tactics-tip-recap');
 if(recapEl){
  if(recap){
   recapEl.textContent=recap;
   recapEl.hidden=false;
  }else{
   recapEl.hidden=true;
  }
 }
 const textEl=$('tactics-tip-text');if(textEl)textEl.textContent=text;
 const actionsEl=$('tactics-tip-actions');
 if(actionsEl){
  if(actions&&actions.length){
   actionsEl.innerHTML=actions.map(a=>'<div><b>'+a.cmd+'</b>: '+a.desc+'</div>').join('');
   actionsEl.hidden=false;
  }else{
   actionsEl.hidden=true;
  }
 }
 box.hidden=false;
}

function dismissBattleLesson(markAcknowledged=false,{fromUser=false}={}){
 // Enforce a 260ms opening input debounce on live player dismiss so stray taps cannot swallow a fresh lesson.
 if(fromUser&&!reduced.matches&&(Date.now()-lessonOpenedAt)<260)return false;
 const box=$('tactics-tip');
 if(box)box.hidden=true;
 if(markAcknowledged&&currentLessonId){
  const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});
  seen[currentLessonId]=true;
  if(!noSaveSession)save();
 }
 currentLessonId=null;
 return true;
}

function getHeroTurnSuggestions(h){
 const suggestions=[];
 if(!state||!state.units)return suggestions;
 const liveEnemies=state.units.filter(u=>u.side==='enemy'&&alive(u));
 const liveHeroes=state.units.filter(u=>u.side==='hero'&&alive(u));
 const reachTiles=reachable(state);

 const inThreat=liveEnemies.some(e=>{
  const d=Math.abs(e.x-h.x)+Math.abs(e.y-h.y);
  return d<=(e.mov||3)+1;
 });
 if(inThreat){
  suggestions.push({
   id:'threat_warning',
   text:'That foe can reach you from there. Check the red outline, then compare it with a sheltered perch.'
  });
 }else if(state.map[h.y]?.[h.x]==='T'){
  suggestions.push({
   id:'shelter_perch',
   text:'A shelter perch softens talon strikes. You do not have to stand in the open.'
  });
 }

 // Only suggest Echo when NOT in nonLethal scuffle, owl actually knows Echo, has enough MP (using .mp, not .cost!), and an enemy is reachable within Echo range!
 const echoSp=SPELLS.echo;
 if(!state.nonLethal&&echoSp&&(h.spells||[]).includes('echo')&&(h.mp||0)>=(echoSp.mp||3)){
  const canCastEcho=reachTiles.some(rt=>liveEnemies.some(e=>Math.abs(e.x-rt.x)+Math.abs(e.y-rt.y)<=(echoSp.range||2)));
  if(canCastEcho){
   suggestions.push({
    id:'echo_opening',
    text:h.name+' can use Echo ('+echoSp.mp+' MP) to stun a foe in range.'
   });
  }
 }

 const hasHerb=(h.items||[]).includes('herb')||(bonusHerbs>0&&h.id==='soren');
 if(hasHerb){
  const woundedAlly=liveHeroes.some(u=>u.hp<u.maxHp&&reachTiles.some(rt=>Math.abs(u.x-rt.x)+Math.abs(u.y-rt.y)<=1));
  if(woundedAlly){
   suggestions.push({
    id:'herb_healing',
    text:'A Healing Herb can restore strength to an injured ally.'
   });
  }
 }

 if(activeChapter().id===1&&!state.nonLethal&&suggestions.length<2){
  const anyEscaped=state.units.some(u=>u.side==='hero'&&u.escaped);
  if(anyEscaped){
   suggestions.push({
    id:'canyon_finish',
    text:'One owl is clear. Guide the remaining owl to the exit.'
   });
  }else{
   suggestions.push({
    id:'canyon_exit',
    text:'Keep moving toward the canyon exit; both owlets must make it out.'
   });
  }
 }

 return suggestions.slice(0,2);
}

let rescuePanTimers=[];
function clearRescuePan(){
 for(const t of rescuePanTimers)clearTimeout(t);
 rescuePanTimers=[];
}
function checkBattleCoachingOnHeroTurn(forceReplay=false){
 const h=activeUnit(state);
 if(!h||mode!=='battle'||state.status!=='playing')return;
 const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});
 const recapText=lastEnemyTurnRecaps.length?lastEnemyTurnRecaps.join(' · '):null;

 if(state.fleckObjective&&state.round===1&&(!seen.act2FleckLesson||forceReplay)){
  const text='Magnetic Fleck Braziers project blue fields (-20% HIT / -2 DEF within 2 paces). Fly adjacent to DISABLE (F), or use Otulissa’s READ FLECKS (range 3) to snuff them safely or shield allies!';
  showBattleLesson('act2FleckLesson',text,{recap:recapText,force:forceReplay});
  return;
 }

 if(state.rescueObjective&&state.round===1&&(!seen.act2RescueLesson||forceReplay)){
  const text='Reach Ezylryb at [9,5] beside the Cage Brazier ([10,6]) and use FREE (F), then fly EVERY owl (including Ezylryb) onto the eastern E clefts [15,4] or [15,5] — no need to duel the armored Masked Leader!';
  showBattleLesson('act2RescueLesson',text,{recap:recapText,force:forceReplay});
  if(!reduced.matches&&!forceReplay){
   clearRescuePan();
   const hx=h.x,hy=h.y;
   const unchanged=()=>mode==='battle'&&state?.rescueObjective&&battlePhase==='move'&&preview?.x===hx&&preview?.y===hy;
   rescuePanTimers.push(setTimeout(()=>{if(unchanged())panCamera(9,5);},90));
   rescuePanTimers.push(setTimeout(()=>{if(unchanged())panCamera(15,4);},520));
   rescuePanTimers.push(setTimeout(()=>{if(unchanged())panCamera(hx,hy);},980));
  }
  return;
 }

 if(state.nonLethal&&state.round===1&&(!seen.firstScuffleTurn||forceReplay)){
  const text=ACT1_SCENES?.H5?.coaching?.turn1||'Easy now, Soren! Those outlined spaces are where your feet can reach. Look for a Flower Bough (30% cover)—keep your sister sheltered while you stand up to those bullies!';
  showBattleLesson('firstScuffleTurn',text,{recap:recapText,force:forceReplay});
  return;
 }

 if(state.nonLethal&&state.round===2&&recapText&&(!seen.afterScuffleEnemy||forceReplay)){
  const suggestions=getHeroTurnSuggestions(h);
  const follow=suggestions.length?(' '+suggestions.map(s=>s.text).join(' ')):'';
  const text=(ACT1_SCENES?.H5?.coaching?.afterEnemy||'See how they answered back? Check your cover, then pick Attack, a Technique, or Stay.')+follow;
  showBattleLesson('afterScuffleEnemy',text,{recap:recapText,force:forceReplay});
  return;
 }

 if(activeChapter().id===1&&!state.nonLethal&&state.round===1&&(!seen.firstCanyonTurn||forceReplay)){
  seen.move=true;
  const text='Hear that? Your turn. The outlined spaces are the perches you can reach. Pick one to see what you can do there. You can still back out before you act. Remember, the objective is to get both owlets out; defeating guards is not required.';
  showBattleLesson('firstCanyonTurn',text,{recap:recapText,force:forceReplay});
  return;
 }

 const suggestions=getHeroTurnSuggestions(h);
 if(forceReplay||(suggestions.length>0&&!seen['coach_'+suggestions[0].id])){
  const tipText=suggestions.map(s=>s.text).join(' ');
  const lessonKey=suggestions.length?'coach_'+suggestions[0].id:'general_help';
  showBattleLesson(lessonKey,tipText,{recap:recapText,force:forceReplay});
 }else if(recapText&&!seen['recap_r'+state.round]){
  showBattleLesson('recap_r'+state.round,'Take a moment to plan your path.',{recap:recapText,force:forceReplay});
 }
}

function showFirstCommandMenuLesson(forceReplay=false){
 const h=activeUnit(state);
 if(!h||!preview)return;
 const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});
 const firstTime=!seen.firstCommandMenu||forceReplay;
 if(!firstTime&&tacticsTipsOff)return;

 const cmds=commandsAt(state,preview.x,preview.y);
 const actionList=[];

 if(cmds.rescue&&cmds.rescue.length>0){
  actionList.push({cmd:'FREE (F)',desc:'Cut Ezylryb’s shackles loose so he joins the extraction'});
 }
 if(cmds.disable&&cmds.disable.length>0){
  actionList.push({cmd:'DISABLE (F)',desc:'Extinguish adjacent magnetic Fleck Brazier'});
 }
 if(cmds.attack&&cmds.attack.length>0){
  const targetNames=cmds.attack.map(tid=>unit(state,tid)?.name||'Foe').join(', ');
  actionList.push({cmd:'ATTACK',desc:'Strike adjacent target ('+targetNames+')'});
 }
 if(cmds.magic&&cmds.magic.length>0){
  for(const m of cmds.magic){
   const sp=SPELLS[m.id];
   const sName=sp?sp.name:'Technique';
   actionList.push({cmd:sName.toUpperCase(),desc:(sp?.desc||'Technique')+' ('+(sp?.mp||0)+' MP · Range '+(sp?.range||1)+')'});
  }
 }
 if(cmds.item&&cmds.item.length>0){
  actionList.push({cmd:'ITEM',desc:'Use Healing Herb on self or adjacent ally'});
 }
 if(cmds.exit){
  actionList.push({cmd:'ESCAPE',desc:'Take wing through the canyon pass!'});
 }else{
  actionList.push({cmd:'STAY',desc:'Hold position and end turn here'});
 }

 if(firstTime){
  if(state.nonLethal){
   const text=ACT1_SCENES?.H5?.coaching?.menu||'Pick Attack to give a bully a good wing-buffet, Item if someone gets scuffed, or Stay to hold good cover. Check the forecast before you commit!';
   showBattleLesson('firstScuffleMenu',text,{actions:actionList,force:forceReplay});
  }else{
   const canyonReminder=activeChapter().id===1?' In the canyon, get both owlets out; defeating guards is not required.':'';
   const text='You don’t have to strike. You can stay put or end your turn at a safer perch. Check what each choice does before you commit.'+canyonReminder;
   showBattleLesson('firstCommandMenu',text,{actions:actionList,force:forceReplay});
  }
 }else{
  const text='Available actions for '+h.name+' from this perch (Esc or ↩ to pick another square):';
  showBattleLesson('commandMenuForecast',text,{actions:actionList,force:true});
 }
}

function replayBattleHelp(){
 tacticsTipsOff=false;
 try{localStorage.setItem('great-tree-tactics-tips-off','false');}catch{}
 if($('tactics-tip-toggle'))$('tactics-tip-toggle').checked=true;

 if(mode==='battle'&&state?.status==='playing'){
  if(battlePhase==='menu'||battlePhase==='tech'){
   showFirstCommandMenuLesson(true);
  }else{
   checkBattleCoachingOnHeroTurn(true);
  }
 }
}

function battleTip(h,option,tgtUnit,moonWarning){
 // Handled authoritatively via showBattleLesson and checkBattleCoachingOnHeroTurn
}
let chosenActionId=null;
function renderTechSubmenu(h){
 const sub=$('tech-submenu'),listEl=$('tech-submenu-list');
 if(!sub||!listEl)return;
 if(battlePhase!=='tech'||!h||!preview){sub.hidden=true;return;}
 // Defer any open coaching card while the Techniques list is open so it never overlaps buttons.
 if($('tactics-tip'))$('tactics-tip').hidden=true;
 const techs=techniquesAt(state,preview.x,preview.y);
 const duals=dualTechsAt(state,preview.x,preview.y);
 if($('tech-submenu-title'))$('tech-submenu-title').textContent=h.name.toUpperCase()+' · TECHNIQUES'+(duals.length?' & DUAL-TECHS':'')+' ('+(h.mp||0)+'/'+(h.maxMp||0)+' MP)';
 const frag=document.createDocumentFragment();
 if(!techs.length&&!duals.length){
  const empty=document.createElement('div');
  empty.className='tech-item-meta';
  empty.textContent='No learned techniques yet.';
  frag.append(empty);
 }else{
  for(const t of techs){
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='tech-item';
   btn.dataset.techId=t.id;
   btn.disabled=!t.usable;
   btn.innerHTML='<div><b>'+t.name+'</b><span class="tech-item-meta">'+t.desc+' · Range '+t.range+'</span>'+(t.usable?'':'<span class="tech-item-reason">'+t.reason+'</span>')+'</div><span class="tech-item-mp">'+t.mp+' MP</span>';
   btn.addEventListener('click',()=>chooseTechnique(t.id));
   frag.append(btn);
  }
  for(const dt of duals){
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='tech-item is-dual-tech'+(dt.isQuadTech?' is-quad-tech':dt.isTripleTech?' is-triple-tech':'');
   btn.dataset.dualId=dt.id;
   btn.disabled=!dt.usable;
   const bondTag=dt.bondBonusDmg>0?(' · Bond '+dt.bondRank+' (+'+dt.bondBonusDmg+' DMG)'):'';
   const pillTxt=dt.isQuadTech?('QUAD-TECH · '+dt.partnerName.toUpperCase()):dt.isTripleTech?('TRIPLE-TECH · '+dt.partnerName.toUpperCase()):('DUAL-TECH · '+dt.partnerName.toUpperCase());
   const mpTxt=dt.isQuadTech?(dt.mp+'+'+dt.partnerMp+'×3 MP'):dt.isTripleTech?(dt.mp+'+'+dt.partnerMp+'×2 MP'):(dt.mp+'+'+dt.partnerMp+' MP');
   const rangeTxt=dt.isQuadTech?('Squad ≤'+dt.partnerRange+' · Range '+dt.range):dt.isTripleTech?('Trio ≤'+dt.partnerRange+' · '+(dt.targetType==='line'?'3-tile Line':'Area R2')):('Partner ≤'+dt.partnerRange+' · Range '+dt.range);
   btn.innerHTML='<div><span class="dual-tech-pill">'+pillTxt+'</span><b>'+dt.name+'</b><span class="tech-item-meta">'+dt.desc+bondTag+' · '+rangeTxt+'</span>'+(dt.usable?'':'<span class="tech-item-reason">'+dt.reason+'</span>')+'</div><span class="tech-item-mp">'+mpTxt+'</span>';
   btn.addEventListener('click',()=>chooseDualTech(dt.id));
   frag.append(btn);
  }
 }
 listEl.replaceChildren(frag);
 sub.hidden=false;
 const firstUsable=listEl.querySelector?.('button:not(:disabled)')||$('tech-submenu-back');
 firstUsable?.focus?.({preventScroll:true});
}
function chooseDualTech(dualId){
 if(locked||mode!=='battle'||battlePhase!=='tech')return;
 const h=activeUnit(state);if(!h||!preview)return;
 const duals=dualTechsAt(state,preview.x,preview.y);
 const chosen=duals.find(d=>d.id===dualId&&d.usable);
 if(!chosen)return;
 sfx.confirm();
 chosenCmd='dual';
 chosenActionId=chosen.id;
 targetList=chosen.targets;
 targetIdx=0;
 battlePhase='target';
 if($('tech-submenu'))$('tech-submenu').hidden=true;
 const tp=unitPos(targetSpecOf(targetList[0]));
 setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);
 renderBattleHUD();
}
function targetSpecOf(id){
 if(typeof id==='string'&&id.startsWith('line:')){
  const dir=id.slice(5);
  const from=preview||activeUnit(state);
  const pts=from?lineTilesFor(state,from,dir,3):[];
  const first=pts[0]||from||{x:0,y:0};
  const dirName={N:'North',S:'South',E:'East',W:'West'}[dir]||dir;
  return {id,side:'line',isLineTarget:true,lineDir:dir,name:'Line '+dirName,cls:'LINE',hp:1,maxHp:1,mp:0,maxMp:0,att:0,def:0,agi:0,x:first.x,y:first.y,tiles:pts};
 }
 if(typeof id==='string'&&id.startsWith('tile:')){
  const [tx,ty]=id.slice(5).split(',').map(Number);
  if(Number.isFinite(tx)&&Number.isFinite(ty)){
   return {id,side:'tile',isTileTarget:true,name:'Tile ['+tx+','+ty+']',cls:'GROUND',hp:1,maxHp:1,mp:0,maxMp:0,att:0,def:0,agi:0,x:tx,y:ty};
  }
 }
 if(typeof id==='string'&&id.startsWith('fleck:')){
  const src=(state?.fleckSources||[]).find(f=>f.id===id.slice(6));
  if(src)return {id,side:'fleck',isFleckSource:true,name:src.name||'Fleck Brazier',cls:'HAZARD',hp:1,maxHp:1,mp:0,maxMp:0,att:0,def:0,agi:0,x:src.x,y:src.y,active:src.active};
 }
 if(typeof id==='string'&&id.startsWith('obj:')){
  const obj=(state?.objectives||[]).find(o=>o.id===id.slice(4));
  if(obj)return {id,side:'objective',isObjective:true,name:obj.name||'lantern',cls:'LANTERN',hp:obj.hp,maxHp:obj.maxHp,mp:0,maxMp:0,att:0,def:obj.def||2,agi:0,x:obj.x,y:obj.y,lit:obj.lit};
 }
 if(chosenCmd==='relight'&&typeof id==='string'){
  const obj=(state?.objectives||[]).find(o=>o.id===id);
  if(obj)return {id,side:'objective',isObjective:true,name:obj.name||'lantern',cls:'LANTERN',hp:obj.hp,maxHp:obj.maxHp,mp:0,maxMp:0,att:0,def:obj.def||2,agi:0,x:obj.x,y:obj.y,lit:obj.lit};
 }
 if(chosenCmd==='disable'&&typeof id==='string'){
  const src=(state?.fleckSources||[]).find(f=>f.id===id);
  if(src)return {id,side:'fleck',isFleckSource:true,name:src.name||'Fleck Brazier',cls:'HAZARD',hp:1,maxHp:1,mp:0,maxMp:0,att:0,def:0,agi:0,x:src.x,y:src.y,active:src.active};
 }
 return unit(state,id);
}
function chooseTechnique(techId){
 if(locked||mode!=='battle'||battlePhase!=='tech')return;
 const h=activeUnit(state);if(!h||!preview)return;
 const techs=techniquesAt(state,preview.x,preview.y);
 const chosen=techs.find(t=>t.id===techId&&t.usable);
 if(!chosen)return;
 sfx.confirm();
 chosenCmd='magic';
 chosenActionId=chosen.id;
 targetList=chosen.targets;
 targetIdx=0;
 battlePhase='target';
 if($('tech-submenu'))$('tech-submenu').hidden=true;
 const tp=unitPos(targetSpecOf(targetList[0]));
 setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);
 renderBattleHUD();
}
function renderTurnRibbon(st){
 const ribbon=$('turn-ribbon');
 if(!ribbon)return;
 if(mode!=='battle'||!st||st.status!=='playing'){
  ribbon.hidden=true;
  ribbon.dataset.order='';
  return;
 }
 const rawIds=[];
 if(st.active)rawIds.push(st.active);
 for(const qid of (st.queue||[])){
  if(!rawIds.includes(qid))rawIds.push(qid);
 }
 const eligible=u=>Boolean(u&&alive(u)&&!isGrounded(u)&&!u.escaped&&!u.captive);
 const picked=[];
 for(const id of rawIds){
  const u=unit(st,id);
  if(eligible(u))picked.push({u,isActive:id===st.active&&picked.length===0});
  if(picked.length>=6)break;
 }
 if(picked.length<6){
  const nextRound=[...(st.units||[])].filter(eligible).sort((a,b)=>((b.agi+(b.agiBuff||0))-(a.agi+(a.agiBuff||0)))||(a.side===b.side?0:a.side==='hero'?-1:1));
  for(const u of nextRound){
   if(picked.length>=6)break;
   if(picked.some(p=>p.u.id===u.id))continue;
   picked.push({u,isActive:false});
  }
 }
 if(!picked.length){
  ribbon.hidden=true;
  ribbon.dataset.order='';
  return;
 }
 const sig=picked.map(({u,isActive})=>u.id+':'+(isActive?1:0)+':'+((u.stunned||0)>0||(u.skipTurns||0)>0?1:0)).join('|');
 ribbon.hidden=false;
 ribbon.dataset.order=picked.map(p=>p.u.id).join(',');
 if(ribbon.dataset.sig===sig)return;
 ribbon.dataset.sig=sig;
 ribbon.innerHTML=picked.map(({u,isActive})=>{
  const c=castOf(u.id);
  const greyed=Boolean((u.stunned||0)>0||(u.skipTurns||0)>0);
  const isHero=u.side==='hero';
  let artKey=null;
  if(isHero){
   const promo=promoInfoFor?.(u.id,storyFlags);
   const promoPort=promo?.art?.portrait;
   artKey=(promoPort&&hasAsset(promoPort))?promoPort:pickAsset(c?.portrait||c?.bust||c?.battle,null);
  }else{
   artKey=pickAsset(c?.battle||c?.fallbackBattle||c?.sprite||c?.portrait,null);
  }
  const imgHtml=artKey?'<img src="'+asset(artKey)+'" alt="'+u.name+'">':'<span class="turn-ribbon-fallback">'+(u.name||u.id).slice(0,2).toUpperCase()+'</span>';
  const title=u.name+(isActive?' (Acting)':'')+(greyed?' · Stunned/Skipping':'');
  return '<div class="turn-ribbon-item '+(isHero?'is-hero':'is-enemy')+(isActive?' is-active':'')+(greyed?' is-greyed':'')+'" role="listitem" data-unit-id="'+u.id+'"'+(isActive?' data-active="1"':'')+(greyed?' data-greyed="1"':'')+' title="'+title+'">'+imgHtml+'</div>';
 }).join('');
}
function renderBattleHUD(){
 const h=activeUnit(state);
 if(mode==='battle'&&state)setBoardAriaLabel((state.title||'Battle')+' tactical grid · Round '+state.round);
 const qActions=$('battle-quick-actions');
 if(qActions){
  qActions.hidden=(mode!=='battle'||!state||state.status!=='playing');
  updateBattleSpeedButton();
 }
 const threatBtn=$('btn-battle-threat');
 if(threatBtn){
  threatBtn.setAttribute('aria-pressed',String(Boolean(showAllThreats)));
 }
 $('round-lbl').textContent='ROUND '+state.round;
 $('alert-badge').hidden=state.alert<=0;
 const escBadge=$('canyon-escaped-badge');
 if(escBadge){
  if(state.escapeOnly){
   const hs=state.units.filter(u=>u.side==='hero');
   const escCount=hs.filter(u=>u.escaped).length;
   escBadge.textContent='ESCAPED '+escCount+'/'+hs.length;
   escBadge.hidden=false;
  }else if(state.holdRounds>0){
   escBadge.textContent='HOLD · ROUND '+Math.min(state.round,state.holdRounds)+'/'+state.holdRounds;
   escBadge.hidden=false;
  }else if((state.objectives||[]).length){
   const total=state.objectives.length;
   const litCount=state.objectives.filter(o=>o.lit).length;
   escBadge.textContent='LANTERNS '+litCount+'/'+total;
   escBadge.hidden=false;
  }else if(state.bossWin){
   const boss=state.units.find(u=>u.side==='enemy'&&u.boss);
   escBadge.textContent=boss?('BOSS · '+boss.name.toUpperCase()+' '+Math.max(0,boss.hp)+'/'+boss.maxHp):'DEFEAT METAL BEAK';
   escBadge.hidden=false;
  }else if(state.fleckObjective&&(state.fleckSources||[]).length){
   const total=state.fleckSources.length;
   const disabled=state.fleckSources.filter(f=>!f.active).length;
   escBadge.textContent='BRAZIERS '+disabled+'/'+total;
   escBadge.hidden=false;
  }else if(state.rescueObjective){
   const hs=state.units.filter(u=>u.side==='hero');
   const captiveHeld=hs.some(u=>u.captive&&alive(u));
   const escCount=hs.filter(u=>!u.captive&&u.escaped).length;
   escBadge.textContent=captiveHeld?'FREE EZYLRYB [9,5]':('EXTRACT E '+escCount+'/'+hs.length);
   escBadge.hidden=false;
  }else{
   escBadge.hidden=true;
  }
 }
 if(h){
  fillUnitBox('unit',h);
  $('unit-exp').textContent='EXP '+h.exp+'/100';
  const thermalActive=Boolean(state?.flightRules&&((h.thermalMov||0)>0||state.map[(preview||h).y]?.[(preview||h).x]==='U'));
  $('unit-stats').textContent='ATT '+h.att+' · DEF '+h.def+' · AGI '+h.agi+(thermalActive?' · THERMAL +1 MOV':'')+(isUnitFlecked(state,h)?' · FLECKED -20% HIT/-2 DEF':'');
 }
 const nextTurn=(state.queue||[]).map(id=>unit(state,id)).filter(u=>alive(u)&&!u.captive).slice(0,2);
 const turn=$('turn-preview');
 turn.hidden=!h||battlePhase==='busy';
 if(!turn.hidden){
  const label=nextTurn.length?'Next: '+nextTurn.map(u=>u.name).join(' → '):'Next: new round';
  if(turn.textContent!==label)turn.textContent=label;
 }
 renderTurnRibbon(state);
 const cmds=h&&preview&&(battlePhase==='menu'||battlePhase==='tech'||battlePhase==='target')?commandsAt(state,preview.x,preview.y):null;
 const allTechs=h&&preview&&(battlePhase==='menu'||battlePhase==='tech')?techniquesAt(state,preview.x,preview.y):[];
 const allDuals=h&&preview&&(battlePhase==='menu'||battlePhase==='tech')?dualTechsAt(state,preview.x,preview.y):[];
 const selectedSpell=chosenCmd==='magic'?SPELLS[chosenActionId]:chosenCmd==='dual'?(DUAL_TECHS[chosenActionId]||TRIPLE_TECHS[chosenActionId]||QUAD_TECHS[chosenActionId]):null;
 const movePos=battlePhase==='move'?((preview?.x!==h?.x||preview?.y!==h?.y)?preview:cursor):preview;
 const moonWarning=!locked&&h&&movePos&&moveExposes(state,movePos.x,movePos.y);
 if(moonWarning){const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});seen.moon=true;}
 // Target / inspection window
 const tgtUnit=battlePhase==='target'&&targetList.length?targetSpecOf(targetList[targetIdx]):(inspectId?targetSpecOf(inspectId):null);
 const enemyIntent=(tgtUnit&&!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&tgtUnit.side==='enemy'&&alive(tgtUnit))?predictEnemyIntent(state,tgtUnit):null;
 for(const n of Object.values(nodes))n?.classList?.remove?.('is-intent-target');
 if(enemyIntent?.targetId&&nodes[enemyIntent.targetId])nodes[enemyIntent.targetId].classList.add('is-intent-target');
 if(tgtUnit&&(tgtUnit.isFleckSource||tgtUnit.isObjective||tgtUnit.isTileTarget||tgtUnit.isLineTarget||alive(tgtUnit)||isGrounded(tgtUnit))){
  $('win-target').hidden=false;
  fillUnitBox('tgt',tgtUnit);
  const tp=unitPos(tgtUnit);
  const tLand=(tgtUnit.isFleckSource||tgtUnit.isObjective||tgtUnit.isTileTarget||tgtUnit.isLineTarget)?0:landEffectForUnit(state,tgtUnit,tp);
  const modChips=[];
  const beaconActive=Boolean(state.beaconLit||(state.beaconBonusRounds>0&&state.round<=state.beaconBonusRounds));
  if(h&&!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&!isGrounded(tgtUnit)){
   if(tLand>0)modChips.push('Cover -'+tLand+'%');
   if(tgtUnit.accessory==='grip_claws'&&state.map[tp.y]?.[tp.x]==='T')modChips.push('Grip Claws +10%');
   const fromP=preview||h;
   if(h.id==='soren'&&state.units.some(u=>u.side==='hero'&&u.id!==h.id&&alive(u)&&!u.captive&&dist(fromP,u)<=1))modChips.push('Bond +10% HIT');
   const ot=state.units.find(u=>u.id==='otulissa'&&alive(u)&&!u.captive);
   if(ot&&dist(fromP,ot===h?fromP:ot)<=2)modChips.push('Scholar +10% HIT');
   if(beaconActive&&h.side==='hero')modChips.push('BEACON +10% HIT');
   if(tgtUnit.id==='gylfie'&&tLand>=15)modChips.push('Night Sight -15% HIT');
   if(tgtUnit.id==='soren'&&tgtUnit.milestone==='squall_wing'&&state.map[tp.y]?.[tp.x]==='T')modChips.push('Squall Wing -15% HIT');
   if(h.id==='twilight'&&(tgtUnit.boss||tgtUnit.armoredBoss))modChips.push('Bravado +2 DMG');
   if((tgtUnit.defDebuff||0)>0)modChips.push('Sundered -'+tgtUnit.defDebuff+' DEF');
  }
  const roundsLeftGrounded=isGrounded(tgtUnit)?Math.max(0,Math.min(3,3-((state.round||1)-(tgtUnit.groundedRound??(state.round||1))))):0;
  let sub=tgtUnit.isLineTarget
   ?('3-TILE LINE ('+tgtUnit.name+')')
   :tgtUnit.isTileTarget
   ?('AREA TARGET ['+tgtUnit.x+','+tgtUnit.y+']')
   :tgtUnit.isObjective
    ?(tgtUnit.lit?('LIT LANTERN-HOLLOW · HP '+tgtUnit.hp+'/'+tgtUnit.maxHp+' · DEF '+(tgtUnit.def||2)+' · Protect from Pure Ones'):'GUTTERED LANTERN · Soren can RELIGHT to 6 HP from an adjacent tile')
    :tgtUnit.isFleckSource
     ?(tgtUnit.active?'ACTIVE BRAZIER · -20% HIT / -2 DEF within 2 tiles · Disable (F) or READ FLECKS':'EXTINGUISHED BRAZIER · Magnetic field cleared')
     :isGrounded(tgtUnit)
      ?('GROUNDED · '+roundsLeftGrounded+' round'+(roundsLeftGrounded===1?'':'s')+' left before carried to safety'+(effectiveDefeatMode(state)==='guardian'?' · Move adjacent to ROUSE or MEND WING':' · Hard mode: CARRY to safety'))
      :('LAND '+tLand+'% · '+(tgtUnit.captive?'CAPTIVE ALLY (FREE with F)':tgtUnit.side==='enemy'?(tgtUnit.stunned?'STUNNED':tgtUnit.hunting?'HUNTING':'PATROL'):'ALLY'));
  if(!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&!isGrounded(tgtUnit)&&state?.flightRules&&((tgtUnit.thermalMov||0)>0||state.map[tp.y]?.[tp.x]==='U'))sub+=' · THERMAL +1 MOV';
  if(!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&!isGrounded(tgtUnit)&&tgtUnit.windproof)sub+=' · WINDPROOF';
  if(!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&!isGrounded(tgtUnit)&&isUnitFlecked(state,tgtUnit,tp))sub+=tgtUnit.fleckDefImmune?' · FLECKED (-20% HIT · DEF IMMUNE)':' · FLECKED (-20% HIT / -2 DEF)';
  if(battlePhase==='target'&&chosenCmd==='relight'&&tgtUnit.isObjective){
   sub='RELIGHT · Soren restores '+tgtUnit.name+' to 6/'+tgtUnit.maxHp+' HP (+15 EXP)';
  }else if(battlePhase==='target'&&chosenCmd==='rouse'&&isGrounded(tgtUnit)){
   const revHp=Math.max(1,Math.ceil(tgtUnit.maxHp*0.25));
   sub='ROUSE · Revives '+tgtUnit.name+' at '+revHp+'/'+tgtUnit.maxHp+' HP (skips next turn · +10 EXP)';
  }else if(battlePhase==='target'&&chosenCmd==='carry'&&(isGrounded(tgtUnit)||h?.carryUpgrade)){
   sub='CARRY · Lift '+tgtUnit.name+(h?.carryUpgrade?', fly at full MOV':', fly at MOV-1')+', and drop on an adjacent safe tile';
  }else if(battlePhase==='target'&&chosenCmd==='attack'&&h&&!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget){
   const fc=predictCombat(state,h,tgtUnit,preview||h);
   if(fc.stoop)modChips.unshift('STOOP +'+(fc.stoopBonus||2));
   if(fc.ironMask)modChips.unshift('IRON MASK −3');
   if(fc.warded)modChips.unshift('MOON-WARDED (0 DMG)');
   if(fc.guardianAnchorBonus>0)modChips.push('Guardian Anchor +'+fc.guardianAnchorBonus+' DEF');
   if(fc.commanderBonus>0||fc.counter?.commanderBonus>0)modChips.push('Commander +1 ATT');
   if(fc.waterEvadeBonus>0)modChips.push('Sea-Glass -'+fc.waterEvadeBonus+'% HIT');
   if(fc.counterWaterEvadeBonus>0)modChips.push('Sea-Glass +'+fc.counterWaterEvadeBonus+'% Evade');
   if(fc.fleckDefImmune)modChips.push('Fleck-Iron DEF Immune');
   const fNote=(fc.fleckedAttacker||fc.fleckedDefender)?(fc.fleckDefImmune?' · Fleck -20% HIT (DEF Immune)':' · Fleck -20% HIT/-2 DEF'):'';
   const cNote=modChips.length?' · ['+modChips.join(' · ')+']':'';
   const counterGuardNote=(fc.counter&&fc.counterReduction>0)?(' (Ember-Guard -'+fc.counterReduction+' DMG)'):'';
   sub='Hit '+percent(fc.hit)+' · '+damageText(fc)+' normal dmg · Crit '+percent(fc.crit)+fNote+cNote+(fc.counter?(' · '+percent(fc.counter.chance)+' counter if foe survives'+counterGuardNote):' · No counter');
  }else if(battlePhase==='target'&&selectedSpell&&h){
   const fc=predictCombat(state,h,tgtUnit,preview||h,selectedSpell);
   const buffParts=[];
   if(fc?.buffAgi)buffParts.push('+'+fc.buffAgi+' AGI (battle)');
   if(fc?.buffDef)buffParts.push('+'+fc.buffDef+' DEF (battle)');
   if(fc?.clearsFleck)buffParts.push('Clears Flecked');
   if(fc?.fleckShieldRounds)buffParts.push('Fleck Shield '+fc.fleckShieldRounds+' rds');
   if(fc?.bandHitBuff)buffParts.push('Band +'+fc.bandHitBuff+'% HIT ('+(fc.rounds||2)+' rds)');
   if(fc?.adjacentAllyDef)buffParts.push('Adjacent allies +'+fc.adjacentAllyDef+' DEF (battle, '+(fc.affectedCount||0)+' in reach)');
   if(fc?.allyAttAura)buffParts.push('Allies within '+fc.allyAttAura.radius+': +'+fc.allyAttAura.att+' ATT ('+fc.allyAttAura.rounds+' rds, '+(fc.affectedCount||0)+' in reach)');
   if(fc?.untargetable)buffParts.push('Untargetable until next turn');
   if(fc?.enemyHitDebuff)buffParts.push('Foes within '+(selectedSpell.areaRadius||2)+': -'+fc.enemyHitDebuff+'% HIT ('+(fc.rounds||2)+' rds, '+(fc.affectedCount||0)+' foe'+(fc.affectedCount===1?'':'s')+')');
   if(fc?.areaHeal)buffParts.push('Heals '+(fc.affectedCount||0)+' ally(s) +'+fc.areaHeal.heal+' HP');
   if(fc?.negateNextHit)buffParts.push('Moon-Ward: negates next hit ('+(fc.rounds||2)+' rds)');
   const isPureBuff=Boolean((selectedSpell.buffAgi||selectedSpell.buffDef||selectedSpell.bandHitBuff||selectedSpell.adjacentAllyDef||selectedSpell.allyAttAura||selectedSpell.untargetableUntilNextTurn||selectedSpell.enemyHitDebuff||selectedSpell.areaHeal||selectedSpell.negateNextHit||selectedSpell.fleckShieldRounds)&&!selectedSpell.heal&&!selectedSpell.revive&&!fc?.disruptsFleck);
   const debuffNote=fc?.defDebuff?('-'+fc.defDebuff+' DEF (battle) · '):'';
   const burnNote=fc?.burn?('Burn '+fc.burn.dmg+'/rd ×'+fc.burn.rounds+' · '):'';
   const fleckMultNote=fc?.vsFleckActive?('[FLECK ×'+selectedSpell.vsFleckMultiplier+'] · '):'';
   const hitsNote=(fc?.hits>1)?('×'+fc.hits+' hits ('+fc.perHitMin+'–'+fc.perHitMax+' ea) · '):'';
   const maskNote=fc?.ironMask?'[IRON MASK −3] · ':'';
   const wardNote=fc?.warded?'[MOON-WARDED: 0 DMG] · ':'';
   const splashNote=(fc?.isQuadTech&&fc.splashTargets?.length)?('+'+fc.splashDamage+' splash ×'+fc.splashTargets.length+' · '):'';
   const squadDefNote=(fc?.isQuadTech&&fc.buffDef)?('+'+fc.buffDef+' DEF (all 4) · '):'';
   if(fc?.isTripleTech&&fc?.lineTargets){
    sub=selectedSpell.name+' · '+damageText(fc)+' dmg to '+fc.lineTargets.length+' foe'+(fc.lineTargets.length===1?'':'s')+' on 3-tile line · '+maskNote+burnNote+'No counter';
   }else if(fc?.isQuadTech){
    sub=selectedSpell.name+' · '+damageText(fc)+' dmg · '+maskNote+splashNote+squadDefNote+'No counter';
   }else{
    sub=selectedSpell.name+' · '+(fc?.revive?('Revives '+tgtUnit.name+' at '+fc.reviveHp+'/'+tgtUnit.maxHp+' HP (skips next turn)'):fc?.disruptsFleck?'Extinguishes Magnetic Brazier from range '+selectedSpell.range+'! No counter':selectedSpell.heal?'+'+fc.heal+' HP':(buffParts.length?(buffParts.join(' · ')):isPureBuff?'No additional effect (maxed)':((fc.maxDamage?damageText(fc)+' dmg':'')+(fc.maxDamage&&fc.crit>0?' · Crit '+percent(fc.crit):fc.crit>0?'Crit '+percent(fc.crit):'')+(fc.maxDamage||fc.crit>0?' · ':'')+hitsNote+fleckMultNote+wardNote+maskNote+debuffNote+burnNote+(fc.stun?'Skips next turn · ':'')+'No counter')));
   }
  }else if(battlePhase==='target'&&chosenCmd==='item'&&!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget){
   sub='Healing Herb · +'+Math.min(ITEMS[chosenActionId]?.heal||0,tgtUnit.maxHp-tgtUnit.hp)+' HP';
  }else if(!tgtUnit.isFleckSource&&!tgtUnit.isObjective&&!tgtUnit.isTileTarget&&!tgtUnit.isLineTarget&&tgtUnit.side==='enemy'){
   const maskChip=(tgtUnit.boss&&tgtUnit.ironMask&&tgtUnit.maskUsedRound!==state.round)?' · [IRON MASK −3 READY]':'';
   sub+=maskChip+(enemyIntent?(' · '+enemyIntent.label+(tgtUnit.stunned?'':' · Red outline: Could strike (legal reach)')):(tgtUnit.stunned?' · Skips next turn':' · Red outline: Could strike (legal reach)'));
  }
  $('tgt-sub').textContent=sub;
  const targetedAllyId=(tgtUnit?.side==='enemy'&&enemyIntent?.targetId)?enemyIntent.targetId:null;
  for(const u of (state?.units||[])){
   if(nodes[u.id]){
    nodes[u.id].classList.toggle('is-targeted-by-enemy',Boolean(targetedAllyId&&u.id===targetedAllyId));
   }
  }
 }else{
  $('win-target').hidden=true;
  for(const u of (state?.units||[])){
   if(nodes[u.id])nodes[u.id].classList.remove('is-targeted-by-enemy');
  }
 }

 // Board tile highlights (Dark Deity 2 possible reach vs declared intent + global [E] threat toggle)
 const fTiles=fleckTiles(state);
 const reach=battlePhase==='move'?new Set(reachable(state).map(p=>p.x+','+p.y)):new Set();
 const carryDestSet=battlePhase==='carry-move'&&carryTargetId?new Set(carryRoutes(state,carryTargetId).map(p=>p.x+','+p.y)):new Set();
 const carryDropList=battlePhase==='carry-drop'&&carryTargetId&&carryDest?carryDropTiles(state,carryTargetId,carryDest.x,carryDest.y):[];
 const carryDropSet=new Set(carryDropList.map(p=>p.x+','+p.y));
 const safestDropKey=carrySafestDrop?(carrySafestDrop.x+','+carrySafestDrop.y):null;
 const passOver=battlePhase==='move'?new Set(passOverTiles(state).map(p=>p.x+','+p.y)):new Set();
 const threat=battlePhase==='move'&&tgtUnit?.side==='enemy'?strikeThreat(state,tgtUnit):new Set();
 const allThreatSet=showAllThreats&&battlePhase==='move'
  ?new Set(state.units.filter(u=>u.side==='enemy'&&alive(u)&&!u.stunned).flatMap(u=>[...strikeThreat(state,u)]))
  :new Set();
 const intentCoord=battlePhase==='move'&&enemyIntent?.dest?(enemyIntent.dest.x+','+enemyIntent.dest.y):null;
 const specialCoords=new Set();
 const tgtCoords=new Set();
 if(battlePhase==='target'){
  for(const id of targetList){
   const ts=targetSpecOf(id);
   if(!ts)continue;
   if(ts.isLineTarget&&Array.isArray(ts.tiles)){
    for(const lp of ts.tiles)tgtCoords.add(lp.x+','+lp.y);
   }else{
    const p=unitPos(ts),coord=p.x+','+p.y;
    tgtCoords.add(coord);
    if(ts.isFleckSource||ts.isObjective||chosenCmd==='disable'||chosenCmd==='rescue'||chosenCmd==='carry'||chosenCmd==='relight')specialCoords.add(coord);
   }
  }
 }
 const isHealCmd=chosenCmd==='item'||chosenCmd==='rouse'||Boolean(selectedSpell?.heal)||Boolean(selectedSpell?.revive)||Boolean(selectedSpell?.buffDef)||Boolean(selectedSpell?.buffAgi);
 for(const b of tiles){
  const x=+b.dataset.x,y=+b.dataset.y,k=x+','+y,c=b.dataset.tile;
  const isMove=reach.has(k);
  const isCarryDest=carryDestSet.has(k);
  const isCarryDrop=carryDropSet.has(k);
  const isPassOver=passOver.has(k)&&!isMove;
  const isTgt=tgtCoords.has(k);
  const isSpecTgt=specialCoords.has(k);
  const isIntentDest=intentCoord===k&&battlePhase==='move';
  const isThreatAll=allThreatSet.has(k);
  const hasUnit=state.units.some(u=>(alive(u)||isGrounded(u))&&u.x===x&&u.y===y);
  const hasFleckSrc=(state.fleckSources||[]).some(f=>f.x===x&&f.y===y);
  const hasObj=(state.objectives||[]).some(o=>o.x===x&&o.y===y);
  b.classList.toggle('is-fleck-field',fTiles.has(k));
  b.classList.toggle('target',isMove||isCarryDest);
  b.classList.toggle('carry-dest',isCarryDest);
  b.classList.toggle('carry-drop-target',isCarryDrop);
  b.classList.toggle('is-carry-safest',isCarryDrop&&safestDropKey===k);
  b.classList.toggle('pass-over',isPassOver);
  b.classList.toggle('threat',threat.has(k));
  b.classList.toggle('threat-all',isThreatAll);
  b.classList.toggle('intent-dest',isIntentDest);
  if(isCarryDrop)b.title=safestDropKey===k?'Drop grounded ally here (safest tile)':'Drop grounded ally here';
  else if(isCarryDest)b.title='Fly here while carrying ally (MOV-1)';
  else if(isIntentDest)b.title=enemyIntent.label||'Enemy declared destination';
  else if(threat.has(k))b.title='Could strike (legal reach)';
  else if(isThreatAll)b.title='Enemy strike reach ([E] Threat overlay)';
  else if(fTiles.has(k))b.title='Magnetic Fleck Field (-20% HIT, -2 DEF)';
  else if(isPassOver)b.title='Open water / air (fly-over only)';
  else if(b.title==='Could strike (legal reach)'||b.title==='Possible enemy strike'||b.title?.startsWith?.('INTENT:')||b.title?.startsWith?.('Enemy ')||b.title?.startsWith?.('Magnetic Fleck')||b.title==='Open water / air (fly-over only)'||b.title?.startsWith?.('Drop grounded')||b.title?.startsWith?.('Fly here while'))b.title='';
  b.classList.toggle('edge-n',(isMove&&!reach.has(x+','+(y-1)))||(isCarryDest&&!carryDestSet.has(x+','+(y-1))));
  b.classList.toggle('edge-s',(isMove&&!reach.has(x+','+(y+1)))||(isCarryDest&&!carryDestSet.has(x+','+(y+1))));
  b.classList.toggle('edge-w',(isMove&&!reach.has((x-1)+','+y))||(isCarryDest&&!carryDestSet.has((x-1)+','+y)));
  b.classList.toggle('edge-e',(isMove&&!reach.has((x+1)+','+y))||(isCarryDest&&!carryDestSet.has((x+1)+','+y)));
  b.classList.toggle('special-target',isTgt&&isSpecTgt);
  b.classList.toggle('atk-target',isTgt&&!isSpecTgt&&!isHealCmd);
  b.classList.toggle('heal-target',isTgt&&!isSpecTgt&&isHealCmd);
  b.disabled=locked||(battlePhase==='target'?!isTgt:battlePhase==='carry-move'?!isCarryDest:battlePhase==='carry-drop'?!isCarryDrop:((!traversable(c)&&!isMove&&!hasUnit&&!hasObj)||((battlePhase==='menu'||battlePhase==='tech')&&!(preview&&preview.x===x&&preview.y===y))));
  b.tabIndex=(isMove||isCarryDest||isCarryDrop||isTgt||(h&&h.x===x&&h.y===y))?0:-1;
  if(!b.disabled&&!isMove&&!isCarryDest&&!isCarryDrop&&!isTgt&&(hasUnit||hasFleckSrc||hasObj))b.title='Click to inspect';
 }

 // Draw Dark Deity 2 Glowing Gold Movement Path Arrow in move phase
 if(battlePhase==='move'&&h){
  const inspectingReachable=(cursor.x!==preview.x||cursor.y!==preview.y)&&pathTo(state,cursor.x,cursor.y)!=null;
  if(inspectingReachable){
   const subPath=legalPathBetween(state,h,preview,cursor);
   drawMovementPathArrow(subPath,preview);
  }else{
   const dest=(preview&&(preview.x!==h.x||preview.y!==h.y))?preview:(pathTo(state,cursor.x,cursor.y)?.length?cursor:null);
   const p=dest?legalPathBetween(state,h,h,dest):null;
   drawMovementPathArrow(p,h);
  }
 }else clearPathArrow();

 // Cross Menu & Techniques Submenu visibility
 const cm=$('cross-menu');
 const cmReason=$('cross-menu-reason');
 const tipEl=$('tactics-tip');
 if(battlePhase==='menu'&&h&&preview){
  cm.hidden=false;
  const {cols,rows}=viewDims();
  const camX=parseFloat($('map-world').style.getPropertyValue('--cam-x'))||0;
  const camY=parseFloat($('map-world').style.getPropertyValue('--cam-y'))||0;
  const mx=Math.max(20,Math.min(80,((preview.x+.5-camX)/cols)*100));
  const my=Math.max(28,Math.min(72,((preview.y+.5-camY)/rows)*100));
  cm.style.setProperty('--menu-x',mx.toFixed(1)+'%');
  cm.style.setProperty('--menu-y',my.toFixed(1)+'%');
  if(tipEl)tipEl.dataset.dock=(mx<48?'right':'left');
  const atkBtn=cm.querySelector('[data-cmd=attack]');
  const magBtn=cm.querySelector('[data-cmd=magic]');
  const itmBtn=cm.querySelector('[data-cmd=item]');
  const styBtn=cm.querySelector('[data-cmd=stay]');
  const specBtn=$('cross-special-btn');
  const specLbl=$('cross-special-lbl');
  const rouseBtn=$('cross-rouse-btn');
  const carryBtn=$('cross-carry-btn');
  const hasRescue=Boolean(cmds?.rescue?.length);
  const hasDisable=Boolean(cmds?.disable?.length);
  const hasRelight=Boolean(cmds?.relight?.length);
  const hasRouse=Boolean(cmds?.rouse?.length);
  const hasCarry=Boolean(cmds?.carry?.length);
  if(specBtn){
   specBtn.hidden=!(hasRescue||hasDisable||hasRelight);
   specBtn.disabled=!(hasRescue||hasDisable||hasRelight);
   if(specLbl)specLbl.textContent=hasRescue?'FREE':hasRelight?'RELIGHT':hasDisable?'DISABLE':'SPECIAL';
  }
  if(rouseBtn){
   rouseBtn.hidden=!hasRouse;
   rouseBtn.disabled=!hasRouse;
  }
  if(carryBtn){
   carryBtn.hidden=!hasCarry;
   carryBtn.disabled=!hasCarry;
  }
  const usableDuals=allDuals.filter(d=>d.usable);
  const usableCount=cmds.magic.length+usableDuals.length;
  magBtn.classList.toggle('has-dual',usableDuals.length>0);
  magBtn.title=usableDuals.length
   ?(usableDuals.length+' Band Combo'+(usableDuals.length>1?'s':'')+' ready! — open Techniques list')
   :usableCount
    ?(usableCount+' usable technique'+(usableCount>1?'s':'')+' — open Techniques list')
    :((allTechs.length||allDuals.length)?'View learned Techniques & reasons unavailable':'No learned techniques');
  atkBtn.disabled=!cmds.attack.length;
  magBtn.disabled=!(allTechs.length||allDuals.length);
  itmBtn.disabled=!cmds.item.length;
  styBtn.disabled=false;
  atkBtn.title=cmds.attack.length?'Attack adjacent enemy':'No enemy adjacent to strike';
  itmBtn.title=cmds.item.length?'Use Healing Herb':'No injured ally adjacent or no Herbs';
  if(cmReason){
   const why=[];
   if(!cmds.attack.length)why.push('ATTACK: move beside a foe');
   if(!allTechs.length&&!allDuals.length)why.push('TECHNIQUES: none learned');
   else if(!usableCount)why.push('TECHNIQUES: '+(allTechs[0]?.reason||allDuals[0]?.reason||'unavailable'));
   if(!cmds.item.length)why.push('ITEM: '+(h.items?.length?'no injured ally adjacent':'none left'));
   cmReason.hidden=why.length===0;
   cmReason.textContent=why.join(' · ');
  }
  $('stay-lbl').textContent=cmds.exit?'ESCAPE':'STAY';
  (cmds.exit?styBtn:(hasRescue||hasDisable||hasRelight)?specBtn:hasRouse?rouseBtn:hasCarry?carryBtn:cmds.attack.length?atkBtn:usableCount?magBtn:styBtn).focus({preventScroll:true});
 }else{
  cm.hidden=true;
  if(cmReason)cmReason.hidden=true;
  if(tipEl)tipEl.dataset.dock='left';
 }
 renderTechSubmenu(h);

 // Bottom prompt bar
 const cancelBtn=$('btn-cancel');
 if(battlePhase==='move'){
  const onSelf=preview&&h&&(preview.x===h.x&&preview.y===h.y);
  const outOfRange=pathTo(state,cursor.x,cursor.y)==null;
  $('prompt-text').textContent=outOfRange?'Inspecting tile (out of range) · Click glowing tile to move.':onSelf?'Tap a glowing square or click '+h.name+' for commands.':'Press Enter for commands · Esc to undo.';
  cancelBtn.hidden=onSelf&&!outOfRange;
 }else if(battlePhase==='menu'){
  $('prompt-text').textContent=cmds.exitBlockedReason?cmds.exitBlockedReason:cmds.exit?'Confirm ESCAPE or undo move.':(cmds.rescue?.length?'FREE Ezylryb (F) or choose command · Esc to undo.':cmds.relight?.length?'RELIGHT guttered lantern (F) or choose command · Esc to undo.':cmds.disable?.length?'DISABLE Brazier (F) or choose command · Esc to undo.':cmds.rouse?.length?'ROUSE grounded friend or choose command · Esc to undo.':cmds.carry?.length?'CARRY grounded friend (MOV-1) or choose command · Esc to undo.':'Choose command · Esc or ↩ to undo move.');
  cancelBtn.hidden=false;
 }else if(battlePhase==='tech'){
  $('prompt-text').textContent='Choose a Technique or Band Combo · Esc or Back to return.';
  cancelBtn.hidden=false;
 }else if(battlePhase==='carry-move'){
  const gName=unit(state,carryTargetId)?.name||'ally';
  $('prompt-text').textContent='CARRY '+gName.toUpperCase()+': pick a glowing destination (MOV-1) · Esc: Back';
  cancelBtn.hidden=false;
 }else if(battlePhase==='carry-drop'){
  const gName=unit(state,carryTargetId)?.name||'ally';
  $('prompt-text').textContent='DROP '+gName.toUpperCase()+': pick an adjacent glowing tile (safest preselected) · Esc: Back';
  cancelBtn.hidden=false;
 }else if(battlePhase==='target'){
  const lbl=chosenCmd==='disable'?'DISABLE BRAZIER':chosenCmd==='relight'?'RELIGHT LANTERN':chosenCmd==='rescue'?'FREE EZYLRYB':chosenCmd==='rouse'?'ROUSE ALLY':chosenCmd==='carry'?'CARRY ALLY':chosenCmd==='dual'&&selectedSpell?((selectedSpell.kind==='quad'?'QUAD-TECH · ':'DUAL-TECH · ')+selectedSpell.name+' ('+selectedSpell.mpCost+'+'+selectedSpell.partnerMp+(selectedSpell.kind==='quad'?'×3':'')+' MP)'):selectedSpell?(selectedSpell.name+' ('+selectedSpell.mp+' MP)'):chosenCmd==='item'?'HEALING HERB':'ATTACK';
  $('prompt-text').textContent=lbl+': select glowing target · Esc: Back';
  cancelBtn.hidden=false;
 }else{
  $('prompt-text').textContent='Watching turn...';
  cancelBtn.hidden=true;
 }
 $('moon-path-warning').hidden=!moonWarning;
}

function pickSafestCarryDrop(s,targetId,dest){
 const drops=carryDropTiles(s,targetId,dest.x,dest.y);
 if(!drops.length)return null;
 const foes=s.units.filter(u=>u.side==='enemy'&&alive(u));
 if(!foes.length)return drops[0];
 return [...drops].sort((a,b)=>{
  const da=Math.min(...foes.map(e=>dist(e,a)));
  const db=Math.min(...foes.map(e=>dist(e,b)));
  return (db-da)||(a.x-b.x)||(a.y-b.y);
 })[0];
}

function enterCarryMovePhase(gid){
 carryTargetId=gid;
 carryDest=null;
 carrySafestDrop=null;
 chosenCmd='carry';
 battlePhase='carry-move';
 const h=activeUnit(state);
 if(h){setCursor(h.x,h.y,true);panCamera(h.x,h.y);}
 renderBattleHUD();
}

function onTileHover(x,y){
 const key=x+','+y;
 if(Date.now()<hoverLockUntil||key===lastHover)return;
 lastHover=key;
 if(mode==='explore'){updateLandWindow(currentMap[y]?.[x]??'#');return;}
 if(mode!=='battle'||locked||battlePhase!=='move')return;
 updateLandWindow(state.map[y]?.[x]??'#');
 const h=activeUnit(state);
 if(h){
  const hoverExposes=pathTo(state,x,y)!=null&&moveExposes(state,x,y);
  const previewExposes=preview&&(preview.x!==h.x||preview.y!==h.y)&&moveExposes(state,preview.x,preview.y);
  $('moon-path-warning').hidden=!(hoverExposes||previewExposes);
 }
 const u=state.units.find(p=>(alive(p)||isGrounded(p))&&p.x===x&&p.y===y);
 const fSrc=(state.fleckSources||[]).find(f=>f.x===x&&f.y===y);
 const obj=(state.objectives||[]).find(o=>o.x===x&&o.y===y);
 if(u&&u.id!==state.active){inspectId=u.id;renderBattleHUD();}
 else if(fSrc){inspectId='fleck:'+fSrc.id;renderBattleHUD();}
 else if(obj){inspectId='obj:'+obj.id;renderBattleHUD();}
}

async function onTileClick(x,y){
 if(locked)return;
 clearRescuePan();
 ensureAudio();hideBanner();
 if(mode==='explore'){
  if(document.activeElement?.classList?.contains('tile'))document.activeElement.blur();
  if(inCamp&&!exploreMenuOpen&&x===gf.x&&y===gf.y&&(x!==xp.x||y!==xp.y)&&!exploreBlocked(x,y)){
   await talkToOasisGylfie();return;
  }
  await stepExplore(x,y);return;
 }
 if(mode!=='battle')return;
 const h=activeUnit(state);if(!h)return;

 if(battlePhase==='move'){
  const decoy=(state.fallenDecoys||[]).find(d=>d.x===x&&d.y===y);
  // Clicking another unit or non-reachable walkable tile inspects it without moving
  const clickedUnit=state.units.find(p=>(alive(p)||isGrounded(p))&&p.x===x&&p.y===y);
  const clickedObj=(state.objectives||[]).find(o=>o.x===x&&o.y===y);
  const path=pathTo(state,x,y);
  if(decoy&&!clickedUnit&&path==null){
   setCursor(x,y,true);panCamera(x,y);sfx.tick();
   $('prompt-text').textContent=decoy.inspect||'Grimble — down on the stone, breathing hard. Don’t waste what he bought you.';
   return;
  }
  if((clickedUnit&&clickedUnit.id!==h.id&&path==null)||path==null){
   inspectId=(clickedUnit&&clickedUnit.id!==h.id)?clickedUnit.id:(clickedObj?('obj:'+clickedObj.id):null);
   setCursor(x,y,true,{mode:'inspect'});panCamera(x,y);sfx.tick();renderBattleHUD();return;
  }
  if(decoy&&!clickedUnit&&x===decoy.x&&y===decoy.y){
   setCursor(x,y,true,{mode:'inspect'});panCamera(x,y);sfx.tick();
   $('prompt-text').textContent=decoy.inspect||'Grimble — down on the stone, breathing hard. Don’t waste what he bought you.';
   return;
  }
  if(x===preview.x&&y===preview.y){openCrossMenu();return;}
  // Walk preview along validated contiguous legal route (never cutting over water/walls)
  const fullPath=legalPathBetween(state,h,preview,{x,y});
  if(!fullPath){
   setCursor(x,y,true,{mode:'inspect'});panCamera(x,y);sfx.tick();renderBattleHUD();return;
  }
  locked=true;
  await motion(h.id,fullPath,{flight:canUnitFlyInBattle(h,state),followCamera:true});
  preview={x,y};
  locked=false;
  clearStaleTileIndicators();
  openCrossMenu();
  return;
 }
 if(battlePhase==='carry-move'&&carryTargetId){
  const route=carryRoutes(state,carryTargetId).find(p=>p.x===x&&p.y===y);
  if(!route)return;
  sfx.confirm();
  if(route.path.length){
   locked=true;
   await motion(h.id,route.path,{flight:canUnitFlyInBattle(h,state),followCamera:true});
   locked=false;
  }
  carryDest={x,y};
  preview={x,y};
  carrySafestDrop=pickSafestCarryDrop(state,carryTargetId,carryDest);
  battlePhase='carry-drop';
  const focusDrop=carrySafestDrop||{x,y};
  setCursor(focusDrop.x,focusDrop.y,true);panCamera(focusDrop.x,focusDrop.y);
  renderBattleHUD();
  tiles.find(b=>+b.dataset.x===focusDrop.x&&+b.dataset.y===focusDrop.y)?.focus?.({preventScroll:true});
  return;
 }
 if(battlePhase==='carry-drop'&&carryTargetId&&carryDest){
  const valid=carryDropTiles(state,carryTargetId,carryDest.x,carryDest.y).some(t=>t.x===x&&t.y===y);
  if(!valid)return;
  sfx.confirm();
  await commitCommand('carry',carryTargetId,{dest:carryDest,drop:[x,y]});
  return;
 }
 if(battlePhase==='menu'&&preview&&x===preview.x&&y===preview.y){sfx.tick();return;}
 if(battlePhase==='target'){
  const tid=targetList.find(id=>{
   const ts=targetSpecOf(id);
   if(!ts)return false;
   if(ts.isLineTarget&&Array.isArray(ts.tiles))return ts.tiles.some(lp=>lp.x===x&&lp.y===y);
   const p=unitPos(ts);return p&&p.x===x&&p.y===y;
  });
  if(!tid)return;
  if(chosenCmd==='carry'){sfx.confirm();enterCarryMovePhase(tid);return;}
  await commitCommand(chosenCmd,tid);
 }
}

function pathFromPreview(from,h,dest,pathFromStart){
 const checked=legalPathBetween(state,h,from,dest);
 if(checked)return checked;
 if(from.x===h.x&&from.y===h.y)return pathFromStart;
 return pathFromStart;
}

async function openCrossMenu(){
 clearRescuePan();
 const h=activeUnit(state);if(!h||!preview)return;
 hideBanner();
 inspectId=null;
 sfx.confirm();
 setCursor(preview.x,preview.y,true);
 panCamera(preview.x,preview.y);
 battlePhase='menu';
 renderBattleHUD();
 if(isSiegeBattleState(state)&&state.bandOfFourUnlocked&&h.id==='soren'){
  if(dualTechsAt(state,preview.x,preview.y).some(d=>d.id==='band_of_four'&&d.usable)){
   triggerSiegeBark('bandOfFourReady');
  }
 }
 showFirstCommandMenuLesson();
}

async function cancelPhase(){
 if(locked||mode!=='battle')return;
 const h=activeUnit(state);if(!h)return;
 hideBanner();
 sfx.cancel();
 if(currentLessonId==='firstCommandMenu'||currentLessonId==='commandMenuForecast')dismissBattleLesson(false);
 if(battlePhase==='carry-drop'){
  carryDest=null;carrySafestDrop=null;
  preview={x:h.x,y:h.y};
  actor(h.id,h.x,h.y,{active:true,dir:1});
  battlePhase='carry-move';
  setCursor(h.x,h.y,true);panCamera(h.x,h.y);
  renderBattleHUD();
  return;
 }
 if(battlePhase==='carry-move'){
  carryTargetId=null;carryDest=null;carrySafestDrop=null;
  chosenCmd=null;
  preview={x:h.x,y:h.y};
  actor(h.id,h.x,h.y,{active:true,dir:1});
  battlePhase='menu';
  setCursor(h.x,h.y,true);panCamera(h.x,h.y);
  renderBattleHUD();
  return;
 }
 if(battlePhase==='target'){
  const backToTech=((chosenCmd==='magic'||chosenCmd==='dual')&&(techniquesAt(state,preview.x,preview.y).length>0||dualTechsAt(state,preview.x,preview.y).length>0));
  battlePhase=backToTech?'tech':'menu';
  chosenCmd=null;
  setCursor(preview.x,preview.y,true);
  renderBattleHUD();
  if(!backToTech)showFirstCommandMenuLesson();
  return;
 }
 if(battlePhase==='tech'){
  battlePhase='menu';chosenCmd=null;chosenActionId=null;
  if($('tech-submenu'))$('tech-submenu').hidden=true;
  setCursor(preview.x,preview.y,true);
  renderBattleHUD();
  return;
 }
 if(battlePhase==='menu'||(battlePhase==='move'&&preview&&(preview.x!==h.x||preview.y!==h.y))){
  preview={x:h.x,y:h.y};battlePhase='move';
  hoverLockUntil=Date.now()+220;lastHover=h.x+','+h.y;
  actor(h.id,h.x,h.y,{active:true,dir:1});
  setCursor(h.x,h.y,true);panCamera(h.x,h.y);
  renderBattleHUD();
  checkBattleCoachingOnHeroTurn();
 }
}

async function selectCrossCmd(cmd){
 if(locked||mode!=='battle'||battlePhase!=='menu')return;
 const h=activeUnit(state);if(!h||!preview)return;
 const cmds=commandsAt(state,preview.x,preview.y);
 if(cmd==='cancel'){await cancelPhase();return;}
 if(cmd==='stay'){sfx.confirm();await commitCommand('stay');return;}
 if(cmd==='rouse'&&cmds.rouse?.length){
  if(cmds.rouse.length===1){sfx.confirm();await commitCommand('rouse',cmds.rouse[0]);return;}
  sfx.confirm();chosenCmd='rouse';targetList=cmds.rouse;targetIdx=0;battlePhase='target';
  const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();return;
 }
 if(cmd==='carry'&&cmds.carry?.length){
  sfx.confirm();
  if(cmds.carry.length===1){enterCarryMovePhase(cmds.carry[0]);return;}
  chosenCmd='carry';targetList=cmds.carry;targetIdx=0;battlePhase='target';
  const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();return;
 }
 if(cmd==='special'){
  if(cmds.rescue?.length){sfx.confirm();await commitCommand('rescue',cmds.rescue[0]);return;}
  if(cmds.relight?.length===1){sfx.confirm();await commitCommand('relight',cmds.relight[0]);return;}
  if(cmds.relight?.length>1){
   sfx.confirm();chosenCmd='relight';targetList=cmds.relight;targetIdx=0;battlePhase='target';
   const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();return;
  }
  if(cmds.disable?.length===1){sfx.confirm();await commitCommand('disable',cmds.disable[0]);return;}
  if(cmds.disable?.length>1){
   sfx.confirm();chosenCmd='disable';targetList=cmds.disable;targetIdx=0;battlePhase='target';
   const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();return;
  }
  return;
 }
 if(cmd==='attack'&&cmds.attack.length){
  sfx.confirm();chosenCmd='attack';targetList=cmds.attack;targetIdx=0;battlePhase='target';
  const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();return;
 }
 if(cmd==='magic'){
  const allTechs=techniquesAt(state,preview.x,preview.y);
  const allDuals=dualTechsAt(state,preview.x,preview.y);
  if(!allTechs.length&&!allDuals.length)return;
  sfx.confirm();
  battlePhase='tech';
  renderBattleHUD();
  return;
 }
 if(cmd==='item'&&cmds.item.length){
  sfx.confirm();chosenCmd='item';chosenActionId=cmds.item[0].id;targetList=cmds.item[0].targets;targetIdx=0;battlePhase='target';
  const tp=unitPos(targetSpecOf(targetList[0]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();
 }
}

/* ---------- FULL-SCREEN SIDE-VIEW BATTLE SCENE (DARK DEITY 2 DUEL ARENA) ---------- */
function setDuelMeter(side,u,hpVal=u.hp,mpVal=u.mp,weaponLbl=null){
 const c=castOf(u.id);
 $('b-'+side+'-name').textContent=u.name||c.name;
 $('b-'+side+'-meta').textContent=(u.side==='hero'?(u.cls||c.cls)+' ':'')+'LV'+(u.lv||1);
 if($('b-'+side+'-weapon'))$('b-'+side+'-weapon').textContent=weaponLbl||weaponNameOf(u);
 const hp=Math.max(0,hpVal),mhp=Math.max(1,u.maxHp||1);
 const mp=Math.max(0,mpVal),mmp=Math.max(1,u.maxMp||1);
 $('b-'+side+'-hp-bar').style.width=(100*hp/mhp)+'%';
 $('b-'+side+'-hp-val').textContent=hp+'/'+mhp;
 if($('b-'+side+'-mp-bar'))$('b-'+side+'-mp-bar').style.width=(u.maxMp?100*mp/mmp:0)+'%';
 if($('b-'+side+'-mp-val'))$('b-'+side+'-mp-val').textContent=(u.maxMp?mp+'/'+u.maxMp:'0/0');
}
function setDuelForecastTable(prior,attacker,defender,spellId=null){
 if(!defender||!attacker)return;
 const fc=predictCombat(prior,attacker,defender,attacker,SPELLS[spellId]||DUAL_TECHS[spellId]||TRIPLE_TECHS[spellId]||QUAD_TECHS[spellId]||ITEMS[spellId]);
 if(!fc)return;
 const place=(side,p)=>{
  $('b-'+side+'-hit').textContent=p?percent(p.hit):'—';
  $('b-'+side+'-dmg').textContent=p?(p.heal?'+'+p.heal:damageText(p)):'—';
  $('b-'+side+'-crit').textContent=p?percent(p.crit):'—';
 };
 const heroFirst=attacker.side==='hero';
 place('hero',heroFirst?fc:fc.counter);
 place('enemy',heroFirst?fc.counter:fc);
}
function popDuelDamage(text,{onHero=false,crit=false,heal=false}={}){
 const pop=$('b-dmg-pop');if(!pop)return;
 pop.hidden=false;
 pop.className='b-dmg-pop'+(onHero?' on-hero':'')+(crit?' is-crit':'')+(heal?' is-heal':'');
 pop.textContent=text;
 void pop.offsetWidth;
 setTimeout(()=>{pop.hidden=true;},720);
}
async function typeBattleLine(text){
 const el=$('b-caption');el.textContent='';
 if(reduced.matches||battleSpeed==='quick'||battleSpeed==='turbo'||textSpeed==='instant'){el.textContent=text;return;}
 const step=textSpeed==='fast'?7:16;
 const chars=Array.from(text);
 for(let i=1;i<=chars.length;i++){
  el.textContent=chars.slice(0,i).join('');
  if(i%4===1&&/\w/.test(chars[i-1]))sfx.tick();
  await wait(step);
 }
}
function spawnFx(cls){
 const d=document.createElement('div');d.className=cls;$('b-fx').append(d);
 setTimeout(()=>d.remove(),850);
}
const lastAttackVariant=new Map();
const lastOwlVariantId=new Map();
const combatChoreoHistory=[];
globalThis.getCombatChoreoHistory=()=>[...combatChoreoHistory];
const CHOREO_POOLS={
 soren_ground:[
  {id:'gnd_shoulder',cls:'is-gnd-shoulder',windup:'soren-perch-brace.webp',mid1:'soren-walk1.webp',mid2:'soren-walk2.webp',impact:'soren-scuffle-shoulder.webp',land:'soren-perch-settle.webp',wMs:150,m1Ms:115,m2Ms:95,recoverMs:135,verb:'braces down and shoulder-checks!'},
  {id:'gnd_peck',cls:'is-gnd-peck',windup:'soren-idle-listen.webp',mid1:'soren-walk2.webp',mid2:'soren-walk1.webp',impact:'soren-scuffle-peck.webp',land:'soren-perch-settle.webp',wMs:125,m1Ms:100,m2Ms:90,recoverMs:120,verb:'steps in with a sharp beak-snap!'},
  {id:'gnd_shove',cls:'is-gnd-shove',windup:'soren-perch-regrip.webp',mid1:'soren-idle-stretch.webp',mid2:'soren-walk1.webp',impact:'soren-scuffle-shove.webp',land:'soren-perch-neutral.webp',wMs:140,m1Ms:110,m2Ms:95,recoverMs:130,verb:'sidesteps into a low wing shove!'}
 ],
 soren_flight:[
  {id:'fly_swoop',cls:'is-atk-v0',windup:'soren-launch.webp',mid1:'soren-flap1.webp',mid2:'soren-flap2.webp',impact:'battle-soren-attack.webp',land:'soren-land.webp',wMs:140,m1Ms:120,m2Ms:100,verb:'swoops across!'},
  {id:'fly_dive',cls:'is-atk-v1',windup:'soren-perch-brace.webp',mid1:'soren-flap2.webp',mid2:'soren-flap1.webp',impact:'battle-soren-attack.webp',land:'soren-perch-settle.webp',wMs:160,m1Ms:135,m2Ms:110,verb:'dives from above!'},
  {id:'fly_rake',cls:'is-atk-v2',windup:'soren-idle-stretch.webp',mid1:'soren-launch.webp',mid2:'soren-flap1.webp',impact:'battle-soren-flare.webp',land:'soren-land.webp',wMs:130,m1Ms:110,m2Ms:95,verb:'feints low and rakes with both talons!'}
 ],
 eglantine_ground:[
  {id:'eg_peck_dart',cls:'is-gnd-quick-peck',windup:'eglantine-walk2.webp',mid1:'eglantine-walk1.webp',mid2:'eglantine-walk2.webp',impact:'eglantine-scuffle-peck.webp',land:'eglantine-walk2.webp',wMs:108,m1Ms:88,m2Ms:80,recoverMs:105,verb:'quick-steps in for a pecking dart!'},
  {id:'eg_wing_cuff',cls:'is-gnd-cuff',windup:'battle-eglantine-ready.webp',mid1:'eglantine-walk1.webp',mid2:'eglantine-walk2.webp',impact:'eglantine-scuffle-wing-cuff-contact.webp',land:'eglantine-idle.webp',wMs:118,m1Ms:96,m2Ms:86,recoverMs:110,verb:'plants one foot and cuffs with a wing!'},
  {id:'eg_duck_pop',cls:'is-gnd-duck',windup:'eglantine-scuffle-duck.webp',mid1:'eglantine-walk2.webp',mid2:'eglantine-walk1.webp',impact:'eglantine-scuffle-duck-pop-contact.webp',land:'eglantine-walk1.webp',wMs:112,m1Ms:92,m2Ms:84,recoverMs:105,verb:'ducks low and pops up in a flurry!'}
 ],
 eglantine_flight:[
  {id:'wing_tap',cls:'is-atk-zip0',windup:'eglantine-launch.webp',mid1:'eglantine-flap1.webp',mid2:'eglantine-flap2.webp',impact:'battle-eglantine-attack.webp',land:'eglantine-land.webp',wMs:135,m1Ms:110,m2Ms:95,verb:'flutters forward bravely!'},
  {id:'dart_peck',cls:'is-atk-zip1',windup:'eglantine-walk1.webp',mid1:'eglantine-flap2.webp',mid2:'eglantine-launch.webp',impact:'battle-eglantine-attack.webp',land:'eglantine-land.webp',wMs:128,m1Ms:108,m2Ms:95,verb:'sidesteps and cuffs!'}
 ],
 gylfie_flight:[
  {id:'gy_bank',cls:'is-atk-v0',windup:'gylfie-launch.webp',mid1:'gylfie-bank-glide.webp',mid2:'gylfie-bank-bank.webp',impact:'battle-gylfie-attack.webp',land:'gylfie-bank-settle.webp',wMs:130,m1Ms:115,m2Ms:95,verb:'banks sharply in!'},
  {id:'gy_brake',cls:'is-atk-v1',windup:'gylfie-idle-tilt.webp',mid1:'gylfie-flap2.webp',mid2:'gylfie-bank-brake.webp',impact:'battle-gylfie-attack.webp',land:'gylfie-land.webp',wMs:145,m1Ms:125,m2Ms:105,verb:'snaps a tight-turn dive!'},
  {id:'gy_under_dart',cls:'is-atk-v2',windup:'gylfie-bank-glide.webp',mid1:'gylfie-flap1.webp',mid2:'gylfie-bank-bank.webp',impact:'gylfie-bank-brake.webp',land:'gylfie-bank-settle.webp',wMs:120,m1Ms:100,m2Ms:90,verb:'darts beneath the guard!'}
 ],
 bramble_ground:[
  {id:'br_shove',cls:'is-gnd-heavy-charge',windup:'bramble-crouch.webp',mid1:'bramble-walk1.webp',mid2:'bramble-hop.webp',impact:'bramble-attack-shove.webp',land:'bramble-idle.webp',wMs:175,m1Ms:135,m2Ms:115,recoverMs:150,verb:'lowers his brow and charges forward!'},
  {id:'br_hop_cuff',cls:'is-gnd-shoulder',windup:'bramble-hop.webp',mid1:'bramble-walk2.webp',mid2:'bramble-walk1.webp',impact:'bramble-attack.webp',land:'bramble-recoil.webp',wMs:168,m1Ms:130,m2Ms:110,recoverMs:145,verb:'bounds into a heavy shoulder shove!'},
  {id:'br_pin',cls:'is-gnd-shove',windup:'bramble-walk1.webp',mid1:'bramble-crouch.webp',mid2:'bramble-walk2.webp',impact:'bramble-attack-rake.webp',land:'bramble-idle.webp',wMs:182,m1Ms:138,m2Ms:115,recoverMs:155,verb:'crowds in with heavy talons!'}
 ],
 finch_ground:[
  {id:'fi_pounce',cls:'is-gnd-quick-peck',windup:'finch-crouch.webp',mid1:'finch-hop.webp',mid2:'finch-walk1.webp',impact:'finch-attack-pounce.webp',land:'finch-idle.webp',wMs:110,m1Ms:88,m2Ms:80,recoverMs:100,verb:'springs from the grass in a quick pounce!'},
  {id:'fi_feint_snap',cls:'is-gnd-duck',windup:'finch-attack-snap.webp',mid1:'finch-walk1.webp',mid2:'finch-crouch.webp',impact:'finch-attack.webp',land:'finch-recoil.webp',wMs:105,m1Ms:84,m2Ms:78,recoverMs:95,verb:'sidesteps fast and snaps at the shoulder!'},
  {id:'fi_hop_jab',cls:'is-gnd-cuff',windup:'finch-hop.webp',mid1:'finch-crouch.webp',mid2:'finch-attack-snap.webp',impact:'finch-attack.webp',land:'finch-idle.webp',wMs:115,m1Ms:90,m2Ms:82,recoverMs:100,verb:'skitters close with a rapid talon jab!'}
 ],
 digger_flight:[
  {id:'spring',cls:'is-atk-dip0',windup:'battle-digger-windup.webp',windupFb:'digger-launch.webp',mid1:'battle-digger-launch.webp',mid1Fb:'digger-flap1.webp',mid2:'digger-walk2.webp',impact:'battle-digger-attack.webp',land:'battle-digger-recover.webp',landFb:'digger-land.webp',wMs:150,m1Ms:120,m2Ms:105,verb:'dips low and springs!'},
  {id:'sand_skim',cls:'is-atk-dip1',windup:'battle-digger-windup.webp',windupFb:'digger-walk1.webp',mid1:'battle-digger-launch.webp',mid1Fb:'digger-flap2.webp',mid2:'digger-launch.webp',impact:'battle-digger-attack.webp',land:'battle-digger-recover.webp',landFb:'digger-land.webp',wMs:140,m1Ms:115,m2Ms:100,verb:'skims the stone and rakes!'}
 ],
 twilight_flight:[
  {id:'heavy_beat',cls:'is-atk-heavy0',windup:'battle-twilight-windup.webp',windupFb:'twilight-launch.webp',mid1:'battle-twilight-launch.webp',mid1Fb:'twilight-flap1.webp',mid2:'twilight-flap2.webp',impact:'battle-twilight-attack.webp',land:'battle-twilight-recover.webp',landFb:'twilight-land.webp',wMs:180,m1Ms:155,m2Ms:130,recoverMs:185,verb:'drives a heavy wingbeat!'},
  {id:'hammer_drop',cls:'is-atk-heavy1',windup:'battle-twilight-windup.webp',windupFb:'twilight-walk2.webp',mid1:'battle-twilight-launch.webp',mid1Fb:'twilight-flap2.webp',mid2:'twilight-launch.webp',impact:'battle-twilight-attack.webp',land:'battle-twilight-recover.webp',landFb:'twilight-land.webp',wMs:190,m1Ms:150,m2Ms:135,recoverMs:195,verb:'plummets like an anvil!'}
 ],
 otulissa_flight:[
  {id:'measure_cut',cls:'is-atk-measure0',windup:'battle-otulissa-windup.webp',windupFb:'otulissa-walk1.webp',mid1:'battle-otulissa-launch.webp',mid1Fb:'otulissa-launch.webp',mid2:'otulissa-flap1.webp',impact:'battle-otulissa-attack.webp',land:'battle-otulissa-recover.webp',landFb:'otulissa-land.webp',wMs:170,m1Ms:120,m2Ms:100,verb:'measures the angle and strikes!'},
  {id:'scroll_sweep',cls:'is-atk-measure1',windup:'battle-otulissa-windup.webp',windupFb:'otulissa-launch.webp',mid1:'battle-otulissa-launch.webp',mid1Fb:'otulissa-flap2.webp',mid2:'otulissa-flap1.webp',impact:'battle-otulissa-attack.webp',land:'battle-otulissa-recover.webp',landFb:'otulissa-land.webp',wMs:155,m1Ms:125,m2Ms:105,verb:'sweeps through cleanly!'}
 ],
 primrose_flight:[
  {id:'pygmy_zip',cls:'is-atk-zip0',windup:'battle-primrose-windup.webp',windupFb:'primrose-launch.webp',mid1:'battle-primrose-launch.webp',mid1Fb:'primrose-flap1.webp',mid2:'primrose-flap2.webp',impact:'battle-primrose-attack.webp',land:'battle-primrose-recover.webp',landFb:'primrose-land.webp',wMs:115,m1Ms:95,m2Ms:85,verb:'zips in like an arrow!'},
  {id:'snap_bolt',cls:'is-atk-zip1',windup:'battle-primrose-windup.webp',windupFb:'primrose-walk1.webp',mid1:'battle-primrose-launch.webp',mid1Fb:'primrose-flap2.webp',mid2:'primrose-launch.webp',impact:'battle-primrose-attack.webp',land:'battle-primrose-recover.webp',landFb:'primrose-land.webp',wMs:110,m1Ms:90,m2Ms:90,verb:'snaps into a tight strike!'}
 ],
 eglantine_flight:[
  {id:'hearth_dart',cls:'is-atk-zip0',windup:'battle-eglantine-windup.webp',windupFb:'eglantine-launch.webp',mid1:'battle-eglantine-launch.webp',mid1Fb:'eglantine-flap1.webp',mid2:'eglantine-flap2.webp',impact:'battle-eglantine-attack.webp',land:'battle-eglantine-recover.webp',landFb:'eglantine-land.webp',wMs:135,m1Ms:110,m2Ms:95,verb:'darts forward bravely!'},
  {id:'wing_flick',cls:'is-atk-v0',windup:'battle-eglantine-windup.webp',windupFb:'eglantine-walk1.webp',mid1:'battle-eglantine-launch.webp',mid1Fb:'eglantine-flap2.webp',mid2:'eglantine-launch.webp',impact:'battle-eglantine-attack.webp',land:'battle-eglantine-recover.webp',landFb:'eglantine-land.webp',wMs:130,m1Ms:105,m2Ms:95,verb:'sweeps in with steady wings!'}
 ],
 guard_flight:[
  {id:'patrol_rake',cls:'is-atk-v0',windup:'guard-launch.webp',mid1:'guard-flap1.webp',mid2:'guard-flap2.webp',impact:'battle-guard-attack.webp',land:'guard-land.webp',wMs:145,m1Ms:125,m2Ms:105,verb:'rakes downward!'},
  {id:'iron_sweep',cls:'is-atk-heavy0',windup:'guard-walk1.webp',mid1:'guard-flap2.webp',mid2:'guard-launch.webp',impact:'battle-guard-attack.webp',land:'guard-land.webp',wMs:160,m1Ms:135,m2Ms:115,verb:'bars the ledge with steel!'}
 ],
 raider_flight:[
  {id:'ember_slash',cls:'is-atk-v1',windup:'guard-launch.webp',mid1:'guard-flap2.webp',mid2:'guard-flap1.webp',impact:'battle-guard-attack.webp',land:'guard-land.webp',wMs:140,m1Ms:120,m2Ms:105,verb:'slashes in!'},
  {id:'ash_stoop',cls:'is-atk-heavy1',windup:'guard-walk2.webp',mid1:'guard-flap1.webp',mid2:'guard-launch.webp',impact:'battle-guard-attack.webp',land:'guard-land.webp',wMs:155,m1Ms:130,m2Ms:110,verb:'stoops from the smoke!'}
 ],
 krag_flight:[
  {id:'krag_slash',cls:'is-atk-v1',windup:'guard-launch.webp',mid1:'guard-flap2.webp',mid2:'guard-flap1.webp',impact:'battle-krag-attack.webp',land:'guard-land.webp',wMs:140,m1Ms:120,m2Ms:105,verb:'lashes out with Pure One steel!'},
  {id:'krag_stoop',cls:'is-atk-heavy1',windup:'guard-walk2.webp',mid1:'guard-flap1.webp',mid2:'guard-launch.webp',impact:'battle-krag-attack.webp',land:'guard-land.webp',wMs:155,m1Ms:130,m2Ms:110,verb:'stoops through the embers!'}
 ],
 crow_flight:[
  {id:'mob_peck',cls:'is-atk-zip0',windup:'sprite-crow.webp',mid1:'sprite-crow.webp',mid2:'sprite-crow.webp',impact:'sprite-crow.webp',land:'sprite-crow.webp',wMs:120,m1Ms:95,m2Ms:85,verb:'dives in with a sharp caw!'},
  {id:'tide_dive',cls:'is-atk-v1',windup:'sprite-crow.webp',mid1:'sprite-crow.webp',mid2:'sprite-crow.webp',impact:'sprite-crow.webp',land:'sprite-crow.webp',wMs:135,m1Ms:105,m2Ms:95,verb:'wheels across the tide!'}
 ],
 frost_beak_flight:[
  {id:'frost_beak_gale',cls:'is-atk-v1',windup:'battle-frost-beak-windup.webp',mid1:'battle-frost-beak-launch.webp',impact:'battle-frost-beak-attack.webp',land:'battle-frost-beak-recover.webp',wMs:120,m1Ms:105,recoverMs:165,verb:'dives with freezing talons!'},
  {id:'frost_beak_stoop',cls:'is-atk-heavy1',windup:'battle-frost-beak-windup.webp',mid1:'battle-frost-beak-launch.webp',impact:'battle-frost-beak-attack.webp',land:'battle-frost-beak-recover.webp',wMs:125,m1Ms:110,recoverMs:165,verb:'unleashes an icy gale strike!'}
 ],
 skua_flight:[
  {id:'skua_dive',cls:'is-atk-zip0',windup:'battle-skua-windup.webp',mid1:'battle-skua-launch.webp',impact:'battle-skua-attack.webp',land:'battle-skua-recover.webp',wMs:100,m1Ms:90,recoverMs:135,verb:'swoops with sea-hooked talons!'},
  {id:'skua_snap',cls:'is-atk-v0',windup:'battle-skua-windup.webp',mid1:'battle-skua-launch.webp',impact:'battle-skua-attack.webp',land:'battle-skua-recover.webp',wMs:105,m1Ms:95,recoverMs:135,verb:'wheels and strikes!'}
 ],
 ice_raider_flight:[
  {id:'ice_slash',cls:'is-atk-v1',windup:'battle-ice-talon-raider-windup.webp',mid1:'battle-ice-talon-raider-launch.webp',impact:'battle-ice-talon-raider-attack.webp',land:'battle-ice-talon-raider-recover.webp',wMs:100,m1Ms:90,recoverMs:135,verb:'slashes with Kielian steel!'},
  {id:'ice_stoop',cls:'is-atk-heavy1',windup:'battle-ice-talon-raider-windup.webp',mid1:'battle-ice-talon-raider-launch.webp',impact:'battle-ice-talon-raider-attack.webp',land:'battle-ice-talon-raider-recover.webp',wMs:105,m1Ms:95,recoverMs:135,verb:'dives through the blizzard!'}
 ],
 pure_one_soldier_flight:[
  {id:'wedge_strike',cls:'is-atk-v1',windup:'battle-pure-one-soldier-windup.webp',windupFb:'guard-launch.webp',mid1:'battle-pure-one-soldier-launch.webp',mid1Fb:'guard-flap1.webp',impact:'battle-pure-one-soldier-attack.webp',impactFb:'battle-guard-attack.webp',land:'battle-pure-one-soldier-recover.webp',landFb:'guard-land.webp',wMs:120,m1Ms:105,recoverMs:140,verb:'drives in with iron battle claws!'},
  {id:'drill_stoop',cls:'is-atk-heavy0',windup:'battle-pure-one-soldier-windup.webp',windupFb:'guard-walk1.webp',mid1:'battle-pure-one-soldier-launch.webp',mid1Fb:'guard-flap2.webp',impact:'battle-pure-one-soldier-attack.webp',impactFb:'battle-guard-attack.webp',land:'battle-pure-one-soldier-recover.webp',landFb:'guard-land.webp',wMs:130,m1Ms:110,recoverMs:145,verb:'sweeps through in tight formation!'}
 ],
 pure_one_tender_flight:[
  {id:'tender_ward',cls:'is-atk-v0',windup:'battle-pure-one-tender-ready.webp',windupFb:'guard-idle.webp',mid1:'battle-pure-one-tender-cast.webp',mid1Fb:'guard-flap1.webp',impact:'battle-pure-one-tender-cast.webp',impactFb:'battle-guard-attack.webp',land:'battle-pure-one-tender-ready.webp',landFb:'guard-land.webp',wMs:120,m1Ms:100,recoverMs:130,verb:'slashes desperately to break free!'}
 ],
 rock_dropper_crow_flight:[
  {id:'stone_drop',cls:'is-atk-zip0',windup:'battle-rock-dropper-crow-windup.webp',windupFb:'sprite-crow.webp',mid1:'battle-rock-dropper-crow-windup.webp',mid1Fb:'sprite-crow.webp',impact:'battle-rock-dropper-crow-attack.webp',impactFb:'sprite-crow.webp',land:'battle-rock-dropper-crow-recover.webp',landFb:'sprite-crow.webp',wMs:115,m1Ms:95,recoverMs:135,verb:'climbs high and drops a heavy stone!'},
  {id:'cliff_pelt',cls:'is-atk-v1',windup:'battle-rock-dropper-crow-windup.webp',windupFb:'sprite-crow.webp',mid1:'battle-rock-dropper-crow-windup.webp',mid1Fb:'sprite-crow.webp',impact:'battle-rock-dropper-crow-attack.webp',impactFb:'sprite-crow.webp',land:'battle-rock-dropper-crow-recover.webp',landFb:'sprite-crow.webp',wMs:120,m1Ms:95,recoverMs:135,verb:'wheels overhead and looses a stone!'}
 ]
};
function pickAttackChoreography(unitId,ac,{flightCapable=true,actionType='attack',outcome='hit'}={}){
 const rawKey=(unitId||'').replace(/\d+$/,'');
 const isCh5=(typeof activeChapter==='function'&&activeChapter()?.id===5)||(typeof activeExplore==='function'&&activeExplore()?.id===5);
 const roleKey=(rawKey==='fguard'||rawKey==='jutt'||rawKey==='jatt'||rawKey==='fleck_guard'||rawKey==='grizz'||rawKey==='overseer')?'guard'
  :(rawKey==='scout'||rawKey==='courier'||rawKey==='scav')?'raider'
  :(rawKey==='krag'||rawKey==='masked_leader')?'krag'
  :(rawKey==='crowboss')?'crow'
  :(rawKey==='frost_beak')?'frost_beak'
  :(rawKey==='skua')?'skua'
  :(rawKey==='raider'&&isCh5)?'ice_raider'
  :rawKey;
 const modeKey=flightCapable?'flight':'ground';
 const poolKey=CHOREO_POOLS[unitId+'_'+modeKey]?(unitId+'_'+modeKey)
  :CHOREO_POOLS[roleKey+'_'+modeKey]?(roleKey+'_'+modeKey)
  :CHOREO_POOLS[roleKey+'_flight']?(flightCapable?(roleKey+'_flight'):null)
  :CHOREO_POOLS[roleKey+'_ground']?(roleKey+'_ground'):null;
 const groundFallback=[
  {id:'gnd_brace_step',cls:'is-gnd-shoulder',windup:ac.poses?.idle||ac.battle,mid1:ac.poses?.walk?.[0]||ac.battle,mid2:ac.poses?.walk?.[1]||ac.battle,impact:ac.battle,land:ac.poses?.idle||ac.battle,wMs:140,m1Ms:110,m2Ms:95,recoverMs:120,verb:'steps forward sharply!'},
  {id:'gnd_quick_cuff',cls:'is-gnd-cuff',windup:ac.poses?.walk?.[1]||ac.battle,mid1:ac.poses?.walk?.[0]||ac.battle,mid2:ac.poses?.idle||ac.battle,impact:ac.battle,land:ac.battle,wMs:125,m1Ms:105,m2Ms:90,recoverMs:115,verb:'plants and strikes!'}
 ];
 const flightFallback=[
  {id:'swoop',cls:'is-atk-v0',windup:pickAsset(ac.battleWindup,ac.poses?.launch||ac.battleFlare||ac.battle),mid1:pickAsset(ac.battleLaunch,ac.poses?.flight?.[0]||ac.flight||ac.battleAttack),mid2:ac.poses?.flight?.[1]||ac.battleAttack,impact:ac.battleAttack,land:pickAsset(ac.battleRecover,ac.poses?.land||ac.battle),wMs:150,m1Ms:130,m2Ms:110,verb:'attacks!'},
  {id:'dive',cls:'is-atk-v1',windup:pickAsset(ac.battleWindup,ac.poses?.launch||ac.battle),mid1:pickAsset(ac.battleLaunch,ac.poses?.flight?.[1]||ac.flight||ac.battleAttack),mid2:ac.poses?.flight?.[0]||ac.battleAttack,impact:ac.battleAttack,land:pickAsset(ac.battleRecover,ac.poses?.land||ac.battle),wMs:165,m1Ms:135,m2Ms:115,verb:'strikes!'}
 ];
 const pool=poolKey?CHOREO_POOLS[poolKey]:(flightCapable?flightFallback:groundFallback);
 const histKey=unitId+'|'+modeKey+'|'+actionType;
 const prevIdx=lastAttackVariant.has(histKey)?lastAttackVariant.get(histKey):-1;
 const lastId=lastOwlVariantId.get(unitId);
 let nextIdx=(prevIdx+1)%pool.length;
 if(pool.length>1&&pool[nextIdx].id===lastId)nextIdx=(nextIdx+1)%pool.length;
 lastAttackVariant.set(histKey,nextIdx);
 const rawPicked=pool[nextIdx];
 const safeBattle=pickAsset(ac.battle,ac.fallbackBattle||ac.token||'battle-guard-ready.webp');
 const safeAttack=pickAsset(ac.battleAttack,ac.fallbackBattleAttack||safeBattle);
 const picked={
  ...rawPicked,
  windup:pickAsset(rawPicked.windup,rawPicked.windupFb||ac.poses?.launch||safeBattle),
  mid1:pickAsset(rawPicked.mid1,rawPicked.mid1Fb||ac.poses?.flight?.[0]||safeAttack),
  mid2:rawPicked.mid2?pickAsset(rawPicked.mid2,rawPicked.mid1Fb||safeAttack):rawPicked.mid2,
  impact:pickAsset(rawPicked.impact,rawPicked.impactFb||safeAttack),
  land:rawPicked.land?pickAsset(rawPicked.land,rawPicked.landFb||ac.poses?.land||safeBattle):rawPicked.land
 };
 lastOwlVariantId.set(unitId,picked.id);
 combatChoreoHistory.push({
  unitId,variantId:picked.id,cls:picked.cls,verb:picked.verb,
  flightCapable:Boolean(flightCapable),grounded:!flightCapable,actionType,outcome,
  poses:[picked.windup,picked.mid1,picked.impact,picked.land],
  round:state?.round||1,t:Date.now()
 });
 if(combatChoreoHistory.length>120)combatChoreoHistory.shift();
 return picked;
}
globalThis.pickAttackChoreography=pickAttackChoreography;
async function runBattleCutin(ev,prior,after){
 const a0=unit(prior,ev.attacker),d0=unit(prior,ev.defender);
 const heroU=a0.side==='hero'?a0:d0,enemyU=a0.side==='enemy'?a0:d0;
 const hc=castOf(heroU.id),ec=castOf(enemyU.id);
 const still=reduced.matches,quick=battleSpeed==='quick'||battleSpeed==='turbo',turbo=battleSpeed==='turbo';
 const sc=$('battle-scene'),hr=$('b-hero-rig')||$('b-hero-img'),hi=$('b-hero-img'),ei=$('b-enemy-img'),gi=$('b-ghost-img');
 const setHeroPose=f=>{hi.src=asset(f);syncBattleHeroGear(heroU,f);};
 sc.classList.toggle('is-quick',quick);
 sc.classList.toggle('is-turbo',turbo);
 $('b-levelup').hidden=true;$('b-enemy-win').hidden=false;
 if($('shelf-enemy'))$('shelf-enemy').hidden=false;
 if($('b-dmg-pop'))$('b-dmg-pop').hidden=true;
 if(gi)gi.className='b-sprite b-ghost';
 ei.dataset.variant=String(enemyU.variant||0);
 ei.style.opacity='1';hr.style.opacity='1';
 const heroBattleIdle=(heroU.id==='ezylryb'&&isEzylrybRescueBattle(prior))?ezylrybRescuePoseFor(heroU,'ready'):promoBattleReadyFor(heroU.id,hc.battle);
 const enemyBattleIdle=pickAsset(ec.battle,ec.fallbackBattle||ec.token||'battle-guard-ready.webp');
 ei.src=asset(enemyBattleIdle);setHeroPose(heroBattleIdle);
 hi.dataset.assetKey=heroBattleIdle||'';
 hr.className='b-sprite b-hero-rig b-hero'+heroCls(heroU.id);
 ei.className='b-sprite b-enemy'+(enemyU.id==='grizz'?' is-grizz':enemyU.id==='masked_leader'?' is-masked_leader':enemyU.id==='crowboss'?' is-crowboss':enemyU.id==='jatt'?' is-jatt':enemyU.id==='jutt'?' is-jutt':enemyU.id==='frost_beak'?' is-frost_beak':enemyU.id.startsWith('skua')?' is-skua':'');
 setDuelMeter('hero',heroU,heroU.hp,heroU.mp);
 setDuelMeter('enemy',enemyU,enemyU.hp,enemyU.mp||0);
 setDuelForecastTable(prior,a0,d0);
 $('b-caption').textContent='';sc.hidden=false;
 await wait(still?50:quick?70:190);

 for(const ex of ev.exchanges){
  const uA=unit(prior,ex.actor),uD=unit(prior,ex.target);
  const attackerIsHero=uA.side==='hero';
  const ac=attackerIsHero?hc:ec;
  const aNode=attackerIsHero?hr:ei,dNode=attackerIsHero?ei:hr;
  const setAttackerPose=f=>{if(attackerIsHero)setHeroPose(f);else ei.src=asset(f);};
  const setDefenderPose=f=>{if(attackerIsHero)ei.src=asset(f);else setHeroPose(f);};
  const flightCapable=canUnitFlyInBattle(uA,prior);
  const choreo=pickAttackChoreography(uA.id,ac,{
   flightCapable,
   actionType:ex.counter?'counter':'attack',
   outcome:ex.result||'hit'
  });
  const ezRescueA=uA.id==='ezylryb'&&isEzylrybRescueBattle(prior);
  const ezRescueD=uD.id==='ezylryb'&&isEzylrybRescueBattle(prior);
  const acIdle=ezRescueA?ezylrybRescuePoseFor(uA,'ready'):(attackerIsHero?promoBattleReadyFor(uA.id,hc.battle):enemyBattleIdle);
  const dcIdle=ezRescueD?ezylrybRescuePoseFor(uD,'ready'):(attackerIsHero?enemyBattleIdle:promoBattleReadyFor(uD.id,hc.battle));
  const impactPose=ezRescueA?ezylrybRescuePoseFor(uA,'ready'):(choreo.impact||(flightCapable?pickAsset(ac.battleAttack,ac.fallbackBattleAttack||acIdle):acIdle));
  sc.dataset.atkVariant=choreo.id;
  sc.dataset.grounded=flightCapable?'0':'1';
  aNode.dataset.atkVariant=choreo.id;
  if(ex.counter){
   aNode.classList.add('is-brace-counter');
   await typeBattleLine(uA.name+' braces and counterattacks!');
   if(!still&&!quick)await wait(95);
   aNode.classList.remove('is-brace-counter');
  }else{
   await typeBattleLine(uA.name+' '+choreo.verb);
  }
  const lungeCls=flightCapable?'is-lunge':'is-gnd-lunge';
  if(!still&&!quick){
   spawnFx((flightCapable?'fx-takeoff':'fx-step')+(attackerIsHero?'':' from-enemy'));
   setAttackerPose(ezRescueA?ezylrybRescuePoseFor(uA,'walk',0):(choreo.windup||ac.battle));
   if(attackerIsHero&&flightCapable)hr.classList.add('is-wing');
   aNode.classList.add('is-windup',choreo.cls);
   await wait(choreo.wMs);
   aNode.classList.remove('is-windup');
   setAttackerPose(ezRescueA?ezylrybRescuePoseFor(uA,'walk',1):(choreo.mid1||ac.battle));
   if(flightCapable&&gi){
    gi.src=asset(choreo.mid1||impactPose);
    gi.className='b-sprite b-ghost is-active '+(attackerIsHero?'b-hero'+heroCls(heroU.id):'b-enemy');
   }
   if(flightCapable){sfx.strikeWhoosh?.();aNode.classList.add('is-dash');}
   await wait(choreo.m1Ms);
   if(choreo.mid2){setAttackerPose(ezRescueA?ezylrybRescuePoseFor(uA,'walk',0):choreo.mid2);if(flightCapable&&gi)gi.classList.add('is-dash');await wait(choreo.m2Ms);}
   aNode.classList.remove('is-dash');
   setAttackerPose(impactPose);
   aNode.classList.add(ex.result==='miss'?'is-whiff-short':lungeCls);
   if(gi)gi.className='b-sprite b-ghost';
   await wait(ex.result==='miss'?115:155);
  }else{
   setAttackerPose(impactPose);
   if(quick&&!still){aNode.classList.add(choreo.cls,ex.result==='miss'?'is-whiff-short':lungeCls);await wait(95);}
  }

  if(ex.result==='miss'){
   sfx.miss();
   dNode.classList.add('is-dodge');
   const dc=attackerIsHero?ec:hc;
   if(!still&&dc?.poses?.crouch)setDefenderPose(dc.poses.crouch);
   else if(!still&&dc?.poses?.perchBrace)setDefenderPose(dc.poses.perchBrace);
   popDuelDamage('MISS',{onHero:!attackerIsHero});
   if(!still)await wait(quick?90:180);
   aNode.classList.remove(lungeCls,'is-whiff-short','is-dash','is-wing',choreo.cls);
   if(!still&&!quick&&choreo.land){setAttackerPose(ezRescueA?acIdle:choreo.land);await wait(choreo.recoverMs||120);}
   setAttackerPose(acIdle);setDefenderPose(dcIdle);
   await typeBattleLine(uD.name+' swiftly dodges!');
   await wait(still?140:quick?180:400);
   dNode.classList.remove('is-dodge');
  }else{
   const crit=ex.result==='crit';
   const dc=attackerIsHero?ec:hc;
   if(crit){
    sfx.heavyImpact?.();
    if(!still){
     $('screen')?.classList?.add('is-screen-rumble');
     setTimeout(()=>{$('screen')?.classList?.remove('is-screen-rumble');},260);
     if(!quick)await wait(45);
    }
   }
   sfx.hit(crit);
   spawnFx('fx-slash'+(attackerIsHero?'':' on-hero'));
   spawnFx('fx-sparks'+(attackerIsHero?'':' on-hero')+(crit?' is-crit':''));
   sc.classList.remove('is-hit-punch','is-crit-punch');
   void sc.offsetWidth;
   sc.classList.add(crit?'is-crit-punch':'is-hit-punch');
   setTimeout(()=>{sc.classList.remove('is-hit-punch','is-crit-punch');},crit?340:220);
   popDuelDamage((crit?'CRIT -':'-')+ex.damage,{onHero:!attackerIsHero,crit});
   dNode.classList.add(crit?'is-hit-crit':'is-hit');
   const recoilPose=ezRescueD?ezylrybRescuePoseFor(uD,'recoil'):(pickAsset(dc?.battleHurt,null)||dc?.poses?.recoil);
   if(!still&&recoilPose)setDefenderPose(recoilPose);
   setDuelMeter(uD.side==='hero'?'hero':'enemy',uD,ex.hpAfter,uD.mp);
   if(!still)await wait(quick?110:230);
   aNode.classList.remove(lungeCls,'is-whiff-short','is-dash','is-wing',choreo.cls);
   if(!still&&!quick&&choreo.land){setAttackerPose(ezRescueA?acIdle:choreo.land);await wait(choreo.recoverMs||125);}
   setAttackerPose(acIdle);setDefenderPose(dcIdle);
   await typeBattleLine((crit?'Critical hit! ':'')+uD.name+' suffers '+ex.damage+' damage.');
   await wait(still?160:quick?210:520);
   dNode.classList.remove('is-hit','is-hit-crit');
  }
  if(ex.hpAfter===0){
   const dCast=castOf(uD.id);
   if(uD.side==='enemy'&&dCast?.battleCracked&&hasAsset(dCast.battleCracked)){
    ei.src=asset(dCast.battleCracked);
    ei.style.opacity='1';
    ei.dataset.cracked='true';
    await typeBattleLine(uD.name+'’s iron mask splits down the middle!');
   }else{
    dNode.style.opacity='.22';
    await typeBattleLine(uD.side==='enemy'?uD.name+' retreats!':uD.name+' has fallen!');
   }
   await wait(still?140:quick?180:460);
  }else await wait(still?50:quick?75:160);
 }

 if(ev.exp){
  const hAfter=unit(after,ev.exp.id);
  await typeBattleLine(hAfter.name+' gains '+ev.exp.amount+' EXP.');
  await wait(still?140:quick?180:460);
 }
 if(ev.levelUp){
  sfx.levelUp();
  const lu=ev.levelUp,hAfter=unit(after,lu.id);
  setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
  $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
  $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
  $('b-levelup').hidden=false;
  await typeBattleLine(hAfter.name+' levels up to LV '+lu.lv+'!'+(ev.learned?' Learned '+ev.learned+'!':''));
  await wait(still?240:quick?520:1200);
  $('b-levelup').hidden=true;
 }
 sc.hidden=true;
}

function resolveTechniquePresentation(caster,hc,sp,flightCapable){
 if(caster?.id==='soren'&&sp?.id==='gust'){
  if(flightCapable){
   return {
    peakPose:'battle-soren-gust.webp',
    windupPose:hc.poses?.launch||hc.battleFlare||hc.battle,
    dashPose:hc.poses?.flight?.[0]||hc.battleAttack,
    airborne:true,
    useTakeoffFx:true,
    useWingClass:true,
    useDash:true,
    suppressDashAtPeak:true,
    peakClass:'is-gust-peak'
   };
  }
  return {
   peakPose:hc.battleFlare||hc.battle,
   windupPose:hc.poses?.perchBrace||hc.battle,
   dashPose:null,
   airborne:false,
   useTakeoffFx:false,
   useWingClass:false,
   useDash:false,
   suppressDashAtPeak:true,
   peakClass:null
  };
 }
 if(caster?.id==='gylfie'&&sp?.id==='echo'){
  return {
   peakPose:'battle-gylfie-echo.webp',
   windupPose:promoBattleReadyFor(caster.id,hc.battle),
   dashPose:null,
   airborne:false,
   useTakeoffFx:false,
   useWingClass:false,
   useDash:false,
   suppressDashAtPeak:true,
   peakClass:'is-echo-peak'
  };
 }
 const skillPeak=pickAsset(hc.battleSkill,null);
 const skillWindup=pickAsset(hc.battleWindup,null);
 return {
  peakPose:skillPeak||(flightCapable?(hc.battleAttack||hc.poses?.flight?.[0]||promoBattleReadyFor(caster?.id,hc.battle)):(hc.battleFlare||promoBattleReadyFor(caster?.id,hc.battle))),
  windupPose:skillWindup||(flightCapable?(hc.poses?.launch||hc.battleFlare||promoBattleReadyFor(caster?.id,hc.battle)):(hc.poses?.perchBrace||promoBattleReadyFor(caster?.id,hc.battle))),
  dashPose:pickAsset(hc.battleLaunch,hc.poses?.flight?.[0]||hc.battleAttack),
  airborne:Boolean(flightCapable),
  useTakeoffFx:Boolean(flightCapable),
  useWingClass:Boolean(flightCapable),
  useDash:Boolean(flightCapable&&(sp?.id==='dart'||sp?.id==='twin_dart'||sp?.id==='gust'||sp?.id==='coal_strike')),
  suppressDashAtPeak:false,
  peakClass:null
 };
}
async function runMagicCutin(ev,prior,after){
 const caster=unit(prior,ev.caster),target=typeof ev.target==='string'&&ev.target.startsWith('tile:')?null:unit(prior,ev.target);
 const hc=castOf(caster.id),ec=target?castOf(target.id):hc,sp=SPELLS[ev.spell]||SPELLS.echo,still=reduced.matches,quick=battleSpeed==='quick'||battleSpeed==='turbo',turbo=battleSpeed==='turbo';
 const flightCapable=canUnitFlyInBattle(caster,prior);
 const sc=$('battle-scene'),hr=$('b-hero-rig')||$('b-hero-img'),hi=$('b-hero-img'),ei=$('b-enemy-img'),gi=$('b-ghost-img');
 sc.classList.toggle('is-quick',quick);
 sc.classList.toggle('is-turbo',turbo);
 $('b-levelup').hidden=true;
 if($('b-dmg-pop'))$('b-dmg-pop').hidden=true;
 if(gi)gi.className='b-sprite b-ghost';
 const ezRescue=isEzylrybRescueBattle(prior);
 const idlePoseOf=(u,c)=>(u?.id==='ezylryb'&&ezRescue)?ezylrybRescuePoseFor(u,'ready'):promoBattleReadyFor(u?.id,c.battle);
 const isSupportOrField=Boolean(sp.heal||sp.revive||sp.buffDef||sp.buffAgi||sp.bandHitBuff||sp.adjacentAllyDef||sp.allyAttAura||sp.untargetableUntilNextTurn||sp.enemyHitDebuff||sp.areaHeal||sp.negateNextHit||sp.fleckShieldRounds||!target);
 if(isSupportOrField){
  const shownTarget=target||caster;
  const eglSlide=Boolean(caster.id==='eglantine'&&(sp.heal||sp.revive)&&!still&&!quick);
  const shownUnit=eglSlide?caster:(shownTarget.id===caster.id?caster:shownTarget);
  const shownCast=castOf(shownUnit.id);
  const shownIdle=idlePoseOf(shownUnit,shownCast);
  const setCarePose=f=>{hi.src=asset(f);syncBattleHeroGear(shownUnit,f);};
  $('b-enemy-win').hidden=true;
  if($('shelf-enemy'))$('shelf-enemy').hidden=true;
  ei.style.opacity='0';hr.style.opacity='1';
  setCarePose(shownIdle);hr.className='b-sprite b-hero-rig b-hero'+heroCls(shownUnit.id);
  setDuelMeter('hero',shownTarget,ev.hpBefore??shownTarget.hp,shownTarget.mp,sp.name);
  setDuelForecastTable(prior,caster,shownTarget,sp.id);
  sc.hidden=false;
  if(eglSlide){
   sc.dataset.atkVariant='mend-shelter';
   hr.classList.add('is-mend-shelter');
   const slidePose=pickAsset(hc.battleSkill,hc.poses?.preen||hc.battleAttack||hc.battle);
   setCarePose(slidePose);
  }else if(sp.id==='branch_brace'){
   sc.dataset.atkVariant='branch-brace';
   if(!still)setCarePose((shownUnit.id==='ezylryb'&&ezRescue)?shownIdle:(hc.poses?.perchBrace||'soren-perch-brace.webp'));
  }else if(sp.id==='cheer'){
   sc.dataset.atkVariant='cheer-rally';
   if(!still)setCarePose(pickAsset(hc.battleSkill,hc.battleAttack||'battle-eglantine-attack.webp'));
  }else if(caster.id===shownUnit.id&&hc.battleSkill&&hasAsset(hc.battleSkill)&&!still){
   setCarePose(hc.battleSkill);
  }
  await typeBattleLine(sp.revive?(caster.name+': “'+MEND_WING_LINE+'”'):(caster.name+' uses '+sp.name+'!'));
  sfx.heal();if(!still)spawnFx(sp.enemyHitDebuff?'fx-sand':'fx-heal');
  if(eglSlide){
   await wait(240);
   hi.src=asset(idlePoseOf(shownTarget,ec));
   hr.className='b-sprite b-hero-rig b-hero'+heroCls(shownTarget.id);
   syncBattleHeroGear(shownTarget,idlePoseOf(shownTarget,ec));
  }else{
   hr.classList.remove('is-mend-shelter');
   if(!still&&sp.id==='branch_brace'){setCarePose((shownUnit.id==='ezylryb'&&ezRescue)?shownIdle:(hc.battleFlare||'battle-soren-flare.webp'));await wait(quick?80:190);setCarePose(shownIdle);}
   else if(!still&&sp.id==='cheer'){await wait(quick?80:190);setCarePose(shownIdle);}
  }
  if(sp.bandHitBuff){
   popDuelDamage('BAND +'+sp.bandHitBuff+'% HIT',{onHero:true,heal:true});
   await typeBattleLine('The Band fixes on Polaris! +'+sp.bandHitBuff+'% HIT for '+(sp.rounds||2)+' rounds!');
  }else if(sp.adjacentAllyDef){
   const n=(ev.affected||[]).length;
   popDuelDamage('+'+sp.adjacentAllyDef+' DEF ×'+n,{onHero:true,heal:true});
   await typeBattleLine(n?(n+' adjacent ally'+(n===1?' gains':'s gain')+' +'+sp.adjacentAllyDef+' DEF!'):(caster.name+' holds the line!'));
  }else if(sp.allyAttAura){
   const n=(ev.affected||[]).length;
   popDuelDamage('+'+sp.allyAttAura.att+' ATT ×'+n,{onHero:true,heal:true});
   await typeBattleLine(n?(n+' ally'+(n===1?' gains':'s gain')+' +'+sp.allyAttAura.att+' ATT for '+sp.allyAttAura.rounds+' rounds!'):(caster.name+' lifts a battle ballad!'));
  }else if(sp.untargetableUntilNextTurn){
   popDuelDamage('BURROWED',{onHero:true,heal:true});
   await typeBattleLine(caster.name+' digs in — untargetable until next turn!');
  }else if(sp.enemyHitDebuff){
   const n=(ev.affected||[]).length;
   popDuelDamage('-'+sp.enemyHitDebuff+'% HIT ×'+n,{onHero:false,crit:false});
   await typeBattleLine(n?('Grit blinds '+n+' foe'+(n===1?'':'s')+' (-'+sp.enemyHitDebuff+'% HIT)!'):'A curtain of desert grit sweeps the ground!');
  }else if(sp.areaHeal){
   const n=(ev.healed||[]).length;
   popDuelDamage('HEAL +'+sp.areaHeal.heal+' ×'+n,{onHero:true,heal:true});
   await typeBattleLine(n?(n+' owl'+(n===1?' recovers':'s recover')+' '+sp.areaHeal.heal+' HP!'):(caster.name+' warms the Band!'));
  }else if(sp.negateNextHit){
   popDuelDamage('MOON-WARD',{onHero:true,heal:true});
   await typeBattleLine(shownTarget.name+' is shielded by moonlight — the next hit will do nothing!');
  }else if(sp.fleckShieldRounds&&!sp.buffAgi&&!sp.buffDef){
   popDuelDamage('FLECK SHIELD '+sp.fleckShieldRounds+' RDS',{onHero:true,heal:true});
   await typeBattleLine(shownTarget.name+' is shielded from flecks for '+sp.fleckShieldRounds+' rounds!');
  }else if(sp.buffAgi||sp.buffDef){
   const bParts=[];
   if(ev.buffAgi)bParts.push('+'+ev.buffAgi+' AGI (battle)');
   if(ev.buffDef)bParts.push('+'+ev.buffDef+' DEF (battle)');
   if(ev.clearedFleck)bParts.push('FLECK CLEARED');
   if(ev.fleckShield)bParts.push('SHIELD '+ev.fleckShield+' RDS');
   if(!bParts.length)bParts.push('CAPPED (+4 MAX)');
   popDuelDamage(bParts.join(' '),{onHero:true,heal:true});
   await typeBattleLine(shownTarget.name+' steadies! '+bParts.join(' · ')+'!');
  }else{
   const healedAmt=ev.heal??(ev.hpAfter-ev.hpBefore);
   popDuelDamage((sp.revive?'ROUSED +':'+')+healedAmt+' HP',{onHero:true,heal:true});
   setDuelMeter('hero',shownTarget,ev.hpAfter,shownTarget.mp,sp.name);
   await typeBattleLine(sp.revive?(shownTarget.name+' rises with '+ev.hpAfter+'/'+shownTarget.maxHp+' HP!'):(shownTarget.name+' recovers '+healedAmt+' HP!'));
  }
  await wait(still?150:quick?200:540);
  if(ev.exp){await typeBattleLine(caster.name+' gains '+ev.exp.amount+' EXP.');await wait(still?130:quick?160:400);}
  if(ev.levelUp){
   sfx.levelUp();const lu=ev.levelUp,hAfter=unit(after,lu.id);
   setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
   $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
   $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
   $('b-levelup').hidden=false;await wait(still?220:quick?480:1100);$('b-levelup').hidden=true;
  }
  if($('shelf-enemy'))$('shelf-enemy').hidden=false;
  sc.hidden=true;return;
 }
 const casterIdle=idlePoseOf(caster,hc);
 const targetIdle=idlePoseOf(target,ec);
 const pres=resolveTechniquePresentation(caster,hc,sp,flightCapable);
 const setCasterPose=f=>{hi.src=asset(f);syncBattleHeroGear(caster,f);};
 $('b-enemy-win').hidden=false;
 if($('shelf-enemy'))$('shelf-enemy').hidden=false;
 ei.dataset.variant=String(target.variant||0);
 ei.style.opacity='1';hr.style.opacity='1';
 ei.src=asset(targetIdle);setCasterPose(casterIdle);
 hr.className='b-sprite b-hero-rig b-hero'+heroCls(caster.id);ei.className='b-sprite b-enemy';
 setDuelMeter('hero',caster,caster.hp,caster.mp,sp.name);
 setDuelMeter('enemy',target,ev.hpBefore??target.hp,0);
 setDuelForecastTable(prior,caster,target,sp.id);
 sc.dataset.atkVariant='tech-'+sp.id;
 sc.dataset.grounded=pres.airborne?'0':'1';
 combatChoreoHistory.push({
  unitId:caster.id,variantId:'tech-'+sp.id,cls:pres.peakClass||'tech-'+sp.id,
  flightCapable:pres.airborne,grounded:!pres.airborne,actionType:'magic',
  poses:[pres.windupPose,pres.peakPose,casterIdle],round:prior?.round||1,t:Date.now()
 });
 if(combatChoreoHistory.length>120)combatChoreoHistory.shift();
 sc.hidden=false;
 await typeBattleLine(caster.name+' uses '+sp.name+'!');
 const techPeakPose=pres.peakPose;
 if(!still&&!quick){
  spawnFx(pres.useTakeoffFx?'fx-takeoff':'fx-step');
  setCasterPose(pres.windupPose);
  if(pres.useWingClass)hr.classList.add('is-wing');
  hr.classList.add('is-windup');
  await wait(160);
  hr.classList.remove('is-windup');
  if(pres.useDash){
   setCasterPose(pres.dashPose);
   hr.classList.add('is-dash');
   await wait(140);
  }
 }
 if(pres.suppressDashAtPeak)hr.classList.remove('is-dash');
 setCasterPose(techPeakPose);
 if(pres.useWingClass)hr.classList.add('is-wing');
 if(pres.peakClass)hr.classList.add(pres.peakClass);
 if(sp.id==='echo'||sp.id==='cutting_echo')sfx.echo();else sfx.hit(sp.id==='boast'||sp.id==='coal_strike');
 setDuelMeter('hero',caster,caster.hp,ev.mpAfter,sp.name);
 const fxCls=sp.id==='sand'?'fx-sand':sp.id==='boast'||sp.id==='cinder_break'||sp.id==='coal_strike'?'fx-boast':sp.id==='gust'?'fx-gust':sp.id==='lore'||sp.id==='squall_ward'||sp.id==='lodestone_lance'?'fx-lore':sp.id==='dart'||sp.id==='twin_dart'?'fx-dart':'fx-echo';
 if(!still){
  spawnFx(fxCls);if(!quick&&(sp.id==='echo'||sp.id==='lore'||sp.id==='cutting_echo'||sp.id==='twin_dart')){await wait(200);spawnFx(fxCls);}
  spawnFx('fx-spell-flare'+(pres.airborne?'':' on-hero'));
  sc.classList.remove('is-hit-punch','is-crit-punch');
  void sc.offsetWidth;
  sc.classList.add('is-hit-punch');
  setTimeout(()=>{sc.classList.remove('is-hit-punch','is-crit-punch');},220);
  ei.classList.add(ev.crit?'is-hit-crit':'is-hit');
 }
 popDuelDamage(ev.damage>0?((ev.crit?'CRIT ':'')+'-'+ev.damage+(ev.burn?' BURN!':'')+(ev.stunned?' STUN!':ev.defDebuff?' -'+ev.defDebuff+' DEF!':'')):'STUNNED!',{onHero:false,crit:Boolean(ev.crit||ev.stunned||ev.defDebuff||ev.burn)});
 if(ev.damage>0)setDuelMeter('enemy',target,ev.hpAfter,0);
 if(!still){await wait(quick?150:400);ei.classList.remove('is-hit','is-hit-crit');}
 hr.classList.remove('is-dash');
 if(!still&&!quick){
  const recPose=pickAsset(hc.battleRecover,null);
  if(recPose){setCasterPose(recPose);await wait(115);}
 }
 setCasterPose(casterIdle);
 let outcome=target.name+' turns toward the echo — stunned!';
 if(sp.id==='sand')outcome=target.name+' takes '+ev.damage+' damage'+(ev.stunned?' — blinded by sand!':'!');
 else if(sp.id==='boast')outcome=target.name+' takes '+ev.damage+' damage'+(ev.stunned?' — rattled by the boast!':'!');
 else if(sp.id==='gust')outcome=target.name+' takes '+ev.damage+' damage from the gale!';
 else if(sp.id==='cinder_break')outcome=target.name+' takes '+ev.damage+' damage'+(ev.defDebuff?' and loses '+ev.defDebuff+' DEF for battle!':'!');
 else if(sp.id==='coal_strike')outcome=target.name+' takes '+ev.damage+' coal-fire damage'+(ev.defDebuff?' (-'+ev.defDebuff+' DEF)':'')+(ev.burn?' and catches fire!':'!');
 else if(sp.id==='cutting_echo')outcome=target.name+' takes '+ev.damage+' damage from the cutting echo'+(ev.stunned?' — stunned!':'!');
 else if(sp.id==='lodestone_lance')outcome=target.name+' takes '+ev.damage+' lodestone damage'+(ev.vsFleckActive?' (fleck surge ×2!)':'!');
 else if(sp.id==='twin_dart')outcome=target.name+' takes '+ev.damage+' damage from two rapid swoops'+(ev.crit?' (CRIT!)':'!');
 else if(sp.id==='lore')outcome=target.name+' takes '+ev.damage+' damage'+(ev.stunned?' — dazzled by Star Sight!':'!');
 else if(sp.id==='dart')outcome=(ev.crit?'Critical strike! ':'')+target.name+' suffers '+ev.damage+' rapid-strike damage!';
 else if(sp.id==='pinecone')outcome=target.name+' takes '+ev.damage+' damage from a pitched fir cone!';
 await typeBattleLine(outcome);
 await wait(still?150:quick?200:520);
 if(ev.hpAfter===0){
  if(ec?.battleCracked&&hasAsset(ec.battleCracked)){
   ei.src=asset(ec.battleCracked);ei.style.opacity='1';ei.dataset.cracked='true';
   await typeBattleLine(target.name+'’s iron mask splits down the middle!');
  }else{
   ei.style.opacity='.22';await typeBattleLine(target.name+' retreats!');
  }
  await wait(still?140:quick?180:440);
 }
 setCasterPose(casterIdle);hr.classList.remove('is-wing','is-gust-peak','is-echo-peak');
 if(ev.exp){await typeBattleLine(caster.name+' gains '+ev.exp.amount+' EXP.');await wait(still?130:quick?160:420);}
 if(ev.levelUp){
  sfx.levelUp();const lu=ev.levelUp,hAfter=unit(after,lu.id);
  setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
  $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
  $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
  $('b-levelup').hidden=false;await wait(still?220:quick?480:1100);$('b-levelup').hidden=true;
 }
 if($('b-partner-img'))$('b-partner-img').hidden=true;
 if($('b-dual-banner'))$('b-dual-banner').hidden=true;
 sc.hidden=true;
}

async function runDualTechCutin(ev,prior,after){
 const caster=unit(prior,ev.caster),partner=unit(prior,ev.partner);
 const dt=DUAL_TECHS[ev.dual]||TRIPLE_TECHS[ev.dual]||QUAD_TECHS[ev.dual]||DUAL_TECHS.echoing_gale;
 const isQuad=Boolean(ev.isQuad||dt.kind==='quad');
 const isTriple=Boolean(ev.isTriple||dt.kind==='triple');
 const targetId=ev.leadTarget||(typeof ev.target==='string'&&!ev.target.startsWith('line:')?ev.target:null);
 const target=targetId?unit(prior,targetId):null;
 const hc=castOf(caster.id),pc=partner?castOf(partner.id):hc,ec=target?castOf(target.id):hc;
 const still=reduced.matches,quick=battleSpeed==='quick'||battleSpeed==='turbo',turbo=battleSpeed==='turbo';
 const sc=$('battle-scene'),hr=$('b-hero-rig')||$('b-hero-img'),hi=$('b-hero-img'),ei=$('b-enemy-img'),pi=$('b-partner-img'),db=$('b-dual-banner'),gi=$('b-ghost-img'),dStill=$('b-dual-still'),dStillImg=$('b-dual-still-img');
 sc.classList.toggle('is-quick',quick);
 sc.classList.toggle('is-turbo',turbo);
 $('b-levelup').hidden=true;
 if($('b-dmg-pop'))$('b-dmg-pop').hidden=true;
 if(gi)gi.className='b-sprite b-ghost';
 const isSupportTriple=Boolean(isTriple&&dt.areaHeal);
 $('b-enemy-win').hidden=isSupportTriple;
 if($('shelf-enemy'))$('shelf-enemy').hidden=isSupportTriple;
 const setCasterPose=f=>{hi.src=asset(f);syncBattleHeroGear(caster,f);};
 if(!isSupportTriple&&target){
  ei.dataset.variant=String(target.variant||0);
  ei.style.opacity='1';
  ei.src=asset(pickAsset(ec.battle,ec.fallbackBattle||ec.token||'battle-guard-ready.webp'));
  ei.className='b-sprite b-enemy'+(target.id==='grizz'?' is-grizz':target.id==='masked_leader'?' is-masked_leader':target.id==='metal_beak'?' is-metal_beak':target.id==='crowboss'?' is-crowboss':target.id==='jatt'?' is-jatt':target.id==='jutt'?' is-jutt':'');
 }else{
  ei.style.opacity='0';
 }
 hr.style.opacity='1';
 setCasterPose(promoBattleReadyFor(caster.id,hc.battle));
 hr.className='b-sprite b-hero-rig b-hero'+heroCls(caster.id);
 if(pi&&partner){
  pi.src=asset(promoBattleReadyFor(partner.id,pc.battle));
  pi.className='b-sprite b-partner';
  pi.hidden=false;
  pi.style.opacity='1';
 }
 if(db){
  if(isQuad){
   db.textContent='✦ QUAD-TECH · '+dt.name+' · SOREN × GYLFIE × TWILIGHT × DIGGER ✦';
  }else if(isTriple){
   const trioLbl=(dt.trio||[caster.id,...(ev.partners||[])]).map(id=>(castOf(id)?.name||id).toUpperCase()).join(' × ');
   db.textContent='✦ TRIPLE-TECH · '+dt.name+' · '+trioLbl+' ✦';
  }else{
   const bondLbl=ev.bondBonusDmg>0?(' · BOND '+ev.bondRank):'';
   db.textContent='✦ DUAL-TECH · '+dt.name+' · '+caster.name.toUpperCase()+' × '+(partner?.name||'ALLY').toUpperCase()+bondLbl+' ✦';
  }
  db.hidden=false;
 }
 setDuelMeter('hero',caster,caster.hp,caster.mp,(isQuad?'QUAD: ':isTriple?'TRIPLE: ':'DUAL: ')+dt.name);
 if(!isSupportTriple&&target){
  setDuelMeter('enemy',target,ev.hpBefore??target.hp,0);
  setDuelForecastTable(prior,caster,target,dt.id);
 }
 sc.dataset.atkVariant=(isQuad?'quad-':isTriple?'triple-':'dual-')+dt.id;
 sc.hidden=false;
 sfx.levelUp();
 playOwlMotif(caster.id);
 await typeBattleLine(dt.callout||(caster.name+' & '+(partner?.name||'the Band')+' unleash '+dt.name+'!'));
 const DUAL_TECH_STILLS={
  echoing_gale:'06-echoing-gale.webp',
  great_grey_breaker:'cutin-great-grey-breaker.webp',
  earth_star_trap:'cutin-earth-star-trap.webp',
  sand_thunder_rally:'cutin-sand-thunder-rally.webp',
  pygmy_star_volley:'cutin-pygmy-star-volley.webp',
  hearth_and_star:'cutin-hearth-and-star.webp',
  ember_echelon:'cutin-ember-echelon.webp',
  band_of_four:'cutin-band-of-four.webp'
 };
 const dtStillKey=pickAsset(ev.cutin||DUAL_TECH_STILLS[dt.id],'06-echoing-gale.webp');
 if(dtStillKey&&hasAsset(dtStillKey)&&dStill&&dStillImg){
  dStillImg.src=asset(dtStillKey);
  dStill.dataset.cutinKey=dtStillKey;
  dStill.hidden=false;
  dStill.classList.add('is-active');
  const stillDur=still?120:turbo?80:quick?180:400;
  await wait(stillDur);
  dStill.classList.remove('is-active');
  dStill.hidden=true;
 }
 if(isSupportTriple){
  sfx.heal();
  if(!still)spawnFx('fx-heal');
  const n=(ev.healed||[]).length;
  popDuelDamage('HEAL +'+(dt.areaHeal?.heal||8)+' ×'+n+(ev.clearedFleckCount?' · CLEAR':''),{onHero:true,heal:true});
  await typeBattleLine(n?(n+' owl'+(n===1?' recovers':'s recover')+' '+(dt.areaHeal?.heal||8)+' HP and shake off flecks!'):'Hearth & Star warms the Band!');
  await wait(still?150:quick?210:520);
  setCasterPose(promoBattleReadyFor(caster.id,hc.battle));
  if(ev.exp){await typeBattleLine(caster.name+' gains '+ev.exp.amount+' EXP.');await wait(still?130:quick?160:420);}
  if(ev.levelUp){
   sfx.levelUp();const lu=ev.levelUp,hAfter=unit(after,lu.id);
   setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
   $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
   $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
   $('b-levelup').hidden=false;await wait(still?220:quick?480:1100);$('b-levelup').hidden=true;
  }
  if(pi){pi.hidden=true;pi.className='b-sprite b-partner';}
  if(dStill){dStill.hidden=true;dStill.classList.remove('is-active');}
  if(db)db.hidden=true;
  if($('shelf-enemy'))$('shelf-enemy').hidden=false;
  sc.hidden=true;
  return;
 }
 if(!still&&!quick){
  spawnFx('fx-takeoff');
  setCasterPose(hc.poses?.launch||hc.battle);
  if(pi){pi.src=asset(pc.poses?.launch||pc.battle);pi.classList.add('is-partner-windup');}
  hr.classList.add('is-windup');
  await wait(165);
  hr.classList.remove('is-windup');
  if(pi){
   pi.src=asset(pc.battleAttack||pc.battle);
   pi.classList.remove('is-partner-windup');
   pi.classList.add('is-partner-strike');
  }
  spawnFx('fx-spell-flare');
  sfx.echo();
  await wait(155);
  setCasterPose(hc.battleAttack||hc.battle);
  hr.classList.add('is-dash');
  await wait(120);
 }else{
  setCasterPose(hc.battleAttack||hc.battle);
  if(pi)pi.src=asset(pc.battleAttack||pc.battle);
 }
 sfx.hit(true);
 sfx.heavyImpact?.();
 setDuelMeter('hero',caster,caster.hp,ev.mpAfter,(isQuad?'QUAD: ':isTriple?'TRIPLE: ':'DUAL: ')+dt.name);
 if(!still){
  $('screen')?.classList?.add('is-screen-rumble');
  setTimeout(()=>{$('screen')?.classList?.remove('is-screen-rumble');},340);
  spawnFx('fx-sparks is-crit');
  spawnFx('fx-gust');
  spawnFx('fx-spell-flare');
  sc.classList.remove('is-hit-punch','is-crit-punch');
  void sc.offsetWidth;
  sc.classList.add('is-crit-punch');
  setTimeout(()=>{sc.classList.remove('is-hit-punch','is-crit-punch');},340);
  ei.classList.add('is-hit-crit');
 }
 const tags=[];
 if(ev.crit)tags.push('CRIT');
 tags.push('-'+ev.damage);
 if(ev.burn)tags.push('BURN!');
 if(ev.stunned)tags.push('STUN!');
 if(ev.defDebuff)tags.push('-'+ev.defDebuff+' DEF!');
 popDuelDamage(tags.join(' '),{onHero:false,crit:true});
 if(target)setDuelMeter('enemy',target,ev.hpAfter,0);
 if(!still){await wait(quick?170:440);ei.classList.remove('is-hit','is-hit-crit');}
 hr.classList.remove('is-dash');
 if(pi)pi.classList.remove('is-partner-strike');
 const fxSummary=isTriple&&Array.isArray(ev.lineHits)
  ?(dt.name+' scorches '+ev.lineHits.length+' foe'+(ev.lineHits.length===1?'':'s')+' along the line ('+ev.totalDamage+' total dmg, Burn)!')
  :[
   (target?.name||'Foe')+' takes '+ev.damage+(isQuad?' Band of Four damage':' Dual-Tech damage'),
   (isQuad&&ev.splash?.length)?('splash hits '+ev.splash.length+' adjacent foe'+(ev.splash.length===1?'':'s')):null,
   ev.stunned?'stunned':null,
   ev.defDebuff?('DEF -'+ev.defDebuff):null,
   ev.selfDefBuff?(isQuad?('Original Band +'+ev.selfDefBuff+' DEF'):(caster.name+' & '+partner.name+' +'+ev.selfDefBuff+' DEF')):null
  ].filter(Boolean).join(' · ')+'!';
 await typeBattleLine(fxSummary);
 await wait(still?150:quick?210:520);
 if(target&&ev.hpAfter===0){
  if(ec?.battleCracked&&hasAsset(ec.battleCracked)){
   ei.src=asset(ec.battleCracked);ei.style.opacity='1';ei.dataset.cracked='true';
   await typeBattleLine(target.name+'’s iron mask splits down the middle!');
  }else{
   ei.style.opacity='.22';await typeBattleLine(target.name+' retreats!');
  }
  await wait(still?140:quick?180:440);
 }
 setCasterPose(promoBattleReadyFor(caster.id,hc.battle));
 if(ev.exp){
  await typeBattleLine(caster.name+' gains '+ev.exp.amount+' EXP'+(ev.partnerExp?(' · '+partner.name+' gains '+ev.partnerExp.amount+' EXP!'):'.'));
  await wait(still?130:quick?160:420);
 }
 for(const lu of [ev.levelUp,ev.partnerLevelUp].filter(Boolean)){
  sfx.levelUp();const hAfter=unit(after,lu.id);
  setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
  $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
  $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
  $('b-levelup').hidden=false;await wait(still?220:quick?480:1100);$('b-levelup').hidden=true;
 }
 if(pi){pi.hidden=true;pi.className='b-sprite b-partner';}
 if(dStill){dStill.hidden=true;dStill.classList.remove('is-active');}
 if(db)db.hidden=true;
 sc.hidden=true;
}

async function runItemCutin(ev,prior,after){
 const userU=unit(prior,ev.user),tgtU=unit(prior,ev.target);
 const hc=castOf(tgtU.id),still=reduced.matches;
 const sc=$('battle-scene'),hr=$('b-hero-rig')||$('b-hero-img'),hi=$('b-hero-img'),ei=$('b-enemy-img');
 $('b-levelup').hidden=true;$('b-enemy-win').hidden=true;
 ei.style.opacity='0';hr.style.opacity='1';
 const tgtIdle=promoBattleReadyFor(tgtU.id,hc.battle);
 hi.src=asset(tgtIdle);syncBattleHeroGear(tgtU,tgtIdle);hr.className='b-sprite b-hero-rig b-hero'+heroCls(tgtU.id);
 setDuelMeter('hero',tgtU,ev.hpBefore,tgtU.mp);
 setDuelForecastTable(prior,userU,tgtU,ev.item);
 sc.hidden=false;
 await typeBattleLine(userU.name+' uses Healing Herb!');
 sfx.heal();if(!still)spawnFx('fx-heal');
 setDuelMeter('hero',tgtU,ev.hpAfter,tgtU.mp);
 await typeBattleLine(tgtU.name+' recovers '+(ev.hpAfter-ev.hpBefore)+' HP!');
 await wait(still?200:620);
 if(ev.exp){await typeBattleLine(userU.name+' gains '+ev.exp.amount+' EXP.');await wait(still?150:450);}
 if(ev.levelUp){
  sfx.levelUp();const lu=ev.levelUp,hAfter=unit(after,lu.id);
  setDuelMeter('hero',hAfter,hAfter.hp,hAfter.mp);
  $('b-lvl-sub').textContent=hAfter.name+' reached Level '+lu.lv+'!';
  $('b-lvl-gains').innerHTML=Object.entries(lu.gains).map(([k,v])=>'<span>'+k.toUpperCase()+' +'+v+'</span>').join('');
  $('b-levelup').hidden=false;await wait(still?260:1200);$('b-levelup').hidden=true;
 }
 sc.hidden=true;
}

const showMidScene=lines=>new Promise(res=>{const prev=mode;showScene(lines,()=>{mode=prev;updateMusic();res();});});

/* ---------- COMMIT TURN & REPLAY ALL ENGINE EVENTS (HERO + ENEMIES IN AGI ORDER) ---------- */
async function commitCommand(command,target=null,extra=null){
 if(locked||mode!=='battle')return;
 const h0=activeUnit(state);if(!h0)return;
 const destPos=extra?.dest||preview||{x:h0.x,y:h0.y};
 const action={x:destPos.x,y:destPos.y,command,target};
 if(command==='magic')action.spell=chosenActionId;
 if(command==='dual')action.dual=chosenActionId;
 if(command==='item')action.item=chosenActionId;
 if(command==='carry'&&Array.isArray(extra?.drop))action.drop=extra.drop;
 const prior=state,next=act(prior,action);
 if(next===prior)return;
 if((activeCustomBattleId==='hoolemereMistPatrol'||prior.customBattleId==='hoolemereMistPatrol')&&(h0.id==='digger'||h0.id==='twilight')&&(command==='attack'||command==='magic'||command==='dual'||command==='item')){
  const partner=prior.units.find(u=>u.id===(h0.id==='digger'?'twilight':'digger')&&alive(u)&&!u.captive);
  if(partner&&dist({x:destPos.x,y:destPos.y},partner)<=2&&!storyFlags.patrolSharedDiggerTwilight){
   storyFlags.patrolSharedDiggerTwilight=true;
   banner('BAND SYNERGY · DIGGER & TWILIGHT HELD THE LINE!',1600);
  }
 }
 const bondAwarded=recordBattleBondAdjacency(storyFlags,prior,battleBondRoundAwarded,h0.id,destPos);
 if(bondAwarded.length&&battleBondChipRound!==(prior.round||1)){
  battleBondChipRound=prior.round||1;
  showBattleBondChip('Bond +1 · '+bondAwarded[0].title);
 }

 if(currentLessonId){
  const seen=storyFlags.tacticsSeen||(storyFlags.tacticsSeen={});
  seen[currentLessonId]=true;
  if(!noSaveSession)save();
 }
 dismissBattleLesson(false);

 locked=true;battlePhase='busy';$('cross-menu').hidden=true;
 carryTargetId=null;carryDest=null;carrySafestDrop=null;
 try{
  // Keep a running snapshot as we replay interleaved events
  let sim=structuredClone(prior);
  state=next;save();
  renderBattleHUD();
  // Undo temporary visual preview so move event plays smoothly from prior.x/y (or skip if already at preview!)
  const hadPreviewMoved=Boolean(preview&&(preview.x!==h0.x||preview.y!==h0.y));
  preview=null;

  const enemyActions=[];
  let currentEnemyAction=null;

  for(const ev of next.events){
  if(ev.type==='move'){
   moves++;
   const u=unit(sim,ev.id);
   if(!hadPreviewMoved)await motion(ev.id,ev.path,{flight:canUnitFlyInBattle(u,sim),followCamera:true});
   u.x=ev.path.at(-1)[0];u.y=ev.path.at(-1)[1];
  }else if(ev.type==='spotted'){
   banner('SPOTTED IN THE MOONLIGHT!',1250);
   sfx.hit(false);
   await wait(reduced.matches?60:400);
  }else if(ev.type==='escape'){
   sfx.escape();nodes[ev.id]?.classList.add('exiting');
   unit(sim,ev.id).escaped=true;
   const remainingHero=sim.units.find(u=>u.side==='hero'&&!u.escaped&&alive(u));
   if(activeChapter().id===1&&remainingHero){
    if(ev.id==='soren'){
     banner('SOREN IS CLEAR · BRING GYLFIE TO THE EXIT',1200);
     await showMidScene([{speaker:'soren',line:'Gylfie! I’ve got a perch for you.'}]);
    }else if(ev.id==='gylfie'){
     banner('GYLFIE IS CLEAR · BRING SOREN TO THE EXIT',1200);
     await showMidScene([{speaker:'gylfie',line:'Your wide turn fits, Soren. I checked.'}]);
    }
   }else{
    banner(castOf(ev.id).name.toUpperCase()+' ESCAPED!',1000);
    await wait(reduced.matches?60:550);
   }
  }else if(ev.type==='battle'){
   const attU=unit(sim,ev.attacker),defU=unit(sim,ev.defender);
   if(currentEnemyAction&&currentEnemyAction.id===ev.attacker){
    currentEnemyAction.attacked=true;currentEnemyAction.held=false;
    currentEnemyAction.targetName=defU?defU.name:'Band';
    let dmg=0;
    for(const ex of ev.exchanges){
     if(ex.actor===ev.attacker&&ex.damage>0)dmg+=ex.damage;
    }
    currentEnemyAction.damageDealt=dmg;
   }
   if(attU&&defU)panCamera((attU.x+defU.x)/2,(attU.y+defU.y)/2);
   // Apply exchange changes onto a post-snapshot for accurate EXP/Level display
   const afterSnap=structuredClone(sim);
   for(const ex of ev.exchanges){
    const tu=unit(afterSnap,ex.target);
    tu.hp=ex.hpAfter;
    if(tu.side==='hero'&&tu.hp<=0&&effectiveDefeatMode(afterSnap)!=='classic'){
     tu.grounded=true;tu.groundedRound=afterSnap.round;
    }
   }
   if(ev.exp){const hu=unit(afterSnap,ev.exp.id);hu.exp=(unit(state,ev.exp.id)?.exp)??hu.exp;}
   if(ev.levelUp){const hu=unit(afterSnap,ev.levelUp.id);Object.assign(hu,unit(state,ev.levelUp.id));}
   await runBattleCutin(ev,sim,afterSnap);
   sim=afterSnap;
   syncSnapshotActors(sim);
   if(ev.exchanges?.some(ex=>ex.ironMask))triggerSiegeBark('maskAbsorbs');
  }else if(ev.type==='dualTech'){
   const cU=unit(sim,ev.caster);
   const leadTgtId=ev.leadTarget||(typeof ev.target==='string'&&!ev.target.startsWith('line:')?ev.target:null);
   const tU=leadTgtId?unit(sim,leadTgtId):null;
   if(cU&&tU)panCamera((cU.x+tU.x)/2,(cU.y+tU.y)/2);
   else if(cU)panCamera(cU.x,cU.y);
   const afterSnap=structuredClone(sim);
   unit(afterSnap,ev.caster).mp=ev.mpAfter;
   if((ev.isQuad||ev.isTriple)&&Array.isArray(ev.partners)){
    for(const pid of ev.partners){
     const pu=unit(afterSnap,pid);
     if(pu)pu.mp=unit(state,pid)?.mp??pu.mp;
    }
   }else if(ev.partner&&unit(afterSnap,ev.partner)){
    unit(afterSnap,ev.partner).mp=ev.partnerMpAfter;
   }
   if(Array.isArray(ev.healed)){
    for(const he of ev.healed){
     const hu=unit(afterSnap,he.id);
     if(hu){hu.hp=he.hpAfter;if(he.clearedFleck)hu.flecked=false;}
    }
   }
   if(Array.isArray(ev.lineHits)){
    for(const lh of ev.lineHits){
     const lu=unit(afterSnap,lh.id);
     if(lu){lu.hp=lh.hpAfter;if(lh.burn&&unit(state,lh.id)?.burn)lu.burn={...unit(state,lh.id).burn};}
    }
   }else{
    const tu=tU?unit(afterSnap,leadTgtId):null;
    if(tu){
     tu.hp=ev.hpAfter;
     if(ev.stunned)tu.stunned=1;
     if(ev.defDebuff)tu.defDebuff=Math.max(tu.defDebuff||0,ev.defDebuff);
    }
   }
   if(Array.isArray(ev.splash)){
    for(const sf of ev.splash){
     const su=unit(afterSnap,sf.id);
     if(su)su.hp=sf.hpAfter;
    }
   }
   if(ev.selfDefBuff){
    unit(afterSnap,ev.caster).defBuff=unit(state,ev.caster)?.defBuff??unit(afterSnap,ev.caster).defBuff;
    const pList=(ev.isQuad||ev.isTriple)&&Array.isArray(ev.partners)?ev.partners:[ev.partner];
    for(const pid of pList){
     if(pid&&unit(afterSnap,pid))unit(afterSnap,pid).defBuff=unit(state,pid)?.defBuff??unit(afterSnap,pid).defBuff;
    }
   }
   if(ev.levelUp)Object.assign(unit(afterSnap,ev.caster),unit(state,ev.caster));
   if(ev.partnerLevelUp&&ev.partner)Object.assign(unit(afterSnap,ev.partner),unit(state,ev.partner));
   await runDualTechCutin(ev,sim,afterSnap);
   sim=afterSnap;
   syncSnapshotActors(sim);
   if(ev.ironMask||ev.splash?.some(sf=>sf.ironMask))triggerSiegeBark('maskAbsorbs');
  }else if(ev.type==='magic'){
   const cU=unit(sim,ev.caster),tU=typeof ev.target==='string'&&ev.target.startsWith('tile:')?null:unit(sim,ev.target);
   if(cU&&tU)panCamera((cU.x+tU.x)/2,(cU.y+tU.y)/2);
   else if(cU)panCamera(cU.x,cU.y);
   const afterSnap=structuredClone(sim);
   unit(afterSnap,ev.caster).mp=ev.mpAfter;
   const tu=tU?unit(afterSnap,ev.target):null;
   if(tu&&(ev.damage>0||ev.heal>0))tu.hp=ev.hpAfter;
   if(tu&&ev.revived){
    tu.grounded=Boolean(tu.flightless);tu.groundedRound=null;tu.skipTurns=1;
    pushDialogueLog(cU?.name||castOf(ev.caster).name,MEND_WING_LINE);
   }
   if(tu&&ev.stunned)tu.stunned=1;
   if(tu&&ev.clearedFleck){tu.flecked=false;tu.fleckShield=ev.fleckShield||2;}
   if(tu&&ev.defAfter!=null)tu.defBuff=unit(state,ev.target)?.defBuff??tu.defBuff;
   if(tu&&ev.agiAfter!=null)tu.agiBuff=unit(state,ev.target)?.agiBuff??tu.agiBuff;
   if(Array.isArray(ev.healed)){
    for(const he of ev.healed){const hu=unit(afterSnap,he.id);if(hu)hu.hp=he.hpAfter;}
   }
   if(Array.isArray(ev.affected)){
    for(const ae of ev.affected){
     const au=unit(afterSnap,ae.id);
     if(au&&unit(state,ae.id))Object.assign(au,unit(state,ae.id));
    }
   }
   if(ev.untargetable){const cuA=unit(afterSnap,ev.caster);if(cuA)cuA.untargetable=true;}
   if(tu&&ev.negateNextHit)tu.negateNextHit=ev.negateNextHit;
   if(tu&&ev.burn)tu.burn={...ev.burn};
   if(ev.levelUp)Object.assign(unit(afterSnap,ev.caster),unit(state,ev.caster));
   await runMagicCutin(ev,sim,afterSnap);
   sim=afterSnap;
   syncSnapshotActors(sim);
   if(ev.ironMask)triggerSiegeBark('maskAbsorbs');
  }else if(ev.type==='burn'||ev.type==='burnTick'){
   const bu=unit(sim,ev.id);
   if(bu){
    bu.hp=ev.hpAfter;
    panCamera(bu.x,bu.y);
    syncSnapshotActors(sim);
    sfx.hit(false);
    banner((bu.name||ev.id).toUpperCase()+' BURNS FOR '+ev.damage+' DMG!',950);
    await wait(reduced.matches?60:battleSpeed==='turbo'?120:320);
   }
  }else if(ev.type==='relight'){
   const obj=(sim.objectives||[]).find(o=>o.id===ev.target);
   if(obj){obj.hp=ev.hpAfter;obj.lit=true;panCamera(obj.x,obj.y);}
   const bu=unit(sim,ev.by);
   if(ev.levelUp&&bu)Object.assign(bu,unit(state,ev.by));
   else if(ev.exp&&bu)bu.exp=unit(state,ev.by)?.exp??bu.exp;
   sfx.heal();
   syncArcBattleEntities(sim);renderBattleHUD();
   if(!triggerSiegeBark('lanternRelit')){
    banner((ev.byName||'SOREN').toUpperCase()+' RELIT THE '+(ev.targetName||'LANTERN').toUpperCase()+'!',1500);
   }
   await wait(reduced.matches?60:battleSpeed==='turbo'?150:480);
  }else if(ev.type==='objectiveHit'){
   const obj=(sim.objectives||[]).find(o=>o.id===ev.target);
   if(obj){obj.hp=ev.hpAfter;if(ev.guttered)obj.lit=false;panCamera(obj.x,obj.y);}
   if(currentEnemyAction&&currentEnemyAction.id===ev.attacker){
    currentEnemyAction.attacked=true;currentEnemyAction.held=false;
    currentEnemyAction.targetName=ev.targetName||'lantern';
    currentEnemyAction.damageDealt=ev.damage||0;
   }
   sfx.hit(Boolean(ev.guttered));
   syncArcBattleEntities(sim);renderBattleHUD();
   if(ev.guttered){
    if(!triggerSiegeBark('lanternLost'))banner((ev.targetName||'LANTERN').toUpperCase()+' GUTTERED OUT!',1550);
   }else{
    banner((ev.attackerName||'PURE ONE').toUpperCase()+' STRUCK '+(ev.targetName||'LANTERN').toUpperCase()+' (-'+ev.damage+' HP)!',1250);
   }
   await wait(reduced.matches?50:battleSpeed==='turbo'?120:420);
  }else if(ev.type==='ledgePhase'){
   const bu=unit(sim,ev.id);
   if(bu)bu.ledgePhaseActive=true;
   if(bu)panCamera(bu.x,bu.y);
   sfx.heavyImpact?.();
   if(!triggerSiegeBark('metalBeakTakesLedge')){
    banner((ev.name||'METAL BEAK').toUpperCase()+' TAKES THE HIGH LEDGES!',1700);
   }
   await wait(reduced.matches?60:battleSpeed==='turbo'?150:520);
  }else if(ev.type==='roused'){
   const rU=unit(sim,ev.by),gU=unit(sim,ev.target);
   if(gU){gU.hp=ev.hpAfter;gU.grounded=Boolean(gU.flightless);gU.groundedRound=null;gU.skipTurns=1;}
   if(rU){
    if(ev.levelUp)Object.assign(rU,unit(state,ev.by));
    else if(ev.exp)rU.exp=unit(state,ev.by)?.exp??rU.exp;
   }
   const rName=ev.byName||rU?.name||castOf(ev.by).name;
   const rLine=ROUSE_LINES[ev.by]||'Up you come. Stay with us.';
   pushDialogueLog(rName,rLine);
   sfx.heal();
   if(gU)panCamera(gU.x,gU.y);
   syncSnapshotActors(sim);
   banner(rName.toUpperCase()+': “'+rLine+'”',1700);
   await wait(reduced.matches?60:battleSpeed==='turbo'?160:battleSpeed==='quick'?320:680);
  }else if(ev.type==='carried'){
   const cU=unit(sim,ev.by),gU=unit(sim,ev.target);
   if(cU&&Array.isArray(ev.carrierTo)){cU.x=ev.carrierTo[0];cU.y=ev.carrierTo[1];}
   if(gU&&Array.isArray(ev.to)){gU.x=ev.to[0];gU.y=ev.to[1];}
   if(cU){
    if(ev.levelUp)Object.assign(cU,unit(state,ev.by));
    else if(ev.exp)cU.exp=unit(state,ev.by)?.exp??cU.exp;
   }
   const cName=ev.byName||cU?.name||castOf(ev.by).name;
   pushDialogueLog(cName,CARRY_LINE);
   sfx.escape();
   if(gU)panCamera(gU.x,gU.y);
   syncSnapshotActors(sim);
   banner(cName.toUpperCase()+': “'+CARRY_LINE+'”',1650);
   await wait(reduced.matches?60:battleSpeed==='turbo'?150:battleSpeed==='quick'?300:640);
  }else if(ev.type==='grounded'){
   const gU=unit(sim,ev.id);
   if(gU){gU.hp=0;gU.grounded=true;gU.groundedRound=ev.round??sim.round;}
   const gName=ev.name||gU?.name||castOf(ev.id).name;
   const gLine=gName+' is grounded!';
   pushDialogueLog('Battle',gLine);
   syncSnapshotActors(sim);
   banner(gLine,1450);
   await wait(reduced.matches?40:battleSpeed==='turbo'?120:420);
  }else if(ev.type==='carriedOff'){
   const gU=unit(sim,ev.id);
   if(gU){gU.carriedOff=true;gU.grounded=Boolean(gU.flightless);}
   exitActorNode(ev.id);
   const gName=ev.name||gU?.name||castOf(ev.id).name;
   const pron=heroPronoun(ev.id)==='she'?'She':'He';
   const coLine='The Band carries '+gName+' back to safety. '+pron+' will rest at the next camp.';
   pushDialogueLog('Band',coLine);
   banner(coLine,1800);
   await wait(reduced.matches?60:battleSpeed==='turbo'?160:battleSpeed==='quick'?340:680);
  }else if(ev.type==='flecked'){
   const fu=unit(sim,ev.id);if(fu)fu.flecked=true;
   banner((ev.name||castOf(ev.id).name).toUpperCase()+' ENTERED MAGNETIC FLECK FIELD (-20% HIT / -2 DEF)!',1350);
   sfx.tick();
   await wait(reduced.matches?40:320);
  }else if(ev.type==='fleckDisabled'){
   const src=(sim.fleckSources||[]).find(f=>f.id===ev.sourceId);if(src)src.active=false;
   const bu=unit(sim,ev.by);if(ev.levelUp&&bu)Object.assign(bu,unit(state,ev.by));else if(ev.exp&&bu)bu.exp=unit(state,ev.by)?.exp??bu.exp;
   sfx.confirm();
   syncArcBattleEntities(sim);renderBattleHUD();
   banner((ev.name||'FLECK BRAZIER').toUpperCase()+' DISABLED! ('+ev.remaining+' LEFT)',1400);
   await wait(reduced.matches?60:450);
  }else if(ev.type==='fleckDisrupted'){
   const src=(sim.fleckSources||[]).find(f=>f.id===ev.sourceId);if(src)src.active=false;
   const cu=unit(sim,ev.caster);if(cu)cu.mp=ev.mpAfter;
   if(ev.levelUp&&cu)Object.assign(cu,unit(state,ev.caster));else if(ev.exp&&cu)cu.exp=unit(state,ev.caster)?.exp??cu.exp;
   sfx.echo();
   syncArcBattleEntities(sim);renderBattleHUD();
   banner((cu?.name||'OTULISSA').toUpperCase()+' QUENCHED '+(ev.name||'BRAZIER').toUpperCase()+' WITH READ FLECKS! ('+ev.remaining+' LEFT)',1450);
   await wait(reduced.matches?60:520);
  }else if(ev.type==='rescued'){
   const au=unit(sim,ev.id);if(au)au.captive=false;
   const bu=unit(sim,ev.by);if(ev.levelUp&&bu)Object.assign(bu,unit(state,ev.by));else if(ev.exp&&bu)bu.exp=unit(state,ev.by)?.exp??bu.exp;
   sfx.levelUp();
   syncArcBattleEntities(sim);renderBattleHUD();
   banner((ev.name||'EZYLRYB').toUpperCase()+' FREED! EXTRACT EVERY OWL TO EAST E!',1500);
   await wait(reduced.matches?60:380);
   if(!storyFlags.act2EzylrybFreedMidBattle){
    await showMidScene(buildAct2Lines('ezylrybFreedMidBattle'));
   }
  }else if(ev.type==='windPush'){
   const wu=unit(sim,ev.id);
   if(wu){wu.x=ev.to[0];wu.y=ev.to[1];}
   const wName=ev.name||wu?.name||castOf(ev.id).name;
   const wDir=ev.dir||(ev.to[0]>ev.from[0]?'east':'west');
   const wLine=`The crosswind carries ${wName} ${wDir}.`;
   pushDialogueLog('Wind',wLine);
   banner(wLine.toUpperCase(),1200);
   const instantWind=reduced.matches||battleSpeed==='turbo';
   panCamera(ev.to[0],ev.to[1]);
   actor(ev.id,ev.to[0],ev.to[1],{dir:wDir==='east'?1:-1,moveMs:instantWind?0:250});
   await wait(instantWind?15:260);
   syncSnapshotActors(sim);
  }else if(ev.type==='item'){
   const afterSnap=structuredClone(sim);
   unit(afterSnap,ev.target).hp=ev.hpAfter;
   if(ev.levelUp)Object.assign(unit(afterSnap,ev.user),unit(state,ev.user));
   await runItemCutin(ev,sim,afterSnap);
   sim=afterSnap;
  }else if(ev.type==='reinforce'){
   const ru=structuredClone(unit(state,ev.id));
   sim.units.push(ru);
   const [sx,sy]=ev.spawnFrom||[ev.x,Math.max(0,ev.y-1)];
   const rFly=canUnitFlyInBattle(ru,sim);
   actor(ev.id,sx,sy,{flight:rFly});panCamera(ev.x,ev.y);
   await motion(ev.id,[[ev.x,ev.y]],{flight:rFly,followCamera:true});
   sfx.levelUp();
   banner(castOf(ev.id).name.toUpperCase()+' JOINS THE BAND!',1350);
   await wait(reduced.matches?40:420);
   if(ev.lines?.length)await showMidScene(ev.lines);else if(ev.line)await showMidScene([{speaker:ev.id,emote:{id:ev.id,kind:'jump'},line:ev.line}]);
  }else if(ev.type==='enemyReinforce'){
   const ru=structuredClone(unit(state,ev.id));
   if(ru){
    sim.units.push(ru);
    const [sx,sy]=ev.spawnFrom||[ev.x,ev.y];
    const rFly=canUnitFlyInBattle(ru,sim);
    actor(ev.id,sx,sy,{flight:rFly,variant:ru.variant||0});panCamera(ev.x,ev.y);
    if(sx!==ev.x||sy!==ev.y)await motion(ev.id,[[ev.x,ev.y]],{flight:rFly,variant:ru.variant||0,followCamera:true});
    syncSnapshotActors(sim);
    banner('REINFORCEMENTS: '+(ev.name||ru.name).toUpperCase()+'!',1250);
    await wait(reduced.matches?40:battleSpeed==='turbo'?90:320);
   }
  }else if(ev.type==='turn'){
   const u=unit(sim,ev.id);
   if(u&&u.side==='enemy'){
    const liveHeroes=sim.units.filter(hu=>hu.side==='hero'&&alive(hu)&&!hu.escaped);
    const startDist=liveHeroes.length?Math.min(...liveHeroes.map(hu=>dist(u,hu))):99;
    currentEnemyAction={
     id:u.id,name:u.name,moved:false,moveRelation:'patrolled',startDist,attacked:false,
     damageDealt:0,targetName:'',stunned:false,
     echoStunned:Boolean(u.echoStunned||storyFlags.echoTargets?.[u.id]),
     held:true
    };
    enemyActions.push(currentEnemyAction);
    setCursor(u.x,u.y,true);panCamera(u.x,u.y);
    fillUnitBox('unit',u);$('win-target').hidden=true;
    banner('ENEMY TURN · '+u.name.toUpperCase(),reduced.matches?300:750);
    await wait(reduced.matches?25:180);
   }
  }else if(ev.type==='enemyMove'){
   const u=unit(sim,ev.id);
   await motion(ev.id,ev.path,{flight:canUnitFlyInBattle(u,sim),variant:u.variant||0,followCamera:true});
   u.x=ev.path.at(-1)[0];u.y=ev.path.at(-1)[1];
   if(currentEnemyAction&&currentEnemyAction.id===ev.id){
    currentEnemyAction.moved=true;currentEnemyAction.held=false;
    const liveHeroes=sim.units.filter(hu=>hu.side==='hero'&&alive(hu)&&!hu.escaped);
    const endDist=liveHeroes.length?Math.min(...liveHeroes.map(hu=>dist(u,hu))):currentEnemyAction.startDist;
    currentEnemyAction.moveRelation=endDist<currentEnemyAction.startDist?'closer':endDist>currentEnemyAction.startDist?'away':'patrolled';
   }
   setCursor(u.x,u.y,true);
  }else if(ev.type==='enemyHeal'){
   const cU=unit(sim,ev.caster),tU=unit(sim,ev.target);
   if(cU)cU.mp=ev.mpAfter;
   if(tU)tU.hp=ev.hpAfter;
   if(currentEnemyAction&&currentEnemyAction.id===ev.caster){
    currentEnemyAction.healed=true;currentEnemyAction.held=false;
    currentEnemyAction.healTargetName=ev.targetName||tU?.name||castOf(ev.target).name;
    currentEnemyAction.healAmount=ev.heal||0;
   }
   if(cU&&tU)panCamera((cU.x+tU.x)/2,(cU.y+tU.y)/2);
   const castPose=castOf(ev.caster).battleCast||castOf(ev.caster).poses?.cast;
   if(cU&&castPose&&hasAsset(castPose))actor(cU.id,cU.x,cU.y,{pose:castPose,variant:cU.variant||0});
   sfx.heal();
   banner((ev.casterName||castOf(ev.caster).name).toUpperCase()+' MENDED '+(ev.targetName||castOf(ev.target).name).toUpperCase()+' (+'+(ev.heal||0)+' HP)!',1150);
   syncSnapshotActors(sim);
   if(cU)fillUnitBox('unit',cU);
   await wait(reduced.matches?40:battleSpeed==='turbo'?90:battleSpeed==='quick'?220:520);
   if(cU)actor(cU.id,cU.x,cU.y,{variant:cU.variant||0});
  }else if(ev.type==='stunned'){
   if(currentEnemyAction&&currentEnemyAction.id===ev.id){
    currentEnemyAction.stunned=true;currentEnemyAction.held=false;
   }
   const u=unit(sim,ev.id);
   if(u){setCursor(u.x,u.y,true);panCamera(u.x,u.y);}
   banner(ev.roused?((ev.name||castOf(ev.id).name).toUpperCase()+' CATCHES THEIR BREATH (SKIPS TURN)'):(castOf(ev.id).name.toUpperCase()+' STUNNED!'),900);
   await wait(reduced.matches?30:450);
  }else if(ev.type==='defeated'){
   const dc=castOf(ev.id);
   if(ev.id==='metal_beak'&&dc?.battleCracked&&hasAsset(dc.battleCracked)){
    const mb=unit(sim,'metal_beak');
    if(mb)actor('metal_beak',mb.x,mb.y,{pose:dc.battleCracked,dir:-1});
   }else{
    nodes[ev.id]?.classList.add('exiting');
   }
  }else if(ev.type==='fallen'){
   if(effectiveDefeatMode(state)==='classic')nodes[ev.id]?.classList.add('exiting');
  }else if(ev.type==='yielded'){
   nodes[ev.id]?.classList.add('exiting');
   banner((ev.name||castOf(ev.id).name).toUpperCase()+' YIELDS AND SCRAMBLES BACK!',1100);
   await wait(reduced.matches?30:420);
  }else if(ev.type==='round'){
   sim.round=ev.round;
   syncSnapshotActors(sim);
   banner('ROUND '+ev.round,950);
   await wait(reduced.matches?40:380);
  }
  }
  if(isSiegeBattleState(state)&&state.status==='playing'){
   const movedH=unit(state,h0.id);
   if(movedH&&alive(movedH)){
    if(state.map[movedH.y]?.[movedH.x]==='U')triggerSiegeBark('thermalRide');
    const mb=unit(state,'metal_beak');
    if(mb&&alive(mb)&&dist(movedH,mb)===1){
     if(movedH.id==='soren')triggerSiegeBark('sorenAdjacentToBoss');
     else if(movedH.id==='eglantine')triggerSiegeBark('eglantineAdjacentToBoss');
    }
   }
  }

 const rawRecaps=enemyActions.map(ea=>{
  if(ea.stunned){
   return ea.echoStunned?(ea.name+' lost its turn to Echo'):(ea.name+' is stunned and cannot act');
  }
  if(ea.healed){
   return ea.name+' mended '+ea.healTargetName+' for '+ea.healAmount+' HP';
  }
  if(ea.attacked){
   return ea.damageDealt>0?(ea.name+' struck '+ea.targetName+' for '+ea.damageDealt+' HP'):(ea.name+' attacked '+ea.targetName+' but missed');
  }
  if(ea.moved){
   if(ea.moveRelation==='closer')return ea.name+' moved closer but didn’t strike';
   if(ea.moveRelation==='away')return ea.name+' patrolled farther away';
   return ea.name+' shifted along its patrol without striking';
  }
  return ea.name+' held its position';
 });
  const recapCounts=new Map();
  for(const line of rawRecaps)recapCounts.set(line,(recapCounts.get(line)||0)+1);
  lastEnemyTurnRecaps=[...recapCounts.entries()].map(([line,n])=>n>1?(n+'× '+line):line);
 }finally{
  locked=false;
 }
 if(state.status==='won'){
  const freshCanyonEscape=activeChapter().id===1&&next.events.some(ev=>ev.type==='won'&&ev.reason==='escaped');
  triggerVictorySequence({freshCanyonEscape});return;
 }
 if(state.status==='lost'){
  const ldInfo=leaderDownInfo(state);
  if(ldInfo&&ldInfo.leaderId==='soren')triggerSiegeBark('sorenDown');
  const proceedLoss=async()=>{
   if(activeCustomBattleId==='tytoScuffle'||state?.customBattleId==='tytoScuffle'){
    await finishTytoScuffle(false);return;
   }
   if(customBattleReturn){
    const cb=customBattleReturn;customBattleReturn=null;
    await cb(false);return;
   }
   if(activeCustomBattleId&&ARC_BATTLES?.[activeCustomBattleId]){
    await finishArcBattle(activeCustomBattleId,false);return;
   }
   showEnd(false);
  };
  if(ldInfo&&$('leader-down-banner')){
   showLeaderDownBanner(ldInfo,proceedLoss);
   return;
  }
  await proceedLoss();return;
 }
 beginHeroPhase();
}

function showLeaderDownBanner(ldInfo,onContinue){
 const el=$('leader-down-banner');
 if(!el){void onContinue();return;}
 if($('leader-down-title'))$('leader-down-title').textContent=ldInfo.title;
 if($('leader-down-sub'))$('leader-down-sub').textContent=ldInfo.sub;
 el.hidden=false;
 const retryBtn=$('leader-down-retry');
 const contBtn=$('leader-down-continue');
 if(retryBtn){
  retryBtn.onclick=()=>{
   el.hidden=true;
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   if(activeCustomBattleId==='s2DemoBattle'||state?.customBattleId==='s2DemoBattle'){startS2DemoBattle();return;}
   const arcId=(activeCustomBattleId&&ARC_BATTLES?.[activeCustomBattleId])?activeCustomBattleId:(state?.customBattleId&&ARC_BATTLES?.[state.customBattleId])?state.customBattleId:null;
   if(arcId){startArcBattle(arcId,null);return;}
   startBattle(null,chapterIndex,false,{skipScriptedOpening:true});
  };
  retryBtn.focus({preventScroll:true});
 }
 if(contBtn){
  contBtn.onclick=()=>{
   el.hidden=true;
   void onContinue();
  };
 }
}

function syncSnapshotActors(snap){
 for(const u of snap.units){
  if(!alive(u)&&!isGrounded(u))exitActorNode(u.id);
  else actor(u.id,u.x,u.y,{active:u.id===snap.active&&alive(u),variant:u.variant||0});
 }
 syncArcBattleEntities(snap);
}

function showEnd(won){
 if($('leader-down-banner'))$('leader-down-banner').hidden=true;
 if(activeCustomBattleId==='tytoScuffle'||state?.customBattleId==='tytoScuffle'){
  void finishTytoScuffle(Boolean(won));return;
 }
 const arcId=(activeCustomBattleId&&ARC_BATTLES?.[activeCustomBattleId])?activeCustomBattleId:(state?.customBattleId&&ARC_BATTLES?.[state.customBattleId])?state.customBattleId:null;
 if(arcId){
  showArcEnd(arcId,Boolean(won));return;
 }
 const ch=activeChapter(),hasNext=Boolean(won)&&chapterIndex+1<chapters.length,isCh4Win=Boolean(won)&&chapterIndex===3,isCh5Win=Boolean(won)&&chapterIndex===4;
 if(isCh5Win){
  storyFlags.ch5Cleared=true;
  storyFlags.ownedAccessories=storyFlags.ownedAccessories||[];
  if(!storyFlags.ownedAccessories.includes('kielian_ice_talons'))storyFlags.ownedAccessories.push('kielian_ice_talons');
  unlockFolio('kielian_ice_talons',{quiet:true});
  addChronicle('Northern Expansion: Defeated Commander Frost-Beak at the Bitter Shelf and secured the Kielian Ice Talons.');
 }
 if(won){
  awardBattleVictoryDrops('chapter_'+ch.id,state,{isStoryBattle:true});
 }
 const ldInfo=!won?leaderDownInfo(state):null;
 mode='result';save();setScreen('result');updateMusic();
 // Keep Chapter 1 canyon exit gentle so C6's quiet landing is never stomped by a loud CHAPTER 1 COMPLETE banner
 $('result-kicker').textContent=won?(ch.id===1?'BEYOND THE CANYON':ch.endWin.kicker):(ldInfo?'THE BAND HALTS':ch.endLose.kicker);
 $('result-title').textContent=won?ch.endWin.title:(ldInfo?ldInfo.title:ch.endLose.title);
 $('result-copy').textContent=won?ch.endWin.copy:(ldInfo?(ldInfo.sub+' '+ch.endLose.copy):ch.endLose.copy);
 $('result-roster').innerHTML=renderResultRoster(state.units,won);
 renderResultDrops(won?(state?._battleDrops||[]):[]);
 $('result-stats').textContent=formatCtResultStats(state,{won});
 $('result-main').textContent=hasNext?(chapterIndex===0?'NEXT: STAR-MIRROR OASIS CAMP':chapterIndex===1?'OASIS CAMP · TYTO HOMECOMING':chapterIndex===2?'NEXT: CH. 4 · PUFFINS’ COAST & FIRE':chapterIndex===3?'NEXT: CH. 5 · BITTER SEA & ICE TALONS':'NEXT: CHAPTER'):isCh5Win?'NEXT: ACT II · EXPANSION COMPLETE':isCh4Win?'NEXT: ACT II · SEARCH FOR EZYLRYB':won?'PLAY CHAPTER AGAIN':'TRY AGAIN';
 $('result-alt').textContent=(won&&chapterIndex===1)?'FLY ON: CH. 3 · GREAT TREE':(!won?'REST AT SAFE PERCH':'TITLE SCREEN');
 const replayBtn=$('result-replay-stand');
 if(replayBtn){
  replayBtn.hidden=Boolean(won||chapterIndex!==0||!ch.battle?.scriptedOpening);
  replayBtn.onclick=()=>{
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   startBattle(null,chapterIndex,false,{replayStand:true});
  };
 }
 $('result-main').onclick=()=>{
  if(hasNext){
   const carry=prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'),state);
   moves=0;retries=0;
   if(chapterIndex===0)startCamp(carry);
   else if(chapterIndex===1){carriedHeroes=carry;enterExploreZone(campBetweenChapters,{x:2,y:4,dir:1,zoneKey:'campBetweenChapters'});}
   else start(chapterIndex+1,carry,true);
  }else if(isCh5Win){
   const carry=prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'),state);
   moves=0;retries=0;
   startAct2Reunion(carry);
  }else if(isCh4Win){
   const carry=prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'),state);
   moves=0;retries=0;
   startAct2Reunion(carry);
  }else if(won){moves=0;retries=0;start(chapterIndex);}
  else{
   retries++;moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   if(activeCustomBattleId==='s2DemoBattle'||state?.customBattleId==='s2DemoBattle'){startS2DemoBattle();return;}
   startBattle(null,chapterIndex,false,{skipScriptedOpening:true});
  }
 };
 $('result-alt').onclick=()=>{
  if(won&&chapterIndex===1){
   const carry=prepareCarriedHeroes(state.units.filter(u=>u.side==='hero'),state);
   moves=0;retries=0;
   arriveAtGreatTree(carry);
  }else if(!won){
   moves=0;
   if(state?._encounterEntry)restoreEncounterEntry(state._encounterEntry);
   enterExploreZone(activeChapter(),{x:activeChapter().start[0],y:activeChapter().start[1],dir:1});
  }else{
   mode='title';setScreen('title');$('start').focus({preventScroll:true});
  }
 };
 $('result-main').focus({preventScroll:true});
}

/* ---------- INPUT WIRING (MOUSE / TOUCH / KEYBOARD) ---------- */
function readSelectedNewGameDefeatMode(){
 const checked=document.querySelector?.('input[name="new-game-defeat-mode"]:checked');
 return normalizeDefeatMode(checked?.value||'guardian');
}
function syncNewGameRuleHighlights(){
 for(const lbl of document.querySelectorAll?.('#new-game-rules .rule-opt')||[]){
  const inp=lbl.querySelector?.('input[type="radio"]');
  lbl.classList.toggle('is-selected',Boolean(inp?.checked));
 }
}
for(const inp of document.querySelectorAll?.('input[name="new-game-defeat-mode"]')||[]){
 inp.addEventListener('change',syncNewGameRuleHighlights);
}
$('start').addEventListener('click',()=>{
 if(mode==='intro')return;
 activeSaveSlotKey=saveKey;
 mode='intro';ensureAudio();
 const rulesEl=$('new-game-rules');
 const ngNote=$('new-game-ngplus-note');
 if(ngNote){ngNote.hidden=true;ngNote.textContent='';}
 if(rulesEl){
  rulesEl.hidden=false;
  const defInp=rulesEl.querySelector?.('input[value="guardian"]');
  if(defInp)defInp.checked=true;
  syncNewGameRuleHighlights();
 }
 const clips=tytoIntroClips();
 const introFallback=cutsceneSrc('intro-tyto.mp4');
 playTytoIntro({
  clips:clips.length?clips:(introFallback?[introFallback]:[]),
  dialog:$('tyto-intro'),video:$('tyto-intro-video'),
  play:$('tyto-intro-play'),skip:$('tyto-intro-skip'),titleEl:$('tyto-intro-title'),
  title:'Tyto Forest',skipLabel:'Skip introduction · Start game',playLabel:'Play introduction',
  ariaLabel:'Animated introduction to Tyto Forest and the family hollow',
  reduced:reduced.matches,autoSkipOnReduced:false,mute,silent:true,
  onDone:()=>{
   const chosenMode=readSelectedNewGameDefeatMode();
   if(rulesEl)rulesEl.hidden=true;
   moves=0;retries=0;startPrologue(chosenMode);
  }
 });
});
function launchNewGamePlus(chosenDefeatMode=null){
 const fin=latestFinishedSave();
 if(!fin)return false;
 activeSaveSlotKey=ngPlusSaveKey;
 const ng=buildNewGamePlusState(fin,{defaultFlags:defaultStoryFlags(),defeatMode:chosenDefeatMode});
 moves=0;retries=0;
 startPrologue(ng.storyFlags.defeatMode,{ngPlusState:ng});
 return true;
}
window.startNewGamePlus=launchNewGamePlus;
$('start-ngplus')?.addEventListener?.('click',()=>{
 if(mode==='intro')return;
 const fin=latestFinishedSave();
 if(!fin)return;
 mode='intro';ensureAudio();
 const prevMode=normalizeDefeatMode(fin.storyFlags?.defeatMode||'guardian');
 const rulesEl=$('new-game-rules');
 const ngNote=$('new-game-ngplus-note');
 if(ngNote){
  ngNote.hidden=false;
  ngNote.textContent='NEW GAME+ · Your finished chronicle stays safe in its own slot. Enemies gain ×1.2 HP & ATT.';
 }
 if(rulesEl){
  rulesEl.hidden=false;
  const prevInp=rulesEl.querySelector?.(`input[value="${prevMode}"]`)||rulesEl.querySelector?.('input[value="guardian"]');
  if(prevInp)prevInp.checked=true;
  syncNewGameRuleHighlights();
 }
 const clips=tytoIntroClips();
 const introFallback=cutsceneSrc('intro-tyto.mp4');
 playTytoIntro({
  clips:clips.length?clips:(introFallback?[introFallback]:[]),
  dialog:$('tyto-intro'),video:$('tyto-intro-video'),
  play:$('tyto-intro-play'),skip:$('tyto-intro-skip'),titleEl:$('tyto-intro-title'),
  title:'New Game+ · Tyto Forest',skipLabel:'Skip introduction · Start New Game+',playLabel:'Play introduction',
  ariaLabel:'Animated introduction to Tyto Forest for New Game+',
  reduced:reduced.matches,autoSkipOnReduced:false,mute,silent:true,
  onDone:()=>{
   const chosenMode=readSelectedNewGameDefeatMode();
   if(rulesEl)rulesEl.hidden=true;
   if(ngNote){ngNote.hidden=true;ngNote.textContent='';}
   launchNewGamePlus(chosenMode);
  }
 });
});
const resetTitleChapterState=()=>{activeSaveSlotKey=saveKey;storyFlags=defaultStoryFlags();bonusHerbs=0;bonusAtt=0;talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();};
$('start-ch1')?.addEventListener?.('click',()=>{moves=0;retries=0;resetTitleChapterState();start(0);});
$('start-ch2')?.addEventListener?.('click',()=>{moves=0;retries=0;resetTitleChapterState();start(1);});
$('start-ch3')?.addEventListener?.('click',()=>{moves=0;retries=0;resetTitleChapterState();start(2);});
$('start-ch4')?.addEventListener?.('click',()=>{moves=0;retries=0;resetTitleChapterState();start(3);});
$('title-watch-intro')?.addEventListener?.('click',()=>{
 if(mode==='intro')return;
 mode='intro';ensureAudio();
 if($('new-game-rules'))$('new-game-rules').hidden=true;
 const clips=tytoIntroClips();
 const introFallback=cutsceneSrc('intro-tyto.mp4');
 playTytoIntro({
  clips:clips.length?clips:(introFallback?[introFallback]:[]),
  dialog:$('tyto-intro'),video:$('tyto-intro-video'),
  play:$('tyto-intro-play'),skip:$('tyto-intro-skip'),titleEl:$('tyto-intro-title'),
  title:'Tyto Forest',skipLabel:'Close · Return to title',playLabel:'Play introduction',
  ariaLabel:'Animated introduction to Tyto Forest and the family hollow',
  reduced:reduced.matches,autoSkipOnReduced:false,mute,silent:true,
  onDone:()=>{
   mode='title';setScreen('title');$('title-watch-intro')?.focus?.({preventScroll:true});
  }
 });
});
$('btn-export-save')?.addEventListener?.('click',()=>{ensureAudio();sfx.confirm();exportGuardiansSave();});
$('btn-import-save')?.addEventListener?.('click',()=>{ensureAudio();sfx.confirm();requestImportSaveFile({fromCampfire:false});});
$('import-save-input')?.addEventListener?.('change',async e=>{
 const file=e?.target?.files?.[0];
 if(!file)return;
 try{
  const txt=typeof file.text==='function'?await file.text():await new Promise((res,rej)=>{
   const r=new FileReader();r.onload=()=>res(String(r.result||''));r.onerror=()=>rej(new Error('read'));r.readAsText(file);
  });
  const parsed=JSON.parse(txt);
  importGuardiansSavePayload(parsed,{confirmed:false,fromCampfire:importTriggeredFromCampfire});
 }catch{
  banner('INVALID SAVE FILE — COULD NOT PARSE JSON',2200);
 }
});
$('save-import-confirm')?.addEventListener?.('click',()=>{
 const dlg=$('save-import-dialog');
 if(dlg?.open)dlg.close();
 if(pendingImportSave){
  const p=pendingImportSave;
  importGuardiansSavePayload(p.raw,{confirmed:true,fromCampfire:p.fromCampfire});
 }
});
$('save-import-cancel')?.addEventListener?.('click',()=>{
 pendingImportSave=null;
 const dlg=$('save-import-dialog');
 if(dlg?.open)dlg.close();
});
function toggleAllThreats(){
 showAllThreats=!showAllThreats;
 sfx?.tick?.();
 renderBattleHUD?.();
}
$('btn-battle-speed')?.addEventListener?.('click',()=>{sfx.tick();cycleBattleSpeed();});
$('btn-battle-party')?.addEventListener?.('click',()=>{sfx.confirm();showPartyModal();});
$('btn-battle-threat')?.addEventListener?.('click',toggleAllThreats);
$('btn-battle-help')?.addEventListener?.('click',()=>{sfx.confirm();replayBattleHelp();});
$('tactics-tip-close')?.addEventListener?.('click',()=>{if(dismissBattleLesson(true,{fromUser:true}))sfx.cancel();});
$('tactics-tip-gotit')?.addEventListener?.('click',()=>{if(dismissBattleLesson(true,{fromUser:true}))sfx.confirm();});
$('tech-submenu-back')?.addEventListener?.('click',()=>{cancelPhase();});
$('folio-toast-now')?.addEventListener?.('click',()=>{const fid=folioToastId;hideFolioToast();if(fid)showFolio(fid);});
$('folio-toast-later')?.addEventListener?.('click',()=>{sfx.tick();hideFolioToast();});
$('star-sidestep-btn')?.addEventListener?.('click',()=>{if(completeStarSidestep(-1))advanceScene();});
$('take-wing-btn')?.addEventListener?.('click',()=>{const p=activeFlightPerch();if(p&&!locked)takeWingOverGap(p);});
$('campfire-talk-btn')?.addEventListener?.('click',()=>{
 const t=activeCampfireTalk();
 if(t&&!locked)void playCampfireBondTalk(t.pairKey,t.targetRank,{isReplay:false});
});
$('campfire-gather-btn')?.addEventListener?.('click',()=>{
 openCampfireGathering();
});
globalThis.openCampfireGathering=openCampfireGathering;
globalThis.BESTIARY_ENTRIES=BESTIARY_ENTRIES;
globalThis.playCampfireBondTalk=playCampfireBondTalk;
globalThis.getHearthAndWorldState=()=>({
 hearth:getHearthBuff(storyFlags),
 consequences:getActiveConsequences(storyFlags).map(c=>c.id),
 worldConsequences:{...(storyFlags.worldConsequences||{})},
 bondRanks:{...(storyFlags.bondRanks||{})},
 bondScenesSeen:{...(storyFlags.bondScenesSeen||{})}
});
globalThis.getStoryFlags=()=>storyFlags;
if($('text-speed-select')){
 $('text-speed-select').value=textSpeed;
 $('text-speed-select').addEventListener('change',()=>setTextSpeed($('text-speed-select').value));
}
if($('atb-mode-select')){
 $('atb-mode-select').value=storyFlags.atbMode==='active'?'active':'wait';
 $('atb-mode-select').addEventListener('change',()=>{
  storyFlags.atbMode=$('atb-mode-select').value==='active'?'active':'wait';
  if(ctBattle)ctBattle.atbMode=storyFlags.atbMode;
  if(typeof updateCtTopControls==='function')updateCtTopControls();
  save();
 });
}
if($('battle-speed-select')){
 $('battle-speed-select').value=battleSpeed;
 $('battle-speed-select').addEventListener('change',()=>setBattleSpeed($('battle-speed-select').value));
}
if($('music-vol-range')){
 $('music-vol-range').value=String(Math.round(musicVol*100));
 $('music-vol-range').addEventListener('input',()=>{
  musicVol=Math.max(0,Math.min(1,Number($('music-vol-range').value)/100));
  try{localStorage.setItem('great-tree-music-vol',String(musicVol));}catch{}
  scoreEngine?.setVolume?.(musicVol);
 });
}
if($('sfx-vol-range')){
 $('sfx-vol-range').value=String(Math.round(sfxVol*100));
 $('sfx-vol-range').addEventListener('input',()=>{
  sfxVol=Math.max(0,Math.min(1,Number($('sfx-vol-range').value)/100));
  try{localStorage.setItem('great-tree-sfx-vol',String(sfxVol));}catch{}
 });
}
if($('music-mute-chk')){
 $('music-mute-chk').checked=musicMute;
 $('music-mute-chk').addEventListener('change',()=>{
  musicMute=Boolean($('music-mute-chk').checked);
  try{localStorage.setItem('great-tree-music-muted',String(musicMute));}catch{}
  scoreEngine?.setMuted?.(Boolean(mute||musicMute));
  updateMusic();
 });
}
if($('sfx-mute-chk')){
 $('sfx-mute-chk').checked=sfxMute;
 $('sfx-mute-chk').addEventListener('change',()=>{
  sfxMute=Boolean($('sfx-mute-chk').checked);
  try{localStorage.setItem('great-tree-sfx-muted',String(sfxMute));}catch{}
 });
}
$('resume').addEventListener('click',()=>{activeSaveSlotKey=saveKey;const s=load();if(s)resumeSaved(s);else $('resume').hidden=true;});
$('resume-ngplus')?.addEventListener?.('click',()=>{activeSaveSlotKey=ngPlusSaveKey;const s=loadNgPlus();if(s)resumeSaved(s);else if($('resume-ngplus'))$('resume-ngplus').hidden=true;});
$('title-help').addEventListener('click',()=>$('guide').showModal());
$('help').addEventListener('click',()=>{if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});$('guide').showModal();});
$('tactics-tip-toggle').checked=!tacticsTipsOff;
$('tactics-tip-toggle').addEventListener('change',()=>{
 tacticsTipsOff=!$('tactics-tip-toggle').checked;
 try{localStorage.setItem('great-tree-tactics-tips-off',String(tacticsTipsOff));}catch{}
 if(mode==='battle'&&state&&!locked)renderBattleHUD();
});
$('tactics-tip-replay').addEventListener('click',()=>{
 storyFlags.tacticsSeen={};currentLessonId=null;tacticsTipsOff=false;
 $('tactics-tip-toggle').checked=true;
 try{localStorage.setItem('great-tree-tactics-tips-off','false');}catch{}
 if(mode==='battle'&&state?.status==='playing')replayBattleHelp();
 if(mode==='battle'||mode==='explore')save();
});

$('to-title').addEventListener('click',()=>{mode='title';setScreen('title');$('start').focus({preventScroll:true});});
$('next').addEventListener('click',advanceScene);
$('btn-cancel').addEventListener('click',cancelPhase);
for(const b of $('cross-menu').querySelectorAll('button'))b.addEventListener('click',()=>selectCrossCmd(b.dataset.cmd));
for(const b of $('explore-menu')?.querySelectorAll?.('button')||[])b.addEventListener('click',()=>selectExploreCmd(b.dataset.ecmd));
$('sound').addEventListener('click',()=>{mute=!mute;try{localStorage.setItem('great-tree-muted',String(mute));}catch{}soundUI();scoreEngine?.setMuted?.(Boolean(mute||musicMute));if(mute)stopMusic();else{ensureAudio();updateMusic();sfx.confirm();}});
$('exit-guide')?.addEventListener('click',()=>{
 const ex=findExitTile(currentMap);
 if(ex){panCamera(ex.x,ex.y);sfx.tick();}
});

/* ---------- LIVING OWLS: CONTEXT-AWARE STAGGERED AMBIENT LIFE (NO REPEATS / NO CHORUS) ---------- */
const IDLE_LARGE_MIN_MS=120000,IDLE_LARGE_MAX_MS=210000;
const IDLE_MICRO_MIN_MS=10000,IDLE_MICRO_MAX_MS=22000;
const IDLE_LARGE_CHORUS_GAP_MS=28000,IDLE_SAME_GESTURE_GAP_MS=8000;
const ALL_IDLE_CLASSES=['is-tilt','is-glance-sound','is-weight-shift','is-perch-settle','is-guard-scan','is-worker-sort','is-rest-tuck','is-quiet-blink','is-tend-perch','is-star-gaze','is-turn-away'];
const owlLargeIdleUntil=new Map();
const owlMicroIdleUntil=new Map();
const owlIdleSeeds=new Map();
const lastOwlGesture=new Map();
const lastGestureGlobalAt=new Map();
const activeIdleRestorers=new Map();
const idleAuditLog=[];
let lastLargeIdleAt=0,ambientLockoutUntil=0;
let idleOwlTimer=null,idleTimersStopped=false;
function owlSeedOf(id){
 if(!owlIdleSeeds.has(id)){
  let h=2166136261>>>0;
  for(let i=0;i<id.length;i++){h^=id.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
  owlIdleSeeds.set(id,(h||1)>>>0);
 }
 return owlIdleSeeds.get(id);
}
function owlRand(id){
 let t=(owlSeedOf(id)+0x6D2B79F5)>>>0;
 owlIdleSeeds.set(id,t);
 t=Math.imul(t^(t>>>15),t|1);
 t^=t+Math.imul(t^(t>>>7),t|61);
 return ((t^(t>>>14))>>>0)/4294967296;
}
const owlRandBetween=(id,lo,hi)=>lo+Math.floor(owlRand(id)*(hi-lo+1));
const randBetween=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
function triggerAmbientLockout(ms=4500){
 ambientLockoutUntil=Math.max(ambientLockoutUntil,Date.now()+ms);
}
function scheduleIdleSubTimer(ownerId,fn,ms){
 if(idleTimersStopped)return;
 const entry=activeIdleRestorers.get(ownerId);
 const id=setTimeout(()=>{
  entry?.timers?.delete(id);
  if(!idleTimersStopped)fn();
 },ms);
 entry?.timers?.add(id);
}
function cancelIdleFor(ownerId){
 const entry=activeIdleRestorers.get(ownerId);
 if(!entry)return;
 activeIdleRestorers.delete(ownerId);
 for(const tid of entry.timers)clearTimeout(tid);
 entry.timers.clear();
 try{entry.restore(true);}catch{}
}
function cancelActiveIdles(){
 for(const ownerId of [...activeIdleRestorers.keys()])cancelIdleFor(ownerId);
}
function stopIdleOwls(){
 idleTimersStopped=true;
 if(idleOwlTimer!==null){clearTimeout(idleOwlTimer);idleOwlTimer=null;}
 if(typeof buboHammerTimer!=='undefined'&&buboHammerTimer!==null){clearTimeout(buboHammerTimer);buboHammerTimer=null;}
 if(typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();
 cancelActiveIdles();
 stopMusic(0);
}
window.stopIdleOwls=stopIdleOwls;
window.getBattleState=()=>state;
window.getStoryFlags=()=>storyFlags;
window.getBonusAtt=()=>bonusAtt;
window.setCarriedHeroes=h=>{carriedHeroes=h;};
window.getCarriedHeroes=()=>carriedHeroes;
window.getIdleCooldowns=()=>({largeMinMs:IDLE_LARGE_MIN_MS,largeMaxMs:IDLE_LARGE_MAX_MS,microMinMs:IDLE_MICRO_MIN_MS,microMaxMs:IDLE_MICRO_MAX_MS});
window.getIdleAuditState=()=>({
 log:[...idleAuditLog],
 activeCount:activeIdleRestorers.size,
 activeIds:[...activeIdleRestorers.keys()],
 lockoutRemainingMs:Math.max(0,ambientLockoutUntil-Date.now()),
 lastLargeIdleAt,
 lastGesture:Object.fromEntries(lastOwlGesture),
 largeUntil:Object.fromEntries(owlLargeIdleUntil),
 microUntil:Object.fromEntries(owlMicroIdleUntil)
});
const DANGER_IDLE_ZONES=new Set(['chapter','stAggieApproach','stAggieHighLookout','stAggieLowWorks','stAggieWatch','stAggiePits','tytoFloor']);
function findNearestLookTarget(id,curX,curY,maxDist=6){
 const peers=[];
 if(id!=='soren')peers.push({id:'soren',x:xp.x,y:xp.y});
 if(id!=='gylfie'&&!isSoloExplore())peers.push({id:'gylfie',x:gf.x,y:gf.y});
 for(const n of activeNpcs()){
  if(n.id!==id)peers.push({id:n.id,x:n.x,y:n.y});
 }
 let best=null,bestD=maxDist+1;
 for(const p of peers){
  const d=Math.abs(p.x-curX)+Math.abs(p.y-curY);
  if(d>=1&&d<bestD){best=p;bestD=d;}
 }
 return best?stepHeading(best.x-curX,best.y-curY,'right'):null;
}
function idleCandidatesFor(id,ex,x,y,zk,role=null){
 const c=castOf(id),p=c.poses||{};
 const tileCh=ex?.exploration?.[y]?.[x];
 const onPerch=tileCh==='T'||zk==='tytoHigh'||zk==='tytoBough'||zk==='treeCanopy';
 const safe=!DANGER_IDLE_ZONES.has(zk);
 const lookTarget=findNearestLookTarget(id,x,y);
 const micro=[],large=[];
 if(role==='guard'){
  micro.push(
   {id:'guard_scan',css:'is-guard-scan',scanDirs:['down','left'],dur:1150},
   {id:'glance_sound',css:'is-glance-sound',dur:780},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:950});
  return {micro,large};
 }
 if(role==='worker'){
  micro.push(
   {id:'worker_sort',css:'is-worker-sort',dur:900},
   {id:'glance_sound',css:'is-glance-sound',dur:780},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:950});
  return {micro,large};
 }
 if(role==='resting'){
  micro.push(
   {id:'rest_tuck',css:'is-rest-tuck',dur:1450},
   {id:'quiet_blink',css:'is-quiet-blink',dur:420},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(onPerch)micro.push({id:'settle_perch',css:'is-perch-settle',dur:850});
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:980});
  if(safe&&p.preen&&!c.groundedOnly&&canOwlFlyNow(id,storyFlags))large.push({id:'preen',pose:p.preen,lateralOnly:true});
  return {micro,large};
 }
 if(role==='tending'){
  micro.push(
   {id:'tend_perch',css:'is-tend-perch',dur:920},
   {id:'perch_settle',css:'is-perch-settle',dur:850},
   {id:'glance_sound',css:'is-glance-sound',dur:780},
   {id:'quiet_blink',css:'is-quiet-blink',dur:420}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:960});
  return {micro,large};
 }
 if(role==='stargazer'){
  micro.push(
   {id:'star_gaze',css:'is-star-gaze',dur:1050},
   {id:'glance_sound',css:'is-glance-sound',dur:780},
   {id:'weight_shift',css:'is-weight-shift',dur:720},
   {id:'quiet_blink',css:'is-quiet-blink',dur:420}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:950});
  return {micro,large};
 }
 if(role==='restless'||id==='kludd'){
  micro.push(
   {id:'alert_crouch',pose:'kludd-crouch.webp',lateralOnly:true,dur:620},
   {id:'turn_away',css:'is-turn-away',dur:680},
   {id:'glance_sound',css:'is-glance-sound',dur:780},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:920});
  return {micro,large};
 }
 if(id==='soren'){
  if(onPerch)micro.push(
   {id:'regrip',pose:'soren-perch-regrip.webp',css:'is-perch-settle',lateralOnly:true,dur:620},
   {id:'settle',pose:'soren-perch-settle.webp',css:'is-perch-settle',lateralOnly:true,dur:680},
   {id:'settle_perch',css:'is-perch-settle',dur:850}
  );
  micro.push(
   {id:'blink',pose:'soren-idle-blink.webp',lateralOnly:true,dur:480},
   {id:'quiet_blink',css:'is-quiet-blink',dur:420},
   {id:'glance_sound',pose:'soren-idle-listen.webp',css:'is-glance-sound',lateralOnly:true,dur:760},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:960});
  if(onPerch&&!safe)micro.push({id:'brace',pose:'soren-perch-brace.webp',lateralOnly:true,dur:620});
  if(safe){large.push({id:'preen',pose:'soren-preen.webp',lateralOnly:true,dur:1250},{id:'stretch',pose:'soren-idle-stretch.webp',lateralOnly:true,dur:1250});}
 }else if(id==='gylfie'){
  micro.push(
   {id:'blink',pose:'gylfie-idle-blink.webp',lateralOnly:true,dur:480},
   {id:'quiet_blink',css:'is-quiet-blink',dur:420},
   {id:'glance_sound',pose:'gylfie-idle-tilt.webp',css:'is-glance-sound',lateralOnly:true,dur:760},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(onPerch)micro.push({id:'settle_perch',css:'is-perch-settle',dur:850});
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:960});
  if(safe){large.push({id:'preen_wing',pose:'gylfie-idle-preen.webp',lateralOnly:true,dur:1250},{id:'preen',pose:'gylfie-preen.webp',lateralOnly:true,dur:1250});}
 }else if(id==='bramble'||id==='finch'){
  micro.push({id:'crouch',pose:id+'-crouch.webp',lateralOnly:true,dur:600},{id:'glance_sound',css:'is-glance-sound',dur:760},{id:'weight_shift',css:'is-weight-shift',dur:720});
 }else if(id==='plithiver'){
  micro.push(
   {id:'plithiver_listen',pose:pickAsset('plithiver-listen.webp',null),css:'is-glance-sound',dur:920},
   {id:'listen_sway',css:'is-glance-sound',dur:760},
   {id:'head_turn',css:'is-tilt',dur:780},
   {id:'weight_shift',css:'is-weight-shift',dur:720}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:920});
 }else if(id==='glaux_scout'){
  micro.push(
   {id:'scout_glance',pose:'glauxian-scout-glance.webp',dur:220,lateralOnly:true},
   {id:'scout_settle',pose:'glauxian-scout-settle.webp',dur:240,lateralOnly:true},
   {id:'scout_idle_alt',pose:'glauxian-scout-idle-alt.webp',dur:150,lateralOnly:true}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:950});
  large.push({id:'scout_hop',pose:'glauxian-scout-hop.webp',dur:140,lateralOnly:true});
 }else if(id==='puffin_navigator'){
  micro.push(
   {id:'puffin_glance',pose:'puffin-navigator-glance.webp',dur:220,lateralOnly:true},
   {id:'puffin_ruffle',pose:'puffin-navigator-ruffle.webp',dur:240,lateralOnly:true},
   {id:'puffin_idle_alt',pose:'puffin-navigator-idle-alt.webp',dur:150,lateralOnly:true}
  );
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:950});
  large.push({id:'puffin_waddle',pose:'puffin-navigator-waddle.webp',dur:140,lateralOnly:true});
 }else{
  micro.push({id:'glance_sound',css:'is-glance-sound',dur:780},{id:'weight_shift',css:'is-weight-shift',dur:720},{id:'quiet_blink',css:'is-quiet-blink',dur:420});
  if(onPerch)micro.push({id:'settle_perch',css:'is-perch-settle',dur:850});
  if(lookTarget)micro.push({id:'look_at_owl',lookTarget,dur:960});
  if(safe&&p.preen&&!c.groundedOnly){large.push({id:'preen',pose:p.preen,lateralOnly:true,dur:1250});}
 }
 return {micro,large};
}
function nextOwlCooldown(map,id,minMs,maxMs,now,initialMinScale=0.45){
 if(!map.has(id)){
  map.set(id,now+owlRandBetween(id,Math.floor(minMs*initialMinScale),Math.floor(maxMs*Math.min(1,initialMinScale+0.35))));
  return false;
 }
 return now>=map.get(id);
}
function pickNonRepeatingGesture(id,pool,now){
 if(!pool.length)return null;
 const prev=lastOwlGesture.get(id);
 const noRepeat=pool.filter(g=>g.id!==prev);
 const basePool=noRepeat.length?noRepeat:pool;
 const antiChorus=basePool.filter(g=>now-(lastGestureGlobalAt.get(g.id)||0)>=IDLE_SAME_GESTURE_GAP_MS);
 const chosenPool=antiChorus.length?antiChorus:basePool;
 return chosenPool[Math.floor(owlRand(id)*chosenPool.length)];
}
function executeIdleGesture(pick,ex,now,zk,g,kind='micro'){
 const id=pick.id;
 if(activeIdleRestorers.has(id))return false;
 const pel=nodes[id];if(!pel)return false;
 const curPos=pick.isParty?(id==='soren'?xp:gf):pick.pos;
 const curW=(!pick.isParty&&zk===npcWalkerZoneKey)?npcWalkers.get(id):null;
 const curDrawX=curW&&Number.isFinite(curW.renderX)?curW.renderX:null;
 const curDrawY=curW&&Number.isFinite(curW.renderY)?curW.renderY:null;
 const curH=actorHeading.get(id)||(pel.dataset.dir==='-1'?'left':'right');
 const curDir=pel.dataset.dir?+pel.dataset.dir:(pick.dir??1);
 const curElev=exploreTileElevation(ex,curPos.x,curPos.y);
 lastOwlGesture.set(id,g.id);
 lastGestureGlobalAt.set(g.id,now);
 const auditEntry={t:now,id,kind,gesture:g.id,pose:g.pose||(g.css||'idle'),heading:curH,x:curPos.x,y:curPos.y,zone:zk,interrupted:false};
 idleAuditLog.push(auditEntry);
 if(idleAuditLog.length>200)idleAuditLog.shift();

 for(const cls of ALL_IDLE_CLASSES)pel.classList.remove(cls);
 const timers=new Set();
 const restore=(interrupted=false)=>{
  if(interrupted)auditEntry.interrupted=true;
  for(const cls of ALL_IDLE_CLASSES)pel.classList.remove(cls);
  if(nodes[id]!==pel)return;
  if((id==='soren'||id==='gylfie')&&moveState.active&&moveState.seg)return;
  const liveW=(zoneKeyOf()===npcWalkerZoneKey)?npcWalkers.get(id):null;
  if(liveW?.seg)return;
  const livePos=pick.isParty?(id==='soren'?xp:gf):(liveW?{x:liveW.x,y:liveW.y}:(activeNpcs().find(n=>n.id===id)||curPos));
  const liveH=liveW?liveW.heading:(actorHeading.get(id)||curH);
  const liveDir=headingToDir(liveH,pel.dataset.dir?+pel.dataset.dir:curDir);
  const liveEx=activeExplore();
  if(liveW){
   placeNpcWalkerNode(id,liveW,{id,x:livePos.x,y:livePos.y,dir:liveDir,variant:pick.variant??0},liveH,liveEx);
   return;
  }
  actor(id,livePos.x,livePos.y,{
   active:pick.act,
   dir:liveDir,
   heading:liveH,
   variant:pick.variant??0,
   pose:dirPoseFor(id,liveH,'idle'),
   elevY:exploreTileElevation(liveEx,livePos.x,livePos.y)
  });
 };
 activeIdleRestorers.set(id,{timers,restore});

 if(g.scanDirs?.length){
  const d0=g.scanDirs[0]||'down',d1=g.scanDirs[1]||curH;
  actor(id,curPos.x,curPos.y,{active:pick.act,dir:headingToDir(d0,curDir),heading:d0,variant:pick.variant??0,pose:dirPoseFor(id,d0,'idle'),elevY:curElev,drawX:curDrawX,drawY:curDrawY,groundY:curDrawY});
  if(g.css){void pel.offsetWidth;pel.classList.add(g.css);}
  scheduleIdleSubTimer(id,()=>{
   if(!activeIdleRestorers.has(id)||nodes[id]!==pel)return;
   actor(id,curPos.x,curPos.y,{active:pick.act,dir:headingToDir(d1,curDir),heading:d1,variant:pick.variant??0,pose:dirPoseFor(id,d1,'idle'),elevY:curElev,drawX:curDrawX,drawY:curDrawY,groundY:curDrawY});
  },520);
  scheduleIdleSubTimer(id,()=>{
   if(!activeIdleRestorers.has(id))return;
   activeIdleRestorers.delete(id);restore(false);
  },g.dur||1150);
  return true;
 }
 if(g.lookTarget){
  const lh=g.lookTarget;
  actor(id,curPos.x,curPos.y,{active:pick.act,dir:headingToDir(lh,curDir),heading:lh,variant:pick.variant??0,pose:dirPoseFor(id,lh,'idle'),elevY:curElev,drawX:curDrawX,drawY:curDrawY,groundY:curDrawY});
  if(g.css){void pel.offsetWidth;pel.classList.add(g.css);}
  scheduleIdleSubTimer(id,()=>{
   if(!activeIdleRestorers.has(id))return;
   activeIdleRestorers.delete(id);restore(false);
  },g.dur||960);
  return true;
 }
 if(g.pose&&!(g.lateralOnly&&(curH==='up'||curH==='down'))){
  actor(id,curPos.x,curPos.y,{active:pick.act,dir:curDir,heading:curH,variant:pick.variant??0,pose:g.pose,elevY:curElev,drawX:curDrawX,drawY:curDrawY,groundY:curDrawY});
 }
 if(g.css){void pel.offsetWidth;pel.classList.add(g.css);}
 scheduleIdleSubTimer(id,()=>{
  if(!activeIdleRestorers.has(id))return;
  activeIdleRestorers.delete(id);restore(false);
 },g.dur||(kind==='large'?1250:720));
 return true;
}
function triggerQuietActionNow(id,actSpec,ex,x,y,zk,now=Date.now()){
 if(!actSpec||reduced.matches||mode!=='explore'||locked||scene||exploreMenuOpen||activeFolioState)return false;
 if(storyMotionActiveIds.has(id)||activeIdleRestorers.has(id))return false;
 const nSpec=activeNpcs().find(n=>n.id===id);
 if(!nSpec)return false;
 const pick={id,pos:{x,y},act:false,isParty:false,dir:nSpec.dir??-1,variant:nSpec.variant??0,role:nSpec.role||null};
 if(actSpec.action==='guard_scan'){
  return executeIdleGesture(pick,ex,now,zk,{id:'guard_scan',css:'is-guard-scan',scanDirs:actSpec.scanDirs||['down','left'],dur:1150},'micro');
 }
 if(actSpec.action==='worker_sort'){
  return executeIdleGesture(pick,ex,now,zk,{id:'worker_sort',css:'is-worker-sort',dur:900},'micro');
 }
 if(actSpec.action==='tend_perch'){
  return executeIdleGesture(pick,ex,now,zk,{id:'tend_perch',css:'is-tend-perch',dur:920},'micro');
 }
 if(actSpec.action==='star_gaze'){
  return executeIdleGesture(pick,ex,now,zk,{id:'star_gaze',css:'is-star-gaze',dur:1050},'micro');
 }
 if(actSpec.action==='turn_away'){
  return executeIdleGesture(pick,ex,now,zk,{id:'turn_away',css:'is-turn-away',dur:680},'micro');
 }
 if(actSpec.action==='glance_sound'){
  const lh=actSpec.lookAt==='soren'?stepHeading(xp.x-x,xp.y-y,nSpec.heading||'down'):null;
  return executeIdleGesture(pick,ex,now,zk,{id:'glance_sound',css:'is-glance-sound',lookTarget:lh,dur:860},'micro');
 }
 if(actSpec.action==='shift_weight'){
  return executeIdleGesture(pick,ex,now,zk,{id:'weight_shift',css:'is-weight-shift',dur:760},'micro');
 }
 if(actSpec.action==='look_at'){
  let tx=null,ty=null;
  if(actSpec.lookAt==='soren'){tx=xp.x;ty=xp.y;}
  else if(actSpec.lookAt==='gylfie'&&!isSoloExplore()){tx=gf.x;ty=gf.y;}
  else{const t=activeNpcs().find(n=>n.id===actSpec.lookAt);if(t){tx=t.x;ty=t.y;}}
  if(tx!==null){
   return executeIdleGesture(pick,ex,now,zk,{id:'look_at_owl',lookTarget:stepHeading(tx-x,ty-y,'right'),dur:950},'micro');
  }
 }
 return false;
}
function playSafeIdleLife(pick,ex,now,zk){
 const id=pick.id;
 if(storyMotionActiveIds.has(id)||activeIdleRestorers.has(id))return false;
 if(zk===npcWalkerZoneKey&&npcWalkers.get(id)?.seg)return false;
 const pel=nodes[id];if(!pel)return false;
 const curPos=pick.isParty?(id==='soren'?xp:gf):pick.pos;
 const curH=actorHeading.get(id)||(pel.dataset.dir==='-1'?'left':'right');
 const largeReady=nextOwlCooldown(owlLargeIdleUntil,id,IDLE_LARGE_MIN_MS,IDLE_LARGE_MAX_MS,now,0.35);
 const microReady=nextOwlCooldown(owlMicroIdleUntil,id,IDLE_MICRO_MIN_MS,IDLE_MICRO_MAX_MS,now,pick.isParty?0.4:0.16);
 if(!largeReady&&!microReady)return false;
 // Intent check: ~25% do-nothing so timing feels organic rather than mechanical.
 if(owlRand(id)<0.25){
  owlMicroIdleUntil.set(id,now+owlRandBetween(id,6000,11000));
  return false;
 }
 const rawPool=idleCandidatesFor(id,ex,curPos.x,curPos.y,zk,pick.role||null);
 const axial=curH==='up'||curH==='down';
 const micro=axial?rawPool.micro.filter(g=>!g.lateralOnly):rawPool.micro;
 const large=axial?rawPool.large.filter(g=>!g.lateralOnly):rawPool.large;
 const allowLarge=largeReady&&large.length>0&&(now-lastLargeIdleAt>=IDLE_LARGE_CHORUS_GAP_MS);
 const kind=allowLarge?'large':'micro';
 const g=pickNonRepeatingGesture(id,allowLarge?large:micro,now);
 if(!g)return false;
 if(kind==='large'){
  lastLargeIdleAt=now;
  owlLargeIdleUntil.set(id,now+owlRandBetween(id,IDLE_LARGE_MIN_MS,IDLE_LARGE_MAX_MS));
  owlMicroIdleUntil.set(id,now+owlRandBetween(id,IDLE_MICRO_MIN_MS,IDLE_MICRO_MAX_MS));
 }else{
  owlMicroIdleUntil.set(id,now+owlRandBetween(id,IDLE_MICRO_MIN_MS,IDLE_MICRO_MAX_MS));
 }
 return executeIdleGesture(pick,ex,now,zk,g,kind);
}
function tickIdleOwls(){
 if(idleTimersStopped)return;
 idleOwlTimer=setTimeout(()=>{
  idleOwlTimer=null;
  if(idleTimersStopped)return;
  tickIdleOwls();
  const now=Date.now();
  // Never run idle gestures during lockout, dialogue, loading, menus, modals, transitions, or reduced motion.
  if(locked||exploreMenuOpen||reduced.matches||mode!=='explore'||scene||activeFolioState||tytoCaptureStage||$('party-modal')?.open||$('guide')?.open||$('folio-modal')?.open||now<ambientLockoutUntil)return;
  const ex=activeExplore(),zk=zoneKeyOf();
  const partyMoving=Boolean(moveState.active&&moveState.seg);
  const partyPicks=partyMoving?[]:[
   {id:'soren',pos:xp,act:true,isParty:true,dir:1,role:'hero'},
   ...(!isSoloExplore()?[{id:'gylfie',pos:gf,act:false,isParty:true,dir:1,role:'companion'}]:[])
  ];
  const npcPicks=activeNpcs().filter(n=>!(n.id==='bubo'&&(zk==='chapter3'||zk==='treeRoots'))&&!(zk===npcWalkerZoneKey&&npcWalkers.get(n.id)?.seg)&&n.drawX==null&&n.drawY==null).map(n=>({id:n.id,pos:{x:n.x,y:n.y},act:false,isParty:false,dir:n.dir??-1,variant:n.variant??0,role:n.role||null}));
  const allPicks=[...partyPicks,...npcPicks];
  // Rotate start index randomly so Soren doesn't starve NPCs.
  const offset=allPicks.length?Math.floor(Math.random()*allPicks.length):0;
  for(let i=0;i<allPicks.length;i++){
   const pick=allPicks[(i+offset)%allPicks.length];
   if(playSafeIdleLife(pick,ex,now,zk))return;
  }
  checkNpcProximityInteractions(xp.x,xp.y);
 },2200+Math.floor(Math.random()*1400));
}
tickIdleOwls();
let buboHammerPhase=0,buboHammerTimer=null;
function tickBuboHammer(){
 if(idleTimersStopped)return;
 buboHammerTimer=setTimeout(()=>{
  buboHammerTimer=null;
  if(idleTimersStopped)return;
  tickBuboHammer();
  if(reduced.matches||mode!=='explore'||locked||scene||exploreMenuOpen||activeFolioState||$('party-modal')?.open||$('guide')?.open||$('folio-modal')?.open)return;
  const zk=zoneKeyOf();
  if(zk!=='chapter3'&&zk!=='treeRoots')return;
  if(!hasAsset('bubo-hammer1.webp')||!hasAsset('bubo-hammer2.webp'))return;
  const bNode=nodes.bubo;
  if(!bNode||storyMotionActiveIds.has('bubo')||activeIdleRestorers.has('bubo'))return;
  const w=(zk===npcWalkerZoneKey)?npcWalkers.get('bubo'):null;
  if(w?.seg||w?.pausedForTalk)return;
  const bNpc=activeNpcs().find(n=>n.id==='bubo');
  if(!bNpc)return;
  buboHammerPhase^=1;
  const pose=buboHammerPhase?'bubo-hammer2.webp':'bubo-hammer1.webp';
  const ex=activeExplore();
  const bx=w?w.x:bNpc.x,by=w?w.y:bNpc.y;
  const curDir=bNode.dataset.dir?+bNode.dataset.dir:(bNpc.dir??1);
  actor('bubo',bx,by,{dir:curDir,heading:curDir<0?'left':'right',pose,elevY:exploreTileElevation(ex,bx,by),drawX:w?.renderX??null,drawY:w?.renderY??null,groundY:w?.renderY??null});
 },600);
}
tickBuboHammer();
globalThis.heldMenuKey=null;
window.addEventListener('keyup',e=>{if(!e.key||e.key===globalThis.heldMenuKey)globalThis.heldMenuKey=null;globalThis.heldExitKeyLock=false;if(typeof handleContinuousExploreKeyUp==='function')handleContinuousExploreKeyUp(e.key);});
window.addEventListener('blur',()=>{globalThis.heldMenuKey=null;globalThis.heldExitKeyLock=false;if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});if(typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();});
window.addEventListener('focus',()=>{if(typeof ensureNpcWalkLoop==='function')ensureNpcWalkLoop();});
document.addEventListener?.('visibilitychange',()=>{if(document.hidden){if(typeof stopContinuousExplore==='function')stopContinuousExplore({clearInput:true,snap:true});if(typeof stopNpcWalkLoop==='function')stopNpcWalkLoop();}else if(typeof ensureNpcWalkLoop==='function'){ensureNpcWalkLoop();}});

window.addEventListener('keydown',async e=>{
 if(mode==='intro')return;
 if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||
    e.target?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;
 if($('guide').open||$('party-modal')?.open||$('tyto-intro')?.open||$('folio-modal')?.open)return;
 const isMoveKey=mode==='explore'&&!exploreMenuOpen&&Boolean({ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,w:1,W:1,s:1,S:1,a:1,A:1,d:1,D:1}[e.key]);
 if(isMoveKey){if(typeof cancelIdleFor==='function'){cancelIdleFor('soren');cancelIdleFor('gylfie');}}
 else if(typeof cancelActiveIdles==='function')cancelActiveIdles();
 if(mode==='title'&&(e.key==='Enter'||e.code==='Space')){
  if(document.activeElement?.closest?.('#title-menu'))return;
  e.preventDefault();$('start').click();return;
 }
 if(mode==='scene'){
  if(typeof starSidestepPending!=='undefined'&&starSidestepPending&&(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'||e.key==='ArrowRight'||e.key==='d'||e.key==='D')&&!e.repeat){
   e.preventDefault();
   const dx=(e.key==='ArrowRight'||e.key==='d'||e.key==='D')?1:-1;
   if(completeStarSidestep(dx))advanceScene();
   return;
  }
  const curLine=scene?.lines?.[scene.i];
  if(curLine?.choices?.length&&/^[1-9]$/.test(e.key)&&!e.repeat&&typeof chooseSceneOption==='function'){
   const idx=Number(e.key)-1;
   if(idx<curLine.choices.length){e.preventDefault();chooseSceneOption(idx);return;}
  }
  if((e.code==='Space'||e.key==='Enter')&&!e.repeat){
   if(e.target?.closest?.('#scene-choices button')||e.target?.closest?.('button:not(#next), a[href]'))return;
   e.preventDefault();advanceScene();return;
  }
  return;
 }
 if(locked)return;
 if(scene)return; // Block movement keys while cutscenes/dialogue are active
 if(mode==='battle'&&ctBattle){
  handleCtKeyDown(e);
  return;
 }
 const d={
  ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],
  w:[0,-1],W:[0,-1],s:[0,1],S:[0,1],a:[-1,0],A:[-1,0],d:[1,0],D:[1,0]
 }[e.key];
 if(mode==='explore'){
  if(exploreMenuOpen){
   if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();globalThis.heldMenuKey=e.key;globalThis.heldExitKeyLock=true;closeExploreMenu();return;}
   if(e.key==='ArrowUp'){e.preventDefault();globalThis.heldMenuKey=e.key;globalThis.heldExitKeyLock=true;await selectExploreCmd('talk');return;}
   if(e.key==='ArrowLeft'){e.preventDefault();globalThis.heldMenuKey=e.key;globalThis.heldExitKeyLock=true;await selectExploreCmd('search');return;}
   if(e.key==='ArrowRight'){e.preventDefault();globalThis.heldMenuKey=e.key;globalThis.heldExitKeyLock=true;await selectExploreCmd('party');return;}
   if(e.key==='ArrowDown'){e.preventDefault();globalThis.heldMenuKey=e.key;globalThis.heldExitKeyLock=true;closeExploreMenu();return;}
   // WASD moves the owl only in roaming, not while this menu owns input.
   // Let Enter/Space activate the focused menu button natively.
   return;
  }
  if((e.key==='t'||e.key==='T')&&!e.repeat){
   e.preventDefault();
   globalThis.toggleWorldDebug?.();
   return;
  }
  if(d){
   e.preventDefault();
   if(globalThis.heldMenuKey===e.key||(e.repeat&&globalThis.heldExitKeyLock))return;
   globalThis.heldMenuKey=null;
   globalThis.heldExitKeyLock=false;
   if(typeof handleContinuousExploreKeyDown==='function'&&handleContinuousExploreKeyDown(e.key,e.repeat))return;
   await stepExplore(xp.x+d[0],xp.y+d[1],{fromKeyboard:true});
   return;
  }
  if(e.key==='Enter'||e.code==='Space'){
   if(e.target?.closest?.('button.tile')||e.target?.closest?.('button, a[href]'))return;
   e.preventDefault();
   if(typeof moveState!=='undefined'&&moveState.active&&(moveState.seg||moveState.clickPath.length)){
    clearExploreInput(moveInput);
    if(!moveState.pendingInteract)moveState.pendingArrive=()=>openExploreMenu();
    return;
   }
   openExploreMenu();return;
  }
  return;
 }
 if(mode!=='battle')return;
 if(typeof clearRescuePan==='function')clearRescuePan();
 if(e.key==='t'||e.key==='T'){
  e.preventDefault();
  sfx.tick();
  cycleBattleSpeed();
  return;
 }
 if(e.key==='p'||e.key==='P'){
  e.preventDefault();
  sfx.confirm();
  showPartyModal();
  return;
 }
 if(e.key==='h'||e.key==='H'){
  e.preventDefault();
  sfx.confirm();
  replayBattleHelp();
  return;
 }
 const h=activeUnit(state);if(!h)return;

 if(battlePhase==='move'){
  if((e.key==='e'||e.key==='E')&&!e.repeat&&typeof toggleAllThreats==='function'){
   e.preventDefault();toggleAllThreats();return;
  }
  if(d){
   e.preventDefault();if(typeof hideBanner==='function')hideBanner();
   const nx=cursor.x+d[0],ny=cursor.y+d[1];
   if(nx<0||ny<0||nx>=state.map[0].length||ny>=state.map.length)return;
   const onSelf=(cursor.x===preview.x&&cursor.y===preview.y);
   const tileCh=state.map[ny]?.[nx];
   const trav=(typeof traversable==='function')?traversable(tileCh):true;
   const occUnit=state.units?.find?.(p=>(typeof alive==='function'?alive(p):p.hp>0)&&p.x===nx&&p.y===ny&&p.id!==h.id);
   const canStepAdjacent=onSelf&&trav&&(!occUnit||occUnit.id===h.id)&&Math.abs(preview.x-nx)+Math.abs(preview.y-ny)===1&&pathTo(state,nx,ny)!=null;
   if(canStepAdjacent){
    sfx?.tick?.();
    const hHead=(typeof stepHeading==='function')?stepHeading(d[0],d[1],actorHeading.get(h.id)||'right'):(d[0]<0?'left':'right');
    const canFly=typeof canUnitFlyInBattle==='function'?canUnitFlyInBattle(h,state):false;
    if(typeof stepActorMotion==='function'){
     stepActorMotion(h.id,preview.x,preview.y,nx,ny,{active:true,flight:canFly});
    }else if(typeof actor==='function'){
     actor(h.id,nx,ny,{active:true,dir:d[0]||null,heading:hHead});
    }
    preview={x:nx,y:ny};setCursor(nx,ny,true,{mode:'move'});panCamera?.(nx,ny);inspectId=null;renderBattleHUD?.();
    const steered=tiles?.find?.(b=>+b.dataset.x===nx&&+b.dataset.y===ny);
    if(steered&&!steered.disabled)steered.focus?.({preventScroll:true});
    else document.activeElement?.blur?.();
   }else{
    sfx?.tick?.();
    const backOnPreview=(nx===preview.x&&ny===preview.y);
    setCursor(nx,ny,true,{mode:backOnPreview?'move':'inspect'});panCamera?.(nx,ny);
    const u=state.units?.find?.(p=>(typeof alive==='function'?alive(p):p.hp>0)&&p.x===nx&&p.y===ny);
    const fSrc=(state.fleckSources||[]).find(f=>f.x===nx&&f.y===ny);
    inspectId=u&&u.id!==h.id?u.id:(fSrc?'fleck:'+fSrc.id:null);renderBattleHUD?.();
    if(document.activeElement?.classList?.contains?.('tile'))document.activeElement.blur();
   }
  }else if(e.key==='Enter'||e.code==='Space'){
   if(e.target?.closest?.('button.tile')||e.target?.closest?.('button, a[href]'))return;
   e.preventDefault();
   if(cursor.x===preview.x&&cursor.y===preview.y){
    await openCrossMenu();
   }else{
    const dryRoute=(typeof legalPathBetween==='function')?legalPathBetween(state,h,preview,cursor):pathTo(state,cursor.x,cursor.y);
    if(pathTo(state,cursor.x,cursor.y)!=null&&dryRoute?.length){
     locked=true;
     const canFly=typeof canUnitFlyInBattle==='function'?canUnitFlyInBattle(h,state):false;
     await motion(h.id,dryRoute,{flight:canFly,followCamera:true});
     preview={x:cursor.x,y:cursor.y};locked=false;
     await openCrossMenu();
    }else{
     setCursor(preview.x,preview.y,true,{mode:'move'});panCamera?.(preview.x,preview.y);inspectId=null;renderBattleHUD?.();
    }
   }
  }
  else if(e.key==='Escape'||e.key==='Backspace'){
   e.preventDefault();
   if(cursor.x!==preview.x||cursor.y!==preview.y){
    sfx?.cancel?.();
    setCursor(preview.x,preview.y,true,{mode:'move'});panCamera?.(preview.x,preview.y);inspectId=null;renderBattleHUD?.();
   }else{
    await cancelPhase();
   }
  }
 }else if(battlePhase==='menu'){
  if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();await cancelPhase();return;}
  if(e.key==='ArrowUp'||e.key.toLowerCase()==='a'){e.preventDefault();await selectCrossCmd('attack');}
  else if(e.key==='ArrowLeft'||e.key.toLowerCase()==='m'){e.preventDefault();await selectCrossCmd('magic');}
  else if(e.key==='ArrowRight'||e.key.toLowerCase()==='i'){e.preventDefault();await selectCrossCmd('item');}
  else if(e.key==='ArrowDown'||e.key.toLowerCase()==='w'){e.preventDefault();await selectCrossCmd('stay');}
  else if(e.key.toLowerCase()==='f'){e.preventDefault();await selectCrossCmd('special');}
 }else if(battlePhase==='tech'){
  if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();await cancelPhase();return;}
 }else if(battlePhase==='target'){
  if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();await cancelPhase();return;}
  if(d&&targetList.length>1){
   e.preventDefault();sfx.tick();
   targetIdx=(targetIdx+(d[0]+d[1]>=0?1:-1)+targetList.length)%targetList.length;
   const tp=unitPos(targetSpecOf(targetList[targetIdx]));setCursor(tp.x,tp.y,true);panCamera(tp.x,tp.y);renderBattleHUD();
  }else if((e.key==='Enter'||e.code==='Space')&&targetList.length){
   if(e.target?.closest?.('button.tile')||e.target?.closest?.('button, a[href]'))return;
   e.preventDefault();await commitCommand(chosenCmd,targetList[targetIdx]);
  }
 }
});

soundUI();setScreen('title');
window.getSaveKey=()=>saveKey;window.startCamp=startCamp;window.start=start;window.startBattle=startBattle;window.startTree=(carried=null)=>start(2,carried);window.startAct2Reunion=startAct2Reunion;window.startArcBattle=startArcBattle;window.finishArcBattle=finishArcBattle;window.startHoolemerePatrolBriefing=launchHoolemerePatrolBriefing;window.startTwilightQuest=()=>startArcBattle('twilightBallad');window.startAggiePitsSkirmish=()=>startArcBattle('aggiePitsSkirmish');window.startHoolemereMistPatrol=()=>startArcBattle('hoolemereMistPatrol');window.ARC_BATTLES=ARC_BATTLES;window.chapters=chapters;window.chapter5=chapter5;window.zoneKeyOf=zoneKeyOf;window.showEnd=showEnd;window.getMode=()=>mode;
window.getBattleState=()=>state;window.inspectBattleUnit=id=>{inspectId=typeof id==='object'?id?.id:id;renderBattleHUD();};window.cycleBattleSpeed=cycleBattleSpeed;window.setBattleSpeed=setBattleSpeed;
window.startClearingPilot=startClearingPilot;window.startOwlReviewScene=startOwlReviewScene;window.setExploreMoveMode=setExploreMoveMode;window.setExploreCamMode=setExploreCamMode;window.resetClearingPilotStart=resetClearingPilotStart;window.setPilotCompanion=setPilotCompanion;
window.enterExploreZone=enterExploreZone;window.WORLD_ZONES=WORLD_ZONES;window.save=save;window.load=load;
window.getExploreMotionDebug=()=>({
 mode,zone:zoneKeyOf(),exploreMoveMode,exploreCamMode,closeCamActive:isCloseCamActive(),viewDims:viewDims(),continuous:useContinuousExplore(),
 active:moveState.active,
 animating:Boolean($('board')?.dataset?.animating),
 seg:moveState.seg?{...moveState.seg}:null,
 xp:{...xp},gf:{...gf},gfWorld:gfWorld?{...gfWorld}:null,
 trail:moveState.trail.map(p=>({...p})),
 comp:{...moveState.comp},
 cam:{...continuousCam},
 camLook:{...exploreCamRig},
 veilsVisible:[...(document.querySelectorAll?.('#board .chunk-veil')||[])].filter(el=>getComputedStyle(el).display!=='none'&&parseFloat(getComputedStyle(el).opacity||'0')>0.01).length,
 stridePhase:moveState.stridePhase,
 sorenPose:nodes.soren?.dataset?.pose||null,
 sorenX:nodes.soren?.style?.getPropertyValue?.('--x')||null,
 sorenY:nodes.soren?.style?.getPropertyValue?.('--y')||null,
 gylfiePose:nodes.gylfie?.dataset?.pose||null,
 gylfieX:nodes.gylfie?.style?.getPropertyValue?.('--x')||null,
 gylfieY:nodes.gylfie?.style?.getPropertyValue?.('--y')||null,
 sorenFlightEligible:canOwlFlyNow('soren',storyFlags),
 gylfieFlightEligible:canOwlFlyNow('gylfie',storyFlags),
 npcWalkers:Object.fromEntries([...npcWalkers.entries()].map(([k,w])=>[k,{x:w.x,y:w.y,renderX:w.renderX,renderY:w.renderY,heading:w.heading,mode:w.mode||'ambient',storyActive:storyMotionActiveIds.has(k),moving:Boolean(w.seg),pausedForTalk:w.pausedForTalk,pauseMs:w.pauseMs,stepsCompleted:w.stepsCompleted,loopsCompleted:w.loopsCompleted||0,restGlanceCount:w.restGlanceCount||0,storyMovesCompleted:w.storyMovesCompleted||0,yieldCount:w.yieldCount||0,approachHoldMs:w.approachHoldMs||0,approachReaction:w.approachReaction||'face',pose:nodes[k]?.dataset?.pose||null,liftY:nodes[k]?.style?.getPropertyValue?.('--lift-y')||'0px',cssClasses:[...(nodes[k]?.classList||[])]}]))
});
window.runNpcStoryMove=runNpcStoryMove;
window.getNpcRoutesAudit=()=>{
 const errors=[];
 const perZone={};
 let totalRoutes=0;
 const zones=Object.keys(NPC_EXPLORE_ROUTES);
 for(const zk of zones){
  const z=WORLD_ZONES?.[zk];
  if(!z){errors.push(`${zk}: missing zone`);continue;}
  const specs=NPC_EXPLORE_ROUTES[zk]||[];
  const exs=z.exits||{};
  const props=new Set((z.exploreProps||[]).map(p=>p.x+','+p.y));
  const objs=new Set((ZONE_OBJECTS?.[zk]||[]).filter(o=>o.blocked).flatMap(o=>(o.footprint||[]).map(([ox,oy])=>ox+','+oy)));
  const zoneErrs=[];
  const occupiedTiles=new Map();
  const canOccupy=(x,y)=>{
   if(!z.exploration||y<0||x<0||y>=z.exploration.length||x>=z.exploration[0].length)return false;
   if(!traversable(z.exploration[y]?.[x]))return false;
   if(isRaisedStonePerch(z,x,y))return false;
   const k=x+','+y;
   if(exs[k]||props.has(k)||objs.has(k))return false;
   return true;
  };
  const canEdge=(x1,y1,x2,y2)=>!edgeBlocked(z,x1,y1,x2,y2);
  for(const spec of specs){
   totalRoutes++;
   const res=validateNpcRoute(spec,canOccupy,canEdge);
   if(!res.ok)zoneErrs.push(...res.errors.map(e=>`${zk}:${e}`));
   for(const wp of (spec.waypoints||[])){
    const k=wp.x+','+wp.y;
    if(occupiedTiles.has(k)&&occupiedTiles.get(k)!==spec.id){
     zoneErrs.push(`${zk}: waypoint collision at ${k} (${occupiedTiles.get(k)} vs ${spec.id})`);
    }
    occupiedTiles.set(k,spec.id);
   }
  }
  perZone[zk]={routes:specs.map(s=>s.id),ok:zoneErrs.length===0,errors:zoneErrs};
  errors.push(...zoneErrs);
 }
 return {ok:errors.length===0,totalZones:zones.length,totalRoutes,errors,perZone};
};
$('move-mode-old')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreMoveMode('old');});
$('move-mode-new')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreMoveMode('new');});
$('cam-mode-wide')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreCamMode('wide');});
$('cam-mode-close')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreCamMode('close');});
$('bezel-move-toggle')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreMoveMode(exploreMoveMode==='new'?'old':'new');});
$('bezel-cam-toggle')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setExploreCamMode(exploreCamMode==='close'?'wide':'close');});
$('move-companion-toggle')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();setPilotCompanion(isSoloExplore());});
$('move-reset-start')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();resetClearingPilotStart();});
$('move-scene-tyto')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();startOwlReviewScene({scene:'tyto',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});});
$('move-scene-bough')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();startOwlReviewScene({scene:'bough',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});});
$('move-scene-aggie')?.addEventListener?.('click',e=>{e.currentTarget?.blur?.();startOwlReviewScene({scene:'aggie',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});});
try{
 const qp=new URLSearchParams(globalThis.location?.search||'');
 if(qp.get('move')==='old')exploreMoveMode='old';
 else if(qp.get('move')==='new')exploreMoveMode='new';
 if(qp.get('cam')==='close')exploreCamMode='close';
 else if(qp.get('cam')==='wide')exploreCamMode='wide';
 if(qp.get('companion')==='1')pilotCompanionOverride=true;
 else if(qp.get('companion')==='0')pilotCompanionOverride=false;
 if(qp.get('owls')==='1'){
  const sc=qp.get('scene');
  startOwlReviewScene({scene:sc==='tree'?'tree':sc==='oasis'?'oasis':sc==='aggie'?'aggie':sc==='bough'?'bough':'tyto',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});
 }else if(qp.get('pilot')==='1'){
  if(qp.get('scene')==='bough'){
   startOwlReviewScene({scene:'bough',moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride!==false,camMode:exploreCamMode});
  }else{
   startClearingPilot({moveMode:exploreMoveMode,withGylfie:pilotCompanionOverride===true,camMode:exploreCamMode});
  }
 }else if(qp.get('oasis')==='1'){
  startCamp([
   {id:'soren',name:'Soren',cls:'BARN OWL',lv:1,hp:12,maxHp:15,mp:0,maxMp:0,att:9,def:4,agi:6,mov:5,items:['herb']},
   {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:1,hp:11,maxHp:11,mp:6,maxMp:9,att:6,def:3,agi:9,mov:6,items:['herb'],spells:['echo']}
  ]);
 }else if(qp.get('canyon')==='1'){
  start(0);
 }else if(qp.get('tree')==='1'){
  start(2);
 }else if(qp.get('act2')==='1'){
  startAct2Reunion([
   {id:'soren',name:'Soren',cls:'COLLIER',lv:4,hp:21,maxHp:21,mp:8,maxMp:8,att:14,def:7,agi:9,mov:5,items:['herb'],spells:['gust','branch_brace']},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:4,hp:14,maxHp:14,mp:15,maxMp:15,att:9,def:6,agi:15,mov:6,items:['herb'],spells:['echo','starlight_guide']},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:4,hp:19,maxHp:19,mp:8,maxMp:8,att:10,def:6,agi:14,mov:6,items:['herb'],spells:['sand']},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:4,hp:28,maxHp:28,mp:8,maxMp:8,att:15,def:8,agi:7,mov:5,items:['herb'],spells:['boast']},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:4,hp:18,maxHp:18,mp:14,maxMp:14,att:11,def:6,agi:12,mov:5,items:['herb'],spells:['lore']},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:4,hp:15,maxHp:15,mp:8,maxMp:8,att:13,def:5,agi:17,mov:6,canCarry:true,items:['herb'],spells:['dart']},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:3,hp:16,maxHp:16,mp:14,maxMp:14,att:8,def:5,agi:11,mov:5,items:['herb'],spells:['mend','mend_wing','cheer']}
  ]);
 }else if(qp.get('ch5')==='1'){
  start(4);
 }else if(qp.get('ch6')==='1'){
  startChapter6Siege({shortcut:true,playHornClip:false});
 }else if(qp.get('encounters')==='1'){
  const savedEnc=qp.get('fresh')==='1'?null:load();
  if(savedEnc&&qp.get('resume')==='1'){
   resumeSaved(savedEnc);
  }else{
   storyFlags={
    ...defaultStoryFlags(),
    defeatMode:explicitUrlDefeatMode||'guardian',
    tytoOpeningSeen:true,firstMeatDone:true,fallResolved:true,
    escapeComplete:true,flightUnlocked:true,kuneerAmbushResolved:true,
    greatTreeReached:true,greatTreeOpeningSeen:true,ch3Cleared:true
   };
   carriedHeroes=[
    {id:'soren',name:'Soren',cls:'BARN OWL',lv:3,exp:0,hp:19,maxHp:19,mp:7,maxMp:7,att:13,def:6,agi:8,mov:5,canRelight:true,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
    {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:3,exp:0,hp:13,maxHp:13,mp:13,maxMp:13,att:8,def:5,agi:13,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
    {id:'digger',name:'Digger',cls:'BURROWING',lv:3,exp:0,hp:17,maxHp:17,mp:7,maxMp:7,att:9,def:5,agi:12,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
    {id:'twilight',name:'Twilight',cls:'GREAT GREY',lv:3,exp:0,hp:25,maxHp:25,mp:7,maxMp:7,att:14,def:7,agi:6,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
    {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:3,exp:0,hp:16,maxHp:16,mp:12,maxMp:12,att:10,def:5,agi:11,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
    {id:'primrose',name:'Primrose',cls:'SCOUT',lv:3,exp:0,hp:14,maxHp:14,mp:7,maxMp:7,att:12,def:4,agi:15,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}}
   ];
   talkMemory=new Set();openedProps=new Set();vanishedNpcs=new Set();
   chapterIndex=2;
   const targetZk=qp.get('zone')&&WORLD_ZONES?.[qp.get('zone')]?qp.get('zone'):'treeRoots';
   const tz=WORLD_ZONES[targetZk];
   const sp=Array.isArray(tz?.start)?tz.start:[1,7];
   enterExploreZone(tz,{x:sp[0],y:sp[1],dir:1,zoneKey:targetZk});
   save();
  }
 }else if(qp.get('s2demo')==='1'){
  startS2DemoBattle();
 }else if(qp.get('skip')==='1'){
  const afterSkip=()=>{
   nodes.soren?.classList.remove('is-sleeping');
   xp={x:5,y:2};gf={...xp};
   actor('soren',xp.x,xp.y,{active:true,dir:1,heading:'right'});
   storyFlags.tytoOpeningSeen=true;nestBeat('kept');
   setHudForCutscene(false);
   if($('cutscene'))$('cutscene').hidden=true;
   exploreUI();
  };
  const sp=startPrologue();
  if(sp&&typeof sp.then==='function')sp.then(afterSkip);
  else afterSkip();
 }
}catch{}
window.startS2DemoBattle=startS2DemoBattle;
window.startChapter6Siege=startChapter6Siege;
window.openPromotionRite=openPromotionRite;
window.explorePartyList=explorePartyList;
window.promoBattleReadyFor=promoBattleReadyFor;
window.promoPortraitFor=promoPortraitFor;
window.showMidExplore=showMidExplore;
// Warm direction-specific & safe-idle frames once so transitions never flicker.
if(hasOnlinePacks){
 prefetchPack('core');
}else if(typeof setTimeout==='function'){
 setTimeout(()=>{
  for(const p of treeMotionPoses){if(hasAsset(p)){const img=new Image();img.src=asset(p);}}
  for(const p of Object.keys(DRAFT_POSE_META)){if(hasAsset(p)){const img=new Image();img.src=asset(p);}}
  for(const c of Object.values(cast)){
   const list=[
    c.token,c.flight,c.portrait,c.battle,c.battleFlare,c.battleAttack,
    c.poses?.preen,c.poses?.launch,c.poses?.land,
    c.poses?.up?.idle,...(c.poses?.up?.walk||[]),
    c.poses?.down?.idle,...(c.poses?.down?.walk||[]),
    ...(c.poses?.walk||[]),...(c.poses?.flight||[])
   ];
   for(const p of list){if(p&&hasAsset(p)){const img=new Image();img.src=asset(p);}}
  }
 },50);
}
