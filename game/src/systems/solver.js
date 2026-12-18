// Solver-verified campaign planner: time-expanded search over every
// level. State = segment x clock x suspicion x decoy x banked; actions
// are the priced planner verbs (WAIT in rain, DECOY prints, BANK at the
// desk, MOVE/CARRY through the beam). A plan only counts if suspicion
// never reaches SEEN; score is expected dollars kept after tool costs
// and catch-risk on carried loot, so BANK can beat CARRY on hot levels.
import { ROUNDS, VARIANTS, LEVELS, levelSeed } from '../data.js';
import { patrolPhase } from './patrol.js';
import { coolSuspicion } from './detection.js';
import { DECOY_PRICE, MARA_FOLLOW_SEC } from './belief.js';

const SEGMENTS = 5;          // quay -> desk -> rain curtain -> crates -> gate
const RAIN_SEGS = new Set([2, 3]);
const DESK_SEG = 2;

const _cache = new Map();
export function solveLevel(round, variant){
  const ck = round+':'+variant;
  if(_cache.has(ck)) return _cache.get(ck);
  const out = solveLevelRaw(round, variant); _cache.set(ck, out); return out;
}
function solveLevelRaw(round, variant){
  const seed = levelSeed(round, variant);
  const period = 7 + (seed % 5), offset = seed % 7;
  const beamGain = 24 + (seed % 17);            // watched, exposed move
  const start = { seg:0, t:0, susp:30 + (seed % 26), peak:0, cost:0,
    decoy:false, banked:false, divertUntil:-1, plan:[] };
  start.peak = start.susp;
  // Dijkstra over expected value kept; prune dominated states.
  const best = new Map();
  const queue = [start];
  let goal = null;
  const score = s => s.banked
    ? 180 - s.cost - s.t * 2 - s.peak * 0.2
    : 360 - s.cost - s.peak * 2.0 - s.t * 2 - s.peak * 0.8;
  const heapPush = n => { queue.push(n); let i = queue.length-1;
    while(i > 0){ const par = (i-1)>>1;
      if(score(queue[par]) >= score(queue[i])) break;
      [queue[par],queue[i]] = [queue[i],queue[par]]; i = par; } };
  const heapPop = () => { const top = queue[0], last = queue.pop();
    if(queue.length){ queue[0] = last; let i = 0;
      for(;;){ const l = 2*i+1, r = l+1; let m = i;
        if(l < queue.length && score(queue[l]) > score(queue[m])) m = l;
        if(r < queue.length && score(queue[r]) > score(queue[m])) m = r;
        if(m === i) break; [queue[m],queue[i]] = [queue[i],queue[m]]; i = m; } }
    return top; };
  while(queue.length){
    const s = heapPop();
    if(s.seg >= SEGMENTS){ if(!goal || score(s) > score(goal)) goal = s; continue; }
    if(s.t > 17) continue; // tide bell: route must land in 17s
    const key = [s.seg, Math.round(s.t*2), Math.round(s.susp/6),
      s.decoy?1:0, s.banked?1:0, s.t < s.divertUntil?1:0].join('|');
    if(best.has(key) && best.get(key) >= score(s)) continue;
    best.set(key, score(s));
    const push = (patch, verb) => {
      const n = { ...s, ...patch, plan:[...s.plan, verb] };
      n.peak = Math.max(s.peak, n.susp);
      if(n.susp <= 88) heapPush(n); // unseen-grade cap, never near-SEEN
    };
    // WAIT: rain shade cools hard; loitering in the open draws interest
    push({ t:s.t+2.4, susp:RAIN_SEGS.has(s.seg)
      ? coolSuspicion(s.susp, 2.4, true) : s.susp + 3 }, 'WAIT');
    // DECOY: priced belief divert, beam watches the ghost instead
    if(!s.decoy) push({ t:s.t+0.8, cost:s.cost+DECOY_PRICE, decoy:true,
      divertUntil:s.t+0.8+MARA_FOLLOW_SEC }, 'DECOY');
    // BANK: lock $180 at the desk, bell raises WARY, no catch-risk after
    if(s.seg === DESK_SEG && !s.banked)
      push({ t:s.t+0.8, susp:Math.min(99, s.susp+15), banked:true }, 'BANK');
    // MOVE / CARRY: exposure depends on patrol phase, rain, divert
    const watched = patrolPhase(s.t, period, offset) < 0.62 && s.t >= s.divertUntil;
    const gain = RAIN_SEGS.has(s.seg) ? 6 : watched ? beamGain : 4;
    push({ seg:s.seg+1, t:s.t+1.6, susp:s.susp+gain }, 'CARRY');
  }
  if(!goal) return null;
  // compress consecutive CARRYs for the painted plan line
  const plan = [];
  for(const v of goal.plan){
    if(v === 'CARRY' && plan[plan.length-1] === 'CARRY') continue;
    plan.push(v);
  }
  const net = (goal.banked ? 180 : 360) - goal.cost;
  return { round, variant, level: round*VARIANTS + variant + 1,
    plan, peak: goal.peak, time: Math.round(goal.t*10)/10,
    net, banked: goal.banked, cost: goal.cost,
    first: plan[0] === 'CARRY' ? 'CARRY' : plan[0] };
}

export function solveCampaign(){
  let solved = 0, worstPeak = 0; const firsts = {};
  for(let r = 0; r < ROUNDS.length; r++) for(let v = 0; v < VARIANTS; v++){
    const s = solveLevel(r, v);
    if(s){ solved++; worstPeak = Math.max(worstPeak, s.peak);
      firsts[s.first] = (firsts[s.first]||0) + 1; }
  }
  return { solved, levels: LEVELS, worstPeak, firsts };
}

// Painted solver verdict for one scene level - no box, chalk on wall.
export function solverLine(round, variant){
  const s = solveLevel(round, variant);
  if(!s) return 'no unseen plan';
  // r46 plain words: no SOLVER/peak tokens (read cryptic in r45
  // VM64 loss) - a winning plan, its worst risk, what it earns
  const verbs = (s.plan.length > 3 ? [...s.plan.slice(0,3), '\u2026'] : s.plan)
    .map(v=>v.toLowerCase());
  return `WINNING PLAN LV${s.level}/384 \u00b7 risk ${s.peak}% \u00b7 ${verbs.join(' \u2192 ')} \u00b7 earns $${s.net}`;
}
export function solverCampaignLine(){
  const c = solveCampaign();
  return `solver ${c.solved}/${c.levels} unseen peak\u2264${c.worstPeak}%`;
}
