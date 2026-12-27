import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import { useLocation } from 'react-router-dom'
import MiniWindow from '../components/MiniWindow'
import RecordList from '../components/RecordList'
import SheetPage from '../components/SheetPage'
import DownloadPill from '../components/ui/DownloadPill'
import ContactLinks from '../components/ui/ContactLinks'
import { BookGlyph } from '../components/ui/glyphs'
import { ASK, BIO, ON_MY_MIND } from '../landing/identity'
import { RED_LINK } from '../lib/linkStyles'
import { armSent, playSent } from '../lib/sentSound'

const BASE = import.meta.env.BASE_URL

const EMAIL = 'chidiacemilie@gmail.com'

// The Web3Forms access key, inlined at build time from .env.local locally and
// from the WEB3FORMS_KEY repo secret in CI (.github/workflows/deploy.yml).
// EMPTY IS A SUPPORTED STATE: with no key the form composes a mailto: instead
// of posting, so a missing secret degrades to a working page rather than to a
// dead button.
const W3F_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? ''

// The prose step: 17px is the short-laptop fit, 19px when the room breathes
// (the `tall:` variant, index.css). Class strings stay LITERAL.
// The width is in em, so the lines break in the same places at both sizes.
const PROSE = 'prose-rag font-serif text-[17px] leading-relaxed tall:text-[19px]'
const PARA = `mt-4 max-w-[28.6em] text-[var(--lang-ink)] ${PROSE}`

// THE ABOUT PAGE (Emilie, 2026-12-27). Contact and the CV become one page.
//
// HOW IT GOT HERE, so nobody rebuilds what she turned down. The public CV had
// to be re-tuned for every job, so it left the site. She wanted what was worth
// keeping added to /contact "in a very subtle and simple way", without losing
// that page's essence. She chose cleovalentine.io's set-up with her own words:
// the text, and a narrow dated list.
//
// THE FORM IS A MINI WINDOW AROUND THE QUESTION. Turned down on the way: the
// form always in view; the form in the list's place; the form unfolding under
// the question, which pushed the page off centre; the form replacing the page
// ("everything disappears"). Pressed, the window opens just after "That's
// what's on my mind." with the question as its title, so the sentence still
// reads straight into it. The page never moves and is always centred.
//   - closing keeps what was typed, and DRAFT KEPT says so
//   - SEND waits for all three fields (her rule, 2026-07-29)
//   - /contact arrives here with the window open (`#write`), /cv without it
//
// The text is her LinkedIn About, word for word ("I want this consistency").

/** The address that arrives with the window open (/contact forwards to it). */
const WRITE_HASH = '#write'

type Draft = { email: string; subject: string; message: string }
const EMPTY: Draft = { email: '', subject: '', message: '' }

// THE SEND, drawn (her ask: "a fun animation with a small message"). A thread
// draws itself and a mark lands on the end of it, which is the mind-graph's
// own grammar and an echo of the `scoring` figure where a number travels away
// from its box. Keyframes + the reduced-motion contract live in language.css.
function Sent() {
  return (
    <div className="flex flex-col items-start justify-center">
      <svg
        viewBox="0 0 240 44"
        className="w-full max-w-[240px] text-[var(--lang-ink)]"
        aria-hidden="true"
      >
        <path
          className="sent-line"
          d="M4 30h190"
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <circle className="sent-mark" cx="212" cy="30" r="6" fill="var(--lang-interaction)" />
      </svg>
      {/* One live region so a screen reader hears the outcome
          without the focus moving. */}
      <p role="status" aria-live="polite" className={`sent-word mt-4 text-[var(--lang-ink)] font-serif text-[17px] leading-relaxed`}>
        Landed. I read everything, and I answer most things.
      </p>
    </div>
  )
}

function Label({ name, order, children }: { name: string; order: number; children: ReactNode }) {
  return (
    <label className="ask-field" style={{ ['--i' as string]: order }}>
      <span className="font-mono text-label tracking-[0.14em] text-[var(--lang-ink-muted)] uppercase">
        {name}
      </span>
      {children}
    </label>
  )
}

