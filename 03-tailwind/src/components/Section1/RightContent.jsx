import React from 'react'
import RightCardTemp from './RightCardTemp'


const RightContent = (props) => {
  console.log(props)

  return (
    <div id ='right' className='flex flex-nowrap gap-10 p-4 h-full w-2/3 overflow-x-auto'>
      {props.users.map(function(elem, idx){
        return <RightCardTemp key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color}/>
      })}
    </div>
  )
}

export default RightContent