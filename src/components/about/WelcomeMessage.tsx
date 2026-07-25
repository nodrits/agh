'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const WelcomeMessage = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/welcome.jpg"
                alt="Welcome to Ammara Girls Hostel"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="section-title">Welcome to Ammara Girls Hostel</h2>
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
              <p>
                Welcome to a place where safety meets comfort, and where every resident is treated like family. 
                At Ammara Girls Hostel, we've created more than just accommodation - we've built a nurturing 
                environment that empowers women to thrive.
              </p>
              <p>
                Our hostel combines modern amenities with traditional values, ensuring that every student and 
                professional feels at home while pursuing their dreams. With a focus on safety, cleanliness, and 
                community, we provide the perfect foundation for your success.
              </p>
              <p>
                Whether you're a student preparing for exams or a professional building your career, Ammara 
                Girls Hostel is your trusted partner in this journey.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WelcomeMessage