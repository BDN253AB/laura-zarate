/* Laura Zarate: haar drie werelden, zoals ze haar set METAMORFOSIS zelf beschrijft: de kracht van afro house, de mystiek van Arabische muziek
   en de energie van reggaeton. Dit bestand vertaalt de klanken, ritmes en kleuren van de bouwer; alles is nieuw en uitgerekend, niets is uit haar sets gehaald. */
'use strict';
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, TYPES, FILLS, C } = BOUWER.kit;
  DIR_ORDER.splice(0, 9, 'afro', 'arab', 'reggaeton');
  for (const g of ['afro', 'arab']) DIRS[g] = JSON.parse(JSON.stringify(DIRS.downtempo));
  SWEET.afro = [0, 3, 7, 10, 14];
  C.amber = [255, 160, 10]; C.terra = [255, 84, 16]; C.zee = [0, 205, 225]; C.goud = [255, 205, 70]; C.roos = [255, 40, 130];
  const zet = (g, o, pat) => { Object.assign(DIRS[g], o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; };

  // afro house: vier op de vloer, conga's die er omheen praten, schudders, ronde bas, tokkelende duimpiano
  zet('afro', { name: 'Afro house', bpms: [120, 125], bpm: 120, root: 33, prog: [0, 0, -4, -2], swing: .16, kick: { f0: 160, f1: 47, sw: .045, dec: .34, drive: .12 }, bass: 'round', snare: 'wood', hatKind: 'shaker', hatF: 7200, perc: 'c', pad: 'warm', stab: 'keys', lead: 'pluck', scale: [0, 3, 5, 7, 10] }, {
    kick: 'x...x...x...x...', klap: '....x..o....x.o.', tik: 'x.XxxoXxx.XxxoXx', bas: 'x..x..x...x..x..', perc: 'c..hc.h...c.h.cc', akkoord: '...s..s....s....' });
  DIRS.afro.mel = ['0..2..4...3.2...', '0..2..4...3.2...', '0..2..4...3.2...'];

  // Arabisch: het maqsum-ritme (doem tak, tak doem, tak) op 100, hijaz-toonladder, oed en ney
  zet('arab', { name: 'Arabisch', bpms: [95, 100, 105], bpm: 100, root: 31, prog: [0, 0, 1, 0], swing: .06, kick: { f0: 170, f1: 54, sw: .05, dec: .4, drive: .05, skin: 1 }, bass: 'round', glide: .12, snare: 'wood', rolls: 0, hatKind: 'metal', hatF: 7600, hatG: .8, perc: 'h', pad: 'dark', stab: 'strum', lead: 'flute', scale: [0, 1, 4, 5, 7, 8, 10], chord: [0, 1, 5, 7] }, {
    kick: 'x.......x.......', klap: '..x...x.....x...', tik: 'x.xxX.x.x.xxX.xx', bas: 'x..x....x...n.x.', perc: 'b.h.kkh.b.k.h.kh', akkoord: 's..s..s.s...s...' });
  DIRS.arab.mel = ['0-1-2---1-0-....', '0-1-2---1-0-....', '0-1-2---1-0-....'];
  SWEET.arab = [0, 7, 12, 16]; FILLS.arab = ['tom', 'gap', 'roll', 'tom']; FILLS.afro = ['tom', 'gap', 'chop', 'tom'];

  // kleuren: avondzon op het strand, zee bij nacht, en de hitte van de dansvloer
  STYLE.afro = { spine: 'beads', rims: [C.amber, C.terra, C.goud, C.amber], bolt: C.goud, glow: C.terra, bg: [[158, 48, 0], [58, 12, 4], [9, 1, 3]], neb: [C.terra, C.amber, C.roos],
    col: { kick: C.terra, knal: C.goud, bas: C.amber, tik: C.goud, klap: C.roos, perc: C.terra, akkoord: C.amber, textuur: C.goud, spanning: C.terra, diepte: C.terra, melodie: C.milk, stem: C.roos, naam: C.goud } };
  STYLE.arab = { spine: 'ribbon', rims: [C.zee, C.teal, C.zee, C.teal], bolt: C.goud, glow: C.zee, bg: [[0, 66, 96], [0, 20, 48], [0, 2, 12]], neb: [C.zee, C.uv, C.goud],
    col: { kick: C.zee, knal: C.mint, bas: C.zee, tik: C.goud, klap: C.goud, perc: C.teal, akkoord: C.goud, textuur: C.zee, spanning: C.goud, diepte: C.cobalt, melodie: C.milk, stem: C.lilac, naam: C.zee } };
  STYLE.reggaeton = { spine: 'zigzag', rims: [C.hot, C.pink, C.roos, C.hot], bolt: C.lemon, glow: C.roos, bg: [[158, 0, 70], [60, 0, 38], [9, 0, 8]], neb: [C.pink, C.red, C.lilac],
    col: { kick: C.red, knal: C.lemon, bas: C.lemon, tik: C.lemon, klap: C.pink, perc: C.red, akkoord: C.pink, textuur: C.lemon, spanning: C.red, diepte: C.hot, melodie: C.lemon, stem: C.hot, naam: C.lemon } };
  TYPES.naam = { name: 'Laura Zarate', hue: 50, sat: 90, lit: 60, k: 1, gain: 1 };
})();
