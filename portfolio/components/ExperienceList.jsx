'use client'
import { useEffect, useState } from 'react'

export default function ExperienceList() {

  const [experience, setExperience] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/api/experience')
      .then(res => res.json())
      .then(data => setExperience(data))
  }, [])

  return (
    <div className="space-y-4">
      {experience.map(item => (
        <div key={item._id}>
          <h3>{item.title}</h3>
          <p>{item.company}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  )
}