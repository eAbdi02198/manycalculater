import React from 'react'

export default function Button({funck,text}) {
  return (
    <button onClick={funck} >
      {text}
    </button>
  )
}
