import { motion } from 'framer-motion'
import {
  ClipboardCheck,
  TrendingUp,
  Star,
  Trophy,
  FileText,
  Download,
} from 'lucide-react'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import PerformanceChart from '../components/PerformanceChart'
import SubjectPerformance from '../components/SubjectPerformance'
import AIInsights from '../components/AIInsights'
import ResultsTable from '../components/ResultsTable'
import DashboardFooter from '../components/DashboardFooter'

const statsData = [
  {
    title: 'Total Tests',
    value: '24',
    footer: '↑ +3 this month',
    footerColor: '#16A34A',
    Icon: ClipboardCheck,
    accent: 'blue',
  },
  {
    title: 'Average Score',
    value: '87%',
    footer: '↑ +2% vs last month',
    footerColor: '#16A34A',
    Icon: TrendingUp,
    accent: 'green',
  },
  {
    title: 'Highest Score',
    value: '98%',
    footer: '⭐ Algebra Mastery',
    footerColor: '#6B7280',
    Icon: Star,
    accent: 'gray',
  },
  {
    title: 'Current Rank',
    value: '#12',
    footer: '↑ Up 3 places',
    footerColor: '#EA580C',
    Icon: Trophy,
    accent: 'orange',
  },
]

export default function MyResults() {
  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#F8FAFC',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main
        style={{ flex: 1, padding: '32px', minWidth: 0, overflowX: 'hidden' }}
        className="results-main"
      >
        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '28px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          {/* Left: Title + subtitle */}
          <div>
            <h1 style={{
              fontSize: '40px',
              fontWeight: 700,
              color: '#111827',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: 0,
            }}>
              My Results
            </h1>
            <p style={{ color: '#6B7280', fontSize: '15px', marginTop: '8px' }}>
              Track your performance, analyze progress, and identify improvement opportunities.
            </p>
          </div>

          {/* Right: Action Buttons */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              { label: 'Download PDF Report', Icon: FileText },
              { label: 'Export Excel',        Icon: Download },
            ].map(({ label, Icon }) => (
              <motion.button
                key={label}
                whileHover={{ scale: 1.03, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  height: '48px',
                  padding: '0 18px',
                  background: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                }}
              >
                <Icon size={16} color="#6B7280" />
                {label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Stats Cards Grid ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginBottom: '24px',
          }}
          className="stats-grid"
        >
          {statsData.map((card, i) => (
            <StatsCard key={card.title} {...card} index={i} />
          ))}
        </div>

        {/* ── Analytics Section: Chart + Subject Performance ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '20px',
            marginBottom: '24px',
            alignItems: 'stretch',
          }}
          className="analytics-grid"
        >
          <PerformanceChart />
          <SubjectPerformance />
        </div>

        {/* ── AI Insights ── */}
        <div style={{ marginBottom: '24px' }}>
          <AIInsights />
        </div>

        {/* ── Recent Test Results Table ── */}
        <ResultsTable />

        {/* ── Footer ── */}
        <DashboardFooter />
      </main>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 1100px) {
          .stats-grid    { grid-template-columns: repeat(2, 1fr) !important; }
          .analytics-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .stats-grid    { grid-template-columns: 1fr !important; }
          .results-main  { padding: 20px 16px 20px 16px !important; padding-top: 72px !important; }
        }
      `}</style>
    </div>
  )
}
