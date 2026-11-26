import { WeatherIcon } from './WeatherIcon.jsx'

export function CurrentConditions({ weather }) {
  if (!weather) return <section className="current-conditions no-city"><WeatherIcon group="sun" label="Napos idő" /><p>Válassz egy várost</p></section>
  return <section className="current-conditions" aria-label={`Jelenlegi időjárás: ${weather.cityName}`}><WeatherIcon group={weather.current.icon} /><div><p className="eyebrow">Most</p><p className="current-temperature">{weather.current.temperature} °C</p></div></section>
}
