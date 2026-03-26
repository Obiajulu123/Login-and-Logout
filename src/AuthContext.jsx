import { createContext, useState } from "react";
  

export const AuthContext = createContext(null)

export const AuthContextProvider = (props)=>{
    const [name,setName] = useState('')
    const [user,setUser] = useState({name:'',isAuth:false})

       function Logincode(e){
        e.preventDefault()
        if(!name.trim())return
        setUser({name:name, isAuth:true})
       alert(name)
    }

     function Logoutcode(e){
        e.preventDefault()
        setUser({name:name, isAuth:false})
       alert('LOGGED OUT')
    }


    const contextValue = {name, setName, user, setUser, Logincode, Logoutcode}

    return (
        <AuthContext.Provider value={contextValue}>
            {props.children}
        </AuthContext.Provider>
    )


}