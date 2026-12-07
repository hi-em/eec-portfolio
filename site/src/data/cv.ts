// Web CV. Source: old material/Emilie El Chidiac - Résumé.pdf (Feb 2025)
// + MaCAD year additions per PORTFOLIO-REBRAND-BRIEF.md. G5 (2026-07-12):
// the downloadable PDF renders FROM THIS FILE at build time
// (src/print/PrintCV.tsx + scripts/render-pdfs.mjs), so editing here
// regenerates it on the next build and it can never go stale. The build's
// ATS parse test extracts the PDF's text layer and fails if the dates,
// email, or section order stop reading plainly.
// G3 (2026-07-10, REDESIGN-SPEC §9): real ATS-readable dates ("Aug 2024 -
// Present", plain hyphens, no em dashes anywhere), skills regrouped to the
// four spec groups ("Rhino Compute" spelled with a space once, on purpose),
// certificates carry the full issuer name.
//
// THE CV PASS (2026-07-27, Emilie's rulings live in-session). What changed:
//
// 1. PROJECTS ARE NAMED IN PLACE. There is no SELECTED WORK section and there
//    will not be one: every project sits under the degree or the role that
//    produced it (the `projects` field), so nothing can repeat itself and each
//    one arrives with its context already attached. Her call, and it also let
//    the six newer projects (Homage, Encounter, Falcon, and the explorations)
//    onto the CV at no structural cost.
// 2. EDUCATION LEADS (tested against Experience-first on 2026-12-04 and KEPT,
//    see THE CLARITY PASS below). Her call. Eye-tracking research puts the highest-
//    attention slot right after the name, and her most recent role is the one
//    whose project work cannot be disclosed; MaCAD + the 2026 award belong
//    there instead.
// 3. THE AWARDS BLOCK SURVIVES but holds every recognition ONCE. Projects are
//    named bare above; the recognitions live here, each naming its project.
//    FLAG-07: externally verifiable ones carry the context that makes them
//    checkable (Tamayouz's 422 teams), course-internal ones name IAAC plainly.
//    Weight comes from detail, not from a subhead that would demote the MaCAD
//    win (which is course-internal AND her headline claim).
// 4. THE DEGREE STRING IS NOW VERBATIM off the diploma. Never "official
//    master's degree" (it is a título propio; 90 ECTS, and that is honestly
//    claimable, but the word "official" is not).
// 5. SKILLS keep their four tier labels and change their contents: the AI group
//    re-weights onto what still discriminates in 2026 (agents, and evaluation
//    and benchmarking), because AI-assisted development is now table stakes.
//    Two new groups: DOMAIN (the vocabulary a hiring manager actually uses for
//    this subject) and WRITING & RESEARCH (which answers "can she communicate"
//    and "is there a research cycle", both previously blank).
// 6. FOCUS became a headline + a summary and now renders on the SCREEN too,
//    not just the PDF.
//
// draftCopy: FOCUS, every `projects` string, the DOMAIN and WRITING & RESEARCH
// groups, and the re-weighted award lines are all DRAFTED, unsigned.
//
// Honesty ceilings that bind this file (verified 2026-07-27 against the
// project masters and the local calibration): Tamayouz is Top 100, never
// "winner" · Marsception is Top 50, duo-credited to Charles Abi Chahine ·
// Sensi is "project lead, team of four", no percentages · lEgoarCh is
// "digitally verified buildable", never physically assembled · The Lungs stays
// proposal tense ("designed to filter") · FALCON SQUARE CARRIES NO
// RECOGNITION (Emilie's ruling 2026-07-27; the dossier's S2 ruling 2 had
// conflated it with The Encounter's Cemetery Challenge certificate) · the neuro
// verbs are score / estimate / model, never "measure" · Dynamic Solution is the
// current job, so the role appears and its project work does not. (REVERSED
// ON THE SITE by Emilie, 2026-09-27: Tideline and Codependent now live on
// /work; REVERSED ON THE CV too by ruling 99, 2026-09-30: bullet 1 names both.)
//
// THE CLARITY PASS (2026-12-04, her rulings, one decision at a time, each shown
// to her as before and after). Her brief: fewer words, one direction, a page a
// stranger understands. What changed, and which earlier ruling each one
// reverses:
//
// 1. EDUCATION STILL LEADS, and now for a different reason. Experience-first
//    was proposed, approved on a drawing, built, and printed beside the
//    Education-first page with the same content; off the two real proofs she
//    kept Education first. Her reason (the old one, an undisclosable current
//    job, expired on 2026-09-30): the first lines under the name are the ones
//    a reader can CLICK into live prototypes (Sensi, lEgoarCh, NeuroSpace).
//    Do not re-propose the swap without something new to show her.
// 2. THE SUMMARY IS REWRITTEN in her own words from the same day ("whether it
//    is a space or an interface, I still work with tech and minds"). ⚠ This
//    retires her two signed sentences ("AI-assisted, of course. The judgment
//    about what they get wrong is mine.") and the 2026-08-26 ruling that put
//    LLM agents and evals in the lead; both words still print in the Sensi
//    line and the AI skills row. The nowrap phrase went with them.
// 3. ONE ENTRY LEFT, and its award with it: Architectural Designer, Jan - Aug
//    2022, and the 2022 competition line. Her rule for this pass: nothing else
//    is removed, because the page has to stand alone for a reader who sees
//    nothing but the page. The map keeps the award (reflect.test.ts says why).
// 4. THREE WORD SWAPS, all measured on the printed sheet: the AI row, the
//    Domain row, and "KPI dashboard" on The Lungs. The WORDS of the Dynamic
//    Solution block are untouched at her call: they already read fine to her.
// 5. THE FIRST BULLET IS THE ONE MOST READ (her point), so three blocks were
//    re-ordered without changing a string: the Dynamic Solution lines follow
//    the summary's verbs (find, prototype, built), the research line leads the
//    self-employed entry, and the Domain row sits second in SKILLS. The MaCAD
//    block already led with Sensi and stayed as it was.
// 6. THE PRINTED PAGE BREATHES: the four lines the cut freed were spent on
//    rhythm, not on new words (print.css, "ONE RHYTHM"). The page is full
//    again, so any new line has to be paid for.

