import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react'

function App() {

  // const [num, setNum] = useState(0)
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  useEffect(function(){
    console.log("useeffect is running.....");
    
  }, [a])
  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button onClick={()=>{
        setA(a+1) 
      }}>A</button>
      <button onClick={()=>{
        setB(b-1) 
      }}>B</button>
    </div>
  )
}

export default App