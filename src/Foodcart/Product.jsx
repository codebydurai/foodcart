import React from 'react'
import "./Product.css"

const Product = ({ product, cart, setCart }) => {
  // is a condition of product name above 20characters
  const name = product.name.length > 7 ? product.name.substring(0, 20) + ".." : product.name;

  const addcart = () => {
     setCart([...cart,product])
  }

  const removecart = () => {
     setCart(cart.filter((c)=>c.id  !== product.id))
  }
  return (
    <div className='product'>

      <div className="img">
        <img src={product.pic} alt={product.name} className='product-img' />
      </div>

      <div className="details">

        <h3>{name}</h3>
        <p>Price rs: ₹{product.amt}</p>

        {cart.includes(product) ? (
          <button className='btnremove' onClick={removecart}>Remove From  cart</button>
        ):
        (
          <button onClick={addcart}>Add to Cart</button>
        )
      }

      </div>

    </div>
  )
}

export default Product;