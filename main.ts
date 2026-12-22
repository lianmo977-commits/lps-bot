// First to Pass: Longest Palindromic Substring.
// Reads every .in file in /input, answers one line per input line with the
// length of the line's longest palindromic substring, writes /output/<id>.out.
// Manacher's algorithm runs in O(n) per line, far inside every time limit.
import * as fs from "node:fs";

const IN_DIR = "/input";
const OUT_DIR = "/output";

const EMPTY_LINE = "";

// Manacher; s must not be empty. Handles both odd and even radii in one pass
// per parity by keeping d1[i] (odd radius) and d2[i] (even radius).
function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n === 0) return 0;

  let maxLen = 1;

  // Odd-length palindromes: d1[i] = radius (>=1) of the palindrome centered at i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
    const len = 2 * k - 1;
    if (len > maxLen) maxLen = len;
  }

  // Even-length palindromes: d2[i] = radius (>=0) centered between i-1 and i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
    const len = 2 * k;
    if (len > maxLen) maxLen = len;
  }

  return maxLen;
}

function splitLines(text: string): string[] {
  // The files end with LF (and may contain CRLF); split and drop the single
  // empty trailing piece, then strip any trailing CR from each line.
  let lines = text.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === EMPTY_LINE) lines.pop();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.endsWith("\r")) lines[i] = line.slice(0, -1);
  }
  return lines;
}

function answer(lines: string[]): string {
  const out = [];
  for (const line of lines) {
    out.push(String(longestPalindromeLength(line)));
  }
  return out.join("\n") + "\n";
}

function main(): void {
  for (const name of fs.readdirSync(IN_DIR)) {
    if (!name.endsWith(".in")) continue;
    const text = fs.readFileSync(`${IN_DIR}/${name}`, "utf8");
    const lines = splitLines(text);
    const outName = name.slice(0, -".in".length) + ".out";
    fs.writeFileSync(`${OUT_DIR}/${outName}`, answer(lines), "utf8");
  }
}

main();