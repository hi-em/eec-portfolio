// The short record must never contradict the CV it stands in for.
import { describe, expect, it } from 'vitest'
import { PROJECT_IDS } from '../lib/routes'
import { AWARDS, EDUCATION, EXPERIENCE } from './cv'
import { RECORD } from './record'

const CV = JSON.stringify([...EDUCATION, ...EXPERIENCE, ...AWARDS])
// How a short name is written out in full on the CV.
const LONG: Record<string, string> = { LAU: 'Lebanese American University' }
// A degree dated after the studies end: what the CV's end date reads as here.
const DEGREE: Record<string, string> = { IAAC: '2027' }

describe('the short record', () => {
  it('agrees with the CV on places and years', () => {
    for (const r of RECORD) {
      const short = r.org.split(',')[0]!
      const org = LONG[short] ?? short
      expect(CV, r.org).toContain(org)
      const entry = [...EDUCATION, ...EXPERIENCE].find((e) => e.org.startsWith(org))
      if (!entry) continue
      const ended = entry.dates!.split(' - ')[1]!.replace('Present', 'now')
      expect(DEGREE[short] ?? ended, r.org).toContain(r.year)
    }
    expect(CV).toContain('issued Mar 2024') // the licence, a bullet and not an entry
  })

  it('claims no number the CV does not', () => {
    for (const r of RECORD) {
      for (const n of r.more?.say.match(/\d+/g) ?? []) expect(CV, `${r.org}: ${n}`).toContain(n)
    }
  })

  it('opens only onto real projects', () => {
    for (const w of RECORD.flatMap((r) => r.more?.work ?? [])) expect(PROJECT_IDS).toContain(w.id)
  })
})
