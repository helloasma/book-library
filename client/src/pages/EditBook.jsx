import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getBookById, updateBook } from '../services/api'

function EditBook() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: '',
    year: '',
    description: ''
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load existing book
  useEffect(() => {
    getBookById(id)
      .then(data => setForm(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    updateBook(id, form)
      .then(() => navigate(`/books/${id}`))
      .catch(err => setError(err.message))
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>Edit Book</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
        <input name="author" value={form.author} onChange={handleChange} placeholder="Author" />
        <input name="genre" value={form.genre} onChange={handleChange} placeholder="Genre" />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Year" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  )
}

export default EditBook