import React, { useEffect } from 'react'

function CacheApiCall() {
const cache =new Map()
    function cacheCall(id){
       if(cache.has(id)){
        return cache.get(id)
       }
       console.log("cache working")
       const data =fetchData(id)
       cache.set(id,data)
       return data
    }
 
    const fetchData =async (id)=>{
        const data =await fetch('https://jsonplaceholder.typicode.com/posts')
        const response =await data.json()
      return response
    }
  useEffect(()=>{
    cacheCall(1).then((data)=>console.log("first",data))
    cacheCall(1).then((data)=>console.log("second",data))
      cacheCall(2).then((data)=>console.log("third",data))
  },[])
  return (
    <div>ccc</div>
  )
}

export default CacheApiCall