import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ClientsSection } from './components/ClientsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { HRDiagnosticTool } from './components/HRDiagnosticTool';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProposalModal } from './components/ProposalModal';

export default function App() {
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);
  const [modalServiceId, setModalServiceId] = useState<string | undefined>(undefined);

  const handleOpenProposalModal = (serviceId?: string) => {
    setModalServiceId(serviceId);
    setIsProposalModalOpen(true);
  };

  const handleCloseProposalModal = () => {
    setIsProposalModalOpen(false);
    setModalServiceId(undefined);
  };

  return (
    <div className="min-h-screen bg-[#091322] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Navigation Header */}
      <Header onOpenProposalModal={handleOpenProposalModal} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        <Hero onOpenProposalModal={handleOpenProposalModal} />
        <AboutSection />
        <ServicesSection onOpenProposalModal={handleOpenProposalModal} />
        <ClientsSection onOpenProposalModal={handleOpenProposalModal} />
        <LeadershipSection />
        <HRDiagnosticTool onOpenProposalModal={handleOpenProposalModal} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenProposalModal={handleOpenProposalModal} />

      {/* Interactive Proposal Modal */}
      <ProposalModal
        isOpen={isProposalModalOpen}
        onClose={handleCloseProposalModal}
        preselectedServiceId={modalServiceId}
      />
    </div>
  );
}

