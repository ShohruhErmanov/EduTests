import { motion } from 'framer-motion'
import { Zap, Play, FileText, CheckCircle, Award, TrendingUp } from 'lucide-react'

const recentActivity = [
  {
    title: 'Completed Calculus III',
    detail: 'Score 92% • 2 hours ago',
    color: '#2563EB',
    icon: CheckCircle,
  },
  {
    title: 'Earned "Top Performer"',
    detail: 'Calculus Midterm • Yesterday',
    color: '#F59E0B',
    icon: Award,
  },
  {
    title: 'Rank up to #12',
    detail: 'Global Leaderboard • 3 days ago',
    color: '#10B981',
    icon: TrendingUp,
  },
]

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,.05)',
        padding: '24px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={16} color="#2563EB" />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Quick Actions</h3>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        <ActionButton icon={<Play size={15} fill="#2563EB" />} label="Resume Practice" />
        <ActionButton icon={<FileText size={15} color="#2563EB" />} label="Get Transcript" />
      </div>

      {/* Recent Activity */}
      <div>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#374151', marginBottom: '14px' }}>Recent Activity</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {recentActivity.map((act, i) => (
            <div key={act.title} style={{ display: 'flex', gap: '12px', paddingBottom: i < recentActivity.length - 1 ? '14px' : 0, position: 'relative' }}>
              {i < recentActivity.length - 1 && (
                <div style={{
                  position: 'absolute', left: '9px', top: '22px', bottom: 0,
                  width: '2px', background: '#F3F4F6',
                }} />
              )}
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: act.color, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: '1px', zIndex: 1,
              }}>
                <act.icon size={10} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>{act.title}</div>
                <div style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '2px' }}>{act.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function ActionButton({ icon, label }) {
  return (
    <motion.button
      whileHover={{ x: 4, backgroundColor: '#F0F7FF' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        width: '100%', padding: '13px 16px',
        background: '#F8FAFC',
        border: '1.5px solid #E5E7EB',
        borderRadius: '12px',
        cursor: 'pointer',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '30px', height: '30px', borderRadius: '8px',
          background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {icon}
        </div>
        <span style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>{label}</span>
      </div>
      <span style={{ color: '#2563EB', fontSize: '18px', fontWeight: 300 }}>›</span>
    </motion.button>
  )
}
