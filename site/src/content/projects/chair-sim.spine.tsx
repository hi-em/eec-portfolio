// THE SPINE of chair-sim: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of chair-sim.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// chair-sim.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against her submission board ("just a chair", module-01/S.3-complex-forming/S.3-submissions/03, and incoming/academic/iaac/chair simulation) and the component names in her Grasshopper file. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'How does Kangaroo turn a body pose into furniture?', beat: 'what' },
    { q: 'What does voxelating a soft mesh buy you?', beat: 'what' },
    { q: 'Why simulate a chair instead of drawing one?', beat: 'why' },
    { q: 'What do the two dials, damping and voxel size, actually change?', beat: 'what' },
  ],
  what: (
    <>
      A sitting body and an inflatable pillow go into a Kangaroo simulation as meshes, and the settled pillow
      is captured as the chair. A voxelation pass then rebuilds it from a soft rubber ring module,
      with damping and voxel size as the two dials.
    </>
  ),
  why: (
    <>
      {/* Her own reason, moved up from the third HOW step. */}
      One Grasshopper pipeline end to end, so swapping the sitter reruns everything.
    </>
  ),
  // HOW + OUTCOME added 2026-08-21 (her ask: every spine carries all four
  // beats). Her account in the fill-the-spines interview: the collision of
  // the sitting body forms the chair, one Grasshopper pipeline end to end,
  // trials for babies in the matrix; the caoutchouc realization (fun,
  // breathable, comfortable) is hers verbatim in spirit.
  // THE AI-CHECK PASS (2026-12-06) took the caoutchouc realization out of the
  // outcome: no source shows a ring chair built or sat on, and the card has
  // about 120 words. It is hers to put back. The damping and voxel values are
  // read off the eight labels of the iterations panel on her board (dl .8 to
  // 1, vx 2 to 5).
  how: [
    <>
      Fix the posed human mesh. Pressure goals inflate the pillow and collision with the pose
      shapes it.
    </>,
    <>Capture the settled mesh and voxelate it with one repeated caoutchouc ring module.</>,
    <>Run eight postures through it, the trials for babies included.</>,
  ],
  outcome: (
    <>
      Eight poses, eight different chairs, with damping between 0.8 and 1 and voxel
      size between 2 and 5. The pipeline that molds a chair around an adult reshapes it around a
      baby.
    </>
  ),
}

export default spine
