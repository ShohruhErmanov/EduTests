import { motion } from 'framer-motion'
import { Clock, ListChecks } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

/* ── Difficulty badge config ── */
const diffConfig = {
  Beginner:     { bg: '#DCFCE7', color: '#15803D', dot: '#22C55E' },
  Intermediate: { bg: '#DBEAFE', color: '#1D4ED8', dot: '#3B82F6' },
  Advanced:     { bg: '#F3F4F6', color: '#374151', dot: '#9CA3AF' },
}

/* ── Subject icon SVGs ── */
function SubjectIcon({ subject }) {
  const iconProps = { size: 32, strokeWidth: 1.5, color: '#2563EB' }

  const icons = {
    Algebra: (
      // Sigma Σ
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h13l-7.5 8L17 20H4" />
      </svg>
    ),
    Geometry: (
      // Triangle
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L21 20H3L12 3z" />
      </svg>
    ),
    Calculus: (
      // Delta / derivative symbol
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L21 20H3L12 3z" />
        <line x1="7" y1="14" x2="17" y2="14" />
      </svg>
    ),
    'Linear Algebra': (
      // Grid
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    Trigonometry: (
      // Compass / angle
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="M8 8l8 8" />
      </svg>
    ),
    Statistics: (
      // Bar chart
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="14" width="4" height="7" rx="1" />
        <rect x="10" y="9" width="4" height="12" rx="1" />
        <rect x="17" y="4" width="4" height="17" rx="1" />
      </svg>
    ),
  }
  return icons[subject] || icons['Algebra']
}

/* ── Card header background per subject ── */
const headerBg = {
  Algebra:        'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
  Geometry:       'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
  Calculus:       'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)',
  'Linear Algebra': 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)',
  Trigonometry:   'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
  Statistics:     'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)',
}

export default function TestCard({ card, index }) {
  const diff = diffConfig[card.difficulty] || diffConfig.Intermediate
  const bg   = headerBg[card.subject] || headerBg.Algebra
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(0,0,0,0.10)' }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.3s ease',
        cursor: 'default',
      }}
    >
      {/* Card Header */}
      <div
        style={{
          height: '120px',
          background: bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px',
          position: 'relative',
        }}
      >
        {/* Icon circle */}
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}
        >
          <SubjectIcon subject={card.subject} />
        </div>

        {/* Difficulty badge */}
        <div
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            background: diff.bg,
            color: diff.color,
            fontSize: '11px',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            letterSpacing: '0.01em',
          }}
        >
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: diff.dot }} />
          {card.difficulty}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          {card.title}
        </h3>

        {/* Meta info */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#9CA3AF', fontSize: '12px' }}>
            <Clock size={13} />
            <span>{card.duration}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#9CA3AF', fontSize: '12px' }}>
            <ListChecks size={13} />
            <span>{card.questions} Questions</span>
          </div>
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* CTA Button */}
        <motion.button
          id={`view-details-${card.id}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(`/tests/${card.id}`)}
          style={{
            width: '100%',
            height: '44px',
            background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
            transition: 'box-shadow 0.2s',
          }}
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  )
}
