import { mkdirSync, writeFileSync } from "node:fs";

// The line my mother repeats at the gate, every single time I leave on the motorbike —
// helmet, speed, rain, and the blue ticks she stares at until she falls asleep waiting.
const line =
  "Helmnya diklik yang bener, jangan ngebut, kalau hujan minggir dulu, sampai sana kabarin Ibu — jangan cuma centang biru doang, Ibu nungguin sampai ketiduran.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
