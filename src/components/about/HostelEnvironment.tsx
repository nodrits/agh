'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const HostelEnvironment = () => {
  const environmentImages = [
    { src: '/images/environment-1.jpg', alt: 'Study Area', title: 'Study Culture' },
    { src: '/images/environment-2.jpg', alt: 'Common Area', title: 'Community Life' },
    { src: '/images/environment-3.jpg', alt: 'Dining Hall', title: 'Daily Life' },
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
          <h2 className="section-title">Life at Ammara</h2>
          <p className="section-subtitle">
            Experience our vibrant community, study culture, and respectful atmosphere
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-heading font-bold text-text-primary">
              A Home Away From Home
            </h3>
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
              <p>
                At Ammara Girls Hostel, we foster a vibrant community where every resident feels valued 
                and supported. Our environment is designed to promote academic excellence while nurturing 
                personal growth and lifelong friendships.
              </p>
              <p>
                From quiet study spaces to lively common areas, we balance productivity with relaxation. 
                Our respectful atmosphere ensures that every girl can focus on her goals while enjoying 
                a comfortable, homely environment.
              </p>
              <p>
                Regular community events, cultural celebrations, and group activities create a sense of 
                belonging that makes Ammara more than just a hostel - it's a family.
              </p>
            </div>
          </motion.div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {environmentImages.map((image, index) => (
              <motion.div
                key={image.alt}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-square rounded-xl overflow-hidden shadow-lg"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white font-semibold">{image.title}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HostelEnvironment