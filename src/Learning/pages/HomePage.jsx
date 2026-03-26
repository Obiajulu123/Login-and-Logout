import React, { useContext } from 'react'
import './Homepage.css'
import { AuthContext } from '../../AuthContext'


const HomePage = () => {
    const {name, user} =useContext(AuthContext)
  return (
    <div className='home-wrapper'>
      <h1>HOME</h1>
      {user.isAuth && <h2>{name} is Logged in</h2>}
      <p>You are not logged in. go to login page to sign in</p>
    </div>
  )
}

export default HomePage
