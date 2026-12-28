import { createSky } from './sky.js'
import { ANIMAL_IDS, COATS, drawCat, drawSmall, frameName, headroom, skinOf } from './cat.js'
import { createDesk } from './desk.js'
import { drawEarth, wakeLetters } from './earth.js'
import { createLook } from './look.js'
import { createPrefs } from './prefs.js'
import { drawWall } from './wall.js'
import { WORK, WORK_TIME, paceOf } from './work.js'

// One scene per sky. x is where the cat stands, as a share of the width.
const SCENES = [
  { mood: 'awake', text: '', label: 'catAwake', x: .74, small: .7 },
  { mood: 'working', text: 'working', label: 'catWorking', x: .24, small: .32 },
  { mood: 'needsYou', text: 'needsYou', label: 'catNeedsYou', x: .70, small: .66 },
  { mood: 'done', text: 'finished', label: 'catDone', x: .5, small: .5 },
  { mood: 'failed', text: 'failed', label: 'catFailed', x: .22, small: .34 },
  { mood: 'asleep', text: '', label: 'catAsleep', x: .72, small: .62 },
]
const GROUND = ['#123f42', '#17573f', '#2f0812', '#030a1c', '#121c21', '#eaf3f7']
const BLADE = ['#1f6660', '#2b8259', '#5e1420', '#0b1f3d', '#22323a', '#ffffff']
const CAT_CELLS = 16
/** Hops per second on the way to another scene. */
const HOPS = 3.5
const byId = (id) => document.getElementById(id)
const stage = byId('stage'), skyCanvas = byId('sky'), land = byId('land'), actor = byId('actor'), catCanvas = byId('cat'), bubble = byId('bubble')
const scenes = [...document.querySelectorAll('[data-scene]')]
const isStill = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (value, low, high) => Math.min(Math.max(value, low), high)

let sky = null
try { sky = createSky(skyCanvas) } catch (error) { console.warn('sky', error) }
if (!sky) document.documentElement.classList.add('no-sky')

let view = { width: 0, height: 0, dot: 4 }
const cat = { x: 0, y: 0, speed: 0, held: false, scene: -1, jump: 0, turn: 1 }
let animal = 'cat', coat = 'clay', chosenWork = -1, workStart = 0
const petting = { x: 0, way: 0, turns: 0, at: 0, until: 0 }
let pointer = { x: .5, y: .5 }, wind = 0, cheer = 0, blinkUntil = 0

function hill(x) {
  const t = x / view.height
  const lift = Math.sin(t * 2.3 + .6) * .028 + Math.sin(t * 5.1) * .010
  return Math.round((view.height * (view.width < 700 ? .84 : .82) + lift * view.height) / view.dot) * view.dot
}
const LOW_SCREEN = 700
function spot(index) {
  if (view.width < 700) return SCENES[index].small * view.width
  // on a low screen the middle belongs to the text
  const isCrowded = view.height < LOW_SCREEN && SCENES[index].mood === 'done'
  return (isCrowded ? .84 : SCENES[index].x) * view.width
}

function measure() {
  const width = stage.clientWidth, height = stage.clientHeight
  view = { width, height, dot: Math.max(2, Math.round(height / 230)) }
  sky?.resize(Math.ceil(width / view.dot), Math.ceil(height / view.dot))
  actor.style.width = `${CAT_CELLS * Math.max(3, Math.round(height * (width < 700 ? .2 : height < 700 ? .21 : .29) / CAT_CELLS))}px`
  land.width = Math.ceil(width / view.dot)
  land.height = Math.ceil(height / view.dot)
  document.documentElement.style.setProperty('--dot', `${view.dot}px`)
  drawEarth(byId('earth'), view.dot)
  drawWall(byId('wall'), view.dot)
}

/** Which scene is above and below the seam, and how far down the screen the seam is. */
function readScroll() {
  let index = 0
  scenes.forEach((scene, i) => { if (scene.getBoundingClientRect().top <= 0) index = i })
  const next = scenes[index + 1]
  const top = next ? next.getBoundingClientRect().top : Infinity
  return { upper: index, lower: Math.min(index + 1, scenes.length - 1), seam: Math.min(top + clamp((top / view.height - .9) * 10, 0, 1) * 60, view.height * 1.3) }
}

