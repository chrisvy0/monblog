import ArticleCard from '../components/ArticleCard'
import { useState, useEffect } from 'react'
import { apiRequest } from '../services/api'
import { Link } from 'react-router-dom'

const Home = () => {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const user = JSON.parse(localStorage.getItem('user'))

  const fetchArticles = async () => {
    try {
      setError('')
      const data = await apiRequest('/articles/', {
        method: 'GET'
      })
      setArticles(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArticles()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-slate-900 text-white px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-orange-400 font-semibold uppercase tracking-widest mb-4">
            Bienvenue sur MonBlog
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-2xl mb-6">
            Les idées prennent vie quand on les partage.
          </h1>

          <p className="text-gray-300 text-lg max-w-xl mb-8">
            Découvre les articles de tes amis, partage tes réflexions
            et fais entendre ta voix.
          </p>

          <Link
            to="/create"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-lg font-bold transition-colors"
          >
            Écrire un article
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-wider mb-2">
              Découverte
            </p>

            <h2 className="text-3xl font-bold text-slate-900">
              Les derniers articles
            </h2>
          </div>

          <span className="text-gray-500 text-sm">
            {articles.length} article(s)
          </span>
        </div>

        {loading && (
          <p className="text-gray-500 text-center py-12">
            Chargement des articles...
          </p>
        )}

        {error && (
          <p className="text-red-600 bg-red-50 p-4 rounded-lg">
            {error}
          </p>
        )}

        {!loading && !error && articles.length === 0 && (
          <div className="text-center bg-white rounded-2xl p-12 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-3">
              Aucun article pour le moment
            </h3>

            <p className="text-gray-500 mb-6">
              Sois le premier à partager une idée avec la communauté !
            </p>

            <Link
              to="/create"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Publier mon premier article
            </Link>
          </div>
        )}

        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                id={article.id}
                title={article.title}
                content={article.content}
                author={article.author}
                userId={article.user_id}
                currentUserId={user?.id}
                onDelete={fetchArticles}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home