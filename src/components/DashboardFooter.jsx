import { Link } from 'react-router-dom'

const links = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility']

export default function DashboardFooter() {
  return (
    <footer style={{
      marginTop: '40px',
      paddingTop: '24px',
      borderTop: '1px solid #E5E7EB',
      textAlign: 'center',
    }}>
      {/* Logo */}
      <div style={{ fontSize: '18px', fontWeight: 800, color: '#2563EB', marginBottom: '12px', letterSpacing: '-0.02em' }}>
        EduTest
      </div>

      {/* Links row */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 20px', marginBottom: '12px' }}>
        {links.map((link) => (
          <Link
            key={link}
            to="#"
            style={{
              fontSize: '13px',
              color: '#6B7280',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = '#2563EB'}
            onMouseLeave={(e) => e.target.style.color = '#6B7280'}
          >
            {link}
          </Link>
        ))}
      </div>

      {/* Copyright */}
      <p style={{ fontSize: '12px', color: '#9CA3AF' }}>
        © 2024 EduTest AI. Empowering Mathematical Excellence.
      </p>
    </footer>
  )
}
