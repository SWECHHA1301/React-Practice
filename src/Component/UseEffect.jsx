import React, { useEffect, useState } from "react";

// useEffect is a React Hook used to perform side effects in a functional component.

// Side effects include:
// - Fetching API data.
// - Setting timers.
// - Adding event listeners.
// - Updating document titles.
// - Working with local storage.

const UseEffect = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(10);

  function aChange(){
    console.log('A is changing')
  }

    function bChange(){
    console.log('B is changing')
  }

  useEffect(function(){
    aChange()
    
  },[a]);

    useEffect(function(){
    bChange()
    
  },[b]);

  return (
    <div>
      <div className="h-screen w-screen bg-amber-950 text-white flex flex-col justify-center items-center gap-4">
        <h1 className="text-4xl font-bold border px-24 py-12">{a}</h1>
        <h1 className="text-4xl font-bold border px-24 py-12">{b}</h1>
        <div className=" flex gap-12">
          <button
            onClick={() => {
              setA(a + 1);
            }}
            className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded"
          >
            Change A
          </button>
          <button
            onClick={() => {
              setB(b - 1);
            }}
            className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded"
          >
            Change B
          </button>
        </div>
      </div>
    </div>
  );
};

export default UseEffect;
