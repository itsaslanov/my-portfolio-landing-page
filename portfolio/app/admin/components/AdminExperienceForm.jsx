'use client'

import { useState } from 'react'

export default function AdminExperienceForm({ onNewExperience }) {
  const [form, setForm] = useState({
    userId: '', // put your actual userId here or fetch it dynamically
    title: '',
    company: '',
    description: '',
    periodStart: '',
    periodEnd: '',
  })
  const [message, setMessage] = useState('')

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setMessage('Saving...')

    try {
      const res = await fetch('http://localhost:4000/api/experience', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error('Failed to save')
      const newExp = await res.json()

      setMessage('Saved successfully!')
      setForm({
        userId: '',
        title: '',
        company: '',
        description: '',
        periodStart: '',
        periodEnd: '',
      })

      if (onNewExperience) onNewExperience(newExp)
    } catch (err) {
      setMessage('Error saving: ' + err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <input
        name="userId"
        value={form.userId}
        onChange={handleChange}
        placeholder="User ID"
        required
        className="border p-2 w-full"
      />
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className="border p-2 w-full"
      />
      <input
        name="company"
        value={form.company}
        onChange={handleChange}
        placeholder="Company"
        required
        className="border p-2 w-full"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
        className="border p-2 w-full"
        rows={3}
      />
      <input
        type="date"
        name="periodStart"
        value={form.periodStart}
        onChange={handleChange}
        placeholder="Start Date"
        required
        className="border p-2 w-full"
      />
      <input
        type="date"
        name="periodEnd"
        value={form.periodEnd}
        onChange={handleChange}
        placeholder="End Date"
        className="border p-2 w-full"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2">
        Add Experience
      </button>
      <p>{message}</p>
    </form>
  )
}
