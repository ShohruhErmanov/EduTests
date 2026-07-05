import { GraduationCap } from 'lucide-react'

const links = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms of Service', href: '#terms' },
  { label: 'Contact Support', href: '#contact' },
  { label: 'About Us', href: '#about' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'white', borderTop: '1px solid #E2E8F0', padding: '28px 24px 20px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '12px' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GraduationCap size={14} color="white" />
          </div>
          <span style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>EduTest</span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '12px', flexWrap: 'wrap' }}>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{ fontSize: '12px', color: '#94a3b8', textDecoration: 'none' }}
              onMouseOver={e => e.target.style.color = '#2563EB'}
              onMouseOut={e => e.target.style.color = '#94a3b8'}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p style={{ fontSize: '11px', color: '#cbd5e1' }}>
          © 2026 EduTest. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
