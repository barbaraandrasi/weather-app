const paths = {
  sun: <path d="M32 15a17 17 0 1 0 0 34 17 17 0 0 0 0-34Zm0-11h4v8h-4zm0 48h4v8h-4zM4 30h8v4H4zm48 0h8v4h-8zM11.4 8.6l5.7 5.7-2.8 2.8-5.7-5.7zm35.5 35.5 5.7 5.7-2.8 2.8-5.7-5.7zm5.7-35.5 2.8 2.8-5.7 5.7-2.8-2.8zM17.1 44.1l-5.7 5.7-2.8-2.8 5.7-5.7z" />,
  'partly-cloudy': <><circle cx="24" cy="23" r="12" /><path d="M17 48h34a10 10 0 0 0 0-20 15 15 0 0 0-28.8-3.7A12 12 0 0 0 17 48Z" /></>,
  cloudy: <path d="M11 47h41a12 12 0 0 0 0-24 17 17 0 0 0-32.8-4A14 14 0 0 0 11 47Z" />,
  rain: <><path d="M11 39h41a12 12 0 0 0 0-24 17 17 0 0 0-32.8-4A14 14 0 0 0 11 39Z" /><path d="M18 45h5l-4 11h-5zm14 0h5l-4 11h-5zm14 0h5l-4 11h-5z" /></>,
  snow: <><path d="M11 39h41a12 12 0 0 0 0-24 17 17 0 0 0-32.8-4A14 14 0 0 0 11 39Z" /><path d="m20 45 2 3 2-3 2 3-2 3 2 3-2 3-2-3-2 3-2-3 2-3-2-3zm17 0 2 3 2-3 2 3-2 3 2 3-2 3-2-3-2 3-2-3 2-3-2-3z" /></>,
  thunderstorm: <><path d="M11 39h41a12 12 0 0 0 0-24 17 17 0 0 0-32.8-4A14 14 0 0 0 11 39Z" /><path d="M34 40 24 54h8l-3 8 12-16h-8z" /></>
}

export function WeatherIcon({ group = 'sun', label }) {
  return <svg className="weather-icon" viewBox="0 0 64 64" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} fill="currentColor">{paths[group] ?? paths.cloudy}</svg>
}
