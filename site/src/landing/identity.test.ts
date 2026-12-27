// The text she is introduced by. It is quoted by four surfaces, so what must
// stay true of it is held here.
import { describe, expect, it } from 'vitest'
import { ABOUT, ASK, BIO, CURIOSITY, ON_MY_MIND, VOICE } from './identity'

describe('the text', () => {
  it('opens the way the sentence on the landing does, so the two never drift', () => {
    expect(ABOUT.what.startsWith(VOICE.replace(/\.$/, ''))).toBe(true)
  })

  it('keeps the floor: no em dashes anywhere in it', () => {
    expect([...BIO, ON_MY_MIND, ASK, CURIOSITY, VOICE].join(' ')).not.toContain('—')
  })
})
