// Campaign data: 12 rounds x 32 tide charts = 384 levels, 1,536 wardens.
export const ROUNDS = [
 ['The Ink Quay','HEIST',75],['The Customs Vault','HEIST',85],['The Lamp Loft','STEALTH',58],
 ['The Manifest Hall','STEALTH',70],['The Rope Walk','STEALTH',95],['The Ledger Stacks','HEIST',95],
 ['The Signal Deck','STEALTH',80],['The Smugglers Stair','STEALTH',120],['The Tide Clock','HEIST',120],
 ['The Chart Room','STEALTH',90],['The Rain Gallery','STEALTH',105],['The Saltrain Gate','HEIST',140]];
export const VARIANTS = 32, LEVELS = ROUNDS.length * VARIANTS; // 384
export const WARDENS_PER_LEVEL = 4, TOTAL_WARDENS = LEVELS * WARDENS_PER_LEVEL; // 1,536
export const MEDALS = LEVELS * 3; // 1,152 unseen / swift / clean
export const COVER_KINDS = ['crate stack','ledger shelf','rain awning','tide shade','barrel row','canvas screen','lamp pool edge','desk shadow','rope coil','sail fold','customs booth','stairwell dark','cart lee','arch shadow','net curtain','oilskin rack','bell niche','drain steam','awning drip-line','gate pillar'];
export const WARDEN_NAMES = ['MARA','TOLL','VESK','ODILE','HESK','DORAN','YARROW','ZEPH','ALDER','JORY','ULLA','WREN','BRAM','QUINN','RUSK','SORREL'];
export const TOOLS = [
 {key:'1',name:'Cork',price:25,count:2,line:'toss: clatter draws the nearest warden'},
 {key:'2',name:'Lint',price:150,count:1,line:'smoke: break the line for 3.0s'},
 {key:'3',name:'Decoy prints',price:40,count:2,line:'walk backwards: MARA follows the ghost 3.2s'}];
export const BANK_VALUE = 180, CARRY_VALUE = 360, BANK_BELL_RAISE = 15;
export function levelSeed(round, variant){ return round * 131 + variant * 17 + 7; }
export function wardenFor(round, slot){ return WARDEN_NAMES[(round * 4 + slot) % WARDEN_NAMES.length]; }
