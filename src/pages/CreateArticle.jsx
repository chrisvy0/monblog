import { useState } from 'react'
import { apiRequest } from '../services/api'
import { useNavigate } from 'react-router-dom'

const CreateArticle = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    is_public: true
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = await apiRequest('/articles/', {
        method: 'POST',
        body: JSON.stringify(formData)
      })

      alert(data.message || 'Article publié avec succès !')

      setFormData({
        title: '',
        content: '',
        is_public: true
      })

      navigate('/')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
        <div className="mb-8">
          <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-2">
            Partage tes idées
          </p>

          <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
            Créer un article
          </h1>

          <p className="text-gray-500">
            Exprime tes idées et partage-les avec ta communauté.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Titre de l'article
            </label>

            <input
              type="text"
              name="title"
              placeholder="Donne un titre à ton article..."
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-gray-200 p-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contenu
            </label>

            <textarea
              name="content"
              placeholder="Commence à rédiger ton article..."
              value={formData.content}
              onChange={handleChange}
              className="w-full border border-gray-200 p-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition resize-y"
              rows="9"
              required
            />
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="is_public"
                checked={formData.is_public}
                onChange={handleChange}
                className="mt-1 w-5 h-5 accent-orange-500"
              />

              <div>
                <span className="font-semibold text-slate-900">
                  Rendre cet article public
                </span>

                <p className="text-sm text-gray-600 mt-1">
                  {formData.is_public
                    ? 'Tes amis pourront consulter cet article.'
                    : 'Cet article restera visible uniquement par toi.'}
                </p>
              </div>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white py-4 rounded-lg font-bold transition-colors"
          >
            {loading ? 'Publication en cours...' : 'Publier mon article'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateArticle