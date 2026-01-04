

// what is UseContext?
// usecontext is a react hook for accessing shared values across components
// without manually passing props through each level;
import React, { useState, createContext } from 'react'
import Header from './Foodcart/header.jsx'
import Home from './Foodcart/Home.jsx'
import Viewcart from './Foodcart/Viewcart.jsx'
import Contact from './Foodcart/Contact.jsx'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// ✅ Create context (not useContext here)

export const CartContext = createContext();
const App = () => {
  const [cart, setCart] = useState([])
  return (
    <>
      <CartContext.Provider value=
      {{cart, setCart}}>

        <BrowserRouter>
          <Header cart={cart} />
          <div className='container'>

            <Routes>
              {/* <Route path='/' element={<h1>Home Page</h1>}/> */}
              {/* ================>cart={cart} setCart={setCart} */}
              <Route path='/' element={<Home cart={cart} setCart={setCart}/>} />
              {/* <Route path='/Cart' element={<h1>Cart Page</h1>}/> */}
              {/* ================>cart={cart} setCart={setCart} */}
              <Route path='/Cart' element={<Viewcart cart={cart} setCart={setCart}/>} />

              <Route path='/contact' element={<Contact/>}/>
            </Routes>

          </div>
        </BrowserRouter>

      </CartContext.Provider>

    </>
  )
}

export default App;
