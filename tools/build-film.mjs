/* Converts the reference PNG frame dump into the web film sequence.
   Usage: node tools/build-film.mjs [--test] */
import sharp from 'sharp'
import { readdirSync, mkdirSync, statSync, writeFileSync } from 'fs'
import { join } from 'path'

const SRC = 'reference/frames'
const OUT = 'public/film'
const WIDTH = 1440
const QUALITY = 65
const STEP = 2 // keep every 2nd frame

const test = process.argv.includes('--test')
mkdirSync(OUT, { recursive: true })

const frames = readdirSync(SRC).filter(f => f.endsWith('.png')).sort()
const picked = frames.filter((_, i) => i % STEP === 0)
const list = test ? [picked[0], picked[40], picked[100]] : picked

let total = 0
let i = 0
for (const f of list) {
  const out = join(OUT, `f-${String(i).padStart(3, '0')}.webp`)
  await sharp(join(SRC, f))
    .resize(WIDTH, null)
    .webp({ quality: QUALITY, effort: 4 })
    .toFile(out)
  total += statSync(out).size
  i++
}
console.log(`${list.length} frames, total ${(total / 1024 / 1024).toFixed(2)} MB, avg ${(total / list.length / 1024).toFixed(0)} KB`)

if (!test) {
  // poster (first frame) + finale still for og/social
  await sharp(join(SRC, frames[0])).resize(WIDTH, null).jpeg({ quality: 72 }).toFile(join(OUT, 'poster.jpg'))
  await sharp(join(SRC, frames[frames.length - 1])).resize(1200, null).jpeg({ quality: 78 }).toFile(join(OUT, 'finale.jpg'))
  writeFileSync(join(OUT, 'manifest.json'), JSON.stringify({ count: i, pad: 3, ext: 'webp' }))
  console.log('poster + finale + manifest written')
}
