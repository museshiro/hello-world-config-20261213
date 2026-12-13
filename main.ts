import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Hello world takes two lines — the other 398 are camouflage, so nobody can find them and start asking questions.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The output directory may already exist or be provided by the runner.
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
