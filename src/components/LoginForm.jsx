import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import SocialLogin from './SocialLogin'

function InputField({ label, id, type = 'text', placeholder, icon: Icon, rightElement }) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{ marginBottom: '20px' }}>
      <label
        htmlFor={id}
        style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}
      >
        {label}
      </label>
      <motion.div
        animate={{ boxShadow: focused ? '0 0 0 3px rgba(29,78,216,0.15)' : '0 0 0 0px rgba(29,78,216,0)' }}
        transition={{ duration: 0.2 }}
        style={{
          height: '56px',
          background: '#F8FAFC',
          border: `1.5px solid ${focused ? '#1D4ED8' : '#E2E8F0'}`,
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: '10px',
          transition: 'border-color 0.2s',
        }}
      >
        <Icon size={18} color={focused ? '#1D4ED8' : '#94a3b8'} style={{ flexShrink: 0 }} />
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontSize: '15px',
            color: '#1e293b',
            fontFamily: 'inherit',
          }}
        />
        {rightElement}
      </motion.div>
    </div>
  )
}

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  return (
    <div style={{ width: '100%', maxWidth: '420px' }}>
      {/* Heading */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 700, color: '#0F172A', lineHeight: 1.1, marginBottom: '10px' }}>
          Welcome back
        </h1>
        <p style={{ fontSize: '15px', color: '#64748B', lineHeight: 1.5 }}>
          Please enter your details to sign in to your student account.
        </p>
      </div>

      {/* Email */}
      <InputField
        label="Email Address"
        id="login-email"
        type="email"
        placeholder="student@university.edu"
        icon={Mail}
      />

      {/* Password */}
      <InputField
        label="Password"
        id="login-password"
        type={showPassword ? 'text' : 'password'}
        placeholder="••••••••"
        icon={Lock}
        rightElement={
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0', display: 'flex', alignItems: 'center' }}
          >
            {showPassword
              ? <EyeOff size={16} color="#94a3b8" />
              : <Eye size={16} color="#94a3b8" />
            }
          </button>
        }
      />

      {/* Remember me + Forgot password */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input
            id="remember-me"
            type="checkbox"
            checked={remember}
            onChange={() => setRemember(!remember)}
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '4px',
              accentColor: '#1D4ED8',
              cursor: 'pointer',
            }}
          />
          <span style={{ fontSize: '14px', color: '#374151' }}>Remember me</span>
        </label>
        <a
          href="#"
          id="forgot-password"
          style={{ fontSize: '14px', color: '#1D4ED8', fontWeight: 500, textDecoration: 'none' }}
        >
          Forgot password?
        </a>
      </div>

      {/* Login Button */}
      <motion.button
        id="login-submit"
        whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(29,78,216,0.35)' }}
        whileTap={{ scale: 0.98 }}
        style={{
          width: '100%',
          height: '56px',
          background: '#1D4ED8',
          color: 'white',
          fontSize: '16px',
          fontWeight: 600,
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '24px',
          fontFamily: 'inherit',
          transition: 'box-shadow 0.2s',
        }}
      >
        Login to Portal <ArrowRight size={18} />
      </motion.button>

      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
        <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 500, whiteSpace: 'nowrap' }}>
          OR SIGN IN WITH
        </span>
        <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
      </div>

      {/* Social */}
      <SocialLogin />

      {/* Footer */}
      <p style={{ textAlign: 'center', fontSize: '14px', color: '#64748b', marginTop: '24px' }}>
        Don&apos;t have an account?{' '}
        <a href="#" style={{ color: '#1D4ED8', fontWeight: 600, textDecoration: 'none' }}>
          Register your school
        </a>
      </p>
    </div>
  )
}
