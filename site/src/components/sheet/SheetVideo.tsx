// Self-hosted video (Session 8; the caption/figure dress retired with the
// Pen Table sheet tier at G1: the WORK showcase's hero supplies the frame).
// Reads src/data/videos.json from scripts/optimize-videos.mjs. Native
// controls are ALWAYS present (WCAG 2.2.2: the visitor can pause anything
// that moves, and the pause STICKS). Without reduced motion and without a
// data-saver signal, SILENT clips run as muted loops whose play/pause
// follows viewport visibility; clips with an audio track never autoplay at
// all (sound never autoplays, the addendum a11y floor). Under reduced
// motion, save-data, or low-power: poster + controls, no autoplay, no loop,
// preload none.
//
// THE CARD STARTS ITS VIDEO (2026-12-06, her ask: "for the cards that have
// videos autoplay them on opening"). With `autoStart`, a clip WITH sound also
// starts when the card opens, but MUTED and once (no loop): the picture moves,
// the sound waits for the visitor's own press on the speaker. This narrows the
// old rule "clips with an audio track never autoplay at all" to "sound never
// autoplays"; reduced motion, save-data and low-power still get the poster.
import { useEffect, useRef } from 'react'
import manifest from '../../data/videos.json'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import { prefersStatic } from '../../lib/prefersStatic'

type VideoSource = { file: string; type: string; w: number; h: number; kb: number }
type PosterVariant = { w: number; file: string; kb: number }

export type VideoEntry = {
  name: string
  aspect: number
  duration: number
  audio: boolean
  sources: VideoSource[]
  poster: PosterVariant[]
}

const BASE = import.meta.env.BASE_URL

export function findVideo(slug: string, name: string): VideoEntry | undefined {
  return (manifest as Record<string, VideoEntry[]>)[slug]?.find(v => v.name === name)
}

// Smallest poster rung that covers the rendered size; the smallest under a
// data-saver signal. The ladder was emitted for a reason: use it.
function pickPoster(ladder: PosterVariant[]): PosterVariant | undefined {
  if (ladder.length === 0) return undefined
  if (prefersStatic()) return ladder[0]
  const target =
    (typeof document !== 'undefined' ? document.documentElement.clientWidth : 640) *
    Math.min(typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1, 2)
  return ladder.find(p => p.w >= target) ?? ladder[ladder.length - 1]
}

export default function SheetVideo({
  slug,
  name,
  ariaLabel,
  fit = 'cover',
  autoStart = false,
}: {
  slug: string
  name: string
  ariaLabel: string
  /** 'contain' letterboxes inside the host frame (the plate stage's smart
   *  hybrid, Emilie 2026-07-15: a demo video never loses its edges). */
  fit?: 'cover' | 'contain'
  /** The project card: start on opening, muted, also when the clip has sound. */
  autoStart?: boolean
}) {
  const prm = usePrefersReducedMotion()
  const ref = useRef<HTMLVideoElement | null>(null)
  const userPaused = useRef(false)
  const ioPausing = useRef(false)
  const entry = findVideo(slug, name)
  if (import.meta.env.DEV && !entry) {
    console.warn(`SheetVideo: no manifest entry for ${slug}/${name}`)
  }

  // A silent clip may loop muted where reduced motion AND data budget allow
  // (addendum + save-data contract); anything with sound waits for the
  // visitor to press play.
  const moves = !prm && !prefersStatic() && entry != null
  const loops = moves && !entry.audio
  // Starts by itself: every silent loop, and (on the card) the clips with sound, muted.
  const starts = loops || (moves && autoStart)

  useEffect(() => {
    const el = ref.current
    if (!starts || !el || typeof IntersectionObserver === 'undefined') return
    // Respect an explicit pause: a visitor who paused the loop is not
    // re-started by scrolling back to it (WCAG 2.2.2). Distinguish the
    // visitor's pause from the observer's own via ioPausing.
    // The pause EVENT arrives a task later than the pause() call, so the flag
    // is cleared here, by the event it announces, never right after the call
    // (2026-12-06: cleared too early, the observer's own pause was read as the
    // visitor's and the clip never started on a directly loaded card).
    const onPause = () => {
      if (ioPausing.current) ioPausing.current = false
      else userPaused.current = true
    }
    const onPlay = () => {
      userPaused.current = false
    }
    el.addEventListener('pause', onPause)
    el.addEventListener('play', onPlay)
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting && !userPaused.current) el.play().catch(() => {})
          else if (!e.isIntersecting && !el.paused) {
            ioPausing.current = true
            el.pause()
          }
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    // Start now, without waiting for the observer's first report (a
    // background tab delivers it late); it still pauses a clip that is out of view.
    el.play().catch(() => {})
    return () => {
      io.disconnect()
      el.removeEventListener('pause', onPause)
      el.removeEventListener('play', onPlay)
      // A live PRM (or data) flip that turns loops off must stop the motion
      // NOW, not at the clip's natural end (the codebase's PRM doctrine).
      el.pause()
    }
  }, [starts])

  if (!entry) return null
  const src = entry.sources[0]
  if (!src) return null
  const poster = pickPoster(entry.poster)

  return (
    <video
      ref={ref}
      controls
      playsInline
      muted={starts}
      loop={loops}
      preload={prm || prefersStatic() ? 'none' : 'metadata'}
      poster={poster ? BASE + poster.file : undefined}
      aria-label={ariaLabel}
      width={src.w}
      height={src.h}
      className={`block h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
    >
      {entry.sources.map(s => (
        <source key={s.file} src={BASE + s.file} type={s.type} />
      ))}
    </video>
  )
}
