'use client'

import { motion } from 'framer-motion'
import { Target } from 'lucide-react'

const Mission = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Mission</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-12 text-center"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={40} className="text-primary" />
            </div>
            <h3 className="text-3xl font-heading font-bold text-text-primary mb-6">
              Empowering Women Through Safe, Supportive Living
            </h3>
            <p className="text-lg text-text-secondary leading-relaxed mb-6">
              Our mission is to provide a safe, comfortable, and nurturing environment that supports the 
              educational and career growth of women. We are committed to creating a home away from home 
              where every resident can focus on their goals without worrying about their safety or comfort.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              We strive to build a community that fosters personal growth, academic excellence, and 
              professional development while maintaining the highest standards of security, cleanliness, 
              and hospitality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Mission