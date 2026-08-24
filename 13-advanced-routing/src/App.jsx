import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Product from './pages/Product'
import About from './pages/About'
import Error from './pages/Error'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import ContactDetails from './pages/ContactDetails'
import Navbar2 from './components/Navbar2'
import { Navigate } from 'react-router-dom'

function App() {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Navbar2 />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/contact/:contactId' element={<ContactDetails />} />

        

        <Route path='/product' element={<Product />}>
          <Route path='men' element={<Men />} />
          <Route path='women' element={<Women />} />
          <Route path='kids' element={<Kids />} />
        </Route>



        <Route path='*' element={<Error />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App