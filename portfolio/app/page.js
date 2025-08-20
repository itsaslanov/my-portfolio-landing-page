'use client';

import UserComponent from '@/app/components/UserComponent';
import ExperienceComponent from '@/app/components/ExperienceComponent';
import WorkComponent from '@/app/components/WorkComponent';
import Divider from './components/Divider';
import Footer from '@/app/components/Footer';
import { motion } from "motion/react"

export default function HomePage() {

  return (
    <><div className='test__mode'>Testing mode...</div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

        <UserComponent />
        <Divider />
        <ExperienceComponent />
        <WorkComponent />
        <Footer />
      </motion.div>
    </>
  );
}
