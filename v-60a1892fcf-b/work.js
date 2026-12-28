// What Claude does in the demos, in the app's own words (see lang.js), and what the cat does with it.
export const WORK = ['thinking', 'inspecting', 'working', 'running', 'browsing', 'delegating'].map((pose) => ({
  pose,
  get name() { return say(pose)[0] },
  get text() { return say(pose)[1] },
  get line() { return say(pose)[2] },
}))
/** Seconds one kind of work stays on. */
export const WORK_TIME = 3.2
/** Beats per second of the big cat, as in the app. */
export const PACE = { running: 2.5, working: 2.5, needsYou: 2.5, done: 2.5, failed: 2.5, petted: 2.5, asleep: .8 }
export const paceOf = (pose) => PACE[pose] ?? 1.25
