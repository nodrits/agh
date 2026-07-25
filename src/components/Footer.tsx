'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Amenities', href: '/amenities' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ]

  const services = [
    { name: 'Student Accommodation', href: '/#services' },
    { name: 'Working Women', href: '/#services' },
    { name: 'Short Stay', href: '/#services' },
    { name: 'Long Stay', href: '/#services' },
  ]

  return (
    <footer className="bg-primary text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-2xl">A</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl">Ammara</h3>
                <p className="text-sm text-white/80">Girls Hostel</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Providing safe, comfortable, and premium accommodation for female students and working professionals since 2015.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="text-white/80 hover:text-white transition-colors text-sm">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">Range Road, Imran St, Qasim Market Afshan Colony, Rawalpindi, 46000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="flex-shrink-0" />
                <a href="tel:03425056818" className="text-white/80 hover:text-white transition-colors text-sm">
                  0342 5056818
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="flex-shrink-0" />
                <a href="mailto:info@ammaragirlshostel.com" className="text-white/80 hover:text-white transition-colors text-sm">
                  info@ammaragirlshostel.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle size={20} className="flex-shrink-0" />
                <a href="https://wa.me/923425056818" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors text-sm">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/80 text-sm">
            © {currentYear} Ammara Girls Hostel. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer