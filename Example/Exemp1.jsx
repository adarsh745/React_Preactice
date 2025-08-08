import React from 'react'
import { useSelector } from 'react-redux'

export default function Exemp1() {
    const data=useSelector((state)=>state.counter.count)
  return (
    <div>
      <h1>Example 1: {data}</h1>
    </div>
    
  )  
}
