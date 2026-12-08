import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every morning at 7:04 he pastes the same question into my chat, as if the answer I gave him yesterday expired overnight along with his memory of asking it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
