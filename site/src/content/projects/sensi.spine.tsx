// THE SPINE of sensi: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of sensi.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// sensi.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
//
// THE CARD PASS (Emilie, 2026-12-06): her own edit of the whole card, pasted
// back as text, then the AI check. WHAT, WHY, HOW and the outcome below are
// the words she signed that day. Gone from the earlier text: the list of the
// six senses, "not an average", "we framed the question together", "one LLM
// call per turn", the fourth HOW step (preview, the vision model redraw), and
// the old outcome.
import NB from '../../components/ui/NB'
import type { ProjectSpine } from './types'

const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Can a copilot score how a floor plan will feel, before anyone builds it?', beat: 'what' },
    { q: 'What does comfort look like when it is scored for you, not the average?', beat: 'why' },
    { q: 'Can AI read a floor plan and tell you where the comfort breaks?', beat: 'how' },
    // NOT YET SIGNED (2026-12-06). The earlier question, "How do you bench an
    // LLM’s judgment before trusting its comfort scores?", implied the LLM
    // scores. It does not: the scores come from fixed rules. This draft is
    // built from the outcome below and waits for her own line.
    { q: 'How do you check a comfort score when there is no ground truth?', beat: 'outcome' },
  ],
  what: (
    <>
      {/* The four things are the ones the IAAC blog post names ("Structure,
          cost, energy, code compliance ... one thing was missing from the
          stack: how the space will actually feel"). */}
      {/* THE CV WORDS (2026-12-06, her ask: "make a sensi pass as well"). One
          addition to her signed text, the CV line word for word: "an agentic
          LLM copilot". "Built the agent, evals, UI and deploy" was tried and
          taken back out: the MY PART row of the ledger already says it.
          Nothing else moved. Not yet signed. */}
      We model structure, cost, energy and code compliance before a building is built. None of
      those say how a space feels. Sensi is an agentic LLM copilot that reads a floor plan and
      scores comfort across six senses, calibrated to one person at a time. Project lead in a
      team of four (Charles Abi Chahine, Lakzhmy Mari Zaro, María Sánchez Domínguez and me).
    </>
  ),
  why: (
    <>
      {/* Her own rewrite (2026-12-06), with the light fix she ruled on the
          third sentence. */}
      Senses are usually isolated when it comes to comfort analysis. Sensi makes comfort a layer
      you can interrogate while the plan is still soft. A persona is also created, because an
      experience cannot be averaged: each person has their own sensitivities.
    </>
  ),
  how: [
    <>Calibrate it to one person at onboarding: thermal grudges, noise tolerance.</>,
    <>
      {/* The evals clause is from the repo's own code: nodes/quality/
          evaluator.py gates every reply APPROVED or REVISE, nodes/scoring/
          suggestion_critic.py reads each suggestion. The two middle sentences
          are from the final review script ("fixed rules underneath,
          deterministic scoring, not LLM reasoning"). */}
      Route each request through a LangGraph graph: analyze, edit, preview, audit. The LLM routes
      the request and explains the result. The scores come from fixed rules. Two evals ride
      inside: a critic on every suggestion, an evaluator on every reply.
    </>,
    <>
      Ripple every change, through a coupling matrix, into the neighboring senses, so a fix that
      quietly breaks another score gets flagged, not hidden.
      <NB note={'the six scores argue like a family. the coupling matrix is the dinner table.'} />
    </>,
  ],
  outcome: (
    <>
      {/* THE TAKEAWAY (Emilie, 2026-12-06, "A, the limit"). The earlier text
          said two LLM providers scored three scenes and mostly agreed. The
          record does not back that: the two-provider test compared image
          renders for speed and cost (docs/week08/image-provider-benchmark.md
          in the Sensi repo), and "agreement is not truth", her frozen line,
          belongs to the coupling check (the blog: 18 of 25 survived a
          three-vote model check, "a model vote. Agreement, not truth.").
          The verified / inferred labels are in python/comfort/sense_model.py. */}
      Could we ever prove it? There is no ground-truth dataset for how a floor plan feels. Our
      coupling check was a model vote: 18 of 25 survived. Agreement is not truth, so every
      coupling in the code is labeled verified or inferred.
    </>
  ),
}

export default spine
