// import React, { useContext } from 'react'
// import Child from './Child.jsx'
// import { ThemeContext } from './App.jsx'

// const Parent = ({neme1}) => { 
//    const contextValue=useContext(ThemeContext)
//    console.log(contextValue);
   
//    const textStyle={
//     backgroundColor:neme1==="light"?"white":"black",
//     color:neme1==="light"?"black":"white"
//    }
//   return (
//     <div className='box'>Parent Component
//       <Child />
//       <h1 style={textStyle}> hellooooo {neme1}</h1>
//     </div>
//   )
// }

// export default Parent
import React, { useContext } from 'react'
import Child from './Child.jsx'
import { ThemeContext } from './App.jsx'

const Parent = () => {
  // ✅ Correct usage
  const { neme } = useContext(ThemeContext);
  console.log("Context Value:", neme);

  const textStyle = {
    backgroundColor: neme === "light" ? "white" : "black",
    color: neme === "light" ? "black" : "white"
  };

  return (
    <div className="box">
      Parent Component
      <Child />
      {/* use theme from context */}
      <h1 style={textStyle}>{neme}</h1>
    </div>
  );
};

export default Parent;
