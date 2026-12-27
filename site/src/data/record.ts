// THE RECORD, AS THE SITE SHOWS IT (Emilie, 2026-12-27). It replaces the public
// CV page, which had to be re-tuned for every job. The full CV lives in
// data/cv.ts and prints to a private file.
//
// ONE YEAR PER LINE: the year on the paper, or 'now'.
//
// THE WORDS ARE THE CV'S, cut and joined, never reworded (her rule: "changing
// too much wordings i already like"). They say what she did, not what one job
// ad asks for, so they change when her life does and not per application.
//
// Dynamic Solution leads and opens first: client-facing, discovery and proofs
// of concept are what the roles she is going towards ask about.
export type RecordLine = {
  title: string
  org: string
  year: string
  /** What the line opens to. Without it the line is plain, with no + mark. */
  more?: { say: string; work: readonly { id: string; name: string }[] }
}

export const RECORD: readonly RecordLine[] = [
  {
    title: 'Design Technologist',
    org: 'Dynamic Solution, Kuwait',
    year: 'now',
    more: {
      // \u2060 keeps "user-tested" from splitting at its hyphen.
      say: 'Client-facing bridge between design and engineering: discovery, strategy studies, R&D presentations to stakeholders. Scope and ship proofs of concept, user-\u2060tested on site. Introduce AI-augmented workflows, cutting turnaround from 3 days to 1.',
      work: [
        { id: 'tideline', name: 'Tideline' },
        { id: 'codependent', name: 'Codependent' },
      ],
    },
  },
  {
    title: 'Master in Advanced Computational Design',
    org: 'IAAC, Barcelona',
    // The studies ended in Dec 2026 (data/cv.ts); the degree itself is dated 2027.
    year: '2027',
    more: {
      say: 'MaCAD Awards 2026 winner: Sensi, an agentic LLM copilot. Led a team of four; built the agent, evals, UI and deploy. Also live, built in teams: a GenAI pipeline, and the platform a three-team studio ran on.',
      work: [
        { id: 'sensi', name: 'Sensi' },
        { id: 'lungs', name: 'The Lungs' },
        { id: 'legoarch', name: 'lEgoarCh' },
        { id: 'neurospace', name: 'NeuroSpace' },
      ],
    },
  },
  {
    title: 'Design Architect',
    org: 'SOMA, Beirut',
    year: '2024',
    more: {
      say: 'Led facade geometry and massing on four towers in Rhino and Grasshopper. Delivered those studies in the Revit BIM model at LOD 300: drawings, interiors, masterplan, construction documents.',
      work: [{ id: 'soma', name: 'Verve City Walk' }],
    },
  },
  {
    title: 'Licensed architect',
    org: 'Order of Engineers and Architects, Beirut',
    year: '2024',
  },
  {
    title: 'Bachelor of Architecture',
    org: 'LAU, Byblos',
    year: '2023',
    more: {
      say: 'An adaptive reuse of Oscar Niemeyer’s unfinished Rachid Karami Fair in Tripoli: Tamayouz Top 100, from 422 entries. Dean’s Distinction List. Honor scholarship all consecutive terms.',
      work: [{ id: 'homage', name: 'The Homage' }],
    },
  },
]
