'use client'
import { useExperience } from '@/app/context/ExperienceContext'

export default function User() {
  const { experiences } = useExperience()

  return (
    <div>
      {experiences.map(exp => (
        <div key={exp._id}>
          <h3>{exp.title}</h3>
          <p>{exp.company}</p>
          {/* other fields */}
        </div>
      ))}
    </div>
  )
}