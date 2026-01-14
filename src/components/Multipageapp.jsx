import React from 'react'
import { Link } from 'react-router-dom'
function Multipageapp() {
  return (
    <div>
        <nav>
            <ul style={{ listStyle: 'none'}}>
                <Link to='/'><li>Home</li></Link>
                <Link to='/about'><li>About</li></Link>
                <Link to='/contact-us'><li>Contact Us</li></Link>
            </ul>
        </nav>
    </div>
  )
}

export default Multipageapp