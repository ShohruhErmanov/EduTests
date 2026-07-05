import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

const recommendations = [
  {
    id: 1,
    badge: '15 Questions',
    title: 'Vector Spaces Mastery',
    description: 'Dive deep into linear algebra foundations with vectors, bases, and transformations.',
    duration: '45 mins',
    gradient: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
    iconBg: '#2563EB',
  },
  {
    id: 2,
    badge: '20 Questions',
    title: 'Complex Analysis I',
    description: 'Challenge your understanding of complex numbers and analytic functions.',
    duration: '60 mins',
    gradient: 'linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 100%)',
    iconBg: '#4F46E5',
  },
  {
    id: 3,
    badge: '12 Questions',
    title: 'Statistics for Engineers',
    description: 'Practical application of statistical methods in modern engineering problems.',
    duration: '35 mins',
    gradient: 'linear-gradient(135deg, #CFFAFE 0%, #A5F3FC 100%)',
    iconBg: '#0891B2',
  },
]

/* simple abstract SVG banner per card */
function CardBanner({ gradient, color }) {
  return (
    <div style={{ height: '140px', background: gradient, position: 'relative', overflow: 'hidden' }}>
      {/* decorative shapes */}
      <svg
        viewBox="0 0 320 140"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="260" cy="20"  r="70"  fill={color} fillOpacity="0.12" />
        <circle cx="40"  cy="120" r="50"  fill={color} fillOpacity="0.10" />
        <path d="M0 100 Q80 60 160 90 T320 70 V140 H0Z" fill={color} fillOpacity="0.08" />
        {/* math grid lines */}
        {[30, 60, 90, 120, 150, 180, 210, 240, 270, 300].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="140" stroke={color} strokeOpacity="0.06" strokeWidth="1" />
        ))}
        {[35, 70, 105].map(y => (
          <line key={y} x1="0" y1={y} x2="320" y2={y} stroke={color} strokeOpacity="0.06" strokeWidth="1" />
        ))}
      </svg>
    </div>
  )
}

export default function RecommendationCard({ card, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 + index * 0.09 }}
      whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(0,0,0,0.12)' }}
      style={{
        background: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.3s ease',
        cursor: 'default',
      }}
    >
      {/* Banner */}
      <div style={{ position: 'relative' }}>
        <CardBanner gradient={card.gradient} color={card.iconBg} />
        {/* Badge */}
        <div style={{
          position: 'absolute',
          top: '14px',
          right: '14px',
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(6px)',
          borderRadius: '999px',
          padding: '4px 10px',
          fontSize: '11px',
          fontWeight: 700,
          color: card.iconBg,
          fontFamily: 'Inter, sans-serif',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}>
          {card.badge}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#111827', margin: 0, fontFamily: 'Inter, sans-serif', lineHeight: 1.3 }}>
          {card.title}
        </h4>
        <p style={{ fontSize: '13px', color: '#6B7280', margin: 0, lineHeight: 1.5, fontFamily: 'Inter, sans-serif', flex: 1 }}>
          {card.description}
        </p>

        {/* Footer row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#9CA3AF', fontSize: '12px', fontFamily: 'Inter, sans-serif' }}>
            <Clock size={13} />
            {card.duration}
          </div>

          <motion.button
            id={`start-now-${card.id}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 16px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 3px 10px rgba(37,99,235,0.3)',
            }}
          >
            Start Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export { recommendations }
