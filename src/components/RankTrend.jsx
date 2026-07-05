import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

const trendData = [
  { date: 'May 01', rank: 22 },
  { date: 'May 08', rank: 20 },
  { date: 'May 15', rank: 18 },
  { date: 'May 22', rank: 17 },
  { date: 'Jun 01', rank: 15 },
  { date: 'Jun 08', rank: 14 },
  { date: 'Today',  rank: 12 },
]

/* Invert rank for chart (lower rank = better = higher Y) */
const chartData = trendData.map(d => ({ ...d, display: 25 - d.rank }))

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const rank = 25 - payload[0].value
    return (
      <div style={{
        background: 'white', border: '1px solid #E5E7EB',
        borderRadius: '10px', padding: '8px 12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.10)', fontSize: '12px',
      }}>
        <p style={{ color: '#6B7280', marginBottom: '2px' }}>{label}</p>
        <p style={{ color: '#2563EB', fontWeight: 700, fontSize: '14px' }}>#{rank}</p>
      </div>
    )
  }
  return null
}

export default function RankTrend() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Rank Trend</h3>
        <span style={{
          fontSize: '12px', fontWeight: 700, color: '#16A34A',
          background: '#F0FDF4', padding: '3px 10px', borderRadius: '20px',
          display: 'flex', alignItems: 'center', gap: '3px',
        }}>
          ↑ +3 positions
        </span>
      </div>

      {/* Chart */}
      <div style={{ height: '140px', marginBottom: '16px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="rankGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#2563EB" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              axisLine={false} tickLine={false}
              ticks={['May 01', 'Today']}
            />
            <YAxis hide domain={[0, 25]} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone" dataKey="display"
              stroke="#2563EB" strokeWidth={2.5}
              fill="url(#rankGrad)"
              dot={{ r: 3, fill: 'white', stroke: '#2563EB', strokeWidth: 2 }}
              activeDot={{ r: 5, fill: '#2563EB', stroke: 'white', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats below chart */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '12px', paddingTop: '16px', borderTop: '1px solid #F3F4F6',
      }}>
        {[
          { label: 'Best Rank',        value: '#10' },
          { label: 'Global Percentile', value: 'Top 4%' },
        ].map(({ label, value }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500, marginBottom: '3px' }}>{label}</div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>{value}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
