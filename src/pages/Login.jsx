import { apiRequest } from '../services/api'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Login = ({ setUser }) => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(formData)
      })

      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setUser(data.user)
      navigate('/')

      setMessage('Connexion réussie !')
      setFormData({
        username: '',
        password: '',
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
            Bon retour !
          </h2>

          <p className="text-gray-500">
            Connecte-toi pour retrouver ta communauté.
          </p>
        </div>

        {message && (
          <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-5 text-sm">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-red-50 text-red-600 p-3 rounded-lg mb-5 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nom d'utilisateur
            </label>

            <input
              type="text"
              name="username"
              placeholder="Ex : chris123"
              value={formData.username}
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mot de passe
            </label>

            <input
              type="password"
              name="password"
              placeholder="Ton mot de passe"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg font-bold transition-colors"
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-gray-500 mt-7 text-sm">
          Tu n'as pas encore de compte ?{' '}
          <Link to="/register" className="text-orange-600 font-semibold hover:underline">
            Inscris-toi
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login