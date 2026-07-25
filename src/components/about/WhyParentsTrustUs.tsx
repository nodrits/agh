'use client'

import { motion } from 'framer-motion'
import { Shield, Camera, Users, Phone, Home, BookOpen, UserCheck, Clock } from 'lucide-react'

const WhyParentsTrustUs = () => {
  const trustPoints = [
    { icon: Shield, title: '24/7 Security', description: 'Round-the-clock security personnel and surveillance' },
    { icon: Camera, title: 'CCTV Monitoring', description: 'Complete CCTV coverage of all common areas' },
    { icon: Users, title: 'Female Friendly', description: 'Exclusively for women with female staff' },
    { icon: UserCheck, title: 'Verified Staff', description: 'Thoroughly verified and trained staff members' },
    { icon: Phone, title: 'Emergency Support', description: 'Immediate assistance for any emergencies' },
    { icon: Home, title: 'Clean Spaces', description: 'Regular cleaning and maintenance' },
    { icon: BookOpen, title: 'Study Environment', description: 'Peaceful atmosphere for academic focus' },
    { icon: Clock, title: 'Professional Management', description: 'Experienced and dedicated management team' },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Why Parents Trust Us</h2>
          <p className="section-subtitle">
            Your daughter's safety and well-being are our top priorities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-6 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <point.icon size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-heading font-bold text-text-primary mb-2">
                {point.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyParentsTrustUs