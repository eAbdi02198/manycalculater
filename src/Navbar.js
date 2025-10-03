import React, { useState } from 'react'
import "./Navbar.css"
export default function Navbar() {
    let [num,setNum]=useState(0)
  return (
    <div className='navbar'>
      <h1>next1code</h1>
     {num>0 &&  <div className="notif">
        <p>notification</p>
        <span>{num}</span>
      </div>}
    </div>
  )
}
