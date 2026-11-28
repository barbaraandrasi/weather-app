import { WeatherIcon } from './WeatherIcon.jsx'
import { upcomingHungarianWeekdays } from '../weather/formatters.js'

export function ForecastList({ days }) {
  const forecastDays = days?.length
    ? days
    : upcomingHungarianWeekdays().map((weekday, index) => ({
        date: `empty-${index}`,
        weekday,
      }))
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <h2 className="forecast-title" id="forecast-title">
        7 napos előrejelzés
      </h2>
      <ul>
        {forecastDays.map((day) => {
          const hasData = Boolean(day.icon)
          return (
            <li key={day.date}>
              <strong>{day.weekday}</strong>
              {hasData ? (
                <WeatherIcon group={day.icon} />
              ) : (
                <span className="weather-icon-slot" aria-hidden="true" />
              )}
              <span className="forecast-measurements">
                {hasData ? (
                  <span className="precipitation">{day.precipitation}%</span>
                ) : (
                  <span className="precipitation">-</span>
                )}
                <span>
                  {hasData ? (
                    <>
                      {day.min} °C <b>/</b> {day.max} °C
                    </>
                  ) : (
                    '- °C / - °C'
                  )}
                </span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
