import React, { useState, useEffect } from "react";

function Timers() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return <h2 className="text-xl font-mono p-4">Timer: {seconds}s</h2>;
}

export default Timers;
