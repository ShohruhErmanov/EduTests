import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Is it compatible with Google Classroom?' },
  { q: 'How does the AI Proctoring work?' },
  { q: 'Can I create my own question types?' },
]

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  const answers = [
    'Yes! EduTest integrates seamlessly with Google Classroom. You can import rosters, sync assignments, and push results directly.',
    'Our AI proctoring uses computer vision and behavioral analysis to detect anomalies during exams, flagging suspicious behavior for review.',
    'Absolutely! EduTest supports 20+ question types including multiple choice, fill-in-the-blank, drag-and-drop, and open-ended responses.',
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      style={{
        background: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        marginBottom: '8px',
      }}
    >
      <button
        id={`faq-${index}`}
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 500, color: open ? '#2563EB' : '#1e293b' }}>
          {item.q}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} color={open ? '#2563EB' : '#94a3b8'} />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 20px 14px', fontSize: '13px', color: '#64748b', lineHeight: 1.6, borderTop: '1px solid #F1F5F9' }}>
              {answers[index]}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section style={{ background: '#F3F4F6', padding: '48px 0' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px' }}>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '24px' }}
        >
          Frequently Asked Questions
        </motion.h2>

        {faqs.map((faq, i) => (
          <FAQItem key={i} item={faq} index={i} />
        ))}
      </div>
    </section>
  )
}
