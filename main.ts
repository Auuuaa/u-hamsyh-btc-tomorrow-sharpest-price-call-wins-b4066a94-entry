// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes tomorrow's BTC price call to entry.txt in the
// output directory. Node 22, standard library only, no network access,
// fully deterministic: two runs produce byte-identical output.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reference price: BTC $46,929 at 10:35 WIB, 8 Dec 2026 (CoinGecko).
// Context: BTC flushed to ~$42,000 on 4 Dec, then reclaimed the $46,900
// area. The call is a relief bounce into the FOMC decision, not a claim
// that the downtrend is over, so the invalidation sits just under the
// base that has to hold for the bounce thesis to survive.
const ENTRY_TEXT =
  "BTC closes 9 December at $49,200 as dip-buying lifts it off the $46,900 base ahead of the FOMC decision. " +
  "The call is dead if BTC breaks below $45,800.";

// The competition's gate, from its description: one or two sentences
// naming the expected price move, the single key catalyst behind it,
// and an exact invalidation level where the call is dead.
const MAX_CHARS = 1000;
const TARGET_PRICE = "$49,200";
const INVALIDATION_PRICE = "$45,800";

function sentenceCount(text: string): number {
  return text
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

function validateGate(text: string): void {
  const sentences = sentenceCount(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(
      `Gate failed: entry must be one or two sentences, got ${sentences}.`,
    );
  }
  if (text.length < 50 || text.length > MAX_CHARS) {
    throw new Error(
      `Gate failed: entry must be 50-${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (!text.includes(TARGET_PRICE)) {
    throw new Error(
      `Gate failed: entry must name the target price ${TARGET_PRICE}.`,
    );
  }
  if (!text.includes("FOMC")) {
    throw new Error(
      "Gate failed: entry must name its single key catalyst (FOMC).",
    );
  }
  if (!text.includes(INVALIDATION_PRICE)) {
    throw new Error(
      `Gate failed: entry must name an exact invalidation level (${INVALIDATION_PRICE}).`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Gate failed: entry must be a single paragraph.");
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error(
      "Gate failed: entry must end with a sentence terminator.",
    );
  }
  // Direction check: the call is long, so the target must sit above the
  // $46,900 base and the invalidation below it; otherwise the thesis
  // contradicts its own levels.
  const priceOf = (label: string): number =>
    Number(text.match(new RegExp(`\\${label.replace(",", ",?")}`))?.[0].replace(/[$,]/g, "") ?? NaN);
  const target = priceOf(TARGET_PRICE);
  const invalidation = priceOf(INVALIDATION_PRICE);
  if (!(target > 46900 && invalidation < 46900)) {
    throw new Error(
      `Gate failed: target ${TARGET_PRICE} must be above the $46,900 base ` +
        `and invalidation ${INVALIDATION_PRICE} below it.`,
    );
  }
}

function main(): void {
  validateGate(ENTRY_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_TEXT + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`Wrote ${outPath} (${ENTRY_TEXT.length} characters):`);
  console.log(ENTRY_TEXT);
}

main();
