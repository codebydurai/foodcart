

// import React, { useEffect, useState } from 'react'
// import "./Viewcart.css"

// const Viewcart = ({ cart, setCart }) => {
//   const [total, setTotal] = useState(0)

//   useEffect(() => {
//     setTotal(cart.reduce((acc, curr) => acc + parseInt(curr.amt), 0))
//   }, [cart])

//   const removeItem = (id) => {
//     const updatedCart = cart.filter(item => item.id !== id)
//     setCart(updatedCart)
//   }

//   return (
//     <>
//       <div className="cart-page">
//         <h1 className='cart-heading'>Cart Products</h1>

//         <div className='cart-container'>
//           {cart.map((product) => (
//             <div className="cart-product" key={product.id}>
//               <div className="img">
//                 <img src={product.pic} alt="cart-product" className='cart-img' />
//               </div>

//               <div className="cart-product-details">
//                 <h2>{product.name}</h2>
//                 <p>Price: ₹{product.amt}</p>
//                 <p>Quantity: 1</p>
//                 <button
//                   className='remove-btn'
//                   onClick={() => removeItem(product.id)}
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <h1 className='cart-amt'>Total Amount: ₹{total}</h1>
//       </div>
//     </>
//   )
// }

// export default Viewcart
import React, { useEffect, useState } from 'react'
import "./Viewcart.css"

const Viewcart = ({ cart, setCart }) => {
  const [total, setTotal] = useState(0)
  const [removingId, setRemovingId] = useState(null)

  useEffect(() => {
    setTotal(cart.reduce((acc, curr) => acc + parseInt(curr.amt), 0))
  }, [cart])

  const removeItem = (id) => {
    setRemovingId(id)
    setTimeout(() => {
      setCart(cart.filter(item => item.id !== id))
      setRemovingId(null)
    }, 400)
  }

  return (
    <div className="cart-page">
      <h1 className='cart-heading'>Cart Products</h1>

      <div className='cart-container'>
        {cart.map(product => (
          <div
            key={product.id}
            className={`cart-product ${removingId === product.id ? 'remove-anim' : ''}`}
          >
            <div className="img">
              <img src={product.pic} alt="cart-product" className='cart-img' />
            </div>

            <div className="cart-product-details">
              <h2>{product.name}</h2>
              <p>Price: ₹{product.amt}</p>
              <p>Quantity: 1</p>
              <button
                className='remove-btn'
                onClick={() => removeItem(product.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <h1 className='cart-amt'>Total Amount: ₹{total}</h1>
    </div>
  )
}

export default Viewcart

