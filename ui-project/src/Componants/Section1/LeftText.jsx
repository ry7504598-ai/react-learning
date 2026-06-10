import React from 'react'
import 'remixicon/fonts/remixicon.css'
import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftText = () => {
  return (
    <div className='flex flex-col justify-between scroll-p-2.5 h-full w-1/3  '>
     
      <HeroText/>
      <Arrow/>
    </div>
  )
}

export default LeftText
