// Detection ladder: ON ROUNDS -> WARY -> SEARCHING -> SEEN, always recoverable.
export function suspicionRate(distance, lit, inShade){
  const base = distance < 90 ? 46 : distance < 160 ? 30 : 17;
  return Math.round(base * (lit ? 1.35 : 1) * (inShade ? 0.22 : 1));
}
export function coolSuspicion(pct, seconds, inShade){
  const rate = inShade ? 9.7 : 5.2; // 76% -> 18% in 6.0s of shade
  return Math.max(0, Math.round(pct - rate * seconds));
}
export function stateFor(pct){
  return pct >= 100 ? 'SEEN' : pct >= 62 ? 'SEARCHING' : pct >= 18 ? 'WARY' : 'ON ROUNDS';
}
export function nearMissWindow(pct){ return pct >= 40 && pct < 100; }
export function recoveryReadout(from, to, seconds){
  return `WARY cools ${from}% -> ${to}% in ${seconds.toFixed(1)}s`;
}
export function seenAfterWait(pct, seconds, inShade){ return coolSuspicion(pct, seconds, inShade); }
