import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CurrentConditions } from '../components/CurrentConditions.jsx'
import { ForecastList } from '../components/ForecastList.jsx'
import { TemperatureChart } from '../components/TemperatureChart.jsx'
import { WeatherIcon } from '../components/WeatherIcon.jsx'

describe('dashboard empty state', () => {
  it('keeps a city selector and degree placeholder visible without weather data', () => {
    const markup = renderToStaticMarkup(<CurrentConditions city={null} onOpen={() => {}} />)

    expect(markup).toContain('Válassz egy várost')
    expect(markup).toContain('- °C')
    expect(markup).not.toContain('Most')
  })

  it('shows seven placeholder forecast rows and an empty chart shell', () => {
    const forecastMarkup = renderToStaticMarkup(<ForecastList />)
    const chartMarkup = renderToStaticMarkup(<TemperatureChart />)

    expect((forecastMarkup.match(/<li/g) ?? [])).toHaveLength(7)
    expect((forecastMarkup.match(/class="precipitation">-/g) ?? [])).toHaveLength(7)
    expect(forecastMarkup).toContain('- °C / - °C')
    expect(chartMarkup).toContain('temperature-chart')
    expect(chartMarkup).not.toContain('recharts')
  })

  it('renders the shared filled SVG icon family without exposing decorative forecast icons', () => {
    const iconMarkup = renderToStaticMarkup(<WeatherIcon group="rain" />)

    expect(iconMarkup).toContain('fill="currentColor"')
    expect(iconMarkup).toContain('aria-hidden="true"')
  })
})
