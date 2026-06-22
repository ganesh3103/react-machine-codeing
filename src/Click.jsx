import { useEffect, useState } from 'react'
import './styles/Click.scss'
function Click(){
  const [text,setText] = useState('hello ganesh')
  useEffect(()=>{
    console.log('text is ',text)
  },[text])
  return<div className='container'>
    <button>Click Me</button>
    <input type='text' value={text} onChange={setText}/>
    <div className='cont'>
      <span>ganesh</span>
     <span>g1</span>
     <p>g2</p>
    </div>
  </div>
}
export default Click