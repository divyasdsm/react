import React from 'react'
import '../demo.css'

function Card(props) {
  return (
    <div>

    <img src={props.img} className='demoimg' />
    <h6>{props.heading}</h6>
    <p>{props.para}</p>
    </div>
    
  )
}

export default Card