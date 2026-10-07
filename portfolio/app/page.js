'use client';

import UserComponent from '@/app/components/UserComponent';
import ExperienceComponent from '@/app/components/ExperienceComponent';
import GithubContributions from '@/app/components/GithubContributions';
import WorkComponent from '@/app/components/WorkComponent';
import Divider from './components/Divider';
import Footer from '@/app/components/Footer';
import { PortfolioDataProvider } from '@/app/context/PortfolioDataContext';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <PortfolioDataProvider>
      <motion.div
        className="mx-auto w-full max-w-[800px] px-5 sm:px-6 lg:px-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <UserComponent />
        <Divider />
        {/* <GithubContributions /> turned off my github contributions as privacy preference */}
        <ExperienceComponent />
        <WorkComponent />
        <Footer />
      </motion.div>
    </PortfolioDataProvider>
  );
}
