// Paints one frame of the pet: the same drawings and coats as the Mac app (see art/build.mjs).
// A skin is the name of a coat of the cat, or of another animal.
import { ANIMALS, COATS, COLORS, FRAMES, GRID, SMALL } from './cat-frames.js'

const LOOKS = { '-1': 'left', 0: 'ahead', 1: 'right' }
const shown = new WeakMap()
const SKINS = Object.fromEntries([
  ...Object.entries(COATS).map(([id, { colors }]) => [id, { colors: { ...COLORS, ...colors }, frames: FRAMES, small: SMALL }]),
  ...Object.entries(ANIMALS).map(([id, animal]) => [id, { ...animal, colors: { ...COLORS, ...animal.colors } }]),
])
export { COATS }
export const ANIMAL_IDS = ['cat', ...Object.keys(ANIMALS)]
export const skinOf = (animal, coat) => (animal === 'cat' ? coat : animal)

export function frameName({ mood, odd, look = 0, blink = false }) {
  const beat = odd ? 1 : 0
  if (mood !== 'awake') return `${mood}${beat}`
  return `${blink ? 'blink' : LOOKS[look]}${beat}`
}

/** Empty share of the square above the pet, so a bubble can sit right over its ears. */
export function headroom(mood, skin) {
  const { frames } = SKINS[skin], both = [`${mood}0`, `${mood}1`].map((name) => frames[name] ?? frames.ahead0)
  return Math.min(...both.map((rows) => rows.findIndex((row) => /[^.]/.test(row)))) / GRID
}

function paint(canvas, key, rows, colors) {
  if (shown.get(canvas) === key) return
  shown.set(canvas, key)
  canvas.width = rows[0].length
  canvas.height = rows.length
  const context = canvas.getContext('2d')
  rows.forEach((row, y) => [...row].forEach((code, x) => {
    if (code === '.') return
    context.fillStyle = colors[code]
    context.fillRect(x, y, 1, 1)
  }))
}

export function drawCat(canvas, name, skin) {
  paint(canvas, `${name} ${skin}`, SKINS[skin].frames[name], SKINS[skin].colors)
}

/** The small one of the menu bar. */
export function drawSmall(canvas, pose, beat, skin) {
  const frames = SKINS[skin].small[pose]
  paint(canvas, `${pose} ${beat % frames.length} ${skin}`, frames[beat % frames.length], SKINS[skin].colors)
}
