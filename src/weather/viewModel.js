import { roundedTemperature, hungarianWeekday } from './formatters.js'
import { weatherIconGroup } from './icons.js'

const currentDescriptions = {
  sun: 'Tiszta idő',
  'partly-cloudy': 'Részben felhős',
  cloudy: 'Felhős',
  rain: 'Esős',
  snow: 'Havas',
  thunderstorm: 'Zivataros',
}

export function createWeatherViewModel(city, response) {
  return {
    cityName: city.name,
    timezone: response.timezone,
    current: (() => {
      const icon = weatherIconGroup(response.current.weather_code)
      return {
        temperature: roundedTemperature(response.current.temperature_2m),
        icon,
        description: currentDescriptions[icon],
      }
    })(),
    days: response.daily.time.map((date, index) => ({
      date,
      weekday: hungarianWeekday(date),
      icon: weatherIconGroup(response.daily.weather_code[index]),
      precipitation: response.daily.precipitation_probability_max[index],
      min: roundedTemperature(response.daily.temperature_2m_min[index]),
      max: roundedTemperature(response.daily.temperature_2m_max[index]),
    })),
  }
}
