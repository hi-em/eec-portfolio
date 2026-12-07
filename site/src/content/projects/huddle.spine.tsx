// THE SPINE of huddle: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of huddle.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// huddle.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the team’s IAAC blog post (the link in huddle.ts), the entry in content/blog-catalog.json and the team’s final slides (incoming/academic/iaac/huddle). Not yet signed: Emilie reviews later.
// What changed: the opening says the wind flat. Each panel is named with the
// condition it answers, in the blog’s words (Shields: high wind pressure.
// Lenses: calmer zones, solar gain. Gills: mechanical zones). WHY keeps its
// first sentence and loses the lesson. HOW follows the order the blog gives
// (two Kangaroo solvers first, then WASP along the wind field): the earlier
// text had WASP first and Kangaroo settling after. The Global Index step names
// its three inputs from the blog. The turbine step is cut, the one furthest
// from the aggregation. The outcome ends on the Alpaca4D check (the blog:
// displacement heat maps, about 709 tons; the slides: 709,045 kg).
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What does a building look like when the wind designs it with you?', beat: 'what' },
    { q: 'How do you design for a place where the wind never stops?', beat: 'why' },
    { q: 'What happens when wind patterns decide where the modules go?', beat: 'how' },
    { q: 'How does a facade become a readable map of climate?', beat: 'how' },
  ],
  what: (
    <>
      In Punta Arenas, Chile, strong winds blow all year. The Huddle is a research and education
      hub grown from 4×4×4 m modules aggregated along the wind and wrapped in three panel types:
      Shields for high wind pressure, Lenses for solar gain in calmer zones, Gills at the
      mechanical zones. We were a team of four: Charles Abi Chahine, Lakzhmy Mari Zaro, María
      Sánchez Domínguez and me.
    </>
  ),
  why: (
    <>
      Wind is the site’s most abundant force, and the vernacular Kawésqar huts are shaped for it.
      The module simplifies their form.
    </>
  ),
  how: [
    <>Lay out the program with two Kangaroo solvers: rough groups first, then precise positions.</>,
    <>
      Feed that layout to WASP and grow the module cluster along the wind field, the way the
      Kawésqar huts huddled.
    </>,
    <>
      Distribute the panels with a Global Index algorithm that scores wind incidence, solar
      orientation and daylight need,  and cut the entrances out of the skin.
    </>,
  ],
  // The "bill of parts is exact at any moment" claim was CUT at the words pass
  // (2026-08-19): asked to stand behind it, she could not place it, and a claim
  // its author cannot explain does not ship. REDRAFTED next day at her note
  // ("less poetic, more technical and real"): the outcome is the change of
  // controls, physics placing the modules. The close is her own sentence.
  // THE AI-CHECK PASS (2026-12-06): her sentence is kept up to "tuning the
  // forces" and its tail ("which is the only way it did not control us") is
  // cut. The Alpaca4D line after it is new, from the blog post, so the outcome
  // closes on the check and its number.
  outcome: (
    <>
      No module was placed by hand. Collision and settling set the groupings, and we controlled
      the aggregation by tuning the forces. In Alpaca4D the displacement maps showed stable
      behavior under load, for a structure of about 709 tons.
    </>
  ),
}

export default spine
