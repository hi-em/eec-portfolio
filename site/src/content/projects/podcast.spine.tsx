// THE SPINE of podcast: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of podcast.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// podcast.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import NB from '../../components/ui/NB'
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked
// against the episode transcript (incoming/academic/iaac/podcast/_script.txt), the IAAC blog post
// (the BLOG link in podcast.ts) and content/blog-catalog.json. Not yet signed: Emilie reviews later.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Why does no building code ask whether a space is good for your brain?', beat: 'why' },
    { q: 'Where did Behavior Information Modeling come from?', beat: 'what' },
    { q: 'Is a facade a public health decision?', beat: 'why' },
    { q: 'What would it take for cognitive performance to become a building standard?', beat: 'why' },
  ],
  // Her affiliations updated 2026-09-12 from her own email signature (Cambridge,
  // UCL/RISE, Harvard Chan); the HKS line described her at recording time.
  what: (
    <>
      {/* OPTION A (2026-12-06, her pick from three shown): no titles. Her three
          affiliations (Cambridge, UCL/RISE, Harvard Chan) left the card. */}
      A conversation with Dr. Cleo Valentine, who is building the field of architectural
      neuroimmunology, for the MaCAD Theory Podcast, co-hosted with Charles Abi Chahine. Her
      research studies how architectural geometry affects neuroinflammation and stress
      regulation. We asked what it would take for cognitive performance to become a building
      standard.
    </>
  ),
  why: (
    <>
      {/* The facade line is not in the transcript. It is the hosts' own
          sentence in the blog post written after the episode, so it is
          attributed to them here. */}
      Codes certify energy, fire and structure, yet nothing certifies what a building does to
      your brain. We argued the field deserves a data layer for exactly that. In the blog post
      after the episode we wrote that a facade is not just an aesthetic choice; it is a public
      health decision.
    </>
  ),
  // THE BEHIND THE SCENES (2026-12-06, her ask, spoken: the HOW row was empty,
  // and she wants it for fun: "we begged or we were honored enough to contact
  // Dr. Cleo and she accepted after trying to impress her by sending her an
  // email ... sitting for an hour and then editing it on Adobe Premiere").
  // Drafted from those words only. Not yet signed. The joke sits in the margin
  // note, the steps stay plain (her voice rule: jokes in the margin).
  // HER EDIT (same day, typed): the note loses "in practice, we begged." and
  // nothing else; the editing step gains her details ("enhance with ai cz
  // noise cancellation, then cut the parts where we sound awful, or where we
  // were talking nonsense").
  how: [
    <>
      Email Dr. Cleo Valentine and try to impress her. She accepted.
      <NB note="officially, we were honored." />
    </>,
    <>Sit down with her for an hour.</>,
    <>
      Edit it in Adobe Premiere: enhance the sound with AI for noise cancellation, then cut the
      parts where we sound awful, or where we were talking nonsense.
    </>,
  ],
  outcome: (
    <>
      {/* THE ENDING (2026-12-06, not yet signed). The earlier text said the
          name was coined on air. The transcript says otherwise: the prepared
          questions already use it, and at 09:07 Charles says "It sounds like
          there's a missing data layer. We've been calling it behavior
          information modeling. How do you define this new layer?" Her reply
          at 09:21 is quoted verbatim, as before. */}
      We had been calling that layer Behavior Information Modeling,  and on air Charles asked
      her about it. Cleo’s reply: "I hope that catches on because that's a really,
      really elegant and articulate way of describing what we're trying to do."
    </>
  ),
}

export default spine
