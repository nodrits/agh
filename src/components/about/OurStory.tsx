'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, Award, Heart } from 'lucide-react'

const OurStory = () => {
  const milestones = [
    {
      year: '2015',
      icon: Heart,
      title: 'The Beginning',
      description: 'Ammara Girls Hostel was founded with a vision to provide safe, comfortable accommodation for female students in the city.',
    },
    {
      year: '2017',
      icon: Users,
      title: 'Growing Community',
      description: 'Expanded our facilities to accommodate 100+ residents and introduced modern amenities for better living experience.',
    },
    {
      year: '2020',
      icon: Award,
      title: 'Recognition',
      description: 'Received recognition for excellence in women\'s hostel services and became a trusted name in student accommodation.',
    },
    {
      year: '2024',
      icon: Calendar,
      title: 'Continued Excellence',
      description: 'Celebrating 9+ years of service with 500+ successful residents and state-of-the-art facilities.',
    },
  ]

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
          <h2 className="section-title">Our Story</h2>
          <p className="section-subtitle">
            A journey of trust, care, and empowerment since 2015
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="flex-1 card p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <milestone.icon size={24} className="text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-accent">{milestone.year}</div>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-text-primary mb-3">
                    {milestone.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex w-4 h-4 bg-accent rounded-full border-4 border-white shadow-lg z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory