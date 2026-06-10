import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-12 w-12 text-2xl font-semiboldbold flex justify-center items-center'>{props.id+1}</h2>
        <p className='text-xl leading-[1.1] text-white mt-32'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia doloribus tempora quod quisquam, accusamus eaque.</p>
        <div className='flex justify-between'>
            <button style={{backgroundColor: props.color}} className= 'text-white font-medium px-7 py-3 rounded-full'>{props.tag}</button>
            <button style={{backgroundColor: props.color}} className=' text-white font-medium px-3 py-3 rounded-full'><i className="ri-arrow-right-line"></i> </button>
        </div>
      </div>
  )
}

export default RightCardContent
