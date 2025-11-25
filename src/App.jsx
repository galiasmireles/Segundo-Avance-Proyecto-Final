/*import { useState } from 'react'*/
//import './App.css'

import NavBar from './components/Navbar'
import Home from './pages/Home'
import Alimentos from './pages/Alimentos'
import Emprendedores from './pages/Emprendedores'
import Footer from './components/Footer'
import {Routes, Route} from "react-router-dom"

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <main className="main-content">
        <Routes>
          
          <Route path="/" element={<Home />} />
          <Route path="/alimentos" element={<Alimentos />} />
          <Route path="/emprendedores" element={<Emprendedores />}/>

        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
