import React from 'react'
import {ChessQueen} from 'lucide-react'

function Aboutus() {
  return (
    <div>
      <div>
      <h1><ChessQueen size={40} />About Us</h1>
      </div>
      <p className="text-lg text-gray-600 mb-6">
        Welcome! This is a sample multipage React app .
        Our goal is to learn how to structure real-world applications with pages and reusable components.
      </p>
      
    </div>
  )
}

export default Aboutus