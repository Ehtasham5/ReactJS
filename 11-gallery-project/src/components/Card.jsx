import React from "react";

function Card(props) {
  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="w-45 overflow-hidden rounded-2xl h-40">
          <img
            className="w-full h-full object-cover"
            src={props.elem.download_url}
            alt=""
          />
          ;
        </div>
        <h2 className="font-bold text-lg">{props.elem.author}</h2>
      </a>
    </div>
  );
}

export default Card;
