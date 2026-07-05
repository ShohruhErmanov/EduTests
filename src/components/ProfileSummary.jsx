import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'
import { MapPin, School, Hash } from 'lucide-react'

function ProgressRing({ pct = 92, size = 96, stroke = 7 }) {
  const r = (size - stroke * 2) / 2
  const circ = 2 * Math.PI * r
  const controls = useAnimation()

  useEffect(() => {
    controls.start({ strokeDashoffset: circ * (1 - pct / 100) })
  }, [controls, circ, pct])

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#E0EAFF" strokeWidth={stroke}
        />
        {/* Progress */}
        <motion.circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="url(#blueGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={controls}
          transition={{ duration: 1.6, ease: 'easeOut', delay: 0.4 }}
        />
        <defs>
          <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: '18px', fontWeight: 800, color: '#1D4ED8', lineHeight: 1 }}>{pct}%</span>
        <span style={{ fontSize: '9px', fontWeight: 600, color: '#6B7280', marginTop: '2px' }}>Score</span>
      </div>
    </div>
  )
}

const statItems = [
  { label: 'Member Since', value: 'Sep 2022' },
  { label: 'Current Rank', value: '#12' },
  { label: 'Average Score', value: '87%' },
]

export default function ProfileSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 6px 18px rgba(0,0,0,.05)',
        padding: '28px 32px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
        flexWrap: 'wrap',
      }}
    >
      {/* ── LEFT: Avatar + Name + Meta ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 250px' }}>
        {/* Avatar */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
            border: '3px solid #BFDBFE',
            overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4"
              alt="Alex Morgan"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => {
                e.target.style.display = 'none'
                e.target.parentNode.innerHTML = '<span style="font-size:28px;font-weight:800;color:#2563EB">A</span>'
              }}
            />
          </div>
          {/* Online dot */}
          <div style={{
            position: 'absolute', bottom: '4px', right: '4px',
            width: '14px', height: '14px', borderRadius: '50%',
            background: '#22C55E', border: '2px solid white',
          }} />
        </div>

        {/* Name + badges */}
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#111827', margin: '0 0 4px' }}>
            Alex Morgan
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
            <Chip icon={<Hash size={11} />} text="STU-84920" />
            <Chip icon={<School size={11} />} text="Class 12 M" />
            <Chip icon={<MapPin size={11} />} text="Global High" />
          </div>
        </div>
      </div>

      {/* ── CENTER: Stats ── */}
      <div style={{
        display: 'flex', gap: '0', flex: '1 1 240px',
        justifyContent: 'center',
      }}>
        {statItems.map((s, i) => (
          <div key={s.label} style={{
            textAlign: 'center',
            padding: '0 28px',
            borderRight: i < statItems.length - 1 ? '1px solid #F3F4F6' : 'none',
          }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
              {s.label}
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#111827' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ── RIGHT: Progress Ring ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <ProgressRing pct={92} size={96} stroke={8} />
        <span style={{ fontSize: '12px', fontWeight: 600, color: '#6B7280' }}>Performance</span>
      </div>
    </motion.div>
  )
}

function Chip({ icon, text }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      background: '#EFF6FF', color: '#2563EB',
      fontSize: '11px', fontWeight: 600,
      padding: '3px 9px', borderRadius: '20px',
    }}>
      {icon}{text}
    </span>
  )
}
