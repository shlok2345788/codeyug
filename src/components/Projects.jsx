import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'AI Agency Platform',
    description: 'Advanced AI-powered analytics and prediction platform for enterprise solutions. Includes machine learning models for data analysis, forecasting, and intelligent decision-making.',
    image: '🤖',
    tags: ['AI/ML', 'Python', 'Analytics'],
    link: 'https://matrix-gules-three.vercel.app/',
  },
  {
    id: 2,
    title: 'Fuel Ordering App',
    description: 'Full-stack fuel ordering platform that allows users to easily order and deliver fuel to their vehicles. Real-time tracking and payment integration included.',
    image: '⛽',
    tags: ['React', 'Node.js', 'Real-time'],
    link: 'https://fuels-zeta.vercel.app/',
  },
  {
    id: 3,
    title: 'Student Dropout Prediction System',
    description: 'Intelligent ML system that predicts student dropout risk by analyzing academic performance, attendance, and engagement patterns. Helps institutions provide timely intervention.',
    image: '🎓',
    tags: ['Python', 'Machine Learning', 'Data Science'],
    link: 'https://dropout-front-29gn-offhna73k-shlok2.vercel.app/',
  },
]

export default function Projects() {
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

  const projectVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section className="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Our Projects</h2>
          <p>Showcase of our recent work and expertise</p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={projectVariants}
              whileHover={{ 
                y: -20, 
                boxShadow: '0 30px 60px rgba(59, 130, 246, 0.4)',
                rotateZ: 2,
              }}
              transition={{ duration: 0.3 }}
              onClick={() => project.link !== '#' && window.open(project.link, '_blank')}
              style={{ cursor: project.link !== '#' ? 'pointer' : 'default' }}
            >
              <motion.div
                className="project-image"
                whileHover={{ 
                  scale: 1.15,
                  rotateZ: 5,
                }}
                transition={{ duration: 0.5 }}
              >
                <span className="image-emoji">{project.image}</span>
              </motion.div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <motion.span
                      key={idx}
                      className="tag"
                      whileHover={{ scale: 1.1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                {project.link !== '#' && (
                  <motion.div
                    className="project-link-button"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    View Project →
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
