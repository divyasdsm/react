
import React, { useState } from 'react'
import { ThemeContext } from './ThemeContext'

function ThemeProvider({children}) {
    const [theme,setTheme] = useState('bg-amber-100')

    const handleTheme = () => {
        setTheme(theme === 'bg-amber-100' ? 'bg-amber-400' : 'bg-amber-100')
    }

  return (
    <div>
        <ThemeContext.Provider value={{theme,handleTheme}}>
            {children}
        </ThemeContext.Provider>
    </div>
  )
}

export default ThemeProvider