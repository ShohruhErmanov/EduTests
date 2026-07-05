import { Search } from 'lucide-react'
import { motion } from 'framer-motion'

const subjects = ['All', 'Algebra', 'Geometry', 'Calculus']
const difficulties = ['Beginner', 'Intermediate', 'Advanced']

export default function SearchFilters({ search, onSearch, subject, onSubject, difficulty, onDifficulty }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        marginBottom: '28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
      }}
    >
      {/* Search bar */}
      <div style={{ position: 'relative' }}>
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9CA3AF',
            pointerEvents: 'none',
          }}
        />
        <input
          id="test-search-input"
          type="text"
          placeholder="Search for tests, topics, or difficulty..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          style={{
            width: '100%',
            height: '52px',
            background: '#F8FAFC',
            border: '1.5px solid #E5E7EB',
            borderRadius: '12px',
            paddingLeft: '48px',
            paddingRight: '16px',
            fontSize: '14px',
            color: '#111827',
            fontFamily: 'Inter, sans-serif',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={e => { e.target.style.borderColor = '#2563EB'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)' }}
          onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
        />
      </div>

      {/* Filters row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
        {/* Subject pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#374151', whiteSpace: 'nowrap' }}>Subjects:</span>
          {subjects.map((s) => (
            <motion.button
              key={s}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSubject(s)}
              style={{
                padding: '5px 14px',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                fontFamily: 'Inter, sans-serif',
                background: subject === s ? '#2563EB' : '#F1F5F9',
                color: subject === s ? 'white' : '#64748B',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              {s}
            </motion.button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '24px', background: '#E5E7EB', flexShrink: 0 }} className="filter-divider" />

        {/* Difficulty pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#374151', whiteSpace: 'nowrap' }}>Difficulty:</span>
          {difficulties.map((d) => (
            <motion.button
              key={d}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onDifficulty(d === difficulty ? null : d)}
              style={{
                padding: '5px 14px',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                fontFamily: 'Inter, sans-serif',
                background: difficulty === d ? '#2563EB' : '#F1F5F9',
                color: difficulty === d ? 'white' : '#64748B',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              {d}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
