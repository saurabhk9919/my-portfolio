import { div, nav } from 'framer-motion/client'
import React from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

const Navbar = () => {

 const[showMenu, setShowMenu] = React.useState(false);

  return (
  <nav className='fixed w-full z-50 bg-dark-100/95 backdrop-blur-md py-4 px-8 shadow-2xl border-b border-purple/40'>
    <div className='container mx-auto flex justify-between items-center'>
    <div>
        <a href="#" className='text-3xl font-bold text-white'>Saurabh
            <span className='text-purple'>Kashyap</span>
            <div className='w-4 h-4 bg-purple rounded-full'></div>
        </a>
    </div>
<div className='hidden md:flex space-x-10'>
    <a href="#home" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>Home</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>

     <a href="#about" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>About</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>

     <a href="#skills" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>Skills</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>

     <a href="#projects" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>Projects</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>

     <a href="#experience" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>Experience</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>

     <a href="#contact" className='relative text-white hover:text-purple-light transition duration-300 group'>
        <span>Contact</span>
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-purple to-purple-light transition-all duration-300 group-hover:w-full"></span>
    </a>
</div>
  

  {/* mobile menu */}

<div className='md:hidden'>
  {
    showMenu ? 
      <FaXmark
        className='text-2xl cursor-pointer text-white'
        onClick={() => setShowMenu(!showMenu)}
      />
    :
      <FaBars
        className='text-2xl cursor-pointer text-white'
        onClick={() => setShowMenu(!showMenu)}
      />
  }
</div>
</div>

{/* mobile menu items */}
{
    showMenu && (
        <div className='md:hidden mt-4 bg-dark-300/95 backdrop-blur-md h-screen rounded-lg p-4 flex flex-col space-y-6 shadow-2xl border border-purple/40'>
             <a  onClick={() => setShowMenu(!showMenu)} href="#home" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>Home</span>
       
    </a>

     <a  onClick={() => setShowMenu(!showMenu)} href="#about" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>About</span>
       
    </a>

     <a  onClick={() => setShowMenu(!showMenu)} href="#skills" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>Skills</span>
       
    </a>

     <a  onClick={() => setShowMenu(!showMenu)} href="#projects" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>Projects</span>
        
    </a>

     <a  onClick={() => setShowMenu(!showMenu)} href="#experience" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>Experience</span>
       
    </a>

     <a  onClick={() => setShowMenu(!showMenu)} href="#contact" className='relative text-white hover:text-purple transition duration-300 group'>
        <span>Contact</span>
        
    </a>

        </div>
    )
}

  </nav>
  )
}

export default Navbar