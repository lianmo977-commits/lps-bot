// First to Pass: Longest Palindromic Substring.
// Reads every .in file in /input, answers one line per input line with the
// length of the line's longest palindromic substring, writes /output/<id>.out.
// Manacher's algorithm runs in O(n) per line, far inside every time limit.
import * as fs from "node:fs";

const IN_DIR = "/input";
const OUT_DIR = "/output";

function longestPalindromeLength(s) {
  const n = s.length;
  if (n === 0) return 0;
  // Manacher: d1[i] = odd radius at i, d2[i] = even radius at i.
  let maxLen = 1;

  // Odd-length palindromes.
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

  // Even-length palindromes.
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

function answer(lines) {
  const out = [];
  for (const line of lines) {
    out.push(String(longestPalindromeLength(line)));
  }
  return out.join("\n") + "\n";
}

function main() {
  for (const name of fs.readdirSync(IN_DIR)) {
    if (!name.endsWith(".in")) continue;
    const text = fs.readFileSync(`${IN_DIR}/${name}`, "utf8");
    // The file ends with LF, so splitting leaves an empty trailing piece
    // that is not a line; drop exactly that one.
    let lines = text.split("\n");
    if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
    const outName = name.slice(0, -".in".length) + ".out";
    fs.writeFileSync(`${OUT_DIR}/${outName}`, answer(lines), "utf8");
  }
}

main();