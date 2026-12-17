// Rain shade + tide bell: moving cover the player can forecast.
export function shadeXAt(t){ return 120 + ((t * 26) % 560); }
export function shadeArrivesIn(playerX, t){
  const sx = shadeXAt(t);
  return sx <= playerX ? 0 : (sx - playerX) / 26;
}
export function inRainShade(x, t){ const sx = shadeXAt(t); return x >= sx && x <= sx + 150; }
export function rainMasksFootfall(t){ return (t % 9) < 4.5; }
export function tideBellIn(t){ return 21 - (t % 21); }
// Second interacting system: wind shoves the pale band east on a timer.
// The band edge slices any vision cone it crosses (seen% inside the slice
// drops to the in-shade rate), and suspicion cools ON the band while it moves.
export const WIND_PERIOD = 2.4;           // seconds per eastward shove
export const WIND_STEP = 62;              // px the band slides per shove
export function windShoveIn(t){ return WIND_PERIOD - (t % WIND_PERIOD); }
export function bandXAfterWind(x, shoves){ return x + shoves * WIND_STEP; }
export function bandCutsCone(bandX, bandW, coneTipX){ return coneTipX > bandX && coneTipX < bandX + bandW; }
export function seenInsideBandSlice(pct){ return Math.round(pct * 0.22); } // 82% -> 18%
export function weatherLine(t){
  return `RAIN masks steps now - SHADE drifts east - TIDE BELL in ${tideBellIn(t).toFixed(0)}s`;
}
