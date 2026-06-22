import { useState } from "react"

function useCounter(initialValue =0){
 const [count,setCount] = useState(initialValue)
 const incerement =()=>setCount(prev=>prev+1)
  const decerement =()=>setCount(prev=>prev-1)
   const reset =()=>setCount(initialValue)

   return {count,incerement,decerement,reset}
}
export default useCounter