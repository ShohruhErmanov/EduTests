import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  Trophy,
  User,
  Settings,
  LifeBuoy,
  Menu,
  X,
  Play,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard',       icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Available Tests', icon: ClipboardList,   to: '/dashboard/tests' },
  { label: 'My Results',      icon: BarChart3,       to: '/dashboard/results' },
  { label: 'Rankings',        icon: Trophy,          to: '/dashboard/rankings' },
  { label: 'Profile',         icon: User,            to: '/dashboard/profile' },
]

function SidebarContent({ location, onClose }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid #F3F4F6' }}>
        <Link to="/" style={{ textDecoration: 'none' }} onClick={onClose}>
          <span style={{
            fontSize: '28px',
            fontWeight: 800,
            color: '#2563EB',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '-0.02em',
          }}>
            EduTest
          </span>
        </Link>
      </div>

      {/* Student Profile */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid #BFDBFE', overflow: 'hidden',
        }}>
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4"
            alt="Alex Morgan"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentNode.innerHTML = '<span style="font-size:18px;font-weight:700;color:#2563EB">A</span>'
            }}
          />
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Alex Morgan</div>
          <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '1px' }}>Grade 12 · Mathematics</div>
        </div>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: '12px 12px', overflowY: 'auto' }}>
        {navItems.map(({ label, icon: Icon, to }) => {
          const active = location.pathname === to
          return (
            <Link
              key={label}
              to={to}
              onClick={onClose}
              style={{ textDecoration: 'none', display: 'block', marginBottom: '4px' }}
            >
              <motion.div
                whileHover={{ x: active ? 0 : 3 }}
                transition={{ duration: 0.15 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: active ? '#3B82F6' : 'transparent',
                  color: active ? 'white' : '#6B7280',
                  fontSize: '14px',
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'background 0.2s, color 0.2s',
                }}
              >
                <Icon size={18} />
                {label}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div style={{ padding: '16px 16px 24px', borderTop: '1px solid #F3F4F6' }}>
        {/* Start New Test Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: '100%',
            padding: '11px 16px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
            color: 'white',
            fontWeight: 600,
            fontSize: '14px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '8px',
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
          }}
        >
          <Play size={15} fill="white" />
          Start New Test
        </motion.button>

        {/* Settings */}
        <Link to="/dashboard/settings" style={{ textDecoration: 'none' }} onClick={onClose}>
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.15 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '9px 14px', borderRadius: '10px',
              color: '#6B7280', fontSize: '14px', fontWeight: 500, cursor: 'pointer',
            }}
          >
            <Settings size={17} />
            Settings
          </motion.div>
        </Link>

        {/* Support */}
        <Link to="/dashboard/support" style={{ textDecoration: 'none' }} onClick={onClose}>
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.15 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '9px 14px', borderRadius: '10px',
              color: '#6B7280', fontSize: '14px', fontWeight: 500, cursor: 'pointer',
            }}
          >
            <LifeBuoy size={17} />
            Support
          </motion.div>
        </Link>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <motion.aside
        initial={{ x: -260, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="sidebar-desktop"
        style={{
          width: '260px',
          minHeight: '100vh',
          background: 'white',
          borderRight: '1px solid #E5E7EB',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
        }}
      >
        <SidebarContent location={location} onClose={() => {}} />
      </motion.aside>

      {/* ── Mobile Hamburger ── */}
      <div className="sidebar-mobile-trigger" style={{ display: 'none' }}>
        <button
          onClick={() => setMobileOpen(true)}
          style={{
            position: 'fixed', top: '16px', left: '16px', zIndex: 200,
            width: '40px', height: '40px', borderRadius: '10px',
            background: '#2563EB', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
          }}
        >
          <Menu size={20} color="white" />
        </button>
      </div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 300 }}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{
                position: 'fixed', top: 0, left: 0, bottom: 0,
                width: '260px', background: 'white', zIndex: 400,
                boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
              }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280',
                }}
              >
                <X size={20} />
              </button>
              <SidebarContent location={location} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .sidebar-desktop { display: none !important; }
          .sidebar-mobile-trigger { display: block !important; }
        }
      `}</style>
    </>
  )
}
