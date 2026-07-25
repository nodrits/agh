'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Users, MapPin, Sparkles, Home } from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Safe Environment',
      description: '24/7 security with CCTV surveillance and secure entry systems for complete peace of mind.',
    },
    {
      icon: Heart,
      title: 'Affordable Rooms',
      description: 'Premium accommodation at competitive prices with flexible payment options available.',
    },
    {
      icon: Users,
      title: 'Professional Management',
      description: 'Experienced and verified staff dedicated to providing the best hostel experience.',
    },
    {
      icon: MapPin,
      title: 'Prime Location',
      description: 'Conveniently located near universities, colleges, and essential amenities.',
    },
    {
      icon: Sparkles,
      title: 'Clean Environment',
      description: 'Regular cleaning and maintenance to ensure a hygienic and pleasant living space.',
    },
    {
      icon: Home,
      title: 'Friendly Community',
      description: 'A supportive and welcoming community that feels like home away from home.',
    },
  ]

  return (
    <section className="section-padding bg-secondary-bg" id="services">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Why Choose Ammara Girls Hostel</h2>
          <p className="section-subtitle">
            We provide more than just accommodation - we offer a home away from home with 
            premium amenities and a safe, supportive environment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-8 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs