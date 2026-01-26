import React from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLink, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { FaGithub, FaX, FaLinkedinIn } from 'react-icons/fa6'



const Contact = () => {
  return (
   <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }} 
      viewport={{ once: false, amount: 0.2 }}
      id='contact'
      className='py-20 bg-gradient-to-b from-dark-200 to-dark-100'>
        <div className='container mx-auto px-6'>
         <h2 className='text-3xl font-bold text-center mb-4'>
                Get in <span className='gradient-text'>Touch</span> 
         </h2>
          <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                I'm currently open to new opportunities and collaborations. Feel free to reach out to me via the contact form below or through my social media channels.
          </p>
<div className='grid grid-cols-1 lg:grid-cols-2 max-w-5xl mx-auto'>
<div>
  <form className='space-y-6'>
    <div>
      <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
      <input type="text" id="name" className='w-full px-4 py-3 bg-dark-300/60 border border-purple/50 rounded-lg text-gray-300 placeholder-gray-500 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/50 transition duration-300' placeholder='Enter your name'/>
    </div>
    <div>
      <label htmlFor="email" className='block text-gray-300 mb-2'>Your Email</label>
      <input type="email" id="email" className='w-full px-4 py-3 bg-dark-300/60 border border-purple/50 rounded-lg text-gray-300 placeholder-gray-500 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/50 transition duration-300' placeholder='Enter your email'/>
    </div>
    <div>
      <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
      <textarea id="message" rows="5" className='w-full px-4 py-3 bg-dark-300/60 border border-purple/50 rounded-lg text-gray-300 placeholder-gray-500 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/50 transition duration-300' placeholder='Enter your message'></textarea>
    </div>
    <button type="submit" className='w-full px-6 py-3 bg-gradient-to-r from-purple to-purple-light text-white rounded-lg hover:shadow-lg hover:shadow-purple/70 transition-all duration-300 font-medium'>
      Send Message
    </button>
  </form>
</div>
{/* contct info */}
<div className='space-y-8 mt-10 lg:mt-0 lg:pl-20'> 
  <div className='flex items-start'>
<div className='text-purple text-2xl mr-4'>
   <FaMapMarkerAlt />
</div>
<div>
  <h3 className='text-lg font-semibold mb-2'>Location</h3>
    <p className='text-gray-400'>New Delhi, India</p>
</div>
  </div>

<div className='flex items-start'>
<div className='text-purple text-2xl mr-4'>
   <FaEnvelope />
</div>
<div>
  <h3 className='text-lg font-semibold mb-2'>Email</h3>
    <p className='text-gray-400'>saurabhkashyap7732@gmail.com</p>
</div>
  </div>
  
  <div className='flex items-start'>
<div className='text-purple text-2xl mr-4'>
   <FaPhone />
</div>
<div>
  <h3 className='text-lg font-semibold mb-2'>Phone</h3>
    <p className='text-gray-400'>+91 9519531166</p>
</div>
  </div>

  <div className='pt-4'>
    <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
    <div className='flex space-x-4'>
   
    <a href="#" className='w-12 h-12 rounded-full
     bg-dark-300/60 border border-purple/50 flex items-center justify-center text-purple hover:bg-purple hover:text-white
     transition duration-300'>
      <FaGithub />
    </a>

     <a href="#" className='w-12 h-12 rounded-full
     bg-dark-300/60 border border-purple/50 flex items-center justify-center text-purple-light hover:bg-gradient-to-r hover:from-purple hover:to-purple-light hover:text-white
     transition duration-300'>
      <FaLinkedinIn />
    </a>

     <a href="#" className='w-12 h-12 rounded-full
     bg-dark-300/60 border border-purple/50 flex items-center justify-center text-purple hover:bg-purple hover:text-white
     transition duration-300'>
      <FaX />
    </a>
    </div>

  </div>

  </div>
</div>
        </div>

   </motion.div>
    
  )
}

export default Contact