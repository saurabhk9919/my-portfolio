import React from 'react'

const ProjectCard = ({ title, description, image, tech }) => {
  return (
    <div className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 shadow-md cursor-pointer'>
        <img src={image} alt={title} loading='lazy' className='w-full h-48 object-cover rounded-lg mb-4' />
<div className='p-6'>
    <h3 className='text-xl font-semibold mb-2'>{title}</h3>
    <p className='text-gray-400 mb-4'>{description}</p>
    <div className='flex flex-wrap gap-2 mb-4'>
        {tech.map((item, index)=>(
          <span key={index} className='px-3 py-1 bg-dark-400 rounded-full text-sm'>
            {item}
          </span>
        ))}
    </div>
    <div className='flex gap-2'>
          <a href="#" className='flex-1 text-center px-4 py-2 bg-purple-500 rounded-lg text-white
           hover:bg-purple-700 transition-colors duration-300'>View Project</a>
          <a href="#" className='flex-1 text-center px-4 py-2 border border-purple-600 rounded-lg text-purple-600
           hover:bg-purple-600 hover:text-white transition-colors duration-300'>Source Code</a>
    </div>
    </div> 
    </div>
  )
}

export default ProjectCard