import { motion } from 'framer-motion'

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
)

const TelegramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#29B6F6" />
    <path
      d="M17.707 7.293l-2.121 10.01c-.16.717-.577.896-1.168.557l-3.232-2.38-1.56 1.5c-.172.172-.316.316-.649.316l.232-3.292 5.988-5.408c.26-.232-.056-.361-.404-.129L6.11 13.854l-3.174-.99c-.69-.216-.703-.69.145-.99l12.384-4.776c.574-.208 1.077.125.896.99l-.654-.795z"
      fill="white"
    />
  </svg>
)

const socialButtons = [
  { id: 'google', label: 'Google', Icon: GoogleIcon },
  { id: 'telegram', label: 'Telegram', Icon: TelegramIcon },
]

export default function SocialRegister() {
  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      {socialButtons.map(({ id, label, Icon }) => (
        <motion.button
          key={id}
          id={`social-btn-${id}`}
          whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }}
          whileTap={{ scale: 0.98 }}
          style={{
            flex: 1,
            height: '52px',
            borderRadius: '12px',
            border: '1px solid #E5E7EB',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: 600,
            color: '#374151',
            fontFamily: 'Inter, sans-serif',
            transition: 'all 0.2s ease',
          }}
        >
          <Icon />
          {label}
        </motion.button>
      ))}
    </div>
  )
}
