import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav-main'>
      <div className='nav-left'>
        <Link to='/'>Home</Link>
        <Link to='/profile'>Profile</Link>
      </div>
      <div className='nav-right'>
        <Link to='/login'>Login</Link>
      </div>
    </div>
  )
}

export default Navbar
