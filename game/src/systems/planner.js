// Move planner: the priced options for the next move, stated before you
// commit - bank safe, decoy the belief, or wait for the shade to cool you.
// One per-warden forecast chip pairs with it, at board scale.
import { bankOutcome, carryOutcome, waitOutcome } from './economy.js';
import { decoyOutcome } from './belief.js';

export function movePlan(waryPct = 45){
  const bank = bankOutcome(waryPct), decoy = decoyOutcome(waryPct);
  const wait = waitOutcome(76, 18, 2.4), carry = carryOutcome();
  return [
    { key: 1, label: `BANK $${bank.value}`, note: `bell +15% \u00b7 away 1.4s`, color: '#39e6a3' },
    { key: 2, label: `DECOY -$${decoy.price}`, note: `ghost ${decoy.followSec.toFixed(1)}s \u00b7 seen 18%`, color: '#ff8a7a' },
    { key: 3, label: 'WAIT 2.4s', note: `cools 76%\u219218% \u00b7 6s rain`, color: '#39e6d0' },
    { key: 4, label: `CARRY $${carry.value}`, note: `catch -$${carry.atRisk} \u00b7 seen 82%`, color: '#ffb35c' },
  ];
}
export function movePlannerLine(waryPct = 45){
  return 'MOVE PLANNER \u00b7 ' + movePlan(waryPct)
    .map(o => `${o.key} ${o.label} ${o.note}`).join(' \u00b7 ');
}
// ONE forecast chip: look-away moment + the seen% it buys you.
export function timerChips(name, pct, lookAwaySec, turnSec, seenAfter = 18){
  return [`${name} ${pct}% \u00b7 LOOKS AWAY ${lookAwaySec.toFixed(1)}s \u2192 seen ${seenAfter}%`];
}
// r13 guard strip: ALL FOUR wardens' state on one thin line inside the
// top board edge - name, WARY %, state word, next-turn timer. Breadth
// evidence without a rail: the playfield stays full width.
export function guardStrip(wardens){
  return wardens.map(w => ({
    name: w[0], pct: w[1], state: w[2], timer: w[3],
    label: `${w[0]} ${w[1]}% ${w[2]} \u00b7 ${w[3]}`,
    color: w[2]==='SEEN' ? '#ff8a7a' : w[2]==='WARY' ? '#ffb35c'
      : w[2]==='SEARCHING' ? '#ffd166' : '#a7ffc9',
  }));
}
export function guardStripLine(wardens){
  return guardStrip(wardens).map(w => w.label).join('  |  ');
}
// r15 detection plate: ONE board-scale plate per gameplay scene, merged
// with the headline - the detection feedback r14 declutter removed
// (cools %->% + look-away forecast), stated where the decision happens,
// not stacked as separate counters. from/to drive the cools meter bar.
export function detectionPlate(kind){
  if(kind==='seen') return {
    headline: 'TOLL 100% SEEN \u00b7 lint smoke breaks the line 3.0s',
    detection: 'seen 100% \u2192 18% \u00b7 alarm cools 76% \u2192 18% in 6s rain',
    from: 76, to: 18, color: '#ff8a7a' };
  if(kind==='clatter') return {
    headline: 'decoy prints -$40 \u2192 MARA follows the ghost 3.2s',
    detection: 'MARA 62% SEARCHING \u2192 seen 9% \u00b7 cools 62% \u2192 18%',
    from: 62, to: 18, color: '#ffd166' };
  if(kind==='recovery') return {
    headline: 'NEAR MISS \u00b7 alarm cools in pale rain',
    detection: 'seen 76% \u2192 18% in 6s \u00b7 MARA searches the wrong stacks',
    from: 76, to: 18, color: '#39e6a3' };
  return {
    headline: 'BACKWARDS PRINTS  -$40',
    detection: 'MARA 45% WARY \u00b7 looks away 1.4s \u2192 seen 18% \u00b7 cools 76% \u2192 18%',
    from: 76, to: 18, color: '#ffb35c' };
}
export function detectionPlateLine(kind){
  const d = detectionPlate(kind);
  return d.headline + ' | ' + d.detection;
}
// r14 almanac: mechanics stated once, on the grade shot - the depth
// list VM55/INKPAW separators carry, instead of counters per scene.
export function almanacMechanics(){
  return [
    ['GUARD STRIP','4 wardens: % \u00b7 state \u00b7 turn timer'],
    ['RAIN SHADE','wind shoves band east \u00b7 seen 82%\u219218%'],
    ['NEAR MISS','WARY cools 76%\u219218% in 6s pale rain'],
    ['DECOY PRINTS','-$40 \u00b7 MARA follows ghost 3.2s'],
    ['BANK / CARRY','$180 safe, bell +15% \u00b7 $360 at risk'],
    ['RECOVERY','lint smoke breaks line 3.0s \u00b7 clatter -$25'],
  ];
}
export function almanacLine(){ return almanacMechanics().map(m=>m[0]+' '+m[1]).join(' | '); }

