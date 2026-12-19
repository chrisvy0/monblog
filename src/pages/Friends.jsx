import { useState, useEffect } from 'react'
import { apiRequest } from '../services/api'

const Friends = () => {
  const [username, setUsername] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [friends, setFriends] = useState([])

  const handleSearch = async () => {
    if (!username.trim()) {
      setError('Veuillez saisir un nom d’utilisateur.')
      return
    }

    setLoading(true)
    setError('')
    setUsers([])

    try {
      const data = await apiRequest(
        `/friends/search?username=${encodeURIComponent(username)}`,
        { method: 'GET' }
      )

      setUsers(data)

      if (data.length === 0) {
        setError('Aucun utilisateur trouvé.')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddFriend = async (userId) => {
    setError('')

    try {
      const data = await apiRequest(`/friends/${userId}`, {
        method: 'POST'
      })

      alert(data.message)
      setUsers(users.filter(user => user.id !== userId))
      setUsername('')
      await fetchFriends()
    } catch (err) {
      setError(err.message)
    }
  }

  const fetchFriends = async () => {
    try {
      const data = await apiRequest('/friends/', {
        method: 'GET'
      })
      setFriends(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchFriends()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-2">
            Communauté
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
            Retrouve tes amis
          </h1>

          <p className="text-gray-500">
            Recherche des utilisateurs et agrandis ta communauté.
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-slate-900 mb-5">
            Rechercher un utilisateur
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Rechercher par nom d'utilisateur..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
            />

            <button
              className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-lg font-semibold transition-colors disabled:opacity-60"
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? 'Recherche...' : 'Rechercher'}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          {users.length > 0 && (
            <div className="mt-6 space-y-3">
              <h3 className="font-semibold text-slate-800">
                Résultats de recherche
              </h3>

              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between gap-4 bg-gray-50 p-4 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                      {user.full_name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {user.full_name}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        @{user.username}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddFriend(user.id)}
                    className="bg-slate-900 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    + Ajouter
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-slate-900">
              Mes amis
            </h2>

            <span className="text-sm text-gray-500">
              {friends.length} ami(s)
            </span>
          </div>

          {friends.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Ta communauté commence ici !
              </h3>

              <p className="text-gray-500">
                Recherche des utilisateurs pour commencer à ajouter des amis.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {friends.map((friend) => (
                <div
                  key={friend.id}
                  className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">
                    {friend.full_name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {friend.full_name}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      @{friend.username}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Friends