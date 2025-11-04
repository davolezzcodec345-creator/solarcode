'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import SocialProof from '../components/SocialProof';
import Pricing from '../components/Pricing';
import AboutUs from '../components/AboutUs';
import FinalCTA from '../components/FinalCTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SignInModal from '../components/Modals/SignInModal';
import VideoModal from '../components/Modals/VideoModal';
import WorkspaceGatedModal from '../components/Modals/WorkspaceGatedModal';
import FlyingStars from '../components/FlyingStars';
import AIBot from '../components/AIBot';

const LandingPage = () => {
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [workspaceModalOpen, setWorkspaceModalOpen] = useState(false);

  const handleSignInClick = () => {
    setSignInModalOpen(true);
  };

  const handleVideoClick = () => {
    setVideoModalOpen(true);
  };

  const handleWorkspaceClick = () => {
    setWorkspaceModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      <FlyingStars />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <SocialProof />
      <Pricing />
      <AboutUs />
      <FinalCTA />
      <Contact />
      <Footer />

      {/* Modals */}
      <SignInModal
        isOpen={signInModalOpen}
        onClose={() => setSignInModalOpen(false)}
      />
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
      <WorkspaceGatedModal
        isOpen={workspaceModalOpen}
        onClose={() => setWorkspaceModalOpen(false)}
        onSignIn={() => {
          setWorkspaceModalOpen(false);
          setSignInModalOpen(true);
        }}
      />
      <AIBot />
    </div>
  );
};

export default LandingPage;