import { motion } from 'framer-motion'

const accentMap = {
  blue:   { bg: '#EFF6FF', iconColor: '#2563EB', textColor: '#1D4ED8' },
  green:  { bg: '#F0FDF4', iconColor: '#16A34A', textColor: '#15803D' },
  orange: { bg: '#FFF7ED', iconColor: '#EA580C', textColor: '#C2410C' },
  purple: { bg: '#F5F3FF', iconColor: '#7C3AED', textColor: '#6D28D9' },
  gray:   { bg: '#F9FAFB', iconColor: '#4B5563', textColor: '#374151' },
}

export default function RankCard({ title, value, footer, Icon, accent = 'blue', index = 0 }) {
  const colors = accentMap[accent] || accentMap.blue

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(0,0,0,0.10)' }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '22px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        cursor: 'default',
      }}
    >
      {/* Title + Icon */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {title}
        </span>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: colors.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          {Icon ? <Icon size={18} color={colors.iconColor} /> : null}
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: '32px', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
        {value}
      </div>

      {/* Footer */}
      {footer && (
        <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>
          {footer}
        </div>
      )}
    </motion.div>
  )
}
