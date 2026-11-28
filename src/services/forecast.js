const baseUrl = 'https://api.open-meteo.com/v1/forecast'

export async function fetchForecast(city, signal) {
  const url = new URL(baseUrl)
  url.search = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: 'temperature_2m,weather_code',
    daily: 'weather_code,precipitation_probability_max,temperature_2m_min,temperature_2m_max',
    timezone: 'auto',
    forecast_days: '7',
  })
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Az előrejelzés nem tölthető be.')
  return response.json()
}
