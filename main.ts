import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an alarm clock gives for letting you sleep in.
const line =
  "In my defense, you threw me across the room yesterday. I was in a coma. We're both victims here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
