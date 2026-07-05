import { motion } from 'framer-motion'
import { Bot, ArrowRight } from 'lucide-react'

export default function AIInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      style={{
        background: '#EFF6FF',
        border: '1px solid #BFDBFE',
        borderRadius: '16px',
        padding: '22px 24px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(37,99,235,0.25)',
        }}>
          <Bot size={18} color="white" />
        </div>
        <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1E40AF' }}>
          AI Performance Insights
        </h3>
      </div>

      {/* Description */}
      <p style={{ fontSize: '14px', color: '#374151', lineHeight: 1.65, marginBottom: '14px' }}>
        Your{' '}
        <span style={{ color: '#2563EB', fontWeight: 600 }}>Algebra</span>{' '}
        performance is excellent with a{' '}
        <span style={{ color: '#2563EB', fontWeight: 600 }}>92% average score</span>.{' '}
        <span style={{ color: '#EA580C', fontWeight: 600 }}>Calculus</span>{' '}
        remains your weakest subject. Focus on advanced differentiation and integration
        topics to improve overall performance.
      </p>

      {/* CTA Link */}
      <motion.a
        href="#"
        whileHover={{ x: 3 }}
        transition={{ duration: 0.15 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: '#2563EB',
          fontSize: '13px',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        View Study Recommendations
        <ArrowRight size={14} />
      </motion.a>
    </motion.div>
  )
}
