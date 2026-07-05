import { motion } from 'framer-motion'
import { Filter, Search } from 'lucide-react'

const rows = [
  {
    rank: '#4',
    name: 'James Wilson',
    class: '12-A',
    school: 'Oakwood Academy',
    points: '2,850',
    tests: 28,
    avg: '94%',
    isMe: false,
    initials: 'JW',
    avatarBg: '#DCFCE7',
    avatarText: '#166534',
  },
  {
    rank: '#12',
    name: 'Alex Morgan',
    nameTag: '(You)',
    class: '12-M',
    school: 'Global High',
    points: '2,450',
    tests: 24,
    avg: '92%',
    isMe: true,
    initials: 'AM',
    avatarBg: '#DBEAFE',
    avatarText: '#1E40AF',
  },
  {
    rank: '#13',
    name: 'Emily Chen',
    class: '11-B',
    school: "St. Mary's",
    points: '2,390',
    tests: 22,
    avg: '90%',
    isMe: false,
    initials: 'EC',
    avatarBg: '#FCE7F3',
    avatarText: '#9D174D',
  },
]

function Avatar({ initials, bg, color, size = 34 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: bg, color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.33, flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

export default function LeaderboardTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        marginBottom: '24px',
      }}
    >
      {/* Card header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 24px 16px',
        borderBottom: '1px solid #F3F4F6',
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>
          Global Leaderboard (#4 – #15)
        </h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          {[Filter, Search].map((Icon, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              style={{
                width: '34px', height: '34px', borderRadius: '8px',
                border: '1px solid #E5E7EB', background: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Icon size={15} color="#6B7280" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scrollable table area */}
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: '640px' }}>

          {/* Column headers */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '60px 1fr 80px 1fr 90px 60px 90px',
            padding: '10px 24px',
            background: '#F9FAFB',
            borderBottom: '1px solid #F3F4F6',
          }}>
            {['RANK', 'STUDENT', 'CLASS', 'SCHOOL', 'POINTS', 'TESTS', 'AVG SCORE'].map(h => (
              <div key={h} style={{
                fontSize: '10px', fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.07em',
              }}>
                {h}
              </div>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.rank}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.4 + i * 0.08 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 80px 1fr 90px 60px 90px',
                alignItems: 'center',
                padding: '14px 24px',
                borderBottom: i < rows.length - 1 ? '1px solid #F3F4F6' : 'none',
                background: row.isMe ? '#EFF6FF' : 'white',
                borderLeft: row.isMe ? '3px solid #3B82F6' : '3px solid transparent',
                transition: 'background 0.15s',
              }}
            >
              {/* Rank */}
              <div style={{
                fontSize: '14px', fontWeight: 700,
                color: row.isMe ? '#2563EB' : '#374151',
              }}>
                {row.rank}
              </div>

              {/* Student */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Avatar
                  initials={row.initials}
                  bg={row.avatarBg}
                  color={row.avatarText}
                />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>
                    {row.name}{' '}
                    {row.nameTag && (
                      <span style={{ color: '#2563EB', fontWeight: 700 }}>{row.nameTag}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Class */}
              <div style={{ fontSize: '13px', color: '#6B7280' }}>{row.class}</div>

              {/* School */}
              <div style={{ fontSize: '13px', color: '#6B7280' }}>{row.school}</div>

              {/* Points */}
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>{row.points}</div>

              {/* Tests */}
              <div style={{ fontSize: '13px', color: '#6B7280' }}>{row.tests}</div>

              {/* Avg Score */}
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#2563EB' }}>{row.avg}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Show All link */}
      <div style={{
        textAlign: 'center',
        padding: '14px 24px',
        borderTop: '1px solid #F3F4F6',
      }}>
        <motion.a
          href="#"
          whileHover={{ scale: 1.02 }}
          style={{
            fontSize: '13px', fontWeight: 600, color: '#2563EB',
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px',
          }}
        >
          Show All 1,240 Students
        </motion.a>
      </div>
    </motion.div>
  )
}
