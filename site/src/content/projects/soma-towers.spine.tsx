// THE SPINE of soma-towers: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of soma-towers.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// soma-towers.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against her own account of the workflow (quoted in the comment above HOW), the CV entry in data/cv.ts, the LinkedIn record noted in soma-towers.ts, and SOMA’s public pages for Verve, District O and Enara. Not yet signed: Emilie reviews later.
// What changed: WHAT says the three other projects in the first person (the
// CV line says she led facade geometry and massing on all four) and loses the
// list HOW already holds. WHY was two lessons ("the years when I learned",
// "both have to win"); it is now one sentence built from her account ("once we
// got out of the concept phase and into the development phase we would switch
// to revit"). HOW loses the gross floor area sentence, which the outcome
// already says, and step three ends on her words ("up to date in the revit
// file as the final submission"). The outcome keeps every word.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Does parametric design actually get built?', beat: 'what' },
    { q: 'What does it take to carry a Grasshopper facade study into BIM delivery?', beat: 'what' },
    { q: 'How does a facade study survive the door schedule?', beat: 'why' },
    { q: 'What did four towers teach about the distance between a definition and a drawing?', beat: 'why' },
  ],
  what: (
    <>
      Verve is a two-tower high-rise in Dubai, with a shared amenities podium under both towers
      and balconies cut into the facade rather than hung off it. As a design architect at SOMA I
      ran the parametric facade studies in Rhino and Grasshopper, then took what survived into
      the Revit model. I worked on District O, Enara and Saria the same way, from massing
      studies into their BIM sets.
    </>
  ),
  why: (
    <>
      Once we were out of the concept phase, the facade studies had to fit the floor plates and
      the door schedule.
    </>
  ),
  // ✔ SIGNED by Emilie, 2026-08-14. HOW and WHAT CAME OF IT were new to this
  // spine (it stopped at WHY, and the book’s project page renders all four
  // beats, so Verve could not hold a page without them). They went through three
  // versions and the last one is hers: the facts are her account of the actual
  // workflow, and the voice is the emilie-voice calibration rather than mine.
  // ⚠ REWRITTEN TWICE FROM HER OWN ACCOUNT (Emilie, 2026-08-12, then again on
  // 2026-08-14 through the emilie-voice skill). Round one replaced a draft that
  // was telling the wrong story: it had her inventing a facade rule that drove
  // the elevation and repeating the exercise on three more towers, where the
  // real shape is a PHASE HANDOVER and a delivery chain. Round two is the same
  // facts in her voice rather than in mine, with the vocabulary a BIM delivery
  // actually uses (design development, floor plates, families, MEP, submission)
  // and the joke she told me: at university nobody pays for the square metres,
  // so nobody counts them, and then suddenly GFA is the only number that
  // matters. That joke is doing real work in the outcome, not decorating it:
  // it is a self-correction about her own history, which is one of her moves.
  // Her workflow, verbatim, for anyone editing this later: "the massing would be
  // the actual workflow it turned out to be a different story: it had her
  // inventing a facade rule and three follow-on projects, where the real shape
  // is a PHASE HANDOVER (Rhino and Grasshopper for concept, Revit for
  // development) and a delivery that ends in VR rather than in a drawing set.
  // explored through rhino and grasshopper, once we got out of the concept phase
  // and into the development phase we would switch to revit and actually work on
  // the planning of the landscape and the interior typical plans of this luxury
  // tower, then from there we would coordinate with the visualization team to
  // prepare the revit families for that, also prepare 3d printing, vr set up
  // with unreal engine, and with other consultants to make sure everything was
  // up to date in the revit file as the final submission."
  // STILL draftCopy: this is my edit of her account, not her sentence.
  how: [
    <>
      Move everything into the Revit BIM model at design development, at LOD 300: landscape planning, the typical
      floor plates, the interior layouts of a luxury tower.
    </>,
    <>
      Build Revit families with the visualization team, and send the same model out three ways: 3D prints, renders, a VR walkthrough in Unreal.
    </>,
    <>
      Then bring every consultant back into the file, structure, MEP, facade, because the Revit
      model is the final submission and everything in it has to be up to date.
    </>,
  ],
  // ✔ RE-SIGNED by Emilie, 2026-08-18 (the book audit): slimmed by a third, US
  // spelling per her ruling, the facade clause kept once (in WHAT), and the
  // slot now ends on the checkable headset day.
  outcome: (
    <>
      At university nobody pays for the square meters, so nobody counts them. Then you are in
      practice and gross floor area is the only number in the room: every balcony, every core
      shifted, every planted terrace, weighed against that one figure. The proof of
      the coordination came the day a client put on a headset and walked a tower that did not
      exist yet.
    </>
  ),
}

export default spine
