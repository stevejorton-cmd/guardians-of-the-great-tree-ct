import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const home=path.dirname(fileURLToPath(import.meta.url));
const read=f=>fs.readFileSync(path.join(home,f),'utf8');
const args=process.argv.slice(2);
const isOnline=args.includes('--online');

const approvedAct1Clips={
 'cutscene-tyto-storm.mp4':'docs/act-1-cutscenes/clips/01-tyto-storm.mp4',
 'cutscene-tyto-hollow.mp4':'docs/act-1-cutscenes/clips/02-tyto-inside-the-hollow.mp4',
 'cutscene-shadow-roots.mp4':'docs/act-1-cutscenes/clips/03-shadow-under-the-roots.mp4',
 'cutscene-patrol-narrows.mp4':'docs/act-1-cutscenes/clips/05-patrol-at-the-narrows.mp4',
 'cutscene-grimble-payoff.mp4':'docs/act-1-cutscenes/clips/06-grimble-payoff.mp4'
};

const strip=s=>s.replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const motionPath=path.join(home,'explore-motion.mjs');
const motionBundle=fs.existsSync(motionPath)
 ?'\nconst {DIR_VECTORS,OPPOSITE_DIR,MOTION_CONFIG,OWL_LOCOMOTION,locomotionFor,canOwlFlyNow,keyToExploreDir,createExploreInput,pressExploreDir,releaseExploreDir,clearExploreInput,chooseNextMoveDir,tryReverseSegment,computeOwlStrideFrame,pushTrailPoint,advanceCompanionTrail,CAMERA_CONFIG,createCameraRig,stepCameraLookAhead,computeCloseCameraTarget,stepSmoothCamera,createNpcWalker,tickNpcWalker,pauseNpcWalkerForTalk,resumeNpcWalker,updateNpcApproachReaction,validateNpcRoute,startNpcStoryMove,isNpcStoryMoveActive,patrolSees,contactKind,encounterBattleSetup,applyEncounterContactSetup,stepPatrolChase}=(()=>{'+strip(read('explore-motion.mjs'))+'\nreturn {DIR_VECTORS,OPPOSITE_DIR,MOTION_CONFIG,OWL_LOCOMOTION,locomotionFor,canOwlFlyNow,keyToExploreDir,createExploreInput,pressExploreDir,releaseExploreDir,clearExploreInput,chooseNextMoveDir,tryReverseSegment,computeOwlStrideFrame,pushTrailPoint,advanceCompanionTrail,CAMERA_CONFIG,createCameraRig,stepCameraLookAhead,computeCloseCameraTarget,stepSmoothCamera,createNpcWalker,tickNpcWalker,pauseNpcWalkerForTalk,resumeNpcWalker,updateNpcApproachReaction,validateNpcRoute,startNpcStoryMove,isNpcStoryMoveActive,patrolSees,contactKind,encounterBattleSetup,applyEncounterContactSetup,stepPatrolChase};})();'
 :'';
const musicPath=path.join(home,'music.mjs');
const musicBundle=fs.existsSync(musicPath)
 ?'\nconst {MUSIC_THEMES,MUSIC_THEME_LIST,MUSIC_STINGERS,MUSIC_MOTIFS,resolveThemeId,compileMotifScore,createScoreEngine}=(()=>{'+strip(read('music.mjs'))+'\nreturn {MUSIC_THEMES,MUSIC_THEME_LIST,MUSIC_STINGERS,MUSIC_MOTIFS,resolveThemeId,compileMotifScore,createScoreEngine};})();'
 :'\nconst MUSIC_THEMES={},MUSIC_THEME_LIST=[],MUSIC_STINGERS=[],MUSIC_MOTIFS=[],resolveThemeId=x=>x,compileMotifScore=()=>null,createScoreEngine=()=>({unlock(){},play(){},stop(){},setMuted(){},setVolume(){},setDucking(){},currentTheme:()=>null,isPlaying:()=>false,playStinger(){},playMotif(){}});';
