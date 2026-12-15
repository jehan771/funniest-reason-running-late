// One Line: The Funniest Reason You Are Running Late Today
// Deterministic entry: a single standalone excuse, no setup needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry I'm late — a mime built an invisible wall over the elevator buttons, and I respected it for twenty minutes.";

const outputPath =
  (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
