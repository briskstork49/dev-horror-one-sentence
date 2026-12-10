import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The new hire ran the migration against production, then opened the rollback script and found it was stored in the database he'd just wiped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
