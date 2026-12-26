// Candidate pool (9 one-line bowls): warm microwave curds + chili crisp (166);
//   crisp tuna over cold Greek yogurt (155); chili-crisp eggs + snap cucumber (170);
//   cottage cheese + pickle brine splash (166); warm eggs over icy yogurt (175);
//   hot lacy tuna over cold cottage cheese (161); same with kettle scene (178);
//   tuna fried in chili crisp (180, over aim); yogurt + jammy eggs + salt trick (163).
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice:
//   the two tuna-and-cottage-cheese lines beat the yogurt pairings on protein
//   obviousness and craveability, and beat the brine and salt-your-cucumber
//   tricks on immediate hot/cold contrast in the very first words.
//   The 161-char winner beats the 178-char kettle variant by leading with the
//   contrast instead of the technique and by staying further under the cap.
//   Zero numbers also fixes v1's ratio-stacking failure (1602/2264).
// Winner: hot, lacy dry-panned tuna over cold, creamy cottage cheese with
//   cucumber and lemon; one small trick, everyday ingredients, obvious protein.
// Runner-up: the 20-second microwave curds had the best voice but a divisive
//   warm-cottage-cheese lead; the tuna bowl wants to be eaten right now.
// Beats: contrast hook -> dry-pan trick -> toppings -> "every bite flips" payoff.
// Cap check: 168 Unicode code points after revision, inside the 130-178 aim and 180 cap.
// Output contract: mkdir /output, write /output/entry.txt with one trailing
//   newline, and log n/CAP together with the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const text = "Hot, lacy tuna over cold, creamy cottage cheese: crisp the canned tuna in a dry pan, then pile on cucumber and lemon so every bite flips from salty crunch to cool tang.";
const n = [...text].length;
if (n > CAP) throw new Error(`Entry is ${n}/${CAP}, over cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
