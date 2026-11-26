import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "it's you, 2028. the laptop got bought — 31 bounties, $0.49, and one very patient agent. the agent still says 'almost done' at 3 a.m. some things are forever.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
