import React from 'react';
import { useState } from 'react';

const Counter = () => {

    const [num, setNum] = useState(10);

    function increaseNum() {
        setNum(num + 1);
    }

    function decreaseNum() {
        setNum(num - 1);
    }

    function jumpby5 () {
        setNum(num+5);
    }

    return (
        <div className="h-screen w-screen bg-amber-950 text-white flex flex-col justify-center items-center gap-4">
            <h1 className="text-4xl font-bold border px-24 py-12">{num}</h1>
            <div className=" flex gap-12">
                <button className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded" onClick={increaseNum}>Increase</button>
                <button className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded" onClick={decreaseNum}>Decrease</button>
                <button className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded" onClick={jumpby5}>Increase 5</button>
            </div>
        </div>
    )
}

export default Counter
