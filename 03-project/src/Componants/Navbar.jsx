import React from 'react'

const Navbar = () => {
  return (
    
      <div className='h-[10%] w-full  flex justify-between px-15 py-3'>
      <h4 className=' font-bold text-lg font-bold '>Panda <span className='text-yellow-300'>.</span></h4>
      <nav className='flex gap-5 text-sm font-light'
      ><a href="#">Home</a>
      <a href="#">Gallery</a>
      <a href="#">Blog</a>
      </nav>
    </div>
    
    
  )
}

export default Navbar
