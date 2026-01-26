import React from 'react'

const Footer = () => {
  return (
    <div className='py-8 bg-gradient-to-r from-dark-300 via-dark-400 to-dark-300 border-t border-purple/40'>
         <div className='container mx-auto px-6 text-center'>
            <p className='text-gray-400'>&copy; {new Date().getFullYear()} Saurabh Kashyap. All rights reserved.</p>
         </div>
    </div>
  )
}

export default Footer