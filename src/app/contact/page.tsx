'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react'

const ContactPage = () => {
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
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Get in touch with us for any inquiries or to schedule a visit
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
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

              <div className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                      Phone
                    </h3>
                    <a href="tel:03425056818" className="text-text-secondary hover:text-primary transition-colors">
                      0342 5056818
                    </a>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                      Email
                    </h3>
                    <a href="mailto:info@ammaragirlshostel.com" className="text-text-secondary hover:text-primary transition-colors">
                      info@ammaragirlshostel.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                      Office Hours
                    </h3>
                    <p className="text-text-secondary">
                      Monday - Saturday: 9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={24} className="text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                      WhatsApp
                    </h3>
                    <a href="https://wa.me/923425056818" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition-colors">
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d73.0!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDM2JzA2LjAiTiA3M8KwMDAnMjguMCJF!5e0!3m2!1sen!2spk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ammara Girls Hostel Location - Range Road, Imran St, Qasim Market Afshan Colony, Rawalpindi"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage