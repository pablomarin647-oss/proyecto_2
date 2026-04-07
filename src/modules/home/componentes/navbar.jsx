import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
import Logo from '../../../shared/assets/Logo.webp'

export const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="navbar-logo">
            <img src={Logo} alt="Logo" width="50px" />
        </div>
        <ul className="navbar-links">
            <li><a href="#nosotros" className="nav-item">Nosotros</a></li>
            <li><Link to="/login" className="nav-item">Login</Link></li>
            <li><Link to="/register" className="nav-item register-btn">Registrar</Link></li> 
        </ul>
    </nav>
  )
}