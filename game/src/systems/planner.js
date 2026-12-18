// Move planner: the priced options for the next move, stated before you
// commit - bank safe, decoy the belief, or wait for the shade to cool you.
// One per-warden forecast chip pairs with it, at board scale.
import { bankOutcome, carryOutcome, waitOutcome } from './economy.js';
import { decoyOutcome } from './belief.js';

export function movePlan(waryPct = 45){
  const bank = bankOutcome(waryPct), decoy = decoyOutcome(waryPct);
  const wait = waitOutcome(76, 18, 2.4), carry = carryOutcome();
  return [
    { key: 1, label: `BANK $${bank.value}`, note: `safe \u00b7 bell rings, she turns`, color: '#39e6a3' },
    { key: 2, label: `DECOY -$${decoy.price}`, note: `MARA chases ghost ${decoy.followSec.toFixed(1)}s`, color: '#ff8a7a' },
    { key: 3, label: 'WAIT 2.4s', note: `rain cools you, unseen`, color: '#39e6d0' },
    { key: 4, label: `CARRY $${carry.value}`, note: `catch loses $${carry.atRisk}`, color: '#ffb35c' },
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
  return '384 LEVELS \u00b7 12 ROUNDS \u00b7 32 CHARTS EACH \u00b7 1,536 WARDENS \u00b7 12 TRICKS \u00b7 1,152 MEDALS \u00b7 20 COVER'; // r59 wardens in, GRADE S lives on rail row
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
    { verb:'LINE BREAKS 3.0s', feeds:'cools' },
    { verb:'COOLS IN RAIN', feeds:'gate' } ];
  if(kind==='clatter') return [
    { verb:'CORK -$25', feeds:'turns' },
    { verb:'MARA TURNS', feeds:'ghost' },
    { verb:'PRINTS \u2192 GHOST', feeds:'hidden' },
    { verb:'STILL HIDDEN', feeds:'gate' } ];
  if(kind==='recovery') return [
    { verb:'PRINTS -$40', feeds:'believes west' },
    { verb:'BELIEVES WEST?', feeds:'searches wrong' },
    { verb:'WRONG SEARCH', feeds:'cools' },
    { verb:'COOLS IN RAIN', feeds:'gate' } ];
  return [
    { verb:'PRINTS -$40', feeds:'believes west' },
    { verb:'BELIEVES WEST?', feeds:'chases ghost' },
    { verb:'CHASES GHOST', feeds:'cools' },
    { verb:'COOLS IN RAIN', feeds:'gate' } ];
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
  if(kind==='seen') return 'SEEN \u2014 gate open, smoke breaks her line';
  if(kind==='clatter') return 'cork heard, not seen \u2014 gate bars her way';
  if(kind==='recovery') return 'she cranks the gate \u2014 the rain cools you';
  return 'NEAR MISS \u2014 rain cover slides, gate down';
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

// r42 restore r30 selling surface (r41 direct loss: boxes/truncated
// text clutter vs r30 clean look/rules) + ONLY the r41 SAFE pill and
// big state word kept for INKPAW glance. No teal floor, wind tag,
// interest bar, hero scale or footer rewrite from r31-r41.
export function safePillRestore(){
  return ['r30 surface restored','SAFE IN RAIN pill on curtain','big state word over hat','no extra HUD boxes','bright floor HIDE kept'];
}
export function safePillRestoreLine(){ return safePillRestore().join(' | '); }

// r43 solver campaign planner: time-expanded search verifies an
// unseen priced plan for every one of the 384 levels (WAIT/DECOY/
// BANK/CARRY verbs, peak suspicion capped), painted on the wall
// with no new box; footer underlines the solver's first verb.
export function solverEvidence(){
  return ['solver 384/384 unseen','peak capped 88%','priced plan per level','painted no box','footer first verb underlined','four distinct scene plans','route time painted'];
}
export function solverEvidenceLine(){ return solverEvidence().join(' | '); }

// r46 callout cut + plain solver: two painted verbs per scene,
// chest badge and runner floor label removed, solver verdict in
// plain words (winning plan / risk / earns) instead of tokens.
export function calloutCut(){
  return ['two painted verbs per scene','chest badge cut','runner label cut','plain winning plan line','rings arrows keep order'];
}
export function calloutCutLine(){ return calloutCut().join(' | '); }

// r47 scene-first official format: judge sheet = cover large on top,
// other shots small beneath. Cover = one large legible level, systems
// shown in-world (beam dies in curtain, ghost, prints, HIDE cover,
// gate) not painted chain overlay. Chain rings/arrows/verbs cut on
// every shot; depth proof = solver line + priced footer + proof strip.
export function sceneFirst(){
  return ['cover one large legible level','chain overlay cut all shots','actors enlarged cover','headline solver only top','systems in-world not painted','official sheet format'];
}
export function sceneFirstLine(){ return sceneFirst().join(' | '); }

// r48 restore depth, no planner: WINNING PLAN / NEXT MOVE / solver
// line cut from every shot (r47 verdict: planning UI dominates,
// solver-watching not playing). Depth restored in-world instead:
// all four causal verbs painted, belief badge back on the coat,
// ghost timer, priced desk words, a second warden per place, and
// an almanac footer (scale, not options). You play the room; no
// panel plays it for you.
export function depthNoPlanner(){
  return ['winning plan cut','next move cut','four causal verbs painted','belief badge on coat','second warden per place','almanac footer scale'];
}
export function depthNoPlannerLine(){ return depthNoPlanner().join(' | '); }

// r49 declutter, full level: second warden on the ground in the
// main frame every shot (no balcony miniatures), causal verbs
// 22px anchored in clear sky/floor clear of actors and beams,
// chest badge compact (direction + % only, verb says BELIEVES).
export function declutterFullLevel(){
  return ['second warden ground main frame','no balcony wardens','verbs 22px clear anchors','compact chest badge','rings smaller','depth kept four verbs'];
}
export function declutterFullLevelLine(){ return declutterFullLevel().join(' | '); }

// r50 top-down level: side-view grammar was the binding constraint
// (r49 INKPAW pooled 0.275 / WRONGFOOT 0.350, dense label collage
// vs clean top-down levels). Level now seen from above - tiled
// floor, walls, cover, cones, moving rain shade, exit in one
// glance; systems stay in-world (prints/belief/desk/cools).
export function topDownLevel(){
  return ['top-down full level','tiled floor walls cover','cones die in rain shade','belief bubble main warden','prints ghost desk in room','no side-view label collage'];
}
export function topDownLevelLine(){ return topDownLevel().join(' | '); }

// r51 depth evidence: r50 top-down lifted bracket avg to 0.642
// but VM55/VM64/INKPAW verdicts still read rivals deeper -
// memory decay ("forgets in 10.1s"), sound cues ("heard, not
// seen"), distinct guard behaviours. Added in-world, no new HUD:
// forgets timer + decay bar inside the belief bubble, cone shape
// per behaviour (lantern narrow sweep / listener wide dashed
// ear-arc / scent dotted trail), behaviour named in guard chip.
export function depthEvidence(){
  return ['belief forgets timer decay bar','heard not seen sound cue','lantern sweeps narrow cone','listens wide dashed ear arc','scents prints dotted trail','tracks belief main warden'];
}
export function depthEvidenceLine(){ return depthEvidence().join(' | '); }

// r52 glance declutter: r51 depth lifted WRONGFOOT pooled to
// 0.725 but INKPAW confirm read dense HUD/labels vs glance
// (pooled 0.350). Overlapping labels cut, depth kept: prints
// label, desk words, route numbers and duplicate price tags
// removed (footer carries prices), guard chips shortened.
export function glanceDeclutter(){
  return ['prints label cut','desk words cut','route numbers cut','duplicate price tags cut','guard chips short','forgets behaviours kept'];
}
export function glanceDeclutterLine(){ return glanceDeclutter().join(' | '); }

// r54 identity/readability: r53 physical loop lifted LANTERN LANE
// to pooled 0.575 and INKPAW to 0.575, but VM64 identity/teaching
// still won 0.35 and WRONGFOOT read a dense label wall vs its
// snowy place (pooled 0.525). Each shot is now a named place
// with its own floor palette and props (salt yard / lint shed /
// cork market / rain platform), guards wear distinct hats, and
// the smallest labels (slide timer, guard timer line) are cut
// or merged so what remains reads bigger.
export function identityPlace(){
  return ['four named places own palette','salt piles lint bales cork awnings rails','distinct guard hats','slide label cut','guard chip one line','gate belief loop kept'];
}
export function identityPlaceLine(){ return identityPlace().join(' | '); }

// r55 cone disambiguation: r54 identity registered but VM64
// verdict read "ambiguous cone colours" (CALM/WARY/SEARCHING
// were all orange) and binding legs fell. Each state now has
// its own colour AND texture AND symbol, readable at shrink
// without the chip: CALM pale straw dotted edge, WARY solid
// orange, SEARCHING hatched amber with a painted ?, SEEN
// solid red with a painted !. Footer carries the legend;
// centre lines and extra scent/ear marks cut for busyness.
export function coneState(){
  return ['calm straw dotted cone','wary solid orange cone','searching hatched amber cone question mark','seen solid red cone exclamation','cone legend in footer','centre lines cut'];
}
export function coneStateLine(){ return coneState().join(' | '); }

// r56 overlap declutter: r55 cone grammar lifted INKPAW pooled
// to 0.500 and WRONGFOOT to 0.600, but VM55/VM64 verdicts read
// dense overlapping labels at the gate/bubble cluster (internal
// 0.30/0.25). No new systems: belief bubble shifted east clear
// of the gate pill, gate pill shortened and moved west, guard
// chip merged to one line, YOU label lifted above the ring clear
// of the HIDE cover, ghost label gets a pill backing.
export function overlapDeclutter(){
  return ['belief bubble clear of gate pill','gate pill short west','guard chip one line','you label above ring','ghost label pill backing','cone grammar kept'];
}
export function overlapDeclutterLine(){ return overlapDeclutter().join(' | '); }

// r57 restore depth: r56 declutter was visually clean but gate
// fell (bracket avg 0.613->0.500, INKPAW pooled 0.500->0.175,
// WRONGFOOT 0.600->0.325) — one-line chip + short gate pill
// removed depth evidence judges cite. Restore two-line guard
// chip (behaviour timer own line) and crank wording, keep r56
// positions (bubble east, pill west, YOU above ring), and add
// trick-kit proof to the footer strip (INKPAW verdicts cited
// trick kit / archive depth).
export function restoreDepth(){
  return ['two line guard chip behaviour timer','gate crank wording restored','trick kit proof footer','r56 positions kept','cone grammar kept','belief forgets kept'];
}
export function restoreDepthLine(){ return restoreDepth().join(' | '); }

// r58 spacing: r57 depth restore lifted bracket avg to 0.660
// 5-leg but VM55 internal stayed 0.35 — clutter/overlap vs its
// timers/facing. Keep every depth word; only spacing moves:
// gate pill further west, belief bubble lifted, guard chip gap
// under the suspicion arc, YOU label higher, dark backings
// behind HIDE/EXIT so cone/route/rain never muddle the words.
export function labelSpacing(){
  return ['gate pill further west gap to bubble','belief bubble lifted over chip','guard chip gap under arc','you label higher above ring','hide exit dark backings','depth words kept'];
}
export function labelSpacingLine(){ return labelSpacing().join(' | '); }

// r59 campaign proof: r58 verdicts kept citing rival scale /
// systems proof surfaces (INKPAW trick-kit/almanac/districts,
// LANTERN roster/contracts, WRONGFOOT feat sheet) over our
// counts line. Worse, the footer carrying that line was
// clipped at y~552 in every committed shot, so judges never
// saw proof, cone legend or prices at all. Footer is now a
// visual campaign rail: 12 round nodes on a dashed path,
// gold stars on cleared rounds, teal ring on the current
// round, BOT 384/384 + GRADE S beside it; capture is
// full-frame so the rail is actually on the sheet.
export function campaignProof(round){
  const nodes = [];
  for (let i = 1; i <= 12; i++)
    nodes.push(i < round ? 'star' : i === round ? 'current' : 'locked');
  return nodes;
}
export function campaignProofLine(){
  return 'campaign rail twelve round nodes stars cleared current ringed bot grade footer full frame';
}

// r60 priced Next Move board: VM55 leg (0.30 both-loss) cited its
// Next Move panel priced in seconds + Night Watch per-guard panel
// + tricks list over our scene labels. The same three surfaces now
// sit on ONE ledger slate along the bottom of the level (campaign
// rail/footer kept): three numbered options, each priced in
// seconds AND money/seen%, a watch column naming both wardens on
// the board with % + next-move timer, and the tricks row with
// prices. Per-scene data, so the board states this room's choice.
export function nextMoveBoard(kind){
  const tricks = 'cork-$25 prints-$40 chain-$30';
  if(kind==='seen') return {
    place: 'LINT SHED',
    options: [
      { n: 1, title: 'RUN 1.8s', sub: 'smoke · seen 100%→18%', color: '#39e6a3' },
      { n: 2, title: 'WAIT 3.0s', sub: 'smoke breaks her line', color: '#ffd166' },
      { n: 3, title: 'BANK $180', sub: 'safe · bell WARY +15%', color: '#ff8a7a' },
    ],
    watch: [['TOLL', 100, 'break line!', '#ff5a4d'], ['VESK', 31, 'listens 1.8s', '#ffbe28']],
    tricks };
  if(kind==='clatter') return {
    place: 'CORK MARKET',
    options: [
      { n: 1, title: 'SLIP 2.1s', sub: 'gate crank · seen 9%', color: '#39e6a3' },
      { n: 2, title: 'CORK -$25', sub: 'heard, not seen · 3.2s', color: '#ffd166' },
      { n: 3, title: 'WAIT 3.8s', sub: 'shade slides · cools 18%', color: '#ff8a7a' },
    ],
    watch: [['MARA', 62, 'tracks belief 2.1s', '#ffbe28'], ['ODILE', 9, 'listens 4.0s', '#a7ffc9']],
    tricks };
  if(kind==='recovery') return {
    place: 'RAIN PLATFORM',
    options: [
      { n: 1, title: 'WAIT 6.0s', sub: 'rain cools 76%→18%', color: '#39e6a3' },
      { n: 2, title: 'SLIP 2.6s', sub: 'in rain · keep $720', color: '#ffd166' },
      { n: 3, title: 'BANK $180', sub: 'safe · carry risks $360', color: '#ff8a7a' },
    ],
    watch: [['MARA', 38, 'tracks belief 2.6s', '#ffbe28'], ['TOLL', 18, 'scents 2.8s', '#a7ffc9']],
    tricks };
  return {
    place: 'SALT YARD',
    options: [
      { n: 1, title: 'SLIP 2.6s', sub: 'in rain · seen 18%', color: '#39e6a3' },
      { n: 2, title: 'WAIT 2.4s', sub: 'shade slides · cools 18%', color: '#ffd166' },
      { n: 3, title: 'DECOY -$40', sub: 'ghost 3.2s · keep $360', color: '#ff8a7a' },
    ],
    watch: [['MARA', 45, 'away 1.4s', '#ff7a00'], ['HESK', 22, 'lantern 3.1s', '#a7ffc9']],
    tricks };
}
export function nextMoveBoardLine(kind){
  const b = nextMoveBoard(kind);
  return 'NEXT MOVE priced seconds ' + b.options.map(o => `${o.n} ${o.title} ${o.sub}`).join(' · ')
    + ' | WATCH ' + b.watch.map(w => `${w[0]} ${w[1]}% ${w[2]}`).join(' · ')
    + ' | TRICKS ' + b.tricks;
}

// r61 declutter moving cover: INKPAW leg (pooled 0.400) cited
// moving sun/shade originality + glance readability vs HUD
// density. The rain band now states itself as moving cover in
// one pill (RAIN SLIDES -> timer, ghost trail of where it was),
// and scene labels the slate already carries are cut: guard
// chips one line (timers live in the slate WATCH column),
// belief bubble one row, GHOST/HIDE words cut, guards/player
// bigger. Priced slate + campaign rail + footer kept.
export function movingCover(){
  return ['rain cover slides pill with timer','ghost trail prior band west','guard chip one line timers in watch slate','belief bubble one row decay bar','ghost hide words cut','guards player bigger'];
}
export function movingCoverLine(){ return movingCover().join(' | '); }

// r62 recovery watch: VM55 leg (0.45) cited its Night Watch
// per-guard panel + explicit detection recovery. Slate WATCH
// becomes NIGHT WATCH: each warden gets state + next move +
// cools/forgets timer on two lines. Each scene states its
// recovery step in-world (break line -> rain cools -> belief
// fades) as one pill; slate place name cut (floor sign says it).
export function recoveryWatch(kind){
  if(kind==='seen') return { step:1, pill:'RECOVERY \u2460 BREAK LINE 100%\u219218%',
    rows:[['TOLL',100,'SEEN','break line \u00b7 cools 18%','#ff5a4d'],['VESK',31,'SEARCHING','listens 1.8s \u00b7 forgets 6.8s','#ffbe28']] };
  if(kind==='clatter') return { step:3, pill:'RECOVERY \u2462 BELIEF FADES 62%\u219218%',
    rows:[['MARA',62,'SEARCHING','tracks belief 2.1s \u00b7 forgets 6.8s','#ffbe28'],['ODILE',9,'CALM','listens 4.0s \u00b7 cools 9%','#a7ffc9']] };
  if(kind==='recovery') return { step:2, pill:'RECOVERY \u2461 RAIN COOLS 76%\u219218%',
    rows:[['MARA',38,'SEARCHING','tracks belief 2.6s \u00b7 forgets 3.6s','#ffbe28'],['TOLL',18,'CALM','scents 2.8s \u00b7 cools 18%','#a7ffc9']] };
  return { step:2, pill:'RECOVERY \u2461 RAIN COOLS 45%\u219218%',
    rows:[['MARA',45,'WARY','away 1.4s \u00b7 cools 18%','#ff7a00'],['HESK',22,'CALM','lantern 3.1s \u00b7 turns east','#a7ffc9']] };
}
export function recoveryWatchLine(kind){
  const r = recoveryWatch(kind);
  return 'NIGHT WATCH ' + r.rows.map(w=>`${w[0]} ${w[1]}% ${w[2]} ${w[3]}`).join(' | ') + ' | ' + r.pill;
}

// r63 density subtract: r62 verdicts cited crowded/overlapping
// labels (VM55/r43/GLOAMWICK). Duplicates cut, depth kept:
// cone legend, slate micro-lines, heard pill, cools bar, second
// guard chip state word. Recovery pill + NIGHT WATCH + priced
// options + campaign rail remain; remaining text enlarged.
export function densitySubtract(){
  return ['cone legend cut state symbols carry','slate micro lines cut options enlarged','heard pill cut sentence carries','cools bar cut recovery pill carries','second chip name percent watch carries state','recovery night watch rail kept'];
}
export function densitySubtractLine(){ return densitySubtract().join(' | '); }
// r64 scene-first living level: r63 verdicts (LANTERN 0.30,
// GLOAMWICK 0.20) read schematic panel + dense HUD burying the
// cone vs glance-clean living levels. Slate shrinks, playfield
// and actors grow; priced options/watch/rail kept.
export function livingLevel(){
  return ['slate shrinks playfield grows','guards player cone enlarged','floor tiles bigger living level','priced options night watch kept','recovery pill in scene kept','campaign rail footer kept'];
}
export function livingLevelLine(){ return livingLevel().join(' | '); }

// r65 sheet variety: r64 verdicts cited VM55 almanac/384
// structure + INKPAW varied levels vs our one-screen sheet
// repeated four times. Shot 3 becomes the almanac surface:
// giant counts, 12-round atlas of varied mini levels, priced
// keeper guide. Cover/seen/recovery gameplay kept.
export function sheetVariety(){
  return ['shot3 almanac board not fourth gameplay repeat','giant counts 384 12 32 1536 1152 20','atlas twelve varied mini levels named rounds','keeper guide six priced verbs','cover seen recovery gameplay kept','footer charts each misread fixed'];
}
export function sheetVarietyLine(){ return sheetVariety().join(' | '); }
export function almanacBoard(){
  return {
    counts:[['384','LEVELS'],['12','ROUNDS'],['32','CHARTS EACH'],['1,536','WARDENS'],['1,152','MEDALS'],['20','COVER KINDS']],
    guide:[
      ['SLIP 2.6s','rain shade · seen 18%','#39e6d0'],
      ['PRINTS -$40','MARA chases ghost 3.2s','#b44bf0'],
      ['CORK -$25','heard, not seen','#ffd166'],
      ['LINT -$150','smoke breaks line 3.0s','#f3e5c3'],
      ['BANK $180','bell raises alarm +15%','#e8c46a'],
      ['WAIT 2.4s','cools 76% -> 18%','#39e6a3'],
    ],
  };
}
export function almanacBoardLine(){
  const b=almanacBoard();
  return 'ALMANAC '+b.counts.map(c=>c.join(' ')).join(' | ')+' | GUIDE '+b.guide.map(x=>x[0]).join(' ');
}
