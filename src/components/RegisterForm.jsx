import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  School,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react'
import SocialRegister from './SocialRegister'

const inputStyle = {
  width: '100%',
  height: '56px',
  background: '#F8FAFC',
  border: '1.5px solid #E5E7EB',
  borderRadius: '12px',
  paddingLeft: '48px',
  paddingRight: '16px',
  fontSize: '15px',
  color: '#111827',
  fontFamily: 'Inter, sans-serif',
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
}

const labelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: 600,
  color: '#374151',
  marginBottom: '6px',
  fontFamily: 'Inter, sans-serif',
}

function InputField({
  label,
  placeholder,
  icon: Icon,
  type = 'text',
  id,
  value,
  onChange,
  rightElement,
  error,
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <Icon
          size={18}
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: focused ? '#2563EB' : '#9CA3AF',
            transition: 'color 0.2s ease',
            pointerEvents: 'none',
          }}
        />
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            ...inputStyle,
            borderColor: error ? '#EF4444' : focused ? '#2563EB' : '#E5E7EB',
            boxShadow: error
              ? '0 0 0 3px rgba(239,68,68,0.12)'
              : focused
              ? '0 0 0 3px rgba(37,99,235,0.15)'
              : 'none',
            paddingRight: rightElement ? '44px' : '16px',
          }}
        />
        {rightElement && (
          <div
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>
          {error}
        </p>
      )}
    </div>
  )
}

function PasswordField({ label, id, icon: Icon, placeholder, value, onChange, error }) {
  const [show, setShow] = useState(false)

  return (
    <InputField
      label={label}
      id={id}
      placeholder={placeholder}
      icon={Icon}
      type={show ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      error={error}
      rightElement={
        <button
          type="button"
          onClick={() => setShow(!show)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            color: '#9CA3AF',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  )
}

export default function RegisterForm() {
  const [form, setForm] = useState({
    fullName: '',
    schoolName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.schoolName.trim()) errs.schoolName = 'School name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    if (!form.terms) errs.terms = 'You must accept the terms'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    alert('Account created successfully!')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
    >
      {/* 2-col grid: Full Name + School Name */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
        }}
        className="form-grid"
      >
        <InputField
          label="Full Name"
          id="full-name"
          placeholder="John Doe"
          icon={User}
          value={form.fullName}
          onChange={set('fullName')}
          error={errors.fullName}
        />
        <InputField
          label="School Name"
          id="school-name"
          placeholder="Springfield High"
          icon={School}
          value={form.schoolName}
          onChange={set('schoolName')}
          error={errors.schoolName}
        />
      </motion.div>

      {/* Email */}
      <motion.div variants={itemVariants}>
        <InputField
          label="Email Address"
          id="email"
          placeholder="john.doe@example.com"
          icon={Mail}
          type="email"
          value={form.email}
          onChange={set('email')}
          error={errors.email}
        />
      </motion.div>

      {/* Phone */}
      <motion.div variants={itemVariants}>
        <InputField
          label="Phone Number"
          id="phone"
          placeholder="+1 (555) 000-0000"
          icon={Phone}
          type="tel"
          value={form.phone}
          onChange={set('phone')}
          error={errors.phone}
        />
      </motion.div>

      {/* Password + Confirm Password */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
        }}
        className="form-grid"
      >
        <PasswordField
          label="Password"
          id="password"
          placeholder="••••••••"
          icon={Lock}
          value={form.password}
          onChange={set('password')}
          error={errors.password}
        />
        <PasswordField
          label="Confirm Password"
          id="confirm-password"
          placeholder="••••••••"
          icon={ShieldCheck}
          value={form.confirmPassword}
          onChange={set('confirmPassword')}
          error={errors.confirmPassword}
        />
      </motion.div>

      {/* Terms */}
      <motion.div
        variants={itemVariants}
        style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}
      >
        <input
          id="terms-checkbox"
          type="checkbox"
          checked={form.terms}
          onChange={set('terms')}
          style={{
            width: '16px',
            height: '16px',
            marginTop: '2px',
            accentColor: '#2563EB',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        />
        <label
          htmlFor="terms-checkbox"
          style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.5, cursor: 'pointer' }}
        >
          I agree to the{' '}
          <a href="#" style={{ color: '#2563EB', textDecoration: 'none', fontWeight: 500 }}>
            Terms &amp; Conditions
          </a>{' '}
          and{' '}
          <a href="#" style={{ color: '#2563EB', textDecoration: 'none', fontWeight: 500 }}>
            Privacy Policy
          </a>
          .
        </label>
      </motion.div>
      {errors.terms && (
        <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '-12px' }}>{errors.terms}</p>
      )}

      {/* Submit */}
      <motion.div variants={itemVariants}>
        <motion.button
          id="create-account-btn"
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          style={{
            width: '100%',
            height: '56px',
            background: loading
              ? '#93C5FD'
              : 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
            color: 'white',
            fontWeight: 700,
            fontSize: '16px',
            borderRadius: '12px',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.01em',
            boxShadow: loading ? 'none' : '0 4px 20px rgba(37,99,235,0.35)',
            transition: 'background 0.3s ease, box-shadow 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          {loading ? (
            <>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ animation: 'spin 1s linear infinite' }}
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Creating account…
            </>
          ) : (
            'Create Account →'
          )}
        </motion.button>
      </motion.div>

      {/* Divider */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
        <span style={{ fontSize: '13px', color: '#9CA3AF', fontWeight: 500, whiteSpace: 'nowrap' }}>
          OR SIGN UP WITH
        </span>
        <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
      </motion.div>

      {/* Social */}
      <motion.div variants={itemVariants}>
        <SocialRegister />
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={itemVariants}
        style={{ textAlign: 'center', fontSize: '14px', color: '#6B7280' }}
      >
        Already have an account?{' '}
        <a
          href="/login"
          style={{ color: '#2563EB', fontWeight: 600, textDecoration: 'none' }}
        >
          Login to your account
        </a>
      </motion.div>
    </motion.form>
  )
}
