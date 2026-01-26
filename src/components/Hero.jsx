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
      className='relative overflow-hidden min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-br from-[#080b12] via-[#0c101a] to-[#0f1726]'
      >
        {/* subtle hero overlays */}
        <div className='pointer-events-none absolute inset-0 opacity-25'>
          <div className='absolute -top-32 -right-16 w-96 h-96 bg-gradient-to-bl from-purple/50 via-transparent to-transparent blur-3xl animate-pulse-slow'></div>
          <div className='absolute -bottom-40 -left-10 w-[32rem] h-[32rem] bg-gradient-to-tr from-purple-dark/35 via-transparent to-transparent blur-[120px]'></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(92,240,213,0.08),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(79,139,255,0.07),transparent_30%)]"></div>
          <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:120px_120px] mix-blend-soft-light'></div>
        </div>
        <div className='container mx-auto px-6 flex-col md:flex-row flex items-center justify-between'>
            <div className='md:w-1/2 mb-10 md:mb-0'>
                <h1 className='text-3xl md:text-6xl font-bold text-white mb-6'>
                    Hi, I'm <span className='gradient-text text-3xl md:text-6xl'>Saurabh Kashyap</span>
                </h1>
                <h2 className='text-2xl md:text-4xl font-semibold text-white mb-4 typewriter'>Full Stack Developer</h2>
                <p className='text-gray-400 text-lg leading-relaxed'>I build scalable and efficient web applications with modern technologies. Passionate about creating beautiful and functional digital experiences.</p>
                <div className='mt-8 flex space-x-4'>
                    <a href="#projects" className='group px-8 py-3 bg-gradient-to-r from-purple to-purple-light rounded-lg font-medium hover:shadow-2xl hover:shadow-purple/60 transition-all duration-300 text-white relative overflow-hidden'>
                      <span className='relative z-10'>View Work</span>
                      <div className='absolute inset-0 bg-gradient-to-r from-purple-light to-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                    </a>
                    <a href="#contact" className='px-8 py-3 border-2 border-purple rounded-lg font-medium hover:bg-purple/15 transition-all duration-300 text-purple-light hover:border-purple-light'>Contact Me</a>
                </div>
            </div>
            
           <div className='md:w-1/2 flex justify-center'>
  <div className='relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center float'>
    
    {/* glowing circle */}
    <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple via-purple-light to-purple opacity-60 blur-3xl animate-pulse-slow'></div>

    {/* secondary glow */}
    <div className='absolute inset-12 rounded-full bg-gradient-to-l from-purple-dark to-purple opacity-40 blur-2xl'></div>

    {/* image */}
    <motion.img 
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      src={assets.myimg}
      alt="Profile"
      className='w-64 h-64 md:w-80 md:h-80 object-cover z-10 rounded-full shadow-2xl shadow-purple/50 border-4 border-purple/30'
    />

  </div>
</div>

            </div>
       
    </motion.div>
  )
}

export default Hero