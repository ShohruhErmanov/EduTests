import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, TrendingUp, Star, FileText, Hash, Award } from 'lucide-react'

const academicInfo = [
  { label: 'Institution', value: 'Global High School', icon: BookOpen },
  { label: 'Current Class', value: 'Grade 12 (Section M)', icon: GraduationCap },
  { label: 'Learning Track', value: 'Advanced Mathematics', icon: TrendingUp },
]

const performanceStats = [
  { icon: Star, label: 'Avg Score', value: '87%', color: '#F59E0B', bg: '#FFFBEB' },
  { icon: FileText, label: 'Tests Done', value: '42', color: '#2563EB', bg: '#EFF6FF' },
  { icon: Hash, label: 'Overall Rank', value: '#12', color: '#8B5CF6', bg: '#F5F3FF' },
  { icon: Award, label: 'Badges', value: '8', color: '#10B981', bg: '#F0FDF4' },
]




export default function AcademicDetails() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,.05)',
        padding: '24px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <GraduationCap size={16} color="#2563EB" />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Academic Details</h3>
      </div>

      {/* Academic info row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px',
      }} className="acad-info-grid">
        {academicInfo.map((item) => (
          <div key={item.label} style={{
            background: '#F8FAFC',
            borderRadius: '12px',
            padding: '14px 16px',
            border: '1px solid #F3F4F6',
          }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
              {item.label}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Performance Overview label */}
      <div style={{ fontSize: '14px', fontWeight: 700, color: '#374151', marginBottom: '14px' }}>
        Performance Overview
      </div>

      {/* Stats mini cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px',
      }} className="perf-stats-grid">
        {performanceStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.25 + i * 0.07 }}
            style={{
              background: s.bg,
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
              border: `1px solid ${s.bg}`,
            }}
          >
            <s.icon size={20} color={s.color} style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '22px', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '3px', fontWeight: 500 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .acad-info-grid { grid-template-columns: 1fr !important; }
          .perf-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .perf-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
