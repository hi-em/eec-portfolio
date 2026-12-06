// THE SPINE of narkomfin: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of narkomfin.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// narkomfin.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the IAAC blog post (the BLOG link in narkomfin.ts), content/blog-catalog.json and the
// picture alts in site/src/data/images.json. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Can a machine tell what a room is for just from where it sits?', beat: 'how' },
    { q: "What does a floor plan know that it isn't telling you?", beat: 'why' },
    { q: 'What happens when a rule-following classifier meets a building built to break the rules of home?', beat: 'outcome' },
    { q: 'How do centrality and community detection read a 1930 experiment in communal living?', beat: 'how' },
  ],
  what: (
    <>
      {/* "duplex" left the unit names: the blog gives Type K as a two-storey
          duplex and Type F as a three-storey unit. */}
      The Narkomfin building (Ginzburg and Milinis, 1930) is the constructivist experiment in
      communal living. We converted its Type K and Type F units from Rhino geometry into spatial
      graphs. A team of four: Charles Abi Chahine, Lakzhmy Mari Zaro, María Sánchez Domínguez
      and me.
    </>
  ),
  why: (
    <>
      A floor plan shows you a corridor. The graph shows that every single path runs through it.
    </>
  ),
  how: [
    <>
      {/* The blog: "We tried grid resolutions of 1.0, 0.5, and 0.2. The finest
          resolution looked best but was too slow to run, so we settled on 0.5". */}
      Sample each level into a grid and add the stairs as the vertical links. The finest of three
      grid resolutions was too slow to run, so we worked at 0.5.
    </>,
    <>
      Read the graph: closeness and betweenness centrality, shortest paths and Louvain community
      detection over both unit types.
    </>,
    <>
      {/* The blog: "a pretrained GraphSAGE-Pool model trained on the Modified
          Swiss Dwellings dataset, 5,372 Swiss floor plans. The model sees only
          zone type and connectivity". */}
      Run a machine learning room classifier, GraphSAGE pretrained on 5,372 Swiss floor plans, on both unit types.
      It sees only zone type and connectivity.
    </>,
  ],
  outcome: (
    <>
      {/* THE ENDING (2026-12-06, not yet signed): the two scores. The Type K
          errors are the blog's count: "ten living rooms read as kitchens, nine
          stairs as storerooms, six living rooms as corridors" (55 of 81
          correct; Type F 210 of 230). */}
      The communities land as vertical, corridor-bound slices, not rooms or floors. In Type K the
      team’s classifier read ten living rooms as kitchens, nine stairs as storerooms and six
      living rooms as corridors. It scored 67.9% on the communal Type K and 91.3% on the
      conventional Type F.
    </>
  ),
}

export default spine
