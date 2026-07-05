import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'

const rankings = [
  { rank: 1, name: 'Math Academy', score: 98.6, accuracy: '97%' },
  { rank: 2, name: 'Science School', score: 97.9, accuracy: '96%' },
  { rank: 3, name: 'Future Leaders', score: 96.8, accuracy: '95%' },
  { rank: 4, name: 'National STEM', score: 95.7, accuracy: '94%' },
]

const trophyColors = ['#F59E0B', '#94A3B8', '#CD7C32']

export default function RankingTable() {
  return (
    <section style={{ background: '#F3F4F6', padding: '48px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a' }}
          >
            National Ranking
          </motion.h2>
          <a href="#" style={{ fontSize: '13px', color: '#2563EB', fontWeight: 500, textDecoration: 'none' }}>
            View All Rankings →
          </a>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}
        >
          {/* Table head */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '60px 1fr 120px 120px',
            background: '#F8FAFC',
            borderBottom: '1px solid #E2E8F0',
            padding: '10px 20px',
          }}>
            {['RANK', 'INSTITUTION NAME', 'AVERAGE SCORE', 'ACCURACY'].map(h => (
              <div key={h} style={{ fontSize: '10px', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em' }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {rankings.map((r, i) => (
            <motion.div
              key={r.rank}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ background: '#F8FAFF' }}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 120px 120px',
                padding: '12px 20px',
                borderBottom: i < rankings.length - 1 ? '1px solid #F1F5F9' : 'none',
                alignItems: 'center',
                cursor: 'default',
                transition: 'background 0.15s',
              }}
            >
              {/* Rank */}
              <div>
                {i < 3 ? (
                  <Trophy size={16} style={{ color: trophyColors[i] }} fill={trophyColors[i]} />
                ) : (
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>#{r.rank}</span>
                )}
              </div>

              {/* Name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: `hsl(${i * 45 + 210},65%,50%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: 700,
                }}>
                  {r.name[0]}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>{r.name}</span>
              </div>

              {/* Score */}
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{r.score}</div>

              {/* Accuracy with progress bar */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ flex: 1, height: '4px', background: '#e2e8f0', borderRadius: '2px', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: r.accuracy }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.1 + 0.3 }}
                      style={{ height: '100%', background: '#2563EB', borderRadius: '2px' }}
                    />
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', flexShrink: 0 }}>{r.accuracy}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
