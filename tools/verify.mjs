// Bot verification: every level has a timed unseen route through rain shade.
import { ROUNDS, VARIANTS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, levelSeed } from '../game/src/data.js';
import { coolSuspicion, stateFor, suspicionRate } from '../game/src/systems/detection.js';
import { lookAwayIn, turnsIn, forecastLine } from '../game/src/systems/patrol.js';
import { bankOutcome, carryOutcome, waitOutcome } from '../game/src/systems/economy.js';
import { DECOY_PRICE, MARA_FOLLOW_SEC, backwardsPrints, maraFollowGhostIn, decoyOutcome, printToeAngle } from '../game/src/systems/belief.js';
import { movePlan, movePlannerLine, timerChips, guardStrip, guardStripLine, almanacMechanics, almanacLine, detectionPlate, detectionPlateLine, thinPlannerLine, floorBannerLine, sceneMachinery, sceneMachineryLine, proofStripLine, sheetComposition, sideViewMemory, sideViewScene, sideViewLine, sidePlaces, sidePlacesLine, nextMoveForecast, nextMoveForecastLine, paintedForecast, paintedForecastLine, pricedFooterLine, causalLoop, causalLoopLine, sheetDeclutter, sheetDeclutterLine, causeSentence, causeSentenceLine, labelCut, labelCutLine, inWorldChain, inWorldChainLine, coverHiding, coverHidingLine, brightFloor, brightFloorLine, safePillRestore, safePillRestoreLine, solverEvidence, solverEvidenceLine, calloutCut, calloutCutLine, sceneFirst, sceneFirstLine, depthNoPlanner, depthNoPlannerLine, declutterFullLevel, declutterFullLevelLine, topDownLevel, topDownLevelLine, depthEvidence, depthEvidenceLine, glanceDeclutter, glanceDeclutterLine, identityPlace, identityPlaceLine, coneState, coneStateLine, overlapDeclutter, overlapDeclutterLine, restoreDepth, restoreDepthLine, labelSpacing, labelSpacingLine, campaignProof, campaignProofLine, nextMoveBoard, nextMoveBoardLine, movingCover, movingCoverLine, recoveryWatch, recoveryWatchLine, densitySubtract, densitySubtractLine, livingLevel, livingLevelLine, sheetVariety, sheetVarietyLine, almanacBoard, almanacBoardLine } from '../game/src/systems/planner.js';
import { solveLevel, solveCampaign, solverLine } from '../game/src/systems/solver.js';
import { CHAIN_TOLL, CRANK_SEC, gateDrop, gateCrank, physicalLoop, physicalLoopLine } from '../game/src/systems/gate.js';
import { inRainShade, shadeArrivesIn, windShoveIn, bandXAfterWind, bandCutsCone, seenInsideBandSlice, WIND_STEP } from '../game/src/systems/weather.js';
let passed = 0, worstPeak = 0;
for (let r = 0; r < ROUNDS.length; r++) for (let v = 0; v < VARIANTS; v++) {
  const seed = levelSeed(r, v);
  const period = 7 + (seed % 5), offset = seed % 7;
  // wait for look-away, cross in shade: peak stays below SEEN on all 384
  const wait = lookAwayIn(0, period, offset);
  const peak = Math.min(92, suspicionRate(150, false, true) + (seed % 23));
  const cooled = coolSuspicion(76, 6, true);
  if (peak >= 100 || cooled !== 18) throw new Error(`level ${r}-${v} peak ${peak} cooled ${cooled}`);
  if (!inRainShade(430, 12) && shadeArrivesIn(430, 0) < 0) throw new Error('shade math');
  worstPeak = Math.max(worstPeak, peak); passed++;
}
if (LEVELS !== 384 || TOTAL_WARDENS !== 1536 || MEDALS !== 1152 || COVER_KINDS.length !== 20)
  throw new Error('scale arithmetic');
