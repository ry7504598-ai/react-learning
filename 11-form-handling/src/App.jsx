import React from 'react'

const App = () => {
  const sumbitHandler = (e)=>{
    e.preventDefault();
    console.log("Form Sumbitted");
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        sumbitHandler(e)
      }}>
        <input type="text" placeholder='Enter Your Name ' />
        <button>Sumbit</button>
      </form>
    </div>
  )
}

export default App
