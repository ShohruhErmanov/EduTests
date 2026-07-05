import { motion } from 'framer-motion'

const accentMap = {
  blue:   { bg: '#EFF6FF', iconBg: '#2563EB', color: '#2563EB', text: '#1D4ED8' },
  green:  { bg: '#F0FDF4', iconBg: '#16A34A', color: '#16A34A', text: '#15803D' },
  gray:   { bg: '#F9FAFB', iconBg: '#4B5563', color: '#4B5563', text: '#374151' },
  orange: { bg: '#FFF7ED', iconBg: '#EA580C', color: '#EA580C', text: '#C2410C' },
}

/**
 * StatsCard — accepts both `icon` (lowercase, from Dashboard) and
 * `Icon` (uppercase, from MyResults) so both pages work without changes.
 */
export default function StatsCard({
  title,
  value,
  footer,
  footerColor,
  // Accept either casing — whichever parent passes will work
  icon,
  Icon: IconProp,
  accent = 'blue',
  index = 0,
  // Dashboard passes `blue` boolean; MyResults uses `accent` string
  blue,
}) {
  // Resolve the icon component from either prop name
  const IconComponent = IconProp || icon || null

  // If `blue` boolean is passed (from Dashboard), map it to an accent
  const resolvedAccent = accent !== 'blue' ? accent : blue ? 'blue' : accent

  const colors = accentMap[resolvedAccent] || accentMap.blue

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(0,0,0,0.10)' }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '22px 22px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        cursor: 'default',
        transition: 'box-shadow 0.2s',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top row: title + icon */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '13px', fontWeight: 500, color: '#6B7280' }}>{title}</span>
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: colors.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {/* Guard: only render if we have a valid component */}
          {IconComponent ? (
            <IconComponent size={19} color={colors.iconBg} />
          ) : (
            <div style={{ width: 19, height: 19 }} />
          )}
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: '34px', fontWeight: 800, color: '#111827', lineHeight: 1.1, marginTop: '6px' }}>
        {value}
      </div>

      {/* Footer */}
      <div style={{
        fontSize: '12px', fontWeight: 500,
        color: footerColor || colors.text,
        marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px',
      }}>
        {footer}
      </div>
    </motion.div>
  )
}
