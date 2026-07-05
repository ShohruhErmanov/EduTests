import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    stars: 5,
    text: "EduTest completely transformed how we assess our students. The AI proctoring feature has saved us countless hours and the analytics are outstanding.",
    name: 'Dr. Sarah Mitchell',
    role: 'Head of Mathematics',
    initials: 'SM',
    color: '#2563EB',
  },
  {
    stars: 5,
    text: "Since adopting EduTest, our student performance improved by 23%. The adaptive testing adapts perfectly to every student's level. Highly recommend!",
    name: 'James Okafor',
    role: 'School Principal',
    initials: 'JO',
    color: '#7c3aed',
  },
  {
    stars: 5,
    text: "The ranking and analytics dashboards give me a clear picture of every student. I can now intervene early when a student is struggling.",
    name: 'Emily Zhang',
    role: 'Math Teacher',
    initials: 'EZ',
    color: '#059669',
  },
]

export default function Testimonials() {
  return (
    <section style={{ background: '#F3F4F6', padding: '48px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '24px' }}
        >
          Loved by Educators Worldwide
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 350px)', gap: '16px', justifyContent: 'center' }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(0,0,0,0.10)' }}
              style={{
                width: '350px',
                height: '180px',
                background: 'white',
                borderRadius: '12px',
                padding: '16px 18px',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'box-shadow 0.2s',
                cursor: 'default',
                overflow: 'hidden',
              }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                ))}
              </div>

              {/* Text */}
              <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.55, flex: 1, overflow: 'hidden' }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #F1F5F9' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: t.color,
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>{t.name}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
