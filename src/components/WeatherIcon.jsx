const paths = {
  sun: <><circle cx="32" cy="32" r="11" /><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12.2 12.2l5.6 5.6M46.2 46.2l5.6 5.6M51.8 12.2l-5.6 5.6M17.8 46.2l-5.6 5.6" /></>,
  'partly-cloudy': <><path d="M23 13v6M11 25h6M15 17l4 4M31 17l-4 4" /><path d="M22 42h24a10 10 0 0 0 0-20 14 14 0 0 0-27 4 8 8 0 0 0 3 16Z" /></>,
  cloudy: <path d="M15 45h33a10 10 0 0 0 0-20 15 15 0 0 0-29-3A12 12 0 0 0 15 45Z" />,
  rain: <><path d="M15 36h33a10 10 0 0 0 0-20 15 15 0 0 0-29-3A12 12 0 0 0 15 36Z" /><path d="m23 43-2 7m12-7-2 7m12-7-2 7" /></>,
  snow: <><path d="M15 36h33a10 10 0 0 0 0-20 15 15 0 0 0-29-3A12 12 0 0 0 15 36Z" /><path d="m22 43 0 9m-4-2 8-5m-8 0 8 5m9-7v9m-4-2 8-5m-8 0 8 5" /></>,
  thunderstorm: <><path d="M15 36h33a10 10 0 0 0 0-20 15 15 0 0 0-29-3A12 12 0 0 0 15 36Z" /><path d="m34 40-7 12h8l-4 8 10-14h-8l4-6" /></>
}

export function WeatherIcon({ group = 'sun', label }) {
  return <svg className="weather-icon" viewBox="0 0 64 64" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{paths[group] ?? paths.cloudy}</svg>
}
