// Balanced brackets checker for make.fun program/v1.
// Reads the single /input/<id>.in file (MAKEFUN_INPUT_DIR overrides the
// directory for local grading) and writes /output/<id>.out with one
// lowercase verdict per input line. Only the six ASCII bracket bytes and
// LF matter; every other byte (including UTF-8 continuation bytes, BOM
// and NUL) is ignored, so scanning raw bytes is exact and fast.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 10;
const OPEN_PAREN = 40; // (
const CLOSE_PAREN = 41; // )
const OPEN_BRACKET = 91; // [
const CLOSE_BRACKET = 93; // ]
const OPEN_BRACE = 123; // {
const CLOSE_BRACE = 125; // }

function matchingCloser(opener: number): number {
  if (opener === OPEN_PAREN) return CLOSE_PAREN;
  if (opener === OPEN_BRACKET) return CLOSE_BRACKET;
  return CLOSE_BRACE;
}

function verdicts(data: Buffer): string {
  const out: string[] = [];
  // Stack of expected closers for brackets still open on the current line.
  let stack = new Uint8Array(65536);
  let depth = 0;
  let ok = true;
  let sawByteAfterLastLf = false;

  const finishLine = (): void => {
    out.push(ok && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    ok = true;
    sawByteAfterLastLf = false;
  };

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      finishLine();
      continue;
    }
    sawByteAfterLastLf = true;
    if (!ok) continue; // verdict already false; still need line boundaries
    if (byte === OPEN_PAREN || byte === OPEN_BRACKET || byte === OPEN_BRACE) {
      if (depth === stack.length) {
        const grown = new Uint8Array(stack.length * 2);
        grown.set(stack);
        stack = grown;
      }
      stack[depth++] = matchingCloser(byte);
    } else if (
      byte === CLOSE_PAREN ||
      byte === CLOSE_BRACKET ||
      byte === CLOSE_BRACE
    ) {
      if (depth === 0 || stack[depth - 1] !== byte) {
        ok = false;
      } else {
        depth--;
      }
    }
    // Any other byte is ignored entirely.
  }
  // The spec ends the file with one trailing LF, which finishLine already
  // accounted for; a final unterminated segment still counts as a line.
  if (sawByteAfterLastLf) finishLine();
  return out.join("");
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputs = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  mkdirSync(outputDir, { recursive: true });
  for (const name of inputs) {
    const data = readFileSync(join(inputDir, name));
    const outName = name.slice(0, -".in".length) + ".out";
    writeFileSync(join(outputDir, outName), verdicts(data), "utf8");
  }
}

main();
