import { Line, LineChart, ResponsiveContainer, Tooltip } from 'recharts'

function TemperatureTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const day = payload[0].payload
  return (
    <div className="temperature-tooltip">
      <strong>{day.weekday}</strong>
      <span>Legmagasabb hőmérséklet: {day.max} °C</span>
    </div>
  )
}

export function TemperatureChart({ days }) {
  return (
    <section className="temperature-chart" aria-label="Napi maximumhőmérsékletek grafikonja">
      <div className="temperature-chart-inner">
        {days?.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={days} margin={{ top: 12, right: 0, left: 0, bottom: 6 }}>
              <Line
                type="monotone"
                dataKey="max"
                stroke="white"
                strokeWidth={1}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
              <Tooltip
                content={<TemperatureTooltip />}
                cursor={false}
                isAnimationActive={false}
                offset={8}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </section>
  )
}
