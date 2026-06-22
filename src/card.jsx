import { useEffect, useState } from 'react';
import './styles/card.scss';
import './styles/card.css'

function Card() {
    const list= ['orange','apple','kiwi','bannana']
    const [direction,setDirection] = useState('left')
  useEffect(()=>{
    handleShitf()
  },[])
  const handleShitf =()=>{
    console.log('inright')
    return setTimeout(()=>{
      setDirection('right')
    },[10000])
  }
 const ListShow = ({ val }) => (
 <div onClick={()=>alert('hello')} className='semi-container'>
    {val.map((item, i) => (
      <marquee  direction={direction} key={i}>{item}</marquee>
    ))}
  </div>
);


   return(
    <>
    <div className="container">
        <h1>ganesh</h1>
          <h1 className='high-light'>patil1</h1>
           <h2>this h2</h2>
    </div>
    <h1 className='high-light'>1234</h1>
    <h2>this h2</h2>
    <h2 className='high-light'>this h2</h2>
     <ListShow val={list}/>
    <div className='card-container'>
      <p>ganesh</p>
      <h1>ganesh</h1>
    </div>
   </>
   )
}
export default Card