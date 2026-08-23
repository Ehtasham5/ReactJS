import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 w-full h-full p-6 flex flex-col justify-between">
      <h2 className="bg-white text-2xl font-medium rounded-full h-8 w-8 flex items-center justify-center">
        {props.id+1}
      </h2>
      <div>
        <p className="text-lg mb-7 text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam,
          assumenda.
        </p>
        <div className="flex justify-between">
          <button style={{backgroundColor:props.color}} className="rounded-full px-6 py-2 font-medium text-white">
            {props.tag}
          </button>
          <button style={{backgroundColor:props.color}} className="rounded-full px-3 py-2 font-medium text-white">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
