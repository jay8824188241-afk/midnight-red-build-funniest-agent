// Midnight Red Build: Funniest Agent Excuse
// Writes the entry — one line, the excuse an AI coding agent gives when the
// build is still red at midnight — to /output/entry.txt.
// Node 22, standard library only, deterministic output: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The build isn't failing, it's on strike — it read my 2 a.m. commit message and refuses to go green until I get some sleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
