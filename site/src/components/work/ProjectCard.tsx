// THE PROJECT CARD (2026-12-06, the project-page run). It replaces the plate
// of WorkOverlay at both mount points (pages/Work.tsx, pages/ShowcaseRoute.tsx).
// NOT YET SIGNED OFF as a whole: Emilie ruled every part on the Sensi
// prototype, then asked for it on all 23 projects ("apply the redesign to all
// the projects", "one site for the project cards").
//
// HER RULINGS, all of 6 and 7 Dec 2026:
//   - Layout A1, "the book": page one = name, question, record, the cover
//     media and the story in one row; page two = the captioned figures.
//   - The pages are named on index TABS on the card's top edge and SLIDE.
//   - Captions are just the NAME of the thing; the sentence shows only when a
//     picture is opened. (A hover reveal was built and removed: "gimmicky".)
//   - Picture hover = the red line.
//   - More is curated (data/cardPicks.json): at most six, at least two or no
//     button. It is a small pile in a foot row on page two only, rises over
//     the card with Back, and its pictures GROW IN PLACE.
//   - The record keeps seven rows. No foot bar.
//   - Page two is grid C (lead across, boxes below) or grid A (lead and
//     register at true picture shapes), per card, by its pictures.
// MINE, not yet ruled: three figures where only three are good; no page two
// for the podcast and the XR lab; each box takes its picture's own ground.
//
// WHAT WorkOverlay TAUGHT, KEPT: a native <dialog> opened once (never per
// project, or the backdrop blinks), Escape peels one layer per press,
// `data-spine-ready` for scripts/prerender.mjs, the title takes focus, paging
// projects REPLACES the history entry, the neighbours' own drawings on the
// rails, the phone's grab-and-pull and sideways swipe.
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Img from '../Img'
import { LENSES } from '../Lens'
import QuestionsDot from './QuestionsDot'
import { WORK_ARTIFACTS } from './artifacts'
import { neighborsOf, relatedThoughts } from './neighbors'
import { StageContent, type MediaPage } from './WorkOverlay'
import useSheetSwipe from './useSheetSwipe'
import useSheetPage from './useSheetPage'
import useScrollLock from '../../hooks/useScrollLock'
import useHasHover from '../../hooks/useHasHover'
import { loadSpine, type ProjectSpine } from '../../content/projects'
import { vtName } from '../../lib/viewTransition'
import { PILLAR_PATH, isPillarRelated } from '../../lib/pillar'
import type { WorkEntry } from '../../data/work'
import images from '../../data/images.json'
import PICKS from '../../data/cardPicks.json'

type Pick = { name: string; label?: string; dark?: boolean }
type Picks = { img: string; grid: string; figures: Pick[]; more: Pick[] }
type ImgRow = { name: string; alt?: string; aspect?: number }
type OpenViewer = (list: string[], index: number) => void

// THE RULE (Emilie, 2026-12-06): at most SIX behind More; fewer than TWO and
// the project has no More at all. Never padded.
const MORE_MAX = 6
const MORE_MIN = 2

// One card's pictures: which folder, and what each one is called, says and sits on.
type CardData = { SLUG: string; altOf: (n: string) => string; aspectOf: (n: string) => number; labelOf: (n: string) => string; bgOf: (n: string) => string }
const CardCtx = createContext<CardData | null>(null)
const useCard = () => useContext(CardCtx) as CardData

function picksFor(entry: WorkEntry): Picks {
  const p = (PICKS as Record<string, Picks>)[entry.slug]
  return p ?? { img: entry.cover?.slug ?? entry.slug, grid: 'c', figures: [], more: [] }
}
function cardData(picks: Picks): CardData {
  const rows = ((images as unknown as Record<string, ImgRow[]>)[picks.img] ?? []) as ImgRow[]
  const all = [...picks.figures, ...picks.more]
  const row = (n: string) => rows.find((r) => r.name === n)
  const pick = (n: string) => all.find((p) => p.name === n)
  return {
    SLUG: picks.img,
    altOf: (n) => row(n)?.alt ?? '',
    aspectOf: (n) => row(n)?.aspect ?? 1.5,
    labelOf: (n) => pick(n)?.label ?? row(n)?.alt ?? '',
    // THE GROUND FOLLOWS THE PICTURE: a dark capture sits on ink, a drawing on paper.
    bgOf: (n) => (pick(n)?.dark ? '#0f1012' : '#ffffff'),
  }
}

const LABEL = 'm-0 font-mono text-micro tracking-[0.16em] text-[var(--lang-ink-muted)] uppercase'
const SHEET =
  'relative bg-[var(--lang-glass-2-solid)] text-[var(--lang-ink)] rounded-[var(--r-sheet)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]'
const DISC =
  'grid shrink-0 cursor-pointer place-items-center rounded-full border-[0.5px] border-[var(--lang-hairline)] bg-[var(--lang-glass-2-solid)] text-[var(--lang-ink)] transition-colors duration-150 hover:border-[var(--lang-interaction)] hover:text-[var(--lang-interaction)] disabled:cursor-default disabled:opacity-25'

// ESCAPE PEELS ONE LAYER: the opened picture, then the More layer, never two
// at once (the real sheet's own rule). The last one opened closes first.
const escStack: (() => void)[] = []
function useEscape(active: boolean, close: () => void) {
  useEffect(() => {
    if (!active) return
    escStack.push(close)
    return () => {
      const i = escStack.lastIndexOf(close)
      if (i >= 0) escStack.splice(i, 1)
    }
  }, [active, close])
}
// While a picture is open the arrow keys step PICTURES, not pages.
let arrowLock = 0
function useArrowLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    arrowLock += 1
    return () => {
      arrowLock -= 1
    }
  }, [active])
}

