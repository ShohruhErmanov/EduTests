import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

/* ── iMac SVG Illustration ── */
function IMacMockup() {
  return (
    <div className="flex flex-col items-center">
      {/* Monitor */}
      <div
        style={{
          width: '620px',
          maxWidth: '100%',
          background: 'linear-gradient(135deg, #c8cdd6 0%, #e8eaed 40%, #c8cdd6 100%)',
          borderRadius: '16px 16px 0 0',
          padding: '10px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          position: 'relative',
        }}
      >
        {/* Camera dot */}
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#9ca3af', margin: '0 auto 6px' }} />
        {/* Screen bezel */}
        <div
          style={{
            background: '#1a1a2e',
            borderRadius: '8px',
            overflow: 'hidden',
            aspectRatio: '16/10',
            position: 'relative',
          }}
        >
          {/* Screen content: Dashboard */}
          <div style={{ background: '#f0f4ff', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Dashboard top bar */}
            <div style={{ background: '#1e3a8a', padding: '6px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }} />
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['Dashboard','Analytics','Reports','Settings'].map(t => (
                  <span key={t} style={{ color: '#93c5fd', fontSize: '7px', fontWeight: 500 }}>{t}</span>
                ))}
              </div>
              <div style={{ width: '50px', height: '12px', background: '#2563EB', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontSize: '6px', fontWeight: 700 }}>+ New Test</span>
              </div>
            </div>

            {/* Dashboard body */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              {/* Left sidebar */}
              <div style={{ width: '60px', background: '#1e3a8a', padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center' }}>
                {['📊','👥','📝','⚙️'].map((icon, i) => (
                  <div key={i} style={{ width: '28px', height: '24px', borderRadius: '6px', background: i===0 ? '#3b82f6' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                    {icon}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, padding: '8px', display: 'flex', flexDirection: 'column', gap: '6px', background: '#f8faff' }}>
                {/* Stat cards row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px' }}>
                  {[
                    { label: 'Students', val: '2,847', color: '#2563EB', delta: '+12%' },
                    { label: 'Avg Score', val: '87.4%', color: '#059669', delta: '+3.2%' },
                    { label: 'Tests', val: '14,203', color: '#7c3aed', delta: '+8%' },
                    { label: 'Pass Rate', val: '94.1%', color: '#d97706', delta: '+1.8%' },
                  ].map(s => (
                    <div key={s.label} style={{ background: 'white', borderRadius: '6px', padding: '5px 6px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: s.color }}>{s.val}</div>
                      <div style={{ fontSize: '6px', color: '#64748b', marginTop: '1px' }}>{s.label}</div>
                      <div style={{ fontSize: '6px', color: '#22c55e', fontWeight: 600 }}>{s.delta}</div>
                    </div>
                  ))}
                </div>

                {/* Charts row */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '5px', flex: 1 }}>
                  {/* Bar chart */}
                  <div style={{ background: 'white', borderRadius: '6px', padding: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                    <div style={{ fontSize: '7px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>Performance Overview</div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '55px', paddingTop: '4px' }}>
                      {[65,82,58,91,74,88,95,70,85,78,92,88].map((h, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', height: '100%', justifyContent: 'flex-end' }}>
                          <div
                            style={{
                              width: '100%',
                              height: `${h}%`,
                              background: i === 6 ? '#2563EB' : `rgba(37,99,235,${0.3 + i * 0.05})`,
                              borderRadius: '2px 2px 0 0',
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
                      {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m, mi) => (
                        <span key={mi} style={{ fontSize: '5px', color: '#94a3b8' }}>{m}</span>
                      ))}
                    </div>
                    {/* Line chart overlay */}
                    <svg viewBox="0 0 180 30" style={{ width: '100%', height: '20px', marginTop: '3px' }}>
                      <polyline
                        points="0,25 15,20 30,22 45,12 60,16 75,10 90,8 105,14 120,6 135,9 150,4 165,7 180,3"
                        fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                      />
                      <polyline
                        points="0,28 15,25 30,27 45,20 60,22 75,19 90,18 105,21 120,16 135,18 150,14 165,16 180,12"
                        fill="none" stroke="#93c5fd" strokeWidth="1" strokeDasharray="2,2"
                      />
                    </svg>
                  </div>

                  {/* Right column: pie + stats */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {/* Pie chart */}
                    <div style={{ background: 'white', borderRadius: '6px', padding: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', flex: 1 }}>
                      <div style={{ fontSize: '7px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>Grade Split</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <svg viewBox="0 0 40 40" style={{ width: '44px', height: '44px', flexShrink: 0 }}>
                          <circle cx="20" cy="20" r="15" fill="none" stroke="#e2e8f0" strokeWidth="7" />
                          <circle cx="20" cy="20" r="15" fill="none" stroke="#2563EB" strokeWidth="7"
                            strokeDasharray="47 95" strokeDashoffset="-23" />
                          <circle cx="20" cy="20" r="15" fill="none" stroke="#7c3aed" strokeWidth="7"
                            strokeDasharray="28 95" strokeDashoffset="-70" />
                          <circle cx="20" cy="20" r="15" fill="none" stroke="#22c55e" strokeWidth="7"
                            strokeDasharray="20 95" strokeDashoffset="-98" />
                          <text x="20" y="23" textAnchor="middle" style={{ fontSize: '7px', fontWeight: 700, fill: '#1e293b' }}>A+</text>
                        </svg>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          {[['#2563EB','A','50%'],['#7c3aed','B','29%'],['#22c55e','C','21%']].map(([c,l,v]) => (
                            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: c, flexShrink: 0 }} />
                              <span style={{ fontSize: '6px', color: '#64748b' }}>{l}: {v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Mini stats */}
                    <div style={{ background: 'white', borderRadius: '6px', padding: '5px 6px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                      <div style={{ fontSize: '6px', fontWeight: 700, color: '#1e293b', marginBottom: '3px' }}>Top Students</div>
                      {[['Emma J.','98%','#2563EB'],['Liam C.','95%','#7c3aed'],['Sofia M.','91%','#22c55e']].map(([n,s,c]) => (
                        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '2px' }}>
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '5px', color: 'white', fontWeight: 700 }}>{n[0]}</span>
                          </div>
                          <span style={{ fontSize: '6px', color: '#475569', flex: 1 }}>{n}</span>
                          <span style={{ fontSize: '6px', fontWeight: 700, color: '#1e293b' }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monitor neck */}
      <div style={{ width: '50px', height: '20px', background: 'linear-gradient(180deg, #d1d5db 0%, #c8cdd6 100%)', margin: '0 auto' }} />

      {/* Monitor base */}
      <div style={{ width: '180px', height: '10px', background: 'linear-gradient(180deg, #c8cdd6 0%, #b0b7c0 100%)', borderRadius: '0 0 8px 8px', margin: '0 auto' }} />

      {/* Keyboard + Mouse row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '10px' }}>
        {/* Keyboard */}
        <div style={{ background: 'linear-gradient(135deg, #e2e5ea 0%, #d1d5db 100%)', borderRadius: '6px', padding: '5px 8px', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }}>
          {/* Key rows */}
          {[
            Array(13).fill(null),
            Array(12).fill(null),
            Array(11).fill(null),
            Array(4).fill(null),
          ].map((row, ri) => (
            <div key={ri} style={{ display: 'flex', gap: '2px', marginBottom: '2px', justifyContent: ri === 3 ? 'center' : 'flex-start' }}>
              {row.map((_, ki) => (
                <div
                  key={ki}
                  style={{
                    background: 'linear-gradient(180deg, #f9fafb 0%, #e5e7eb 100%)',
                    borderRadius: '2px',
                    width: ri === 3 && ki === 0 ? '100px' : ri === 3 ? '18px' : '14px',
                    height: '10px',
                    boxShadow: '0 1px 0 #9ca3af',
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Mouse */}
        <div style={{ position: 'relative', width: '28px', height: '42px' }}>
          <div style={{
            width: '28px',
            height: '42px',
            background: 'linear-gradient(135deg, #e2e5ea 0%, #d1d5db 100%)',
            borderRadius: '14px 14px 12px 12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Center line */}
            <div style={{ position: 'absolute', left: '50%', top: '4px', bottom: '12px', width: '1px', background: '#9ca3af', transform: 'translateX(-50%)' }} />
            {/* Scroll wheel */}
            <div style={{ position: 'absolute', left: '50%', top: '8px', width: '5px', height: '8px', background: '#9ca3af', borderRadius: '3px', transform: 'translateX(-50%)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section
      style={{
        background: 'linear-gradient(160deg, #EEF2FF 0%, #E0EAFF 40%, #F0F4FF 100%)',
        paddingTop: '60px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px 0' }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4"
        >
          <div
            style={{
              height: '28px',
              padding: '0 12px',
              borderRadius: '999px',
              border: '1px solid #2563EB',
              color: '#2563EB',
              fontSize: '12px',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(37,99,235,0.04)',
            }}
          >
            <span style={{ fontSize: '10px' }}>📈</span>
            Advanced Mathematics Platform
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          style={{
            fontSize: '56px',
            fontWeight: 800,
            lineHeight: 1.1,
            textAlign: 'center',
            color: '#0f172a',
            maxWidth: '800px',
            margin: '0 auto 16px',
          }}
        >
          Master Mathematics with<br />
          <span style={{ color: '#2563EB' }}>Confidence and Data.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          style={{
            maxWidth: '600px',
            margin: '0 auto 24px',
            fontSize: '18px',
            color: '#64748B',
            textAlign: 'center',
            lineHeight: 1.6,
          }}
        >
          The leading online mathematics platform trusted by educators and students worldwide.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '40px' }}
        >
          <motion.button
            id="hero-start-trial-btn"
            onClick={() => navigate('/register')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              height: '44px',
              padding: '0 24px',
              borderRadius: '8px',
              background: '#2563EB',
              color: 'white',
              fontSize: '15px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Start Free Trial <ArrowRight size={16} />
          </motion.button>
          <motion.a
            href="#demo"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              height: '44px',
              padding: '0 24px',
              borderRadius: '8px',
              background: 'white',
              color: '#374151',
              fontSize: '15px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid #E2E8F0',
              textDecoration: 'none',
            }}
          >
            <Play size={14} fill="#374151" /> Watch Demo
          </motion.a>
        </motion.div>

        {/* Hero Card with iMac */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            width: '900px',
            maxWidth: '100%',
            margin: '0 auto',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
            padding: '32px 24px 20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            overflow: 'hidden',
          }}
        >
          <IMacMockup />
        </motion.div>
      </div>
    </section>
  )
}
