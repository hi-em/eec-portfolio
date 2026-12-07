// THE SPINE of encounter: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of encounter.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// encounter.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the office's published concept (the project page linked in encounter.ts), the submitted boards and text (incoming/work/jemma-chidiac-office-work/cemetery-challenge/01-SUBMITTAL), the tomb units sheet in the same folder and the certificate of achievement on disk. Not yet signed: Emilie reviews later.
// What changed: WHAT opens on her role and gives the tomb count from the
// submitted text ("over 400 tombs units"). WHY says the epicenter in the
// office's words ("the church, ecclesia, was identified as the epicenter",
// "the burials rotate around the epicenter joining the living"). HOW goes from
// four steps to two: the rotation step is now in WHAT and WHY, the in-between
// step is cut, the line is named as the ramp of the submitted text, and the
// tomb trials say what they ended as (three unit types on the sheet). The
// outcome loses "my first competition shortlist" and "taught me detailing".
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What is The Encounter in Anfeh?', beat: 'what' },
    { q: 'How do planted tomb roofs become a fifth facade?', beat: 'why' },
    { q: 'Why does a cemetery need an epicenter?', beat: 'why' },
    { q: 'What came of the Cemetery Challenge entry?', beat: 'outcome' },
  ],
  what: (
    <>
      I worked on The Encounter as an architectural designer at Jemma Chidiac Architects,
      alongside the team. It is the practice&rsquo;s entry to Ctrl Act Design&rsquo;s Cemetery
      Challenge for Anfeh: more than 400 semi-buried, planted tombs in concentric crescents
      around a sunken court, with a slit-lit chapel, a condolences hall and a split bell tower
      crossing the terraces.
    </>
  ),
  why: (
    <>
      In early Christianity the church was the epicenter of a settlement, so here the burials
      rotate around the chapel, joining the living. The tomb roofs are planted flowerbeds where
      visitors sow their own seeds, a fifth facade that slowly grows into a collective landscape
      echoing Anfeh&rsquo;s salt pans.
    </>
  ),
  // HOW added 2026-08-21 (her ask: every spine carries all four beats),
  // drafted from the office's own published concept (the epicenter, the
  // line, the in-between; jemmachidiacarchitects.com) with her part woven in
  // per her signed myPart; approved by her as drafted, same day.
  how: [
    <>
      Bound the view toward the burials with one line: a ramp down through the landscape to the
      sunken court, the chapel and the condolences hall.
    </>,
    <>
      Run the trials for the tomb details, which end as three unit types in plan, section and
      axonometric, then render the entry with the team.
    </>,
  ],
  outcome: (
    <>
      The entry was shortlisted as finalist, and the certificate of achievement is in my name.
      Ctrl Act Design published the finalists. The full project is on the practice&rsquo;s site.
    </>
  ),
}

export default spine
