import React, { createContext, useState } from 'react'
import ComponentB from './componentB'

export const myContext = createContext()

const ComponentA = () => {
    const [user, setUser] = useState("EMEKA")
    const [age, setAge] = useState(20)

  return (
    <div className=' border-2 border-red-500  p-5'>
      <h1 className='text-2xl font-bold'>Component A</h1>
        {`hello ${user}`}
       <myContext.Provider value={{user, age}}>
       <ComponentB />
       </myContext.Provider>
        
        
    </div>
  )
}

export default ComponentA