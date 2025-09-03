import React, { createContext, useState } from 'react'
import Landingpage from '../Landingpage'  

export const GlobalContext = createContext()

const GlobalContextProvider = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  

  return (
    <GlobalContext.Provider value={{ isOpen, handleClick }}>
      <Landingpage />
    </GlobalContext.Provider>
  )
}

export default GlobalContextProvider
