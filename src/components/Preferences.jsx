import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Bell, BarChart2, Globe } from 'lucide-react'

function Toggle({ enabled, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.95 }}
      style={{
        width: '44px',
        height: '24px',
        borderRadius: '12px',
        background: enabled ? '#2563EB' : '#E5E7EB',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        flexShrink: 0,
        transition: 'background 0.25s ease',
      }}
    >
      <motion.span
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          position: 'absolute',
          top: '2px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'white',
          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
          display: 'block',
        }}
      />
    </motion.button>
  )
}

export default function Preferences() {
  const [emailReminders, setEmailReminders] = useState(true)
  const [weeklyReports, setWeeklyReports] = useState(false)
  const [language, setLanguage] = useState('en-US')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
      style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,.05)',
        padding: '24px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Settings size={16} color="#2563EB" />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Preferences
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {/* Email Reminders */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 0', borderBottom: '1px solid #F3F4F6',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Bell size={16} color="#2563EB" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>
                Email Reminders
              </div>
              <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>
                Receive alerts before new tests
              </div>
            </div>
          </div>
          <Toggle enabled={emailReminders} onToggle={() => setEmailReminders(v => !v)} />
        </div>

        {/* Weekly Reports */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 0', borderBottom: '1px solid #F3F4F6',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <BarChart2 size={16} color="#8B5CF6" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>
                Weekly Reports
              </div>
              <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>
                Email summary of performance
              </div>
            </div>
          </div>
          <Toggle enabled={weeklyReports} onToggle={() => setWeeklyReports(v => !v)} />
        </div>

        {/* Language */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Globe size={16} color="#10B981" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>Language</div>
              <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>
                Choose your preferred language
              </div>
            </div>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              padding: '7px 12px',
              borderRadius: '10px',
              border: '1.5px solid #E5E7EB',
              fontSize: '13px',
              color: '#374151',
              fontWeight: 600,
              background: 'white',
              cursor: 'pointer',
              outline: 'none',
              fontFamily: 'Inter, sans-serif',
            }}
            onFocus={e => { e.target.style.borderColor = '#2563EB'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
            onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
          >
            <option value="en-US">English (US)</option>
            <option value="en-GB">English (UK)</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
      </div>
    </motion.div>
  )
}
