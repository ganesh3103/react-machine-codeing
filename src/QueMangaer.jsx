// import React, { useEffect, useState } from 'react'

// function QueMangaer() {
//   const [bar,setBar] = useState([])
//   const [progess,setPorgress] = useState(0)
 
//   const addtask =()=>{
//     const interval = setInterval(()=>{
//          setPorgress(prev=>prev+1)
//     },100
//   )
//     const task =()=>{
      
//       return new Promise((res,rej)=>{
        
//         setTimeout(()=>{
//               res({
//                id:Date.now(),
//                status:"Progress"
//         })
//           clearInterval(interval)
//         },2000)
      
//     }) 
//   }
//     setBar((prev)=>[...prev,task])
//   }
//   useEffect(()=>{
//     console.log(progess)
//   },[progess])
 
// const runFun=async()=>{
//   if(bar.length==0) return
//   const fun = bar.shift()
//   console.log("run")
//   const res = await fun()
//   let r = {...res,status:"completed"}
//   console.log(r)
// }

//   return (
//     <div>
//       <button onClick={addtask}>Add</button>
//       <button onClick={runFun}>Run</button>
//       {bar.map((item)=><Progress progess={progess}/>)}
//     </div>
//   )
// }

// export default QueMangaer
// function Progress(progess){
//    return <>
//    <div style={{width:`${progess}%`, transition:'width 2s linear',height:"50px",background:'green'}}>a</div>
//    </>
// }



// import React, { useEffect, useState } from "react";

// function QueMangaer() {
//   const [bar, setBar] = useState([]);
//   const [running, setRunning] = useState(false);

//   const addtask = () => {
//     const task = {
//       id: Date.now(),
//       progress: 0,
//       status: "pending",
//     };

//     setBar((prev) => [...prev, task]);
//   };

//   useEffect(() => {
//     if (running) return;

//     const nextTask = bar.find((item) => item.status === "pending");

//     if (!nextTask) return;

//     runTask(nextTask.id);
//   }, [bar, running]);

//   const runTask = (id) => {
//     setRunning(true);

//     let value = 0;

//     const interval = setInterval(() => {
//       value += 5;

//       setBar((prev) =>
//         prev.map((item) =>
//           item.id === id
//             ? {
//                 ...item,
//                 progress: value,
//                 status: "running",
//               }
//             : item
//         )
//       );

//       if (value >= 100) {
//         clearInterval(interval);

//         setBar((prev) =>
//           prev.map((item) =>
//             item.id === id
//               ? {
//                   ...item,
//                   progress: 100,
//                   status: "completed",
//                 }
//               : item
//           )
//         );

//         setRunning(false);
//       }
//     }, 100);
//   };

//   return (
//     <div>
//       <button onClick={addtask}>Add</button>

//       {bar.map((item) => (
//         <Progress
//           key={item.id}
//           progress={item.progress}
//           status={item.status}
//         />
//       ))}
//     </div>
//   );
// }

// export default QueMangaer;

// function Progress({ progress, status }) {
//   return (
//     <div
//       style={{
//         width: "300px",
//         border: "1px solid black",
//         marginTop: "10px",
//       }}
//     >
//       <div
//         style={{
//           width: `${progress}%`,
//           height: "40px",
//           background: "green",
//           transition: "width 0.1s linear",
//           color: "white",
//         }}
//       >
//         {status} {progress}%
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react'

function queMangaer() {
  const [bar,setbar]=useState([])
  const [running,setRunnig]=useState(false)

  const addTask =()=>{
    const task ={
      status:"pending",
      progress:0,
      id:Date.now()
    }
    setbar(prev=>[...prev,task])
  }

useEffect(()=>{
  if(running) return
  const next = bar.find((i)=>i.status=="pending")
  if(!next) return
  runTask(next.id)
},[bar])

  const runTask = (id) =>{
    setRunnig(true)
   let value = 0
   const interval = setInterval(()=>{
        value +=5
      setbar(prev=>prev.map((item)=>item.id==id? {...item,process:value,status:"running"}:item))
      if(value>=100){
              clearInterval(interval);

        setbar((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  progress: 100,
                  status: "completed",
                }
              : item
          )
        );
      }
      setRunnig(false)
   },100)

  }

  return (
    <div>
      <div draggable onDragStart={(e)=>console.log(e)} style={{width:"50px",height:"50px",cursor:'grab'}}>hello</div>
      <button onClick={addTask}  >Add</button>
            {bar.map((item) => (
        <Progress
          key={item.id}
          progress={item.progress}
          status={item.status}
        />
      ))}
    </div>
  )
}

export default queMangaer

function Progress({ progress, status }) {
  return (
    <div
      style={{
        width: "300px",
        border: "1px solid black",
        marginTop: "10px",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "40px",
          background: "green",
          transition: "width 0.1s linear",
          color: "white",
        }}
      >
        {status} {progress}%
      </div>
    </div>
  );
}