'use client'

import { useState } from 'react'

export default function AdminExperienceEdit({ experiences, onUpdate, onDelete }) {
  const [editData, setEditData] = useState(null)
  const [message, setMessage] = useState('')

  const handleEditClick = (exp) => {
    setEditData(exp)
    setMessage('')
  }

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setMessage('Updating...')

    try {
      const res = await fetch(`http://localhost:4000/api/experience/${editData._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      })

      if (!res.ok) throw new Error('Update failed')

      const updated = await res.json()
      onUpdate(updated)
      setEditData(null)
      setMessage('Updated successfully')
    } catch (err) {
      setMessage(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this experience?')) return

    try {
      const res = await fetch(`http://localhost:4000/api/experience/${id}`, {
        method: 'DELETE',
      })

      if (!res.ok) throw new Error('Delete failed')

      onDelete(id)
    } catch {
      alert('Failed to delete')
    }
  }

  return (
    <div>
      <h2>Experience List</h2>
      <ul>
        {experiences.map(exp => (
          <li key={exp._id}>
            <strong>{exp.title}</strong> at {exp.company}{' '}
            <button onClick={() => handleEditClick(exp)}>Edit</button>{' '}
            <button onClick={() => handleDelete(exp._id)}>Delete</button>
          </li>
        ))}
      </ul>

      {editData && (
        <form onSubmit={handleUpdate} className="space-y-4 max-w-md mt-4">
          <input
            name="title"
            value={editData.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="border p-2 w-full"
          />
          <input
            name="company"
            value={editData.company}
            onChange={handleChange}
            placeholder="Company"
            required
            className="border p-2 w-full"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            placeholder="Description"
            required
            className="border p-2 w-full"
            rows={3}
          />
          <input
            type="date"
            name="periodStart"
            value={editData.periodStart ? editData.periodStart.substring(0, 10) : ''}
            onChange={handleChange}
            required
            className="border p-2 w-full"
          />
          <input
            type="date"
            name="periodEnd"
            value={editData.periodEnd ? editData.periodEnd.substring(0, 10) : ''}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          <button type="submit" className="bg-green-600 text-white px-4 py-2">
            Update Experience
          </button>
          <button
            type="button"
            onClick={() => setEditData(null)}
            className="bg-gray-400 text-white px-4 py-2 ml-2"
          >
            Cancel
          </button>
          <p>{message}</p>
        </form>
      )}
    </div>
  )
}
