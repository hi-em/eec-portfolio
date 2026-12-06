// THE SPINE of urban-risk: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of urban-risk.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// urban-risk.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the IAAC blog post (the BLOG link in urban-risk.ts), content/blog-catalog.json, the
// picture alts in site/src/data/images.json and her own defense notes for the course
// (macad/module-03/data-encoding). Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: "Can you read a street's safety from a map?", beat: 'what' },
    { q: 'Does the shape of a street make it safe?', beat: 'why' },
    { q: 'How much does a map actually know about crime?', beat: 'outcome' },
    { q: 'What did 36,000 London street segments teach the model, and where did it stop learning?', beat: 'how' },
  ],
  what: (
    <>
      An applied machine-learning pipeline that classifies street segments into low, medium and
      high risk from morphological features: connectivity, visibility, enclosure, proximity to
      transit. It trains on roughly 36,000 London street segments. A team of four, all hands on
      everything: Charles Abi Chahine, Lakzhmy Mari Zaro, María Sánchez Domínguez and me.
    </>
  ),
  why: (
    <>
      If public map data has any signal about safety, the people shaping streets should know how
      much.
    </>
  ),
  how: [
    <>
      Encode each street segment from OpenStreetMap into spatial features from the safety
      literature, Jacobs to Space Syntax.
    </>,
    <>
      {/* The blog: "2025 crime data for London covering approximately 920,000
          incidents"; "Three models (Linear Regression, Decision Tree, Random
          Forest) all yielded R2 values under 0.064". */}
      Regress them against 2025 London crime data, about 920,000 incidents: linear regression,
      decision tree, random forest.
    </>,
    <>
      {/* The blog: the risk score is a weighted combination of the features;
          K-Means with k=3; "Logistic Regression hits 99% accuracy ... expected
          by construction: the label was built from the same features the
          classifiers train on". */}
      Then score risk as a weighted sum of the features, cut it into three classes with K-Means
      and train a classifier on them. Logistic regression reaches 99%, as expected: the labels
      are built from the same features.
    </>,
  ],
  outcome: (
    <>
      {/* THE ENDING (2026-12-06, not yet signed). The earlier text said the
          typologies "transfer across cities". The blog says less: applied to
          Barcelona's Eixample the London model came out "almost entirely high
          risk. It is not a dangerous neighbourhood", and on Leeds and
          Birmingham "distributions are more balanced ... The model transfers
          better within a morphological family". */}
      Spatial form alone predicts crime poorly: all three models scored R² under 0.064. Trained
      on London, the street typologies transferred better to Leeds and Birmingham than to
      Barcelona’s Eixample, which came out almost entirely high risk. It is not a dangerous
      neighborhood.
    </>
  ),
}

export default spine
