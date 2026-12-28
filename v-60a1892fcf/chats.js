// The made-up sessions of the page. Like in the app each has an animal of its own, never that of the big pet.
import { skinOf } from './cat.js'

/** How long all of them stay answered, in milliseconds. */
const REST = 6000
const START = ['needsYou', 'needsYou', 'working', 'finished']
const CAST = ['cat', 'redPanda', 'shiba', 'penguin']
const SPARE = 'fox'
const LOOKS = {
  needsYou: { pose: 'needsYou', text: () => say('needsYou') },
  working: { pose: 'running', text: () => say('running')[1] },
  finished: { pose: 'done', text: () => say('finished') },
}

export function createChats({ pets }) {
  let groups = START, listeners = []
  function become(next) {
    groups = next
    listeners.forEach((listener) => listener())
  }
  return {
    onChange(listener) { listeners = [...listeners, listener] },
    get all() {
      return groups.map((group, index) => {
        const animal = CAST[index] === pets.animal ? SPARE : CAST[index]
        return { index, group, name: say('chats')[index], time: say('times')[index], skin: skinOf(animal, pets.coat), pose: LOOKS[group].pose, text: LOOKS[group].text() }
      })
    },
    get waiting() { return this.all.filter(({ group }) => group === 'needsYou') },
    /** The page has no session to open, so the user's visit counts as the answer. A while later they ask again. */
    open(index) {
      if (groups[index] !== 'needsYou') return
      become(groups.map((group, at) => (at === index ? 'working' : group)))
      if (!groups.includes('needsYou')) setTimeout(become, REST, START)
    },
  }
}
