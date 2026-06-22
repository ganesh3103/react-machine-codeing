import React, { useEffect, useState,useRef } from 'react'

function Timmer() {
    const timmer = useRef(null)
    const [second,setSecond] = useState(0)
    const [re,setRe] = useState(1)
    useEffect(()=>{
         if (timmer.current) return;
         timmer.current =setInterval(()=>{
        setSecond((prev)=>prev+1)
      },1000)
    },[])
  return (
    <div>
        Hello{second}
        <p>{re}</p>
        <p onClick={()=>setRe((prev)=>prev+1)}>hello{re}</p>
    </div>
  )
}

export default Timmer