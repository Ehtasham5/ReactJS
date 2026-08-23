import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

function App() {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  async function getData() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`,
    );
    setUserData(response.data);
    // console.log(response.data);
  }

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-400 text-2xl font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="h-screen bg-black text-white p-5 overflow-auto">
      <div className="flex h-[88%] flex-wrap gap-4 p-2">{printUserData}</div>
      <div className="flex justify-center items-center gap-6 p-4">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData("");
            }
          }}
          className="bg-amber-400 text-black cursor-pointer text-sm px-4 font-semibold py-2 active:scale-95 rounded"
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          onClick={() => {
            setIndex(index + 1);
            setUserData("");
          }}
          className="bg-amber-400 text-black cursor-pointer text-sm px-4 font-semibold py-2 active:scale-95 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
