'use client'

import { motion } from 'framer-motion'
import { Shield, Camera, Phone, Flame, Lock, Sun, UserCheck, AlertTriangle } from 'lucide-react'

const SafetySecurity = () => {
  const safetyFeatures = [
    { icon: Shield, title: '24/7 Security', description: 'Round-the-clock trained security personnel' },
    { icon: Camera, title: 'CCTV Cameras', description: 'Complete surveillance coverage' },
    { icon: Lock, title: 'Secure Entry', description: 'Restricted access with verification' },
    { icon: Phone, title: 'Emergency Contact', description: 'Direct line to management' },
    { icon: Flame, title: 'Fire Safety', description: 'Modern fire safety equipment' },
    { icon: Sun, title: 'Lighting', description: 'Well-lit premises for safety' },
    { icon: UserCheck, title: 'Visitor Policy', description: 'Strict visitor verification' },
    { icon: AlertTriangle, title: 'Privacy', description: 'Respectful and secure environment' },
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
          <h2 className="section-title">Safety & Security</h2>
          <p className="section-subtitle">
            Your safety is our highest priority with comprehensive security measures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safetyFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-6 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-heading font-bold text-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SafetySecurity