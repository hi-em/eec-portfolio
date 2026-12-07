// THE SPINE of xr-lab: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of xr-lab.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// xr-lab.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the lab's own sheets in incoming/academic/lau/xr-education (the seven-reaction QR
// table, the AR board) and the record noted in xr-lab.ts. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What if the lesson could stand in the room with you?', beat: 'what' },
    { q: 'Can a phone camera make a chemistry reaction visible?', beat: 'what' },
    { q: 'How does a molecule get from Maya into a VR headset?', beat: 'how' },
    { q: 'Did the students actually engage more?', beat: 'outcome' },
  ],
  what: (
    <>
      Research assistant work at the LAU XR Lab: chemistry reactions as AR and VR lessons. I also
      contributed to the lab’s research papers and documentation.
    </>
  ),
  why: (
    <>
      Chemistry students do not always have the best visualization skills, so how do you teach
      them something crucial and deeply technical in a visual way? And how do you turn a subject
      that reads as boring and technical into something immersive you can interact with?
    </>
  ),
  how: [
    <>Research each reaction, then model and animate it in 3ds Max and Maya.</>,
    <>
      {/* The lab's QR table lists the seven: SN1, SN2, SN2 with energy, SN1
          alcohol, SN2 alcohol, E1 alcohol, E2 alcohol. */}
      Publish seven SN1, SN2, E1 and E2 reactions as AR lessons a phone opens from a QR code.
    </>,
    <>Build the VR versions in Unity for Oculus headsets.</>,
  ],
  outcome: (
    <>
      In the user tests the students were visibly more engaged, but the research never went deeper
      than those trials. I graduated and left the team.
    </>
  ),
}

export default spine
