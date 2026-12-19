import { Link, useLocation } from 'react-router-dom'

const Navbar = ({ user, setUser }) => {
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const linkStyle = (path) =>
    `transition-colors ${
      location.pathname === path
        ? 'text-orange-600 font-semibold'
        : 'text-gray-600 hover:text-orange-600'
    }`

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-extrabold text-slate-900">
          Mon<span className="text-orange-500">Blog.</span>
        </Link>

        <div className="flex items-center gap-7">
          {user ? (
            <>
              <Link to="/" className={linkStyle('/')}>
                Accueil
              </Link>

              <Link to="/friends" className={linkStyle('/friends')}>
                Mes amis
              </Link>

              <Link
                to="/create"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors"
              >
                + Publier
              </Link>

              <span className="text-gray-700 font-medium">
                Bonjour, {user.username}
              </span>

              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 transition-colors"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkStyle('/login')}>
                Connexion
              </Link>

              <Link
                to="/register"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar