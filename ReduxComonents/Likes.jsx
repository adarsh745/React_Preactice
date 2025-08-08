import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import setValue  from '../src/slices/newsSlice'

export default function Likes() {
    const count =useSelector((state)=>state.counter.value)
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Likes:{count}</h1>
      <button onClick={()=>dispatch(setValue())}>Like</button>
    </div>
    
  )
}
