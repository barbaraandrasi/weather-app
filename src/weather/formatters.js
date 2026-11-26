const weekdays = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat']

export function hungarianWeekday(isoDate) {
  return weekdays[new Date(`${isoDate}T12:00:00`).getDay()]
}

export function roundedTemperature(value) {
  return Math.round(value)
}
