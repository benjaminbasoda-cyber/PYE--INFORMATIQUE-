import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DemoSwitcher } from './components/common/DemoSwitcher';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AuthModal } from './components/common/AuthModal';
import { PaymentModal } from './components/common/PaymentModal';
import { CertificateModal } from './components/common/CertificateModal';
import { RegistrationsModal } from './components/common/RegistrationsModal';

import { HomeView } from './components/public/HomeView';
import { CoursesCatalog } from './components/public/CoursesCatalog';
import { TrainersSection } from './components/public/TrainersSection';
import { AboutPage } from './components/public/AboutPage';
import { NewsSection } from './components/public/NewsSection';
import { FAQSection } from './components/public/FAQSection';
import { ContactSection } from './components/public/ContactSection';
import { CertificateVerifier } from './components/public/CertificateVerifier';

import { StudentDashboard } from './components/student/StudentDashboard';
import { TrainerDashboard } from './components/trainer/TrainerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { activeView } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Top Demo Switcher banner for immediate reviewer role testing */}
      <DemoSwitcher />

      {/* Main Header / Navigation */}
      <Navbar />

      {/* Dynamic View Router */}
      <main className="flex-1">
        {activeView === 'home' && <HomeView />}
        {activeView === 'courses' && <CoursesCatalog />}
        {activeView === 'trainers' && <TrainersSection />}
        {activeView === 'about' && <AboutPage />}
        {activeView === 'news' && <NewsSection />}
        {activeView === 'faq' && <FAQSection />}
        {activeView === 'contact' && <ContactSection />}
        {activeView === 'verify-certificate' && <CertificateVerifier />}
        {activeView === 'student-dashboard' && <StudentDashboard />}
        {activeView === 'trainer-dashboard' && <TrainerDashboard />}
        {activeView === 'admin-dashboard' && <AdminDashboard />}
      </main>

      {/* Global Modals */}
      <AuthModal />
      <PaymentModal />
      <CertificateModal />
      <RegistrationsModal />

      {/* Universal Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
