'use client'

import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'

const Vision = () => {
  return (
    <section className="section-padding bg-secondary-bg">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Vision</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-12 text-center"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye size={40} className="text-primary" />
            </div>
            <h3 className="text-3xl font-heading font-bold text-text-primary mb-6">
              Leading the Way in Women's Hostel Services
            </h3>
            <p className="text-lg text-text-secondary leading-relaxed mb-6">
              Our vision is to become the most trusted and preferred choice for female accommodation 
              in the region. We aim to set new standards in hostel services by combining safety, 
              comfort, and community support.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              We envision a future where every woman pursuing her dreams has access to a safe, 
              supportive, and empowering living environment that helps her achieve her full potential.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Vision