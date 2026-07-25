'use client'

import { motion } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'

const PricingPage = () => {
  const rooms = [
    {
      id: 1,
      name: '3 Seater Room',
      rent: 17500,
      type: 'Triple Sharing',
      sharing: '3 Persons',
      facilities: ['AC', 'Attached Bathroom', 'WiFi', 'Study Table', 'Wardrobe', 'Laundry Service'],
      available: true,
    },
    {
      id: 2,
      name: '4 Seater Room',
      rent: 16500,
      type: 'Quad Sharing',
      sharing: '4 Persons',
      facilities: ['AC', 'Attached Bathroom', 'WiFi', 'Study Table', 'Wardrobe', 'Laundry Service'],
      available: true,
    },
  ]

  const additionalFees = [
    { name: 'Security Deposit', amount: 2000, type: 'Refundable', description: 'Refundable at the time of checkout' },
    { name: 'Registration Fee', amount: 3000, type: 'Non-refundable', description: 'One-time enrollment fee' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Affordable rates with no hidden charges. Choose the room that fits your budget and preferences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Room Pricing */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Room Rent (Per Month)</h2>
            <p className="section-subtitle">
              All rooms include basic utilities and amenities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="card p-8 relative overflow-hidden"
              >
                {room.available && (
                  <div className="absolute top-4 right-4 bg-success text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Available
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-3xl font-heading font-bold text-text-primary mb-2">
                    {room.name}
                  </h3>
                  <p className="text-text-secondary">{room.sharing} - {room.type}</p>
                </div>

                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-primary mb-2">
                    Rs. {room.rent.toLocaleString()}
                  </div>
                  <div className="text-text-secondary">per month</div>
                </div>

                <div className="space-y-3 mb-8">
                  <h4 className="font-semibold text-text-primary text-center mb-4">Facilities Included:</h4>
                  {room.facilities.map((facility) => (
                    <div key={facility} className="flex items-center space-x-2 text-text-secondary">
                      <Check size={18} className="text-success flex-shrink-0" />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/923425056818"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors w-full"
                >
                  <MessageCircle size={20} />
                  <span>Inquire on WhatsApp</span>
                </a>
              </motion.div>
            ))}
          </div>

          {/* Additional Fees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-8 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-heading font-bold text-text-primary mb-6 text-center">
              One-Time Fees
            </h3>
            <div className="space-y-4">
              {additionalFees.map((fee) => (
                <div key={fee.name} className="flex items-center justify-between p-6 bg-secondary-bg rounded-lg">
                  <div className="flex-1">
                    <div className="font-semibold text-text-primary text-lg">{fee.name}</div>
                    <div className="text-sm text-text-secondary mt-1">{fee.description}</div>
                    <div className="text-xs text-text-secondary mt-1">
                      Type: <span className={fee.type === 'Refundable' ? 'text-success' : 'text-warning'}>{fee.type}</span>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-primary ml-4">
                    Rs. {fee.amount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Total Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 p-8 bg-primary/5 border-2 border-primary/20 rounded-2xl max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-heading font-bold text-text-primary mb-4 text-center">
              Example: 3 Seater Room Total (First Month)
            </h3>
            <div className="space-y-2 text-text-secondary mb-4">
              <div className="flex justify-between">
                <span>Room Rent (1 month):</span>
                <span className="font-semibold">Rs. 17,500</span>
              </div>
              <div className="flex justify-between">
                <span>Security Deposit (Refundable):</span>
                <span className="font-semibold">Rs. 2,000</span>
              </div>
              <div className="flex justify-between">
                <span>Registration Fee (Non-refundable):</span>
                <span className="font-semibold">Rs. 3,000</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between text-lg font-bold text-text-primary">
                <span>Total First Month:</span>
                <span>Rs. 22,500</span>
              </div>
            </div>
            <p className="text-sm text-text-secondary text-center">
              * Security deposit of Rs. 2,000 is refundable at the time of checkout
            </p>
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a href="/enroll" className="btn-primary inline-block">
              Enroll Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PricingPage