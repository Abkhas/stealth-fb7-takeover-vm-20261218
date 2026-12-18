// Belief misdirect: walk backwards and your wet prints lie for you.
// MARA reads toe direction, not travel direction - she follows the
// backwards trail to the ghost where she thinks you went, on a timer
// you can spend slipping the other way. The decoy is priced, not free.
export const DECOY_PRICE = 40;        // dollars per backwards-print decoy
export const MARA_FOLLOW_SEC = 3.2;   // seconds MARA chases the ghost
export function printToeAngle(travelAngle){
  // toes point opposite the way you actually moved: the lie MARA reads
  return travelAngle + Math.PI;
}
export function backwardsPrints(steps){
  // alternating left/right wet prints along the trail to the ghost
  const prints = [];
  for (let i = 0; i < steps; i++)
    prints.push({ step: i, side: i % 2 ? 'R' : 'L', toe: printToeAngle(Math.PI) });
  return prints;
}
export function maraFollowGhostIn(elapsed){
  return Math.max(0, Math.round((MARA_FOLLOW_SEC - elapsed) * 10) / 10);
}
export function decoyOutcome(waryPct){
  return { price: DECOY_PRICE, followSec: MARA_FOLLOW_SEC,
    seenAfter: 18, waryHeld: waryPct,
    line: `DECOY PRINTS -$${DECOY_PRICE} - MARA follows the ghost ${MARA_FOLLOW_SEC.toFixed(1)}s` };
}
