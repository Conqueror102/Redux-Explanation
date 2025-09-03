import React from 'react'
import ComponentD from './componentD'

const ComponentC = () => {
  return (
    <div className=' border-2 border-green-500 p-5'>
        <h1 className='text-2xl font-bold'>Component C</h1>
        <p>hello</p>
        <ComponentD />
    </div>
  )
}

export default ComponentC