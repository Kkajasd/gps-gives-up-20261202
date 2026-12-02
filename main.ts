import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — the device speaks, flat and done.
// One line, the GPS giving up out loud: passive-aggressive, no recalculating.
const line = "Fine. You live here now.";

// Gate: entry must be 1–200 chars of non-blank UTF-8 text.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry line fails the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
