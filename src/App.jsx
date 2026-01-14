import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
// import Demo from './components/Demo'
import Card from './components/Card'
import Cardparent from './components/Cardparent'
import Layouts from './Layouts'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <h2>Hello </h2> */}
    {/* <Cardparent /> */}
    <Layouts/>
    
    </>
  )
}

export default App
