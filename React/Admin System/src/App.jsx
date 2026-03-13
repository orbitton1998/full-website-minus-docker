import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes , Route } from 'react-router-dom'
import HomePage from './Home/Home'
import Login from './Login/Login'
import PageNotFound from './PageNotFound/PageNotFound'
import StatisticsPage from './Statistics/Statistics'
import Layout from './components/Layout'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './context/ProtectedRoutes.jsx'
import AboutPage from './About/About.jsx'


function App() {

  return (
    <>
    <AuthProvider>
    <Layout>
      <Routes>

        <Route path = '/' element={<HomePage/>}/>

        <Route path = '/login' element={<Login/>}/>

        <Route path = '/stats' element={
            <ProtectedRoute requiredAdmin={true}>
            <StatisticsPage/>
            </ProtectedRoute>
}/>

        <Route path = '/about'element ={<AboutPage/>}/>

      <Route path='*' element = {<PageNotFound />}/>

      </Routes>
     </Layout>
    </AuthProvider>
    </>
  )
}

export default App