// ---------------------------------------------------------------- pieces
// ONE FIGURE. It spans two rows of the page's grid (picture, caption) and
// borrows them (subgrid), so every caption in a row shares one band.
function Fig({ name, n, onOpen, sizes, ratio, hug = false, className = '' }: { name: string; n: string; onOpen: () => void; sizes: string; ratio?: number; hug?: boolean; className?: string }) {
  const { SLUG, altOf, labelOf, bgOf } = useCard()
  const full = altOf(name)
  return (
    <figure className={`group/fig row-span-2 m-0 grid min-h-0 min-w-0 grid-rows-subgrid ${hug ? 'justify-self-start' : ''} ${className}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${full}`}
        style={{ background: bgOf(name), ...(ratio ? { aspectRatio: String(ratio) } : {}) }}
        className={`relative block min-h-0 cursor-zoom-in overflow-hidden rounded-[10px] border-[0.5px] border-[var(--lang-hairline)] p-0 transition-[border-color,box-shadow] duration-150 hover:border-[var(--lang-interaction)] hover:shadow-[0_0_0_1px_var(--lang-interaction)] focus-visible:border-[var(--lang-interaction)] ${hug ? 'h-full w-auto max-w-full' : ratio ? 'w-full' : 'h-full w-full'}`}
      >
        <Img slug={SLUG} name={name} alt={full} sizes={sizes} className="block h-full w-full object-contain" />
      </button>
      <figcaption className="flex items-start gap-2.5 overflow-hidden pt-2.5 font-serif text-[13.5px] leading-[18px] whitespace-nowrap text-[var(--lang-ink-muted)]">
        <span className="shrink-0 font-mono text-micro leading-[18px] tracking-[0.12em] uppercase transition-colors duration-150 group-hover/fig:text-[var(--lang-interaction)]">Fig {n}</span>
        <span className="min-w-0 overflow-hidden text-ellipsis">{labelOf(name)}</span>
      </figcaption>
    </figure>
  )
}

type LedgerRow = 'type' | 'award' | 'where' | 'who' | 'with' | 'myPart' | 'stack' | 'links'
const LEDGER_ALL: LedgerRow[] = ['type', 'award', 'where', 'who', 'myPart', 'stack', 'links']
function Ledger({ entry, rows = LEDGER_ALL, labels = true }: { entry: WorkEntry; rows?: LedgerRow[]; labels?: boolean }) {
  const K = 'text-[0.85em] tracking-[0.15em] opacity-70'
  const links = (
    <span className="flex flex-wrap gap-x-2.5">
      {entry.links.map((l, i) => (
        <span key={l.href} className="flex gap-x-2.5">
          {i > 0 && <span aria-hidden="true">·</span>}
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="lowercase text-[var(--lang-interaction)] no-underline hover:underline">
            {l.label}
          </a>
        </span>
      ))}
    </span>
  )
  const value: Record<LedgerRow, [string, ReactNode] | null> = {
    type: ['TYPE', LENSES[entry.lens].label],
    award: entry.awardFace ? ['AWARD', entry.awardFace] : null,
    where: ['WHERE', entry.where],
    who: ['WHO', entry.who],
    with: ['WITH', `${entry.where} · ${entry.who}`],
    myPart: entry.myPart ? ['MY PART', entry.myPart] : null,
    stack: ['STACK', entry.tech],
    links: entry.links.length ? ['LINKS', links] : null,
  }
  return (
    <div className={`grid items-baseline gap-y-1 font-mono text-micro tracking-[0.08em] text-[var(--lang-ink-muted)] ${labels ? 'grid-cols-[auto_1fr] gap-x-3.5' : 'grid-cols-1'}`}>
      {rows.map((r) => {
        const v = value[r]
        if (!v) return null
        return (
          <span key={r} className="contents">
            {labels && <span className={K}>{v[0]}</span>}
            <span className="lowercase">{v[1]}</span>
          </span>
        )
      })}
    </div>
  )
}

function Steps({ how, className }: { how: ReactNode[]; className: string }) {
  return (
    <ol className={`m-0 list-decimal pl-5 ${className}`}>
      {how.map((s, i) => (
        <li key={i} className="mb-2 break-inside-avoid pl-1">
          {s}
        </li>
      ))}
    </ol>
  )
}

// THE COVER MEDIA of page one: the film, the live launch, the conversation, or
// the cover picture. Never one of page two's figures.
function Lead({ entry, wide = false, openViewer, boxRef }: { entry: WorkEntry; wide?: boolean; openViewer: OpenViewer; boxRef?: RefObject<HTMLDivElement | null> }) {
  const page: MediaPage | null =
    entry.hero === 'video' && entry.heroVideo
      ? { kind: 'video', video: entry.heroVideo }
      : entry.hero === 'live' && entry.live && entry.cover
        ? { kind: 'live', cover: entry.cover, live: entry.live }
        : entry.hero === 'audio' && entry.audio && entry.pullQuote
          ? { kind: 'audio', audio: entry.audio, quote: entry.pullQuote }
          : entry.cover
            ? { kind: 'image', pic: entry.cover, imgIndex: 0 }
            : null
  if (!page) return null
  return (
    <div ref={boxRef} className={`aspect-video overflow-hidden ${wide ? 'w-full' : 'ml-auto h-[min(340px,34vh)]'} rounded-[var(--r-image)] border-[0.5px] border-[var(--lang-hairline)] ${page.kind === 'video' ? 'bg-black' : 'bg-white'}`}>
      <StageContent page={page} autoStart onZoom={() => page.kind === 'image' && openViewer([page.pic.name], 0)} />
    </div>
  )
}

// One tile of the More grid: no caption on the page. The edge turns red under
// the pointer and the other tiles step back; the sentence shows once it grows.
function MoreTile({ name, onOpen, hidden = false, tileRef }: { name: string; onOpen: () => void; hidden?: boolean; tileRef?: (el: HTMLButtonElement | null) => void }) {
  const { SLUG, altOf, bgOf } = useCard()
  return (
    <button
      ref={tileRef}
      type="button"
      onClick={onOpen}
      aria-label={`Open: ${altOf(name)}`}
      style={{ background: bgOf(name) }}
      className={`more-tile relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-[10px] border-[0.5px] border-[var(--lang-hairline)] p-0 hover:border-[var(--lang-interaction)] hover:shadow-[0_0_0_1px_var(--lang-interaction)] focus-visible:border-[var(--lang-interaction)] ${hidden ? 'is-hidden' : ''}`}
    >
      <Img slug={SLUG} name={name} alt={altOf(name)} sizes="520px" className="block h-full w-full object-contain" />
    </button>
  )
}
const gridCols = (n: number) => (n <= 4 ? 'grid-cols-2 px-[9%]' : 'grid-cols-3')

