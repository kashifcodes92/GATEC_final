import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gatec-footer text-white mt-auto relative">
      {/* Top glow separator */}
      <div className="h-[2px] bg-gradient-to-r from-gatec-accent via-gatec-accent-light to-gatec-accent" />

      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Logo + Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <motion.img
              src="/logo.png"
              alt="GATEC Logo"
              className="h-10 w-auto"
              whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 8px #22C8FF)' }}
            />
            <div>
              <h4 className="font-semibold text-white">Global Alliance Technology</h4>
              <p className="text-gatec-accent text-sm">Defense & Secure Solutions</p>
            </div>
          </motion.div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-2">Contact</h4>
            <p className="text-sm text-gatec-text">info@gatec.example</p>
            <p className="text-sm text-gatec-text">+1 (555) 555-555</p>

            {/* Social Links - PASSING BRAND COLORS */}
            <div className="flex items-center gap-4 mt-4">
              <SocialLink
                href="https://linkedin.com/company/gatec"
                icon={<FaLinkedin />}
                label="LinkedIn"
                brandColor="text-blue-600" // LinkedIn Blue
              />
              <SocialLink
                href="https://facebook.com/gatec"
                icon={<FaFacebookF />}
                label="Facebook"
                brandColor="text-blue-700" // Facebook Blue
              />
              <SocialLink
                href="https://twitter.com/gatec"
                icon={<FaTwitter />}
                label="Twitter/X"
                brandColor="text-sky-400" // Twitter/X Blue
              />
              <SocialLink
                href="https://youtube.com/@gatec"
                icon={<FaYoutube />}
                label="YouTube"
                brandColor="text-red-600" // YouTube Red
              />
            </div>
          </div>

          {/* Mission Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-sm text-gatec-text text-sm leading-relaxed"
          >
            Innovation. Reliability. Security.  
            <br />
            Delivering integrated defense, telecom, and cybersecurity systems for mission-critical operations.
          </motion.div>
        </div>

        {/* Footer bottom bar */}
        <div className="mt-10 text-center text-xs text-gatec-text border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} Global Alliance Technology (GATEC). All rights reserved.
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, icon, label, brandColor }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      // Brand color applied directly
      className={`${brandColor} hover:text-white transition text-lg`}
      whileHover={{ 
        scale: 1.2, 
        y: -2, 
        filter: 'drop-shadow(0 0 5px #FFFFFF)'
      }}
    >
      {icon}
    </motion.a>
  )
}