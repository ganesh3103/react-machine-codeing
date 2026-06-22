// import React, { useEffect, useMemo } from 'react'

// function Interview() {
//     const searchApi = (query) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve([
//         query + " result 1",
//         query + " result 2",
//         query + " result 3",
//       ]);
//     }, 800);
//   });
// };
// function debounce (fn,dealy){
//     let timer 
//     function debounced(...args){
//         clearTimeout(timer)
//         timer =setTimeout(()=>{
//             fn.apply(this,args)
//         },dealy)
//     }
//     debounced.cancel=()=>{
//         clearTimeout(timer)
//     }
//     return debounced
// }

// const callApi =async (query)=>{
//     try{
//        let res = await searchApi(query)
//        console.log(res)
//     }
//     catch(err){
//         console.log(err)
//     }
// }
 
// const debounceDemo =useMemo(()=>debounce(callApi,500),[])
// useEffect(()=>{
// return ()=>debounceDemo.cancel()
// },[])
//   return (
//     <div>
//         <label htmlFor='search'>
//             <input type="text"
//             id="search" 
//             onChange={(e)=>debounceDemo(e.target.value)}/>
//         </label>
//     </div>
//   )
// }

// export default Interview

import React, { useCallback, useState ,memo} from "react";

const usersData = Array.from({ length: 1000 }, (_, i) => ({
  id: i,
  name: `User ${i}`,
}));

function Interview() {
  const [selected, setSelected] = useState(null);
   const handleClick =useCallback((id)=>{
    setSelected(id)
   },[])
  return (
    <div>
      {usersData.map((user) => (
        <UserItem
          key={user.id}
          user={user}
          selected={selected ==user.id}
          setSelected={handleClick}
        />
      ))}
    </div>
  );
}

const UserItem = React.memo(function UserItem({ user, selected, setSelected }) {
  console.log("Rendering:", user.id);

  return (
    <div>
      <span>{user.name}</span>
      <button onClick={() => setSelected(user.id)}>
        {selected ?"Selected" : "Select"}
      </button>
    </div>
  )
})

export default Interview;