import React, { useState, useEffect } from 'react'
import pic from '../assets/OIP.webp'
import { NavLink, useNavigate } from 'react-router-dom'

const Navagate = () => {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navagate ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo-container" onClick={() => navigate('/')}>
        <img src={pic} alt="BMW Logo" />
      </div>

      <ul className="nav-links">
        <li className="nav-item">
          <NavLink to='/' className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to='/Product' className={({ isActive }) => isActive ? "active" : ""}>Models</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to='/About' className={({ isActive }) => isActive ? "active" : ""}>Innovation</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to='/Contxet' className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to='/Jobs' className={({ isActive }) => isActive ? "active" : ""}>Careers</NavLink>
        </li>
      </ul>

      <div className="nav-right">
        <div className="auth-links">
          <NavLink to='/Login'>Login</NavLink>
          <span className="separator">|</span>
          <NavLink to='/Register'>Register</NavLink>
        </div>
        <button className="cta-btn" onClick={() => navigate('/')}>Find Your BMW</button>
      </div>
    </nav>
  )
}

export default Navagate