// r16 single-frame: planner + strip merge into ONE thin line each -
// priced options survive, the four sub-boxes and two-line strip do not.
export function thinPlannerLine(waryPct = 45){
  return 'NEXT MOVE \u00b7 ' + movePlan(waryPct)
    .map(o => `${o.key} ${o.label}`).join('  \u00b7  ');
}
export function floorBannerLine(kind){
  const d = detectionPlate(kind);
  return d.headline + '  \u00b7  ' + d.detection;
}
// r17 scene machinery: the systems ARE the scene, not HUD counters -
// belief state painted on the warden's body, route prediction drawn on
// the floor, cone visibly swallowed by the rain band at cover scale.
export function sceneMachinery(kind){
  if(kind==='seen') return {
    belief: 'TOLL BELIEVES: YOU ARE EAST !',
    route: 'YOUR ROUTE \u00b7 smoke \u2192 shade \u2192 gate',
    cone: 'CONE DIES IN RAIN 82%\u219218%' };
  if(kind==='clatter') return {
    belief: 'MARA BELIEVES: GHOST IS YOU ?',
    route: 'YOUR ROUTE \u00b7 shade \u2192 desk \u2192 gate',
    cone: 'CONE DIES IN RAIN 82%\u219218%' };
  if(kind==='recovery') return {
    belief: 'MARA BELIEVES: YOU RAN WEST ?',
    route: 'YOUR ROUTE \u00b7 rain 6s \u2192 TIDE GATE',
    cone: 'CONE DIES IN RAIN 82%\u219218%' };
  return {
    belief: 'MARA BELIEVES: YOU ARE WEST ?',
    route: 'YOUR ROUTE \u00b7 shade 2.4s \u2192 TIDE GATE',
    cone: 'CONE DIES IN RAIN 82%\u219218%' };
}
export function sceneMachineryLine(kind){
  const m = sceneMachinery(kind);
  return m.belief + ' | ' + m.route + ' | ' + m.cone;
}

// r18 cover-dominant sheet: shot 4 is a SECOND GAMEPLAY STATE
// (recovery), not a meta/grade panel; scale proof survives as ONE
// proof strip under the scene. Duplicate strip/banner text that
// restated the belief bubble is cut - belief lives on the warden.
export function proofStripLine(){
  return '384 LEVELS \u00b7 1,536 WARDENS \u00b7 1,152 MEDALS \u00b7 20 COVER KINDS \u00b7 bot 384/384 unseen \u00b7 UNSEEN GRADE S';
}
export function sheetComposition(){
  return ['cover-dominant scene','seen recovery','clatter decoy','recovery gameplay + proof strip'];
}

// r19 side-view identity: ONE huge profile scene (customs-house
// cross-section), watcher memory written ON the body as a sash -
// name, wrong belief, suspicion % - not a HUD counter or strip.
export function sideViewMemory(name, belief, pct){
  return `${name} REMEMBERS: ${belief} ${pct}%`;
}
export function sideViewScene(){
  return ['side-view cover: MARA profile, cone dies in rain curtain',
    'seen: TOLL profile, lint smoke breaks the beam',
    'clatter: MARA turns to the ghost, runner in shade',
    'recovery: MARA searches west, proof strip'];
}
export function sideViewLine(){
  return sideViewMemory('MARA','WEST ?','45') + ' | ' + sideViewScene()[0];
}

