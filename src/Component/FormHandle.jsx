import React from 'react'

const FormHandle = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("form Submitted")
    }
  return (
    <div className='bg-gray-600 h-screen w-screen flex justify-center items-center flex-col '>
      <form className="flex justify-center items-center flex-col gap-4"
      onSubmit={(e)=>{handleSubmit(e)}}>
        <input className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder='Enter your name' />
      <input className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder='Enter your age' />
      <button className=" text-white font-bold py-2 px-4 rounded border">Submit</button>
      </form>
    </div>
  )
}

export default FormHandle
