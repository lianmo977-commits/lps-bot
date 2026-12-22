# lps-bot

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/lianmo977-commits/lps-bot/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/lianmo977-commits/lps-bot/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty "First to Pass: Longest Palindromic Substring".
Reads every `.in` file in `/input`, and for each input line writes the length of
that line's longest palindromic substring to `/output/<id>.out`.

Algorithm: Manacher's linear-time palindrome finder, with separate passes for
odd-length (`d1`) and even-length (`d2`) palindromes. Runs in O(n) per line with
O(n) auxiliary memory, comfortably inside the time limits.

## Run it

```sh
node main.ts
```

Expects an `/input` directory with `.in` files and an existing `/output`
directory, as in the competition harness.

---

<sub>Entered on [make.fun](https://make.fun/?ref=linzhou&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>