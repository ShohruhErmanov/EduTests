import { CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  'Adaptive Difficulty Algorithms',
  'Real-time Performance Analytics',
  'Personalized Learning Paths',
]

export default function FeatureList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      style={{
        background: 'rgba(255,255,255,0.12)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRadius: '20px',
        padding: '24px',
        border: '1px solid rgba(255,255,255,0.18)',
        marginTop: '24px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {features.map((feature, i) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            <CheckCircle
              size={20}
              style={{ color: '#DBEAFE', flexShrink: 0 }}
            />
            <span
              style={{
                color: 'white',
                fontSize: '15px',
                fontWeight: 500,
              }}
            >
              {feature}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
