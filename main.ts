// The funniest one-line excuse your Wi-Fi router gives
// for dropping your call. Router voice, one line,
// at most 160 characters. Node stdlib only, deterministic.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Sorry, I dropped you to chase a stronger connection — literally. The neighbor's router winked, and I have no self-respect at 5GHz.";

// Revision: guard against padding/empty text too, and
// report the verified length so the limit is auditable.
if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 160) throw new Error("entry over 160 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/160 chars)`);
console.log(TEXT);
