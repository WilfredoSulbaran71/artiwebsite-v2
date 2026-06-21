import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ProcessAndAbout from './components/ProcessAndAbout';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import BriefModal from './components/BriefModal';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [briefType, setBriefType] = useState<'web' | 'auto'>('web');

  const openBriefModal = (type: 'web' | 'auto') => {
    setBriefType(type);
    setIsBriefOpen(true);
  };

  return (
    <div className="bg-brand-bg text-neutral-200 min-h-screen font-sans selection:bg-acc-teal-bright/30 selection:text-acc-teal-bright overflow-x-hidden antialiased">
      {/* Dynamic Navigation Header */}
      <Header 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        onOpenBrief={openBriefModal}
      />

      {/* Hero Welcome Presentation */}
      <Hero onOpenBrief={openBriefModal} />

      {/* Scope Services, SaaS and Hosting Blocks Grid */}
      <Services onOpenBrief={openBriefModal} />

      {/* Biographical Story & Agil Flow Phases */}
      <ProcessAndAbout />

      {/* Questions Stack Accordion */}
      <FAQ />

      {/* Final Leads capturing and Footer Details */}
      <ContactForm />

      {/* Modal: Interactive Multi-Step Brief System */}
      <BriefModal 
        isOpen={isBriefOpen} 
        onClose={() => setIsBriefOpen(false)} 
        type={briefType} 
      />

      {/* Modal: Private Administrative Leads Control Center */}
      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />
    </div>
  );
}
