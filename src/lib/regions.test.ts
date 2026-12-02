import { describe, expect, it } from 'vitest'
import { guessRegion, regionName } from './regions'

describe('guessRegion', () => {
  it('använder tidszonen först', () => {
    expect(guessRegion('Europe/Oslo', ['en-US'])).toBe('NO')
    expect(guessRegion('Europe/Stockholm', ['en-GB'])).toBe('SE')
  })

  it('använder språket när tidszonen är okänd', () => {
    expect(guessRegion('Asia/Tokyo', ['da-DK'])).toBe('DK')
  })

  it('faller tillbaka på Sverige', () => {
    expect(guessRegion(undefined, [])).toBe('SE')
    expect(guessRegion('Asia/Tokyo', ['ja-JP'])).toBe('SE')
  })
})

describe('regionName', () => {
  it('ger svenska namn', () => {
    expect(regionName('GB')).toBe('Storbritannien')
  })
})
