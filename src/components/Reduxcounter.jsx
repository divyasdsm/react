import React from 'react'
import { useDispatch, useSelector } from "react-redux";


function Reduxcounter() {
    const dispatch = useDispatch()
  return (
    <div>
        <h2>0</h2>
        <button onClick={()=>dispatch(Increment())}>Increment</button>
        <button onClick={()=> dispatch(Decrement())}>Decrement</button>
    </div>
  )
}

export default Reduxcounter