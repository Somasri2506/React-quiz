import React from 'react'
import Signup from './Signup'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Quiz from './Quiz'
import { useNavigate } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Signup/>}></Route>
        <Route path='/quiz' element={<Quiz/>}/>
      </Routes>
      </div>
  )
}
