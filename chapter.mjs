import {ENCOUNTERS_V6,PARLIAMENT_TRIALS} from './encounters-v6.mjs';
import {QUESTS} from './quests-v6.mjs';
import {FORGE_ACCESSORIES} from './forge-and-finale-v6.mjs';
const PLITH_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><ellipse cx="60" cy="96" rx="42" ry="12" fill="#26232F" opacity=".25"/><path d="M26 84 C20 68 38 56 62 56 C86 56 98 68 92 84 C86 98 34 98 26 84 Z" fill="#e89a9a" stroke="#26232F" stroke-width="5"/><path d="M35 72 C32 58 46 48 64 48 C82 48 88 58 82 70 C74 82 42 82 35 72 Z" fill="#f2b8b5" stroke="#26232F" stroke-width="5"/><path d="M44 52 C42 36 52 24 66 24 C78 24 84 36 78 48 C72 58 50 58 44 52 Z" fill="#f5c6c2" stroke="#26232F" stroke-width="5"/><path d="M53 40 C58 44 65 44 70 40" stroke="#26232F" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M52 34 Q55 31 58 34 M65 34 Q68 31 71 34" stroke="#594148" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>');
const CROW_READY_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g transform="translate(160 0) scale(-1 1)"><path d="M72 114 L126 132 L114 110 Z" fill="#1e2433" stroke="#121622" stroke-width="4"/><path d="M48 66 C48 42 74 36 92 48 C114 64 126 92 108 112 C90 128 54 116 48 86 Z" fill="#283147" stroke="#121622" stroke-width="5"/><path d="M68 62 C90 66 112 88 122 114 C96 112 72 98 64 78 Z" fill="#3a4766" stroke="#121622" stroke-width="4"/><path d="M42 46 C44 30 68 28 76 44 C82 56 68 68 50 62 Z" fill="#232a3d" stroke="#121622" stroke-width="5"/><path d="M46 48 L14 54 L44 60 Z" fill="#525866" stroke="#121622" stroke-width="4" stroke-linejoin="round"/><circle cx="56" cy="46" r="5.5" fill="#fff3b0"/><circle cx="55" cy="46" r="2.8" fill="#121622"/><path d="M70 116 L66 138 M66 138 L52 142 M66 138 L78 142 M88 116 L88 138 M88 138 L76 142 M88 138 L100 142" stroke="#363945" stroke-width="4.5" stroke-linecap="round"/></g></svg>');
const CROW_ATK_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160"><g transform="translate(180 0) scale(-1 1)"><path d="M74 62 C52 24 22 14 10 26 C24 46 48 64 72 72 Z" fill="#2f3a54" stroke="#121622" stroke-width="4.5"/><path d="M88 64 C116 18 156 16 170 36 C152 60 124 76 92 78 Z" fill="#3b4869" stroke="#121622" stroke-width="4.5"/><path d="M52 72 C60 54 92 52 106 72 C116 92 98 118 72 114 C52 110 44 90 52 72 Z" fill="#262e42" stroke="#121622" stroke-width="5"/><path d="M44 54 C46 38 72 36 80 52 C84 62 68 74 52 68 Z" fill="#202738" stroke="#121622" stroke-width="5"/><path d="M46 54 L10 56 L46 66 Z" fill="#5b6273" stroke="#121622" stroke-width="4" stroke-linejoin="round"/><circle cx="56" cy="52" r="5.5" fill="#ffdf70"/><circle cx="55" cy="52" r="2.8" fill="#121622"/><path d="M64 110 L40 128 M84 114 L64 134" stroke="#363945" stroke-width="4.5" stroke-linecap="round"/></g></svg>');
const PUFFIN_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><ellipse cx="60" cy="102" rx="34" ry="9" fill="#182030" opacity=".28"/><path d="M36 62 C36 44 48 36 62 36 C78 36 90 52 90 74 C90 92 76 98 58 98 C42 98 36 84 36 62 Z" fill="#232938" stroke="#16141F" stroke-width="4.5"/><path d="M44 64 C44 52 54 48 64 52 C72 58 74 86 60 94 C48 94 44 82 44 64 Z" fill="#fffaf2"/><path d="M36 44 C36 26 52 20 66 24 C78 28 82 44 74 54 C64 62 42 58 36 44 Z" fill="#232938" stroke="#16141F" stroke-width="4.5"/><path d="M42 42 C42 30 56 28 66 34 C72 40 68 52 56 54 C46 54 42 48 42 42 Z" fill="#ebe7e1"/><path d="M42 42 L18 46 L42 54 Z" fill="#ff783b" stroke="#16141F" stroke-width="3.5" stroke-linejoin="round"/><path d="M31 44 L31 52" stroke="#ffd24a" stroke-width="3"/><circle cx="52" cy="39" r="4" fill="#16141F"/><circle cx="51" cy="38" r="1.4" fill="#fff"/><path d="M46 96 L38 106 L52 106 Z M70 96 L64 106 L78 106 Z" fill="#ff783b" stroke="#16141F" stroke-width="2.5"/></svg>');
const fourWay=(id)=>({
 up:{idle:`${id}-up-idle.webp`,walk:[`${id}-up-walk1.webp`,`${id}-up-walk2.webp`]},
 down:{idle:`${id}-down-idle.webp`,walk:[`${id}-down-walk1.webp`,`${id}-down-walk2.webp`]}
});
const tokenPoses=(id,tok)=>({
 idle:tok,preen:tok,walk:[tok,tok],launch:tok,flight:[tok,tok],land:tok,...fourWay(id)
});
export const cast={
 soren:{name:'Soren',cls:'BARN OWL',color:'#edb375',title:'Barn owl',sprite:'soren-idle.webp',flight:'soren-flap1.webp',portrait:'soren-portrait.webp',token:'soren-idle.webp',battle:'battle-soren-ready.webp',battleFlare:'battle-soren-flare.webp',battleWindup:'battle-soren-flare.webp',battleAttack:'battle-soren-attack.webp',battleHurt:'battle-soren-hurt.webp',battleVictory:'battle-soren-victory.webp',battleSkill:'battle-soren-gust.webp',facing:'left',voice:435,
  poses:{idle:'soren-idle.webp',preen:'soren-preen.webp',walk:['soren-walk1.webp','soren-walk2.webp'],launch:'soren-launch.webp',flight:['soren-flap1.webp','soren-flap2.webp'],land:'soren-land.webp',
   safeIdle:['soren-idle-neutral.webp','soren-idle-blink.webp','soren-idle-listen.webp','soren-idle-stretch.webp'],
   perch:['soren-perch-neutral.webp','soren-perch-brace.webp','soren-perch-regrip.webp','soren-perch-settle.webp'],
   ...fourWay('soren')}},
 gylfie:{name:'Gylfie',cls:'ELF OWL',color:'#e6d89e',title:'Elf owl',sprite:'gylfie-idle.webp',flight:'gylfie-flap1.webp',portrait:'gylfie-portrait.webp',token:'gylfie-idle.webp',battle:'battle-gylfie-ready.webp',battleAttack:'battle-gylfie-attack.webp',battleHurt:'battle-gylfie-hurt.webp',battleVictory:'battle-gylfie-victory.webp',battleSkill:'battle-gylfie-echo.webp',facing:'left',voice:635,
  poses:{idle:'gylfie-idle.webp',preen:'gylfie-preen.webp',walk:['gylfie-walk1.webp','gylfie-walk2.webp'],launch:'gylfie-launch.webp',flight:['gylfie-flap1.webp','gylfie-flap2.webp'],land:'gylfie-land.webp',
   safeIdle:['gylfie-idle-neutral.webp','gylfie-idle-blink.webp','gylfie-idle-tilt.webp','gylfie-idle-preen.webp'],
   bank:['gylfie-bank-glide.webp','gylfie-bank-bank.webp','gylfie-bank-brake.webp','gylfie-bank-settle.webp'],
   ...fourWay('gylfie')}},
 twilight:{name:'Twilight',cls:'GREAT GREY',color:'#a8b9ba',title:'Great Grey owl',sprite:'twilight-idle.webp',flight:'twilight-flap1.webp',bust:'twilight-bust.webp',portrait:'twilight-bust.webp',token:'twilight-idle.webp',battle:'battle-twilight-ready.webp',battleWindup:'battle-twilight-windup.webp',battleLaunch:'battle-twilight-launch.webp',battleAttack:'battle-twilight-attack.webp',battleRecover:'battle-twilight-recover.webp',battleHurt:'battle-twilight-hurt.webp',battleVictory:'battle-twilight-victory.webp',battleSkill:'battle-twilight-skill.webp',facing:'left',voice:215,
  poses:{idle:'twilight-idle.webp',preen:'twilight-preen.webp',walk:['twilight-walk1.webp','twilight-walk2.webp'],launch:'twilight-launch.webp',flight:['twilight-flap1.webp','twilight-flap2.webp'],land:'twilight-land.webp',...fourWay('twilight')}},
 digger:{name:'Digger',cls:'BURROWING',color:'#d5c0ab',title:'Burrowing owl',sprite:'digger-idle.webp',flight:'digger-flap1.webp',bust:'digger-bust.webp',portrait:'digger-bust.webp',token:'digger-idle.webp',battle:'battle-digger-ready.webp',battleWindup:'battle-digger-windup.webp',battleLaunch:'battle-digger-launch.webp',battleAttack:'battle-digger-attack.webp',battleRecover:'battle-digger-recover.webp',battleHurt:'battle-digger-hurt.webp',battleVictory:'battle-digger-victory.webp',battleSkill:'battle-digger-skill.webp',facing:'left',voice:525,
  poses:{idle:'digger-idle.webp',preen:'digger-preen.webp',walk:['digger-walk1.webp','digger-walk2.webp'],launch:'digger-launch.webp',flight:['digger-flap1.webp','digger-flap2.webp'],land:'digger-land.webp',...fourWay('digger')}},
 plithiver:{name:'Mrs. Plithiver',cls:'NEST-MAID',color:'#f2b8b5',title:'Blind Snake',sprite:'plithiver-idle.webp',flight:'plithiver-idle.webp',portrait:'sprite-plithiver.webp',token:'sprite-plithiver.webp',battle:'sprite-plithiver.webp',battleAttack:'sprite-plithiver.webp',facing:'left',voice:590,
  poses:{idle:'plithiver-idle.webp',walk:['plithiver-slither1.webp','plithiver-slither2.webp'],listen:'plithiver-listen.webp'}},
 noctus:{name:'Noctus',cls:'FATHER',color:'#edb375',title:'Barn Owl Father',sprite:'noctus-idle.webp',flight:'noctus-flap1.webp',portrait:'noctus-portrait.webp',token:'token-noctus.webp',facing:'left',voice:330,
  poses:{idle:'noctus-idle.webp',preen:'noctus-preen.webp',walk:['noctus-walk1.webp','noctus-idle.webp','noctus-walk2.webp','noctus-idle.webp'],launch:'noctus-launch.webp',flight:['noctus-flap1.webp'],land:'noctus-land.webp',...fourWay('noctus')}},
 marella:{name:'Marella',cls:'MOTHER',color:'#f4cf9c',title:'Barn Owl Mother',sprite:'marella-idle.webp',flight:'marella-flap1.webp',portrait:'marella-portrait.webp',token:'token-marella.webp',facing:'left',voice:490,
  poses:{idle:'marella-idle.webp',preen:'marella-preen.webp',walk:['marella-walk1.webp','marella-idle.webp','marella-walk2.webp','marella-idle.webp'],launch:'marella-launch.webp',flight:['marella-flap1.webp'],land:'marella-land.webp',...fourWay('marella')}},
 eglantine:{name:'Eglantine',cls:'HEALER',color:'#fff4e3',title:'Barn Owlet',sprite:'eglantine-idle.webp',flight:'eglantine-flap1.webp',bust:'eglantine-bust.webp',portrait:'eglantine-bust.webp',token:'eglantine-idle.webp',battle:'battle-eglantine-ready.webp',battleWindup:'battle-eglantine-windup.webp',battleLaunch:'battle-eglantine-launch.webp',battleAttack:'battle-eglantine-attack.webp',battleRecover:'battle-eglantine-recover.webp',battleHurt:'battle-eglantine-hurt.webp',battleVictory:'battle-eglantine-victory.webp',battleSkill:'battle-eglantine-skill.webp',facing:'left',voice:660,
  poses:{idle:'eglantine-idle.webp',preen:'eglantine-preen.webp',walk:['eglantine-walk1.webp','eglantine-walk2.webp'],launch:'eglantine-launch.webp',flight:['eglantine-flap1.webp','eglantine-flap2.webp'],land:'eglantine-land.webp',...fourWay('eglantine')}},
 kludd:{name:'Kludd',cls:'BROTHER',color:'#d18d62',title:'Older Brother',groundedOnly:true,sprite:'kludd-idle.webp',flight:'kludd-hop.webp',portrait:'kludd-portrait.webp',token:'token-kludd.webp',facing:'left',voice:360,
  poses:{idle:'kludd-idle.webp',crouch:'kludd-crouch.webp',threat:'kludd-threat.webp',walk:['kludd-walk1.webp','kludd-idle.webp','kludd-walk2.webp','kludd-idle.webp'],hop:'kludd-hop.webp',...fourWay('kludd')}},
 guard:{name:'Patrol Guard',cls:'PATROL',color:'#eea493',title:'St. Aegolius',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:260,
  poses:{idle:'guard-idle.webp',preen:'guard-preen.webp',walk:['guard-walk1.webp','guard-walk2.webp'],launch:'guard-launch.webp',flight:['guard-flap1.webp','guard-flap2.webp'],land:'guard-land.webp',...fourWay('guard')}},
 raider:{name:'Desert Scout',cls:'SCOUT',color:'#eea493',title:'Kuneer Raider',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:285,
  poses:{idle:'guard-idle.webp',preen:'guard-preen.webp',walk:['guard-walk1.webp','guard-walk2.webp'],launch:'guard-launch.webp',flight:['guard-flap1.webp','guard-flap2.webp'],land:'guard-land.webp',...fourWay('guard')}},
 jutt:{name:'Jutt',cls:'SENTRY',color:'#ffb28c',title:'Twin Sentry',sprite:'jutt-idle.webp',flight:'jutt-idle.webp',bust:'jutt-portrait.webp',portrait:'jutt-portrait.webp',token:'guard-idle.webp',battle:'battle-jutt-ready.webp',battleAttack:'battle-jutt-ready.webp',facing:'left',voice:245,
  poses:{idle:'jutt-idle.webp',walk:['jutt-walk1.webp','jutt-walk2.webp'],...fourWay('jutt')}},
 jatt:{name:'Jatt',cls:'LEADER',color:'#ff8e86',title:'Raider Leader',sprite:'jatt-idle.webp',flight:'jatt-idle.webp',bust:'jatt-portrait.webp',portrait:'jatt-portrait.webp',token:'guard-idle.webp',battle:'battle-jatt-ready.webp',battleAttack:'battle-jatt-ready.webp',facing:'left',voice:225,
  poses:{idle:'jatt-idle.webp',walk:['jatt-walk1.webp','jatt-walk2.webp'],...fourWay('jatt')}},
 grimble:{name:'Grimble',cls:'MENTOR',color:'#d6c4a4',title:'Boreal Owl',sprite:'grimble-idle.webp',flight:'grimble-flap1.webp',portrait:'grimble-portrait.webp',token:'token-grimble.webp',battle:'battle-grimble-ready.webp',battleAttack:'battle-grimble-attack.webp',battleFall:'battle-grimble-fall.webp',facing:'left',voice:295,
  poses:{idle:'grimble-idle.webp',preen:'grimble-preen.webp',walk:['grimble-walk1.webp','grimble-idle.webp','grimble-walk2.webp','grimble-idle.webp'],launch:'grimble-launch.webp',flight:['grimble-flap1.webp'],land:'grimble-land.webp',...fourWay('grimble')}},
 brother:{name:'Brother Barnabus',cls:'GLAUXIAN',color:'#a8b9ba',title:'Glauxian Brother',sprite:'barnabus-idle.webp',flight:'barnabus-idle.webp',bust:'barnabus-portrait.webp',portrait:'barnabus-portrait.webp',token:'barnabus-idle.webp',battle:'barnabus-idle.webp',battleAttack:'barnabus-idle.webp',facing:'left',voice:305,
  poses:{idle:'barnabus-idle.webp',walk:['barnabus-walk1.webp','barnabus-walk2.webp'],...fourWay('barnabus')}},
 traveler:{name:'Desert Wren',cls:'SCOUT',color:'#e6d89e',title:'Kuneer Local',sprite:'desert-wren-token.webp',flight:'desert-wren-token.webp',portrait:'desert-wren-portrait.webp',token:'desert-wren-token.webp',facing:'left',voice:690},
 otulissa:{name:'Otulissa',cls:'SCHOLAR',color:'#c9a987',title:'Spotted Owl',sprite:'otulissa-idle.webp',flight:'otulissa-flap1.webp',bust:'otulissa-bust.webp',portrait:'otulissa-bust.webp',token:'otulissa-idle.webp',battle:'battle-otulissa-ready.webp',battleWindup:'battle-otulissa-windup.webp',battleLaunch:'battle-otulissa-launch.webp',battleAttack:'battle-otulissa-attack.webp',battleRecover:'battle-otulissa-recover.webp',battleHurt:'battle-otulissa-hurt.webp',battleVictory:'battle-otulissa-victory.webp',battleSkill:'battle-otulissa-skill.webp',facing:'left',voice:480,
  poses:{idle:'otulissa-idle.webp',preen:'otulissa-preen.webp',walk:['otulissa-walk1.webp','otulissa-walk2.webp'],launch:'otulissa-launch.webp',flight:['otulissa-flap1.webp','otulissa-flap2.webp'],land:'otulissa-land.webp',...fourWay('otulissa')}},
 primrose:{name:'Primrose',cls:'SCOUT',color:'#f0c892',title:'Northern Pygmy',sprite:'primrose-idle.webp',flight:'primrose-flap1.webp',bust:'primrose-bust.webp',portrait:'primrose-bust.webp',token:'primrose-idle.webp',battle:'battle-primrose-ready.webp',battleWindup:'battle-primrose-windup.webp',battleLaunch:'battle-primrose-launch.webp',battleAttack:'battle-primrose-attack.webp',battleRecover:'battle-primrose-recover.webp',battleHurt:'battle-primrose-hurt.webp',battleVictory:'battle-primrose-victory.webp',battleSkill:'battle-primrose-skill.webp',facing:'left',voice:675,
  poses:{idle:'primrose-idle.webp',preen:'primrose-preen.webp',walk:['primrose-walk1.webp','primrose-walk2.webp'],launch:'primrose-launch.webp',flight:['primrose-flap1.webp','primrose-flap2.webp'],land:'primrose-land.webp',...fourWay('primrose')}},
 ezylryb:{name:'Ezylryb',cls:'MENTOR',color:'#9cb5cc',title:'Whiskered Screech',sprite:'ezylryb-idle.webp',flight:'ezylryb-idle.webp',portrait:'ezylryb-portrait.webp',token:'token-ezylryb.webp',battle:'battle-ezylryb-ready.webp',battleAttack:'battle-ezylryb-attack.webp',facing:'left',voice:230,
  poses:{idle:'ezylryb-idle.webp',walk:['ezylryb-walk1.webp','ezylryb-walk2.webp'],...fourWay('ezylryb')},
  rescuePoses:{ready:'ezylryb-rescue-ready.webp',hurt:'ezylryb-rescue-hurt.webp',walk:['ezylryb-rescue-step-a.webp','ezylryb-rescue-step-b.webp'],recoil:'ezylryb-rescue-hurt.webp'}},
 bubo:{name:'Bubo',cls:'SMITH',color:'#d9a066',title:'Blacksmith',sprite:'bubo-idle.webp',flight:'bubo-idle.webp',portrait:'bubo-portrait.webp',token:'token-bubo.webp',facing:'left',voice:210,
  poses:{idle:'bubo-idle.webp',walk:['bubo-walk1.webp','bubo-walk2.webp'],hammer:['bubo-hammer1.webp','bubo-hammer2.webp'],...fourWay('bubo')}},
 crow:{name:'Hooded Crow',cls:'FLOCK',color:'#98adc9',title:'Shore Crow',sprite:'sprite-crow.webp',flight:'sprite-crow.webp',portrait:'sprite-crow.webp',token:'sprite-crow.webp',battle:'sprite-crow.webp',battleAttack:'sprite-crow.webp',facing:'left',voice:340,
  poses:{idle:'crow-idle.webp',walk:['crow-walk1.webp','crow-walk2.webp'],...fourWay('crow')}},
 crowboss:{name:'Black-Beak',cls:'CAPTAIN',color:'#ff9982',title:'Crow Captain',sprite:'sprite-crow.webp',flight:'sprite-crow.webp',bust:'black-beak-portrait.webp',portrait:'black-beak-portrait.webp',token:'sprite-crow.webp',battle:'battle-black-beak-ready.webp',battleAttack:'battle-black-beak-ready.webp',facing:'left',voice:265},
 puffin:{name:'Puffin',cls:'SAILOR',color:'#ff9966',title:'Sea Puffin',sprite:'sprite-puffin.webp',flight:'sprite-puffin.webp',portrait:'sprite-puffin.webp',token:'sprite-puffin.webp',facing:'left',voice:620},
 krag:{name:'Krag',cls:'PURE ONE',color:'#ff7a6b',title:'Ember Raider',sprite:'krag-idle.webp',flight:'krag-idle.webp',portrait:'krag-portrait.webp',token:'token-krag.webp',battle:'battle-krag-ready.webp',battleAttack:'battle-krag-attack.webp',facing:'left',voice:215,
  poses:{idle:'krag-idle.webp',walk:['krag-walk1.webp','krag-walk2.webp'],...fourWay('krag')}},
 masked_leader:{name:'Masked Leader',cls:'MASKED CAPTAIN',color:'#ff8f70',title:'Mask-Forged Commander',sprite:'token-krag.webp',flight:'guard-flap1.webp',bust:'masked-leader-portrait.webp',portrait:'masked-leader-portrait.webp',token:'token-krag.webp',battle:'battle-masked-leader-ready.webp',battleAttack:'battle-krag-attack.webp',facing:'left',voice:195},
 fleck_guard:{name:'Fleck Sentinel',cls:'SENTINEL',color:'#eea493',title:'Fleck-Works Guard',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:245,
  poses:{idle:'guard-idle.webp',preen:'guard-preen.webp',walk:['guard-walk1.webp','guard-walk2.webp'],launch:'guard-launch.webp',flight:['guard-flap1.webp','guard-flap2.webp'],land:'guard-land.webp',...fourWay('guard')}},
 brazier:{name:'Fleck Brazier',cls:'HAZARD',color:'#ff9f5a',title:'Magnetic Brazier',sprite:'token-krag.webp',flight:'token-krag.webp',portrait:'krag-portrait.webp',token:'token-krag.webp',facing:'left',voice:180},
 carrier:{name:'Carrier',cls:'PATROL',color:'#eea493',title:'St. Aegolius Carrier',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:250,poses:{idle:'guard-idle.webp',walk:['guard-walk1.webp','guard-walk2.webp'],...fourWay('guard')}},
 small_owl:{name:'Small owl',cls:'CAPTIVE',color:'#e6d89e',title:'Small Owl',sprite:'gylfie-idle.webp',flight:'gylfie-flap1.webp',portrait:'gylfie-portrait.webp',token:'gylfie-idle.webp',battle:'battle-gylfie-ready.webp',battleAttack:'battle-gylfie-attack.webp',facing:'left',voice:635,poses:{idle:'gylfie-idle.webp',walk:['gylfie-walk1.webp','gylfie-walk2.webp'],...fourWay('gylfie')}},
 registrar:{name:'Registrar',cls:'ST. AGGIE',color:'#eea493',title:'Intake Registrar',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',facing:'left',voice:275,variant:1,poses:{idle:'guard-idle.webp',walk:['guard-walk1.webp','guard-walk2.webp'],...fourWay('guard')}},
 attendant:{name:'Attendant',cls:'ST. AGGIE',color:'#eea493',title:'Roll Call Attendant',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',facing:'left',voice:260,variant:2,poses:{idle:'guard-idle.webp',walk:['guard-walk1.webp','guard-walk2.webp'],...fourWay('guard')}},
 overseer:{name:'Overseer',cls:'ST. AGGIE',color:'#eea493',title:'Pellet Pits Overseer',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:240,variant:2,poses:{idle:'guard-idle.webp',walk:['guard-walk1.webp','guard-walk2.webp'],...fourWay('guard')}},
 sorter:{name:'Sorter',cls:'CAPTIVE',color:'#d5c0ab',title:'Pellet Sorter',sprite:'sorter-idle.webp',flight:'sorter-idle.webp',portrait:'sorter-portrait.webp',token:'sorter-idle.webp',battle:'sorter-idle.webp',battleAttack:'sorter-walk1.webp',facing:'left',voice:510,variant:1,poses:{idle:'sorter-idle.webp',walk:['sorter-walk1.webp','sorter-walk2.webp'],...fourWay('sorter')}},
 beanpole:{name:'Beanpole',cls:'CAPTIVE',color:'#a8b9ba',title:'Pellet Worker',sprite:'beanpole-idle.webp',flight:'beanpole-idle.webp',portrait:'beanpole-portrait.webp',token:'beanpole-idle.webp',battle:'beanpole-idle.webp',battleAttack:'beanpole-walk1.webp',facing:'left',voice:410,variant:2,poses:{idle:'beanpole-idle.webp',walk:['beanpole-walk1.webp','beanpole-walk2.webp'],...fourWay('beanpole')}},
 captive:{name:'Captive Owlet',cls:'CAPTIVE',color:'#f0c892',title:'Captive Owlet',sprite:'captive-owlet-idle.webp',flight:'captive-owlet-idle.webp',battle:'captive-owlet-idle.webp',battleAttack:'captive-owlet-idle.webp',bust:null,portrait:null,token:'captive-owlet-idle.webp',facing:'left',voice:670,poses:{idle:'captive-owlet-idle.webp',walk:['captive-owlet-walk1.webp','captive-owlet-walk2.webp'],...fourWay('captive-owlet')}},
 fernwick:{name:'Mistress Fernwick',cls:'ELDER',color:'#c9d4b8',title:'Tyto Neighbor',sprite:'fernwick-idle.webp',flight:'fernwick-idle.webp',portrait:'fernwick-portrait.webp',token:'fernwick-idle.webp',facing:'left',voice:460},
 bramble:{name:'Bramble',cls:'OWLET',color:'#c98f66',title:'Brash Owlet',groundedOnly:true,sprite:'bramble-idle.webp',flight:'bramble-hop.webp',portrait:'bramble-portrait.webp',token:'bramble-idle.webp',battle:'bramble-idle.webp',battleAttack:'bramble-attack.webp',battleRecoil:'bramble-recoil.webp',facing:'left',voice:395,
  poses:{idle:'bramble-idle.webp',crouch:'bramble-crouch.webp',walk:['bramble-walk1.webp','bramble-idle.webp','bramble-walk2.webp','bramble-idle.webp'],hop:'bramble-hop.webp',attack:'bramble-attack.webp',recoil:'bramble-recoil.webp',...fourWay('bramble')}},
 finch:{name:'Finch',cls:'OWLET',color:'#d6b385',title:'Tag-Along Owlet',groundedOnly:true,sprite:'finch-idle.webp',flight:'finch-hop.webp',portrait:'finch-portrait.webp',token:'finch-idle.webp',battle:'finch-idle.webp',battleAttack:'finch-attack.webp',battleRecoil:'finch-recoil.webp',facing:'left',voice:545,
  poses:{idle:'finch-idle.webp',crouch:'finch-crouch.webp',walk:['finch-walk1.webp','finch-idle.webp','finch-walk2.webp','finch-idle.webp'],hop:'finch-hop.webp',attack:'finch-attack.webp',recoil:'finch-recoil.webp',...fourWay('finch')}},
 unseen_owl:{name:'Unseen owl',cls:'BURROWING',color:'#d5c0ab',title:'Unseen Owl',sprite:'digger-idle.webp',flight:'digger-flap1.webp',bust:'04-kuneer-elder.webp',portrait:'04-kuneer-elder.webp',token:'digger-idle.webp',facing:'left',voice:525,poses:{idle:'digger-idle.webp',walk:['digger-walk1.webp','digger-walk2.webp'],...fourWay('digger')}},
 kuneer_elder:{name:'Ancient Sand-Tracker',cls:'BURROWING',color:'#d5c0ab',title:'Kuneer Desert Elder',sprite:'digger-idle.webp',flight:'digger-flap1.webp',bust:'04-kuneer-elder.webp',portrait:'04-kuneer-elder.webp',token:'digger-idle.webp',facing:'left',voice:490,poses:{idle:'digger-idle.webp',walk:['digger-walk1.webp','digger-walk2.webp'],...fourWay('digger')}},
 grizz:{name:'Grizz the Scavenger',cls:'LEADER',color:'#c48b71',title:'Down-Claw Captain',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'01-grizz-dialogue.webp',portrait:'01-grizz-dialogue.webp',token:'guard-idle.webp',battle:'02-grizz-battle.webp',battleAttack:'battle-grizz-attack.webp',facing:'left',voice:210,
  poses:{idle:'02-grizz-battle.webp',preen:'guard-preen.webp',walk:['guard-walk1.webp','guard-walk2.webp'],launch:'guard-launch.webp',flight:['guard-flap1.webp','guard-flap2.webp'],land:'guard-land.webp',...fourWay('guard')}},
 scav:{name:'Down-Claw Prowler',cls:'SCOUT',color:'#d9a48f',title:'Ridge Scavenger',sprite:'guard-idle.webp',flight:'guard-flap1.webp',bust:'guard-bust.webp',portrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-guard-ready.webp',battleAttack:'battle-guard-attack.webp',facing:'left',voice:270,
  poses:{idle:'guard-idle.webp',preen:'guard-preen.webp',walk:['guard-walk1.webp','guard-walk2.webp'],launch:'guard-launch.webp',flight:['guard-flap1.webp','guard-flap2.webp'],land:'guard-land.webp',...fourWay('guard')}},
 system:{name:'Chronicle',cls:'RECORD',color:'#ffd978',title:'Chronicle',sprite:'soren-idle.webp',flight:'soren-flap1.webp',portrait:'soren-portrait.webp',token:'soren-idle.webp',facing:'left',voice:480},
 frost_beak:{name:'Commander Frost-Beak',cls:'NORTHERN WARLORD',color:'#a8d8ea',title:'Renegade Warlord',sprite:'battle-frost-beak-ready.webp',flight:'battle-frost-beak-launch.webp',bust:'frost-beak-portrait.webp',portrait:'frost-beak-portrait.webp',token:'battle-frost-beak-ready.webp',battle:'battle-frost-beak-ready.webp',battleAttack:'battle-frost-beak-attack.webp',facing:'left',voice:205,poses:{idle:'battle-frost-beak-ready.webp',walk:['battle-frost-beak-ready.webp','battle-frost-beak-ready.webp'],launch:'battle-frost-beak-launch.webp',flight:['battle-frost-beak-launch.webp'],land:'battle-frost-beak-recover.webp'}},
 skua:{name:'Krag-Claw Skua',cls:'SKUA',color:'#9fb3c8',title:'Arctic Seabird',sprite:'battle-skua-ready.webp',flight:'battle-skua-launch.webp',bust:'battle-skua-ready.webp',portrait:'battle-skua-ready.webp',token:'battle-skua-ready.webp',battle:'battle-skua-ready.webp',battleAttack:'battle-skua-attack.webp',facing:'left',voice:310,poses:{idle:'battle-skua-ready.webp',walk:['battle-skua-ready.webp','battle-skua-ready.webp'],launch:'battle-skua-launch.webp',flight:['battle-skua-launch.webp'],land:'battle-skua-recover.webp'}},
 ice_raider:{name:'Ice Talon Raider',cls:'RAIDER',color:'#d0e2ec',title:'Mercenary Raider',sprite:'battle-ice-talon-raider-ready.webp',flight:'battle-ice-talon-raider-launch.webp',bust:'battle-ice-talon-raider-ready.webp',portrait:'battle-ice-talon-raider-ready.webp',token:'battle-ice-talon-raider-ready.webp',battle:'battle-ice-talon-raider-ready.webp',battleAttack:'battle-ice-talon-raider-attack.webp',facing:'left',voice:260,poses:{idle:'battle-ice-talon-raider-ready.webp',walk:['battle-ice-talon-raider-ready.webp','battle-ice-talon-raider-ready.webp'],launch:'battle-ice-talon-raider-launch.webp',flight:['battle-ice-talon-raider-launch.webp'],land:'battle-ice-talon-raider-recover.webp'}},
 glaux_scout:{name:'Glauxian Scout',cls:'SCOUT',color:'#b6cde2',title:'Northern Watch',sprite:'glauxian-scout-idle.webp',flight:'glauxian-scout-hop.webp',bust:'glauxian-scout-idle.webp',portrait:'glauxian-scout-idle.webp',token:'glauxian-scout-idle.webp',battle:'glauxian-scout-idle.webp',battleAttack:'glauxian-scout-idle.webp',facing:'left',voice:520,poses:{idle:'glauxian-scout-idle.webp','idle-alt':'glauxian-scout-idle-alt.webp',glance:'glauxian-scout-glance.webp',hop:'glauxian-scout-hop.webp',settle:'glauxian-scout-settle.webp',walk:['glauxian-scout-hop.webp','glauxian-scout-idle.webp']}},
 puffin_navigator:{name:'Puffin Navigator',cls:'NAVIGATOR',color:'#ff9966',title:'Northern Guide',sprite:'puffin-navigator-idle.webp',flight:'puffin-navigator-waddle.webp',bust:'puffin-navigator-idle.webp',portrait:'puffin-navigator-idle.webp',token:'puffin-navigator-idle.webp',battle:'puffin-navigator-idle.webp',battleAttack:'puffin-navigator-idle.webp',facing:'left',voice:630,poses:{idle:'puffin-navigator-idle.webp','idle-alt':'puffin-navigator-idle-alt.webp',glance:'puffin-navigator-glance.webp',waddle:'puffin-navigator-waddle.webp',ruffle:'puffin-navigator-ruffle.webp',walk:['puffin-navigator-waddle.webp','puffin-navigator-idle.webp']}},
 pure_one_soldier:{name:'Pure One Soldier',cls:'SOLDIER',color:'#ff8f70',title:'Pure One Line Fighter',sprite:'pure-one-idle.webp',flight:'battle-pure-one-soldier-launch.webp',bust:'pure-one-soldier-bestiary-portrait.webp',portrait:'pure-one-soldier-bestiary-portrait.webp',fallbackPortrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-pure-one-soldier-ready.webp',battleWindup:'battle-pure-one-soldier-windup.webp',battleLaunch:'battle-pure-one-soldier-launch.webp',battleAttack:'battle-pure-one-soldier-attack.webp',battleRecover:'battle-pure-one-soldier-recover.webp',fallbackBattle:'battle-guard-ready.webp',fallbackBattleAttack:'battle-guard-attack.webp',facing:'left',voice:235,
  poses:{idle:'pure-one-idle.webp',walk:['pure-one-walk1.webp','pure-one-walk2.webp'],launch:'battle-pure-one-soldier-launch.webp',flight:['battle-pure-one-soldier-launch.webp'],land:'battle-pure-one-soldier-recover.webp',...fourWay('pure-one')}},
 pure_one_tender:{name:'Pure One Tender',cls:'TENDER',color:'#9fd4a3',title:'Pure One Field Healer',sprite:'battle-pure-one-tender-ready.webp',flight:'battle-pure-one-tender-ready.webp',bust:'pure-one-tender-bestiary-portrait.webp',portrait:'pure-one-tender-bestiary-portrait.webp',fallbackPortrait:'guard-bust.webp',token:'guard-idle.webp',battle:'battle-pure-one-tender-ready.webp',battleAttack:'battle-pure-one-tender-cast.webp',battleCast:'battle-pure-one-tender-cast.webp',fallbackBattle:'battle-guard-ready.webp',fallbackBattleAttack:'battle-guard-attack.webp',facing:'left',voice:390,
  poses:{idle:'battle-pure-one-tender-ready.webp',walk:['pure-one-walk1.webp','pure-one-walk2.webp'],cast:'battle-pure-one-tender-cast.webp',...fourWay('pure-one')}},
 rock_dropper_crow:{name:'Rock-Dropper Crow',cls:'RAIDER CROW',color:'#8fa5c4',title:'Armoured Stone-Dropper',sprite:'crow-idle.webp',flight:'battle-rock-dropper-crow-windup.webp',bust:'rock-dropper-crow-bestiary-portrait.webp',portrait:'rock-dropper-crow-bestiary-portrait.webp',fallbackPortrait:'sprite-crow.webp',token:'sprite-crow.webp',battle:'battle-rock-dropper-crow-ready.webp',battleWindup:'battle-rock-dropper-crow-windup.webp',battleAttack:'battle-rock-dropper-crow-attack.webp',battleRecover:'battle-rock-dropper-crow-recover.webp',fallbackBattle:'sprite-crow.webp',fallbackBattleAttack:'sprite-crow.webp',facing:'left',voice:315,
  poses:{idle:'crow-idle.webp',walk:['crow-walk1.webp','crow-walk2.webp'],launch:'battle-rock-dropper-crow-windup.webp',flight:['battle-rock-dropper-crow-windup.webp'],land:'battle-rock-dropper-crow-recover.webp',...fourWay('crow')}},
 metal_beak:{name:'Metal Beak',cls:'HIGH TYTO',color:'#ff7b61',title:'Lord of the Pure Ones',sprite:'battle-metal-beak-ready.webp',flight:'battle-metal-beak-launch.webp',bust:'metal-beak-portrait.webp',portrait:'metal-beak-portrait.webp',fallbackPortrait:'masked-leader-portrait.webp',token:'battle-metal-beak-ready.webp',battle:'battle-metal-beak-ready.webp',battleWindup:'battle-metal-beak-windup.webp',battleLaunch:'battle-metal-beak-launch.webp',battleAttack:'battle-metal-beak-attack.webp',battleRecover:'battle-metal-beak-recover.webp',battleCracked:'battle-metal-beak-cracked.webp',fallbackBattle:'battle-masked-leader-ready.webp',fallbackBattleAttack:'battle-krag-attack.webp',facing:'left',voice:185,
  poses:{idle:'battle-metal-beak-ready.webp',walk:['battle-metal-beak-ready.webp','battle-metal-beak-ready.webp'],launch:'battle-metal-beak-launch.webp',flight:['battle-metal-beak-launch.webp'],land:'battle-metal-beak-recover.webp'}},
 nyra:{name:'Nyra',cls:'PURE ONE',color:'#e8edf7',title:'Mate of Metal Beak',sprite:'pure-one-idle.webp',flight:'battle-pure-one-soldier-launch.webp',bust:'nyra-portrait.webp',portrait:'nyra-portrait.webp',token:'guard-idle.webp',battle:'battle-pure-one-soldier-ready.webp',battleAttack:'battle-pure-one-soldier-attack.webp',facing:'left',voice:455},
 strix_struma:{name:'Strix Struma',cls:'RYB OF NAVIGATION',color:'#b8cbe0',title:'Navigation Chaw Ryb',sprite:'ezylryb-idle.webp',flight:'ezylryb-idle.webp',bust:null,portrait:null,token:'token-ezylryb.webp',facing:'left',voice:420},
 pure_captain:{name:'Pure One Captain',cls:'CAPTAIN',color:'#ff7d66',title:'Pure One Vanguard',sprite:'pure-one-idle.webp',flight:'battle-pure-one-soldier-launch.webp',bust:'krag-portrait.webp',portrait:'krag-portrait.webp',token:'guard-idle.webp',battle:'battle-pure-one-soldier-ready.webp',battleWindup:'battle-pure-one-soldier-windup.webp',battleLaunch:'battle-pure-one-soldier-launch.webp',battleAttack:'battle-pure-one-soldier-attack.webp',battleRecover:'battle-pure-one-soldier-recover.webp',fallbackBattle:'battle-guard-ready.webp',fallbackBattleAttack:'battle-guard-attack.webp',facing:'left',voice:220,
  poses:{idle:'pure-one-idle.webp',walk:['pure-one-walk1.webp','pure-one-walk2.webp'],launch:'battle-pure-one-soldier-launch.webp',flight:['battle-pure-one-soldier-launch.webp'],land:'battle-pure-one-soldier-recover.webp',...fourWay('pure-one')}}
};
// First-pass S2 enemy archetype stats; tune after playtest.
export const ENEMY_ARCHETYPES={
 pure_one_soldier:{cls:'SOLDIER',ai:'skirmisher',hp:14,maxHp:14,mp:0,maxMp:0,att:10,def:6,agi:8,mov:4},
 pure_one_tender:{cls:'TENDER',ai:'healer',hp:11,maxHp:11,mp:8,maxMp:8,heal:6,healCost:2,att:6,def:4,agi:9,mov:4},
 rock_dropper_crow:{cls:'RAIDER CROW',ai:'ranged',range:2,hp:10,maxHp:10,mp:0,maxMp:0,att:8,def:3,agi:11,mov:5}
};
/** Map actors to their cast entry (checks chapter/zone overrides, then cast, then guard fallback). */
export const castOf=(id,ctxCh)=>{
 const ch=ctxCh||(typeof globalThis.activeChapter==='function'?globalThis.activeChapter():null)||(typeof globalThis.activeExplore==='function'?globalThis.activeExplore():null);
 if(ch?.cast?.[id])return ch.cast[id];
 const base=(id||'').replace(/\d+$/,'');
 if(ch?.cast?.[base])return ch.cast[base];
 return cast[id]||cast[base]||cast.guard;
};

/**
 * Per-frame talon anchor, natural facing, horizontal offset, and scale metadata.
 * Ensures planted talons stay anchored to the exact same floor point across idle,
 * stride, crouch (launch), airborne flap, and landing contact frames.
 */
export const POSE_META={
 'soren-idle.webp':{facing:'left',ax:45,ay:97.7,scale:1,ox:2},
 'soren-walk1.webp':{facing:'left',ax:47,ay:97.7,scale:1,ox:1.5},
 'soren-walk2.webp':{facing:'left',ax:42,ay:97.7,scale:1,ox:3},
 'soren-launch.webp':{facing:'right',ax:47,ay:96.8,scale:1.22,ox:1},
 'soren-flap1.webp':{facing:'right',ax:40,ay:97.3,scale:1.14,ox:4},
 'soren-flap2.webp':{facing:'right',ax:36,ay:97.3,scale:1.14,ox:5},
 'soren-land.webp':{facing:'right',ax:53,ay:97.3,scale:1.2,ox:-1.5},
 'soren-preen.webp':{facing:'right',ax:53,ay:97.7,scale:1,ox:-1.5},
 'soren-up-idle.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'soren-up-walk1.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'soren-up-walk2.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'soren-down-idle.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'soren-down-walk1.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'soren-down-walk2.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-idle.webp':{facing:'left',ax:48.5,ay:97.7,scale:1,ox:1},
 'gylfie-walk1.webp':{facing:'left',ax:35.8,ay:97.7,scale:1,ox:13.8},
 'gylfie-walk2.webp':{facing:'left',ax:49,ay:97.3,scale:1,ox:1},
 'gylfie-launch.webp':{facing:'right',ax:48.3,ay:97.3,scale:1.16,ox:1},
 'gylfie-flap1.webp':{facing:'right',ax:44,ay:97.3,scale:1.1,ox:2.5},
 'gylfie-flap2.webp':{facing:'right',ax:47.4,ay:97.3,scale:1.1,ox:1},
 'gylfie-land.webp':{facing:'right',ax:48,ay:97.3,scale:1.16,ox:1},
 'gylfie-preen.webp':{facing:'left',ax:46,ay:97.3,scale:1,ox:1.5},
 'gylfie-up-idle.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-up-walk1.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-up-walk2.webp':{facing:'up',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-down-idle.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-down-walk1.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'gylfie-down-walk2.webp':{facing:'down',ax:50,ay:97.7,scale:1,ox:0},
 'digger-idle.webp':{facing:'left',ax:46.8,ay:97.3,scale:1,ox:2},
 'digger-walk1.webp':{facing:'left',ax:46.4,ay:96.8,scale:1,ox:1.5},
 'digger-walk2.webp':{facing:'left',ax:44,ay:96.8,scale:1,ox:2},
 'digger-launch.webp':{facing:'left',ax:47.3,ay:97.3,scale:1.16,ox:1.5},
 'digger-flap1.webp':{facing:'left',ax:50.8,ay:97.3,scale:1.12,ox:-0.8},
 'digger-flap2.webp':{facing:'left',ax:48.4,ay:97.3,scale:1.12,ox:1},
 'digger-land.webp':{facing:'left',ax:46,ay:96.8,scale:1.14,ox:2},
 'digger-preen.webp':{facing:'left',ax:46.7,ay:97.3,scale:1,ox:1.5},
 'twilight-idle.webp':{facing:'left',ax:55.1,ay:97.3,scale:1,ox:-2.5},
 'twilight-walk1.webp':{facing:'left',ax:55.5,ay:96.8,scale:1,ox:-2.5},
 'twilight-walk2.webp':{facing:'left',ax:61.1,ay:96.8,scale:1.05,ox:-13},
 'twilight-launch.webp':{facing:'left',ax:55.6,ay:98.5,scale:1.14,ox:-2.5},
 'twilight-flap1.webp':{facing:'left',ax:56,ay:97.3,scale:1.06,ox:-3},
 'twilight-flap2.webp':{facing:'left',ax:53.3,ay:96.8,scale:1.08,ox:-2},
 'twilight-land.webp':{facing:'left',ax:56,ay:97.3,scale:1.14,ox:-3.5},
 'twilight-preen.webp':{facing:'left',ax:73.4,ay:97.3,scale:1.04,ox:-19.5},
 'otulissa-idle.webp':{facing:'left',ax:51.1,ay:96.8,scale:1,ox:-0.5},
 'otulissa-walk1.webp':{facing:'left',ax:48,ay:97.3,scale:1,ox:1},
 'otulissa-walk2.webp':{facing:'left',ax:45,ay:96.8,scale:1,ox:2.5},
 'otulissa-launch.webp':{facing:'left',ax:51.8,ay:96.8,scale:1.16,ox:-1},
 'otulissa-flap1.webp':{facing:'left',ax:52,ay:96.8,scale:1.06,ox:-1.5},
 'otulissa-flap2.webp':{facing:'left',ax:48,ay:98.5,scale:1.14,ox:1},
 'otulissa-land.webp':{facing:'left',ax:53,ay:96.8,scale:1.14,ox:-1.5},
 'otulissa-preen.webp':{facing:'left',ax:50.8,ay:96.8,scale:1,ox:-0.5},
 'primrose-idle.webp':{facing:'left',ax:53.4,ay:97.3,scale:1,ox:-1.5},
 'primrose-walk1.webp':{facing:'left',ax:49.1,ay:97.3,scale:1,ox:0.5},
 'primrose-walk2.webp':{facing:'left',ax:44,ay:96.8,scale:1,ox:3},
 'primrose-launch.webp':{facing:'left',ax:52.8,ay:96.8,scale:1.15,ox:-1.5},
 'primrose-flap1.webp':{facing:'left',ax:54,ay:97.3,scale:1.05,ox:-2},
 'primrose-flap2.webp':{facing:'left',ax:47.1,ay:97.3,scale:1.06,ox:1.5},
 'primrose-land.webp':{facing:'left',ax:54,ay:97.3,scale:1.1,ox:-2},
 'primrose-preen.webp':{facing:'left',ax:52.3,ay:96.8,scale:1,ox:-1},
 'token-bubo.webp':{facing:'left',ax:52,ay:98.5,scale:1,ox:-1},
 'token-ezylryb.webp':{facing:'left',ax:52,ay:98.5,scale:1,ox:-1},
 'fernwick-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'battle-bramble-ready.webp':{facing:'left',ax:50,ay:97.5,scale:0.95,ox:0},
 'battle-finch-ready.webp':{facing:'left',ax:50,ay:97.5,scale:0.9,ox:0},
 'battle-grimble-fall.webp':{facing:'left',ax:50,ay:98.5,scale:1,ox:0},
 // Audited & sliced Higgsfield frames (41 total; duplicate footfalls C3 on all 6 & C7 on Kludd rejected)
 'kludd-idle.webp':{facing:'left',ax:50.1,ay:97.7,scale:0.96,ox:-0.1},
 'kludd-walk1.webp':{facing:'left',ax:49.9,ay:97.7,scale:0.96,ox:0.1},
 'kludd-walk2.webp':{facing:'left',ax:50.1,ay:97.7,scale:0.96,ox:-0.1},
 'kludd-crouch.webp':{facing:'left',ax:50.1,ay:97.7,scale:0.96,ox:-0.1},
 'kludd-threat.webp':{facing:'left',ax:48.8,ay:97.7,scale:0.98,ox:1.2},
 'kludd-hop.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.96,ox:0},
 'marella-idle.webp':{facing:'left',ax:49.8,ay:97.7,scale:1.04,ox:0.2},
 'marella-walk1.webp':{facing:'left',ax:43.2,ay:97.7,scale:1.04,ox:6.8},
 'marella-walk2.webp':{facing:'left',ax:59.6,ay:97.7,scale:1.04,ox:-9.6},
 'marella-preen.webp':{facing:'left',ax:50.1,ay:97.7,scale:1.04,ox:-0.1},
 'marella-launch.webp':{facing:'left',ax:50.2,ay:97.7,scale:1.12,ox:-0.2},
 'marella-flap1.webp':{facing:'left',ax:40.0,ay:97.7,scale:1.12,ox:4},
 'marella-land.webp':{facing:'left',ax:45.6,ay:97.7,scale:1.12,ox:4.4},
 'noctus-idle.webp':{facing:'left',ax:50.0,ay:97.7,scale:1.06,ox:0},
 'noctus-walk1.webp':{facing:'left',ax:42.0,ay:97.7,scale:1.06,ox:8.0},
 'noctus-walk2.webp':{facing:'left',ax:57.5,ay:97.7,scale:1.06,ox:-7.5},
 'noctus-preen.webp':{facing:'left',ax:49.9,ay:97.7,scale:1.06,ox:0.1},
 'noctus-launch.webp':{facing:'left',ax:49.8,ay:97.7,scale:1.14,ox:0.2},
 'noctus-flap1.webp':{facing:'left',ax:44.2,ay:97.7,scale:1.14,ox:3},
 'noctus-land.webp':{facing:'left',ax:49.9,ay:97.7,scale:1.14,ox:0.1},
 'grimble-idle.webp':{facing:'left',ax:49.8,ay:97.7,scale:1.04,ox:0.2},
 'grimble-walk1.webp':{facing:'left',ax:41.8,ay:97.7,scale:1.04,ox:8.2},
 'grimble-walk2.webp':{facing:'left',ax:51.4,ay:97.7,scale:1.04,ox:-1.4},
 'grimble-preen.webp':{facing:'left',ax:50.1,ay:97.7,scale:1.04,ox:-0.1},
 'grimble-launch.webp':{facing:'left',ax:47.9,ay:97.7,scale:1.12,ox:2.1},
 'grimble-flap1.webp':{facing:'left',ax:52.1,ay:97.7,scale:1.12,ox:-1},
 'grimble-land.webp':{facing:'left',ax:48.3,ay:97.7,scale:1.12,ox:1.7},
 'bramble-idle.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.95,ox:0},
 'bramble-walk1.webp':{facing:'left',ax:49.9,ay:97.7,scale:0.95,ox:0.1},
 'bramble-walk2.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.95,ox:0},
 'bramble-crouch.webp':{facing:'left',ax:49.9,ay:97.7,scale:0.95,ox:0.1},
 'bramble-hop.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.95,ox:0},
 'bramble-attack.webp':{facing:'left',ax:49.6,ay:97.7,scale:1.02,ox:0.4},
 'bramble-recoil.webp':{facing:'left',ax:49.8,ay:97.7,scale:0.95,ox:0.2},
 'finch-idle.webp':{facing:'left',ax:50.2,ay:97.7,scale:0.9,ox:-0.2},
 'finch-walk1.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.9,ox:0},
 'finch-walk2.webp':{facing:'left',ax:45.8,ay:97.7,scale:0.9,ox:4.2},
 'finch-crouch.webp':{facing:'left',ax:50.2,ay:97.7,scale:0.9,ox:-0.2},
 'finch-hop.webp':{facing:'left',ax:50.0,ay:97.7,scale:0.9,ox:0},
 'finch-attack.webp':{facing:'left',ax:50.5,ay:97.7,scale:0.98,ox:-0.5},
 'finch-recoil.webp':{facing:'left',ax:47.4,ay:97.7,scale:0.9,ox:2.6},
 // Staged draft-library frames (normalized 240x220 RGBA, anchors verified by @auditor #41)
 'soren-idle-neutral.webp':{facing:'left',ax:49.9,ay:97.7,scale:1,ox:0},
 'soren-idle-blink.webp':{facing:'left',ax:49.9,ay:97.3,scale:1,ox:0},
 'soren-idle-listen.webp':{facing:'left',ax:49.8,ay:97.3,scale:1,ox:0.1},
 'soren-idle-stretch.webp':{facing:'left',ax:68.7,ay:98.2,scale:1,ox:-8.4},
 'soren-perch-neutral.webp':{facing:'left',ax:50.2,ay:97.3,scale:1,ox:-0.1},
 'soren-perch-brace.webp':{facing:'left',ax:51.3,ay:97.3,scale:1,ox:-0.6},
 'soren-perch-regrip.webp':{facing:'left',ax:54.1,ay:97.3,scale:1,ox:-1.8},
 'soren-perch-settle.webp':{facing:'left',ax:49.2,ay:97.3,scale:1,ox:0.4},
 'gylfie-idle-neutral.webp':{facing:'right',ax:49.7,ay:97.3,scale:1,ox:0.1},
 'gylfie-idle-blink.webp':{facing:'right',ax:49.8,ay:97.3,scale:1,ox:0.1},
 'gylfie-idle-tilt.webp':{facing:'right',ax:49.6,ay:97.3,scale:1,ox:0.2},
 'gylfie-idle-preen.webp':{facing:'right',ax:49.6,ay:97.3,scale:1,ox:0.2},
 'gylfie-bank-glide.webp':{facing:'left',ax:50,ay:96.8,scale:1.1,ox:0},
 'gylfie-bank-bank.webp':{facing:'left',ax:50,ay:97.7,scale:1.1,ox:0},
 'gylfie-bank-brake.webp':{facing:'left',ax:51.5,ay:96.4,scale:1.1,ox:-0.7},
 'gylfie-bank-settle.webp':{facing:'left',ax:50.1,ay:98.2,scale:1.1,ox:0},
 // PR #7 Higgsfield grounded Scuffle poses (Batch 1 + Batch 2 uniformly registered)
 'soren-scuffle-shoulder.webp':{facing:'left',ax:48.9,ay:97.4,scale:1,ox:0},
 'soren-scuffle-peck.webp':{facing:'left',ax:56.3,ay:97.4,scale:1,ox:0},
 'soren-scuffle-shove.webp':{facing:'left',ax:64.3,ay:97.4,scale:1,ox:0},
 'eglantine-scuffle-peck.webp':{facing:'left',ax:50.9,ay:98.2,scale:1,ox:0},
 'eglantine-scuffle-duck.webp':{facing:'left',ax:48.9,ay:98.2,scale:1,ox:0},
 'eglantine-scuffle-wing-cuff-contact.webp':{facing:'left',ax:60.0,ay:98.2,scale:1,ox:0},
 'eglantine-scuffle-duck-pop-contact.webp':{facing:'left',ax:48.9,ay:98.2,scale:1,ox:0},
 'bramble-attack-shove.webp':{facing:'left',ax:50,ay:97.3,scale:0.95,ox:0},
 'bramble-attack-rake.webp':{facing:'left',ax:50,ay:97.3,scale:0.95,ox:0},
 'finch-attack-pounce.webp':{facing:'left',ax:50,ay:97.3,scale:0.90,ox:0},
 'finch-attack-snap.webp':{facing:'left',ax:50,ay:97.3,scale:0.90,ox:0},
 // PR #7 Batch 2 Ezylryb Act II rescue grounded poses
 'ezylryb-rescue-ready.webp':{facing:'left',ax:37.3,ay:98.6,scale:1.05,ox:0},
 'ezylryb-rescue-hurt.webp':{facing:'left',ax:44.5,ay:98.6,scale:1.05,ox:0},
 'ezylryb-rescue-step-a.webp':{facing:'left',ax:40.1,ay:98.6,scale:1.05,ox:0},
 'ezylryb-rescue-step-b.webp':{facing:'left',ax:29.2,ay:98.6,scale:1.05,ox:0},
 'battle-soren-gust.webp':{facing:'left',ax:50.0,ay:67.2,scale:1,ox:0},
 'battle-gylfie-echo.webp':{facing:'left',ax:50.0,ay:97.3,scale:1,ox:0},
 'guard-idle.webp':{facing:'left',ax:48.0,ay:97.3,scale:1,ox:2.0},
 'guard-walk1.webp':{facing:'left',ax:48.0,ay:97.3,scale:1,ox:2.5},
 'guard-walk2.webp':{facing:'left',ax:49.0,ay:97.3,scale:1.09,ox:-10.0},
 // Tier A approved explore sprites (exported with feet at 97.5% and calibrated scale)
 'captive-owlet-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'captive-owlet-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'barnabus-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'ezylryb-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-hammer1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'bubo-hammer2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'plithiver-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'plithiver-slither1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'plithiver-slither2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'plithiver-listen.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'crow-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'pure-one-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'sorter-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'beanpole-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jatt-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'jutt-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-up-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-up-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-up-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-down-idle.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-down-walk1.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0},
 'krag-down-walk2.webp':{facing:'left',ax:50,ay:97.5,scale:1,ox:0}
};
const axialScales={kludd:0.96,bramble:0.95,finch:0.9,noctus:1.06,marella:1.04,grimble:1.04};
for(const owl of ['soren','gylfie','eglantine','kludd','noctus','marella','grimble','guard','bramble','finch','digger','twilight','otulissa','primrose']){
 for(const dir of ['up','down']){
  for(const st of ['idle','walk1','walk2']){
   const fn=`${owl}-${dir}-${st}.webp`;
   if(!POSE_META[fn])POSE_META[fn]={facing:dir,ax:50,ay:97.7,scale:axialScales[owl]||1,ox:0};
  }
 }
}

/**
 * Authoritative per-zone object registry driving base drawing, foreground masks,
 * ground-Y depth sorting, solid collision footprints, ramp elevation, and rest spots.
 */
export const ZONE_OBJECTS={
 tytoBough:[
  {
   id:'bough-fg-upper-s-lip',kind:'cover',x:0,y:0,baseY:2,
   fullBoard:true,footprint:[],occludes:[],blocked:false,fgKind:'boughMaskUpperLip',
   label:'Overhanging S-branch bark lip'
  },
  {
   id:'bough-fg-root-berm',kind:'cover',x:0,y:0,baseY:3,
   fullBoard:true,footprint:[],occludes:[],blocked:false,fgKind:'boughMaskRootBerm',
   label:'Foreground mossy root berm'
  },
  {
   id:'bough-fg-trail-bush',kind:'cover',x:0,y:0,baseY:7,
   fullBoard:true,footprint:[],occludes:[[13,7]],blocked:false,fgKind:'boughMaskTrailBush',
   label:'Foreground clearing bend bush'
  }
 ],
 campBetweenChapters:[
  {
   id:'oasis-rock-lip',kind:'rock',x:10,y:2,baseY:2,
   footprint:[[10,2]],occludes:[[10,1]],blocked:true,
   artRect:{x:640,y:64,w:64,h:128},
   label:'Sandstone outcrop'
  },
  {
   id:'oasis-cactus-n',kind:'cactus',x:7,y:1,baseY:1,
   footprint:[[7,1]],blocked:true,
   artRect:{x:448,y:64,w:64,h:64},
   label:'North cactus trunk'
  },
  {
   id:'oasis-cactus-sw',kind:'cactus',x:4,y:6,baseY:6,
   footprint:[[4,6]],occludes:[[4,5]],blocked:true,
   artRect:{x:256,y:320,w:64,h:128},
   label:'Southwest cactus trunk'
  },
  {
   id:'oasis-cactus-se',kind:'cactus',x:10,y:6,baseY:6,
   footprint:[[10,6]],occludes:[[10,5]],blocked:true,
   artRect:{x:640,y:320,w:64,h:128},
   label:'Southeast cactus trunk'
  },
  {
   id:'oasis-ramp',kind:'ramp',x:8,y:1,baseY:1,
   footprint:[[8,1]],approach:[8,2],elevation:1,
   exitKey:'8,1',target:'kuneerDunes',spawn:[1,6],returnSpawn:[2,1],
   artRect:{x:512,y:0,w:64,h:134},
   label:'Sandstone ramp to High Dunes'
  },
  {
   id:'hub-fire',kind:'fire',x:7,y:6,baseY:6,
   footprint:[[7,6]],blocked:true,
   restSpots:{soren:[6,6],gylfie:[8,6]},sceneId:'oasis-campfire-rest',
   artRect:{x:448,y:384,w:64,h:64},
   label:'Campfire'
  }
 ],
 chapter3:[
  {
   id:'tree-stair-up',kind:'stair',x:8,y:1,baseY:1,
   footprint:[[8,1]],approach:[8,2],blocked:false,elevation:1,
   exitKey:'8,1',target:'treeCanopy',spawn:[1,6],returnSpawn:[8,2],
   artRect:{x:512,y:64,w:64,h:64},
   label:'North staircase to Upper Flight Deck'
  },
  {
   id:'tree-stair-down',kind:'stair',x:8,y:6,baseY:6,
   footprint:[[8,6],[7,7],[8,7]],approach:[8,5],blocked:false,elevation:-1,
   exitKey:'8,6',target:'treeRoots',spawn:[1,6],returnSpawn:[8,5],
   artRect:{x:482,y:436,w:64,h:64},
   label:'South stairs down to Forge Roots'
  },
  {
   id:'tree-bench-nw',kind:'bench',x:4,y:2,baseY:2,
   footprint:[[4,2]],blocked:true,
   artRect:{x:252,y:134,w:74,h:52},
   label:'North-west council bench'
  },
  {
   id:'tree-bench-ne',kind:'bench',x:10,y:2,baseY:2,
   footprint:[[10,2]],blocked:true,
   artRect:{x:640,y:134,w:72,h:52},
   label:'North-east council bench'
  },
  {
   id:'tree-bench-w',kind:'bench',x:5,y:7,baseY:7,
   footprint:[[4,7],[5,7],[6,7]],blocked:true,
   artRect:{x:313,y:454,w:136,h:51},
   label:'West canal railing bench'
  },
  {
   id:'tree-bench-e',kind:'bench',x:10,y:7,baseY:7,
   footprint:[[9,7],[10,7],[11,7]],blocked:true,
   artRect:{x:575,y:454,w:136,h:51},
   label:'East canal railing bench'
  },
  {
   id:'tree-bush-ulw',kind:'bush',x:3,y:3,baseY:3,
   footprint:[[3,3]],occludes:[[3,2]],blocked:true,fgKind:'tree-bush',
   artRect:{x:192,y:128,w:64,h:128},
   label:'West terrace canopy bush'
  },
  {
   id:'tree-bush-ule',kind:'bush',x:9,y:3,baseY:3,
   footprint:[[9,3]],occludes:[[9,2]],blocked:true,fgKind:'tree-bush',
   artRect:{x:576,y:128,w:64,h:128},
   label:'East terrace canopy bush'
  },
  {
   id:'tree-bush-llw1',kind:'bush',x:5,y:6,baseY:6,
   footprint:[[5,6]],occludes:[[5,5]],blocked:true,fgKind:'tree-bush',
   artRect:{x:320,y:320,w:64,h:128},
   label:'Lower council canopy bush'
  },
  {
   id:'tree-bush-llw2',kind:'bush',x:6,y:6,baseY:6,
   footprint:[[6,6]],occludes:[[6,5]],blocked:true,fgKind:'tree-bush',
   artRect:{x:384,y:320,w:64,h:128},
   label:'Lower council canopy bush'
  },
  {
   id:'tree-bush-lle1',kind:'bush',x:9,y:6,baseY:6,
   footprint:[[9,6]],occludes:[[9,5]],blocked:true,fgKind:'tree-bush',
   artRect:{x:576,y:320,w:64,h:128},
   label:'Lower council canopy bush'
  },
  {
   id:'tree-bush-lle2',kind:'bush',x:10,y:6,baseY:6,
   footprint:[[10,6]],occludes:[[10,5]],blocked:true,fgKind:'tree-bush',
   artRect:{x:640,y:320,w:64,h:128},
   label:'Lower council canopy bush'
  },
  {
   id:'tree-bush-nw',kind:'bush',x:4,y:1,baseY:1,
   footprint:[[4,1],[5,1]],blocked:true,
   label:'North terrace canopy bush'
  },
  {
   id:'tree-bush-ne',kind:'bush',x:10,y:1,baseY:1,
   footprint:[[10,1],[11,1]],blocked:true,
   label:'North terrace canopy bush'
  },
  {
   id:'tree-bush-mw',kind:'bush',x:4,y:3,baseY:3,
   footprint:[[4,3]],blocked:true,
   label:'West terrace canopy bush'
  },
  {
   id:'tree-bush-me',kind:'bush',x:10,y:3,baseY:3,
   footprint:[[10,3]],blocked:true,
   label:'East terrace canopy bush'
  },
  {
   id:'tree-hearth',kind:'fire',x:8,y:4,baseY:4,
   footprint:[[8,4]],blocked:true,
   restSpots:{soren:[7,4],gylfie:[9,4]},
   artRect:{x:512,y:256,w:64,h:64},
   label:'Sacred Colliering brazier'
  }
 ],
 familyNest:[
  {
   id:'nest-rim-fg',kind:'bough',x:5,y:5,baseY:5,
   footprint:[],occludes:[[2,4],[3,4],[4,4],[5,4],[6,4],[7,4]],blocked:false,fgKind:'nest-rim',
   artRect:{x:128,y:256,w:384,h:128},
   label:'Foreground hollow nest rim'
  },
  {
   id:'nest-door-exit',kind:'exit',x:8,y:3,baseY:3,
   footprint:[[8,3],[9,3]],approach:[7,3],blocked:false,
   exitKey:'8,3',target:'prologue',spawn:[2,4],
   artRect:{x:512,y:192,w:128,h:64},
   label:'Doorway out to Tyto Forest'
  }
 ],
 prologue:[
  {
   id:'tyto-bough-nw',kind:'bough',x:2,y:2,baseY:3,
   footprint:[[3,3],[4,3]],occludes:[[3,2],[4,2]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:160,y:168,w:176,h:96},
   label:'Mossy fir branch'
  },
  {
   id:'tyto-bough-ne',kind:'bough',x:7,y:2,baseY:3,
   footprint:[[8,2],[9,2],[8,3],[9,3]],occludes:[[8,2],[9,2]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:488,y:168,w:168,h:96},
   label:'East fir branch'
  },
  {
   id:'tyto-trunk-sw',kind:'bough',x:4,y:5,baseY:6,
   footprint:[[5,6],[6,6],[5,7],[6,7]],occludes:[[5,5],[6,5]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:296,y:358,w:160,h:96},
   label:'Lower hollow root'
  },
  {
   id:'tyto-trunk-se',kind:'bough',x:7,y:5,baseY:6,
   footprint:[[8,6],[9,6],[8,7],[9,7]],occludes:[[8,5],[9,5]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:500,y:358,w:160,h:96},
   label:'Lower east root'
  },
  {
   id:'tyto-climb-high',kind:'stair',x:7,y:1,baseY:1,
   footprint:[[7,1]],approach:[7,2],blocked:false,elevation:1,
   exitKey:'7,1',target:'tytoHigh',spawn:[13,6],
   artRect:{x:448,y:64,w:64,h:64},
   label:'Climb notches to High Fir Boughs'
  },
  {
   id:'tyto-climb-pebble',kind:'stair',x:7,y:7,baseY:7,
   footprint:[[7,7]],approach:[7,6],blocked:false,elevation:-1,
   exitKey:'7,7',target:'tytoPebble',spawn:[13,2],
   artRect:{x:448,y:448,w:64,h:64},
   label:'Root steps down to Pebble Bank'
  },
  {id:'prologue-rock-nw',kind:'rock',x:2,y:2,baseY:2,footprint:[[2,2]],blocked:true,label:'Mossy forest boulder'},
  {id:'prologue-rock-ne',kind:'rock',x:12,y:2,baseY:2,footprint:[[12,2]],blocked:true,label:'Mossy forest boulder'},
  {id:'prologue-rock-se',kind:'rock',x:11,y:5,baseY:5,footprint:[[11,5]],blocked:true,label:'Mossy forest boulder'}
 ],
 tytoWest:[
  {
   id:'west-fern-sw',kind:'bush',x:2,y:5,baseY:6,
   footprint:[[3,6],[4,6],[3,7],[4,7]],occludes:[[3,5],[4,5]],blocked:true,fgKind:'tyto-west-bush',
   artRect:{x:174,y:360,w:152,h:96},
   label:'West clearing ferns'
  },
  {
   id:'west-fern-se',kind:'bush',x:9,y:5,baseY:6,
   footprint:[[10,6],[11,6],[10,7],[11,7]],occludes:[[10,5],[11,5]],blocked:true,fgKind:'tyto-west-bush',
   artRect:{x:618,y:360,w:152,h:96},
   label:'East clearing ferns'
  },
  {
   id:'west-climb-high',kind:'stair',x:7,y:1,baseY:1,
   footprint:[[7,1]],approach:[7,2],blocked:false,elevation:1,
   exitKey:'7,1',target:'tytoHigh',spawn:[1,6],
   artRect:{x:448,y:64,w:64,h:64},
   label:'Climb notches to High Fir Canopy'
  },
  {
   id:'west-climb-pebble',kind:'stair',x:7,y:6,baseY:6,
   footprint:[[7,6]],approach:[7,5],blocked:false,elevation:-1,
   exitKey:'7,6',target:'tytoPebble',spawn:[1,2],
   artRect:{x:448,y:384,w:64,h:64},
   label:'Mossy steps down to Pebble Bank'
  },
  {id:'west-rock-nw',kind:'rock',x:2,y:2,baseY:2,footprint:[[2,2]],blocked:true,label:'Mossy clearing boulder'},
  {id:'west-rock-ne',kind:'rock',x:12,y:2,baseY:2,footprint:[[12,2]],blocked:true,label:'Mossy clearing boulder'},
  {id:'west-rock-mw',kind:'rock',x:2,y:4,baseY:4,footprint:[[2,4]],blocked:true,label:'Mossy trail boulder'},
  {id:'west-rock-se',kind:'rock',x:11,y:5,baseY:5,footprint:[[11,5]],blocked:true,label:'Mossy clearing boulder'}
 ],
 tytoPebble:[
  {
   id:'pebble-rock-w',kind:'rock',x:4,y:2,baseY:2,
   footprint:[[4,2],[5,2]],occludes:[[4,1],[5,1]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:256,y:64,w:128,h:128},
   label:'Mossy bank boulder'
  },
  {
   id:'pebble-rock-e',kind:'rock',x:9,y:2,baseY:2,
   footprint:[[9,2],[10,2]],occludes:[[9,1],[10,1]],blocked:true,fgKind:'tyto-bough',
   artRect:{x:576,y:64,w:128,h:128},
   label:'East bank boulder'
  }
 ],
 tytoHigh:[
  {
   id:'high-bough-divider',kind:'bough',x:4,y:4,baseY:4,
   footprint:[[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4]],
   occludes:[[4,3],[5,3],[6,3],[8,3],[9,3],[10,3]],
   blocked:true,fgKind:'tyto-bough',
   artRect:{x:256,y:192,w:448,h:128},
   label:'High fir limb'
  },
  {id:'high-rock-nw',kind:'rock',x:2,y:2,baseY:2,footprint:[[2,2]],blocked:true,label:'Mossy canopy boulder'},
  {id:'high-rock-ne',kind:'rock',x:12,y:2,baseY:2,footprint:[[12,2]],blocked:true,label:'Mossy canopy boulder'},
  {id:'high-rock-mid',kind:'rock',x:7,y:3,baseY:3,footprint:[[7,3]],blocked:true,label:'Central mossy boulder'},
  {id:'high-rock-sw',kind:'rock',x:2,y:5,baseY:6,footprint:[[2,5],[2,6]],blocked:true,label:'Mossy canopy boulder'},
  {id:'high-rock-se',kind:'rock',x:12,y:5,baseY:6,footprint:[[12,5],[12,6]],blocked:true,label:'Mossy canopy boulder'},
  {
   id:'high-knot-1',kind:'perch',x:3,y:5,baseY:5,
   footprint:[[3,5]],blocked:false,label:'First branching knot'
  },
  {
   id:'high-knot-2',kind:'perch',x:3,y:3,baseY:3,
   footprint:[[3,3]],blocked:false,label:'Second branching knot'
  },
  {
   id:'high-knot-3',kind:'perch',x:6,y:3,baseY:3,
   footprint:[[6,3]],blocked:false,label:'Third branching knot'
  }
 ],
 tytoFloor:[
  {
   id:'floor-root-cover',kind:'root',x:4,y:5,baseY:5,
   footprint:[[4,5],[5,5]],occludes:[[4,4],[5,4]],blocked:false,fgKind:'floor-root',
   artRect:{x:256,y:256,w:128,h:128},
   label:'Low mossy fir root'
  },
  {
   id:'floor-root-hollow',kind:'root',x:10,y:4,baseY:4,
   footprint:[],occludes:[[10,3],[11,3]],blocked:false,fgKind:'floor-root',
   artRect:{x:640,y:192,w:128,h:128},
   label:'White-tipped root hollow'
  },
  {
   id:'floor-root-sw',kind:'root',x:2,y:7,baseY:7,
   footprint:[[2,7],[3,7]],occludes:[[2,6],[3,6]],blocked:true,fgKind:'floor-root',
   artRect:{x:128,y:384,w:128,h:128},
   label:'Foreground fir root'
  },
  {
   id:'floor-root-se',kind:'root',x:11,y:7,baseY:7,
   footprint:[[11,7],[12,7]],occludes:[[11,6],[12,6]],blocked:true,fgKind:'floor-root',
   artRect:{x:704,y:384,w:128,h:128},
   label:'Foreground east root'
  }
 ],
 chapter:[
  {
   id:'aggie-boulder-row',kind:'rock',x:1,y:3,baseY:3,
   footprint:[[1,3],[2,3],[3,3]],occludes:[[1,2],[2,2],[3,2]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:64,y:128,w:192,h:128},
   label:'Basalt boulder row'
  },
  {
   id:'aggie-pillar-mid',kind:'rock',x:6,y:4,baseY:4,
   footprint:[[6,4],[7,4]],occludes:[[6,3],[7,3]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:384,y:192,w:128,h:128},
   label:'Central canyon pillar'
  },
  {
   id:'aggie-moss-w',kind:'rock',x:3,y:6,baseY:6,
   footprint:[],occludes:[[3,5]],blocked:false,fgKind:'canyon-moss',
   artRect:{x:192,y:320,w:64,h:128},
   label:'West mossy shelter boulder'
  },
  {
   id:'aggie-moss-e',kind:'rock',x:9,y:6,baseY:6,
   footprint:[],occludes:[[9,5]],blocked:false,fgKind:'canyon-moss',
   artRect:{x:576,y:320,w:64,h:128},
   label:'East mossy shelter boulder'
  },
  {
   id:'aggie-watch-stairs',kind:'stair',x:7,y:1,baseY:1,
   footprint:[[7,1]],approach:[6,1],blocked:false,elevation:1,
   exitKey:'7,1',target:'stAggieWatch',spawn:[1,6],returnSpawn:[6,2],
   artRect:{x:448,y:64,w:64,h:64},
   label:'Climb stairs to Upper Watchtower'
  },
  {
   id:'aggie-pellet-stairs',kind:'stair',x:7,y:6,baseY:6,
   footprint:[[7,6]],approach:[7,5],blocked:false,elevation:-1,
   exitKey:'7,6',target:'stAggiePits',spawn:[1,2],returnSpawn:[6,6],
   artRect:{x:448,y:384,w:64,h:64},
   label:'Recessed stairwell to Pellet Pits'
  },
  {
   id:'aggie-updraft-crack',kind:'landmark',x:5,y:6,baseY:6,
   footprint:[],blocked:false,
   artRect:{x:320,y:384,w:64,h:64},
   label:'Basalt updraft crack'
  },
  {
   id:'aggie-white-chip',kind:'landmark',x:11,y:7,baseY:7,
   footprint:[],blocked:false,
   artRect:{x:704,y:448,w:64,h:64},
   label:'White-chip landing shelf'
  }
 ],
 stAggiePits:[
  {
   id:'pits-crag-w',kind:'rock',x:3,y:4,baseY:4,
   footprint:[[3,4],[4,4],[5,4]],occludes:[[3,3],[4,3],[5,3]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:192,y:192,w:192,h:128},
   label:'West pellet pit crag'
  },
  {
   id:'pits-crag-e',kind:'rock',x:9,y:4,baseY:4,
   footprint:[[9,4],[10,4],[11,4]],occludes:[[9,3],[10,3],[11,3]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:576,y:192,w:192,h:128},
   label:'East pellet pit crag'
  }
 ],
 stAggieWatch:[
  {
   id:'watch-pillar-w',kind:'rock',x:3,y:3,baseY:3,
   footprint:[[3,3],[4,3],[5,3]],occludes:[[3,2],[4,2],[5,2]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:192,y:128,w:192,h:128},
   label:'West watchtower parapet'
  },
  {
   id:'watch-pillar-e',kind:'rock',x:9,y:3,baseY:3,
   footprint:[[9,3],[10,3],[11,3]],occludes:[[9,2],[10,2],[11,2]],blocked:true,fgKind:'canyon-rock',
   artRect:{x:576,y:128,w:192,h:128},
   label:'East watchtower parapet'
  }
 ],
 chapter2:[
  {
   id:'kuneer-dunes-ramp',kind:'ramp',x:7,y:1,baseY:1,
   footprint:[[7,1]],approach:[7,2],blocked:false,elevation:1,
   exitKey:'7,1',target:'kuneerDunes',spawn:[13,6],returnSpawn:[7,2],
   artRect:{x:448,y:64,w:64,h:64},
   label:'Sandstone ramp to High Dunes Overlook'
  },
  {
   id:'kuneer-boulder-w',kind:'rock',x:4,y:4,baseY:4,
   footprint:[[4,4],[5,4]],occludes:[[4,3],[5,3]],blocked:true,fgKind:'desert-rock',
   artRect:{x:256,y:192,w:128,h:128},
   label:'West burrow sandstone'
  },
  {
   id:'kuneer-boulder-e',kind:'rock',x:9,y:4,baseY:4,
   footprint:[[9,4],[10,4]],occludes:[[9,3],[10,3]],blocked:true,fgKind:'desert-rock',
   artRect:{x:576,y:192,w:128,h:128},
   label:'East burrow sandstone'
  }
 ],
 stAggieLowWorks:[
  {id:'low-boulders-nw',kind:'rock',x:4,y:2,baseY:2,footprint:[[4,2],[5,2]],blocked:true,artRect:{x:256,y:128,w:128,h:64},label:'Northwest culvert boulders'},
  {id:'low-boulders-ne',kind:'rock',x:9,y:2,baseY:2,footprint:[[9,2],[10,2]],blocked:true,artRect:{x:576,y:128,w:128,h:64},label:'Northeast culvert boulders'},
  {id:'low-boulders-sw',kind:'rock',x:3,y:4,baseY:4,footprint:[[3,4],[4,4]],blocked:true,artRect:{x:192,y:256,w:128,h:64},label:'Southwest culvert boulders'},
  {id:'low-boulders-se',kind:'rock',x:10,y:4,baseY:4,footprint:[[10,4],[11,4]],blocked:true,artRect:{x:640,y:256,w:128,h:64},label:'Southeast culvert boulders'}
 ]
};
export const fgObjects=Object.fromEntries(
 Object.entries(ZONE_OBJECTS).map(([zk,list])=>[zk,list.filter(o=>o.occludes?.length)])
);

/** Continuous outdoor map seam registry (no black fade on continuous horizontal Tyto seams). */
export const OUTDOOR_SEAMS={
 'prologue:west':{from:'prologue',to:'tytoWest',edge:'west',fromTiles:[[0,3],[0,4]],toTiles:[[14,3],[14,4]],offsetX:-1,offsetY:0,continuous:true,sharedLandmark:'tyto-brook-bough'},
 'tytoWest:east':{from:'tytoWest',to:'prologue',edge:'east',fromTiles:[[14,3],[14,4]],toTiles:[[0,3],[0,4]],offsetX:1,offsetY:0,continuous:true,sharedLandmark:'tyto-brook-bough'},
 'prologue:north':{from:'prologue',to:'tytoHigh',edge:'north',fromTiles:[[7,1]],toTiles:[[13,7]],offsetX:0,offsetY:-1,continuous:false,transferKind:'stair',sharedLandmark:'high-fir-limb'},
 'tytoHigh:southEast':{from:'tytoHigh',to:'prologue',edge:'south',fromTiles:[[13,7]],toTiles:[[7,1]],offsetX:0,offsetY:1,continuous:false,transferKind:'stair',sharedLandmark:'high-fir-limb'},
 'tytoWest:north':{from:'tytoWest',to:'tytoHigh',edge:'north',fromTiles:[[7,1]],toTiles:[[1,7]],offsetX:0,offsetY:-1,continuous:false,transferKind:'stair',sharedLandmark:'west-canopy-climb'},
 'tytoHigh:southWest':{from:'tytoHigh',to:'tytoWest',edge:'south',fromTiles:[[1,7]],toTiles:[[7,1]],offsetX:0,offsetY:1,continuous:false,transferKind:'stair',sharedLandmark:'west-canopy-climb'},
 'prologue:south':{from:'prologue',to:'tytoPebble',edge:'south',fromTiles:[[7,7]],toTiles:[[13,1]],offsetX:0,offsetY:1,continuous:false,transferKind:'stair',sharedLandmark:'pebble-root-steps'},
 'tytoPebble:northEast':{from:'tytoPebble',to:'prologue',edge:'north',fromTiles:[[13,1]],toTiles:[[7,7]],offsetX:0,offsetY:-1,continuous:false,transferKind:'stair',sharedLandmark:'pebble-root-steps'},
 'tytoWest:south':{from:'tytoWest',to:'tytoPebble',edge:'south',fromTiles:[[7,6]],toTiles:[[1,1]],offsetX:0,offsetY:1,continuous:false,transferKind:'stair',sharedLandmark:'brook-bank-steps'},
 'tytoPebble:northWest':{from:'tytoPebble',to:'tytoWest',edge:'north',fromTiles:[[1,1]],toTiles:[[7,6]],offsetX:0,offsetY:-1,continuous:false,transferKind:'stair',sharedLandmark:'brook-bank-steps'}
};

/** Multi-chunk continuous exploration camera strips with progressive edge-veil reveal. */
export const WORLD_STRIPS={
 tytoStrip:{
  id:'tytoStrip',width:30,height:9,
  chunks:[
   {key:'tytoWest',ox:0,oy:0,w:15,h:9},
   {key:'prologue',ox:15,oy:0,w:15,h:9}
  ]
 },
 kuneerStrip:{
  id:'kuneerStrip',width:30,height:9,
  chunks:[
   {key:'campBetweenChapters',ox:0,oy:0,w:15,h:9},
   {key:'chapter2',ox:15,oy:0,w:15,h:9}
  ]
 },
 coastStrip:{
  id:'coastStrip',width:31,height:10,
  chunks:[
   {key:'chapter3',ox:0,oy:0,w:16,h:10},
   {key:'chapter4',ox:16,oy:0,w:15,h:9}
  ]
 }
};

/** Pixel-calibrated left/right talon anchor coordinates [x%, y%] per pose (0..100 sprite box). */
export const GEAR_ANCHORS={
 soren:{
  side:[[40.1,91.2],[62.9,88.9]],
  walk1:[[27.9,89.6],[62.9,90.3]],
  walk2:[[30.9,90.9],[58.6,90.4]],
  up:[[42.3,91.5],[56.9,91.6]],
  down:[[41.9,91.5],[58.1,91.5]],
  launch:[[39.2,92.0],[55.9,92.2]],
  flap1:[[30.6,89.7],[40.5,91.0]],
  flap2:[[28.0,88.0],[72.0,88.0]],
  land:[[43.7,92.5],[64.7,91.6]],
  preen:[[33.5,89.3],[60.4,91.1]],
  battleReady:[[29.4,92.9],[69.0,90.0]],
  battleAttack:[[55.8,90.6],[66.0,91.8]],
  battleFlare:[[34.8,91.2],[65.2,91.4]],
  perchBrace:[[34.2,91.4],[59.6,90.8]],
  perchRegrip:[[36.0,91.0],[60.4,90.4]],
  idleListen:[[40.1,91.2],[62.9,89.1]],
  scuffleShoulder:[[37.7,93.7],[64.3,92.6]],
  scufflePeck:[[41.7,93.3],[63.7,92.6]],
  scuffleShove:[[44.9,93.3],[66.0,92.6]]
 },
 gylfie:{
  side:[[42.6,91.2],[59.4,90.9]],
  walk1:[[25.0,89.6],[52.0,91.0]],
  walk2:[[34.6,90.2],[63.2,90.8]],
  up:[[42.6,92.2],[56.9,92.2]],
  down:[[42.5,92.0],[57.5,92.1]],
  launch:[[38.4,91.3],[58.9,91.0]],
  flap1:[[36.9,91.2],[51.5,90.9]],
  flap2:[[28.0,89.0],[70.0,89.0]],
  land:[[42.5,92.5],[54.2,92.0]],
  preen:[[32.0,90.9],[50.0,90.7]],
  battleReady:[[37.2,92.6],[76.0,90.4]],
  battleAttack:[[44.6,88.8],[68.0,92.1]]
 },
 digger:{
  side:[[39.7,90.3],[54.1,91.3]],
  walk1:[[35.0,90.3],[56.0,91.0]],
  walk2:[[39.0,90.5],[59.0,91.2]],
  up:[[42.0,91.5],[58.0,91.5]],
  down:[[42.0,91.5],[58.0,91.5]],
  launch:[[40.0,91.0],[56.0,91.0]],
  flap1:[[39.0,90.5],[55.0,90.8]],
  flap2:[[36.0,90.0],[58.0,90.0]],
  land:[[41.0,91.8],[57.0,91.8]],
  preen:[[38.0,90.8],[54.0,90.8]],
  battleReady:[[31.6,92.0],[63.1,93.4]],
  battleAttack:[[18.0,92.2],[75.1,90.9]]
 },
 twilight:{
  side:[[42.2,89.3],[67.8,89.2]],
  walk1:[[36.0,89.5],[64.0,89.5]],
  walk2:[[40.0,89.5],[68.0,89.5]],
  up:[[42.0,91.0],[58.0,91.0]],
  down:[[42.0,91.0],[58.0,91.0]],
  launch:[[41.0,90.5],[66.0,90.5]],
  flap1:[[40.0,90.0],[64.0,90.0]],
  flap2:[[38.0,89.0],[65.0,89.0]],
  land:[[42.0,91.5],[68.0,91.5]],
  preen:[[42.0,90.0],[65.0,90.0]],
  battleReady:[[38.8,91.3],[74.0,91.5]],
  battleAttack:[[46.0,91.0],[72.0,91.5]]
 },
 otulissa:{
  side:[[41.2,90.8],[68.4,89.1]],
  walk1:[[38.0,90.8],[64.0,89.8]],
  walk2:[[40.0,90.8],[66.0,89.8]],
  up:[[42.0,91.5],[58.0,91.5]],
  down:[[42.0,91.5],[58.0,91.5]],
  battleReady:[[31.6,92.0],[63.1,93.4]],
  battleAttack:[[35.0,91.5],[66.0,92.0]]
 },
 primrose:{
  side:[[42.6,91.8],[71.7,90.7]],
  walk1:[[39.0,91.8],[66.0,91.0]],
  walk2:[[41.0,91.8],[68.0,91.0]],
  up:[[42.5,92.0],[57.5,92.0]],
  down:[[42.5,92.0],[57.5,92.0]],
  battleReady:[[37.2,92.6],[74.0,90.4]],
  battleAttack:[[44.6,88.8],[68.0,92.1]]
 },
 eglantine:{
  side:[[40.2,90.7],[54.4,90.9]],
  walk1:[[36.0,90.7],[54.0,90.9]],
  walk2:[[39.0,90.7],[56.0,90.9]],
  up:[[42.0,91.5],[58.0,91.5]],
  down:[[42.0,91.5],[58.0,91.5]],
  battleReady:[[33.3,91.6],[59.2,91.8]],
  battleAttack:[[46.6,93.9],[55.6,92.7]]
 }
};

/** Calibrated painted Grip Claws attachment rig for Soren & Gylfie (PR #7 intake). */
export const GRIP_CLAW_RIG={"soren":{"side":{"vb":[240,220],"feet":[{"x":94,"y":202,"w":29,"h":20.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":141,"y":200,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"idleNeutral":{"vb":[240,220],"feet":[{"x":99,"y":203,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":138,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"idleListen":{"vb":[240,220],"feet":[{"x":111,"y":203,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":144,"y":201,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"idleStretch":{"vb":[240,220],"feet":[{"x":101,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":140,"y":201,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"walk1":{"vb":[240,220],"feet":[{"x":64,"y":193,"w":29,"h":20.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":14},{"x":144,"y":203,"w":29,"h":20.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"walk2":{"vb":[240,220],"feet":[{"x":73,"y":203,"w":29,"h":20.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":135,"y":201,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":1,"rot":-8}]},"up":{"vb":[240,220],"feet":[{"x":99,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":138,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"upWalk1":{"vb":[240,220],"feet":[{"x":101,"y":196,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":142,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"upWalk2":{"vb":[240,220],"feet":[{"x":98,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":139,"y":196,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"down":{"vb":[240,220],"feet":[{"x":99,"y":202,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":141,"y":202,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"downWalk1":{"vb":[240,220],"feet":[{"x":99,"y":195,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":140,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"downWalk2":{"vb":[240,220],"feet":[{"x":99,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":141,"y":195,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"launch":{"vb":[240,220],"feet":[{"x":96,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":138,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"flap1":{"vb":[240,220],"feet":[{"x":85,"y":195,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":16},{"x":110,"y":199,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":8}]},"flap2":{"vb":[240,220],"feet":[{"x":117,"y":137,"w":22,"h":17.1,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":12},{"x":138,"y":139,"w":22,"h":17.1,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":12}]},"land":{"vb":[240,220],"feet":[{"x":125,"y":196,"w":25,"h":19.4,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":-16},{"x":164,"y":194,"w":25,"h":19.4,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":-18}]},"preen":{"vb":[240,220],"feet":[{"x":106,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":144,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"perchBrace":{"vb":[240,220],"feet":[{"x":92,"y":201,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":143,"y":201,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"perchRegrip":{"vb":[240,220],"feet":[{"x":98,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":143,"y":200,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"perchNeutral":{"vb":[240,220],"feet":[{"x":104,"y":201,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":136,"y":201,"w":25,"h":27.7,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"perchSettle":{"vb":[240,220],"feet":[{"x":103,"y":201,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":137,"y":201,"w":25,"h":27.7,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"battleReady":{"vb":[334,600],"feet":[{"x":94,"y":570,"w":88,"h":61.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":218,"y":545,"w":76,"h":52.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"battleAttack":{"vb":[760,543],"feet":[{"x":274,"y":482,"w":76,"h":59.1,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":16},{"x":444,"y":492,"w":70,"h":54.4,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":15}]},"battleFlare":{"vb":[760,543],"feet":[{"x":290,"y":492,"w":74,"h":82.0,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":434,"y":498,"w":74,"h":82.0,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"scuffleShoulder":{"vb":[350,284],"feet":[{"x":132,"y":266,"w":60,"h":41.7,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":225,"y":263,"w":58,"h":40.3,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"scufflePeck":{"vb":[350,284],"feet":[{"x":146,"y":265,"w":58,"h":40.3,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":223,"y":263,"w":56,"h":38.9,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"scuffleShove":{"vb":[350,284],"feet":[{"x":157,"y":265,"w":58,"h":40.3,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":231,"y":263,"w":56,"h":38.9,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"idleBlink":{"vb":[240,220],"feet":[{"x":99,"y":203,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":138,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]}},"gylfie":{"side":{"vb":[240,220],"feet":[{"x":100,"y":203,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":141,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"idleNeutral":{"vb":[240,220],"feet":[{"x":105,"y":202,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":143,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"idleTilt":{"vb":[240,220],"feet":[{"x":104,"y":202,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":143,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"walk1":{"vb":[240,220],"feet":[{"x":55,"y":200,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":10},{"x":121,"y":203,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"walk2":{"vb":[240,220],"feet":[{"x":81,"y":203,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":146,"y":202,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":1,"rot":-6}]},"up":{"vb":[240,220],"feet":[{"x":98,"y":204,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":140,"y":204,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"upWalk1":{"vb":[240,220],"feet":[{"x":84,"y":190,"w":25,"h":24.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":138,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"upWalk2":{"vb":[240,220],"feet":[{"x":101,"y":203,"w":26,"h":25.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0},{"x":156,"y":190,"w":25,"h":24.0,"layer":"grip-claws-rear.webp","flipX":1,"rot":0}]},"down":{"vb":[240,220],"feet":[{"x":98,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":139,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"downWalk1":{"vb":[240,220],"feet":[{"x":98,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":143,"y":194,"w":25,"h":27.7,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"downWalk2":{"vb":[240,220],"feet":[{"x":95,"y":194,"w":25,"h":27.7,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":139,"y":203,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"launch":{"vb":[240,220],"feet":[{"x":102,"y":202,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":141,"y":202,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"flap1":{"vb":[240,220],"feet":[{"x":92,"y":200,"w":25,"h":19.4,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":10},{"x":121,"y":199,"w":25,"h":19.4,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":10}]},"flap2":{"vb":[240,220],"feet":[{"x":108,"y":156,"w":24,"h":18.7,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":14},{"x":132,"y":158,"w":24,"h":18.7,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":14}]},"land":{"vb":[240,220],"feet":[{"x":124,"y":191,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":-18},{"x":158,"y":183,"w":25,"h":19.4,"layer":"grip-claws-combat-underside.webp","flipX":-1,"rot":-22}]},"preen":{"vb":[240,220],"feet":[{"x":88,"y":202,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":122,"y":201,"w":25,"h":17.4,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"bankGlide":{"vb":[240,220],"feet":[{"x":108,"y":197,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":8},{"x":140,"y":197,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":8}]},"bankBank":{"vb":[240,220],"feet":[{"x":112,"y":191,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":8},{"x":145,"y":195,"w":26,"h":20.2,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":10}]},"bankBrake":{"vb":[240,220],"feet":[{"x":98,"y":197,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0},{"x":137,"y":197,"w":26,"h":28.8,"layer":"grip-claws-front.webp","flipX":1,"rot":0}]},"bankSettle":{"vb":[240,220],"feet":[{"x":99,"y":203,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":137,"y":203,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"battleReady":{"vb":[580,600],"feet":[{"x":165,"y":560,"w":134,"h":93.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":386,"y":548,"w":124,"h":86.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"battleAttack":{"vb":[760,517],"feet":[{"x":264,"y":444,"w":84,"h":65.3,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":14},{"x":428,"y":452,"w":80,"h":62.2,"layer":"grip-claws-combat-underside.webp","flipX":1,"rot":14}]},"idleBlink":{"vb":[240,220],"feet":[{"x":105,"y":202,"w":28,"h":19.5,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0},{"x":143,"y":201,"w":27,"h":18.8,"layer":"grip-claws-side-right.webp","flipX":-1,"rot":0}]},"idlePreen":{"vb":[240,220],"feet":[{"x":88,"y":202,"w":26,"h":18.1,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":122,"y":201,"w":25,"h":17.4,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]},"battleEcho":{"vb":[580,600],"feet":[{"x":222,"y":556,"w":128,"h":89.0,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0},{"x":364,"y":558,"w":124,"h":86.2,"layer":"grip-claws-side-right.webp","flipX":1,"rot":0}]}}};

/** Painted talon-layer filename prefixes for every wearable accessory (reuses GRIP_CLAW_RIG geometry). */
export const GEAR_LAYER_PREFIX={
 grip_claws:'grip-claws-',
 spur_talons:'spur-talons-',
 wind_anklet:'wind-anklet-',
 ember_guard:'ember-guard-',
 down_claws:'down-claws-',
 kielian_ice_talons:'kielian-ice-talons-',
 sea_glass_anklet:'wind-anklet-',
 sea_glass_anklet_plus:'wind-anklet-',
 fleck_iron_spurs:'spur-talons-',
 fleck_iron_spurs_plus:'spur-talons-',
 pitch_bound_grips:'grip-claws-',
 pitch_bound_grips_plus:'grip-claws-',
 silver_feather_charm:'wind-anklet-',
 silver_feather_charm_plus:'wind-anklet-'
};
export const GEAR_LAYER_TINT={
 sea_glass_anklet:'hue-rotate(155deg) saturate(1.35) brightness(1.06)',
 sea_glass_anklet_plus:'hue-rotate(155deg) saturate(1.45) brightness(1.10)',
 fleck_iron_spurs:'saturate(0.35) brightness(0.95) contrast(1.12)',
 fleck_iron_spurs_plus:'saturate(0.35) brightness(1.02) contrast(1.16)',
 pitch_bound_grips:'sepia(0.85) hue-rotate(-14deg) saturate(1.65) brightness(0.76)',
 pitch_bound_grips_plus:'sepia(0.85) hue-rotate(-14deg) saturate(1.75) brightness(0.82)',
 silver_feather_charm:'saturate(0.12) brightness(1.22) contrast(1.08)',
 silver_feather_charm_plus:'saturate(0.10) brightness(1.28) contrast(1.12)'
};
/** Resolve an accessory's painted talon layer for a GRIP_CLAW_RIG foot entry, or null if absent (vector fallback). */
export function resolveGearLayer(accId,baseLayer,assetExists=()=>true){
 const prefix=GEAR_LAYER_PREFIX[accId];
 if(!prefix||typeof baseLayer!=='string'||!baseLayer.startsWith('grip-claws-'))return null;
 const candidate=prefix+baseLayer.slice('grip-claws-'.length);
 return assetExists(candidate)?candidate:null;
}
const VALID_PORTRAIT_MOODS=new Set(['determined','worried','joyful']);
/** Resolve a dialogue portrait key for speaker + optional mood ('determined'|'worried'|'joyful'), falling back to normal portrait. */
export function resolveDialoguePortrait(speaker,castEntry,mood,assetExists=()=>true){
 const normalSrc=castEntry?.bust||castEntry?.portrait||castEntry?.battle||castEntry?.sprite||null;
 if(speaker&&mood&&VALID_PORTRAIT_MOODS.has(mood)){
  const moodKey=`${speaker}-portrait-${mood}.webp`;
  if(assetExists(moodKey))return {src:moodKey,useSorenAtlas:false,isMood:true};
 }
 return {src:normalSrc,useSorenAtlas:speaker==='soren',isMood:false};
}

/** UI acquisition / forge inventory icons only (NEVER used as worn decals). */
export const FORGE_REWARD_ICONS={
 iron_claws:'icon-bubos-iron-claws.webp',
 star_steel_talons:'icon-star-steel-talons.webp'
};

const _BUILD_FORGE_ACCESSORIES=()=>{
 const out={};
 const tradeoffs={
  sea_glass_anklet:'Nimble coastal charm; shines when fighting next to water tiles (~).',
  fleck_iron_spurs:'Purged iron spurs that negate the -2 DEF penalty inside magnetic fleck fields.',
  pitch_bound_grips:'Anchored pitch claws that prevent wind tiles from pushing the wearer.',
  silver_feather_charm:'Rare mobility charm granting +1 tile of movement range.'
 };
 const labelMap={mov:'MOV',att:'ATT',agi:'AGI',def:'DEF'};
 for(const base of Object.values(FORGE_ACCESSORIES||{})){
  const entry={
   cost:0,att:0,def:0,agi:0,mov:0,perchCoverBonus:0,craftedOnly:true,
   tradeoff:tradeoffs[base.id]||'Crafted at Bubo’s Forge.',
   ...base
  };
  out[entry.id]=entry;
  const mainStat=entry.mov?'mov':entry.att?'att':entry.agi?'agi':entry.def?'def':'att';
  const nextVal=Number(entry[mainStat]||0)+1;
  const re=new RegExp('\\+'+Number(entry[mainStat]||0)+'\\s+'+labelMap[mainStat]);
  const plusSummary=typeof entry.summary==='string'&&re.test(entry.summary)
   ?entry.summary.replace(re,'+'+nextVal+' '+labelMap[mainStat])
   :('+'+nextVal+' '+labelMap[mainStat]+(entry.summary?' · '+entry.summary:''));
  out[entry.id+'_plus']={
   ...entry,
   id:entry.id+'_plus',
   name:entry.name+'+',
   baseId:entry.id,
   isPlus:true,
   craftedOnly:true,
   [mainStat]:nextVal,
   summary:plusSummary,
   tradeoff:'Masterwork forge result (+1 '+labelMap[mainStat]+' over standard '+entry.name+').'
  };
 }
 return out;
};

/** Great Tree Forge per-owl accessories (one visible accessory slot; distinct from Band Iron Claws party reward). */
export const ACCESSORIES={
 grip_claws:{
  id:'grip_claws',name:'Grip Claws',slot:'talons',cost:0,icon:'icon-grip-claws.webp',
  att:0,def:1,agi:0,perchCoverBonus:10,
  summary:'+1 DEF · +10% Cover on T Perches',
  tradeoff:'Defensive perch stability (no ATT boost).',
  desc:'Notched steel talon-bands forged by Bubo to lock onto mossy ledges and canopy perches (+10% cover on T tiles).'
 },
 spur_talons:{
  id:'spur_talons',name:'Spur Talons',slot:'talons',cost:0,icon:'icon-spur-talons.webp',
  att:2,def:0,agi:-1,perchCoverBonus:0,
  summary:'+2 ATT · -1 AGI',
  tradeoff:'Heavier dives at the cost of slower turn order and slightly lower dodge.',
  desc:'Weighted iron fighting spurs hammered at the Forge Roots for decisive strikes.'
 },
 wind_anklet:{
  id:'wind_anklet',name:'Wind Anklet',slot:'talons',cost:0,icon:'icon-wind-anklet.webp',
  att:0,def:-1,agi:2,perchCoverBonus:0,
  summary:'+2 AGI · -1 DEF',
  tradeoff:'Earlier turn priority and sharper dodge, lighter protection on direct hits.',
  desc:'Feather-light silvered bronze ring woven with sea-reed for nimble scouts.'
 },
 ember_guard:{
  id:'ember_guard',name:'Ember-Guard Bands',slot:'talons',cost:0,icon:'icon-ember-guard-bands.webp',fallbackIcon:'icon-bubos-iron-claws.webp',
  requiresFlag:'buboFittingEarned',
  att:0,def:1,agi:0,maxMp:2,perchCoverBonus:0,counterReduction:2,
  summary:'+1 DEF · +2 Max MP · -2 Counter DMG taken',
  tradeoff:'Heat-tempered brass cuffs built to blunt counter-strikes rather than boost attack.',
  desc:'Smoked-brass talon cuffs fitted by Bubo after the Hoolemere Mist Patrol.'
 },
 down_claws:{
  id:'down_claws',name:'Great Down Battle Claws',slot:'talons',cost:0,icon:'icon-great-down-battle-claws.webp',fallbackIcon:'icon-spur-talons.webp',
  requiresFlag:'twilightQuestComplete',
  att:3,def:1,agi:0,maxMp:1,perchCoverBonus:0,
  summary:'+3 ATT · +1 DEF · +1 Max MP',
  tradeoff:'Heirloom Great Grey steel forged for decisive vanguard clashes.',
  desc:'Reclaimed from the scavengers of the Great Down. When equipped by Twilight, sharpens his combat instincts and Dual-Tech power.'
 },
 kielian_ice_talons:{
  id:'kielian_ice_talons',name:'Kielian Ice Talons',slot:'talons',cost:0,icon:'icon-kielian-ice-talons.webp',
  requiresFlag:'ch5Cleared',
  att:3,def:0,agi:2,maxMp:1,perchCoverBonus:0,
  summary:'+3 ATT · +2 AGI · +1 Max MP',
  tradeoff:'Cold-forged steel from the Bitter Sea rifts; sharpens dive speed and attack power.',
  desc:'Reclaimed from Commander Frost-Beak on the Bitter Sea ice shelf. Grants lethal striking speed in high gales.'
 },
 ..._BUILD_FORGE_ACCESSORIES()
};

/** Distinct Great Tree changeable Chaw training drills (kept separate from permanent story Chaw identity). */
export const CHAW_TRAINING={
 weather:{
  id:'weather',name:'Weather Chaw Drill',storyLabel:'Weather Interpretation',
  att:0,def:1,agi:2,perchCoverBonus:5,
  summary:'+2 AGI · +1 DEF · +5% Perch Cover',
  desc:'Read squalls and thermals to act earlier in the round and ride canopy perches safely.'
 },
 colliering:{
  id:'colliering',name:'Colliering Chaw Drill',storyLabel:'Colliering',
  att:2,def:0,agi:0,hp:2,
  summary:'+2 ATT · +2 Max HP',
  desc:'Carry glowing embers through smoke and strike hard when breaking enemy formations.'
 },
 navigation:{
  id:'navigation',name:'Navigation Chaw Drill',storyLabel:'Tracking & Navigation',
  att:0,def:0,agi:1,mp:3,mov:1,
  summary:'+1 MOV · +3 Max MP · +1 AGI',
  desc:'Chart star paths across open gaps for wider reach and deeper Technique stamina.'
 },
 rescue:{
  id:'rescue',name:'Search & Rescue Drill',storyLabel:'Search & Rescue',
  att:0,def:2,agi:0,hp:3,
  summary:'+2 DEF · +3 Max HP',
  desc:'Hold ground beside wounded allies and absorb heavy dives without yielding.'
 }
};

/** Story-earned Chaw Milestone branches unlocked by Ezylryb after returning from Hoolemere Mist Patrol. */
export const CHAW_MILESTONES={
 cinder_break:{
  id:'cinder_break',
  name:'Collier’s Cinder Break',
  actionLabel:'CINDER BREAK (2 MP · Range 2)',
  desc:'Learn CINDER BREAK (4 dmg + -2 DEF sunder for battle from range 2) to crack armored patrols.',
  grantsSpell:'cinder_break',
  movBonus:0
 },
 squall_wing:{
  id:'squall_wing',
  name:'Weather-Chaw Squall Wing',
  actionLabel:'SQUALL WARD (2 MP) + Perch Dodge',
  desc:'+1 MOV, learn SQUALL WARD (+2 AGI/+1 DEF ally mantle), and foes suffer -15% HIT when Soren holds a Canopy Perch (T).',
  grantsSpell:'squall_ward',
  movBonus:1,
  perchEvade:0.15
 }
};
export const chapter={
 id:1,
 kicker:'CHAPTER 1 · THE CAPTURE',
 title:'Escape from St. Aegolius',
 theme:'canyon',
 endWin:{kicker:'CHAPTER 1 COMPLETE',title:'Into the night',copy:'Soren and Gylfie slipped the iron grip of St. Aegolius on untested wings. Ahead lies the warm wind of Kuneer—and the first faint rumors of the Great Tree.'},
 endLose:{kicker:'THE GUARDS CLOSED THE PASSAGE',title:'Before both owls got through',copy:'Move both owls to the marked exit. Defeating the guards isn’t required.'},
 exploration:[
 '#############',
 '#...##.^.....',
 '#.#....##...E',
 'W###....M..EE',
 'W.....##....E',
 '#...........#',
 '#..T...v.T..#',
 '#...........#',
 'GGGG~~~~~GGGG'
 ],
 exploreLocation:'ST. AGGIE LEDGES',
 exploreBg:'map-ch1-ledges.webp',
 exits:{
  '7,1':{target:'stAggieWatch',spawn:[1,6],dir:1,label:'Climb to Upper Watchtower',tileLabel:'WATCHTOWER STAIRS',stair:true},
  '7,6':{target:'stAggiePits',spawn:[1,2],dir:1,label:'Climb down Recessed Stairwell to Pellet Pits',tileLabel:'PELLET STAIRS',stair:true},
  '0,3':{target:'prologue',spawn:[12,4],dir:-1,label:'Secret Canyon Crevasse West to Tyto Forest'},
  '0,4':{target:'prologue',spawn:[12,4],dir:-1,label:'Secret Canyon Crevasse West to Tyto Forest'},
  '12,2':{target:'campBetweenChapters',spawn:[1,3],dir:1,label:'Canyon Pass East to Star-Mirror Oasis'},
  '12,3':{target:'campBetweenChapters',spawn:[1,3],dir:1,label:'Canyon Pass East to Star-Mirror Oasis'},
  '12,4':{target:'campBetweenChapters',spawn:[1,4],dir:1,label:'Canyon Pass East to Star-Mirror Oasis'}
 },
 exploreNpcs:[
  {id:'grimble',x:6,y:6,dir:-1,gift:'herb',lines:[
   {speaker:'grimble',line:'Flatten your down against the basalt, fledglings. If a single moon-ray catches your breast feathers, the canyon guards will have you back in the pellet-sorting pits by midnight.'},
   {speaker:'soren',line:'Grimble! Come with us—you gave us back our minds and taught us our flight strokes!'},
   {speaker:'grimble',line:'An old Boreal owl with notched primaries can’t outfly their scouts, lad. Somebody has to hold the canyon behind you. Take this moss poultice—and by Glaux, don’t look back when you reach the cleft.'}
  ],doneLines:[
   {speaker:'grimble',line:'Fly low beneath the crag shadows, Soren. And never—never let them moon-blink away your own name.'}
  ]}
 ],
 exploreProps:[
  {id:'ch1-nook',kind:'chest',x:2,y:6,loot:'herb',lines:[
   {speaker:'soren',line:'Wait—wedged behind this boulder! A tiny pouch tied with dry grass!'},
   {speaker:'gylfie',line:'Healing herbs from the library stores! Grimble must have stashed them when the guards were moon-dazed. Tuck them under your wing quickly!'}
  ],doneLines:[
   {speaker:'gylfie',line:'Nothing left in that nook now but cold canyon grit and dry lichen.'}
  ]},
  {id:'ch1-lore',kind:'lore',x:10,y:7,lines:[
   {speaker:'soren',line:'A snag of silver-grey down caught on a stone spur... It smells faintly of pine pitch and sea-mist.'},
   {speaker:'soren',line:'Back in Tyto Forest, Da used to whisper tales of the Guardians of Ga’Hoole—owls in forged battle claws who fly through storm and fire to mend broken things.'},
   {speaker:'gylfie',line:'Elf owls don’t usually trade in bedtime legends, Soren... but tonight, let’s fly until we prove your Da was right.'}
  ]}
 ],
 start:[1,4], companion:[1,5], meeting:[3,3], passage:[11,3],
 battle:{
 escapeOnly:true,
 mapBg:'map-ch1-canyon.webp',
 map:[
 '#################',
 '#.......#.......#',
 '#..T....#...T..E#',
 '#.##....#..##...#',
 '#.....MMMMMM....#',
 '#...T...#.T.....#',
 '#..##...#..##...#',
 '#.......#.......#',
 '#....T.....T....#',
 'GGGGG~~~~~~~GGGGG'
 ],
 heroes:[
  {id:'soren',name:'Soren',cls:'BARN OWL',x:1,y:4,hp:15,mp:4,att:9,def:4,agi:5,mov:5,items:['herb'],spells:['branch_brace'],growth:{hp:2,att:2,def:1,agi:1}},
  {id:'gylfie',name:'Gylfie',cls:'ELF OWL',x:1,y:5,hp:11,mp:9,att:6,def:3,agi:9,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}}
 ],
 enemies:[
  {id:'guard1',name:'Patrol Guard',cls:'PATROL',x:10,y:4,hp:7,att:6,def:3,agi:5,mov:3,route:[[10,4],[11,4],[12,4],[12,5],[11,5],[10,5]]},
  {id:'guard2',name:'Patrol Guard',cls:'PATROL',x:12,y:1,hp:7,att:6,def:3,agi:4,mov:3,variant:1,route:[[12,1],[13,1],[14,1],[13,1]]},
  {id:'guard3',name:'Patrol Guard',cls:'PATROL',x:13,y:6,hp:7,att:6,def:3,agi:5,mov:3,variant:2,route:[[13,6],[13,5],[14,5],[13,5]]}
 ],
 scriptedOpening:{
  ally:{id:'grimble',name:'Grimble',cls:'MENTOR',x:4,y:4,hp:18,maxHp:18,att:9,def:4,agi:6,mov:4,notchedWing:true},
  highlights:{
   moon:[[6,4],[7,4],[8,4],[9,4],[10,4],[11,4]],
   cover:[[4,5],[5,8],[11,8],[10,5],[12,2]],
   exit:[[15,2]]
  },
  grimbleStepTo:[7,4],
  guardConverge:{guard1:[8,4],guard2:[9,4],guard3:[7,5]},
  round1GuardPositions:{guard1:[8,4],guard2:[9,4],guard3:[7,5]},
  fallTile:[7,4],
  fallSprite:'battle-grimble-fall.webp',
  fallInspect:'Grimble · Held the bridge to clear the lower ledges.'
 }
 },
 scenes:{
 opening:[
  {speaker:'registrar',line:'One arrival.'},
  {speaker:'soren',line:'Two. You missed her.'},
  {speaker:'registrar',line:'I didn’t ask how many.'},
  {speaker:'gylfie',enter:{id:'gylfie',path:[[2,6],[2,5],[1,5]]},line:'You didn’t have to ask. You just wrote it wrong.'},
  {speaker:'registrar',line:'Quiet, both of you. Names stay outside the canyon rim. In here you answer to your number—47-2 for the Barn Owl, 47-3 for the little one. Step left of the white line and follow the Boreal owl to the sleeping ledges.'},
  {speaker:'grimble',line:'This way. Keep your wings tucked and your beaks shut.'},
  {speaker:'soren',line:'Would it have been better if I hadn’t said anything?'},
  {speaker:'gylfie',line:'No. I liked that you noticed. And did you see that Boreal owl’s eyes? He didn’t even write our numbers down.'},
  {speaker:'soren',line:'He wears their collar-mark, Gylfie. He works for the ones who took us.'},
  {speaker:'gylfie',line:'I know. Don’t trust him—just watch him. Come on, let’s see where they’re putting us.'}
 ],
 gate:[
  {speaker:'grimble',line:'See that notch with the sky in it? Beyond it, the cliff drops away into open air. Both of you go that far—don’t stop until your wings catch the draft.'},
  {speaker:'gylfie',line:'There’s room right behind me for you, Grimble. We can take it slow.'},
  {speaker:'grimble',line:'There’s room for a patrol guard right behind you too, little one. With this notched wing I can’t outfly their scouts—I’d only drag them onto your tails. I’m staying on this side of the cleft.'},
  {speaker:'soren',line:'No! You taught us to fly—you gave us back our names! I want another answer, Grimble!'},
  {speaker:'grimble',line:'So do I, lad.'}
 ],
 escape:[
  {speaker:'soren',line:'Over the canyon, I felt the wind lift my wing, just like Grimble showed me. I wish he’d made it out with us.'},
  {speaker:'gylfie',line:'He’s the reason we’re standing out here under open sky, Soren. He wanted us to make it—and we did.'},
  {speaker:'soren',line:'He told me not to grab the air. Just pick a spot to put my feet.'},
  {speaker:'gylfie',line:'Then let’s pick one where we can actually rest them. Look down to the east—see where the stars break up on the water?'},
  {speaker:'soren',line:'I see it... it’s shining like a mirror. And Tyto?'},
  {speaker:'gylfie',line:'West, back along the outer rim—a long flight for tired wings. We’ll look homeward once we’re strong enough, Soren. Say which way, and I’ll come with you. Tonight, let’s get down to that water.'}
 ]
 }
};

export const chapter2={
 id:2,
 kicker:'CHAPTER 2 · THE DESERT OF KUNEER',
 title:'Raiders of the Dunes',
 theme:'desert',
 exploreBg:'map-ch2-kuneer.webp',
 endWin:{kicker:'CHAPTER 2 COMPLETE',title:'The Band is formed',copy:'Soren, Gylfie, Digger, and Twilight drove back Jatt and Jutt across the singing dunes! Four free owls stand beneath the stars—bound for the Sea of Hoolemere and the Great Tree.'},
 endLose:{kicker:'RECOVER AT A SAFE PERCH',title:'We know where the ground gives now',copy:'Gylfie: “We know where the ground gives now.” Digger: “Shall we try the ridge this time?”'},
 exploration:[
 '###############',
 '#DDDD..^..DDDD#',
 '#D.TD..D..D..D#',
 'WDDDD..D..D..DE',
 'WD..##...##..DE',
 '#DDDD.....DDDD#',
 '#D.T..D~D..T.D#',
 '#DDDDDD~DDDDDD#',
 'GGGG~~~~~~~GGGG'
 ],
 exploreLocation:'KUNEER BURROWS',
 exits:{
  '7,1':{target:'kuneerDunes',spawn:[13,6],dir:1,label:'Climb Sandstone Ramp to High Dunes Overlook',tileLabel:'SANDSTONE RAMP',ramp:true},
  '0,3':{target:'campBetweenChapters',spawn:[13,3],dir:-1,label:'Burrow Tunnel West to Star-Mirror Oasis'},
  '0,4':{target:'campBetweenChapters',spawn:[13,4],dir:-1,label:'Burrow Tunnel West to Star-Mirror Oasis'},
  '14,3':{target:'chapter3',spawn:[1,4],dir:1,label:'Follow East Sand Trail toward Hoolemere',tileLabel:'EAST SAND TRAIL'},
  '14,4':{target:'chapter3',spawn:[1,4],dir:1,label:'Follow East Sand Trail toward Hoolemere',tileLabel:'EAST SAND TRAIL'}
 },
 exploreNpcs:[
  {id:'digger',x:2,y:5,dir:-1,dynamic:'burrowGuide',lines:[
   {speaker:'digger',line:'I keep two doors. That way if somebody’s watching one, I still have somewhere to go.'},
   {speaker:'soren',line:'Are they watching the other one now?'},
   {speaker:'digger',line:'They moved up along the eastern ridge. Can you come that far with me?'}
  ],doneLines:[
   {speaker:'digger',line:'Follow the sand east. There’s cover beside the rocks.'}
  ]},
  {id:'traveler',variant:1,x:4,y:6,dir:1,gift:'herb',lines:[
   {speaker:'traveler',line:'Great Glaux in the scrub! An enormous, moon-faced barn owl! Wait—no metal prison band on your talons. You’re free owls!'},
   {speaker:'gylfie',line:'Free, slightly dusty, and looking for two particular bullies. Have you spotted St. Aggie sentries nearby?'},
   {speaker:'traveler',line:'Twin brutes—Jatt and Jutt! They nearly kicked my cactus nest to splinters! Take this dried aloe-herb before you go near the eastern pass!'}
  ],doneLines:[
   {speaker:'traveler',line:'Stick to the prickly pear and cholla cover when you fight—those spines hurt raiders far worse than owls!'}
  ]},
 ],
 exploreProps:[
  {id:'ch2-chest',kind:'chest',x:2,y:2,loot:'herb',lines:[
   {speaker:'gylfie',line:'A woven yucca basket tucked beneath the shade of this saguaro!'},
   {speaker:'soren',line:'Fresh desert Healing Herbs inside! Somebody left supplies for wandering owls.'}
  ],doneLines:[
   {speaker:'soren',line:'Only warm desert grit inside the yucca basket now.'}
  ]},
  {id:'ch2-tracks',kind:'lore',x:12,y:6,lines:[
   {speaker:'soren',line:'Deep, jagged claw marks pressed into the crust of the salt pan.'},
   {speaker:'gylfie',line:'Heavy sentries landed here looking for burrows. We’d best keep tight formation when we cross the ridge.'}
  ]}
 ],
 start:[1,4], companion:[1,5], npc:null,
 battle:{
  mapBg:'map-12-kuneer-ambush-battle.webp',
  map:[
  '#################',
  '#DDD.T..D..T.DDD#',
  '#DD.##..D..##.TD#',
  '#D....DMMMDD..DE#',
  '#D.T..MMMMM..#DD#',
  '#DDDD.#D~D#.T.DD#',
  '#D.##.DD~DD.##.D#',
  '#D..T..DDD..T.DD#',
  '#DDDDD.....DDDDD#',
  'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'BARN OWL',lv:2,x:1,y:4,hp:17,mp:6,att:11,def:5,agi:7,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:2,x:1,y:5,hp:12,mp:11,att:7,def:4,agi:11,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'BURROWING',lv:2,x:6,y:6,hp:15,mp:6,att:8,def:4,agi:10,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}}
  ],
  reinforcements:[
   {id:'twilight',name:'Twilight',cls:'GREAT GREY',lv:2,x:7,y:1,hp:22,mp:6,att:12,def:6,agi:5,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1},
    joinRound:2,spawnFrom:[7,0],joinLine:'Is this the whole welcoming party?',joinLines:[
     {speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'Is this the whole welcoming party?'},
     {speaker:'gylfie',line:'It was smaller before you landed in it.'},
     {speaker:'twilight',line:'Splendid. I do hate to make an entrance for nobody.'},
     {speaker:'digger',line:'Try to leave the rocks standing. We’re using those.'},
     {speaker:'twilight',line:'They can stay. The others can go.'}
    ]}
  ],
  enemies:[
   {id:'raider1',name:'Desert Scout',cls:'SCOUT',x:10,y:6,hp:8,att:7,def:3,agi:6,mov:3,variant:1,route:[[10,6],[11,6],[10,7],[9,7]]},
   {id:'raider2',name:'Desert Scout',cls:'SCOUT',x:10,y:3,hp:8,att:7,def:3,agi:5,mov:3,variant:2,route:[[10,3],[9,2],[10,2],[11,3]]},
   {id:'jutt',name:'Jutt',cls:'SENTRY',x:12,y:4,hp:11,att:8,def:4,agi:6,mov:3,variant:0,boss:true,route:[[12,4],[11,4],[12,3]]},
   {id:'jatt',name:'Jatt',cls:'LEADER',x:14,y:2,hp:13,att:9,def:4,agi:7,mov:3,variant:0,boss:true,route:[[14,2],[14,3],[13,2]]}
  ]
 },
 scenes:{
  opening:[
   {speaker:'gylfie',line:'Look at that dark slit by the trail. The sand just moved.'},
   {speaker:'unseen_owl',hidePortrait:true,line:'A little farther back, if you please. You’re standing on my other door.'},
   {speaker:'digger',enter:{id:'digger',path:[[1,4],[2,4],[2,5]],flight:false},line:'Thank you. Digger. I’d have used the front door, but there’s someone up on the ridge.'},
   {speaker:'soren',line:'Someone you know?'},
   {speaker:'digger',line:'Someone who kicked sand down the chimney. Will you walk with me?'}
  ],
  gate:[
   {speaker:'digger',line:'The pale sand is open. Stand there when they look this way, and they’ll spot you.'},
   {speaker:'gylfie',line:'We can stop behind the low cactus patches. From there we can see out without standing in the open.'},
   {speaker:'soren',line:'Digger, show us the first bit of cover.'}
  ],
  escape:[
   {speaker:'digger',line:'What I meant to say was thank you.'},
   {speaker:'gylfie',line:'You did.'},
   {speaker:'digger',line:'...for moving off my door. The other part was rather more than that.'},
   {speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'Twilight, in case anyone wanted to thank me by name.'},
   {speaker:'soren',line:'Soren. That’s Gylfie.'},
   {speaker:'gylfie',line:'I can do my own introductions.'},
   {speaker:'soren',line:'I know. I just like getting to say we’re both here.'},
   {speaker:'gylfie',line:'We are.'},
   {speaker:'soren',line:'I need to see my hollow. Just once.'},
   {speaker:'digger',line:'Then let’s leave a mark here for the way back.'},
   {speaker:'system',line:'Chronicle: Optional: Return to Tyto. Ask at the Oasis about the western route.'}
  ]
 }
};

export const campBetweenChapters={
 id:'hub1',
 theme:'desert',
 exploreLocation:'STAR-MIRROR OASIS',
 exploreBg:'map-camp-oasis.webp',
 exploration:[
 '###############',
 '#DDDD..#^.DDDD#',
 '#D..DDDDDDD..D#',
 'WD.....~.....DE',
 'WD....~~~....DE',
 '#DD...~~~...DD#',
 '#D..T.DDD.T..D#',
 '#DDDDDDDDDDDDD#',
 'GGGG~~~~~~~GGGG'
 ],
 start:[2,4],companion:[2,5],
 exits:{
  '8,1':{target:'kuneerDunes',spawn:[1,6],dir:1,label:'Climb the sandstone ramp to High Dunes',tileLabel:'SANDSTONE RAMP',ramp:true},
  '0,3':{target:'chapter',spawn:[11,3],dir:-1,label:'Canyon Pass West to St. Aegolius Ledges'},
  '0,4':{target:'chapter',spawn:[11,4],dir:-1,label:'Canyon Pass West to St. Aegolius Ledges'},
  '14,3':{target:'chapter2',spawn:[1,3],dir:1,label:'Follow East Sand Trail to Kuneer Burrows',tileLabel:'EAST SAND TRAIL'},
  '14,4':{target:'chapter2',spawn:[1,4],dir:1,label:'Follow East Sand Trail to Kuneer Burrows',tileLabel:'EAST SAND TRAIL'}
 },
 opening:[
  {speaker:'soren',line:'It’s warm... I thought my feet were going to stay cold forever.'},
  {speaker:'gylfie',line:'That’s sand, Soren. We really made it to the edge of Kuneer.'},
  {speaker:'soren',line:'Wait—that means we’re close to your desert, Gylfie! And there’s a lantern burning by the pool—somebody’s camping there.'},
  {speaker:'gylfie',line:'Doesn’t look like a St. Aggie patrol—too much light, and only one owl. Come on, let’s warm up by the fire and see who keeps the lantern.'}
 ],
 exploreNpcs:[
  {id:'brother',variant:2,x:9,y:3,dir:-1,approach:[9,4],heal:true,lines:[
   {speaker:'brother',line:'Glauxian peace upon your weary wings, young ones. Come closer to the lantern—you look as though you’ve flown straight out of a hard night. I am Brother Barnabus, keeper of the Star-Mirror pool.'},
   {speaker:'soren',line:'We... we just escaped from St. Aegolius Canyon. We didn’t know where else to land.'},
   {speaker:'brother',line:'Then drink, rest your primaries, and let the warm sand take the chill from your talons. No canyon patrol crosses this pool while my lantern burns.'},
   {speaker:'soren',line:'Brother Barnabus... my father back in Tyto used to tell stories of the Great Tree of Ga’Hoole—an island of Guardians who help lost owls. Do you know if it’s real?'},
   {speaker:'brother',line:'More real than the canyon behind you, young Barn Owl. Far east past the dunes of Kuneer lies the Sea of Hoolemere—and out in its mists stands the Great Tree. When your wings feel steady, follow the sandy trail straight east past the pool toward the Kuneer Burrows. The sandstone ramp to the north climbs up to the High Dunes overlook, if you wish to scout the desert wind first.'},
   {speaker:'gylfie',line:'Thank you, Brother Barnabus. We really needed a quiet place out of the wind.'}
  ],doneLines:[
   {speaker:'brother',line:'Follow the dry sandy trail east—keeping the pool on your right at first—to reach the burrows of Kuneer. Rest by the fire as long as you need.'}
  ]}
 ],
 exploreProps:[
  {id:'hub-fire',kind:'fire',x:7,y:6,lines:[
   {speaker:'soren',line:'Hold still a second—these hearth stones are even warmer than the sand.'},
   {speaker:'gylfie',line:'You can have that side, Soren. It’s completely out of the wind.'},
   {speaker:'soren',line:'Eglantine always got the side out of the wind at home.'},
   {speaker:'gylfie',line:'Then we’ll save it for her again when we find her. First we rest, then we find out what’s waiting east—and when we’re ready, we’ll look back toward Tyto together.'}
  ]},
  {id:'hub-chest',kind:'chest',x:3,y:2,loot:'herb',lines:[
   {speaker:'gylfie',line:'Inside that hollow driftwood root—a fresh bundle of Healing Herbs!'},
   {speaker:'soren',line:'Left by other wanderers seeking the Great Tree. That will help plenty on the road to Kuneer.'}
  ],doneLines:[
   {speaker:'soren',line:'Only warm desert sand inside the driftwood hollow now.'}
  ]}
 ]
};

// Painted interior inside the Tyto fir hollow (replaces flat inline SVG).
export const familyNest={
 id:'familyNest',theme:'forest',solo:true,exploreLocation:'INSIDE THE FAMILY HOLLOW',
 exploreBg:'map-family-nest.webp',
 exploration:['##########','##########','##.....###','#.......EE','#........#','##########','##########'],
 tileAnchors:{
  '2,2':[2.56,2.22],'3,2':[3.08,2.26],'4,2':[3.58,2.22],
  '2,3':[2.16,3.44],'3,3':[3.20,3.52],'4,3':[4.28,3.36]
 },
 hopEdges:{
  '2,2|2,3':{arcHeight:0.16,steps:3,ms:55},
  '3,2|3,3':{arcHeight:0.16,steps:3,ms:55},
  '4,2|4,3':{arcHeight:0.16,steps:3,ms:55},
  '4,2|5,2':{arcHeight:0.12,steps:3,ms:50}
 },
 exits:{
  '8,3':{target:'tytoBough',spawn:[3,2],dir:1,label:'Step out onto the Home Bough'},
  '9,3':{target:'tytoBough',spawn:[3,2],dir:1,label:'Step out onto the Home Bough',silentCue:true}
 },
 start:[5,2],exploreProps:[],exploreNpcs:[]
};

// Playable switchback fitted directly to painted Tyto-Home-Bough-Higgsfield art (16x9 of 64x64 tiles).
// Grounded pre-flight route: glowing doorway [2,2] <-> upper limb [3..10,2] -> trunk drop hop [3,2]<->[3,3]
// -> living S-branch [3..6,3]->[6,4]->[4..6,4]->[4..6,5] -> root slope [6..8,6] -> clearing trail [8..13,7].
export const tytoBough={
 id:'tytoBough',
 theme:'forest',
 solo:true,
 exploreLocation:'HOME BOUGH · TREE DESCENT',
 exploreBg:'map-tyto-home-bough-descent.webp',
 exploration:[
  '################',
  '################',
  '##W.TTTTTTT#####',
  '###....#########',
  '####...#########',
  '####...#########',
  '######...#######',
  '########.....E##',
  '################'
 ],
 blockedEdges:[
  '4,2|4,3','5,2|5,3','6,2|6,3',
  '4,3|4,4','5,3|5,4',
  '5,4|5,5','6,4|6,5'
 ],
 hopEdges:{
  '3,2|3,3':{arcHeight:0.42,steps:4,ms:72},
  '6,3|6,4':{arcHeight:0.16,steps:3,ms:55},
  '4,4|4,5':{arcHeight:0.16,steps:3,ms:55},
  '6,5|6,6':{arcHeight:0.14,steps:3,ms:55},
  '7,6|8,6':{arcHeight:0.14,steps:3,ms:55},
  '8,6|8,7':{arcHeight:0.14,steps:3,ms:55}
 },
 tileAnchors:{
  '2,2':[1.88,1.46],'3,2':[2.91,1.58],'4,2':[4.00,1.36],'5,2':[5.00,1.17],'6,2':[6.00,1.12],
  '7,2':[7.00,1.06],'8,2':[8.00,1.08],'9,2':[9.00,1.15],'10,2':[9.75,1.32],
  '3,3':[3.03,2.86],'4,3':[4.00,2.99],'5,3':[5.00,3.02],'6,3':[5.72,3.14],
  '6,4':[5.66,3.49],'5,4':[4.97,3.86],'4,4':[4.22,4.17],
  '4,5':[4.06,4.67],'5,5':[4.94,4.88],'6,5':[5.81,5.24],
  '6,6':[6.38,5.52],'7,6':[7.16,5.99],'8,6':[8.03,6.36],
  '8,7':[8.34,6.71],'9,7':[9.22,6.92],'10,7':[10.16,6.96],'11,7':[11.12,6.83],'12,7':[12.06,6.61],'13,7':[12.84,6.27]
 },
 start:[3,2],
 exits:{
  '2,2':{target:'familyNest',spawn:[7,3],dir:-1,label:'Step inside the Family Hollow',enterNest:true},
  '13,7':{target:'prologue',spawn:[2,4],dir:1,label:'Follow clearing trail to Home Hollow'}
 },
 exploreProps:[
  {id:'bough-lookout',kind:'lore',x:10,y:2,approach:[9,2],label:'Mossy bough lookout',lines:[
   {speaker:'soren',line:'Way out past the needles I can see our mossy hollow field and the moonlit clearing trail. The living branch wraps right down the trunk below us.'}
  ]}
 ],
 exploreNpcs:[]
};

export const tytoFloor={
 id:'tytoFloor',
 theme:'forest',
 solo:true,
 exploreLocation:'TYTO FOREST FLOOR',
 exploreBg:'map-tyto-floor.webp',
 exploration:[
 '###############',
 '###############',
 '###.......#####',
 '##........TT###',
 '#..TT........##',
 '#.............#',
 '#.............#',
 '##.##.....##.##',
 '###############'
 ],
 start:[2,5],
 rootCover:[4,4],
 rootHollow:[10,3],
 shadowSweep:{row:4,cols:[3,4,5,6,7,8,9,10,11]},
 exploreHint:'Stay low behind the mossy root [4,4] when the shadow passes, then slip into the white-tipped root hollow [10,3].',
 exits:{},
 exploreNpcs:[],
 exploreProps:[
  {id:'floor-root-hollow',kind:'lore',x:10,y:3,label:'White-tipped root hollow'}
 ]
};

export const LEGACY_TYTO_SCUFFLE_MAPS=[
 [
  '###############',
  '#...##...##...#',
  '#.T....~....T.#',
  '#..M..~~~..M..#',
  '#.T..M...T....#',
  '#....T...M.T..#',
  '#..##.....##..#',
  '#....~...~....#',
  'GGGG~~~~~~~GGGG'
 ]
];

export const tytoScuffle={
 id:'tytoScuffle',
 nonLethal:true,
 returnSpots:{soren:[5,4],eglantine:[6,5]},
 kicker:'TYTO CLEARING · YOUNG-OWL SCUFFLE',
 title:'Stand Up for Eglantine',
 theme:'forest',
 mapBg:'map-tytowest-clearing.webp',
 endWin:{kicker:'SCUFFLE CLEARED',title:'They won’t be back for more',copy:'Bramble and Finch scrambled back up the fir trunk with ruffled feathers. Eglantine kept her star-pebble safe!'},
 endLose:{kicker:'CATCH YOUR BREATH',title:'Mrs. Plithiver steps in',copy:'Mrs. Plithiver: “Back up and catch your breath, dears—try keeping to the Flower Boughs (30% cover) this time!”'},
 map:[
 '###############',
 '#...##...##...#',
 '#.T....~....T.#',
 '#..M..~~~..M..#',
 '#.T..M~~~T....#',
 '#....T.~.M.T..#',
 '#..##.....##..#',
 '#..##~...~##..#',
 'GGGG~~~~~~~GGGG'
 ],
 heroes:[
  {id:'soren',name:'Soren',cls:'BARN OWL',x:11,y:4,hp:15,mp:4,maxMp:4,att:8,def:4,agi:6,mov:5,items:['herb'],spells:['branch_brace'],growth:{hp:2,att:2,def:1,agi:1}},
  {id:'eglantine',name:'Eglantine',cls:'OWLET',x:10,y:5,hp:11,mp:4,maxMp:4,att:5,def:3,agi:7,mov:5,items:['herb'],spells:['cheer'],growth:{hp:1,att:1,def:1,agi:1}}
 ],
 enemies:[
  {id:'bramble',name:'Bramble',cls:'OWLET',x:5,y:4,hp:9,att:5,def:2,agi:5,mov:3,hunting:true,route:[[5,4],[4,4],[5,5]],yieldLine:'All right, all right—yield! Yield! Who taught a nestling to wing-box like that?!'},
  {id:'finch',name:'Finch',cls:'OWLET',x:4,y:5,hp:8,att:4,def:2,agi:4,mov:3,hunting:true,route:[[4,5],[5,5],[5,6]],yieldLine:'Ow! Watch my tail feathers! That little one bites!'}
 ]
};

export const prologue={
 id:'prologue',
 theme:'forest',
 solo:true,
 exploreLocation:'TYTO FOREST HOLLOW',
 exploreBg:'map-prologue-tyto.webp',
 exploration:[
 '###############',
 '#....##^##....#',
 '#.T....M##..T.#',
 'W..##...##....#',
 'W......M.....EE',
 '#..T.......T..#',
 '#....##.##....#',
 '#..~.##v##.~..#',
 'GGGG~~~~~~~GGGG'
 ],
 silentEdgeCues:['13,4'],
 exits:{
  '7,1':{target:'tytoHigh',spawn:[13,6],dir:-1,label:'Climb branch notches to High Fir Canopy'},
  '7,7':{target:'tytoPebble',spawn:[13,2],dir:-1,label:'Climb root steps down to Pebble Bank'},
  '0,3':{target:'tytoWest',spawn:[13,3],dir:-1,label:'Walk West along the bough to Brook Clearing'},
  '0,4':{target:'tytoWest',spawn:[13,4],dir:-1,label:'Walk West along the bough to Brook Clearing'}
 },
 start:[2,3],
 opening:[
  {speaker:'plithiver',line:'Soren! Soren, wake up, sweet owlet! Dusk is rising softly through the fir boughs, and you’ve got moss fluff right in your facial disc!'},
  {speaker:'soren',emote:{id:'soren',kind:'jump'},line:'Mmph... Already evening, Mrs. P? I was dreaming of silver mist and owls carrying burning embers to the Great Tree!'},
  {speaker:'plithiver',line:'Embers indeed! You were snoring loud enough to rattle the acorns off the sill! Stretch those downy wings and roam the hollow awhile—Noctus and Marella are out east, Kludd is sulking up north, and little Eglantine is bursting to talk to you!'}
 ],
 exploreNpcs:[
  {id:'plithiver',x:3,y:2,dir:-1,lines:[
   {speaker:'plithiver',line:'Mind your talons on the fresh moss, dear! I spent half the afternoon sweeping away earwigs and mite-husks—a tidy hollow makes for a sound gizzard!'},
   {speaker:'plithiver',line:'And stay well away from the steep outer branch edge until your true flight feathers finish coming in!'}
  ],doneLines:[
   {speaker:'plithiver',line:'Visit your father Noctus and mother Marella on the east perch whenever you like, sweet Soren.'}
  ]},
  {id:'eglantine',x:6,y:4,dir:-1,lines:[
   {speaker:'eglantine',emote:{id:'eglantine',kind:'jump'},line:'Duck, Soren. You’re blocking my star.'},
   {speaker:'soren',line:'You have a star?'},
   {speaker:'eglantine',line:'Only when you duck.'}
  ],doneLines:[
   {speaker:'eglantine',line:'Only when you duck.'}
  ]},
  {id:'kludd',x:10,y:2,dir:-1,lines:[
   {speaker:'kludd',line:'Still babbling about bedtime stories, Soren? Legends of Ga’Hoole are pure fairy fluff concocted to keep hatchlings from tumbling out of their hollows.'},
   {speaker:'soren',line:'They aren’t just fairy fluff, Kludd! Even Da says those old songs keep owls free.'},
   {speaker:'kludd',line:'Da fills your head with mush. Out in the real forest, the strong rule the weak and the weak get eaten. Now hop off my hunting perch before I peck your crest.'}
  ],doneLines:[
   {speaker:'kludd',line:'Go bother Marella if you want bedtime wisdom.'}
  ]},
  {id:'noctus',x:10,y:5,dir:-1,lines:[
   {speaker:'noctus',line:'Ah, there is my young dreamer. Listen closely to the wind sighing through the fir needles tonight, Soren.'},
   {speaker:'noctus',line:'Every true owl carries a compass inside their gizzard. As long as you remember who you are and keep asking questions, no dark night can ever trap your spirit.'}
  ],doneLines:[
   {speaker:'noctus',line:'Take pride in your Tyto blood, son. And stay off the east lookout until your flight feathers are in.'}
  ]},
  {id:'marella',x:12,y:5,dir:-1,gift:'herb',lines:[
   {speaker:'marella',line:'Come get a preening hug before dusk deepens, my brave boy! Look—I tucked a fresh Healing Herb into a leaf pouch for you.'},
   {speaker:'soren',line:'Thanks, Mum! Why do you and Da seem so watchful tonight? Even Mrs. P is twitchier than usual.'},
   {speaker:'marella',line:'Owls have been vanishing beyond the forest rim, little one. Stay close to home tonight... and never forget how loved you are.'}
  ],doneLines:[
   {speaker:'marella',line:'Keep that Healing Herb tucked safely under your wing-covert, little one.'}
  ]}
 ],
 exploreProps:[
  {id:'tyto-chest',kind:'chest',x:1,y:5,loot:'herb',lines:[
   {speaker:'soren',line:'Inside our hollow’s twig chest: a shiny blue jay feather, three dried iridescent beetles... and an extra Healing Herb tucked away by Mum!'}
  ],doneLines:[
   {speaker:'soren',line:'Just my collection of shiny acorn caps and smooth river pebbles left inside.'}
  ]},
  {id:'tyto-stone',kind:'stone',x:3,y:5,lines:[
   {speaker:'soren',line:'An old mossy stone carved with stars beside the forest brook...'},
   {speaker:'soren',line:'“From King Hoole’s ember, courage burns brighter than shadow.” Da always whispers that verse before winter.'}
  ]}
 ],
 exitScene:[
  {speaker:'soren',line:'Just one quick peek over the eastern bough while everyone is hunting...'},
  {speaker:'soren',emote:{id:'soren',kind:'jump'},line:'Whoa—! The loose bark gave way beneath my talons—! My flight feathers aren’t strong enough yet—!'},
  {speaker:'plithiver',line:'Soren! Hold on to the bough! Merciful Glaux—something heavy just struck the trunk below us!'}
 ]
};

export const chapter3={
 id:3,
 kicker:'CHAPTER 3 · THE GREAT TREE',
 title:'Crows at First Light',
 theme:'tree',
 battleTheme:'daylight',
 exploreLocation:'GREAT TREE OF GA’HOOLE',
 exploreBg:'map-14-great-tree-council-hollow.webp',
 endWin:{kicker:'CHAPTER 3 COMPLETE',title:'Guardians in training',copy:'Using canopy cover and Bubo’s forged Iron Claws, Soren’s expanded six-owl Band scattered the crow flock along the bright Hoolemere cliffs! The Parliament has officially recognized your courage.'},
 endLose:{kicker:'THE CROWS HOLD THE SHORE',title:'Mobbed in daylight',copy:'Don’t hover over open sunlit sky (0% cover) alone! Land in Canopy Perches (30% cover), talk to Bubo in the Great Tree for Iron Claws (+2 ATT), and stun leaders with Star Sight & Echo!'},
 exploration:[
 '################',
 '#...##..^.##...#',
 '#.T....D.....T.#',
 'W..##....##...EE',
 'WDDDDDDDDDDDDDEE',
 '#..T..DDDD..T.EE',
 '#....##.v##....#',
 '#.D.###vv###...#',
 '#..~~~~~~~~~~..#',
 'GGGG~~~~~~~~GGGG'
 ],
 start:[2,4],companion:[1,4],
 exits:{
  '8,1':{target:'treeCanopy',spawn:[1,6],dir:1,label:'Climb wooden stairs to Upper Flight Deck'},
  '8,6':{target:'treeRoots',spawn:[1,6],dir:1,label:'Descend wooden stairs to Forge Roots'},
  '7,7':{target:'treeRoots',spawn:[1,6],dir:1,label:'Descend wooden stairs to Forge Roots'},
  '8,7':{target:'treeRoots',spawn:[1,6],dir:1,label:'Descend wooden stairs to Forge Roots'},
  '0,3':{target:'chapter2',spawn:[13,3],dir:-1,label:'Flight West back to Kuneer Burrows'},
  '0,4':{target:'chapter2',spawn:[13,4],dir:-1,label:'Flight West back to Kuneer Burrows'},
  '15,3':{target:'chapter4',spawn:[1,3],dir:1,label:'Coastal Trail East to Puffin Coast'},
  '15,4':{target:'chapter4',spawn:[1,4],dir:1,label:'Coastal Trail East to Puffin Coast'}
 },
 exploreNpcs:[
  {id:'digger',x:5,y:5,dir:1,lines:[
   {speaker:'digger',line:'Listen. Put your feet flat. These roots go down further than any burrow I ever dug, and there’s water moving somewhere under them. A tree that drinks that deep isn’t easily knocked over.'},
   {speaker:'soren',mood:'joyful',line:'A living fortress for free owls... We really made it, Digger. Real Guardians everywhere you look!'}
  ],doneLines:[
   {speaker:'digger',line:'Bubo’s forge is down in the roots. I can feel his hammer through my feet—three strokes, then a rest. You should go and meet him.'}
  ]},
  {id:'twilight',x:6,y:5,dir:-1,lines:[
   {speaker:'twilight',mood:'joyful',emote:{id:'twilight',kind:'jump'},line:'Now this is fit living for a hero! Beetles at every meal, moss a talon deep, and a whole hall of owls who have never yet heard my ballads.'},
   {speaker:'gylfie',line:'They weren’t hooting for your poetry, Twilight. They were hooting because you finally stopped.'}
  ],doneLines:[
   {speaker:'twilight',mood:'determined',line:'My talons are itching—and my battle-verses are sharpened for a morning flight out past the east cliff!'}
  ],reactiveLines:[
   {id:'twilight-react-down-claws',priority:40,when:'equippedBy:twilight:down_claws',lines:[{speaker:'twilight',line:'Feel the balance in these Great Down Battle Claws, Soren! My father’s steel hums every time I spread my wings.'}]},
   {id:'twilight-react-spur',priority:25,when:'equippedBy:twilight:spur_talons',lines:[{speaker:'twilight',line:'Heavy iron spurs on my talons! Listen to them ring. The crows will hear Twilight’s thunder before he even strikes.'}]},
   {id:'twilight-react-anklet',priority:25,when:'equippedBy:twilight:wind_anklet',lines:[{speaker:'twilight',line:'A feather-light wind anklet on a Great Grey warrior? Peculiar... though I admit I beat Digger to breakfast by two wingbeats.'}]},
   {id:'twilight-react-grip',priority:20,when:'equipped:grip_claws',lines:[{speaker:'twilight',line:'Bubo’s Grip Claws look proper on our Band—let the crows dash themselves against our perches!'}]}
  ]},
  {id:'bubo',x:2,y:6,dir:1,spokenKey:'bubo-council',grantKey:'bubo-iron-claws',gift:'iron_claws',opensForge:true,lines:[
   {speaker:'bubo',line:'Clang—clang. Ah. Welcome to the forge, young ones. By the coals of Glaux—so you’re the owlets who broke out of St. Aggie’s on bare talons?'},
   {speaker:'soren',line:'Yes, sir! Are you Bubo, the master blacksmith?'},
   {speaker:'bubo',line:'Aye, that’s me. And I don’t send fledglings into the sky half-shod. Here—iron claws for every one of you, plain and honest. If you want something fitted to one owl in particular, come to the bench and we’ll see what suits.'}
  ],doneLines:[
   {speaker:'bubo',line:'Keep that iron oiled, young ones. The bench is always open if you want to try the grip claws, the spurs or the wind anklet.'}
  ],reactiveLines:[
   {id:'bubo-react-mixed',priority:40,when:'mixedGear',lines:[{speaker:'bubo',line:'Now that’s smart smithcraft. Mixed gear across the Band—one owl to hold a perch, one to hit hard, one to fly fast. That’s how a flight-unit ought to be shod.'}]},
   {id:'bubo-react-soren-spur',priority:35,when:'equippedBy:soren:spur_talons',lines:[{speaker:'bubo',line:'Those spurs bite deep, Soren, but they’re heavy. You’ll be a beat slower off the perch.'}]},
   {id:'bubo-react-soren-grip',priority:35,when:'equippedBy:soren:grip_claws',lines:[{speaker:'bubo',line:'Good bite on those grip claws, Soren. Settle onto a leafy perch and those notches will hold you steady while the crows miss.'}]},
   {id:'bubo-react-soren-anklet',priority:35,when:'equippedBy:soren:wind_anklet',lines:[{speaker:'bubo',line:'The wind anklet on your own talons, Soren? You’ll be off the perch before anyone else. Just don’t take a blow square on—it won’t stop one.'}]},
   {id:'bubo-react-gylfie-anklet',priority:34,when:'equippedBy:gylfie:wind_anklet',lines:[{speaker:'bubo',line:'Smart match putting that Wind Anklet on Gylfie—nothing in the canopy moves faster than an Elf Owl with silvered reeds!'}]},
   {id:'bubo-react-grip',priority:30,when:'equipped:grip_claws',lines:[{speaker:'bubo',line:'Aha! You actually strapped on my grip claws! Lock those notches onto a leafy perch and watch the crows bounce right off you.'}]},
   {id:'bubo-react-spur',priority:30,when:'equipped:spur_talons',lines:[{speaker:'bubo',line:'Wearing the spurs, eh? Heavy iron. They’ll bite deep—just don’t expect to be quick against a nimble crow.'}]},
   {id:'bubo-react-anklet',priority:30,when:'equipped:wind_anklet',lines:[{speaker:'bubo',line:'Light on your toes with that Wind Anklet! You’ll beat the crows to the perch, just don’t linger in open sun.'}]},
   {id:'bubo-react-owned-unequipped',priority:15,when:'ownedAnyUnequipped',lines:[{speaker:'bubo',line:'That forge iron’s tucked in your pack, lad, not on your talons. Come to the bench and we’ll strap one on properly.'}]}
  ]},
  {id:'otulissa',x:11,y:2,dir:-1,lines:[
   {speaker:'otulissa',line:'Ahem. You must be the new arrivals. I am Otulissa, of a very old line of Spotted Owls, and I have read more of the Great Tree’s library than anyone my age.'},
   {speaker:'otulissa',line:'Since none of you has read the Seventh Scroll on flight formations, I shall attach myself to your flight unit. Purely to raise the standard.'}
  ],doneLines:[
   {speaker:'otulissa',line:'Take note: in the open, a crow can strike you from any side. On a leafy perch, many of their pecks will find only twigs. That is not opinion. That is observation.'}
  ],reactiveLines:[
   {id:'otulissa-react-mixed',priority:30,when:'mixedGear',lines:[{speaker:'otulissa',line:'Commendable tactical differentiation! Distributing Grip Claws, Spurs, and Wind Anklets by chaw role is straight out of Seventh Scroll Chapter Four!'}]},
   {id:'otulissa-react-gylfie-anklet',priority:25,when:'equippedBy:gylfie:wind_anklet',lines:[{speaker:'otulissa',line:'Observe Gylfie with that wind anklet on—first off the perch every time. Textbook vanguard timing.'}]},
   {id:'otulissa-react-grip',priority:20,when:'equipped:grip_claws',lines:[{speaker:'otulissa',line:'Those notched grip claws on a leafy perch? Practically a fortress. I have done the sums, and you may trust them.'}]}
  ]},
  {id:'primrose',x:11,y:6,dir:-1,lines:[
   {speaker:'primrose',mood:'joyful',emote:{id:'primrose',kind:'jump'},line:'New faces! I’m Primrose. Search-and-Rescue, mostly, and quicker than I look. Don’t blink or you’ll lose me in the spruce—I’m flying out to the morning cliffs with you.'},
   {speaker:'gylfie',line:'Another small owl! At last, someone in this formation who doesn’t have to bend down to talk to me.'}
  ],doneLines:[
   {speaker:'primrose',line:'Race you to the eastern sky trail once you’ve finished with Ezylryb!'}
  ]},
  {id:'ezylryb',x:7,y:2,dir:1,spokenKey:'ezylryb-council',grantKey:'ezylryb-rest',heal:true,lines:[
   {speaker:'ezylryb',line:'*Chomp... spit.* Hmph. So these are the famous St. Aggie runaways. Not much meat on your ribs, barn owl, but let’s see if your gizzard has spine.'},
   {speaker:'ezylryb',line:'A flock of hooded crows has been mobbing our eastern tide-cliffs at first light. Rest, see Bubo about your talons, take Otulissa and Primrose with you—and teach those black-beaked thieves some manners.'}
  ],doneLines:[
   {speaker:'ezylryb',line:'Keep to the thick perches when they dive. The eastern lookout, when you’re ready. Not before.'}
  ],reactiveLines:[
   {id:'ezylryb-react-crows',priority:35,when:'flag:ch3Cleared',lines:[{speaker:'ezylryb',line:'Hmph. You held the canopy perches and scattered Black-Beak’s flock without losing your head. Maybe you do belong in my Chaw.'}]},
   {id:'ezylryb-react-soren-spur',priority:28,when:'equippedBy:soren:spur_talons',lines:[{speaker:'ezylryb',line:'Wearing the spurs, eh, lad? Hit hard, then—just don’t get caught slow between two crows.'}]},
   {id:'ezylryb-react-soren-grip',priority:28,when:'equippedBy:soren:grip_claws',lines:[{speaker:'ezylryb',line:'Grip claws, eh? Good perch sense. Sit tight in the canopy leaves and let the crows waste their dives.'}]},
   {id:'ezylryb-react-soren-anklet',priority:28,when:'equippedBy:soren:wind_anklet',lines:[{speaker:'ezylryb',line:'Quick on the wing with that anklet, Soren. Just keep a stout branch between your ribs and a crow’s beak.'}]},
   {id:'ezylryb-react-rescue',priority:20,when:'flag:aggieRescueDone',lines:[{speaker:'ezylryb',line:'Heard from Gylfie you detoured inside St. Aggie’s just to give one cramped owlet room to stretch. Good gizzard, boy.'}]}
  ]}
 ],
 exploreProps:[
  {id:'tree-chest',kind:'chest',x:1,y:7,loot:'herb',lines:[
   {speaker:'soren',line:'An oak armory bin beside Bubo’s cooling tub! Inside sits a fresh poultice of Great Tree Healing Herbs!'}
  ],doneLines:[
   {speaker:'soren',line:'Only warm iron filings and smithy soot left inside the armory bin.'}
  ]},
  {id:'tree-hearth',kind:'fire',x:8,y:4,lines:[
   {speaker:'soren',line:'The sacred Colliering brazier crackles right in the center of the Great Hall...'},
   {speaker:'soren',line:'Watching the embers curl upward makes my gizzard hum. Maybe one day I’ll fly in the Colliering chaw!'}
  ]},
  {id:'tree-tome',kind:'lore',x:12,y:2,lines:[
   {speaker:'otulissa',line:'“Here King Hoole planted freedom’s seed upon a mist-girt isle, swearing that truth shall be our shield and no owl would ever wear chains again.” Magnificent cadence, wouldn’t you agree?'}
  ]},
  {id:'parliament-trials-lectern',kind:'lore',x:5,y:2,label:'Parliament Trials Lectern',lines:[
   PARLIAMENT_TRIALS.host
  ]}
 ],
 battle:{
  mapBg:'map-ch3-crows.webp',
  map:[
  '#################',
  '#..T...MMM...T..#',
  '#.##..MMMMM..##.#',
  '#...T..MMM..T...#',
  '#......#.#.....E#',
  '#...T.......T...#',
  '#.##...MMM...##.#',
  '#..T..MMMMM..T..#',
  '#......~~~......#',
  'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'BARN OWL',lv:2,x:1,y:4,hp:17,mp:6,att:11,def:5,agi:7,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'ELF OWL',lv:2,x:1,y:5,hp:12,mp:11,att:7,def:4,agi:11,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'BURROWING',lv:2,x:2,y:3,hp:15,mp:6,att:8,def:4,agi:10,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'GREAT GREY',lv:2,x:2,y:5,hp:22,mp:6,att:12,def:6,agi:5,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:2,x:3,y:4,hp:14,mp:10,att:9,def:4,agi:9,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:2,x:3,y:5,hp:13,mp:6,att:10,def:3,agi:13,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}}
  ],
  enemies:[
   {id:'crow1',name:'Hooded Crow',cls:'FLOCK',x:9,y:2,hp:7,att:6,def:2,agi:8,mov:4,route:[[9,2],[8,2],[10,2]]},
   {id:'crow2',name:'Hooded Crow',cls:'FLOCK',x:10,y:6,hp:7,att:6,def:2,agi:8,mov:4,variant:1,route:[[10,6],[9,6],[11,6]]},
   {id:'crow3',name:'Hooded Crow',cls:'FLOCK',x:11,y:3,hp:7,att:6,def:2,agi:7,mov:4,variant:2,route:[[11,3],[10,3],[11,2]]},
   {id:'crow4',name:'Hooded Crow',cls:'FLOCK',x:12,y:7,hp:7,att:6,def:2,agi:7,mov:4,variant:1,route:[[12,7],[11,7],[12,6]]},
   {id:'crowboss',name:'Black-Beak',cls:'CAPTAIN',x:14,y:4,hp:15,att:9,def:4,agi:8,mov:3,variant:0,boss:true,route:[[14,4],[13,4],[14,5]]}
  ]
 },
 scenes:{
  opening:[
   {speaker:'soren',mood:'joyful',line:'We made it across Hoolemere. Gylfie, look at the floor. This whole hall is one branch!'},
   {speaker:'gylfie',line:'And there are stairs in the trunk. I think the owls here expect us to come in.'}
  ],
  gate:[
   {speaker:'otulissa',line:'Observe the thermal drift along the eastern bluffs! First light is breaking—and a mob of brazen crows has adopted an amateurish echelon formation.'},
   {speaker:'primrose',mood:'determined',emote:{id:'primrose',kind:'jump'},line:'Which means they’re loud, they’re rude, and they’re asking for a good talon-dusting. Keep to the leafy perches and we’ll scatter them.'}
  ],
  escape:[
   {speaker:'primrose',mood:'joyful',emote:{id:'primrose',kind:'jump'},line:'Look at them scramble! Half of them dropped their stolen herring in mid-air!'},
   {speaker:'otulissa',line:'Adequate wing-spacing, everyone—though Soren’s banking angle was slightly sloppy at the crest. I shall record it as satisfactory. Very nearly commendable.'},
   {speaker:'twilight',line:'Satisfactory? My war-cry alone shattered their resolve! Write that in your scroll, scholar. In large letters.'},
   {speaker:'soren',mood:'joyful',line:'A home, true friends, and the whole sky ahead of us... Let’s fly back to Ezylryb and tell the Great Tree!'}
  ]
 }
};

export const chapter4={
 id:4,
 kicker:'CHAPTER 4 · THE FIRST FIRE',
 title:'Puffins & The Ember Rescue',
 theme:'daylight',
 battleTheme:'fire',
 exploreLocation:'PUFFINS’ COAST',
 exploreBg:'map-17-puffins-coast-shore.webp',
 endWin:{kicker:'BOOK TWO COMPLETE · FAMILY REUNITED',title:'Through the smoke',copy:'Soren, Gylfie, Digger, Twilight, Otulissa, Primrose, and little Eglantine stand together as true Guardians in training! Look closely into the embers—your journey across Ga’Hoole has only just begun.'},
 endLose:{kicker:'THE EMBERS ARE SPREADING',title:'Driven back by smoke',copy:'Avoid standing in red Hot Embers (0% cover). Stick to Damp Fern Perches (30% cover), talk to all 3 Puffins before battle for Star-Steel Talons (+2 ATT), and let Eglantine Mend injured owls in Round 2!'},
 exploration:[
 '###############',
 '#...##...##...#',
 '#.T....D....T.#',
 'W..##...##...EE',
 'WDDDDDDDDDDDDEE',
 '#..T..DDD..T.EE',
 '#....##.##....#',
 '#..~~~~~~~~~..#',
 'GGGG~~~~~~~GGGG'
 ],
 start:[1,4],companion:[2,4],
 exits:{
  '0,3':{target:'chapter3',spawn:[13,3],dir:-1,label:'Coastal Trail West to Great Tree Council Hollow'},
  '0,4':{target:'chapter3',spawn:[13,4],dir:-1,label:'Coastal Trail West to Great Tree Council Hollow'},
  '14,3':{target:'chapter5',spawn:[1,3],dir:1,label:'Ice Shelf Trail East to Bitter Sea'},
  '14,4':{target:'chapter5',spawn:[1,4],dir:1,label:'Ice Shelf Trail East to Bitter Sea'}
 },
 exploreNpcs:[
  {id:'puffin1',x:4,y:2,dir:-1,puffinQuest:true,lines:[
   {speaker:'puffin',line:'Halt! Halt! Puffin rock inspection! State your kind, your wingspan, and whether you’re hiding any clams!'},
   {speaker:'twilight',line:'Stand aside, sea-parrot! I am Twilight, Scourge of the—'},
   {speaker:'puffin',line:'No clams? Most irregular! Still—talk to all three puffins along the cove and I’ll let you have the shiny secret thing!'}
  ],doneLines:[
   {speaker:'puffin',line:'Waddle down to the lower ledge and interrogate my two cousins by the rocks!'}
  ]},
  {id:'puffin2',x:7,y:5,dir:-1,puffinQuest:true,lines:[
   {speaker:'puffin',line:'Navigational tip from thirty seasons at sea: whenever thick fog rolls in, stick one foot sideways and spin three times. Looks terribly distinguished—and terrifies the mackerel!'},
   {speaker:'otulissa',line:'That is... perhaps the most catastrophic aeronautical advice I have ever had the misfortune to document.'}
  ],doneLines:[
   {speaker:'puffin',line:'Have you spoken to all three puffins yet? Our Chief keeps a shiny metal whatchamacallit!'}
  ]},
  {id:'puffin3',x:10,y:2,dir:-1,puffinQuest:true,lines:[
   {speaker:'puffin',line:'True story: last winter I stared down a white bear as big as an iceberg! ...Well, as big as a seal. Possibly a driftwood log. Either way, it blinked first!'},
   {speaker:'gylfie',line:'Driftwood doesn’t have eyelids, you round little sailor.'}
  ],doneLines:[
   {speaker:'puffin',line:'Squawk on bravely, night-birds! Mind that ominous smoke rising over the eastern headland!'}
  ]}
 ],
 exploreProps:[
  {id:'coast-chest',kind:'chest',x:1,y:5,loot:'herb',lines:[
   {speaker:'primrose',line:'A barnacled sea-box washed up on the stones—and dry healing herbs wrapped neatly inside waxed kelp!'}
  ],doneLines:[
   {speaker:'soren',line:'Only smooth sea-glass and salt left inside the drift-box.'}
  ]},
  {id:'chaw-stone',kind:'lore',x:7,y:2,lines:[
   {speaker:'otulissa',line:'The Chaw Proclamation Tablet! Soren is named to Weather and Colliering, Gylfie to Navigation, Digger to Tracking, and Twilight to Colliering!'},
   {speaker:'soren',line:'Wait... Look east across the bay! Thick orange smoke is curling over the pine forest!'}
  ]},
  {id:'mat-pickup-sea-glass',kind:'chest',x:3,y:1,materialLoot:'sea_glass',label:'Sea-Glass Tide Pocket',lines:[
   {speaker:'soren',line:'Smooth blue-green shards tucked in a tide-pocket above the surf — Sea-Glass! Bubo could thread this at the forge.'}
  ],doneLines:[
   {speaker:'soren',line:'Only wet shingle left in the tide-pocket.'}
  ]}
 ],
 battle:{
  mapBg:'map-18-first-fire-wildfire-battle.webp',
  map:[
  '#################',
  '#..T..MMMMM..T..#',
  '#.##..MM.MM..##.#',
  '#...T...M...T...#',
  '#......#.#.....E#',
  '#...T.......T...#',
  '#.##..MMMMM..##.#',
  '#..T..MM.MM..T..#',
  '#..~~~~...~~~~..#',
  'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:3,x:1,y:4,hp:19,mp:7,att:13,def:6,agi:8,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:3,x:1,y:5,hp:13,mp:13,att:8,def:5,agi:13,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:3,x:2,y:3,hp:17,mp:7,att:9,def:5,agi:12,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:3,x:2,y:5,hp:25,mp:7,att:14,def:7,agi:6,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:3,x:3,y:4,hp:16,mp:12,att:10,def:5,agi:11,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:3,x:3,y:5,hp:14,mp:7,att:12,def:4,agi:15,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}}
  ],
  reinforcements:[
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:2,x:11,y:3,hp:14,mp:12,att:7,def:4,agi:10,mov:5,items:['herb'],spells:['mend','mend_wing'],growth:{hp:2,mp:2,att:1,def:1,agi:1},
    joinRound:2,spawnFrom:[11,2],joinLine:'S-Soren?! I hear your wing-beats through the smoke! I slipped their cages and fled south—stay in my light and my Mend will heal every scorched feather!'}
  ],
  enemies:[
   {id:'raider1',name:'Ember Raider',cls:'RAIDER',x:9,y:2,hp:9,att:8,def:4,agi:8,mov:4,route:[[9,2],[8,2],[10,2]]},
   {id:'raider2',name:'Ember Raider',cls:'RAIDER',x:10,y:6,hp:9,att:8,def:4,agi:8,mov:4,variant:1,route:[[10,6],[9,6],[11,6]]},
   {id:'raider3',name:'Ember Raider',cls:'RAIDER',x:11,y:5,hp:9,att:8,def:4,agi:7,mov:4,variant:2,route:[[11,5],[10,5],[12,5]]},
   {id:'krag',name:'Commander Krag',cls:'PURE ONE',x:14,y:4,hp:17,att:10,def:5,agi:8,mov:3,boss:true,route:[[14,4],[13,4],[14,5]]}
  ]
 },
 scenes:{
  opening:[
   {speaker:'digger',line:'Peculiar creatures on these shoreline rocks. Bulbous silhouettes, stark black-and-white plumage, and beaks striped as bright as sunset embers.'},
   {speaker:'gylfie',line:'Sea puffins! Talk to all three of them along the cove if you dare—rumor says they hoard shiny star-metal treasures.'}
  ],
  gate:[
   {speaker:'soren',line:'Pitch-pine in flames! A wildfire is sweeping the lower hollows—and Pure One raiders are trapping an owlet in the smoke!'},
   {speaker:'twilight',line:'Pure Ones! Masked cowards, every one of them! My first Colliering mission—Band, dive after me!'}
  ],
  escape:[
   {speaker:'eglantine',emote:{id:'eglantine',kind:'jump'},line:'Soren! You really came looking for me... and look at all the friends you found!'},
   {speaker:'soren',line:'Never letting you out of my sight again, little sister. Welcome to the Band—and to the Great Tree of Ga’Hoole.'},
   {speaker:'gylfie',line:'Seven owls strong now... Your parents’ stories didn’t end in Tyto Forest, Soren. They’re flying right here with us.'}
  ]
 }
};

export const chapter5={
 id:5,
 kicker:'CHAPTER 5 · THE BITTER SEA',
 title:'The Ice Shelf & Kielian Talons',
 theme:'snow',
 battleTheme:'boss',
 exploreLocation:'BITTER SEA ICE SHELF',
 exploreBg:'map-19-bitter-sea-ice-shelf.webp',
 cast:{
  frost_beak:cast.frost_beak,
  skua:cast.skua,
  skua1:cast.skua,
  skua2:cast.skua,
  raider:cast.ice_raider,
  raider1:cast.ice_raider,
  raider2:cast.ice_raider,
  scout:cast.glaux_scout,
  glaux_scout:cast.glaux_scout,
  puffin:cast.puffin_navigator,
  puffin_navigator:cast.puffin_navigator
 },
 endWin:{
  kicker:'ACT 2 EXPANSION COMPLETE · ICE TALONS SECURED',
  title:'The Frost Wind Clears',
  copy:'By standing fast against the blizzard and turning the renegade warlord’s Ice Talons aside, Soren and the Band proved their wings can weather even the bitterest gales of the Northern Kingdoms.'
 },
 endLose:{
  kicker:'DRIVEN BACK BY THE BLIZZARD',
  title:'Frozen in the Bitter Gale',
  copy:'Avoid open Frost Gale tiles when the northern wind howls, use Soren’s Colliering heat and Digger’s ground stance to anchor your wingmen, and strike Commander Frost-Beak from both flanks!'
 },
 exploration:[
  '###############',
  '#...##...##...#',
  '#.T....D....T.#',
  'W..##...##...EE',
  'WDDDDDDDDDDDDEE',
  '#..T..DDD..T.EE',
  '#....##.##....#',
  '#..~~~~~~~~~..#',
  'GGGG~~~~~~~GGGG'
 ],
 start:[1,4],companion:[2,4],
 exits:{
  '0,3':{target:'chapter4',spawn:[13,3],dir:-1,label:'Coastal Trail West to Puffins’ Coast'},
  '0,4':{target:'chapter4',spawn:[13,4],dir:-1,label:'Coastal Trail West to Puffins’ Coast'}
 },
 exploreNpcs:[
  {id:'glaux_scout',x:4,y:2,dir:1,lines:[
   {speaker:'glaux_scout',line:'Hold your wingtips low out of the sea-spray, Guardians! Warlord Frost-Beak has fortified the outer pack-ice, strapping cold-quenched Kielian blades onto skua mercenaries!'},
   {speaker:'soren',line:'The northern weather-scrolls in Council Hollow warned of rogue iron-wearers beyond Cape Glaux. If Frost-Beak trades Kielian steel to the Pure Ones, every sea lane to the Great Tree will close.'},
   {speaker:'primrose',line:'Let me take the high wind-shear on point, Soren—skuas dive heavy, and they never check above their own spray line!'}
  ],doneLines:[
   {speaker:'glaux_scout',line:'Keep to the carved ice ridges! The cross-gale through the middle trough will rime your primaries solid if you linger.'}
  ],reactiveLines:[
   {id:'scout-ezylryb-home',priority:20,when:'flag:act2EzylrybRescued',lines:[
    {speaker:'glaux_scout',line:'Master Ezylryb’s signal reached our cliff-post before dawn! Frost-Beak’s skua hirelings are massing along the eastern floe with fresh Kielian blades.'},
    {speaker:'soren',line:'Ezylryb told us how northern warlords use crosswinds to split an echelon. Keep watch on our western flank—the Band will break their blockade.'}
   ]}
  ]},
  {id:'puffin_navigator',x:10,y:2,dir:-1,lines:[
   {speaker:'puffin_navigator',line:'Brrrrr—mind the blue glaze by my webbed toes! That’s three-winter sea ice: step crooked once and you’ll skid beak-first all the way into the mackerel!'},
   {speaker:'digger',line:'Walking on frozen water feels profoundly unnatural. Good desert sand never tries to slide out from underneath an owl’s gizzard.'},
   {speaker:'gylfie',line:'Look above the spindrift, Digger—Polaris and the Ice-Bear stars are shining needle-sharp. Hold our echelon spacing and the crosswinds won’t budge us.'}
  ],doneLines:[
   {speaker:'puffin_navigator',line:'Give that blustery snowy warlord a proper wallop for chasing us off our clamming ledges!'}
  ]}
 ],
 exploreProps:[
  {id:'kielian-cache',kind:'chest',x:1,y:5,loot:'herb',lines:[
   {speaker:'digger',line:'A salt-bleached pine sea-chest wedged into the shelf—with dried scurvy-grass and healing moss wrapped tight in oiled sealskin!'},
   {speaker:'eglantine',line:'It’s still dry inside! I’ll tuck it into our pouch before the frost catches it.'}
  ],doneLines:[
   {speaker:'soren',line:'Only rime-crusted cedar planks left inside the sea-chest now.'}
  ]},
  {id:'frost-cleft-marker',kind:'lore',x:7,y:2,lines:[
   {speaker:'otulissa',line:'Remarkable—a carved basalt bearing-stone from the age of King Hoole! Ancient Kielian navigators balanced raw lodestone needles in whale-oil bowls long before anyone corrupted magnetic flecks into weapons.'},
   {speaker:'soren',line:'Look past the marker’s notch, Otulissa—five silhouettes wheeling through the snow-squall ahead!'}
  ]},
  {id:'mat-pickup-kielian-ore',kind:'chest',x:3,y:1,materialLoot:'kielian_ore',label:'Rime-Bound Ore Vein',lines:[
   {speaker:'soren',line:'Blue-grey Kielian Ore wedged inside a frost cleft. It rings clear even against the wind!'}
  ],doneLines:[
   {speaker:'soren',line:'Nothing left in the cleft but rime.'}
  ]}
 ],
 battle:{
  mapBg:'map-20-bitter-shelf-blizzard-battle.webp',
  flightRules:true,
  map:[
   '#################',
   '#..T..~~~~~..T..#',
   '#.##..~~.~~..##.#',
   '#...T...~...T...#',
   '#......#.#.....E#',
   '#...T.......T...#',
   '#.##..~~~~~..##.#',
   '#..T..~~.~~..T..#',
   '#..~~~~...~~~~..#',
   'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:4,x:1,y:4,hp:21,mp:8,att:14,def:7,agi:9,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:4,x:1,y:5,hp:14,mp:14,att:9,def:5,agi:14,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:4,x:2,y:3,hp:19,mp:8,att:10,def:6,agi:13,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:4,x:2,y:5,hp:28,mp:8,att:15,def:8,agi:7,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:4,x:3,y:4,hp:18,mp:14,att:11,def:6,agi:12,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:4,x:3,y:5,hp:15,mp:8,att:13,def:5,agi:16,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:3,x:2,y:4,hp:16,mp:14,att:8,def:5,agi:11,mov:5,items:['herb'],spells:['mend','mend_wing'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
  ],
  enemies:[
   {id:'skua1',name:'Krag-Claw Skua',cls:'SKUA',x:11,y:2,hp:11,att:10,def:3,agi:12,mov:5,trait:'sea',route:[[11,2],[12,2],[11,1]]},
   {id:'skua2',name:'Krag-Claw Skua',cls:'SKUA',x:11,y:6,hp:11,att:10,def:3,agi:11,mov:5,trait:'sea',variant:1,route:[[11,6],[12,6],[11,7]]},
   {id:'raider1',name:'Ice Talon Raider',cls:'RAIDER',x:11,y:3,hp:13,att:11,def:5,agi:8,mov:4,variant:2,route:[[11,3],[10,3],[12,3]]},
   {id:'raider2',name:'Ice Talon Raider',cls:'RAIDER',x:11,y:5,hp:13,att:11,def:5,agi:8,mov:4,variant:1,route:[[11,5],[10,5],[12,5]]},
   {id:'frost_beak',name:'Commander Frost-Beak',cls:'NORTHERN WARLORD',x:14,y:4,hp:28,att:13,def:8,agi:9,mov:4,boss:true,armoredBoss:true,route:[[14,4],[13,4],[14,5]]}
  ]
 },
 scenes:{
  opening:[
   {speaker:'soren',line:'The Bitter Sea... Even after flying through wildfire smoke, this northern wind cuts right down to the breastbone.'},
   {speaker:'eglantine',line:'Don’t worry about me, Soren—my primaries are tucked tight, and standing beside you and Twilight blocks half the spindrift.'},
   {speaker:'gylfie',line:'Look out across the pack-ice. Those ridges aren’t natural pressure cracks—someone chiseled war-perches straight into the glacier wall.'},
   {speaker:'gylfie',line:'Keep your wings beating over the dark leads between the floes—we can cross open water in a single stretch, but none of us can set talons on the sea.'},
   {speaker:'twilight',line:'Ha! Let them chisel a whole fortress! At the Orphan School of Tough Learning, frostbite was only the first verse of a warrior’s ballad!'}
  ],
  gate:[
   {speaker:'frost_beak',line:'Southern soft-feathers from Hoolemere! Do you think parliament songs warm an owl’s blood when brine-quenched Kielian steel opens your primaries? Skuas—split their wedge and drive them into the leads!'},
   {speaker:'otulissa',line:'Watch their wing-spacing, Soren! Skuas harry the outer edges while Frost-Beak’s armored raiders hold the center drift!'},
   {speaker:'soren',line:'Seven owls, one gizzard—how do we break Frost-Beak’s line?',choices:[
    {label:'Colliering Echelon: Hold tight wedge around Soren & Twilight',onChoose:(flags)=>{if(flags)flags.ch5Formation='echelon';},lines:[
     {speaker:'twilight',line:'Right behind my shoulders, Band! Let’s crack that glacier open!'}
    ]},
    {label:'Starlight Flank: Send Gylfie & Primrose wide along the ice perches',onChoose:(flags)=>{if(flags)flags.ch5Formation='flank';},lines:[
     {speaker:'primrose',line:'On your mark, Gylfie—we’ll draw those skuas off the high ice before Frost-Beak can turn!'}
    ]},
    {label:'Ground Anchor: Brace with Digger & Otulissa on the carved shelves',onChoose:(flags)=>{if(flags)flags.ch5Formation='anchor';},lines:[
     {speaker:'digger',line:'Plant every talon firm on the notched stone—let them slide past us into the crosswind!'}
    ]}
   ]}
  ],
  escape:[
   {speaker:'frost_beak',line:'Their Colliering wedge holds even in the whiteout... Sound the horn—withdraw to the outer pack-floes before they turn our flank!'},
   {speaker:'primrose',line:'They’re breaking north across the open water—skuas and raiders alike! Not one of them wants a second pass!'},
   {speaker:'otulissa',line:'Examine what Frost-Beak dropped beside the ice cairn, Soren—genuine brine-quenched Kielian Ice Talons, balanced for high-gale stoops without a grain of fleck corruption!'},
   {speaker:'eglantine',line:'The snow’s already clearing over the southern water. Bubo is going to stare when he sees northern steel like this on his anvil!'},
   {speaker:'soren',line:'Let’s gather them up and bring word home. Whatever storm is gathering across the Northern Kingdoms, the Great Tree won’t face it blind.'}
  ]
 }
};

export const tytoWest={
 id:'tytoWest',
 theme:'forest',
 solo:true,
 exploreLocation:'TYTO BROOK CLEARING',
 exploreBg:'map-tytowest-clearing.webp',
 exploration:[
 '###############',
 '#...##.^.##...#',
 '#.T....~....T.#',
 '#.....~~~.....E',
 '#.T...~~~.....E',
 '#......~...T..#',
 '#..##..v..##..#',
 '#..##~...~##..#',
 'GGGG~~~~~~~GGGG'
 ],
 exits:{
  '7,1':{target:'tytoHigh',spawn:[1,6],dir:1,label:'Climb branch notches to High Fir Canopy'},
  '7,6':{target:'tytoPebble',spawn:[1,2],dir:1,label:'Climb mossy steps down to Pebble Bank'},
  '14,3':{target:'prologue',spawn:[1,3],dir:1,label:'Walk East back to Home Hollow'},
  '14,4':{target:'prologue',spawn:[1,4],dir:1,label:'Walk East back to Home Hollow'}
 },
 start:[13,4],
 battle:tytoScuffle,
 exploreNpcs:[
  {id:'plithiver',x:5,y:3,dir:1,lines:[
   {speaker:'plithiver',line:'Listen with your feet, Soren. One long creak is the evening breeze bending the bough. Two short ones close together are a Barn Owl shifting his weight.'}
  ]}
 ],
 exploreProps:[
  {id:'brook-moss',kind:'lore',x:3,y:5,lines:[
   {speaker:'soren',line:'Cool river-moss beside the Tyto brook... A quiet place to stretch my wings before heading back east.'}
  ]}
 ]
};



export const tytoHigh={
 id:'tytoHigh',
 theme:'forest',
 solo:true,
 exploreLocation:'HIGH FIR BOUGHS (CANOPY)',
 exploreBg:'map-03-tyto-high-fir-canopy.webp',
 exploration:[
 '###############',
 '#...##.^.##...#',
 '#.T.........T.#',
 '#......T......#',
 '#...#######...#',
 '#.............#',
 '#.T.........T.#',
 '#v...........v#',
 '###############'
 ],
 tileAnchors:{
  '6,2':[6,1.72],'7,2':[7,1.72],'8,2':[8,1.72],
  '4,3':[4,2.56],'5,3':[5,2.56],'6,3':[6,2.56],'8,3':[8,2.56],'9,3':[9,2.56],'10,3':[10,2.56],
  '2,7':[2,6.52],'3,7':[3,6.52],'4,7':[4,6.52],'5,7':[5,6.52],'6,7':[6,6.52],'7,7':[7,6.52],'8,7':[8,6.52],'9,7':[9,6.52],'10,7':[10,6.52],'11,7':[11,6.52],'12,7':[12,6.52]
 },
 start:[1,7],
 branchingKnots:[[3,5],[3,3],[6,3]],
 exits:{
  '1,7':{target:'tytoWest',spawn:[1,2],dir:1,label:'Descend to Brook Clearing'},
  '13,7':{target:'prologue',spawn:[7,2],dir:1,label:'Descend to Home Hollow'},
  '7,1':{target:'treeCanopy',spawn:[7,2],dir:1,label:'High Thermal Flight across Kingdoms to Great Tree Flight Deck'}
 },
 exploreNpcs:[
  {id:'noctus',x:7,y:2,dir:1,lines:[
   {speaker:'noctus',line:'Ah—my young Barn Owl made the climb! Come across the three mossy knots, Soren. Feel the bark roll under your toes, crouch before you hop, and balance when you land.'}
  ]}
 ],
 exploreProps:[
  {id:'fir-cone-stash',kind:'lore',x:11,y:2,lines:[
   {speaker:'soren',line:'A cache of high fir cones wedged into the bark. Fresh pitch smells like sunrise.'}
  ]},
  {id:'tyto-overlook-bough',kind:'lore',x:7,y:7,label:'High Overlook above Pebble Bank',lines:[
   {speaker:'soren',line:'From this high bough I can see straight down to the silver bend of Pebble Bank stream below.'},
   {speaker:'soren',line:'Those mossy bank boulders and the bright curve of water—we can climb right down there from either Home Hollow or Brook Clearing.'}
  ]},
  {id:'tyto-bark-fork-gap',kind:'flightPerch',x:9,y:2,flightGap:true,requiresFlight:true,label:'Far Bark-Fork Perch across gap',
   blockedLines:[
    {speaker:'soren',line:'That forked perch across the gap is too wide for a hop. My flight feathers aren’t ready yet—I’ll come back once I can fly.'}
   ],
   lines:[
    {speaker:'soren',line:'We made it across the gap on our own wings! You really can see all the way from the brook bend to the eastern ridge from here.'},
    {speaker:'gylfie',line:'And wedged behind the short ear—somebody’s old dry-moss pouch with a Healing Herb inside!'}
   ],doneLines:[
    {speaker:'soren',line:'From the far perch, the whole fir canopy opens beneath our wings.'}
   ],loot:'herb'},
  {id:'mat-pickup-pine-pitch',kind:'chest',x:3,y:1,materialLoot:'pine_pitch',label:'Fir Pitch Seam',lines:[
   {speaker:'soren',line:'A bead of sticky golden Pine Pitch gathered in a high fir seam. I’ll wrap it in bark for later.'}
  ],doneLines:[
   {speaker:'soren',line:'The fir seam is scraped clean.'}
  ]}
 ]
};


export const tytoPebble={
 id:'tytoPebble',
 theme:'forest',
 solo:true,
 exploreLocation:'PEBBLE BANK & WATERLINE',
 exploreBg:'map-04-tyto-pebble-bank.webp',
 exploration:[
 '###############',
 '#^...........^#',
 '#...##...##...#',
 '#.T....~....T.#',
 '#.....~~~.....#',
 '#.T...~~~...T.#',
 '#......~......#',
 'GGGG~~~~~~~GGGG',
 'GGGG~~~~~~~GGGG'
 ],
 tileAnchors:{
  '4,1':[4,0.72],'5,1':[5,0.72],'9,1':[9,0.72],'10,1':[10,0.72],
  '6,3':[6,2.86],'8,3':[8,2.86],
  '1,6':[1,5.72],'2,6':[2,5.72],'3,6':[3,5.72],'4,6':[4,5.72],'5,6':[5,5.72],
  '6,6':[6,5.64],'8,6':[8,5.64],
  '9,6':[9,5.72],'10,6':[10,5.72],'11,6':[11,5.72],'12,6':[12,5.72],'13,6':[13,5.72]
 },
 start:[13,1],
 exits:{
  '1,1':{target:'tytoWest',spawn:[7,7],dir:1,label:'Climb to Brook Clearing'},
  '13,1':{target:'prologue',spawn:[7,7],dir:1,label:'Climb to Home Hollow'}
 },
 exploreNpcs:[
  {id:'fernwick',x:9,y:4,dir:-1,lines:[
   {speaker:'fernwick',line:'Well now—if it isn’t Noctus’s young dreamer, all the way down by the water. Mind the slick green stones, Soren; keep your talons on the dry bank.'}
  ]}
 ],
 exploreProps:[
  {id:'tyto-detour-feather',kind:'organic-feather',x:2,y:4,loot:'herb',optional:true,skippable:true,
   label:'Silver-tipped feather in the roots',
   noticeCue:'Soren notices a pale silver-tipped feather tucked beside the wet brook roots...',
   lines:[
    {speaker:'soren',line:'Wait—wedged beside these mossy roots along the quiet bend... a pale silver-tipped flight feather and a pinch of dry willow-herb!'},
    {speaker:'soren',line:'It’s too broad for a Barn Owl. Maybe an older traveler rested along this back bend before heading east past the rim.'}
   ],doneLines:[
    {speaker:'soren',line:'Only soft moss and damp river bark along the quiet bend now.'}
   ]},
  {id:'pebble-herb-chest',kind:'chest',x:3,y:5,loot:'herb',lines:[
   {speaker:'soren',line:'A small hollow log tucked beside the pebbles—inside is a bundle of fresh healing herbs!'}
  ],doneLines:[
   {speaker:'soren',line:'Just smooth river stones and cool water spray.'}
  ]}
 ]
};


export const stAggieWatch={
 id:'stAggieWatch',
 theme:'canyon',
 exploreLocation:'ST. AGGIE UPPER WATCHTOWER',
 exploreBg:'map-06-st-aggie-upper-watchtower.webp',
 exploration:[
 '###############',
 '#...##...##...#',
 '#.T....M....T.#',
 '#..###...###..#',
 '#.............#',
 '#.T....M....T.#',
 '#..##.....##..#',
 '#v...........v#',
 '###############'
 ],
 start:[1,7],
 exits:{
  '1,7':{target:'chapter',spawn:[6,2],dir:1,label:'Descend to Western Ledge'},
  '13,7':{target:'chapter',spawn:[11,1],dir:-1,label:'Descend to Eastern Ledge'}
 },
 exploreNpcs:[
  {id:'grimble',x:7,y:2,dir:1,lines:[
   {speaker:'grimble',line:'Keep your heads down! The moon-blinked guards rarely look up toward this high roost, but the night patrol sweeps through at midnight.'},
   {speaker:'gylfie',line:'We found the high observation ledge, Grimble. From here we can time our dash across the lower cleft.'}
  ]}
 ],
 exploreProps:[
  {id:'watch-notes',kind:'lore',x:3,y:2,lines:[
   {speaker:'soren',line:'Scratched markings in the sandstone: patrol shifts, flight lines, and a star path leading east toward Kuneer.'}
  ]}
 ]
};


export const stAggiePits={
 id:'stAggiePits',
 theme:'canyon',
 exploreLocation:'ST. AGGIE PELLET PITS',
 exploreBg:'map-07-st-aggie-pellet-pits.webp',
 exploration:[
 '###############',
 '#^...........^#',
 '#...##...##...#',
 '#.T.........T.#',
 '#..###...###..#',
 '#..T.......T..#',
 '#....##.##....#',
 '#GGGGGGGGGGGGG#',
 '###############'
 ],
 start:[13,1],
 exits:{
  '1,1':{target:'chapter',spawn:[6,6],dir:-1,label:'Climb Recessed Stairwell to St. Aggie Ledges',tileLabel:'STAIRS UP',stair:true},
  '13,1':{target:'chapter',spawn:[11,6],dir:-1,label:'Climb to Canyon Floor',tileLabel:'STAIRS UP',stair:true}
 },
 exploreNpcs:[
  {id:'sorter',x:5,y:5,dir:1,variant:1,lines:[
   {speaker:'soren',line:'Excuse me... why do they make us pull every single pellet apart? What are they even looking for in all these bones?'},
   {speaker:'sorter',line:'They don’t tell us. Only that the piles have to be even, and the little shiny flecks go in the tin dish.'},
   {speaker:'soren',line:'How long have you been down here?'},
   {speaker:'sorter',line:'Long enough to know how many bones there are in a meadow vole without counting. Before I came here, I used to pull pellets apart just to see what was inside. Nobody had to tell me to count the bones. Funny. Now that it’s all I do, I can’t remember the last time I found something I wanted to show anybody.'},
   {speaker:'soren',line:'I’m sorry... I didn’t mean to—'},
   {speaker:'sorter',line:'Don’t be sorry, young one. Just keep a bit of your wondering for yourself. Don’t let them turn it into a chore.'}
  ],doneLines:[
   {speaker:'sorter',line:'Keep a bit of the wondering for yourself.'}
  ],reactiveLines:[
   {id:'sorter-react-skirmish',priority:25,when:'flag:aggiePitsSkirmishWon',lines:[
    {speaker:'sorter',line:'Some of the hatchlings lifted their heads from the bone-trays after Finny backed down. Only an inch, before the lamps swung back—but nobody down here has done that in three seasons.'}
   ]}
  ]},
  {id:'beanpole',x:9,y:5,dir:-1,variant:2,lines:[
   {speaker:'beanpole',line:'Look at this one. Bent right in the middle. Won’t lie flat in any of their neat little rows.'},
   {speaker:'gylfie',line:'What do you suppose the mouse did with a crooked bone like that?'},
   {speaker:'beanpole',line:'Walked, I suppose. They called me Beanpole before I got tall. Feels like it’d be a pity to waste a good name on straight lines.'}
  ],doneLines:[
   {speaker:'beanpole',line:'They called me Beanpole before I got tall. It’d be a pity to waste it now.'}
  ],reactiveLines:[
   {id:'beanpole-react-skirmish',priority:25,when:'flag:aggiePitsSkirmishWon',lines:[
    {speaker:'beanpole',line:'Finny skipped our whole row on her last tally. Turns out crooked bones aren’t the only things down here that won’t lie flat.'}
   ]}
  ]},
  {id:'grimble',x:7,y:2,dir:-1,lines:[
   {speaker:'grimble',line:'Sort the three heaps and keep your voices low. The Overseer is watching.'}
  ],reactiveLines:[
   {id:'grimble-pits-overseer-prompt',priority:25,when:'flag:aggieWatchTruthDone',lines:[
    {speaker:'grimble',line:'Keep your beaks down—Finny noticed your eyes haven’t clouded under the moon. If she calls the lower watch to inspect your trays, our quiet shelf above won’t hold.',choices:[
     {label:'Drive Overseer Finny off the pit floor (Pellet Pits Skirmish)',onChoose:()=>{storyFlags._launchAggiePitsSkirmish=true;},lines:[]},
     {label:'Stay low over the trays for now',onChoose:()=>{storyFlags._launchAggiePitsSkirmish=false;},lines:[
      {speaker:'soren',line:'We’ll keep sorting until the lamp passes, Grimble.'}
     ]}
    ]}
   ]},
   {id:'grimble-after-pits-skirmish',priority:35,when:'flag:aggiePitsSkirmishWon',lines:[
    {speaker:'grimble',line:'Finny won’t report a bruised wing to Ablah General Skench—she’d lose her tally post. Climb back up the recessed stair before the next bell.'}
   ]}
  ]},
  {id:'overseer',x:11,y:3,dir:-1,spokenKey:'overseer-pit',lines:[
   {speaker:'overseer',line:'Batch Nine—halt! Step back from that sorting trough and state your numbers! Those eyes are far too clear for second-quarter intake.'},
   {speaker:'gylfie',line:'Seven-twelve and Four-eight, Overseer. Separating vole sternums for the tin dish, just as ordered.'},
   {speaker:'overseer',line:'Numbers don’t answer that fast when the moon has done its work! Sentinels—hold their wings to the slate until the moon-watch arrives!',choices:[
    {label:'Break past the sentinels! (Pellet Pits Breakout)',onChoose:()=>{storyFlags._launchAggiePitsSkirmish=true;},lines:[]},
    {label:'Slip behind the pellet heaps before they close in',onChoose:()=>{storyFlags._launchAggiePitsSkirmish=false;},lines:[
     {speaker:'soren',line:'Low behind the bone-trays, Gylfie—before her lantern swings round!'}
    ]}
   ]}
  ],doneLines:[
   {speaker:'overseer',line:'Keep to your own row... Tally’s closed for this chute. Not a word of this reaches Skench’s ledger.'}
  ],reactiveLines:[
   {id:'overseer-after-skirmish',priority:30,when:'flag:aggiePitsSkirmishWon',lines:[
    {speaker:'overseer',line:'Eyes on your trays. My shift report says the lower chute was quiet, and that is how it stays.'}
   ]}
  ]}
 ],
 exploreProps:[
  {id:'pit-scrapings',kind:'chest',x:7,y:4,loot:'herb',lines:[
   {speaker:'gylfie',line:'Hidden in the crag behind discarded pellet piles—a stash of bitter root herb dried by captive owlets!'}
  ],doneLines:[
   {speaker:'gylfie',line:'Empty crags and shadows.'}
  ]},
  {id:'mat-pickup-fleck-iron',kind:'chest',x:1,y:6,materialLoot:'fleck_iron',label:'Purged Iron Slag',lines:[
   {speaker:'gylfie',line:'A lump of Fleck-Iron dropped beside the lower pit grate — quiet enough to tuck in our satchel for a proper forge.'}
  ],doneLines:[
   {speaker:'gylfie',line:'Only slate dust by the grate now.'}
  ]}
 ]
};


export const kuneerDunes={
 id:'kuneerDunes',
 theme:'desert',
 exploreLocation:'KUNEER HIGH DUNES',
 exploreBg:'map-10-kuneer-high-dunes.webp',
 exploration:[
 '###############',
 '#DDDD..^..DDDD#',
 '#D.T..DDDD..T.#',
 '#DDDDDDDDDDDDD#',
 '#D...#####...D#',
 '#DDDDDDDDDDDDD#',
 '#D.T..DDDD..T.#',
 '#v...........v#',
 '###############'
 ],
 start:[1,7],
 exits:{
  '1,7':{target:'campBetweenChapters',spawn:[2,1],dir:1,label:'Descend to Oasis'},
  '13,7':{target:'chapter2',spawn:[2,1],dir:1,label:'Descend to Burrows'},
  '7,1':{target:'treeRoots',spawn:[7,6],dir:1,label:'Fly East across Hoolemere Sound to Great Tree Roots'}
 },
 exploreNpcs:[
  {id:'traveler',x:6,y:2,dir:1,lines:[
   {speaker:'traveler',line:'From atop these high dunes, the desert wind carries salt and spruce-mist off the eastern sea.'},
   {speaker:'soren',line:'Is that where the Great Tree lies—east beyond the dunes?'},
   {speaker:'traveler',line:'Farther east—out in the mists of the Sea of Hoolemere. Follow the burrows down the eastern slope, and keep your wings sharp.'}
  ]}
 ],
  exploreProps:[
   {id:'dune-star-metal',kind:'lore',x:11,y:2,lines:[
    {speaker:'gylfie',line:'A glint of star-metal half-buried in the sand. The desert wind must have uncovered it along the crest.'}
   ]},
   {id:'mat-pickup-burrow-flint',kind:'chest',x:5,y:1,materialLoot:'burrow_flint',label:'Desert Flint Outcrop',lines:[
    {speaker:'digger',line:'Hard Burrow Flint sticking right out of the dune crest — good spark-stone for a smith.'}
   ],doneLines:[
    {speaker:'digger',line:'Just wind-blown sand along the outcrop now.'}
   ]}
  ],
  encounters:[
   {
    id:'enc_oasis_raid',
    battleId:'encounterOasisRaid',
    sprite:'raider',
    route:[[2,5],[12,5]],
    sight:3,
    once:true,
    availableWhen:flags=>Boolean(flags.kuneerAmbushResolved),
    ping:{speaker:'gylfie',line:'Scouts on the dunes. They haven’t seen us yet. If we slip up behind them, they won’t know which way to turn.'},
    spottedBark:{speaker:'raider',speakerLabel:'DESERT SCOUT',line:'There! Owls on the ridge!'},
    winLines:[
     {speaker:'twilight',line:'Scattered like sand in a gale! I feel a stanza coming on.'},
     {speaker:'digger',line:'Save it for the fire, Twilight. Let’s make sure they don’t come back to the burrows.'}
    ]
   }
  ]
};


export const treeRoots={
  id:'treeRoots',
  theme:'tree',
  exploreLocation:'GREAT TREE ROOTS & FORGE',
  exploreBg:'map-13-great-tree-forge-roots.webp',
  exploration:[
  '###############',
  '#...##...##.^.#',
  '#.T....D....T.#',
  '#..###...###..#',
  '#.DDDDDDDDDDD.#',
  '#.T.........T.#',
  '#...##.v.##...#',
  '#^...........^#',
  '###############'
  ],
  start:[1,7],
  exits:{
   '1,7':{target:'chapter3',spawn:[8,5],dir:1,label:'Spiral Staircase Up to Council Hollow'},
   '13,7':{target:'chapter3',spawn:[13,6],dir:-1,label:'Outer Bough Up to Council Hollow'},
   '12,1':{target:'treeCanopy',spawn:[12,2],dir:1,label:'Hollow Trunk Flue DIRECTLY UP to Flight Deck'},
   '7,6':{target:'kuneerDunes',spawn:[8,2],dir:-1,label:'Coast Pier West across Hoolemere Sound to Kuneer Dunes'}
  },
  exploreNpcs:[
   {id:'bubo',x:7,y:2,dir:1,spokenKey:'bubo-roots',grantKey:'bubo-iron-claws',gift:'iron_claws',opensForge:true,lines:[
    {speaker:'bubo',line:'Clang. Ah, Soren! The forge coals at the roots of the tree burn day and night. Keep your talons away from the white-hot slag!'},
    {speaker:'soren',line:'Master Bubo! Are those battle claws you are hammering?'},
    {speaker:'bubo',line:'Tempered steel for the Colliering and Weather chaws! Every weapon here serves to protect the weak. Step up to the anvil anytime to fit Grip Claws, Spur Talons, or a Wind Anklet.'}
   ],doneLines:[
    {speaker:'bubo',line:'The anvil stays hot, lad. Come and try a different set of claws whenever you like.'}
   ],reactiveLines:[
    {id:'bubo-react-mixed',priority:40,when:'mixedGear',lines:[{speaker:'bubo',line:'Now that’s smart smithcraft. Mixed gear across the Band—one owl to hold a perch, one to hit hard, one to fly fast. That’s how a flight-unit ought to be shod.'}]},
    {id:'bubo-react-soren-spur',priority:35,when:'equippedBy:soren:spur_talons',lines:[{speaker:'bubo',line:'Those spurs bite deep, Soren, but they’re heavy. You’ll be a beat slower off the perch.'}]},
    {id:'bubo-react-soren-grip',priority:35,when:'equippedBy:soren:grip_claws',lines:[{speaker:'bubo',line:'Good bite on those grip claws, Soren. Settle onto a leafy perch and those notches will hold you steady while the crows miss.'}]},
    {id:'bubo-react-soren-anklet',priority:35,when:'equippedBy:soren:wind_anklet',lines:[{speaker:'bubo',line:'The wind anklet on your own talons, Soren? You’ll be off the perch before anyone else. Just don’t take a blow square on—it won’t stop one.'}]},
    {id:'bubo-react-gylfie-anklet',priority:34,when:'equippedBy:gylfie:wind_anklet',lines:[{speaker:'bubo',line:'Smart match putting that Wind Anklet on Gylfie—nothing in the canopy moves faster than an Elf Owl with silvered reeds!'}]},
    {id:'bubo-react-grip',priority:30,when:'equipped:grip_claws',lines:[{speaker:'bubo',line:'Aha! You actually strapped on my grip claws! Lock those notches onto a leafy perch and watch the crows bounce right off you.'}]},
    {id:'bubo-react-spur',priority:30,when:'equipped:spur_talons',lines:[{speaker:'bubo',line:'Wearing the spurs, eh? Heavy iron. They’ll bite deep—just don’t expect to be quick against a nimble crow.'}]},
    {id:'bubo-react-anklet',priority:30,when:'equipped:wind_anklet',lines:[{speaker:'bubo',line:'Light on your toes with that Wind Anklet! You’ll beat the crows to the perch, just don’t linger in open sun.'}]},
    {id:'bubo-react-owned-unequipped',priority:15,when:'ownedAnyUnequipped',lines:[{speaker:'bubo',line:'That forge iron’s tucked in your pack, lad, not on your talons. Come to the bench and we’ll strap one on properly.'}]}
   ]}
  ],
  exploreProps:[
   {id:'forge-herb',kind:'chest',x:11,y:4,loot:'herb',lines:[
    {speaker:'soren',line:'Inside a copper smithing chest: cooling salve and fresh healing herbs for coal burns!'}
   ],doneLines:[
    {speaker:'soren',line:'Cold iron ingots and tongs.'}
   ]},
   {id:'mat-pickup-ember-coal',kind:'chest',x:3,y:1,materialLoot:'ember_coal',label:'Glowing Coal Pan',lines:[
    {speaker:'soren',line:'A warm chunk of Collier’s Ember Coal tucked beside the root vent — still glowing softly.'}
   ],doneLines:[
    {speaker:'soren',line:'Only grey ash left in the coal pan.'}
   ]}
  ],
  encounters:[
   {
    id:'enc_roots_crows',
    battleId:'encounterRootsCrows',
    sprite:'crow',
    route:[[3,5],[11,5]],
    sight:3,
    once:true,
    availableWhen:flags=>Boolean(flags.ch3Cleared),
    ping:{speaker:'gylfie',line:'Crows in the roots, Soren. They haven’t seen us. Come at them from behind and they’ll scatter before they’re ready.'},
    spottedBark:{speaker:'crow',speakerLabel:'CROW',line:'Caw! Owls in the roots!'},
    winLines:[
     {speaker:'digger',line:'That’s the last of them. Listen—just the forge again.'},
     {speaker:'bubo',line:'Hmph. Crows in my roots. I’ll be finding feathers in the coal for a week.'}
    ]
   }
  ]
 };


export const treeCanopy={
 id:'treeCanopy',
 theme:'tree',
 exploreLocation:'GREAT TREE UPPER FLIGHT DECK',
 exploreBg:'map-15-great-tree-flight-deck.webp',
 exploration:[
 '###############',
 '#...##.^.##.v.#',
 '#.T....M....T.#',
 '#..###...###..#',
 '#.............#',
 '#.T....M....T.#',
 '#...##...##...#',
 '#v...........v#',
 '###############'
 ],
 start:[1,7],
 exits:{
  '1,7':{target:'chapter3',spawn:[8,2],dir:1,label:'Descend to Council Hollow'},
  '13,7':{target:'chapter3',spawn:[13,1],dir:-1,label:'Descend to Chaw Boughs'},
  '12,1':{target:'treeRoots',spawn:[12,2],dir:-1,label:'Hollow Trunk Flue DIRECTLY DOWN to Forge Roots'},
  '7,1':{target:'tytoHigh',spawn:[7,2],dir:-1,label:'High Thermal Flight back to Tyto Forest Canopy'}
 },
 exploreNpcs:[
  {id:'ezylryb',x:7,y:2,dir:1,spokenKey:'ezylryb-canopy',grantKey:'ezylryb-rest',heal:true,lines:[
   {speaker:'ezylryb',line:'Hrrrmph! Up on the high flight deck, boy! Smell the sea squall rolling in off Hoolemere?'},
   {speaker:'soren',line:'Yes, Ezylryb! The air is thin and crisp up here.'},
   {speaker:'ezylryb',line:'Good! Read the turbulence before it reads you. Now stretch your primary feathers and be ready to dive.'}
  ],doneLines:[
   {speaker:'ezylryb',line:'Watch the squall lines off Hoolemere, boy. The wind tells the truth faster than any scout.'}
  ],reactiveLines:[
   {id:'ezylryb-react-crows',priority:35,when:'flag:ch3Cleared',lines:[{speaker:'ezylryb',line:'Hmph. You held the canopy perches and scattered Black-Beak’s flock without losing your head. Maybe you do belong in my Chaw.'}]},
   {id:'ezylryb-react-soren-spur',priority:28,when:'equippedBy:soren:spur_talons',lines:[{speaker:'ezylryb',line:'Wearing the spurs, eh, lad? Hit hard, then—just don’t get caught slow between two crows.'}]},
   {id:'ezylryb-react-soren-grip',priority:28,when:'equippedBy:soren:grip_claws',lines:[{speaker:'ezylryb',line:'Grip claws, eh? Good perch sense. Sit tight in the canopy leaves and let the crows waste their dives.'}]},
   {id:'ezylryb-react-soren-anklet',priority:28,when:'equippedBy:soren:wind_anklet',lines:[{speaker:'ezylryb',line:'Quick on the wing with that anklet, Soren. Just keep a stout branch between your ribs and a crow’s beak.'}]},
   {id:'ezylryb-react-rescue',priority:20,when:'flag:aggieRescueDone',lines:[{speaker:'ezylryb',line:'Heard from Gylfie you detoured inside St. Aggie’s just to give one cramped owlet room to stretch. Good gizzard, boy.'}]}
  ]}
 ],
 exploreProps:[
  {id:'canopy-chart',kind:'lore',x:3,y:2,lines:[
   {speaker:'otulissa',line:'Navigation star charts plotted across the bark—every constellation from the Northern Kingdoms to the Southern Ice.'}
  ]},
  {id:'hoolemere-watch-signal',kind:'lore',x:11,y:4,label:'Hoolemere Mist Patrol Look-Out',lines:[
   {speaker:'soren',line:'Thin sea-fog curling beneath the outer spruce—dark wingbeats are testing the eastern causeway.'}
  ]}
 ]
};


export const stAggieApproach={
 id:'stAggieApproach',
 theme:'canyon',
 exploreLocation:'ST. AGGIE APPROACH · OUTER LEDGES',
 exploreBg:'map-ch1-ledges.webp',
 exploration:[
  '#############',
  '#...##.^....#',
  '#.#.........#',
  'W###....M...#',
  'W......#....#',
  '#...........#',
  '#..T...v.T..#',
  '#...........#',
  'GGGG~~~~~GGGG'
 ],
 start:[2,4],
 exits:{
  '0,4':{target:'chapter3',spawn:[1,4],dir:-1,label:'Return East across Hoolemere to the Great Tree'},
  '7,1':{target:'stAggieHighLookout',spawn:[1,6],dir:1,label:'High Parapet Route: Ascend to Upper Lookout',tileLabel:'PARAPET UP',stair:true},
  '7,6':{target:'stAggieLowWorks',spawn:[1,2],dir:1,label:'Drainage Culvert Route: Slip Down to Lower Works',tileLabel:'CULVERT DOWN',stair:true}
 },
 exploreNpcs:[
  {id:'otulissa',x:4,y:5,dir:1,lines:[
   {speaker:'otulissa',line:'A high parapet above, a damp drainage culvert below. Look through the crack in the eastern lookout first—and read my notes on the flecks before we commit!'},
   {speaker:'soren',line:'Understood. Both routes lead inside the Fleck Stores—one exposed with clear sightlines, one sheltered under the iron grates.'}
  ],doneLines:[
   {speaker:'otulissa',line:'Inspect the eastern lookout crack for patrol light lines, then take either the upper parapet stair or the lower drainage culvert.'}
  ]},
  {id:'digger',x:8,y:5,dir:-1,lines:[
   {speaker:'digger',line:'Warm grease and coal-ash drifting up from that lower drainage grate. If you’d rather crawl than be seen by the upper sentries, my talons know how to loosen old mortar.'}
  ]}
 ],
 exploreProps:[
  {id:'aggie2-patrol-watch',kind:'lore',x:6,y:4,act2Scene:'patrolPreview',label:'Inspect Patrol & Light Pattern',lines:[
   {speaker:'gylfie',line:'Look at those sweeping moonlight beams along the parapet...'}
  ]},
  {id:'aggie2-cache',kind:'chest',x:2,y:5,loot:'herb',lines:[
   {speaker:'soren',line:'A forgotten moss pouch tucked behind the canyon shelf—an extra healing herb for the Band!'}
  ],doneLines:[
   {speaker:'soren',line:'Only cold canyon grit left under the ledge.'}
  ]}
 ]
};

export const stAggieHighLookout={
 id:'stAggieHighLookout',
 theme:'canyon',
 exploreLocation:'ST. AGGIE HIGH LOOKOUT · UPPER ROUTE',
 exploreBg:'map-06-st-aggie-upper-watchtower.webp',
 exploration:[
  '###############',
  '#..T...M...T..#',
  '#...##...##...#',
  '#..M...T...M..#',
  '#.............#',
  '#..##..T..##..#',
  '#v...........E#',
  '#.............#',
  'GGGG~~~~~~~GGGG'
 ],
 start:[1,6],
 exits:{
  '1,6':{target:'stAggieApproach',spawn:[7,2],dir:-1,label:'Descend Parapet back to Outer Canyon',tileLabel:'PARAPET DOWN',stair:true},
  '13,6':{target:'act2FleckStores',kind:'battle',label:'Slip into the Fleck Stores (High Overlook Entry)',tileLabel:'FLECK STORES'}
 },
 exploreNpcs:[
  {id:'guard',x:7,y:2,dir:-1,variant:1,act2Scene:'highLookoutSentry',approach:[7,3],lines:[
   {speaker:'guard',line:'Halt! State your hatch-number or freeze in the beam!'}
  ]}
 ],
 exploreProps:[
  {id:'high-watch-ledger',kind:'lore',x:10,y:4,act2Scene:'highLedgerProp',label:'Inspection Roster & Brazier Chart',lines:[
   {speaker:'otulissa',line:'A tin slate pinning down every Fleck Brazier position inside the stores!'}
  ]},
  {id:'high-herb-nook',kind:'chest',x:3,y:1,loot:'herb',lines:[
   {speaker:'primrose',line:'Snagged a bundle of dry bitter-leaf right off the parapet watch-post!'}
  ],doneLines:[
   {speaker:'primrose',line:'Just stone splinters left on the parapet shelf.'}
  ]}
 ]
};

export const stAggieLowWorks={
 id:'stAggieLowWorks',
 theme:'canyon',
 exploreLocation:'ST. AGGIE LOWER WORKS · CULVERT ROUTE',
 exploreBg:'map-act2-lower-works.webp',
 exploration:[
  '###############',
  '#^............#',
  '#...##...##...#',
  '#.T....M....T.#',
  '#..##.....##..#',
  '#..T...M...T..#',
  '#.............E',
  '#GGGGGGGGGGGGG#',
  '###############'
 ],
 start:[1,2],
 exits:{
  '1,1':{target:'stAggieApproach',spawn:[7,5],dir:-1,label:'Climb Culvert back to Outer Canyon',tileLabel:'CULVERT UP',stair:true},
  '14,6':{target:'act2FleckStores',kind:'battle',label:'Breach the Fleck Stores (Drainage Culvert Entry)',tileLabel:'FLECK STORES'}
 },
 exploreNpcs:[
  {id:'digger',x:3,y:6,dir:1,lines:[
   {speaker:'digger',line:'Drafts blow straight west through the culvert grate ahead. Quiet work down here—hardly a lantern near the floor.'}
  ]}
 ],
 exploreProps:[
  {id:'low-grate',kind:'chest',x:5,y:4,act2Scene:'lowCulvertProp',loot:'herb',label:'Loosened Drainage Grate',lines:[
   {speaker:'digger',line:'Stand clear—two sweeps of a burrowing owl’s talons and these rusted bolts spin right out!'}
  ],doneLines:[
   {speaker:'digger',line:'Clean passage through the open culvert frame.'}
  ]},
  {id:'low-assay-chart',kind:'lore',x:11,y:5,act2Scene:'lowAssayProp',label:'Fleck Assay Vat & Copper Notes',lines:[
   {speaker:'otulissa',line:'Every one of those braziers throws an owl’s aim and balance off within two paces. Douse them—or let me read the currents and put them out from afar.'},
   {speaker:'system',line:'Tactical Brief: Active Fleck Braziers impose -20% HIT and -2 DEF within 2 tiles.'}
  ]},
  {id:'low-stash',kind:'chest',x:13,y:1,loot:'herb',lines:[
   {speaker:'gylfie',line:'Healing moss wrapped in oiled cloth behind the pipe brace!'}
  ],doneLines:[
   {speaker:'gylfie',line:'Nothing left behind the cold iron pipe now.'}
  ]}
 ]
};

export const ARC_BATTLES={
 aggiePitsSkirmish:{
  id:'aggiePitsSkirmish',
  kicker:'ACT I · THE PELLET PITS',
  title:'Overseer Finny & The Sorter Revolt',
  theme:'canyon',
  battleTheme:'canyon',
  mapBg:'map-07-st-aggie-pellet-pits.webp',
  maxRounds:14,
  endWin:{
   kicker:'PELLET PITS CLEARED',
   title:'Overseer Finny driven into the chutes',
   copy:'Soren and Gylfie turned the tables on the St. Aegolius overseers, scattering the guards and protecting the captive owlets before the midnight muster.'
  },
  endLose:{
   kicker:'FALL BACK TO THE SORTING BENCH',
   title:'The guards rally in the dark',
   copy:'Use Soren’s Gust to push sentinels into pellet heaps, keep Gylfie in stone cover (30% cover), and focus down Overseer Finny first!'
  },
  map:[
   '###############',
   '#...T.....T...#',
   '#.##...T...##.#',
   '#...T.....T...#',
   '#......#......#',
   '#...T.....T...#',
   '#.##...T...##.#',
   '#...T.....T...#',
   'GGGGGGGGGGGGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:2,x:1,y:4,hp:16,mp:5,att:10,def:5,agi:7,mov:5,items:['herb'],spells:['gust'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:2,x:1,y:5,hp:11,mp:9,att:7,def:4,agi:12,mov:6,items:['herb'],spells:['echo'],growth:{hp:1,mp:2,att:1,def:1,agi:2}}
  ],
  enemies:[
   {id:'overseer',name:'Overseer Finny',cls:'OVERSEER',x:11,y:4,hp:16,att:8,def:4,agi:6,mov:4,boss:true,route:[[11,4],[10,4],[11,5]]},
   {id:'guard1',name:'Pit Sentinel',cls:'SENTINEL',x:9,y:2,hp:10,att:6,def:3,agi:6,mov:4,variant:1,route:[[9,2],[8,2],[10,2]]},
   {id:'guard2',name:'Pit Sentinel',cls:'SENTINEL',x:9,y:6,hp:10,att:6,def:3,agi:5,mov:4,variant:2,route:[[9,6],[9,5],[8,6]]}
  ]
 },
 act2FleckStores:{
  id:'act2FleckStores',
  kicker:'ACT II · THE FLECK STORES',
  title:'Silence the Magnetic Braziers',
  theme:'canyon',
  battleTheme:'canyon',
  mapBg:'map-act2-fleck-stores.webp',
  fleckObjective:true,
  maxRounds:18,
  endWin:{kicker:'FLECK STORES NEUTRALIZED',title:'The magnetic hum drops silent',copy:'With all three Fleck Braziers extinguished, the blue static over St. Aegolius fails—opening the path down to Ezylryb’s cell.'},
  endLose:{kicker:'RECOVER IN THE SHADOW CULVERT',title:'Driven back by the Fleck surge',copy:'Disable all 3 Braziers using adjacent DISABLE (F) or Otulissa’s READ FLECKS from range 3—you don’t need to defeat every sentinel.'},
  map:[
   '#################',
   '#...##..T..##...#',
   '#.T...#.......T.#',
   '#..##.......##..#',
   '#.......#.......#',
   '#...T...#...T...#',
   '#..##.......##..#',
   '#.T.........#.T.#',
   '#....#.....#....#',
   '#################'
  ],
  fleckSources:[
   {id:'brazier1',name:'North Fleck Brazier',x:6,y:2,radius:2,active:true},
   {id:'brazier2',name:'Center Fleck Brazier',x:8,y:5,radius:2,active:true},
   {id:'brazier3',name:'East Fleck Brazier',x:12,y:7,radius:2,active:true}
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:4,x:1,y:4,hp:21,mp:8,att:14,def:7,agi:9,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:4,x:1,y:5,hp:14,mp:15,att:9,def:6,agi:15,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:4,x:2,y:3,hp:19,mp:8,att:10,def:6,agi:14,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:4,x:2,y:5,hp:28,mp:8,att:15,def:8,agi:7,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:4,x:2,y:4,hp:18,mp:14,att:11,def:6,agi:12,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:4,x:3,y:4,hp:15,mp:8,att:13,def:5,agi:17,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:3,x:3,y:5,hp:16,mp:14,att:8,def:5,agi:11,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
  ],
  enemies:[
   {id:'fguard1',name:'Fleck Sentinel',cls:'SENTINEL',x:7,y:2,hp:11,att:8,def:4,agi:8,mov:4,route:[[7,2],[8,2],[7,3]]},
   {id:'fguard2',name:'Fleck Sentinel',cls:'SENTINEL',x:9,y:4,hp:11,att:8,def:4,agi:8,mov:4,variant:1,route:[[9,4],[9,5],[10,4]]},
   {id:'fguard3',name:'Fleck Sentinel',cls:'SENTINEL',x:11,y:6,hp:11,att:8,def:4,agi:8,mov:4,variant:2,route:[[11,6],[10,6],[11,5]]},
   {id:'fguard4',name:'Fleck Sentinel',cls:'SENTINEL',x:13,y:5,hp:12,att:9,def:5,agi:8,mov:4,route:[[13,5],[14,5],[12,5]]}
  ]
 },
 act2MaskedLeader:{
  id:'act2MaskedLeader',
  kicker:'ACT II · THE MASKED LEADER',
  title:'Free Ezylryb & Extract',
  theme:'canyon',
  battleTheme:'canyon',
  mapBg:'map-ch1-canyon.webp',
  rescueObjective:true,
  maxRounds:18,
  endWin:{kicker:'EZYLRYB RESCUED',title:'Out of the iron dark',copy:'You shattered Ezylryb’s shackles under the Masked Leader’s steel beak and brought the old Whiskered Screech safely out through the eastern clefts.'},
  endLose:{kicker:'HOLD THE ESCAPE LINE',title:'Cut off before extraction',copy:'Reach Ezylryb at [9,5] beside the Cage Brazier ([10,6]) to use FREE (F), keep him alive with the Band, then move EVERY owl (including Ezylryb) onto the eastern E exits at [15,4] or [15,5]. You do NOT have to beat the armored Masked Leader!'},
  map:[
   '#################',
   '#......#......T.#',
   '#.T....#....T...#',
   '#.##.........##.#',
   '#....##.##.....E#',
   '#..T...T....T..E#',
   '#.##......#..##.#',
   '#.......#.......#',
   '#...T.......T...#',
   '#################'
  ],
  fleckSources:[
   {id:'cage_brazier',name:'Cage Fleck Brazier',x:10,y:6,radius:2,active:true}
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:4,x:1,y:4,hp:21,mp:8,att:14,def:7,agi:9,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:4,x:1,y:5,hp:14,mp:15,att:9,def:6,agi:15,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:4,x:2,y:4,hp:19,mp:8,att:10,def:6,agi:14,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:4,x:2,y:5,hp:28,mp:8,att:15,def:8,agi:7,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:4,x:3,y:4,hp:18,mp:14,att:11,def:6,agi:12,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:4,x:3,y:5,hp:15,mp:8,att:13,def:5,agi:17,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:3,x:4,y:4,hp:16,mp:14,att:8,def:5,agi:11,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}},
   {id:'ezylryb',name:'Ezylryb',cls:'MENTOR',lv:5,x:9,y:5,hp:20,maxHp:20,mp:8,maxMp:8,att:12,def:7,agi:9,mov:5,captive:true,protectTarget:true,rescueGuest:true,items:['herb'],spells:['gust','branch_brace']}
  ],
  enemies:[
   {id:'fguard1',name:'Fleck Sentinel',cls:'SENTINEL',x:8,y:3,hp:11,att:8,def:4,agi:8,mov:4,route:[[8,3],[9,3],[7,3]]},
   {id:'fguard2',name:'Fleck Sentinel',cls:'SENTINEL',x:10,y:5,hp:11,att:8,def:4,agi:8,mov:4,variant:1,route:[[10,5],[10,4],[11,5]]},
   {id:'fguard3',name:'Fleck Sentinel',cls:'SENTINEL',x:12,y:3,hp:11,att:8,def:4,agi:8,mov:4,variant:2,route:[[12,3],[11,3],[12,2]]},
   {id:'masked_leader',name:'Masked Leader',cls:'MASKED CAPTAIN',x:11,y:4,hp:26,att:12,def:7,agi:10,mov:4,boss:true,armoredBoss:true,route:[[11,4],[12,4],[11,5]]}
  ]
 },
 hoolemereMistPatrol:{
  id:'hoolemereMistPatrol',
  kicker:'GREAT TREE PATROL · HOOLEMERE CAUSEWAY',
  title:'Drive Back the Mist Scouts',
  theme:'tree',
  battleTheme:'daylight',
  mapBg:'map-ch3-crows.webp',
  flightRules:true,
  maxRounds:16,
  endWin:{kicker:'HOOLEMERE PERIMETER SECURED',title:'The Mist Patrol returns intact',copy:'By reading the fog trails and anchoring the exposed causeway, your six-owl Band scattered the Pure One & crow outriders and carried clear intelligence back to Council Hollow.'},
  endLose:{kicker:'FALL BACK TO UPPER DECK',title:'The mist scouts slipped past',copy:'Keep Digger and Twilight close when breaking the center causeway, use T perches (30% cover), and rout all four scouts with your guaranteed six-owl Band.'},
  map:[
   '#################',
   '#..T...MMM...T..#',
   '#.##..MMMMM..##.#',
   '#...T..MMM..T...#',
   '#......#.#......#',
   '#...T.......T...#',
   '#.##...MMM...##.#',
   '#..T..MMMMM..T..#',
   '#......~~~......#',
   'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:3,x:1,y:4,hp:19,mp:7,att:12,def:6,agi:8,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:3,x:1,y:5,hp:13,mp:13,att:8,def:5,agi:13,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:3,x:2,y:3,hp:17,mp:7,att:9,def:5,agi:12,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:3,x:2,y:5,hp:25,mp:7,att:13,def:7,agi:6,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:3,x:3,y:4,hp:16,mp:12,att:10,def:5,agi:11,mov:5,items:['herb'],spells:['lore'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:3,x:3,y:5,hp:14,mp:7,att:11,def:4,agi:15,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}}
  ],
  enemies:[
   {id:'crow1',name:'Lookout Crow',cls:'SCOUT',x:9,y:2,hp:10,att:7,def:3,agi:9,mov:4,route:[[9,2],[8,2],[10,2]]},
   {id:'crow2',name:'Ridge Crow',cls:'SCOUT',x:10,y:6,hp:10,att:7,def:3,agi:8,mov:4,variant:1,route:[[10,6],[9,6],[11,6]]},
   {id:'scout1',name:'Pure One Outrider',cls:'OUTRIDER',x:11,y:4,hp:13,att:9,def:4,agi:8,mov:4,route:[[11,4],[10,4],[12,4]]},
   {id:'courier1',name:'Fleck Courier',cls:'COURIER',x:13,y:5,hp:12,att:8,def:3,agi:10,mov:4,variant:1,route:[[13,5],[12,5],[13,4]]}
  ]
 },
 twilightBallad:{
  id:'twilightBallad',
  kicker:'TWILIGHT’S QUEST · THE GREAT DOWN',
  title:'The Scavengers of the Great Down',
  theme:'canyon',
  battleTheme:'canyon',
  mapBg:'03-great-down.webp',
  maxRounds:16,
  endWin:{
   kicker:'THE BALLAD OF THE GREAT DOWN RECLAIMED',
   title:'Proud Scourge of the Crows',
   copy:'By routing Grizz and the Down-Claw scavengers atop the windy ridge, Twilight uncovered the heroic truth of his parents and reclaimed his father’s battle-tested Great Down Talons!'
  },
  endLose:{
   kicker:'DRIVEN BACK BY THE SCAVENGERS',
   title:'The ridge wind howls',
   copy:'Keep Twilight and Digger close for Sand-Thunder Rally, use Soren’s Echoing Gale to stun Grizz, and hold the rock perches!'
  },
  map:[
   '#################',
   '#..T...MMM...T..#',
   '#.##..MMMMM..##.#',
   '#...T..MMM..T...#',
   '#......#.#......#',
   '#...T.......T...#',
   '#.##...MMM...##.#',
   '#..T..MMMMM..T..#',
   '#......~~~......#',
   'GGGGG~~~~~~~GGGGG'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:3,x:1,y:4,hp:19,mp:7,att:13,def:6,agi:8,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:3,x:2,y:4,hp:26,mp:8,att:14,def:7,agi:6,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:3,x:2,y:3,hp:17,mp:7,att:9,def:5,agi:12,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:3,x:1,y:5,hp:13,mp:13,att:8,def:5,agi:13,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}}
  ],
  enemies:[
   {id:'grizz',name:'Grizz the Scavenger',cls:'LEADER',x:12,y:4,hp:22,att:11,def:5,agi:7,mov:3,boss:true,armoredBoss:true,variant:0,route:[[12,4],[11,4],[12,5]]},
   {id:'scav1',name:'Down-Claw Prowler',cls:'SCOUT',x:9,y:2,hp:10,att:8,def:3,agi:9,mov:4,variant:1,route:[[9,2],[8,2],[10,2]]},
   {id:'scav2',name:'Down-Claw Prowler',cls:'SCOUT',x:10,y:6,hp:10,att:8,def:3,agi:8,mov:4,variant:2,route:[[10,6],[9,6],[11,6]]},
   {id:'scav3',name:'Ridge Skulker',cls:'SCOUT',x:11,y:3,hp:11,att:8,def:4,agi:8,mov:4,route:[[11,3],[11,2],[10,3]]}
  ]
 },
 diggerFleckCache:{
  id:'diggerFleckCache',
  questId:'digger',
  kicker:'DIGGER’S QUEST · ANCIENT KUNEER',
  title:'The Fleck-Cache of Ancient Kuneer',
  theme:'desert',
  battleTheme:'desert',
  mapBg:'05-kuneer-fleck-cache.webp',
  flightRules:true,
  fleckObjective:true,
  missionCritical:['digger'],
  maxRounds:18,
  endWin:{
   kicker:'THE ANCIENT FLECK-CACHE SECURED',
   title:'Digger unearths his heritage',
   copy:'By extinguishing the erratic magnetic fleck-braziers and proving their mettle against the desert scavengers, the Band preserved the sacred burrows of Kuneer.'
  },
  endLose:{
   kicker:'CONFUSED BY THE FLECK STORM',
   title:'The magnetic pulses disorient the Band',
   copy:'Use Digger’s Sand Strike to extinguish or neutralize the magnetic braziers from range before advancing on the desert scavengers!'
  },
  map:[
   '#################',
   '#...S.......S...#',
   '#..###.....###..#',
   '#...S..F.F..S...#',
   '#...............#',
   '#...S.......S...#',
   '#..###.F.F.###..#',
   '#...S.......S...#',
   '#...............#',
   'GGGGG~~~~~~~GGGGG'
  ],
  fleckSources:[
   {id:'fc1',name:'Ancient Fleck Brazier',x:7,y:3,radius:2,active:true,desc:'Erratic magnetic flecks (-20% HIT / -2 DEF within 2 tiles)'},
   {id:'fc2',name:'Ancient Fleck Brazier',x:9,y:3,radius:2,active:true,desc:'Erratic magnetic flecks (-20% HIT / -2 DEF within 2 tiles)'},
   {id:'fc3',name:'Ancient Fleck Brazier',x:7,y:6,radius:2,active:true,desc:'Erratic magnetic flecks (-20% HIT / -2 DEF within 2 tiles)'},
   {id:'fc4',name:'Ancient Fleck Brazier',x:9,y:6,radius:2,active:true,desc:'Erratic magnetic flecks (-20% HIT / -2 DEF within 2 tiles)'}
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:3,x:2,y:4,hp:19,mp:7,att:13,def:6,agi:8,mov:5,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:3,x:2,y:5,hp:17,mp:7,att:9,def:5,agi:12,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:3,x:1,y:4,hp:13,mp:13,att:8,def:5,agi:13,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:3,x:1,y:5,hp:26,mp:8,att:14,def:7,agi:6,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}}
  ],
  enemies:[
   {id:'scav1',name:'Fleck Prowler',cls:'SCOUT',x:13,y:4,hp:12,att:9,def:4,agi:9,mov:4,variant:1,route:[[13,4],[12,4],[14,4]]},
   {id:'scav2',name:'Burrow Raider',cls:'SCOUT',x:11,y:1,hp:11,att:8,def:3,agi:10,mov:4,variant:2,route:[[11,1],[10,1],[9,1]]},
   {id:'scav3',name:'Burrow Raider',cls:'SCOUT',x:11,y:7,hp:11,att:8,def:3,agi:8,mov:4,variant:1,route:[[11,7],[10,7],[9,7]]}
  ]
 }
};

// First-pass S4 Chapter 6 Siege battle stats; tune after playtest.
export const SIEGE_BATTLES={
 siegePicket:{
  id:'siegePicket',
  siegeStage:1,
  kicker:'ACT III · THE SIEGE · STAGE 1',
  title:'The Hoolemere Picket',
  objective:'Hold the shingle for 6 rounds, or rout the Pure One vanguard.',
  theme:'tree',
  battleTheme:'canyon',
  mapBg:'map-ch3-crows.webp',
  nightFilter:true,
  flightRules:true,
  holdRounds:6,
  maxRounds:12,
  endWin:{kicker:'THE PICKET HOLDS',title:'The rafts turn back',copy:'Two rafts lie on the bottom of Hoolemere and the rest are pulling for the mist. But they gave up the shingle too easily.'},
  endLose:{kicker:'FALL BACK TO THE ROOTS',title:'The rafts reached the shingle',copy:'Break the fleck-braziers on the lead rafts first; inside their glow the Band loses its bearings. Use T perches for cover and keep Soren out of the open water lanes.'},
  map:[
   '#################',
   '#..T...MMM...T..#',
   '#.##..MMMMM..##.#',
   '#...T..MMM..T...#',
   '#......#.#......#',
   '#...T.......T...#',
   '#.##...MMM...##.#',
   '#..T..MMMMM..T..#',
   '#......~~~......#',
   'GGGGG~~~~~~~GGGGG'
  ],
  fleckSources:[
   {id:'raft_brazier_1',name:'Lead Raft Brazier',x:10,y:8,radius:2,active:true,desc:'Pure One raft fleck-brazier (-20% HIT / -2 DEF within 2 tiles)'},
   {id:'raft_brazier_2',name:'Flank Raft Brazier',x:13,y:8,radius:2,active:true,desc:'Pure One raft fleck-brazier (-20% HIT / -2 DEF within 2 tiles)'}
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:6,x:1,y:4,hp:26,mp:10,att:16,def:9,agi:11,mov:5,canRelight:true,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:6,x:1,y:5,hp:18,mp:18,att:11,def:8,agi:18,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:6,x:2,y:3,hp:24,mp:10,att:12,def:8,agi:17,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:6,x:2,y:5,hp:34,mp:10,att:18,def:10,agi:9,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:6,x:3,y:4,hp:22,mp:17,att:13,def:8,agi:15,mov:5,items:['herb'],spells:['lore','fleck_read'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:6,x:3,y:5,hp:19,mp:10,att:16,def:7,agi:20,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:6,x:2,y:4,hp:22,mp:18,att:10,def:7,agi:14,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
  ],
  enemies:[
   {id:'pure_one_soldier1',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:4,hp:18,att:12,def:6,agi:9,mov:4,hunting:true},
   {id:'pure_one_soldier2',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:6,hp:18,att:12,def:6,agi:9,mov:4,variant:1,hunting:true},
   {id:'pure_captain',name:'Pure One Captain',cls:'CAPTAIN',ai:'commander',x:13,y:4,hp:24,att:13,def:7,agi:9,mov:4,hunting:true},
   {id:'pure_one_tender1',name:'Pure One Tender',cls:'TENDER',ai:'healer',x:14,y:5,hp:15,mp:10,maxMp:10,heal:7,healCost:2,att:8,def:5,agi:10,mov:4,hunting:true},
   {id:'rock_dropper_crow1',name:'Rock-Dropper Crow',cls:'RAIDER CROW',ai:'ranged',range:2,x:12,y:2,hp:13,att:10,def:4,agi:12,mov:5,hunting:true},
   {id:'rock_dropper_crow2',name:'Rock-Dropper Crow',cls:'RAIDER CROW',ai:'ranged',range:2,x:12,y:7,hp:13,att:10,def:4,agi:12,mov:5,variant:1,hunting:true}
  ],
  enemyReinforcements:[
   {id:'pure_one_soldier3',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:6,y:8,hp:18,att:12,def:6,agi:9,mov:4,joinRound:3,spawnFrom:[7,9],hunting:true},
   {id:'pure_one_soldier4',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:8,hp:18,att:12,def:6,agi:9,mov:4,variant:1,joinRound:3,spawnFrom:[9,9],hunting:true}
  ]
 },
 // First-pass S4 Chapter 6 Stage 2 battle stats; tune after playtest.
 siegeFlightDeck:{
  id:'siegeFlightDeck',
  siegeStage:2,
  kicker:'ACT III · THE SIEGE · STAGE 2',
  title:'Fire on the Flight Deck',
  objective:'Keep at least one of the three lantern-hollows burning until the Pure Ones break.',
  theme:'tree',
  battleTheme:'canyon',
  mapBg:'map-21-siege-flight-deck-battle.webp',
  flightRules:true,
  maxRounds:18,
  endWin:{kicker:'THE LANTERNS BURN',title:'The Tree can still see',copy:'Every lantern on the Upper Flight Deck is burning. Below the deck, something heavier has broken through the bark.'},
  endLose:{kicker:'THE DECK GOES DARK',title:'The lanterns were lost',copy:'Soren can relight a guttered lantern from an adjacent tile. Ride the thermals (U) at the deck edges, stoop from perches for extra damage, and let the centre wind lane push enemies away from the lanterns.'},
  map:[
   '#################',
   '#T..T..#U#..T..T#',
   '#.......U.......#',
   '#..##.......##..#',
   '~~.....T.T.....~~',
   '~~.............~~',
   '#..##.......##..#',
   '#.......U.......#',
   '#T..T..#U#..T..T#',
   '#################'
  ],
  objectives:[
   {id:'north_lantern',name:'north lantern',x:3,y:2,hp:12,maxHp:12,def:2,lit:true},
   {id:'centre_lantern',name:'centre lantern',x:8,y:4,hp:12,maxHp:12,def:2,lit:true},
   {id:'south_lantern',name:'south lantern',x:13,y:7,hp:12,maxHp:12,def:2,lit:true}
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:6,x:8,y:5,hp:26,mp:10,att:16,def:9,agi:11,mov:5,canRelight:true,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:6,x:7,y:5,hp:18,mp:18,att:11,def:8,agi:18,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:6,x:9,y:5,hp:24,mp:10,att:12,def:8,agi:17,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:6,x:6,y:5,hp:34,mp:10,att:18,def:10,agi:9,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:6,x:10,y:5,hp:22,mp:17,att:13,def:8,agi:15,mov:5,items:['herb'],spells:['lore','fleck_read'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:6,x:7,y:6,hp:19,mp:10,att:16,def:7,agi:20,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:6,x:9,y:6,hp:22,mp:18,att:10,def:7,agi:14,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
  ],
  enemies:[
   {id:'pure_one_soldier1',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:2,y:4,hp:18,att:12,def:6,agi:9,mov:4,hunting:true},
   {id:'pure_one_soldier2',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:2,y:5,hp:18,att:12,def:6,agi:9,mov:4,variant:1,hunting:true},
   {id:'pure_one_soldier3',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:14,y:4,hp:18,att:12,def:6,agi:9,mov:4,variant:2,hunting:true},
   {id:'pure_captain',name:'Pure One Captain',cls:'CAPTAIN',ai:'commander',x:14,y:5,hp:24,att:13,def:7,agi:9,mov:4,hunting:true},
   {id:'rock_dropper_crow1',name:'Rock-Dropper Crow',cls:'RAIDER CROW',ai:'ranged',range:2,x:3,y:5,hp:13,att:10,def:4,agi:12,mov:5,hunting:true},
   {id:'rock_dropper_crow2',name:'Rock-Dropper Crow',cls:'RAIDER CROW',ai:'ranged',range:2,x:13,y:5,hp:13,att:10,def:4,agi:12,mov:5,variant:1,hunting:true}
  ],
  enemyReinforcements:[
   {id:'pure_one_soldier4',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:2,y:4,hp:18,att:12,def:6,agi:9,mov:4,joinRound:3,spawnFrom:[0,4],hunting:true},
   {id:'pure_one_soldier5',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:14,y:4,hp:18,att:12,def:6,agi:9,mov:4,variant:1,joinRound:3,spawnFrom:[16,4],hunting:true},
   {id:'rock_dropper_crow3',name:'Rock-Dropper Crow',cls:'RAIDER CROW',ai:'ranged',range:2,x:14,y:5,hp:13,att:10,def:4,agi:12,mov:5,joinRound:3,spawnFrom:[16,5],hunting:true}
  ]
 },
 // First-pass S4 Chapter 6 Stage 3 boss battle stats; tune after playtest.
 siegeCouncilHollow:{
  id:'siegeCouncilHollow',
  siegeStage:3,
  kicker:'ACT III · THE SIEGE · STAGE 3',
  title:'The Owl Behind the Mask',
  objective:'Defeat Metal Beak.',
  theme:'tree',
  battleTheme:'canyon',
  mapBg:'map-22-siege-council-hollow-battle.webp',
  flightRules:true,
  bossWin:true,
  calmRound1:true,
  maxRounds:20,
  endWin:{kicker:'THE MASK BREAKS',title:'Brother against brother',copy:'The iron mask split down the middle, and the owl beneath it was Kludd.'},
  endLose:{kicker:'BACK INTO THE ROOTS',title:'Metal Beak holds Council Hollow',copy:'His Iron Mask softens the first hit each round, so lead with a weaker strike. Great Grey Breaker shreds his DEF. Below half HP he stoops from the parliament ledges: keep owls off the open floor and finish him with the Band of Four.'},
  map:[
   '#################',
   '##T...#####...T##',
   '#.....##.##.....#',
   '#..T.........T..#',
   '#.......O.......#',
   '#...............#',
   '#..T.........T..#',
   '#.....#...#.....#',
   '##T...#...#...T##',
   '####.........####'
  ],
  heroes:[
   {id:'soren',name:'Soren',cls:'COLLIER',lv:6,x:8,y:9,hp:26,mp:10,att:16,def:9,agi:11,mov:5,canRelight:true,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
   {id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:6,x:7,y:9,hp:18,mp:18,att:11,def:8,agi:18,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
   {id:'digger',name:'Digger',cls:'TRACKER',lv:6,x:9,y:9,hp:24,mp:10,att:12,def:8,agi:17,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
   {id:'twilight',name:'Twilight',cls:'BRAWLER',lv:6,x:6,y:9,hp:34,mp:10,att:18,def:10,agi:9,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
   {id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:6,x:10,y:9,hp:22,mp:17,att:13,def:8,agi:15,mov:5,items:['herb'],spells:['lore','fleck_read'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
   {id:'primrose',name:'Primrose',cls:'SCOUT',lv:6,x:5,y:9,hp:19,mp:10,att:16,def:7,agi:20,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
   {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:6,x:11,y:9,hp:22,mp:18,att:10,def:7,agi:14,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
  ],
  springRootStarts:{
   primrose:[3,8],twilight:[4,8],gylfie:[5,8],soren:[8,9],digger:[11,8],otulissa:[12,8],eglantine:[13,8]
  },
  enemies:[
   {id:'metal_beak',name:'Metal Beak',cls:'HIGH TYTO',ai:'commander',boss:true,ironMask:true,ledgePhase:true,x:8,y:3,hp:56,maxHp:56,att:15,def:9,agi:10,mov:4,hunting:true},
   {id:'pure_one_soldier1',name:'Pure One Guard',cls:'GUARDIAN',ai:'guardian',anchor:[7,4],radius:2,x:7,y:4,hp:18,att:12,def:6,agi:8,mov:4},
   {id:'pure_one_soldier2',name:'Pure One Guard',cls:'GUARDIAN',ai:'guardian',anchor:[9,4],radius:2,x:9,y:4,hp:18,att:12,def:6,agi:8,mov:4,variant:1},
   {id:'pure_one_soldier3',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:5,y:3,hp:18,att:12,def:6,agi:9,mov:4,hunting:true},
   {id:'pure_one_soldier4',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:3,hp:18,att:12,def:6,agi:9,mov:4,variant:1,hunting:true},
   {id:'pure_one_tender1',name:'Pure One Tender',cls:'TENDER',ai:'healer',x:8,y:2,hp:15,mp:10,maxMp:10,heal:7,healCost:2,att:8,def:5,agi:10,mov:4,hunting:true}
  ]
 }
};

// S6 / S11 optional visible encounter battles (kept separate from _BASE_ARC_BATTLES so S2/S3/S4 parity tests stay untouched).
// First-pass S6c encounter stats; tune after playtest.
export const ENCOUNTER_BATTLES = {
 encounterRootsCrows:{
  id:'encounterRootsCrows',
  kicker:'ENCOUNTER · FORGE ROOTS',
  title:'Crows in the Forge Roots',
  objective:'Scatter the roosting crows and their rock-dropper scout.',
  theme:'daylight',
  battleTheme:'crows',
  mapBg:chapter3.battle.mapBg,
  map:[...chapter3.battle.map],
  flightRules:true,
  heroSlots:[[1,4],[1,5],[2,3],[2,5],[3,4],[3,5],[2,4]],
  heroes:chapter3.battle.heroes.map(h=>({...h})),
  enemies:[
   {id:'crow1',name:'Hooded Crow',cls:'FLOCK',x:9,y:2,hp:7,att:6,def:2,agi:8,mov:4,route:[[9,2],[8,2],[10,2]]},
   {id:'crow2',name:'Hooded Crow',cls:'FLOCK',x:10,y:6,hp:7,att:6,def:2,agi:8,mov:4,variant:1,route:[[10,6],[9,6],[11,6]]},
   {id:'crow3',name:'Hooded Crow',cls:'FLOCK',x:11,y:3,hp:7,att:6,def:2,agi:7,mov:4,variant:2,route:[[11,3],[10,3],[11,2]]},
   {...ENEMY_ARCHETYPES.rock_dropper_crow,id:'rock_dropper_crow1',name:'Rock-Dropper Crow',x:13,y:4,route:[[13,4],[12,4],[13,5]]}
  ],
  endWin:{kicker:'FORGE ROOTS CLEARED',title:'Quiet by the anvil',copy:'The hooded crows scattered out past Hoolemere Sound, leaving Bubo’s forge roots peaceful again.'},
  endLose:{kicker:'DRIVEN BACK TO THE STAIRS',title:'Regroup at the roots',copy:'Watch the Rock-Dropper Crow’s range-2 strikes and hold the leafy perches.'}
 },
 encounterOasisRaid:{
  id:'encounterOasisRaid',
  kicker:'ENCOUNTER · KUNEER DUNES',
  title:'Raiders by the Star-Mirror',
  objective:'Drive the Desert Scouts off the high dunes.',
  theme:'desert',
  battleTheme:'desert',
  mapBg:chapter2.battle.mapBg,
  map:[...chapter2.battle.map],
  flightRules:true,
  heroSlots:[[1,4],[1,5],[2,4],[2,5],[3,4],[3,5],[2,3]],
  heroes:[
   ...chapter2.battle.heroes.map(h=>({...h})),
   {id:'twilight',name:'Twilight',cls:'GREAT GREY',lv:2,x:2,y:5,hp:22,mp:6,att:12,def:6,agi:5,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}}
  ],
  enemies:[
   {id:'raider1',name:'Desert Scout',cls:'SCOUT',x:10,y:6,hp:8,att:7,def:3,agi:6,mov:3,variant:1,route:[[10,6],[11,6],[10,7],[9,7]]},
   {id:'raider2',name:'Desert Scout',cls:'SCOUT',x:10,y:3,hp:8,att:7,def:3,agi:5,mov:3,variant:2,route:[[10,3],[9,2],[10,2],[11,3]]},
   {id:'raider3',name:'Desert Scout',cls:'SCOUT',x:12,y:4,hp:8,att:7,def:3,agi:6,mov:3,variant:0,route:[[12,4],[11,4],[12,3]]},
   {id:'raider4',name:'Desert Scout',cls:'SCOUT',x:14,y:2,hp:8,att:7,def:3,agi:6,mov:3,variant:1,route:[[14,2],[14,3],[13,2]]}
  ],
  endWin:{kicker:'HIGH DUNES CLEARED',title:'Safe over the Star-Mirror',copy:'The Desert Scouts broke across the ridges, leaving the oasis approach open.'},
  endLose:{kicker:'PUSHED BACK DOWN THE SLOPE',title:'Regroup on the dunes',copy:'Use the cactus perches and sand drifts to isolate one scout at a time.'}
 }
};

// S11a · Six additional visible encounters built directly from encounters-v6.mjs (text untouched).
// First-pass S11a encounter stats; tune after playtest.
const _encV6ById=Object.fromEntries((ENCOUNTERS_V6||[]).map(e=>[e.id,e]));
const _encText=(id)=>_encV6ById[id]?.text||{kicker:'ENCOUNTER',title:id,endWin:{kicker:'VICTORY',title:'Cleared',copy:''},endLose:{kicker:'DEFEAT',title:'Fall back',copy:''}};
const _defaultBandHeroes7=[
 ...chapter3.battle.heroes.map(h=>({...h,lv:4,hp:(h.hp||14)+4,maxHp:(h.hp||14)+4,mp:(h.mp||6)+2,maxMp:(h.mp||6)+2,att:(h.att||9)+3,def:(h.def||4)+2,agi:(h.agi||8)+2})),
 {id:'eglantine',name:'Eglantine',cls:'HEALER',lv:4,x:2,y:4,hp:18,maxHp:18,mp:16,maxMp:16,att:9,def:6,agi:12,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
];

ENCOUNTER_BATTLES.encounterPuffinEmbers={
 id:'encounterPuffinEmbers',
 ..._encText('enc_puffin_embers'),
 objective:'Rout the Pure One fire-raisers and hooded crows.',
 theme:'daylight',
 battleTheme:'fire',
 mapBg:chapter4.battle.mapBg,
 map:[...chapter4.battle.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,3],[2,5],[3,4],[3,5],[2,4]],
 heroes:_defaultBandHeroes7.map(h=>({...h})),
 enemies:[
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Pure One Soldier',x:11,y:4,route:[[11,4],[10,4],[11,5]]},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier2',name:'Pure One Soldier',x:12,y:5,variant:1,route:[[12,5],[11,5],[12,4]]},
  {...ENEMY_ARCHETYPES.pure_one_tender,id:'pure_one_tender1',name:'Pure One Tender',x:14,y:4,route:[[14,4],[13,4],[14,3]]},
  {id:'crow1',name:'Hooded Crow',cls:'FLOCK',x:9,y:2,hp:7,att:6,def:2,agi:8,mov:4,route:[[9,2],[8,2],[10,2]]},
  {id:'crow2',name:'Hooded Crow',cls:'FLOCK',x:10,y:6,hp:7,att:6,def:2,agi:8,mov:4,variant:1,route:[[10,6],[9,6],[11,6]]}
 ]
};

ENCOUNTER_BATTLES.encounterLowerWorks={
 id:'encounterLowerWorks',
 ..._encText('enc_lower_works'),
 objective:'Clear the culvert sentries and the guardian at the grate.',
 theme:'canyon',
 battleTheme:'canyon',
 mapBg:ARC_BATTLES.act2FleckStores.mapBg,
 map:[...ARC_BATTLES.act2FleckStores.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,3],[2,5],[2,4],[3,4],[3,5]],
 heroes:_defaultBandHeroes7.map(h=>({...h})),
 enemies:[
  {id:'guard1',name:'St. Aegolius Sentry',cls:'SENTRY',x:7,y:2,hp:11,att:8,def:4,agi:8,mov:4,route:[[7,2],[8,2],[7,3]]},
  {id:'guard2',name:'St. Aegolius Sentry',cls:'SENTRY',x:9,y:4,hp:11,att:8,def:4,agi:8,mov:4,variant:1,route:[[9,4],[9,5],[10,4]]},
  {id:'guard3',name:'St. Aegolius Sentry',cls:'SENTRY',x:11,y:6,hp:11,att:8,def:4,agi:8,mov:4,variant:2,route:[[11,6],[10,6],[11,5]]},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Culvert Guardian',cls:'GUARDIAN',ai:'guardian',anchor:[13,5],radius:2,x:13,y:5}
 ]
};

ENCOUNTER_BATTLES.encounterSkuaLead={
 id:'encounterSkuaLead',
 ..._encText('enc_skua_lead'),
 objective:'Scatter the skuas and their rock-dropper scout.',
 theme:'blizzard',
 battleTheme:'blizzard',
 mapBg:chapter5.battle.mapBg,
 map:[...chapter5.battle.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,3],[2,5],[3,4],[3,5],[2,4]],
 heroes:_defaultBandHeroes7.map(h=>({...h})),
 enemies:[
  {id:'skua1',name:'Krag-Claw Skua',cls:'SKUA',trait:'sea',x:8,y:1,hp:12,att:9,def:4,agi:11,mov:5,route:[[8,1],[9,1],[8,2]]},
  {id:'skua2',name:'Krag-Claw Skua',cls:'SKUA',trait:'sea',x:8,y:6,hp:12,att:9,def:4,agi:11,mov:5,variant:1,route:[[8,6],[9,6],[8,7]]},
  {id:'skua3',name:'Krag-Claw Skua',cls:'SKUA',trait:'sea',x:11,y:6,hp:12,att:9,def:4,agi:10,mov:5,variant:2,route:[[11,6],[10,6],[11,5]]},
  {...ENEMY_ARCHETYPES.rock_dropper_crow,id:'rock_dropper_crow1',name:'Rock-Dropper Crow',x:13,y:4,route:[[13,4],[12,4],[13,5]]}
 ]
};

ENCOUNTER_BATTLES.encounterHighLookout={
 id:'encounterHighLookout',
 ..._encText('enc_high_lookout'),
 objective:'Break the Pure One sentry ring across the lookout perches.',
 theme:'canyon',
 battleTheme:'canyon',
 mapBg:ARC_BATTLES.act2MaskedLeader.mapBg,
 map:[...ARC_BATTLES.act2MaskedLeader.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,4],[2,5],[3,4],[3,5],[4,5]],
 heroes:_defaultBandHeroes7.map((h,i)=>{const s=[[1,4],[1,5],[2,4],[2,5],[3,4],[3,5],[4,5]][i];return {...h,x:s[0],y:s[1]};}),
 enemies:[
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Lookout Guardian',cls:'GUARDIAN',ai:'guardian',anchor:[12,2],radius:2,x:12,y:2},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier2',name:'Lookout Guardian',cls:'GUARDIAN',ai:'guardian',anchor:[12,5],radius:2,x:12,y:5,variant:1},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier3',name:'Lookout Guardian',cls:'GUARDIAN',ai:'guardian',anchor:[12,8],radius:2,x:12,y:8,variant:2},
  {id:'pure_captain',name:'Pure One Captain',cls:'COMMANDER',ai:'commander',x:14,y:4,hp:18,att:12,def:6,agi:9,mov:4,boss:true,route:[[14,4],[13,4],[14,5]]}
 ]
};

ENCOUNTER_BATTLES.encounterHoolemerePicket={
 id:'encounterHoolemerePicket',
 ..._encText('enc_hoolemere_picket'),
 objective:'Drive the Pure One picket and tenders back into the mist.',
 theme:'daylight',
 battleTheme:'crows',
 mapBg:chapter3.battle.mapBg,
 map:[...chapter3.battle.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,3],[2,5],[3,4],[3,5],[2,4]],
 heroes:_defaultBandHeroes7.map(h=>({...h})),
 enemies:[
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Pure One Soldier',x:10,y:3,route:[[10,3],[9,3],[10,4]]},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier2',name:'Pure One Soldier',x:10,y:6,variant:1,route:[[10,6],[9,6],[10,5]]},
  {...ENEMY_ARCHETYPES.pure_one_tender,id:'pure_one_tender1',name:'Pure One Tender',x:12,y:3,route:[[12,3],[11,3],[12,2]]},
  {...ENEMY_ARCHETYPES.pure_one_tender,id:'pure_one_tender2',name:'Pure One Tender',x:12,y:6,variant:1,route:[[12,6],[11,6],[12,7]]},
  {...ENEMY_ARCHETYPES.rock_dropper_crow,id:'rock_dropper_crow1',name:'Rock-Dropper Crow',x:14,y:4,route:[[14,4],[13,4],[14,5]]}
 ]
};

ENCOUNTER_BATTLES.encounterPelletUprising={
 id:'encounterPelletUprising',
 ..._encText('enc_pellet_uprising'),
 objective:'Rout the Pit Overseer and sentries to open the Pellet Pits.',
 theme:'canyon',
 battleTheme:'canyon',
 mapBg:ARC_BATTLES.aggiePitsSkirmish.mapBg,
 map:[...ARC_BATTLES.aggiePitsSkirmish.map],
 flightRules:true,
 heroSlots:[[1,4],[1,5],[2,4],[2,5],[2,3],[1,3],[3,4]],
 heroes:_defaultBandHeroes7.map((h,i)=>{const s=[[1,4],[1,5],[2,4],[2,5],[2,3],[1,3],[3,4]][i];return {...h,x:s[0],y:s[1]};}),
 guestAllies:[
  {id:'sorter',name:'Sorter',cls:'ALLY',lv:2,x:3,y:3,hp:9,maxHp:9,mp:0,maxMp:0,att:5,def:2,agi:6,mov:4,items:[],spells:[],rescueGuest:true},
  {id:'beanpole',name:'Beanpole',cls:'ALLY',lv:2,x:3,y:5,hp:9,maxHp:9,mp:0,maxMp:0,att:5,def:2,agi:6,mov:4,items:[],spells:[],rescueGuest:true}
 ],
 enemies:[
  {id:'guard1',name:'St. Aegolius Sentry',cls:'SENTRY',x:9,y:2,hp:10,att:6,def:3,agi:6,mov:4,route:[[9,2],[8,2],[10,2]]},
  {id:'guard2',name:'St. Aegolius Sentry',cls:'SENTRY',x:9,y:6,hp:10,att:6,def:3,agi:5,mov:4,variant:1,route:[[9,6],[9,5],[8,6]]},
  {id:'guard3',name:'St. Aegolius Sentry',cls:'SENTRY',x:10,y:3,hp:10,att:6,def:3,agi:6,mov:4,variant:2,route:[[10,3],[9,3],[10,2]]},
  {id:'guard4',name:'St. Aegolius Sentry',cls:'SENTRY',x:10,y:5,hp:10,att:6,def:3,agi:6,mov:4,variant:1,route:[[10,5],[9,5],[10,6]]},
  {id:'overseer',name:'Pit Overseer',cls:'OVERSEER',x:11,y:4,hp:16,att:8,def:4,agi:6,mov:4,boss:true,route:[[11,4],[10,4],[11,5]]}
 ]
};

// S11b · Parliament Trials replayable challenge battles (trial_rescue is hidden until S8 adds questEmberRescue).
const TRIAL_HERO_DEFAULTS={
 soren:{id:'soren',name:'Soren',cls:'COLLIER',lv:5,hp:24,mp:9,att:15,def:8,agi:10,mov:5,canRelight:true,items:['herb'],spells:['gust','branch_brace'],growth:{hp:2,mp:1,att:2,def:1,agi:1}},
 gylfie:{id:'gylfie',name:'Gylfie',cls:'NAVIGATOR',lv:5,hp:16,mp:16,att:10,def:7,agi:16,mov:6,items:['herb'],spells:['echo','starlight_guide'],growth:{hp:1,mp:2,att:1,def:1,agi:2}},
 digger:{id:'digger',name:'Digger',cls:'TRACKER',lv:5,hp:22,mp:9,att:11,def:7,agi:15,mov:6,items:['herb'],spells:['sand'],growth:{hp:2,mp:1,att:1,def:1,agi:2}},
 twilight:{id:'twilight',name:'Twilight',cls:'BRAWLER',lv:5,hp:31,mp:9,att:17,def:9,agi:8,mov:5,items:['herb'],spells:['boast'],growth:{hp:3,mp:1,att:2,def:1,agi:1}},
 otulissa:{id:'otulissa',name:'Otulissa',cls:'SCHOLAR',lv:5,hp:20,mp:15,att:12,def:7,agi:14,mov:5,items:['herb'],spells:['lore','fleck_read'],growth:{hp:2,mp:2,att:1,def:1,agi:2}},
 primrose:{id:'primrose',name:'Primrose',cls:'SCOUT',lv:5,hp:17,mp:9,att:15,def:6,agi:18,mov:6,canCarry:true,items:['herb'],spells:['dart'],growth:{hp:1,mp:1,att:2,def:1,agi:2}},
 eglantine:{id:'eglantine',name:'Eglantine',cls:'HEALER',lv:5,hp:20,mp:16,att:9,def:6,agi:13,mov:5,items:['herb'],spells:['mend','mend_wing','cheer'],growth:{hp:2,mp:2,att:1,def:1,agi:1}}
};
const trialHeroes=(ids,slots)=>ids.map((id,i)=>({...TRIAL_HERO_DEFAULTS[id],x:slots[i][0],y:slots[i][1]}));

export const TRIAL_BATTLES={
 trial_one_brazier:{
  id:'trial_one_brazier',isTrial:true,trialId:'trial_one_brazier',
  kicker:'PARLIAMENT TRIAL · I',title:'Three Owls, One Brazier',
  objective:'Put out the one lit brazier.',
  theme:'canyon',battleTheme:'canyon',
  mapBg:ARC_BATTLES.act2FleckStores.mapBg,
  map:[...ARC_BATTLES.act2FleckStores.map],
  flightRules:true,fleckObjective:true,maxRounds:6,goldRounds:4,
  fleckSources:[{id:'brazier_center',name:'Centre Fleck Brazier',x:8,y:5,radius:2,active:true}],
  endWin:{kicker:'TRIAL CLEARED',title:'Three Owls, One Brazier',copy:'The brazier died before the sentries could close the ring.'},
  endLose:{kicker:'TRIAL UNSOLVED',title:'The brazier still burns',copy:'Otulissa’s Read Flecks reaches across three tiles; use Gylfie and Digger to draw or stun the sentries.'},
  heroes:trialHeroes(['otulissa','gylfie','digger'],[[2,4],[2,5],[3,4]]),
  enemies:[
   {id:'guard1',name:'St. Aegolius Sentry',cls:'SENTRY',x:7,y:3,hp:11,att:8,def:4,agi:8,mov:4,route:[[7,3],[7,2],[8,3]]},
   {id:'guard2',name:'St. Aegolius Sentry',cls:'SENTRY',x:10,y:4,hp:11,att:8,def:4,agi:8,mov:4,variant:1,route:[[10,4],[10,5],[11,4]]},
   {id:'guard3',name:'St. Aegolius Sentry',cls:'SENTRY',x:10,y:6,hp:11,att:8,def:4,agi:8,mov:4,variant:2,route:[[10,6],[9,6],[11,6]]},
   {id:'pure_one_soldier1',name:'Pure One Guardian',cls:'GUARDIAN',ai:'guardian',anchor:[9,5],radius:2,x:9,y:5,hp:16,att:10,def:5,agi:8,mov:4}
  ]
 },
 trial_thermal:{
  id:'trial_thermal',isTrial:true,trialId:'trial_thermal',
  kicker:'PARLIAMENT TRIAL · II',title:'Ride the Thermal',
  objective:'Rout 4 Hooded Crows.',
  theme:'tree',battleTheme:'canyon',
  mapBg:SIEGE_BATTLES.siegeFlightDeck.mapBg,
  map:[...SIEGE_BATTLES.siegeFlightDeck.map],
  flightRules:true,maxRounds:8,goldRounds:5,
  endWin:{kicker:'TRIAL CLEARED',title:'Ride the Thermal',copy:'Soren and Gylfie rode the deck updrafts and cleared every crow.'},
  endLose:{kicker:'TRIAL UNSOLVED',title:'Outflown on the deck',copy:'Use the U thermal vents for extra movement and stoop from perches.'},
  heroes:trialHeroes(['soren','gylfie'],[[3,4],[3,5]]),
  enemies:[
   {id:'crow1',name:'Hooded Crow',cls:'FLOCK',x:10,y:2,hp:10,att:8,def:3,agi:9,mov:5,hunting:true},
   {id:'crow2',name:'Hooded Crow',cls:'FLOCK',x:12,y:4,hp:10,att:8,def:3,agi:9,mov:5,variant:1,hunting:true},
   {id:'crow3',name:'Hooded Crow',cls:'FLOCK',x:12,y:5,hp:10,att:8,def:3,agi:9,mov:5,variant:2,hunting:true},
   {id:'crow4',name:'Hooded Crow',cls:'FLOCK',x:10,y:7,hp:10,att:8,def:3,agi:9,mov:5,variant:1,hunting:true}
  ]
 },
 trial_hold_the_line:{
  id:'trial_hold_the_line',isTrial:true,trialId:'trial_hold_the_line',
  kicker:'PARLIAMENT TRIAL · III',title:'Hold the Line',
  objective:'Survive 6 rounds.',
  theme:'tree',battleTheme:'canyon',
  mapBg:chapter3.battle.mapBg,
  map:[...chapter3.battle.map],
  flightRules:true,holdRounds:6,maxRounds:6,goldRounds:6,
  endWin:{kicker:'TRIAL CLEARED',title:'The Line Held',copy:'Six rounds against a Pure One company, and the canopy line never broke.'},
  endLose:{kicker:'TRIAL UNSOLVED',title:'The line broke',copy:'Anchor Twilight and Digger on T perches for cover and let Primrose harry flanks.'},
  heroes:trialHeroes(['twilight','digger','primrose'],[[3,3],[4,5],[3,5]]),
  enemies:[
   {id:'pure_one_soldier1',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:10,y:2,hp:16,att:10,def:5,agi:8,mov:4,hunting:true},
   {id:'pure_one_soldier2',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:4,hp:16,att:10,def:5,agi:8,mov:4,variant:1,hunting:true},
   {id:'pure_one_soldier3',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:11,y:5,hp:16,att:10,def:5,agi:8,mov:4,variant:2,hunting:true},
   {id:'pure_one_soldier4',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:10,y:6,hp:16,att:10,def:5,agi:8,mov:4,variant:1,hunting:true},
   {id:'pure_one_soldier5',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:12,y:3,hp:16,att:10,def:5,agi:8,mov:4,variant:2,hunting:true},
   {id:'pure_captain',name:'Pure One Captain',cls:'CAPTAIN',ai:'commander',x:13,y:5,hp:22,att:12,def:6,agi:8,mov:4,hunting:true}
  ]
 },
 trial_healer_first:{
  id:'trial_healer_first',isTrial:true,trialId:'trial_healer_first',
  kicker:'PARLIAMENT TRIAL · IV',title:'The Tender Problem',
  objective:'Rout every enemy.',
  theme:'tree',battleTheme:'canyon',
  mapBg:chapter4.battle.mapBg,
  map:[...chapter4.battle.map],
  flightRules:true,maxRounds:8,goldRounds:5,
  endWin:{kicker:'TRIAL CLEARED',title:'Tenders Broken First',copy:'Without their moss-carriers, the Pure One line collapsed.'},
  endLose:{kicker:'TRIAL UNSOLVED',title:'Outlasted by the Tenders',copy:'Focus down the two Tenders first before they keep healing the soldiers.'},
  heroes:trialHeroes(['soren','otulissa','eglantine'],[[2,4],[2,5],[3,4]]),
  enemies:[
   {id:'pure_one_soldier1',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:10,y:3,hp:16,att:11,def:5,agi:8,mov:4,hunting:true},
   {id:'pure_one_soldier2',name:'Pure One Soldier',cls:'SOLDIER',ai:'skirmisher',x:10,y:5,hp:16,att:11,def:5,agi:8,mov:4,variant:1,hunting:true},
   {id:'pure_one_tender1',name:'Pure One Tender',cls:'TENDER',ai:'healer',x:12,y:2,hp:14,mp:10,maxMp:10,heal:6,healCost:2,att:7,def:4,agi:9,mov:4,hunting:true},
   {id:'pure_one_tender2',name:'Pure One Tender',cls:'TENDER',ai:'healer',x:12,y:6,hp:14,mp:10,maxMp:10,heal:6,healCost:2,att:7,def:4,agi:9,mov:4,variant:1,hunting:true}
  ]
 },
 trial_masked:{
  id:'trial_masked',isTrial:true,trialId:'trial_masked',requires:'siegeComplete',
  kicker:'PARLIAMENT TRIAL · VI',title:'The Owl Behind the Mask (Again)',
  objective:'Defeat Echo of the Mask.',
  theme:'tree',battleTheme:'canyon',
  mapBg:SIEGE_BATTLES.siegeCouncilHollow.mapBg,
  map:[...SIEGE_BATTLES.siegeCouncilHollow.map],
  flightRules:true,bossWin:true,calmRound1:true,maxRounds:8,goldRounds:5,
  endWin:{kicker:'TRIAL CLEARED',title:'The Echo Shattered',copy:'The Band broke the masked echo faster than the night of the Siege.'},
  endLose:{kicker:'TRIAL UNSOLVED',title:'The echo endures',copy:'Break Iron Mask with a light strike first, then drop DEF with Great Grey Breaker or finish with the Band of Four.'},
  heroes:trialHeroes(['soren','gylfie','twilight','digger'],[[8,9],[7,9],[6,9],[9,9]]),
  enemies:[
   {id:'metal_beak',name:'Echo of the Mask',cls:'HIGH TYTO',ai:'commander',boss:true,ironMask:true,ledgePhase:true,x:8,y:3,hp:48,maxHp:48,att:15,def:9,agi:10,mov:4,hunting:true},
   {id:'pure_one_soldier1',name:'Pure One Guard',cls:'GUARDIAN',ai:'guardian',anchor:[7,4],radius:2,x:7,y:4,hp:18,att:12,def:6,agi:8,mov:4},
   {id:'pure_one_soldier2',name:'Pure One Guard',cls:'GUARDIAN',ai:'guardian',anchor:[9,4],radius:2,x:9,y:4,hp:18,att:12,def:6,agi:8,mov:4,variant:1}
  ]
 }
};

// S8 · Personal Quest Explore Zones & Battles
export const saguaroHollow={
 id:'saguaroHollow',
 theme:'desert',
 exploreLocation:'THE SAGUARO HOLLOW',
 exploreBg:'map-23-saguaro-hollow.webp',
 exploration:[
 '###############',
 '#D.T..DDD..T.D#',
 '#DDDDDDDDDDDDD#',
 '#D...DD...##.D#',
 'WDDDDDDDD.##.D#',
 '#D...DD......D#',
 '#DDDDDDDDDDDDD#',
 '#D.T..DDD..T.D#',
 '###############'
 ],
 start:[1,4],
 exits:{
  '0,4':{target:'kuneerDunes',spawn:[12,3],dir:-1,label:'Fly West back to Kuneer High Dunes'}
 },
 exploreNpcs:[],
 exploreProps:[
  {id:'saguaro-hollow-nest',kind:'lore',x:9,y:4,label:'Gylfie’s Old Saguaro Hollow',lines:QUESTS.gylfie.hollow}
 ]
};

export const familyNestNight={
 id:'familyNestNight',
 theme:'forest',
 solo:true,
 nightFilter:true,
 exploreLocation:'THE EMPTY HOLLOW · NIGHT',
 exploreBg:familyNest.exploreBg,
 exploration:[...familyNest.exploration],
 tileAnchors:{...familyNest.tileAnchors},
 hopEdges:{...familyNest.hopEdges},
 start:[7,3],
 exits:{
  '8,3':{target:'prologue',spawn:[12,4],dir:-1,label:'Step out into Tyto Forest'},
  '9,3':{target:'prologue',spawn:[12,4],dir:-1,label:'Step out into Tyto Forest',silentCue:true}
 },
 exploreNpcs:[],
 exploreProps:[
  {id:'noctus-old-perch',kind:'lore',x:3,y:2,label:'Noctus’s Old Perch',lines:QUESTS.soren.hollow}
 ]
};

const _qText=id=>QUESTS?.[id]?.battleText||{kicker:'PERSONAL QUEST',title:QUESTS?.[id]?.title||id,objective:'',endWin:{kicker:'QUEST COMPLETE',title:'Victory',copy:''},endLose:{kicker:'TRY AGAIN',title:'Fall back',copy:''}};

export const QUEST_BATTLES={
 questSaguaroRaid:{
  id:'questSaguaroRaid',
  questId:'gylfie',
  returnZoneKey:'saguaroHollow',
  ..._qText('gylfie'),
  theme:'desert',
  battleTheme:'desert',
  mapBg:'map-24-saguaro-raid-battle.webp',
  flightRules:true,
  missionCritical:['gylfie'],
  protectTiles:[[12,4],[12,5],[13,4],[13,5]],
  protectLimit:3,
  maxRounds:18,
  map:[
   '#################',
   '#..C...DDD...C..#',
   '#..DD.......DD..#',
   '#...C..DDD..C...#',
   '#...........##..#',
   '#...........##..#',
   '#...C..DDD..C...#',
   '#..DD.......DD..#',
   '#..C...DDD...C..#',
   '#################'
  ],
  heroes:trialHeroes(['gylfie','soren','digger','twilight'],[[10,4],[10,5],[9,3],[9,6]]),
  enemies:[
   {id:'raider1',name:'Desert Scout',cls:'SCOUT',ai:'skirmisher',x:3,y:2,hp:13,att:10,def:4,agi:10,mov:5,hunting:true},
   {id:'raider2',name:'Desert Scout',cls:'SCOUT',ai:'skirmisher',x:3,y:4,hp:13,att:10,def:4,agi:10,mov:5,variant:1,hunting:true},
   {id:'raider3',name:'Desert Scout',cls:'SCOUT',ai:'skirmisher',x:3,y:6,hp:13,att:10,def:4,agi:10,mov:5,variant:2,hunting:true},
   {id:'raider4',name:'Desert Scout',cls:'SCOUT',ai:'skirmisher',x:4,y:7,hp:13,att:10,def:4,agi:10,mov:5,variant:1,hunting:true},
   {...ENEMY_ARCHETYPES.rock_dropper_crow,id:'rock_dropper_crow1',name:'Rock-Dropper Crow',x:5,y:1,hunting:true},
   {...ENEMY_ARCHETYPES.rock_dropper_crow,id:'rock_dropper_crow2',name:'Rock-Dropper Crow',x:5,y:8,variant:1,hunting:true}
  ]
 },
 questStrixLesson:{
  id:'questStrixLesson',
  questId:'otulissa',
  returnZoneKey:'chapter3',
  ..._qText('otulissa'),
  theme:'tree',
  battleTheme:'canyon',
  mapBg:ARC_BATTLES.act2FleckStores.mapBg,
  map:[...ARC_BATTLES.act2FleckStores.map],
  fleckSources:ARC_BATTLES.act2FleckStores.fleckSources.map(s=>({...s})),
  nonLethal:true,
  fleckObjective:true,
  flightRules:true,
  leaderId:'otulissa',
  missionCritical:['otulissa'],
  maxRounds:10,
  heroes:trialHeroes(['otulissa','gylfie','soren'],[[2,4],[1,5],[2,5]]),
  enemies:[
   {id:'guard1',name:'Tree Guard',cls:'TREE GUARD',x:6,y:1,hp:13,att:9,def:5,agi:8,mov:4,route:[[6,1],[7,1],[7,2]]},
   {id:'guard2',name:'Tree Guard',cls:'TREE GUARD',x:7,y:3,hp:13,att:9,def:5,agi:8,mov:4,variant:1,route:[[7,3],[8,3],[7,4]]},
   {id:'guard3',name:'Tree Guard',cls:'TREE GUARD',x:9,y:4,hp:13,att:9,def:5,agi:9,mov:4,variant:2,route:[[9,4],[10,4],[9,5]]},
   {id:'guard4',name:'Tree Guard',cls:'TREE GUARD',x:10,y:6,hp:13,att:9,def:5,agi:8,mov:4,variant:1,route:[[10,6],[11,6],[10,7]]},
   {id:'guard5',name:'Tree Guard',cls:'TREE GUARD',x:11,y:6,hp:13,att:9,def:5,agi:9,mov:4,route:[[11,6],[11,5],[12,5]]},
   {id:'guard6',name:'Tree Guard',cls:'TREE GUARD',x:13,y:7,hp:13,att:9,def:5,agi:8,mov:4,variant:2,route:[[13,7],[14,7],[13,8]]}
  ]
 },
 questEmberRescue:{
  id:'questEmberRescue',
  questId:'primrose',
  returnZoneKey:'chapter3',
  ..._qText('primrose'),
  theme:'tree',
  battleTheme:'canyon',
  mapBg:chapter4.battle.mapBg,
  map:[
   '#################',
   '#..T..MMMMM..T..#',
   '#.##..MM.MM..##.#',
   '#E..T...M...T...#',
   '#E.....#.#......#',
   '#E..T.......T...#',
   '#.##..MMMMM..##.#',
   '#..T..MM.MM..T..#',
   '#..~~~~...~~~~..#',
   'GGGGG~~~~~~~GGGGG'
  ],
  rescueObjective:true,
  rescueOwletsOnly:true,
  flightRules:true,
  missionCritical:['primrose'],
  maxRounds:12,
  fireSchedule:[
   {round:2,tiles:[[15,2],[15,3],[15,4],[15,5],[15,6]]},
   {round:3,tiles:[[14,2],[14,3],[14,5],[14,6]]},
   {round:4,tiles:[[13,2],[13,3],[13,4],[13,5],[13,6]]},
   {round:5,tiles:[[11,2],[11,3],[11,4],[11,5],[11,6]]},
   {round:6,tiles:[[14,4],[9,5],[5,3]]},
   {round:7,tiles:[[8,3],[8,4],[8,5]]}
  ],
  heroes:[
   ...trialHeroes(['primrose','eglantine','soren','twilight'],[[3,4],[2,5],[3,5],[2,3]]),
   {id:'captive1',name:'Far-Nest Owlet',cls:'OWLET',lv:1,x:14,y:4,hp:10,maxHp:10,mp:0,att:2,def:2,agi:7,mov:4,captive:true,rescueOwlet:true,rescueGuest:true,items:[],spells:[]},
   {id:'captive2',name:'Mid-Bough Owlet',cls:'OWLET',lv:1,x:9,y:5,hp:10,maxHp:10,mp:0,att:2,def:2,agi:7,mov:4,captive:true,rescueOwlet:true,rescueGuest:true,items:[],spells:[]},
   {id:'captive3',name:'Near-Spruce Owlet',cls:'OWLET',lv:1,x:5,y:3,hp:10,maxHp:10,mp:0,att:2,def:2,agi:7,mov:4,captive:true,rescueOwlet:true,rescueGuest:true,items:[],spells:[]}
  ],
  enemies:[
   {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Pure One Fire-Raiser',x:12,y:3,hunting:true},
   {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier2',name:'Pure One Fire-Raiser',x:12,y:5,variant:1,hunting:true}
  ]
 },
 questEglantineNightmare:{
  id:'questEglantineNightmare',
  questId:'eglantine',
  returnZoneKey:'chapter3',
  ..._qText('eglantine'),
  theme:'forest',
  battleTheme:'capture_night',
  mapBg:prologue.exploreBg,
  nightFilter:true,
  nonLethal:true,
  holdRounds:6,
  maxRounds:6,
  flightRules:true,
  leaderId:'eglantine',
  missionCritical:['eglantine'],
  map:[
   '###############',
   '#....##.##....#',
   '#.T....M##..T.#',
   '#..##...##....#',
   '#......M......#',
   '#..T.......T..#',
   '#....##.##....#',
   '#..~.##.##.~..#',
   'GGGG~~~~~~~GGGG'
  ],
  heroes:trialHeroes(['eglantine','soren'],[[6,4],[7,4]]),
  enemies:[
   {id:'guard1',name:'Shadow',cls:'SHADOW',x:2,y:2,hp:11,att:8,def:3,agi:8,mov:4,hunting:true},
   {id:'guard2',name:'Shadow',cls:'SHADOW',x:12,y:2,hp:11,att:8,def:3,agi:8,mov:4,variant:1,hunting:true},
   {id:'guard3',name:'Shadow',cls:'SHADOW',x:2,y:5,hp:11,att:8,def:3,agi:8,mov:4,variant:2,hunting:true},
   {id:'guard4',name:'Shadow',cls:'SHADOW',x:12,y:5,hp:11,att:8,def:3,agi:8,mov:4,variant:1,hunting:true},
   {id:'guard5',name:'Shadow',cls:'SHADOW',x:7,y:6,hp:12,att:9,def:3,agi:9,mov:4,variant:2,hunting:true}
  ]
 }
};

// S8 unlocks Parliament Trial V (trial_rescue) now that Primrose's Ember Rescue board exists!
TRIAL_BATTLES.trial_rescue={
 id:'trial_rescue',isTrial:true,trialId:'trial_rescue',
 kicker:'PARLIAMENT TRIAL · V',title:'Nobody Left on the Ground',
 objective:'Bring 2 owlets to the exit.',
 theme:'tree',battleTheme:'canyon',
 mapBg:QUEST_BATTLES.questEmberRescue.mapBg,
 map:[...QUEST_BATTLES.questEmberRescue.map],
 rescueObjective:true,rescueOwletsOnly:true,flightRules:true,
 maxRounds:8,goldRounds:6,
 fireSchedule:QUEST_BATTLES.questEmberRescue.fireSchedule.map(f=>({round:f.round,tiles:f.tiles.map(p=>[p[0],p[1]])})),
 endWin:{kicker:'TRIAL CLEARED',title:'Nobody Left on the Ground',copy:'Both owlets reached the western pines before the fire closed in.'},
 endLose:{kicker:'TRIAL UNSOLVED',title:'Outrun by the blaze',copy:'Primrose can Carry an owlet straight toward the western E exits.'},
 heroes:[
  ...trialHeroes(['primrose','eglantine','gylfie'],[[3,4],[2,5],[3,5]]),
  {id:'captive1',name:'Spruce Owlet',cls:'OWLET',lv:1,x:9,y:5,hp:10,maxHp:10,mp:0,att:2,def:2,agi:7,mov:4,captive:true,rescueOwlet:true,rescueGuest:true,items:[],spells:[]},
  {id:'captive2',name:'Pine Owlet',cls:'OWLET',lv:1,x:5,y:3,hp:10,maxHp:10,mp:0,att:2,def:2,agi:7,mov:4,captive:true,rescueOwlet:true,rescueGuest:true,items:[],spells:[]}
 ],
 enemies:[
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier1',name:'Pure One Fire-Raiser',x:12,y:3,hunting:true},
  {...ENEMY_ARCHETYPES.pure_one_soldier,id:'pure_one_soldier2',name:'Pure One Fire-Raiser',x:12,y:5,variant:1,hunting:true}
 ]
};

export const WORLD_ZONES = {
 familyNest,
 familyNestNight,
 tytoBough,
 prologue,
 tytoWest,
 tytoHigh,
 tytoPebble,
 tytoFloor,
 chapter,
 stAggieWatch,
 stAggiePits,
 stAggieApproach,
 stAggieHighLookout,
 stAggieLowWorks,
 campBetweenChapters,
 chapter2,
 kuneerDunes,
 saguaroHollow,
 chapter3,
 treeRoots,
 treeCanopy,
 chapter4,
 chapter5
};

// S11a · Attach the six ENCOUNTERS_V6 patrols onto their matching explore zones with non-blocking open routes.
const S11_ENCOUNTER_ZONES={
 enc_puffin_embers:{zoneKey:'chapter4',route:[[3,4],[11,4]]},
 enc_lower_works:{zoneKey:'stAggieLowWorks',route:[[3,3],[11,3]]},
 enc_skua_lead:{zoneKey:'chapter5',route:[[3,4],[11,4]]},
 enc_high_lookout:{zoneKey:'stAggieHighLookout',route:[[2,4],[9,4]]},
 enc_hoolemere_picket:{zoneKey:'treeCanopy',route:[[3,5],[11,5]]},
 enc_pellet_uprising:{zoneKey:'stAggiePits',route:[[3,3],[9,3]]}
};
for(const encSpec of (ENCOUNTERS_V6||[])){
 const m=S11_ENCOUNTER_ZONES[encSpec.id];
 const z=m?WORLD_ZONES[m.zoneKey]:null;
 if(!z)continue;
 z.encounters=Array.isArray(z.encounters)?z.encounters:[];
 if(!z.encounters.some(e=>e.id===encSpec.id)){
  z.encounters.push({...encSpec,route:m.route});
 }
}

for(const [zk,z] of Object.entries(WORLD_ZONES)){
 z.fgObjects=fgObjects[zk]||[];
}

export const chapters=[chapter,chapter2,chapter3,chapter4,chapter5];

