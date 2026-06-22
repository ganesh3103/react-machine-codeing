import React, { useEffect, useState } from "react"
const Accordin=()=>{
 const data=   [
 {question:"What is React?", answer:"A JS library"},
 {question:"What is useState?", answer:"State hook"},
 {question:"What is JSX?", answer:"JS + HTML"}
]
const [toggle,setToggle] = useState([])
const [singleToggle,setSingleToggle] = useState(null)
useEffect(()=>{
    console.log(toggle)
},[toggle])
const handelToggle =(index)=>{
   setToggle((prev)=>{
    if(prev.includes(index)){
        return prev.filter((item)=>item !==index)
    }else{
        return [...prev,index]
    }
   }
 
)

}
const handleSingleToggle=(index)=>{
   setSingleToggle(prev=>prev==index?null:index)
    
}
    return(<div>
     {data.map((item,index)=>{
        //handelToggle(index)
        return <div key={index} onClick={()=>handleSingleToggle(index)}>   
        <p>{item.question}</p>
        {singleToggle==index&&<p style={{backgroundColor:'orange'}}>{item.answer}</p>} 
         {/* {toggle.includes(index)&&<p style={{backgroundColor:'orange'}}>{item.answer}</p>} */}
        </div>
     })}
    </div>)
}
export default Accordin