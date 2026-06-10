import React from 'react'


const App = () => {
  return (
    <div className='w-full h-screen bg-pink-600 '>

      <div className='w-[70%] h-[90%] bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg  '>
        <div className='flex  justify-end font-bold text-[13px] px-4 py-4'>
          Already a Member? <span className=' text-[15px] text-amber-400'>Sign in</span>
        </div>
        <div className=' text-center font-bold'>
          Sign up
          
           <div className="absolute left-[35%]   top-\[15px]  w-[25%] h-1 bg-gray-300 flex justify-between items-center  m-5">
             
            <span className='rounded-full bg-orange-300 p-1  '> 1</span>
            
            <span className='rounded-full bg-orange-300 p-1  '>2</span>
            <span className='rounded-full bg-orange-300 p-1  '>3</span>
          </div>
        </div>
      </div>




    </div>

  )
}

export default App
