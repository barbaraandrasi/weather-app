import { CitySelector } from './CitySelector.jsx'

export function CurrentConditions({ weather, city, onOpen, buttonRef }) {
  const current = weather?.current
  return (
    <section
      className={`current-conditions${current ? '' : ' no-city'}`}
      aria-label={weather ? `Jelenlegi időjárás: ${weather.cityName}` : 'Jelenlegi időjárás'}
    >
      <CitySelector city={city} onOpen={onOpen} buttonRef={buttonRef} />
      <p className="current-temperature">{current ? `${current.temperature} °C` : '- °C'}</p>
      {current && <p className="current-description">{current.description}</p>}
    </section>
  )
}
