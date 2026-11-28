import { describe, expect, it } from 'vitest'
import { createWeatherViewModel } from '../weather/viewModel.js'

describe('createWeatherViewModel', () => {
  it('turns an Open-Meteo response into city-local, Hungarian forecast data', () => {
    const weather = createWeatherViewModel(
      { name: 'Nagykáta', latitude: 47.415, longitude: 19.744 },
      {
        timezone: 'Europe/Budapest',
        current: { temperature_2m: 17.6, weather_code: 2 },
        daily: {
          time: ['2026-11-23', '2026-11-24'],
          weather_code: [61, 0],
          precipitation_probability_max: [56, 0],
          temperature_2m_min: [9.2, 8.4],
          temperature_2m_max: [23.1, 18.7],
        },
      },
    )

    expect(weather).toEqual({
      cityName: 'Nagykáta',
      timezone: 'Europe/Budapest',
      current: { temperature: 18, icon: 'partly-cloudy', description: 'Részben felhős' },
      days: [
        { date: '2026-11-23', weekday: 'Hétfő', icon: 'rain', precipitation: 56, min: 9, max: 23 },
        { date: '2026-11-24', weekday: 'Kedd', icon: 'sun', precipitation: 0, min: 8, max: 19 },
      ],
    })
  })

  it.each([
    [0, 'Tiszta idő'],
    [2, 'Részben felhős'],
    [3, 'Felhős'],
    [61, 'Esős'],
    [71, 'Havas'],
    [95, 'Zivataros'],
  ])(
    'assigns the concise Hungarian description for weather code %i',
    (weatherCode, description) => {
      const weather = createWeatherViewModel(
        { name: 'Példa', latitude: 0, longitude: 0 },
        {
          timezone: 'Europe/Budapest',
          current: { temperature_2m: 10, weather_code: weatherCode },
          daily: {
            time: [],
            weather_code: [],
            precipitation_probability_max: [],
            temperature_2m_min: [],
            temperature_2m_max: [],
          },
        },
      )

      expect(weather.current.description).toBe(description)
    },
  )
})
