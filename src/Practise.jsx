import React, { useEffect, useReducer, useState } from 'react'
import { useRef } from 'react';

function practise() {
  const [count,setCount] = useState(0)
  const [page,setPage] =useState(1)
  const [res,setRes] =useState([])
  const pageLimit =10
    const data = [
    "Item 1",
    "Item 2",
    "Item 3",
    "Item 4",
    "Item 5",
    "Item 6",
    "Item 7",
    "Item 8",
    "Item 9",
    "Item 10",
    "Item 11",
    "Item 12",
    "Item 13",
    "Item 14",
    "Item 15",
    "Item 16",
    "Item 17",
    "Item 18",
    "Item 19",
    "Item 20",
    "Item 21",
    "Item 22",
    "Item 23",
    "Item 24",
    "Item 25",
    "Item 26",
    "Item 27",
    "Item 28",
    "Item 29",
    "Item 30",
    "Item 31",
    "Item 32",
    "Item 33",
    "Item 34",
    "Item 35",
    "Item 36",
    "Item 37",
    "Item 38",
    "Item 39",
    "Item 40",
    "Item 41",
    "Item 42",
    "Item 43",
    "Item 44",
    "Item 45",
    "Item 46",
    "Item 47",
    "Item 48",
    "Item 49",
    "Item 50",
  ];
  const load =useRef(null)
  useEffect(()=>{
     console.log("count",count)
     setCount(count=>count+1)
     setCount(count=>count+3)
     console.log(count)
  },[])
  console.log(count)
  useEffect(()=>{
    const startIndex = (page-1)*pageLimit
    const result =data.slice(startIndex,startIndex+pageLimit)
    setRes((prev)=>[...prev,...result])
  },[page])
  useEffect(()=>{
    const observer =new IntersectionObserver((entries)=>{
      if(entries[0].isIntersecting && res.length<=data.length){
        setPage(prev=>prev+1)
      }

    })
    if(load.current){
      observer.observe(load.current)
    }
    return ()=>observer.disconnect()
  },[])
  return (
    <div>practise
      {res.map((item,indesx)=>
      <p>{item}</p>)}
      <div ref={load}>loading..</div>
    </div>
  )
}

export default practise