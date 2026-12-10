import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Error Message for Real Life Wins — one sentence, 16 words.
// Deadpan system voice: the most universal everyday bug of all — walking
// into a room and forgetting why. The error code IS the joke: your purpose
// 404'd. The punchline ("failed to load") lands on the very last words,
// in the exact language a real system would print.
const LINE =
  "Error ERR_PURPOSE_NOT_FOUND: you walked into this room for a reason, but the reason failed to load.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