const act1Path=path.join(home,'act1-scenes.mjs');
const act1Bundle=fs.existsSync(act1Path)
 ?'\nconst {ACT1_CHECKLIST,ACT1_DEFAULT_FLAGS,ACT1_DIALOGUE,ACT1_FOLIOS,ACT1_FOLIO_ORDER,ACT1_POST_ESCAPE_REVISITS,ACT1_SCENES,firstMeatErrandCount,getAct1Objective}=(()=>{'+strip(read('act1-scenes.mjs'))+'\nreturn {ACT1_CHECKLIST,ACT1_DEFAULT_FLAGS,ACT1_DIALOGUE,ACT1_FOLIOS,ACT1_FOLIO_ORDER,ACT1_POST_ESCAPE_REVISITS,ACT1_SCENES,firstMeatErrandCount,getAct1Objective};})();'
 :'\nconst ACT1_CHECKLIST=null,ACT1_DEFAULT_FLAGS={},ACT1_DIALOGUE=null,ACT1_FOLIOS=null,ACT1_FOLIO_ORDER=[],ACT1_POST_ESCAPE_REVISITS=null,ACT1_SCENES=null,firstMeatErrandCount=()=>0,getAct1Objective=()=>"";';
const act2Path=path.join(home,'act2-scenes.mjs');
const act2Bundle=fs.existsSync(act2Path)
 ?'\nconst {ACT2_CHECKLIST,ACT2_DEFAULT_FLAGS,ACT2_FOLIOS,ACT2_FOLIO_ORDER,ACT2_SCENES,getAct2Objective}=(()=>{'+strip(read('act2-scenes.mjs'))+'\nreturn {ACT2_CHECKLIST,ACT2_DEFAULT_FLAGS,ACT2_FOLIOS,ACT2_FOLIO_ORDER,ACT2_SCENES,getAct2Objective};})();'
 :'\nconst ACT2_CHECKLIST=null,ACT2_DEFAULT_FLAGS={},ACT2_FOLIOS=null,ACT2_FOLIO_ORDER=[],ACT2_SCENES=null,getAct2Objective=()=>"";';
const act3Path=path.join(home,'act3-scenes.mjs');
const act3Bundle=fs.existsSync(act3Path)
 ?'\nconst {ACT3_CHECKLIST,ACT3_DEFAULT_FLAGS,ACT3_FOLIOS,ACT3_SCENES,CHRONICLE_CARDS,EPILOGUE_SEQUENCE,SIEGE_BATTLE_TEXT,buildEpilogueChronicle,getAct3Objective}=(()=>{'+strip(read('act3-scenes.mjs'))+'\nreturn {ACT3_CHECKLIST,ACT3_DEFAULT_FLAGS,ACT3_FOLIOS,ACT3_SCENES,CHRONICLE_CARDS,EPILOGUE_SEQUENCE,SIEGE_BATTLE_TEXT,buildEpilogueChronicle,getAct3Objective};})();'
 :'\nconst ACT3_CHECKLIST=null,ACT3_DEFAULT_FLAGS={},ACT3_FOLIOS=null,ACT3_SCENES=null,CHRONICLE_CARDS=null,EPILOGUE_SEQUENCE=[],SIEGE_BATTLE_TEXT={},buildEpilogueChronicle=()=>[],getAct3Objective=()=>"";';
