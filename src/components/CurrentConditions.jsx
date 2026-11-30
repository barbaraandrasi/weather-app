export function CurrentConditions({ weather, city, onOpen, buttonRef }) {
  const current = weather?.current
  return (
    <section
      className={`current-conditions${current ? '' : ' no-city'}`}
      aria-label={weather ? `Jelenlegi időjárás: ${weather.cityName}` : 'Jelenlegi időjárás'}
    >
      <button
        className="city-selector"
        type="button"
        onClick={onOpen}
        ref={buttonRef}
        aria-haspopup="dialog"
      >
        {city?.name ?? 'Válassz egy várost'}
      </button>
      <p className="current-temperature">{current ? `${current.temperature} °C` : '- °C'}</p>
      {current && <p className="current-description">{current.description}</p>}
    </section>
  )
}
