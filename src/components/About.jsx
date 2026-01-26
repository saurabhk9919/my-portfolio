import React from 'react'
import { aboutInfo, assets } from '../assets/assets'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className='py-20 bg-gradient-to-b from-dark-200 to-dark-100'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
          About <span className='gradient-text'>Me</span>
        </h2>

        <p className='text-gray-400 text-center max-w-3xl mx-auto mb-16'>
          I'm Saurabh Kashyap, a passionate Full Stack Developer with expertise in building dynamic and responsive web applications. With a strong foundation in both front-end and back-end technologies, I specialize in creating seamless user experiences and efficient server-side solutions. My skill set includes JavaScript, React, Node.js, Express, and MongoDB, among others. I thrive in collaborative environments and am always eager to learn new technologies and improve my craft. Let's build something amazing together!
        </p>

        <div className='flex flex-col md:flex-row items-center gap-12'>
          <div className='md:w-1/2 rounded-2xl overflow-hidden shadow-lg'>
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.2 }}
              className='w-full h-full object-cover scale-90'
              src={assets.myimg}
              alt="About Me"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className='md:w-1/2'
          >
            <div className='rounded-2xl p-8'>
              <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>

              <p className='text-gray-400 leading-relaxed mb-6'>
                My journey into web development began with a fascination for how websites are built and function. Over the years, I have honed my skills through various projects, both personal and professional.
                <br /><br />
                I enjoy tackling complex problems and turning ideas into reality through code. When I'm not coding, I love exploring new technologies, contributing to open-source projects, and staying updated with industry trends.
              </p>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {aboutInfo.map((item, index) => (
                  <div
                    key={index}
                    className='bg-gradient-to-br from-dark-300 to-dark-400 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple/50 shadow-lg cursor-pointer border border-purple/40'
                  >
                    <div className='text-purple mb-4 text-4xl'>
                      <item.icon />
                    </div>
                    <h3 className='text-xl font-semibold mb-3'>{item.title}</h3>
                    <p className='text-gray-400 mt-2'>{item.description}</p>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default About
