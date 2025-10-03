import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
      <NavLink to="/overlay-settings" className={({ isActive }) => isActive ? 'active' : ''}>Overlay Settings</NavLink>
      <NavLink to="/kick/login" className={({ isActive }) => isActive ? 'active' : ''}>Kick Login</NavLink>
    </nav>
  );
}
