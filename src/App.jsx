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
import { Routes ,Route} from "react-router-dom"
import NoPageFound from "./NoPageFound"
import { Undo } from "./Undo"
function App() {
 return(
  <Routes>
    <Route path="/" element={<Counter/>} />
     <Route path="*" element={<NoPageFound/>} />
     <Route path="undo" element={<Undo/>} />
  </Routes>
 )
}
export default App