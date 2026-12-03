import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `The 10-Minute Meltdown
Cheesy spinach scrambled eggs on golden toast — creamy, melty, and ready before your 9am lecture.

Serves 1 · 10 minutes · ~32g protein

You need:
- 3 eggs
- A small handful of grated cheddar (about 30g)
- 40g frozen spinach (about 2 cubes)
- 2 slices of bread
- 1 tsp butter
- A pinch of salt, a pinch of pepper, and 3–4 drops of hot sauce

1. Beat the eggs with the salt and pepper and set aside. Pop the bread in the toaster.
2. Melt the butter in a pan over medium heat. Add the spinach and cook for 2–3 minutes until wilted and the water has gone.
3. Pour in the eggs and stir slowly until just set and creamy, about 2 minutes.
4. Take the pan off the heat and fold in the cheddar until it melts through the eggs.
5. Pile the eggs on the toast and finish with hot sauce.

~32g protein per serving (rough estimate: eggs 19g, cheddar 7g, bread 6g).`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
