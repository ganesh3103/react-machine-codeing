import React, { useEffect, useMemo, useState } from 'react'

function DebounceNew() {
    const [count,setCount] = useState(1)
    const obj ={
        'a':1,
        'b':{
            'c':2
        }
    }
    useEffect(()=>{
        
        console.log("batching")
       setCount(count=>count+1)
       setCount(count=>count+1)
       console.log(count)
       console.log("obj",obj)
    },[])
    useEffect(()=>{
        let result =deepClone(obj)
        result.b.c=4
        console.log(result)
    },[])
    function deepClone(clone){
        if(clone === null ||typeof clone !=="object") return clone
        if(Array.isArray(clone)){
            return clone.map((item)=>deepClone(item))
        }
        let cpoy={}
        for(let key in clone){
            cpoy[key] = deepClone(clone[key])
        }
        return cpoy
    }

    function Debounce(fn,delay){
     let timer
     return function(args){
        clearTimeout(timer)
        timer =setTimeout(()=>{
            fn.call(this,args)
        },delay)
     }
    }
    const search =(text)=>{
        console.log(text)
    }
  const searchDebounce = useMemo(()=>Debounce(search,500))
  return (
    <div>DebounceNew
        <label htmlFor='search'> search
        <input 
        type='text'
        id='search'
        name='search'
        onChange={(e)=>
        searchDebounce(e.target.value)}/>
        </label>
    </div>
  )
}

export default DebounceNew