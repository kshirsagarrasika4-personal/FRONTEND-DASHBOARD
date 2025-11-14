import { useEffect, useState } from 'react'
import './App.css'
import Dashboard from './Pages/Dashboard'
import { useTheme } from './context/ThemeContext'


function App() {
  
  const { theme, toggleTheme } = useTheme()
    useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);


  return (
    <>


    
<header style={{ padding: "1rem", textAlign: "right" }}>
        <button onClick={toggleTheme}>
          Switch to {theme === "dark" ? "Light" : "Dark"} mode
        </button>
      </header>

      <main style={{ padding: "1rem" }}>
        <h1>Dashboard</h1>
        <Dashboard />
      </main>
  
     
    </>
  )
}

export default App
