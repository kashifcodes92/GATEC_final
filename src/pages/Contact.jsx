import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { postContact } from '../api' 
import { MapPin, Phone, Mail, Linkedin, Globe, Facebook, Twitter, Youtube } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ company: '', phone: '', object: '' })
  const [status, setStatus] = useState(null)
  const [errors, setErrors] = useState({})

  // Phone number validation function
  const validatePhone = (input) => {
    // Sanitize: Allow only digits, spaces, hyphens, and parentheses
    const cleaned = input.replace(/[^0-9\s\-\(\)]/g, '');
    
    // Limit length (maximum 20 characters)
    const truncated = cleaned.substring(0, 20);
    
    return truncated;
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const cleanedValue = validatePhone(value);
    
    // Clear error on change if it was previously set
    if (errors.phone) {
        setErrors(prev => ({ ...prev, phone: '' }));
    }
    setForm(prev => ({ ...prev, phone: cleanedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Final client-side digit count check
    const digitCount = form.phone.replace(/[^0-9]/g, '').length;
    if (digitCount < 7) {
        setErrors({ phone: 'Please enter a valid phone number (at least 7 digits).' });
        return;
    }
    
    try {
      setStatus('loading')
      // Call the postContact function which uses the correct API endpoint
      const res = await postContact(form) 
      if (res.status === 200 || res.status === 201) { 
        setStatus('success')
        setForm({ company: '', phone: '', object: '' })
        setErrors({})
      } else {
        throw new Error(`Unexpected status code: ${res.status}`)
      }
    } catch (error) {
      console.error('Error submitting contact form:', error)
      setStatus('error')
    }
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
  }
  
  // Local component for cleaner social link rendering
  const SocialLinkIcon = ({ Icon, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-white hover:text-gatec-accent transition"
    >
      <Icon className="h-6 w-6" />
    </a>
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-24 pb-20">
      {/* Hero Section */}
      <section className="text-center px-6 mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gatec-navy"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
        >
          We’re here to help. Get in touch for inquiries about defense systems, 
          cybersecurity, or telecommunication solutions.
        </motion.p>
      </section>

      {/* Contact Form Section */}
      <section className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
        {/* Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
        >
          <h2 className="text-2xl font-semibold text-gatec-navy mb-6">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Company Name
              </label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-gatec-accent focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel" 
                value={form.phone}
                onChange={handlePhoneChange}
                className={`mt-1 w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-gatec-accent focus:outline-none ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {/* Error Message Display */}
              {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Object / Message
              </label>
              <textarea
                value={form.object}
                onChange={(e) => setForm({ ...form, object: e.target.value })}
                rows={5}
                className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-gatec-accent focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-gatec-accent hover:bg-gatec-navy text-white font-semibold py-2.5 rounded-md transition"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-green-600 text-sm mt-3">
                ✅ Message sent successfully. Thank you!
              </p>
            )}
            {status === 'error' && (
              <p className="text-red-600 text-sm mt-3">
                ⚠️ Failed to send message. Please try again later.
              </p>
            )}
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={0.2}
          className="flex flex-col justify-center bg-gradient-to-br from-gatec-navy via-gatec-navy/90 to-gatec-accent/80 text-white rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
          <p className="text-gray-200 mb-6">
            Global Alliance Technology (GATEC) delivers defense, 
            communication, and cybersecurity solutions worldwide.
          </p>

          <ul className="space-y-3 text-gray-100">
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-gatec-accent" />
              <span>Casablanca, Morocco</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gatec-accent" />
              <span>+212 522 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gatec-accent" />
              <span>info@gatec.ma</span>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-gatec-accent" />
              <span>www.gatec.ma</span>
            </li>
          </ul>

          {/* Social Links */}
          <div className="flex gap-4 mt-8">
            <SocialLinkIcon Icon={Linkedin} href="https://linkedin.com/company/gatec" />
            <SocialLinkIcon Icon={Facebook} href="https://facebook.com/gatec" />
            <SocialLinkIcon Icon={Twitter} href="https://twitter.com/gatec" />
            <SocialLinkIcon Icon={Youtube} href="https://youtube.com/@gatec" />
          </div>
        </motion.div>
      </section>
    </div>
  )
}