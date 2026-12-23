/* words.js: everything the child can read. Short, spoken by the child whose dad it is. */
const JOBS = [
  { name: 'Make a storm', does: "He gets to know a town's pipes, tanks and pumps." },
  { name: 'Build the copy', does: 'He builds a computer copy, called a model, and checks it against the real town.' },
  { name: 'Test a storm', does: 'He tests storms on the copy to find floods before they happen.' },
  { name: 'Pick the fix', does: 'He works out what each fix costs, and the town chooses.' },
  { name: 'The whole town', does: 'He does all of that for whole towns.' }
];

/* one entry a star. say: what to do now (a list means steps). got: what the child found out. hint: after two misses */
const GOALS = [
  {
    say: 'Press the cloud, hold it, let go!',
    got: 'Rain runs into the pipes. The tank holds it, and the pump sends it to be cleaned.',
    hint: 'Keep your finger on the cloud. Then let go.'
  },
  {
    say: 'Now a huge storm. Hold until the cloud is furious!',
    got: "Too much rain! The full tank spilled dirty water. Stopping that is my dad's job.",
    hint: 'Hold the cloud until it says 9 or 10.'
  },
  {
    say: ['Poor Queenie! Dig a second tank for her.', 'Now make the biggest storm again.'],
    got: 'Queenie is safe! But first it spilled. So my dad tests storms on a copy instead.',
    hint: 'Dig out the dotted box. Then hold the cloud to 10.'
  },
  {
    say: ['Tap the 4 manhole lids on Drip Road.', 'Now copy the pipes: slide from dot to dot.'],
    got: 'You made a model! Like a model train, but of pipes. My dad makes them all day.',
    hint: 'Start on a dot. Draw to the dot next to it.'
  },
  {
    say: 'Puddlewick from above! Copy its pipes below.',
    got: 'Every pipe, the tank and the pump: now the computer knows the whole town.',
    hint: 'Draw only where the town has a pipe.'
  },
  {
    say: [
      'A copy made in a rush! Tap the cloud to rain on both.',
      'Where does the water stop? Draw the missing pipes.',
      'Now rain on both again.'
    ],
    got: 'A copy with a mistake gives wrong answers. So my dad checks it against the real town.',
    hint: 'See the red dots? A pipe is missing next to them.'
  },
  {
    say: 'This is the copy. Rain on it! Where does it flood?',
    got: 'You found the flood! The pipe is too small, so water comes up out of the manhole.',
    hint: 'Pick a bigger storm.'
  },
  {
    say: 'Tap the red pipe to make it fatter. Then rain again.',
    got: 'Dry! One fix can push the flood down the street. So my dad checks every pipe.',
    hint: 'Fatten each red pipe. Then pick the Heavy storm.'
  },
  {
    say: ['Make every pipe big. Then try the Monster!', 'Now pick the Monster storm!'],
    got: 'Even the biggest pipes flood in a Monster storm. Nobody can build for every storm.',
    hint: 'Tap each pipe until it is as fat as it goes.'
  },
  {
    say: 'Soggy Lane floods! Fix it with 2 coins.',
    got: 'You spent only what you needed. Medium was big enough.',
    hint: 'Make pipe 2 medium. Nothing else.'
  },
  {
    say: 'Drip Road has 3 coins. New: you can dig tanks.',
    got: 'One tank beat two bigger pipes. A big pipe passes water on. A tank holds it back.',
    hint: 'Dig the tank above pipe 3. Nothing else.'
  },
  {
    say: 'Plop Hill has 5 coins. New: a stronger pump for 1.',
    got: 'A stronger pump is cheap, but not enough alone. My dad mixes fixes to save coins.',
    hint: 'Make the pump big and dig the tank above pipe 2.'
  },
  {
    say: 'Splash Street: 7 coins. Which storm can you stop?',
    got: 'My dad shows what each choice costs. The town decides.',
    hint: 'Pick the Heavy storm. Then fatten the red pipes.'
  },
  {
    say: 'This is the whole town. Tap a house to flush its toilet!',
    got: 'Everything you flush rides the pipes downhill to the works to be cleaned.',
    hint: ''
  },
  {
    say: 'Find a flush that rides 15 pipes or more.',
    got: "A long ride! A real town has thousands of pipes, and my dad's copy has every one.",
    hint: 'Start far from the works, at the end of a long branch.'
  }
];
const HINTS = {
  fillTank: 'Too many coins! Tap a tank again to fill it in.',
  shrinkPipe: 'Too many coins! Keep tapping a pipe to shrink it.'
};

