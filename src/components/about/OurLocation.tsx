'use client'

import { motion } from 'framer-motion'
import { MapPin, Navigation, Phone, GraduationCap, Stethoscope, ShoppingBag, Bus } from 'lucide-react'

const OurLocation = () => {
  const nearbyPlaces = [
    { icon: GraduationCap, name: 'NUST', distance: '3.5 km' },
    { icon: GraduationCap, name: 'FAST-NUCES', distance: '4.2 km' },
    { icon: Stethoscope, name: 'Rawalpindi General Hospital', distance: '1.2 km' },
    { icon: Bus, name: 'Metro Station', distance: '0.8 km' },
    { icon: ShoppingBag, name: 'Saddar Market', distance: '2.5 km' },
    { icon: Bus, name: 'Bus Stand', distance: '1.5 km' },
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
          <h2 className="section-title">Our Location</h2>
          <p className="section-subtitle">
            Conveniently located with easy access to universities, hospitals, and essential amenities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzA2LjAiTiA3N8KwMTInMjguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ammara Girls Hostel Location"
            />
          </motion.div>

          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="card p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                    Address
                  </h3>
                  <p className="text-text-secondary">
                    Range Road, Imran St, Qasim Market Afshan Colony, Rawalpindi, 46000
                  </p>
                </div>
              </div>
            </div>

            {/* Nearby Places */}
            <div className="card p-6">
              <h3 className="text-xl font-heading font-bold text-text-primary mb-4">
                Nearby Landmarks
              </h3>
              <div className="space-y-3">
                {nearbyPlaces.map((place) => (
                  <div key={place.name} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center space-x-3">
                      <place.icon size={18} className="text-primary" />
                      <span className="text-text-secondary">{place.name}</span>
                    </div>
                    <span className="text-primary font-semibold">{place.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Navigation size={20} />
                <span>Get Directions</span>
              </a>
              <a
            href="tel:03425056818"
                className="flex-1 flex items-center justify-center space-x-2 bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors"
              >
                <Phone size={20} />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default OurLocation