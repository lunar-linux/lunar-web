import { describe, expect, it } from 'vitest'
import { roadmapStatus } from '../app/utils/roadmapStatus'

describe('roadmapStatus', () => {
  it('fills the moon as the work moves along', () => {
    const phases = ['planned', 'prototype', 'in-progress', 'ready'].map(status => roadmapStatus(status).phase)
    expect(phases).toEqual([0, 0.125, 0.25, 0.5])
  })

  it('rejects a status it does not know', () => {
    expect(() => roadmapStatus('done')).toThrow('Unknown roadmap status "done"')
    expect(() => roadmapStatus('toString')).toThrow()
  })
})
