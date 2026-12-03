// One Sentence, One Unpopular Truth
// make.fun bounty entry (program/v1, Node 22+).
// Writes exactly one sentence — one brutally honest, slightly
// unpopular truth about everyday life and work — to /output/entry.txt.
// Why this line: everyone treats the inbox as urgent, but almost
// nobody admits out loud that its urgency is borrowed — it is other
// people's priorities wearing your schedule as a disguise. Plain
// words, no advice, no platitude; short enough to repeat from memory.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your inbox is never urgent; it is just other people's priorities arriving disguised as yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
