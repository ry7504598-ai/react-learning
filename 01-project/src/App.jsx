import React from 'react'

const App = () => {
  return (
    <div className='parent'>
      <div className="card">
      <div className='upper'>
          <button>available</button>
          <h3>$55/hr</h3>
        </div>
        <div className="middle">
          <img src="https://i.pinimg.com/1200x/1d/d1/02/1dd102bed2ff0b8435ebf5a7b68cd5ac.jpg" alt="" />
          <h2>Rahul Wilson</h2>
          <h4>UI/UX designer</h4>
          <h5><i class="ri-building-fill"></i>  Epic Coders </h5>
          
        </div>
        <div className="bottom">
          <button>UI</button>
          <button>UX</button>
          <button>photoshop</button>
          <button>+4</button>
           </div>
           <div className='para'>
          <p>UI/UX Designer with 10+ years of experience in creating intuitive, user-centered digital products</p>
         <button> View Profile</button>
       </div>
      </div>
    </div>
  )
}

export default App
