import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const features = [
  'Adaptive Difficulty Algorithms',
  'Real-time Performance Analytics',
]

export default function FeatureCard() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      style={{
        width: '420px',
        maxWidth: '90vw',
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(12px)',
        borderRadius: '24px',
        padding: '24px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.15)',
        border: '1px solid rgba(255,255,255,0.25)',
        position: 'relative',
      }}
    >
      {/* Top-right badge */}
      <div
        style={{
          position: 'absolute',
          top: '-14px',
          right: '20px',
          background: '#EAF2FF',
          color: '#2563EB',
          padding: '8px 18px',
          borderRadius: '999px',
          fontSize: '13px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
          zIndex: 10,
        }}
      >
        ⭐ Top Rated 2024
      </div>

      {/* Image */}
      <div
        style={{
          height: '220px',
          width: '100%',
          borderRadius: '16px',
          overflow: 'hidden',
          marginBottom: '20px',
        }}
      >
        <img
          src="/teacher.png"
          alt="Teacher at digital math board"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Feature list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {features.map((f) => (
          <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2
              size={20}
              style={{ color: '#2563EB', background: 'white', borderRadius: '50%', flexShrink: 0 }}
              fill="white"
            />
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'white' }}>{f}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
