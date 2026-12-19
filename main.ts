import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the whole entry is a single sentence, so every word
// has to earn its place. Candidates I considered and rejected:
// - too close to the stock "sad fridge light" move
// - a diet vow, which the brief explicitly warns against
// - a plain snack raid with no twist to power the laugh
const candidates = [
  "At midnight I open the fridge and interrogate the leftovers I rejected at dinner, hoping one has rebranded itself as a snack.",
  "I open the fridge at midnight with the confidence of a man who grocery-shopped, then meet the single lemon I have been avoiding since March.",
  "Opening the fridge at midnight is just checking whether the food I did not want at nine has become more persuasive by twelve.",
  "At midnight I open the fridge to conduct a surprise inventory audit, find nothing I want, and eat three slices of cheese standing up like evidence I have to destroy.",
];

// The winner, added on revision: it keeps the recognisable ritual
// (the solemn inspection, the verdict of "nothing I want") but lands
// on a specific, guilty payoff -- cheese eaten standing up, in the
// cold light, like evidence being destroyed before anyone wakes.
const line = candidates[3];

const MAX_CHARS = 280;

if (line.length === 0 || line.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if needed; never remove it, since the
// grader may mount it as a volume.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote ${line.length} chars to ${join(outputDir, "entry.txt")}`);
