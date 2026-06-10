import React from 'react'

const Form = () => {
    return (
        <div className='h-4/5 flex items-center flex-col border-8 border-b-fuchsia-700 '>
            <div>
                <h1 className='font-medium mask-y-from-stone-950'>Form Validation</h1>
            </div>
            <div>
                <label htmlFor="">First Name</label>
                <input type="text" placeholder='Enter Your Name ' />
            </div>
            <div>
                <label htmlFor="">Last Name</label>
                <input type="text" placeholder='Enter Your Name ' />
            </div>
            <div>
                <label htmlFor="">Email Id</label>
                <input type="text" placeholder='Enter Your Name ' />
            </div>
            <div>
                <label htmlFor="">Phone Num</label>
                <input type="text" placeholder='Enter Your Name ' />
            </div>

            <div>
                <label htmlFor="">DOB</label>
                <input type="date" placeholder='Enter Your Name ' />
            </div>

            <div>
              <label htmlFor=""></label>
            </div>

        </div>
    )
}

export default Form
