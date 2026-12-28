// What is chosen in the settings, shared by the small Mac and the settings window.
export const DEFAULTS = Object.freeze({ catSize: 1, catOpacity: 1, bubbleSize: 1, bubbleOpacity: 1, outline: .15 })

export function createLook() {
  let now = Object.freeze({ ...DEFAULTS, isBigShown: true, startsAtLogin: true })
  const listeners = []
  return {
    get now() { return now },
    set(change) {
      now = Object.freeze({ ...now, ...change })
      listeners.forEach((listener) => listener(now))
    },
    onChange(listener) { listeners.push(listener) },
  }
}