type Rect = { top: number; left: number; width: number; height: number }
function MoreExpandFlow({ names }: { names: string[] }) {
  const { SLUG, altOf, bgOf } = useCard()
  const box = useRef<HTMLDivElement>(null)
  const tiles = useRef<(HTMLButtonElement | null)[]>([])
  const [open, setOpen] = useState<number | null>(null)
  const [full, setFull] = useState(false)
  const [rect, setRect] = useState<Rect | null>(null)
  const openRef = useRef<number | null>(null)
  openRef.current = open

  const measure = (i: number): Rect | null => {
    const b = box.current?.getBoundingClientRect()
    const t = tiles.current[i]?.getBoundingClientRect()
    return b && t ? { top: t.top - b.top, left: t.left - b.left, width: t.width, height: t.height } : null
  }
  const openAt = (i: number) => {
    setRect(measure(i))
    setOpen(i)
    setFull(false)
    requestAnimationFrame(() => requestAnimationFrame(() => setFull(true)))
  }
  const close = useCallback(() => {
    const i = openRef.current
    if (i === null) return
    setRect(measure(i))
    setFull(false)
    window.setTimeout(() => setOpen(null), 340)
  }, [])
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + names.length) % names.length)), [names.length])
  useEscape(open !== null, close)
  useArrowLock(open !== null)
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  const name = open === null ? null : names[open]!
  return (
    <div ref={box} className="relative h-full">
      <div className={`more-grid grid h-full content-center gap-5 ${gridCols(names.length)}`}>
        {names.map((n, i) => (
          <MoreTile key={n} name={n} hidden={open !== null} onOpen={() => openAt(i)} tileRef={(el) => void (tiles.current[i] = el)} />
        ))}
      </div>
      {name && rect && (
        <div
          className="more-grow absolute z-10 flex flex-col"
          style={full ? { top: 0, left: 0, width: '100%', height: '100%' } : { top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Put the picture back"
            style={{ background: bgOf(name) }}
            className="relative block min-h-0 w-full flex-1 cursor-zoom-out overflow-hidden rounded-[10px] border-[0.5px] border-[var(--lang-interaction)] p-0"
          >
            <span key={name} data-swap className="block h-full w-full">
              <Img slug={SLUG} name={name} alt={altOf(name)} sizes="1000px" className="block h-full w-full object-contain" />
            </span>
          </button>
          <div className={`flex items-center gap-4 overflow-hidden transition-[max-height,opacity,margin] duration-200 ${full ? 'mt-3 max-h-16 opacity-100 delay-200' : 'mt-0 max-h-0 opacity-0'}`}>
            <p className="m-0 flex-1 font-serif text-[14px] leading-snug text-[var(--lang-ink-muted)]">
              <span className="mr-2 font-mono text-micro tracking-[0.12em] uppercase">
                {(open ?? 0) + 1} / {names.length}
              </span>
              {altOf(name)}
            </p>
            <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className={`${DISC} h-9 w-9 text-[15px]`}>
              ‹
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next picture" className={`${DISC} h-9 w-9 text-[15px]`}>
              ›
            </button>
            <button type="button" onClick={close} className={`${DISC} h-9 px-4 font-mono text-micro tracking-[0.14em] uppercase`}>
              Back to all
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Pile({ names, w, h, step }: { names: string[]; w: number; h: number; step: number }) {
  const { SLUG } = useCard()
  const pose = [
    'z-30',
    'z-20 translate-x-[var(--s)] -translate-y-[var(--s)] opacity-80 group-hover:translate-x-[calc(var(--s)*2)] group-hover:rotate-2',
    'z-10 translate-x-[calc(var(--s)*2)] -translate-y-[calc(var(--s)*2)] opacity-55 group-hover:translate-x-[calc(var(--s)*4)] group-hover:rotate-[4deg]',
  ]
  return (
    <span className="relative block shrink-0" style={{ width: w, height: h, marginRight: step * 2, marginTop: step * 2, ['--s' as string]: `${step}px` }}>
      {names.slice(0, 3).map((n, i) => (
        <span
          key={n}
          className={`absolute inset-0 overflow-hidden rounded-[4px] border-[0.5px] border-[var(--lang-hairline)] bg-white transition-[transform,border-color] duration-200 ${pose[i]} ${i === 0 ? 'group-hover:border-[var(--lang-interaction)]' : ''}`}
        >
          <Img slug={SLUG} name={n} alt="" sizes="160px" className="block h-full w-full object-cover" />
        </span>
      ))}
    </span>
  )
}

function FootMore({ names, onOpen }: { names: string[]; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} data-arrive className="group pointer-events-auto flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0 font-mono text-micro tracking-[0.14em] text-[var(--lang-ink)] uppercase">
      <Pile names={names} w={36} h={22} step={3} />
      <span className="transition-colors duration-150 group-hover:text-[var(--lang-interaction)]">+{names.length} more pictures</span>
    </button>
  )
}

// ---------------------------------------------------------------- THE CARD
type CardProps = { entry: WorkEntry; spine: ProjectSpine | null; picks: Picks; dialogRef: RefObject<HTMLDialogElement | null>; titleId: string; openViewer: OpenViewer; onClose: () => void; goTo: (id: string) => void }

function useThoughts(entry: WorkEntry) {
  const related = relatedThoughts(entry.id)
  // The pillar's own coinage on a pillar-related project opens the essay.
  const route = (t: { id: string; route: string }) => (t.id === 'bim' && isPillarRelated(entry.tags) ? PILLAR_PATH : t.route)
  return { related, route }
}

function Card({ entry, spine, picks, dialogRef, titleId, openViewer, onClose, goTo }: CardProps) {
  const { aspectOf } = useCard()
  const figures = picks.figures.map((p) => p.name)
  const rest = picks.more.length >= MORE_MIN ? picks.more.slice(0, MORE_MAX).map((p) => p.name) : []
  const hasMore = rest.length > 0 && figures.length > 0
  const twoPages = figures.length > 0
  const SMALL = 'm-0 font-serif text-[length:var(--story,clamp(12.5px,1.66vh,15px))] leading-[1.5] text-[var(--lang-ink)]'

  const [page, setPage] = useState(0)
  const [layer, setLayer] = useState(false) // More, risen over the card
  const closeLayer = useCallback(() => setLayer(false), [])
  useEscape(layer, closeLayer)
  const neighbors = neighborsOf(entry.id)
  const { related, route } = useThoughts(entry)
  const [drawer, setDrawer] = useState(false)
  const closeDrawer = useCallback(() => setDrawer(false), [])
    const drawerRef = useRef<HTMLDivElement>(null)
  const hasHover = useHasHover()
  useEscape(drawer, closeDrawer)
  useEffect(() => {
    if (!drawer) return
    const out = (e: Event) => {
      if (!drawerRef.current?.contains(e.target as Node)) setDrawer(false)
    }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [drawer])
  // A MODAL FOCUSES ITS SUBJECT, NOT ITS CLOSE CONTROL (her ruling 2026-08-04).
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  const question = entry.question ?? entry.dek ?? ''
  const cut = question.lastIndexOf(' ') + 1

  // THE STORY FITS ITS PAGE: where a long story would run past the foot, its
  // letter steps down (never under 11.5px) until the page holds it. Under
  // that the page scrolls. Re-run when the words land, on resize, and when
  // the fonts finish loading.
  const oneRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = oneRef.current
    const sec = el?.parentElement
    if (!el || !sec) return
    const fit = () => {
      el.style.removeProperty('--story')
      for (const px of [13.5, 13, 12.5, 12, 11.5]) {
        if (sec.scrollHeight <= sec.clientHeight + 1) break
        el.style.setProperty('--story', `min(${px}px, clamp(12.5px,1.66vh,15px))`)
      }
    }
    fit()
    window.addEventListener('resize', fit)
    let live = true
    document.fonts?.ready.then(() => live && fit())
    return () => {
      live = false
      window.removeEventListener('resize', fit)
    }
  }, [spine])

  const pageOne = (
    <div ref={oneRef} className="flex min-h-full flex-col">
      <div className="grid grid-cols-[1fr_auto] gap-10">
        <div className="flex flex-col">
          <h2 ref={titleRef} id={titleId} tabIndex={-1} className="m-0 text-[34px] leading-tight font-semibold tracking-[-0.01em] outline-none">
            {entry.title}
          </h2>
          <p className="mt-3 mb-0 max-w-[37ch] font-serif text-[21px] leading-snug italic">
            {question.slice(0, cut)}
            <span className="whitespace-nowrap">
              {question.slice(cut)}
              {spine?.alsoAnswers && spine.alsoAnswers.length > 0 && (
                <span className="ml-1.5 not-italic">
                  <QuestionsDot also={spine.alsoAnswers} dialogRef={dialogRef} />
                </span>
              )}
            </span>
          </p>
          <div className="mt-auto pt-5">
            <Ledger entry={entry} />
          </div>
        </div>
        <Lead entry={entry} openViewer={openViewer} />
      </div>
      {/* The story renders NOTHING while its chunk loads, never a skeleton. */}
      {spine && (
        <div className="mt-[2.8vh] grid grid-cols-3 gap-9">
          <div>
            <section data-beat="what">
              <p className={LABEL}>What</p>
              <p className={`${SMALL} mt-2`}>{spine.what}</p>
            </section>
            <section data-beat="why" className="mt-4">
              <p className={LABEL}>Why</p>
              <p className={`${SMALL} mt-2`}>{spine.why}</p>
            </section>
          </div>
          <section data-beat="how">
            <p className={LABEL}>How</p>
            {spine.how && spine.how.length > 0 && <Steps how={spine.how} className={`${SMALL} mt-2`} />}
          </section>
          <section data-beat="outcome">
            <p className={LABEL}>What came of it</p>
            <p className={`${SMALL} mt-2`}>{spine.outcome}</p>
          </section>
        </div>
      )}
    </div>
  )

  // PAGE TWO, ONE GRID: picture, caption, a 24px breath, picture, caption.
  //   C: the lead runs the full width, equal boxes below, pictures whole.
  //   A: lead and register at true picture shapes. The columns are the
  //      register pictures' aspects, which makes the row one height; the lead
  //      spans two. The grid's width follows the room's height.
  const m = Math.max(0, figures.length - 1) // pictures in the register row
  const asp = figures.map(aspectOf)
  const GAP = 24
  const CAPH = 28
  const sum = asp.slice(1).reduce((a, b) => a + b, 0) || 1
  const span = Math.min(2, m)
  const sSpan = asp.slice(1, 1 + span).reduce((a, b) => a + b, 0)
  const a0 = asp[0] ?? 1.5
  const k = sSpan / sum / a0 + 1 / sum // height gained per pixel of width
  const fixed = (-(m - 1) * GAP * (sSpan / sum)) / a0 + ((span - 1) * GAP) / a0 - ((m - 1) * GAP) / sum + 2 * CAPH + GAP
  const f = (i: number, sizes: string, cls: string, true_ = false, hug = false) => (
    <Fig key={figures[i]} name={figures[i] as string} n={String(i + 1)} onOpen={() => openViewer(figures, i)} sizes={sizes} className={cls} ratio={true_ || hug ? asp[i] : undefined} hug={hug} />
  )
  // GRID C, A LEAD THAT IS NOT WIDE: in a full-width box it would float with
  // empty frame either side, so its box takes the picture's own shape and
  // keeps the page's left edge. (Sensi's dark leads stay boxed, as she ruled.)
  const leadFill = Math.min(1, (a0 * 330) / 1092)
  const hugLead = leadFill < (picks.figures[0]?.dark ? 0.5 : 0.75)
  const arrange = picks.grid === 'a' && m >= 2 ? 'a' : 'c'
  const pageTwo = twoPages && (
    <div className="flex h-full min-h-[420px] flex-col pb-1">
      {arrange === 'a' ? (
        <div className="min-h-0 flex-1 [container-type:size]">
          <div
            className="mx-auto grid grid-rows-[auto_auto_24px_auto_auto] gap-x-6"
            style={{ gridTemplateColumns: asp.slice(1).map((a) => `minmax(0,${a}fr)`).join(' '), width: `min(100cqw, calc((100cqh - ${fixed.toFixed(1)}px) / ${k.toFixed(4)}))` }}
          >
            {f(0, '760px', 'col-span-2 row-start-1', true)}
            {figures.slice(1).map((_, j) => f(j + 1, '420px', 'row-start-4', true))}
          </div>
        </div>
      ) : (
        <div className={`grid min-h-0 flex-1 ${m === 2 ? 'grid-cols-2' : 'grid-cols-3'} ${m > 0 ? 'grid-rows-[minmax(0,1.25fr)_auto_24px_minmax(0,1fr)_auto]' : 'grid-rows-[minmax(0,1fr)_auto]'} gap-x-6`}>
          {f(0, '1100px', `${m === 2 ? 'col-span-2' : 'col-span-3'} row-start-1`, false, hugLead)}
          {figures.slice(1).map((_, j) => f(j + 1, m === 2 ? '560px' : '380px', 'row-start-4'))}
        </div>
      )}
      {hasMore && (
        <div className="mt-4 flex justify-end">
          <FootMore names={rest} onOpen={() => setLayer(true)} />
        </div>
      )}
    </div>
  )

  const stops: { id: string; name: string; node: ReactNode }[] = [{ id: 'project', name: 'The project', node: pageOne }]
  if (twoPages) stops.push({ id: 'figures', name: 'The figures', node: pageTwo })
  const n = stops.length
  const at = Math.min(page, n - 1)
  const goPage = useCallback(
    (i: number) => {
      setLayer(false)
      setPage(Math.max(0, Math.min(n - 1, i)))
    },
    [n],
  )
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (arrowLock > 0 || layer) return
      if (e.key === 'ArrowRight') goPage(at + 1)
      if (e.key === 'ArrowLeft') goPage(at - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goPage, at, layer])
  // A sideways push on a trackpad turns the page too.
  const cool = useRef(0)
  const onWheel = (e: React.WheelEvent) => {
    if (layer) return
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 24 && Date.now() > cool.current) {
      cool.current = Date.now() + 650
      goPage(at + (e.deltaX > 0 ? 1 : -1))
    }
  }

  return (
    <div
      className="pc-root fixed inset-0 grid place-items-center pt-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* OUTSIDE THE CARD = OTHER PROJECTS: each rail is the neighbour's own
          ink drawing in a disc, its name beneath (her rulings of 2026-08-20). */}
      {neighbors &&
        (
          [
            { nb: neighbors.prev, side: 'left-4 xl:left-8', word: 'Previous' },
            { nb: neighbors.next, side: 'right-4 xl:right-8', word: 'Next' },
          ] as const
        ).map(({ nb, side, word }) => (
          <button key={word} type="button" onClick={() => goTo(nb.id)} className={`group fixed top-1/2 z-10 hidden w-24 -translate-y-1/2 cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 min-[1200px]:flex ${side}`}>
            <span
              aria-hidden="true"
              className="flex size-18 items-center justify-center rounded-[var(--r-pill)] border-[0.5px] border-[var(--lang-hairline)] bg-[var(--lang-glass-2-solid)] p-1.5 transition-[transform,border-color] group-hover:scale-105 group-hover:border-[var(--lang-ink-muted)]"
              style={{ '--plate-accent': LENSES[nb.lens].pen } as CSSProperties}
            >
              <span className="work-art work-art--rail">{WORK_ARTIFACTS[nb.id]}</span>
            </span>
            <span className="text-center font-mono text-micro leading-snug tracking-[0.1em] text-white uppercase [text-shadow:0_1px_10px_rgba(11,14,19,0.85),0_0_2px_rgba(11,14,19,0.6)]">{nb.faceTitle ?? nb.title}</span>
            <span className="sr-only">
              {word} project: {nb.title}
            </span>
          </button>
        ))}
      <div className={`${SHEET} flex h-[min(820px,calc(100dvh-104px))] w-[var(--card-w)] flex-col`} style={{ viewTransitionName: vtName(`/work/${entry.id}`) }}>
        {/* ON THE CARD'S EDGE = LEAVING THE STORY: close, and the thoughts tab. */}
        <button type="button" onClick={onClose} aria-label="Close project" className="absolute top-0 -right-[60px] grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-[var(--lang-glass-2-solid)] text-[15px] text-[var(--lang-ink)] shadow-md transition-colors duration-150 hover:text-[var(--lang-interaction)]">
          ✕
        </button>
        {related.length > 0 && (
          <div
            ref={drawerRef}
            // HOVER OPENS IT where a pointer exists (her ask, 2026-12-06: "for
            // the thoughts tab, I would want to have it as a hover"); a press
            // opens it everywhere. THE WRAPPER OWNS THE TAB'S BOX: the tab
            // hides while the panel is open, and a wrapper that collapsed
            // under the pointer would close and reopen in a loop (the lag of
            // 2026-08-20). The panel is this wrapper's child and overlaps the
            // tab's ground, so the path from tab to panel never crosses a gap.
            className="absolute top-[86px] left-full z-30 h-[104px] w-9"
            onPointerEnter={(e) => {
              if (hasHover && e.pointerType === 'mouse') setDrawer(true)
            }}
            onPointerLeave={() => {
              if (hasHover) setDrawer(false)
            }}
          >
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-expanded={drawer}
              aria-label="The thoughts this project made"
              className={`h-[104px] w-9 cursor-pointer items-center justify-center rounded-r-[14px] border-0 bg-[var(--lang-glass-2-solid)] p-0 text-[var(--lang-ink-muted)] shadow-md transition-colors duration-150 hover:text-[var(--lang-interaction)] ${drawer ? 'hidden' : 'flex'}`}
            >
              <span aria-hidden="true" className="rotate-90 font-mono text-micro tracking-[0.2em]">
                THOUGHTS
              </span>
            </button>
            {drawer && (
              <div data-layer className="fixed right-[max(1rem,calc((100vw_-_var(--card-w))/2_-_15.5rem))] w-60 rounded-xl border-[0.5px] border-[var(--lang-hairline)] bg-[var(--lang-glass-2-solid)] p-[5px] shadow-[0_10px_30px_rgba(11,14,19,0.35)]">
                <p className="m-0 px-[11px] pt-1.5 pb-1 font-mono text-[9px] tracking-[0.18em] text-[var(--lang-ink-muted)] uppercase">Made me think of</p>
                <ul className="m-0 list-none p-0">
                  {related.map((t) => (
                    <li key={t.id}>
                      <Link to={route(t)} viewTransition className="reach-drawer__row reach-drawer__row--title w-full no-underline">
                        {t.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TABS: the pages named on the card's top edge, like a book's index tabs. */}
        {twoPages && (
          <div className="absolute bottom-full left-11 flex items-end gap-1.5">
            {stops.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goPage(i)}
                aria-current={i === at ? 'page' : undefined}
                className={`flex cursor-pointer items-center rounded-t-[12px] border-0 px-5 font-mono text-micro tracking-[0.16em] uppercase transition-colors duration-150 ${i === at ? 'h-[40px] bg-[var(--lang-glass-2-solid)] text-[var(--lang-ink)]' : 'h-[36px] bg-[color-mix(in_srgb,var(--lang-glass-2-solid)_60%,transparent)] text-[var(--lang-ink)] hover:bg-[var(--lang-glass-2-solid)] hover:text-[var(--lang-interaction)]'}`}
              >
                <span className="mr-2 opacity-50">{i + 1}</span>
                {s.name}
              </button>
            ))}
          </div>
        )}

        <div onWheel={onWheel} className="relative min-h-0 flex-1 overflow-hidden rounded-[var(--r-sheet)]">
          <div className="pc-track flex h-full" style={{ transform: `translateX(${-at * 100}%)` }}>
            {stops.map((s, i) => (
              // A SHORT WINDOW SCROLLS THE PAGE (under about 720px tall the
              // story no longer fits): the page scrolls inside the card, quietly.
              <section key={s.id} data-card-page={s.id} inert={i !== at} className="no-scrollbar h-full w-full shrink-0 overflow-x-hidden overflow-y-auto px-11 pt-9 pb-8">
                {s.node}
              </section>
            ))}
          </div>
        </div>

        {/* MORE, A LAYER: it rises over the card and goes back where you were. */}
        {layer && hasMore && (
          <div data-layer className="absolute inset-0 z-20 flex flex-col rounded-[var(--r-sheet)] bg-[var(--lang-glass-2-solid)] px-11 pt-7 pb-7">
            <div className="flex shrink-0 items-center justify-between">
              <p className={LABEL}>
                {entry.title} · more pictures · {rest.length}
              </p>
              <button type="button" onClick={closeLayer} className={`${DISC} h-9 px-4 font-mono text-micro tracking-[0.14em] uppercase`}>
                ‹ Back
              </button>
            </div>
            <div className="mt-5 min-h-0 flex-1">
              <MoreExpandFlow names={rest} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Viewer({ list, index, onIndex, onClose }: { list: string[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { SLUG, altOf, bgOf } = useCard()
  const name = list[index]!
  const step = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex])
  useEscape(true, onClose)
  useArrowLock(true)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])
  return (
    <div className="fixed inset-0 z-40">
      <button type="button" onClick={onClose} aria-label="Close the picture" className="absolute inset-0 cursor-zoom-out border-0 bg-black/25 p-0" />
      <div data-layer className="absolute inset-[3vh_3vw] flex flex-col gap-4 rounded-[var(--r-sheet)] bg-[var(--lang-glass-2-solid)] p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
        <button type="button" onClick={onClose} aria-label="Close the picture" style={{ background: bgOf(name) }} className="block min-h-0 w-full flex-1 cursor-zoom-out overflow-hidden rounded-[10px] border-0 p-0">
          <span key={name} data-swap className="block h-full w-full">
            <Img slug={SLUG} name={name} alt={altOf(name)} sizes="94vw" priority className="block h-full w-full object-contain" />
          </span>
        </button>
        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3">
          <p className="m-0 min-w-[220px] flex-1 font-serif text-[15px] leading-snug text-[var(--lang-ink-muted)]">
            <span className="mr-2.5 font-mono text-micro tracking-[0.12em] uppercase">
              {index + 1} / {list.length}
            </span>
            {altOf(name)}
          </p>
          <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className={`${DISC} h-10 w-10 text-[16px]`}>
            ‹
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next picture" className={`${DISC} h-10 w-10 text-[16px]`}>
            ›
          </button>
          <button type="button" onClick={onClose} className={`${DISC} h-10 px-5 font-mono text-micro tracking-[0.14em] uppercase`}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- THE PHONE
// The two pages stack and you scroll down (a sideways swipe there already
// means "next project"). The two names ride a bar that stays at the top; More
// opens in place, under the figures.
function PhoneFig({ name, n, onOpen }: { name: string; n: string; onOpen: () => void }) {
  const { SLUG, altOf, labelOf, bgOf } = useCard()
  return (
    <figure className="m-0 mt-5">
      <button type="button" onClick={onOpen} aria-label={`View larger: ${altOf(name)}`} style={{ background: bgOf(name) }} className="block w-full cursor-zoom-in overflow-hidden rounded-[10px] border-[0.5px] border-[var(--lang-hairline)] p-0">
        <Img slug={SLUG} name={name} alt={altOf(name)} sizes="92vw" className="block h-auto w-full" />
      </button>
      <figcaption className="mt-2 font-serif text-[13.5px] leading-snug text-[var(--lang-ink-muted)]">
        <span className="mr-1.5 font-mono text-micro tracking-[0.12em] uppercase">Fig {n}</span>
        {labelOf(name)}
      </figcaption>
    </figure>
  )
}

function Phone({ entry, spine, picks, dialogRef, titleId, openViewer, onClose, grabRef, stageRef }: Omit<CardProps, 'goTo'> & { grabRef: RefObject<HTMLDivElement | null>; stageRef: RefObject<HTMLDivElement | null> }) {
  const { SLUG, altOf, bgOf } = useCard()
  const figures = picks.figures.map((p) => p.name)
  const rest = picks.more.length >= MORE_MIN && figures.length > 0 ? picks.more.slice(0, MORE_MAX).map((p) => p.name) : []
  const { related, route } = useThoughts(entry)
  const [more, setMore] = useState(false)
  const [sec, setSec] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  const figs = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])
  const TEXT = 'm-0 font-serif text-[15.5px] leading-[1.55] text-[var(--lang-ink)]'
  const question = entry.question ?? entry.dek ?? ''
  const cut = question.lastIndexOf(' ') + 1
  const jump = (i: number) => (i === 0 ? scroller.current?.scrollTo({ top: 0, behavior: 'smooth' }) : figs.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  const names = figures.length > 0 ? ['The project', 'The figures'] : ['The project']
  return (
    <div ref={scroller} onScroll={() => setSec((figs.current?.getBoundingClientRect().top ?? 1e6) < window.innerHeight * 0.45 ? 1 : 0)} className="fixed inset-0 overflow-y-auto overscroll-contain">
      <div className={`${SHEET} mt-[7dvh] min-h-[93dvh] rounded-b-none pb-12`}>
        <div className="sticky top-0 z-20 rounded-t-[var(--r-sheet)] border-b-[0.5px] border-[var(--lang-hairline)] bg-[var(--lang-glass-2-solid)] px-5">
          {/* THE GRAB BAND: drag it down, or flick it, and the sheet goes. */}
          <div ref={grabRef} aria-hidden="true" className="-mx-5 flex h-6 touch-none items-center justify-center select-none">
            <span className="block h-1 w-10 rounded-full bg-[var(--lang-hairline)]" />
          </div>
          <div className="flex items-center gap-5">
            {names.map((name, i) => (
              <button
                key={name}
                type="button"
                onClick={() => jump(i)}
                aria-current={i === sec ? 'true' : undefined}
                className={`cursor-pointer border-0 border-b-[1.5px] bg-transparent px-0 pt-1 pb-2.5 font-mono text-micro tracking-[0.16em] uppercase transition-colors duration-150 ${i === sec ? 'border-[var(--lang-ink)] text-[var(--lang-ink)]' : 'border-transparent text-[var(--lang-ink-muted)]'}`}
              >
                <span className="mr-1.5 opacity-50">{i + 1}</span>
                {name}
              </button>
            ))}
            <button type="button" onClick={onClose} aria-label="Close project" className={`${DISC} mb-1.5 ml-auto h-9 w-9 text-[13px]`}>
              ✕
            </button>
          </div>
        </div>

        <div className="px-5 pt-6">
          <h2 ref={titleRef} id={titleId} tabIndex={-1} className="m-0 text-[30px] leading-tight font-semibold tracking-[-0.01em] outline-none">
            {entry.title}
          </h2>
          <p className="mt-2.5 mb-0 font-serif text-[19px] leading-snug italic">
            {question.slice(0, cut)}
            <span className="whitespace-nowrap">
              {question.slice(cut)}
              {spine?.alsoAnswers && spine.alsoAnswers.length > 0 && (
                <span className="ml-1.5 not-italic">
                  <QuestionsDot also={spine.alsoAnswers} dialogRef={dialogRef} />
                </span>
              )}
            </span>
          </p>
          <div className="mt-5">
            <Lead entry={entry} wide openViewer={openViewer} boxRef={stageRef} />
          </div>
          <div className="mt-5">
            <Ledger entry={entry} />
          </div>
          {spine &&
            (
              [
                ['what', 'What', <p className={TEXT}>{spine.what}</p>],
                ['why', 'Why', <p className={TEXT}>{spine.why}</p>],
                ['how', 'How', spine.how ? <Steps how={spine.how} className={TEXT} /> : null],
                ['outcome', 'What came of it', <p className={TEXT}>{spine.outcome}</p>],
              ] as [string, string, ReactNode][]
            ).map(([beat, label, node]) => (
              <section key={beat} data-beat={beat} className="mt-7 scroll-mt-[84px]">
                <p className={`${LABEL} mb-2`}>{label}</p>
                {node}
              </section>
            ))}
        </div>

        {figures.length > 0 && (
          <section ref={figs} className="mt-10 scroll-mt-[64px] border-t-[0.5px] border-[var(--lang-hairline)] px-5 pt-6">
            <p className={LABEL}>The figures</p>
            {figures.map((name, i) => (
              <PhoneFig key={name} name={name} n={String(i + 1)} onOpen={() => openViewer(figures, i)} />
            ))}
            {rest.length > 0 && (
              <div className="mt-8">
                <button type="button" onClick={() => setMore((x) => !x)} aria-expanded={more} className="group flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0 font-mono text-micro tracking-[0.14em] text-[var(--lang-ink)] uppercase">
                  <Pile names={rest} w={44} h={27} step={3} />
                  <span>{more ? 'Fewer pictures' : `+${rest.length} more pictures`}</span>
                </button>
                {more && (
                  <div data-layer className="mt-4 grid grid-cols-2 gap-2.5">
                    {rest.map((name, i) => (
                      <button key={name} type="button" onClick={() => openViewer(rest, i)} aria-label={`Open: ${altOf(name)}`} style={{ background: bgOf(name) }} className="block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-[8px] border-[0.5px] border-[var(--lang-hairline)] p-0">
                        <Img slug={SLUG} name={name} alt={altOf(name)} sizes="46vw" className="block h-full w-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-10 border-t-[0.5px] border-[var(--lang-hairline)] px-5 pt-6">
            <p className={`${LABEL} mb-2`}>Made me think of</p>
            {related.map((t) => (
              <Link key={t.id} to={route(t)} viewTransition className="block py-2 font-serif text-[16px] text-[var(--lang-interaction)] no-underline">
                {t.title}
              </Link>
            ))}
          </section>
        )}
      </div>
    </div>
  )
}

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 820px)').matches)
  useEffect(() => {
    const m = window.matchMedia('(max-width: 820px)')
    const on = () => setNarrow(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return narrow
}

// ---------------------------------------------------------------- THE SHEET
export default function ProjectCard({ entry, onClose }: { entry: WorkEntry; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = `work-title-${entry.id}`
  const narrow = useNarrow()
  const navigate = useNavigate()
  useScrollLock()

  // OPEN ONCE, CLOSE ONCE: never per project, or the backdrop blinks on every
  // rail press (WorkOverlay's flash, 2026-08-20). The handlers ride refs.
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const peel = useCallback(() => {
    // ONE LAYER PER PRESS: the opened picture, then More, then the drawer, then the card.
    const top = escStack[escStack.length - 1]
    if (top) top()
    else onCloseRef.current()
  }, [])
  useLayoutEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (!dlg.open) dlg.showModal()
    // The keydown-less close request (Android's back gesture) peels the same way.
    const onCancel = (e: Event) => {
      e.preventDefault()
      peel()
    }
    dlg.addEventListener('cancel', onCancel)
    return () => {
      dlg.removeEventListener('cancel', onCancel)
      if (dlg.open) dlg.close()
    }
  }, [peel])

  // One project's prose, fetched by slug when the sheet opens.
  const [spine, setSpine] = useState<ProjectSpine | null>(null)
  useEffect(() => {
    let live = true
    setSpine(null)
    loadSpine(entry.slug).then(
      (s) => {
        if (live) setSpine(s)
      },
      () => {},
    )
    return () => {
      live = false
    }
  }, [entry.slug])

  const picks = useMemo(() => picksFor(entry), [entry])
  const data = useMemo(() => cardData(picks), [picks])
  const [view, setView] = useState<{ list: string[]; index: number } | null>(null)
  const openViewer = useCallback<OpenViewer>((list, index) => setView({ list, index }), [])
  const closeViewer = useCallback(() => setView(null), [])
  useEffect(() => setView(null), [entry.id])

  // PAGING PROJECTS REPLACES the history entry: close and Back both return to
  // the page the sheet was opened over, however far she leafs.
  const goTo = useCallback((id: string) => navigate(`/work/${id}`, { replace: true }), [navigate])
  const neighbors = neighborsOf(entry.id)
  const close = useCallback(() => onCloseRef.current(), [])

  // THE PHONE: pull the grab band down to close; swipe sideways for the next
  // project (never over the cover media, never while a picture is open).
  const grabRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useSheetSwipe(ref, grabRef, close)
  const pagerRef = useRef<{ prev: () => void; next: () => void } | null>(null)
  pagerRef.current = neighbors && narrow && !view ? { prev: () => goTo(neighbors.prev.id), next: () => goTo(neighbors.next.id) } : null
  useSheetPage(ref, stageRef, pagerRef)

  return (
    <>
      <div className="work-veil backdrop-blur-[10px]" aria-hidden="true" />
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        // The prerender contract (scripts/prerender.mjs waits on it).
        data-spine-ready={spine ? '' : undefined}
        className="project-dialog"
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          e.preventDefault()
          // An open question tip closes itself first.
          if (ref.current?.querySelector('[aria-label="Other questions this project answers"]')) return
          e.stopPropagation()
          peel()
        }}
      >
        <style>{`
          .pc-root { --card-w: min(1180px, calc(100vw - 140px)) }
          @media (min-width: 1200px) { .pc-root { --card-w: min(1180px, calc(100vw - 260px)) } }
          .pc-track { transition: transform 520ms cubic-bezier(.22,.8,.2,1) }
          .more-tile { transition: opacity 200ms, border-color 150ms, box-shadow 150ms }
          .more-grid:has(.more-tile:hover) .more-tile:not(:hover) { opacity: .6 }
          .more-tile.is-hidden { opacity: 0; pointer-events: none }
          .more-grow { transition: top 340ms cubic-bezier(.2,.8,.2,1), left 340ms cubic-bezier(.2,.8,.2,1), width 340ms cubic-bezier(.2,.8,.2,1), height 340ms cubic-bezier(.2,.8,.2,1) }
          @keyframes pc-fade { from { opacity: 0 } to { opacity: 1 } }
          @keyframes pc-rise { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
          @keyframes pc-arrive { from { opacity: 0; transform: translateX(-10px) } to { opacity: 1; transform: none } }
          [data-swap] { animation: pc-fade 200ms ease-out both }
          [data-layer] { animation: pc-rise 280ms cubic-bezier(.2,.7,.2,1) both }
          [data-arrive] { animation: pc-arrive 360ms 260ms cubic-bezier(.2,.7,.2,1) both }
          @media (prefers-reduced-motion: reduce) {
            .pc-track, .more-grow, .more-tile { transition: none }
            [data-swap], [data-layer], [data-arrive] { animation: none }
          }
        `}</style>
        <CardCtx.Provider value={data}>
          {/* keyed by project: the card starts again on page one, the dialog stays open */}
          {narrow ? (
            <Phone key={entry.id} entry={entry} spine={spine} picks={picks} dialogRef={ref} titleId={titleId} openViewer={openViewer} onClose={close} grabRef={grabRef} stageRef={stageRef} />
          ) : (
            <Card key={entry.id} entry={entry} spine={spine} picks={picks} dialogRef={ref} titleId={titleId} openViewer={openViewer} onClose={close} goTo={goTo} />
          )}
          {view && <Viewer list={view.list} index={view.index} onIndex={(i) => setView({ list: view.list, index: i })} onClose={closeViewer} />}
        </CardCtx.Provider>
      </dialog>
    </>
  )
}
