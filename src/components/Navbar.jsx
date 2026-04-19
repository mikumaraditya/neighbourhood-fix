import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        📍 Neighbourhood Fix
      </Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/report">Report Issue</Link>
      </div>
    </nav>
  )
}

export default Navbar