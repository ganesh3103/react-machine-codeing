function EventBubbling() {
 const div=(e)=>{
    e.stopPropagation()
    console.log('from Div',e)
 }
 const buttonClick =()=>{
    console.log("from Button")
 }
 return (
    <div onClickCapture={()=>console.log('from cpature')} onClick={(e)=>div(e)
        
    }>
      <button onClick={()=>buttonClick()}>Onclick</button>
    </div>
 )
}
export default EventBubbling;