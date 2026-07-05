import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const PROGRESS = 82

export default function GoalCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      style={{
        background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #3B82F6 100%)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 24px rgba(37,99,235,0.35)',
        color: 'white',
      }}
    >
      {/* Title */}
      <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '10px', color: 'white' }}>
        Your Next Goal
      </h3>

      {/* Description */}
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6, marginBottom: '20px' }}>
        You are only{' '}
        <strong style={{ color: 'white' }}>120 points</strong>{' '}
        away from breaking into the Global Top 10!
      </p>

      {/* Progress section */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
            Progress to #10
          </span>
          <span style={{ fontSize: '13px', fontWeight: 800, color: 'white' }}>{PROGRESS}%</span>
        </div>
        {/* Track */}
        <div style={{
          height: '8px', background: 'rgba(255,255,255,0.2)',
          borderRadius: '99px', overflow: 'hidden',
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${PROGRESS}%` }}
            transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
            style={{
              height: '100%', borderRadius: '99px',
              background: 'white',
            }}
          />
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        whileHover={{ scale: 1.03, boxShadow: '0 6px 20px rgba(0,0,0,0.25)' }}
        whileTap={{ scale: 0.97 }}
        style={{
          width: '100%', padding: '13px 20px',
          background: 'white', border: 'none',
          borderRadius: '12px', cursor: 'pointer',
          fontSize: '14px', fontWeight: 700,
          color: '#2563EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        }}
      >
        Take More Tests
        <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  )
}
