import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deadpan witness: charged nightly itself, it notes the owner never is.
const ENTRY =
  "You charge me every night and yourself never; I'm at 3% and still somehow the more rested one.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
