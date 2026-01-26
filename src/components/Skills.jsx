import React from 'react'
import { motion } from 'framer-motion'
import { div } from 'framer-motion/client'
import { skills } from '../assets/assets'

const Skills = () => {
  return (
 <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false,amount: 0.2 }}
        id='skills'
        className='py-20 bg-gradient-to-b from-dark-100 to-dark-200'
    >
        <div className='container mx-auto px-6'>
            <h2 className='text-4xl font-bold text-center mb-6'>My
                 <span className='gradient-text'> Skills</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
            Here are some of the technical skills and technologies I excel in:
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
        {
            skills.map((skill, index)=>(
                <div key={index} className='group relative overflow-hidden bg-gradient-to-br from-dark-300 to-dark-400 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-xl hover:shadow-purple/35 cursor-pointer border border-purple/30 hover:border-purple/45'>
                    <div className='absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-r from-purple/40 via-purple-light/30 to-purple/50 blur-lg'></div>
                    <div className='flex items-center mb-4 relative'>
                        <div className="w-12 h-12 mr-6 rounded-xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-dark-100 shadow-md shadow-purple/30">
                          <skill.icon className="w-6 h-6"/>
                        </div>
                        <h3 className='text-xl font-semibold'>{skill.title}</h3>
                    </div>
                    <p className='text-gray-400 mb-4'>{skill.description}</p>
                                        <div className='flex flex-wrap mt-4 gap-2 relative'>
                                                {skill.tags.map((tech)=>(
                                                        <span key={tech} className='px-3 py-1 bg-dark-400/40 border border-purple/25 rounded-full text-sm text-purple-light/90 hover:bg-purple/10 transition-colors duration-200 cursor-default shadow-[0_0_0_1px_rgba(79,139,255,0.08)]'>
                                                                {tech}
                                                        </span>
                                                )
 )}
                                        </div>
                                        <div className='mt-4 pt-4 border-t border-purple/15 relative'>
                                            <div className='h-2 bg-dark-400/40 rounded-full overflow-hidden'>
                                                <div className='h-full bg-gradient-to-r from-purple-dark to-purple-light rounded-full' style={{width: '85%', animation: 'none'}}></div>
                                            </div>
                                            <div className='absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                                        </div>
                </div>
 ))
        }
            </div>
        </div>
 </motion.div>
  )
}

export default Skills