const bondWorldPath=path.join(home,'bond-and-world.mjs');
const bondWorldBundle=fs.existsSync(bondWorldPath)
 ?'\nconst {HEARTH_SANCTUARIES,WORLD_CONSEQUENCES,BOND_HEART_META,ALL_BOND_PAIRS_BASE,defaultWorldConsequences,ensureWorldFlags,recordWorldConsequence,getActiveConsequences,getHearthBuff,activateHearthBuff,consumeHearthBuff,applyHearthAndConsequenceBattleModifiers,bondSceneKey,recordBattleBondAdjacency,isBondRankUnlocked,getAvailableCampfireTalks,getReplayableCampfireTalks,buildBondHeartScene,BESTIARY_ENTRIES,formatDialogueHtml,formatDialoguePrefix,stripDialogueMarkup,ensurePersonalQuestFlags,getPersonalQuestState,isOtulissaQuestMissed,canOfferPersonalQuest,offerPersonalQuest,activatePersonalQuest,markPersonalQuestMissed,completePersonalQuest,listPersonalQuestObjectives,dropTableKeyForBattle,rollBattleDrops,applyMaterialDrops,parseTrialReward,awardTrialMaterialRewards,plusAccessoryId,buildPlusAccessory,allForgeAccessories,canCraftRecipe,craftRecipe,NG_PLUS_SLOT_SUFFIX,ngPlusSlotKey,buildNewGamePlusState,scaleEnemyStatsForNgPlus,takeNgPlusCallback,injectNgPlusCallback,previousPromotionLabel,startNewGamePlusInStorage}=(()=>{'+strip(read('bond-and-world.mjs'))+'\nreturn {HEARTH_SANCTUARIES,WORLD_CONSEQUENCES,BOND_HEART_META,ALL_BOND_PAIRS_BASE,defaultWorldConsequences,ensureWorldFlags,recordWorldConsequence,getActiveConsequences,getHearthBuff,activateHearthBuff,consumeHearthBuff,applyHearthAndConsequenceBattleModifiers,bondSceneKey,recordBattleBondAdjacency,isBondRankUnlocked,getAvailableCampfireTalks,getReplayableCampfireTalks,buildBondHeartScene,BESTIARY_ENTRIES,formatDialogueHtml,formatDialoguePrefix,stripDialogueMarkup,ensurePersonalQuestFlags,getPersonalQuestState,isOtulissaQuestMissed,canOfferPersonalQuest,offerPersonalQuest,activatePersonalQuest,markPersonalQuestMissed,completePersonalQuest,listPersonalQuestObjectives,dropTableKeyForBattle,rollBattleDrops,applyMaterialDrops,parseTrialReward,awardTrialMaterialRewards,plusAccessoryId,buildPlusAccessory,allForgeAccessories,canCraftRecipe,craftRecipe,NG_PLUS_SLOT_SUFFIX,ngPlusSlotKey,buildNewGamePlusState,scaleEnemyStatsForNgPlus,takeNgPlusCallback,injectNgPlusCallback,previousPromotionLabel,startNewGamePlusInStorage};})();'
 :'\nconst HEARTH_SANCTUARIES={},WORLD_CONSEQUENCES={},BOND_HEART_META={},ALL_BOND_PAIRS_BASE=[],defaultWorldConsequences=()=>({}),ensureWorldFlags=()=>{},recordWorldConsequence=()=>({newlyRecorded:false,spec:null}),getActiveConsequences=()=>[],getHearthBuff=()=>null,activateHearthBuff=()=>null,consumeHearthBuff=()=>null,applyHearthAndConsequenceBattleModifiers=()=>[],bondSceneKey=(a,b)=>a+":"+b,recordBattleBondAdjacency=()=>[],isBondRankUnlocked=()=>false,getAvailableCampfireTalks=()=>[],getReplayableCampfireTalks=()=>[],buildBondHeartScene=()=>[],BESTIARY_ENTRIES={},formatDialogueHtml=s=>String(s??""),formatDialoguePrefix=(s,n)=>Array.from(String(s??"")).slice(0,n).join(""),stripDialogueMarkup=s=>String(s??""),ensurePersonalQuestFlags=f=>f,getPersonalQuestState=()=>"none",isOtulissaQuestMissed=()=>false,canOfferPersonalQuest=()=>false,offerPersonalQuest=()=>"offered",activatePersonalQuest=()=>"active",markPersonalQuestMissed=()=>"missed",completePersonalQuest=()=>({}),listPersonalQuestObjectives=()=>[],dropTableKeyForBattle=()=>"st_aegolius",rollBattleDrops=()=>[],applyMaterialDrops=()=>[],parseTrialReward=()=>null,awardTrialMaterialRewards=()=>[],plusAccessoryId=id=>id+"_plus",buildPlusAccessory=a=>a,allForgeAccessories=()=>({}),canCraftRecipe=()=>false,craftRecipe=()=>({ok:false}),NG_PLUS_SLOT_SUFFIX="-ngplus",ngPlusSlotKey=k=>k+"-ngplus",buildNewGamePlusState=()=>({storyFlags:{}}),scaleEnemyStatsForNgPlus=s=>s,takeNgPlusCallback=()=>null,injectNgPlusCallback=l=>l,previousPromotionLabel=()=>null,startNewGamePlusInStorage=()=>({ok:false});';
