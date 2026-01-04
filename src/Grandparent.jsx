import React from 'react'
import Parent from './Parent.jsx'

const Grandparent = () => {
  
  return (
    
    <div className='box'>Grandparent Component
    <Parent/>
    
    </div>
   
  )
}

export default Grandparent;