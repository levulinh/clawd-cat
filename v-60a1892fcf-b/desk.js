// A small Mac to try the cat on: the small cat has the menu, hiding the big one lets it take over, dragging the corner resizes.
import { drawCat, drawSmall, frameName, headroom } from './cat.js'
import { createChats } from './chats.js'
import { createLitter } from './litter.js'
import { createMenu } from './menu.js'
import { WORK, WORK_TIME, paceOf } from './work.js'

const DONE = { pose: 'done', get text() { return say('finished') }, get line() { return say('finishedLine') } }
const STEPS = [...WORK, DONE]
const SIZES = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
const LINES = 5
const NORMAL = 9
const byId = (id) => document.getElementById(id)

export function createDesk({ pets, look, isStill }) {
  const desk = byId('desk'), big = byId('desk-cat'), bigCanvas = big.querySelector('canvas'), grip = byId('grip'), small = byId('small'), bubble = byId('desk-bubble'), log = byId('log'), hide = byId('hide')
  const smallCanvas = small.querySelector('canvas')
  const chats = createChats({ pets }), menu = createMenu({ look, pets, chats })
  const title = desk.querySelector('.window p')
  const litter = createLitter({
    chats,
    onOpen: ({ name }) => { title.textContent = name },
    // Like the app: the bubble makes way for the list.
    onToggle: (isOpen) => { bubble.classList.toggle('is-away', isOpen) },
  })
  let isHidden = false, start = null, cell = NORMAL, step = -1, width = 0, shownPose = ''

  /** The largest cat that leaves room for its bubble. */
  const limit = () => Math.min(SIZES.at(-1), Math.floor(desk.clientHeight * .52 / 16), Math.floor(desk.clientWidth * .5 / 16))
  function resize(next) {
    cell = Math.max(SIZES[0], Math.min(Math.round(next), limit()))
    big.style.width = `${cell * 16}px`
    grip.setAttribute('aria-valuenow', cell)
    grip.setAttribute('aria-valuemax', limit())
    place()
  }

  /** Over the big cat, or under the small one with the tail pointing up. */
  function place() {
    const area = desk.getBoundingClientRect(), pose = STEPS[Math.max(step, 0)].pose
    bubble.classList.toggle('bubble--under', isHidden)
    const box = (isHidden ? small : big).getBoundingClientRect()
    const middle = box.left + box.width / 2 - area.left, half = bubble.offsetWidth / 2
    const left = Math.max(12, Math.min(middle - half, area.width - half * 2 - 12))
    const top = isHidden ? box.bottom - area.top + 12 : box.top - area.top + headroom(pose, pets.skin) * box.height - bubble.offsetHeight - 12
    bubble.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`
    bubble.style.setProperty('--tail', `${Math.round(middle - left)}px`)
  }

  const nameSwitch = () => { hide.textContent = say(isHidden ? 'show' : 'hide') }
  nameSwitch()
  hide.addEventListener('click', () => look.set({ isBigShown: !look.now.isBigShown }))
  let shownSize = look.now.catSize
  look.onChange((now) => {
    isHidden = !now.isBigShown
    big.hidden = isHidden
    if (isHidden) litter.close()
    nameSwitch()
    bigCanvas.style.opacity = now.catOpacity
    bigCanvas.style.setProperty('--outline', `${Math.round(now.outline * 100)}%`)
    bubble.style.setProperty('--size', now.bubbleSize)
    bubble.style.setProperty('--solid', `${Math.round(now.bubbleOpacity * 100)}%`)
    if (now.catSize !== shownSize) { shownSize = now.catSize; if (!drag) resize(now.catSize * NORMAL) }
    place()
  })
  /** The corner and the slider of the settings window show the same size. */
  const keepSize = () => look.set({ catSize: Math.max(.5, Math.min(cell / NORMAL, 2)) })

  let drag = null
  grip.addEventListener('pointerdown', (event) => {
    drag = { x: event.clientX, y: event.clientY, cell }
    grip.setPointerCapture(event.pointerId)
    event.preventDefault()
    grip.focus({ preventScroll: true })
  })
  grip.addEventListener('pointermove', (event) => {
    if (!drag) return
    resize(drag.cell + (event.clientX - drag.x + event.clientY - drag.y) / 2 / 16)
    keepSize()
  })
  for (const end of ['pointerup', 'pointercancel']) grip.addEventListener(end, () => { drag = null })
  grip.addEventListener('keydown', (event) => {
    const change = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
    if (!change) return
    event.preventDefault()
    resize(cell + change)
    shownSize = cell / NORMAL
    keepSize()
  })

  function show(next) {
    if (next === step) return
    step = next
    const { text, line, pose } = STEPS[step]
    bubble.querySelector('b').textContent = text
    if (step === 0) log.replaceChildren()
    const item = document.createElement('li')
    item.textContent = line
    item.dataset.pose = pose
    log.append(item)
    while (log.children.length > LINES) log.firstChild.remove()
    place()
  }

  return {
    translate() {
      nameSwitch()
      menu.refresh()
      litter.refresh()
      title.textContent = 'website'
      if (step < 0) return
      bubble.querySelector('b').textContent = STEPS[step].text
      ;[...log.children].forEach((item) => { item.textContent = STEPS.find(({ pose }) => pose === item.dataset.pose).line })
      shownPose = ''
      place()
    },
    draw(time) {
      const box = desk.getBoundingClientRect()
      if (box.bottom < 0 || box.top > innerHeight) return
      if (box.width !== width) { width = box.width; resize(cell) }
      start ??= time
      const quiet = isStill.matches
      show(quiet ? 2 : Math.floor((time - start) / WORK_TIME) % STEPS.length)
      const { pose } = STEPS[step]
      if (pose !== shownPose) { shownPose = pose; big.querySelector('canvas').setAttribute('aria-label', `${say('bigCat')}: ${STEPS[step].text}`) }
      if (!isHidden) drawCat(bigCanvas, frameName({ mood: pose, odd: !quiet && Math.floor(time * paceOf(pose)) % 2 === 1 }), pets.skin)
      // Like the app: the small cat sits still while the big one is there.
      if (isHidden) drawSmall(smallCanvas, pose, quiet ? 0 : Math.floor(time * Math.min(1.7, paceOf(pose))), pets.skin)
      else drawSmall(smallCanvas, 'still', 0, pets.skin)
      menu.draw(pose, quiet ? 0 : Math.floor(time * Math.min(1.7, paceOf(pose))), STEPS[step].text)
    },
  }
}
