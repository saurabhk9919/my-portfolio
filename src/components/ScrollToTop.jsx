import React, { useState, useEffect } from 'react'
import { FaArrowUp } from 'react-icons/fa'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  return (
    <div className='fixed bottom-8 right-8 z-40'>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className='w-12 h-12 bg-gradient-to-r from-purple to-purple-light text-white rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-purple/50 transition-all duration-300 transform hover:scale-110 pulse-glow'
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  )
}

export default ScrollToTop
