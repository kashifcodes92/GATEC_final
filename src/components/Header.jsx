import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'

export default function Header() {
  const loc = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Determine if we are on the Home page (checking for all hash variations)
  const isHomePage = loc.pathname === '/' || loc.pathname === '/#/' || loc.pathname === ''

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [loc.pathname])

  // Scroll progress bar
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  // Logic: Force dark header on all pages except the very top of the Home page
  const headerClass = isHomePage && !isScrolled
    ? 'bg-transparent' 
    : 'bg-gatec-navy/95 shadow-lg backdrop-blur-sm' 

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${headerClass}`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gatec-accent origin-left z-50"
        style={{ scaleX }}
      />

      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo + Brand */}
        <Link to="/" className="flex items-center gap-3 relative">
          <motion.div
            className="relative flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 blur-lg bg-gatec-accent/30 rounded-full opacity-60"></div>

            <motion.img
              src="/logo.png"
              alt="Global Alliance Technology"
              className="relative h-10 w-auto z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          <div>
            <div className="text-lg font-semibold text-white leading-tight">
              Global Alliance Technology
            </div>
            <div className="text-sm text-gatec-accent font-medium">GATEC</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="space-x-6 hidden md:flex">
          <NavLink loc={loc} to="/" label="Home" />
          <NavLink loc={loc} to="/products" label="Products" />
          <NavLink loc={loc} to="/contact" label="Contact" />
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            className="text-white focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m0 6H4" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gatec-navy/95 backdrop-blur-md"
          >
            <div className="flex flex-col px-6 pb-4 space-y-3">
              <NavLink loc={loc} to="/" label="Home" mobile />
              <NavLink loc={loc} to="/products" label="Products" mobile />
              <NavLink loc={loc} to="/contact" label="Contact" mobile />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Gradient Separator */}
      <div className="h-[2px] bg-gradient-to-r from-gatec-accent via-gatec-accent-light to-gatec-accent" />
    </motion.header>
  )
}

function NavLink({ loc, to, label, mobile = false }) {
  // Logic checks both pathname and hash for active state with HashRouter
  const active = loc.pathname === to || loc.hash === `#${to}`
  const baseStyle =
    'font-medium transition-colors duration-300 ' +
    (mobile ? 'py-2 border-b border-gray-700 last:border-none' : '')
  const textColor = active
    ? 'text-gatec-accent'
    : mobile
    ? 'text-white hover:text-gatec-accent-light'
    : 'text-gatec-text hover:text-gatec-accent-light'

  return (
    <Link to={to} className={`${baseStyle} ${textColor}`}>
      {label}
    </Link>
  )
}