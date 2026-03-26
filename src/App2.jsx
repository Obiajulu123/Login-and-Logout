import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'

function Homepage(){
    return <h1>Home Page</h1>
}
function Aboutpage(){
    return <h1>ABOUT PAGE</h1>
}

const App2 = () => {
  return (
    <div>
        <nav>
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
        </nav>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/about' element={<Aboutpage />} />
        <Route path='*' element={<Aboutpage />} />
      </Routes>
    </div>
  )
}

export default App2
