'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Amina Malik',
      role: 'Medical Student',
      university: 'Shifa Tameer-e-Millat University',
      comment: 'Ammara Girls Hostel has been a blessing. The safety, cleanliness, and supportive environment helped me focus on my studies and excel.',
      image: '/images/testimonial-1.jpg',
    },
    {
      id: 2,
      name: 'Sara Ahmed',
      role: 'Engineering Student',
      university: 'NUST',
      comment: 'The best hostel experience I could have asked for. The management is understanding, facilities are top-notch, and the community is wonderful.',
      image: '/images/testimonial-2.jpg',
    },
    {
      id: 3,
      name: 'Khadija Noor',
      role: 'MBA Student',
      university: 'FAST-NUCES',
      comment: 'As a working professional, I needed a safe and comfortable place. Ammara exceeded all my expectations. Highly recommended!',
      image: '/images/testimonial-3.jpg',
    },
  ]

  return (
    <section className="section-padding bg-secondary-bg" id="testimonials">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Student Testimonials</h2>
          <p className="section-subtitle">
            Hear from our residents about their life-changing experiences at Ammara Girls Hostel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-8 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-accent/20">
                <Quote size={48} />
              </div>

              {/* Comment */}
              <p className="text-text-secondary leading-relaxed mb-6 relative z-10">
                {testimonial.comment}
              </p>

              {/* User Info */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-text-primary">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.role}</div>
                  <div className="text-sm text-accent">{testimonial.university}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials