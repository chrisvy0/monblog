import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

const ArticleDetails = () => {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const data = await apiRequest('/articles/', {
          method: 'GET'
        })

        const foundArticle = data.find(
          (item) => item.id === Number(id)
        )

        if (foundArticle) {
          setArticle(foundArticle)
        } else {
          setError('Article introuvable ou non accessible.')
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Chargement de l'article...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md">
          <p className="text-red-600 mb-6">{error}</p>
          <Link to="/" className="text-orange-500 hover:text-orange-600 font-semibold">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <article className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
        <div className="mb-8">
          <span className="inline-block bg-orange-50 text-orange-600 text-sm font-semibold px-4 py-2 rounded-full mb-5">
            Article
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-5">
            {article.title}
          </h1>

          <div className="flex items-center gap-3 text-gray-500 text-sm border-b border-gray-100 pb-6">
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              {article.author?.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="text-slate-800 font-semibold">
                {article.author}
              </p>
              <p>Auteur de cet article</p>
            </div>
          </div>
        </div>

        <div className="text-gray-700 leading-8 whitespace-pre-wrap text-lg mb-10">
          {article.content}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 border-t border-gray-100 pt-6">
          <span className={`text-sm font-semibold px-4 py-2 rounded-full ${
            article.is_public
              ? 'bg-green-50 text-green-700'
              : 'bg-gray-100 text-gray-600'
          }`}>
            {article.is_public ? 'Article public' : 'Article privé'}
          </span>

          <Link
            to="/"
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            ← Retour à l'accueil
          </Link>
        </div>
      </article>
    </div>
  )
}

export default ArticleDetails