import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import FeatureList from '../components/FeatureList'
import RegisterForm from '../components/RegisterForm'

/* ─── floating animation ─── */
const float = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function Register() {
  return (
    <>
      {/* Spin keyframe injected once */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .register-layout { flex-direction: column !important; }
          .register-left  { min-height: auto !important; padding: 40px 24px !important; }
          .register-right { min-height: auto !important; padding: 40px 24px !important; }
          .form-grid { grid-template-columns: 1fr !important; }
          .student-card { width: 100% !important; max-width: 340px !important; }
          .badge { display: none !important; }
        }
      `}</style>

      <div
        className="register-layout"
        style={{
          display: 'flex',
          minHeight: '100vh',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* ════════════════ LEFT PANEL ════════════════ */}
        <motion.div
          className="register-left"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            width: '50%',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 50%, #60A5FA 100%)',
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative blobs */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.07)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-60px',
              left: '-60px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)',
              pointerEvents: 'none',
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h1
              style={{
                fontSize: '52px',
                fontWeight: 800,
                color: 'white',
                lineHeight: 1,
                marginBottom: '20px',
                letterSpacing: '-0.02em',
              }}
            >
              EduTest
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{
              fontSize: '18px',
              lineHeight: 1.8,
              color: 'rgba(255,255,255,0.95)',
              maxWidth: '380px',
              marginBottom: '36px',
            }}
          >
            Create your account and start mastering mathematics with intelligent
            assessments and personalized learning paths.
          </motion.p>

          {/* Image Card */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <motion.div
              variants={float}
              animate="animate"
              className="student-card"
              style={{
                width: '420px',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '24px',
                padding: '20px',
                border: '1px solid rgba(255,255,255,0.22)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
              }}
            >
              <img
                src="/student.png"
                alt="Student learning mathematics on a tablet"
                style={{
                  width: '100%',
                  height: '240px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  display: 'block',
                }}
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              style={{
                position: 'absolute',
                top: '16px',
                right: '-10px',
                background: 'rgba(255,255,255,0.22)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '14px 18px',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="#FBBF24" color="#FBBF24" />
                <span
                  style={{
                    color: 'white',
                    fontSize: '13px',
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  Top Rated 2024
                </span>
              </div>
              <p
                style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '12px',
                  marginTop: '4px',
                  fontWeight: 500,
                }}
              >
                By Educators
              </p>
            </motion.div>
          </div>

          {/* Feature list */}
          <FeatureList />
        </motion.div>

        {/* ════════════════ RIGHT PANEL ════════════════ */}
        <motion.div
          className="register-right"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            width: '50%',
            minHeight: '100vh',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 56px',
          }}
        >
          <div style={{ width: '100%', maxWidth: '480px' }}>
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              style={{ marginBottom: '32px' }}
            >
              <h2
                style={{
                  fontSize: '42px',
                  fontWeight: 700,
                  color: '#111827',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  marginBottom: '10px',
                }}
              >
                Create Account
              </h2>
              <p style={{ color: '#6B7280', fontSize: '16px', lineHeight: 1.5 }}>
                Please enter your details to create your{' '}
                <span style={{ color: '#2563EB', fontWeight: 600 }}>EduTest</span>{' '}
                account.
              </p>
            </motion.div>

            {/* Form */}
            <RegisterForm />
          </div>
        </motion.div>
      </div>
    </>
  )
}
