'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const OwnersMessage = () => {
  return (
    <section className="section-padding bg-secondary-bg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Owner's Message</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-12"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Owner Photo */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary">AK</span>
                </div>
              </div>

              {/* Message Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="text-accent mb-4">
                  <Quote size={40} className="mx-auto md:mx-0" />
                </div>
                <p className="text-lg text-text-secondary leading-relaxed mb-6 italic">
                  "Welcome to Ammara Girls Hostel. When I started this journey in 2015, my vision was simple - 
                  to create a safe, comfortable, and nurturing space where every girl can feel at home while 
                  pursuing her dreams. Today, seeing hundreds of successful women who have been part of our 
                  community fills me with immense pride and satisfaction."
                </p>
                <div>
                  <div className="font-bold text-text-primary text-xl">Ammara Khan</div>
                  <div className="text-text-secondary">Founder & Owner</div>
                  <div className="text-accent font-medium">Ammara Girls Hostel</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default OwnersMessage