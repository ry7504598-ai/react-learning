import React from 'react'

const Card = (props) => {
    console.log(props)
  return (
    <div className='child'>
        <img src={props.img} alt="" />
        <h1>{props.user}</h1>
        <h4>age :  {props.age} </h4>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam, accusamus.</p>
        <button>View Profile</button>
      </div>
  )
}

export default Card
