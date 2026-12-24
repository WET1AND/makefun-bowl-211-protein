// Revision after running/checking the entry: verified 174/180 Unicode code points for the C1 winner.
// Recheck this pass: node run verified 174/180 chars for bowl C1 winner.
// Winner: C1, 5-minute cottage-cheese and tuna bowl with the 2:1:1 by-weight invariant.
// Candidate ranking: C1 > C8 > C4 > C6 > C2 > C3 > C5 > C7.
// Pairwise path: C1 beat C2 (weighed grams and exact ratio beat a tin and cup), beat C4 (soy + chili crisp gives hot/cold contrast; salmon and capers are less everyday and have no heat), then beat C8 in the final (C8 is herby but lacks the hot chili-crisp contrast against cold cucumber).
// Why C1 beat named loser C8: both use 150g cottage cheese, 75g tuna and 75g cucumber, but C1's soy plus chili crisp creates hot/salty/creamy contrast, while C8's pesto/lemon is one-note herby.
// Why C1 beat named loser C4: C4 uses smoked salmon and capers, which are pricier and less everyday; C1 hits 36g protein with pantry tuna and keeps the same exact 2:1:1 ratio.
// Why C1 beat named loser C2: C2 uses "1 drained tuna tin" and "1/2 cucumber" instead of weighed grams, and its ratio is ambiguous; C1's 150:75:75 = 2:1:1 is explicit.
// Beats: (1) 5-min + exact grams/counts up front; (2) credible 36g protein total; (3) memorable invariant: 2:1:1 by weight; (4) tight steps: mash, top cold cucumber; (5) vivid contrast: cold cucumber against hot, salty, creamy.
// Cap check: text is 174 code points; cap 180; aim 150-178; 6 chars of headroom.
// Plain-text check: no URLs, no hashtags, no emojis; everyday ingredients only.
// Final delivery check: writes /output/entry.txt with a trailing newline; no URLs or hashtags; count guard throws before any write.
const { mkdirSync, writeFileSync } = require("node:fs");

const CAP = 180;
const text = "5-min bowl: 150g cottage cheese, 75g drained tuna, 75g cucumber, 1 tsp soy, 1 tsp chili crisp. 36g protein. Rule 2:1:1 by weight. Mash; top cold cucumber; hot, salty, creamy.";
const length = [...text].length;

if (length > CAP) {
  throw new Error(`Entry is ${length} code points; cap is ${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");

console.log(`${length}/${CAP} chars`);
console.log(text);
