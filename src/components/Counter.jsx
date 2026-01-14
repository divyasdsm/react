import React, { useState } from 'react'

const  Counter = () => {
    const [count, setCount] = useState(0);
    const increments = () => {
setCount(count+1);
    }
    const decrements = () => {
        setCount(count-1);
    }

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={increments}>Increment</button>
        <button onClick={decrements}>Decrement</button>
    </div>
  )
}

export default Counter