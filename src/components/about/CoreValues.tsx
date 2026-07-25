'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Sparkles, Award, Home, Users, Lock, Sun } from 'lucide-react'

const CoreValues = () => {
  const values = [
    { icon: Shield, title: 'Safety', description: 'Uncompromising commitment to security and protection of every resident.' },
    { icon: Heart, title: 'Respect', description: 'Treating every individual with dignity, courtesy, and understanding.' },
    { icon: Sparkles, title: 'Cleanliness', description: 'Maintaining the highest standards of hygiene and cleanliness.' },
    { icon: Award, title: 'Integrity', description: 'Operating with transparency, honesty, and ethical practices.' },
    { icon: Home, title: 'Comfort', description: 'Creating a homely atmosphere that ensures peace and relaxation.' },
    { icon: Users, title: 'Community', description: 'Fostering a supportive and inclusive community for all residents.' },
    { icon: Lock, title: 'Privacy', description: 'Respecting and protecting the privacy of every individual.' },
    { icon: Sun, title: 'Professionalism', description: 'Delivering services with excellence, efficiency, and dedication.' },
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
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do at Ammara Girls Hostel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-6 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <value.icon size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                {value.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreValues