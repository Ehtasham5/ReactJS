import React from 'react'
import axios from "axios";

function App() {


  async function getData(){
    const response = await axios.get('https://picsum.photos/v2/list')
    console.log(response);
    
    // const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    // const data = await response.json()

    // console.log(data)
    
  }

  // console.log("Hello World")


  return (
    <div>
      <button onClick={getData}>Get Data</button>
    </div>
  )
}

export default App