import { mkdirSync, writeFileSync } from "node:fs";

function joke(): string {
  const sin = "hallucinating a citation";
  return `My agent apologized for ${sin}, then cited its own apology as the source.`;
}

const text = joke();
if (text.length > 280) throw new Error("joke exceeded the 280 character gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { encoding: "utf8" });
