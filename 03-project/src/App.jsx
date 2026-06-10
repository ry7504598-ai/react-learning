import React from 'react'
import Left from './Componants/Left'
import Right from './Componants/Right'
import Navbar from './Componants/Navbar'
import PageContent from './Componants/PageContent'

const App = () => {
  return (
    <div className='h-screen w-full bg-black text-white  '>
      <Navbar/>
    <div className='flex justify-between '>
       <Left/>
       <Right/>
     
    </div>
  </div>
  
    
    
  )
}

export default App
