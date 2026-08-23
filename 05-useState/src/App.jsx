import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)

  function btnClicked(){
    setNum(prev => (prev + 1))
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Clicked</button>
    </div>
  )
}

export default App