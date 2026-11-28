const weekdays = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat']

export function hungarianWeekday(isoDate) {
  return weekdays[new Date(`${isoDate}T12:00:00`).getDay()]
}

export function roundedTemperature(value) {
  return Math.round(value)
}

export function upcomingHungarianWeekdays(startDate = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startDate)
    date.setDate(date.getDate() + index)
    return weekdays[date.getDay()]
  })
}
