// THE SPINE of data-geometry: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of data-geometry.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// data-geometry.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the IAAC blog post (the BLOG link in data-geometry.ts), content/blog-catalog.json and
// the picture alts in site/src/data/images.json. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Can a KPI be a building component instead of a row you have to believe?', beat: 'what' },
    { q: 'What happens when the data team has to show up in the model?', beat: 'why' },
    { q: 'How do Rhino.Inside Revit workflows turn performance data into parametric families?', beat: 'how' },
    { q: 'How does analysis data stay visible all the way to RVT, IFC and PDF?', beat: 'outcome' },
  ],
  what: (
    <>
      {/* The three family names are the blog's: "Family A: the Thermal Panel",
          "Family B: the Noise Orbit", "Family C: the Pollutant Sphere". */}
      On Hyperbuilding 01, the Santiago megastructure studio, the data team does not generate
      architectural geometry, and that was the problem: if we do not produce geometry, how can
      our work be read spatially inside the BIM model? We built Rhino.Inside Revit workflows that
      turn the studio’s performance metrics into parametric Revit families: a Thermal Panel, a
      Noise Orbit and a Pollutant Sphere. The same data team of three as The Lungs: Lakzhmy Mari
      Zaro, María Sánchez Domínguez and me.
    </>
  ),
  why: (
    <>Numbers in a spreadsheet do not change a design meeting; geometry in the model does.</>
  ),
  how: [
    <>
      {/* The blog: "the shared Speckle model used by the studio for inspection
          and coordination"; "From Speckle, we extract the geometric and
          positional data of the building elements through Grasshopper". The
          blog does not say which teams share it, so the text does not either. */}
      Pull the geometry and positions of the building elements from the Speckle model the
      studio shares.
    </>,
    <>
      Place the families from Grasshopper via Rhino.Inside and fill their shared parameters with
      the analysis results.
    </>,
    <>Automate the views, sheets and filters, one filter per KPI range.</>,
  ],
  outcome: (
    <>
      {/* THE ENDING (2026-12-06, not yet signed). The earlier last sentence
          said the workflow went across the studio's teams through Speckle.
          The blog shows Speckle as the shared model the workflow reads from
          (now the first HOW step), and does not say another team ran the
          workflow. The sentences here are the blog's "The Result" section. */}
      The model exports as RVT, IFC or PDF. A Noise Orbit sits on each level of the podium and
      the tower, and the Pollutant Spheres are larger where purification demand is higher.
    </>
  ),
}

export default spine
