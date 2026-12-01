// One Pack, One Seriously Upgraded Bowl — entry program.
// Node built-ins only. Deterministic: writes one fixed recipe text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no clock.
// Gate verified post-opening 2026-12-01: 981 chars (1–1000), valid UTF-8,
// byte-identical across runs (sha256 219edaf1…).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MISO-CHILLI CHICKEN RAMEN (one pack)",
  "Broth: sachet + 1 tbsp white miso, 1 tsp toasted sesame oil, 1 tsp chilli crisp, juice of 1/2 lime.",
  "Protein: 80 g chicken thigh, thin-sliced, seared 2 min/side in a hot oiled pan.",
  "Veg: 60 g mushrooms, 40 g spinach. Egg: 1 egg, boiled 6 min 30 sec, iced, halved — jammy yolk.",
  "Toppings: 2 spring onions, 1 tsp sesame seeds, crispy fried shallots.",
  "Cook: start the egg. Boil 500 ml water; noodles 2 min 30 sec on high, mushrooms in for the last 1 min. Drain, keep 100 ml broth. Off the heat, stir in sachet, miso, oil, chilli, lime. Return noodles, add spinach, toss 20 sec. Bowl, top with chicken, egg, onion, seeds, shallots.",
  "Variations: (1) Peanut: miso -> 1 tbsp peanut butter + 1 tsp soy. (2) Veggie: chicken -> 100 g fried tofu + 50 g sweetcorn.",
  "Tips: (1) Cook noodles in plain water, sauce at the end - they stay springy. (2) Spinach off the heat; it wilts in seconds. (3) Eat the noodles first, at once; the rest waits, soggy noodles don't.",
].join("\n");

// Self-check the gate before writing: the entry must be 1–1000 UTF-8
// characters and not only whitespace, or the house scorer never judges it.
if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  console.error(`entry must be 1-1000 chars, got ${ENTRY.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
