import React, { useContext } from 'react'
import { myContext } from './componentA'
const ComponentD = () => {
    const userValue = useContext(myContext)
  return (
    <div className=' border-2 border-yellow-500 p-5'>
        <h1 className='text-2xl font-bold'>Component D</h1>
        <p>{`hello ${userValue.user}`}</p>
        <p>{`hello ${userValue.age}`}</p>
    </div>
  )
}

export default ComponentD