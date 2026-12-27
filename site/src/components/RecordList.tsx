import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { RECORD, type RecordLine } from '../data/record'
import { QUIET_LINK } from '../lib/linkStyles'
import { PRERENDERING } from '../lib/prerender'

// THE DATED LIST ON /about (Emilie, 2026-12-27). ONE LINE IS ALWAYS OPEN: press
// another and they trade places. Every panel is given the height of the tallest
// one, so the list never changes size and the centred page beside it never
// moves, which is the one thing she asked of this page.

const MUTED = 'text-[var(--lang-ink-muted)]'
const SERIF = 'font-serif text-[15px] leading-[1.45]'

function Head({ line, mark }: { line: RecordLine; mark: string }) {
  return (
    <span className="grid grid-cols-[1fr_auto] gap-x-4 font-mono text-nav leading-[1.65] uppercase">
      <span className="text-[var(--lang-ink)] transition-colors group-hover:text-[var(--lang-interaction)]">
        {line.title}
      </span>
      <span className={MUTED}>
        {line.year}
        <span aria-hidden="true" className="ml-3 inline-block w-[1ch] text-center">
          {mark}
        </span>
      </span>
      <span className={`col-span-2 ${MUTED}`}>{line.org}</span>
    </span>
  )
}

export default function RecordList({ className = '' }: { className?: string }) {
  const id = useId()
  const [shown, setShown] = useState(() => RECORD.findIndex((r) => r.more))
  const list = useRef<HTMLUListElement>(null)

  // Measured, because the wrap changes with the column and the font. Until it
  // is (and without JS) the open panel is simply as tall as its own words.
  useLayoutEffect(() => {
    const el = list.current
    // The snapshot is taken at ONE width and served to every phone: a height
    // baked into it would clip the words until the page wakes up.
    if (!el || PRERENDERING) return
    const fit = () => {
      const panels = [...el.querySelectorAll<HTMLElement>('.record-fold > div')]
      el.style.setProperty('--record-open', `${Math.max(...panels.map((p) => p.offsetHeight))}px`)
    }
    fit()
    void document.fonts.ready.then(fit)
    const seen = new ResizeObserver(fit)
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  return (
    <section aria-labelledby={id} className={className}>
      <h2 id={id} className={`pb-3.5 font-mono text-nav font-normal uppercase ${MUTED}`}>
        Education and practice
      </h2>
      <ul ref={list}>
        {RECORD.map((line, i) => {
          const open = shown === i
          return (
            <li key={line.title} className="border-t border-[var(--lang-hairline)]">
              {line.more ? (
                <>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${i}`}
                    onClick={() => setShown(i)}
                    className="group block w-full cursor-pointer py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lang-interaction)]"
                  >
                    <Head line={line} mark={open ? '–' : '+'} />
                  </button>
                  <div id={`${id}-${i}`} className="record-fold" data-open={open || undefined} inert={!open}>
                    <div className="pb-3.5">
                      <p className={`${SERIF} text-[var(--lang-ink)]`}>{line.more.say}</p>
                      <p className={`mt-1.5 flex flex-wrap gap-x-4 gap-y-1 ${SERIF}`}>
                        {line.more.work.map((w) => (
                          <Link key={w.id} to={`/work/${w.id}`} viewTransition className={QUIET_LINK}>
                            {w.name}
                          </Link>
                        ))}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-3">
                  <Head line={line} mark="" />
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
