// WHO SHE IS, IN HER WORDS, ONCE. Every surface quotes this module: the landing,
// /about, the printed book and the share card. A line changed here changes
// everywhere at once, which is the point.
//
// ONE TEXT EVERYWHERE (Emilie, 2026-12-27: "I want this consistency"). The text
// is her LinkedIn About, word for word. It replaced three older versions that
// had drifted apart ("I work with design, technology and minds", the four
// adjectives, the blank-notebook paragraph).
//
// Settled before, and still true:
//   - one title, Design Technologist, no `AI` prefix and no list of roles
//   - that title is not on the first screen: the tab, the footer, the share card
//     and /about carry it
//   - the handwritten "wink" about the messy head is gone and stays gone
//   - no em dashes (landing/identity.test.ts)

/** The sentence under her name on the landing, and on the share card. */
export const VOICE = 'I work at the intersection of design, technology and minds.'

/** The text, in the pieces the surfaces need. /about prints the paragraphs;
 *  the book sets the first sentence large and lets the rest follow it, so
 *  neither page says the same thing twice. */
export const ABOUT = {
  what: 'I work at the intersection of design, technology and minds: how a space, a tool or an interface works on the people who use it.',
  how: 'I find the real problem, prototype an answer, and make it clear enough to use.',
  hike: 'Most days I am indoors arguing with a machine when I would honestly rather be at the end of a hike going: can you believe how beautiful our planet is?',
} as const
export const BIO: readonly string[] = [`${ABOUT.what} ${ABOUT.how}`, ABOUT.hike]

/** How it closes, on /about, the landing and the book's last page. */
export const ON_MY_MIND = "That's what's on my mind."
export const ASK = "What's in yours?"

/** The one thought that lives on the landing's map and nowhere else. It ends on
 *  "one": the question it used to ask ("what is x doing to y?") was hers to cut. */
export const CURIOSITY =
  'It was never about being the most interesting person in the room. But the most interested one.'
