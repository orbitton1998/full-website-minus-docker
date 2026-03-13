import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes , Route } from 'react-router-dom'
import Login from './Login/Login'
import Vacations from './Main Page/VacationsMain'
import Register from './Register/Register'
import AddVacation from './Add Vacation/AddVacation'
import PageNotFound from './PageNotFound/PageNotFound'



function App() {

  return (
    <>
      <Routes>
        <Route path = '/' element={<Vacations/>}/>
        <Route path = '/login' element={<Login/>}/>
        <Route path='/main' element = {<Vacations />}/>
        <Route path='/register' element = {<Register />}/>
        <Route path='/add' element = {<AddVacation />}/>
        <Route path='*' element = {<PageNotFound />}/>
      </Routes>
    </>
  )
}

export default App
