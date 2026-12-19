import { apiRequest } from '../services/api'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const ArticleCard = ({
  id,
  title,
  content,
  author,
  userId,
  currentUserId,
  onDelete
}) => {
  const isOwner = userId === currentUserId
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    title: title,
    content: content
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleDelete = async () => {
    const confirmation = window.confirm(
      'Veux-tu vraiment supprimer cet article ?'
    )

    if (!confirmation) return

    try {
      const data = await apiRequest(`/articles/${id}`, {
        method: 'DELETE'
      })

      alert(data.message || 'Article supprimé avec succès')
      await onDelete()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const data = await apiRequest(`/articles/${id}`, {
        method: 'PUT',
        body: JSON.stringify(formData)
      })

      alert(data.message || 'Article modifié avec succès')
      setIsEditing(false)
      await onDelete()
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col">
      {isEditing ? (
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-slate-900">
            Modifier l'article
          </h2>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
          />

          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
            rows="5"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Enregistrer
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
            >
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="mb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
              Article
            </span>

            <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
              {title}
            </h2>

            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {content.length > 180
                ? `${content.substring(0, 180)}...`
                : content}
            </p>
          </div>

          <div className="mt-auto">
            <div className="border-t border-gray-100 pt-4 mb-4">
              <p className="text-sm text-gray-500">
                Publié par <span className="font-semibold text-slate-800">{author}</span>
              </p>
            </div>

            <Link
              to={`/articles/${id}`}
              className="block text-center bg-slate-900 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Lire l'article →
            </Link>

            {isOwner && (
              <div className="flex gap-3 mt-3">
                <button
                  className="flex-1 bg-orange-50 hover:bg-orange-100 text-orange-700 px-4 py-2 rounded-lg font-medium transition-colors"
                  onClick={() => setIsEditing(true)}
                >
                  Modifier
                </button>

                <button
                  className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium transition-colors"
                  onClick={handleDelete}
                >
                  Supprimer
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default ArticleCard