// One record entry. `projects` is the in-place project line added at the CV
// pass: optional, because Dynamic Solution (the current job) cannot name its
// work and two of the older roles have none worth a line.
export type CvEntry = {
  // Optional. Every EXPERIENCE entry carries dates; since 2026-10-04 both
  // EDUCATION entries do as well (see the date note below).
  dates?: string
  title: string
  org: string
  // Optional: education uses it for the honours line, experience skips it and
  // goes straight to bullets.
  notes?: string
  // ONE PROJECT PER LINE (her review, 2026-07-27): an array, not a run-on
  // string. She asked for bullet grammar so each project is scannable on its
  // own line, elaborated as far as one line allows.
  projects?: string[]
}

// DATE FORMAT (her audit, 2026-07-27, AMENDED BY HER 2026-08-26): EXPERIENCE
// carries month + year on every entry. EDUCATION carried none at all, and now
// carries them on the MaCAD entry ONLY: at the recruiter pass she ruled the
// degree must show "Sep 2025 - Dec 2026" so a reader can see she is FINISHING,
// which is the one fact a dateless education block cannot say. The bachelor
// stays dateless knowingly (raised with her): the end date of a degree in
// progress is load-bearing, the end date of one completed years ago is not. The
// earlier hybrid (months on the recent roles, bare years on the older two)
// was defensible on parsing grounds and still read as an inconsistency to a
// human, which is the reader who was going to notice.
// THE LEGO PASS (2026-10-04, her call): the bachelor now carries "Sep 2018 -
// Jun 2023" too. Workday's parsing tips ask for dates on every entry and a
// dateless degree left the field blank; it also lets a "3-6 years" screen count.
// Months stay abbreviated: spelled out, both degree lines wrapped.
// THE RECRUITER PASS (2026-08-26) re-measured this ceiling off the shipped
// PDF rather than trusting the number: the text column's right edge is 547pt,
// the longest surviving bullet ends at 544pt, and a character costs ~4pt. Every
// bullet touched this pass was fitted against those numbers and re-measured in
// the rebuilt PDF, not estimated.
// EVERY BULLET IS ONE PRINTED LINE (her call, 2026-07-27). A bullet that wraps
// for the sake of two words reads as sloppy, so each string below is written
// to a measured ceiling of roughly 118 characters at 8.6pt across the A4
// measure. If you edit one, re-measure: the build's overflow probe only
// catches the page total, never a single ugly widow.
export const EDUCATION: CvEntry[] = [
  {
    // "Lifelong Learning" removed at her call (2026-07-27). It IS printed on
    // the diploma above the title, and one council reviewer argued dropping it
    // is an omission a European screener will discover anyway. Her decision,
    // taken with that risk stated. The operating rule is unchanged elsewhere:
    // never write "official master's degree" on a legal or immigration form.
    // OPEN: whether the thesis year is written "II" (her suggestion) and
    // whether the programme's current name replaces the diploma's wording.
    // The "II" is the official programme name for the thesis year, confirmed
    // by her. NOTE this is the RENAMED programme title, not the string printed
    // on the diploma ("Master's Degree in Advanced Computation for Architecture
    // & Design"); IAAC renamed the course and the old URL redirects. Both are
    // true, this is the current one.
    dates: 'Sep 2025 - Dec 2026',
    // THE RECRUITER PASS (2026-08-26, her ruling): the searchable acronym joins
    // the full name. The awards block already writes "MaCAD" twice, and until
    // now nothing on the page let a screener match the two strings to each
    // other. The "II" survives: it is the official programme name.
    title: 'Master in Advanced Computational Design for Architecture (MaCAD) II',
    org: 'IAAC, Barcelona',
    // Mirrors the bachelor's honours line (her call): what the school judged.
    // Scholarship name confirmed by her.
    notes: 'MaCAD Awards 2026 winner. IAAC Women in Tech scholarship.',
    projects: [
      // "agentic" earns its place here rather than in a skills row: Sensi IS
      // an agentic copilot, so the fastest-growing term in this cluster is
      // evidence-backed rather than fashionable.
      // THE RECRUITER PASS (2026-08-26): "LLM" joins it, literally, because AI
      // screeners grep literal tokens and the word appeared ZERO times on this
      // page. It costs four characters and the bullet still prints one line.
      // "evals" could NOT also fit here without cutting either the six-senses
      // claim or "calibrated to a person", so it lands on the methods line
      // directly below, in the skills row, and in the lead. Flagged to her.
      // THE "WHAT I BUILT" PASS (2026-09-28, her rulings, one card each): UK
      // and EU CV guidance (Imperial careers, Prospects, Bespoke/Arup) wants
      // the team size, then her own part, verb-led with no "I". Every line
      // below is built from her interview answers and checked against the
      // git history (Sensi: every commit hers; The Lungs: timeline, stress
      // scores, KPI map, tour and annotations are her commits, the backend and
      // sign-in were Lakzhmy's; lEgoarCh: the brick solver and interface hers,
      // the LoRA and image-to-3D Charles's). "calibrated to a person" and
      // "hyperbuilding" leave the CV; the site sheets keep both.
      'Sensi, an agentic LLM copilot scoring a plan by six senses. Led a team of four; built the agent, evals, UI and deploy.',
      // The one project allowed TWO printed lines: the Methods line below was
      // cut to pay for it (its words already print in the skills rows; only
      // "agent orchestration" left the page, "machine learning" moved up).
      // THE RECRUITER PASS II (2026-09-30, her words): still the one two-line
      // project, and the timeline says what it was FOR, "for management and
      // clash detection between teams" (the spine: one timeline per team, so
      // the overlaps show before they collide). The public page left the line.
      // THE FINAL PASS (2026-10-03, her yes): "Collaborating" (six of nine postings ask for collaboration).
      // THE CLARITY PASS (2026-12-04, her yes): "KPI dashboard", the word its own /work page uses and the one a
      // reader outside architecture knows. Still two printed lines (measured).
      'The Lungs, the platform a three-team studio ran on for ten weeks. Collaborating in a data team of three, built its UX, timelines for management and cross-team clash detection, KPI dashboard, stress-test game and tour, on PostgreSQL.',
      // THE SWEEP (2026-08-19, her ruling): the input is a TEXT prompt, not
      // images (the renders are the pipeline's intermediate), and "catalog"
      // takes the US spelling the spine already uses. 2026-09-28: her part
      // only; Charles is credited on the site sheet (her call).
      // "GenAI pipeline" is the posting word (2026-09-30); the LoRA stays Charles's, the solver and interface hers.
      // "live" (the keyword pass, 2026-10-02, her call): the app is deployed; the /work page carries the address.
      'lEgoarCh, a live GenAI pipeline from text prompt to brick sets verified buildable. Built the brick solver and interface.',
      // NEUROSPACE JOINS (her call, the book swap v2, 2026-09-30): the one
      // MaCAD line that shows geometry written in code. Verbs stay score, never
      // measure. Solo is her part whole.
      // Claude Code named as on the page (ruling 106); Three.js still prints in the Ships-with row.
      // 2026-12-06 (her yes): "a room" became "a space", her rule for NeuroSpace on every surface.
      'NeuroSpace, a live lab scoring how a space works on you. Solo, with Claude Code: force-density form-finding.',
    ],
  },
  {
    title: 'Bachelor of Architecture (NAAB & NASAD accredited)',
    dates: 'Sep 2018 - Jun 2023',
    org: 'Lebanese American University, Byblos',
    notes: "Dean's Distinction List. Honor scholarship all consecutive terms.",
    projects: [
      "The Homage, bachelor thesis: an adaptive reuse of Oscar Niemeyer's unfinished Rachid Karami Fair in Tripoli.",
      // LICENSURE (her call, 2026-07-27): a real, externally verifiable
      // credential that European practices ask about directly, and it was
      // missing entirely. It sits under the bachelor's because that is the
      // degree that qualified her for it.
      // Issuing body and date confirmed by her, 2026-07-27.
      'Licensed architect, Order of Engineers and Architects of Beirut, issued Mar 2024.',
    ],
  },
]

