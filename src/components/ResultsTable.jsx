import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const results = [
  {
    test:      'Quadratic Equations Mastery',
    subject:   'Algebra',
    date:      '12 Jun 2026',
    score:     '92%',
    correct:   '28/30',
    duration:  '42 min',
    status:    'Passed',
    statusColor: '#2563EB',
    statusBg:  '#EFF6FF',
    scoreColor:'#2563EB',
  },
  {
    test:      'Geometry Fundamentals',
    subject:   'Geometry',
    date:      '10 Jun 2026',
    score:     '84%',
    correct:   '21/25',
    duration:  '35 min',
    status:    'Passed',
    statusColor: '#2563EB',
    statusBg:  '#EFF6FF',
    scoreColor:'#2563EB',
  },
  {
    test:      'Differential Calculus III',
    subject:   'Calculus',
    date:      '8 Jun 2026',
    score:     '76%',
    correct:   '30/40',
    duration:  '58 min',
    status:    'Needs Improvement',
    statusColor: '#EA580C',
    statusBg:  '#FFF7ED',
    scoreColor:'#EA580C',
  },
  {
    test:      'Linear Algebra Basics',
    subject:   'Algebra',
    date:      '5 Jun 2026',
    score:     '95%',
    correct:   '38/40',
    duration:  '40 min',
    status:    'Excellent',
    statusColor: '#16A34A',
    statusBg:  '#F0FDF4',
    scoreColor:'#16A34A',
  },
]

const COL_STYLES = {
  test:     { flex: '2 1 180px', minWidth: '140px' },
  subject:  { flex: '1 1 100px', minWidth: '80px' },
  date:     { flex: '1 1 100px', minWidth: '80px' },
  score:    { flex: '0 0 70px', textAlign: 'center' },
  correct:  { flex: '0 0 110px', textAlign: 'center' },
  duration: { flex: '0 0 80px', textAlign: 'center' },
  status:   { flex: '0 0 130px', textAlign: 'center' },
}

export default function ResultsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '0',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      {/* Card header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 24px 16px',
        borderBottom: '1px solid #F3F4F6',
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Recent Test Results</h3>
        <Link
          to="/dashboard/results/all"
          style={{ fontSize: '13px', fontWeight: 600, color: '#2563EB', textDecoration: 'none' }}
        >
          View All
        </Link>
      </div>

      {/* Table wrapper (scrollable on mobile) */}
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: '740px' }}>

          {/* Table header */}
          <div style={{
            display: 'flex',
            padding: '10px 24px',
            background: '#F9FAFB',
            borderBottom: '1px solid #F3F4F6',
          }}>
            {[
              ['test',     'TEST NAME'],
              ['subject',  'SUBJECT'],
              ['date',     'DATE'],
              ['score',    'SCORE'],
              ['correct',  'QUESTIONS CORRECT'],
              ['duration', 'DURATION'],
              ['status',   'STATUS'],
            ].map(([key, label]) => (
              <div key={key} style={{
                ...COL_STYLES[key],
                fontSize: '11px',
                fontWeight: 600,
                color: '#9CA3AF',
                letterSpacing: '0.06em',
              }}>
                {label}
              </div>
            ))}
          </div>

          {/* Rows */}
          {results.map((row, i) => (
            <motion.div
              key={row.test}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.45 + i * 0.07 }}
              whileHover={{ background: '#F9FAFB' }}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px 24px',
                borderBottom: i < results.length - 1 ? '1px solid #F3F4F6' : 'none',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
            >
              {/* Test Name */}
              <div style={{ ...COL_STYLES.test }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>
                  {row.test}
                </span>
              </div>

              {/* Subject */}
              <div style={{ ...COL_STYLES.subject, fontSize: '13px', color: '#6B7280' }}>
                {row.subject}
              </div>

              {/* Date */}
              <div style={{ ...COL_STYLES.date, fontSize: '13px', color: '#6B7280' }}>
                {row.date}
              </div>

              {/* Score */}
              <div style={{ ...COL_STYLES.score }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: row.scoreColor }}>
                  {row.score}
                </span>
              </div>

              {/* Questions Correct */}
              <div style={{ ...COL_STYLES.correct, fontSize: '13px', color: '#6B7280' }}>
                {row.correct}
              </div>

              {/* Duration */}
              <div style={{ ...COL_STYLES.duration, fontSize: '13px', color: '#6B7280' }}>
                {row.duration}
              </div>

              {/* Status Badge */}
              <div style={{ ...COL_STYLES.status }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: row.statusBg,
                  color: row.statusColor,
                  fontSize: '12px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}>
                  {row.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
