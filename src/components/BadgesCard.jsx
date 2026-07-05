import { motion } from 'framer-motion'
import { Award, ArrowRight } from 'lucide-react'

const badges = [
  {
    emoji: '⭐',
    color: '#F59E0B',
    bg: '#FFFBEB',
    border: '#FDE68A',
    title: 'Top 5%',
    subtitle: 'Mathematics Excellence',
  },
  {
    emoji: '✔',
    color: '#10B981',
    bg: '#F0FDF4',
    border: '#BBF7D0',
    title: 'Perfect Accuracy',
    subtitle: '100% Accuracy',
  },
  {
    emoji: '🔥',
    color: '#EF4444',
    bg: '#FFF1F2',
    border: '#FECDD3',
    title: '7 Day Streak',
    subtitle: 'Daily Practice',
  },
  {
    emoji: '🔒',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    title: 'Specialization',
    subtitle: '$10 Under GK',
  },
]

export default function BadgesCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,.05)',
        padding: '24px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Award size={16} color="#F59E0B" />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Badges</h3>
        </div>
        <motion.a
          href="#"
          whileHover={{ x: 2 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            fontSize: '13px', fontWeight: 600, color: '#2563EB', textDecoration: 'none',
          }}
        >
          View All <ArrowRight size={13} />
        </motion.a>
      </div>

      {/* 2×2 Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {badges.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.1 + i * 0.08 }}
            whileHover={{ scale: 1.04, y: -2 }}
            style={{
              background: b.bg,
              border: `1.5px solid ${b.border}`,
              borderRadius: '12px',
              padding: '14px 12px',
              textAlign: 'center',
              cursor: 'default',
            }}
          >
            <div style={{ fontSize: '24px', marginBottom: '6px' }}>{b.emoji}</div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: b.color }}>{b.title}</div>
            <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>{b.subtitle}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
