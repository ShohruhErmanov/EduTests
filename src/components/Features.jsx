import { motion } from 'framer-motion'
import { Shield, BarChart2, Brain } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'AI Proctoring',
    description: 'Monitor online exams using AI-powered technology to ensure integrity.',
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    icon: BarChart2,
    title: 'Student Analytics',
    description: 'Identify performance gaps and improvement opportunities with data.',
    color: '#7c3aed',
    bg: '#F5F3FF',
  },
  {
    icon: Brain,
    title: 'Adaptive Testing',
    description: 'Deliver personalized assessments based on student performance.',
    color: '#059669',
    bg: '#ECFDF5',
  },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardAnim = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Features() {
  return (
    <section id="features" style={{ background: '#F3F4F6', padding: '56px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '8px' }}
        >
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#64748b',
          }}>
            WHY EDUTEST
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.06 }}
          style={{
            textAlign: 'center',
            fontSize: '32px',
            fontWeight: 700,
            color: '#0f172a',
            marginBottom: '32px',
          }}
        >
          Powerful Tools for Academic Success
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}
          className="grid-cols-1 md:grid-cols-3"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                variants={cardAnim}
                whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.10)' }}
                style={{
                  height: '140px',
                  borderRadius: '12px',
                  background: 'white',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  transition: 'box-shadow 0.2s',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: f.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}>
                  <Icon size={18} color={f.color} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>{f.title}</div>
                <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>{f.description}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
