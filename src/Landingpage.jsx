import React, {  useContext } from 'react'
import { GlobalContext } from './components/GlobalContext'
const Landingpage = () => {
const useValues = useContext(GlobalContext)
// const theIsOpen = useValues.isOpen


  return (
    <div>
      <header className='flex justify-between items-center bg-gray-200 p-4'>
        <nav className='hidden lg:flex'>
          <ul className='flex justify-between items-center bg-gray-200 p-4'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
       <div className='w-10 h-10 lg:hidden bg-blue-800 text-white cursor-pointer' onClick={useValues.handleClick}>
s
       </div>
      </header>

    <div className={` ${useValues.isOpen ? "translate-x-0 bg-amber-600" :"-translate-x-full bg-green-500"} transition-transform duration-500 ease-in-out w-50 h-screen`}>
    <nav className=' '>
          <ul className=' text-black  p-4'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
    </div>
    </div>
  )
}

export default Landingpage