export const EXPERIENCE: CvEntry[] = [
  {
    dates: 'Aug 2024 - Present',
    // Her actual employment title (her review, 2026-07-27), not "Project
    // Architect": this is the anchor title, already true on a payslip, and it
    // is the single most valuable line on the page.
    title: 'Design Technologist',
    org: 'Dynamic Solution Co., Kuwait',
    // B5, HER RULING 2026-08-26: this role carries NO number. "Studio of ten"
    // came out at her instruction ("I dont want to put numbers, and remove
    // studio of ten"), which knowingly reverses the recruiter pass's own
    // one-honest-number-per-role brief for this entry alone. The team framing
    // survives as "Interdisciplinary teams".
    // Written from her own account of the job (2026-07-27). No client is
    // named: brand SECTORS, team size and method are disclosable under
    // ordinary NDA practice, project names are not. This block also now
    // carries Rhino, Grasshopper, Kangaroo, computational, parametric and
    // generative design, which is what let the CRAFT skills row retire: the
    // craft is evidenced by a job rather than asserted by a list.
    projects: [
      // VERBS LEAD ON DUTY BULLETS, present tense for the current job. Named
      // projects elsewhere keep the NAME first: the name is the scannable
      // thing and a verb in front of it would bury it.
      // THE WEBSITE SESSION (2026-09-16, her picks from a measured board): all
      // four bullets rewritten from her own account of the job (interviewed
      // in-session) toward the four titles she ruled the CV serves (AI Product
      // Engineer, Customer Success Engineer in AEC-tech, Design Engineer,
      // Foster's Design Systems Analyst), in the verbs 31 fetched Design
      // Technologist postings use: own/drive, workflows, prototype, user test,
      // bridge, feasibility. Each was measured at ONE printed line on the real
      // sheet before she picked it. "parametric design" is spelled WHOLE on
      // purpose: the build's keyword check reads literal strings.
      // ⚠ THE ORDER OF THIS BLOCK (the clarity pass, 2026-12-04, her yes to a
      // before-and-after table). The first bullet under a role is the one most
      // read, so the six lines now follow the summary's own three verbs: FIND
      // the problem (the clients line), PROTOTYPE an answer (software, then the
      // AI workflows), then WHAT GOT BUILT (the two installations and the
      // parametric craft). No string changed, only its place. This REVERSES
      // the "AND LEAD" half of ruling 99 below: the installations are still
      // named and still linked, on lines 4 and 5 instead of 1 and 2. That cost
      // was put to her before she said yes.
      // 2026-10-02: "strategy" is claimed at her confirmation; "presentations"
      // and "stakeholders" replace "decks presented to clients and leadership".
      // THE FINAL PASS (2026-10-03, her yes): "problem-solving" (LEGO, PLP, Laing O'Rourke, Anthropic) and "clients"
      // (Arcadis) join; "feasibility" and "tool evaluations" paid for them.
      'Client-facing bridge between design and engineering: discovery, strategy studies, R&D presentations to stakeholders.',
      // Unity is on the line at her confirmation (she builds the headset
      // prototypes in it); React and Three.js are the web half.
      // UNREAL joins (ruling 99): she built the client VR walkthroughs of both
      // installations in it. Paid for by "and test them with" -> "tested with".
      // 2026-10-02: "Develop software" leads (the page said neither word);
      // "AI-assisted" left this line. (It printed in the lead until
      // 2026-12-04; it now prints nowhere, and "AI-augmented" below carries it.)
      'Scope and ship proofs of concept (event apps, brand games, VR) in React, Three.js, Unity, Unreal; user-tested on site.',
      // "AI-augmented design workflows" is a Tier 1 bank phrase (2026-09-30).
      // ⚠ 2026-10-02 (her pick): "design" left that phrase to seat "visual
      // communication", and "own" became "take ownership of", the noun both
      // postings use.
      // THE FOSTER PASS (2026-10-03, her yes): "visualisation" (UK spelling, the DSA's) replaces imagery; "decks" paid for it.
      'Introduce AI-augmented visualisation and video workflows, cutting turnaround from 3 days to 1; own the quality bar.',
      // THE TWO BUILT INSTALLATIONS ARE NAMED, AND LEAD (ruling 99, built
      // 2026-09-30, her call to give each its own linked line with production
      // numbers from her facts). This REVERSES her 16 Sep pick, which carried
      // neither the count nor the names. Names lead like the SOMA entry's, so
      // splitProjectLink makes each one the door to its /work page.
      // (They no longer lead the BLOCK since 2026-12-04, see the note above;
      // each name still leads its own LINE, which is what the link needs.)
      // "simplified in VR reviews to cut cost" is her account of the Unreal walkthrough (2026-09-30).
      // THE FOSTER PASS (2026-10-03, her yes): "geometry-driven" is the DSA's word for the attractor definition; "reviews" paid for it.
      'Tideline, 60 mirrored fins hiding a Lincoln: geometry-driven, 62 nested parts, value-engineered in VR to cut cost.',
      // DfMA is the must-have the book review found under-proved: numbered parts, no fasteners, CNC files.
      // THE KEYWORD PASS (2026-10-02, her rulings, one question per line, each
      // measured at one printed line before she picked it): the lines of this
      // block were re-read against two live postings and now say, where true,
      // the postings' own words. "manufacturing" is spelled out beside the
      // acronym; "no glue or screws" and "cut files" paid for it.
      'Codependent, a DfMA kit for manufacturing: 39 CNC-cut panels, 48 slot joints, part IDs; narrowed 30 options to 1.',
      // ⚠ Her 16 Sep pick for this line carried neither the count of built
      // installations nor the brand names; the two lines above now do both.
      // "simulation" joins form-finding (Kangaroo is a physics solver); "for the build" paid for it.
      // THE FOSTER PASS (2026-10-03, her yes): "modelling" (the DSA sits in Specialist Modelling) and "digital fabrication"
      // join; "parametric design" stays whole (a must-hit). "option studies" and "files" paid for them.
      'Lead parametric design and modelling in Grasshopper and Kangaroo: form-finding simulation, digital fabrication.',
    ],
  },
  {
    dates: 'Aug 2023 - Jul 2024',
    title: 'Design Architect',
    org: 'SOMA, Beirut (hybrid)',
    // Project names lead (her review): they are the scannable part.
    // B5 (her ruling 2026-08-26): the bullet named four towers without ever
    // saying "four", so the number was already earned and simply unsaid. It
    // goes AFTER the names, never before: splitProjectLink keys the /work/soma
    // door to the bullet's leading string, and a number in front would kill
    // the link annotation and fail cv.test.ts.
    projects: [
      // THE FOSTER PASS (2026-10-03, her yes): "geometry" joins the facade; "studies" paid for it.
      'Verve City Walk, District O, Enara, Saria: led facade geometry and massing on four towers in Rhino and Grasshopper.',
      // LOD 300 confirmed by her as true of the SOMA delivery too, 2026-07-27,
      // so the keyword is back on the project that earned it.
      // "construction documents" is the Tier 2 record word (2026-09-30).
      // "drawings" replaces "plans" (the keyword pass, 2026-10-02).
      // THE FOSTER PASS (2026-10-03, her yes): "Delivered" (the DSA's 3D project delivery, LEGO's deliver).
      'Delivered those studies in the Revit BIM model at LOD 300: drawings, interiors, masterplan, construction documents.',
    ],
  },
  // BIM Modeler, BIM International, Beirut (Jun-Aug 2023) was CUT at her call
  // (2026-07-27), following a 4-of-5 council vote: a two-month stint makes a
  // reader stop and wonder why, and costs more attention than it returns. Its
  // LOD 300 keyword survives in the SOMA entry's "Revit BIM set".
  {
    dates: 'Jan 2022 - Present',
    // THE LEGO PASS (2026-10-04, her call): the title LinkedIn has carried since
    // 25 Aug, so CV, LinkedIn and application forms say the same thing.
    title: 'Computational Designer',
    org: 'Self-employed',
    projects: [
      // THE RESEARCH LINE LEADS (the clarity pass, 2026-12-04, her yes): it is
      // the thread the summary opens on, technology and minds, and the first
      // bullet is the one most read. The design system follows it.
      // Workshops dropped: she ATTENDS them, and attending a workshop is not a
      // self-employed activity. Only the research claim survives.
      // HER OWN WORDING (2026-09-16, the website session): she noticed the CV
      // never said neuroarchitecture plainly, asked for the essays as the proof
      // of research, and wrote this line herself from two drafted mixes.
      // "tech" is her word. Measured at one printed line before it went in.
      // ⚠ 2026-10-02: her own line, reworded with her yes: "trends" and
      // "diagrams" join, "written up in" became a colon. "tech" stays hers.
      // THE FINAL PASS (2026-10-03, her yes): "AI ethics" replaces "computational design" (still in the degree title);
      // the proof is her essays on scoring people (T-106 comfort, T-118 when the tool scores people).
      'Ongoing research in neuroarchitecture, AI ethics, emerging tech, explained for non-experts: essays, diagrams, tools.',
      // RINGS OF MARS LEFT THIS BLOCK (the website session, 2026-09-16): the
      // one-page sheet had 6.8px of slack, the new Geometry and BIM skills
      // row costs one line, and the checklist named this line as the one to
      // trade. The award line below still names the project, its /work page
      // is untouched, and its CV link left CV_PROJECT_LINKS with it.
      // THE WORDS PASS (2026-08-19, her ruling): "design system" claimed. The
      // Pen Table is real and countable (tokens + type shared by the site, the
      // printed book and the share cards), and the term is near-universal in
      // big-tech design-technologist listings. No card count in the string, so
      // the line can never go stale.
      // 2026-10-02 (her ruling): "documented standards" and "maintained" join;
      // the spec and the token file are the documents.
      "Pen Table, this portfolio's design system: documented standards, reusable assets, one token set for site, book, cards.",
    ],
  },
  // ARCHITECTURAL DESIGNER, Jemma Chidiac Architects, Beirut (Jan - Aug 2022)
  // was CUT at her call (the clarity pass, 2026-12-04): the oldest entry left,
  // an eight-month student-era role, and the only thing she agreed to remove at
  // that pass. Its two lines (The Encounter, Falcon Square) left with it, and
  // so did the 2022 competition line in AWARDS and both CV_PROJECT_LINKS keys.
  // Both projects keep their /work pages; the map keeps the award.
  // RESEARCH ASSISTANT, LAU XR Lab (Sep 2021 - Jan 2023) was CUT at her call
  // (the book swap v2, 2026-09-30): the oldest entry, its AR/VR now proven by
  // the current job, and its two lines paid for the named installations above.
]

