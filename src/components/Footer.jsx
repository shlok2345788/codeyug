import { motion } from 'framer-motion'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="footer-section" variants={itemVariants}>
            <h3>CodeYug</h3>
            <p>Transforming ideas into exceptional digital solutions through innovative full-stack development.</p>
            <div className="social-links">
              <motion.a href="https://github.com/shloklokhande" target="_blank" rel="noopener noreferrer" aria-label="GitHub" whileHover={{ scale: 1.2, rotate: 10 }}>GitHub</motion.a>
              <motion.a href="https://linkedin.com/in/shloklokhande" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" whileHover={{ scale: 1.2, rotate: 10 }}>LinkedIn</motion.a>
              <motion.a href="https://wa.me/919987527499" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" whileHover={{ scale: 1.2, rotate: 10 }}>WhatsApp</motion.a>
            </div>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Services</h4>
            <ul>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Frontend Development</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Backend Development</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Full-Stack Web Apps</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>API Development</motion.a></li>
            </ul>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Company</h4>
            <ul>
              <li><motion.a href="#" whileHover={{ x: 5 }}>About Us</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Projects</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Contact</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Blog</motion.a></li>
            </ul>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Legal</h4>
            <ul>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Privacy Policy</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Terms of Service</motion.a></li>
              <li><motion.a href="#" whileHover={{ x: 5 }}>Cookie Policy</motion.a></li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} CodeYug. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
