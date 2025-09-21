import React from 'react'
import Contxet from '../pages/Contxet'
import { Outlet } from 'react-router-dom'

const ContxeLayout = () => {
  return (
    <div>
       <Contxet />
      <Outlet/>
    </div>
  )
}

export default ContxeLayout