// ---- THE PROJECT NAME IS A DOOR (board B1, her ruling 2026-07-28) ----------
//
// The web CV's one interactive move, and it needed no new data: because every
// project is NAMED IN PLACE under the degree or role that produced it, the
// link was already written into the bullets above. It just was not clickable.
//
// Only the LEADING name of a bullet is live. The rest of the sentence stays
// flat text, so the record still reads as a document rather than a link farm,
// and a reader's eye lands on the same word it would have landed on anyway.
//
// WHY THIS IS A MAP AND NOT A FIELD ON `projects`: the bullets are also the
// PRINTED CV (src/print/PrintCV.tsx renders these exact strings, and the
// build's ATS parse test reads the resulting text layer). Threading a link
// type through them would push a web-only concern into the one artifact that
// must stay plain text. A lookup keeps the strings untouched and the print
// page entirely unaware this exists.
//
// The AWARDS block is deliberately NOT linked. Its lines name projects too,
// but they name them mid-sentence and every target except The Huddle is
// already reachable from a bullet above; linking them would put seven links
// into six short lines and turn the recognitions into navigation.
//
// The keys are matched as PREFIXES and validated at build time: cv.test.ts
// asserts every key leads exactly one bullet and every value is a real work
// entry, so a reworded bullet fails the build instead of silently going dead.
export const CV_PROJECT_LINKS: Record<string, string> = {
  Sensi: 'sensi',
  'The Lungs': 'lungs',
  lEgoarCh: 'legoarch',
  NeuroSpace: 'neurospace',
  Tideline: 'tideline',
  Codependent: 'codependent',
  'The Homage': 'homage',
  // The showcase is filed under the practice that made them, not under one of
  // the four tower names the bullet lists.
  'Verve City Walk': 'soma',
  // 'Rings of Mars: Ring 4000' -> 'mars' retired with its bullet (2026-09-16).
  // 'The Encounter' -> 'encounter' and 'Falcon Square' -> 'falcon' retired with
  // their entry (2026-12-04).
}

