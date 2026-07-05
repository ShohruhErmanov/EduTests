import { motion } from 'framer-motion'
import { Clock, ClipboardCheck, Award } from 'lucide-react'

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const infoCards = (test) => [
  { icon: Clock,         label: 'TIME LIMIT', value: test.durationLabel },
  { icon: ClipboardCheck, label: 'QUESTIONS',  value: test.questions     },
  { icon: Award,          label: 'PASS MARK',  value: test.passMark      },
]

export default function TestInfoCard({ test }) {
  return (
    <div
      style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}
      className="test-info-grid"
    >
      {infoCards(test).map(({ icon: Icon, label, value }, i) => (
        <motion.div
          key={label}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          style={{
            background: '#F8FAFC',
            borderRadius: '14px',
            padding: '20px 16px',
            textAlign: 'center',
            border: '1px solid #E5E7EB',
          }}
        >
          {/* Icon circle */}
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: '#EFF6FF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
          }}>
            <Icon size={18} color="#2563EB" />
          </div>

          <div style={{
            fontSize: '10px', fontWeight: 700, color: '#9CA3AF',
            letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px',
          }}>
            {label}
          </div>

          <div style={{ fontSize: '22px', fontWeight: 800, color: '#111827' }}>
            {value}
          </div>
        </motion.div>
      ))}

      <style>{`
        @media (max-width: 520px) {
          .test-info-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
