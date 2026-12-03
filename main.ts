// One Pound, One Perfect Banana Cake
// make.fun bounty: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Deterministic entry: writes the complete recipe text to /output/entry.txt.
// No network, no randomness, no dependencies. Node 22 runs this file as-is.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `One-Pound Banana Cake
Makes one 9in loaf. Oven 180°C (fan 160°C). Grease and line the tin.
You need 1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (about 4, skins black).
Cream butter and sugar 3 min till pale and fluffy. Beat in eggs one at a time, then mashed bananas, 1 tsp vanilla and 1 tbsp honey. Fold in flour, 1 tsp baking soda and a pinch of salt — stop the moment no flour shows. Bake 55–60 min, until a skewer comes out clean and the top is deep gold and springs back. Cool 10 min in the tin, then on a rack. Slice thick: the crumb is soft, buttery and damp, smelling of toffee and banana.
Variations: fold in 100g dark choc chips and walnuts; or stir in 1 tsp cinnamon and top with a brown-sugar crunch.
Tips: black bananas only — yellow ones carry no flavour; never overmix, or the crumb turns tough; keep the oven shut for the first 40 min, or it sinks.`;

// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
