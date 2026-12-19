import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import CreateArticle from './pages/CreateArticle'
import Friends from './pages/Friends'
import ProtectedRoute from './components/ProtectedRoute'
import ArticleDetails from './pages/ArticleDetails'


function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user'))
  )
  return (
    <BrowserRouter >
      <Navbar  user={user} setUser={setUser}/>
      <Routes>
        <Route path="/" element={
          <ProtectedRoute user={user}>
            <Home />
          </ProtectedRoute>
          } />
        <Route path="/login" element={<Login setUser={setUser}/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={
          <ProtectedRoute user={user}>
            <CreateArticle />
          </ProtectedRoute>
          } />
        <Route path="/friends" element={
          <ProtectedRoute user={user}>
            <Friends />
          </ProtectedRoute>
          } />
        <Route path="/articles/:id" element={
          <ProtectedRoute user={user}>
            <ArticleDetails />
          </ProtectedRoute>
          } />
      </Routes>
    </BrowserRouter>
  )
}



export default App
