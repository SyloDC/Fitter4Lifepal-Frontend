import React from 'react'
import { NavLink } from 'react-router-dom'

function NavItem({to, children}) {
  return (
    <NavLink to={to} className={({isActive}) => isActive ? 'block px-4 py-2 rounded bg-blue-50 text-blue-600' : 'block px-4 py-2 rounded hover:bg-gray-100'}>
      {children}
    </NavLink>
  )
}

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r hidden md:block">
      <div className="p-4">
        <NavItem to="/">Chat</NavItem>
        <NavItem to="/workouts">Workouts</NavItem>
        <NavItem to="/nutrition">Nutrition</NavItem>
        <NavItem to="/progress">Progress</NavItem>
        <NavItem to="/profile">Profile</NavItem>
      </div>
    </aside>
  )
}
