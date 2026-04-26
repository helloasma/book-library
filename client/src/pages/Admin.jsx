import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Admin() {
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/', {
        state: { message: 'You must be logged in to access Admin page.' }
      })
    }
  }, [isLoggedIn, navigate])

  if (!isLoggedIn) return null

  return (
    <div>
      <h1>Admin Page</h1>
      <p>Welcome! You are logged in.</p>
    </div>
  )
}

export default Admin