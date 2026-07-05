import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { display: '500K+', label: 'Assessments Completed', num: 500 },
  { display: '99.9%', label: 'Platform Reliability', num: 99.9 },
  { display: '1,200', label: 'Schools Using EduTest', num: 1200 },
  { display: '24/7', label: 'Support Availability', num: 24 },
]

function CountUp({ stat, active }) {
  const [val, setVal] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    if (!active || done.current) return
    done.current = true
    const end = stat.num
    const duration = 1600
    const steps = 50
    let step = 0
    const timer = setInterval(() => {
      step++
      setVal(Math.min(end * (step / steps), end))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [active, stat.num])

  if (!active) return <span>0</span>

  // Format based on display string
  const d = stat.display
  if (d.includes('K+')) return <span>{Math.round(val)}K+</span>
  if (d.includes('%')) return <span>{val.toFixed(1)}%</span>
  if (d.includes(',')) return <span>{Math.round(val).toLocaleString()}</span>
  if (d.includes('/7')) return <span>{Math.round(val)}/7</span>
  return <span>{Math.round(val)}</span>
}

export default function Statistics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section ref={ref} style={{ height: '100px', background: '#2563EB', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0' }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              style={{ textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}
            >
              <div style={{ fontSize: '28px', fontWeight: 800, color: 'white', lineHeight: 1.1 }}>
                <CountUp stat={s} active={inView} />
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', marginTop: '4px', fontWeight: 400 }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
