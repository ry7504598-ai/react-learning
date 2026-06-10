import React from 'react'
import Card from './componants/Card'
import bro1 from "./assets/bro1.jpeg";
import bro2 from "./assets/bro2.jpeg";
import bro3 from "./assets/bro3.jpeg";
import bro4 from "./assets/bro4.jpeg";

const App = () => {
  return (
    <div className='parent'>
      <Card user = "Rahul" age  = {21} img = {bro1}/>
      <Card user = "Vikas" age  = {20} img = {bro2}/>
      <Card user = "Shiv" age  = {22} img = {bro3}/>
      <Card user = "Bhisam" age  = {16} img = {bro4}/>
      
    </div>
  )
}

export default App
