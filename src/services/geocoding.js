const baseUrl = 'https://geocoding-api.open-meteo.com/v1/search'

export async function searchCities(query, signal) {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []

  const url = new URL(baseUrl)
  url.search = new URLSearchParams({
    name: trimmed,
    count: '10',
    language: 'hu',
    format: 'json',
  })
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('A városkeresés nem sikerült.')
  const data = await response.json()
  return data.results ?? []
}