function drawLand(at, time) {
  const context = land.getContext('2d'), { dot } = view
  context.clearRect(0, 0, land.width, land.height)
  for (let x = 0; x < land.width; x += 1) {
    const top = hill(x * dot) / dot
    const seed = Math.abs(Math.sin(x * 127.1) * 43758.5) % 1
    const sway = isStill.matches ? 0 : Math.sin(time * (1.6 + wind * 3) + x * .12)
    const ragged = at.seam / dot + (seed - .5) * 7
    const scene = top > ragged ? at.lower : at.upper
    const blade = scene === 5 ? 0 : Math.floor(seed * 5 + (seed > .7 ? sway * 1.4 : 0))
    context.fillStyle = BLADE[scene]
    context.fillRect(x, top - blade, 1, blade + 2)
    const split = clamp(ragged, top + 2, land.height)
    context.fillStyle = GROUND[at.upper]
    context.fillRect(x, top + 2, 1, split - top)
    context.fillStyle = GROUND[at.lower]
    context.fillRect(x, split, 1, land.height - split)
  }
}

function setScene(index) {
  if (cat.scene === index) return
  cat.scene = index
  const { text, label, mood } = SCENES[index]
  bubble.hidden = !text
  bubble.dataset.mood = mood
  bubble.querySelector('b').textContent = text ? [say(text)].flat()[0] : ''
  if (mood === 'working') workStart = performance.now() / 1000
  catCanvas.setAttribute('aria-label', say(label))
  document.documentElement.dataset.now = index
}

function moveCat(delta, time) {
  const size = actor.offsetWidth
  if (cat.held) return size
  const target = spot(cat.scene)
  const away = target - cat.x
  if (isStill.matches) cat.x = target
  else cat.x += clamp(away, -view.width * .75 * delta, view.width * .75 * delta)
  const floor = hill(cat.x)
  if (cat.jump) { cat.speed = -cat.jump; cat.jump = 0; cat.y -= 1 }
  if (cat.y < floor) {
    cat.speed += view.height * 3.4 * delta
    cat.y = Math.min(cat.y + cat.speed * delta, floor)
    if (cat.y === floor) cat.speed = 0
  } else cat.y = floor
  if (SCENES[cat.scene].mood === 'done' && cat.y === floor && !isStill.matches && Math.sin(time * 5) > .97) cat.jump = view.height * .75
  return size
}

/** The pose of the scene; at work it follows the kind of work, chosen or taking turns. */
function poseNow(time) {
  const { mood } = SCENES[cat.scene]
  if (mood === 'asleep' && time < petting.until) return 'petted'
  if (mood !== 'working') return mood
  const index = chosenWork >= 0 ? chosenWork : isStill.matches ? 2 : Math.floor(Math.max(0, time - workStart) / WORK_TIME) % WORK.length
  const { pose, text } = WORK[index]
  const label = bubble.querySelector('b')
  if (label.textContent !== text) label.textContent = text
  works.forEach((button, i) => { if ((button.dataset.on === '1') !== (i === index)) button.dataset.on = i === index ? '1' : '0' })
  return pose
}

/** Like the app: going back and forth over the sleeping cat strokes it, passing over it does not. */
function stroke(event) {
  if (SCENES[cat.scene]?.mood !== 'asleep' || cat.held) return
  const now = performance.now() / 1000, move = event.clientX - petting.x
  if (now - petting.at > .5) Object.assign(petting, { x: event.clientX, way: 0, turns: 0, at: now })
  if (Math.abs(move) < actor.offsetWidth * .08) return
  if (Math.sign(move) === -petting.way) petting.turns += 1
  Object.assign(petting, { x: event.clientX, way: Math.sign(move), at: now })
  if (petting.turns >= 2) beHappy(now)
}
function beHappy(now) {
  if (now > petting.until - .8) hearts(cat.x, cat.y - actor.offsetWidth * .4, 3)
  petting.until = now + 1.2
}

