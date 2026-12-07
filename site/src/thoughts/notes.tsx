// THE THOUGHT NOTES (Session 11). One written leaf per EXPLORE thought,
// rendered by ThoughtRoute inside ThoughtLeaf. Words only: plain <p> (the leaf
// styles them) plus optional inline <NB> hover dots under rule 8's
// five-per-leaf cap (G1: the Pen Table NBDot retired with the sheet tier;
// the glass NB is a drop-in with the same props and mechanics). ALL ten
// notes were SIGNED by Emilie at G4 (2026-07-12); new notes ship draftCopy
// in the registry until she signs them.
//
// Binding copy rules (Session 11): no em dashes; no
// '{' anywhere; the verbs are score / estimate / model, never "measure", and
// no clinical claims (this matters most in bim, comfort, respond); tier-3
// domain terms (neuroarchitecture, evidence-based design) are woven in, and
// the coined phrase "Behavior Information Modeling" never stands alone, it sits
// next to Building Information Modeling and one gesture from NeuroSpace.
import { type ReactNode } from 'react'
import NBDot from '../components/ui/NB'
import SketchDot from './SketchDot'
import {
  AdjacencyFigure,
  BimFigure,
  ComfortFigure,
  ComputationFigure,
  DrawifaceFigure,
  EvosearchFigure,
  ExperienceFigure,
  ExplainFigure,
  GenaiFigure,
  HeritageFigure,
  LatentFigure,
  LlmFigure,
  MirrorFigure,
  NeuroaesFigure,
  RespondFigure,
  ScoreFigure,
  SilenceBarsFigure,
  SilenceCurveFigure,
  SilenceFigure,
  SolversFigure,
  TwoRoomsFigure,
  VectorCellFigure,
  XrealFigure,
} from './figures'
import Ref from './Ref'
// External doors (Emilie, 2026-09-11: "if i mention the project it needs to be
// clickable"): the same quiet link as a Ref, opening in a new tab.
import { QUIET_LINK_TAP } from '../lib/linkStyles'


// THE OPENINGS (G2) live in openings.ts (JSX-free so index surfaces can
// import them without pulling this prose into their chunk). Each string there
// is the VERBATIM opening of its note here; update both together or the
// index lies about the note.
export { THOUGHT_OPENINGS } from './openings'

