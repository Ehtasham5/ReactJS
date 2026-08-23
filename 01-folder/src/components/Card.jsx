import React from 'react'

const Card = (props) => {

  console.log(props.name, props.age)
  return (
    <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1734463718301-d74b7e9e46dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8" alt="" />
        <h1>{props.name}, {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>Add to cart</button>
    </div> 
  )
}

export default Card