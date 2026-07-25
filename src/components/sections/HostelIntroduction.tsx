'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Shield, Heart } from 'lucide-react'

const HostelIntroduction = () => {
  return (
    <section className="section-padding bg-white" id="about">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hostel-main.jpg"
                alt="Ammara Girls Hostel Main Building"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="/images/hostel-interior.jpg"
                alt="Hostel Interior"
                fill
                className="object-cover"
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
                Established in 2015, Ammara Girls Hostel has been a trusted home for hundreds of 
                female students and working professionals. We understand the importance of a safe, 
                comfortable, and supportive environment when you're away from home.
              </p>
              <p>
                Our mission is to provide premium accommodation that combines safety, comfort, and 
                community. We believe every student deserves a peaceful place to study, grow, and 
                thrive while pursuing their educational and professional goals.
              </p>
              <p>
                With modern amenities, 24/7 security, and a nurturing atmosphere, we're not just 
                a hostel - we're a family that supports your journey to success.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="text-primary" size={24} />
                </div>
                <div>
                  <div className="font-bold text-text-primary">100% Safe</div>
                  <div className="text-sm text-text-secondary">24/7 Security</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="text-primary" size={24} />
                </div>
                <div>
                  <div className="font-bold text-text-primary">Homely Feel</div>
                  <div className="text-sm text-text-secondary">Like Family</div>
                </div>
              </div>
            </div>

            <a href="/about" className="btn-primary inline-block mt-6">
              Read More About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HostelIntroduction