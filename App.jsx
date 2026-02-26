import React, { useState } from 'react'

const App = () => {
  const [num1,setNum1]=useState("");
  const [num2,setNum2]=useState("");
  const a=Number(num1);
  const b=Number(num2);
  return (
    <div>
      <h1>calculator</h1>
      <input type="number" placeholder='enter the first value' 
      onChange={(e)=>setNum1(e.target.value)}/>
      <input type="number" placeholder='enter the second value'
      onChange={(e)=>setNum2(e.target.value)}/>
      <div style={{height:"200px",
      width:"250px",
      border:"1px solid",
      marginLeft:"510px",
      marginTop:"20px",
      textAlign:"center"}}>
        <h4>result's</h4>
      <p><strong>addition:</strong>{a+b}</p>
      <p><strong>subraction:</strong>{a-b}</p>
      <p><strong>multipication:</strong>{a*b}</p>
      <p><strong>division:</strong>{b==0 ?"cannot divide by 0":a/b}</p>
      </div>
    </div>
  )
}

export default App
