import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Services.css'

const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Modern, responsive interfaces built with React, Vue, and Angular. UI/UX focused development.',
    icon: '🎨',
  },
  {
    id: 2,
    title: 'Backend Development',
    description: 'Robust server-side solutions using Node.js, Python, Java, and Go. API-first architecture.',
    icon: '⚙️',
  },
  {
    id: 3,
    title: 'Full-Stack Web Apps',
    description: 'Complete web applications from concept to production. Scalable and maintainable solutions.',
    icon: '🌐',
  },
  {
    id: 4,
    title: 'API Development',
    description: 'RESTful and GraphQL APIs designed for performance and security. Real-time capabilities.',
    icon: '🔗',
  },
  {
    id: 5,
    title: 'Database Design',
    description: 'Optimized database architecture. SQL and NoSQL expertise for any data requirement.',
    icon: '💾',
  },
  {
    id: 6,
    title: 'Deployment & Maintenance',
    description: 'Cloud deployment, CI/CD pipelines, and 24/7 monitoring. AWS, GCP, Azure expertise.',
    icon: '🚀',
  },
]

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="services" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Our Services</h2>
          <p>Comprehensive solutions for your software needs</p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="service-card"
              variants={itemVariants}
              whileHover={{ 
                y: -15, 
                boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)',
                rotateY: 5,
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="service-icon"
                whileHover={{ 
                  scale: 1.15, 
                  rotate: 360,
                  textShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
                }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
