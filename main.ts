// Houseplant's One-Line Complaint — entry program.
// Writes the houseplant's text to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 7 without water. I've been telling the cactus my secrets. He says you're dead to us too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
