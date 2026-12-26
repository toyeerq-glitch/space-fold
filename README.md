[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/toyeerq-glitch/space-fold/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/toyeerq-glitch/space-fold/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# space-fold

Space Fold reads `/input/<id>.in` and writes `/output/<id>.out`. It removes
ASCII spaces and tabs at each line's edges and replaces each interior run
with one ASCII space. Every LF survives, including consecutive LFs. An empty
input produces a zero-byte file. No newline is added at EOF.

## Run

Use Node.js 22.18 or later. No installation or network access is needed.

```sh
node main.ts
```

For a local run in PowerShell, put one or more `.in` files in `cases`.

```powershell
$env:MAKEFUN_INPUT_DIR = ".\cases"
$env:MAKEFUN_OUTPUT_DIR = ".\results"
node main.ts
```

The program creates the output directory if needed. It processes each file
in one linear pass over a single Buffer. Spaces and tabs in a run share one
tentative slot. Only text on both sides of the run commits that slot to the
output. An LF overwrites any tentative space and resets the line state.
The output is a view of the compacted prefix, so the scan uses
constant extra space and preserves all other bytes, including a UTF-8 BOM.
