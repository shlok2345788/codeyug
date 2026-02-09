import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitStatus, setSubmitStatus] = useState(null)
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.name && formData.email && formData.message) {
      // Create WhatsApp message with form data
      const whatsappMessage = `Hello! I'm ${formData.name}\n\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
      const whatsappUrl = `https://wa.me/919987527499?text=${encodeURIComponent(whatsappMessage)}`
      
      // Redirect to WhatsApp
      window.open(whatsappUrl, '_blank')
      
      // Show success message and reset form
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      
      // Clear success message after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    }
  }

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="contact-wrapper"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div className="contact-info" variants={itemVariants}>
            <h2>Get In Touch</h2>
            <p>Have a project in mind? Let's discuss how we can help your business grow.</p>
            
            <div className="contact-details">
              <motion.div className="contact-item" whileHover={{ x: 10 }}>
                <span className="icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>shloklokhande07@gmail.com</p>
                </div>
              </motion.div>
              
              <motion.div className="contact-item" whileHover={{ x: 10 }}>
                <span className="icon">📱</span>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+91 9987527499</p>
                </div>
              </motion.div>
              
              <motion.div className="contact-item" whileHover={{ x: 10 }}>
                <span className="icon">💻</span>
                <div>
                  <h4>Portfolio</h4>
                  <p>codeyug.vercel.app</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.form className="contact-form" onSubmit={handleSubmit} variants={itemVariants}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <motion.input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <motion.input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell us about your project..."
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}
                transition={{ duration: 0.3 }}
              ></motion.textarea>
            </div>

            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message 
            </motion.button>

            {submitStatus === 'success' && (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                Thank you! Your message has been sent successfully.
              </motion.div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}
