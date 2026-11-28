import { Line, LineChart, ResponsiveContainer } from 'recharts'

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
            </LineChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </section>
  )
}
