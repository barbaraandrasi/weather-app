const storageKey = 'hungarian-weather-selected-city'
const cityKeys = ['id', 'name', 'latitude', 'longitude', 'country']

export function loadSelectedCity(storage = window.localStorage) {
  try {
    const saved = storage.getItem(storageKey)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function saveSelectedCity(city, storage = window.localStorage) {
  const selectedCity = Object.fromEntries(
    cityKeys.filter((key) => city[key] !== undefined).map((key) => [key, city[key]]),
  )
  storage.setItem(storageKey, JSON.stringify(selectedCity))
}
