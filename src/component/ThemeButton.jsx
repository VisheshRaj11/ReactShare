import React, { useContext } from 'react'
import ThemeContext from '../context/ThemeContexr'
import { Moon, Sun } from 'lucide-react';

const ThemeButton = () => {
 const {theme, setTheme} = useContext(ThemeContext);
  return (
    <button
    className='border-2 border-gray-400 rounded-full p-1 h-fit'
     onClick={() => setTheme(theme === "light" ? "dark":"light")}>
        {theme === "light" ? <Moon size={15}/> : <Sun size={15}/>}
    </button>
  )
}

export default ThemeButton;