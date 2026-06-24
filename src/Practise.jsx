
import React, { useEffect, useState } from 'react'

const practise = () => {
  const [count,setCount] = useState(0)
  console.log("render 1")
  useEffect(()=>{
    console.log("render 2")
    return ()=>{
      console.log("render 3")
    }
  },[count])
  return (
   <div>
    <p onClick={()=>setCount(prev=>prev+1)}>hello</p>
   </div>
  )
}

export default practise