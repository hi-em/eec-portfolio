// THE SPINE of marsception: WHAT / WHY / HOW / WHAT CAME OF IT.
// Split out of marsception.tsx on 2026-08-03 (the phone pass). This module is
// LAZY: content/projects/index.ts reaches it through import.meta.glob, so a
// visitor downloads one project's prose, not all 21. The meta half stays in
// marsception.ts and is still statically barrelled, because the grid, the plate
// face, the CV line, headData and the OG card all need it synchronously.
import type { ProjectSpine } from './types'

// THE AI-CHECK PASS (2026-12-06): cut to the card weight, the outcome ends on a fact, facts checked against the submitted board (incoming/competitions/rings of mars/MARS246875258.jpg), her own telling quoted in marsception.ts, the file dates of her renders (14 and 15 May 2024) and the public Volume Zero results page for Marsception 2024. Not yet signed: Emilie reviews later.
// What changed: WHAT opens on the site and names the competition year. WHY
// opens on her own sentence ("we designed a ring because we wanted to take
// advantage of the craters") and holds the next-crater idea once. HOW is
// untouched: the image tools are still not named, because no source names
// them. The outcome ends on the Top 50 listing; "my first proof", "an early
// bet" and "it aged well" are gone.
const spine: ProjectSpine = {
  alsoAnswers: [
    { q: 'Could AI help design a Mars habitat, years before that was normal?', beat: 'how' },
    { q: 'Why build a ring inside a Martian crater?', beat: 'why' },
    { q: 'How do you 3D print on Mars without support structures?', beat: 'how' },
    { q: 'Could generative tools and architecture share a desk?', beat: 'outcome' },
  ],
  what: (
    <>
      Ring 4000 sits in the rim of a crater inside Valles Marineris, on Mars: a 3D printed
      regolith shell holding farming, research, living pods and a transportation ring in one
      closed loop. Charles Abi Chahine and I entered it in Marsception 2024, as a team of two.
    </>
  ),
  why: (
    <>
      We designed a ring because we wanted to take advantage of the craters. A ring also suits
      a habitat: the ecosystem closes on itself, the transport runs in a loop, and the next
      crater gets the next ring, until the rings are a community.
    </>
  ),
  how: [
    <>
      Research 3D printing on Mars: regolith melted into paste, printed by drone robotics and
      shaped so every surface stands at an angle that needs no support, because we all hate
      support with 3D printers.
    </>,
    <>Model the ring in Rhino with SubD, from the massing to the sleeping pods.</>,
    <>
      Feed the model to generative AI tools, at the early stage of image generation becoming a
      thing, to render concepts straight from the geometry, finished in V-Ray.
    </>,
  ],
  outcome: (
    <>
      Ring 4000 placed in Marsception&rsquo;s Top 50, listed with both our names on the public
      results page.
    </>
  ),
}

export default spine
