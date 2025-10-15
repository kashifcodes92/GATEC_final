import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  // Detect scroll depth
  useEffect(() => {
    const handleScroll = () => {
      // Show after 400px scroll for a real project, but set to 50px for easy testing
      setIsVisible(window.scrollY > 50) 
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll smoothly to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full shadow-lg focus:outline-none"
          aria-label="Back to top"
        >
          {/* Pulsing Glow Circle */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gatec-accent opacity-40 blur-md"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Main Button */}
          <motion.div
            whileHover={{
              scale: 1.1,
              boxShadow: '0 0 15px rgba(0, 166, 230, 0.6)',
            }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="relative bg-gatec-accent text-white p-3 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}