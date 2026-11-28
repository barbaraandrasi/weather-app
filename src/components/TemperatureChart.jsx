import { Line, LineChart, ResponsiveContainer } from 'recharts'

export function TemperatureChart({ days }) {
  return <section className="temperature-chart" aria-label="Napi maximumhőmérsékletek grafikonja">{days?.length ? <ResponsiveContainer width="100%" height={260}><LineChart data={days} margin={{ top: 22, right: 0, left: 0, bottom: 10 }}><Line type="monotone" dataKey="max" stroke="white" strokeWidth={1} dot={false} activeDot={false} isAnimationActive={false} /></LineChart></ResponsiveContainer> : null}</section>
}
