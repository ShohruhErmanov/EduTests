import { motion } from 'framer-motion'

/* Avatar seed colours per person */
const avatarColors = {
  'Kevin Lo':  { bg: '#FEF3C7', text: '#92400E', initials: 'KL' },
  'Sarah J.':  { bg: '#DBEAFE', text: '#1E40AF', initials: 'SJ' },
  'Maya R.':   { bg: '#FCE7F3', text: '#9D174D', initials: 'MR' },
}

function Avatar({ name, size = 56 }) {
  const cfg = avatarColors[name] || { bg: '#E5E7EB', text: '#374151', initials: name.slice(0, 2).toUpperCase() }
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: cfg.bg, color: cfg.text,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 800, fontSize: size * 0.3, border: '3px solid white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
      flexShrink: 0,
    }}>
      {cfg.initials}
    </div>
  )
}

/* Medal icons as SVG circles */
function Medal({ rank }) {
  const configs = {
    1: { bg: '#F59E0B', text: '#92400E', label: '🥇' },
    2: { bg: '#9CA3AF', text: '#374151', label: '🥈' },
    3: { bg: '#CD7C33', text: '#78350F', label: '🥉' },
  }
  const { label } = configs[rank] || configs[3]
  return (
    <div style={{
      position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)',
      fontSize: '22px', lineHeight: 1,
    }}>
      {label}
    </div>
  )
}

const performers = [
  { rank: 1, name: 'Kevin Lo',  pts: '4,980 pts', podiumHeight: 120 },
  { rank: 2, name: 'Sarah J.',  pts: '4,850 pts', podiumHeight: 90  },
  { rank: 3, name: 'Maya R.',   pts: '4,700 pts', podiumHeight: 72  },
]

/* Display order: 2nd | 1st | 3rd */
const displayOrder = [performers[1], performers[0], performers[2]]

export default function TopPerformers() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      }}
    >
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', marginBottom: '28px' }}>
        Global Top Performers
      </h3>

      {/* Podium stage */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '0',
        paddingBottom: '0',
      }}>
        {displayOrder.map((p, i) => {
          const isFirst = p.rank === 1
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                flex: isFirst ? '0 0 140px' : '0 0 110px',
              }}
            >
              {/* Avatar */}
              <div style={{ position: 'relative' }}>
                <Avatar name={p.name} size={isFirst ? 68 : 52} />
                {/* Rank badge */}
                <div style={{
                  position: 'absolute', bottom: -4, right: -4,
                  width: '22px', height: '22px', borderRadius: '50%',
                  background: p.rank === 1 ? '#F59E0B' : p.rank === 2 ? '#9CA3AF' : '#CD7C33',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 800, color: 'white',
                  border: '2px solid white',
                }}>
                  {p.rank}
                </div>
              </div>

              {/* Name + pts */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: isFirst ? '14px' : '13px', fontWeight: 700, color: '#111827' }}>{p.name}</div>
                <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{p.pts}</div>
              </div>

              {/* Podium block */}
              <div style={{
                width: '100%',
                height: `${p.podiumHeight}px`,
                borderRadius: '10px 10px 0 0',
                background: p.rank === 1
                  ? 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 100%)'
                  : p.rank === 2
                  ? 'linear-gradient(180deg, #F3F4F6 0%, #E5E7EB 100%)'
                  : 'linear-gradient(180deg, #FEF2D6 0%, #FDE4B6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}>
                <span style={{
                  fontSize: '22px', fontWeight: 800,
                  color: p.rank === 1 ? '#92400E' : p.rank === 2 ? '#4B5563' : '#78350F',
                  opacity: 0.4,
                }}>
                  #{p.rank}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
