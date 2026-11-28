export function CitySelector({ city, onOpen, buttonRef }) {
  return (
    <button
      className="city-selector"
      type="button"
      onClick={onOpen}
      ref={buttonRef}
      aria-haspopup="dialog"
    >
      {city?.name ?? 'Válassz egy várost'}
    </button>
  )
}
