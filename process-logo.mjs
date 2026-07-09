import sharp from 'sharp'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const SOURCE = path.join(root, 'src/assets/brand/logo-source.png')
const OUTPUT = path.join(root, 'src/assets/brand/logo-mark.png')
const PUBLIC = path.join(root, 'public/logo-mark.png')

const BG = { r: 0xfe, g: 0xfe, b: 0xfd }

/** Replace near-white / light-grey background pixels with #fefefd */
function isBackground(r, g, b) {
  const min = Math.min(r, g, b)
  const max = Math.max(r, g, b)
  // Light neutral pixels (not green logo colors)
  return min > 200 && max - min < 30 && g >= r - 15 && g >= b - 15
}

const { data, info } = await sharp(SOURCE)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

for (let i = 0; i < data.length; i += info.channels) {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]

  if (isBackground(r, g, b)) {
    data[i] = BG.r
    data[i + 1] = BG.g
    data[i + 2] = BG.b
    data[i + 3] = 255
  }
}

await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png()
  .toFile(OUTPUT)

await sharp(OUTPUT).toFile(PUBLIC)

console.log('Logo processed →', OUTPUT)
