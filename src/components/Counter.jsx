import React, { useState } from 'react'

export default function Counter() {
    const [count,setCount]=useState(0);
    const [darkmode,setDarkmode]= useState(false);
  return (
    <div>
        <div>
        <h2>count:{count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>setCount(count-1)}>Decrement</button>
        <button onClick={()=>setCount(0)}>Reset</button>
        </div>
        <div className="mode" 
        style={
             { backgroundColor:darkmode?"#333":"#fff",
                color:darkmode?"#fff":"#333",
                padding:"25px",
             }
        }>
            <button onClick={()=>setDarkmode(!darkmode)}>
                Switch to {darkmode?"Light":"Dark"} mode
            </button>
            <h2>You Are in {darkmode?"Dark":"Light"}</h2>

        </div>
    </div>
  )
}
