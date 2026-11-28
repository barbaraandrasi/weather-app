export function weatherIconGroup(code) {
  if (code === 0) return 'sun'
  if ([1, 2].includes(code)) return 'partly-cloudy'
  if ([3, 45, 48].includes(code)) return 'cloudy'
  if ((code >= 51 && code <= 57) || (code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return 'rain'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if ([95, 96, 99].includes(code)) return 'thunderstorm'
  return 'cloudy'
}
