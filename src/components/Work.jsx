import React from 'react'
import { motion } from 'framer-motion'
import { workData } from '../assets/assets'

const Work = () => {
  return (
   <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='experience'
      className='py-20 bg-gradient-to-b from-dark-100 to-dark-200'
   >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>    
                My <span className='gradient-text'>Work Experience</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                Here is a summary of my professional work experience.
            </p>
            <div className='max-w-3xl mx-auto'>
                <div className='space-y-12'>
                    {
                        workData.map((data, index)=>(
                            <div key={index} className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-[2px] before:h-full before:bg-gradient-to-b before:from-purple before:to-purple-light
                            cursor-pointer hover:-translate-y-2 transition-all duration-300">
                   <div className='absolute left-[-0.5rem] top-0 w-6 h-6 bg-purple rounded-full'>

                   </div>

                   <div className='p-6 bg-gradient-to-br from-dark-300 to-dark-400 rounded-2xl border border-purple/40 shadow-lg hover:shadow-purple/50'>
                    <div className='flex justify-between items-start mb-2'>
                        <h3 className='text-xl font-semibold'>{data.role}</h3>
                        <span className='px-3 py-1 bg-gradient-to-r from-purple/20 to-purple-light/20 text-purple-light 
                        rounded-full text-xs md:text-sm border border-purple/30'>{data.duration}</span>
                     </div>
                    <p className='text-gray-500 mb-2'>{data.company}</p>
                    <p className='text-gray-300'>{data.description}</p>
                   </div>
                    </div>
                    ))
                    }

                </div>
                </div>
        </div>
   </motion.div>
  )
}

export default Work