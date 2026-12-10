import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Error Message for Real Life Wins — one sentence, 21 words.
// Deadpan system voice: the most universal everyday bug of all — walking
// into a room and forgetting why. The error code IS the joke: your purpose
// 404'd. Second pass: the punchline now lands in two beats — "failed to
// load", then the deadpan recovery instruction ("please try remembering
// again later"), the classic try-again-later trope aimed at human memory.
// The funniest words sit last, in the exact language a real system would
// print. Single sentence, 135 characters, 21 words — inside the 1–180
// character gate and the 25-word cap.
const LINE =
  "Error ERR_PURPOSE_NOT_FOUND: you walked into this room for a reason, but the reason failed to load; please try remembering again later.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
