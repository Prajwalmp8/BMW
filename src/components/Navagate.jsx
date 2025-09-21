import React from 'react'
import pic from '../assets/OIP.webp'
import {  NavLink, useNavigate } from 'react-router-dom'

const Navagate = () => {
    const nava = useNavigate()
  return (
    <div className='navagate'>
        <img src={pic}alt='LOGO' onClick={()=>nava('/')}/>
        <ul>
            <NavLink to='/'><li>Home</li></NavLink>
             <NavLink to='/About'><li>About</li></NavLink>
            
             <NavLink to='/Contxet'><li>Contact</li></NavLink>
             <NavLink to='/Product'><li>Products</li></NavLink>
             <NavLink to='/Jobs'><li>Jobs</li></NavLink>
        </ul>
        <ul>
            <NavLink to='/Login'> <li>Login</li></NavLink>
             <NavLink to ='/Register'> <li>Register</li></NavLink>

        </ul>
       {/* <button onClick={()=>nava('/About')}>login</button>
        <button onClick={()=>nava('/Register')}>register</button>  */}
         <button onClick={()=>nava('/')}>get start</button>

    </div>
  )
}

export default Navagate
