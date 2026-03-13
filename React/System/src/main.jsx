import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from './Login/Login.jsx'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'

const root = ReactDOM.createRoot(document.getElementById('root'))

// import Vacations from './Main Page/VacationMain.jsx'
import Vacations from './Main Page/VacationsMain'
import Register from './Register/Register'
import AddVacation from './Add Vacation/AddVacation'


import App from './App.jsx'


root.render(
  <BrowserRouter>
  <AuthProvider>
    <App/>
    </AuthProvider>
  </BrowserRouter>,
)
