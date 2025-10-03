import React, { useState } from 'react';
import "./Calculater.css";
import { evaluate } from 'mathjs';

export default function Calculater() {
    let [num,setNum]=useState("")
    let [hasdot,setHasdot]=useState(false)
    const calchandler=(e)=>{
let input=e.target.innerHTML
if(input=="×"){
    input="*"
}
if(input=="÷"){
    input="/"
}
if(input=="."){
    if(hasdot){
        return
    }
    else{
        setHasdot(true)
    }
}
if(input=="×"||input=="÷"|| input=="+"|| input=="-"||input=="="){
    setHasdot(false)
}
setNum(num+input)
    }
    const evalhandler = () => {
        setNum(evaluate(num).toString())
    }
    
    const clearhandler=()=>{
        setNum("")
    }
    const backhandler=()=>{
        setNum(num.slice(0,-1))
    }
  return (
    <div className="calculator-container">
      <div className="calculator">
        <div  className="calculator-display"  >
            {num}
        </div>

        <div className="calculator-buttons">
          <button className="btn" onClick={calchandler}>7</button>
          <button className="btn" onClick={calchandler}>8</button>
          <button className="btn" onClick={calchandler}>9</button>
          <button className="btn" onClick={calchandler}>/</button>

          <button className="btn" onClick={calchandler}>4</button>
          <button className="btn" onClick={calchandler}>5</button>
          <button className="btn" onClick={calchandler}>6</button>
          <button className="btn" onClick={calchandler}>×</button>

          <button className="btn" onClick={calchandler}>1</button>
          <button className="btn" onClick={calchandler}>2</button>
          <button className="btn" onClick={calchandler}>3</button>
          <button className="btn" onClick={calchandler}>-</button>

          <button className="btn" onClick={calchandler}>0</button>
          <button className="btn" onClick={calchandler}>.</button>
          <button className="btn equal" onClick={evalhandler}>=</button>
          <button className="btn" onClick={calchandler}>+</button>
          <button className="btn" onClick={clearhandler}>clear</button>
          <button className="btn" onClick={backhandler}>C</button>
          <button className="btn" onClick={calchandler}>⌫</button>
        </div>
      </div>
    </div>
  );
}
