import { useCallback, useEffect, useState } from 'react'
import { fetchForecast } from '../services/forecast.js'
import { createWeatherViewModel } from '../weather/viewModel.js'

export function useWeather(selectedCity) {
  const [state, setState] = useState({
    status: 'idle',
    data: null,
    error: null,
  })
  const [request, setRequest] = useState(0)

  useEffect(() => {
    if (!selectedCity) {
      setState({ status: 'idle', data: null, error: null })
      return undefined
    }
    const controller = new AbortController()
    setState((current) => ({
      status: 'loading',
      data: current.data,
      error: null,
    }))
    fetchForecast(selectedCity, controller.signal)
      .then((response) =>
        setState({
          status: 'success',
          data: createWeatherViewModel(selectedCity, response),
          error: null,
        }),
      )
      .catch((error) => {
        if (error.name !== 'AbortError')
          setState((current) => ({
            status: 'error',
            data: current.data,
            error: error.message,
          }))
      })
    return () => controller.abort()
  }, [selectedCity, request])

  return {
    ...state,
    retry: useCallback(() => setRequest((value) => value + 1), []),
  }
}
