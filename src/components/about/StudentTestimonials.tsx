'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const StudentTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Ayesha Khan',
      university: 'NUST',
      course: 'B.Sc. Mathematics',
      comment: 'Ammara Girls Hostel provided me with a safe and comfortable environment to focus on my studies. The staff is incredibly supportive and the amenities are excellent.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Fatima Ali',
      university: 'FAST-NUCES',
      course: 'M.A. Political Science',
        comment: 'The best decision I made was choosing Ammara. The community here is amazing, and I have made lifelong friends. The security gives my parents complete peace of mind.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Zainab Hassan',
      university: 'COMSATS',
      course: 'B.Tech Computer Science',
      comment: 'As a working professional, I needed a safe place to stay. Ammara exceeded all my expectations. Clean, comfortable, and the management is very responsive.',
      rating: 5,
    },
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
          <h2 className="section-title">Student Testimonials</h2>
          <p className="section-subtitle">
            Hear from our residents about their experiences at Ammara Girls Hostel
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

              {/* Stars */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-text-secondary leading-relaxed mb-6 relative z-10">
                {testimonial.comment}
              </p>

              {/* User Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-text-primary">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.course}</div>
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

export default StudentTestimonials