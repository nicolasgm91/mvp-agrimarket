import { z } from 'zod'
import { readStored, removeStored, writeStored } from '../services/storage.service'

const schema = z.object({ value: z.number() })

describe('storage.service', () => {
  it('stores and reads back a value through its contract', () => {
    writeStored('test.key', { value: 42 })
    expect(readStored('test.key', schema)).toEqual({ value: 42 })
    localStorage.removeItem('test.key')
  })

  it('returns null for missing keys', () => {
    expect(readStored('missing.key', schema)).toBeNull()
  })

  it('returns null instead of throwing for corrupted JSON', () => {
    localStorage.setItem('test.key', '{broken')
    expect(readStored('test.key', schema)).toBeNull()
  })

  it('returns null when the stored data fails the contract', () => {
    localStorage.setItem('test.key', JSON.stringify({ value: 'no-es-numero' }))
    expect(readStored('test.key', schema)).toBeNull()
  })

  it('removes keys', () => {
    writeStored('test.key', { value: 1 })
    removeStored('test.key')
    expect(localStorage.getItem('test.key')).toBeNull()
  })
})
