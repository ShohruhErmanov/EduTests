import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '../components/Sidebar'
import SearchFilters from '../components/SearchFilters'
import TestCard from '../components/TestCard'
import DashboardFooter from '../components/DashboardFooter'
import { ALL_TESTS } from '../data/tests'


/* ── Subject → filter category mapping ── */
const subjectMap = {
  Algebra: 'Algebra',
  Geometry: 'Geometry',
  Calculus: 'Calculus',
  'Linear Algebra': 'Algebra',
  Trigonometry: 'Geometry',
  Statistics: 'Calculus',
}

export default function StudentDashboard() {
  const [search, setSearch]         = useState('')
  const [subject, setSubject]       = useState('All')
  const [difficulty, setDifficulty] = useState(null)

  const filtered = useMemo(() => {
    return ALL_TESTS.filter((t) => {
      const matchSearch =
        search === '' ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.subject.toLowerCase().includes(search.toLowerCase()) ||
        t.difficulty.toLowerCase().includes(search.toLowerCase())

      const matchSubject =
        subject === 'All' || subjectMap[t.subject] === subject

      const matchDifficulty =
        !difficulty || t.difficulty === difficulty

      return matchSearch && matchSubject && matchDifficulty
    })
  }, [search, subject, difficulty])

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#F8FAFC',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          flex: 1,
          padding: '32px',
          minWidth: 0,
        }}
      >
        {/* Page Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1
            style={{
              fontSize: '40px',
              fontWeight: 700,
              color: '#111827',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Available Tests
          </h1>
          <p
            style={{
              color: '#6B7280',
              fontSize: '16px',
              marginTop: '8px',
            }}
          >
            Challenge yourself with{' '}
            <span style={{ color: '#2563EB', fontWeight: 500 }}>curated</span>{' '}
            mathematics assessments.
          </p>
        </div>

        {/* Search & Filters */}
        <SearchFilters
          search={search}
          onSearch={setSearch}
          subject={subject}
          onSubject={setSubject}
          difficulty={difficulty}
          onDifficulty={setDifficulty}
        />

        {/* Cards Grid */}
        {filtered.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
            }}
            className="test-cards-grid"
          >
            {filtered.map((card, i) => (
              <TestCard key={card.id} card={card} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '64px 24px',
              color: '#9CA3AF',
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔍</div>
            <p style={{ fontSize: '16px', fontWeight: 500 }}>No tests match your filters.</p>
            <p style={{ fontSize: '14px', marginTop: '4px' }}>Try adjusting your search or clearing the filters.</p>
          </motion.div>
        )}

        {/* Footer */}
        <DashboardFooter />
      </motion.main>

      {/* Responsive grid breakpoints */}
      <style>{`
        @media (max-width: 1024px) {
          .test-cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .test-cards-grid { grid-template-columns: 1fr !important; }
          main { padding: 20px 16px 20px 16px !important; padding-top: 64px !important; }
        }
      `}</style>
    </div>
  )
}
