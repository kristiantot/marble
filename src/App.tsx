import { NavLink, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/scene">Scene</NavLink>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
