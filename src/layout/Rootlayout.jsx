import React from 'react'
import Navagate from '../components/Navagate'
import { Outlet } from 'react-router-dom'

const Rootlayout = () => {
  return (
    <div>
      <Navagate/>
      <div className='router'><Outlet/></div>
      
    </div>
  )
}

export default Rootlayout
