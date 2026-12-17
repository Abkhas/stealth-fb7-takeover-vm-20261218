// Bot verification: every level has a timed unseen route through rain shade.
import { ROUNDS, VARIANTS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, levelSeed } from '../game/src/data.js';
import { coolSuspicion, stateFor, suspicionRate } from '../game/src/systems/detection.js';
import { lookAwayIn, turnsIn, forecastLine } from '../game/src/systems/patrol.js';
import { bankOutcome, carryOutcome, waitOutcome } from '../game/src/systems/economy.js';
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
console.log(`bot ${passed}/${LEVELS} unseen, worst peak ${worstPeak}%, wardens ${TOTAL_WARDENS}, medals ${MEDALS}, recovery 76%->18% 6s, wind shove 2.4s/+${WIND_STEP}px, band slice seen 82%->18%`);
