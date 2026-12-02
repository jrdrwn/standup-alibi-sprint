import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence excuse for missing the morning standup.
// Premise: a smart doorbell whose face recognition is a little too trusting.
const EXCUSE =
  "My smart doorbell mistook the courier for me and let him in, so I spent standup hiding in my own bathroom while a stranger unpacked my groceries.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
