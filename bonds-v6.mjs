/**
 * Bonds v6 (Sprint S7): five new pairs, Rank B and Rank A campfire scenes each. Dialogue by Opus 5.5. No DOM.
 * Design doc §3.6. Same flow as the existing pairs in bond-and-world.mjs: a scene opens with a system title line,
 * runs `lines`, offers `choices` (each with its own lines), then the code appends the existing
 * "Band Bond deepened/mastered … (Pair Bonus …)" system line built from `bonus`.
 * `requires` gates a rank on story flags (the scene stays hidden until true).
 * `variants` swap a line when a flag is set (key = flag name).
 */

export const BOND_PAIRS_V6 = [
 {key:'soren_twilight',a:'soren',b:'twilight',title:'Soren & Twilight',bonus:{att:1,def:1},bonusLabel:'ATT +1 · DEF +1'},
 {key:'digger_otulissa',a:'digger',b:'otulissa',title:'Digger & Otulissa',bonus:{def:1,maxMp:1,mp:1},bonusLabel:'DEF +1 · MP +1'},
 {key:'soren_eglantine',a:'soren',b:'eglantine',title:'Soren & Eglantine',bonus:{maxHp:2,hp:2,maxMp:1,mp:1},bonusLabel:'HP +2 · MP +1'},
 {key:'gylfie_otulissa',a:'gylfie',b:'otulissa',title:'Gylfie & Otulissa',bonus:{agi:1,maxMp:1,mp:1},bonusLabel:'AGI +1 · MP +1'},
 {key:'twilight_primrose',a:'twilight',b:'primrose',title:'Twilight & Primrose',bonus:{maxHp:2,hp:2,agi:1},bonusLabel:'HP +2 · AGI +1'}
];
// Rank B doubles the bonus, Rank A triples it (same rule as the existing pairs).

/** Battle bond progress (Dark Deity): +1 each time the two owls end a turn adjacent. B at 6, A at 12 (after B). */
export const BOND_PROGRESS = {rankB:6, rankA:12};

