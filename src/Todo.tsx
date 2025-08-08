import React, { useState } from 'react'

export default function Todo() 
{
      const [val, setVal]=useState("")
        const[data, setData]=useState([
            {
                name:"adarsh"
            },
            {
                name:"abhiram"
            }
        ])

      

        const submit=(e)=>
        {
             e.preventDefault();
            setData([...data,{name:val}])
            setVal('')
        }

       


  return (
    
    <div>
        <form onSubmit={submit}>
            <input type='text' value={val} placeholder='Enter ur name' onChange={(e)=>setVal(e.target.value)}  ></input>
            <input type='submit' value="Add"></input>
        </form>

        {data.map(item=>
            <li>{item.name}</li>
        )}
      
    </div>
  )
}
