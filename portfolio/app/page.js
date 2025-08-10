'use client';

import UserComponent from '@/app/components/UserComponent';
import ExperienceComponent from '@/app/components/ExperienceComponent';
import WorkComponent from '@/app/components/WorkComponent';
import Divider from './components/Divider';
import Footer from '@/app/components/Footer';

export default function HomePage() {
  return (
    <>
      <UserComponent />
      <Divider />
      <ExperienceComponent />
      <WorkComponent />
      <Footer />
    </>
  );
}
