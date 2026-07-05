import { motion } from 'framer-motion'

const achievements = [
  {
    emoji: '🏆',
    title: 'Top Performer',
    subtitle: 'Top 1% in Algebra',
    bg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
    border: '#FDE68A',
    titleColor: '#92400E',
    subtitleColor: '#A16207',
    iconBg: '#FEF3C7',
  },
  {
    emoji: '⚡',
    title: 'Accuracy Master',
    subtitle: '95%+ Average Score',
    bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    border: '#BFDBFE',
    titleColor: '#1E40AF',
    subtitleColor: '#2563EB',
    iconBg: '#DBEAFE',
  },
]

const subjectRanks = [
  { subject: 'Algebra',      rank: '#5',  color: '#2563EB' },
  { subject: 'Geometry',     rank: '#3',  color: '#2563EB' },
  { subject: 'Calculus',     rank: '#18', color: '#EA580C' },
]

export default function AchievementCard() {
  return (
    <div>
      {/* Section title */}
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', marginBottom: '16px' }}>
        Skills &amp; Achievements
      </h3>

      {/* Achievement cards row */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
            whileHover={{ y: -3, boxShadow: '0 10px 28px rgba(0,0,0,0.10)' }}
            style={{
              flex: '1 1 160px',
              background: a.bg,
              border: `1px solid ${a.border}`,
              borderRadius: '14px',
              padding: '16px 18px',
              cursor: 'default',
            }}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: a.iconBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', marginBottom: '10px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}>
              {a.emoji}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: a.titleColor, marginBottom: '2px' }}>
              {a.title}
            </div>
            <div style={{ fontSize: '12px', color: a.subtitleColor }}>
              {a.subtitle}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Subject rankings */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {subjectRanks.map(({ subject, rank, color }, i) => (
          <motion.div
            key={subject}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.6 + i * 0.08 }}
            style={{
              background: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              padding: '12px 18px',
              minWidth: '90px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500, marginBottom: '4px' }}>
              {subject}
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color }}>
              {rank}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
