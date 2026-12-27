// THE MINI WINDOW (Emilie, 2026-12-27). A small window that opens from the
// thing you pressed, over a page that does not move.
//
// WHY IT EXISTS: the form on /about first unfolded in the page, which pushed
// the page off centre; then it replaced the page, and she did "not like the
// fact that everything disappears". A window over a still page answers both.
// Its ✕ is the project card's, so there is one way to close things here.
//
// It is NOT modal: the page behind stays readable and reachable. The ✕, Escape
// and a press on the page all close it, and focus returns to the opener.
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'

const EASE = 'cubic-bezier(0.3, 0, 0.1, 1)'
const PHONE = 700
const HEADER = 92 // on a phone: under the nav pill, clear of the keyboard

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export type WindowSpot = { left: number; top: number; width: number }

export default function MiniWindow({
  anchor,
  spot,
  title,
  onClose,
  children,
}: {
  /** What was pressed. The window opens out of its rectangle. */
  anchor: RefObject<HTMLElement | null>
  /** Where the window would like to stand, from the anchor's rectangle. It
   *  only gives way as far as the screen forces it to. */
  spot: (a: DOMRect) => WindowSpot
  title: ReactNode
  onClose: () => void
  children: ReactNode
}) {
  const win = useRef<HTMLDivElement>(null)
  const face = useRef<HTMLDivElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const leaving = useRef<Animation | null>(null)
  const titleId = useId()
  const [at, setAt] = useState<CSSProperties | null>(null)

  const place = useCallback(() => {
    const w = win.current
    const a = anchor.current?.getBoundingClientRect()
    if (!w || !a) return
    const [W, H] = [window.innerWidth, window.innerHeight]
    if (W < PHONE) return setAt({ left: 12, right: 12, top: HEADER })
    const s = spot(a)
    setAt({
      width: s.width,
      left: Math.max(16, Math.min(s.left, W - s.width - 24)),
      top: Math.max(84, Math.min(s.top, H - w.offsetHeight - 44)),
    })
  }, [anchor, spot])

  useLayoutEffect(() => {
    place()
    // Arriving with the window already open: the web fonts may still be landing.
    void document.fonts.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [place])

  // It is unmasked outwards from the anchor's own rectangle, and closes back
  // into it.
  const reveal = useCallback(
    (back: boolean) => {
      const a = anchor.current?.getBoundingClientRect()
      const f = face.current
      if (!a || !f || calm()) return null
      const r = f.getBoundingClientRect()
      const x = Math.min(Math.max(a.left, r.left), r.right - 24)
      const y = Math.min(Math.max(a.top, r.top), r.bottom - 24)
      const right = r.right - Math.min(Math.max(a.right, x + 24), r.right)
      const bottom = r.bottom - Math.min(Math.max(a.bottom, y + 24), r.bottom)
      const small = {
        clipPath: `inset(${y - r.top}px ${right}px ${bottom}px ${x - r.left}px round 12px)`,
        opacity: 0.2,
      }
      const full = { clipPath: 'inset(0 0 0 0 round 22px)', opacity: 1 }
      return f.animate(back ? [full, small] : [small, full], {
        duration: back ? 220 : 380,
        easing: EASE,
        fill: back ? 'forwards' : 'none',
      })
    },
    [anchor],
  )

  const placed = at !== null
  useLayoutEffect(() => {
    if (!placed) return
    reveal(false)
    // The title travels from the words that were pressed.
    const h = head.current
    const a = anchor.current?.getBoundingClientRect()
    if (!h || !a || calm()) return
    const r = h.getBoundingClientRect()
    h.animate(
      [{ transform: `translate(${a.left - r.left}px, ${a.top - r.top}px)` }, { transform: 'none' }],
      { duration: 420, easing: EASE },
    )
  }, [placed, reveal, anchor])

  const close = useCallback(() => {
    if (leaving.current) return
    const done = () => {
      onClose()
      anchor.current?.focus({ preventScroll: true })
    }
    const a = reveal(true)
    if (!a) return done()
    leaving.current = a
    a.onfinish = done
  }, [anchor, onClose, reveal])

  // Replaced by another window while still closing: it must not close that one
  // or pull the focus back.
  useEffect(
    () => () => {
      if (leaving.current) leaving.current.onfinish = null
    },
    [],
  )

  useEffect(() => {
    // A CLICK, not a pointerdown: dragging a phone's page behind the window
    // must scroll it, not close it. And a press that BEGAN inside (selecting
    // text and letting go outside) is not a press on the page.
    let inside = false
    const down = (e: PointerEvent) => {
      inside = !!win.current?.contains(e.target as Node)
    }
    const click = (e: MouseEvent) => {
      const t = e.target as Node
      if (!inside && !win.current?.contains(t) && !anchor.current?.contains(t)) close()
      inside = false
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', down)
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('click', click)
      document.removeEventListener('keydown', key)
    }
  }, [anchor, close])

  return (
    <div
      ref={win}
      role="dialog"
      aria-labelledby={titleId}
      className="mini-window"
      // Until it is placed it is measured, not seen. Opacity, never visibility:
      // the caller's effect focuses a field in this same frame, and a hidden
      // field cannot take the cursor.
      style={at ?? { opacity: 0, left: 0, top: 0 }}
    >
      <div ref={face} className="mini-window__face">
        <div ref={head} id={titleId}>
          {title}
        </div>
        {children}
      </div>
      <button type="button" onClick={close} aria-label="Close" className="mini-window__close">
        ✕
      </button>
    </div>
  )
}
