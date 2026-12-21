import React, { useState } from "react";
import axios from "axios";

const FetchAPI = () => {
  //   const getData = async () => {
  //     const response = await fetch('https://jsonplaceholder.typicode.com/users')
  //     const data = await (response.json())
  //     console.log(data)
  //   }

  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");

    setData(response.data);
  };

  return (
    <div className="bg-gray-600 h-screen w-screen flex justify-center items-center flex-col ">
      <button
        className=" text-white font-bold py-2 px-4 rounded border"
        onClick={getData}
      >
        Get Data
      </button>

      <ul className="flex flex-col flex-wrap">
        {data.map((elem, idx) => {
          return (
            <li key={elem.id}>
              Hello, {elem.author} {idx}
             
            </li>
            
          );
        })}
      </ul>
    </div>
  );
};

export default FetchAPI;