// Longest key first, so "The Homage" can never be shadowed by a shorter key
// that happens to prefix it. Computed once.
const LINK_KEYS = Object.keys(CV_PROJECT_LINKS).sort((a, b) => b.length - a.length)

/**
 * Split a bullet into its linkable leading project name and the rest, or null
 * when the bullet does not open with one (the duty bullets, the methods line,
 * the licensure line). The character after the name must be punctuation or a
 * space, so a name is never matched inside a longer word.
 */
export function splitProjectLink(
  bullet: string,
): { name: string; id: string; rest: string } | null {
  for (const key of LINK_KEYS) {
    if (!bullet.startsWith(key)) continue
    const next = bullet.charAt(key.length)
    if (next !== '' && next !== ',' && next !== ':' && next !== '.' && next !== ' ') continue
    return { name: key, id: CV_PROJECT_LINKS[key]!, rest: bullet.slice(key.length) }
  }
  return null
}

// ONE block, every recognition exactly once, each naming its project (the
// projects above stay bare so nothing is said twice). FLAG-07: the externally
// verifiable ones carry the context that makes them checkable; the
// course-internal ones name IAAC so a reader can tell the difference without
// a subhead demoting the MaCAD win. Superlative retired Session 7 (AWD-02).
// Restructured at her review (2026-07-27) after the council flagged that eight
// entries at two years' experience read as padding rather than credibility.
// The MaCAD win keeps its own line; the three remaining course-internal awards
// collapse into ONE line that names IAAC plainly, so a reader can weigh them
// without a subhead demoting anything. Biennale removed at her call.
// The exhibition is CONFIRMED by her (2026-07-27): the work is shown in the
// IAAC annual exhibition, on display for the coming year, and the Sensi award
// was presented at that ceremony. So it is a genuine second claim, not a
// restatement of the award, and it earns its place on the winner's line.
export const AWARDS = [
  {
    year: '2026',
    text: 'MaCAD Awards at IAAC, Design Copilots category winner: Sensi. Shown in the IAAC annual exhibition',
  },
  {
    year: '2026',
    // BIMSC and ACESD dropped to keep this on one printed line: course codes,
    // meaningless outside IAAC, and the projects are named.
    // The "(Artificial Intelligence in Architecture)" gloss ALSO dropped at the
    // audit. It existed to stop an American reader parsing "AIA" as the
    // American Institute of Architects. Nothing on this CV writes "AIA" any
    // more, so the gloss was explaining an abbreviation that is not there.
    text: 'Jury and studio awards at IAAC: lEgoarCh, The Lungs, The Huddle',
  },
  // The Global Summer School moved here from Education (her call): it reads as
  // a recognition, not as a degree, and it was awkward hanging under the
  // degrees. Certificate on disk, July 2025, Barcelona node.
  {
    year: '2025',
    text: 'IAAC Global Summer School, Circular Construction: Shifting Value, Barcelona',
  },
  {
    year: '2024',
    text: 'Volume Zero Marsception: Top 50, with Charles Abi Chahine (Rings of Mars: Ring 4000)',
  },
  {
    year: '2023',
    // "entries", not "teams" (Emilie, 2026-08-06). The Homage's spine has always
    // said "422 entries from 141 universities in 36 countries" and this line
    // said "teams"; the cross-surface pass caught the two disagreeing and she
    // ruled for entries. The claim ceiling is untouched: Top 100, never won.
    text: 'Tamayouz Excellence Award: Top 100 graduation projects of 2023, from 422 entries (The Homage)',
  },
  // "2022 · Ctrl Act Design, The Cemetery Challenge: shortlisted finalist (The
  // Encounter)" left with the 2022 entry that produced it (her call,
  // 2026-12-04): an award line naming a project the page no longer names would
  // point at nothing.
]

