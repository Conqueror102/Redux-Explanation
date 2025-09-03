import React from 'react'
import ComponentC from './componentC'

const ComponentB = () => {
  return (
    <div className=' border-2 border-blue-500 p-5'>
        <h1 className='text-2xl font-bold'>Component B</h1>
        <p></p>
        <ComponentC />
       
    </div>
  )
}

export default ComponentB