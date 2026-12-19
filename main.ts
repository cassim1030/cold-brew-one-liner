// The 3-Minute Barista Cold Brew Concentrate Formula (refactored)
// slug: u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mix 100g coarse coffee (sea-salt grind) with 500g room-temp water in a jar; stir 10s, cover, steep 16h. Paper-strain, never squeeze grounds. Dilute 1 concentrate:2 water over ice.";

function validate(text: string): number {
  const chars = [...text].length;
  const ok = text.trim().length > 0 && chars <= 180 && !text.includes("\n");
  if (!ok) throw new Error(`gate failed: ${chars} chars`);
  return chars;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

const chars = validate(ENTRY);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${chars} chars`);
