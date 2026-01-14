import React from 'react'
import Card from './Card'
import image1 from '../images/image1.jpg' 
import image2 from '../images/image2.jpg'

function Cardparent() {
  return (
    <div>
        <div className='display'>
        <Card heading='heading1' para='para1' img={image1}/>
        <Card heading='heading2' para='para2' img={image2} />
        <Card heading='heading3' para='para3' img={image1}/>
        </div>
        <div className='display'>
        <Card heading='heading4' para='para4' img={image2}/>
        <Card heading='heading5' para='para5' img={image1}/>
        <Card heading='heading6' para='para6' img={image2} />
        </div>
        
    </div>
  )
}

export default Cardparent