const encountersV6Path=path.join(home,'encounters-v6.mjs');
const encountersV6Bundle=fs.existsSync(encountersV6Path)
 ?'\nconst {ENCOUNTERS_V6,PARLIAMENT_TRIALS}=(()=>{'+strip(read('encounters-v6.mjs'))+'\nreturn {ENCOUNTERS_V6,PARLIAMENT_TRIALS};})();'
 :'\nconst ENCOUNTERS_V6=[],PARLIAMENT_TRIALS={trials:[]};';
const questsV6Path=path.join(home,'quests-v6.mjs');
const questsV6Bundle=fs.existsSync(questsV6Path)
 ?'\nconst {QUEST_ORDER,QUESTS,QUEST_BATTLE_NOTES,HEARTH_AND_STAR_UNLOCK_LINE}=(()=>{'+strip(read('quests-v6.mjs'))+'\nreturn {QUEST_ORDER,QUESTS,QUEST_BATTLE_NOTES,HEARTH_AND_STAR_UNLOCK_LINE};})();'
 :'\nconst QUEST_ORDER=[],QUESTS={},QUEST_BATTLE_NOTES={},HEARTH_AND_STAR_UNLOCK_LINE=null;';
const promotionsV6Path=path.join(home,'promotions-v6.mjs');
const promotionsV6Bundle=fs.existsSync(promotionsV6Path)
 ?'\nconst {PROMOTION_LEVEL,PROMOTION_TECHNIQUES,PROMOTIONS,SECRET_ITEMS,PROMOTION_RITE}=(()=>{'+strip(read('promotions-v6.mjs'))+'\nreturn {PROMOTION_LEVEL,PROMOTION_TECHNIQUES,PROMOTIONS,SECRET_ITEMS,PROMOTION_RITE};})();'
 :'\nconst PROMOTION_LEVEL=7,PROMOTION_TECHNIQUES={},PROMOTIONS={},SECRET_ITEMS={},PROMOTION_RITE={};';
const bondsV6Path=path.join(home,'bonds-v6.mjs');
const bondsV6Bundle=fs.existsSync(bondsV6Path)
 ?'\nconst {BOND_PAIRS_V6,BOND_PROGRESS,BOND_SCENES_V6,TRIPLE_TECHS_V6}=(()=>{'+strip(read('bonds-v6.mjs'))+'\nreturn {BOND_PAIRS_V6,BOND_PROGRESS,BOND_SCENES_V6,TRIPLE_TECHS_V6};})();'
 :'\nconst BOND_PAIRS_V6=[],BOND_PROGRESS={rankB:6,rankA:12},BOND_SCENES_V6={},TRIPLE_TECHS_V6={};';
const forgeFinaleV6Path=path.join(home,'forge-and-finale-v6.mjs');
const forgeFinaleV6Bundle=fs.existsSync(forgeFinaleV6Path)
 ?'\nconst {MATERIALS,DROP_TABLES,FORGE_ACCESSORIES,RECIPES,FORGE_LINES,LEITMOTIFS,NG_PLUS}=(()=>{'+strip(read('forge-and-finale-v6.mjs'))+'\nreturn {MATERIALS,DROP_TABLES,FORGE_ACCESSORIES,RECIPES,FORGE_LINES,LEITMOTIFS,NG_PLUS};})();'
 :'\nconst MATERIALS={},DROP_TABLES={},FORGE_ACCESSORIES={},RECIPES=[],FORGE_LINES={},LEITMOTIFS={},NG_PLUS={};';
