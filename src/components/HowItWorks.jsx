import { motion } from 'framer-motion'

const steps = [
  { n: '1', title: 'Create Your Test', desc: 'Design assessments within minutes using our intuitive test builder. Add questions, set timers, and configure rules.' },
  { n: '2', title: 'Deploy Securely', desc: 'Share exams with confidence using AI proctoring and tamper-proof delivery to students anywhere.' },
  { n: '3', title: 'Analyze Results', desc: 'Gain actionable insights instantly with detailed analytics, auto-generated reports, and ranking data.' },
]

/* Teacher + Dashboard illustration as pure SVG/CSS */
function TeacherIllustration() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Background blob */}
      <div style={{
        position: 'absolute', width: '260px', height: '260px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)',
        top: '10px', right: '20px',
        zIndex: 0,
      }} />

      {/* Dashboard card */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '10px',
        width: '220px',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
        padding: '12px',
        zIndex: 2,
      }}>
        <div style={{ fontSize: '10px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Student Performance</div>
        {/* Bar chart */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '50px', marginBottom: '6px' }}>
          {[55,72,60,85,68,92,78,88].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              style={{
                flex: 1,
                background: i === 5 ? '#2563EB' : `rgba(37,99,235,${0.25 + i * 0.07})`,
                borderRadius: '2px 2px 0 0',
                alignSelf: 'flex-end',
              }}
            />
          ))}
        </div>
        {/* Progress bars */}
        {[['Mathematics','88%','#2563EB'],['Science','74%','#7c3aed'],['English','91%','#059669']].map(([s,p,c]) => (
          <div key={s} style={{ marginBottom: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
              <span style={{ fontSize: '8px', color: '#64748b' }}>{s}</span>
              <span style={{ fontSize: '8px', fontWeight: 700, color: '#1e293b' }}>{p}</span>
            </div>
            <div style={{ height: '3px', background: '#f1f5f9', borderRadius: '2px' }}>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: p }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ height: '100%', background: c, borderRadius: '2px' }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Teacher figure (SVG person) */}
      <svg
        viewBox="0 0 120 200"
        style={{ width: '110px', height: '180px', position: 'absolute', left: '30px', bottom: '10px', zIndex: 3 }}
      >
        {/* Body */}
        <ellipse cx="60" cy="175" rx="30" ry="10" fill="#dbeafe" opacity="0.4" />
        {/* Legs */}
        <rect x="48" y="135" width="10" height="40" rx="5" fill="#1e40af" />
        <rect x="62" y="135" width="10" height="40" rx="5" fill="#1e40af" />
        {/* Torso */}
        <rect x="38" y="80" width="44" height="60" rx="10" fill="#2563EB" />
        {/* Collar */}
        <path d="M55 80 L60 90 L65 80" stroke="white" strokeWidth="2" fill="none" />
        {/* Arms */}
        <rect x="20" y="82" width="18" height="8" rx="4" fill="#2563EB" transform="rotate(-10 20 86)" />
        <rect x="82" y="82" width="18" height="8" rx="4" fill="#2563EB" transform="rotate(15 82 86)" />
        {/* Hands */}
        <circle cx="18" cy="92" r="6" fill="#fbbf24" />
        <circle cx="102" cy="94" r="6" fill="#fbbf24" />
        {/* Head */}
        <circle cx="60" cy="58" r="22" fill="#fbbf24" />
        {/* Hair */}
        <ellipse cx="60" cy="38" rx="22" ry="8" fill="#1e293b" />
        {/* Eyes */}
        <circle cx="53" cy="57" r="3" fill="white" />
        <circle cx="67" cy="57" r="3" fill="white" />
        <circle cx="54" cy="58" r="1.5" fill="#1e293b" />
        <circle cx="68" cy="58" r="1.5" fill="#1e293b" />
        {/* Smile */}
        <path d="M53 66 Q60 72 67 66" stroke="#92400e" strokeWidth="1.5" fill="none" />
        {/* Pointing stick */}
        <line x1="102" y1="94" x2="140" y2="60" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section id="schools" style={{ background: 'white', padding: '48px 0', minHeight: '320px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ fontSize: '28px', fontWeight: 700, color: '#0f172a', marginBottom: '32px' }}
        >
          The 3-Step Path to Better Results
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
          {/* Left: steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
              >
                {/* Step number circle */}
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#2563EB',
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px',
                }}>
                  {s.n}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>{s.title}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <TeacherIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
