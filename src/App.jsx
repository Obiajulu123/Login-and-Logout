 import React, { useState } from 'react'
import Signup from './components/Signup'
 
 const Todos = ({ name }) => {
 const [toggle,setToggle] = useState(false)

//  const togglefn =()=>{
//     setToggle((prev)=>!prev)
//  }

const togglefn = ()=>{
  if(toggle){
    setToggle(false)
  }else{
    setToggle(true)
  }
}

  const todos = [
    {id:1, title:'run town'},
    {id:2, title:'Number two'},
    {id:3, title:'Number three'}
  ]
   return (
     <div>
       <h1>{name}</h1>
      {toggle ?  <ul>
        {todos.map((todo)=>(
           <li key={todo.id}>{todo.title}</li>
        ))}
       </ul>:<p>NO todo to toggle</p>}
        <button onClick={togglefn}>Toggle Todo</button>
     </div>
   )
 }
 

function App() {

  return (
    <>
       <Todos name = "Pedro" />
       <Signup />
    </>
  )
}

export default App
