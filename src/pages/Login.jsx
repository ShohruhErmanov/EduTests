import { motion } from 'framer-motion'
import FeatureCard from '../components/FeatureCard'
import LoginForm from '../components/LoginForm'

export default function Login() {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* ── LEFT PANEL ── */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          width: '50%',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0F4CFF 0%, #2B6BFF 50%, #8EB7FF 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="login-left"
      >
        {/* Decorative blobs */}
        <div style={{
          position: 'absolute', width: '300px', height: '300px',
          borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          top: '-80px', right: '-80px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: '200px', height: '200px',
          borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
          bottom: '-60px', left: '-60px', pointerEvents: 'none',
        }} />

        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontSize: '64px',
            fontWeight: 800,
            color: 'white',
            marginBottom: '16px',
            textAlign: 'center',
            lineHeight: 1,
          }}
        >
          EduTest
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontSize: '20px',
            color: 'rgba(255,255,255,0.9)',
            textAlign: 'center',
            maxWidth: '380px',
            lineHeight: 1.5,
            marginBottom: '36px',
          }}
        >
          Master Mathematics with the world&apos;s most advanced assessment platform.
        </motion.p>

        {/* Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          <FeatureCard />
        </motion.div>
      </motion.div>

      {/* ── RIGHT PANEL ── */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          width: '50%',
          minHeight: '100vh',
          background: '#F8FAFC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 40px',
        }}
        className="login-right"
      >
        <LoginForm />
      </motion.div>

      {/* ── Mobile / Responsive styles ── */}
      <style>{`
        @media (max-width: 768px) {
          .login-left {
            width: 100% !important;
            min-height: auto !important;
            padding: 48px 24px 40px !important;
          }
          .login-right {
            width: 100% !important;
            min-height: auto !important;
            padding: 40px 24px 48px !important;
          }
          div[style*="display: flex; min-height: 100vh"] {
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  )
}
