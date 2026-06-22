import React, { useState } from 'react'

function Password() {
    const [showpassword,setShowpassowrd] = useState('password')
     const [text,setText]= useState('')
  return (
    <div>password
        <input type={showpassword} value={text} onChange={(e)=>setText(e.target.value)}/>
        <button onClick={()=>setShowpassowrd((prev)=>{
            if(prev=="text"){
                return "password"
            }else{
                return "text"
        }
        })}>{showpassword=="password"?"show":"hide"}</button>
    </div>
  )
}

export default Password