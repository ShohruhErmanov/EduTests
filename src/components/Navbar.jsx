import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'For Schools', href: '#schools' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      style={{ height: '60px' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/95'
      }`}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }} className="h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <GraduationCap className="text-white w-4 h-4" />
          </div>
          <span style={{ fontSize: '16px', fontWeight: 700 }} className="text-slate-800">EduTest</span>
        </a>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{ fontSize: '14px', fontWeight: 500 }}
              className="text-slate-600 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" style={{ fontSize: '14px', fontWeight: 500, textDecoration: 'none' }} className="text-slate-600 hover:text-blue-600 px-3">
            Login
          </Link>
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              id="navbar-signup-btn"
              to="/register"
              style={{ height: '32px', padding: '0 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}
              className="bg-blue-600 text-white flex items-center hover:bg-blue-700 transition-colors"
            >
              Sign Up
            </Link>
          </motion.div>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-slate-600" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 shadow overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-slate-700 text-sm font-medium py-1" onClick={() => setMenuOpen(false)}>{l.label}</a>
              ))}
              <Link to="/login" className="text-slate-700 text-sm font-medium py-1" style={{ textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-full text-center" style={{ textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
