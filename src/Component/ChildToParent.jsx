import React from 'react'

const ChildToParent = (props) => {

function changeTheme () {
    props.setTheme('Dark')
}

  return (
    <div>
      <button
      className='p-4 bg-red-200 rounded-2xl '
       onClick={()=>{changeTheme()}}>
        Change Theme
      </button>
    </div>
  )
}

export default ChildToParent
