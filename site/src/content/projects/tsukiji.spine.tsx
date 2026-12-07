// THE SPINE of tsukiji: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of tsukiji.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// tsukiji.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the IAAC blog post (the BLOG link in tsukiji.ts), content/blog-catalog.json, the
// boards in incoming/academic/iaac/tsukiji and the picture alts in site/src/data/images.json.
// Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Can thermal, daylight, and wind simulation reshape a building form?', beat: 'what' },
    { q: "How do you keep 19 hectares of market comfortable in Tokyo's climate?", beat: 'why' },
    { q: 'What happens when the simulations say your polite fixes changed nothing?', beat: 'how' },
    { q: 'When does environmental analysis get to change the design, not just grade it?', beat: 'outcome' },
  ],
  what: (
    <>
      {/* The venue is named from the blog ("a multifunctional venue", "the
          stadium in the center and the office buildings on the sides"). */}
      A computational environmental analysis of the 19-hectare redevelopment proposed for Tokyo’s
      Tsukiji fish market site: a multifunctional venue with a stadium at its center. We
      simulated thermal comfort, daylight, wind and heat mitigation. A team of four: Charles Abi
      Chahine, Lakzhmy Mari Zaro, María Sánchez Domínguez and me.
    </>
  ),
  why: (
    <>
      If it is hard to simply dress for Tokyo’s weather, imagine designing a 19-hectare venue for
      it.
    </>
  ),
  how: [
    <>Model the site and venue in Rhino and run the studies in Ladybug and Infrared.City.</>,
    <>Test the starting hypothesis: that minor modifications to the original form would be enough.</>,
    <>
      {/* CORRECTED (2026-12-06, not yet signed). The earlier step said
          Galapagos searched the roof geometry for a shape that performs. The
          blog and the Galapagos board say it rotated and scaled the original
          geometry: "a validation loop using Infrared.City and Galapagos to
          fact-check our massing against a full 360-degree rotation". */}
      When they were not, revise the form after each study, then rotate the massing through 360
      degrees with Galapagos and Infrared.City to check its orientation.
    </>,
  ],
  outcome: (
    <>
      {/* THE ENDING (2026-12-06, not yet signed). The blog's conclusion, no
          more: the tweaks "had minimal impact"; "we altered the scale of the
          towers surrounding the stadium and populated the zones where heat
          lingers with trees"; "While 88% of the area performed well, we
          identified specific courtyard zones that trapped heat in the summer";
          "the building's original orientation was the statistical winner for
          maximizing airflow". */}
      Minor modifications had minimal impact on environmental performance. 88% of the area
      performed well, but the courtyards trapped heat in summer, so we altered the scale of the
      towers around the stadium and placed trees where the heat lingers. Across the full
      rotation, the original orientation was the best for airflow.
    </>
  ),
}

export default spine
