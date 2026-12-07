// THE SPINE of neurospace: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of neurospace.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// neurospace.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import { PILLAR_SHORT } from '../../lib/pillar'
import Ref from '../../thoughts/Ref'
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the README of hi-em/neurospace, the rule texts and sources in src/utils/neuroScore.js, and the IAAC blog post (The Data Pipeline Behind NeuroSpace). Not yet signed: Emilie reviews later.
// Gone from the earlier text: the opening scene ("You are sitting in a room
// right now ..."), "makes that invisible layer legible", "a score answers
// back", "This is the thesis I keep circling", "not geometry", "It shipped
// live, then the server under it died" (WHAT already says it), "instead of
// letting it go", "the frame I kept", "to argue with", and
// the margin note ("a score you can argue with beats a number you have to
// trust."). With the note gone the NB import went too: the build fails on an
// unused import. To bring the note back, restore
// `import NB from '../../components/ui/NB'` with it.
// Why the ceiling and cortisol clause left: the app's own rule text ties
// ceiling height to styles of thinking and a sense of confinement, and says
// the one reviewed study that tested cortisol found no difference.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: "What if a space could tell you what it’s doing to you, while you design it?", beat: 'what' },
    { q: 'Does ceiling height really change how stressed you are?', beat: 'how' },
    { q: 'Does the score prove the hypothesis, hand you a new one, or the opposite?', beat: 'outcome' },
    { q: 'What happens when BIM starts describing you instead of the building?', beat: 'why' },
  ],
  // WHAT, HOW and WHAT CAME OF IT re-signed by Emilie as drafted, 2026-09-30
  // (the v2 rebuild; her rulings 103-106). The rebuild lives here as
  // context, not as a tag or a dated line (her ruling).
  what: (
    <>
      {/* The first sentence is her signed one with a new ending, from the
          repo README ("change one thing in a room, and NeuroSpace estimates
          what that change does to the person inside it"). The last two are as
          she signed them. */}
      {/* HER ASK (2026-12-06, spoken): "remove any room word and have it as a
          space", and lean on the CV's own words (data/cv.ts: "rapid
          prototyping and proof of concept", "user-facing"). Drafted from her
          words, not yet signed. */}
      NeuroSpace is a proof of concept: change one thing, and a membrane space form-finds itself
      live while NeuroSpace estimates what that change does to you. The first prototype ran its
      geometry through Grasshopper, on a server that has since died. This one is user-facing and
      runs entirely in your browser.
    </>
  ),
  // THE COINAGE IS A DOOR (her ask, 2026-09-30): the phrase links to its
  // thought and carries its short form, spelled from lib/pillar.
  why: (
    <>
      It is BIM reframed, from Building Information Modeling to{' '}
      <Ref id="bim">Behavior Information Modeling ({PILLAR_SHORT})</Ref>: what a building is doing to the person inside it.
      {/* HER WORDS (2026-12-06, spoken): "all of this is based on a research of
          Dr. Cleo Valentine, but it was for a facade, I think. So me creating
          a space ... is not fully aligned with her research, but it's more of
          a proof of concept of the idea, of parameterizing." The README and
          the IAAC blog both name her work as the ground. TO CONFIRM WITH HER
          before it ships: that "facades" is the right word for what Dr.
          Valentine studied. Not yet signed. */}{' '}
      The scoring leans on the research of Dr. Cleo Valentine, which studies facades. A whole
      space is not what she tested: this is a proof of concept of the idea, that what a space
      does to a person can be parameterized.
    </>
  ),
  // The Claude Code clause is hers to keep (ruling 106): two of her four target
  // roles are AI-centric, and the clause shows the work directed and checked.
  how: [
    <>
      Parameterize the space: ceiling, walls, openings, organic form and plants become sliders.
    </>,
    <>
      Form-find it as one tensioned membrane by force density, the method written for Frei Otto’s
      Munich Olympic roof: each drag re-solves it in milliseconds.
    </>,
    <>
      Score it in the browser as a transparent weighted sum, against a control space you can split the
      screen with, or flip to by holding F.
    </>,
    <>
      Write every rule in code with Claude Code as a pair: I set the rule, then check it against
      its source.
    </>,
  ],
  // ✔ SIGNED by Emilie, 2026-08-18 (the book audit): the slot used to carry no
  // event at all; it now leads with the checkable and keeps every honesty line.
  // REOPENED KNOWINGLY at the words pass (2026-08-19, her ruling): the Valentine
  // line joins the end. She is the podcast's guest and a named researcher in the
  // field; her feedback on NeuroSpace itself came up in the interview round.
  outcome: (
    <>
      {/* Her note is a paraphrase, as it was: no source has Dr. Valentine's
          exact words. "whose research the weights lean on" is the README
          ("They lean on neuroarchitecture research, principally the work of
          Dr. Cleo Valentine"). The caution is now said in two places, each a
          fact: her note, and the limit that closes the paragraph. */}
      I rebuilt it partly as an excuse to form-find without Grasshopper, and partly for a note
      from Dr. Valentine: treat every score as a hypothesis. So the lab now tests one parameter
      at a time, against a control. The weights sit in the
      public repo. The score is a heuristic: it never measures your body.
    </>
  ),
}

export default spine
