import React from 'react'

const App = () => {

  function btnClicked(){
    console.log("Hello World");
  }

  return (
    <div>
      <h1>Hello Guys</h1>

      <button onClick={btnClicked}>Change user</button>
    </div>
  )
}

export default App