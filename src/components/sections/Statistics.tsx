'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, Bed, Award, TrendingUp } from 'lucide-react'

const Statistics = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const stats = [
    { icon: Users, value: 500, suffix: '+', label: 'Students Served' },
    { icon: Bed, value: 50, suffix: '+', label: 'Rooms Available' },
    { icon: Award, value: 8, suffix: '+', label: 'Years of Trust' },
    { icon: TrendingUp, value: 98, suffix: '%', label: 'Success Rate' },
  ]

  return (
    <section className="section-padding bg-primary text-white" id="statistics">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Trusted by hundreds of students and professionals over the years
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon size={40} className="text-accent" />
              </div>
              <div className="text-5xl md:text-6xl font-bold text-accent mb-2">
                {isInView ? stat.value : 0}{stat.suffix}
              </div>
              <div className="text-lg text-white/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Statistics