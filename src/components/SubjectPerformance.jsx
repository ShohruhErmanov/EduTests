import { motion } from 'framer-motion'

const subjects = [
  { name: 'Algebra',      score: 92, color: '#2563EB' },
  { name: 'Geometry',     score: 88, color: '#2563EB' },
  { name: 'Calculus',     score: 81, color: '#EA580C' },
  { name: 'Trigonometry', score: 86, color: '#2563EB' },
  { name: 'Statistics',   score: 79, color: '#EA580C' },
]

export default function SubjectPerformance() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        height: '100%',
      }}
    >
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', marginBottom: '20px' }}>
        Subject Performance
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {subjects.map(({ name, score, color }, idx) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + idx * 0.07 }}
          >
            {/* Label row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
              <span style={{ fontSize: '13px', fontWeight: 500, color: '#374151' }}>{name}</span>
              <span style={{ fontSize: '13px', fontWeight: 700, color }}>
                {score}%
              </span>
            </div>

            {/* Track */}
            <div style={{
              height: '8px',
              background: '#F1F5F9',
              borderRadius: '99px',
              overflow: 'hidden',
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 0.7, delay: 0.4 + idx * 0.07, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  borderRadius: '99px',
                  background: color === '#2563EB'
                    ? 'linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)'
                    : 'linear-gradient(90deg, #EA580C 0%, #FB923C 100%)',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
