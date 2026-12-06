// THE SPINE of cappelletti: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of cappelletti.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// cappelletti.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the IAAC blog post, the final deck (incoming/academic/iaac/cappelletti/google slides) and the picture alts in site/src/data/images.json. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Is a piece of pasta secretly a structure?', beat: 'what' },
    { q: 'What happens when you scale dinner up to architecture?', beat: 'how' },
    { q: 'Can evolutionary optimization turn pasta math into a standing shell?', beat: 'how' },
    { q: 'How much material does a pasta pavilion actually need?', beat: 'outcome' },
  ],
  what: (
    <>
      {/* The book is named in the blog post and on the deck ("Pasta by Design
          by George L. Legendre"). Gone: the two opening sentences ("Look
          closely at a piece of pasta", "We scaled up dinner"). */}
      The equations describing a cappelletti, taken from the book Pasta by Design,  became a
      pavilion at human scale, an outer shell and an inner one, in glass-reinforced recycled
      PET. A duo with Ahmad Baltaji.
    </>
  ),
  why: (
    <>
      {/* Her question, the last line of the blog post. It fails the metaphor
          test and is kept because it is hers and it is a question. */}
      If a simple pasta shape holds the code for a stable structure, what other everyday objects
      are hiding blueprints?
    </>
  ),
  // The order follows the blog and the deck: the Crystallon lattice comes
  // BEFORE the optimization (the earlier text latticed "the surviving shell"
  // after it). The 8 x 8 x 6 m box, the three things Galapagos could change
  // and the span/100 deflection limit are from the same two sources. Gone:
  // "detail it for fabrication" (no source shows a fabrication detail).
  how: [
    <>
      Script the equations in Python inside Grasshopper and scale the shape to an 8 by 8 by 6 m
      box.
    </>,
    <>Give it a lattice with Crystallon.</>,
    <>
      Let Galapagos change the cell topology, beam diameter and beam thickness against finite
      element analysis in Alpaca4D: minimize material, keep deflection under span/100.
    </>,
  ],
  outcome: (
    <>
      {/* The earlier text read as two rival answers at about 160 kg each
          ("refused to pick one winner"). The record says one pavilion with two
          shells: outer shell vertex octa, 73 kg, 1.41 mm; inner shell edge
          octa, 87 kg, 0.06 mm; about 160 kg combined (blog section 4, deck
          slide 14, and the two-topologies picture alt in images.json). */}
      Each shell ended with a different lattice. The outer is vertex octa, 73 kg, and deflects
      1.41 mm at most. The inner is edge octa, 87 kg, and deflects 0.06 mm. About 160 kg
      together.
    </>
  ),
}

export default spine
