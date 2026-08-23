import React from 'react'
import Card from '../src/components/Card'

const App = () => {
  return (
    <div className='parent'>

      <Card name="Ehtasham" age={20}/>
      <Card name="Affan" age={3}/>
      
    </div>
    // <div>Hello</div>
  )
}

export default App