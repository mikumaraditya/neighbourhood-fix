import { Link } from "react-router-dom";

function Error() {
 return (
    <div style={{ padding: '2rem' }}>
      <h2>Page not found !</h2>
      <button >
        <Link to="/" className="navbar-brand">home
        </Link>
      </button>
       
    </div>
  )
}

export default Error;