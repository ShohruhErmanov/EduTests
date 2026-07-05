import { motion } from 'framer-motion'

/* Inline SVG icons for Google and Telegram (no invalid lucide imports) */
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.909-2.258c-.806.54-1.836.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853" />
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#229ED9">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.829.941z"/>
    </svg>
  )
}

export default function SocialLogin() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
      {/* Google */}
      <motion.button
        whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }}
        whileTap={{ scale: 0.97 }}
        style={{
          height: '56px',
          border: '1px solid #DCE3ED',
          borderRadius: '12px',
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontSize: '14px',
          fontWeight: 500,
          color: '#374151',
          cursor: 'pointer',
          transition: 'box-shadow 0.2s',
        }}
      >
        <GoogleIcon />
        Google
      </motion.button>

      {/* Telegram */}
      <motion.button
        whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(34,158,217,0.20)' }}
        whileTap={{ scale: 0.97 }}
        style={{
          height: '56px',
          border: '1px solid #DCE3ED',
          borderRadius: '12px',
          background: '#EFF8FF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontSize: '14px',
          fontWeight: 500,
          color: '#229ED9',
          cursor: 'pointer',
          transition: 'box-shadow 0.2s',
        }}
      >
        <TelegramIcon />
        Telegram
      </motion.button>
    </div>
  )
}