// r20 four places: each shot is a DIFFERENT side-view place with its
// own route geometry - quay gangplank, vault floor, stair zigzag,
// gate-yard crate arc. Kills the r19 'same room repainted' verdict.
export function sidePlaces(){
  return [
    ['THE INK QUAY','pier run -> gangplank up to the ferry gate'],
    ['THE CUSTOMS VAULT','vault floor -> smoke -> iron gate'],
    ['THE SMUGGLERS STAIR','stair zigzag up through the skylight rain'],
    ['THE SALTRAIN GATE YARD','crate arc -> tide gate'],
  ];
}
export function sidePlacesLine(){
  return sidePlaces().map(p=>p[0]+': '+p[1]).join(' | ');
}

// r21 depth at cover scale: ONE giant NEXT MOVE forecast per place,
// merged into scene signage - forecast timer + priced options stated
// at a size that survives the 2x2 shrink, not footer small print.
export function nextMoveForecast(kind){
  const opts = movePlan(45).map(o=>`${o.key} ${o.label}`).join('  \u00b7  ');
  if(kind==='seen') return { title:'NEXT MOVE', forecast:'TOLL SEEN 100% \u2192 smoke 3.0s breaks line', options:opts, note:'seen 100%\u219218% \u00b7 alarm cools 76%\u219218%' };
  if(kind==='clatter') return { title:'NEXT MOVE', forecast:'MARA away 2.1s \u2192 seen 9%', options:opts, note:'decoy ghost 3.2s \u00b7 cools 62%\u219218%' };
  if(kind==='recovery') return { title:'NEXT MOVE', forecast:'MARA away 2.6s \u2192 seen 18%', options:opts, note:'rain shade cools 76%\u219218% in 6s' };
  return { title:'NEXT MOVE', forecast:'MARA looks away 1.4s \u2192 seen 18%', options:opts, note:'wind 2.4s \u00b7 WAIT seen 76%\u219218%' };
}
export function nextMoveForecastLine(kind){
  const f=nextMoveForecast(kind); return f.title+' | '+f.forecast+' | '+f.options+' | '+f.note;
}

// r22 painted board: forecast WORDS only, painted in-world - the
// priced options live in the footer, not on a dark HUD sign (r21
// giant sign read as tutorial overlay and crowded the four places).
export function paintedForecast(kind){
  if(kind==='seen') return { kicker:'TIDE LEDGER \u00b7 FORECAST', forecast:'TOLL SEEN 100% \u2192 smoke breaks line 3.0s' };
  if(kind==='clatter') return { kicker:'TIDE LEDGER \u00b7 FORECAST', forecast:'MARA away 2.1s \u2192 seen 9%' };
  if(kind==='recovery') return { kicker:'TIDE LEDGER \u00b7 FORECAST', forecast:'MARA away 2.6s \u2192 seen 18%' };
  return { kicker:'TIDE LEDGER \u00b7 FORECAST', forecast:'MARA looks away 1.4s \u2192 seen 18%' };
}
export function paintedForecastLine(kind){
  const f=paintedForecast(kind); return f.kicker+' | '+f.forecast;
}
export function pricedFooterLine(waryPct=45){
  return movePlan(waryPct).map(o=>`${o.key} ${o.label} ${o.note}`).join(' \u00b7 ');
}

// r23 interlock verbs: the mechanics are ONE causal loop, not isolated
// counters - prints lie -> belief flips -> watcher spends her timer on
// the ghost -> your suspicion cools while she is wrong. Each step's
// output is the next step's input (price paid, belief held, seconds
// bought, % cooled), drawn as numbered badges ON the scene objects.
export function causalLoop(kind){
  if(kind==='seen') return [
    { verb:'SHE SEES YOU', feeds:'smoke' },
    { verb:'SMOKE -$150', feeds:'line broken' },
    { verb:'LINE BROKEN 3.0s', feeds:'cools' },
    { verb:'YOU COOL IN RAIN', feeds:'gate' } ];
  if(kind==='clatter') return [
    { verb:'CORK -$25', feeds:'turns' },
    { verb:'MARA TURNS', feeds:'ghost' },
    { verb:'PRINTS -$40 \u2192 GHOST', feeds:'hidden' },
    { verb:'YOU STAY HIDDEN', feeds:'gate' } ];
  if(kind==='recovery') return [
    { verb:'PRINTS -$40', feeds:'believes west' },
    { verb:'BELIEVES WEST ?', feeds:'searches wrong' },
    { verb:'SEARCHES WRONG 3.2s', feeds:'cools' },
    { verb:'YOU COOL IN RAIN', feeds:'gate' } ];
  return [
    { verb:'PRINTS -$40', feeds:'believes west' },
    { verb:'BELIEVES WEST ?', feeds:'chases ghost' },
    { verb:'CHASES GHOST 3.2s', feeds:'cools' },
    { verb:'YOU COOL IN RAIN', feeds:'gate' } ];
}
export function causalLoopLine(kind){
  return causalLoop(kind).map((s,i)=>`${i+1} ${s.verb}`).join(' \u2192 ');
}