// HOW IT SENDS: a POST to Web3Forms (her account). The site is static on
// GitHub Pages so there is no server of our own. THE HONEYPOT: the access key
// is in the bundle by design, so anyone can post to it. `botcheck` is a field
// no human can see or tab into; if it arrives filled the submit is dropped and
// the UI reports success anyway.
function AskWindow({
  anchor,
  draft,
  setDraft,
  takeFocus,
  onClose,
}: {
  anchor: RefObject<HTMLButtonElement | null>
  draft: Draft
  setDraft: (d: Draft) => void
  /** Only a press takes the cursor. Arriving on #write leaves it alone, so a
   *  phone does not throw its keyboard up before the page is read. */
  takeFocus: boolean
  onClose: () => void
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const honeypot = useRef<HTMLInputElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (takeFocus) message.current?.focus({ preventScroll: true })
  }, [takeFocus])

  // Just after "on my mind.", level with the question, and never as far as the
  // list: the ✕ hangs 16px outside the window and needs air beside it.
  const spot = useCallback(
    (a: DOMRect) => {
      const list = anchor.current?.closest('section')?.nextElementSibling?.getBoundingClientRect()
      const beside = list && list.top < a.top ? list.left - 26 - a.left : Infinity
      return { left: a.left - 3, top: a.top - 22, width: Math.max(340, Math.min(400, beside)) }
    },
    [anchor],
  )

  const put = (k: keyof Draft) => (e: { target: { value: string } }) =>
    setDraft({ ...draft, [k]: e.target.value })

  // HER RULE: "they cannot press send if one of those fields are empty." So the
  // button is genuinely disabled rather than relying on the browser's required
  // validation, which only speaks up AFTER a press. Whitespace does not count.
  const ready = Object.values(draft).every((v) => v.trim() !== '')

  // The form fades and the thread draws in its place. The words are cleared
  // only once it is gone, or its hints would flash back while it fades.
  const landed = () => {
    setStatus('sent')
    playSent()
    window.setTimeout(() => setDraft(EMPTY), 220)
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!ready || status === 'sending') return
    armSent()

    // A filled honeypot means a bot. Report success and post nothing.
    if (honeypot.current?.value) return landed()

    // No key (a build without the secret): fall back to the visitor's own mail
    // client. encodeURIComponent on both, or an ampersand in someone's subject
    // silently truncates their own message.
    if (!W3F_KEY) {
      const q = `subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.message)}`
      window.location.href = `mailto:${EMAIL}?${q}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: W3F_KEY,
          // Prefixed so a message from the site is recognisable at a glance.
          subject: `emiliechidiac.com: ${draft.subject}`,
          email: draft.email,
          message: draft.message,
          from_name: 'emiliechidiac.com',
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message ?? 'failed')
      landed()
    } catch {
      setStatus('error')
    }
  }

  return (
    <MiniWindow
      anchor={anchor}
      spot={spot}
      onClose={onClose}
      title={<p className={`w-fit text-[var(--lang-ink)] italic ${PROSE}`}>{ASK}</p>}
    >
      <div className="ask-stack">
        <form
          onSubmit={onSubmit}
          inert={status === 'sent'}
          data-gone={status === 'sent' || undefined}
          className="ask-form mt-3"
        >
          {/* Off-screen rather than display:none, because some bots skip hidden
              fields but not positioned ones. */}
          <input
            ref={honeypot}
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <Label name="Message" order={0}>
            <textarea
              ref={message}
              rows={3}
              value={draft.message}
              onChange={put('message')}
              placeholder="so I can understand"
            />
          </Label>
          <div className="mt-3.5 grid grid-cols-2 gap-x-6">
            <Label name="Your email" order={1}>
              <input
                type="email"
                autoComplete="email"
                value={draft.email}
                onChange={put('email')}
                placeholder="so I can write back"
              />
            </Label>
            <Label name="Subject" order={2}>
              <input value={draft.subject} onChange={put('subject')} placeholder="so I can know" />
            </Label>
          </div>
          <div className="mt-4 flex items-center gap-x-4">
            <button
              type="submit"
              disabled={!ready || status === 'sending'}
              className="shrink-0 whitespace-nowrap inline-flex min-h-11 items-center gap-2 rounded-[var(--r-pill)] bg-[var(--lang-ink)] px-5 font-mono text-label tracking-[0.14em] text-[var(--lang-ground)] uppercase transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lang-interaction)]"
            >
              {status === 'sending' ? 'Sending' : 'Send ›'}
            </button>
            <span
              role="status"
              aria-live="polite"
              className="font-mono text-label leading-snug text-[var(--lang-ink-muted)]"
            >
              {status === 'error' && 'That did not send. The email link works.'}
              {status === 'idle' && !W3F_KEY && 'opens your mail app, already filled in'}
            </span>
          </div>
        </form>
        {status === 'sent' ? <Sent /> : null}
      </div>
    </MiniWindow>
  )
}

export default function About() {
  const { hash, key } = useLocation()
  const [open, setOpen] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [draft, setDraft] = useState<Draft>(EMPTY)
  const question = useRef<HTMLButtonElement>(null)

  // Arriving through an old contact link opens the window. `key` is in the list
  // so pressing such a link again, while already here, opens it again.
  useEffect(() => {
    if (hash !== WRITE_HASH) return
    setPressed(false)
    setOpen(true)
  }, [hash, key])

  const close = useCallback(() => setOpen(false), [])
  const kept = !open && Object.values(draft).some((v) => v.trim() !== '')

  return (
    <SheetPage wide footer={false}>
      <div className="mx-auto w-full max-w-[1200px] py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-14 xl:grid-cols-[minmax(0,556px)_400px] xl:justify-center xl:gap-x-[84px]">
        <section aria-labelledby="about-heading">
          <h1
            id="about-heading"
            className="text-title font-semibold tracking-[-0.01em] text-[var(--lang-ink)] tall:text-4xl xl:-mt-2"
          >
            Say hi
          </h1>
          {BIO.map((para) => (
            <p key={para} className={PARA}>
              {para}
            </p>
          ))}
          <p className={`${PARA} italic`}>
            {ON_MY_MIND}{' '}
            <button
              ref={question}
              type="button"
              onClick={() => {
                setPressed(true)
                setOpen(true)
              }}
              aria-haspopup="dialog"
              aria-expanded={open}
              className={`cursor-pointer italic focus-visible:outline-offset-4 ${RED_LINK}`}
            >
              {ASK}
            </button>
            {kept ? (
              <span className="ml-3 font-mono text-label whitespace-nowrap text-[var(--lang-ink-muted)] not-italic">
                DRAFT KEPT
              </span>
            ) : null}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <ContactLinks />
            <DownloadPill
              href={`${BASE}assets/portfolio-emilie-el-chidiac.pdf`}
              download="Emilie-El-Chidiac-Portfolio.pdf"
              icon={<BookGlyph />}
            >
              THE BOOK (PDF)
            </DownloadPill>
          </div>
        </section>

        <RecordList className="mt-12 lg:mt-0" />
      </div>

      {open ? (
        <AskWindow
          anchor={question}
          draft={draft}
          setDraft={setDraft}
          takeFocus={pressed}
          onClose={close}
        />
      ) : null}
    </SheetPage>
  )
}
