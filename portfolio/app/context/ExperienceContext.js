'use client'

import { createContext, useState, useEffect, useContext } from 'react'
import { fetchExperiences } from '@/app/utils/apiClient'

const ExperienceContext = createContext()

export function ExperienceProvider({ children }) {

  console.log('ExperienceProvider rendered');

  const [experiences, setExperiences] = useState([])


  useEffect(() => {
    const loadExperiences = async () => {
      try {
        const data = await fetchExperiences()
        setExperiences(data)
      } catch (err) {
        console.error('Failed to load experiences:', err)
      }
    }

    // Fetch initially
    loadExperiences()
  }, [])

  const onAdd = (newExp) => {
    setExperiences(prev => {
      console.log('Previous experiences:', prev)
      console.log('Adding new experience:', newExp)
      return [...prev, newExp]
    })
  }

  const onUpdate = (updatedExp) => {
    setExperiences(prev =>
      prev.map(exp => (exp._id === updatedExp._id ? updatedExp : exp))
    )
  }

  const onDelete = (id) => {
    setExperiences(prev => prev.filter(exp => exp._id !== id))
  }

  return (
    <ExperienceContext.Provider value={{ experiences, onAdd, onUpdate, onDelete }}>
      {children}
    </ExperienceContext.Provider>
  )
}

export const useExperience = () => useContext(ExperienceContext)
