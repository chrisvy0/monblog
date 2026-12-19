import { apiRequest } from '../services/api'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  const [formData, setFormData] = useState({
    full_name: '',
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
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(formData)
      })

      setMessage(data.message || 'Compte créé avec succès')

      setFormData({
        full_name: '',
        username: '',
        password: ''
      })
    } catch (err) {
      setError(err.message || 'Erreur lors de la création du compte')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
            Rejoins notre communauté !
          </h2>

          <p className="text-gray-500">
            Crée ton compte et commence à partager tes idées.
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
              Nom complet
            </label>

            <input
              type="text"
              name="full_name"
              placeholder="Ex : Chrisvy Ngondo"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nom d'utilisateur
            </label>

            <input
              type="text"
              name="username"
              placeholder="Choisis un identifiant"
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
              placeholder="Choisis un mot de passe"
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
            Créer mon compte
          </button>
        </form>

        <p className="text-center text-gray-500 mt-7 text-sm">
          Tu as déjà un compte ?{' '}
          <Link to="/login" className="text-orange-600 font-semibold hover:underline">
            Connecte-toi
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register