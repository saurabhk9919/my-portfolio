import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6, ease:'easeOut'}}
      viewport={{ once: true }}
      id='home'
      className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a]
       via-[#2d2d2d] to-[#1a1a1a]'
      >
        <div className='container mx-auto px-6 flex-col md:flex-row flex items-center justify-between'>
            <div className='md:w-1/2 mb-10 md:mb-0'>
                <h1 className='text-3xl md:text-6xl font-bold text-white mb-6'>
                    Hi, I'm <span className='text-purple'>Saurabh Kashyap</span>
                </h1>
                <h2 className='text-2xl md:text-4xl font-semibold text-white mb-4 typewriter'>Full Stack Developer</h2>
                <p className='text-gray-400 text-lg'>I build scalable and efficient web applications with modern technologies.</p>
                <div className='mt-8 flex space-x-4'>
                    <a href="#projects" className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300'>View Work</a>
                    <a href="#contact" className='px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300'>Contact Me</a>
                </div>
            </div>
            
           <div className='md:w-1/2 flex justify-center'>
  <div className='relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center'>
    
    {/* glowing circle */}
    <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink opacity-70 blur-xl animate-pulse-slow'></div>

    {/* image */}
    <motion.img 
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      src={assets.myimg}
      alt="Profile"
      className='w-64 h-64 md:w-80 md:h-80 object-cover z-10 rounded-full'
    />

  </div>
</div>

            </div>
       
    </motion.div>
  )
}

export default Hero