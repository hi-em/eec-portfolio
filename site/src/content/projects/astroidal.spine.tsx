// THE SPINE of astroidal: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of astroidal.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// astroidal.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against her submission board (incoming/academic/iaac/astroidal ellipsoid, board.png and the PDF) and the Python script inside her Grasshopper file (module-01/S.3-complex-forming/S.3-submissions/01). Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What is an astroidal ellipsoid?', beat: 'what' },
    { q: 'How do you script a parametric surface in Python inside Grasshopper?', beat: 'what' },
    { q: 'Why reduce a smooth surface to a low poly mesh?', beat: 'why' },
    { q: 'Where does the floor plan go in a star shaped shell?', beat: 'why' },
  ],
  what: (
    <>
      {/* What cubing does to the shape moved up here from the first HOW step. */}
      An astroidal ellipsoid is an ellipsoid with its sines and cosines cubed, which pulls the
      surface in toward its axes until a star appears. This one is scripted in Python inside
      Grasshopper, with six coefficients to pull on.
    </>
  ),
  why: (
    <>
      {/* "One page" is the submission board (one sheet); "as far as a floor
          plan" is the signed dek ("pushed until it can hold a floor plan"). */}
      A one-page exercise, to take a formula as far as a floor plan.
    </>
  ),
  // HOW + OUTCOME added 2026-08-21 (her ask: every spine carries all four
  // beats). The function is transcribed from her submission board's Python,
  // the six dials named from the same slide (a b c radii, f d e sweep); the
  // outcome is her own account in the fill-the-spines interview: the
  // realization about found geometry, and the thread to Cappelletti.
  // THE AI-CHECK PASS (2026-12-06) took that outcome out (the realization and
  // the Cappelletti thread) and ends on the board's own layout legend. The 80
  // by 80 grid and "Create NURBS Surface from points" are on the board and in
  // the script (rg.NurbsSurface.CreateFromPoints), so "lofted through the
  // points" became "built from the points".
  how: [
    <>
      Write the function in Python: x = a·cos³u·cos³v, y = b·sin³u·cos³v, z = c·sin³v.
    </>,
    <>
      Evaluate it on an 80 by 80 point grid and build a NURBS surface from the points. Three sets
      of coefficients give three stars.
    </>,
    <>Facet one star into an envelope with ReduceMesh and slice floor plates into it.</>,
  ],
  outcome: (
    <>
      {/* Counted and read off the layout panel of her board: four floor
          plates, the legend (floor plates, facade envelope, openings) and the
          six numbered program entries. */}
      The faceted star holds four floor plates, openings in the facade and a six part program:
      entrance, circulation core, kitchen and utilities, living area, bedrooms, view point.
    </>
  ),
}

export default spine
