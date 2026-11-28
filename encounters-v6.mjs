/**
 * Extra battles v6 (Sprint S11). Six more visible encounters (S6 built the first two) and six Parliament Trials.
 * Text by Opus 5.5. No DOM. Design doc §4.4–§4.5. Stats are first-pass.
 * Encounters use the S6 shape: {id, zone, battleId, sprite, sight, once, availableWhen, ping, spottedBark, winLines}.
 * `route` is left to Neon: a short back-and-forth patrol on open tiles of that zone that never blocks an exit,
 * a story NPC, or a prop. `board` names the existing battle whose board and tile layout to reuse.
 * Every encounter battle uses flightRules:true, the carried party, and the save's defeatMode.
 */

export const ENCOUNTERS_V6 = [
 {id:'enc_puffin_embers',title:'Ember Scouts on the Puffins’ Coast',zone:'the Puffins’ Coast zone (Chapter 4)',
  battleId:'encounterPuffinEmbers',board:'chapter 4 battle (map-18 First Fire)',sprite:'pure-one',sight:3,once:true,
  availableWhen:'ch4Cleared',
  enemies:'2 pure_one_soldier, 1 pure_one_tender, 2 Hooded Crows (Chapter 3 spec)',
  ping:{speaker:'primrose',line:'Smoke-smell on those two. Pure One fire-raisers, coming back to see what’s left. They haven’t seen us.'},
  spottedBark:{speaker:'pure_captain',speakerLabel:'PURE ONE',line:'Owls on the cliff! Take them before they warn the Tree!'},
  winLines:[{speaker:'primrose',line:'That’s the last of the fire-raisers on this coast. The puffins can have their ledges back.'},
            {speaker:'eglantine',line:'They were carrying coals in their talons. To start another one.'}],
  text:{kicker:'ENCOUNTER · PUFFINS’ COAST',title:'Ember Scouts',endWin:{kicker:'COAST CLEARED',title:'No more fires tonight',copy:'The fire-raisers will not be back to this shore.'},
   endLose:{kicker:'DRIVEN OFF THE COAST',title:'Fall back to the cove',copy:'Reach the Tender first; it keeps the soldiers standing.'}}},

 {id:'enc_lower_works',title:'The Lower Works Culvert',zone:'the Act II lower canyon works zone',
  battleId:'encounterLowerWorks',board:'act2FleckStores',sprite:'guard',sight:3,once:true,
  availableWhen:'act2EzylrybRescued',
  enemies:'3 St. Aegolius sentries (existing guard spec), 1 pure_one_soldier with ai:"guardian" anchored on the culvert grate, radius 2',
  ping:{speaker:'digger',line:'Sentries back in the culvert. They’re guarding the grate again—they must have new ore coming through.'},
  spottedBark:{speaker:'guard',line:'Halt! Intruders in the works!'},
  winLines:[{speaker:'digger',line:'I’ll jam the grate properly this time. No more ore through here.'}],
  text:{kicker:'ENCOUNTER · LOWER WORKS',title:'Culvert Defence',endWin:{kicker:'THE GRATE IS JAMMED',title:'No more ore',copy:'Digger wedged the culvert shut for good.'},
   endLose:{kicker:'PUSHED OUT OF THE WORKS',title:'Back to the canyon',copy:'The soldier at the grate never leaves it. Fight the sentries away from it first.'}}},

 {id:'enc_skua_lead',title:'Skuas Over the Leads',zone:'the Chapter 5 ice-shelf zone',
  battleId:'encounterSkuaLead',board:'chapter 5 battle (Bitter Sea)',sprite:'crow',sight:4,once:true,
  availableWhen:'ch5Cleared',
  enemies:'3 skuas (Chapter 5 spec, trait:"sea"), 1 rock_dropper_crow',
  ping:{speaker:'gylfie',line:'Skuas over the open water. They’ll stay over the leads where we can’t land. Make them come to the ice.'},
  spottedBark:{speaker:'skua',speakerLabel:'SKUA',line:'Kraaak! Owls on the shelf!'},
  winLines:[{speaker:'gylfie',line:'Ha. Skuas don’t like ice nearly as much as they think they do.'}],
  text:{kicker:'ENCOUNTER · BITTER SEA',title:'The Skua Lead',endWin:{kicker:'THE LEAD IS CLEAR',title:'The ice belongs to the owls',copy:'The skuas scattered over the open water and did not come back.'},
   endLose:{kicker:'CHASED OFF THE ICE',title:'Back to the shelf',copy:'Skuas can rest on water and you can’t. Stand on the ice edges and let them come to you.'}}},

 {id:'enc_high_lookout',title:'The High Lookout Ring',zone:'the Act II high lookout zone',
  battleId:'encounterHighLookout',board:'act2MaskedLeader',sprite:'pure-one',sight:3,once:true,
  availableWhen:'act2EzylrybRescued',
  enemies:'4 pure_one_soldier: 3 with ai:"guardian" each anchored on a different lookout perch, radius 2; 1 pure_captain (ai:"commander")',
  ping:{speaker:'otulissa',line:'A sentry ring. Each one holds a perch and will not leave it. Take them one at a time and the ring falls apart.'},
  spottedBark:{speaker:'pure_captain',speakerLabel:'PURE ONE',line:'Hold your perches! Let them come up to us!'},
  winLines:[{speaker:'otulissa',line:'Textbook. Divide the ring, and every perch is alone.'}],
  text:{kicker:'ENCOUNTER · HIGH LOOKOUT',title:'The Sentry Ring',endWin:{kicker:'THE RING IS BROKEN',title:'Every perch alone',copy:'The lookout is clear.'},
   endLose:{kicker:'HELD AT THE RING',title:'Fall back below the ridge',copy:'Guardians never leave their perch. Fight each one alone, outside the others’ reach.'}}},

 {id:'enc_hoolemere_picket',title:'Picket on the Hoolemere Shingle',zone:'the Great Tree flight deck / Hoolemere lookout zone',
  battleId:'encounterHoolemerePicket',board:'chapter 3 battle (crows board)',sprite:'pure-one',sight:3,once:true,
  availableWhen:'act2PostRescueSeen && !ch6Started',
  enemies:'2 pure_one_soldier, 2 pure_one_tender, 1 rock_dropper_crow',
  ping:{speaker:'ezylryb',line:'Pure One scouts testing our shore. Two of them carry moss, not claws—tenders. Take those first or you’ll be fighting the same soldiers all night.'},
  spottedBark:{speaker:'pure_captain',speakerLabel:'PURE ONE',line:'Guardians! Fall back to the tenders!'},
  winLines:[{speaker:'ezylryb',line:'Hrrmph. Good. Remember how that felt. You’ll want it when the real thing comes.'}],
  text:{kicker:'ENCOUNTER · HOOLEMERE SHORE',title:'Picket Rehearsal',endWin:{kicker:'THE SHORE HOLDS',title:'A rehearsal for the Siege',copy:'The scouts fled back into the mist.'},
   endLose:{kicker:'THE SCOUTS HOLD THE SHORE',title:'Back up the Tree',copy:'Tenders heal 6 a turn. Reach them first.'}}},

 {id:'enc_pellet_uprising',title:'The Pellet Pits Uprising',zone:'the St. Aegolius Pellet Pits zone (when revisited after the Act II rescue)',
  battleId:'encounterPelletUprising',board:'the Act I Pellet Pits battle (Overseer Finny & the Sorter Revolt)',sprite:'guard',sight:3,once:true,
  availableWhen:'act2EzylrybRescued',
  enemies:'4 St. Aegolius sentries, 1 overseer (Finny spec, renamed "Pit Overseer")',
  allies:'Sorter and Beanpole join as guest allies (use their battle art if present, otherwise owlet art; they leave after the battle)',
  ping:{speaker:'gylfie',line:'Soren—it’s Sorter and Beanpole. They’re still down there. And the overseers are still counting.'},
  spottedBark:{speaker:'guard',line:'The escaped ones! Seal the pits!'},
  winLines:[{speaker:'sorter',line:'You came back. Nobody ever comes back.'},
            {speaker:'beanpole',line:'Is there room at that Tree of yours? For a tall one?'},
            {speaker:'soren',mood:'determined',line:'There’s room for everyone. Follow the Band.'}],
  text:{kicker:'ENCOUNTER · ST. AEGOLIUS',title:'The Pellet Pits Uprising',endWin:{kicker:'THE PITS ARE OPEN',title:'Every owlet flies free',copy:'Sorter and Beanpole led the last owlets out of the Pellet Pits and up into the open sky.'},
   endLose:{kicker:'THE PITS STAY SEALED',title:'Try again',copy:'Sorter and Beanpole are fragile. Keep them behind the Band.'}},
  setsFlag:'pelletPitsFreed'}
];

