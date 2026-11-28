import { describe, expect, it } from 'vitest'
import { loadSelectedCity, saveSelectedCity } from '../services/selectedCityStorage.js'

describe('Selected City storage', () => {
  it('restores only a selected city display identity and coordinates', () => {
    const storage = new Map()
    const browserStorage = {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    }

    saveSelectedCity(
      {
        id: 1,
        name: 'Nagykáta',
        latitude: 47.415,
        longitude: 19.744,
        country: 'Magyarország',
        weather: 'never stored',
      },
      browserStorage,
    )

    expect(loadSelectedCity(browserStorage)).toEqual({
      id: 1,
      name: 'Nagykáta',
      latitude: 47.415,
      longitude: 19.744,
      country: 'Magyarország',
    })
  })
})
