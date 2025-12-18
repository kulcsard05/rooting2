import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/home'
import {Routes, Route} from "react-router-dom"
import Navbar from './Pages/Navbar'
import About from './Pages/about'
import { Lekeres } from './Pages/Lekeres'
import Post from './Pages/post'



function App() {

  return (
    <div>
      
      <Navbar/>
      <Routes>
        <Route path ='/' element={<Home/>}/>
        <Route path ='/About' element={<About/>}/>
        <Route path='/Lekeres' element={<Lekeres />} />
        <Route path="/post" element={<Post/>} />
      </Routes>
      </div>
  )

}

export default App