/* what the child says after a test on the street. {t} buckets, {c} the cost, {b} the coins, {m} buckets of the Monster storm */
const AFTER = {
  noProblem: 'No floods. That storm was too easy!',
  fixWorked: 'No floods! Your fix worked.',
  allBigFlood: 'Even the biggest pipes cannot beat a Monster storm.',
  moved: 'Fixed! But the flood moved. Which pipe is red now?',
  tryBigger: 'Can anything stop a Monster? Try bigger pipes.',
  findRed: 'The red pipe is too small. Tap it to make it fatter.',
  overNoFlood: 'Dry, but that costs {c} coins. You have {b}!',
  overNoFlood_monster: 'Dry, but that costs {c} coins. You have {b}!',
  won: 'Dry! And you spent {c} of {b} coins.',
  wonBut: 'Dry! But a Monster would spill {m} buckets here.',
  bestMonster: 'Only {t} buckets! Nobody can do better with {b} coins.',
  monsterCosts: 'Stopping a Monster costs 14 coins! Try the Heavy storm.',
  overFlood: 'Still floods, and costs {c} coins. You have {b}!',
  broke: 'Still {t} buckets, and no coins left! Tap undo and try another way.',
  stillFloods: 'Still {t} buckets! Make a red pipe fatter.',
  stillFloodsTank: 'Still {t} buckets! Fatten a pipe or dig a tank.'
};

const RANKS = ['a Puddle Spotter', 'a Pipe Tester', 'a Flood Fixer', 'the Chief Modeller of Puddlewick'];

/* the finish */
const TRADE = 'You stopped the Heavy storm! A Monster would still spill {m} buckets. The town decides.';
const END = {
  saved: 'The big storm came, and Puddlewick stayed dry!',
  nearly: 'The big storm came. Some streets still need you!',
  did: "You did my dad's job!",
  tried: "You tried my dad's job!",
  ask: 'Now ask my dad: has your copy ever been wrong?',
  hard: ['Find the flush that rides 20 pipes.', 'On Splash Street, get the Monster flood down to 4 buckets with 7 coins.'],
  town: '138 pipes, 138 manholes, about 14 km of pipe, 3 tanks, 3 pump stations, 4 spill doors, 1 works. All pretend.'
};

/* what a touched part of the world says */
const PARTS = {
  houses: ['Houses', 'Rain lands on the roofs and runs down into the small pipes.'],
  small: ['Small pipes', 'They hide under the street. They carry rain and what goes down toilets, so the water is brown.'],
  bigp: ['Big pipe', 'All the small pipes join into this fat one, like streams joining a river.'],
  toworks: ['Pipe to the works', 'The brown water goes up here to be cleaned.'],
  tank: ['Tank', 'A big hidden bucket. In a storm it holds the extra water until the pump can move it on.'],
  tank2: ['Second tank', 'You dug it! Two tanks hold double the water.'],
  door: ['Spill door', 'When the tank is full, water falls in here and out into the river. The fish do not like that.'],
  spill: ['Spill pipe', 'Brown water pours down this pipe and turns the river brown.'],
  pump: ['Pump', 'It pushes the water uphill to the works. Without it the tank fills up fast.'],
  pole: ['Power pole', 'It brings electricity to the pump. The lamp goes dark when the pump stops.'],
  works: ['Cleaning works', 'Brown water rests in a big pool. A slow arm sweeps the dirt away. Clean water comes out.'],
  clean: ['Clean water pipe', 'The works sends clean water back to the river. Queenie likes that.'],
  fish: ['Queenie', 'Blub! She is happy in clean water. Dirty water makes her grey and sad.'],
  cloud: ['Rain cloud', 'Hold it to make a storm. The longer you hold, the angrier it gets.'],
  dad: ['My dad', 'He is a sewer modeller. The copy of the town is on his tablet.'],
  dog: ['Biscuit', 'Woof! That bone is very, very old.'],
  dino: ['Dinosaur', 'It has slept here for ages. Who took its leg bone?'],
  manhole: ['Manhole', 'A way down to the pipes. Water comes up here when a pipe is too small.'],
  copypipe: ['Pipe', 'Green has room. Yellow is nearly full. Red is too small, so it floods. Tap it to change its size.'],
  node: ['Dot', 'Every manhole is a dot in the copy. My dad calls it a node.'],
  tr: ['Trunk sewer', 'The big main pipe down the valley to the works. Every branch joins it, so it is the fattest.'],
  br: ['Branch sewers', 'Small pipes from the streets. They join the trunk like branches on a tree.'],
  tk: ['Storage tanks', 'Big hidden buckets on the trunk. In a storm they hold the extra water until the pipes have room.'],
  pu: ['Pump stations', 'In a low spot water cannot run downhill, so a pump lifts it back up.'],
  sp: ['Spill doors', 'When the pipes are full, a door opens and water spills into the river. My dad tries to stop this.'],
  wo: ['Cleaning works', 'The trunk ends here. The water is cleaned. Then it goes back into the river.']
};
if (typeof module !== 'undefined') module.exports = { END, AFTER, GOALS, JOBS, RANKS, PARTS, HINTS };
