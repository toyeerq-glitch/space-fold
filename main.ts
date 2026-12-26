const fs = require('node:fs')
const { join } = require('node:path')

const input = process.env.MAKEFUN_INPUT_DIR || '/input'
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'

function squeeze(bytes: Buffer): number {
  let end = 0
  const size = bytes.length
  let hasText = 0
  let pending = 0
  for (let i = 0; i < size; i++) {
    const b = bytes[i]
    if (b === 32 || b === 9) {
      // Keep one tentative space outside the committed prefix.
      bytes[end] = 32
      pending = hasText
    } else if (b === 10) {
      bytes[end++] = 10
      hasText = pending = 0
    } else {
      end += pending
      bytes[end++] = b
      hasText = 1
      pending = 0
    }
  }
  return end
}

fs.mkdirSync(output, { recursive: true })
for (const file of fs.readdirSync(input)) {
  if (!file.endsWith('.in')) continue
  const bytes = fs.readFileSync(join(input, file))
  const length = squeeze(bytes)
  fs.writeFileSync(join(output, file.slice(0, -3) + '.out'), bytes.subarray(0, length))
}
