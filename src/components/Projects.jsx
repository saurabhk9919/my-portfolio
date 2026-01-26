import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects as projectsData } from '../assets/assets'
import { FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.1 }}
      id='projects'
      className='py-20 bg-gradient-to-b from-dark-100 to-dark-200'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-5'>
          My <span className='gradient-text'>Projects</span>
        </h2>

        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
          Here are some of the projects I have worked on recently.
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          {projectsData.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        <div className='text-center mt-12'>
          <a href="#" className='inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple to-purple-light rounded-lg font-medium hover:shadow-lg hover:shadow-purple/70 transition duration-300 text-white'>
            <span>
              View More Projects
            </span>
            <FaArrowRight className="ml-2"/>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
