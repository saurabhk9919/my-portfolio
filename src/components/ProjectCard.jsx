import React from 'react'

const ProjectCard = ({ title, description, image, tech }) => {
  return (
    <div className='bg-gradient-to-br from-dark-300 to-dark-400 rounded-2xl p-6 hover:-translate-y-3 transition-transform duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple/50 cursor-pointer border border-purple/40'>
        <img src={image} alt={title} loading='lazy' className='w-full h-48 object-cover rounded-lg mb-4' />
<div className='p-6'>
    <h3 className='text-xl font-semibold mb-2'>{title}</h3>
    <p className='text-gray-400 mb-4'>{description}</p>
    <div className='flex flex-wrap gap-2 mb-4'>
        {tech.map((item, index)=>(
          <span key={index} className='px-3 py-1 bg-dark-400/50 border border-purple/30 rounded-full text-sm text-purple-light'>
            {item}
          </span>
        ))}
    </div>
    <div className='flex gap-2'>
          <a href="#" className='flex-1 text-center px-4 py-2 bg-gradient-to-r from-purple to-purple-light rounded-lg text-white
           hover:shadow-lg hover:shadow-purple/50 transition-all duration-300'>View Project</a>
          <a href="#" className='flex-1 text-center px-4 py-2 border-2 border-purple rounded-lg text-purple-light
           hover:bg-purple/15 transition-all duration-300'>Source Code</a>
    </div>
    </div> 
    </div>
  )
}

export default ProjectCard