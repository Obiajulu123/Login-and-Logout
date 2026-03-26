import { useContext } from "react"
import { AuthContext } from "../../AuthContext"
import Loginout from "./Loginout"

const LoginPage = () => {

    const { name, setName, user, Logincode} = useContext(AuthContext)

 
    if (user.isAuth){
        return <><h1>{`${name} is already logged in`}</h1> <Loginout /></>
    } else{
    return   <div>
         
      <h1>Login</h1>
      <form onSubmit={Logincode}>
      <label>Name</label>
      <input 
      type='text'
      placeholder='type your name'
      value={name}
      onChange={(e)=>setName(e.target.value)}
      style={{marginLeft:'0.5rem'}}
      />
      <p>{name}</p>
      <Loginout />
      </form>
      {user.isAuth && <p>User is logged in</p>}
    </div> 
    }
}

export default LoginPage
