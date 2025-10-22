import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Reusable animation variant
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: 'easeOut' },
  }),
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Parallax effect: background moves slower
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])

  // Hero image source: Uses local image path
  const heroImageSrc = "url('/hero.jpg')"

  // Service Background Images (Uses local image paths)
  const serviceBackgrounds = {
    defense: 'url(/defense.jpg)',
    cyber: 'url(/cyber.jpg)',
    telecom: 'url(/telecom.jpg)',
    infra: 'url(/infra.jpg)',
  };

  return (
    <div>
      {/* HERO SECTION — with GATEC Branding */}
      <section ref={heroRef} className="relative h-[520px] overflow-hidden">
        {/* Background parallax layer */}
        <motion.div
          style={{
            backgroundImage: heroImageSrc, 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            y,
          }}
          className="absolute inset-0"
        ></motion.div>

        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 hero-overlay"></div>

        {/* Bottom gradient fade to white */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none"></div>

        {/* Hero content */}
        <div className="container mx-auto relative z-10 px-6 h-full flex items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.25, delayChildren: 0.25 },
              },
            }}
            className="max-w-2xl text-white"
          >
            {/* Brand Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold leading-tight"
            >
              Global Alliance Technology (GATEC)
            </motion.h1>

            {/* Tagline */}
            <motion.h2
              variants={fadeInUp}
              className="text-lg md:text-xl mt-3 text-gatec-accent font-medium"
            >
              Defense • Telecommunications • Cybersecurity Solutions
            </motion.h2>

            {/* Hero Description */}
            <motion.p
              variants={fadeInUp}
              className="mt-5 text-gray-100 leading-relaxed text-base md:text-lg"
            >
              Empowering national defense, critical communications, and cyber resilience
              through cutting-edge technology and global collaboration.
            </motion.p>

            {/* CTA Buttons - Using Hash Routing links */}
            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-4">
              {/* Primary CTA */}
              <a
                href="/#/products" 
                className="inline-block bg-gradient-to-r from-gatec-accent to-gatec-accent-light text-white px-8 py-3 rounded-md font-semibold shadow-md hover:shadow-lg hover:from-gatec-accent-light hover:to-gatec-accent transition-all duration-300 relative overflow-hidden btn-pulse"
              >
                Explore Solutions
              </a>

              {/* Secondary CTA */}
              <a
                href="/#/contact" 
                className="inline-block border-2 border-gatec-accent-light bg-gatec-navy/50 text-gatec-accent-light px-8 py-3 rounded-md font-semibold hover:bg-gatec-accent hover:text-white transition-all duration-300 shadow-md"
              >
                Contact Us
              </a>
            </motion.div>

          </motion.div>
        </div>
      </section>


      {/* Our Services Section */}
      <section className="container mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gatec-navy text-center mb-12"
        >
          Our Services
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          
          {/* 1. Defense & Strategic Systems */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-6 rounded-lg shadow-xl relative overflow-hidden text-white group"
            style={{
              backgroundImage: serviceBackgrounds.defense, 
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark Overlay and Hover Effect */}
            <div className="absolute inset-0 bg-gatec-navy/85 transition-all duration-500 group-hover:bg-gatec-navy/70"></div>
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.01] group-hover:translate-x-1 group-hover:text-gatec-accent-light">
              <h3 className="font-semibold text-white text-xl mb-3">
                Defense & Strategic Systems
              </h3>
              <p className="text-gray-200 mb-3">
                We provide cutting-edge solutions to enhance national security, situational
                awareness, and mission efficiency.
              </p>
              <ul className="text-sm text-gray-200 list-disc pl-5 space-y-1">
                <li>Camera & Surveillance Systems</li>
                <li>Radar & Detection Systems</li>
                <li>Command & Control Centers (C2)</li>
                <li>Drone & Anti-Drone Solutions</li>
              </ul>
            </div>
          </motion.div>

          {/* 2. Cybersecurity & Cyber Defense */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-6 rounded-lg shadow-xl relative overflow-hidden text-white group"
            style={{
              backgroundImage: serviceBackgrounds.cyber, 
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark Overlay and Hover Effect */}
            <div className="absolute inset-0 bg-gatec-navy/85 transition-all duration-500 group-hover:bg-gatec-navy/70"></div>
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.01] group-hover:translate-x-1 group-hover:text-gatec-accent-light">
              <h3 className="font-semibold text-white text-xl mb-3">
                Cybersecurity & Cyber Defense
              </h3>
              <p className="text-gray-200 mb-3">
                Protecting digital assets through advanced, proactive, and resilient cybersecurity
                frameworks.
              </p>
              <ul className="text-sm text-gray-200 list-disc pl-5 space-y-1">
                <li>Security Operations Centers (SOC)</li>
                <li>Network Protection</li>
                <li>Endpoint Security</li>
                <li>Penetration Testing & Security Audits</li>
                <li>Incident Response & Recovery</li>
              </ul>
            </div>
          </motion.div>

          {/* 3. Telecommunications & Radiocommunications */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-6 rounded-lg shadow-xl relative overflow-hidden text-white group"
            style={{
              backgroundImage: serviceBackgrounds.telecom, 
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark Overlay and Hover Effect */}
            <div className="absolute inset-0 bg-gatec-navy/85 transition-all duration-500 group-hover:bg-gatec-navy/70"></div>
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.01] group-hover:translate-x-1 group-hover:text-gatec-accent-light">
              <h3 className="font-semibold text-white text-xl mb-3">
                Telecommunications & Radiocommunications
              </h3>
              <p className="text-gray-200 mb-3">
                Ensuring seamless, reliable, and secure communication networks for mission-critical
                operations.
              </p>
              <ul className="text-sm text-gray-200 list-disc pl-5 space-y-1">
                <li>Fixed & Fiber Networks</li>
                <li>VHF, TETRA, DMR & Trunking Systems</li>
                <li>Radio Data & Mobile Networks</li>
              </ul>
            </div>
          </motion.div>

          {/* 4. Critical Infrastructure & Equipment */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-6 rounded-lg shadow-xl relative overflow-hidden text-white group"
            style={{
              backgroundImage: serviceBackgrounds.infra, 
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark Overlay and Hover Effect */}
            <div className="absolute inset-0 bg-gatec-navy/85 transition-all duration-500 group-hover:bg-gatec-navy/70"></div>
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.01] group-hover:translate-x-1 group-hover:text-gatec-accent-light">
              <h3 className="font-semibold text-white text-xl mb-3">
                Critical Infrastructure & Equipment
              </h3>
              <p className="text-gray-200 mb-3">
                Delivering end-to-end engineering and support for mission-critical infrastructure and
                energy systems.
              </p>
              <ul className="text-sm text-gray-200 list-disc pl-5 space-y-1">
                <li>Towers & Metal Structures</li>
                <li>Power & UPS Systems</li>
                <li>C2 Rooms & Data Centers</li>
                <li>Audio-Visual & Video Systems</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-semibold text-gatec-navy mb-3">
            Innovation. Reliability. Security.
          </h3>
          <p className="text-gray-700 max-w-2xl mx-auto">
            We combine technological excellence with operational experience to deliver reliable,
            secure, and scalable solutions tailored to your organization’s most critical needs.
          </p>
        </motion.div>
      </section>
    </div>
  )
}