const cloudPath = 'M12 43h40a9 9 0 0 0 0-18 14 14 0 0 0-27.2-3.8A11 11 0 0 0 12 43Z'

const paths = {
  sun: (
    <path d="M32 18a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm-2-12h4v7h-4zm0 45h4v7h-4zM6 30h7v4H6zm45 0h7v4h-7zM13.6 10.8l5 5-2.8 2.8-5-5zm34 34 5 5-2.8 2.8-5-5zm5-34 2.8 2.8-5 5-2.8-2.8zm-34 34-5 5-2.8-2.8 5-5z" />
  ),
  'partly-cloudy': (
    <>
      <circle cx="18" cy="17" r="8" />
      <path d="M17 3h3v5h-3zm0 27h3v5h-3zM3 16h5v3H3zm27 0h5v3h-5zM7 6.5l2.1-2.1 3.5 3.5-2.1 2.1zm19.6 19.6 2.1-2.1 3.5 3.5-2.1 2.1zm2.1-21.7-3.5 3.5-2.1-2.1 3.5-3.5z" />
      <path d={cloudPath} />
    </>
  ),
  cloudy: <path d={cloudPath} />,
  rain: (
    <>
      <path d={cloudPath} />
      <path d="m17 48 3 3-5 7-3-3zm14 0 3 3-5 7-3-3zm14 0 3 3-5 7-3-3z" />
    </>
  ),
  snow: (
    <>
      <path d={cloudPath} />
      <path d="m19 48 2 2 2-2 2 2-2 2 2 2-2 2-2-2-2 2-2-2 2-2-2-2zm18 0 2 2 2-2 2 2-2 2 2 2-2 2-2-2-2 2-2-2 2-2-2-2z" />
    </>
  ),
  thunderstorm: (
    <>
      <path d={cloudPath} />
      <path d="m34 43-10 14h8l-3 7 12-16h-8z" />
    </>
  ),
}

export function WeatherIcon({ group = 'sun', label }) {
  return (
    <svg
      className="weather-icon"
      viewBox="0 0 64 64"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="currentColor"
    >
      {paths[group] ?? paths.cloudy}
    </svg>
  )
}
