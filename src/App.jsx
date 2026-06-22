import { useState } from "react"
import Counter from "./Counter"
import Search from "./Search"
import Accordin from "./Accordin"
import Todo from "./Todo"
import Password from "./password"
import Model from "./Model"
import Debounce from "./Debounce"
import useCounter from "./hooks/useCounter"
import CustomDebounce from "./CustomDebounce"
import Pagination from "./Pagination"
import Memo from "./Memo"
import InfiniteScroll from "./infiniteScroll"
import ApiRetry from "./ApiRetry"
import Throttle from "./Throttle"
import Practise from "./practise"
import Timmer from "./Timmer"
import CacheApiCall from "./CacheApiCall"
import DebounceNew from "./DebounceNew"
import Centeritem from "./Centeritem"
import Interview from "./Interview"

import QueMangaer from "./queMangaer"

function App() {
 const [openModel,setOpenModel] = useState(false)

  return (
    <div>
      <Practise/>
      
     {/* <InfiniteScroll/> */}
      {/* for model */}
      {/* <button onClick={()=>setOpenModel(true)}>open model</button>
      {openModel && <Model title="Model" desc="this is demo model" onClose={()=>setOpenModel(false)}/>} */}
    {/* <Debounce/> */}
    </div>

  )
}
export default App