const ctBattlePath=path.join(home,'ct-battle.mjs');
const ctBattleBundle=fs.existsSync(ctBattlePath)
 ?'\nconst {CT_TECHS,CT_DUAL_TECHS,CT_TRIPLE_TECHS,CT_ITEMS,selectActiveTrio,createCtBattle,livingHeroes,livingEnemies,livingCombatEnemies,activeBraziers,readyHeroes,targetsInArea,availableDualTechsFor,availableTripleTechsFor,executeHeroAction,tickAtb,awardCtBattleExp,gradeCtTrial}=(()=>{'+strip(read('ct-battle.mjs'))+'\nreturn {CT_TECHS,CT_DUAL_TECHS,CT_TRIPLE_TECHS,CT_ITEMS,selectActiveTrio,createCtBattle,livingHeroes,livingEnemies,livingCombatEnemies,activeBraziers,readyHeroes,targetsInArea,availableDualTechsFor,availableTripleTechsFor,executeHeroAction,tickAtb,awardCtBattleExp,gradeCtTrial};})();'
 :'';
const js='(()=>{\n'+strip(read('intro.mjs'))+encountersV6Bundle+questsV6Bundle+promotionsV6Bundle+bondsV6Bundle+forgeFinaleV6Bundle+'\nconst {chapters,chapter,chapter5,prologue,tytoBough,tytoWest,tytoFloor,tytoScuffle,LEGACY_TYTO_SCUFFLE_MAPS,campBetweenChapters,cast,castOf,ENEMY_ARCHETYPES,POSE_META,ZONE_OBJECTS,WORLD_ZONES,WORLD_STRIPS,GEAR_ANCHORS,GRIP_CLAW_RIG,GEAR_LAYER_PREFIX,GEAR_LAYER_TINT,resolveGearLayer,resolveDialoguePortrait,FORGE_REWARD_ICONS,ARC_BATTLES:_BASE_ARC_BATTLES,SIEGE_BATTLES,ENCOUNTER_BATTLES,TRIAL_BATTLES,QUEST_BATTLES,fgObjects,OUTDOOR_SEAMS,ACCESSORIES,CHAW_TRAINING,CHAW_MILESTONES}=(()=>{'+strip(read('chapter.mjs'))+'\nreturn {chapters,chapter,chapter5,prologue,tytoBough,tytoWest,tytoFloor,tytoScuffle,LEGACY_TYTO_SCUFFLE_MAPS,campBetweenChapters,cast,castOf,ENEMY_ARCHETYPES,POSE_META,ZONE_OBJECTS,WORLD_ZONES,WORLD_STRIPS,GEAR_ANCHORS,GRIP_CLAW_RIG,GEAR_LAYER_PREFIX,GEAR_LAYER_TINT,resolveGearLayer,resolveDialoguePortrait,FORGE_REWARD_ICONS,ARC_BATTLES,SIEGE_BATTLES,ENCOUNTER_BATTLES,TRIAL_BATTLES,QUEST_BATTLES,fgObjects,OUTDOOR_SEAMS,ACCESSORIES,CHAW_TRAINING,CHAW_MILESTONES}})();'+act1Bundle+act2Bundle+act3Bundle+bondWorldBundle+musicBundle+motionBundle+ctBattleBundle+'\nconst {createBattle,activeUnit,reachable,passOverTiles,pathTo,legalPathBetween,carryDropTiles,carryRoutes,lineTilesFor,commandsAt,techniquesAt,dualTechsAt,act,traversable,canPass,canStop,effectiveDefeatMode,landEffect,landEffectForUnit,fleckTiles,isInFleckField,isUnitFlecked,fleckPenaltyForUnit,unit,alive,isGrounded,dist,SPELLS,TECHNIQUES,DUAL_TECHS,TRIPLE_TECHS,QUAD_TECHS,ITEMS,predictCombat,predictEnemyIntent,strikeThreat,TRIAL_GRADE_RANK,compareTrialGrades,bestTrialGrade,gradeTrial}=(()=>{'+strip(read('engine.mjs'))+'\nreturn {createBattle,activeUnit,reachable,passOverTiles,pathTo,legalPathBetween,carryDropTiles,carryRoutes,lineTilesFor,commandsAt,techniquesAt,dualTechsAt,act,traversable,canPass,canStop,effectiveDefeatMode,landEffect,landEffectForUnit,fleckTiles,isInFleckField,isUnitFlecked,fleckPenaltyForUnit,unit,alive,isGrounded,dist,SPELLS,TECHNIQUES,DUAL_TECHS,TRIPLE_TECHS,QUAD_TECHS,ITEMS,predictCombat,predictEnemyIntent,strikeThreat,TRIAL_GRADE_RANK,compareTrialGrades,bestTrialGrade,gradeTrial}})();\n'+read('app.mjs').replace(/^import .*\n/gm,'')+'\n})();';

