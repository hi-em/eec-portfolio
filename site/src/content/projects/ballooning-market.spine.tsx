// THE SPINE of ballooning-market: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of ballooning-market.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// ballooning-market.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import NB from '../../components/ui/NB'
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against her IAAC blog post (text and the algorithm diagram), the Complex Forming final presentation (incoming/academic/iaac/ballooning-market, PDF and pptx) and site/src/data/images.json. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'How do you teach digital balloons that they exist?', beat: 'how' },
    { q: 'What turns a mess of balloons into a roof?', beat: 'what' },
    { q: 'Can pneumatic parasitism give a heritage building a third option?', beat: 'why' },
    { q: 'What do the epic fails teach that the final render hides?', beat: 'outcome' },
  ],
  what: (
    <>
      {/* "packed", where the text said "pressure-packed": her blog says the
          packing uses volume goals, because pressure alone made the balloons
          explode. "A digital proposal" is the blog’s own phrase. The goals
          sentence moved down into the third HOW step. The margin note is the
          card’s one figure: nothing else in the card is given a will. */}
      A historic Cairo market receives a new roof of packed balloons that borrows the existing
      iron frame without modifying it.
      <NB note="the frame is the client, the balloons are the tenants, the solver is the lease." />{' '}
      It is a digital proposal.
    </>
  ),
  why: (
    <>
      {/* Gone: "a soft new life that hugs the old bones" and the correction
          after it. */}
      A building like Bab al-Luq usually gets offered two futures: a museum piece that can never
      be touched, or a cold glass-and-steel box dropped in the middle and called modern.
      Pneumatic parasitism is the third option.
    </>
  ),
  // The three steps follow her algorithm diagram (blog image "the algorithm",
  // phases 01 and 02): dendro voxelization of the steel structure mesh
  // ("simplify mesh for collision"), stochastic point population inside the
  // historic boundary, then the packing goals with their strengths: volume
  // 20%, anchor 30% ("fixes entry point to ground level"), soft body, solid
  // points and sphere collide at 200% each. Gone: the anchor nodes on the
  // frame (the diagram has one anchor, at the entry point), Dendro meshing the
  // settled cluster (Dendro voxelizes the frame and the tunnel path), and the
  // fourth step (the D5 render, the step furthest from the solver).
  how: [
    <>Voxelize the iron frame with Dendro into a simpler mesh for the collision goals.</>,
    <>Seed sphere meshes at random points inside the historic boundary.</>,
    <>
      Pack them in Kangaroo with volume at 20%, three collide goals at 200% and one anchor at
      the entry point.
    </>,
  ],
  // ✔ SIGNED by Emilie, 2026-08-18 (the book audit): reshaped so this plate and
  // lEgoarCh stop closing on the same instructive-failure story shape; the word
  // "instructive" now lives on lEgoarCh alone, and this slot ends on the
  // checkable record.
  // THE AI-CHECK PASS (2026-12-06) changed the signed outcome below, not yet
  // signed. The two failed runs are slide 3 of her final presentation ("epic
  // fails": "ERROR: ZERO SELF-COLLISION", "ERROR: MESH CLIPPING") and the blog
  // gives their order. Gone: the tuning sentences (no source gives a collision
  // value that was too low or too high) and the closing lesson. "First in the
  // gallery" is gone because the recording is the fourth picture of the strip
  // today (site/src/data/images.json order, cover excluded).
  outcome: (
    <>
      In the first simulation runs the balloons passed through one another: zero self-collision. The next
      ones clipped through the iron columns.<span className="screen-only"> Both are in the gallery.</span>
    </>
  ),
}

export default spine
