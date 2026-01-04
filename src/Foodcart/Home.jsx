import React, { useState } from 'react';
import data from '../assets/Products.json';
import Product from './Product';
 import "./Home.css"


const Home = ({cart,setCart}) => {
  const [Products, setProducts] = useState(data);

  return (
    <div className='product-container'>


      {Products.map((product) => (
        <Product key={product.id} product={product} cart={cart} setCart={setCart}/>
        // <div className='product-card' key={product.id}>
        //   {/* <img src={product.image} alt={product.name} className='product-img' /> */}
        //   <h3>{product.name}</h3>
        //   <p>Price: ₹{product.amt}</p> 
        //   <button>Add to Cart</button> 
        // </div>
      ))}


    </div>
  );
}; 

export default Home;