// The four §9 tier groups, plus two added at the CV pass. Every item is carried
// over from the approved Session 4 list, the shipped project tech rows, or the
// calibration keyword bank; nothing is claimed new here.
// draftCopy: the DOMAIN and WRITING & RESEARCH groups await Emilie's sign-off.
// CRAFT RETIRED (her call, 2026-07-27). The row asserted a craft the CV can
// now evidence: Rhino, Grasshopper, Kangaroo, computational design, parametric
// design and generative design all live inside the Dynamic Solution and SOMA
// entries, where they are attached to a job rather than to a claim. Verified
// against the rendered PDF text, not the source (comments give false
// positives): only "design automation" lost its home, so it moved into AI
// WORKFLOWS below.
export const SKILLS = [
  // ROW ORDER (the clarity pass, 2026-12-04, her yes): AI workflows, Domain,
  // Ships with, Architectural geometry and BIM. Domain moved up from fourth
  // because it now holds the words the page is read for first (discovery,
  // solution design, dashboards); the geometry tools moved down knowingly,
  // since two jobs above already name Rhino and Grasshopper. The rows were
  // moved whole: every older comment inside them still describes its own row,
  // though a few say "the row above" or "below" about the OLD order.
  {
    // Re-weighted 2026-07-27: AI-assisted development is table stakes now, so
    // this group leads with what still discriminates. "Prompt engineering"
    // never appears (retired term).
    // THE WORDS PASS (2026-08-19, her rulings): "LoRA fine-tuning" replaces the
    // bare LoRA (the searchable spelling, verified against the actual training
    // notebook), "experiment tracking (Weights & Biases)" and "rapid
    // prototyping" join (both true, both screened), and "AI-augmented design
    // workflows" gives up its slot as the row's vaguest phrase.
    group: 'AI workflows',
    // Trimmed to TWO printed lines (her fix, 2026-08-20): the row had wrapped
    // to three with only "design automation" stranded on the last. Only the
    // connective glosses went ("of model output", "experiment tracking");
    // every searchable term survived. Measured at 2 lines on the web CV.
    // THE WEBSITE SESSION (2026-09-16, her pick P1b): the two coding agents she
    // actually ships with are named. Seven of the twenty postings for the
    // titles she ruled the CV serves name Claude Code or Cursor by tool, and
    // the page said only "AI-assisted". Nothing removed; the row still prints
    // on two lines (measured).
    // 2026-09-28 ("what I built" pass): "machine learning" moves up from the
    // cut Methods line; "AI agents and LLM copilots" shortens to pay for it.
    // THE KEYWORD PASS (2026-10-02, her ruling): "cloud AI inference" joins
    // (Sensi's LLM calls from Cloud Run; GenAI models she ran on a cloud GPU).
    // ⚠ This REVERSES pick P1b above: Cursor leaves the page, and Claude Code
    // leaves this row because the NeuroSpace line already names it. Dropping
    // Cursor alone wrapped the row to three lines (measured).
    // THE CLARITY PASS (2026-12-04, her pick from two options): "proof of
    // concept" joins rapid prototyping and "prototype to production" takes a
    // seat, both true of Sensi (prototype, evals, deploy, live). What paid:
    // Weights & Biases and the three tool names inside the GenAI brackets
    // (FLUX, ComfyUI, ControlNet), her own choice of what could go; "LoRA
    // fine-tuning" stays as the searchable one. ⚠ Those four names now print
    // NOWHERE on the CV. Still two printed lines (measured).
    items:
      'LLM agents (LangGraph) · machine learning · evals and benchmarking · rapid prototyping and proof of concept · prototype to production · GenAI pipelines (LoRA fine-tuning) · cloud AI inference · design automation',
  },
  {
    // The vocabulary a hiring manager uses for this subject, plus the research
    // and communication words her widened targets screen on and the CV carried
    // nowhere. Neuroarchitecture itself stays in the narrative, never in a
    // skills row (it has no hiring market as a term).
    // "Rhino-Revit interoperability" joined at the words pass (2026-08-19, her
    // ruling): the exact phrase AEC listings screen on ("interoperable workflow
    // particularly between Rhino and Revit", Gensler), and Rhino.Inside in the
    // Ships-with row already evidences it.
    group: 'Domain',
    // TRIMMED TO TWO PRINTED LINES (her ruling 2026-08-26), the same repair the
    // AI-workflows row took on 2026-08-20: the row had wrapped to three, with
    // the single word "craft" stranded alone on the last one. "craft" is cut
    // (the row now reads "demo and narrative") and "daylighting" gives up its
    // slot. ⚠ daylighting was a real AEC/performance screening term and it now
    // appears NOWHERE on the CV — raised with her, cut on her instruction.
    // THE KEYWORD PASS (2026-10-02, her ruling): "built environment",
    // "product development" (Codependent, Sensi, NeuroSpace, her words) and
    // "artificial intelligence", spelled out for the first time, take the
    // seats of "benchmarking" (a duplicate of the AI row), "evaluation
    // methods" and ⚠ "Rhino-Revit interoperability" (her offer; Rhino.Inside
    // in the row above still evidences it). Still two printed lines.
    items:
      // THE FINAL PASS (2026-10-03, her ruling: the base CV leans into human-centred evidence and neuroscience):
      // "human-centred design" and "neuroscience for architecture" take the seats of "human experience" and
      // "human-AI interaction". Still two printed lines (measured, 4px spare).
      // THE CLARITY PASS (2026-12-04, her yes): "discovery", "solution design" and "dashboards and user-facing
      // visualisation" (her own phrase) take the seats of "built environment", "product development",
      // "occupant wellbeing" and "demo and narrative". "design technology" stays first: it is a build must-hit.
      'design technology · human-centred design · discovery · solution design · dashboards and user-facing visualisation · artificial intelligence · neuroscience for architecture · evidence-based design · research design',
  },
  {
    // Speckle, Rhino.Inside and Rhino Compute moved UP to the Geometry and BIM
    // row (2026-09-16); the room they left holds the production words the
    // Sensi repo actually backs, checked that day: a Dockerfile at the root,
    // seven pytest files under python/tests, SSE streaming in
    // python/api/server.py. NO CI is written because the repo has no
    // .github/workflows. JavaScript joins TypeScript (genai-legoarch is
    // JavaScript; Foster's posting screens the literal word). WebGL sits
    // beside Three.js. TAILWIND DROPPED at the 2026-07 audit: a CSS framework
    // is the least-screened term in the row. Measured at one printed line.
    // 2026-09-28 (her ruling): PostgreSQL (The Lungs: her DB-backed features)
    // and Cloud Run (Sensi's host, her deploy) replace SSE streaming and
    // WebGL; Vue stays; "Cloud Run" not "Google Cloud Run" so the row keeps
    // one printed line.
    // ⚠ THE FOSTER PASS (2026-10-03, her yes, cost shown: the page's LAST
    // free line): HTML and CSS (her site, the Pen Table tokens) and WebGL
    // (back beside Three.js) join, all desirable on the DSA. TWO printed lines.
    // C# is NOT here: she did not claim it.
    group: 'Ships with',
    items:
      // THE FINAL PASS (2026-10-03): REST APIs (Sensi's FastAPI server) and MCP (Sensi's stack) join; same two lines.
      'Python · JavaScript · TypeScript · HTML · CSS · React · Vue · FastAPI · REST APIs · MCP · PostgreSQL · Docker · Cloud Run · pytest · Three.js · WebGL',
  },
  {
    // THE WEBSITE SESSION (2026-09-16, checklist item 1, her ruling): the
    // geometry and BIM tools that were scattered across Ships with and the
    // experience bullets now sit in ONE row, which is also what puts the word
    // "geometry" on the page (it appeared zero times). Nothing here is new:
    // every token was already on the sheet. Measured at one printed line.
    // ⚠ TWO PRINTED LINES since 2026-10-02 (her ruling, cost shown to her: one
    // of the page's two free lines). Grasshopper is glossed in the screened
    // words for what it is (node-based programming, low-code), the Adobe suite
    // returns (she uses it; it had appeared nowhere since PROFESSIONAL RECORD
    // retired) and 3D printing joins (printed parts at every practice).
    // Rhino Compute sits BEFORE Rhino.Inside now: in the old order the row
    // broke between "Rhino" and "Compute", and the build's ATS check (the
    // name must read with its space) failed on the wrapped text layer.
    // THE FOSTER PASS (2026-10-03, her yes + her facts): the row is titled
    // with the DSA's essential phrase, "Architectural geometry"; Python
    // scripting (hers, in Rhino and Grasshopper) and CAD/CAM (AutoCAD, the
    // CNC cut files) join. Still two printed lines.
    group: 'Architectural geometry and BIM',
    items:
      'Rhino · Grasshopper (node-based programming, low-code, Python scripting) · Kangaroo · Rhino Compute · Rhino.Inside · Revit (LOD 300) · Speckle · CAD/CAM · Adobe Creative Suite · 3D printing',
  },
]

