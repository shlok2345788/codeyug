import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero({ scrollToSection, contactRef }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 1.2, 
        ease: 'easeOut',
        delay: custom * 0.1,
      },
    }),
  }

  // Animated floating particles
  const particles = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    duration: 4 + i,
    delay: i * 0.5,
  }))

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
        
        {/* Animated particles */}
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="particle"
            initial={{ 
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
              opacity: 0,
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="hero-title"
          variants={titleVariants}
          custom={0}
        >
          Building the Future with
        </motion.h1>

        <motion.h1 
          className="hero-title gradient-title"
          variants={titleVariants}
          custom={1}
        >
          <span className="gradient-text">Full-Stack Solutions</span>
        </motion.h1>

        <motion.p 
          className="hero-subtitle"
          variants={itemVariants}
        >
          From idea to deployment, CodeYug delivers complete software solutions.
        </motion.p>

        <motion.div
          className="hero-cta-container"
          variants={itemVariants}
        >
          <motion.button
            className="cta-button primary"
            onClick={() => scrollToSection(contactRef)}
            whileHover={{ 
              scale: 1.08,
              rotateZ: 2,
            }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 40px rgba(59, 130, 246, 0.6)',
                '0 0 60px rgba(139, 92, 246, 0.4)',
                '0 0 20px rgba(59, 130, 246, 0.3)'
              ] 
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.span
              animate={{ 
                textShadow: [
                  '0 0 0px rgba(255,255,255,0)',
                  '0 0 10px rgba(255,255,255,0.8)',
                  '0 0 0px rgba(255,255,255,0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Get Started
            </motion.span>
          </motion.button>
          <motion.button
            className="cta-button secondary"
            whileHover={{ 
              scale: 1.08,
              boxShadow: '0 0 20px rgba(96, 165, 250, 0.5)',
              rotateZ: -2,
            }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Floating icons */}
      <motion.div
        className="hero-float"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="floating-icon"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div className="icon-inner">🚀</div>
        </motion.div>
      </motion.div>

      {/* Additional floating elements */}
      <motion.div
        className="hero-float-secondary"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="floating-icon secondary"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          <div className="icon-inner">⚡</div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  )
}
