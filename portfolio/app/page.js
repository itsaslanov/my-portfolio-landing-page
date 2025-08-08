'use client';

import UserComponent from '@/app/components/UserComponent';
import ExperienceComponent from '@/app/components/ExperienceComponent';
import WorkComponent from '@/app/components/WorkComponent';

export default function HomePage() {
  return (
    <>
      <UserComponent />
      <ExperienceComponent />
      <WorkComponent />
    </>
  );
}
















// import { useExperience } from '@/app/context/ExperienceContext';
//   const { experiences } = useExperience();
//   <h1>Public Experiences</h1>
//   {experiences.map(exp => (
//     <div key={exp._id}>
//       <h3>{exp.title}</h3>
//       <p>{exp.company}</p>
//     </div>
//   ))}