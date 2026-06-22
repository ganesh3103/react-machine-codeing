import React, { useEffect, useRef, useState } from 'react'
import "./styles/todo.scss";
function Todo() {
    const [todo,setTodo]=useState([])
    const [text,setText] = useState('')
     const [idCounter,setIdCOunter] = useState(0)
    // const refCounter = useRef(0)
    useEffect(()=>{
        console.log("inuseEffect",todo)
    },[todo])
    const onClick =()=>{
        if(!text){
            alert('please enter text')
            return
        }
        let obj ={
            id:Date.now(),
            text:text,
            isCompleted:false
        }
        setTodo(prev=>[...prev,obj])
        setText('')
    }
    const onDelete =(index)=>{
        console.log(index)
      setTodo((prev)=>{
        return prev.filter((item,i)=>item.id !==index)
      })
    }
    // const markComplete =(index)=>{
    //         let completeMark = todo.filter((item,i)=>i ==index)
    //      console.log("com",{...completeMark,isCompleted:true})
         
    //      setTodo((prev)=>{
    //      let completeMark = prev.filter((item,i)=>i ==index)
    //          let res ={...completeMark,isCompleted:true}
    //          return [...prev,completeMark]
    //      })
    // }
    const markComplete = (index) => {
  setTodo((prev) =>
    prev.map((item, i) =>
      item.id === index ? { ...item, isCompleted: true } : item
    )
  );
};
  return (
    <div className='main-todo-container'>
    <h3>To do</h3>
     <input type="text" placeholder='enter todo...' onChange={(e)=>setText(e.target.value)} value={text}/>
     <button onClick={onClick}>Add todo</button>
     <h2>To do list</h2>
     {todo.filter((item)=>item.isCompleted==false)
     .map((item,index)=>
     <div key={item.id} className='todo-item'>
        <p>{index +1}</p>
        <p>{item.text}</p>
        <h4 onClick={()=>markComplete(item.id)}>{!item.isCompleted && "mark Complete"}</h4>
        <button onClick={()=>onDelete(item.id)}>Delete</button>
     </div>
    )}
    <h3>Coplete mark</h3>
     {todo.filter((item)=>item.isCompleted==true)
     .map((item,index)=>
     <div key={item.id} className='todo-item'>
        <p>{index +1}</p>
        <p>{item.text}</p>
        <h4 onClick={()=>markComplete(index)}>{item.isCompleted && "Complete"}</h4>
        <button onClick={()=>onDelete(index)}>Delete</button>
     </div>
    )}
    </div>
  )
}

export default Todo