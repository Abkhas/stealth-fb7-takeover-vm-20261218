// Bank-or-carry: the priced decision at every ledger desk.
import { BANK_VALUE, CARRY_VALUE, BANK_BELL_RAISE } from '../data.js';
export function bankOutcome(waryPct){
  return { value: BANK_VALUE, waryAfter: Math.min(100, waryPct + BANK_BELL_RAISE),
    line: `BANK $${BANK_VALUE} safe - desk bell: WARY +${BANK_BELL_RAISE}%` };
}
export function carryOutcome(){
  return { value: CARRY_VALUE, atRisk: CARRY_VALUE,
    line: `CARRY $${CARRY_VALUE} to the tide gate - a catch loses all $${CARRY_VALUE}` };
}
export function waitOutcome(seenNow, seenAfter, shadeSec){
  return { seenNow, seenAfter,
    line: `WAIT ${shadeSec.toFixed(1)}s in rain shade - seen ${seenNow}% -> ${seenAfter}%` };
}
export function catchLoss(carried){ return carried; }
