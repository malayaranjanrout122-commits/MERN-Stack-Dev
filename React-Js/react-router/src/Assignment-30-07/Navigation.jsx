import React from 'react'
import { Link } from 'react-router-dom'
import './Navigation.css'

const Navigation = () => {
  return (
    <div id="nav">
      <ul>
        <li>
         <Link to='/'>HOME</Link>
         
        </li>
        <li>
            <Link to='/about'>ABOUT</Link>
        </li>
        <li>
            <Link to='/contact'>CONTACT</Link>
        </li>
      </ul>
    </div>
  )
}

export default Navigation
