import React, { useCallback, useEffect, useState } from 'react'

function Memo() {
    const [count,setCount] = useState(0)
    const [demoSate,setDemo] = useState(0)
    const handleInc = useCallback(()=>{
        setCount(prev=>prev+1)
    },[])
     useEffect(()=>{
        console.log("parent")
    },[])
  return (
    <div>Memo
        <button onClick={()=>setDemo(prev=>prev+1)}>demoClik</button>
        <p>{count}</p>
        <Child increase={handleInc}/>
    </div>
  )
}

const Child =React.memo(({increase})=>{
        console.log("child")
   return (
    <div>
        <button onClick={increase}>incremeant</button>
    </div>
   )
})


export default Memo