function hearts(x, y, count = 7) {
  if (isStill.matches) return
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('i')
    heart.className = 'heart'
    heart.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.random() - .5) * 190}px;--dy:${-90 - Math.random() * 130}px;animation-delay:${i * 45}ms`
    heart.addEventListener('animationend', () => heart.remove())
    stage.append(heart)
  }
}

let last = 0, tick = false, isPainted = false
function frame(now) {
  const time = now / 1000, delta = Math.min((now - last) / 1000, .05)
  last = now
  const onScreen = stage.getBoundingClientRect().bottom > 0
  if (onScreen && !document.hidden) render(time, delta)
  if (!document.hidden) { desk.draw(time); prefs.draw(time) }
  if (isPainted) document.documentElement.classList.add('is-ready')
  requestAnimationFrame(frame)
}

function render(time, delta) {
  const at = readScroll()
  wind *= .97
  cheer *= .985
  document.documentElement.classList.toggle('is-between', at.seam > 90 && at.seam < view.height * .9)
  tick = !tick
  if (tick || isStill.matches) isPainted = !sky || sky.draw({ time: isStill.matches ? 4.2 : time, line: at.seam / view.dot, wind, cheer, pointer, upper: at.upper })
  drawLand(at, time)
  setScene(at.seam < cat.y - actor.offsetWidth * .4 ? at.lower : at.upper)
  const size = moveCat(delta, time)
  const walking = !cat.held && Math.abs(spot(cat.scene) - cat.x) > 6
  // It hops from one scene to the next.
  const hop = walking ? Math.abs(Math.sin(time * HOPS * Math.PI)) * size * .09 : 0
  const box = { x: cat.x - size / 2, y: cat.y - size + view.dot - hop }
  actor.style.transform = `translate(${Math.round(box.x)}px, ${Math.round(box.y)}px)`
  if (time > blinkUntil + 3.4) blinkUntil = time + .16
  const mood = poseNow(time), skin = skinOf(animal, coat)
  bubble.style.setProperty('--room', headroom(mood, skin))
  drawCat(catCanvas, frameName({
    mood: cat.held || walking ? 'awake' : mood,
    odd: !isStill.matches && Math.floor(time * (walking ? 2 * HOPS : paceOf(mood))) % 2 === 1,
    look: walking ? Math.sign(spot(cat.scene) - cat.x) : clamp(Math.round((pointer.x * view.width - cat.x) / (view.width * .14)), -1, 1),
    blink: time < blinkUntil,
  }), skin)
}

addEventListener('resize', () => { measure(); cat.x = spot(Math.max(cat.scene, 0)) })
addEventListener('pointermove', (event) => {
  const next = { x: event.clientX / innerWidth, y: event.clientY / innerHeight }
  wind = clamp(wind + Math.abs(next.x - pointer.x) * 1.5, 0, 2.5)
  pointer = next
}, { passive: true })

// Pick the cat up like the real one; let go and it lands on the hill. A plain click pets it.
let grab = null
actor.addEventListener('pointerdown', (event) => {
  const box = actor.getBoundingClientRect()
  grab = { dx: event.clientX - box.left, dy: event.clientY - box.top, x: event.clientX, y: event.clientY, moved: false }
  actor.setPointerCapture(event.pointerId)
})
actor.addEventListener('pointermove', (event) => {
  stroke(event)
  if (!grab) return
  // a finger on the sleeping cat strokes it instead of picking it up
  if (event.pointerType === 'touch' && SCENES[cat.scene].mood === 'asleep') return
  if (!grab.moved && Math.hypot(event.clientX - grab.x, event.clientY - grab.y) < 6) return
  grab.moved = true
  cat.held = true
  cat.speed = 0
  const top = stage.getBoundingClientRect().top, size = actor.offsetWidth
  cat.x = clamp(event.clientX - grab.dx + size / 2, size / 2, view.width - size / 2)
  cat.y = clamp(event.clientY - top - grab.dy + size, size, view.height)
})
function pet() {
  if (SCENES[cat.scene].mood === 'asleep') return beHappy(performance.now() / 1000)
  cat.jump = view.height * .95; hearts(cat.x, cat.y - actor.offsetWidth * .5)
}
function release() {
  if (!grab) return
  if (!grab.moved) pet()
  grab = null
  cat.held = false
}
actor.addEventListener('pointerup', release)
actor.addEventListener('pointercancel', release)
actor.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pet() } })

// The animals and coats of the app; one choice changes every pet on the page.
const animalButtons = ANIMAL_IDS.map((id) => {
  const button = document.createElement('button'), face = document.createElement('canvas')
  button.type = 'button'
  button.dataset.animal = id
  button.append(face)
  button.addEventListener('click', () => pickAnimal(id))
  byId('animals').append(button)
  return button
})
const coatName = byId('coat-name')
const coatInputs = Object.entries(COATS).map(([id, { colors }]) => {
  const label = document.createElement('label'), input = document.createElement('input')
  Object.assign(input, { type: 'radio', name: 'coat', value: id, checked: id === coat })
  input.addEventListener('change', () => pickCoat(id))
  label.style.setProperty('--fur', colors.T ?? '#d97757')
  label.append(input)
  byId('coats').append(label)
  return input
})
function namePets() {
  const names = say('coats'), animals = say('animals')
  byId('animal-name').textContent = animals[animal]
  animalButtons.forEach((button) => {
    const { animal: id } = button.dataset
    drawSmall(button.firstChild, 'still', 0, skinOf(id, coat))
    button.setAttribute('aria-label', animals[id])
    button.title = animals[id]
    button.setAttribute('aria-pressed', id === animal)
  })
  // The other animals have one coat. The room stays, or the page would jump.
  byId('coats').classList.toggle('is-gone', animal !== 'cat')
  coatName.textContent = names[coat]
  coatInputs.forEach((input) => { input.setAttribute('aria-label', names[input.value]); input.parentElement.title = names[input.value] })
}
/** From the swatches, the menu or the settings window. */
function pickCoat(id) {
  coat = id
  coatInputs.forEach((input) => { input.checked = input.value === id })
  showPets()
}
function pickAnimal(id) {
  animal = id
  setPet(id)
  catCanvas.setAttribute('aria-label', say(SCENES[Math.max(cat.scene, 0)].label))
  showPets()
}
function showPets() {
  namePets()
  desk.translate()
  prefs.refresh()
}
namePets()

// Pick a kind of work, or press it again to let them take turns.
const works = WORK.map((work, index) => {
  const button = document.createElement('button')
  Object.assign(button, { type: 'button', className: 'key', textContent: work.name })
  button.setAttribute('aria-pressed', 'false')
  button.addEventListener('click', () => {
    chosenWork = chosenWork === index ? -1 : index
    if (chosenWork < 0) workStart = performance.now() / 1000 - index * WORK_TIME
    works.forEach((other, i) => other.setAttribute('aria-pressed', String(i === chosenWork)))
  })
  byId('works').append(button)
  return button
})
const pets = { get animal() { return animal }, get coat() { return coat }, get skin() { return skinOf(animal, coat) }, pickAnimal, pickCoat }
const look = createLook()
const desk = createDesk({ pets, look, isStill })
const prefs = createPrefs({ look, pets, isStill })
addEventListener('languagechosen', () => {
  namePets()
  works.forEach((button, index) => { button.textContent = WORK[index].name })
  const scene = cat.scene, started = workStart
  cat.scene = -1
  setScene(scene)
  workStart = started
  desk.translate()
  prefs.refresh()
})

// Every "go" control scrolls to a sky; allowing the test sets off more rockets.
document.querySelectorAll('[data-go]').forEach((control) => control.addEventListener('click', (event) => {
  event.preventDefault()
  if (control.id === 'allow') cheer = 1.6
  document.querySelector(control.dataset.go).scrollIntoView({ behavior: isStill.matches ? 'auto' : 'smooth' })
}))

measure()
cat.x = spot(0)
cat.y = isStill.matches ? hill(cat.x) : -40
wakeLetters(byId('word'), isStill.matches)
requestAnimationFrame(frame)