export const BOND_SCENES_V6 = {

 soren_twilight:{
  B:{title:'The Loudest Owl in the Desert',lines:[
   {speaker:'twilight',line:'Do you remember the night we met, Soren? Two tiny owls fresh out of a canyon, and there I was—magnificent, obviously—offering to escort you.'},
   {speaker:'soren',line:'I remember you telling us you’d graduated from the Orphan School of Tough Learning. Twice. Before we’d even told you our names.'},
   {speaker:'twilight',line:'A great deal of the curriculum is introductions.'},
   {speaker:'soren',line:'Why did you stay with us? You didn’t need anyone.'},
   {speaker:'twilight',line:'...Because you two were the first owls I’d ever met who didn’t fly away when I got loud.'}
  ],choices:[
   {label:'“We’re not going anywhere, Twilight.”',lines:[
    {speaker:'soren',line:'We’re still not going anywhere. You can be as loud as you like.'},
    {speaker:'twilight',mood:'joyful',line:'A dangerous promise to make to a Great Grey. I accept it entirely.'}
   ]},
   {label:'“You were loud. We stayed anyway.”',lines:[
    {speaker:'soren',line:'You were very loud. We stayed anyway. That’s what the Band is.'},
    {speaker:'twilight',line:'Ha! I shall put that in a verse. Possibly the chorus.'}
   ]}
  ]},
  A:{title:'Brothers Who Choose Each Other',requires:'act2EzylrybRescued',lines:[
   {speaker:'soren',mood:'worried',line:'Twilight, can I ask you something? You never knew your family. I knew mine, and my brother still...'},
   {speaker:'twilight',line:'Turned out the way he did. Yes.'},
   {speaker:'soren',line:'Which is worse? Never having one, or having one and losing him like that?'},
   {speaker:'twilight',line:'I used to think the first. I used to lie awake in the Great Down hating the wind for being the only voice I had.'},
   {speaker:'twilight',variants:{twilightQuestComplete:'Then I learned my parents fought thirty scavengers for an egg. And I thought: well. I had a family after all. They just had to go first.'},
    line:'But I have watched you fly, Soren. A brother is not only the owl who hatched beside you. Sometimes it is the owl who keeps choosing you.'}
  ],choices:[
   {label:'“Then I choose you.”',lines:[
    {speaker:'soren',mood:'determined',line:'Then I choose you. Every time.'},
    {speaker:'twilight',mood:'joyful',line:'And I you, little brother. Now hush, before old Twilight does something undignified with his eyes.'}
   ]},
   {label:'“Kludd chose. So do we.”',lines:[
    {speaker:'soren',mood:'determined',line:'Kludd made his choice. We make ours.'},
    {speaker:'twilight',line:'Spoken like a Guardian. And like a brother. The two may turn out to be the same thing.'}
   ]}
  ]}
 },

 digger_otulissa:{
  B:{title:'Footnotes and Footprints',lines:[
   {speaker:'otulissa',line:'Digger, I have been meaning to ask. The treatises describe Burrowing Owls as “of limited aerial ambition”. Is that accurate?'},
   {speaker:'digger',line:'I can fly. I just usually know where I’m going before I take off.'},
   {speaker:'otulissa',line:'Hm. That is not what the footnote says.'},
   {speaker:'digger',line:'Who wrote the footnote?'},
   {speaker:'otulissa',line:'A Spotted Owl from the northern forests. Some time ago.'},
   {speaker:'digger',line:'Did he ever come to Kuneer?'},
   {speaker:'otulissa',line:'...I see your point. I shall make a note in the margin.'}
  ],choices:[
   {label:'“Write down what Digger sees.”',lines:[
    {speaker:'soren',line:'Maybe the next treatise should be written with Digger. He sees things none of us do.'},
    {speaker:'otulissa',line:'Co-authored. How very irregular. I find I like it.'}
   ]},
   {label:'“The books are a start.”',lines:[
    {speaker:'soren',line:'The books get you to the right place. Digger tells you what’s really there.'},
    {speaker:'digger',line:'That’s the kindest thing anyone’s said about footnotes.'}
   ]}
  ]},
  A:{title:'The Earth and the Stars',lines:[
   {speaker:'digger',line:'Otulissa. When we fight together, you read the sky and call the bearing, and I come up out of the ground right where you said.'},
   {speaker:'otulissa',line:'It works astonishingly well. I have tried to explain why on paper three times.'},
   {speaker:'digger',line:'I don’t think it’s on paper. I think it’s that I trust your bearings more than my own eyes.'},
   {speaker:'otulissa',mood:'worried',line:'That is... a great deal of trust to put in someone who has been wrong in print.'},
   {speaker:'digger',line:'You’ve never been wrong when it counted.'}
  ],choices:[
   {label:'“That’s what the Band is for.”',lines:[
    {speaker:'soren',line:'That’s the whole Band, really. Somebody you trust more than your own eyes.'},
    {speaker:'otulissa',mood:'joyful',line:'Then I shall stop trying to put it on paper. Some things are better as footprints.'}
   ]},
   {label:'“Call it the Earth & Star Trap.”',lines:[
    {speaker:'soren',line:'It already has a name, you know. The whole Tree calls it the Earth & Star Trap.'},
    {speaker:'digger',line:'Good. Then it belongs to both of us.'}
   ]}
  ]}
 },

 soren_eglantine:{
  B:{title:'The Star Through the Knothole',lines:[
   {speaker:'eglantine',line:'Soren, do you remember the little hole in the bark at home? Where I used to watch my star?'},
   {speaker:'soren',line:'You used to make me duck if I stood in front of it.'},
   {speaker:'eglantine',line:'I can’t find it from here. There are too many stars over the Tree. I keep picking one and then losing it.'},
   {speaker:'soren',line:'Gylfie could find it for you.'},
   {speaker:'eglantine',line:'I know. I didn’t want Gylfie to. I wanted you to.'}
  ],choices:[
   {label:'Look for it together.',lines:[
    {speaker:'soren',line:'Come here. Lean on my wing. We’ll look until we find it.'},
    {speaker:'eglantine',mood:'joyful',line:'...There. That one. You’re blocking it, Soren. Duck.'}
   ]},
   {label:'“Pick a new one. A Tree star.”',lines:[
    {speaker:'soren',line:'Maybe pick a new one. A Great Tree star. One that’s only yours.'},
    {speaker:'eglantine',line:'That one, then. The small one by itself. It looks like it’s waiting for someone.'}
   ]}
  ]},
  A:{title:'He Didn’t Even Blink',requires:'act2EzylrybRescued',lines:[
   {speaker:'eglantine',mood:'worried',line:'Soren... in the canyon. Kludd looked straight at me, and he didn’t even blink. Did he forget me?'},
   {speaker:'soren',line:'I don’t know, Egg. I don’t think he forgot. I think he decided not to remember.'},
   {speaker:'eglantine',line:'Is that worse?'},
   {speaker:'soren',line:'It means it wasn’t anything you did.'},
   {speaker:'eglantine',line:'Then I’ll remember for him. Mum’s songs. Da’s stories. The star. All of it.'}
  ],choices:[
   {label:'“We’ll remember together.”',lines:[
    {speaker:'soren',mood:'determined',line:'We’ll remember together. Nobody gets to take that from us. Not even him.'},
    {speaker:'eglantine',line:'Together. Can I sleep under your wing tonight? Like before?'}
   ]},
   {label:'“You’re braver than I am.”',lines:[
    {speaker:'soren',line:'You’re braver than I am, Egg. I’ve been trying not to think about him at all.'},
    {speaker:'eglantine',mood:'joyful',line:'Then I’ll do the thinking, and you do the flying. That’s fair.'}
   ]}
  ]}
 },

 gylfie_otulissa:{
  B:{title:'Two Ways to Read a Sky',lines:[
   {speaker:'otulissa',line:'Gylfie, your bearing this evening was correct, but your method was entirely unorthodox. You did not consult a single chart.'},
   {speaker:'gylfie',line:'I didn’t need one. I could see the stars.'},
   {speaker:'otulissa',line:'The charts are how we know the stars are where we think they are!'},
   {speaker:'gylfie',line:'Otulissa, the stars are how the charts know where to put the stars.'},
   {speaker:'otulissa',line:'...That is either very foolish or very profound, and I resent not knowing which.'}
  ],choices:[
   {label:'“You’re both right.”',lines:[
    {speaker:'soren',line:'You’re both right. Gylfie reads the sky; Otulissa remembers it. We need both.'},
    {speaker:'gylfie',line:'Fine. But I’m still not carrying a chart.'}
   ]},
   {label:'“Teach each other.”',lines:[
    {speaker:'soren',line:'Teach each other. Gylfie shows you how she sees it, you show her how it’s written.'},
    {speaker:'otulissa',line:'An exchange of methods. Very well. I shall bring a scroll. She may bring her eyes.'}
   ]}
  ]},
  A:{title:'The Bearing You Can’t See',lines:[
   {speaker:'gylfie',line:'Otulissa, can I tell you something? At St. Aegolius they wouldn’t let us look at the moon. Some nights I thought I’d forget what the sky even looked like.'},
   {speaker:'otulissa',line:'How did you not?'},
   {speaker:'gylfie',line:'I said the stars to myself. In order. Under my breath. Every night.'},
   {speaker:'otulissa',variants:{strixStrumaFallen:'Strix Struma said a navigator does not need to see the shore to know where it is. I think she would have liked you very much.'},
    line:'Strix Struma says a navigator does not need to see the shore to know where it is. I think you were the best navigator in that canyon.'}
  ],choices:[
   {label:'“You two make a real navigator.”',lines:[
    {speaker:'soren',line:'Between the two of you, there isn’t a sky anywhere the Band couldn’t cross.'},
    {speaker:'gylfie',mood:'joyful',line:'She remembers it, I see it. Fine. We’re a navigator.'}
   ]},
   {label:'Let them talk.',lines:[
    {speaker:'otulissa',line:'Would you say them now? The stars, in order? I should like to hear how you learned them.'},
    {speaker:'gylfie',line:'...The Golden Talons. Then the Little Raccoon. Then the Great Glaux...'}
   ]}
  ]}
 },

 twilight_primrose:{
  B:{title:'The Biggest and the Smallest',lines:[
   {speaker:'twilight',line:'Primrose! A question for science. How does an owl your size carry an owlet out of a fire?'},
   {speaker:'primrose',line:'Same way you’d do it. Grab on, fly fast, don’t stop.'},
   {speaker:'twilight',line:'But you are so very small.'},
   {speaker:'primrose',line:'And you are so very loud. We all have to work around something.'},
   {speaker:'twilight',line:'...Ha! I like her, Soren. I like her enormously.'}
  ],choices:[
   {label:'“She’s faster than you, too.”',lines:[
    {speaker:'soren',line:'She’s faster than you too, Twilight.'},
    {speaker:'twilight',line:'Slander! ...Accurate slander, but slander.'}
   ]},
   {label:'“You’d make a good team.”',lines:[
    {speaker:'soren',line:'You two would make a good team. She gets in, you make sure nothing follows her out.'},
    {speaker:'primrose',mood:'joyful',line:'Deal. You be the wall, I’ll be the door.'}
   ]}
  ]},
  A:{title:'A Ballad for the Rescue Bell',lines:[
   {speaker:'twilight',line:'Primrose. I have composed something. It is not about me.'},
   {speaker:'primrose',line:'Twilight, are you feeling well?'},
   {speaker:'twilight',line:'It is about a small owl who flies into the fire when every other bird flies out. I have been working on it since the spruce woods.'},
   {speaker:'primrose',mood:'worried',line:'You don’t have to—'},
   {speaker:'twilight',line:'“Small wings in the smoke, and a bell in the dark; the fire took the forest, but it never took the spark.”'}
  ],choices:[
   {label:'Say nothing; let her answer.',lines:[
    {speaker:'primrose',line:'...That’s the nicest thing anyone’s ever made for me.'},
    {speaker:'twilight',mood:'joyful',line:'There are eleven more verses. I shall spare you tonight.'}
   ]},
   {label:'“That one’s a keeper.”',lines:[
    {speaker:'soren',line:'That’s the best thing you’ve ever written, Twilight.'},
    {speaker:'twilight',line:'I know. It is very strange. I may have to write about other owls more often.'}
   ]}
  ]}
 }
};

