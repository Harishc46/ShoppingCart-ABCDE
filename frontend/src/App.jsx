import { useState, useEffect } from 'react'
import Login from './components/Login'
import ItemList from './components/ItemList'
import axios from 'axios'

// Configure axios base URL
axios.defaults.baseURL = '/api'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [token, setToken] = useState(null)

  useEffect(() => {
    // Check if user is already logged in
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      setIsLoggedIn(true)
      axios.defaults.headers.common['Authorization'] = storedToken
    }
  }, [])

  const handleLogin = (userToken) => {
    setToken(userToken)
    setIsLoggedIn(true)
    localStorage.setItem('token', userToken)
    axios.defaults.headers.common['Authorization'] = userToken
  }

  const handleLogout = async () => {
    try {
      // Call logout API to clear token from database
      await axios.post('/users/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear local state regardless of API call result
      setToken(null)
      setIsLoggedIn(false)
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ItemList onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
