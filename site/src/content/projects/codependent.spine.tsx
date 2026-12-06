// THE SPINE of codependent: WHAT / WHY / HOW / WHAT CAME OF IT. Lazy, like
// every spine. WHAT, WHY, HOW 1 + 3 and OUTCOME are Emilie's own concept
// paragraphs, verbatim (the event's name swapped for "It"); HOW 2 was drafted
// from the design-space clip. SIGNED by her as drafted, Gate 2, 2026-09-27.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against codependent.ts and this card's own picture alts (no blog post or repo exists for this project). Not yet signed: Emilie reviews later.
// Gone from the earlier text, all three her own lines signed 2026-09-27 and
// hers to restore: "It begins with a simple idea:" (the idea itself is kept as
// its own sentence), "Mutual support becomes both a construction method and a
// place to gather.", and "We designed a puzzle, and then had to solve it
// together." The mishap is whole, word for word. The client step now opens on
// a different verb from Tideline's.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Can a booth stand without glue or screws?', beat: 'what' },
    { q: 'Why make mutual support the idea?', beat: 'why' },
    { q: 'How does a rule grow an assembly?', beat: 'how' },
    { q: 'What happened when pieces went missing on site?', beat: 'outcome' },
  ],
  what: (
    <>
      Two interlocking wooden panel types form a modular kit, designed for manufacturing and
      assembly (DfMA), without glue or screws between pieces. Each piece needs another to stand. An exhibition stand on a 6 by 6 m platform: 780
      mm panels, white and black, slot into a structure 2.94 m high, with seats at 408 mm and
      counters at 948 mm.
    </>
  ),
  why: (
    <>
      The system that holds the stand up also creates its seats, counters and open edges, where
      people can stop, meet and move through.
    </>
  ),
  how: [
    <>Explore how that system can grow in the Grasshopper definition, using connection rules,
      spatial limits and support checks.</>,
    // THE CLIENT WALKTHROUGH (ruling 99; her words, shaped 2026-09-30, C1):
    // she built it in Unreal before the build; it set the seat and counter counts.
    <>Put the client inside the options in Unreal VR to settle the priorities before the
      build: how many seats, how many counters, at what height.</>,
    <>Narrow thirty arrangements to ten, and ten to one: option 29, 34 parts.</>,
    <>Turn the selected option into numbered parts and CNC cutting layouts, each part ID tied
      to its geometry, assembly and parts schedule.</>,
  ],
  outcome: (
    <>
      Option 29 went to site as 34 panels with no spares, and some were misplaced. We went
      back and cut new ones, but pieces were already connected, so the layout had to be
      improvised around them: the booth stood with 39, still balanced. Afterwards the panels
      moved into the brand&rsquo;s office as small grouped pieces.
    </>
  ),
}

export default spine
