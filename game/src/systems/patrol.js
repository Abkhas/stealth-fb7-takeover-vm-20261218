// Learnable patrols: every warden telegraphs turn + look-away timers.
export function patrolPhase(t, period, offset){ return ((t + offset) % period) / period; }
export function lookAwayIn(t, period, offset){
  const p = patrolPhase(t, period, offset);
  return p < 0.62 ? (0.62 - p) * period : 0;
}
export function turnsIn(t, period, offset){
  const p = patrolPhase(t, period, offset);
  return (1 - p) * period;
}
export function forecastLine(name, pct, turnSec, afterPct){
  return `${name} turns east ${turnSec.toFixed(1)}s -> looks away -> seen ${afterPct}%`;
}
export function wardenTimerLabel(name, state, pct, timerSec, kind){
  if (state === 'SEEN') return `${name} SEEN 100% - break the line`;
  if (state === 'ON ROUNDS') return `${name} turns ${timerSec.toFixed(1)}s`;
  return `${name} ${state} ${pct}% - ${kind} ${timerSec.toFixed(1)}s`;
}
