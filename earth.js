// The last picture: the snow ends in a ragged edge, and things are buried in the earth below it.
const FISH = ['X.....X.....', 'XX.X.X.X.XX.', '.XXXXXXXXX.X', 'XX.X.X.X.XXX', 'X.....X..XX.']
const YARN = ['..XXXX...', '.XX.X.X..', 'X.XX.X.X.', 'XX.XX.XX.', 'X.X.XX.X.', '.X.X.XX..', '..XXXX.XX']
const hash = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v) }

function bury(context, art, x, y, color) {
  context.fillStyle = color
  art.forEach((line, row) => [...line].forEach((key, column) => { if (key === 'X') context.fillRect(x + column, y + row, 1, 1) }))
}

export function drawEarth(canvas, dot) {
  const width = Math.ceil(canvas.clientWidth / dot), height = Math.ceil(canvas.clientHeight / dot)
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const layers = ['#3a2a35', '#2c1f2c', '#201624', '#160f1b']
  for (let x = 0; x < width; x += 1) {
    const edge = 12 + Math.round(Math.sin(x * .035) * 5 + Math.sin(x * .11) * 2) + (hash(x, 1) > .72 ? 3 : 0)
    for (let y = edge; y < height; y += 1) {
      const depth = (y - edge) / (height - edge) * 3.4 + Math.sin(x * .03 + y * .02) * .22
      const layer = Math.min(3, Math.max(0, Math.floor(depth + hash(x, y) * .55)))
      context.fillStyle = hash(x + 9, y) > .993 ? '#6b5360' : layers[layer]
      context.fillRect(x, y, 1, 1)
    }
  }
  bury(context, FISH, Math.round(width * .72), 38, '#eadfd2')
  bury(context, YARN, Math.round(width * .16), 46, '#e8683f')
  bury(context, FISH, Math.round(width * .44), 62, '#8d7782')
}

/** Every letter is made of dots; the ones near the pointer change shape. */
export function wakeLetters(word, isStill) {
  const SHAPES = [2, 8, 16, 13, 1, 12]
  const letters = [...word.textContent].map((letter) => {
    const span = document.createElement('span')
    span.textContent = letter
    span.dataset.at = '0'
    return span
  })
  word.replaceChildren(...letters)
  if (isStill) return
  letters.forEach((span) => span.addEventListener('pointerenter', () => {
    const next = (Number(span.dataset.at) + 1) % SHAPES.length
    span.dataset.at = String(next)
    span.style.fontVariationSettings = `"ELGR" 1, "ELSH" ${SHAPES[next]}`
  }))
}
