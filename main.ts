import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I read all three paragraphs twice, drafted a heartfelt reply in my head, cried a little, then my thumb went on strike and sent the only letter my soul had left in stock: k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
