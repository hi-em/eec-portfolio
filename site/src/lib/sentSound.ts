// THE SOUND OF "LANDED" (Emilie, 2026-12-27). The site is silent; this is its
// one sound, and only the person who pressed SEND ever hears it. Synthesised,
// so there is no file to load, and timed to the drawing in language.css: the
// thread draws for 520ms and the mark lands on its end at 420ms.
//
// The context is created INSIDE the press (armSent), because a browser only
// lets a page make a sound in answer to a gesture, and the message comes back
// from the network after that gesture is over.
let ctx: AudioContext | null = null

export function armSent(): void {
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
  } catch {
    // No audio here: the drawing says it all anyway.
  }
}

const WAIT = 0.14 // the form's fade, --sent-wait in language.css
const LAND = 0.44

function note(c: AudioContext, at: number, pitch: number, long: number, loud: number) {
  const o = c.createOscillator()
  const g = c.createGain()
  o.frequency.value = pitch
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(loud, at + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, at + long)
  o.connect(g).connect(c.destination)
  o.start(at)
  o.stop(at + long + 0.02)
}

/** TWO NOTES (her pick, 2026-12-27, over a pencil scratch and a wooden tap):
 *  one as the thread sets off, and a fifth above it where the mark lands. */
export function playSent(): void {
  if (!ctx || ctx.state !== 'running') return
  const t = ctx.currentTime + WAIT
  note(ctx, t + 0.04, 392, 0.8, 0.1)
  note(ctx, t + LAND, 587.3, 1.1, 0.12)
  note(ctx, t + LAND, 1174.6, 0.5, 0.02) // its octave, barely there
}
