// THE SPINE of legoarch: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of legoarch.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project’s prose, not all 21. The meta half stays in
// legoarch.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the IAAC blog post (lEgoarCh: Behind the Sets), the repo README and docs/benchmarks.md in hi-em/genai-legoarch, and this card's own picture alts. Not yet signed: Emilie reviews later.
// Gone from the earlier text: "A render is a promise, not a product" (the dek
// still says it), "AI imagines it", "The inspired gesture is cheap now", "The
// interesting problem moved to verification", "the format the brick world
// already speaks", "The most instructive moment was a failure" and
// "Structurally sound and visually wrong is still wrong".
// New, all from the blog post or the benchmarks: the check in HOW 4, the
// names of the three buildings, the Guggenheim as the build that failed.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'What does it take to turn a render into a parts list and a booklet?', beat: 'what' },
    { q: 'How do you verify an AI-generated LEGO design is actually buildable?', beat: 'how' },
    { q: 'What happens when a set comes back structurally sound but visually wrong?', beat: 'outcome' },
    { q: 'Can generative AI and deterministic code share one brick pipeline?', beat: 'why' },
  ],
  what: (
    <>
      {/* "Generative AI proposes the form" is the thesis line of the repo
          README and the blog post. */}
      lEgoarCh takes a text prompt and returns a LEGO Architecture set that is digitally
      verified buildable: generative AI proposes the form, deterministic code makes it snap
      together, brick by brick, out of real catalog parts. Built with Charles Abi Chahine. I
      built the brick solver and the interface, and stitched the stages into one pipeline, prompt
      in, set out.
    </>
  ),
  why: (
    <>
      Anyone can generate a thousand renders before lunch, and you cannot snap a JPEG together on
      your living-room floor. What does it take to turn a generated image into something that
      provably holds together?
    </>
  ),
  how: [
    <>
      Fine-tune a LoRA on a 40-image dataset to teach FLUX the LEGO Architecture look; the prompt
      becomes a styled render.
    </>,
    <>Lift the render into a 3D mesh with TRELLIS, and voxelize the mesh into brick space.</>,
    <>
      Place real catalog bricks into the voxels with a solver, enforcing connectivity, support
      and perceptual color accuracy.
    </>,
    <>
      {/* The blog post, "The gravity check": a flood fill over every brick's
          neighbours, then a support pass that reports a support ratio. */}
      Check every build: a flood fill for one connected piece, a support pass for what sits
      beneath each brick. Export the set as LDraw.
    </>,
  ],
  outcome: (
    <>
      {/* The three buildings and "the deliberate hard case" are named in the
          blog post and in docs/benchmarks.md. The build that failed is the
          Guggenheim in this card's own picture alt (honest-part); the repo
          README tells the same failure without naming the building. No
          percentage, by the standing ruling in legoarch.ts. */}
      An intermediate build of the Guggenheim Bilbao came back connected and supported, yet not
      legible as architecture, so we added legibility to the constraints. The final pipeline was
      benchmarked on three buildings: the Sagrada Família, La Muralla Roja and the Guggenheim,
      the deliberate hard case. All three came out as one connected piece; the Guggenheim still
      reads as a blob.
    </>
  ),
}

export default spine
