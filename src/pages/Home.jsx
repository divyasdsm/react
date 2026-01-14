import React, { useState } from 'react'
import { Landmark } from 'lucide-react'

function Home() {
  const [color, setColor] = useState('grey');
  const handleColor = () => {
    setColor(prevColor => (prevColor === 'grey' ? 'blue' : 'grey'))
  }

  return (
    <div> 
      <div style={{backgroundColor : color }}>
        <h2><Landmark size={40}/>Home Page</h2>
      </div>
      <p className="text-lg text-gray-600 mb-6">
        This is a sample multipage React application using <strong>React Router DOM</strong>.
      </p>    
      <button onClick={handleColor}>Background Color Change</button>
    </div>
  )
}

export default Home