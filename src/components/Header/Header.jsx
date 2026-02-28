import React from 'react'
import { Link } from 'react-router-dom'
import "./Header.css"

function Header() {
  return (
    <div >
      <div className='header'>
        <div className='link'>
           <Link to="/" >Pokemon List</Link>
        </div>
      </div>
    </div>
  )
}

export default Header
