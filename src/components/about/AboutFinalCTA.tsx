'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

const AboutFinalCTA = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
      <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Become Part of the Ammara Family
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
            Join our community of confident, independent women. Experience the perfect blend 
            of safety, comfort, and empowerment at Ammara Girls Hostel.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/923425056818"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </a>
            <a href="/enroll" className="btn-accent w-full sm:w-auto">
              Enroll Now
            </a>
            <a
            href="tel:03425056818"
              className="flex items-center justify-center space-x-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <Phone size={20} />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutFinalCTA