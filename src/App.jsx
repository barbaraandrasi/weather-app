import { useEffect, useRef, useState } from 'react'
import { ApplicantFooter } from './components/ApplicantFooter.jsx'
import { CitySearchDialog } from './components/CitySearchDialog.jsx'
import { CurrentConditions } from './components/CurrentConditions.jsx'
import { ForecastList } from './components/ForecastList.jsx'
import { TemperatureChart } from './components/TemperatureChart.jsx'
import { useWeather } from './hooks/useWeather.js'
import { loadSelectedCity, saveSelectedCity } from './services/selectedCityStorage.js'

export default function App() {
  const [city, setCity] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const selectorRef = useRef(null)
  const weather = useWeather(city)

  useEffect(() => {
    setCity(loadSelectedCity())
  }, [])
  const closeDialog = () => {
    setDialogOpen(false)
    requestAnimationFrame(() => selectorRef.current?.focus())
  }
  const chooseCity = (selectedCity) => {
    saveSelectedCity(selectedCity)
    setCity(loadSelectedCity())
  }

  return (
    <main className="weather-app">
      <div className="weather-grid">
        <div className="overview">
          <CurrentConditions
            weather={weather.data}
            city={city}
            onOpen={() => setDialogOpen(true)}
            buttonRef={selectorRef}
          />
          {weather.status === 'loading' && (
            <p className="request-message" role="status">
              Előrejelzés betöltése…
            </p>
          )}
          {weather.status === 'error' && (
            <p className="request-message" role="alert">
              {weather.error}{' '}
              <button type="button" onClick={weather.retry}>
                Újrapróbálás
              </button>
            </p>
          )}
        </div>
        <ForecastList days={weather.data?.days} />
        <TemperatureChart days={weather.data?.days} />
      </div>
      <ApplicantFooter />
      <CitySearchDialog open={dialogOpen} onClose={closeDialog} onSelect={chooseCity} city={city} />
    </main>
  )
}
