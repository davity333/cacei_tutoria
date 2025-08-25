import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentsPage from './Components/Pages/StudentsPage'
import { BrowserRouter } from 'react-router-dom';
import AppRouters from './Routers/AppRoutes'
function App() {
  return (
    <>
    <BrowserRouter>
      <AppRouters />
    </BrowserRouter>
    </>
  )
}

export default App
