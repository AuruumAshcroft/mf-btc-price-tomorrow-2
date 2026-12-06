import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $43,200 at the 00:00 UTC daily close on 7 Dec 2026. After the week's 27% flush to $41,034, the bounce back above $43,000 is holding, so the close pins near the midpoint of the $41,000–$45,300 range.";

// Gate guard: the sealed scorer only accepts 1–280 UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
