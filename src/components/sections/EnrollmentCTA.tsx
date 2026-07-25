'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

const EnrollmentCTA = () => {
  return (
    <section className="section-padding bg-secondary-bg" id="enroll">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 md:p-16 text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Take the first step towards a safe, comfortable, and enriching hostel experience. 
            Enroll now or contact us for more information.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/enroll" className="btn-accent w-full sm:w-auto">
              Enroll Now
            </a>
            <a
              href="https://wa.me/923425056818"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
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

export default EnrollmentCTA