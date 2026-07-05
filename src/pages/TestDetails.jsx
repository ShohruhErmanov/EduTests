import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, ArrowRight, ChevronLeft, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { ALL_TESTS } from '../data/tests'
import TestInfoCard from '../components/TestInfoCard'
import ExaminationRules from '../components/ExaminationRules'

/* ─── Inline Navbar (public, no sidebar) ─── */
function PublicNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      style={{
        position: 'sticky', top: 0, zIndex: 100, height: '72px',
        background: 'white',
        borderBottom: scrolled ? '1px solid #E5E7EB' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 8px rgba(0,0,0,0.06)' : 'none',
        transition: 'box-shadow 0.2s, border-color 0.2s',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div style={{
        maxWidth: '1280px', margin: '0 auto', height: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div style={{
            width: '30px', height: '30px', borderRadius: '8px',
            background: '#2563EB',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <GraduationCap size={16} color="white" />
          </div>
          <span style={{ fontSize: '17px', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em' }}>
            EduTest
          </span>
        </Link>

        {/* Center links */}
        <div className="td-nav-links" style={{ display: 'flex', gap: '32px' }}>
          {['How it Works', 'Resources', 'For Schools'].map((l) => (
            <a key={l} href="#" style={{
              fontSize: '14px', fontWeight: 500, color: '#4B5563',
              textDecoration: 'none', transition: 'color 0.15s',
            }}
              onMouseEnter={e => e.target.style.color = '#2563EB'}
              onMouseLeave={e => e.target.style.color = '#4B5563'}
            >{l}</a>
          ))}
        </div>

        {/* Right buttons */}
        <div className="td-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link to="/login" style={{
            fontSize: '14px', fontWeight: 500, color: '#4B5563',
            textDecoration: 'none', padding: '8px 14px',
            borderRadius: '10px', transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Login
          </Link>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/register" style={{
              fontSize: '14px', fontWeight: 600, color: 'white',
              textDecoration: 'none', padding: '9px 20px',
              borderRadius: '10px', background: '#2563EB',
              boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
            }}>
              Register
            </Link>
          </motion.div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="td-hamburger"
          onClick={() => setMenuOpen(o => !o)}
          style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', padding: '4px', color: '#374151',
          }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          background: 'white', borderTop: '1px solid #F3F4F6',
          padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '12px',
        }}>
          {['How it Works', 'Resources', 'For Schools'].map((l) => (
            <a key={l} href="#" style={{ fontSize: '14px', fontWeight: 500, color: '#374151', textDecoration: 'none' }}>{l}</a>
          ))}
          <Link to="/login" style={{ fontSize: '14px', fontWeight: 500, color: '#374151', textDecoration: 'none' }}>Login</Link>
          <Link to="/register" style={{
            fontSize: '14px', fontWeight: 600, color: 'white', textDecoration: 'none',
            background: '#2563EB', padding: '10px 16px', borderRadius: '10px', textAlign: 'center',
          }}>Register</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .td-nav-links { display: none !important; }
          .td-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}

/* ─── Inline Footer ─── */
function PublicFooter() {
  const links = ['Privacy Policy', 'Terms of Service', 'Contact Support', 'API Documentation']
  return (
    <footer style={{
      background: 'white', borderTop: '1px solid #E5E7EB',
      padding: '32px 24px 24px',
      fontFamily: 'Inter, sans-serif',
      marginTop: '64px',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 800, fontSize: '16px', color: '#111827', marginBottom: '12px', letterSpacing: '-0.01em' }}>
          EduTest{' '}
          <span style={{ color: '#2563EB' }}>Mathematics</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '6px 24px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {links.map((l) => (
            <a key={l} href="#" style={{
              fontSize: '12px', color: '#6B7280', textDecoration: 'none',
              transition: 'color 0.15s',
            }}
              onMouseEnter={e => e.target.style.color = '#2563EB'}
              onMouseLeave={e => e.target.style.color = '#6B7280'}
            >{l}</a>
          ))}
        </div>

        <p style={{ fontSize: '11px', color: '#9CA3AF', margin: 0 }}>
          © 2024 EduTest Mathematics. Empowering academic excellence through data.
        </p>
      </div>
    </footer>
  )
}