// PROFESSIONAL RECORD (Revit · BIM (LOD 300) · construction documents · V-Ray ·
// D5 Render · Lumion · Adobe Suite) was RETIRED at her review: "these are
// mentioned in the experience". True of Revit and BIM; NOT true of V-Ray, D5
// Render, Lumion or the Adobe Suite, which now appear nowhere. Raised with her.

// Its own section, not a skills row: it answers "can she communicate" and "is
// there a research cycle", which the CV previously left blank. Counts verified
// 2026-07-27 (14 notes in thoughts/notes.tsx, 12 blog.iaac.net links across the
// project masters).
// THE COUNTS CANNOT GO STALE. They stay literal numbers here (importing the
// registry or the project masters into the CV chunk would drag the whole
// content graph, prose and all, into this page's bundle for two integers), and
// printBook.test.tsx ASSERTS them against the real sources: the registry's
// thought entries and the project masters carrying a blog.iaac.net link.
// Publish a new essay and the build fails until this number is corrected,
// which is the same guarantee as deriving it, at none of the cost.
// 14 -> 18 (THE WORDS, 2026-07-28). THE ONLY CHANGE THIS SESSION MADE TO THE
// CV, and it was not a copy decision: the CV was explicitly out of scope
// ("I don't want to touch anything in the CV anymore"). Four new thought notes
// shipped, printBook.test.tsx asserts this integer against the registry's real
// thought count, and the build fails until it agrees. So the number moved and
// nothing else on the document did. Visible effect: the WRITING & RESEARCH
// line now reads "18 essays" instead of "14 essays", on the page and in the
// PDF. Flagged to her rather than changed quietly.
export const ESSAY_COUNT = 20
export const BLOG_COUNT = 12

