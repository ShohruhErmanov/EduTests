import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Coins, ClipboardCheck, TrendingUp, ChevronDown } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import RankCard from '../components/RankCard'
import TopPerformers from '../components/TopPerformers'
import RankTrend from '../components/RankTrend'
import LeaderboardTable from '../components/LeaderboardTable'
import AchievementCard from '../components/AchievementCard'
import GoalCard from '../components/GoalCard'
import DashboardFooter from '../components/DashboardFooter'

const statsData = [
  {
    title: 'CURRENT RANK',
    value: '#12',
    footer: 'Global standing',
    Icon: Award,
    accent: 'blue',
  },
  {
    title: 'TOTAL POINTS',
    value: '2,450',
    footer: '+120 this week',
    Icon: Coins,
    accent: 'orange',
  },
  {
    title: 'TESTS TAKEN',
    value: '24',
    footer: '4 this month',
    Icon: ClipboardCheck,
    accent: 'purple',
  },
  {
    title: 'AVG SCORE',
    value: '92%',
    footer: '↑ +2% vs last month',
    Icon: TrendingUp,
    accent: 'green',
  },
]

export default function Rankings() {
  const [scope, setScope] = useState('Global Ranking')

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#F8FAFC',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main
        style={{ flex: 1, padding: '32px', minWidth: 0, overflowX: 'hidden' }}
        className="rankings-main"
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
          {/* Left */}
          <div>
            <h1 style={{
              fontSize: '38px',
              fontWeight: 700,
              color: '#111827',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              🏆 Rankings
            </h1>
            <p style={{ color: '#6B7280', fontSize: '15px', marginTop: '8px' }}>
              Compare your academic performance with other students and climb the leaderboard.
            </p>
          </div>

          {/* Right: scope dropdown + rank badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Dropdown */}
            <div style={{ position: 'relative' }}>
              <select
                value={scope}
                onChange={e => setScope(e.target.value)}
                style={{
                  appearance: 'none',
                  padding: '10px 36px 10px 14px',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  background: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#374151',
                  cursor: 'pointer',
                  outline: 'none',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                }}
              >
                <option>Global Ranking</option>
                <option>School Ranking</option>
                <option>Class Ranking</option>
              </select>
              <ChevronDown
                size={15}
                color="#6B7280"
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              />
            </div>

            {/* Rank Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                background: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
                borderRadius: '14px',
                padding: '10px 18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 4px 16px rgba(37,99,235,0.35)',
                minWidth: '72px',
                cursor: 'default',
              }}
            >
              <span style={{ fontSize: '22px', fontWeight: 900, color: 'white', lineHeight: 1 }}>#12</span>
              <span style={{ fontSize: '11px', fontWeight: 500, color: 'rgba(255,255,255,0.8)', marginTop: '2px' }}>Rank</span>
            </motion.div>
          </div>
        </motion.div>

        {/* ── Stats Cards ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px', marginBottom: '24px' }}
          className="rank-stats-grid"
        >
          {statsData.map((card, i) => (
            <RankCard key={card.title} {...card} index={i} />
          ))}
        </div>

        {/* ── Top Performers + Rank Trend ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '24px' }}
          className="performers-grid"
        >
          <TopPerformers />
          <RankTrend />
        </div>

        {/* ── Leaderboard Table ── */}
        <LeaderboardTable />

        {/* ── Achievements + Goal ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '24px' }}
          className="bottom-grid"
        >
          <AchievementCard />
          <GoalCard />
        </div>

        {/* ── Footer ── */}
        <DashboardFooter />
      </main>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1100px) {
          .rank-stats-grid  { grid-template-columns: repeat(2,1fr) !important; }
          .performers-grid  { grid-template-columns: 1fr !important; }
          .bottom-grid      { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .rank-stats-grid  { grid-template-columns: 1fr !important; }
          .rankings-main    { padding: 20px 16px !important; padding-top: 72px !important; }
        }
      `}</style>
    </div>
  )
}
