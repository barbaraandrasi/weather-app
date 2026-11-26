export function CitySelector({ city, onOpen, buttonRef }) {
  return <button className="city-selector" type="button" onClick={onOpen} ref={buttonRef} aria-haspopup="dialog">
    <span className="city-pin" aria-hidden="true">⌖</span>{city?.name ?? 'Válassz egy várost'}
  </button>
}