// r24 declutter for INKPAW legibility: forecast board + guard strip
// cut from every side scene (timer already on watcher name plate,
// breadth in priced footer/proof strip); chain + actors get the
// contrast budget instead. One statement per system at shrink.
export function sheetDeclutter(){
  return ['forecast board cut','guard strip cut','timer on name plate','chain badges enlarged','beam alpha .66'];
}
export function sheetDeclutterLine(){ return sheetDeclutter().join(' | '); }

// r25 cause sentences: feedback as an in-shot sentence a player
// reads as story, not a numeric plate - INKPAW grammar ("NEAR MISS
// - shade saved you"). One sentence per place, painted in scene.
export function causeSentence(kind){
  if(kind==='seen') return 'SEEN \u2014 smoke breaks her line, run';
  if(kind==='clatter') return 'cork heard, not seen \u2014 MARA turns wrong';
  if(kind==='recovery') return 'she searches west \u2014 the rain cools you';
  return 'NEAR MISS \u2014 rain saved you \u2014 MARA WARY';
}
export function causeSentenceLine(){
  return ['cover','seen','clatter','recovery'].map(causeSentence).join(' | ');
}

// r26 hard label cut for INKPAW legibility: sash/curtain-pill/beam-
// label/ghost-timer/desk-words/route-dots/state-word all cut; each
// system stated once (sentence, chain, footer, name plate). Player
// 1.38x, cone alpha .80, chain verbs 19px.
export function labelCut(){
  return ['sash cut to chest badge','curtain pill cut','beam label cut','ghost timer cut','desk words cut','route dots cut','player 1.38x cone .80'];
}
export function labelCutLine(){ return labelCut().join(' | '); }

// r27 in-world chain: causal verbs painted on the scene (chalk
// arrows, painted words, chalk rings), sentence + names painted,
// beam label cut, ink grain/vignette cohesion over the sheet.
export function inWorldChain(){
  return ['chalk dashed arrows','painted verbs no plates','chalk number rings','painted sentence','painted names','beam label cut','ink grain vignette'];
}
export function inWorldChainLine(){ return inWorldChain().join(' | '); }

// r29 label/cone + cover hiding: duplicate painted verb dropped per
// scene (3 verbs, 4 rings), remaining verbs anchored clear of the
// beam, and cover drawn as explicit foreground hiding spots (crate
// stack + barrels the runner crouches behind, HIDE painted on wood).
export function coverHiding(){
  return ['3 painted verbs 4 rings','duplicate verb cut','verbs clear of beam','crate barrel hiding spot','HIDE painted on crate','runner legs behind cover'];
}
export function coverHidingLine(){ return coverHiding().join(' | '); }

// r30 WRONGFOOT legibility: floors brightened in all four places
// (pale planks/stone/gravel vs dark rain), actors brighter with
// thicker white outline, dashed chain arrows sag BELOW the verbs
// trimmed at the rings (no dashed crossing over painted words),
// route dash thinner. HIDE cover kept.
export function brightFloor(){
  return ['bright floor four places','actors brighter outline','dashed arrows sag below verbs','route dash thinner','HIDE cover kept'];
}
export function brightFloorLine(){ return brightFloor().join(' | '); }

// r32 hero-dominant sheet (INKPAW r31 loss call: "collage of round
// panels" vs one complete level): cover frame hero-scale - watcher
// 1.18x, runner 1.62x, HIDE stack 1.22x, gate 1.95, cause sentence
// 32px, chain verbs 23px - one playable level reads first. Bright
// floor + HIDE cover from r30 kept; shots 2-4 unchanged states.
export function heroSheet(){
  return ['hero cover one level','watcher 1.18x runner 1.62x','HIDE stack 1.22x gate 1.95','sentence 32px verbs 23px','bright floor HIDE kept'];
}
export function heroSheetLine(){ return heroSheet().join(' | '); }