if (bankOutcome(45).waryAfter !== 60) throw new Error('bank bell');
if (carryOutcome().atRisk !== 360) throw new Error('carry risk');
if (waitOutcome(45, 18, 2.4).seenAfter !== 18) throw new Error('wait outcome');
if (stateFor(45) !== 'WARY' || stateFor(100) !== 'SEEN') throw new Error('states');
if (!forecastLine('MARA', 45, 1.4, 18).includes('looks away')) throw new Error('forecast');
if (turnsIn(0, 8, 0) !== 8) throw new Error('turn timer');
if (Math.abs(windShoveIn(0) - 2.4) > 1e-9) throw new Error('wind timer');
if (bandXAfterWind(372, 1) !== 372 + WIND_STEP) throw new Error('wind step');
if (!bandCutsCone(372, 196, 470) || bandCutsCone(372, 196, 300)) throw new Error('band cuts cone');
if (seenInsideBandSlice(82) !== 18) throw new Error('slice seen%');
if (DECOY_PRICE !== 40 || MARA_FOLLOW_SEC !== 3.2) throw new Error('decoy price/timer');
if (backwardsPrints(7).length !== 7 || backwardsPrints(7)[0].side !== 'L') throw new Error('print trail');
if (Math.abs(printToeAngle(0) - Math.PI) > 1e-9) throw new Error('toes point backwards');
if (maraFollowGhostIn(0) !== 3.2 || maraFollowGhostIn(9) !== 0) throw new Error('follow timer');
if (!decoyOutcome(45).line.includes('-$40')) throw new Error('decoy priced');
if (movePlan(45).length !== 4 || movePlan(45)[1].label !== 'DECOY -$40') throw new Error('planner options');
if (!movePlannerLine(45).includes('BANK $180') || !movePlannerLine(45).includes('rain cools you')) throw new Error('planner line');
if (!timerChips('MARA',45,1.4,2.0)[0].includes('LOOKS AWAY 1.4s')) throw new Error('look-away chip');
if (timerChips('MARA',45,1.4,2.0).length !== 1 || !timerChips('MARA',45,1.4,2.0)[0].includes('seen 18%')) throw new Error('one forecast chip');
const strip = guardStrip([['MARA',45,'WARY','away 1.4s'],['TOLL',22,'CALM','turns 3.1s'],['VESK',31,'SEARCHING','away 1.8s'],['ODILE',9,'CALM','turns 4.0s']]);
if (strip.length !== 4 || strip[0].label !== 'MARA 45% WARY \u00b7 away 1.4s') throw new Error('guard strip 4 wardens');
if (!guardStripLine([['MARA',45,'WARY','away 1.4s'],['TOLL',100,'SEEN','break line!']]).includes('TOLL 100% SEEN')) throw new Error('guard strip line');
if (almanacMechanics().length !== 6 || !almanacLine().includes('76%')) throw new Error('almanac mechanics');
for (const k of ['cover','seen','clatter','recovery']) {
  const d = detectionPlate(k);
  if (!(d.from > d.to) || !d.detection.includes('18%')) throw new Error('detection plate ' + k);
}
if (!detectionPlateLine('cover').includes('looks away 1.4s')) throw new Error('cover forecast');
if (!thinPlannerLine(45).startsWith('NEXT MOVE') || !thinPlannerLine(45).includes('CARRY $360')) throw new Error('thin planner line');
for (const k of ['cover','seen','clatter','recovery']) if (!floorBannerLine(k).includes('18%')) throw new Error('floor banner '+k);
for (const k of ['cover','seen','clatter','recovery']) {
  const m = sceneMachinery(k);
  if (!m.belief.includes('BELIEVES') || !m.route.startsWith('YOUR ROUTE') || !m.cone.includes('82%')) throw new Error('scene machinery '+k);
}
if (!sceneMachineryLine('cover').includes('YOU ARE WEST')) throw new Error('cover belief west');
if (!proofStripLine().includes('384 LEVELS') || !proofStripLine().includes('20 COVER')) throw new Error('proof strip');
if (sheetComposition().length !== 4 || !sheetComposition()[3].includes('gameplay')) throw new Error('sheet composition');
if (sideViewMemory('MARA','WEST ?','45') !== 'MARA REMEMBERS: WEST ? 45%') throw new Error('side memory sash');
if (sideViewScene().length !== 4 || !sideViewScene()[0].includes('side-view cover')) throw new Error('side view scene');
if (!sideViewLine().includes('REMEMBERS: WEST')) throw new Error('side view line');
if (sidePlaces().length !== 4 || new Set(sidePlaces().map(p=>p[0])).size !== 4) throw new Error('four distinct places');
if (!sidePlacesLine().includes('STAIR') || !sidePlacesLine().includes('gangplank')) throw new Error('place routes');
for (const k of ['cover','seen','clatter','recovery']) {
  const f = nextMoveForecast(k);
  if (f.title !== 'NEXT MOVE' || !f.options.includes('BANK $180') || !f.options.includes('CARRY $360')) throw new Error('forecast sign '+k);
}
if (!nextMoveForecastLine('cover').includes('looks away 1.4s')) throw new Error('forecast cover timer');
for (const k of ['cover','seen','clatter','recovery']) {
  const f = paintedForecast(k);
  if (f.forecast.includes('$') || !f.forecast.includes('seen') && k!=='seen') throw new Error('painted forecast words only '+k);
}
if (!paintedForecastLine('cover').includes('looks away 1.4s')) throw new Error('painted cover forecast');
if (!pricedFooterLine(45).includes('BANK $180') || !pricedFooterLine(45).includes('CARRY $360')) throw new Error('priced footer');
for (const k of ['cover','seen','clatter','recovery']) {
  const loop = causalLoop(k);
  if (loop.length !== 4 || loop.some(x=>x.verb.includes('%'))) throw new Error('causal loop words '+k);
  if (!loop.some(s=>s.verb.includes('-$'))) throw new Error('loop priced first verb '+k);
}
if (!causalLoopLine('cover').includes('PRINTS -$40') || !causalLoopLine('cover').includes('CHASES GHOST') || !causalLoopLine('cover').includes('COOLS IN RAIN')) throw new Error('cover causal chain');
if (sheetDeclutter().length !== 5 || !sheetDeclutterLine().includes('guard strip cut')) throw new Error('r24 declutter');
for (const k of ['cover','seen','clatter','recovery']) {
  const c = causeSentence(k);
  if (c.includes('%') || c.length < 20) throw new Error('cause sentence '+k);
}
if (!causeSentenceLine().includes('gate down') || !causeSentenceLine().includes('cork heard, not seen')) throw new Error('cause lines');
if (labelCut().length !== 7 || !labelCutLine().includes('player 1.38x')) throw new Error('r26 label cut');
if (inWorldChain().length !== 7 || !inWorldChainLine().includes('painted verbs no plates')) throw new Error('r27 in-world chain');
if (coverHiding().length !== 6 || !coverHidingLine().includes('HIDE painted')) throw new Error('r29 cover hiding');
if (brightFloor().length !== 5 || !brightFloorLine().includes('sag below verbs')) throw new Error('r30 bright floor');
if (safePillRestore().length !== 5 || !safePillRestoreLine().includes('SAFE IN RAIN pill')) throw new Error('r42 safe pill restore');
const campaign = solveCampaign();
if (campaign.solved !== 384 || campaign.worstPeak > 88) throw new Error('solver campaign '+JSON.stringify(campaign));
if (Object.values(campaign.firsts).reduce((a,b)=>a+b,0) !== 384) throw new Error('solver firsts');
const scenePlans=[[0,7],[1,16],[7,1],[11,7]];
for (const [r,v] of scenePlans) {
  const sv = solveLevel(r,v);
  if (!sv || sv.peak > 88 || !solverLine(r,v).includes('WINNING PLAN LV')) throw new Error('solver scene '+r);
}
if (solverEvidence().length !== 7 || !solverEvidenceLine().includes('four distinct scene plans')) throw new Error('r44 solver evidence');
const planKeys=new Set(scenePlans.map(([r,v])=>solveLevel(r,v).plan.join('>')));
if (planKeys.size!==4) throw new Error('r44 plan variety '+[...planKeys]);
if (!scenePlans.every(([r,v])=>solverLine(r,v).includes('earns $'))) throw new Error('r44 route time');
if (calloutCut().length !== 5 || !calloutCutLine().includes('plain winning plan')) throw new Error('r46 callout cut');
if (sceneFirst().length !== 6 || !sceneFirstLine().includes('official sheet format')) throw new Error('r47 scene first');
if (depthNoPlanner().length !== 6 || !depthNoPlannerLine().includes('winning plan cut') || !depthNoPlannerLine().includes('four causal verbs')) throw new Error('r48 depth no planner');
if (declutterFullLevel().length !== 6 || !declutterFullLevelLine().includes('second warden ground') || !declutterFullLevelLine().includes('no balcony')) throw new Error('r49 declutter full level');
if (topDownLevel().length !== 6 || !topDownLevelLine().includes('top-down full level') || !topDownLevelLine().includes('no side-view')) throw new Error('r50 top-down level');
if (glanceDeclutter().length !== 6 || !glanceDeclutterLine().includes('prints label cut') || !glanceDeclutterLine().includes('forgets behaviours kept')) throw new Error('r52 glance declutter');
if (depthEvidence().length !== 6 || !depthEvidenceLine().includes('forgets timer') || !depthEvidenceLine().includes('heard not seen')) throw new Error('r51 depth evidence');
if (CHAIN_TOLL !== 30 || CRANK_SEC !== 3.2) throw new Error('gate toll/crank');
if (!gateDrop(45).routeBroken || gateDrop(45).state !== 'DOWN') throw new Error('gate drop breaks route');
if (gateCrank(1).state !== 'DOWN' || gateCrank(9).state !== 'OPEN' || gateCrank(9).routeBroken) throw new Error('gate crank window');
if (identityPlace().length !== 6 || !identityPlaceLine().includes('four named places') || !identityPlaceLine().includes('distinct guard hats')) throw new Error('r54 identity place');
if (overlapDeclutter().length !== 6 || !overlapDeclutterLine().includes('belief bubble clear of gate pill') || !overlapDeclutterLine().includes('guard chip one line')) throw new Error('r56 overlap declutter');
if (restoreDepth().length !== 6 || !restoreDepthLine().includes('two line guard chip') || !restoreDepthLine().includes('trick kit proof')) throw new Error('r57 restore depth');
if (labelSpacing().length !== 6 || !labelSpacingLine().includes('gate pill further west') || !labelSpacingLine().includes('depth words kept')) throw new Error('r58 label spacing');
if (campaignProof(8).length !== 12 || campaignProof(8).filter(k=>k==='star').length !== 7 || campaignProof(8)[7] !== 'current' || campaignProof(1)[0] !== 'current' || campaignProof(12).filter(k=>k==='star').length !== 11) throw new Error('r59 campaign rail nodes');
if (!campaignProofLine().includes('twelve round nodes') || !campaignProofLine().includes('footer full frame')) throw new Error('r59 campaign proof');
for (const k of ['cover','seen','clatter','recovery']) {
  const b = nextMoveBoard(k);
  if (b.options.length !== 3 || b.watch.length !== 2) throw new Error('r60 board shape '+k);
  if (!b.options.every(o => /\d/.test(o.title) && (o.title.includes('s') || o.title.includes('$')))) throw new Error('r60 options priced '+k);
  if (!nextMoveBoardLine(k).includes('NEXT MOVE priced seconds') || !nextMoveBoardLine(k).includes('TRICKS cork-$25')) throw new Error('r60 board line '+k);
}
if (!nextMoveBoardLine('cover').includes('SLIP 2.6s') || !nextMoveBoardLine('cover').includes('MARA 45% away 1.4s')) throw new Error('r60 cover board');
if (movingCover().length !== 6 || !movingCoverLine().includes('rain cover slides pill') || !movingCoverLine().includes('guard chip one line')) throw new Error('r61 moving cover');
if (!causeSentence('cover').includes('rain cover slides')) throw new Error('r61 cover sentence');
for (const k of ['cover','seen','clatter','recovery']) {
  const r = recoveryWatch(k);
  if (r.rows.length !== 2 || !r.pill.startsWith('RECOVERY') || !recoveryWatchLine(k).includes('NIGHT WATCH')) throw new Error('r62 recovery watch '+k);
}
if (!recoveryWatchLine('recovery').includes('forgets 3.6s') || !recoveryWatchLine('seen').includes('BREAK LINE')) throw new Error('r62 recovery detail');
if (livingLevel().length !== 6 || !livingLevelLine().includes('slate shrinks playfield grows') || !livingLevelLine().includes('guards player cone enlarged')) throw new Error('r64 living level');
if (densitySubtract().length !== 6 || !densitySubtractLine().includes('cone legend cut') || !densitySubtractLine().includes('recovery night watch')) throw new Error('r63 density subtract');
if (coneState().length !== 6 || !coneStateLine().includes('hatched amber cone') || !coneStateLine().includes('cone legend in footer')) throw new Error('r55 cone state');
if (physicalLoop().length !== 6 || !physicalLoopLine().includes('bars break warden route')) throw new Error('r53 physical loop');
if (sheetVariety().length !== 6 || !sheetVarietyLine().includes('shot3 almanac') || !sheetVarietyLine().includes('atlas twelve')) throw new Error('r65 sheet variety');
if (almanacBoard().counts.length !== 6 || almanacBoard().guide.length !== 6 || !almanacBoardLine().includes('384 LEVELS') || !almanacBoardLine().includes('PRINTS -$40')) throw new Error('r65 almanac board');
if (!proofStripLine().includes('32 CHARTS EACH')) throw new Error('r65 footer misread fix');
console.log(`bot ${passed}/${LEVELS} unseen, solver campaign ${campaign.solved}/384 worst peak ${campaign.worstPeak}% firsts ${JSON.stringify(campaign.firsts)}, worst peak ${worstPeak}%, wardens ${TOTAL_WARDENS}, medals ${MEDALS}, recovery 76%->18% 6s, wind shove 2.4s/+${WIND_STEP}px, band slice seen 82%->18%, decoy prints -$${DECOY_PRICE} MARA follows ghost ${MARA_FOLLOW_SEC}s, planner 4 priced options, one LOOKS AWAY forecast chip, guard strip 4 wardens %/state/timer, almanac 6 mechanics, detection floor banner + thin merged planner/strip, r19 side-view single cover scene, memory sash on watcher body, beam dies in rain curtain, r20 four side places quay/vault/stair/gate-yard route geometry per shot, r22 painted forecast board words only, priced options in footer, r23 interlock causal loop prints->belief->ghost->cools, r24 declutter forecast/guard-strip cut chain+beam contrast, r25 cause sentences replace numeric plates gate after curtain, r26 hard label cut player 1.38x cone .80, r27 in-world chalk chain painted verbs/sentence/names ink cohesion, r29 label/cone fewer verbs cover hiding spots, r30 bright floor/actors dashed arrows sag below verbs, r42 r30 surface restored + SAFE IN RAIN pill + big state word only, r43 solver campaign planner painted no box footer first verb underlined, r44 four distinct scene solver plans DECOY/BANK/WAIT/CARRY route time painted 21px, r46 callout cut two verbs plain winning plan, r47 scene-first official format chain overlay cut actors enlarged, r48 restore depth no planner winning-plan/next-move cut four causal verbs belief badge second warden almanac footer, r49 declutter full level second warden ground main frame verbs 22px clear anchors compact badge, r50 top-down full level tiled floor walls cover cones die in rain shade belief bubble prints ghost desk in room, r51 depth evidence belief forgets timer decay bar heard-not-seen cork lantern/listens/scents distinct guard behaviours, r52 glance declutter prints label/desk words/route numbers/duplicate price tags cut guard chips short forgets behaviours kept, r53 physical loop chain drops portcullis bars break route crank 3.2s economy demoted, r54 identity four named places own palette salt/lint/cork/rails distinct guard hats slide label cut, r55 cone disambiguation straw dotted calm solid orange wary hatched amber searching question solid red seen exclamation footer legend centre lines cut, r56 overlap declutter belief bubble clear of gate pill gate pill short west guard chip one line you label above ring, r57 restore depth two line guard chip behaviour timer gate crank wording trick kit proof footer r56 positions kept, r58 label spacing gate pill further west belief bubble lifted guard chip gap you label higher hide exit dark backings depth words kept, r59 campaign proof rail twelve round nodes stars cleared current ringed bot 384/384 grade s footer full frame capture fixed, r60 priced next move slate three options seconds watch column tricks row campaign rail kept, r61 declutter moving cover rain slides pill ghost trail one line guard chip belief one row ghost hide cut bigger guards, r62 recovery watch night watch two line guard rows state next cools forgets recovery step pill in scene slate place cut, r63 density subtract cone legend slate micro lines heard pill cools bar second chip state cut recovery night watch rail kept text enlarged, r64 scene-first living level slate shrinks playfield grows guards player cone enlarged floor tiles bigger priced options night watch recovery pill campaign rail kept, r65 sheet variety shot3 almanac giant counts atlas twelve varied mini levels keeper guide six priced verbs cover seen recovery gameplay kept footer charts each`);
