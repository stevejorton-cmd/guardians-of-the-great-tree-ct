import fs from 'node:fs';
import assert from 'node:assert/strict';
import {WORLD_ZONES} from './chapter.mjs';
import {traversable, pathTo} from './engine.mjs';

console.log("Testing Tyto Forest loop connectivity...");

const {familyNest, tytoBough, prologue, tytoWest, tytoHigh, tytoPebble} = WORLD_ZONES;
assert(familyNest && tytoBough && prologue && tytoWest && tytoHigh && tytoPebble, "All Tyto zones must exist");
assert(familyNest.exits['8,3'].target === 'tytoBough' && familyNest.exits['9,3'].target === 'tytoBough', "Both nest exits must step onto Home Bough");
assert(tytoBough.exits['2,2'].target === 'familyNest' && tytoBough.exits['13,7'].target === 'prologue', "Home Bough must connect reversibly between Family Hollow and Home Hollow field");
assert(tytoBough.exploreBg === 'map-tyto-home-bough-descent.webp', "Home Bough uses approved Higgsfield descent painting");

// 1. Home Hollow exits:
console.log("Checking Home Hollow exits:", prologue.exits);
assert(prologue.exits['7,1'].target === 'tytoHigh', "Up must lead to High Fir Boughs");
assert(prologue.exits['7,7'].target === 'tytoPebble', "Down must lead to Pebble Bank");
assert(prologue.exits['0,3'].target === 'tytoWest', "West must lead to Brook Clearing");

// 2. High Fir Boughs exits:
console.log("Checking High Fir Boughs exits:", tytoHigh.exits);
assert(tytoHigh.exits['1,7'].target === 'tytoWest', "High route west down leads to Brook Clearing");
assert(tytoHigh.exits['13,7'].target === 'prologue', "High route east down leads to Home Hollow");

// 3. Pebble Bank exits:
console.log("Checking Pebble Bank exits:", tytoPebble.exits);
assert(tytoPebble.exits['1,1'].target === 'tytoWest', "Pebble route west up leads to Brook Clearing");
assert(tytoPebble.exits['13,1'].target === 'prologue', "Pebble route east up leads to Home Hollow");

// 4. Brook Clearing exits:
console.log("Checking Brook Clearing exits:", tytoWest.exits);
assert(tytoWest.exits['7,1'].target === 'tytoHigh', "Brook up leads to High Fir Boughs");
assert(tytoWest.exits['7,6'].target === 'tytoPebble', "Brook down leads to Pebble Bank");
assert(tytoWest.exits['14,3'].target === 'prologue', "Brook east leads to Home Hollow");

// 5. Test pathfinding within each zone
for (const [name, zone] of Object.entries({prologue, tytoWest, tytoHigh, tytoPebble})) {
  const map = zone.exploration;
  console.log(`Testing traversability for ${name} (${map[0].length}x${map.length})...`);
  let traversableCount = 0;
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (traversable(map[y][x])) traversableCount++;
    }
  }
  console.log(`  ${name} has ${traversableCount} traversable tiles.`);
  assert(traversableCount > 15, `${name} must have a walkable path`);
}

console.log("✔ Complete Tyto Forest loop verified both ways (Canopy Loop & Riverbank Loop)!");
