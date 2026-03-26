import React, { useContext } from 'react'
import { AuthContext } from '../../AuthContext'
const Loginout = () => {
  const {user, Logincode, Logoutcode } = useContext(AuthContext)

  return (
    <>
      {!user.isAuth ? <button onClick={Logincode}>LOGIN</button> : <button onClick={Logoutcode}> LOGOUT </button>}
    </>
  )
}

export default Loginout
