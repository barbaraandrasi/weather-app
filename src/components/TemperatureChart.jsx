import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function TemperatureChart({ days }) {
  if (!days?.length) return null
  return <section className="temperature-chart" aria-label="Napi maximumhőmérsékletek grafikonja"><ResponsiveContainer width="100%" height={260}><LineChart data={days} margin={{ top: 22, right: 22, left: -18, bottom: 10 }}><XAxis dataKey="weekday" tick={{ fill: 'white', fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis hide domain={['dataMin - 2', 'dataMax + 2']} /><Tooltip contentStyle={{ background: '#5599cf', border: '1px solid white', borderRadius: 8 }} formatter={(value) => [`${value} °C`, 'Maximum']} /><Line type="monotone" dataKey="max" stroke="white" strokeWidth={3} dot={{ fill: 'white', r: 4 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer></section>
}
