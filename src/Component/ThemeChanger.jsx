import React, { useState } from 'react'

const ThemeChanger = () => {

  const [theme, setTheme] = useState("true")

  const handleTheme = () => {
    setTheme(theme === "true" ? "false" : "true");
  }

  return (
    <div className={`h-screen w-screen flex justify-center items-center flex-col gap-6 transition-colors duration-500
      ${theme === "true" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>

      <h2 className="text-4xl font-bold">
        Theme Changer
      </h2>

      <p className="text-lg opacity-70">
        Current Theme: {theme === "true" ? "Dark Mode" : "Light Mode"}
      </p>

      <button
        className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300"
        onClick={handleTheme}
      >
        Change Theme
      </button>

    </div>
  )
}

export default ThemeChanger