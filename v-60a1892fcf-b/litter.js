// The little ones next to the big pet: one per waiting session. Resting the mouse on the pet, or tapping it, shows all sessions.
import { drawSmall } from './cat.js'

/** Like the app, in milliseconds. */
const REST = 200, GRACE = 400
const byId = (id) => document.getElementById(id)

function createCard(chat, className, onOpen) {
  const card = document.createElement('button')
  Object.assign(card, { type: 'button', className })
  card.dataset.group = chat.group
  card.innerHTML = '<canvas></canvas><span><i></i><small></small></span><kbd></kbd>'
  drawSmall(card.firstChild, chat.pose, 0, chat.skin)
  card.querySelector('i').textContent = chat.name
  card.querySelector('small').textContent = chat.text
  card.querySelector('kbd').textContent = chat.time
  card.addEventListener('click', () => onOpen(chat))
  return card
}

export function createLitter({ chats, onOpen, onToggle }) {
  const home = byId('desk-cat'), pet = home.querySelector('canvas'), kids = byId('kids'), list = byId('chats')
  let timer = 0
  const later = (wait, isOpen) => { clearTimeout(timer); timer = setTimeout(toggle, wait, isOpen) }

  function toggle(isOpen) {
    clearTimeout(timer)
    list.hidden = !isOpen
    kids.hidden = isOpen
    onToggle(isOpen)
  }
  function open(chat) {
    const hadFocus = home.contains(document.activeElement)
    toggle(false)
    onOpen(chat)
    chats.open(chat.index)
    // The pressed card is gone; the next one takes over for the keyboard.
    if (hadFocus) (kids.firstChild ?? byId('small')).focus({ preventScroll: true })
  }
  function refresh() {
    kids.replaceChildren(...chats.waiting.map((chat) => createCard(chat, 'kid', open)))
    list.replaceChildren(...chats.all.map((chat) => createCard(chat, 'chat', open)))
  }

  pet.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse' && list.hidden) later(REST, true) })
  pet.addEventListener('pointerleave', () => { if (list.hidden) clearTimeout(timer) })
  home.addEventListener('pointerenter', () => { if (!list.hidden) clearTimeout(timer) })
  home.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') later(GRACE, false) })
  addEventListener('pointerdown', (event) => { if (!list.hidden && !home.contains(event.target)) toggle(false) })
  home.addEventListener('keydown', (event) => { if (event.key === 'Escape') toggle(false) })
  let touched = false
  pet.addEventListener('pointerdown', (event) => { touched = event.pointerType !== 'mouse' })
  // A finger cannot rest on the pet, so its tap shows the list. A click opens the longest wait.
  pet.addEventListener('click', () => {
    const [next] = chats.waiting
    if (touched || !next) toggle(list.hidden)
    else open(next)
  })
  chats.onChange(refresh)
  refresh()
  return { refresh, close: () => toggle(false) }
}
