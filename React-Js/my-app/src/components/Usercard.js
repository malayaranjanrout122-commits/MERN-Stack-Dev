import React from 'react'

const Usercard = (props) => {
  return (
    <div>
      <h1>{props.name}</h1>
      <h2> {props.age}</h2>
      <h3>{props.city}</h3>
    </div>
  )
}

export default Usercard
