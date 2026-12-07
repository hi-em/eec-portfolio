// THE SPINE of lungs: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of lungs.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// lungs.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the IAAC blog post (Building the Nervous System), the app's own README in the studio folder, and the live app (it answered on 2026-12-06). Not yet signed: Emilie reviews later.
// Gone from the earlier text: the guest simile in WHAT, "one shared organism"
// and "the most architectural thing we designed" in WHY, the third HOW step
// ("Keep it running while the studio designs on top of it"), and the closing
// lesson ("the mess is the lesson: the building breathes, so does the app").
// New, all from the blog post or the README: the PM2.5 clause, the WHY, the
// Google Sheets and PostgreSQL clause, "30-second", the week 2 and week 5 card.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What if the data running a studio was the architecture?', beat: 'why' },
    { q: 'Can a web app run a ten-week studio without the spreadsheets?', beat: 'what' },
    { q: 'How do you put performance data on the geometry instead of beside it?', beat: 'how' },
    { q: 'What does it take to keep three design teams honest for ten weeks?', beat: 'outcome' },
  ],
  what: (
    <>
      The Lungs is a hyperbuilding proposal for Santiago, Chile, where the air regularly exceeds
      WHO thresholds for PM2.5. It is designed to filter 12 million m³ of air a year. The data
      team of three (Lakzhmy Mari Zaro, María Sánchez Domínguez and me) built the live web app
      the whole studio ran on while designing it.
    </>
  ),
  // ✔ SIGNED by Emilie, 2026-08-18 (the book audit). The WHY lost the dek’s
  // duplicate opening and "in the room"; HOW gained the stress game and lost
  // the second organ metaphor; the outcome ends on the checkable two doors,
  // which are her own facts from the signing interview.
  why: (
    <>
      {/* The blog post: "Nine people. Ten weeks." and "cross-team KPIs,
          overlapping milestones, parametric dependencies needed more than
          spreadsheets and Slack threads". */}
      Three teams, nine people, ten weeks. The cross-team KPIs, overlapping milestones and
      parametric dependencies needed more than spreadsheets and Slack threads.
    </>
  ),
  how: [
    <>
      Build the platform in Vue 3, Vite and Tailwind: a KPI dashboard, team status and one timeline per
      team, so the overlaps show before they collide.
    </>,
    <>
      {/* The app's README: KPIs from live Google Sheets, milestones and
          stress scores in PostgreSQL, the viewer on Speckle. */}
      Read each team’s KPIs live from Google Sheets, keep the milestones in PostgreSQL, and stream
      the 3D models in through Speckle, so performance data sits on the geometry.
    </>,
    <>
      Score calm: a 30-second stress game the studio actually played, half telemetry (who is
      really using the app), half care (how everyone is holding up).
    </>,
  ],
  outcome: (
    <>
      {/* The order her 18 Aug signing note describes: the two doors close the
          paragraph. The week 2 and week 5 card and the timeline are from the
          blog post's own account of what went wrong. */}
      The teams’ data outran the app more than once. A KPI card that seemed fine in week 2 needed
      formula breakdowns by week 5, and the timeline started static and became database-driven.
      The platform tracked three design teams across the full ten-week studio, and it is still
      live, with two doors: a public page where anyone can watch the tower’s data, and a
      managerial side behind IAAC emails.
    </>
  ),
}

export default spine
