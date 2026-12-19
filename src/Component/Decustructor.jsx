import React from 'react'

import { useState } from 'react'

const Decustructor = () => {
    const [num, setNum] = useState({ name: 'Arijit', age: 20 })
    const btnClicked = () => {
        // const newNum = { ...num };
        // newNum.name = 'Arijit Rai';
        // newNum.age = 21;
        // setNum(newNum);
        // setNum(prev =>({...prev,age:50}) ) // This is the correct way to update the state when using objects in React. It ensures that we are not mutating the previous state directly and instead creating a new object with the updated properties.

        // setNum(prev => (prev+1))
        // setNum(prev => (prev+1)) 
        // setNum(prev => (prev+1))  //batch manager in react will combine all the state updates into a single update, so the final value of num will be 23 instead of 21. This is because React batches state updates for performance reasons, and when multiple state updates are made in quick succession, React will combine them into a single update to avoid unnecessary re-renders.

    }
    return (
        <div className='bg-gray-400 h-screen w-screen flex justify-center items-center flex-col gap-4'>
            <h1>{num.name}, {num.age}</h1>
            <button className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded border" onClick={btnClicked}>Click</button>
        </div>
    )
}

export default Decustructor;
