// The menu of the small cat in the menu bar, with the items of the app.
import { ANIMAL_IDS, COATS, drawSmall, skinOf } from './cat.js'

/** Time to cross other items on the way to an open list, in milliseconds. */
const CROSSING = 300
const byId = (id) => document.getElementById(id)

export function createMenu({ look, pets }) {
  const opener = byId('small'), menu = byId('menu'), bigItem = byId('menu-big'), loginItem = byId('menu-login')
  const picture = menu.querySelector('canvas')

  /** An item with a list of small pets beside it. */
  function createList({ item, list, ids, names, skin, chosen, pick }) {
    const choices = ids.map((id) => {
      const choice = document.createElement('button'), face = document.createElement('canvas'), name = document.createElement('span')
      Object.assign(choice, { type: 'button', className: 'menu-item' })
      choice.dataset.id = id
      choice.setAttribute('role', 'menuitemradio')
      choice.append(face, name)
      choice.addEventListener('click', () => { pick(id); close(true) })
      list.append(choice)
      return choice
    })
    return {
      item, list,
      show(isOpen) {
        list.hidden = !isOpen
        item.setAttribute('aria-expanded', isOpen)
      },
      refresh() {
        choices.forEach((choice) => {
          const { id } = choice.dataset
          drawSmall(choice.firstChild, 'still', 0, skin(id))
          choice.lastChild.textContent = say(names)[id]
          choice.setAttribute('aria-checked', id === chosen())
        })
      },
    }
  }
  /** The sessions as the app lists them. The page has none to open, so a click only closes the menu. */
  function createSessions({ item, list }) {
    const rows = [['needsYou', 'needsYou', () => say('needsYou')], ['working', 'running', () => say('running')[1]], ['finished', 'done', () => say('finished')]].map(([group, pose, detail]) => {
      const title = document.createElement('p'), row = document.createElement('button')
      title.className = 'menu-group'
      title.setAttribute('role', 'presentation')
      Object.assign(row, { type: 'button', className: 'menu-item' })
      row.setAttribute('role', 'menuitem')
      row.innerHTML = '<canvas></canvas><span><i></i><small></small></span><kbd></kbd>'
      row.addEventListener('click', () => close(true))
      list.append(title, row)
      return { group, pose, detail, title, row }
    })
    return {
      item, list,
      show(isOpen) {
        list.hidden = !isOpen
        item.setAttribute('aria-expanded', isOpen)
      },
      refresh() {
        rows.forEach(({ group, pose, detail, title, row }, index) => {
          title.textContent = say('app')[group]
          drawSmall(row.querySelector('canvas'), pose, 0, pets.skin)
          row.querySelector('i').textContent = say('chats')[index]
          row.querySelector('small').textContent = detail()
          row.querySelector('kbd').textContent = say('times')[index]
        })
      },
    }
  }
  const lists = [
    createSessions({ item: byId('menu-sessions'), list: byId('menu-chats') }),
    createList({ item: byId('menu-animal'), list: byId('menu-animals'), ids: ANIMAL_IDS, names: 'animals', skin: (id) => skinOf(id, pets.coat), chosen: () => pets.animal, pick: pets.pickAnimal }),
    createList({ item: byId('menu-color'), list: byId('menu-colors'), ids: Object.keys(COATS), names: 'coats', skin: (id) => id, chosen: () => pets.coat, pick: pets.pickCoat }),
  ]

  let closing = 0
  /** Opens one list and closes the other; without one it closes both. */
  function showList(wanted) {
    clearTimeout(closing)
    lists.forEach((each) => each.show(each === wanted))
  }
  function open() {
    menu.hidden = false
    opener.setAttribute('aria-expanded', true)
    lists[0].item.focus({ preventScroll: true })
  }
  function close(isFocusBack = false) {
    if (menu.hidden) return
    showList()
    menu.hidden = true
    opener.setAttribute('aria-expanded', false)
    if (isFocusBack) opener.focus({ preventScroll: true })
  }

  opener.addEventListener('click', () => (menu.hidden ? open() : close()))
  // A mouse has opened the list on its way in, so its click must not close it again.
  // On a narrow page the list covers the menu, so there it waits for a click.
  const canHover = matchMedia('(hover: hover) and (min-width: 700px)')
  const later = (wanted) => { clearTimeout(closing); closing = setTimeout(showList, CROSSING, wanted) }
  for (const each of lists) {
    each.item.addEventListener('click', (event) => showList((event.detail > 0 && canHover.matches) || each.list.hidden ? each : null))
    each.item.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' || !canHover.matches) return
      // Another list is open: the mouse may only be crossing this item on its way there.
      if (lists.some((other) => other !== each && !other.list.hidden)) later(each)
      else showList(each)
    })
    each.list.addEventListener('pointerenter', () => clearTimeout(closing))
  }
  for (const item of [bigItem, loginItem, byId('menu-settings')]) item.addEventListener('pointerenter', () => later(null))
  bigItem.addEventListener('click', () => { look.set({ isBigShown: !look.now.isBigShown }); close(true) })
  loginItem.addEventListener('click', () => { look.set({ startsAtLogin: !look.now.startsAtLogin }); close(true) })
  byId('menu-settings').addEventListener('click', () => close())
  addEventListener('pointerdown', (event) => { if (!menu.contains(event.target) && !opener.contains(event.target)) close() })
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') return close(true)
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const list = event.target.closest('.menu--list') ?? menu
    const items = [...list.querySelectorAll('.menu-item:not(:disabled)')].filter((item) => item.closest('.menu') === list && item.checkVisibility())
    items[(items.indexOf(event.target) + step + items.length) % items.length].focus({ preventScroll: true })
  })

  function refresh() {
    bigItem.setAttribute('aria-checked', look.now.isBigShown)
    loginItem.setAttribute('aria-checked', look.now.startsAtLogin)
    lists.forEach((each) => each.refresh())
    // The other animals have one coat.
    byId('menu-color').hidden = pets.animal !== 'cat'
  }
  look.onChange(refresh)
  refresh()

  return {
    refresh,
    /** What Claude is doing, on top of the menu. */
    draw(pose, beat, text) {
      if (menu.hidden) return
      drawSmall(picture, pose, beat, pets.skin)
      const title = byId('menu-now')
      if (title.textContent !== text) title.textContent = text
    },
  }
}
