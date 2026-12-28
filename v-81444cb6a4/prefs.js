// The settings window of the app. The cat on its left has the real size.
import { ANIMAL_IDS, COATS, drawCat, drawSmall, frameName, headroom, skinOf } from './cat.js'
import { DEFAULTS } from './look.js'
import { drawLandscape } from './wall.js'
import { WORK, WORK_TIME, paceOf } from './work.js'

const CELL = 6
const REACH = 17, TAIL = 7
const GROUND = .14
const byId = (id) => document.getElementById(id)
const SCENES = [
  ...WORK.filter(({ pose }) => pose !== 'delegating'),
  { pose: 'needsYou', get text() { return say('needsYou') } },
  { pose: 'done', get text() { return say('finished') } },
]

export function createPrefs({ look, pets, isStill }) {
  const prefs = byId('prefs'), stage = byId('prefs-stage'), wall = byId('prefs-wall'), cat = byId('prefs-cat'), bubble = byId('prefs-bubble'), theme = byId('prefs-theme')
  const big = byId('prefs-big'), login = byId('prefs-login'), language = byId('prefs-language'), reset = byId('prefs-reset')
  let scene = -1, start = null, painted = ''

  // The value of a transparency slider is the opposite of the opacity that is kept.
  const sliders = [...prefs.querySelectorAll('input[type=range]')].map((input) => {
    const key = input.dataset.look, isInverted = key.endsWith('Opacity')
    const flip = (value) => (isInverted ? 1 - value : value)
    input.addEventListener('input', () => look.set({ [key]: flip(Number(input.value) / 100) }))
    return { input, output: input.nextElementSibling, read: () => Math.round(flip(look.now[key]) * 100) }
  })
  const tileRow = (box, ids, pick) => ids.map((id) => {
    const tile = document.createElement('button')
    Object.assign(tile, { type: 'button', className: 'prefs-tile' })
    tile.dataset.id = id
    tile.append(document.createElement('canvas'))
    tile.addEventListener('click', () => pick(id))
    box.append(tile)
    return tile
  })
  const animals = tileRow(byId('prefs-animals'), ANIMAL_IDS, pets.pickAnimal), coats = tileRow(byId('prefs-coats'), Object.keys(COATS), pets.pickCoat)
  function nameTiles(tiles, names, chosen, skin) {
    tiles.forEach((tile) => {
      const { id } = tile.dataset
      drawSmall(tile.firstChild, 'still', 0, skin(id))
      tile.setAttribute('aria-label', names[id])
      tile.title = names[id]
      tile.setAttribute('aria-pressed', id === chosen)
    })
  }

  big.addEventListener('click', () => look.set({ isBigShown: !look.now.isBigShown }))
  login.addEventListener('click', () => look.set({ startsAtLogin: !look.now.startsAtLogin }))
  // Only show what the switches look like: the page has no Claude Code to listen to.
  for (const id of ['prefs-listen', 'prefs-jump']) {
    byId(id).addEventListener('click', ({ currentTarget }) => currentTarget.setAttribute('aria-checked', currentTarget.getAttribute('aria-checked') !== 'true'))
  }
  reset.addEventListener('click', () => look.set(DEFAULTS))
  language.addEventListener('change', () => { if (language.value !== document.documentElement.lang) byId('lang').click() })
  theme.addEventListener('click', () => { prefs.classList.toggle('prefs--dark'); refresh() })

  function refresh() {
    const { now } = look, names = say('coats'), isDark = prefs.classList.contains('prefs--dark')
    sliders.forEach(({ input, output, read }) => {
      const value = read()
      if (Number(input.value) !== value) input.value = value
      input.style.setProperty('--at', `${(value - input.min) / (input.max - input.min) * 100}%`)
      output.textContent = `${value}%`
      input.setAttribute('aria-valuetext', output.textContent)
    })
    nameTiles(animals, say('animals'), pets.animal, (id) => skinOf(id, pets.coat))
    nameTiles(coats, names, pets.coat, (id) => id)
    byId('prefs-animal').textContent = say('animals')[pets.animal]
    byId('prefs-coat').textContent = names[pets.coat]
    // The other animals have one coat.
    byId('prefs-colors').hidden = pets.animal !== 'cat'
    big.setAttribute('aria-checked', now.isBigShown)
    login.setAttribute('aria-checked', now.startsAtLogin)
    language.value = document.documentElement.lang
    reset.disabled = Object.entries(DEFAULTS).every(([key, value]) => now[key] === value)
    theme.textContent = say(isDark ? 'tuneLight' : 'tuneDark')
    place()
  }

  function place() {
    const { catSize, catOpacity, bubbleSize, bubbleOpacity, outline } = look.now, side = Math.round(catSize * CELL) * 16
    const { pose, text } = SCENES[Math.max(scene, 0)], ground = Math.round(stage.clientHeight * GROUND)
    const edge = Math.min(bubbleSize, side / 2 / 23)
    cat.style.width = `${side}px`
    cat.style.bottom = `${ground}px`
    cat.style.opacity = catOpacity
    cat.style.setProperty('--outline', `${Math.round(outline * 100)}%`)
    bubble.style.setProperty('--size', bubbleSize)
    bubble.style.setProperty('--edge', edge)
    bubble.style.setProperty('--solid', `${Math.round(bubbleOpacity * 100)}%`)
    bubble.style.marginRight = `${-REACH * edge}px`
    bubble.style.bottom = `${ground + side * (1 - headroom(pose, pets.skin)) + TAIL * edge}px`
    bubble.dataset.mood = pose
    bubble.classList.toggle('is-clear', bubbleOpacity < 1)
    bubble.querySelector('b').textContent = text
  }

  look.onChange(refresh)
  refresh()
  return {
    refresh,
    draw(time) {
      const box = stage.getBoundingClientRect()
      if (box.bottom < 0 || box.top > innerHeight) return
      const isDark = prefs.classList.contains('prefs--dark'), key = `${stage.clientWidth} ${stage.clientHeight} ${isDark}`
      if (key !== painted) { painted = key; drawLandscape(wall, isDark, 1 - GROUND); place() }
      start ??= time
      const quiet = isStill.matches, next = quiet ? 1 : Math.floor((time - start) / WORK_TIME) % SCENES.length
      if (next !== scene) { scene = next; place() }
      const { pose } = SCENES[scene]
      drawCat(cat, frameName({ mood: pose, odd: !quiet && Math.floor(time * paceOf(pose)) % 2 === 1 }), pets.skin)
    },
  }
}
