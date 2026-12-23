import React, { useState } from 'react'
import Counter from './Component/Counter'
import ThemeChanger from './Component/ThemeChanger'
import Decustructor from './Component/decustructor'
import FormHandle from './Component/FormHandle'
import TwoWayBinding from './Component/TwoWayBinding'
import FetchAPI from './Component/FetchAPI'
import UseEffect from './Component/UseEffect'
import ChildToParent from './Component/ChildToParent'

const App = () => {

  const [theme,setTheme] = useState('light')
  return (
    <div>
      {/* <Decustructor />
      <Counter />
      <ThemeChanger />
      <FormHandle />
      <TwoWayBinding />
      <FetchAPI />
      <UseEffect /> */}
      <h1>There is {theme}</h1>
      <ChildToParent theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
