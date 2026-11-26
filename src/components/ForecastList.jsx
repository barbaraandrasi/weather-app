import { WeatherIcon } from './WeatherIcon.jsx'

export function ForecastList({ days }) {
  if (!days?.length) return null
  return <section className="forecast" aria-labelledby="forecast-title"><h2 id="forecast-title">7 napos előrejelzés</h2><ul>{days.map((day) => <li key={day.date}><strong>{day.weekday}</strong><WeatherIcon group={day.icon} /><span className="precipitation">☂ {day.precipitation}%</span><span>{day.min} °C <b>/</b> {day.max} °C</span></li>)}</ul></section>
}
