import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="about" ref={ref}>
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h2>About CodeYug</h2>
            <p>
              CodeYug is a forward-thinking full-stack development company dedicated to transforming ideas into exceptional digital solutions. With a team of experienced developers, designers, and architects, we specialize in creating scalable, innovative, and user-centric applications.
            </p>
            <p>
              Our mission is to empower businesses by delivering cutting-edge technology solutions that drive growth, improve efficiency, and create measurable impact. We believe in collaboration, transparency, and continuous innovation.
            </p>
            <div className="about-stats">
              <motion.div className="stat" whileHover={{ 
                scale: 1.15,
                rotateZ: 2,
                boxShadow: '0 12px 30px rgba(59, 130, 246, 0.3)',
              }}>
                <motion.h3
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  50+
                </motion.h3>
                <p>Projects Completed</p>
              </motion.div>
              <motion.div className="stat" whileHover={{ 
                scale: 1.15,
                rotateZ: 2,
                boxShadow: '0 12px 30px rgba(59, 130, 246, 0.3)',
              }}>
                <motion.h3
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                >
                  20+
                </motion.h3>
                <p>Team Members</p>
              </motion.div>
              <motion.div className="stat" whileHover={{ 
                scale: 1.15,
                rotateZ: 2,
                boxShadow: '0 12px 30px rgba(59, 130, 246, 0.3)',
              }}>
                <motion.h3
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                >
                  15+
                </motion.h3>
                <p>Years Combined Experience</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div className="about-founder" variants={itemVariants}>
            <div className="founder-card">
              <motion.div
                className="founder-image"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="founder-avatar">SK</div>
              </motion.div>
              <h3>Shlok Lokhande</h3>
              <p>Founder & Lead Developer</p>
              <p className="founder-bio">
                Passionate full-stack developer with expertise in modern web technologies and cloud infrastructure. Dedicated to building innovative solutions that make a difference.
              </p>
              <div className="social-links">
                <motion.a href="https://github.com/shloklokhande" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 10 }}>GitHub</motion.a>
                <motion.a href="https://linkedin.com/in/shloklokhande" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 10 }}>LinkedIn</motion.a>
                <motion.a href="https://wa.me/919987527499" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 10 }}>WhatsApp</motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
