// r53 physical loop: the sluice gate. Pull the chain (-$30 chain
// toll) and the portcullis drops in the doorway: the warden's
// route to your ghost is broken in the level itself. She must
// stop and crank it back up (3.2s) - that crank window is your
// escape, and her belief timer burns while she cranks. If she
// reaches the crank first the gate stays open and she comes
// through. One mechanic, state visible as iron bars, not HUD.
export const CHAIN_TOLL = 30;
export const CRANK_SEC = 3.2;
export function gateDrop(wary) {
  return { state: 'DOWN', routeBroken: true, crankIn: CRANK_SEC,
    line: `CHAIN -$${CHAIN_TOLL} gate down, route broken, crank ${CRANK_SEC}s` };
}
export function gateCrank(elapsed) {
  const left = Math.max(0, CRANK_SEC - elapsed);
  return { state: left > 0 ? 'DOWN' : 'OPEN', crankLeft: left,
    routeBroken: left > 0 };
}
export function physicalLoop() {
  return ['chain pull drops portcullis','bars break warden route in level',
    'warden cranks gate 3.2s','belief burns while cranking',
    'gate open she comes through','economy HUD demoted footer'];
}
export function physicalLoopLine() { return physicalLoop().join(' | '); }
