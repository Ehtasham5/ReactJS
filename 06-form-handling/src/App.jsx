import React, { useState } from "react";

const App = () => {

  const [title, setTitle] = useState('')

  function formSubmit(dets) {
    dets.preventDefault();
    console.log("Submitted", {title});

    setTitle('')
  }
  return (
    <div>
      <form
        action=""
        onSubmit={(dets) => {
          formSubmit(dets);
        }}
      >
        <input type="text"
         placeholder="Enter your name..."
         value={title}
         onChange={(dets)=>{
          setTitle(dets.target.value)
         }}
          />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
