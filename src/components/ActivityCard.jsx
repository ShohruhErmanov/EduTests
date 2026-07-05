import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const activities = [
  { id: 1, score: 94, color: '#22C55E', bg: '#DCFCE7', subject: 'Linear Algebra II',      time: '3 hours ago' },
  { id: 2, score: 82, color: '#3B82F6', bg: '#DBEAFE', subject: 'Trigonometry Basics',    time: 'Yesterday' },
  { id: 3, score: 68, color: '#EF4444', bg: '#FEE2E2', subject: 'Calculus Review',         time: '3 days ago' },
  { id: 4, score: 91, color: '#3B82F6', bg: '#DBEAFE', subject: 'Probability Theory',     time: 'Last Week' },
]

export default function ActivityCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Header */}
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: '0 0 20px', fontFamily: 'Inter, sans-serif' }}>
        Recent Activity
      </h3>

      {/* Activity Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {activities.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.07, duration: 0.35 }}
            whileHover={{ background: '#F8FAFC' }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '10px 8px',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {/* Score circle */}
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: a.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: a.color, fontFamily: 'Inter, sans-serif' }}>
                {a.score}%
              </span>
            </div>

            {/* Text */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {a.subject}
              </div>
              <div style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '2px', fontFamily: 'Inter, sans-serif' }}>
                {a.time}
              </div>
            </div>

            <ChevronRight size={16} color="#D1D5DB" />
          </motion.div>
        ))}
      </div>

      {/* Footer link */}
      <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #F3F4F6', textAlign: 'center' }}>
        <a href="#" style={{ fontSize: '13px', fontWeight: 600, color: '#2563EB', textDecoration: 'none', fontFamily: 'Inter, sans-serif' }}>
          View All Reports
        </a>
      </div>
    </motion.div>
  )
}
