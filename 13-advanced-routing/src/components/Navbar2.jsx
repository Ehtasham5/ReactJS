import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar2() {
  const navigate = useNavigate();
  
  return (
    <div className="px-5 py-2 bg-cyan-700">
      <button
        onClick={() => {
          navigate("/");
        }}
        className="px-4 py-2 bg-amber-400 font-medium rounded m-2 active:scale-95"
      >
        Return to Home Page
      </button>
      <button
        onClick={() => {
          navigate(-1);
        }}
        className="px-4 py-2 bg-amber-400 font-medium rounded m-2 active:scale-95"
      >
        Back
      </button>
      <button
        onClick={() => {
          navigate(+1);
        }}
        className="px-4 py-2 bg-amber-400 font-medium rounded m-2 active:scale-95"
      >
        Next
      </button>
    </div>
  );
}

export default Navbar2;