/** Parliament Trials: replayable challenge maps in Council Hollow. Fixed party, round limit, graded. */
export const PARLIAMENT_TRIALS = {
 host:{speaker:'ezylryb',line:'The Parliament keeps a few old puzzles for owls who think they’re clever. Pick one. Lose as often as you like; the puzzle doesn’t mind.'},
 grading:'Gold: win within the round target with no owl grounded. Silver: win within the round limit. Bronze: win. Best grade is saved in storyFlags.trialGrades[id]. Rewards are paid once per new grade (Sprint S9 materials; before S9, EXP only).',
 trials:[
  {id:'trial_one_brazier',name:'Three Owls, One Brazier',party:['otulissa','gylfie','digger'],board:'act2FleckStores',
   goal:'Put out the one lit brazier.',limit:6,goldRounds:4,enemies:'3 sentries, 1 pure_one_soldier guardian on the brazier',reward:{gold:'mat-fleck-iron ×2',silver:'mat-fleck-iron',bronze:'mat-crow-quill'}},
  {id:'trial_thermal',name:'Ride the Thermal',party:['soren','gylfie'],board:'siegeFlightDeck (no lanterns)',
   goal:'Rout 4 crows.',limit:8,goldRounds:5,enemies:'4 Hooded Crows',reward:{gold:'mat-silver-feather',silver:'mat-pine-pitch ×2',bronze:'mat-pine-pitch'}},
  {id:'trial_hold_the_line',name:'Hold the Line',party:['twilight','digger','primrose'],board:'chapter 3 battle',
   goal:'Survive 6 rounds.',limit:6,goldRounds:6,goldRule:'no owl grounded',enemies:'5 pure_one_soldier and 1 pure_captain',reward:{gold:'mat-burrow-flint ×2',silver:'mat-burrow-flint',bronze:'mat-ember-coal'}},
  {id:'trial_healer_first',name:'The Tender Problem',party:['soren','otulissa','eglantine'],board:'chapter 4 battle',
   goal:'Rout every enemy.',limit:8,goldRounds:5,enemies:'2 pure_one_soldier, 2 pure_one_tender',reward:{gold:'mat-sea-glass ×2',silver:'mat-sea-glass',bronze:'mat-ember-coal'}},
  {id:'trial_rescue',name:'Nobody Left on the Ground',party:['primrose','eglantine','gylfie'],board:'questEmberRescue (Primrose’s quest board)',
   goal:'Bring 2 owlets to the exit.',limit:8,goldRounds:6,enemies:'2 pure_one_soldier, fire schedule as in the quest',reward:{gold:'mat-ember-coal ×2',silver:'mat-ember-coal',bronze:'mat-pine-pitch'}},
  {id:'trial_masked',name:'The Owl Behind the Mask (Again)',party:['soren','gylfie','twilight','digger'],board:'siegeCouncilHollow',
   goal:'Defeat a Metal Beak echo (same rules, 48 HP; named "Echo of the Mask").',limit:8,goldRounds:5,requires:'siegeComplete',enemies:'Echo of the Mask, 2 guardian soldiers',reward:{gold:'mat-kielian-ore ×2',silver:'mat-kielian-ore',bronze:'mat-fleck-iron'}}
 ],
 goldLine:{speaker:'ezylryb',line:'Hrrmph. Not bad. Don’t let it go to your gizzard.'},
 failLine:{speaker:'ezylryb',line:'Again. The puzzle is patient. Are you?'}
};
