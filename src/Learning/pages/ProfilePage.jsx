import React, { useContext } from 'react'
import { AuthContext } from '../../AuthContext'
import Loginout from './Loginout'

const ProfilePage = () => {
     
    const {name}  = useContext(AuthContext)
  return (
    <div>
      <h1>Profile</h1>
      <p>{name}</p>
      <Loginout />
    </div>
  )
}

export default ProfilePage