/* ─── Main TestDetails Page ─── */
export default function TestDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const test = ALL_TESTS.find((t) => t.id === Number(id))

  /* 404 fallback */
  if (!test) {
    return (
      <div style={{
        minHeight: '100vh', background: '#EEF5FF',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Inter, sans-serif', gap: '16px',
      }}>
        <div style={{ fontSize: '48px' }}>📋</div>
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#111827' }}>Test not found</h2>
        <p style={{ color: '#6B7280', fontSize: '14px' }}>The test you are looking for does not exist.</p>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/dashboard/tests')}
          style={{
            padding: '10px 24px', background: '#2563EB', color: 'white',
            border: 'none', borderRadius: '10px', fontWeight: 600, cursor: 'pointer', fontSize: '14px',
          }}
        >
          Back to Tests
        </motion.button>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#EEF5FF', fontFamily: 'Inter, sans-serif' }}>
      <PublicNavbar />

      {/* Page content */}
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '56px 24px 80px' }}>

        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          style={{ marginBottom: '28px' }}
        >
          <button
            onClick={() => navigate('/dashboard/tests')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: '13px', fontWeight: 600, color: '#2563EB',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <ChevronLeft size={16} />
            Available Tests
          </button>
        </motion.div>

        {/* ─── Main Card ─── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '44px 40px 36px',
            boxShadow: '0 10px 40px rgba(0,0,0,.08)',
          }}
          className="test-details-card"
        >
          {/* Subject badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
            <span style={{
              background: '#DBEAFE', color: '#2563EB',
              padding: '7px 18px', borderRadius: '999px',
              fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em',
              display: 'inline-flex', alignItems: 'center', gap: '6px',
            }}>
              <GraduationCap size={12} />
              {test.track}
            </span>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: '34px', fontWeight: 800, color: '#1F2937',
            textAlign: 'center', letterSpacing: '-0.025em',
            lineHeight: 1.2, margin: '0 0 14px',
          }}>
            {test.title}
          </h1>

          {/* Description */}
          <p style={{
            textAlign: 'center', color: '#6B7280', fontSize: '14px',
            lineHeight: 1.65, maxWidth: '520px', margin: '0 auto 32px',
          }}>
            {test.description}
          </p>

          {/* Divider */}
          <div style={{ height: '1px', background: '#F3F4F6', marginBottom: '28px' }} />

          {/* Info cards grid */}
          <div style={{ marginBottom: '32px' }}>
            <TestInfoCard test={test} />
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: '#F3F4F6', marginBottom: '28px' }} />

          {/* Examination rules */}
          <div style={{ marginBottom: '32px' }}>
            <ExaminationRules />
          </div>

          {/* Start Test button */}
          <motion.button
            id={`start-test-${test.id}`}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 28px rgba(37,99,235,0.38)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/exam/${test.id}`)}
            style={{
              width: '100%', height: '56px',
              background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 60%, #3B82F6 100%)',
              color: 'white', border: 'none', borderRadius: '12px',
              fontSize: '16px', fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 4px 18px rgba(37,99,235,0.35)',
              transition: 'box-shadow 0.2s',
              marginBottom: '16px',
            }}
          >
            Start Test
            <ArrowRight size={18} />
          </motion.button>

          {/* Back link */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => navigate('/dashboard/tests')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '14px', fontWeight: 600, color: '#2563EB',
                fontFamily: 'Inter, sans-serif', padding: '4px',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Back to List
            </button>
          </div>

          {/* Preview image */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ marginTop: '28px' }}
          >
            <img
              src="/exam-preview.png"
              alt="Student taking online mathematics examination"
              style={{
                width: '100%', height: '180px', objectFit: 'cover',
                borderRadius: '16px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.10)',
                display: 'block',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      <PublicFooter />

      <style>{`
        @media (max-width: 640px) {
          .test-details-card {
            padding: 28px 20px 24px !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </div>
  )
}