if(!isOnline){
 const media=Object.fromEntries(fs.readdirSync(path.join(home,'assets')).filter(x=>x.endsWith('.webp')).map(f=>[f,'data:image/webp;base64,'+fs.readFileSync(path.join(home,'assets',f)).toString('base64')]));
 for(const [key,rel] of Object.entries(approvedAct1Clips)){
  const clipPath=path.join(home,rel);
  if(fs.existsSync(clipPath))media[key]='data:video/mp4;base64,'+fs.readFileSync(clipPath).toString('base64');
 }
 for(const f of fs.readdirSync(path.join(home,'assets')).filter(x=>x.startsWith('cutscene-')&&x.endsWith('.mp4')).sort()){
  if(!media[f])media[f]='data:video/mp4;base64,'+fs.readFileSync(path.join(home,'assets',f)).toString('base64');
 }
 const introFile=path.join(home,'assets','intro-tyto.mp4');
 if(!media['cutscene-tyto-storm.mp4']&&fs.existsSync(introFile))media['intro-tyto.mp4']='data:video/mp4;base64,'+fs.readFileSync(introFile).toString('base64');
 const css=read('style.css').replaceAll('./assets/canyon.webp',media['canyon.webp']);
 const app=read('index.html').replace('<link rel="stylesheet" href="./style.css">','<style>'+css+'</style>').replace('<script type="module" src="./app.mjs"></script>',()=>'<script>globalThis.OWL_ASSETS='+JSON.stringify(media)+';</script><script>'+js.replaceAll('</script','<\\/script')+'</script>');
 fs.writeFileSync(path.resolve(process.argv[2]||path.join(home,'Guardians-Chrono-Edition.html')),app);
}else{
 const outIdx=args.indexOf('--out');
 const distDir=path.resolve(outIdx>=0&&args[outIdx+1]?args[outIdx+1]:path.join(home,'dist'));
 const hash8=buf=>crypto.createHash('sha256').update(buf).digest('hex').slice(0,8);
 const packCfg=JSON.parse(read('packs.config.json'));
 const validPacks=new Set(packCfg.validPacks||['core','shared','act1','act2','great-tree','siege']);
 const keyToPack=new Map();
 for(const [packName,keys] of Object.entries(packCfg.packs||{})){
  if(!validPacks.has(packName))throw new Error('Unknown pack in packs.config.json: '+packName);
  for(const k of keys){
   if(keyToPack.has(k))throw new Error('Duplicate asset key in packs.config.json: '+k);
   keyToPack.set(k,packName);
  }
 }

 fs.rmSync(distDir,{recursive:true,force:true});
 fs.mkdirSync(path.join(distDir,'assets'),{recursive:true});
 for(const p of validPacks)fs.mkdirSync(path.join(distDir,'assets',p),{recursive:true});

 const packsManifest={};
 const packStats=Object.fromEntries([...validPacks].map(p=>[p,{files:0,bytes:0}]));

 const emitAsset=(key,srcPath,type,isVideo)=>{
  const pack=keyToPack.get(key);
  if(!pack)throw new Error('Asset key missing from packs.config.json: '+key);
  const ext=path.extname(key);
  const stem=path.basename(key,ext);
  const packDir=path.join(distDir,'assets',pack);
  let bytesBuf;
  if(isVideo){
   const tmpOut=path.join(packDir,`${stem}.faststart.tmp${ext}`);
   execFileSync('ffmpeg',['-y','-loglevel','error','-i',srcPath,'-c','copy','-movflags','+faststart',tmpOut],{stdio:'inherit'});
   bytesBuf=fs.readFileSync(tmpOut);
   const h=hash8(bytesBuf);
   const hashedName=`${stem}.${h}${ext}`;
   fs.renameSync(tmpOut,path.join(packDir,hashedName));
   packsManifest[key]={pack,url:`./assets/${pack}/${hashedName}`,type};
  }else{
   bytesBuf=fs.readFileSync(srcPath);
   const h=hash8(bytesBuf);
   const hashedName=`${stem}.${h}${ext}`;
   fs.writeFileSync(path.join(packDir,hashedName),bytesBuf);
   packsManifest[key]={pack,url:`./assets/${pack}/${hashedName}`,type};
  }
  packStats[pack].files++;
  packStats[pack].bytes+=bytesBuf.length;
 };

 const webpFiles=fs.readdirSync(path.join(home,'assets')).filter(x=>x.endsWith('.webp')).sort();
 for(const f of webpFiles){
  emitAsset(f,path.join(home,'assets',f),'image/webp',false);
 }
 for(const [key,rel] of Object.entries(approvedAct1Clips)){
  const clipPath=path.join(home,rel);
  if(fs.existsSync(clipPath))emitAsset(key,clipPath,'video/mp4',true);
 }
 const assetClipFiles=fs.readdirSync(path.join(home,'assets')).filter(x=>x.startsWith('cutscene-')&&x.endsWith('.mp4')).sort();
 for(const f of assetClipFiles){
  if(!packsManifest[f])emitAsset(f,path.join(home,'assets',f),'video/mp4',false);
 }
 const introFile=path.join(home,'assets','intro-tyto.mp4');
 if(!packsManifest['cutscene-tyto-storm.mp4']&&fs.existsSync(introFile)){
  emitAsset('intro-tyto.mp4',introFile,'video/mp4',true);
 }

 const packsJsonStr=JSON.stringify(packsManifest,null,2)+'\n';
 fs.writeFileSync(path.join(distDir,'packs.json'),packsJsonStr);

 const canyonUrl=packsManifest['canyon.webp']?.url||'./assets/canyon.webp';
 const cssText=read('style.css').replaceAll('./assets/canyon.webp',canyonUrl);
 const cssHash=hash8(Buffer.from(cssText,'utf8'));
 const cssName=`style.${cssHash}.css`;
 fs.writeFileSync(path.join(distDir,cssName),cssText);

 const jsBuf=Buffer.from(js,'utf8');
 const jsHash=hash8(jsBuf);
 const jsName=`app.${jsHash}.js`;
 fs.writeFileSync(path.join(distDir,jsName),jsBuf);

 const onlineHtml=read('index.html')
  .replace('<link rel="stylesheet" href="./style.css">',`<link rel="stylesheet" href="./${cssName}">`)
  .replace('<script type="module" src="./app.mjs"></script>',()=>`<script>globalThis.OWL_ONLINE=true;globalThis.OWL_PACKS=${JSON.stringify(packsManifest)};</script><script src="./${jsName}"></script>`);
 fs.writeFileSync(path.join(distDir,'index.html'),onlineHtml);

 const headers=[
  '/assets/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
  '/index.html',
  '  Cache-Control: no-cache',
  '',
  '/packs.json',
  '  Cache-Control: no-cache',
  ''
 ].join('\n');
 fs.writeFileSync(path.join(distDir,'_headers'),headers);

 console.log('Online build written to',distDir);
 for(const [p,st] of Object.entries(packStats)){
  console.log(`  pack ${p.padEnd(10)}: ${String(st.files).padStart(3)} files, ${(st.bytes/1024/1024).toFixed(2)} MB`);
 }
}
