'use client'
import AdminExperienceForm from '../admin/components/AdminExperienceForm'
import AdminExperienceEdit from '../admin/components/AdminExperienceEdit'

export default function Page() {

  return (
    <div>
      <h1>Experience Admin Panel</h1>
      <AdminExperienceForm />
      <AdminExperienceEdit />
    </div>
  )
}
