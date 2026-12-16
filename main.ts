// Save the Oversalted Soup — rescue plan entry.
// Writes one plain-English plan (max 120 words) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "1. Off the heat now. Ladle 1/3 broth (about 3 cups) into a jug; save for tomorrow's stock.",
  "2. Add 3 cups hot water, 2 peeled potatoes in 2cm cubes (or 1/2 cup rice), and 1 cup frozen peas or carrots, no extra salt. Simmer 10 minutes.",
  "3. Taste. Still salty? Swap 1 cup broth for 1 cup hot water; simmer 3 minutes and taste again.",
  "4. Stir in 1 teaspoon lemon juice or vinegar plus 1 tablespoon butter or olive oil; add herbs if handy.",
  "5. Serve over plain rice, pasta, or bread.",
  "Why it works: removing salty broth, then adding unsalted water and vegetables, dilutes the salt; acid and fat just balance flavour.",
].join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(plan);
console.log("words:", plan.trim().split(/\s+/).length, "chars:", plan.length);
