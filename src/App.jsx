import { useState } from "react"
import "./App.css"

function App(){
  let[num,badhao]=useState(0)
  let[bg,cgcolor]=useState("purple");
  function add(){
    badhao(num=>num+1)
  }
  function sub(){
    num>0?
    badhao(num=>num-1):alert("bhai number negative mein jayega abbb")
  }

  return(
    <div className="appkadiv" style={{backgroundColor:bg}}>
      <h1 id="kala">vishvesh dhnaendra tiwari {'=>'} {num}...</h1>
      <button onClick={add}>increment</button>
      <button onClick={sub}>decrement</button>
      <button onClick={()=>{
        cgcolor(bg=>"black");
      }} id="black">black</button>
      <button onClick={()=>{
        cgcolor(bg=>"green");
      }} id="green">green</button>
    </div>
  )
}
    
export default App

