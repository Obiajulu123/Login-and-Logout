import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import { AuthContextProvider } from '../AuthContext'

const App1 = () => {
  return (
    <div>
      <AuthContextProvider>
        <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/profile' element={<ProfilePage />}/>
        <Route path='/login' element={<LoginPage />}/>
        <Route path='*' element={<h1 style={{color:'red', display:'flex',justifyContent:'center',alignItems:'center'}}>NOT FOUND PAGE</h1>} />
      </Routes>
      </AuthContextProvider>
    </div>
  )
}

export default App1