// ---- THE WRITING LINE RESOLVES (board B2, her ruling 2026-07-28) -----------
//
// This section NAMED two addresses and linked neither, which is the one thing
// a printed CV is forced to do and a web page has no excuse for. The line is
// now three PARTS, each with the span that should be a destination isolated
// from the prose around it.
//
// WRITING is still assembled from those parts and is BYTE-IDENTICAL to the
// string it was before, because the print page and the build's ATS parse test
// both read it: the structure is added for the screen and costs the paper
// nothing. cv.test.ts pins the joined string so a future edit to a part cannot
// quietly change what the PDF says.
//
// `to` is an internal route, `href` an external site. FLAG: blog.iaac.net has
// no author archive that I could find, so that one lands on the blog's front
// page rather than on her twelve write-ups. If IAAC has an author URL, it
// belongs here.
export type WritingPart = {
  before: string
  link: string
  after: string
  to?: string
  href?: string
}

export const WRITING_PARTS: WritingPart[] = [
  {
    before: `${ESSAY_COUNT} essays at `,
    link: 'emiliechidiac.com/thoughts',
    after: '',
    to: '/thoughts',
  },
  {
    before: `${BLOG_COUNT} project write-ups on `,
    link: 'blog.iaac.net',
    after: '',
    href: 'https://blog.iaac.net',
  },
  {
    before: 'MaCAD Theory Podcast, co-hosted with Charles Abi Chahine: ',
    link: 'Optimizing for the Mind',
    after: ', with Dr. Cleo Valentine',
    to: '/work/podcast',
  },
]

export const WRITING = WRITING_PARTS.map((p) => p.before + p.link + p.after).join(' · ')

export const LANGUAGES = 'Arabic (native) · English (advanced) · French (advanced)'

// RETIRED FROM THE CV at her review, on a unanimous council call: four
// workshop certificates are the lowest-value lines on the page, a CERTIFICATES
// heading reads junior, and every keyword inside them (ControlNet, ComfyUI,
// Rhino.Inside) already sits in the skills rows. Still exported because the
// printed book's record page renders it.
export const CERTIFICATES = [
  'PAACADEMY · AI-Augmented Creative Workflows: Generative Techniques',
  'PAACADEMY · Taking Control 4.0: ControlNet x ComfyUI in Architecture',
  'PAACADEMY · Synthetic Vernacular using Artificial Intelligence 2.0',
  'PAACADEMY · Revit Flow 3.0 with Rhino.Inside: Dynamic Facades',
]

// draftCopy: the summary under the header, unsigned. Structure is a headline
// (the locked title string, rendered separately) plus this summary: research is
// consistent that they are different instruments and that pairing them beats
// choosing one. The "of course" is Emilie's and it is load-bearing: it concedes
// the table-stakes thing in two words so the actual claim can land.
// "computational design" and "parametric design" are NOT here on purpose; they
// live in the CRAFT row, which is what the build's keyword assertion reads.
// (History, kept because the next edit will want it. Until 2026-12-04 this
// summary carried one phrase that must never split across lines, "AI-assisted,
// of course.", exported as FOCUS_NOBREAK and wrapped in a nowrap span by both
// renderers; a non-breaking space had been tried first and FAILED, because the
// hyphen in "AI-assisted" is itself a break opportunity and Chrome took it.
// The phrase and the export left together at the clarity pass, below.)
//
// THE RECRUITER PASS (2026-08-26). The brief asked for this line to stop
// opening with Rhino/Grasshopper so the research/AI identity could lead. It was
// stress-tested at her instruction and the reorder was ARGUED DOWN: for her
// strongest honest fit (computational design in a practice) Rhino + Grasshopper
// IS the screened baseline, an ATS ranks on presence rather than position, and
// a reader of a two-line summary reads both lines. The real defect was content,
// not order: the header's only AI content was a JOKE conceding that AI is table
// stakes, so the top of the page claimed no AI capability at all. Her ruling:
// the additive tweak. Both signed sentences are untouched, byte for byte.
//
// THE CLARITY PASS (2026-12-04, her pick from three drafted options, "the
// thread"). ⚠ REPLACES the whole summary above, her two signed sentences
// included, at her instruction: she wanted "more of a clarity voice" and fewer
// words. The first sentence is built from her own answer that day ("whether
// it's a space or an interface, I still work with tech and minds"); the second
// is what she said people come to her for (making a messy idea clear, getting
// a prototype working), in the order she ranked the work: understand, decide,
// make. No tool is named here on purpose: Rhino and Grasshopper are evidenced
// by two jobs and a skills row, LLM agents and evals by the Sensi line and the
// AI row. The title string beside the name is unchanged.
// Was: "I build tools in Rhino, Grasshopper and code that score how a space
// works on the people inside it: LLM agents, and the evals that catch them.
// AI-assisted, of course. The judgment about what they get wrong is mine."
// SAME DAY, ONE WORD LATER: "design," joined the opening so it is word for word
// the line the landing and the book already carry ("I work with design,
// technology and minds."). One sentence now opens all three surfaces. Still
// two printed lines (measured).
export const FOCUS =
  'I work with design, technology and minds: how a space, a tool or an interface works on the people who use it. I find the real problem, prototype an answer, and make it clear enough to use.'

// THE STAMP IS DERIVED, NOT TYPED (2026-07-27). It used to be a hardcoded
// string, which meant it was wrong the day after anyone forgot to bump it.
//
// It cannot be the DOWNLOAD date: the PDF is rendered once at build time and
// served as a static file, so nothing executes when a visitor downloads it.
// The build date is the honest equivalent and answers the same question, how
// current is this file, because the file is regenerated on every deploy.
//
// Evaluated when the print page renders, which under `npm run build` is the
// moment headless Chrome prints the PDF. Safe from hydration drift because no
// screen route displays it: /cv dropped the stamp deliberately.
// Long form, because the BOOK renders it as "UPDATED JULY 2026" via
// toUpperCase(). The CV dropped its own stamp entirely (her call 2026-07-27:
// the date is not important enough to spend a line on), so this export now
// serves the book alone.
export const UPDATED = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
