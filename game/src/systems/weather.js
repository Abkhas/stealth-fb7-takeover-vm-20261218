// Rain shade + tide bell: moving cover the player can forecast.
export function shadeXAt(t){ return 120 + ((t * 26) % 560); }
export function shadeArrivesIn(playerX, t){
  const sx = shadeXAt(t);
  return sx <= playerX ? 0 : (sx - playerX) / 26;
}
export function inRainShade(x, t){ const sx = shadeXAt(t); return x >= sx && x <= sx + 150; }
export function rainMasksFootfall(t){ return (t % 9) < 4.5; }
export function tideBellIn(t){ return 21 - (t % 21); }
export function weatherLine(t){
  return `RAIN masks steps now - SHADE drifts east - TIDE BELL in ${tideBellIn(t).toFixed(0)}s`;
}
