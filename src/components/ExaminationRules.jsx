import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const RULES = [
  'Ensure a stable internet connection to prevent interruption during the assessment.',
  'No external resources including calculators, notes, or third-party apps are permitted.',
  'Auto-save is enabled; your progress is synchronized in real-time with our secure servers.',
]

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden:  { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function ExaminationRules() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
    >
      <h3 style={{
        fontSize: '14px',
        fontWeight: 700,
        color: '#111827',
        marginBottom: '14px',
        letterSpacing: '-0.01em',
      }}>
        Examination Rules
      </h3>

      <motion.ul
        variants={listVariants}
        initial="hidden"
        animate="visible"
        style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        {RULES.map((rule, i) => (
          <motion.li
            key={i}
            variants={itemVariants}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '13px',
              color: '#374151',
              lineHeight: 1.55,
            }}
          >
            <CheckCircle2
              size={17}
              color="#2563EB"
              style={{ flexShrink: 0, marginTop: '1px' }}
            />
            <span>{rule}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  )
}
