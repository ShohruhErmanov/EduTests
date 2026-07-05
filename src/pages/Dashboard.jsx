import { motion } from 'framer-motion'
import { Trophy, ClipboardCheck, BarChart3, CalendarClock, ArrowRight } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import PerformanceChart from '../components/PerformanceChart'
import ActivityCard from '../components/ActivityCard'
import RecommendationCard, { recommendations } from '../components/RecommendationCard'
import DashboardFooter from '../components/DashboardFooter'

const stats = [
  {
    icon: Trophy,
    title: 'Current Rank',
    value: '#14 / 840',
    footer: '🏆 Top 2% Globally',
    blue: false,
  },
  {
    icon: ClipboardCheck,
    title: 'Tests Completed',
    value: '24',
    footer: '↑ Last 7 days: +4',
    blue: false,
  },
  {
    icon: BarChart3,
    title: 'Average Score',
    value: '88.5%',
    footer: '↑ 2.1% from last month',
    blue: false,
  },
  {
    icon: CalendarClock,
    title: 'Next Scheduled Test',
    value: 'Calculus III',
    footer: 'Tomorrow, 10:00 AM',
    blue: true,
  },
]

export default function Dashboard() {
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        style={{ flex: 1, padding: '32px', minWidth: 0, overflowX: 'hidden' }}
      >

        {/* ── Header ── */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 700,
            color: '#111827',
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            margin: '0 0 8px',
          }}>
            Welcome back, Alex!
          </h1>
          <p style={{ color: '#6B7280', fontSize: '15px', margin: 0 }}>
            You have{' '}
            <span style={{ color: '#2563EB', fontWeight: 700 }}>2 assignments</span>
            {' '}due this week. Stay focused!
          </p>
        </div>

        {/* ── Stats Cards ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '28px' }}
          className="stats-grid"
        >
          {stats.map((s, i) => (
            <StatsCard key={s.title} {...s} index={i} />
          ))}
        </div>

        {/* ── Analytics Row: Chart + Activity ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}
          className="analytics-grid"
        >
          {/* Performance Chart */}
          <div style={{ minHeight: '300px' }}>
            <PerformanceChart />
          </div>

          {/* Recent Activity */}
          <ActivityCard />
        </div>

        {/* ── Recommended For You ── */}
        <div style={{ marginBottom: '28px' }}>
          {/* Section header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', margin: 0 }}>
              Recommended for You
            </h2>
            <a
              href="#"
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '13px', fontWeight: 600, color: '#2563EB', textDecoration: 'none',
              }}
            >
              See recommendations <ArrowRight size={14} />
            </a>
          </div>

          {/* Cards grid */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}
            className="rec-grid"
          >
            {recommendations.map((card, i) => (
              <RecommendationCard key={card.id} card={card} index={i} />
            ))}
          </div>
        </div>

        {/* ── Footer ── */}
        <DashboardFooter />
      </motion.main>

      {/* Responsive breakpoints */}
      <style>{`
        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .analytics-grid { grid-template-columns: 1fr !important; }
          .rec-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .stats-grid { grid-template-columns: 1fr !important; }
          .analytics-grid { grid-template-columns: 1fr !important; }
          .rec-grid { grid-template-columns: 1fr !important; }
          main { padding: 20px 16px !important; padding-top: 64px !important; }
        }
      `}</style>
    </div>
  )
}