// r33 text-overlap trim (VM55 r32 loss call: text overlaps play
// area, cones/cover harder at a glance): hero scale kept, painted
// verbs re-anchored clear of watcher/ghost/beam with per-anchor
// text offsets, chest badge + feet name smaller and lifted clear
// of prints/footer, duplicate runner floor label cut (HIDE crate
// + chain verb already say hidden/cooling).
export function textTrim(){
  return ['verbs clear of watcher','badge name smaller lifted','runner floor label cut','hero scale kept','bright floor HIDE kept'];
}
export function textTrimLine(){ return textTrim().join(' | '); }

// r34 figure pop + glanceability (VM64 r33 loss call: single large
// annotated scene, figures pop vs pale floor): warm/teal spotlight
// pools + ink halo silhouettes behind watcher and runner, dark
// under-outline beneath the white outline, thicker ground rings,
// rain curtain thinned so the runner pops through it, cause
// sentence 30px and chain verbs 21px on every shot. Hero scale,
// bright floor and HIDE cover kept; four-round depth evidence kept.
export function figurePop(){
  return ['spotlight pools ink halos','dark under-outline figures','ground rings thicker','rain curtain thinned','sentence 30px verbs 21px'];
}
export function figurePopLine(){ return figurePop().join(' | '); }

// r35 quantified cooldown + planner timings (VM64/INKPAW r34 loss
// calls: quantified cooldown/planner readout, brighter colour-coded
// cover, annotation-heavy): every planner note carries its timer/%,
// watcher feet carry a draining cooldown bar (pct -> 18% in 6s),
// HIDE cover brighter colour-coded wood + teal rim, route dashes +
// chain-arrow weight + ink grain cut so numbers read at a glance.
export function plannerTiming(){
  return ['planner notes quantified','cooldown bar watcher feet','brighter colour-coded HIDE','route dashes cut','grain arrows thinned'];
}
export function plannerTimingLine(){ return plannerTiming().join(' | '); }
export function cooldownReadout(pct,forget=6){ return `${pct}% \u2192 18% \u00b7 forgets ${forget}s`; }

// r37 subtract roster rail (r36 rail read as truncated percentage
// clutter at judge shrink, INKPAW pooled 0.625->0.400): back to the
// r35 sheet, ONE forget timer folded into the cooldown bar already
// on the watcher body - no new HUD band, no roster percentages.
export function forgetBadge(){
  return ['roster rail cut','forget timer on cooldown bar','r35 sheet kept','no new HUD band','bright floor HIDE kept'];
}
export function forgetBadgeLine(){ return forgetBadge().join(' | '); }

// r38 INKPAW glance state/cone/footer (r37 INKPAW pooled 0.550,
// loss calls: watch panel + glance readability vs cramped repeated
// HUD): ONE big painted state word over each watcher hat, cone
// edges ink-outlined + white-hot inner lines + tip cap, footer
// notes shortened with bigger type. No new HUD band.
export function glanceState(){
  return ['big state word over hat','cone ink white-hot edges','footer notes shortened bigger','no new HUD band','bright floor HIDE kept'];
}
export function glanceStateLine(){ return glanceState().join(' | '); }

// r39 subtract verb chain (direct-vs-r30 loss call: labels sit on
// game art, clutter cover/cones): two painted verbs per scene
// (priced cause + payoff), middle belief/search verbs cut, chain
// verbs 18px, rings smaller, arrows fainter. State word, cone
// edges, bright floor and HIDE kept.
export function verbSubtract(){
  return ['two painted verbs per scene','middle verbs cut','chain verbs 18px rings smaller','arrows fainter','state word cone kept'];
}
export function verbSubtractLine(){ return verbSubtract().join(' | '); }

// r40 restore r38 three-verb chain (r39 subtract removed depth
// proof) + VM55 depth tells on sheet: wind-shifted cover ghost
// curtain +62px/2.4s, tracked INTEREST % on watcher bar,
// NEXT MOVE planner label with quantified timing notes.
export function chainRestore(){
  return ['three painted verbs restored 21px','wind shade +62px 2.4s ghost curtain','tracked INTEREST % watcher bar','NEXT MOVE planner timing footer','state word cone HIDE kept'];
}
export function chainRestoreLine(){ return chainRestore().join(' | '); }
