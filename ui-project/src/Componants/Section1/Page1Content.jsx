import React from 'react'
import LeftText from './LeftText'
import Right from './Right'

const Page1Content = (props) => {
  
  return (
    <div className=' py-9 px-8 flex gap-10 items-center h-[90vh] bg-white'>
      <LeftText/>
      <Right users={props.users}/>
    </div>
  )
}

export default Page1Content
