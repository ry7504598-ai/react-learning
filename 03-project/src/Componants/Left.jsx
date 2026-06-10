import React from 'react'

const Left = () => {
  return (
    <div className='h-screen w-[40%] flex flex-col  gap-1   '>
        <div className='py-12'><h1 className='px-25 text-[30px] text-yellow-300'>Welcome Back!</h1>
        <p className='px-22 text-[19px] font-light '>Don't have a account. <span className='text-yellow-300 font-bold'>Sign up</span></p>
        </div>
      <div className='ml-14 mt-2 font-bold text-[25px]'>
        <label  htmlFor="username">Username </label>
        <br />
        <input className='rounded-[30px] border-2 border-yellow-400  p-1 ' type="text" id="username" />


      </div>
      <div className='ml-14 mt-2 font-bold text-[25px]'>
        <label htmlFor="password">Password </label>
        <br />
        <input className='rounded-[30px] border-2 border-yellow-400  p-1' type="password" id="password" />
      </div>
        <div className='flex  m-2'>
          <input type="checkbox" className=' mt-2 ml-10 rounded-[50%]' />
          <span className='font-medium mt-2'>Remember Me</span>
        <h3 className='ml-25 text-yellow-300 font-medium mt-2'>Forget Password?</h3>
         </div>
         <div  ><button className='bg-yellow-400/60  text-w h-[40px] w-[57%] ml-16 font-medium rounded-[30px] border-2  border-yellow-400'  >Sign In</button></div>
        
       

    </div>
  )
}

export default Left
