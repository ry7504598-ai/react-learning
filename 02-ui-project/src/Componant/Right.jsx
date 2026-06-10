import React from 'react'
import Navbar from './Navbar'

const Right = () => {
  return (
    <div className='h-full w-[100vw] bg-blue-500 flex flex-col items-start justify-start'>
     <Navbar/>
     <h1 className='h-[60px] w-[100%] py-12 px-10 text-white uppercase text-6xl font-bold'>One Piece</h1>
     <p className='h-[50vh] w-[70vh] py-12 px-10 text-white'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel obcaecati deserunt consequuntur natus dolore velit, dicta aperiam assumenda fugit voluptatibus placeat culpa nulla pariatur est odio, sunt voluptas quia maiores! Esse, nulla, repudiandae laudantium quia architecto enim vitae eos recusandae officiis reprehenderit aspernatur error nihil labore nostrum temporibus! Quo, modi!</p>
      <div className='h-[20vh] w-[50%]  px-10'>
        <button className='px-4 py-2 h-[40px] w-[40%] bg-red-500 text-white font-bold'>Read More <span><i class="ri-arrow-right-line"></i></span></button>
    </div>
    <div>
        
    </div>
      </div>
  )
}

export default Right
