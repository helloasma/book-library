import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { isLoggedIn, toggleLogin } = useAuth()

  return (
    <nav className="navbar">
      <span className="nav-brand">📚 Book Library</span>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </div>

      <button onClick={toggleLogin}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
    </nav>
  )
}

export default Navbar