/** Triple-Techs (Sprint S7). Same shape as DUAL_TECHS plus `trio`. Stats are first-pass. */
export const TRIPLE_TECHS_V6 = {
 hearth_and_star:{id:'hearth_and_star',name:'HEARTH & STAR',trio:['eglantine','soren','gylfie'],leader:'eglantine',
  mpCost:3,partnerMp:2,partnerRange:2,range:0,areaHeal:{radius:2,heal:8},clearFleck:true,exp:30,kind:'triple',targetType:'self',
  unlockFlag:'hearthAndStarUnlocked',cutin:'cutin-hearth-and-star.webp',
  callout:'Soren carries the warmth, Gylfie finds the way, and Eglantine brings everyone home.',
  desc:'Eglantine + Soren + Gylfie: heal every ally within 2 for 8 and clear Flecked.'},
 ember_echelon:{id:'ember_echelon',name:'EMBER ECHELON',trio:['soren','otulissa','primrose'],leader:'soren',
  mpCost:3,partnerMp:2,partnerRange:2,range:1,line:3,dmg:10,burn:{dmg:2,rounds:2},exp:32,kind:'triple',targetType:'line',
  unlockFlag:'emberEchelonUnlocked',unlockWhen:'bondRanks.otulissa_primrose==="A"',cutin:'cutin-ember-echelon.webp',
  callout:'Otulissa calls the line, Primrose leads it, and Soren sets it alight!',
  desc:'Soren + Otulissa + Primrose: a 3-tile line attack, 10 damage each, and burn.'}
};
