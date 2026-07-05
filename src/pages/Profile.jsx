import { motion } from 'framer-motion'
import { Lock, Edit3 } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import ProfileSummary from '../components/ProfileSummary'
import PersonalInformation from '../components/PersonalInformation'
import BadgesCard from '../components/BadgesCard'
import AcademicDetails from '../components/AcademicDetails'
import QuickActions from '../components/QuickActions'
import SecuritySettings from '../components/SecuritySettings'
import Preferences from '../components/Preferences'
import DashboardFooter from '../components/DashboardFooter'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export default function Profile() {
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
        {/* ── Page Header ── */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '28px',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <h1 style={{
              fontSize: '32px',
              fontWeight: 800,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              margin: '0 0 6px',
            }}>
              Profile
            </h1>
            <p style={{ color: '#6B7280', fontSize: '14px', margin: 0, maxWidth: '480px' }}>
              Manage your personal information, academic details, security settings, and account preferences.
            </p>
          </div>

          {/* Header Buttons */}
          <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 4px 12px rgba(37,99,235,0.15)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                padding: '10px 18px',
                background: 'white',
                border: '1.5px solid #2563EB',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#2563EB',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                transition: 'box-shadow 0.2s',
              }}
            >
              <Lock size={14} />
              Change Password
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 6px 20px rgba(37,99,235,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                padding: '10px 18px',
                background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
                border: 'none',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'white',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
                transition: 'box-shadow 0.2s',
              }}
            >
              <Edit3 size={14} />
              Edit Profile
            </motion.button>
          </div>
        </div>

        {/* ── Profile Summary Card ── */}
        <ProfileSummary />

        {/* ── Main Content Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '24px',
            alignItems: 'start',
          }}
          className="profile-main-grid"
        >
          {/* ── LEFT COLUMN ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Personal Information */}
            <PersonalInformation />

            {/* Academic Details */}
            <AcademicDetails />

            {/* Security + Preferences row */}
            <div
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}
              className="sec-pref-grid"
            >
              <SecuritySettings />
              <Preferences />
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <BadgesCard />
            <QuickActions />
          </div>
        </motion.div>

        {/* ── Footer ── */}
        <DashboardFooter />
      </motion.main>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 1200px) {
          .profile-main-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 900px) {
          .sec-pref-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          main {
            padding: 20px 16px !important;
            padding-top: 68px !important;
          }
          .profile-main-grid {
            grid-template-columns: 1fr !important;
          }
          .sec-pref-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
