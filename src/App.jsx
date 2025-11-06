import React from 'react'
import Home from './pages/Home'
import { ToastContainer } from 'react-toastify'


const App = () => {
  return (
    <div>
      <Home/>
      <ToastContainer autoClose={2000}/>
    
    </div>
  )
}

export default App
