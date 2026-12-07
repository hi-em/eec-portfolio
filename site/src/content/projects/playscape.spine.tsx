// THE SPINE of playscape: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of playscape.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// playscape.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against her submission board ("just for fun a playscape", module-01/S.3-complex-forming/S.3-submissions/02), the Grasshopper canvas picture (incoming/academic/iaac/just for fun - a playscape) and the component names and Python script inside her Grasshopper file. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'How do you form find a playground in Kangaroo?', beat: 'what' },
    { q: 'Can pressure and gravity design something children would climb?', beat: 'why' },
    { q: 'What do the anchor and rotation dials change?', beat: 'what' },
    { q: 'Why build a playscape just for fun?', beat: 'why' },
  ],
  what: (
    <>
      Two square nets drop onto five inflated mounds and settle into a double layer climbing
      canopy, all of it form found in Kangaroo.
    </>
  ),
  why: (
    <>
      {/* The board is titled "just for fun a playscape". */}
      Just for fun.
    </>
  ),
  // HOW + OUTCOME added 2026-08-21 (her ask: every spine carries all four
  // beats). Her account in the fill-the-spines interview: a real exploration
  // of the Kangaroo physics solver, multiple simulations in one loop
  // (collision, gravity, wind, force), and form finding as the word that
  // mattered.
  // THE AI-CHECK PASS (2026-12-06) checked that account against her submitted
  // Grasshopper file (S.3 assignment 02) and its canvas picture:
  // 1. The base surface script IS the astroidal ellipsoid script of
  //    assignment 01, character for character.
  // 2. Three solvers in a row (inflatable structure, mesh 01, mesh 02), not
  //    one loop.
  // 3. The goals in the file: Pressure, SoftBodyCollide, EdgeLengths, Floor
  //    and Smooth on the mounds; VertexLoads, Anchor, EdgeLengths and
  //    Length(Line) on each net. There is no wind goal in the file, and no
  //    collision goal between a net and the mounds: the nets are anchored at
  //    their corners and at the mound heights. So "wind" and "collision
  //    catches them" are out until she says another file had them.
  // Gone too: the section step (padded floors, portholes), the step furthest
  // from the solver.
  how: [
    <>
      Take the base surface from the astroidal ellipsoid script of the assignment before, and mesh
      it low poly.
    </>,
    <>Inflate five of them into mounds, then drop the two nets one after the other.</>,
    <>Iterate on two dials, anchor height and net rotation.</>,
  ],
  outcome: (
    <>
      {/* The three versions and their labels are the iterations panel of the
          board (r = 45 with c1 +2 and c2 +3; r = 0; r = 45 with c1 and c2 at
          0). */}
      The definition runs three Kangaroo solvers in a row. The first holds pressure, soft body
      collision and a floor for the mounds. The other two hold vertical loads and anchors, one
      per net. There are three versions: nets rotated 45 degrees with raised anchors, no
      rotation, and rotated without raised anchors.
    </>
  ),
}

export default spine
