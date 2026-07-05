import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Mail, Phone, Calendar, MapPin, Globe, Save } from 'lucide-react'

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Invalid phone number'),
  dob: z.string().min(1, 'Date of birth is required'),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
})

function FormField({ icon: Icon, label, id, register, error, type = 'text', placeholder }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label htmlFor={id} style={{ fontSize: '12px', fontWeight: 600, color: '#374151', letterSpacing: '0.02em' }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <Icon
          size={15}
          style={{
            position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)',
            color: '#9CA3AF', pointerEvents: 'none',
          }}
        />
        <motion.input
          id={id}
          type={type}
          placeholder={placeholder}
          {...register}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.15 }}
          style={{
            width: '100%',
            height: '48px',
            paddingLeft: '38px',
            paddingRight: '14px',
            background: '#F9FAFB',
            border: error ? '1.5px solid #EF4444' : '1.5px solid #E5E7EB',
            borderRadius: '12px',
            fontSize: '14px',
            color: '#111827',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            fontFamily: 'Inter, sans-serif',
          }}
          onFocus={e => {
            e.target.style.borderColor = '#2563EB'
            e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)'
            e.target.style.background = 'white'
          }}
          onBlur={e => {
            e.target.style.borderColor = error ? '#EF4444' : '#E5E7EB'
            e.target.style.boxShadow = 'none'
            e.target.style.background = '#F9FAFB'
          }}
        />
      </div>
      {error && <span style={{ fontSize: '11px', color: '#EF4444', marginTop: '2px' }}>{error.message}</span>}
    </div>
  )
}

export default function PersonalInformation() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: 'Alex Morgan',
      email: 'alex.morgan@student.edu',
      phone: '+1 (555) 123-4567',
      dob: '2006-04-15',
      city: 'San Francisco',
      country: 'United States',
    },
  })

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 800))
    console.log('Profile updated:', data)
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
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
          <User size={16} color="#2563EB" />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Personal Information</h3>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}
          className="personal-info-grid"
        >
          <FormField icon={User} label="Full Name" id="fullName" register={register('fullName')} error={errors.fullName} placeholder="Alex Morgan" />
          <FormField icon={Mail} label="Email Address" id="email" register={register('email')} error={errors.email} placeholder="alex.morgan@student.edu" />
          <FormField icon={Phone} label="Phone Number" id="phone" register={register('phone')} error={errors.phone} placeholder="+1 (555) 123-4567" />
          <FormField icon={Calendar} label="Date of Birth" id="dob" type="date" register={register('dob')} error={errors.dob} />
          <FormField icon={MapPin} label="City" id="city" register={register('city')} error={errors.city} placeholder="San Francisco" />
          <FormField icon={Globe} label="Country" id="country" register={register('country')} error={errors.country} placeholder="United States" />
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.03, boxShadow: '0 6px 20px rgba(37,99,235,0.35)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '11px 22px',
              background: isSubmitting ? '#93C5FD' : 'linear-gradient(135deg,#2563EB,#3B82F6)',
              color: 'white',
              fontWeight: 600,
              fontSize: '14px',
              border: 'none',
              borderRadius: '12px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
              transition: 'background 0.2s',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <Save size={15} />
            {isSubmitting ? 'Saving…' : 'Save Changes'}
          </motion.button>
        </div>
      </form>

      <style>{`
        @media (max-width: 640px) {
          .personal-info-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
