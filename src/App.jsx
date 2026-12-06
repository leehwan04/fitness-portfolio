import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { StudioProvider } from './context/StudioContext';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MyBookingsModal from './components/MyBookingsModal';
import CoachModal from './components/CoachModal';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import SpacesPage from './pages/SpacesPage';
import ProgramsPage from './pages/ProgramsPage';
import SchedulePage from './pages/SchedulePage';
import CoachesPage from './pages/CoachesPage';
import MembershipPage from './pages/MembershipPage';
import CaseStudyPage from './pages/CaseStudyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <StudioProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/spaces" element={<SpacesPage />} />
              <Route path="/programs" element={<ProgramsPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/coaches" element={<CoachesPage />} />
              <Route path="/membership" element={<MembershipPage />} />
              <Route path="/case-study" element={<CaseStudyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>

        <BookingModal />
        <MyBookingsModal />
        <CoachModal />
        <Toast />
      </BrowserRouter>
    </StudioProvider>
  );
}
