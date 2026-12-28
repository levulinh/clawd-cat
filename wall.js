// The wallpaper of the small Mac: dusk over two ridges, in flat bands with dithered edges.
const SKY = ['#2b3f6e', '#4a5a8c', '#80739f', '#c28d99', '#f0b48c']
const RIDGES = [{ color: '#5d5277', height: .34, slope: .021, lift: .06 }, { color: '#33395c', height: .2, slope: .034, lift: .05 }]
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

export function drawWall(canvas, dot) {
  const width = canvas.width = Math.ceil(canvas.clientWidth / dot), height = canvas.height = Math.ceil(canvas.clientHeight / dot)
  const context = canvas.getContext('2d')
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const threshold = (BAYER[(y % 4) * 4 + x % 4] + .5) / 16
    context.fillStyle = SKY[Math.min(SKY.length - 1, Math.floor(y / height * 1.25 * (SKY.length - 1) + threshold))]
    context.fillRect(x, y, 1, 1)
  }
  RIDGES.forEach(({ color, height: share, slope, lift }, index) => {
    context.fillStyle = color
    for (let x = 0; x < width; x += 1) {
      const top = Math.round(height * (1 - share - lift * Math.sin(x * slope + index * 2) - lift * .4 * Math.sin(x * slope * 2.7)))
      context.fillRect(x, top, 1, height - top)
    }
  })
}

// The landscape of the settings window, the same as in the app (Sources/ClaudePet/Wallpaper.swift): morning, or dusk in the dark look.
const MORNING = { sky: ['#7cc7d0', '#a3d5cf', '#cfe3cb', '#f3e9c6', '#ffe6bc'], sun: '#fff6dc', sunHeight: .42, ridges: ['#8cbfb1', '#5a9a8d'], ground: '#2f7268' }
const DUSK = { sky: ['#1f2d55', '#34437a', '#5d5a8f', '#95708f', '#c98c86'], sun: '#f7d9b0', sunHeight: .3, ridges: ['#4b446c', '#2f3456'], ground: '#1c2140' }
const LANDSCAPE_DOT = 4

export function drawLandscape(canvas, isDark, ground) {
  const scene = isDark ? DUSK : MORNING
  const width = canvas.width = Math.ceil(canvas.clientWidth / LANDSCAPE_DOT), height = canvas.height = Math.ceil(canvas.clientHeight / LANDSCAPE_DOT)
  const context = canvas.getContext('2d')
  const colorAt = (x, y) => {
    const across = x / width, down = y / height
    if (down >= ground - .035 + .008 * Math.sin(across * 9)) return scene.ground
    if (down >= .74 - .045 * Math.sin(across * 6.5 + 2.2) - .015 * Math.sin(across * 17)) return scene.ridges[1]
    if (down >= .62 - .06 * Math.sin(across * 5 + .4) - .02 * Math.sin(across * 13)) return scene.ridges[0]
    if (Math.hypot(x - .27 * width, y - scene.sunHeight * height) < .1 * width) return scene.sun
    const threshold = (BAYER[(y % 4) * 4 + x % 4] + .5) / 16
    return scene.sky[Math.min(scene.sky.length - 1, Math.floor(down / .66 * (scene.sky.length - 1) + threshold))]
  }
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    context.fillStyle = colorAt(x, y)
    context.fillRect(x, y, 1, 1)
  }
}
