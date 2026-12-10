import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The new hire ran the migration against production, then opened the rollback script and found it was stored in the database he'd just wiped.";

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`Sentence must be 1-200 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
