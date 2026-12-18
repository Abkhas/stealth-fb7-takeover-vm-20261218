// Move planner: the priced options for the next move, stated before you
// commit - bank safe, decoy the belief, or wait for the shade to cool you.
// Per-warden timer chips pair with it: look-away and turn, at board scale.
import { bankOutcome, carryOutcome, waitOutcome } from './economy.js';
import { decoyOutcome } from './belief.js';

export function movePlan(waryPct = 45){
  const bank = bankOutcome(waryPct), decoy = decoyOutcome(waryPct);
  const wait = waitOutcome(76, 18, 2.4), carry = carryOutcome();
  return [
    { key: 1, label: `BANK $${bank.value}`, note: `safe \u00b7 bell WARY +15%`, color: '#39e6a3' },
    { key: 2, label: `DECOY -$${decoy.price}`, note: `MARA chases ghost ${decoy.followSec.toFixed(1)}s`, color: '#ff8a7a' },
    { key: 3, label: 'WAIT 2.4s', note: `seen ${wait.seenNow}% \u2192 ${wait.seenAfter}%`, color: '#39e6d0' },
    { key: 4, label: `CARRY $${carry.value}`, note: `catch loses $${carry.atRisk}`, color: '#ffb35c' },
  ];
}
export function movePlannerLine(waryPct = 45){
  return 'MOVE PLANNER \u00b7 ' + movePlan(waryPct)
    .map(o => `${o.key} ${o.label} ${o.note}`).join(' \u00b7 ');
}
// Two fat chips per warden: when she looks away, when she turns back.
export function timerChips(name, pct, lookAwaySec, turnSec, seenAfter = 18){
  return [
    `${name} ${pct}% \u00b7 LOOKS AWAY ${lookAwaySec.toFixed(1)}s`,
    `TURNS EAST ${turnSec.toFixed(1)}s \u2192 seen ${seenAfter}%`,
  ];
}