// THE SIMPLE PASS (2026-12-06, her yes to a plan shown note by note, and her
// rule that day: "do not treat anything as a signed line, anything can be
// changed if it's not serving our purpose of being simple, and clear with a
// hint of humor"). CUTS ONLY, no new sentence: the lesson at the end of ten
// notes, one metaphor in solvers and one in heritage, two margin notes that
// repeated the sentence beside them (learning, scoring), three contrast pairs.
// Names added the same day: the LAU XR Lab, the two lattice weights, Schaeffer
// 2023, Berlyne 1971. "last week" left the dark note (stale). The G4 and walk
// signatures mentioned in the comments below predate this pass.
// REWRITES, same night, each shown to her as before and after and applied on her
// yes: comfort p2, respond p2 and the charcoal listening paragraph split into short
// sentences; adjacency p3 loses two of its three "not"s; heritage says "a digital
// proposal"; a colon now leads the lists in neuroaes, solvers and comfort.
export const THOUGHT_NOTES: Record<string, ReactNode> = {
  // T-101 · runs long: this is the spine of the whole research direction.
  bim: (
    <>
      <p>
        For thirty years we've been getting very good at Building Information Modeling: every beam,
        every duct, every clash, tracked to the millimeter. It's a magnificent way to describe a
        building, and it says almost nothing about the person standing inside it.
      </p>
      <p>
        I keep circling one reframing. Keep the letters, change the noun. What if the B was never
        the building? Building Information Modeling becomes Behavior Information Modeling: the
        same rigor and the same appetite for data, pointed at how a room acts on the body instead
        of how the structure holds itself up. Ceiling height, daylight, the curve of a wall, the
        plants in the corner. None of that is decoration. It's input, and the mind has outputs.
        <NBDot note="same four letters. i just changed which information we mean." align="right" />
      </p>
      {BimFigure}
      <p>
        The honest version of the claim is small. I can't measure your cortisol from a floor plan
        and I'll never pretend to. What I can do is score a design against the neuroarchitecture and
        evidence-based design research that already exists, estimate the direction it pushes you, and
        show my work so you can argue back.
        <NBDot note="a score you can argue with beats a number you have to trust." />
      </p>
      <p>
        <Ref id="neurospace">NeuroSpace</Ref> was the first crack at it and{' '}
        <Ref id="sensi">Sensi</Ref> was the second. Neither is finished science.
        But the data layer is real, and it's buildable today.
      </p>
    </>
  ),

  // T-102
  //
  // draftCopy: THE THIRD ITEM IN THE TRIPLE REPLACED AT THE WALK (2026-08-04),
  // SIGNED by Emilie 2026-08-04. It read "the way a long sightline changes your breathing", inside
  // a sentence that explicitly claims the field has evidence. The first two
  // items are well supported (contour preference: Vartanian et al., PNAS 2013,
  // plus 2019 and 2021). RESPIRATION IS NOT A MEASURE THIS LITERATURE REPORTS:
  // it reports cortisol, heart rate, skin conductance and EEG, with enclosed
  // rooms raising cortisol and heart rate against open ones (Frontiers 2023,
  // systematic review of architectural form and physiological stress). So the
  // claim was swapped for one the same research actually makes. The opening
  // sentence in openings.ts is untouched: the edit is in the second sentence.
  neuroaes: (
    <>
      <p>
        Neuroaesthetics is the unglamorous name for a question everyone already feels: why does one
        room settle you and another keep you on edge? The field has spent years building actual
        evidence for it: complexity and coherence in a facade, the pull of a curve over a hard
        corner, the way a closed room puts cortisol in your blood.
      </p>
      {NeuroaesFigure}
      <p>
        Architecture mostly files this under taste, which is a polite way of saying we don't have to
        be accountable for it. I'd rather treat it as evidence-based design: findings you can point
        to, cite, and score a plan against.
        <NBDot note="taste is just a finding we haven't written down yet." />
      </p>
      <p>
        I'm not claiming a formula for beauty. I'm claiming that a lot of what we call intuition is
        neuroarchitecture research waiting to be used.
      </p>
    </>
  ),

  // T-103 · three sentences, by design.
  solvers: (
    <>
      <p>
        A physics solver is the most honest collaborator I have: it doesn't care what I intended,
        only what I actually built. I set the goals: collision, pressure, an anchor, a load. Then I let it settle. The good ones feel less like running
        a tool and more like negotiating with a material that has read the manual. Which raises the
        obvious problem: it read the manual I wrote.
      </p>
      {SolversFigure}
    </>
  ),

  // T-104
  genai: (
    <>
      <p>
        Generative AI made the inspired gesture free. Anyone can produce a thousand renders before
        lunch, and a render is a promise, not a product: you can't snap a JPEG together on your
        living-room floor.
      </p>
      <p>
        So the interesting work moved downstream, to verification. On{' '}
        <Ref id="legoarch">lEgoarCh</Ref> the diffusion model was the easy half; the real project
        was the deterministic pass that checked whether the pretty thing was connected, supported,
        and made of bricks that actually exist.
        <NBDot note="the model proposes. the solver refuses." align="right" />
      </p>
      <p>
        I use these tools constantly, and I trust them exactly as far as I can check them.
      </p>
      {GenaiFigure}
    </>
  ),

  // T-105
  xreal: (
    <>
      <p>
        I started in the LAU XR Lab strapping headsets onto students to see whether a lesson lands harder when
        you can walk around inside it. Extended reality is still the most physical way I know to test
        an idea: you don't read the space, you stand in it, and your body tells you within seconds
        whether it works.
      </p>
      <p>
        The hype cycle has been unkind to XR, and mostly it earned that. But the education case never
        went away: some things are impossible to explain and trivial to experience.
        <NBDot note="a section drawing is a promise a walkthrough keeps." />
      </p>
      {XrealFigure}
      {/* THE ENDING (2026-12-06, her yes): the last sentence is the fact from her XR
          Lab card, in the card's earlier wording. (Kept out of the paragraph: a
          comment between two lines of text eats the space between them.) */}
      <p>
        I keep it in my pocket: build the thing at full scale
        before it's real, then let someone move through it and be honest about what they felt.
        The students we tested with were visibly more engaged, but the research never went deeper
        than those trials.
      </p>
    </>
  ),

  // T-106 · runs long: the ethics live here.
  comfort: (
    <>
      <p>
        You don't walk into a room and average your experience. You walk in and the thing that's
        wrong is the thing you notice: the glare, the echo, the cold draft on the back of your neck.
        Comfort isn't a single number, and it's definitely not the mean of six of them.
      </p>
      {ComfortFigure}
      <p>
        Comfort as data is my attempt to take that seriously. <Ref id="sensi">Sensi</Ref> scores a
        floor plan across six senses: thermal, visual, acoustic, spatial, olfactory, tactile. It is
        calibrated to one person rather than a code-book average. And it keeps a coupling matrix,
        so when you warm a room and the acoustics shift, the tool has to face it instead of hide
        it.
        <NBDot note="you don't average a room. neither should the software." align="right" />
      </p>
      <p>
        None of this measures a body. It scores a design against what the research suggests and hands
        you a reading you're free to overrule. The rest of that argument has a note of its own:{' '}
        <Ref id="scoring">when the tool scores people</Ref>.
      </p>
    </>
  ),

  // T-107
  drawiface: (
    <>
      <p>
        For most of my life the drawing was the output. You designed the thing, then you drew it to
        prove it existed. Lately I've started to think the drawing is the interface: the place where
        the thinking actually happens, not the receipt you print afterward. This portfolio is the
        argument.
        {/* 2026-12-06 (her call): the notebook line is cut ("It's built like a notebook
            because that's how the work really goes: a line, a note in the margin, a fix,
            a better line."). The site stopped being a notebook at the redesign. Its
            one-sentence neighbour moved up here so it does not stand alone. */}
        <NBDot note="the honest version of a process keeps the crossings-out." />
      </p>
      {DrawifaceFigure}
      <p>
        When the drawing is live, when moving a slider redraws the room and the score answers back,
        the gap between deciding and drawing closes.
      </p>
    </>
  ),

  // T-108
  evosearch: (
    <>
      <p>
        Evolutionary search is what I reach for when a problem is too tangled to solve head on:
        describe what good looks like, then let a population of designs breed, mutate, and compete
        until something clever falls out. You're admitting you don't know the answer, only how to recognize it.
      </p>
      <p>
        On the <Ref id="cappelletti">Cappelletti Pavilion</Ref> it handed us two lattice topologies
        we'd never have drawn by hand, both stable: vertex octa for the outer shell at 73 kg, edge
        octa for the inner at 87 kg.
        <NBDot note="the machine isn't creative. it's tireless. at scale those look the same." align="right" />
      </p>
      {EvosearchFigure}
      <p>
        The catch is the fitness function, and writing one is harder than it sounds. Good has to
        become a number before the search will believe it, so every quality you cannot count quietly
        drops out of the competition. Lighter is easy. Legible is not.
      </p>
    </>
  ),

  // T-109
  //
  // ONE WORD CHANGED AT THE WALK, SIGNED by Emilie 2026-08-04. "steel"
  // became "iron". Bab al-Louq opened 1 May 1912 on the Les Halles model and
  // the sources on it (Cluster Cairo, Daily News Egypt) all describe an iron
  // truss roof. Emilie ruled iron over dropping the material entirely.
  heritage: (
    <>
      <p>
        The usual choice with an old building is a trap: treat it as a museum piece no one may touch,
        or drop a glass-and-steel box in the middle and call it modern. Both give up on the harder,
        more interesting thing, which is a real conversation between old fabric and a new idea.
      </p>
      <p>
        On <Ref id="ballooning">the Bab al-Luq market</Ref>, a digital proposal, the historic
        iron frame stays exactly as it is; a roof of pressure-packed balloons settles into
        it, borrowing the structure without drilling a single new hole.
        <NBDot note="the frame is the client. the balloons are the tenants." />
      </p>
      {HeritageFigure}
      <p>
        The computation is only there to let something light touch something old, very gently.
      </p>
    </>
  ),

  // T-110 · runs a little long: it's the horizon the rest points at.
  respond: (
    <>
      <p>
        Right now a building is a fixed guess. Someone chose the ceiling height and the window size
        years before you arrived, and you live inside their averaged assumptions whether they fit you
        or not.
      </p>
      {RespondFigure}
      <p>
        Buildings that respond is the future I'm working toward: rooms that model their effect on
        the people inside them, and adjust. A facade becomes a variable. Not a smart home full of
        gadgets: a structure that scores how its defaults are landing and has a way to shift them.
        <NBDot note="if your building could think about you, it would probably start with a few more plants." align="right" />
      </p>
      <p>
        I want to be careful here, because this is exactly where the field oversells. I'm not
        promising a building that reads your mind or heals your stress. I'm describing one that
        estimates, out loud and arguably, how its choices push you, and hands you the controls. The dumb version of this is surveillance.
      </p>
    </>
  ),

  // T-111 · THE FIRST THOUGHT (S5, 2026-07-18): her LAU charcoal year, dated
  // before every other entry, voiced from before the tools existed. The
  // confession + the close are woven from her verbatim reflections; the
  // three sketch dots bloom the drawings (SketchDot, her signed mechanism).
  charcoal: (
    <>
      <p>
        When the art class was asked who here dislikes drawing, mine was the only hand that went
        up. Awkward. My instruments were always music and writing; charcoal belonged to other
        people. But the studies kept coming, so I kept going back, and going back is where it gets
        interesting.
      </p>
      <p>
        The poetics of a curve live in what you leave out. Shade the big shapes honestly, let the
        small truths stay foggy, and the figure reads clearer, not less: which is how seeing works
        anyway. Nobody takes a room in detail by detail; you catch the big picture and your mind
        fills in the rest.
        <SketchDot
          name="torso"
          alt="Charcoal figure study from the LAU drawing year: a classical torso built from big tonal shapes, the details left soft"
          drop={-30}
        />
      </p>
      <p>
        Listening is the same lesson from the other side. An ear has no lid. It stays open
        all night, hearing while you sleep. So hearing was never the privilege, attention is:
        someone arrives with a story to tell or a question to ask, and you choose to receive it.
        The three smallest bones in the body live in there, next to the sense of balance.
        <SketchDot
          name="ear"
          alt="Charcoal study of an ear from the LAU drawing year, drawn close and slow, folds and shadows carrying all the detail"
          drop={-20}
        />
      </p>
      <p>
        Maybe that's the real subject: not the things, the space between them. Drawing a figure
        pulling on a rope, what comes out is the pull itself: no face, the rope barely there,
        everything leaning toward a force you can't draw directly, only show. The connection is the drawing.
        <SketchDot
          name="tension"
          alt="Charcoal sketch of a seated figure pulling a rope, face and rope left vague so the tension itself becomes the subject"
          drop={-30}
        />
      </p>
      <p>
        So no, I still wouldn't call drawing mine. But go back to a thing often enough, look at it
        long enough, and something connects, something works out, and you catch yourself thinking:
        maybe, what if? I am connecting the dots. (an artist?)
      </p>
    </>
  ),

  // T-112 pelagñou CUT (Emilie, 2026-07-29). See the registry for the why.
  // Its one genuinely original passage, the desire path worn into the grass,
  // is recorded here in case it ever wants a home of its own: it is a good
  // image and it belonged to a note that was mostly other people's thinking.

  // T-113 · her named thought, SIGNED 2026-07-18 ("for now").
  explain: (
    <>
      <p>
        How do you explain a complex, honestly boring technical subject so someone leans in
        instead of glazing over? I think about this constantly, because the gap between the people
        who build technical things and the people who live with their consequences is mostly an
        explanation gap.
      </p>
      <p>
        The trick, as far as I can tell, is that fun is not decoration on the explanation; it is
        the explanation. A LEGO brick explains discrete aggregation better than a lecture. The{' '}
        <Ref id="legoarch">lEgoarCh</Ref> film, a cathedral solving into bricks, explains that
        pipeline better than the diagram of the pipeline does.
        <NBDot note="if the demo needs a manual, the demo isn't done." align="right" />
      </p>
      {ExplainFigure}
      <p>
        So I hold my own work to it: if I can't make the boring part captivating, I don't
        understand it well enough yet. And it matters beyond taste. The subjects that decide how
        buildings treat people read as the most boring ones, standards, data layers, scoring
        models, and they'll only get argued about by more than five people if someone makes them
        worth looking at.
      </p>
    </>
  ),

  // T-114 · the MaCAD Module 03 graph work. Written as a NOTE, not a project
  // entry: Emilie's ruling (2026-07-26) is that the notebook scaffolds came from
  // the IAAC GraphML course and she adapted them, so the honest subject is the
  // analysis and the judgement, not a build. Authorship is stated in the first
  // paragraph rather than buried in a credit line. Ships draftCopy until signed.
  adjacency: (
    <>
      <p>
        A floor plan tells you which rooms touch. It will not tell you which rooms you can
        actually reach, and the gap between those two drawings is where the architecture is
        hiding. In a graph machine learning course at IAAC I took a police station in Salt,
        Spain and rebuilt it three times as a graph: once for which rooms touch, once for
        which rooms you can walk between, once for which rooms can see each other. The
        notebook scaffolds came with the course. The building, the argument for choosing it,
        and every analysis on top of it were mine.
      </p>
      <p>
        A police station is an extreme case of designed spatial control. Its plan keeps three
        groups of people apart, public, staff and detainees, whose paths are not supposed to
        cross by accident, and it rations every crossing through a door. Officers need to
        survey rooms they are not standing in. If a plan encodes a protocol anywhere, it
        encodes one here, which makes it the right thing to point a graph at.
      </p>
      <p>
        The first graph connects any two rooms that share a wall. The second connects them
        only if there is a door in that wall. Subtract one from the other and what is left is
        the design: every place where two rooms were allowed to touch and deliberately not
        allowed to connect. Adjacency is not access. That gap is the result, which is why both
        graphs are built.
        <NBDot note="the third graph, sightlines, is the one that argues with the other two." />
      </p>
      {/* THE FIRST PLATE (THE WORDS, 2026-07-28). It lands HERE, immediately
          after the paragraph that spends its whole length describing two
          graphs and their difference in words, which is the clearest signal a
          note can give that it wants a drawing. */}
      {AdjacencyFigure}

      <p>
        The weakest link is worth saying out loud, because nobody would find it on their own.
        Rooms are sorted into public, private, circulation and cell by matching keywords
        against the layer names in the Rhino file. It works, and it means the entire analysis
        quietly inherits whoever named those layers. One careless layer moves a room into the
        wrong zone and nothing raises an error, nothing turns red, the graph just draws a
        confident picture of a building that is not there. A robust version would classify on
        geometry and connectivity instead of on strings.
      </p>
    </>
  ),

  // ---- THE WORDS (2026-07-28): four notes explaining the vocabulary of her
  // field the way she would explain it at a table. Her ask, her list, her
  // shortlist: "some technical words related to my domain but explained in my
  // own way", starting from her own seed, "we learn by experiences as humans,
  // experiences = data, machines also learn from data, is that a coincidence?"
  //
  // Written to the voice rules in .claude/skills/emilie-voice: the question
  // asked mid-paragraph and left unanswered · the immediate undercut · three
  // concrete things · the one-word punchline · no summarising last sentence.
  // Honesty: T-116 and T-117 describe how these systems work and never claim
  // she trains them (ML stays applied and team-context); T-118 makes no
  // clinical claim and reuses her own signed "agreement is not truth".
  // All four ship draftCopy until she signs them.

  // T-115 · her seed, and the one she asked for first.
  learning: (
    <>
      <p>
        You learned what a room does to you by being in rooms. Nobody sat you down with a
        dataset. You walked into a low dark corridor, your shoulders went up, and thirty years
        later your shoulders still go up and you call it instinct.
      </p>
      <p>
        Then somebody says a model learns from data and it sounds like a different kind of
        thing entirely. It is not, quite. Experience is what data is called when it happens to
        a body. The corridor was the example. Your shoulders were the label. Is that a
        coincidence, or did we just describe one process twice in two vocabularies?
        
      </p>
      {ExperienceFigure}
      <p>
        Where it stops being the same is what gets thrown away. You kept the corridor because
        something below your attention decided it mattered, and you were not consulted. A model
        keeps whatever was in the folder. Nobody curated your training set, which is either the
        most careless data collection in history or the only honest one.
      </p>
      <p>
        It is the premise under everything I build. Scoring a
        room against neuroarchitecture research is only ever saying: other bodies have been in
        rooms like this one, here is what happened to them, would you like to know before you
        pour the concrete? The research is the dataset. It is small and awkward and full of
        holes, and it is still more than a hunch.
      </p>
      <p>
        What I cannot decide is whether that makes the tool a colleague or a very well read
        stranger who has never once been in the room.
      </p>
    </>
  ),

  // T-116 · the word she is asked about most, explained by someone who builds
  // with them daily and is not impressed by them.
  //
  // ONE SENTENCE ADDED AT THE WALK, SIGNED by Emilie 2026-08-04. It closes
  // the emergence paragraph with the argument that the jump may be an artifact
  // of the marking scheme (Schaeffer et al., NeurIPS 2023: score pass/fail and
  // you get a cliff, score partial credit and the same models climb smoothly).
  // The rest of the note stays signed from the walk of 2026-07-29. A second
  // sentence was drafted and CUT by her: it claimed she wanted the jump to be
  // real, which is an interior state she never reported. If a self-correction
  // has to be explained, it is not hers.
  llm: (
    <>
      <p>
        LLM stands for large language model, which is to say a large model of language. Thank
        you, very helpful. It might be the least informative acronym in a field with a lot of
        competition, so let me come at it backwards and start with what it is not.
      </p>
      <p>
        It is not a database. When you ask it something it is not looking anything up: no drawer,
        no row, no record with your answer already sitting in it. It has read more than any person
        could and it remembers none of it the way you remember a phone number.
      </p>
      <p>
        It is not understanding you either. It has no idea what a wall is. What it has is an
        extremely good statistical sense of which words tend to follow <em>load bearing</em>,
        which is exactly why it can hand you a sentence that sounds like structural advice and is
        wrong, without anything registering that a mistake occurred.
        <NBDot note="it is not lying to you. it does not have the concept." />
      </p>
      {LlmFigure}
      <p>
        And here is the part I cannot tidy away, because this would be a better note if I could
        stop at three: it is not just autocomplete either. Guessing the next word, at that scale,
        produced things nobody put in on purpose. It writes working code. It holds an argument
        across paragraphs. Not one of the people who built it can tell you why that showed up.
        Though in 2023 Schaeffer and colleagues asked whether it was ever a jump: mark the answers right or wrong
        and you get a cliff, mark how close they got and the same models climb smoothly.
      </p>
      <p>
        So I work with it the way you would work with a very fast, very well read colleague who
        has never once said I do not know. I check. Every time I have not checked I have paid for
        it later, and the bill always arrives after you have told someone it is fine.
      </p>
      <p>
        We built something that guesses, and the guessing turned out to be enough for most of what
        we ask of it. I still cannot tell whether that is a fact about the machine or about the
        questions.
      </p>
    </>
  ),

  // T-117 · the borrowed word. Filed on the GEOMETRY thread rather than AI,
  // because the thread a note rides is meant to be the subject it actually
  // belongs to, and this note's whole claim is that this is a spatial idea.
  latent: (
    <>
      <p>
        Machine learning borrowed the word space from us, and I would like to check what it did
        with it.
      </p>
      <p>
        A model turns everything it has seen into points. Not pictures, not words: coordinates,
        in a space with hundreds or thousands of axes, none of which anyone chose or can name.
        Things that behave alike end up near each other. That is the entire trick, and it is a
        spatial argument made almost entirely by people who do not think of themselves as
        spatial.
      </p>
      {LatentFigure}
      <p>
        Near means similar. Direction means something even when nobody can say what. There are
        neighbourhoods, there are dense parts and thin parts, and the thin parts are exactly
        where a model will invent something with total confidence.
        <NBDot note="an axis nobody named is still an axis." align="right" />
      </p>
      <p>
        I want to be careful not to oversell the metaphor. A latent space has no floor, no
        gravity and no up. You cannot stand in it and it does not care about your body, which
        is precisely what makes it useful and precisely why I would not hand it a room and walk
        away.
      </p>
      <p>
        Still. We are the discipline that has spent three thousand years on what near means.
        Somebody from here should probably be in that room.
      </p>
    </>
  ),

  // T-118 · the one she has been circling since `comfort as data`, written out.
  // No clinical claim anywhere; the worry is allocation, not health.
  scoring: (
    <>
      <p>
        I build things that give a room a score. The obvious next question, and the one I would
        ask me, is what happens the day somebody uses that score to decide who gets the room.
      </p>
      <p>
        A score is small, portable and confident. That is what makes it useful and it is also
        the entire problem: it travels much further than the caveats attached to it, and
        nobody, ever, forwards the methodology.
        
      </p>
      {ScoreFigure}
      <p>
        The version I actually lose sleep over is not a villain. It is a spreadsheet. Somebody
        sorts by the column, the low scoring floor quietly becomes the cheap floor, and a
        number I wrote to help a designer argue is suddenly doing allocation. I did not build
        the thing that does that. I built the column.
      </p>
      <p>
        So the tools say out loud what they are. They score and they estimate, they never
        measure and never diagnose, the weights are public so you can disagree with them, and I
        wrote agreement is not truth into the notes so the warning ships with the product. It is a design constraint, and it costs something every time.
      </p>
      <p>
        None of it stops the spreadsheet. It only means that when somebody opens the file, the
        argument is already in there waiting for them.
      </p>
    </>
  ),

  // FOUR WORDS CHANGED AT THE WALK, SIGNED by Emilie 2026-08-04. "where I
  // first met it" became "where it kept finding me". The date ruling put this
  // note at 2025-10 and `evolutionary search` at 2025-11, so "first" made the
  // note claim a sequence its own dates contradict. The new phrasing makes no
  // temporal claim at all and inverts the agency the way her solver and model
  // lines already do ("it read the manual I wrote").
  //
  // T-119 · the word she asked for by name (2026-07-29), and the one genuinely
  // missing from her original shortlist once `llm`, `latent` and the safety
  // note were written. Its turn is the lEgoarCh incident: the anti-claim ruling
  // binds here, so the failure is narrated WITHOUT its percentage and never as
  // a result, and the credit stays shared ("we"), because lEgoarCh was a duo.
  rules: (
    <>
      <p>
        Computation is not the same as using a computer, and separating the two took me longer
        than I would like to admit. You can draw in software for ten years and never compute
        anything.
      </p>
      <p>
        The difference is what you hand over. Drawing means deciding where the wall goes.
        Computing means describing the rule that decides where the wall goes, and then living
        with what that rule does at the eightieth wall, when you are no longer watching.
        <NBDot note="the drawing is the answer. the rule is the argument." align="right" />
      </p>
      {ComputationFigure}
      <p>
        Which sounds like losing control and is mostly the opposite. A rule can be argued with.
        You hand it to someone, they find the case you did not think of, and the disagreement is
        about reasoning instead of taste. Try having that argument about a line.
      </p>
      <p>
        The catch is the one every optimiser teaches you eventually, and{' '}
        <Ref id="evosearch">evolutionary search</Ref> is where it kept finding me. On{' '}
        <Ref id="legoarch">lEgoarCh</Ref> a brick model came back satisfying every constraint it
        had been given: connected, supported, made of parts that exist. It had also stopped reading
        as architecture. The machine had not failed. It had done exactly what we asked, and we had
        described the problem badly.
      </p>
      <p>
        So computation moves the work upstream, into saying what you actually want, which turns
        out to be the hardest sentence anyone in this field ever has to write. Is that still
        drawing?
      </p>
    </>
  ),

  // T-120 · we see in silence. Her pick off The Rest Is Science ("The Smallest
  // Thing You Can Feel", Sep 2026): the two passages she marked were the rods
  // going quiet in light and the brain guessing the room.
  //
  // ROUND 2 (2026-09-11), her five notes on the first draft: the opening did
  // not sound like her, so it is rebuilt from what she actually said in the
  // session ("I would have never thought", "how many other things work
  // backwards than what we would assume? in the senses? in architecture? in
  // tech?"); paragraph 3 opens on her "I have never noticed this works just
  // like an LLM"; paragraph 4 carries her sentence nearly verbatim ("if
  // architecture is boring then it's literally less stimulating because it
  // was predicted"); paragraph 5 carries "now it's a full one but maybe it
  // should be the opposite". All three n.b. dots CUT ("I don't like most of
  // the dots"). Every project named is a door, including the two outside the
  // site (the episode, the Humanise campaign). THREE PLATES, each where its
  // argument is made, not parked at the end.
  //
  // Sources behind each claim: Hagins 1970 (dark current), Rao & Ballard 1999
  // (predictive coding), Schultz, Dayan & Montague 1997 (dopamine), Goldstein
  // et al. 2022 (the podcast electrodes), Ellard, Places of the Heart (the
  // Manhattan walks), Berlyne 1971 (the inverted U), Humanise launched Oct
  // 2023. "Hyperpolarised" is the physiology; the note says "goes quiet".
  // ROUND 3 (2026-09-11): the opener is HER sentence, nearly verbatim ("So your
  // eyes signal your brain when they see light? well no. it's literally the
  // opposite"). Flagged to her: it is a question hook, which she ruled against
  // for the bio on 2026-07-06 ("don't love the question"); here she wrote it
  // herself, so her rewrite is the brief. Fig. 18 is now that sentence drawn.
  // ROUND 4 (2026-09-11, her B): the source credit is ONE clause after the fact
  // ("The title is Michael Stevens's, from The Rest Is Science last week"), the
  // episode's subject dropped. The credit stays because the title is his phrase.
  // CORRECTED 2026-09-13: the line is MICHAEL STEVENS's, not Hannah Fry's. She
  // re-listened: at 45:03 he says "so we see in silence", right after her
  // "upside down". The wrong name stood on the live note for two days.
  // ROUND 5 (2026-09-11): the RETINA sentence opens paragraph 2, because she
  // mistook the fact herself ("people don't mistake it like i did"): the rods go
  // quiet, the cells behind them pass the silence on, the cortex fires as usual.
  // ROUND 6 (2026-09-11): the TAG TEAM. She asked that this note nudge back to
  // where the plant is, since that question is what sent her to the episode.
  // UNSIGNED.
  dark: (
    <>
      <p>
        So your eyes signal your brain when they see light? Well, no. It is literally the
        opposite. In the dark, the rods at the back of your eye fire the whole night, a steady
        report that nothing is happening, and when light lands on one it goes quiet. The quiet is
        the signal. The title is Michael Stevens's, from{' '}
        <a
          href="https://www.youtube.com/watch?v=-a6zw7HFk3Y"
          target="_blank"
          rel="noopener noreferrer"
          className={QUIET_LINK_TAP}
        >
          The Rest Is Science
        </a>
        , an episode I only found because <Ref id="plant">where the plant is</Ref> had
        sent me reading about the senses. I would never have thought it worked that way, and now
        I keep wondering how many other things work backwards from what we assume. In the senses?
        In architecture? In the tech I build with?
      </p>
      {SilenceFigure}
      <p>
        To be exact, because I got this wrong on the first listen: it is the rods that go quiet,
        not the brain. The cells behind them read the silence and pass it on, and by the time the
        message reaches the cortex it is a signal like any other. The backwards step is the first
        one, in the retina. And it is not a quirk of the retina. It is the current best guess about
        how the whole brain works: you do not receive the room, you guess it, top down, and the
        senses send back only
        the difference between the guess and what arrived. The expected thing produces no signal
        at all. The cells that hand out dopamine do the same, firing for the reward you did not
        see coming, silent for the one you did, and dipping when the one you expected never
        shows. Which is why you never hear the fridge until it stops.
      </p>
      <p>
        It took me a week to notice that this is exactly what{' '}
        <Ref id="llm">a language model</Ref> does. It guesses the next word, and it turns out so
        do you: put electrodes on people listening to a podcast and the cortex predicts each word
        before it lands, then reports the surprise. In{' '}
        <Ref id="learning">experiences are data</Ref> I asked whether we had described one
        process twice in two vocabularies. Apparently we had. The difference is what happens
        after the guess. Mine is corrected every second by my own senses; the model was corrected
        once, in training, and never again. And I have a second way to cancel an error that no
        model has: I can get up and move the plant.
      </p>
      <p>
        Now put a building in front of it. A facade the brain predicts perfectly, the same window
        forty times, produces no signal. So a boring building is not a matter of taste. It is
        literally less stimulating, because it was predicted. Colin Ellard walked people past a
        blank Whole Foods wall in Manhattan and their arousal dropped, and they said so, and
        Heatherwick's{' '}
        <a
          href="https://www.humanise.org/"
          target="_blank"
          rel="noopener noreferrer"
          className={QUIET_LINK_TAP}
        >
          Humanise
        </a>{' '}
        campaign has been arguing since 2023 that boring buildings are bad for us. This is at
        least a mechanism for why: nothing wrong, nothing to report, nothing happening in you. I
        want to be careful, because the opposite failure exists and every airport proves it. A
        room that surprises you at every step is not stimulating, it is exhausting. The old research on this, Berlyne in 1971, has a shape, an inverted U, and comfort sits somewhere on the slope, not
        at either end.
      </p>
      {SilenceCurveFigure}
      <p>
        Which leaves me with a drawing problem. <Ref id="sensi">Sensi</Ref> scores a room across
        six senses, and right now a perfect score is a full bar, the way every score bar since
        scores began has been full. Maybe it should be the opposite. If comfort is the sense
        going quiet, the honest drawing is the empty one: the comfortable room is the one with
        nothing to report, and a full bar is a room that would not stop talking. The wrong thing
        is the thing you notice, I wrote in <Ref id="comfort">comfort as data</Ref>, before I
        knew why. So do I redraw it? And would anyone trust a tool that shows them nothing?
      </p>
      {SilenceBarsFigure}
    </>
  ),

  // T-121 · where the plant is (RENAMED by Emilie 2026-09-11; drafted as "same atoms, different room"). The second thought off The Rest Is
  // Science ("The Smallest Thing You Can Feel", Sep 2026): carvone's mirror
  // (27:23-29:36), and her leap, "this proves how much the positioning of
  // things matters ... does it matter where the plant is relative to where I
  // stand?" Drafted 2026-09-11 from her own directions: open on her joke
  // (moving her mother's plant from the sofa to the chair, "she goes
  // ballistic"), then "well, turns out we can feel a change at the molecular
  // level through our nose! who knew". Sources: Leitereg et al. 1971 and
  // Friedman & Miller 1971 (carvone), Buck & Axel 1991 (chiral receptors),
  // Dehaene et al. 2010 (mirror invariance, unlearned to read), Høydal et al.
  // Nature 2019 (object-vector cells, in mice, and the note says so). Three
  // plates where the arguments land, the shape T-120 set.
  //
  // NO PODCAST HERE (her ruling, 2026-09-11: "a lot of my thoughts might be
  // derived from there but I don't want to always mention it"). The rule: credit
  // a PERSON for their words or idea (T-120's title is Michael Stevens's, so T-120
  // credits him), cite RESEARCH for a fact (1971 for carvone, 2019 for the
  // cell), and a podcast that pointed at a paper is a bibliography, not a
  // co-author. The Ref to `dark` stays as a sibling idea, not as a source.
  // UNSIGNED.
  plant: (
    <>
      <p>
        You know how, when you live with your mother, one day you think that plant would look
        better next to the chair than next to the sofa, so you move it, and the moment she walks
        in she goes ballistic, as if you had changed the whole feel of the room? Well.
      </p>
      <p>
        It turns out you can smell a change in arrangement at the scale of one molecule. Carvone
        comes in two versions built from the same atoms with the same bonds, mirror images of
        each other, and one smells of spearmint and the other of caraway. Nothing in the
        chemistry is different. The positions are, and your nose reads the positions, because
        the receptors it uses are shaped molecules too, and a mirrored key does not sit in the
        lock the same way. Who knew.
      </p>
      {MirrorFigure}
      <p>
        Before I get carried away: you need a great many molecules to smell anything, so this is
        a small difference done to a lot of things, and chemists settled it in 1971 with a panel
        of noses. But the question would not leave, and it sent me reading and listening for two
        weeks, and the reading kept handing me things that work backwards. One of them became{' '}
        <Ref id="dark">we see in silence</Ref>. Another is the eye. It is built to treat a shape
        and its mirror image as the same thing, which is why children write b for d and have to
        unlearn it to read. So a plan and its mirror look like the same room to you, and would
        not smell like one.
      </p>
      <p>
        And the plant. There is, it turns out, a cell for where the plant is. In 2019 the Moser
        lab found neurons in the entorhinal cortex of mice that fire only when the animal is at
        one particular distance and direction from an object, any object, in any room. Move the
        object and the field moves with it. So your mother was not being dramatic. She has
        hardware for where the plant is relative to her, and you moved it.
      </p>
      {VectorCellFigure}
      <p>
        Which is a problem for how we draw. A building is specified as a list, every beam, every
        duct, every clash, tracked to the millimeter, and I have written about what that list
        leaves out in <Ref id="bim">behavior information modeling</Ref>. A list has no
        arrangement in it. The same four things make two different rooms depending on where they
        stand, and the body reads the arrangement, not the inventory.{' '}
        <Ref id="adjacency">Adjacency is not access</Ref> was the same idea for doors.{' '}
        <Ref id="sensi">Sensi</Ref>'s coupling matrix is the same idea for senses: the score lives in the relations. So what would a tool look like that scored where the
        plant is, relative to you, to the window, to the door you came in through? I know one
        person who would use it.
      </p>
      {TwoRoomsFigure}
    </>
  ),
}
