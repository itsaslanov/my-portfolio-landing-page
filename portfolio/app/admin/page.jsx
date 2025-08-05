'use client'
import { useState, useEffect } from 'react'
import AdminExperienceForm from '../admin/components/AdminExperienceForm'
import AdminExperienceEdit from '../admin/components/AdminExperienceEdit'

export default function Page() {
  const [experiences, setExperiences] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/api/experience')
      .then(res => res.json())
      .then(data => setExperiences(data))
  }, [])

  const addExperience = (newExp) => {
    setExperiences(prev => [...prev, newExp])
  }

  const updateExperience = (updatedExp) => {
    setExperiences(prev =>
      prev.map(exp => (exp._id === updatedExp._id ? updatedExp : exp))
    )
  }

  const deleteExperience = (id) => {
    setExperiences(prev => prev.filter(exp => exp._id !== id))
  }

  return (
    <div>
      <h1>Experience Admin Panel</h1>
      <AdminExperienceForm onNewExperience={addExperience} />
      <AdminExperienceEdit
        experiences={experiences}
        onUpdate={updateExperience}
        onDelete={deleteExperience}
      />
    </div>
  )
}
